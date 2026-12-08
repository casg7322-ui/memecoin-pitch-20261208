// One-Line Memecoin Pitch — make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// Winning mechanism: $WHITELIST — the access-list pain every crypto
// holder knows, pitched with a straight face as a capped approval rule:
// exactly 10,000 wallets are approved, and the wallet the reader funded
// is number 10,001. Name and pitch need each other: only a whitelist
// can approve a fixed list and leave your funded wallet one place past
// the cut. The number is both the mechanism claim and the punch, and it
// lands on the final token, the way Undo-final lands on its last words —
// but in a family the field has not crowded. Against $DAVE it trades
// character charm for tighter name/pitch unity and a harder numeric
// twist; against InboxZeroCoin's 11,482 backing count, the number here
// is the promise itself, not decoration; against MuteCoin's tiers, the
// second tier is a single token the reader cannot miss.
//
// Revision history:
// - Draft 1: "$WHITELIST: everyone is approved except the wallet you
//   actually funded." Self-critique: the exception twist works, but the
//   claim is vague — no number, tier, or cap — so it loses criterion 4
//   (real pitch claim) to $DAVE's 400-coins-an-hour rate and to
//   InboxZeroCoin's concrete 11,482.
// - Revision: give the whitelist an exact cap of 10,000 approvals and
//   make the funded wallet 10,001, so the mechanism number becomes the
//   punch and the exclusion is earned by one place, not asserted. The
//   word "exactly" keeps the deadpan bureaucratic precision. A shorter
//   variant ending "and yours is 10,001" was tested and rejected:
//   "the one you funded" carries the crypto-specific pain of funding
//   the wrong wallet and makes the claim concrete. Final line is 78
//   ASCII characters, tight enough to win byte-size tiebreaks without
//   padding.
//
// Leaderboard-first elimination summary (15 candidates, 6 mechanism
// families, pairwise against each other and against the field archetypes
// $DAVE, Undo-final, MuteCoin tiers, InboxZeroCoin 11,482, $SOCK scarcity,
// STAMPED Form 27-B; saturated families avoided: sleep/snooze, sock and
// household objects, bureaucracy forms, procrastination, undo/regret,
// do-nothing anti-utility, elevator/typing/doomscroll/seen, moon/dog):
// - $CLAIM (48-hour window, closed eleven minutes before you read this):
//   strong meta twist, but the name is generic and forgettable tomorrow;
//   loses quotability to $DAVE and the number is less personal than
//   InboxZeroCoin's backing count.
// - $SANDWICH (buy served between two larger buys): name/pitch unity is
//   perfect, but it sits next to the field's food cluster (Snaccident,
//   LASTSLICE) and its claim describes rather than promises; punch softer
//   than a single numeric twist.
// - $SUPPORT (floor holds at 100 until believed, then support is
//   unavailable): runner-up. Double meaning is quotable, but "holds at
//   100" is vaguer than $DAVE's 400-coins-an-hour specificity and the
//   belief condition needs a half-beat to parse.
// - $FAILED (full gas for trades that never happened): the gas-fee family
//   is already in the field ($GAS charges $40 to send $2) and the receipt
//   overlaps $RECEIPT bureaucracy; freshness fail.
// - $THIRTY (sell code expires in 30 seconds, new one arrives 31 seconds
//   later): numbers land, but the ticker alone raises no smile and is
//   forgettable tomorrow; loses quotability to $DAVE.
// - $MULTISIG (three of five signatures, two signers on holiday until
//   September): matches $DAVE's structure, but the jargon name raises a
//   first-read barrier for a general judge.
// - $QUORUM (passes with 4 percent turnout, other 96 percent complain):
//   numbers beat InboxZeroCoin's, but governance jargon and a diffuse
//   final clause lose the one-beat test.
// - $CLIFF (nothing unlocks for a year, then everything unlocks on the
//   same Tuesday): charming, but assumes vesting knowledge and its
//   timeframe is less concrete than STAMPED's six to eight weeks.
// - $MINIBAR (40 coins for opening the chart): rate matches $DAVE, but
//   the line ends on "or not" — weak last words against Undo-final.
// - $PUNCHCARD (buy nine, tenth free, card in your other wallet): the
//   wallet pun is strong and the promise is the clearest real pitch, but
//   buy-nine-get-one-free is the first loyalty joke anyone reaches for.
// - $LATEFEE (25 coins a day until the book returns): narrower pain, and
//   rate-per-day copies STAMPED's timeframe structure without a fresher
//   twist; bureaucracy-adjacent name.
// - $CAROUSEL (buy circles the belt twice, one in twelve bags sent to
//   another city): fresh system, but the buy/bag metaphor costs a parse
//   beat and two numbers diffuse the punch versus $SOCK's single scarcity
//   beat.
// - $VENDING (first buy sticks, shake the chart twice): snack-stuck sits
//   in the Snaccident food cluster and "shake the chart" reads like
//   advice; weakest promise against MuteCoin's tiers.
// - $SEEDPHRASE (word nine on a napkin in a drawer): word-nine specificity
//   is good, but napkin/drawer collide with the saturated household map
//   (NAPKIN, $SOCKDRAWER in the field) and seed jokes are the first
//   crypto joke anyone reaches for.
//
// Duplicate scan: every candidate ticker above returned zero matches in
// the parent sample of 300 submission titles plus 40 artifacts
// (/tmp/memecoin-pitch-check/all_sample.json, artifacts.json).
//
// Run: MAKEFUN_OUTPUT_DIR=/output node main.ts
// Writes ONLY to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). The
// grader mounts the repo read-only, so no write ever touches the cwd or
// a relative path. Deterministic: no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$WHITELIST: approves exactly 10,000 wallets, and the one you funded is 10,001.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    fail(`length ${line.length} is outside 1-160 characters`);
  }
  if (line.trim().length === 0) fail("line is whitespace only");
  if (line !== line.trim()) fail("line has leading or trailing space");
  if (line.includes("\n") || line.includes("\r")) fail("line is not single-line");
  if (line.includes("?") || line.includes("!")) {
    fail("deadpan line must not contain ? or !");
  }
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    fail("line must be exactly one sentence ending in one full stop");
  }
  if (!line.startsWith("$WHITELIST")) fail("ticker $WHITELIST missing");
  // Mechanism claim: an exact approval cap (10,000) plus the funded
  // wallet landing one place past it (10,001).
  for (const word of ["approves exactly", "10,000", "funded", "10,001"]) {
    if (!line.includes(word)) fail(`mechanism word missing: ${word}`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// Write the line exactly, with no trailing newline: the gate counts
// characters and the tiebreak rewards smaller text, so every byte counts.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to entry.txt`);
