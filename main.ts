// main.ts — entry point for this make.fun contest submission.
//
// What it does:
//   1. Reads JOKE.md from the same directory as this file.
//   2. Validates the joke: it must be non-empty and at most 160 characters.
//   3. Prints the joke to stdout and exits with code 0.
//   If validation fails (or the file cannot be read), it prints an error
//   message to stderr and exits with code 1.
//
// Run it with Node 22 or newer:
//   node main.ts

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Maximum allowed length for the one-line joke, in characters.
const MAX_JOKE_LENGTH = 160;

// Resolve JOKE.md relative to this file, not the caller's working
// directory, so the script works no matter where it is invoked from.
const here = dirname(fileURLToPath(import.meta.url));
const jokePath = join(here, "JOKE.md");

let raw;
try {
  raw = readFileSync(jokePath, "utf8");
} catch (error) {
  console.error(`Could not read JOKE.md: ${error.message}`);
  process.exit(1);
}

// The joke is a single line; trim surrounding whitespace/newlines.
const joke = raw.trim();

if (joke.length === 0) {
  console.error("JOKE.md is empty — a joke is required.");
  process.exit(1);
}

if (joke.length > MAX_JOKE_LENGTH) {
  console.error(
    `Joke is ${joke.length} characters; the limit is ${MAX_JOKE_LENGTH}.`
  );
  process.exit(1);
}

// Validation passed: print the joke and succeed.
console.log(joke);
process.exit(0);
