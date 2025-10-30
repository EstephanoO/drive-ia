import { createTRPCReact } from "@trpc/react-query";
import superjson from "superjson";
import { AppRouter } from "../server";

export const trpc = createTRPCReact<AppRouter>();

export const trpcClientOptions = {
  transformer: superjson,
};
