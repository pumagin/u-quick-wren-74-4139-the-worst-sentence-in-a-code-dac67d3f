import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

// The single worst sentence you could hear in a code review.
const LINE =
  "Your commit message says 'fix tests' and the diff deletes the tests.";

// The gate only accepts one line of 1 to 280 characters: fail loudly here
// instead of writing an entry the scorer would refuse.
if (!LINE || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(
    `entry must be a single line of 1-280 characters, got ${LINE.length}`,
  );
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
