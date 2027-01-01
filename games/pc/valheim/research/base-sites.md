# Base sites and layouts

Requested by the owner on 2026-12-31: optimal layouts, base locations, videos where useful. Each region's phases must say where its outpost goes and link to handbook 32-base-layouts.

| Fact | Evidence |
|---|---|
| Raid chosen by region under the player, near 3 base pieces within 20 m | RandEventSystem.InValidBiome and CheckBase, Player.UpdateBaseValue |
| Regions per raid | m_biome masks in RandEventSystem and LocationList. Mountain: no Elder, Goblin, troll, blob, surtling, seeker or charred raid. Meadows: no wolf, seeker, gjall or charred raid |
| No natural spawns inside a base area | SpawnSystem.IsSpawnPointGood |
| Upgrade distance 5 m, bellows 2 m, black forge 4 m; roof and 70% cover | StationExtension, CraftingStation.CheckUsable |
| Comfort pieces and costs | Piece table; 1 + 1 + 2 + 3 + 1 + 1 + 1 + 1 + 1 = 12, Rested 8 + 11 = 19 minutes |
| Site advice, ditch depth, troll reach of 8 m | sources.md S6. None gives room sizes; the two plans are our own |
| Room sizes, 32 x 24 m wall | Judgement. 112 m round = 28 walls of 4 m, two high = 56 pieces, 336 Stone |

Diagrams: source-notes/tools/layouts.cjs. Videos were not watched.
