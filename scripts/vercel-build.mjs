// Vercel runs this in place of `build`: create or update the tables first, then build.
// Only the live deployment touches the database, and only once one is connected.
import { execSync } from "node:child_process";

const run = (command) => execSync(command, { stdio: "inherit" });
if (process.env.VERCEL_ENV === "production" && process.env.DATABASE_URL) run("drizzle-kit migrate");
else console.log("Skipping the database step.");
run("next build");
