import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Prediction: Solana's Lowest Price in the Next 24 Hours
// Spot checked via CoinGecko before writing: SOL $59.94, 24h -0.91%,
// 24h range $58.78-$62.13, in a fragile bounce off this week's capitulation.
const entry =
  "SOL's next-24h low: $57.35. The $58.78 dip breaks on retest, $60 rejects again, and the capitulation bounce is out of buyers.";

// Gate: entry.txt must be 1-180 UTF-8 characters, not only white space.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} outside gate 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
