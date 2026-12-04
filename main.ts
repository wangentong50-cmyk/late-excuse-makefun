// Funniest Late Excuse: One Sentence, Judged — make.fun entry.
// The excuse escalates a snooze into science fiction: the alarm did
// not fail, it won an argument about what "morning" means and snoozed
// me into an alternate timeline where the meeting already started.
// Writes one original excuse to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sorry I'm late — my alarm and I disagreed about what "morning" means, and it won by snoozing me into an alternate timeline where the meeting started without me.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
