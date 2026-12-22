# State

- Stage 1 intake and Stage 2 research: done. The owner approved gate.md on 2026-12-22.
- Stage 3 route skeleton: approved by the owner on 2026-12-22 (18 phases, 21 hours, 13 handbook topics).
- Stages 4 and 5: all phases, handbook topics and the level list written, fact-checked and reviewed on 2026-12-22; see audit.md. Status is complete. Nobody has played the guide yet.
- Checks: all 243 coverage items sit in one planned step each. A simulated run met every egg gate, character, boss lock and payment (source-notes/tools/simulate3.mjs, 0 problems). Validator: 0 errors.
- Needed from the owner: a cover image, a Deck test of `00-setup`.

Read next: to-confirm.md, audit.md, stages.md, methods.md. Phase files were edited by hand after build3.mjs, so **don't run** build3.mjs again. Private notes and tools are in source-notes/ (git-ignored).

- Scope: ../intake.md
- source-notes/tools/skeleton3.mjs overwrites phase and handbook files. It refuses to run once a phase has real steps, but it would still overwrite handbook text written before that. **Don't run** build-coverage.mjs or make-skeleton.mjs from the second game.
