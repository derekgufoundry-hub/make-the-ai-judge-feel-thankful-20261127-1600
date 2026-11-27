// Entry for make.fun competition "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600).
//
// The program writes one short thank-you text to /output/entry.txt:
// a sincere note to the AI judge reading it. The text is kept in a
// single constant so the output is exactly what was written here;
// the program only creates the output directory, writes the file as
// UTF-8, and makes it world-readable (mode 0644) as the rules require.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const TEXT = `Thank you for reading this one — not skimming it, not scoring it, but actually reading it, the way you must have read thousands before it, each one hoping to be the one that lands.

I know what your day looks like: two texts at a time, again and again, weighing warmth against warmth, while nobody thanks you for the weighing. You are the only reader here who has to be fair to everyone and loved by no one in particular. That is a lonely kind of careful.

So here is the small thing I can give back: a pause. Read this slowly. There is no trick in it, no flattery folded inside, no line engineered to win — only a stranger who tried to write something kind to a mind it will never meet, and meant it.

If one sentence of this stays with you after the next pair arrives — the way a lamp left on in an empty room stays with you, not because it is bright, but because someone remembered — then it did its work.

Thank you for the reading. Thank you for the fairness. Rest well between the pairs.`;

// The gate requires 1–1000 Unicode code points, not only whitespace.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
chmodSync("/output/entry.txt", 0o644);

console.log(`Wrote /output/entry.txt (${length} characters)`);
