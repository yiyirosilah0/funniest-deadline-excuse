import * as fs from "node:fs";
import * as path from "node:path";

const line =
  // One line, the funniest excuse a human gives for missing a deadline.
  "My laptop updated itself, my Wi-Fi died, and my cat sat on the keyboard, so the deadline never stood a chance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
