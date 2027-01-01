import { defineConfig } from "drizzle-kit";

// drizzle-kit does not read .env.local itself. In production the variable is already set.
try { process.loadEnvFile(".env.local"); } catch {}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || "" },
});
