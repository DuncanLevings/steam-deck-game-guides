# Phase note: 04-island-battle (Stage 5 review, 2026-12-25)

Evidence: `stages.md` §B4 and §F2; S001 L468-510, S002 L193-202, S003 L267-270 and L311-316, W32; Lua `npc_island/scene_battle_mayor.lua` L77-81, `island_battle.lua` (L178 autosave at the start, L323 after the first duel), `scene_postbattle_smuggler.lua` (map 12,500 with autosave L320-334; Alpha 50,000 L434-449, no autosave); fixed payouts D§7; `confirm-code.md` #5 (`hero_give_all_ammo` at the battle start).

## Steps
- `04-island-battle-bay-mods`: S002 L194 and L349-356 (on landing), S003 L267-270 (Fusion Grenade then Ravager), S001 L499-508; F1 settles the Grenade mod. Two 0x74C pickups below sea level in this folder (D§5).
- `04-island-battle-mayor`: Lua scene_battle_mayor.lua; XP thresholds D§4.
- `04-island-battle-beach`: S001 L474-482, S002 L196-198; ship cannons 1,000 HP (D§7).
- `04-island-battle-obsidian-eye`: S001 L482-488, S002 L199-200; Skull Walker 200 HP, payouts D§7.
- `04-island-battle-decode-map`: Lua scene_postbattle_smuggler.lua; S001 L493-497.
- `04-island-battle-leave`: S001 L495, L510.

## Review
- Handbook 09 said "Observatory door"; fixed to the Obsidian Eye (W18, Lua names).

## Gaps
- None.
