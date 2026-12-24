# Game data

Source S001: the owner's Steam install, app 47780, build 21478, read 2026-12-23. Read only; nothing decoded is committed.

- `deadspace2.exe` SHA-256 starts `f72f15b8a6aced79`. Used for the list of property names
- `DS2DAT0, 1, 6, 7, 8, 9.DAT`: plain EA `BIGH` archives, no encryption, `.str` streams inside, some RefPack compression
- Names are stored as a 32-bit hash: `h = h*65599 + char`, lowercase, starting at 0. 741 of 764 known names match

| Table | State | Check |
|---|---|---|
| English text, 7,403 strings | Decoded | Reads as clean text |
| Items, prices, pack sizes, suit stats | Decoded | Weapon and suit prices match S013's shop list |
| Difficulty scales | Decoded | Level names are our reading of the property names (below) |
| Schematics by room | Decoded, 29 | All 27 that S011 lists are in the matching chapter. The other two are conduit room rewards |
| Power Nodes by room | Decoded, 59, the fifth in Chapter 6 matched to IGN late. Two more rows are a duplicate and the Power Node schematic's own label | S011 lists 53. Every difference is explained or listed in stages.md |
| Log pickups by room | Decoded, 52 | See stages.md |
| Semiconductors and Peng by room | Decoded | Ones dropped by mini-bosses may be missing |
| Upgrade trees (`player_upgrades.lua`) | Readable | **Totals disagree with guides**, see endgame.md |
| Ammo and credits in containers | Partly | Random drops aren't resolved |

## Areas and displayed chapters

`ch01_hos` 1 · `ch02_ase` 2–3 · `ch03_chr` 4–5 · `ch04_asc` 6 · `ch05_sol` 7 · `ch06_cec` 8–9 · `ch08_ish` 10 · `ch09_mng` 11–12 · `ch10_gov` 13 · `ch11_mtb` 14–15

## Prices

| Item | Credits | Item | Credits |
|---|---|---|---|
| Plasma Energy (6) | 1,200 | Small Med Pack (25 health) | 2,000 |
| Line Racks (2) | 2,000 | Medium Med Pack (50) | 5,000 |
| Pulse Rounds (25) | 1,250 | Large Med Pack (full) | 10,000 |
| Javelin Spears (2) | 400 | Small / Large Air Can | 1,000 / 2,500 |
| Ripper Blades (3) | 1,350 | Stasis Pack | 2,500 (S013) |
| Detonator Mines (3) | 1,200 | Power Node | 10,000 (S013) |
| Seeker Shells (5) | 1,000 | Pulse Rifle | 7,000 |
| Flame Fuel (25) | 1,000 | Detonator, Ripper | 8,000 |
| Force Energy (3) | 900 | Line Gun, Contact Beam | 9,000 |
| Contact Energy (2) | 4,000 | Javelin, Seeker, Flamethrower, Force Gun | 11,000 |

Semiconductor values in the item table: Gold 6,000, Ruby 20,000, Diamond 50,000. The shop pays half: a Ruby sells for 10,000 and a Diamond for 25,000 (S013, chapters 8 and 10). Peng sells for 10,000 (S011).

## Suits

| Suit | Slots | Damage taken | Price | Bonus |
|---|---|---|---|---|
| Engineering | 10 | 95% | 1,000 (S013) | none |
| Security | 15 | 90% | 20,000 (S013) | Pulse Rifle +5% |
| Vintage | 20 | 85% | 40,000 | shop prices −10% |
| Advanced | 25 (S013) | 80% | 40,000 (S013) | faster Stasis recharge |
| Elite Advanced | 25 | 75% | not read | all weapons +10%, longer Stasis |

Elite Engineering: med packs heal 15% more. Elite Security: Javelin +15%. Elite Vintage: shop prices −15%.

## Difficulty scales

| Property prefix | Read as | Damage taken | Ammo found |
|---|---|---|---|
| Easy | Casual | ×0.5, and enemies take ×0.5 (meaning unclear) | normal |
| Hard | Survivalist | ×1.75 | ×0.6 |
| Impossible | Zealot | ×3.0 | no value found |
| Hardcore | Hard Core | ×2.25 | no value found |

So Hard Core hits less hard than Zealot; its danger is the three saves.

## Random loot in node-locked rooms

Each room picks one of three sets with weights 60/20/20 (properties `CMD_SetWeight1..3`). `tools/loadouts.py` lists them; `tools/positions.py` gives coordinates in metres (x, height, z).

| Chapter | Good (60%) | Other sets |
|---|---|---|
| 2 | Ruby | Gold and 3,000 credits, or neither |
| 3 | Gold, 10,000 credits | Bronze |
| 6 | Bronze and Ruby | Bronze only |
| 7 | Gold, 2,500 credits | no semiconductor |
| 8 | Ruby, two nodes | fewer nodes; the Gold only in a poorer set (exact split unclear) |
| 10 | Large med pack | Bronze in at least one set |
| 11 | Gold, node, Large Med Pack | Gold without the node, or Bronze and 2,000 credits |
| 13 | Ruby or Bronze at one spot | set contents not read |
| 14 | up to two nodes, Ruby | set contents not read |

Schematics and logs are outside the sets. The node count of 59 counts chapters 8 and 14 with one node in the room.

## Positions that settled a step

- Chapter 7 circuit room: green slots and blue slots hold the same four plug types. Top plugs go down in their column, bottom plugs go up in the other one.
- Chapter 9 Ruby: spawned by the message that the second tank is destroyed.
- Chapter 11 Diamond: in the tunnel that also holds the save station after Thermal Scanning Room Access.
- Chapter 11 log 1: 2 m from the big-lift node. Stross's body is not its place.

## Redo

From `source-notes/tools`: `list_assets.py`, `text.py`, `extract_sim.py`, then `pickups.py`, `summary.py`, `logs.py`, `upgrades.py`. Each prints its usage; all finish in seconds.
