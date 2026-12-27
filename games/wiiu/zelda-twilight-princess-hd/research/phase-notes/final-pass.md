# Final pass (Stage 5) — leftovers and to-confirm items (2026-12-26)

Decoding was done from the owner's v81 dump (`Zelda.rpx`, stage archives) with the zeldaret/tp decomp as the key. New private tools: `source-notes/tools/flw_flags.mjs` (message flows that set a flag), `plyr.mjs` (room spawn points and scene exits); scratch scripts for the disassembler, the cave map (`D_SB02` collision) and the icon textures were not kept in the pack.

## Part 1 — review leftovers

- **23 mortal-draw**: `requires="19-castle-town-after-the-sword-helm-splitter,21-lake-hylia-and-zora-poes-howling-stone"` added (both ids exist).
- **Handbook 18 Blizzeta**: spikes are read from their reflections in the icy floor, as phase 27 says.
- **Fairy before the Cave of Ordeals**: phase 32 is right, phase note 24 was wrong. Pots (`carry*`) hold their item in the x-rotation low byte (decomp `d_a_obj_carry.cpp:1061`); item 30 = fairy. Fairy pots: Lakebed rooms 3 and 7, Arbiter's Grounds room 9 (the Big Key room), Temple of Time room 8 (the boss-door room with the two Gohma, `E_kg` ×2), City in the Sky rooms 2 and 15, Hyrule Castle. HD's Hero Mode heart check covers only items 0 and 31, so fairies still come out. Phase note 24 corrected; phase 24's Big Key step now points at the fairy.
- **Great Spin wolf**: `GWolf` skill 7 is in Castle Town (F_SP116) room 1 at z −9500. Room 0 is the central square (crowds, shops, `Savmem`); room 1 runs north from it (z −126 to −23,700; −z is north, checked against the room-16 south and room-8 west wolves). So: the north road. Phase 35 step and systems.md table fixed (north/south don't flip, so no variant).
- **Angry Midna vs the Compass chest**: Palace of Twilight room 2 has the Compass (layer 14) at (−2700, −1196, −1661), small key 2 at (−3950, −1200, −5075) and the stamp at (−2400, −21, −1550). Same corner, but the stamp is on a ledge about 1,175 units above the floor chest. Phase 39 step says so.
- **Spoilers via names**: learn chips show only the topic title unless one step links the same topic twice; no step links `18-bosses` twice, so no boss name shows on a chip. Unreached phases show only `spoilerTitle`, coverage items in locked phases show "Hidden until later", and every boss-named database entry has `firstSeen`. The leak was the Twili Midna name (it hints at Midna's true form, seen in the ending) in handbook topics visible from the start and in phase attributes: now "the 50th stamp", with the name inside `:spoiler[]` where kept (handbook 11, 12, 15, 16, 19; phases 41, 44, 45). Zant in handbook 12's stamp list is spoilered too.

## Part 2 — to-confirm items

Settled (details and sources in `to-confirm.md` → Resolved):

| Item | Result |
|---|---|
| 20 gorge cavern | Collision-mesh map confirms the flipped sequences; turns defined; stamp O path added |
| 22 Magic Armor | 2.7 Rupees/s drain; 10 per quarter heart after Hero ×2 (80 for a one-heart hit) |
| 23 roast heart | Not losable (`Obj_rw`, base layer, respawn code); `missable` dropped |
| 35 Sky Cannon | Save is safe in HD (Shad reposition fix present; bug was Wii USA rev 0) |
| 24 load point | `Savmem` markers; dungeon entrance; camp entrance; courtyard entrance end |
| 44 letters | Every trigger flag decoded; matches S004; Barnes sender labels corrected in handbook 13 |
| 29 Sinking Lure | 10 cm records for bass, pike, catfish; first catch only registers; pick the first choice |
| 41 buried hearts | Never in Hero Mode (dig spot and table drop checks); Rupee digs unaffected |
| hb:02 controls | D-pad Up = TV map; right stick pressed = first person |

Side findings: Hero Mode doubles every damage path found (multiplier 0x02905130; a second, untraced flag at 0x1016399F can double again); placed heart items don't spawn in Hero Mode except in D_MN11A and one F_SP116 case. data.md, systems.md (SY-153, SY-160), difficulty.md (DF-011, DF-014) and missables.md (MI-012) carry the notes.

Still open: the six on-device checks in phase 00 (Steam shortcut, Steam layout, screen touches, app switching, on-device checks, the Screen Mirroring install). Only the owner's Deck can answer them; Untried set to "none" with that reason.

Not settled here, no step depends on them: shop prices and the HD bomb-bag base (data.md Not decoded).

## Checks

- Validator: this pack 0 errors, 0 warnings.
- `audit.mjs` re-run: 0 findings, counts unchanged (audit.md notes the re-run).
