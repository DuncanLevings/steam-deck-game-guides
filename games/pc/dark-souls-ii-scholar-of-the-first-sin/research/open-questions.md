# Open questions: results of the settling pass (2026-12-27)

DATA = decoded game files (scripts read with `source-notes/tools/esd.mjs`, tables and map files with `lib.mjs`). FX = fextralife wiki, WD = wikidot wiki, Steam = Scholar discussion board. INFERRED = our reading, not stated by any source.

| # | Step | Answer | How sure | `verify` |
|---|---|---|---|---|
| 1 | 48-brume-3-memory | 18 minutes | Settled by data | Drop |
| 2 | 56-licia-fight | The orb is kept | One written source, data agrees | Drop, or keep softened |
| 3 | 57-smithing-straid | Sold once 30,000 souls gathered in total | Settled by data, FX agrees | Drop |
| 4 | 59-before-ng-fume | Broken idols stay broken | Settled by data, FX agrees | Drop |
| 5 | 60-r2-start-champions | Reaching the last question is enough | WD, data agrees | Drop |
| 6 | 61-r2-wharf-key | Either of two levers opens the gate | Data for the levers, sides INFERRED | Keep softened |
| 7 | 65-r2-keep-smelter | A bypass exists, but it is a drop, not a ladder | WD for the drop. Way to the bonfire open | Fight him and drop it |
| 8 | 72-r2-throne-again | Guards, queen and Aldia return | Data, two written sources agree | Drop |
| 9 | 83-champion-rings-farm | Unlimited as a Champion, 12 otherwise | Several sources | Drop |
| 10 | Kill limit | About 12, some say 15. Champions switches it off | Several sources, number not found in tables | None needed |
| 11 | King's Gate Ascetic | Throne side and lower castle yes, King's Passage no | Data for bosses and objects, enemies INFERRED | Soften |
| 12 | Bell Keepers partial count | Unknown across playthroughs. The rank itself carries over | Still open | Keep |

## 1. Time limit in the Memory of the Old Iron King

- **Evidence:** DATA, `event_m50_36`, state 55000: the timer is called with 1050, 1070 and 1080 seconds. Those are the warning (17:30), the fading message (17:50) and the exit (18:00). The same routine in the giants' memories uses 270, 290 and 300 seconds, which matches W1's five minutes there. W2 says the memory is timed.
- **Not explained:** the script has a pause command tied to two regions. Where the clock stops, if it does, is unknown.
- **Tried:** memory scripts of all maps, W1, W2, FX memory page (says nothing on time).
- **Wording:** "You have **18 minutes**. A message warns you half a minute before the end, then you're put outside."

## 2. Crushed Eye Orb after a lost fight

- **Evidence:** ludo.guide (Scholar page on Licia) says she stays and the orb can be used again. DATA: the orb's use record lacks the marker that one-use items carry, such as the Cracked Red Eye Orb. No command in the Majula script takes it away, and its trembling is armed again while Licia lives. The meaning of the marker is INFERRED.
- **Tried:** orb and Licia pages on FX and WD (nothing on a retry), Steam.
- **Wording:** "If you lose, you keep the orb. Use a Human Effigy, go back to her and use the orb again."

## 3. Agape Ring at Straid

- **Evidence:** DATA: the shop row needs flag 100780. `event_m10_16` sets it when a check against `EventCommonParam` row 16 (30,000) passes. The Shrine of Winter door uses the same check with row 14 (1,000,000), the known total-souls gate. FX gives 30,000 Soul Memory.
- **Wording:** "It's in his stock once you've gathered 30,000 souls in total. You passed that long ago."

## 4. Ashen Idols after the Lowermost Floor Ascetic

- **Evidence:** DATA: broken idols set flags 536000040 to 536000051. None is in the reset list of any of the six Brume Tower bonfires. The Lowermost Floor list holds only 536000081 and 536020082 to 536020084. FX reports a test at this same bonfire with the same result.
- **Wording:** "Statues you've broken stay broken. Any you left whole still heal him."

## 5. Victor's Stone and the achievement

- **Evidence:** WD: you needn't join, only reach the last confirmation. DATA, `talk_m10_04`: the stone asks three questions. The flag for having found the covenant is set just before the third one is shown. That this flag drives the achievement is INFERRED.
- **Wording:** "Read the stone and answer **yes** to the first two questions. The achievement comes as the third question appears. Answer **no** there if you don't want to join."

## 6. Gate between Straid's tower and Servants' Quarters

- **Evidence:** DATA, `event_m10_16` state 2030: gate 10161028 (-143, 14, 599) is worked by **two** levers, 10161071 (-144, 14, 601) and 10161072 (-141, 14, 604). Each has its own action region (203000, 203001), and either one opens it. The ordinary gates on this map, 10161025 and 10161026, have one lever each. W2 pulls a lever here coming from the barrel room, and goes on to the pot room and Straid.
- **INFERRED:** that the second lever stands on Straid's side, and that this is W2's gate. Height and position fit.
- **Tried:** W1 (never uses this gate from above), W2, WD and FX area pages, one web search. None describes the way down.
- **Wording:** "At the gate below the pot room, look for a lever on your side and pull it." Softened `verify`: "The game's files show two levers for this gate, one of them probably on Straid's side. If you find none, go round past the three Sentinels."

## 7. Way round the Smelter Demon

- **Evidence:** WD, Iron Keep: with the great bridge only **half** lowered, drop from it to the walkway below, turn the wheel to put out the furnace, and use the doors beside it to reach the second half of the keep. FX calls him optional. No source found describes a ladder round his hall, and `stages.md` names no source for its ladder.
- **Edition:** WD doesn't say which edition its route is from.
- **Open:** whether this way reaches **Ironhearth Hall**, which is the step's done condition. One Steam comment says a door there can't be opened from the far side.
- **Tried:** object tables of `m10_19` (doors found, no ladder identified), W1, W2, FX and WD pages, a PC Gamer search excerpt. Fandom and Prima refused the request and were left alone.
- **Wording:** "He guards the way to **Ironhearth Hall**. Fight him." This removes the open point.
- **Also affected:** `76-r3-keep-2.md`, line 27, states the ladder as fact with no `verify`, then lights Ironhearth Hall. It needs the same change.

## 8. What returns after the King's Gate Ascetic

- **Evidence:** DATA: the King's Gate reset list clears the flags of the guards, Nashandra and the ending (221000091 to 221000098, 208030, 208031) and Aldia's (221000001, 221000006, 221000007). Vendrick's death (100978) and Aldia's earlier talks (100747) aren't in it, so his conditions stay met. WD: guards, Nashandra and the two Pursuers return. An Escapist guide says Aldia returns after an Ascetic.
- **Wording:** "Both guards, the queen and Aldia come back stronger, and so do the two Pursuers. You choose an ending again."

## 9. Rhoy without limit

- **Evidence:** FX (Awestone, Rhoy and covenant pages): 12 invasions, unlimited in Scholar while you are in the Company of Champions. The Steam guide 2747801211 and two Steam threads agree, one from a player who farmed 50. DATA: his two spawn rows carry no limiting condition.
- **Wording:** "As a Champion you can fight him without limit. Outside the covenant he stops after 12 times."

## 10. When ordinary enemies stop returning

- **Evidence:** FX and WD say 12. Steam players say 12 to 15. W1 says 12 to 20 for the Majula pigs. FX, WD and Steam agree that enemies keep returning while you're a Champion, and that the old count is back when you leave. Special one-time enemies don't return.
- **Tried:** spawn, registration, enemy, character and common event tables. No limit found, so it is probably in the program itself.
- **Wording:** "After about 12 to 15 kills an enemy stops returning. In the Company of Champions they keep coming."

## 11. Reach of one Ascetic at King's Gate

- **Evidence:** DATA, boss flags: King's Gate holds the throne fights. Central Castle Drangleic holds the Looking Glass Knight. Forgotten Chamber holds the Dragonriders. Objects follow the same split: King's Gate has the entrance and lower castle, Central Castle has King's Passage.
- **INFERRED:** that ordinary enemies follow the objects. The spawn tables have no bonfire column we could identify.
- **Wording:** "One Ascetic at King's Gate covers the lower castle and the throne room. King's Passage belongs to **Central Castle Drangleic**."

## 12. Bell Keepers count across playthroughs

- **Evidence:** FX: covenants and **ranks** carry over. FX and Steam: leaving a covenant doesn't lose the rank. One Steam excerpt says a partial count carried over in another covenant. Nothing covers a partial Bell Keepers count.
- **Tried:** reset lists (no covenant flags in them), covenant tables and scripts (the count isn't stored there), FX and WD pages, three Steam threads, two searches.
- **Wording:** "Finish the rank before you start the next playthrough. We don't know whether a half-finished count is kept."
