# Research state

- Scope: US rev 0, S rank on 26 chapters and 38 Trial Maps, all offline medal goals as optional grinds. See [intake](../intake.md).
- Stage: **Stage 4, writing.** Research gate and route skeleton approved on 2026-12-21. Skeleton and budgets: [skeleton-coverage.md](skeleton-coverage.md).
- Written: setup, all 7 handbook topics, the `units` and `maps` databases, chapters 1 to 5.

## Next

1. Chapter 6 onwards, in order. Check each source route against the ROM board first (`tools/board.mjs`) and add a file to `phase-notes/`. Don't run `make-skeleton.mjs` now that steps exist.
2. Then Trial Maps, then medals.
3. Regenerate databases only with `tools/make-databases.mjs`.
4. After this guide: diff The Dawn After Ashes against this ROM for its `delta.md`.

## Read first

[stages.md](stages.md), [systems.md](systems.md), [difficulty.md](difficulty.md). Tools and raw captures are in `source-notes/` (git-ignored).
