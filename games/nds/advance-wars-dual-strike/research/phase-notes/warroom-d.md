# War Room group D: phase notes

No source has a guide for these nine maps. All plans are our own, from the decoded boards (`board.mjs`), damage data and `data/cos.json`. Moves were checked for terrain and movement cost with `tools/tmp-warroom-d/days.mjs` (days to reach a tile) and `tiles.mjs` (landing tiles). Enemy units aren't modelled. Nothing was played.

| Phase | Record | What the plan rests on |
|---|---|---|
| w20 | 157 | Copter from (12,8) lands at (2,5) on day 3; HQ (2,3) on day 4. Enemy tanks only reach us over the bridge ending at (10,14) |
| w22 | 159 | (13,4) is the only land link between the halves. No airport or port on the map |
| w27 | 164 | Two copters fly 20 tiles to (21,1) and (21,3) in three days with Sensei. HQ (24,2) is 3 tiles from each drop |
| w28 | 165 | Neither enemy has an HQ, so it's a rout. Vehicles enter only at (5,5) and (11,5). Grit's Artillery on (8,5) reaches both, plus bases (8,1) and (8,9) |
| w37 | 174 | HQs at (8,11), (4,11), (0,11). Enemies start with one base each |
| w38 | 175 | Bases (2,5) and (11,5) are the only openings in our pipe wall. Vehicles can't leave Javier's field |
| w42 | 179, upper 184 | Airport (9,6): three days for us, four for Kanbei. HQ (19,5) has only two open neighbours |
| w43 | 180, upper 185 | HQ (14,13) is boxed in pipes; the only way in is seam (13,12). Grit's Artillery at (13,16) is exactly 4 tiles away, in a strip nobody can enter |
| w44 | 181, upper 186 | Airport (8,16) beside our base. Drop at (2,3) on day 7, HQ (1,1) on day 8 |

## Facts from other files

- Sami: 15 capture points at 10 HP, so 4 HP finishes on the second day (also in `warroom-a.md`, w01).
- Only the lower screen has to be won: S004 `wr3-40-jelly-island.md` L23, stated for Jelly Island. Applied to w42, w43 and w44.
- Upper boards are separate records (184 to 186), so `maps.mjs` shows no second map beside 179 to 181. Three of our maps have a second screen, not two.
- Re-Boot Camp `warroom.md` L90 and L93 gave the idea of an early copter on w20 and w27. Nothing else was taken from it.

## Still unknown

- Enemy builds and how well each HQ is defended when we land.
- Whether a beaten enemy's properties become ours.
- How two screens count together for Power, whether they share funds, and what losing the upper front does.
- How many hits a seam takes (w43).
- Four Acres: a second version of the files may hold a 24 by 12 map (TC-08). The step says which board the plan is for.
