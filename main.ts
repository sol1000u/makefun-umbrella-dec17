// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
//
// Candidates considered (umbrella's own voice, punchline last):
// 1. "I saw that wind, felt my ribs start to invert, and chose the taxi
//    you left me in — at least he never used me as a walking stick."
// 2. "Sorry, my ribs filed for divorce the second the storm opened me
//    inside-out; I now live in lost-and-found and I'm seeing a raincoat."
// 3. "I didn't leave you in the rain; I was borrowed forever by your
//    sister, who at least shakes me out instead of leaving me to mildew."
// 4. "Blame the puddles: they looked so free lying there that I slipped
//    your grip to go live flat and unbothered like them."
// 5. Winner below: the classic left-in-a-taxi vanishing, but the umbrella
//    upgraded owners and lands the dig about being opened three blocks late.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I didn't vanish — you left me in a taxi, the driver married me, and he opens me before it rains, not three blocks after like some people.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim() || text.trim().length === 0) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
  if (/https?:\/\/|www\.|\s{2,}/.test(text)) {
    throw new Error("entry must contain no links or double spaces");
  }
  if (!/\bI\b/.test(text)) {
    throw new Error("entry must speak in the umbrella's own voice");
  }
}

validate(line);

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${line.length} characters to ${out}`);
