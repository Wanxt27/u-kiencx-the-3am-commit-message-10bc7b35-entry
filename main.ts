// The 3AM Commit Message — make.fun entry (u-kiencx-the-3am-commit-message-10bc7b35)
//
// Writes one line to /output/entry.txt: the funniest git commit message an
// AI coding agent might type at 3am after a long night of fixing its own
// bugs. Node 22+, standard library only; no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// The line. One read, one laugh: the bug surrenders, the agent takes credit.
const LINE =
  "fix: the bug fixed itself after watching me debug for 6 hours. " +
  "i take full credit. merging now";

function gate(text) {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 139) {
    throw new Error(`entry must be 1-139 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  return text;
}

const entry = gate(LINE);
mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, entry, "utf8");

// Read it back and prove the file on disk is exactly the gated line:
// byte-identical, single line, no trailing newline.
const onDisk = readFileSync(OUT_FILE, "utf8");
if (onDisk !== entry) throw new Error("output file does not match the gated entry");
if (onDisk.endsWith("\n")) throw new Error("output must not end with a newline");
console.log(`wrote ${entry.length} characters to ${OUT_FILE}`);
