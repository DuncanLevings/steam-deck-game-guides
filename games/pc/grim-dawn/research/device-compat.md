# Device compatibility — Grim Dawn on Steam Deck

Status: **draft, verified: false (2026-12-21).** Everything here needs the owner's on-device check before `game.json` `device` and the `00-setup` phase are written. Sources: intake/game.md §6 and the private notes `source-notes/systems/device-compat.md` (DC; every URL and date is there).

## Runtime
- Native Windows game run through Proton. ProtonDB: Platinum, 626 reports, score 0.84 (DC; JSON summary, 2026-12-21). Valve's Deck rating: Playable per one weak source (intake), not confirmed; the store API shows no Deck field.
- Crate doesn't officially support the Deck (staff, 2022).
- **Proton version matters since 1.3.0.1** (2026-07): the game can refuse to start with a "requires Steam" error. Reported working: Proton 11.x and GE-Proton 11+; reported bad: Proton 9 and 10.x (one user launched but couldn't load saves). Secondary sources say 1.3.0.3 added a launch option "Compatibility Mode (SteamOS/Linux)"; one user said it errored. **Check on device:** which Proton and launch option starts 1.3.1.2 and loads a save.
- Back up saves before changing Proton versions (one save-loss report).

## Settings (to set in 00-setup)
- Resolution 1280×800; a drifted resolution caused menu offsets in 2022.
- Graphics: only anecdotes (Medium at 15 W for steady frame rate; another player maxed settings at a 45 Hz cap). No source for UI scale, DX11 vs DX12 or a frame cap. **Check on device:** UI scale and readability at 7", and a preset that holds frame rate in busy Grimmest fights.

## Controls
- Full controller support and Steam Input. 1.3.0.0 reworked the controller UI, but a 2026-08 Crate thread still calls inventory, menus and skill binding clumsy; cycling ground items with the D-pad doesn't work under Steam Input.
- Best-rated Deck layouts on SteamInputDB: "Sensible Deck Layout" and "Steam Deck Fixed" (right trackpad as mouse). The official 1.3 layout exists but has few ratings.
- **Check on device:** stash, devotion screen, crafting and Grimarillion's extra stash pages with the chosen layout; whether the touchscreen works as a mouse.

## Saves
- Saves live in the Proton prefix: `steamapps/compatdata/219990/pfx/drive_c/users/steamuser/Documents/My Games/Grim Dawn/save`, with `main` for the campaign and `user` for custom/mod campaigns (secondary sources). So Grimarillion characters likely sit under `save/user`. **Check on device**, and whether Steam Cloud syncs that folder.
- The game saves on its own (no manual save). When exactly isn't sourced; the route's save discipline is "exit to menu" before risky changes, to confirm on device.
- Grimarillion: "As always, backup your characters" before mod updates (G001 post #1). Not tested on Deck by any source.

## Bringing the guide up over the game
- Only ProtonDB anecdotes (older versions): crashes or freezes on focus loss, and a black screen on tabbing out with Proton Experimental (2026-07). Mentioned fixes: turn off "mute audio when not focused", `PROTON_NO_ESYNC=1`, gamescope options. None verified.
- No source covers Deck suspend/resume.
- **Check on device (priority):** open the guide over the game in Gaming Mode 10+ times in a session, plus one suspend/resume, and note any crash, black screen, lost input or stuck cursor.

## Known issues
- The 1.3.0.1 launch problem (above).
- Stutter after hours of play (one ProtonDB report; a Linux user pins the process to all cores).
- Shader cache, battery figures: not found.

## On-device checklist (owner)
1. Proton version and launch option that start 1.3.1.2 and load a save.
2. Grimarillion launches from Custom Game on the Deck; its saves' folder; Steam Cloud.
3. Controller layout choice; stash, devotion and crafting screens usable.
4. UI scale and text readability; graphics preset for steady frame rate.
5. Guide switching and suspend/resume behaviour.
