// src/server/routers/user.ts
import { router, protectedProcedure } from "../trpc";

export const userRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.user.findMany({
      select: { id: true, name: true, email: true },
    });
  }),
});
