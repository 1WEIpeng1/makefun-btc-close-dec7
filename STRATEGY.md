# Strategy — Bitcoin Closing Price on 7 December

## The entry

One exact price plus one sentence of concrete reasoning (166 characters,
within the 1–240 gate), written by `main.ts` to `/output/entry.txt`:

> $47,300. Bitcoin defends the $47,000 round number after a 7.5% 24-hour
> rally, with thin Sunday liquidity keeping the price pinned near its highs
> into the daily close.

## The call and its anchor

Live market at build time (2026-12-07 ~10:55 CST, via CoinGecko public API,
no key): **BTC $46,989, +7.5% over 24 hours**. The price had just run from
roughly $43,700 to $47,000 in a day.

## Why $47,300

- **Consolidation, not a chase.** After a +7.5% day, the highest-probability
  close is near the highs with momentum cooling, not another leg up and not a
  give-back. $47,300 sits just above the live price: a small drift higher.
- **The level is concrete.** $47,000 is the round number the market just
  reclaimed; dip-buyers defending it is the named flow behind the number.
- **The mechanism is named.** Sunday means thin liquidity, and thin liquidity
  after a sharp rally tends to pin price in a tight range rather than trend —
  that is the "keeping the price pinned near its highs" clause.
- **One price, one sentence.** Nothing else in the text: no range, no
  hedge, no second number that could muddy the judge's read.

## Verification

- `MAKEFUN_OUTPUT_DIR=./out node main.ts` run twice; both runs byte-identical
  (sha256 `2c5189be1b74781337b7a78bfb6b8d5fed0ab34a24ceae1d8c5887793deb890c`).
- `main.ts` reads `entry.txt` back and throws unless it byte-matches the line.
- Output is a single line, 166 characters, UTF-8, not only whitespace.
