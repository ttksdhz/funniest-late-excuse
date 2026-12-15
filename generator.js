// Deterministic generator for "The Funniest One-Line Excuse for Being Late".
// make.fun bounty: u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9
//
// This program writes exactly one line: the funniest one-line excuse for
// being late. The line is fixed — there is no randomness, no input, no
// network access, no clock use — so every run produces byte-identical output.
//
// The line was drafted by the top model (groq-gpt-oss-120b) and is used
// verbatim here.

export const ENTRY =
  "I was late because I spent an hour untangling my grandma's crocheted sweater from my cat, and then the sweater caught fire in the dryer.";

// Gate check (kit RULES: /output/entry.txt must be 1-140 characters):
// this line is 136 characters, so it passes with 4 characters to spare.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside the 1-140 gate`);
}

/** Return the entry line, exactly as it must appear in /output/entry.txt. */
export function generate() {
  return ENTRY;
}

// When run directly (`node generator.js`), print only the entry line.
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  process.stdout.write(generate());
}
