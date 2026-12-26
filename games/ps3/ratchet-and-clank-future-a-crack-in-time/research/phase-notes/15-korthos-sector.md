# Phase note: 15-korthos-sector (Stage 4, 2026-12-26)

Research pass: `stages.md` ST-16, §E; CT LEVEL_SPACE_SECTOR_3 (moon3a GB+Z, b/c/d Z, x/y/z mods); Lua SPACE_SECTOR_3/functions.lua:294-310 (`check_all_missions_complete`: six SS3 missions set the sector flag and `SKILLPOINT_THUG_FOR_LESS` = The Samaritan); SS4 moon scripts call `battle_fleed()` on leaving (same pattern assumed for SS3 battle moons); IGN 094-105; S002 L1754-1837, L2495, L3163-3183, L3411-3423; text bank mission titles and "acquired" messages; Proton Cutters message.

## Steps
- `15-korthos-sector-moons`: Alpha IGN 095 + S002 L2495/L3163; Beta IGN 096 + S002 L3169 and L1782 (gasket building; IGN takes the gasket before the job); Delta IGN 097 + S002 L3175 (plan follows IGN's set-by-set order); Gamma IGN 098 + S002 L3183. Proton Cutters at 27 Z = second Korthos Zoni by the skeleton's counts.
- `15-korthos-sector-missions-1`: junk hauler near Omega (S002 L1756; IGN 105 "edge of the region"); gasket IGN 104; escort near Delta, 20 fighters (S002 L1768, IGN 102). 6,000 each (IGN). Ace Pilot note: same 20-fighter count as the skill (X 20).
- `15-korthos-sector-missions-2`: order Alpha destroy → Depot hide (two boards) → Alpha set up (three) per S002 L1786-1830 and IGN 103-104. Skill point per Lua above.
- `15-korthos-sector-kill-moons`: 25 each (S002 L3411-3423; IGN 100-101 give 25 for Sigma and Tau); Omega enemy notes IGN 099. Mod identities per S002 and text bank names; coverage ids match. "Leaving ends the battle" from the battle_fleed pattern.
- `15-korthos-sector-bolts`: bolt trophy rule `confirm-code.md` §4.

## Route notes
- Step order changed inside the phase to moons → missions-1 → missions-2 → kill moons → bolts so the gasket is already held at the depot and the Proton Cutters are fitted before the space fights. No id changes.

## Gaps
- Exact enemy types on Sigma and Tau differ between walkthroughs (droids / "Agorians... robots"); the step only gives counts.

## To-confirm
- None.
