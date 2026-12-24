# Game data

Source S030: the owner's Steam install, build 10602756, read 2026-12-23. Read only; nothing was changed, and nothing from it is committed.

## What was read, and how

- The game's archives (`Data/Win32/streaminginstall`, 169 `.cas` files) use plain zstd blocks with no encryption. Each bundle header lists asset names with a SHA-1.
- `source-notes/tools/ext2.mjs` unpacks the gameplay objects: **85,329 of 85,342 match their SHA-1.** The 13 missing are cutscene and video files.
- `Data/initfs_Win32` is encrypted. It was left alone, and no key was looked for. The game program was not touched.
- Field names aren't in the files, so values were located by position and checked against known prices.
- To redo it: run `ext2.mjs <Data folder> <output folder>` (about 85 s), then `tables.mjs`, `place.mjs` and `p3.mjs`. Saved results are in `source-notes/data/`.

## Upgrade nodes: 187, not 189

| Tree | Nodes |
|---|---|
| Suit | 25 (5 of them from Level 6) |
| Plasma Cutter, Pulse Rifle, Ripper, Force Gun | 23 each |
| Line Gun | 24 |
| Flamethrower | 25 |
| Contact Beam | 21 |
| **Total** | **187** |

Check: the item definitions and the upgrade-bench screens give the same count for seven of the eight trees (the Contact Beam screen has another name and wasn't matched). S003, S001 and S010 say 189.

## Prices (credits)

| Item | Buy | Sell |
|---|---|---|
| Suit Level 2 / 3 / 4 / 5 / 6 | 10,000 / 20,000 / 35,000 / 60,000 / 99,000 | – |
| Power Node | 10,000 | 0 |
| Small / Medium / Large Med Pack | 2,000 / 5,000 / 10,000 | 1,000 / 2,500 / 5,000 |
| Stasis Pack, Oxygen Tank | 2,500 | 1,250 |
| Heat Accumulator, Kinetic Autoloader, Ricochet Tracer | 11,000 | 0 |
| Gellified Hydrazine, Ionized Capacitor | 11,500 | 0 |
| Supersymmetry Tether, Subsonic Oscillator | 12,000 | 0 |
| Bronze / Gold / Ruby / Diamond Semiconductor | – | 2,000 / 3,000 / 10,000 / 25,000 |

Med Packs heal 25, 50 and 100. The seven shop upgrades cost 80,000 together, the five suits 224,000.

Ammo per round, with the pickup size:

| Ammo | Buy | Sell | Pickup |
|---|---|---|---|
| Plasma Energy | 200 | 100 | 6 |
| Pulse Rounds | 50 | 25 | 25 |
| Ripper Blades | 500 | 250 | 3 |
| Flamethrower Fuel | 70 | 35 | 25 |
| Line Racks | 700 | 350 | 3 |
| Contact Energy | 400 | 200 | 5 |
| Force Energy | 800 | 400 | 3 |

## Difficulty

Three values per difficulty. Their order follows the game's own stat list.

| Difficulty | Enemy damage resistance | Isaac's damage resistance | Extra oxygen |
|---|---|---|---|
| Story | -3 | +0.8 | +50 |
| Easy | -0.5 | +0.5 | +30 |
| Medium | 0 | 0 | 0 |
| Hard | +0.25 | -0.2 | 0 |
| Impossible | +0.25 | -0.2 | 0 |

**Hard and Impossible have identical damage values.** Impossible has two extra switches, which fit "no autosave" and "one save". The five rows were matched to difficulties by their order and values.

## Placements

- 13 collectible schematics plus one for the Level 6 suit, which New Game Plus puts in the shop.
- Node cabinets are placed in 46 different spots. Loose nodes add the four Aegis VII areas, the Shooting Gallery, the Zero-G Basketball lockers and Brute drops. This fits the 59 of S003. It lists places, not counts per place, so each chapter is reconciled in its phase notes.
- The seven Master Override upgrades and Peng were found in the rooms the guides name.
- Five New Game Plus text logs exist, matching logs 184 to 188.

## Achievements

All 47 are in the file with their goals. Thresholds: 75 and 150 logs, 50 and 500 limbs, 50 enemies in Stasis, 30 kills per weapon, 10 stomp kills, 25 stored items.

## Not decoded

Upgrade effects and tree links, loot tables, enemy placement, log placement, English text. Enemy health was tried on 2026-12-23: the tables hold numbers without readable names or units, so the guide states no health values.
