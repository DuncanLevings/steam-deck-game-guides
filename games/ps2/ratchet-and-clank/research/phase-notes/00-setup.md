# Phase notes — 00-setup (and handbook 02-07)

Written 2026-12-21 (Stage 4). Library first: device-compat.md, mods.md, source-notes/device-*.md, systems.md (saving), difficulty.md. Four D003 pages re-read for exact UI names (budget: 5 fetches, used 5):

| Page | Used for |
|---|---|
| openrac.dev/mods/steam-deck-pack | Mods → Add a mod; setup_deck.py at `extras/tools/` in the built `steam_deck_pack` package; options `--game --data --package --output --version --dry-run`; no overwrite; Add a Non-Steam Game, All Files, Proton off; template "Gamepad with Mouse Trackpad"; back buttons L4 A, R4 X (wrench), L5 Y, R5 RB; gyro while right stick touched; right pad click A; left pad D-pad; in game Pause → Options → Steam Deck (gyro/trackpad, 25-200%, invert); presets; start.sh uses its own settings and plugin list, leaves launcher saves alone; overlay/suspend/quit undocumented |
| openrac.dev/install | Download for Linux (x86-64 AppImage ~349 MB); DEV builds unstable; ISO set-up |
| github OpenRAC docs/port/CONTROLS.md | `<data home>/openrac/controls/global.ini`; shortcut names and defaults (level select F1, pause F5, step F6, slower F7, faster F8); empty value unbinds, deleting a line restores the default; also editable in launcher Settings → Controls; DualShock mapping PadSouth = Cross etc. |
| github OpenRAC docs/port/SETTINGS.md | settings at `~/.local/share/openrac/settings/<id>.ini`; `menu_button` default `start+back`, `paddle1` = R4; `mute_unfocused`; no quit, save-state, rewind or speed setting in section 1 |
| github OpenRAC launcher/README.md | disc folder two levels deep, `.chd` accepted; Set up from your disc → Build the game → Play; Remove the set-up keeps saves; Mods tab switch per mod, **Mods switch under Play off by default**, Add from a link; Saves panel, editor with Undo, `.backup_<time>` files beside the card; memcard at `~/.local/share/openrac/memcard/<serial>/` |
| openrac.dev/llms-full.txt (6th, for the RA question) | no RetroAchievements/rcheevos support mentioned; only community "HD Achievements" mods (PS3 trophy ports); Save Manager mod offers "manual saving" (suggests the base game has none) |

## Decisions
- AppImage extracted with `--appimage-extract` into `~/Applications/OpenRAC/app` (standard AppImage behaviour; the pack refuses `/tmp/.mount_*`).
- Mod step only shows with a mod on (`when="mod:lock-strafe | mod:steam-deck-pack"`); pack-only steps carry `when="mod:steam-deck-pack"`; without the pack the launcher itself (`AppRun`) is the Steam shortcut.
- Our layout: the pack's bindings minus R4; wrench stays on Square (Deck X).
- Lockdown empties the five developer shortcuts (level select, pause, step, slower, faster); screenshot, volume, FPS etc. are harmless and left. `menu_button` stays `start+back`.
- No reset combo exists: restart = quit and relaunch (continues from the last autosave). Deaths return to a checkpoint and never save (systems.md).
- Launcher backups: data safety only (gate decision). Save editor and Undo: never.
- PCSX2 fallback kept as an optional info step; its lockdown is not researched, so the step tells the player to ask for it before using PCSX2.

## Handbook evidence
- 02-basics: controls S002 L302-338, S004 L60-126; Nanotech data.md T3 (4,001/30,001); autosave systems.md (48 memcard_Save sites); death/ammo difficulty.md; Lock-strafe and Steam Deck Pack in variants only (mods.md, pack page).
- 03-weapons: data.md T1 and data/weapons.json (db links); Persuader rule D001 + stages.md §15; gold rooms C-CM-4, S007 F04; RYNO stages.md §7; PDA stages.md §17.
- 04-gadgets: stages.md (sources and prices; D001 for gadget prices), S004 controls for packs, systems.md Gadge-Bots.
- 05: data.md T2 counts; skill-points-decomp.md (Speedy time, Girl Trouble input rule, cumulative counters, Qwarktastic blast kind, Blimpy); revisit gates stages.md A/B; Sneaky missables.md.
- 06: S004 hoverboard/jet/Giant Clank controls; decomp Tricky/Magician/Speedy; approved Kalebo respawn method S002 L3958-3982; exclusions systems.md; RA extras extract-RA.md.
- 07: difficulty.md C-CM-1..8; farms S002 L4215-4226 (Kerwan), L4275-4286 (Gemlik), gate approval; RA rules raw R-A01 L1715-2326. The first-10 / last-9 split is mapped onto the game's level numbering (data.md T2: levels 0-9 vs 10-18), which matches 10 and 9 exactly; not stated by name on the RA page.

## Gaps (to-confirm.md)
- 00-setup-install-launcher, -deck-pack, -steam-shortcut, -lockdown, -app-switching, -saves, -reset-and-exit, -pcsx2-fallback: verify flags (no Deck report of OpenRAC; pack untested; setup tool paths and `--version` value; pack's own controls/settings folder; quit path; sleep/wake; manual save).
- **Route-level: OpenRAC shows no RetroAchievements support.** The 178 RA achievements are part of 100% (gate decision), but RA unlocks need an RA-enabled runtime (PCSX2 has RetroAchievements built in). Not settled; raised to the lead.
- Lock-strafe on the hoverboard (L2/R2 are trick buttons): unknown; no variant text written beyond the mod's own description.
