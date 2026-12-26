# Phase notes — 05-cave-of-flames

Research pass 2026-12-25 (Stage 4). Library and game data; no web lookups.

## Stub audit
Stub steps kept; Rupee and Kinstone chests folded into the steps where they sit. Boss prep split from the boss.

## Evidence per step
- Room flow: S001 cave-of-flames.txt 2.1–2.4; S002 cave-of-flames page; decoded item-locations (SpinyChus key + Cane; Rollobite key + 50 Rupees; MinishLava kinstone + Map; MinishSpikes 2 kinstones; PathBossKey2 kinstone; Compass; BossDoor kinstone + 100 Rupees + Big Key; CartWest PoH f60).
- heart-piece: decoded `CaveOfFlames_CartWest` PoH f60; S001 bomb the south wall in the blade room.
- cane: 8 Spiny ChuChus (S001).
- Gleerok: S001, S002 (Cane flips the shell, run up the neck, slash the jewel).
- Reborn Rupee Like variant: Reborn diff `rupeeLike.c` (10 bites; with no Rupees takes the Small Shield, else ¼ heart). Shield rebuy at Stockwell 40 (price table). Whether the eaten shield comes back was not determined; the text only says it can be rebought.
- Heart count: 5 + 1/4 entering; f60 → 6; HC → 7.

## Decisions
- No separate Rupee-chest steps.
- est stays 70m (step sum ~62m).

## Coverage mapping
item-pacci-cane -> 05-cave-of-flames-cane
poh-cave-of-flames-cart-west-f60 -> 05-cave-of-flames-heart-piece
item-fire-element -> 05-cave-of-flames-fire-element
hc-cave-of-flames -> 05-cave-of-flames-fire-element

## To confirm
None.
