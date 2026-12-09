# Late Again: The One-Line Excuse-Off

One-line excuse for arriving late, written by `main.ts` to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## Entry

> Sorry I'm late; the self-checkout accused me of stealing a lime and I refused to leave until it apologised.

- 107 characters, 1 sentence, 1 line — inside the 1–140 char gate.
- Why this line: a trivial accusation (stealing a lime) escalates into a petty,
  stubborn standoff with a machine — a concrete, specific, relatable delay
  with a sharp turn of phrase, not a stock traffic/alarm excuse.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (runs TypeScript as-is). No dependencies, no network,
no files read outside this repository. Deterministic: every run writes the
same bytes.

## Test

```sh
node main.ts && sha256sum /output/entry.txt
```

See `TEST_RESULTS.md` for the verified two-run byte-identical check.
