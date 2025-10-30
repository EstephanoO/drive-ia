// src/server/routers/team.ts
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { protectedProcedure, router } from "../trpc";

export const teamRouter = router({
  // 🔹 Crear un nuevo equipo
  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
        organizationId: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user?.id;
      if (!userId)
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Usuario no autenticado" });

      // Verifica que el usuario pertenece a la organización
      const membership = await ctx.db.organizationMember.findFirst({
        where: { organizationId: input.organizationId, userId },
      });

      if (!membership)
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "No perteneces a esta organización",
        });

      // Crea el equipo
      const team = await ctx.db.team.create({
        data: {
          name: input.name,
          organizationId: input.organizationId,
          members: {
            create: {
              userId,
              role: "OWNER",
            },
          },
        },
        include: {
          members: { include: { user: true } },
        },
      });

      return team;
    }),

  // 🔹 Listar los equipos del usuario dentro de una organización
  list: protectedProcedure
    .input(
      z.object({
        organizationId: z.string(),
      })
    )
    .query(async ({ input, ctx }) => {
      const userId = ctx.session.user?.id;
      if (!userId)
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Usuario no autenticado" });

      return ctx.db.team.findMany({
        where: {
          organizationId: input.organizationId,
          members: {
            some: { userId },
          },
        },
        include: {
          members: {
            include: { user: true },
          },
          organization: true,
        },
        orderBy: { createdAt: "desc" },
      });
    }),

  // 🔹 Agregar miembro al equipo
  addMember: protectedProcedure
    .input(
      z.object({
        teamId: z.string(),
        email: z.string().email(),
        role: z.enum(["OWNER", "MANAGER", "MEMBER", "VIEWER"]).default("MEMBER"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user?.id;
      if (!userId)
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Usuario no autenticado" });

      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });

      if (!team)
        throw new TRPCError({ code: "NOT_FOUND", message: "Equipo no encontrado" });

      const currentMember = team.members.find((m) => m.userId === userId);
      if (!currentMember)
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "No perteneces a este equipo",
        });

      // Solo el OWNER o MANAGER puede invitar
      if (!["OWNER", "MANAGER"].includes(currentMember.role))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "No tienes permisos para agregar miembros",
        });

      const invitedUser = await ctx.db.user.findUnique({
        where: { email: input.email },
      });
      if (!invitedUser)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Usuario no encontrado",
        });

      const alreadyMember = await ctx.db.teamMember.findFirst({
        where: { teamId: team.id, userId: invitedUser.id },
      });

      if (alreadyMember)
        throw new TRPCError({
          code: "CONFLICT",
          message: "Este usuario ya pertenece al equipo",
        });

      await ctx.db.teamMember.create({
        data: {
          teamId: team.id,
          userId: invitedUser.id,
          role: input.role,
        },
      });

      return { success: true, message: "Miembro agregado correctamente" };
    }),
  getTeamSummary: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ input, ctx }) => {
      const userId = ctx.session.user?.id;
      if (!userId)
        throw new TRPCError({ code: "UNAUTHORIZED", message: "Usuario no autenticado" });

      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: {
          organization: true,
          members: { include: { user: true } },
          tasks: { include: { owner: true }, orderBy: { createdAt: "desc" } },
          meetings: { orderBy: { date: "asc" } },
          messages: { include: { author: true }, orderBy: { createdAt: "desc" } },
          files: { orderBy: { createdAt: "desc" } },
          notifications: { orderBy: { createdAt: "desc" } },
        },
      });

      if (!team)
        throw new TRPCError({ code: "NOT_FOUND", message: "Equipo no encontrado" });

      // Verifica que el usuario pertenece al equipo
      const isMember = team.members.some((m) => m.userId === userId);
      if (!isMember)
        throw new TRPCError({ code: "FORBIDDEN", message: "No perteneces a este equipo" });

      // 🔹 Generar "activities" combinadas (ordenadas por fecha)
      const activities = [
        ...team.tasks.map((t) => ({
          type: "task",
          title: t.title,
          description: t.description || "",
          date: t.createdAt,
        })),
        ...team.meetings.map((m) => ({
          type: "meeting",
          title: m.title,
          description: "Reunión programada",
          date: m.date,
        })),
        ...team.messages.map((msg) => ({
          type: "message",
          title: msg.content.slice(0, 80),
          description: `Mensaje de ${msg.author?.name || "Miembro del equipo"}`,
          date: msg.createdAt,
        })),
        ...team.files.map((f) => ({
          type: "file",
          title: f.name,
          description: "Archivo subido",
          date: f.createdAt,
        })),
        ...team.notifications.map((n) => ({
          type: "notification",
          title: n.message,
          description: `Notificación (${n.type})`,
          date: n.createdAt,
        })),
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      // 🔹 Calcular próximas reuniones (filtradas a futuro)
      const now = new Date();
      const nextMeetings = team.meetings.filter((m) => new Date(m.date) > now);

      // 🔹 Calcular tareas activas
      const activeTasks = team.tasks.filter((t) => t.status === "ACTIVE");

      return {
        ...team,
        activities,
        nextMeetings,
        activeTasks,
      };
    }),
})
