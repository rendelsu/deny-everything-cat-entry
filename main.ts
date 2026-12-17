// Deny Everything: The Cat on the Keyboard
// Writes one picture to /output/entry.png: a chubby orange cat caught
// sitting on a keyboard, one paw raised in innocent denial while the
// other paw is still planted on the keys, gibberish glowing on the
// monitor behind it under a green SENT stamp. The picture ships beside
// this file as entry.png; at runtime we only copy it, using nothing
// beyond the Node standard library.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true, mode: 0o755 });

const dest = join(outDir, "entry.png");
copyFileSync(source, dest);

const size = statSync(dest).size;
if (size <= 0) {
  throw new Error("entry.png copy came out empty");
}
if (size > 1048576) {
  throw new Error("entry.png exceeds the 1 MiB gate: " + size + " bytes");
}
console.log("wrote " + dest + " (" + size + " bytes)");
