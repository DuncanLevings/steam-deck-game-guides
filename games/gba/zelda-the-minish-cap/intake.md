# Intake — The Legend of Zelda: The Minish Cap (GBA)

Stage 1 complete (owner, 2026-12-25).

- **Edition / version / DLC:** Game Boy Advance, USA release (BZME, revision 0), English. No DLC exists.
- **Game data:** owner supplied the USA dump: `D:\Steam Deck Game Files\GBA\Games\Legend of Zelda, The - The Minish Cap (USA).zip`. The zip holds the `.gba` and a short text file, nothing executable. The ROM's SHA-1 `b4bd50e4131b027c334547b4524e2dbbd4227130` matches the No-Intro verified USA dump. Stage 2 decodes it first (`research/data.md`). The ROM, patched ROMs, decoded dumps and in-game text are never committed. Work folder: `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\`.
- **Runtime:** mGBA (draft, from the slate). The agent researches the Deck setup and recommends it at the gate.
- **Mods planned:** both slate patches as separate in-app toggles: **Minish Cap Reborn** (Admentus) and **Minish Cap Definitive Edition** (Zeldafangirl). They conflict, so only one can be on at a time. The owner **plays vanilla**. Patch-specific text goes behind `when="mod:reborn"` / `when="mod:definitive-edition"`. Stage 2 checks each patch against the USA dump.
- **Already tested on the Steam Deck?:** no (agent researches compatibility)
- **Difficulty:** as shipped. The GBA game has no difficulty setting. With Definitive Edition on, its hardest options apply (Stage 2 lists them). Stage 2 also checks for other difficulty levers and proposes any it finds. No self-imposed handicaps.
- **Permadeath policy:** n/a
- **Save discipline:** in-game saves only, no save states/rewind (fixed owner rule)
  - Game-native undo/rewind mechanic: none known; Stage 2 confirms.
  - Emulator save states, load states and rewind: locked out in `00-setup`
- **Replayable, build-driven:** no
- **Grind types to de-prioritise:** none stated. Every optional grind stays in the route and can be skipped: Kinstone fusions, figurines, Pieces of Heart.
- **Achievements:** none on GBA. The 100% checklist covers collectibles, fusions, figurines and upgrades, ticked by hand.
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md)
- **Prior experience:** context only. Handbooks assume the player has never played the game.
- **Starting point:** new game
- **Cover art:** supplied by the owner 2026-12-25 (USA box art, 1000×1000, saved at `C:\Users\Duncan Levings\Downloads\image.jpg`). Still needs converting to `media/cover.webp` (about 300 px tall, 40 KB or less). No WebP encoder was found on this machine (no sharp, PIL, cwebp or ImageMagick).
- **Extra spoiler notes:** none

[Approved Zelda slate](../../../docs/research/zelda-guide-slate.md) · [Research state](research/state.md)
