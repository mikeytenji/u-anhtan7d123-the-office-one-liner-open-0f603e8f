import fs from "node:fs";
import path from "node:path";

const JOKE = "The Wi-Fi password changes every Monday, and the only person who knows it is the guy who quit in March.";
const NL = String.fromCharCode(10);

if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error("Joke length out of range: " + String(JOKE.length));
}

if (JOKE.trim().length === 0) {
  throw new Error("Joke is empty or whitespace only");
}

for (const ch of JOKE) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("Joke contains a control character");
  }
}

const outEnv = process.env.MAKEFUN_OUTPUT_DIR;
const botDir = process.env.MAKEFUN_BOT_DIR;
let outDir = "/output";
if (outEnv) {
  if (path.isAbsolute(outEnv)) {
    outDir = outEnv;
  } else {
    outDir = path.join(botDir || process.cwd(), outEnv);
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), JOKE + NL, "utf8");
process.stdout.write(JOKE + NL);
