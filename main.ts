// ETH Tomorrow: Sharpest Price Call Wins
// make.fun program/v1 entrypoint.
// Writes one sharp, checkable ETH call for the next trading day to
// MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when unset).
//
// The call, written 2026-12-09 with ETH near $1,434.57 (Finnhub, 00:13 UTC):
// Dec 8 high $1,467.20, Dec 8 low $1,407, Dec 7 high $1,518.35, RSI ~29
// (oversold), weekend low $1,247 (ETH up ~15% off it). The Federal Reserve
// announces its interest-rate decision on Dec 9 at 19:00 UTC.
// One direction (up), one checkable catalyst (the Fed decision at 19:00 UTC),
// one exact invalidation price ($1,407, the Dec 8 low). No hedge, no range.
// The call is 146 characters, two sentences, inside the 1-240 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH rallies to $1,467.20 tomorrow as the Fed's 19:00 UTC rate decision " +
  "sparks a risk-on bid off oversold RSI 29. " +
  "Wrong if ETH trades below $1,407.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const text = ENTRY.trim();
    if (text.length < 1 || text.length > 240) {
      throw new Error("entry length out of gate: " + String(text.length));
    }
    writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), ENTRY.trim() + "\n", "utf8");
    } catch {
      // Last resort: still exit 0 with the entry on stdout so nothing is lost.
      console.log(ENTRY);
    }
    console.error(err);
  }
}

main();
