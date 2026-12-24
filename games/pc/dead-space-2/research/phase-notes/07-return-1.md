# 07-return-1

- Sources: S013 (route, main), S011 and S012 (cross-check), S010 (log), S005 (counters), S001 (pickups).
- Nodes: S011 also lists one in the Stalker warehouse. The files have none there and the count is 4 without it, so it is left out; the step tells the player to search the lockers anyway.
- The Electrician: the files place 8 semiconductors in chapters 2 to 5, so Secure Storage makes 10. Put on that step with a fallback.
- Secure Storage contents beyond the semiconductors come from the files.
- The exact point where the laundry floor closes is not stated; the missable text says before the lift down.
- Gap: none that changes play.
- Review: the chapter-start node is `ch03_ch04_trans/psec_03_floor_02_hall_left_03` (its 1,200 and 700 credits match S013's second apartment), not a duplicate row. That leaves `psec_02_floor_01_hall_right_02` (a container; the room has lift signs) as an undescribed fifth node. Verify flag on the lift step.
- 2026-12-24: decoded positions show nodes in two places: by the save station after the maintenance lift, and in a corridor beside the fire room. The Stalker hall has none. Verify flags removed.
