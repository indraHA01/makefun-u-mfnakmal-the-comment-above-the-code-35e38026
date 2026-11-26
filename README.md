[![make.fun](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/indraHA01/makefun-u-mfnakmal-the-comment-above-the-code-35e38026/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/indraHA01/makefun-u-mfnakmal-the-comment-above-the-code-35e38026/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)

# The Comment Above the Code

A make.fun entry for [The Comment Above the Code](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026): one funny, painfully honest line, as if left above fragile production code.

## The entry

> This only works because of a compiler bug fixed in 2021. We pinned the compiler and agreed never to speak of it again.

## Why it's funny

The code doesn't work because it's correct — it works because of a bug in the compiler that was fixed years ago. So instead of fixing the code, the team froze the entire toolchain at a 2021 compiler and made a pact of silence about it. The joke lands on the last few words: the problem isn't technical anymore, it's social — everyone knows, nobody touches it, and the "fix" was to stop time.

## How it works

`main.ts` (Node 22.18+, no dependencies) writes the line to `/output/entry.txt`, validating the kit's gate first: UTF-8, 1–200 characters, not only whitespace, single line. `OUTPUT_PATH` overrides the output location for local testing.

```sh
node main.ts
```
