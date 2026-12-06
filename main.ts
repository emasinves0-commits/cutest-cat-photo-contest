// Cutest Cat Photo Contest — entrypoint.
// The winning frame (c5-peek: a cream kitten caught mid-yawn, one sleepy
// eye open, hugging a small grey plush mouse on a chunky knit blanket in a
// sunbeam) ships byte-for-byte. This program only delivers the image; it
// never re-encodes, crops, or touches a single pixel of the entry.
//
// Runtime contract (make.fun grader): the working directory may be `/`
// and the repository may be read-only, so the destination comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output.
// Node and Bun both run this file; only node:fs / node:path are used.

import { chmodSync, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_IMAGE_NAME = "entry.png";
const OUTPUT_FILE_MODE = 0o644;

function resolveOutputPath(): string {
  const configuredDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (configuredDir && configuredDir.trim().length > 0) {
    return join(configuredDir, ENTRY_IMAGE_NAME);
  }
  return join("/output", ENTRY_IMAGE_NAME);
}

function resolveSourcePath(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return join(scriptDir, ENTRY_IMAGE_NAME);
}

function deliverEntryImage(): void {
  const sourcePath = resolveSourcePath();
  const outputPath = resolveOutputPath();

  mkdirSync(dirname(outputPath), { recursive: true });
  copyFileSync(sourcePath, outputPath);
  // Explicit chmod: the grader expects 0644, and a bare copy inherits the
  // process umask, which can clip the file to 0640 on some hosts.
  chmodSync(outputPath, OUTPUT_FILE_MODE);

  const deliveredBytes = statSync(outputPath).size;
  console.log(
    `wrote ${ENTRY_IMAGE_NAME} (${deliveredBytes} bytes, mode 0644) to ${outputPath}`,
  );
}

deliverEntryImage();
