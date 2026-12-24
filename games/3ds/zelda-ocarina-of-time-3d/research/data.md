# Game data

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, its decrypted contents, decoded tables or in-game text.

## Owner dump (received 2026-12-22)

| Field | Value |
| --- | --- |
| File | `0004000000033500 … (CTR-P-AQEE) (v0.1.0) (U).legit.cia`, kept in the owner's Downloads folder (not copied into the repo) |
| Format | CIA with the console's legit ticket |
| Size | 477,205,504 bytes |
| MD5 | `ee86c150c63dae63973b4e9a1aef0b2e` |
| SHA-256 | `29f2094e1c02d903ad915b44ef705f011219f96c7f796ea90b7dd01a8cd14a09` |
| CRC32 | `b060db70` |
| Title ID (TMD) | `0004000000033500`, USA (product code AQEE) |
| Title version (TMD) | 16, which is v0.1.0 |
| Content 0 | main NCCH, 476,643,328 bytes, SHA-256 `d4d7f658…539b16`, **encrypted** (TMD type 0x1) |
| Content 1 | e-manual NCCH, 532,480 bytes, SHA-256 `90b11ba4…bd4b0b8`, encrypted |

Read with a small CIA header and TMD parser (Python, kept outside the repo). The values above come from the file's own header and TMD, not from the filename.

## DATA-001: the contents are encrypted

Both contents carry the TMD "encrypted" flag, and the first NCCH header doesn't show the `NCCH` magic in the clear. So the data can't be read until the dump is decrypted. That takes keys from the owner's own console. Keys are never downloaded or searched for (AGENTS.md rule 16).

Options for the owner, all on their own 3DS with GodMode9:

1. Make a decrypted copy of the game. GodMode9 can decrypt a CIA in place or build a decrypted `.cia`/`.3ds` from the installed title or the cartridge.
2. Or dump the console's own key material (boot9/`aes_keys.txt`) for Azahar and the extraction tools to use locally. Those files stay out of the repo and out of any report.

Option 1 is simpler. Azahar's handling of encrypted titles is checked in Stage 2 (`device-compat.md`) either way.

**Privacy:** a legit ticket can carry the owner's console and eShop IDs. The CIA must never be shared or uploaded.

## Decrypted cartridge image (received 2026-12-24): the working copy

DATA-002. Decoding uses this image, not the CIA. It stays on the owner's D: drive (`D:\Steam Deck Game Files\3DS\`). Read in place with a header parser that streams the zip, so nothing was extracted.

| Field | Value |
| --- | --- |
| Container | zip (TorrentZip, No-Intro-style name) holding one `.3ds` |
| Zip SHA-256 | `2a6e57d2dfcd67dd6c42e309fb18064da5a9adaf4e97a2131b18289c28830566` |
| `.3ds` size | 536,870,912 bytes (512 MiB card) |
| `.3ds` MD5 | `0984d51928ce80623354c820c74f3a16` |
| `.3ds` SHA-256 | `6510135ae6c385994fccdf525824abdf6be7aa473ed11ef5a07ff4601b7b3288` |
| `.3ds` CRC32 | `2ac8aa30` |
| NCSD media ID / NCCH program ID | `0004000000033500`, product code `CTR-P-AQEE` (USA) |
| Partitions | 0: game NCCH, 476,641,280 bytes at 0x4000; 7: system-update data, 5,120,512 bytes. No e-manual partition |
| Crypto | NCCH flags `0000000001030004`: **NoCrypto**, so ExeFS and RomFS read without keys |
| Exheader remaster version | 0 |

DATA-001 is resolved for research: the cartridge image is readable.

**Revision.** The CIA's TMD says title version 16 (v0.1.0). The cartridge image's exheader remaster version is 0. These are different fields, so this alone doesn't show whether the two copies are the same build. Settle it in Stage 2 by comparing against ReFramed's USA target (`mods.md`) and the public revision lists. Then pin the build the owner will actually play in Azahar.

## Stage 2 decode (2026-12-24)

Tools are small Python scripts written for this pack, kept in `research/source-notes/tools/` (private). Outputs are in `research/source-notes/decoded/` (private), keyed by the game's own ids. Nothing decoded is committed. This file holds facts and counts only.

| Tool | Does |
| --- | --- |
| `extract_3ds.py` | streams the zip; writes ExeFS (code, banner, icon, logo) and the RomFS tree (IVFC level 3); writes `decoded/romfs-index.txt` |
| `blz.py` | decompresses the ExeFS code (backward LZ; the exheader marks it compressed) |
| `decode_scenes.py` | parses ZSI scene and room headers, every setup; writes `scene-actors.json` and `item-locations.json` |
| `validate_locations.py` | checks decoded tables against the randomizer's vanilla tables [D01]; writes `validation.json` |
| `summarise.py` | counts per scene and variant; writes `summary.json` |
| `decode_shop_table.py`, `decode_shop_stock.py` | shop item table and per-shop stock lists from the code; write `shop-items.json`, `shop-stock.json` |

### DATA-003: RomFS layout, and how Master Quest is stored

- The RomFS has 1,944 files, 469,654,431 bytes. Top-level folders: `scene` (830 files), `actor` (348), `menu` (9 languages), `message`, `misc` (incl. `hint`, `bossRush.qbr`), `kankyo`, `sound`, `ending`.
- Scenes are loose `.zsi` header files plus `.zar` model archives. There is one scene file `<name>_info.zsi` and one room file `<name>_<n>_info.zsi` per room.
- **Master Quest is a parallel set of files with a `_dd` suffix**: `<name>_dd_info.zsi`, `<name>_<n>_dd_info.zsi`, `<name>_dd.zar`. All 12 MQ dungeons have them: Deku Tree, Dodongo's Cavern, Jabu-Jabu, Forest, Fire, Water, Spirit, Shadow, Bottom of the Well, Ice Cavern, Gerudo Training Ground, Ganon's Castle. No other scene has a `_dd` set, so the overworld, boss rooms, Thieves' Hideout and Ganon's Tower use the same files in both quests.
- ZSI format: a 16-byte header (`ZSI` + version + name), then N64-style 8-byte commands (little-endian, offsets relative to 0x10). Command 0x18 lists alternate setups. Setups 1–3 are child night, adult day and adult night; 4 and up are cutscene setups. Actor entries are 16 bytes (id, position, rotation, params). The actor ids match the N64 decomp table [D02] (chest 0x00A, Gold Skulltula 0x095, collectible 0x015), which the validations below confirm.
- Scene ids 0x00–0x64 are mapped from file names to the randomizer's scene enum [D01 s_scene_id.h] by hand. All 101 scene files and 12 MQ scene files were found. The mapping is confirmed where a decoded flag matches a randomizer entry (DATA-004 to DATA-006).

### DATA-004: Gold Skulltulas, normal and Master Quest: 100 each, fully validated

- Sources: Gold Skulltula actors (bank index in params bits 8–12 minus 1, bit flag in the low byte), GS crates (large crate with params bit 15 clear), GS trees (bank in rotation-z low bits, bit flag in the params high byte), and soft-soil spots (9).
- **Normal quest: 100 unique (bank, bit) pairs. Master Quest world: 100.** Both sets match the randomizer's GS table exactly: 100/100 each, no missing, no extras [D01 ll_gold_skulltulas.cpp].
- Per area (same in both quests): Deku Tree 4, Dodongo's Cavern 5, Jabu-Jabu 4, Forest 5, Fire 5, Water 5, Spirit 5, Shadow 5, Bottom of the Well 3, Ice Cavern 3, Hyrule Field 2, Lon Lon Ranch 4, Kokiri Forest 3, Lost Woods/SFM 4, Castle/Market 4, Death Mountain 8, Kakariko/Graveyard 8, Zora areas 8, Lake Hylia 5, Gerudo Valley 4, Gerudo's Fortress 2, Colossus/Wasteland 4.
- Position, room and setup (child or adult, night) per token are in `item-locations.json`. Use them for the route.

### DATA-005: Chests

- Chest params: item = GetItem id (bits 5–11), flag = bits 0–4, type = bits 12–15. Items are named with the randomizer's GI enum [D01 s_item.h].
- Totals, counting setups 0–3 (cutscene-only setups excluded): normal-quest world 158 placed chests; Master Quest world 148. Dungeons with an MQ variant: 135 normal vs 125 MQ.
- Normal vs MQ per dungeon: Deku 6/7, Dodongo 5/6, Jabu 3/11, Forest 12/11, Fire 14/11, Water 10/5, Spirit 17/20, Shadow 16/19, Well 13/3, Ice 3/3, GTG 21/17, Ganon's Castle 15/12. Shared: Ganon's Tower 1, King Dodongo room 1, overworld and interiors 21.
- **Validation:** 300 randomizer chest entries compared by (scene, quest, flag); **278 match on item**.
  - 17 have no placed chest: 11 grotto chests (the generic grotto room gets its contents from the grotto entrance; the flag mapping isn't decoded), 6 Treasure Chest Shop chests (set at run time), and the Forest Temple boss key chest in both quests (no placed chest with flag 0x0E, so another actor must spawn it).
  - 5 item disagreements. The data, not the randomizer, is the evidence for these:
    - Spirit first mirror room: the flag 0x0D chest holds a recovery heart and the flag 0x0E chest an ice trap. The randomizer has them the other way round.
    - Fire MQ Lizalfos maze upper chest: 20 bombs (randomizer: 10).
    - Spirit MQ Beamos room chest: arrows (randomizer: heart).
    - Shadow MQ falling spikes upper chest: blue rupee (randomizer: 5 arrows).
  - GetItem 0x44 ("large magic") placed in a chest gives a blue rupee [D01 s_item.h comment]. It is normalised that way for 17 entries.
- 20 item actors exist only in cutscene setups (e.g. extra chests in Jabu-Jabu setup 4 and a heart-piece chest in the Graveyard's setups 4–5). They're excluded: they aren't reachable in play.

### DATA-006: Pieces of Heart and freestanding collectibles

- Freestanding heart pieces (collectible actor, drop type 0x06): 18 in the normal quest, matching the randomizer's freestanding list. Ice Cavern MQ keeps its piece (flag 0x01). Heart-piece chests: 3 (Redead grave, Zora's Domain, Gerudo's Fortress roof). The other 15 of the 36 come from NPCs, minigames and special actors: Dampé's race and gravedigging, the Goron City pot, 11 rewards and 1 grotto scrub [D01].
- **Lead, not a fact:** the Gerudo's Fortress child-day setup also has a freestanding heart piece (flag 0x01) that no randomizer entry lists. Treat it as probably unreachable, to confirm while playing.
- 206 randomizer collectible entries compared; 167 match by (scene, quest, flag) with the right heart/non-heart type, and there are 0 type mismatches. The 39 unmatched aren't placed actors: Big Poes (10), carpenters (4), rupee circles (21), the Shadow Temple freestanding key, Dampé (2) and the Goron City pot.
- Heart Containers aren't placed in scene data; they spawn when a boss is defeated.

### DATA-007: Shops

- The shop item table in the decompressed code is 51 records of 0x30 bytes. The layout comes from [D01 shops.h]. Each record gives price, count and GetItem.
- Validation: 31 records have a randomizer price; **28 match**. Disagreements: id 0x0A Blue Potion 60 in data vs 100 in the randomizer (no vanilla shop stocks that record); bombchu records 0x15 and 0x18 are 10 bombchus for 100 in data vs 99/60 in the randomizer. To confirm the Bombchu Shop prices while playing.
- Per-shop stock lists: 8-byte records, 8 slots per shop. Kokiri Shop, both potion shops, the Bazaar (child bombs 5 for 25, adult 5 for 35), Zora and Goron shops, Bombchu Shop and Happy Mask Shop all match the randomizer's vanilla lists as sets.
- Business Scrubs: 22 normal-world and 10 MQ placed scrubs (params give the item; prices not decoded). Placed cows: 9 outside Jabu MQ. Jabu MQ has 14 cow actors, most of them wall cows used as switches.

### DATA-008: Text, damage and other tables not decoded (budget)

- `message/us/us.qm` holds 2,510 messages in three US languages: an id/offset table, with text as UTF-8 plus 0x7F control codes. It is readable, but not indexed here; item names come from the randomizer's English names [D01]. No text is copied.
- Master Quest double damage is applied in code, not in a data table. It wasn't located (budget).
- Not decoded: `misc/bossRush.qbr` (Boss Challenge data), `misc/hint` (Sheikah Stone videos), grotto entrance → chest mapping, NPC and minigame rewards, Business Scrub prices.

### DATA-009: Revision — the cartridge image is Rev 0; ReFramed needs Rev 1

- GameTDB lists two USA cartridge versions, 0 and 1, with different hashes [D03].
- The owner's cartridge image is **version 0**: exheader remaster version 0 and NCSD title version 0. Its decrypted-image hashes can't be compared with GameTDB's lists, which are of encrypted dumps.
- The owner's legit CIA has TMD title version 16 (v0.1.0). That is the usual encoding of remaster 1, so **the CIA is most likely Rev 1**. It is encrypted, so this is unconfirmed.
- Ocarina ReFramed 2.5.1's packages are built for "North America Rev 1"; its ROM patch checks a clean-input SHA-256, and its Luma route needs the Rev 1 executable [D04]. This cartridge image's SHA-256 doesn't match the clean input, so the image can't be the play copy for ReFramed. The owner should play a decrypted Rev 1 copy (the CIA), checked against ReFramed's checksum.
- The scene and shop data above come from Rev 0. Revision fixes rarely touch scene data, but this is unverified. Re-run the tools on a decrypted Rev 1 copy if one becomes available, and diff the results.
