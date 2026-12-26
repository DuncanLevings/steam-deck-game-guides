# Phase note: 00-setup (Stage 5 review, 2026-12-25)

Evidence: `device-compat.md` (00-setup plan: RPCS3 build, database config, issue fixes, pad and shortcut names from the RPCS3 source), `confirm-code.md` #1 (difficulty select ungated), #2 (post-game), #7 (save manager), `difficulty.md`; disc text banks (pause SAVE/LOAD, "Create a new saved game.").

## Steps
- `00-setup-install`, `-firmware`, `-add-disc`: `device-compat.md` (October 2026 freeze fix, firmware 2.41 from PARAM.SFO, BCES00301 v01.01, `.dkey` beside the ISO).
- `00-setup-config`: RPCS3 database settings for this serial, RPCS3 wiki (P04), forum pastes (P05-P06). Verify: device only.
- `00-setup-pads`, `-lockdown`, `-focus`, `-steam`: RPCS3 source (shortcut names, PS default binding, focus options, `--no-gui --fullscreen`). Verify on pads, focus, steam: device only.
- `00-setup-app-switching`, `-motion`: R4 test with another game; EmuDeck manual, RPCS3 issue 13196, disc tilt prompts. Verify: device only.
- `00-setup-saves`: **verify removed this pass.** The EBOOT imports `cellSaveDataListSave2` and `cellSaveDataListAutoSave` (NIDs found in the import table), so a hand save opens the system save list, whose new-save entry is the core text "Create a new saved game."; autosaves go to the current slot (`confirm-code.md` #7). Autosave events mapped from the 87 Lua `request_auto_save` lines (see `to-confirm.md` Resolved, T-AUTOSAVE). Text now says "most" Smuggler purchases: the Alpha purchases on Hoolefar (`npc_island/scene_postbattle_smuggler.lua`) and on the barge (`prologue/scene_smuggler.lua`) don't request a save.
- `00-setup-reset`: no soft-reset combo (none in the scripts or EBOOT bindings); RPCS3 Restart with an empty savestates folder.
- `00-setup-new-game`: `confirm-code.md` #1 and #7 (save created after the difficulty slide).

## Review
- Lockdown and clean-exit steps present; no save-state wording outside the lockdown.
