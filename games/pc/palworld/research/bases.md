# Base locations and layouts

Asked for by the owner 2026-12-31. Node counts are from the game files (G1), made by `source-notes/tools/base-sites.mjs`: every ore, coal, sulfur, quartz, oil, Soralite and Paloxite node in the open world, counted inside one base circle. Published sites: keengamer.com [B1], allthings.how [B2], games.gg [B3].

**Check.** 10 of 14 published sites hold nodes of the kind described. Fort Ruins, the summit south of the Frostbound Mountains, western Mount Obsidian, the Astral quartz field and Farcry Marsh match closely. Four don't match or can't be judged: Southern Ore Field and Crystal Pool show no nodes, southern Feybreak needs Hexolite positions, which aren't decoded, and Devout Mineshaft shows 1 ore instead of 12.

**Limits.** The ground at the sites on the route was measured 2027-01-01 (`terrain.mjs`, results in to-confirm.md). For other spots, the files don't show whether they are buildable or what walks through it. Each site gets that check in its phase's research.

## Rules

- Radius 35 m: 9 foundations, about 8 safely usable. Bases: 1, then 2 at base level 8, 3 at 15, 4 at 25. Workers equal the base level up to 30. [G1, K1]
- Bases must be at least 15 m apart (edge rule in the settings). Nearby Pal spawns within 50 m and enemy camps within 150 m switch off. [G1]
- Raiders start 50 to 150 m out. A base surrounded by cliffs isn't raided. [G1, K1]
- The Palbox needs ground within 15 degrees of flat. Keep nodes uncovered so they come back. [K1, B1]
- With the base radius mod, the circle grows 5% per base level, to about 94 m at level 35, so later layouts get far more room.

## Best sites by resource

| Resource | Map position | Nodes in one circle | Nearest fast travel | Note |
|---|---|---|---|---|
| Ore, start | 71, -403 | 9 ore | 71 m | flat; between the first village and the first tower |
| Ore | -250, -460 | 10 ore, 3 sulfur | 148 m | flat |
| Ore | -341, -197 | 10 ore, 3 to 5 sulfur | 75 m | flat |
| Ore and coal | 190, -40 | 8 ore, 6 coal | 336 m | published as raid resistant [B3]; uneven |
| Ore and coal | -168, -220 | 8 ore, 7 coal | 233 m | flattest of the two; not in any guide read, so check it first |
| Coal | 320, 498 | 9 coal | 369 m | desert heat |
| Sulfur | -743, -448 | 9 sulfur | 545 m | volcano heat; published [B3] |
| Sulfur and quartz | 291, -95 | 9 sulfur, 6 quartz, 1 ore | 280 m | not in any guide read |
| Ore and quartz | 35, -48 | 8 ore, 10 quartz | 229 m | not in any guide read |
| Quartz | -211, 254 | 9 quartz | 320 m | snow cold; published [B3] |
| Oil, early | 401, -467 | 3 oil, 3 more about 90 m away | 70 m | weak wild Pals; published [B3] |
| Oil | -645, 271 | 2 oil, 1 sulfur | 107 m | Sakurajima; published |
| Soralite | -300, -1408 | 6 Soralite | 116 m | published [B3] |
| Paloxite | World Tree 32, 826 | 5 Paloxite | 174 m | building inside the World Tree is blocked [B2]: gather by hand |

Wild Pal levels within 150 m, from the spawn tables (the range includes rare and night spawns): 71, -403 mostly starter kinds; -168, -220 levels 18 to 28; 190, -40 levels 28 to 38; -211, 254 levels 30 to 49; 401, -467 levels 1 to 10.

## Base plan for the route

| Base | When | Where | Job |
|---|---|---|---|
| 1 | start | 71, -403 | starter, then general crafting |
| 2 | base level 8 | Palbox at -167, -221, or -250, -460 if the ground refuses it | ore and coal, breeding, then power and assembly lines |
| 3 | base level 15 (technology 39) | Palbox at -198, -702 [B1], or -254, -641 if the ground refuses it | ranches, crops, cakes, breeding and hatching |
| 4 | base level 25 (technology 58, 20 Ancient Civilization Cores) | Palbox at 398, -466 | three oil fields, Hexolite and Coralum quarries |

Quartz is fetched by hand before level 52 (36 nodes around -134, 288). Oil comes from a high-pressure extractor at the second base (level 51), which needs no oil field, so no base moves.

Mining buildings (ore 24, coal 37, sulfur 46, quartz 52, high-pressure oil 51, Hexolite 62, Soralite 72) replace natural nodes, so sites matter most before level 50. After that, flat open space matters more. Confirm where each building may stand in its phase.

## Layouts to draw

One plan each, sized in foundations, as a simple picture plus a build order: starter, mining, factory, farm and ranch, breeding and hatching, oil and power, final all-in-one. Building sizes come from the game files. No page read gives tested spacing, ceiling heights or pathing rules, so the plans start from building sizes and stay open and single-storey unless a source supports more.

Two versions of each where it matters: the normal 35 m circle, and the larger one shown when the radius mod is ticked.

## Ore needs Mining 2

The game's own tip says Pals mine ore by themselves only from Mining level 2. The first source is Tombat (Mining 3, Dark, night only, level 12 to 14), which spawns around 69, -361, just north of the first base. Until then ore there is mined by hand.

## Second base, site check 2027-01-01

- All 15 nodes of -168, -220 share one height (-4.1 m) and lie within 26 m of a Palbox at -167, -221. Higher ground (14 to 37 m) starts about 65 m away. Statue -217, -206 at 240 m, two dungeon entrances at 100 and 230 m.
- Wild Pals within 260 m are level 18 to 28; only Loupmoon and Depresso attack on sight, at night.
- Backup changed from 190, -40 (level 28 to 38, several hostile) to -250, -460 (level 10 to 16 mostly, 9 ore and sulfur, statue at 148 m, Fenglope Alpha level 25 at 38 m).
- -341, -197 (10 ore, sulfur, statue at 75 m, level 20 to 26) is the best ore-only site and a candidate for a later base.
- Building footprints read from the game: Expedition Station 25.4 x 9.9 m, Breeding Farm 16 x 16 m, lab 2.7 x 2.2 m, wheat 5 m, Mill 2.5 x 2.2 m, incubator 2 m.

## Third base, site check 2027-01-01

- -198, -702: 12 placed things within 60 m differ by 0.5 m in height; two rocks and one ore node inside the circle. Wild Pals level 1 to 7 with rare higher ones, Broncherry Alpha level 23 at 190 m. Statue -280, -648 at 450 m.
- -254, -641: 10 placed things within 60 m share one height; one rock and one ore node inside the circle. Wild Pals up to level 16. Statue 124 m. Not in any guide read.
- Sizes in the layout: farms, ranch, fields, Mill and pot from the game; Large Pal Bed (3.5 m), Refrigerator (2 m) and condenser (3 m) estimated.

## Second base with oil, 2027-01-01

- High-pressure extractor: 8 x 8 m work area, bare ground only, 3,000 energy per second. Long lines (II) 4 x 18 m, Large Power Generator 5 x 5 m, Electric Furnace 2 x 2 m, Guild Chest 2 x 1.6 m, all from the game. Item Retrieval Machine (2 m) estimated.
- Layout by `source-notes/tools/layout-second-oil.mjs`: everything fits with all 15 nodes clear once the Breeding Farm is gone.
