# Intake — The Legend of Zelda: Twilight Princess HD (Wii U)

Stage 1 complete (owner, 2026-12-26).

- **Edition / version / DLC:** Wii U HD remaster (2016), USA release, English. No DLC exists. The exact revision and update level are read from the owner's dump in Stage 2 (`research/data.md`) and pinned there; Screen Mirroring is matched to that revision and title region.
- **Game data:** owner will supply a decrypted USA dump in `D:\Steam Deck Game Files\WiiU\` (not there yet on 2026-12-26; only Wind Waker HD's `.wua` is). When it arrives: if it comes as a zip or other archive, list its contents without extracting, check it holds only game files and nothing executable, and verify title ID, region and version before use. Stage 2 decodes it first (`research/data.md`), reusing Wind Waker HD's ZArchive reader for a `.wua`. Game files and keys are never downloaded; the dump, decoded files and in-game text are never committed. If the dump has not arrived when Stage 2 starts, research proceeds from written sources and the data pass is added when it lands.
- **Runtime:** agent researches and recommends at the gate (draft: Cemu via EmuDeck, as for Wind Waker HD). Screen layout and screen-swap button are chosen per `docs/agents/research-and-sourcing.md` → Dual-screen systems (the GamePad screen holds the map and items).
- **Mods planned:** Cemu's **Screen Mirroring** graphic pack as an in-app toggle (slate-approved setup choice). The owner **plays with it off**. Directions are written for Hero Mode as it ships; with the toggle on, every left/right and east/west direction the pack reverses gets a flagged note behind `when="mod:screen-mirroring"`. Hero Mode already mirrors the world compared with Normal Mode, so the pack on top of Hero Mode shows the original GameCube layout; Stage 2 confirms exactly what the pack flips (picture, map, controls) against the owner's revision and runtime.
- **Already tested on the Steam Deck?:** no (agent researches compatibility)
- **Difficulty:** **Hero Mode** from a new file (double damage taken, no recovery hearts; mirrored world). Stage 2 confirms it is selectable at file creation in the HD release. All strategies and potion, fairy and heart planning are calibrated for it. **No amiibo**: the Ganondorf amiibo's extra damage is not used, and the Cave of Shadows (Wolf Link amiibo) and other amiibo-only extras are excluded from the 100% with that reason recorded in `coverage.json`. No other self-imposed handicaps: every intended tool is fair game.
- **Permadeath policy:** n/a
- **Save discipline:** in-game saves only, no save states/rewind (fixed owner rule)
  - Game-native undo/rewind mechanic: none known; Stage 2 confirms. Normal in-game saves are the saves the route uses.
  - Emulator save states, load states and rewind: locked out in `00-setup`
- **Replayable, build-driven:** no
- **Grind types to de-prioritise:** none stated. Every optional grind (Pieces of Heart, Poe Souls, Golden Bugs, Hidden Skills, Bottles, upgrades, minigames, Miiverse stamps) stays in the route, skippable. Stage 2 settles which Miiverse-era content still counts offline.
- **Achievements:** the Wii U release has none; the 100% checklist is collectibles, upgrades and side content, ticked by hand.
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md)
- **Prior experience:** context only; handbooks assume the player has never played the game
- **Starting point:** new game (Hero Mode file)
- **Cover art:** supplied by the owner 2026-12-26 (`media/cover.webp`, USA box art, 213×300, 19 KB; the full-size original is kept at `D:\Steam Deck Game Files\WiiU\twilight-princess-hd-cover-source.jpg`).
- **Extra spoiler notes:** none

[Approved Zelda slate](../../../docs/research/zelda-guide-slate.md) · [Research state](research/state.md)
