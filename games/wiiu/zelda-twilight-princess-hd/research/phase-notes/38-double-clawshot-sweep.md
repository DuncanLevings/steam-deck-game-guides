# Phase notes: 38-double-clawshot-sweep

## Evidence
- ST-220, ST-221; S001 palace-of-twilight-walkthrough (zc-all.txt 1660–1667); S004 stamps, equip, letters.
- STAR: 15 Rupees, 90 s, quiver 100 (SY-052; price and time S001 only, S004 confirms the Purlo letter and quiver). Letter 11 (Purlo) after Argorok: S001 and S004.
- Stamp V: S001 and S004 at the bottom of the hole. Data: room 16 "Fountain Chest" (V) at y −9,100, below the "Double Clawshot Chasm Chest" (Orange Rupee) at y −3,593, so V is at the bottom and a Rupee chest sits partway down.
- poh-09: data F_SP121 room 3 Double Clawshot chest; S001 directions (NW part, west wall) flipped, variant.
- Letter 12 ("Jr.", Ooccoo's son) after the city: S004 letters only.
- Count check: totals from coverage.json and route-plan (57 Poes, 42 Pieces, 39 stamps: 50 minus Palace 2, Cave 5, Castle 2, Rupee, Twili Midna).

## Decisions
- STAR Game written as an optional grind with grants/ifSkipped; nothing downstream depends on it, so no `affects`.

## Coverage mapping
upg-quiver-100 -> 38-double-clawshot-sweep-star-game
letter-11 -> 38-double-clawshot-sweep-star-game
stamp-letter-v -> 38-double-clawshot-sweep-stamp-v
poh-09 -> 38-double-clawshot-sweep-gorge-heart
letter-12 -> 38-double-clawshot-sweep-count-check
