import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "Sleep charged me eight hours and refunded my fight from 2011, 1 star.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
