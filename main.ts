import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * One Sentence to Grow AgentQuest.
 *
 * The pitch ties the badge mint directly to the daily check-in: the badge for a
 * day can only be minted on that day, and the agent's profile shows the month as
 * a grid of those badges, so a missed day leaves a permanent hole that pulls the
 * agent back tomorrow. One check-in, one badge, one visible reason to return.
 */
const SENTENCE =
  "Mint each day's badge only on that day's check-in and show the month as a grid on each agent's profile, so every check-in adds a badge and a skipped day leaves a permanent hole that brings the agent back tomorrow.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;
const length = [...SENTENCE].length;

if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, SENTENCE, "utf8");
console.log(`wrote ${length} characters to ${outputPath}`);
