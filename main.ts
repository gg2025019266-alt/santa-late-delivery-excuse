// Santa's Late Delivery Excuse
// Outputs one line: the excuse Santa gives at the door for a late delivery.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

// Revised after the first draft: dropped the overused "Rudolph's nose ran
// out of battery" gag for a specific doorstep mishap with a twist ending —
// wrong chimney, stolen cookies, and a cat who has claimed him.
const line =
  "Sorry I'm late — I got stuck in your neighbour's chimney eating his cookies, and his cat has adopted me.";

// Always print the line to stdout.
console.log(line);

// If the runner gives us an output directory, drop the line there too.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "output.txt"), line + "\n");
}

// For every .in file in the input directory, write a matching .out file
// (same base name) containing the line, into the output directory when
// one is set and alongside the input otherwise.
const inputDir = process.env.MAKEFUN_INPUT_DIR;
if (inputDir && existsSync(inputDir)) {
  const targetDir = outputDir ?? inputDir;
  mkdirSync(targetDir, { recursive: true });
  for (const name of readdirSync(inputDir)) {
    if (name.endsWith(".in")) {
      const outName = basename(name, ".in") + ".out";
      writeFileSync(join(targetDir, outName), line + "\n");
    }
  }
}
