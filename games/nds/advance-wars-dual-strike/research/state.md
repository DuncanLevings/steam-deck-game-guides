# Research state

- Scope: the untouched US game, with the Sturm patch 1.11.91 as an optional toggle. See [intake](../intake.md).
- Stage: **5 done, guide complete** on 2026-12-22. Validator, data audit ([audit.md](audit.md)) and app check at 1280×800 and 1280×712 with the largest font passed. Not play-tested: 87 steps are flagged in [to-confirm.md](to-confirm.md).
- `coverage.json` is filled by `source-notes/tools/gen-research.mjs`. Don't rerun it once steps are mapped: it would clear them.

## Next

1. Fold in what the owner finds while playing: fix the step, clear its `verify`, rerun `list-verify.mjs`.
2. The mission 1 save test and the medal counter test come first, because they decide how long the medal phases take.
3. Dual Strike+ follows this pack. It needs its patch file from the owner.

`source-notes/tools/make-grinds.mjs` rewrites the p, g, m and x phases: edit the script, not those files.
