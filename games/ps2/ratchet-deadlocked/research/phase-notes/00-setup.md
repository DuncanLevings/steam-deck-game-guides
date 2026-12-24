# Phase note — 00-setup (and the handbook)

Written 2026-12-23, Stage 4.

## Evidence
- Device: `intake-findings.md` §1 (OpenRAC reaches the main menu only), §2 (patch file SCUS-97465_9BFBCD42.pnach: 16:9 and a split-screen-only 60 FPS patch), §3 (GameIndex SCUS-97465 fixes applied automatically; software-renderer texture issue → hardware renderer). Disc serial and CRC from the intake's own read of the image.
- PCSX2 lockdown: carried from the first game's settled research (`games/ps2/ratchet-and-clank/research/phase-notes/tc-web.md` § 00-setup-pcsx2-fallback: hotkey defaults F1/F3/F2/Shift+F2, Open Pause Menu Escape, Save State On Shutdown default off, Save State For Resume box, Exit Without Saving, no rewind in PCSX2). Speed hotkeys (turbo, slow motion, frame advance, frame limit) added to the clear list: they could help timed challenges.
- Saving and loading: S003 L107-120 (auto-save on landing at DreadZone Station; pause → Options → Load; difficulty asked on load). Difficulty chosen on New Game, Exterminator shown as ???? until the story is finished (S003, data T3).
- Controls: S001 L210, L230, L401-403, L1975; S002 B312-342, B878 (Lock-Strafe scheme; Charge Boots L2 twice; Swingshot R1; map R3/Select; wrench throw L2+Square; d-pad bot orders). No full control table exists in the library, so the handbook gives only these and points to the in-game controls screen.

## Decisions
- L4 → keyboard Escape (PCSX2 Open Pause Menu) so reset and clean exit are reachable in Gaming Mode; R4 stays free. Open Pause Menu is the only hotkey left bound; its Load/Save State entries are a rule of play (they can't be removed).
- Memory card: a new 8 MB card in Slot 1 (no earlier-game saves, owner default).
- Steam entry uses `-fullscreen -batch` so quitting the game closes PCSX2.
- Handbook: all numbers from data.md T1-T7 and stages.md; skill-point bolt rewards totalled from S003 (165 rows, 367,900 bolts; handbook says "about 368,000"). Armour stats, vehicle stats, bot-weapon effects, skin prices, the bolt-multiplier climb rate and the alpha-mod source in the story are stated as not decoded.

## Verify (steps)
- `00-setup-picture`: Deck performance (Vulkan, 2x vs Native). No Deck report found (intake §3).
- `00-setup-steam-shortcut`: launch options untried; Discover (Flatpak) file access to the image path unchecked.
- `00-setup-app-switching`: R4 switching and sleep/wake with PCSX2 in Gaming Mode untried.
- `00-setup-saves` (narrowed in the Stage 5 review, 2026-12-23): the decoded text bank (`source-notes/data/tables/text_en.json`, ids 321-349) lists the Options menu as HELPDESK, SAVE, LOAD, VIDEO, SOUND, CAMERA, SUBTITLES, VIBRATION, QUIT GAME, with SAVE GAME (333) and the help line "Save your progress." (342); S003 L115-117 "scroll down to LOAD" fits SAVE sitting above it. The guide now uses pause → Options → Save throughout. Left open: the same bank also carries strings inherited from the earlier engine (Heli-Pack, Lock On mod hints, ids 312-320), so the text alone doesn't prove the entry shows in play; the number of save files is not in any source.

PCSX2 menu names (Properties pages, Patches tab, Memory Cards → Create, Reset System, Close Game) follow PCSX2 2.x and the first game's research; the menu-path research note in skeleton.md ("exact PCSX2 menu paths get researched for Stage 4") is covered by that, with the remaining risk inside the verify items above.
