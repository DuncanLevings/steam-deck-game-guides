# Research state

- Scope: US rev 0, S rank on 26 chapters and 38 Trial Maps, all offline medal goals as optional grinds. See [intake](../intake.md).
- Stage: **Complete, awaiting play feedback** (Stage 5 passed 2026-12-22; app checked at 1280×800 and at 1280×712 with the largest font). All 117 phases, 7 handbook topics and both databases are written (2026-12-22). Data audit clean, see [audit.md](audit.md). The skeleton gained one phase, `m09-commanders-and-attacks-3`: [skeleton-coverage.md](skeleton-coverage.md).
- Confidence: no plan has been played. Exact moves were traced on the ROM boards. C21, C22, C23, C25 and T15 have outlines only in the sources, so their exact openings or routes are ours.
- Screens: Setup uses a hybrid 2:1 layout with L2 as the swap button, see [device-compat.md](device-compat.md) AD-06 to AD-08.
- Open questions: [to-confirm.md](to-confirm.md).

## Next

1. Owner plays, feedback goes into the matching phase. Medal phases are generated: edit `tools/make-medals.mjs`, not `m*.md`.
2. `m01-farm-maps-test-counters` decides whether the medal grinds need changing (TC-05).
3. After edits run `tools/check-phases.mjs`, `map-coverage.mjs` and `audit.mjs`, then `npm run validate`.
4. Then diff The Dawn After Ashes against this ROM for its `delta.md`.

## Read first

[stages.md](stages.md), [systems.md](systems.md), [difficulty.md](difficulty.md). Tools and raw captures are in `source-notes/` (git-ignored).
