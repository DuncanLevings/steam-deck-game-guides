# Confirm pass from game code — 2026-12-24

Settles or narrows five "to be confirmed while playing" items from the 3DS game's own code (the owner's `source-notes/exefs/code.dec.bin`, USA, loaded at 0x00100000), the N64 decomp (S200 family, zeldaret/oot) and the Ocarina ReFramed 2.5.1 source (S103). Every 3DS address below is in that code.bin. Function names for 3DS code come from the OoT3D Randomizer linker script (D01, `code/oot.ld`) where it names them; otherwise they are identified by matching the N64 function's logic, and the label says so.

Method for the code.bin reads: a short Node script (scratch only, not committed) found every ARM `ldr rX, =gSaveContext` (literal 0x00587958, from D01 `oot.ld` and S103 `z3D.h`) followed within 24 instructions by a byte load at offset 0x0E from that register. Offset 0x0E is `masterQuestFlag` (S103 `z3D.h`: `/* 0x000E */ u8 masterQuestFlag`). Functions were bounded by their `push {..., lr}` prologues and disassembled by hand-decoding ARM. A flag copied to another variable first would be missed; nothing found suggests that happens.

Web reads this pass (7): OOT3DHud `menu_touch.h` and `unified_menu_layout.c` (2.5.1 single/USA); OoT3D_Randomizer `savefile.c`, `z3D.h`, `oot.ld`; zeldaret/oot3d tree and `Bg_Haka/z_bg_haka.cpp` (asm stubs only, no logic); zeldaret/oot `z_bg_haka.c` and `z_en_skj.c`.

## CF-C01 — Master Quest heart drops: settled (3DS code)

**Answer:** Master Quest doesn't stop enemies dropping recovery hearts. The 3DS drop code has no Master Quest check.

- The code reads `masterQuestFlag` in 72 places (69 functions).
- `Item_DropCollectible` (0x36DF58–0x36E284, named in D01 `oot.ld`) doesn't read it.
- `EnItem00_Init` (0x1F69B4–0x1F7068, D01 `oot.ld`), `EnItem00_Update` (0x22B71C) and `EnItem00_Collected` (0x2B175C) don't read it either.
- The random-drop function at 0x374444–0x374A54 doesn't read it. This is the 3DS counterpart of N64 `Item_DropCollectibleRandom`, identified by logic: its arguments are (play, actor, position, params). It reads `gSaveContext` health (+0x44, compared with 0x10, the one-heart fairy rule), magic (+0x46/+0x47), age (+0x04) and rupees (+0x48), and it calls `Actor_Spawn` (0x3738D0).
- Only two Master-Quest-reading functions call a drop routine at all:
  - 0x362CB0 reads the flag only to skip a sound effect for one object in one scene. It then drops items through `Item_DropCollectible` and 0x374444 as normal.
  - 0x10109C reads the flag after its drop call, and only to adjust a position.
- Supersedes MC-01, DF-010 to DF-012 and DF-033 (difficulty.md). Double damage is a separate rule and still applies.

## CF-C02 — Where late saves reload: settled (3DS code)

**Answer:** It depends on where the save was made:

| Save made in | Reloads at |
|---|---|
| Inside Ganon's Castle (the trials hub, trial rooms, refill room), scene 0x0D `ganontika` | The castle's own entrance, entrance 0x0467 |
| Ganon's Tower (the climb), scene 0x0A `ganon` | The tower's entrance, 0x041B |
| Tower collapse (0x0E), castle collapse (0x0F), Ganondorf (0x19 `ganon_boss`), collapse exterior (0x1A `ganon_final`), Ganon (0x4F `ganon_demo`) | The tower's entrance, 0x041B |

- Function 0x44FBD4 is the 3DS save-load entrance chooser, the counterpart of N64 `Sram_OpenSave`. D01 hooks it as `patch_SetSavewarpEntrance` at 0x44FBE4.
- It reads `savedSceneId` (`gSaveContext`+0x7E). Scenes 0x00–0x0D look up the halfword table at 0x4DD934:
  - 0x0A gives 0x041B.
  - 0x0D gives 0x0467.
  - The table is identical to N64 `sDungeonEntrances` in `z_sram.c`.
- Scenes 0x0E, 0x0F, 0x19, 0x1A and 0x4F all branch to the literal 0x041B.
- Everywhere else: scene 0x34 (Link's House) or a child goes to 0x00BB, Link's House; an adult goes to 0x05F4, the Temple of Time. Health under 3 hearts is raised to 3 (+0x44 < 0x30 set to 0x30).
- This matches N64 `Sram_OpenSave` case for case.
- Scene numbers checked against the decoded romfs (`source-notes/decoded/scene-actors.json`).
- **Correction:** the guide said that a save anywhere in Ganon's Castle reloads at the tower. That's true only once you're in the tower. A save in the castle's refill room reloads at the castle's front entrance.
- **Still open: does anything save after the credits?** This pass didn't trace the ending or the Master Quest unlock write. No function called from the credits was identified, and `SaveGame` (0x2FDAC8) callers weren't followed. To be confirmed while playing. Affects MI-031.

## CF-C03 — When graves can be pulled: settled (3DS code)

**Answer:** A child can't pull a graveyard grave by day. At night a child can pull any time, whoever is in the graveyard. An adult can always pull. Nothing in the grave's code checks for Dampé or the boy.

- 3DS function around 0x3E4064 is the counterpart of N64 `BgHaka_IdleClosed`, found by the only code reference to message 0x5073, at 0x3E40E4.
- It runs when the player tugs the grave. It blocks the pull only if all of these hold:
  - `play->sceneNum` (play+0x104) is 0x53, the graveyard;
  - `gSaveContext.linkAge` (+0x04) is not 0, so Link is a child;
  - `gSaveContext`+0x10 is 0. That's the night flag, which follows `dayTime` as in N64 `SaveContext`.
- When blocked, it shows message 0x5073 unless a cutscene is running (0x37577C). It then sets a cooldown: 0x96 on 3DS, 100 on N64.
- Its other block is the N64 Lake Hylia one: scene 0x57, a child, and switch 0x23 unset (0x36E864). Pushing the grave never works.
- N64 `z_bg_haka.c` `BgHaka_IdleClosed` has the same conditions (`SCENE_GRAVEYARD && !LINK_IS_ADULT && IS_DAY`) and no actor check.
- zeldaret/oot3d has `Bg_Haka/z_bg_haka.cpp` only as `GLOBAL_ASM` stubs, so its source couldn't be compared.

## CF-C04 — Adult Lost Woods Skull Kid: narrowed (3DS scene data + N64 code)

**Answer:** He's almost certainly absent until your adult trade item is the Poacher's Saw or a later item.

- **3DS scene data** (`decoded/scene-actors.json`, `spot10`, the Lost Woods) places `En_Skj` actors as follows:
  - Child setup 0: room 1 has types 6, 1 and 2 (the ocarina-game stumps); room 9 has types 0 and 5 (the Saria's Song stump).
  - Adult setup 2: room 1 has two Skull Kids and room 9 has one, all with params 0xFFFF, which is type 63 (`(params >> 10) & 0x3F`).
- **N64 code:** `EnSkj_Init` in zeldaret/oot `z_en_skj.c` kills any Skull Kid whose type isn't 0, 1, 2, 5 or 6 when `INV_CONTENT(ITEM_TRADE_ADULT) < ITEM_POACHERS_SAW`.
  - The trade items after the saw (Broken Goron's Sword onward) have higher ids, so he stays once you pass it.
  - He has 10 health and drops `ITEM00_RUPEE_ORANGE` (200) on defeat. He sets no flag, so he returns when the room reloads.
- **Not settled:** the 3DS init check wasn't located in code.bin. In the 3DS item list (D01 `s_item.h`), `ITEM_SAW` is 0x32. A scan for comparisons of a save-file inventory byte with 0x31 or 0x32 found only unrelated code. The 3DS may address the trade slot through a lookup table.
- The route reaches the saw in phase 31, so at phase 23b he shouldn't be there yet.

## CF-C05 — Choosing an arrow type with Ocarina ReFramed: narrowed (mod source)

**Answer:** The mod keeps the game's own Items screen and passes touches through to it, so the normal double-tap on the Bow should work. It adds no arrow control of its own.

- **The Items page is the game's own screen.** `single_screen.c` comment: "Preserve the complete native Items interface at 75% scale", left-anchored on the upper screen, with the I/II strip cropped off. Nothing in the 2.5.1 single/USA source mentions arrow items, except `native_hud.c`, which maps every bow-and-arrow item to the Bow slot for the HUD icon.
- **Touches are forwarded to it.** In `input_remap.c`, while the Items page is open, a fresh touch inside `gMenuItemsClip` (`unified_menu_layout.c`: {24, 44, 190, 138}) is rescaled from `gMenuItemsSurface` ({24, 44, 240, 168}) to 320×240. It is then injected as a native touch (`InputRemap_InjectTouchPoint`).
- **Where to touch.** `menu_touch.h` stretches the touch panel horizontally by 5/4 (`MenuTouch_X`: x × 5 / 4) onto the 400×240 upper-screen layout. A tap at a spot on the touch panel lands on the item shown at the matching spot of the upper picture.
- **Buttons.** The only controller actions the mod adds on the Items page are:
  - D-pad Left or Down: assign the highlighted item to I or II;
  - the usual X and Y;
  - L and R to change tabs;
  - B or Select to close.

  Whether the game itself opens the arrow menu from a button press isn't in the mod source.
- **Still open:** the touch route on Azahar with this layout, and any button route, need a check in play.
