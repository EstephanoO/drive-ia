import { authRouter } from "./router/auth";
import { orgRouter } from "./router/org";
import { teamRouter } from "./router/team";
import { userRouter } from "./router/user";
import { router } from "./trpc";

export const appRouter = router({
  user: userRouter,
  organization: orgRouter,
  team: teamRouter,
  auth: authRouter
});

export type AppRouter = typeof appRouter;
