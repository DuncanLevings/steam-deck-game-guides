# Game data

Read 2026-12-24 from the owner's Steam install (app 17410, build 252134). Primary evidence for everything below. Extracted text and dumps stay in the private library.

## Files and tools (DATA-01)

| File | SHA-256 (first 16) | Holds |
|---|---|---|
| `Binaries/MirrorsEdge.exe` | a0f653b63b299d5d | The game |
| `TdGame/CookedPC/TdGame.u` | af4a5ada7972e949 | Game code: unlock, stat and achievement rules |
| `TdGame/Config/DefaultGame.ini` | aa1a25c5b526698e | Difficulty values, extras |
| `TdGame/Config/DefaultAchievements.ini` | 74590bafdc353fe8 | 44 achievements and their limits |
| `TdGame/CookedPC/Maps/SP00`–`SP09`, `TT_*` | not hashed | Bags, checkpoints, trial checkpoints |

Packages are Unreal Engine 3 (version 536, LZO). Readers are in `source-notes/tools`: `upk.mjs` (packages), `cache.mjs` (map dump), `bags.mjs`, `bagcheck.mjs`, `trials.mjs`, `enemies.mjs`, `dis.mjs` (script bytecode). Run them with Node from `source-notes`.

## Validation (DATA-02)

- Star times: all 23 × 3 equal the TrueAchievements table (S02)
- Speedrun targets: all 10 equal S02
- Trial unlocks: equal GameRevolution (S01)
- Bags: 30 triggers, 3 in each of 10 maps
- Achievements: 44 entries, equal the console list (S02, S03)
- Script decoder: 187 of the functions in `TdGame.u` stop early on an unread instruction. Every function quoted below decoded to its end, except `FireAmmunition`, whose stat call comes before the stop

## Achievement rules from the code (DATA-03)

| ID | Rule |
|---|---|
| DATA-03a | **Test of Faith** counts bullets that hurt a person. Firing at objects, or missing, doesn't count. It is checked when chapter 9 ends in the main story, so only a story run started with New Game can earn it |
| DATA-03b | The Objectives screen shows a line saying you haven't shot anyone while that count is zero. It appears only in the main story, not in chapter replays |
| DATA-03c | **Pacifist** counts every shot fired by Faith, whatever it hits |
| DATA-03d | **Untouchable** counts bullet and taser hits on Faith. Punches and kicks don't count |
| DATA-03e | **Head over heels** counts heavy landings only. A skill roll or a soft pad is safe |
| DATA-03f | The last three are per chapter and reset at its first checkpoint. They are checked when the chapter ends, Prologue included |
| DATA-03g | They count in the main story and in a chapter replay started from its **first** checkpoint. A replay from a later checkpoint doesn't count, and neither does Speed Run |
| DATA-03h | In the main story, restarting from the last checkpoint restores these counts to their value at that checkpoint. So a stray shot or heavy landing is undone by an immediate restart. In a chapter replay it isn't: restart the chapter |
| DATA-03i | **Pro runner** needs New Game started on Hard, and Hard still set when chapter 9 ends in the main story. Resetting settings to defaults clears it. The warning about lowering difficulty is shown on consoles only |
| DATA-03j | **Mine!** 15 disarms and **Tango down** 20 melee knockouts are separate counts. A disarm doesn't add to Tango down. Both carry over between sessions |
| DATA-03k | **Martial artist** needs one kick from a wallrun to connect. No knockout needed |
| DATA-03l | **Sweet goodbye** needs a mid-air 180 turn, then attack, unarmed, with an enemy who is targeting and can see Faith. Tutorial opponents don't count |
| DATA-03m | **Vrooom!** needs 30 seconds of unbroken top-speed running. Sliding out of control, or dropping below that speed, resets it |
| DATA-03n | **Bags** save the moment they are taken, in any mode that has them. 3 in one chapter, 11 and 30 are the achievement counts |
| DATA-03o | **On the clock** and speedrun achievements need the qualifying time to be beaten |

## Move chains (DATA-04)

Each move must follow the last within 0.9 seconds, with nothing between them.

| Achievement | Chain in the code |
|---|---|
| Up, over, under, onwards | Jump, coil, slide |
| Free flowing | Wallrun, wallrun jump, vault over |
| May I have this dance? | Wallrun, wallrun jump, wall climb, turn, jump |
| aaaand safe! | Wallrun, wallrun jump, coil, skill roll |

## Unlocks (DATA-05)

- Chapter select and Playground One open after the tutorial. Speed Run opens after the tutorial and all ten chapters are complete
- Hard opens after chapter 9 is finished on any difficulty
- 51 artworks, 11 videos and 20 music tracks each belong to a chapter and unlock with it. Nothing else is needed

## Time trials (DATA-06)

Seconds for one, two and three stars. One star is the qualifying time. Length is the straight line through the checkpoints.

| Trial | 1★ | 2★ | 3★ | Unlocked by | Checkpoints | Length (m) |
|---|---|---|---|---|---|---|
| Playground One | 120 | 75 | 65 | Tutorial | 5 | 218 |
| Playground Two | 130 | 85 | 75 | Playground One | 10 | 293 |
| Playground Three | 140 | 110 | 95 | Playground Two | 12 | 387 |
| Edge | 70 | 55 | 47 | Prologue | 7 | 213 |
| Arland | 70 | 55 | 47 | Chapter 1 | 6 | 207 |
| Flight | 80 | 67 | 61 | Arland | 8 | 306 |
| Chase | 105 | 85 | 78 | Chapter 2 | 6 | 267 |
| Stormdrains One | 120 | 90 | 82 | Chase | 15 | 401 |
| Stormdrains Two | 80 | 63 | 57 | Stormdrains One | 9 | 228 |
| Stormdrains Three | 70 | 59 | 53 | Stormdrains Two | 8 | 219 |
| Heat | 75 | 62 | 56 | Chapter 3 | 9 | 235 |
| Burfield | 85 | 70 | 62 | Heat | 5 | 193 |
| Cranes One | 105 | 85 | 77 | Burfield | 13 | 324 |
| Cranes Two | 80 | 69 | 62 | Chapter 4 | 9 | 288 |
| New Eden | 80 | 61 | 55 | Chapter 5 | 6 | 243 |
| Factory | 95 | 80 | 70 | Chapter 6 | 18 | 290 |
| Office | 65 | 32 | 27 | Chapter 7 | 2 | 17 |
| Convoy One | 80 | 64 | 58 | Chapter 8 | 7 | 258 |
| Convoy Two | 80 | 64 | 58 | Convoy One | 9 | 234 |
| Atrium One | 120 | 75 | 55 | Convoy Two | 17 | 212 |
| Atrium Two | 85 | 67 | 60 | Atrium One | 13 | 288 |
| Shard One | 120 | 75 | 68 | Chapter 9 | 10 | 262 |
| Shard Two | 75 | 67 | 62 | Shard One | 10 | 337 |

Total 69 stars; the last star achievement needs 50.

## Speedrun targets (DATA-07)

Prologue 3:00 · 1: 6:00 · 2: 11:00 · 3: 8:00 · 4: 9:00 · 5: 9:00 · 6: 7:00 · 7: 8:00 · 8: 8:00 · 9: 6:00

## Difficulty values (DATA-08)

| Value | Easy | Normal | Hard |
|---|---|---|---|
| Faith's protection from bullets | 0.7 | 0.5 | 0.3 |
| Faith's protection from melee | 0.3 | 0 | −0.3 |
| Reaction Time refill rate | 0.007 | 0.005 | 0.003 |
| Enemy accuracy gain | 20 | 35 | 40 |

Health starts refilling after 5 seconds. A fall of 5.3 m is a heavy landing unless rolled, and 10 m is fatal. Rolls work from 2 m.

## Bags and checkpoints (DATA-09)

Nearest checkpoint to each bag trigger. Checkpoint letters are the game's own. They settle which checkpoint to load for a missed bag; where the route passes the bag comes from the walkthroughs. See `stages.md`.

## Not decoded (DATA-10)

- Enemy spawn points for 230 of 285 spawns, so enemy counts per fight aren't certain. `enemies.mjs` lists enemy types per area; those are possible spawns, not a head count
- Move speeds and trial routes (geometry)

## Modes and difficulty (DATA-11)

- Speed Run always runs at the Normal setting, whatever the story uses. Chapter replays and time trials use the profile's setting
- Neither Speed Run nor Time Trial lets the setting change while playing
- The training can be skipped from its menu. Chapter select stays shut until it's finished, so don't skip it
- After the training you can stay in the area to practise. Its challenges are only a checklist in the objectives screen: no grade was found
