// SPDX-License-Identifier: MIT
// Your Wallet's One-Line Yelp Review of Your Spending
// (make.fun competition u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
//
// A program that writes one line of English — a worn-out wallet's
// Yelp-style review of its owner — to /output/entry.txt.
// Node 22+, no dependencies, no network, no input files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, written by the wallet itself: star-rating energy,
// one specific 2 a.m. impulse buy, one forgotten subscription,
// and the sting — the wallet is not broke, it is exhausted.
const REVIEW =
  "One star. Would not recommend this owner: gold-plated pizza cutter at 2 a.m., " +
  "$14/month for a yoga app opened once in March. I'm not broke — I'm exhausted.";

const MAX_CHARS = 199;

function main(): void {
  // One line, 1-199 characters, not only whitespace.
  if (!REVIEW || REVIEW.trim().length === 0) {
    throw new Error("review must not be empty");
  }
  if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (REVIEW.length > MAX_CHARS) {
    throw new Error(
      `review is ${REVIEW.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(outPath, REVIEW, "utf8");
  // Read back and verify: the file must be byte-for-byte the review,
  // so a partial write or encoding surprise fails loudly here, not
  // silently at the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== REVIEW) {
    throw new Error(
      `verification failed: entry.txt differs from the review ` +
        `(wrote ${written.length} chars, expected ${REVIEW.length})`,
    );
  }
  console.log(`wrote ${REVIEW.length} characters to ${outPath}`);
}

main();
