# Phase notes: 06-siberius-tabora

## Evidence used
- Siberius route, snowman, train, two Thief skirmishes, Thief boss (beams, explosives, summons; Miniturrets): S004 L2248-2327, L4323-4327; F01.
- Siberius bolts: S004 L2268-2284, L4029-4043; F02 #13-14 (F02 says "go right" for bolt 2, S004's main text says look right from the ledge; written as "look right").
- Tabora: vendor Lava Gun 25,000 / Bouncer 100,000 (data T1, S004 L2335-2339); wrench upgrade cutscene (S004 L2356; F04 OmniWrench 10000); mystic, 10 crystals, 1,000 each, 100 for Heal Your Chi (S004 L2376-2394, L4329-4335; data P2-3: award on last crystal); bolts 1-3 (S004 L4045-4062, F02 #15-17); boost on the fourth pillar (F03 #4, S004 L4514-4518).
- Mod Shop slots sold at Tabora (level 8) from `data/tables/mod_shop_us2.json`: Lancer 3, Chopper 2, Blitz 2, Pulse Rifle 1, Miniturret 2, Bouncer 1, Minirocket 2.

## Decisions
- Bouncer purchase moved to Dobbo (07-dobbo-shopping): crystals fund it; vendor lists are cumulative (handbook 02-basics).
- Tricking-out achievements not mapped here (section C ids); Pulse Rifle and Miniturret complete at this shop, Lancer/Chopper/Blitz complete here if the Endako slots were bought. Owner of those ids should decide whether to map them to 06-siberius-tabora-mod-shop.
- est raised 70m → 85m (crystal sweep 30m).

## Gaps (verify)
- Glider step: on-foot route to the boost (F03 only, single source).
- Mod Shop place: S004 gives both "north of the town, east" (L3776) and "lower-right" (L2395); written as east side near the town.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- Crystals pay only when handed to the mystic (1,000 each), and the 10 for the repair pay nothing (us2 `L08_004370E0.c:229-242`): `06-siberius-tabora-ten-crystals` and `-crystals` corrected (about 90,000, not 100,000) and a selling line added.
