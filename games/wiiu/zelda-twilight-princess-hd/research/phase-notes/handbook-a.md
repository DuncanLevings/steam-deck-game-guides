# Handbook batch A: topics 02 to 10

Stage 4, 2026-12-26. Topic bodies for `handbook/02-basics.md` to `10-poe-souls.md`. Every planned `##` heading kept unchanged; one section added at the end of 02 ("How the steps work", promised by its summary). No new web sources; all from the library.

## Evidence per topic

- **02 Basics**: buttons SY-003, SY-004, SY-005, SY-010, SY-020, SY-030, SY-031; DC-040 to DC-047, DC-050 to DC-055. Button glyphs read from the private message bank (`decoded/messages-us.txt`): `{00000a}` A, `{00000b}` B, `{000010}/{00000f}/{00000e}` X/Y/R, `{00000d}` L (Midna), `{00000c}` minus (return to TV), `{070001}` left stick, `{070002}` right stick, `{070005}` motion, `{070006}` ZL (target), `{070007}` ZR (shield attack; boomerang multi-lock, agrees with SY-041), `{070009}` Collection screen = D-pad Down (R03A Postman line). GamePad tab names Items / Minimap / Save Game / Options (zel_00 95–98). Map marks last save point and Poe counts: SY-006. Collection screen contents: letters (zel_08 946), fish (zel_00 3980+), stamps (zel_00 119+), skill list (zel_00 1456), Save Game bottom-left (zel_00 1251).
- **03 Saving**: SY-001, DC-060 to DC-066, DC-070; zero-loss rules from stage4-brief. Return point: decomp `d_save.cpp` / `d_com_inf_game.cpp` keep a `PlayerReturnPlace` (stage, room, point), not Link's position. Save path DC-065 with EmuDeck folder as in WWHD 00-setup.
- **04 Hero Mode**: DF-001 to DF-006, DF-010, DF-020 to DF-024; bottles and contents SY-055 to SY-057 and S050 bottle-locations (cap/zc/collectibles_bottle-locations.txt); Yeto's soup 2/4/8 DF-010.
- **05 Mirrored directions**: DF-004, RC-00, MOD-005 to MOD-017 (flip table), MOD-011 (new-file caveat), MOD-012. Mod text only inside `:::variant{when="mod:screen-mirroring"}`.
- **06 Wolf**: SY-020 to SY-022; Shadow Beasts and Tears ST-030 and cap/zc/w-twilight-faron-woods.txt; portals cap/zc/w-twilight-kakariko-village.txt; free transformation and GamePad transform button (top right of the inventory screen) cap/zc/w-legendary-master-sword.txt line 71, ST-121; no warp out of the Hidden Village MI-024; Howling Stones SY-011, SY-013, cap/zc/collectibles_howling-stones.txt.
- **07 Combat**: SY-010 to SY-013, MI-023, RC-05; enemy tactics from cap/zc/w-cave-of-ordeals.txt and dungeon chapters; Zora Armor off on fire/ice floors SY-042; shields MI-045, DF-023.
- **08 Items**: SY-040 to SY-043, SY-050 to SY-055, SY-060 to SY-062, RC-12; Iron Boots from Mayor Bo ST/SY-040.
- **09 Rupees**: RT-001 to RT-027, RC-10 / MI-041 (chest put-back), SY-150 to SY-154, RC-15; Magic Armor heaviness, sinking, Epona from R01A/R01B.
- **10 Poe Souls**: SY-021, SY-023, SY-070 to SY-073, RC-06 (30 night / 26 any hour + 4 Arbiter's), RC-03 (Cave floors 17, 33, 44), area totals cap/zc/poe-souls.txt, route-plan coverage line (29 / 8 / 4 / 8 / 6 / 2 / 3).

## Decisions

- Map button left unnamed: glyph `{070008}` (map) and `{070004}` (look around) not identified; text says "the map button the game shows when you pick up your first map" and points to the GamePad picture's map.
- Desktop Mode pause: text tells the player to open the Collection screen before R4 (assumed to stop the action; see To confirm).
- Loading position stated as "usually an entrance" from the decomp's return-point record plus the map's last-save marker.
- Magic Armor: planning figures from the GameCube code (1 Rupee per 11 frames, 10 per damage point) with both wiki figures named; the HD and Hero Mode values stay an open item, stated in the topic with "To be confirmed while playing".
- Chudley's original price omitted (sources disagree: 400,000 in S050, 100,000 in R01B).
- Back Slice wolf side not given in the handbook (phase steps carry it; data says east in Hero Mode, RC-05; S001's capture says west in Hero Mode, wrong).
- Later dungeon names in 10 inside `:spoiler[]`.

## Cross-batch notes

- Phase 44 (`44-final-sweep-jovani`) earlier used anchors `#jovanis-rewards` and `#counting-whats-left`; the validator's slugs are `#jovani-s-rewards` and `#counting-what-s-left`. The latest validator run passes, so check it was fixed.
- Links into other batches' topics (11, 12, 13, 14, 15) use topic ids only, no anchors.

## To confirm

- **Question:** Which D-pad direction (or button) opens the full map on the TV, and which button gives the first-person look? **Tried:** message-bank glyphs (`{070008}`, `{070004}`), manual capture (symbols lost), all walkthrough captures. **Untried:** the HD font's glyph table in the dump; manual PDF page images. **Blocked:** no.
- **Question:** Does opening the Collection screen pause the game (used as the Desktop Mode "pause before R4")? **Tried:** manual notes (GamePad Items screen doesn't pause, DC-041); no source on the Collection screen. **Untried:** in play. **Blocked:** no.
- **Question:** Where exactly does a load put Link in dungeons and in the overworld? **Tried:** decomp save structures (return place = stage, room, point); walkthroughs silent. **Untried:** tracing when the return place is written. **Blocked:** no.
- **Question:** Magic Armor drain per second and Rupee cost per hit in HD, and whether Hero Mode doubles the hit cost. **Tried:** GameCube code, both pasted wikis. **Untried:** HD `Zelda.rpx` disassembly. **Blocked:** no (already in gate open gaps).
