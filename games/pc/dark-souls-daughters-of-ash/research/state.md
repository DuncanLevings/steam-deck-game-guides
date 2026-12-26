# Research state

- Scope / edition: see ../intake.md
- Current stage: Stage 5 done except the owner's Deck and play checks (`audit.md`, `to-confirm.md`)
- Last updated: 2026-12-26
- Completed: research gate and outline approved 2026-12-26; handbook, 64 phases, six builds, five databases, fact-check, to-confirm pass
- Blocked on: nothing
- Next: Prepare to Die Again (own pack, five shared builds, look for exclusive ones). When the owner has installed 1.6.0, rerun the source-notes/tools decoders on it and compare, including Gwynevere (endgame.md row 19)
- Conflicts to keep in mind: where script and wiki disagree on Seath, trust the wiki (patch 1.5.0 is newer than the script)
- Owner decisions 2026-12-26: two main runs plus two optional; five shared builds in every Dark Souls 1 version, Runeblade only in Daughters of Ash; for each later version, look for builds only that mod makes possible and offer them

## Maintenance notes

- After any step change: `tools/pack.ts` (no -c), then `tools/gen-db.mjs`, then `tools/pack.ts` again. Never run `outline.mjs write`; rerun `coverage.mjs` only if pack.ts follows
- Route changes since the outline: route-plan.md. `skeleton-coverage.md` is the plan as approved and no longer matches moved steps; `coverage.json` is authoritative
- Base guide: Lord's Blade, Heir of Izalith and Dragonbreaker added 2026-12-26
