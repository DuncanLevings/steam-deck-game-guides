# State

- Stage 1 intake and Stage 2 research: done. The owner approved gate.md on 2026-12-22.
- Stage 3 route skeleton: written, **waiting for the owner's approval** (2026-12-22). 18 phases, 21 hours, 13 handbook topics; see skeleton-coverage.md. Phase and handbook files are stubs.
- Checks: all 243 coverage items sit in one planned step each. A simulated run met every egg gate, character, boss lock and payment (source-notes/tools/simulate3.mjs, 0 problems). Validator: 0 errors.
- Next after approval: Stage 4. Read writing-style.md, write 01-basics and 00-setup, then each phase after its own research pass. Ask before changing an approved phase time.
- coverage.json gets its steps as the phases are written.
- Needed from the owner: a cover image, a Deck test of `00-setup`.

Read next: skeleton-coverage.md, stages.md, methods.md, to-confirm.md. Private notes and tools are in source-notes/ (git-ignored).

- Scope: ../intake.md
- source-notes/tools/skeleton3.mjs overwrites phase and handbook files. It refuses to run once a phase has real steps, but it would still overwrite handbook text written before that. **Don't run** build-coverage.mjs or make-skeleton.mjs from the second game.
