import { auth } from "../lib/auth";
import { db } from "./db";

export async function createContext() {
  // Recupera la sesión del usuario autenticado
  const session = await auth();

  return {
    db,
    session,  // NextAuth Session (o null si no hay sesión)
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
