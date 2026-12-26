# Phase notes — 04-mount-crenel

Research pass 2026-12-25 (Stage 4). Library and game data; no web lookups.

## Stub audit
Stub steps kept and split into the climb's natural stages (two sprouts, whirlwinds, Grip Ring caves, wall, summit, rain, block caves). The golden Tektite kill moved to phase 06 (it spawns only after fusion 059, which happens at the mines here; the way down in 06 passes its room).

## Evidence per step
- Route: S002 ascent page, S001 ch. 2 lead-in, Thonky mt-crenel.
- heart-piece-water-cave: decoded `Caves_WaterHeartPiece` PoH f64 + kinstone + 50 Rupees; exit of the Mt. Crenel centre room.
- green-bean: S002, Thonky; Minish chests red and blue (decoded `ChuchuPotChest` area chests).
- heart-piece-fairy-fountain: decoded `Caves_FairyFountain` PoH f125.
- grip-ring: price table 40; block room solution Thonky/S002.
- great-fairy: S001, Thonky Great Fairy appendix (third answer "Neither" → 30 bombs).
- hermit: Thonky (route and figurine 024 unlock by talking); Hermit has 5 random fusion slots (decoded fusers).
- rainy-path: S001 boulder sequence (left 1, up 2, left 1, up 2, left 4, down 1, left 10, up 4, right 1); Thonky matches the opening moves.
- block-caves: S001 and Thonky agree on the boulder cave (down 1, left 2, down 2, left 3, up 1, left 1, up 1, left 1); chest blocks S001.
- melari: S001, S002.
- golden-tektite-fusion: decoded Mountain Minish fid79, fusion 059 green-C, stability 100, SE room of the mines; golden-b spawns in the centre room at (504,280), 100 Rupees.
- wind-crest: Thonky appendix (south of the Cave of Flames).
- Reborn rain variant: MOD-090 damage ×4.

## Decisions
- Fairy-fountain step bottles a fairy for the Cave of Flames boss; the earlier fairy spring is touch-only because the bottle holds water.
- est stays 70m (step sum ~76m).

## Coverage mapping
poh-crenel-caves-water-heart-piece-f64 -> 04-mount-crenel-heart-piece-water-cave
poh-crenel-caves-fairy-fountain-f125 -> 04-mount-crenel-heart-piece-fairy-fountain
item-grip-ring -> 04-mount-crenel-grip-ring
great-fairy-mt-crenel -> 04-mount-crenel-great-fairy
cap-bombbag-great-fairy -> 04-mount-crenel-great-fairy
fusion-059 -> 04-mount-crenel-golden-tektite-fusion
windcrest-mt-crenel -> 04-mount-crenel-wind-crest

## To confirm
None.
