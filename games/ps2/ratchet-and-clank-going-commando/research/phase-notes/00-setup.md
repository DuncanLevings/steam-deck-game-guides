# Phase notes — 00-setup

Research pass 2026-12-22. Evidence: `device-compat.md` (OpenRAC launcher 1.2.0 tag and develop docs, Steam Deck Pack repo, PCSX2 GameIndex), `mods.md`, the first game's `00-setup` (same launcher; its structure reused, text rewritten for this game).

## Settled for this phase
- Disc id `rac2/ntsc2`; Add to Steam writes `--play rac2-ntsc2` (device-compat, tag `steam.rs`).
- Steam Deck Pack setup script is first-game only: not used. Pack camera off, button icons Always gamepad (plan, device-compat).
- Card folder `memcard/SCUS_972.68/BASCUS-97268RATCHET/`, 4 slots. The first game's card folder `memcard/SCUS_971.99/BASCUS-97199RATCHET` is read for the Barlow free weapons (RAC2_NOTES; data.md P2-1).
- **Saving (new, decomp):** the game autosaves (slot argument 0 of `MemcardSave`, 154 call sites): on planet travel (`002E7018.c:95`) and at story triggers and checkpoints (`0032EB28-trigger-g8.c:167, 191`, level files). Its menu has **Save Game**, **Load Game** and **Quit Game** (text block 1; "Auto-save has been disabled" messages exist). Exact menu path not read: step says "pause menu" and the owner confirms.
- Quit: the port adds an **Exit** row on the main menu (tag `exit_menu.cpp`). No soft-reset combo.
- Developer shortcuts: same `global.ini` as the first game.

## verify (to-confirm.md)
- Play without developer tools on v2.00; the Steam entry loads mods (device-compat Open).
- Camera with the pack on: one input or two.
- R4 switching with OpenRAC (as for the first game).
- Pause-menu path to Save Game.
