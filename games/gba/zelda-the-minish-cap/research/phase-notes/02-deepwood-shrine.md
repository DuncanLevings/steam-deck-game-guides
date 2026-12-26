# Phase notes — 02-deepwood-shrine

Research pass 2026-12-25 (Stage 4). Library and game data; no web lookups.

## Stub audit
Stub planned keys, Madderpillar, two PoH, boss, Element. Added sand-chests (it lights the blue warp needed for f79), boss-door and prep steps.

## Evidence per step
- Room flow: S001 deepwood-shrine.txt 1.2–1.4; S002 deepwood page; decoded item-locations (Torch room key, DoubleStatue key, Mulldozer key drop, Compass room key + Compass, Map big chest, BossKey, Madderpillar Gust Jar).
- **Conflict (Compass and fourth key) settled by game data:** decomp `Room_DeepwoodShrine_Compass` holds a large lily pad, a floor switch ringed by pots (top-left) with a chest spawner, a second chest spawner on the right, and one Pesto; no Mulldozers. So the Compass and the fourth key share one room, entered first by stairs from the room after the three-Mulldozer key (Thonky) and later by lily pad from the basement (S001, Thonky). S002 placement of the Compass with two Mulldozers rejected. Steps follow Thonky: Compass big chest (blocks), pot on the NW switch makes the key chest, reached by lily pad.
- Madderpillar: S001 (nose, then tail heart, ~16 hits; red phase).
- heart-piece-south-web: decoded PoH f82 (Map room).
- sand-chests: decoded shells (BluePortal room 10+10, StairsToB1 20, Barrel 10); blue warp switch S001.
- heart-piece-blue-warp: decoded PoH f79 (BluePortal room); PreBoss / NW stairs 20 Rupees.
- Boss: S001, S002 (Gust Jar the base, slash the head).
- Heart count: 3 hearts + 2/4 at start; f82 and f79 make 4 hearts; HC → 5 (S001 tally).
- Variants: MOD-090 Wind (no pot hearts), MOD-082 Hero.

## Decisions
- Sand-chests is `recommended` with `affects` and a skipnote on the f79 step.
- est stays 60m (step sum ~64m).

## Coverage mapping
item-gust-jar -> 02-deepwood-shrine-madderpillar
poh-deepwood-shrine-map-f82 -> 02-deepwood-shrine-heart-piece-south-web
poh-deepwood-shrine-blue-portal-f79 -> 02-deepwood-shrine-heart-piece-blue-warp
item-earth-element -> 02-deepwood-shrine-earth-element
hc-deepwood-shrine -> 02-deepwood-shrine-earth-element

## To confirm
None.
