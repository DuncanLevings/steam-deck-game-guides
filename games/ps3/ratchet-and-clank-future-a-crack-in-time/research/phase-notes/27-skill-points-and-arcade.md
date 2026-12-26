# Phase note: 27-skill-points-and-arcade (Stage 4, 2026-12-26)

Evidence: `coverage.json` (46 `sp-` ids, names, points); `source-notes/skeleton-map.txt` (phase per skill point); `confirm-code.md` §6 (46 points, 1,040 total, cheat thresholds, skill points persist into CM); `acit_tables.txt` skill-point rows (Master Blaster X 60 s, Custodian X 50, Sonic Assassin `TIMING_IS_EVERYTHING` X 50); S002 L2600-2910 (methods); IGN 160, 162 (Bancho code, cheat list); WH024 L356 (Master Blaster only awarded at game over); S005 BT17 (arcade location and score tips); WH032 (Extras menus); `missables.md` M3, M10-M16; P-DEV-01 L46 (Torren rail).

## Steps
- `27-skill-points-and-arcade-sweep`: checklist of all 46 by routed phase; fallback conditions per skill point. Sonic Assassin method from S002 L2606. IGN says Master Blaster is two minutes; data (X 60) and WH024 say 60 s; the step uses 60 s with a 90 s margin.
- `27-skill-points-and-arcade-arcade`: S005 BT17 tips; S002 L2758 and WH024 for Master Blaster.
- `27-skill-points-and-arcade-bancho`: IGN 162; device-compat DW-05 (code in two sources).
- `27-skill-points-and-arcade-cheats`: confirm-code §6, WH032, S002 L2911-2990 (Customize Aphelion options include Hot Rod).

## Gaps
- Whether Pest Control's Teratropes, the Outta Time timer, the Axiom dropship battle and Brainiac (via Bypass Puzzle) can be redone on the story save is unknown (`missables.md` M3, M12, M13, M15). The step gives Challenge Mode as the fallback for each, so none is marked verify.

## To-confirm (2026-12-26 retry)
- **Pest Control refill**: **resolved**. NEFARIOUS_STATION: all 18 dust-creeper instances (types 386 and 1714) have spawn mode 0 at pvar +0x7c (always spawn; mode enum in `confirm-code.md` §13); no script hides them; `gameplay_0_global.lua` runs on every load (main.lua:477) and re-registers both `on_num_alive` pod checks with fresh empty flags (390-411). A revisit is a full retry. High.
- **Outta Time on the story save**: resolved through `24-great-clock-bonus-gc1` (timer re-arms every visit); plan line and Done when updated.
- **Brainiac via Bypass or a revisit**: **still open** (verify kept, Brainiac only). Tried: gcd_puzzles_main.lua:194-201 (check on first entry to VOL_GCD_PUZZLE02_VICTORY, then unset; the script runs on every load, main.lua:1284); main.lua revisit block (puzzle doors forced open, end platforms triggered once SAVE.ss4_entered); executable time-pad command switch 0x20f780: command 5 → 0x1c5118 (posts event 34; taken to be Bypass) is separate from the reset that sets the clock to −1 (command 7 → 0x1da23c), so Bypass probably leaves the clock as it was; bypass warp volume 2 sits at (53.9, 99.9, 9.7), the victory volume at (64.8, 102.8, 5.5); text bank 0019ff68 warns bypass may block skill points. Untried: device only (whether a return visit's pads still record, and where Bypass leaves Clank). The plan solves the room; Challenge Mode is the fallback.
