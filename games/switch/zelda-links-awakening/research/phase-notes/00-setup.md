# Phase notes — 00-setup

Research pass 2026-12-22, from device-compat.md only (no new browsing).

- Stub audited against DC-010 to DC-083: all nine planned steps written, ids unchanged.
- Install and pinning: DC-010 (asset name, sha256), DC-011 (no nightly), DC-012 (non-Steam shortcut, `APPIMAGE_EXTRACT_AND_RUN=1`), DC-013 (`LARECOMP_NO_UPDATE_CHECK=1`). Both variables go on one launch-options line. Desktop steps (Konsole `sha256sum`, Dolphin "Is executable", Steam "Add a Non-Steam Game") are standard SteamOS/KDE.
- Requirements and files: DC-014, DC-015, DC-016, DC-030 (data folder), DC-003/DC-004 (1.1.0 = 1.0.1 code), DC-002 (1.0.0 lacks the beach soft-lock fix).
- Lockdown: DC-040 to DC-045. Tabs named from DC-041; Cheats contents DC-042; Gameplay and Difficulty levers DC-043; community-mod options and blur DC-044 left at default (owner declined blur toggle, intake). Randomizer tab added to the "leave off" list (DC-041 names it).
- Menu combo: superseded by the controls pass below (the View + Menu shortcut is now cleared).
- Button names: superseded by the controls pass below.
- R4 step follows guide-authoring wording order (start order and Cancel, R4 shows/returns with Gaming-Mode pause, never Exit Game, then game-specific). R4 free per DC-063 (check in Steam layout if it fails). Pause on focus lost and Allow background inputs left off per stub (DC-060). Frozen-game recovery relies on DC-032 (saves committed atomically at the in-game save) and DC-051 (Reset Game). Verify: freeze/resume and sleep/wake untested (DC-061, DC-062).
- Save/reset/exit: DC-080 (Plus → R → System → Save/Load; secondary sources plus LAS code for Load), DC-081 (Load as the reset), DC-051 (Reset Game fallback), DC-052 (clean exit). Saves need no wait after saving (DC-032), unlike RetroArch.
- Death count: DC-082 + R01 F1.1–F1.4 (S120, S122): options exist to continue without saving; counter behaviour for unsaved deaths unknown. Step kept as a spare-file test with `verify`.
- Hero Mode file: DF-001, DC-083, SY-090.
- Decision: the spare file used for the save/reset practice and the death test goes in the last slot; the real file in the first.

## Controls pass (Stage 4, 2026-12-22)

- Settled the Switch buttons (DC-084 to DC-086) and LAS Recomp's mapping (DC-088: by position, so Switch A = Deck B, Switch B = Deck A, X = Deck Y, Y = Deck X, L/R = L1/R1, Plus/Minus = Menu/View). Button icons default Auto repaints the game's prompts to Xbox letters (DC-089).
- Decision: the guide keeps Switch names everywhere (about 190 uses across the pack), and `00-setup-lockdown` sets **Button icons → Nintendo** so the game's prompts match the guide; 02-basics → Controls gives the Switch-to-Deck table. Cosmetic setting only, no gameplay effect. Alternative if the owner prefers Deck letters on screen: leave Auto and rename every button in the pack.
- Save discipline fix: the rule in guide-authoring.md → Save discipline forbids menu combos on Start + Select. `00-setup-lockdown` now clears Shortcut 2 (View + Menu) in Settings > Controls > Configure inputs > LAS Menu (the Deck's Y clears; Home stays as Shortcut 1 because LAS Recomp keeps one), binds **L4 → keyboard F1** in Steam Input (F1 always toggles the menu, DC-091/DC-092; R4 left for the guide), and names Reset → Reset and Quit → Quit as the only entries used (DC-090). Step title changed; id unchanged. Reset/Quit wording updated in `00-setup-app-switching`, `00-setup-reset-and-exit`, `00-setup-death-count-check` and handbook 02-basics.
- Steps given button names: 01 sword/spin/shield, 05 Power Bracelet lift (A), 10 Boots dash (L) and dash-jump, 15 dive (B), handbook 03 dash attack. Crane-game buttons (01, handbook 08) left as "the prompted buttons": the only source is Game Boy-era. Ocarina song choice left as "use it and choose the song" (DC-087).
- Like Like eats the ordinary shield (DC-093): added to handbook 03 (enemy list) and 06 (shield section).

## To confirm
- `00-setup-lockdown`: L4 bound to keyboard F1 in Steam Input opens and closes the LAS Recomp menu in Gaming Mode (DC-092). To be confirmed while playing.
- Ocarina song selection input in the remake (DC-087), and the crane-game buttons. To be confirmed while playing.
- `00-setup-game-files`: exact first-launch setup screens and wording (README-level evidence only, DC-014, DC-016). To be confirmed while playing.
- `00-setup-app-switching`: freeze/resume 20+ times and one sleep/wake with LAS Recomp (DC-062). To be confirmed while playing.
- `00-setup-death-count-check`: remake Game Over labels and whether an unsaved death changes the grave-icon count (existing to-confirm "Game Over labels and the death count"). To be confirmed while playing.
