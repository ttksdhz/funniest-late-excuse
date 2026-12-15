// Entry point for "The Funniest One-Line Excuse for Being Late".
// make.fun bounty: u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9
//
// Node 22+ entry (main.ts). Deterministic: it imports the fixed line from
// generator.js, writes it — byte for byte, no trailing newline — to
// /output/entry.txt, and prints it to stdout. No network, no randomness,
// no clock, no environment input, so repeated runs are identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { generate } from "./generator.js";

const entry: string = generate();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry);
