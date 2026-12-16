// 2 A.M. bank alert, composed like the real thing.
import * as fs from "node:fs";
import * as path from "node:path";

const alertParts = [
  "BANK ALERT 2:03 AM: Your balance is $4.12.",
  "We declined your $5 coffee, but approved the $212 concert tickets.",
  "Reply STOP to feel worse.",
];

const message = alertParts.join(" ");

if (message.length > 179) {
  throw new Error(`alert runs ${message.length} characters, over the 179 cap`);
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Somewhere, an overdraft fee just cleared its throat.
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(path.join(folder, "entry.txt"), message + "\n", "utf8");
