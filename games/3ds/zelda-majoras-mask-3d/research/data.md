# Game data — Majora's Mask 3D (3DS, USA)

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, its decrypted contents, decoded tables or in-game text.

## Owner dump (received 2026-12-24)

DATA-001. A decrypted cartridge image, kept on the owner's D: drive (`D:\Steam Deck Game Files\3DS\`), next to the OoT3D image. Read in place with a header parser that streams the zip, so nothing was extracted. The values come from the image's own headers, not the filename.

| Field | Value |
| --- | --- |
| Container | zip (No-Intro-style name) holding one `.3ds` |
| Zip SHA-256 | `de4db485d4cddbdf5baa9e37233eab41c5f8b15cef182be6feec0eff90f9a261` |
| `.3ds` size | 1,073,741,824 bytes (1 GiB card) |
| `.3ds` MD5 | `f77c428d1687534a657d402836d2d301` |
| `.3ds` SHA-256 | `089dc79b6ee4528798a6ab184c9f5f7e8cdcb3ef345817fbfde19061e695600b` |
| `.3ds` CRC32 | `c6bfc23e` |
| NCSD media ID / NCCH program ID | `0004000000125500`, product code `CTR-P-AJRE` (USA) |
| Partitions | 0: game NCCH, 660,172,800 bytes at 0x4000; 1: e-manual, 1,208,320 bytes; 7: system-update data, 28,364,800 bytes |
| Crypto | NCCH flags `0000000001030004`: **NoCrypto**, so ExeFS and RomFS read without keys |
| NCCH version / exheader remaster version | 2 / 0 |

- The cartridge image is **remaster version 0**, the launch build (v1.0; DATA-002). This image's decrypted hashes can't be compared with lists of encrypted dumps.
- Extracted and decoded in Stage 2 (DATA-002 onward).

## Stage 2 decode (2026-12-24)

Tools are small Python scripts adapted from the OoT3D pack, kept in `research/source-notes/tools/` (private). Outputs are in `research/source-notes/decoded/` (private), keyed by the game's own ids. Nothing decoded is committed; this file holds facts and counts only.

| Tool | Does |
| --- | --- |
| `extract_3ds.py` | streams the zip; writes ExeFS (code, banner, icon) and the RomFS tree; writes `decoded/romfs-index.txt` |
| `blz.py` | decompresses the ExeFS code (backward LZ) |
| `lzs.py` | decompresses MM3D's `LzS\x01` files (LZSS, 4 KiB window); every scene and room file uses it |
| `decode_scenes.py` | parses ZSI scene and room headers, every setup; writes `scene-actors.json` and `item-locations.json` |
| `validate_locations.py` | checks decoded locations against the MM3D randomizer's vanilla table [D06]; writes `validation.json` |
| `summarise.py` | unique counts per category; writes `summary.json` |
| `decode_shop_prices.py` | shop records and prices; writes `shop-items.json` |

### DATA-002: Revision — the image is v1.0; Project Restoration supports it

- Exheader remaster version 0 and NCSD/NCCH title version 0 (DATA-001). GameTDB lists two USA card versions, 0 and 1, both 1 GiB, with different hashes of encrypted dumps [D04 AJRE page]. So the owner's card is **version 0 = v1.0**, not a card with 1.1 preinstalled.
- Project Restoration is built against the v1.0 code (`v100`); its release script also makes patches for `v101` and `v110` [D02 make_release.sh]. The site says it works with all versions except the Korean release, that a non-updated 1.0 card uses the `v100` patch, and that other versions are downgraded to 1.0 code by their patch [D03 setup section]. **This image is the version the mod is built on.** If the owner installs the 1.1 update in Azahar, the site's instructions still say `v100` for an updated 1.0 card, with `v101` as a fallback [D03].
- The patch is a BPS/IPS diff of the decompressed `code.bin`, and the repo ships no reference hashes (the original binaries are owner-supplied and git-ignored) [D02 readme]. For a later check against the patch's source checksum: decompressed code 5,967,872 bytes, CRC32 `c75021d9`, MD5 `642437817cee4a6ee73c4518fd1fe71f`; compressed ExeFS `.code` 3,866,412 bytes, CRC32 `f114015b`. Whether the `v100` BPS accepts this exact code is to be confirmed when the mod is set up (`mods.md`).
- No public MM3D decomp target hash was found: leoetlino's MM3D work is Project Restoration itself, and zeldaret has no MM3D project.

### DATA-003: RomFS layout and file formats

- 1,851 files, 650,666,711 bytes. Top-level folders: `scenes` (645 files, 140 MB), `actors` (460, `zelda2_<object>.gar.lzs`), `sound` (140, 313 MB), `hint` (201, 132 MB: Sheikah Stone videos and slides), `layout` (306), `menu` (77), `message` (4), `os`, `shaders`, `kankyo`.
- Scenes: 111 scene header files `<name>_info.zsi` and 313 room files `<name>_<n>_info.zsi` (424 ZSI), plus `.gar` model archives and `.ctxb` textures. ZSI files are `LzS`-compressed. Decompressed, they are Grezzo ZSI (magic `ZSI`, version 9): a 16-byte header, then N64-style 8-byte commands (little-endian, offsets relative to 0x10). Command 0x18 lists alternate setups; the room list (0x04) has 0x34-byte entries holding the room file path.
- **Scene names are the N64 file names** (`z2_<name>`), so scene ids come from the N64 decomp scene enum [D01 scene_table.h]. MM3D adds 9 scene files that the N64 table lacks: the two **fishing holes** (`z2_turibori`, `z2_turibori2`, each with a fishing actor), a Zora shop scene (`z2_zolashop`), `z2_32kamejimamae`, and test or leftover scenes (`test01`, `test02`, `z2_01keikoku`, `z2_02keikoku` (no rooms), `z2_meganeana`).
- **Actor ids:** the MM3D id is the index into the N64 actor table with its unused slots removed [D01 actor_table.h]. Checked against every id Project Restoration and the MM3D randomizer name (about 25 named ids, e.g. Odolwa 0xCB, Goht 0x16E, owl statue 0x1B2, Bombers 0x20F, Rosa Sisters 0x20A, bomb-shop lady 0x1C5, banker 0x10F: all agree) [D02 actor.h, D05 actor.h]; the code's own actor info table confirms chest (id 6) has the chest type and the chest object. MM3D-only actors follow the last N64 one: Sheikah hint stone 0x241, ice-arrow sea point 0x244 [D02]. Three unnamed MM3D actors (0x245–0x247) appear only in the fishing holes.
- Actor entries are 16 bytes as on N64. Rotation fields carry the **half-day spawn mask** (`((rot.x & 7) << 7) | (rot.z & 0x7F)`, the N64 layout [D01 z_actor.c]). Validated: the Clock Town Stray Fairy is in the Laundry Pool on the days and in East Clock Town at night, and the South Clock Town purple-rupee chest exists only on Day 3, as the randomizer's names say [D06].
- Variant scenes keep their flags in the original scene's slot (inverted Stone Tower Temple, purified swamp, spring Mountain Village, Goron Village and path, inverted Stone Tower) [D01 z_play.c Play_GetOriginalSceneId]. Counts below are unique per flag-owning scene, so a chest present in both copies counts once.
- 51 rooms have alternate setups. Two item actors appear in an alternate setup: a second copy of the North Clock Town heart piece (same flag as the setup-0 one) and Captain Keeta's chest in Ikana Graveyard (setup 1 only). No item was excluded as cutscene-only.

### DATA-004: Gold Skulltulas — 30 + 30, matching

- Sources: Skullwalltula actors with a token type, and container actors set to hold a Skulltula (pot with raw z-rotation 2, crate/barrel/beehive with params bit 15, soft soil, Oceanside picture frames). The token flag is the scene's chest flag [D01 z_en_sw.h, z_en_si.h, z_obj_tsubo.c, z_obj_kibako2.h, z_obj_taru.c, z_obj_comb.c, z_obj_makekinsuta.h, z_bg_kin2_picture.h].
- **Swamp Spider House: 30 unique flags (0–2, 4–30).** By source: 19 on walls, 4 in beehives, 3 in soft soil, 2 in crates, 2 in pots.
- **Oceanside Spider House: 30 unique flags (1–30).** By source: 25 on walls, 2 behind picture frames, 1 pot, 1 crate, 1 barrel.
- Randomizer: 30 Swamp and 30 Ocean token entries in the same two scenes [D06]. Counts match; its token flags are placeholders, so flag-level matching isn't possible. Room, position and source per token are in `item-locations.json` for the route.

### DATA-005: Stray Fairies — 15 per temple plus the Clock Town fairy, matching

- Sources: placed stray fairies (free, trapped in an enemy, Clock Town type), fairy bubbles, chests with GetItem 0x11, and containers whose fixed drop is index 0x11 (the stray-fairy drop) [D01 z_en_elforg.h, z_en_elfbub.h, z_en_item00.c drop table]. The same drop table is in the MM3D code, unchanged.
- **Woodfall Temple 15:** 6 bubbles, 3 chests, 3 in pots/beehives, 2 in enemies, 1 free.
- **Snowhead Temple 15:** 7 chests, 4 bubbles, 2 in enemies, 1 in a crate, 1 free.
- **Great Bay Temple 15:** 6 chests, 5 in pots/barrels, 3 bubbles, 1 in an enemy.
- **Stone Tower Temple 15: all chests** (flags 11–25). Every chest exists in both the upright and inverted rooms under the same flag, so each counts once.
- **Clock Town 1** (switch flag 0x7F): Laundry Pool by day, East Clock Town at night (DATA-003).
- Randomizer per scene: Woodfall 14 + 1 filed under a stray scene id, Snowhead 15, Great Bay 15, Stone Tower 7 upright + 8 inverted, Clock Town 1 [D06]. All totals match.
- Lead, not a fact: a Pirates' Fortress barrel has drop index 0x11 with flag 0 but the barrel-variant bit set, so it was excluded as not a fixed drop. To confirm while playing if a fairy ever appears there.

### DATA-006: Chests — 86 item chests plus 31 Stray Fairy chests

- Chest params as on N64: item = GetItem (bits 5–11), flag = bits 0–4, type = bits 12–15 [D01 z_en_box.h]. GetItem ids follow the N64 enum; the randomizer's MM3D item table uses the same numbering for the vanilla range [D05 item_table.cpp].
- Unique chests outside the test scenes: **86 item chests** and **31 Stray Fairy chests** (DATA-005).
- **Validation against the randomizer's 98 chest entries [D06]: 84 match on item, 0 disagree on item.** 70 match on (scene, flag) directly. 13 match after allowing for the randomizer filing them under a variant or neighbouring scene id (spring Mountain Village, Twin Islands, inverted Stone Tower, the Stone Tower boss room, Beneath the Graveyard, Ikana Graveyard, the Moon). Dampé's digging heart piece matches on item but not flag: the data says chest flag 0x10, the randomizer 0x00. The data wins.
- 14 randomizer chests have no placed chest: 13 generic grotto chests (one shared grotto room; contents come from the grotto entrance, as in OoT3D, not decoded) and the Treasure Chest Shop's Goron prize (set at run time).
- Decoded but not in the randomizer table: a 10-Deku-Nut chest in the opening area (`z2_openingdan`) and an empty chest (GetItem 0) on the Moon's Goron trial. To confirm while playing whether either is reachable.
- Test scenes hold 3 red-rupee chests (`z2_01keikoku`, a Termina Field copy) and a Lens of Truth chest (`z2_meganeana`); they're excluded as unreachable test content (lead: no entrance into them was traced).

### DATA-007: Pieces of Heart placed in scene data — 26

- 17 freestanding (collectible drop type 0x06), 8 in chests, 1 in a grotto beehive (container drop index 0x0C). The other 26 of the 52 come from NPCs, minigames, mail, the bank and other rewards; they aren't placed actors and weren't decoded.
- Freestanding scenes: South Clock Town, North Clock Town, Southern Swamp, Deku Palace, Road to Southern Swamp, Road to Snowhead, Goron Village, Great Bay Coast, Zora Cape, Zora Hall (band room), Pirates' Fortress sewer, Ikana Canyon, Ikana Castle, and the four Moon trials.
- Chests: two Termina Field grottos (Dodongo, Peahat), Woodfall bridge, Twin Islands ramp, Oceanside Spider House, Beneath the Graveyard (Iron Knuckle), Dampé's digging, Secret Shrine final chest.
- Validation: 18 of the randomizer's 19 heart-piece collectable entries match by scene [D06]; the 19th is the Marine Lab fish reward, which isn't a placed item. Its grotto entry names a Bio Deku Baba grotto; the data puts the piece in a beehive in a grotto room (room 11). Same scene, different description; to confirm while playing.
- Pots of type 3 drop random items only [D01 z_obj_tsubo.c]; they were excluded after first reading as false heart pieces.
- Test scene `z2_meganeana` has an extra freestanding piece; excluded with the scene (DATA-006).

### DATA-008: Shops — 43 records, prices from the message headers

- MM keeps a shop item's price in its message, not the shop table. The MM3D message files are `message/us/use.gmsg`, `usf.gmsg`, `uss.gmsg` (English, French, Spanish): 6,152 entries each with a 20-byte index record. The first-choice price is the low 10 bits of record bytes 4–5.
- The 43 shop records (order, count, text ids, GetItem) come from the decomp's shop table [D01 z_en_girla.c]. For **all 43**, the header price equals the number shown in the item's description (checked by digits only, no text kept).
- Prices by group (rupees): Magic Hags' potion shop red 20, green 10, blue 60. Trading Post fairy 50, 50 arrows 100, green potion 30, Hero's Shield 80, stick 10, 30 arrows 30, 10 nuts 30, red potion 30 (the night list repeats the same prices). Curiosity Shop All-Night Mask 500, bomb bags 100 each. Bomb Shop bomb bag 50, Big Bomb Bag 90, 10 Bombchus 40, 10 bombs 30. Zora Shop Hero's Shield 90, 10 arrows 20, red potion 60. Goron Shop winter 10 bombs 40, 10 arrows 40, red potion 80; spring 10, 20, 50. Curiosity Shop buy-backs of stolen items: bottle 20, Great Fairy's Sword 100, swords 50, shields 20.
- Single source (the game data, two fields agreeing). Which shop stocks which record (per-shop lists) and Business Scrub prices weren't decoded.

### DATA-009: Text and other data — readable, not decoded

- The message files are readable: UTF-8 text with 0x7F control codes, as in OoT3D. Not indexed; no text is copied.
- Other placed actors (raw counts that may include alternate-setup copies; not validated): Gossip Stones, cows, Business Scrubs and Tingle are in `item-locations.json`. There is 1 Sheikah hint stone actor (Clock Tower interior). Owl-statue actors carry ids 1–9 at nine overworld sites and id 0 in 18 scenes including every temple; what id 0 means wasn't checked.
- Not decoded (budget): grotto entrance → chest contents, NPC/minigame/reward items, Bombers' Notebook data, per-shop stock lists, Business Scrub prices, fishing data (actors 0x245–0x247), `hint/` videos, the exheader and code beyond the drop table. Damage and enemy data live in code and weren't located.

- **DATA-010 Stone Tower Temple air/water room chest triggers (2026-12-24).** Scene data, room 3 of both `z2_inisie_n` (upright) and `z2_inisie_r` (inverted); the rooms share flags. Three Stray Fairy chests (switch-flag type) stand on one column at the room's centre, their switch flag in the top bits of rot.z: chest flag 14 needs switch 7, the floor switch at the bottom of the room (upright: under water, south side) and, inverted, sits high inside an `Obj_Fireshield` keyed to switch 0x65, the floor switch on the east-wall platform (Elegy); chest flag 23 needs switch 11, an `Obj_Lightswitch` (sun face) that is under water when upright and reachable with a Light Arrow only when inverted; chest flag 19 needs switch 29, an eye switch. So the inverted Elegy-platform fairy (route's 10) needs the upright underwater switch pressed the same cycle, and the upright water-room fairy (route's 14) is the chest the inverted sun face makes. The flag-to-switch reading matches on all three (the fire shield's 0x65 equals that floor switch's flag). Resolves the two Stone Tower to-confirm entries.
