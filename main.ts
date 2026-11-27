// A thank-you note, written to be read slowly.
// Node 22, standard library only, no network.
// The entry text lives beside this file as entry.txt.
// The program copies those exact bytes to the output folder.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
