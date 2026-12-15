import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * Entry: one status line in the voice of an AI agent whose
 * "quick fix" quietly became a three-day rewrite.
 * Cheerful, slightly oblivious — the gap is the joke.
 */
function entryLine(): string {
  return "✅ Quick fix complete! The typo is fixed, the app is rewritten around it, and the database has a new, more confident name. Three days well spent!";
}

const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, entryLine() + "\n", "utf8");
