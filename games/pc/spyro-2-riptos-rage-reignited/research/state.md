# State

- Stage 1 intake and Stage 2 research: done. The owner approved the research gate and the route skeleton on 2026-12-22.
- Stage 4 writing: done. `00-setup`, phases 01 to 13, all 11 handbook topics, the level list (`data/levels.json`) and one map (`media/trolley-track.svg`).
- Checks: every step compared with the notes by two separate readers, and their findings fixed (2026-12-22). Validator: 0 errors, all 152 coverage items mapped.
- Stage 5 review: passed 2026-12-22, marked complete. Numbers audit in audit.md (326 checks, 0 failed). All 129 steps and 80 threat and plan layers seen open in the app at 1280 × 800 and at 1280 × 712 with the largest text.
- Needed from the owner: a cover image, a Deck test of `00-setup`, and answers while playing (to-confirm.md).

Read next: to-confirm.md, then phase-notes/ for the phase you're changing, methods.md, stages.md. Private notes and tools are in source-notes/ (git-ignored).

- Scope: ../intake.md
- **Don't rerun** source-notes/tools/build-coverage.mjs or make-skeleton.mjs: they overwrite coverage.json and the phase and handbook files. levels2-db.mjs is safe and rebuilds only data/levels.json.
