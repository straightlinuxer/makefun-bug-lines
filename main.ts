// Entry for make.fun's "Self-Incriminating Bug Lines: The Long Comedy Jam".
// It writes one bug-report subject line - funny, and clearly the reporter's
// own fault - to /output/entry.txt, as the bounty's program harness expects.
const { mkdirSync, writeFileSync } = require('node:fs');

// The gate takes 1 to 200 characters of UTF-8 text, so keep the line short.
const line =
  "Laptop won't charge: I cut the charging cable to make it wireless - please fix the battery";

if (line.trim().length < 1 || line.length > 200) {
  throw new Error('the line must fit the gate: 1 to 200 characters, not only space');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
