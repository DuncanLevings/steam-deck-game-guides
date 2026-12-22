# Phase notes — 16-skull-woods-items

Research pass 2026-12-21, from the library.

- Route: S001 Skull Woods (entrances A to H, Part 1, Part 2) as the full chest route. S002 ch.8.2 agrees on D, E, F and H but skips the compass, the map and the bridge-room chest. ST-093 to ST-098.
- Chests (DA-012, chests.json), 7 real ones:
  - 0x67: Compass
  - 0x68: small key (the room right of the compass, called B, the "bumper room" pit)
  - 0x57: small key, and the Big Key
  - 0x58: Map, and the Fire Rod
  - 0x59: small key (the bridge room in part 2)
- Keys (DA-040): 5 small keys. Part 1 uses one door (B room, upper right). Part 2's two doors are left for phase 27; the spare keys from part 1, the F pot and the bridge chest cover them.
- Positions:
  - Holes come from the usdasm 1BB800 pit table on OW 0x40, in a 1024 px area: compass pit (624, 576–607), bumper pit (784, 544), big-chest pit or bush square (768, 400), middle pit (480, 224).
  - Doors come from the 1BBABF entrance table: west/F (224, 512), statue/D (576, 576), big chest/A (736, 592), back/H (144, 192).
  - Letters are matched to destinations by the room each lands in. The holes step carries a verify flag for that matching.
- Statue puzzle: S001 (plate between the barriers, push the statue to the centre, pull it up) combined with S002 (lift the centre skull pot, pull the statue).
- Bridge-room chest: the S001 and S002 paths differ, so the last-chest step is marked verify.
- Bumper cave: S002 ch.8.1, S001 Cave and the S002 wiki #19 (hookshot over the gap, Cape through the bumper, exit onto the ledge). The entrance is on OW 0x4A (entrances.json). A tile scan of vanilla 0x4A found no Glove rock at the entrance (scratch script, map32 → map16 → tile types), so the step doesn't mention lifting.
- Redux: MD-052 changes room 0x49, which is part 2 above the bridge room and isn't entered in this phase. Its variant belongs in phase 27. MD-075 changes the sprite list on OW 0x40 (not decoded, no route effect known).
- Split from the skeleton: added `16-skull-woods-items-big-key`. deforestation and chests-skull-woods are on last-chest (the seventh chest, 0x59). item-fire-rod is on fire-rod and poh-19 on bumper-heart. The save moved to the end of the bumper step: saving outside Skull Woods would restart Link on the Pyramid, away from the cave.
- Verify items:
  - `16-skull-woods-items-holes`: hole and door identification on the ground.
  - `16-skull-woods-items-last-chest`: the exact path to the bridge-room chest.
- **Settled (Stage 5): hole matching (`-holes`).** usdasm bank_1B $1B:B800 hole table names each OW 0x40 hole and its entrance: big chest (map16 0x0CE0 = 768,400) → entrance 0x76; compass (0x124E/0x12CE = 624,576) → 0x77; bumper (0x1162/0x11E2 = 784,544) → 0x78; middle pit (0x073C = 480,224) → 0x79. Entrance room table ($02:C813, scratchpad one-liner with `tiles.cjs`): 0x76 → room 0x58 at (400,105), the top of the map/big-chest room; 0x77 → room 0x67 at (128,104), whose chest (48,28) is the Compass (chest table 0x25) and whose tag is "open chest for holes"; 0x78 → room 0x68 (three-skull key chest, item 0x24). Room 0x67's north door (pos 2, x46) leads to 0x57's lower-right part, whose chest (38,40) is the second chest in the room's list = small key 0x24; the first, (16,14), is the Big Key (0x32) of the statue room above door D. Hole C = the compass hole 48 px right of door D at the same height, as the step says. Every hole, door and landing room the step names matches; verify removed, text unchanged.
- **Settled (Stage 5): bridge-room chest (`-last-chest`).** Room 0x59 (entrance 0x2B, door H, landing (120,472) bottom-left). Objects: chest on the lower layer at (20,46); a layer stair (0xF9C) at (9,50), up and left of the entrance; layer stairs (0x131) at (41,11) and (51,11) in the right half; bridge overlays (0xC6) over both halves; west-facing doors (type 0x40) at pos 9 = tile (37,15) and pos 11 = tile (37,47) on the right half's left wall; small-key door N pos 0 top-left. So: down the steps by the entrance, round to the upper doorway at (37,15), up the right half's steps onto the bridge, down it, jump off, back through the lower doorway at (37,47), level with the chest at y46. This is S001's route; "ladder" and "stairs" were the same layer stair. Verify removed; step 3 rewritten from the data.
- Tool note: research/source-notes/tools/owdiff.cjs reads the low map32 pointer table at 0x02FB2E. usdasm has it at 0x02FB2D, and its back-reference offset is little-endian where zelda3 reads big-endian. Both are worth fixing before anyone trusts its output.
