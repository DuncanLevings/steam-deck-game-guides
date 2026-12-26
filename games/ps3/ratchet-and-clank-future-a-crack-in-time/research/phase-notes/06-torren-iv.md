# Phase note: 06-torren-iv (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-08, §H C-ST3; `missables.md` M14; `device-compat.md` DW-02, DW-03 (from P-DEV-01, RPCS3 wiki: boost pads, metal-rail drop-through after the lightning trap); S002 L992-1075 (walkthrough), L2393-2405 (gold bolts 15-17), L3057-3061 (Zoni 7-8), L3355 (Charge mod), L2829 (Spring Cleaning), Son of Kaden entry; IGN 038-045; S004 (Spring Cleaning: junk piles only before the Hollow; Son of Kaden; Champion Bowler); Lua `MOLONOTH/gameplay_8_hoverboot_chase.lua` L150-200 (exam), L270-310 (Son of Kaden: three volumes, time check, active whenever the course is ridden); `gameplay_0_global.lua` L892 (Spring Cleaning when the junk-pile group reaches zero); `data.md` §4 (Dynamo 16,000 opens at Molonoth; XP to level 5 per weapon); `confirm-code.md` §5 (Fastoon: any weapon to level 5), §8 (held weapon gets the kill XP); text bank (mission names, descriptions).

## Steps
- `06-torren-iv-fields`: IGN 039-040, S002 L998-1018. Zoni over the ledge right of the guardian head (IGN 040; S002 L3057). Crystal bolt is a time anomaly for after GC3 (IGN 039; S002 L2397) → phase 09. Camo crates (IGN 039). Junk piles all before the Hollow (S004). Rail warning applied to the pipe rail too, since the RPCS3 report says "metal rails" in general.
- `06-torren-iv-dynamo`: vendor in the Hollow (IGN 041); 16,000 (data, IGN). Stick-instead-of-tilt answer matches `00-setup-new-game`. Champion Bowler: text bank "Defeat 10 enemies with one dynamo"; S002 and S004 both suggest a large pack (S002: Bronze Cup Welcoming Party).
- `06-torren-iv-pass`: IGN 041-043, S002 L1022-1052. Mod behind the Vullards' machine (IGN 041) / bolt trail left of the wall past the bridge (S002 L3355). Battery Bot pick-up ■ and throw R1 (IGN 040-041). Lightning trap and jump timing from the RPCS3 wiki (DW-03); the chase rail is the "rail-grinding scene" it names (inference: it's the scripted chase; the pipe rail is short).
- `06-torren-iv-hoverboots`: controls IGN 044, S002 L1054-1062; 23 flares inside a minute (IGN 044); Son of Kaden under 45 s (text bank, IGN, S002). Course bolts IGN 045 and S002 L2393/L2405; Zoni at the starting ramp leads to the ship (IGN 045, S002 L1066). Re-running the course for Son of Kaden: Lua volumes always armed.
- `06-torren-iv-fastoon`: executable rule; XP values from data.

## Decisions and route changes (for the coordinator)
- **Coverage moved:** `mod-pistol-charge-trigger` is in `06-torren-iv-pass` (it lies past the bridge inside the Hollow, after the vendor), not in `06-torren-iv-fields`.
- The rail chase is written into `06-torren-iv-pass` (with the RPCS3 warning); `06-torren-iv-hoverboots` starts after the chase cutscene.
- **Champion Bowler (`sp-champion-bowler`)** may not happen on Torren IV: packs of ten are rare here. Suggest moving its coverage to the Bronze Cup (11) or the sweep (27); the step already sends the player there if it's missing.
- **Fastoon Warrior (`t-fastoon-warrior`)** may land a planet later (about 9,000 XP on one weapon by now depends on how kills were spread). The step says to tick it when it pops; the coordinator may prefer to map it to a later phase.

## Gaps
- Exact number and positions of the junk piles: not decoded (pod group only). The step gives the area and a re-check fallback.

## To-confirm
- None added in this phase.
- Hover-bolt button (2026-12-26): text bank core_text_tags 00322354, 008d6dbe and 005db5d1 use glyph U+E002 (the wrench button, □; U+E003 is jump, ✕) for hold-to-attach and release-to-launch. Step and handbook `06-gadgets` now say hold □, let go to launch.
