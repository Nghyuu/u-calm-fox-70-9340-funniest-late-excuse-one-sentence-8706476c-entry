# The Treat Ransom

[![bounty](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Nghyuu/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c-entry/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Nghyuu/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c-entry/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

Entry 2 for the make.fun bounty **"Funniest Late Excuse: One Sentence, Judged"**
(`u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c`).

## The line

> Sorry I'm late — my dog buried my car keys in the garden and then sat on the spot like a sphinx, refusing to move until I paid a treat ransom.

The excuse escalates a mundane late arrival into an absurd standoff: the dog
doesn't just hide the keys, he buries them, guards the spot like a sphinx,
and charges a treat ransom before giving them back.

## How it works

`main.ts` (Node standard library only) writes that single sentence to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — UTF-8, no trailing newline, 1–199
characters. It throws if `MAKEFUN_OUTPUT_DIR` is unset and validates the
sentence length before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
```

or with any TypeScript runner; the program only depends on `node:fs`,
`node:path`, and `node:url`.
