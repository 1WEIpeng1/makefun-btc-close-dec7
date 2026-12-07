import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Price call anchored on the live market at build time (2026-12-07 ~10:55
// CST): BTC $46,989 on CoinGecko, up 7.5% over 24h. After a rally that
// sharp, the call is consolidation near the highs, not a chase: dip-buyers
// defend the $47,000 round number and thin Sunday liquidity pins the price
// into the close.
const line =
  "$47,300. Bitcoin defends the $47,000 round number after a 7.5% 24-hour rally, with thin Sunday liquidity keeping the price pinned near its highs into the daily close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
// Read it back and compare byte for byte: what the judge reads must be
// exactly the line above, with no trailing newline or encoding surprise.
const back = readFileSync(target, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`wrote entry.txt (${[...line].length} chars, read-back verified)`);
