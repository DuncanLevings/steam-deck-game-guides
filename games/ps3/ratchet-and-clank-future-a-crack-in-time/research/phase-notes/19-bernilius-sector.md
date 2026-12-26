# Phase note: 19-bernilius-sector (Stage 4, 2026-12-26)

Research pass: `stages.md` ST-23, §E; CT LEVEL_SPACE_SECTOR_4 (4a GB+Z, 4b Z, 4c GB+Z, 4d Z, 4x/4y mods; sector mission flag functions.lua:210); Lua SPACE_SECTOR_4/space.lua:76-79 (convoy and Smuggler prompts off until `ss4_valkyries_defeated`, set when Carina dies); moon4x.lua (`battle_start` / `battle_fleed` on leaving); `acit_tables.txt` HIT_AND_RUN X 10, CALL_ME_ACE X 20; IGN 131-139; S002 L2023-2045, L2515-2521, L2669-2673, L2857-2861, L3207-3227, L3441-3447; text bank (Xulian message, skill texts, mission titles).

## Steps
- `19-bernilius-sector-moons`: Alpha IGN 132 + S002 L2515/L3207; Beta IGN 133 + S002 L3213; Gamma IGN 135 + S002 L2521/L3227; Delta IGN 134 + S002 L3219. Xulian at 35 Z = third Bernilius Zoni by the skeleton's counts.
- `19-bernilius-sector-kill-moons`: 40 / 30 (S002, IGN 136-137); Tau's two raised ledges IGN 137 / S002 L3447.
- `19-bernilius-sector-missions`: convoy near Sigma, 20 ships (S002 L2023, IGN 139); Smuggler near Alpha/Gamma, 30 ships per satellite (S002 L2033, IGN 138); 12,000 each. Hit and Run ram method S002 L2861; Ace Pilot S002 L2673. S002's "retreat so the shield never returns" satellite trick is a bug and is not routed (exploit policy).

## Gaps
- Whether a Quantum Reflector block or a ram counts as "being hit" for Ace Pilot is not in the data; the step follows S002 (blocking keeps the run).

## To-confirm
- None.
