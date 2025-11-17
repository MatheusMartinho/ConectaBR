import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";

export async function createContext() {
  const session = await getSession();

  return {
    db,
    redis,
    session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
