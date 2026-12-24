# Phase notes: 15-cm1-pokitaru

Research pass 2026-12-24, from the library only.

## Evidence used
- CM carry-over: TX 1583 via data.md CM-8 (weapons, armour, bolts, skill points); S002 B4629-4632 adds titanium bolts and health. Gadgets/items: no source (stages §F gap).
- Multiplier: data.md CM-1 (thresholds 1,1,2,3,3,5,5,6,6,8,10 = 50 kills, cap x12), CM-2 (reset on damage); S001 L254-259; crates x2 data.md CM-3. Pokitaru CM health x48-64: data.md §8 table, difficulty.md.
- Titan price 250,000, ammo 2 -> 15 bolts/round: data.md §4. Titan at V4 only: S001 L214-217, L240-245; S002 B4644-4650. RYNO on Pokitaru's CM vendor list, 9,999,000: data.md §4, §6.
- Hyperborean Gloves: S001 L1315-1318 (wire above the magnetic track, right of tb-pokitaru-1), S003 C837-839 (top of the wall, a bit ahead), S002 B1195-1197. Agree; no verify. 23% per piece: data.md §7.
- Pokitaru flow: S001 L268-380.
- Crabs: S001 L2811-2814 (first holm after the raft has lots of crabs), S003 C377-384 (Armoogeddon bull kills without counting), S004 K136-140 (more crabs on a playthrough's first visit), S002 B3404-3409 (leave and return to respawn).

## Decisions
- Crab step is an optional fallback with no coverage (ids sit on `10-dayni-moon-crabs`); no `affects`, to avoid a false skip warning on 16 when the story return already got it.
- Titan buy placed at the first vendor; fallback = first vendor with the bolts.
- RYNO explicitly left for 26.

## Verify
- `15-cm1-pokitaru-carry-over`: gadget/item carry-over. Tried: data.md CM-8 (vars not named), all four guides. Next: look at the gadget list on CM start.
- `15-cm1-pokitaru-titan-lacerator`: Titan vendor listing and name (G-9). Tried: data.md §4 ("Titan %s" format not traced), §11 (vendor UI not traced), S001 L240-245. Next: read the vendor screen.
