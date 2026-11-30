// The Monday Morning Commit Message — entry program.
//
// Writes one git commit message to /output/entry.txt: the error tracker
// whose licence expired on Sunday at midnight, so Monday's 9:04 AM
// outage filed itself as "working as intended" and the 214 alerts it
// swallowed never reached Dave. One sentence, 176 characters, a single
// line, valid UTF-8, no trailing newline — exactly what the sealed
// scorer gates on, so the program validates the line before writing it
// and verifies the file round-trips byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "fix: our error tracker's license expired Sunday at midnight, so Monday's 9:04 AM outage filed itself as 'working as intended' and the 214 alerts it swallowed never reached Dave";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function findProblems(line: string): string[] {
  const problems: string[] = [];
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    problems.push(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${count}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line.endsWith("\n") || line.endsWith("\r")) {
    problems.push("line must not end with a newline");
  }
  if (line.trim().length === 0 || line.trim() !== line) {
    problems.push("line must not be blank or padded with whitespace");
  }
  return problems;
}

function main(): void {
  const problems = findProblems(LINE);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error(
      `round-trip check failed: entry.txt (${[...back].length} chars) differs from the line (${[...LINE].length} chars)`,
    );
  }
  console.log(`wrote ${[...LINE].length} characters to ${OUT}`);
}

main();
