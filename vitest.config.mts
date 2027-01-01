import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import { defineConfig } from "vitest/config";

const path = (to: string) => fileURLToPath(new URL(to, import.meta.url));

const local = existsSync(path("./.env.local")) ? parseEnv(readFileSync(path("./.env.local"), "utf8")) : {};
const testDatabase = process.env.TEST_DATABASE_URL ?? local.TEST_DATABASE_URL;

if (!testDatabase) console.warn("Database tests are skipped: TEST_DATABASE_URL is not set. See .env.example.");

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\//, replacement: path("./src/") },
      // The package throws outside a server bundle. Its own empty file is the stand-in.
      { find: /^server-only$/, replacement: path("./node_modules/server-only/empty.js") },
    ],
  },
  test: {
    include: ["src/**/*.test.ts"],
    // Only this one variable is read from .env.local, so a test can never send real email or touch the real database.
    env: testDatabase ? { TEST_DATABASE_URL: testDatabase } : {},
  },
});
