# Phase notes — 00-setup

Research pass 2026-12-21, from the library only (plus two code reads).

- Runtime, cores, lockdown, keyboard keys, clean exit, autosave interval: device-compat.md SD-ALTTP-01 to 19, reusing the Fire Emblem Sacred Stones Deck setup (games/gba/fire-emblem-sacred-stones/research/device-compat.md SD-01 to SD-14b). Menu names from RetroArch 1.22.2, as in that pack.
- Soft-patching with Snes9x: settled 2026-12-21. The libretro Snes9x core sets `need_fullpath = false` (libretro/snes9x `libretro/libretro.cpp`), so RetroArch loads the ROM into memory and applies a same-named `.bps` (device-compat SD-ALTTP-04).
- Controls, from the game code (zelda3 `hud.c` Hud_NormalMenu, `dungeon.c` in-game menu handler, `messaging.c` map, `player.c`): B sword, Y item, A action, X map (L/R zoom the map), Start item menu, Select the save menu (once the opening is past, `sram_progress_indicator`). Redux: L/R cycle the Y item (mods.md MD-010).
- Saving (DA-020): Select → Continue / Save and Quit; Game Over → Save and Continue / Save and Quit / Continue (Continue doesn't write the save). No soft-reset combo (DA-022), so Reset Content on R3 is the only reset; the guide's soft-reset table entry for SNES doesn't apply to this game.
- Save slots: three file slots on the file select; a pre-Ganon copy guards against the credits overwrite (MI-021, EN-040).
- Redux patch: repo-current `patches/Link to the Past Redux.bps` (owner decision, gate.md), base CRC32 777AAC2F (mods.md MD-002/003). No optional IPS, no MSU-1.
- Planned-step changes from the skeleton: `00-setup-menu-button` merged into `00-setup-install` (the menu button has to be set before the first load, as in the FE8 pack). Coverage: none.
- verify: only `00-setup-app-switching` (R4 with RetroArch, sleep and wake: device tests, listed in to-confirm.md).
