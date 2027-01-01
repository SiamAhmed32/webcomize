// Lists every picture in public/img with its size. Run after adding or replacing one: pnpm images
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const size = (b) => { const k = b.toString("latin1", 12, 16); return k === "VP8 " ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : k === "VP8L" ? [((b[22] & 0x3f) << 8 | b[21]) + 1, ((b[24] & 0xf) << 10 | b[23] << 2 | b[22] >> 6) + 1] : [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; };
const dir = new URL("../public/img/", import.meta.url), list = readdirSync(dir).filter((f) => f.endsWith(".webp")).sort();
writeFileSync(new URL("../src/data/images.ts", import.meta.url), `/** Width and height of every picture in public/img. Written by scripts/images.mjs. */\nexport const images: Record<string, [number, number]> = {\n${list.map((f) => `  "${f.slice(0, -5)}": [${size(readFileSync(new URL(f, dir))).join(", ")}],`).join("\n")}\n};\n`);
console.log(list.length, "pictures");
