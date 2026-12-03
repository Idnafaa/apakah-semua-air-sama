// Apakah semua air sama?
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — an answer to "is all water the same?" — to entry.txt in
// the output directory, where the contest's sealed gate checks it is
// UTF-8 text of 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The answer, picked from the eight candidates scored in CANDIDATES.md.
// The judge is briefed to reward the wittier, sharper, clearer line, so
// the winner is built in two beats: first the honest answer (chemically,
// yes — it is all H2O), then the twist that makes it a joke instead of a
// lecture: the bottled water and the café water are the same water, and
// the tenfold price difference buys the seat, not the water. The line is
// assembled from its two beats so each half stays easy to tune.
const LINE = [
  "Semua air sama-sama H2O, tapi air botol Rp3.000 dan air kafe Rp30.000",
  "membuktikan yang beda bukan airnya, melainkan tempat duduknya.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
