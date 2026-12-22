# War Room group A: phase notes

Sources are `S004-warroom-aw3-wr3-NN-<name>.md` in `research/source-notes/raw/S004-wwn/`, matched by map name. Every fixed move was run through `research/source-notes/tools/tmp-warroom-a/mv.mjs` (terrain and movement cost only; enemy units on the path aren't modelled). "Exact" = all listed moves fit the board.

| Phase | Source, lines | Record | Board check and changes |
|---|---|---|---|
| w01 | 01, L11-81 (Sami) | 138 | Exact. Source uses Conqueror and Invader; the guide leaves skills off. L73 (3 HP capturer fails) refers to your own Infantry: Sami captures 15 at full HP, so 5 points stay and 4 HP is needed. L65 (5 or 6 HP) is the enemy Infantry |
| w03 | 03, L31-117 | 140 | Exact |
| w05 | 05, L11-225 | 142 | Exact to day 5. The day 5-6 dice targets were dropped for a looser rout, own work |
| w12 | 12, L41-157, line for ordinary air units | 149 | Exact |
| w15 | 15, L43-163 | 152 | Exact. The reef is (18,2) |
| w23 | 19, L33-113 | 160 | Exact. The infantry needs base (17,2) free on day 6 |
| w25 | 21, L33-117 | 162 | Exact. The reader notes and guide give the silos by order, bottom two first |
| w26 | 22, L35-207 | 163 | Exact for our moves. Neotanks move before day 2, so silo targets are written by effect. The APC route needs the seam at (5,5) open |
| w04 | 04, L23-103 | 141 | Exact to day 5. From day 6 the source is general; the plan follows it plus the map |
| w07 | 07, L23-87 (8 days) | 144 | Exact. Drake sinks the Submarine in one attack (base 90, 120 attack), so the attack waits for day 8 to put both kills on one day |
| w08 | 08, L23-141 | 145 | Exact to day 5. Landing: forest (10,15), airport (10,16), HQ (12,16) |
| w09 | 09, L23-133 | 146 | Day 5 Recon "7 east, 1 north" needs 10 movement of 8. Written as a drive along the road toward the southeast base |
| w13 | 13, L23-147 | 150 | Exact for the APC opening. From day 8 general in the source |

- Days 8 to the limit in all fallbacks are our own advice.
- Technique: counted as one loss per ten built units (the handbook rule). The source's 2 at 19 and 4 at 37 were rounded up to 20 and 40.
- Open: how the War Room battle save works and if loading rerolls damage (TC-04). Tested in `w01-spann-island-save-test`.
- Verify flags: `w01-spann-island-save-test`, `w05-pivot-isle-s-rank`, `w09-ridge-island-s-rank`.
