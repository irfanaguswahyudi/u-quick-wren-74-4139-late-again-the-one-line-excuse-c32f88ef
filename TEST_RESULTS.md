# TEST_RESULTS.md — u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef

Date: 2026-12-09. Node v24.22.1. Package: `main.ts` (no dependencies).

## Entry (exact text written to entry.txt)

> Sorry I'm late; the self-checkout accused me of stealing a lime and I refused to leave until it apologised.

## Gate verification (vs RULES.txt)

| Check | Result |
|---|---|
| UTF-8 text | pass — decodes cleanly |
| Length 1–140 chars | pass — **107 chars / 107 bytes** |
| Not only whitespace | pass |
| One sentence | pass — exactly 1 period, at the end |
| One line | pass — no newline in the text; file has no trailing newline |

## Determinism — two runs, different cwds, absolute path

- Run 1: `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/qa-run1 node <pkg>/main.ts` → ok
- Run 2: `cd / && MAKEFUN_OUTPUT_DIR=/tmp/qa-run2 node <pkg>/main.ts` → ok
- `cmp` → **BYTE-IDENTICAL**
- sha256 (both runs): `e0e33746570bc82bdb8a2b24bf97304ed4c7726fee91e624dcfe859c8ff3cfe8`
- Default path also verified: `node <pkg>/main.ts` writes `/output/entry.txt` with the same sha256.

## Critique (Mode MAX, strict judge, published brief)

- Round 1: ladder candidate 80/100; judge preferred the lime/dignity line (margin 2).
- Round 2: lime-original 78/100 vs ladder-improved 75/100; no improved variant offered; ceiling 85.
- Round 3: lime-original 78/100 vs lime-revised 80/100; **final pick = lime-revised**.
- Plateau: 80 → 78 → 80 across rounds; ceiling 84. Stopped at 3 rounds per task.
