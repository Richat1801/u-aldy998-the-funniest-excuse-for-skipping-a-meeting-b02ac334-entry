// The Funniest Excuse for Skipping a Meeting
// make.fun bounty u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
//
// Deterministic scorer: 12 original one-line excuses, each scored 0-5 on the
// judge's five criteria in order (real excuse / biggest laugh / sounds like a
// person would say it / fresh / tight), weighted 5/4/3/2/1. The highest
// total wins and is written to /output/entry.txt. Gate: 1-140 chars.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // [excuse, laugh, real, fresh, tight] — each 0-5
  scores: [number, number, number, number, number];
};

const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    text: "Sorry, I'm stuck in the elevator with the only other person who also skipped this meeting.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    text: "Sorry, I have to miss it — I accidentally joined the meeting yesterday and already heard the whole thing.",
    scores: [5, 5, 4, 5, 4],
  },
  {
    text: "Can't make it — my laptop finally updated and now it only opens a blank document titled 'regrets'.",
    scores: [4, 4, 3, 4, 4],
  },
  {
    text: "Sorry, I have to skip — my Wi-Fi died and my hotspot is currently being used by my fridge to order groceries.",
    scores: [5, 3, 3, 4, 3],
  },
  {
    text: "I can't join — my dog ate my meeting link. Not the invite, the actual link. He's in IT now.",
    scores: [5, 4, 3, 3, 4],
  },
  {
    text: "Sorry, I have to miss it — my calendar says I'm in two meetings at once and I picked the one with fewer people who know my name.",
    scores: [5, 4, 5, 3, 3],
  },
  {
    text: "Can't make it — I got locked out of my own house while taking the bins out, and the meeting is inside.",
    scores: [5, 3, 4, 3, 4],
  },
  {
    text: "Sorry, can't join — I set my alarm for the meeting and my phone set it for 3am tomorrow instead.",
    scores: [5, 3, 4, 3, 4],
  },
  {
    text: "I have to skip — my building's fire alarm test is at the same time, and legally I have to stand outside pretending to work.",
    scores: [5, 3, 4, 3, 3],
  },
  {
    text: "Sorry, I can't join — I told my smart speaker to remind me about the meeting and it reminded my neighbour instead.",
    scores: [5, 3, 4, 3, 3],
  },
  {
    text: "Can't make it — my laptop battery is at 2% and the charger is in the meeting room, which I am not in.",
    scores: [5, 4, 4, 3, 4],
  },
  {
    text: "Sorry, I'm double-booked — I have a meeting about this meeting at the same time, and that one has snacks.",
    scores: [5, 3, 4, 2, 4],
  },
  {
    text: "Sorry, I can't join — my meeting link expired, and so did my will to attend.",
    scores: [5, 4, 4, 3, 5],
  },
  {
    text: "Sorry, the meeting moved to my calendar's spam folder and I only check spam on Fridays.",
    scores: [5, 4, 4, 4, 4],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

const ranked = [...CANDIDATES].sort((a, b) => total(b) - total(a));
const winner = ranked[0];

if (winner.text.length < 1 || winner.text.length > 140) {
  throw new Error(`winner is ${winner.text.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`winner (${winner.text.length} chars, score ${total(winner)}): ${winner.text}`);
console.log(`runner-up (${ranked[1].text.length} chars, score ${total(ranked[1])}): ${ranked[1].text}`);
