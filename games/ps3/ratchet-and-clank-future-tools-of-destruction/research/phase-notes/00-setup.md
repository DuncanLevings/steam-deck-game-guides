# Phase note: 00-setup (2026-12-24)

Evidence: `research/device-compat.md` (00-setup plan, RPCS3 build and freeze fix, language bug, database config, desktop Linux report), RPCS3 source (settings tab and option names, game-list menu entries, shortcut defaults and clear buttons, SDL PS default binding, savestates path, `--no-gui`/`--fullscreen`), the game's text bank (pause menu SAVE / OPTIONS / CONTROL OPTIONS, CONTROLLER MOTION SENSORS, AUDIO MODE, auto-save notice). Model: `games/psp/secret-agent-clank/phases/00-setup.md`.

## Decisions
- No `::area` bands (device setup). 14 steps in the device-compat order; R4 step is `00-setup-app-switching` with guide-authoring's wording.
- Save-state routes closed: shortcuts Savestate, Savestate 1-4, Open Home Menu, Toggle Framelimit cleared; PS button cleared (home menu has a save-state page); savestates folder kept empty so Restart never resumes one; game-list SaveState entries and Manage Game Patches are rules of play.
- Retry is Restart (Ctrl+R on L4 long press) or Exit Game and boot again, then load the in-game save. Restart kept because it boots fresh with no savestate present.
- Motion sensors off in game options: everything but the Tornado Launcher works on the stick. Gyro workaround offered as an optional test only.
- Two-file plan; the Challenge Mode save is made in the finale phase.

## verify (in steps)
- config: Deck frame rate; pads: PS clear persists and rumble; steam-shortcut: `--no-gui` ISO boot; focus: focus-loss pause in Gaming Mode; app-switching: sleep/wake with RPCS3; motion: Deck gyro for the Tornado Launcher.
