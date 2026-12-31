# Fact-check 83-100 (phases 83-r2-ariandel to 100-r3-kiln), 2026-12-31

Fixed. DATA = find.mjs, decoded events and talk scripts; S002 = cheat sheet. Nothing was tested in play.

| Step | Was wrong | Evidence | Fix |
|---|---|---|---|
| 98 irina | "Don't talk to Eygon at the tower" blocks the dark path | m40 event 14005542 needs his states 1301-1303; the tower talk (73100304) sets 1301 | Talk at the tower; not in the shrine before the dark miracle is bought |
| 98 check | When his body is in the cell was not said | m31 event 13105680, body entity 3100721, npc 25800, lots 51700/51701; S002 | Conditions given |
| 98 irina | Bonfire never lit in this playthrough | Phase 92 | "Light it" added |
| 83 key | Cut the rope bridge to reach the village: that leads to the Depths | S002, phase 52 | Ladder down from Rope Bridge Cave |
| 83 enter, trade | Rose of Ariandel called a paired scythe | boss-weapons.json: Whip | "Whip", title and `ends` too |
| 84 first | Breaking floor and the way back over the fallen tower left out | S002, phase 55 | Added |
| 85 grave | "Thrusting katana" | boss-weapons.json: Katana | "Katana" |
| 85 bridge | "You don't need to empty its full bar" | No source for a threshold | Removed |
| 92 start | Main street to Cliff Underside: it leads to Dilapidated Bridge | S002, phase 06 | Wooden bridge right of the fire |
| 92 serpent | Way into the demon's yard missing | Phases 08, 72 | Lift platform and balcony |
| 93 doors | Blue doors put in the flooded hall; Patches taken as certain | S002, phases 15, 74; missables.md | Left of the great altar; way without him |
| 94 wolnir | Goblet "behind" the rope bridge; fog advice against phases 23 and 77 | Phases 22, 23, 77; written guides disagree on closing in, agree that the breath covers the front | Path by Anri's ledge; leave the front |
| 94 gate | Running past the bridge beast has a price | S002 | Added |
| 100 list | "21 of +1, 16 of +2 and higher"; "must have joined" covenants | DATA: 70 + 20 + 16 + Life Ring+3 = 107; endgame.md: owning the badge counts | Numbers and wording |

## Confirmed
- Eygon: tower talk 1301, Abyss Watchers 1302, shrine talk 1303, Dragonslayer Armour dead and no dark miracle bought: dead, body in Irina's old cell with both weapons.
- All 16 rings only from NG+2: gate and area in DATA, places in S002.
- Yorshka's Chime: her death alone drops it (event 20006030, lot 50610). The Darkmoon Blade check is a precaution.
- Playthrough 3: only the Old Demon King can be skipped. Playthrough 2: 83 to 85 are optional, no boss is needed for a boss achievement.
- 90 and 100 endings: S002, stages.md, events 14100100/14100101.
- The game marks 26 pyromancies; the route buys Fire Whip as the possible 27th.

## Open
- No verify flags in the block. The Patches scene in playthrough 3 rests on missables.md, not on a decoded trigger.
