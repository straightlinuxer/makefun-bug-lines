// Entry for the make.fun comedy bounty: one funny, self-incriminating bug-report subject line.
const { mkdirSync, writeFileSync } = require("node:fs");

const LINE =
  "Laptop won't charge: I cut the charging cable to make it wireless - please fix the battery";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters and not only white space`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
