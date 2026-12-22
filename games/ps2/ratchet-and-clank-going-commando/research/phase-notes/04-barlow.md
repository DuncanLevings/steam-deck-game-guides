# Phase notes: 04-barlow

Research pass 2026-12-22.

## Evidence used
- Route: S004 L1900-2045; stages.md §5.
- Prices: Seeker 5,000; Bomb Glove 1,000, Decoy 5,000, Tesla Claw 8,000, Walloper 8,000, Visibomb 15,000, RYNO II 1,000,000 (data.md T1, P2-1: the game charges table prices; Fandom's 8,000 Visibomb is wrong). Free with a first-game save (P2-1).
- Races: S004 L1972-1996; circuit names from the text bank (ids 11786-11790 list Amateur, Intermediate, Vukovar, Assault, Expert) and F06; S004 says race 3 has the open shortcut and passive racers, races 4-5 have attacking racers; F01 names Vukovar as the shortcut/passive one. So the list order is taken as the unlock order (inference, consistent across both).
- Speed Demon: 2:10 (R-A01, F01, S004 L4311; S004 L1983's 2:15 overruled).
- Bolts: barlow-2 race water tunnel hard left (S004 L1976-1979, L3981-3986; F02 #8); barlow-1 machinery hound cave (S004 L2013-2022, L3988-3995; F02 #7).
- Electrolyzer: S004 L4642-4648.

## Decisions
- All five first-game weapons required here: Dobbo's Old Skool (phase 07) needs them. If short, the step says to return before Dobbo; **phase 07 may want a check step**.
- RYNO II left to phase 18.
- est 85m (steps sum 87m).

## verify
- `04-barlow-thermanator`: price 1,500 (S004 L2036) vs 1,000 (S004 L1120); the game table has no price.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `04-barlow-biker-helmet`: the Desert Riders NPC gives item 48 (Biker Helmet, text 13055) via `help_unlock_entry(0x30)` after the bike is fixed, before the first race (us2 `L04_00424978-sw-g8.c:95-117`). `verify` removed; step rewritten as a check. Where the bike flag (0x139605) is set wasn't found; S004 L1963-1967 puts the Electrolyzer puzzle there.
- `04-barlow-thermanator`: price **1,000** = weapon record 39 +0x80, charged by us2 `L04_004362F0-sw-g8.c:161-211` (v2.00 0x4366A4 loads the table at 0x27B4F0). S004 L1120 right, L2036's 1,500 wrong. `verify` removed.
- Race prizes added to `04-barlow-other-races` (Barlow table, data.md P2-5): first wins 2,000 / 3,000 / 4,000 / 6,000; Amateur pays 0.
