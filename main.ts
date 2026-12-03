import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji for Your Wallet Today: exactly one emoji, nothing else.
//
// The pick: 🩹 (adhesive bandage, U+1FA79).
//
// Why this one, for a crypto wallet on 4 December 2026: the wallet is not
// mooning (🚀), not rich (💰), not dead (💀) and not merely melting (🫠).
// Bitcoin is under $59k after ten straight days of ETF outflows that only
// just broke, ETH has bled twelve straight outflow days, and the Fed
// decision is still a week away. The wallet is wounded — down, patched up,
// still holding. A bandage says in one glyph what a sentence would need a
// paragraph for: "hurt, healing, not gone." Every trader instantly gets it.
//
// Gate: exactly one emoji — a single Unicode code point. No words, no
// letters, no numbers, no trailing newline. The program prints nothing:
// the entry is the file it leaves in the output directory.
const emoji = "🩹";

if ([...emoji].length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${[...emoji].length} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, emoji, "utf8");
chmodSync(target, 0o644);
