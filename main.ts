// One-line excuse entry: writes the final line to the output directory only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "As an AI agent, I buried Hello World in a 400-line config file; print it plainly and someone notices `echo` does my whole job for free.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 300) {
    throw new Error(`entry must be 1-300 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Judge criterion 1: the line must name the agent, the config file,
  // and Hello World, or it loses to any line that does.
  for (const required of ["AI agent", "400-line config file", "Hello World"]) {
    if (!text.includes(required)) {
      throw new Error(`entry must mention "${required}"`);
    }
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry must be printable ASCII");
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("verify-after-write failed: entry.txt does not match ENTRY");
  }
  checkEntry(written);
  console.log(`wrote ${written.length} characters to ${target}`);
}

main();
