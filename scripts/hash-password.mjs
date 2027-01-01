// Prints the ADMIN_PASSWORD_HASH line for .env.local.
// Run it and type the password, or pipe the password in. It is never taken from the
// command line, where it would stay in the shell history.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";

async function ask(question) {
  process.stderr.write(question);
  const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
  const input = createInterface({ input: process.stdin, output: silent, terminal: true });
  const answer = await new Promise((resolve) => {
    input.question("", resolve);
    input.on("SIGINT", () => process.exit(130));
  });
  input.close();
  process.stderr.write("\n");
  return answer;
}

async function readPipe() {
  let text = "";
  for await (const chunk of process.stdin.setEncoding("utf8")) text += chunk;
  return text.replace(/^\uFEFF/, "").replace(/\r?\n$/, "");
}

const typed = process.stdin.isTTY;
const password = typed ? await ask("Password (hidden): ") : await readPipe();
const fail = (message) => { console.error(message); process.exit(1); };
if (password.length < 12 || password.length > 200) fail("Use between 12 and 200 characters.");
if (typed && (await ask("Again: ")) !== password) fail("The two did not match.");

const N = 32768, r = 8, p = 1, salt = randomBytes(16);
const hash = scryptSync(password.normalize("NFKC"), salt, 32, { N, r, p, maxmem: 256 * N * r });
console.log(`ADMIN_PASSWORD_HASH=scrypt:${N}:${r}:${p}:${salt.toString("base64url")}:${hash.toString("base64url")}`);
