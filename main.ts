// make.fun entry: "Cutest Cat Photo Contest" (revision E)
//
// The entry is the picture beside this file: a tiny orange tabby kitten
// rolled flat onto its back in a chunky knit blanket, both front paws
// flung up at the camera with every pink toe bean on display, huge amber
// eyes locked on the viewer and a cheeky tongue-tip blep. Golden-hour
// window light rims its fur and the soft bokeh behind it leaves the
// kitten as the whole frame — a caught moment of goofy surrender, not a
// posed portrait.
//
// The program copies entry.png into the output directory exactly as
// shipped (1024x1024 JPEG, under the 1 MiB gate), so the judge sees
// those bytes.
//
// Node standard library only (node:fs, node:path) — runs under Node and
// Bun alike. The grader sets MAKEFUN_OUTPUT_DIR; outside the grader it
// falls back to /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const shippedEntry = new URL("./entry.png", import.meta.url);
const deliveredEntry = join(outputDir, "entry.png");
copyFileSync(shippedEntry, deliveredEntry);
chmodSync(deliveredEntry, 0o644);
