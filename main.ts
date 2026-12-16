import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "On my way now; I trusted a shortcut that turned into a personal growth exercise.";
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}
if (entry.includes("\n") || entry.includes("\r") || entry !== entry.trim()) {
  throw new Error("entry must be a single trimmed line with no newline");
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("read-back mismatch");
}
const mode = statSync(out).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode ${mode.toString(8)} != 644`);
}
