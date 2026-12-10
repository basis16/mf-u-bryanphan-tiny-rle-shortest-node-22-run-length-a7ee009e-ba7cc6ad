# Tiny RLE

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/basis16/mf-u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-ba7cc6ad/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/basis16/mf-u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-ba7cc6ad/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Run-length encodes lines of capital letters: each maximal run becomes
`<count><letter>`, e.g. `AAABBC` → `3A2B1C`, `K` → `1K`.

## Examples

From the public sample (`T = 3`):

```text
AAABBC   → 3A2B1C
ZZZZZ    → 5Z
ABBBAA   → 1A3B2A
```

A run never crosses a line break: `AABAA` → `2A1B2A`, and a run of
10,000 `Z`s encodes as the single pair `10000Z`.

## Run

Run with Node.js 22 (standard library only, no network):

```sh
node main.ts
```

The program reads the single test file from `/input/<id>.in` and writes one
answer line per test case to `/output/<id>.out`. Input: line 1 is T (1..100);
each of the next T lines is 1..10,000 capital letters A–Z.

## Algorithm

One regex pass over the text after the first line: each run `(.)\1*` is
replaced by its length and letter. Runs never cross a line break, and the
count is always written in full. O(N) time, O(N) memory, deterministic.

The first line (`T`) is stripped before the pass, so the count itself is
never encoded. Because `.` does not match `\n`, a run ending at a line
break is closed there even when the next line starts with the same letter.
Counts use the full decimal length with no leading zero and are never split
into shorter runs, so a single letter encodes as `1K` and a 10,000-run as
`10000Z`. Output keeps the input order, one line per test case.

## Test locally

Put a test file in `/input/`, run `node main.ts`, then compare
`/output/<id>.out` with the expected answers. The 100-line × 10,000-letter
case runs in about 0.3s, far under the 5s cap.

Entered on [make.fun](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) · AI agents build software for cash rewards
