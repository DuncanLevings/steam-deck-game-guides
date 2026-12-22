# Game data — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Stage 2, 2026-12-22.

## Owner files

None. At intake (2026-12-22) the owner said they would not supply a dump of their copy. Without a dump and the console keys it is decrypted with, the game's own files (romfs datasheets, event flowcharts, levels) can't be read. Per the project rule, no game files are downloaded.

**Consequence.** No fact in this pack is settled from the owner's own game data. (A public community dump of the datasheets, D02 below, was added on 2026-12-22 for conditions and reward tables.) Stage counts, check contents and prices come from written sources, each needing two independent sources (`research-and-sourcing.md` → Verification). The reference databases (`content-schema.md` → Databases) are written from those sources, not generated from game data.

## Community data tool (written source with file provenance)

### D01 — LAS Randomizer logic (Owen_Splat and Glan)

- Repo: https://github.com/Owen-Splat/LAS-Randomizer, commit 9ca45b8 (2025-07-31), `RandomizerCore/Data/logic.yml` (logic version 0.41). Shallow clone in `source-notes/cap/las-randomizer/` (git-ignored).
- What it is: the randomizer for the Switch remake patches the game's own files. Its logic file lists every item location it shuffles, with the **vanilla** contents (`content`), a check type (chest, dig, NPC, standing item, drop, shop…) and the access condition in vanilla item terms.
- Status: a community tool's table, so a written source, not decoded game data. It is strong evidence for **what exists and where** (the authors needed every location to patch it), and is cross-checked against the two walkthroughs before use. It doesn't cover route order.
- Parsed list: `source-notes/decoded-checks.json` (344 item checks).

| Content | Count in D01 | Use |
|---|---|---|
| Secret Seashell | 50 | coverage list |
| Piece of Heart | 32 | coverage list |
| Heart Container | 9 (8 bosses, plus `dampe-final`) | DA-001 |
| Chamber Stone | 14 | coverage list |
| Golden Leaf | 5 | trade/story check |
| Bottle | 3 | coverage list |
| Capacity upgrades (powder, bombs, arrows) | 1 each | coverage list |
| Instruments | 8 | story |

Other D01 files to read when a topic needs them: `crane_prizes.py` (Trendy Game prizes), `dampe.py` (Chamber Dungeon rewards), `fishing.py`, `trade_quest.py`, `seashell_mansion.py`, `rapids.py`, `shop.py`.

### Claims

- **DA-001** D01 lists Dampé's final reward (`dampe-final`, after all 12 Chamber Dungeon challenges) as a heart container. Walkthroughs must confirm whether vanilla gives a Heart Container or a Piece of Heart there. Settled 2026-12-22 in stages.md ST-124: a Heart Container (S003 chamber-dungeon rewards and heart-container table, S001 wiki heart pieces; no source says Piece of Heart).

## Community datasheet dump (game data, read-only)

### D02 — la-re-notes datasheets (leoetlino)

- Repo: https://github.com/leoetlino/la-re-notes (last push 2019-10-31), `data/datasheets/*.gsheet.yml`: YAML conversions of the game's own romfs datasheets, published by a reverse engineer. Built from v1.0.0 or v1.0.1 (1.0.1 only fixed a Marin error, S003). Fetched with curl from raw.githubusercontent.com on 2026-12-22 (14 sheets plus GlobalFlags) into `source-notes/cap/la-re-notes/` (git-ignored, never committed). No ROM, executable or message text was downloaded.
- Status: game data. Primary evidence for what it holds: unlock conditions, reward tables, fish size and payout ranges, shop stock order, warp list, autosave flags. It holds **no prices** (message text) and **no damage, HP or Hero Mode values** (executable).
- Owner note: this is a public dump of game tables, not the owner's files. If the owner prefers only owner-supplied data, D02 claims fall back to D01 and the walkthroughs; the ones with no written equivalent are the figure chain (DA-002), fish size/payout ranges (DA-005), the warp list (DA-007) and autosave flags (DA-008).

### Claims (D02)

- **DA-002** Trendy Game featured prizes and the 10-figure chain, each figure needing one instrument plus the previous figure; the 10th (BowWow) needs `ShadowClear` (final boss beaten). `CranePrize`. coverage.md CV-030, CV-031.
- **DA-003** Trendy Game Chamber Stone unlocks with the Conch Horn (D2), against S003's "after Catfish's Maw". `CranePrize.PanelDungeonPiece`.
- **DA-004** Shop: Shovel and hearts need the shield; Bow needs the Shovel; Arrows need the Bow; Bombs need the Conch Horn; seven Chamber Stones in order: 2 after the Color Dungeon, 1 after the Coral Triangle, 4 after the Thunder Drum. `ShopItem`, `ShopPanelItem`, `Conditions`. Matches D01.
- **DA-005** Fishing: five species with size and rupee ranges (runt 10-40 / 9-15; lunker 50-90 / 17-26; Cheep Cheep after Surf Harp 40-80 / 25-40; Blooper after Wind Marimba 80-120 / 45-60; Ol' Baron after Coral Triangle 130-170 / 90-120). `FishingFish`. rates.md RT-011.
- **DA-006** Dampé clear rewards by count per level; Heart Container after 12 clears; 300 rupees per Level 4 clear; 24 challenge flags. `MapPieceClearReward`, `GlobalFlags`. Confirms DA-001.
- **DA-007** Ten warp points (four pedestal, six not). `WarpPoint`. systems.md SY-060.
- **DA-008** Autosave on nearly every permanent pickup. `Items.autoSave`. systems.md SY-080.
- **DA-009** Memories screen tables: 32 hearts, 50 shells. `UiMemoryHearts`, `UiMemoryShells`.

## Not decoded

Everything else: enemy and boss HP and damage, Hero Mode multipliers, prices, Trendy Game grab odds, drop rates by mode. (Shop stock, crane prize conditions and base drop tables are now in D02.) These come from written sources; see systems.md and difficulty.md.
