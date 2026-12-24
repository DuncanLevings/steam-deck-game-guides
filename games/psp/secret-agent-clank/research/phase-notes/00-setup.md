# Phase note: 00-setup (2026-12-24)

Evidence: `device-compat.md` (PPSSPP facts for UCUS-98697: compat.ini DeswizzleDepth only, issue 21079 particle fix closed 2026-01-05, bloom 19370 open, PR 23201 pending for 2.1, latency settings from ppsspp.org graphics docs); Size Matters `phases/00-setup.md` and its phase note as the model (same install, controls, lockdown paths); state.md (SHA-256, size); text bank menu names (OPTIONS, SAVE 319, LOAD 320, CAMERA & CONTROLS 321, QUIT 323, Camera Left/Right 329, Strafe Controls 450, RESTART CHALLENGE / QUIT CHALLENGE 445-446, LOAD GAME / NEW GAME / CHEATS 455-457, autosave messages 741-748, 823); S005 L240-248 (Start → Options → Save; Challenge Mode overwrites the active save).

## Decisions
- Order: update, disc, picture, stick, controls, Steam shortcut, saves, lockdown, reset and clean exit, R4 step, latency, new game (lockdown → reset/exit → app-switching as guide-authoring requires).
- Global PPSSPP settings (stick, mapping, lockdown) written as "check, already done for Size Matters".
- Two-file plan (active + finished-story backup in 26), per skeleton.
- Retry = PPSSPP Reset (L4) then LOAD GAME; game QUIT also allowed; RESTART CHALLENGE allowed in challenges (game-native).
- Latency step added from the stub plan (Gem Wing check); settings only if presses land late.
- Size Matters save check on the Special menu: told to leave alone (owner exclusion).
- No Size Matters-style three-file plan: only one Challenge Mode run.

## verify (in steps)
picture (Deck speed incl. gondolas, bloom at 1x), controls (right-stick direction, Camera Left/Right, Strafe Controls), Steam shortcut (exact launch string), saves (autosave timing only), app-switching (sleep/wake with PPSSPP), latency (timing feel only).

Confirm pass 2026-12-24: lockdown hotkey names and latency setting names settled from PPSSPP v2.0.2 source (W03, `confirm-web.md` §1-2); lockdown `verify` removed. Save files = 5 (DATA0-DATA4, D01 BOOT code, `confirm-code.md` §4); the saves `verify` now asks only when auto-save fires.
