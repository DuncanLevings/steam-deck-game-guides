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
- Tool note: research/source-notes/tools/owdiff.cjs reads the low map32 pointer table at 0x02FB2E. usdasm has it at 0x02FB2D, and its back-reference offset is little-endian where zelda3 reads big-endian. Both are worth fixing before anyone trusts its output.
