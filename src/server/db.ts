import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

function connect() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error("DATABASE_URL is not set, so nothing can be saved. See .env.example.");
  const pool = new Pool({ connectionString, max: 5, connectionTimeoutMillis: 8000, idleTimeoutMillis: 30_000, statement_timeout: 10_000 });
  // Without a listener, a dropped idle connection would stop the whole process.
  pool.on("error", (error) => console.error("Database connection dropped.", error.message));
  return { pool, orm: drizzle(pool, { schema }) };
}

// On globalThis, so hot reload does not open a new pool each time.
const store = globalThis as typeof globalThis & { webcomizeDb?: ReturnType<typeof connect> };

/** Connects on first use, never at import, so a build does not need a database. */
export const db = () => (store.webcomizeDb ??= connect()).orm;

export async function closeDb() {
  const current = store.webcomizeDb;
  store.webcomizeDb = undefined;
  await current?.pool.end();
}
