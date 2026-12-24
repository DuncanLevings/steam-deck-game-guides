# Research state

- Scope: Dual Strike+ 1.10.8 on default settings. See [intake](../intake.md).
- Stage: **5 done, guide complete** on 2026-12-22. Validator, data audit ([audit.md](audit.md)) and app check at 1280×800 and 1280×712 with the largest font passed. Not play-tested: 218 steps are flagged in [to-confirm.md](to-confirm.md).
- `coverage.json` is filled by `source-notes/tools/gen-research-plus.mjs`, which refuses to run once steps are mapped.

## Next

1. Fold in what the owner finds while playing: fix the step, clear its `verify`, rerun `list-verify.mjs`.
2. The checks that matter most early: the balance check in `00-setup`, the first War Room save test (`w01-spann-island-save-test`), and one short Versus battle against the play medals.
3. Ten AW1 maps and AW2 maps 12 and 22 may not allow an S on Hard. Their S steps say so.

`source-notes/tools/make-extras.mjs` rewrites the p, g, m, v and x phases: edit the script, not those files. `make-databases-plus.mjs` rewrites `data/`.
