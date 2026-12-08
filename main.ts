import { mkdirSync, writeFileSync } from "node:fs";

// One Bold Line: Crypto and AI Predictions for 2027.
// Mechanism: ownership, not a price target. "Largest single holder of a
// top-10 cryptocurrency" is a bold, specific, checkable claim (on-chain
// holdings are publicly auditable) that would surprise most readers if true,
// and it dodges the field's obvious tropes: BTC price targets, "AI agents
// will trade crypto", "AI token flips ETH". One sharp sentence, no hedge,
// no second clause, no slogan. Guard: one sentence, 86 chars (kit gate 1-200),
// about crypto AND AI in 2027.
const line =
  "In 2027, an AI agent will become the largest single holder of a top-10 cryptocurrency.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
