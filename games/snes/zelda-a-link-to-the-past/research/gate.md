# Research gate — The Legend of Zelda: A Link to the Past (SNES, USA 1.0; Redux toggle)

Stage 2, 2026-12-21 (updated the same day after the owner supplied the ROM, the RA set paste and relays R05/R06). Waiting for owner approval before Stage 3. Each line is ticked, or open with its reason.

- [x] **Source manifest.** 60 sources and 4 code sources (D01–D04) are in `source-manifest.md` with capture status, reviewed sections and what's missing.
  - Both required walkthroughs were read in full, chapter by chapter: S001 (StrategyWiki) and S002 (Zelda Dungeon), which are independent.
  - The RA set page S040 is captured (owner paste).
  - Not reviewed: S001's Items and Light/Dark World overview pages, and S003's Warps and Items pages (stages.md G-05). data.md and systems.md cover their facts.
- [x] **Game data** (`data.md` DA-001 to DA-048). The owner's ROM (D01) matches the expected USA 1.0 SHA-1. The usdasm tables were byte-checked against it (DA-042).
  - Decoded and validated: enemy and boss HP and damage, the US per-enemy weapon table, prize packs, 161 real chests, keys per dungeon, all 24 Pieces of Heart and 11 Heart Containers, prices, the Pond of Happiness, magic, and the entrance table (129 doors).
  - Display names: the game's text isn't copied. Database ids come from the disassembly's labels, and names are written fresh.
  - Overworld bush secrets aren't parsed. That's minor and can be done when a step needs one.
- [x] **Stages.** Every area is in `stages.md` (ST-001 to ST-136) from both walkthroughs, with conflicts C-01 to C-13. The game has no enemy levels. Keys (DA-040) and boss hits per sword level (DA-041) come from data, and gaps G-01 to G-04 are settled.
- [x] **Systems.** `systems.md` SY-001 to SY-110.
- [x] **Unlocks.** There are no recruits or classes. Every item and upgrade, with its timing, is in `stages.md` and `endgame.md`.
  - The smiths' tempering (once, Fighter's or Master Sword, 10 rupees) and the Pyramid fairy's conditions are from code (DA-045 to DA-048).
- [x] **Coverage.** 109 RetroAchievements: 108 in `coverage.json`, 1 excluded as a glitch room under the exploit policy. Plus 120 collectibles.
  - Checked against the current set page (800 points; CV-001). Every coverage item has a method in `coverage.md`.
  - **Open, owner decision:** the route-shaping achievements (question 3).
- [x] **Missables** (`missables.md` MI-001 to MI-021). All settled from game data except the owner-decision ones.
  - The Kakariko deadlines (running man, sweeping lady) fall at the first Agahnim fight.
  - The castle is never closed: only its front door shuts after Agahnim.
- [x] **Builds.** Not applicable.
- [x] **Rates** (`rates.md`). 100% needs 2,220 rupees against about 1,950 from one-time chests. Farming is capped at a planning budget of 1,000 rupees (15 to 25 minutes) using the rupee pull, an intended routine. Every time is labelled a budget.
- [x] **Post-game.** There's none beyond Ganon. The file saves at the credits and resumes on the Pyramid (EN-040).
- [x] **Mod** (`mods.md`). Redux repo HEAD was applied to the owner's ROM and decoded against it (MD-070 to MD-079). Base CRC32 777AAC2F matches.
  - Unchanged: enemies, damage, prices, pond, Pieces of Heart, keys (except one castle tower key, now carried by a Cannonball Soldier; first written as Ganon's Tower, corrected in Stage 4), chest-game and respawn logic.
  - Changed:
    - bomb and arrow caps (20–60 and 30–99)
    - fairies heal 8 hearts
    - the tunic chest order
    - flute warp 1
    - the Sanctuary, one Skull Woods room and two Ice Palace rooms
    - Death Mountain cave swaps
    - the Kakariko shortcut rock, which needs the Power Glove
  - R06 player bug reports don't reproduce in HEAD's code (MD-083).
  - **Open (minor):** the Kakariko rock rests on the asm and a map-data reading, not an overworld tile diff. It's one step, so confirm it while playing if it stays unresolved.
- [x] **Exploit policy.** Every fastest method is classified (`rates.md` §5). The Chris Houlihan room (glitch) and the Pond refund overflow (bug) are excluded.
- [x] **Device** (`device-compat.md`). Recommendation: Steam RetroArch with the Snes9x core, with Redux as a BPS soft patch on a separately named ROM copy, and the FE8 lockdown reused.
  - The game has no soft-reset combo, so the reset is Reset Content on R3.
  - zelda3 is rejected: it can't load Redux HEAD, it has snapshot and cheat keys, and it has no release build.
  - No Steam Deck reports exist for Redux or zelda3 (R05), so the device tests in device-compat.md carry it. `verified: false`.
- [x] **Relays.** R05 and R06 are answered and folded in. The owner ROM task is done.
- [x] **Registry** updated.

## Route consequences of the achievements (for question 3)

Code and data say these can all share the 100% file:
- **Turtle Rock first** (`i-shoulda-saved…`): Turtle Rock needs the Hammer, Hookshot, Fire Rod, Titan's Mitt, Cane of Somaria and Quake. All of them come from big chests or the overworld, never from a boss. So the route takes each Dark World dungeon's item, leaves its boss, and beats Trinexx first.
- **Helmasaur King: hammer, then a silver arrow** (`mallet-and-skewer`): the Palace of Darkness boss waits until after the Silver Arrows. Those need the Ice Palace and Misery Mire crystals and the Pyramid fairy.
- **Swordless Ganon's Tower** (`jack-of-all-trades`):
  - The Master Sword stays untempered until all seven crystals are won, because the smiths take a sword only once.
  - Hand it to them, clear the tower in one entry, and beat its wizard with the hammer (`bringing-a-hammer-to-a-magic-fight`).
  - Then collect the Tempered Sword (change screen and come back), turn it into the Golden Sword at the Pyramid fairy, and drop into Ganon's hole. The hole stays open (DA-045).
  - Consequence: every Dark World boss is fought with the Master Sword.
- **Magic Cape before the Titan's Mitt** (`a-cape-not-just-for-titans`) and **the red shield from the waterfall** (`magical-shield`) only fix when those two items are taken.
- **No bottles before Ganon** (`links-not-old-enough-to-drink`) conflicts with four bottle and bee achievements, so it can't share the 100% file.

## Questions for the owner (answer before Stage 3)

1. **Difficulty.** The game has no setting. Recommended: play it as shipped (DF-007). The alternative moves every optional upgrade after the boss it would make easier.
2. **Redux build.** Recommended: the repo's current `Link to the Past Redux.bps`, which is the one decoded and checked here. The last release is v10.2.4 (2025-09); romhacking.net still lists v10.2.3. Also, use none of the 13 optional IPS add-ons? (Recommended: none.)
3. **Achievement route.** Recommended: one 100% file built around the constraints above, with every boss's challenge and no-damage achievements as normal steps. For `links-not-old-enough-to-drink`, either exclude it, or add a separate short second-file route (a full playthrough with no bottles).
4. **Boss challenge retries.** Save before each boss; on a failed challenge, reset (R3) and reload. In-game saves only. OK?

## Owner decision (2026-12-21)

Approved as recommended:
1. Difficulty: as shipped (DF-007), project defaults.
2. Redux: the repo's current `Link to the Past Redux.bps` (the build decoded in MD-070 to MD-079); none of the optional IPS add-ons.
3. One 100% file built around the achievement constraints above; every boss's challenge and no-damage achievements are normal steps. `links-not-old-enough-to-drink` gets no place on the main file (it can't share it); the skeleton offers it as an optional, skippable second-file phase at the end, to keep or drop at the Stage 3 checkpoint.
4. Boss challenge retries: save before the boss; on a failed challenge, reset (R3, Reset Content) and reload. In-game saves only.

## Stage 3 skeleton approved (owner, 2026-12-21)

Approved as presented. Defaults applied to the two open points: Ganon's Tower stays two phases played in one sitting (31, 32); the optional no-bottles file is kept and split into five optional phases (34 to 38, 6h30 total) to respect the 90-minute phase limit.

## Stage 4 and 5 changes (2026-12-21)

- The optional no-bottles file is now 12 phases, 34-no-bottles-eastern to 45-no-bottles-ganon (each ≤ 90m, about 14h in all); the five phases planned above were replaced. It also picks up the Magic Cape and does Misery Mire before the Ice Palace, as the main-file dungeon steps require.
- Final coverage map: skeleton-coverage.md → "Final coverage map (Stage 5)". All 229 items mapped (one excluded).
- Game-data checks done while writing: Turtle Rock stake order, Thieves' Town captive behaviour, Hammer against Helmasaur King's mask, swordless Ganon's Tower, small-key accounting for every dungeon visit (door lists decoded from the ROM), Quake needs no Book.
- Owner decision 2026-12-21: keep Redux as the intended setup even though RetroAchievements probably won't unlock on the patched copy; with Redux on, the guide's checklist is the record (00-setup-achievements variant). R07 stays open only to confirm the hash behaviour.
