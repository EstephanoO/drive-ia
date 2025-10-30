// src/server/routers/org.ts
import { router, protectedProcedure } from "../trpc";
import { z } from "zod";

export const orgRouter = router({
  // 🔹 Obtener todas las organizaciones del usuario autenticado
  listUserOrganizations: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    const memberships = await ctx.db.organizationMember.findMany({
      where: { userId },
      include: { organization: true },
    });

    return memberships.map((m) => m.organization);
  }),

  // 🔹 Obtener una organización por ID
  getOrganizationById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const org = await ctx.db.organization.findUnique({
        where: { id: input.id },
        include: { teams: true, users: true },
      });
      if (!org) throw new Error("Organización no encontrada");
      return org;
    }),

  // 🔹 Obtener la organización principal (actual) del usuario
  getUserOrg: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const membership = await ctx.db.organizationMember.findFirst({
      where: { userId },
      include: { organization: { include: { teams: true } } },
    });

    return membership?.organization ?? null;
  }),

  // 🔹 Crear una organización nueva
  createOrganization: protectedProcedure
    .input(z.object({ name: z.string().min(2, "El nombre es demasiado corto") }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;

      // Crear organización
      const organization = await ctx.db.organization.create({
        data: {
          name: input.name,
          users: { create: { userId, role: "OWNER" } },
        },
      });

      // Crear equipo principal
      await ctx.db.team.create({
        data: {
          name: "Private Home",
          organizationId: organization.id,
          members: { create: { userId, role: "OWNER" } },
        },
      });

      return organization;
    }),

  // 🔹 Editar una organización
  updateOrganization: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(2).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;

      // Validar que el usuario es parte de la organización
      const member = await ctx.db.organizationMember.findFirst({
        where: { userId, organizationId: input.id },
      });

      if (!member) throw new Error("No perteneces a esta organización");

      const updated = await ctx.db.organization.update({
        where: { id: input.id },
        data: {
          name: input.name,
        },
      });

      return updated;
    }),

  // 🔹 Eliminar una organización
  deleteOrganization: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;

      // Validar propietario
      const member = await ctx.db.organizationMember.findFirst({
        where: { userId, organizationId: input.id, role: "OWNER" },
      });
      if (!member) throw new Error("No tienes permisos para eliminar esta organización");

      // Eliminar equipos y miembros antes de eliminar la organización
      await ctx.db.team.deleteMany({ where: { organizationId: input.id } });
      await ctx.db.organizationMember.deleteMany({ where: { organizationId: input.id } });

      const deleted = await ctx.db.organization.delete({
        where: { id: input.id },
      });

      return { success: true, deleted };
    }),

  // 🔹 Listar equipos de una organización
  listTeams: protectedProcedure
    .input(z.object({ organizationId: z.string() }))
    .query(async ({ input, ctx }) => {
      const teams = await ctx.db.team.findMany({
        where: { organizationId: input.organizationId },
        include: { members: true },
        orderBy: { createdAt: "asc" },
      });
      return teams;
    }),

  // 🔹 Crear equipo nuevo dentro de una organización
  createTeam: protectedProcedure
    .input(z.object({ organizationId: z.string(), name: z.string().min(2) }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;
      const team = await ctx.db.team.create({
        data: {
          name: input.name,
          organizationId: input.organizationId,
          members: { create: { userId, role: "OWNER" } },
        },
      });
      return team;
    }),
});
