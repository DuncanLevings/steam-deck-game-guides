# Phase note: 07-finale (Stage 5 review, 2026-12-25)

Evidence: `stages.md` §B6; S001 L663-728, S002 L243-276, S003 L468-471, W36; Lua `prologue/finale_gameplay.lua` (barge Smuggler activated at `finale_reached_start` with autosave L216-233; never deactivated afterwards), `prologue/scene_smuggler.lua` L142-158 (Alpha, no autosave), `finale_boss_slag.lua` (autosave per power level L304-305), `npc_island/main.lua` (post-finale loop); `confirm-code.md` #2, #3, #7; EBOOT 0x74C class handler.

## Steps
- `07-finale-barge`: Lua scene_smuggler.lua. Fixed this pass: the barge purchase does not autosave (step now says to save by hand). The script never switches the Smuggler off, so "stops selling" became "treat stepping onto Slag's ship as the end of the offer" (whether the barge can be reached again is unknown and not needed).
- `07-finale-backup-save`: **verify removed** (T-MANUAL-SAVE): `cellSaveDataListSave2` import plus the "Create a new saved game." entry; current-slot autosave (`confirm-code.md` #7). The folder copy stays as optional extra safety.
- `07-finale-slag-1`: S001 L669-678, S002 L249-251, W36 L18. Glyph fixed.
- `07-finale-alpha-mod`: S001 L680-684, S002 L253 and L369-372, S003 L468-471. **Verify removed** (T-ALPHA-MOD): the 0x74C class's collect handler 0x239020 (vtable 0x81a788, next to the class's spawn code with `li r4,0x74C` at 0x238fa8) checks only that the hero touched it, reads the weapon id from pvar +0xAC and sets the mod bits on the hero's weapon record (hero +0x1ac4 + id×20, via 0x34e508) with no ownership check; buying the weapon later (0x34f348) sets the owned byte and leaves the mod bits alone.
- `07-finale-slag-2-3`: S001 L686-704, S002 L255-265.
- `07-finale-level-check`: renamed weapon names from the text bank (D§4); S001 L706-712.
- `07-finale-slag-4`: S001 L714-724, S002 L268-276; `confirm-code.md` #2 (post-finale replay).

## Gaps
- None.
