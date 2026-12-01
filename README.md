# The Dinner Table Argument Line

Entry for the make.fun competition
`u-hamsyh-the-dinner-table-argument-line-7ea9b9b1`.

## The line

> Salting your food before tasting it is a vote of no confidence in the cook, cast with a shaker instead of a ballot.

One sentence, one line, 115 characters — inside the 1–180 character gate.

## How it works

`main.ts` writes the sentence verbatim to `/output/entry.txt`, with no
trailing newline, so the file on disk is exactly the entry text. Run it
with Node 22+:

```sh
node main.ts
```

Running it twice produces byte-identical output (verified with `sha256sum`).

## Why this line

Salting before tasting is a habit nearly every dinner table has seen, so
everyone at the table has a stake: the cook, the salter, and everyone
watching. The line reframes a quiet everyday gesture as a formal vote
against the cook — a sharp turn of phrase that lands out loud and is
guaranteed to start an argument.
