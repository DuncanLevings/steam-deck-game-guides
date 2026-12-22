# Endgame and strongest state — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0, Hero Mode)

Original summary, Stage 2, 2026-12-22. “Strongest state” = final tier of every upgrade, all hearts, full capacities, three filled bottles and a Secret Medicine on hand before the Shadow Nightmares. Sources as in `coverage.md`. Claim IDs are permanent. Locations and ordering belong to `stages.md`; this file says what each item is, what it needs, and the latest sensible point to have it (a planning judgement, not a game rule).

## Final tiers

| ID | Slot | Final tier | Chain and source | Needs | Latest sensible point |
|---|---|---|---|---|---|
| EN-001 | Sword | **Koholint Sword (Lv2)** | Sword (beach) → 40 seashells at the Seashell Mansion (S001, S002, S003, D01) | 40 shells: about 30 are open by Catfish’s Maw (S001 progress box shows 32 after the ghost) | Before Face Shrine (difficulty.md DF-024) |
| EN-002 | Shield | **Mirror Shield** | Shield (Tarin) → Eagle’s Tower dungeon item (S001, D01 `D7-blue-pegs-chest`) | D7 | Story-gated: from D7 on |
| EN-003 | Tunic | **Blue (recommended) or Red** | Color Dungeon fairy (S001, S002, S003) | Pegasus Boots (library book), the gravestone order | Before Angler’s Tunnel. Blue halves damage (offsets Hero Mode); Red doubles sword damage. Switchable later (S003; S001), method to confirm. **Owner decision**, default Blue |
| EN-004 | Bracelet | **Powerful Bracelet (Lv2)** | Lv1 (Bottle Grotto) → Lv2 (Face Shrine) (S001, D01) | D6 | Story-gated |
| EN-005 | Hearts | **20** | 3 + 9 containers + 32 pieces (coverage.md CV-016, CV-017) | Dampé’s container needs all 12 Level 1–3 challenges, the last (Ticking Clock) unlocking after Turtle Rock | All 20 before the Egg is possible: every heart source is pre-final-boss |
| EN-006 | Bombs | **60** | Li’l Devil, Martha’s Bay (S001, S002, D01) | Magic Powder; reach the cave (Feather + Boomerang/Rod/sword jump per D01) | Before Catfish’s Maw (S002 order) |
| EN-007 | Arrows | **60** | Li’l Devil, west Tal Tal (S001, S002, D01) | Bow (980), Powder, Power Bracelet | Before Turtle Rock |
| EN-008 | Powder | **40** | Li’l Devil, Mysterious Forest (S002, D01) | Powder, Bracelet | Right after Bottle Grotto |
| EN-009 | Bottles | **3, filled with fairies** | Fishing Pond, Ghost, Dampé Heart Shortage (CV-052) | Heart Shortage unlocks after Face Shrine | Before Eagle’s Tower |
| EN-010 | Revive | **Secret Medicine carried** | Tracy, or the D6/D7/D8 chests (systems.md SY-023) | — | Always from Key Cavern on |
| EN-011 | Items | Hookshot, Rod, Boomerang, Bow, Boots, Feather, Flippers, Ocarina + 3 songs, Shovel (bought back if traded) | single-tier; Boomerang via the trading sequence; buy back the traded item for 300 (S002, S003) | Magnifying Lens for the Boomerang | Boomerang as soon as the Lens is in hand (after D5): it is one of the best weapons (S001) |

## Details

- **EN-020 Boomerang trade choice.** The Goriya takes the item on your button. S001 recommends the Shovel because digging is mostly done by then; the Shovel can be bought back for 300 (S002). The route should finish every dig spot it can reach before the trade (coverage.md, 14 digs; the Rapids island dig needs the Hookshot, the Turtle Rock area dig the west mountain) or budget the 300.
- **EN-021 What finishing needs.** Eight instruments, the Ballad, and the Magnifying Lens to read the library book that shows the Egg’s path (S001 trading page). Everything else in the table is optional for the story but in the 100% scope.
- **EN-022 The last pre-final purchases.** Four Chamber Stones unlock only after the Thunder Drum (D02 `ShopPanelItem`), so 5,120 rupees (at the S003 price) are due after Turtle Rock; Ticking Clock (Heart Container) also opens then. These are the long tail between Turtle Rock and the Egg.

## After the credits

- **EN-040 Play continues after the ending.** S002 (Loose Ends): after waking the Wind Fish you can load the save and keep exploring for remaining pieces and shells. What the game writes at the credits and where the loaded file resumes are not described (gap, to confirm).
- **EN-041 Post-game-only content.** The **BowWow figure** needs the `ShadowClear` flag (final boss beaten) as well as the Pokey figure (D02 `CranePrize`; D01 code comment). So the 10th figure and the **Trendy Game owner’s Chamber Stone for all figures** can only be earned after the credits. Everything else in coverage.json can be done before the Egg.
- **EN-042 Ending scene.** The zero-death seagull scene plays in the credits (S001), so it is decided by the run up to the final boss (difficulty.md DF-031).
- **EN-043 Efficient order to the strongest state** (planning, for Stage 3):
  1. From the start: well piece, Trendy doll + piece + shell + CiaoCiao figure, fishing pieces and bottle, shop piece when affordable.
  2. After each dungeon, take the new Trendy figure and prizes and Dampé challenges it unlocks (figure chain needs the instrument of the dungeon just cleared).
  3. After D3: Secret Medicine, Boots trees, Color Dungeon tunic (needed for 2 shop stones).
  4. After D4/D5: Flippers sweep (5 underwater pieces, 4 shells), bomb upgrade, ghost bottle, trading sequence to the Lens, Boomerang; 40 shells → Koholint Sword.
  5. After D6: Rapids prizes, Ol’ Baron fishing (two stones; also the best repeat rupee source, rates.md), shop stone 3, Heart Shortage bottle.
  6. After D8: arrow upgrade (on the Turtle Rock approach), shop stones 4–7, Ticking Clock and the Heart Container, Level 4 challenges (3,600 rupees), 50 shells.
  7. Save before the Egg; beat the final boss; reload; BowWow figure; figure Chamber Stone.
