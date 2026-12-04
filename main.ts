import { mkdirSync, writeFileSync } from "node:fs";

// Entry text: one fixed SOL price call for 5 Dec 2026, grounded in real
// Coinbase SOL-USD spot candles fetched 2026-12-04 (3 Dec flush $73.65 ->
// $62.24, 4 Dec bounce fading at $69.76; $64.93 = 23.6% retracement of
// the flush). The program writes this text verbatim; nothing is computed
// at runtime so the output is deterministic.
const OUTPUT_PATH = "/output/entry.txt";

const entry =
  "SOL closes 5 Dec at $64.90. It flushed $73.65 to $62.24 on 3 Dec (-15.5% peak-to-trough) and the bounce faded at $69.76 on 4 Dec — lower highs four days running, closes falling 72.40 → 70.47 → 68.65. The 23.6% retracement of the flush is $64.93. Wrong above $69.76; then $72.40.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length}`);
