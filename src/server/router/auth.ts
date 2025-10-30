// src/server/routers/auth.ts
import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { hash } from "bcryptjs";

export const authRouter = router({
  register: publicProcedure
    .input(
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Verificar si existe
      const existingUser = await ctx.db.user.findUnique({ where: { email: input.email } });
      if (existingUser) throw new Error("Email already registered");

      // Hashear contraseña
      const hashedPassword = await hash(input.password, 10);

      // Crear usuario
      const user = await ctx.db.user.create({
        data: { name: input.name, email: input.email, password: hashedPassword },
      });

      // Crear organización personal
      const organization = await ctx.db.organization.create({
        data: {
          name: `${input.name.split(" ")[0]}'s Workspace`,
          users: { create: { userId: user.id, role: "OWNER" } },
        },
      });

      // Crear team personal
      const team = await ctx.db.team.create({
        data: {
          name: "My Space",
          organizationId: organization.id,
          members: { create: { userId: user.id, role: "OWNER" } },
        },
      });

      return { user, organization, team };
    }),
});
