# Phase note: 24-great-clock-bonus (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-26, ST-27; IGN 150-151 (race and chase), 155-159 (bonus returns and puzzles), 161; S002 L2232-2240 (chase line), L2278-2345 (GC GB 1, 3, 5, 8 with puzzle solutions); Lua `GREAT_CLOCK_E/.../main.lua` L144-160 (`GCE_CLANK_START`, `GCE_VISITED` set on arrival), L760-800 (with `GCE_RATCHET_OUTSIDE_BOSS` set, the level reveals `CLOCK_TELEPORTER_OUTSIDE_AZIMUTH`, the time portal and `GCE_WEAPON_VENDOR`), L806-815 (door save trigger, `SaveGame(4)`, a load point); `NEFARIOUS_STATION/.../gameplay_0_global.lua` L576-597 (station portal to GC5 once `GCE_VISITED`); P-DEV-01 L46 (rail drop-through: don't jump the first two bombs), L44 (boost pads); `confirm-code.md` §6 (skins 9/16/24/32/40); `acit_tables.txt` (Custodian X 50).

## Steps
- `24-great-clock-bonus-reach` (**new; holds the Clank race and the Ratchet rail chase**). The Clock teleporter only exists once the save is past the rail chase (`GCE_RATCHET_OUTSIDE_BOSS`), and Nefarious's defeat forces the Clank race (data.md §3), so the race has to come before the bonus bolts. Phase 25's `25-orvus-chamber-race` step is now "go through the last door".
- `24-great-clock-bonus-gc1`: IGN 156; S002 L2278-2284. Outta Time aside from `missables.md` M3.
- `24-great-clock-bonus-mnemonic`: solutions paraphrased from S002 (GB 3, 5, 8); IGN 157-159 give different, also valid, solutions (IGN 161: puzzles have several).
- `24-great-clock-bonus-skins`: `confirm-code.md` §6; WH032 (skins in Extras).
- `24-great-clock-bonus-check`: `confirm-code.md` §4 (Thrifty = collected, spending ignored); `endgame.md` (lands near the final battle); WH032 (Skill Points menu highlights done ones).

## Gaps
- Whether the teleporter and portal appear on the first arrival at the door or only after a reload: the code reveals them on load; the step tells the player to Restart and load if they're missing. No verify needed.
- Exact layout of the Clock teleporter menu (IGN 155 only). Plain enough for play.

## To-confirm
- **Outta Time on a return visit** (`24-great-clock-bonus-gc1`): **resolved 2026-12-26**. GREAT_CLOCK_A main.lua:1114-1131 registers the start and end volumes at top level on every load with no `unset_event`, so the timer re-arms each visit. Volume positions (gp_prius TUID table 0x25060, 64-byte matrices in 0x2505c): return-visit spawn RESPAWN_GCA_START_REVISIT (310.9, 5.9, 416.5); thin start trigger SKILL_PT_VOL_START (313.9, 15.0, 418.8), about 4 units ahead; first-visit spawn RESPAWN_GCA_START (310.0, 16.7, 416.4); end trigger SKILL_PT_VOL_END (309.3, 23.3, 138.8) at the far end. The revisit block (main.lua:390-480) only removes collapses and enemies, so the route is shorter if anything. High. Step text updated, verify removed.
