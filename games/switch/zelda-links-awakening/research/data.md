# Game data — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Stage 2, 2026-12-22.

## Owner files

None. At intake (2026-12-22) the owner said they would not supply a dump of their copy. Without a dump and the console keys it is decrypted with, the game's own files (romfs datasheets, event flowcharts, levels) can't be read. Per the project rule, no game files are downloaded.

**Consequence.** No fact in this pack is settled from decoded game data. Stage counts, check contents and prices come from written sources, each needing two independent sources (`research-and-sourcing.md` → Verification). The reference databases (`content-schema.md` → Databases) are written from those sources, not generated from game data.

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

- **DA-001** D01 lists Dampé's final reward (`dampe-final`, after all 12 Chamber Dungeon challenges) as a heart container. Walkthroughs must confirm whether vanilla gives a Heart Container or a Piece of Heart there. Open until stages.md cross-checks it.

## Not decoded

Everything else: enemy and boss HP and damage, Hero Mode multipliers, shop stock, Trendy Game odds, drop tables. These come from written sources; see systems.md and difficulty.md.
