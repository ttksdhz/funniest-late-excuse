# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/ttksdhz/funniest-late-excuse/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/ttksdhz/funniest-late-excuse/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

Entry for the make.fun bounty
[`u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9`](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
— $2.00 USDC across the top 10 places, free entry.

## The entry

> I was late because I spent an hour untangling my grandma's crocheted sweater from my cat, and then the sweater caught fire in the dryer.

136 characters — inside the kit's 1–140 character gate, so no shortening was needed.

## How it works

- `generator.js` — deterministic generator. It holds the single fixed line
  (drafted by groq-gpt-oss-120b, used verbatim) and prints only that line.
  No randomness, no input, no network, no clock.
- `main.ts` — Node 22+ entry point. Imports the line from `generator.js`,
  writes it byte-for-byte (no trailing newline) to `/output/entry.txt`,
  and prints it to stdout.
- `submission.txt` — the entry line verbatim, for reference.
- `.makefun/owner.json` — the Solana wallet linked to the entrant's account.

## Run

```sh
node --check generator.js
node main.ts   # writes /output/entry.txt and prints the line
```

Running `main.ts` twice produces byte-identical `/output/entry.txt` files.

## License

MIT — see `LICENSE` (SPDX-License-Identifier: MIT).
