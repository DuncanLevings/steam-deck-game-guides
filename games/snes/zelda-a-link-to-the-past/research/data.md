# Game data — The Legend of Zelda: A Link to the Past (SNES, USA 1.0; Redux as a mod)

2026-12-21. Stage 2, "Game data first". The owner's ROM (D01) arrived later the same day and every table below was byte-checked against it (DA-042). Before that, the game's data was read from source: a byte-exact US disassembly (D04) holds most data tables as source, and the zelda3 reimplementation (D02) holds the rest as constants. Everything below was decoded by script from those private captures and cross-checked between them. Decoded dumps stay in `source-notes/decoded/` (git-ignored). Redux is researched separately; nothing here covers it except DA-030.

Units: enemy HP and weapon damage share one scale (the Fighter's Sword does 2 to an ordinary enemy). Link's health is 8 units per heart, so damage to Link is given in eighths of a heart.

## Files

| Id | File | Version / hash | Build match |
|---|---|---|---|
| D01 | Owner's ROM, `source-notes/rom/Legend of Zelda, The - A Link to the Past (USA).sfc` (private) | **Present, matches.** Headerless, 1,048,576 bytes, SHA-1 `6D4F10A8B10E10DBE624CB23CF03B88BB8252973`, CRC32 `777AAC2F`, MD5 `608C22B8FF930C62DC2DE54BCD6EBA72`, internal checksum `AF0D` (complement `50F2`) | The SHA-1 is zelda3's `ZELDA3_SHA1_US` ("Legend of Zelda, The - A Link to the Past (USA)", `assets/util.py`) and the checksum set D04 says it assembles to. Two independent projects agree, and the owner's file hashes to the same SHA-1. The No-Intro DAT itself was not opened: treat "this is the No-Intro USA entry" as a lead until checked. A dump with a 512-byte copier header hashes differently; strip it before checking |
| D02 | zelda3 (snesrev), `source-notes/cap/zelda3` | commit `45a149d8b4bb8098f53d1009f76e76e7d8b79bbf` (2026-10-03) | US. C reimplementation; reads its assets from the US ROM by SHA-1 (also accepts other regions and two Redux SHA-1s, DA-030). Gameplay tables live in its C source as constants |
| D03 | jpdasm (spannerisms), `source-notes/cap/jpdasm` | commit `73d09dd07c7babf1a023658011ab46d9d952785b` (2026-12-05); assembles to JP 1.0 SHA-1 `E7E852F0159CE612E3911164878A9B08B3CB9060` | **No: Japanese 1.0.** Used only for names (sprite and item-receipt enumerations, table bit legends) and as a JP-vs-US comparison |
| D04 | usdasm (spannerisms), cloned this session to `source-notes/cap/usdasm` | commit `73e0475d1bb5571ad83ba6a0bff38a70d361c038` (2026-12-05); assembles to the D01 hashes above | **Yes: USA.** Primary source for the tables below. Graphics, music, text and room/overworld map blobs are `incbin` from a ROM and are not in the repo |

JP vs US: the sprite property tables, damage values, Link's contact-damage table, prize packs and the chest table are identical between D03 and D04 (byte compare, `checks.json`). The per-enemy weapon-vulnerability table is **not**: 27 cells differ (DA-004). Use only US data for this guide.

## Tools (private, `source-notes/tools/`)

- `decode.cjs`: parses D04 `db` tables and D02 C arrays, decompresses the US enemy-vulnerability blob (port of zelda3's `util.decomp`), runs every cross-check, and writes `decoded/sprites.json`, `prize-packs.json`, `chests.json`, `player.json`, `rupee-costs.json`, `heart-pieces.json`, `jp-us-damage-diffs.json` and `checks.json`. Deterministic. Re-run: `node decode.cjs`.
- `validate-rom.cjs`: hashes D01, then checks every numeric `db/dw/dl` value and every 1–2-byte code immediate in D04 against the ROM bytes at its address; writes `decoded/rom-validation.json`. `entrances.cjs`: joins the overworld entrance tables to the entrance → room table; writes `decoded/entrances.json`. `bps.cjs`, `reduxdiff.cjs`, `reduxrooms.cjs`, `owdiff.cjs`: Redux patch and diff (see `mods.md` MD-070 on).
- Database ids for later generation: `sprite-<hex>` (game sprite id, e.g. `sprite-53` Armos Knight), `chest-<room hex>-<n>`, `item-<receipt hex>`.

## Decoded tables and validation

| Table (US address) | Holds | Cross-check (same lineage) | Independent validation | Result |
|---|---|---|---|---|
| Sprite HP `SpriteData_Health` $0DB173 (243) | HP per sprite id | D02 `kSpriteInit_Health` 243/243; D03 243/243 | Wikibooks Dark World Enemies and Bosses tables: 7 enemies + 11 bosses | Enemies 7/7. Bosses 9/11: Agahnim reads 96 here vs "60" there (0x60 = 96: the source looks like a hex reading); Helmasaur King 48 vs 28 (unexplained; DA-007) |
| Contact damage `SpriteData_Bump` low nibble + `BumpDamageGroups` $06F427 (10 × green/blue/red) | Damage to Link per mail | D02 `kPlayerDamages` 30/30; bump bytes 243/243 | Same Wikibooks tables | 17/18 rows. Stal: data 1, ½, ¼ heart vs source 1, 1, 1 |
| `DamageSubclassValue` $0DB8F1 (16 weapon classes × 8) | What each weapon class does per vulnerability subclass | D02 `kEnemyDamages` 128/128; D03 128/128 | Via the per-enemy cells below | — |
| Per-enemy vulnerability, `EnemyDamageCompressed` $03E800 (US, decompressed: 216 sprites × 16 classes) | Which weapons hurt, stun, burn, freeze or transform each enemy | Decompressor proven on the JP blob: reproduces D03's decompressed listing 3,456/3,456 | Wikibooks per-weapon columns: 7 enemies × 16 weapons = 112 cells, plus boss sword columns | 109/112. Snapdragon and Ropa Ether: source "KO", US data "freeze" — both are cells where JP data is "64 damage", so the source likely reflects JP or another release (DA-004). Stal powder: source KO, data "turns into slime". Boss sword checks: Armos Knights Fighter's Sword 4 here vs 2 there (DA-006); Vitreous Fighter's Sword none here vs 2 there, silver arrows 100 here vs 64 there (DA-009) |
| Prize packs `PrizePackRarities` $06FA5C, `PrizePackPrizes` $06FA72; pack per sprite `SpriteData_PrizePack` $0DB632 | Enemy drops | D02 `kPrizeItems` 56/56 | none found | Unvalidated: lead |
| Chests `RoomData_ChestItems` $01E96E (168 entries) | Room, big/small, item | D03 identical | Randomizer-style per-dungeon chest counts (well known; not fetched this session) | 168 entries, 7 marked unused by D04 (no chest object in the room). Used counts match the expected per-dungeon counts (DA-012). Lead until the walkthrough pass |
| Room → dungeon `DungeonMapRoomData_*` $0AF621 | Which dungeon map shows a room | — | — | Mechanical; rooms not on any map are listed as such |
| Magic costs `kLinkItem_MagicCosts` (D02 player.c) | Cost per item × normal/half/quarter | — | Blog (gamertagmythras): meter 128, Fire Rod 16/8, Lamp 4/2, medallions 32 | 5/5 values. Lead-grade source |
| Capacities `kMaxBombsForLevel`, `kMaxArrowsForLevel` (D02 hud.c); pond logic `Sprite_HappinessPond` | Upgrade steps and fairy costs | — | Zelda Dungeon / fan wiki quotes via search: 100 per upgrade, 5 or 20 at first, caps 50 and 70, rupees returned once maxed | 5/5 |
| Rupee costs (D02 sprite_main.c, every `ShopItem_HandleCost` and rupee deduction) | Shop and NPC prices | — | Search results (Zelda Dungeon, rupee blog): Red Potion 150 in shops and 120 at the Witch's hut, Fire (Red) Shield 500, 10 arrows 30, Bomb Shop 30 bombs for 100 | 5/5 checked; Fighter's Shield 50 and the rest unvalidated |
| Heart pieces: sprite 0xEB in `Overworld_Sprites_*` / `RoomData_Sprites_*` (bank $09) + chests + minigame code | Where pieces sit | — | Total of 24 is from written sources | 24/24 located (DA-014) |
| Pot items `RoomData_PotItems_Room*` $01DB?? (bank $01, per room) | What is under each pot | — | — | 643 entries; 19 small keys. Unvalidated: lead |
| Enemy-carried keys and standing/torch keys (`$FE/$FD,$00,$E4` and sprite 0x3B entries in bank $09 room sprite lists) | Key drops | — | Per-dungeon key totals vs written tallies | See DA-040; lead until the walkthrough pass |

Validation sources (read 2026-12-21, not captured): Wikibooks ALttP Bosses (https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Bosses) and Dark World Enemies (first 100k characters; https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Dark_World_Enemies); search-result summaries of Zelda Dungeon's Pond of Happiness and Kakariko Village Shop pages and the gamertagmythras ALttP magic and rupee guides (summaries only: lead-grade). StrategyWiki, Zelda Dungeon and Zelda Wiki pages refused direct fetches (403).

## Claims

### Enemies and damage

- **DA-001** Every enemy has an HP value on the weapon-damage scale. One Fighter's Sword slash does 2, Master 4, Tempered 8, Golden 16 to an ordinary enemy (vulnerability subclass 1). A spin attack uses the next sword tier up (Fighter spin = Master slash; Golden spin = class 5, also 16). A held-sword poke uses a lower tier (Fighter and Master 2, Tempered 4, Golden 8). The Hammer uses the Tempered Sword's class. The sword beam, Somaria bullet and Byrna spark use the Fighter's Sword class. Sources: zelda3 `Sprite_CalculateSwordDamage`, `kSprite_Func14_Damage`; D04 `AncillaDamageClasses`.
- **DA-002** A hit can do, instead of damage: nothing (immune), stun (three lengths), burn (Fire Rod, lamp flame, Bombos), freeze (Ice Rod, Ether), turn the enemy into a slime (some Powder and Quake hits), or turn it into a fairy (Powder on an anti-fairy). Silver arrows do 100 where they work. Codes: 0xF9 fairy, 0xFA slime (sprite 0x8F), 0xFB/0xFC/0xFF stun, 0xFD burn, 0xFE freeze.
- **DA-003** Damage to Link from touching an enemy comes from 10 contact groups by mail (green/blue/red, eighths of a heart): 0: 2/1/1, 1: 4/4/4, 2: 0, 3: 8/4/2, 4: 8/8/8, 5: 16/8/4, 6: 32/16/8, 7: 32/24/16, 8: 24/16/8, 9: 64/48/24. Some groups ignore mail (1, 4). Link's own bombs hurt him 8/4/2. Projectiles and boss attacks use their own code and are not in this table.
- **DA-004** US 1.0 changed 27 vulnerability cells from JP 1.0. Mostly Ether now freezes (Snapdragon, Mini Helmasaur, Ropa, Gibdo, Terrorpin, Tektite/Firebat) where JP did 64 damage, fire now burns (Poe, Yellow Stalfos, Kodongo, Wallmaster, Freezor, Stalfos), and Ravens and Vultures freeze from the Ice Rod. Full list in `decoded/jp-us-damage-diffs.json`. Written damage tables may mix versions: on any disagreement in these cells, US data wins.
- **DA-005** Boss HP (US): Armos Knight 48 each, Lanmolas 16 each, Moldorm 12, Agahnim 96, Helmasaur King 48, Arrghus 32 (Arrghi 8 each), Mothula 32, Blind 90, Kholdstare 64 (shell 64), Vitreous 128, Trinexx heads 40 each. Ganon's table value is 255, but his script resets his HP between phases (values 208, 160, 128, 100 and 96 are set in zelda3 `Sprite_D6_Ganon`): treat 255 as a placeholder.
- **DA-006** Armos Knights take 4 from the Fighter's Sword but 2 from the Master Sword (their subclass is 3 for both, and the two swords' subclass-3 values are 4 and 2). Wikibooks shows 2 for both. Data quirk, not a decoding issue, but to be confirmed while playing.
- **DA-007** Helmasaur King starts at 48 HP. While his mask is on (HP 32 or more) sword contact is ignored (zelda3 sprite.c, the 0x92 case returns before damage); the mask breaks when HP falls below 32 (`kHelmasaurKing_Tab1`), after at least 17 damage from non-sword hits such as bombs (4) or arrows (4). Sword hits then work on the remaining 31 HP or less. That may be what Wikibooks' 28 describes (body HP after the mask). Whether the Hammer counts against the mask is not settled from code: it goes through the same player-contact path as the sword. To be confirmed while playing. **Correction 2026-12-21 (Stage 4, game data):** a Hammer hit on the mask removes 1 HP while the mask is on (zelda3 `HelmasaurKing_CheckMaskDamageFromHammer`), so about 17 blows break it from 48; a sword hit on the mask does nothing; one Silver Arrow (100) then finishes him. The Hammer counts toward `mallet-and-skewer` (phase 26).
- **DA-008** On US SNES, Mothula is **immune** (not resistant) to the Golden Sword's slash and spin and to the Tempered Sword's spin: subclass 0 for weapon classes 4 and 5, so these hits do 0. The held-sword poke still does 8 (Golden) or 4 (Tempered), and the Tempered slash does 8. This is an original-game bug: zelda3 patches it only when `MiscBugFixes` is on (`Sprite_88_Mothula` sets both cells to subclass 1, with the comment that the level-4 sword and level-3 spin "can now damage Mothula"). Settles ST-096: immune on vanilla, normal damage under zelda3 with that fix.
- **DA-009** Bosses immune to the Fighter's Sword (slash, poke and beam): Arrghus, Helmasaur King, Kholdstare, Vitreous, Trinexx. Ganon needs at least the Tempered Sword's slash or the Master Sword's spin. Agahnim takes nothing from any weapon class (his fight uses deflected energy balls handled in his own code). Wikibooks gives the Fighter's Sword 2 against Vitreous and Trinexx; the data says none for both. To be confirmed while playing; data wins until then.
- **DA-041** Sword hits to kill, from HP ÷ damage per hit rounded up (slash / spin). Derived from DA-005 and the US vulnerability table; it assumes every hit lands at full value and ignores the boss's own phase scripts.

| Boss (HP) | Fighter | Master | Tempered | Golden |
|---|---|---|---|---|
| Armos Knight, each (48) | 12 / 24 | 24 / 12 | 12 / 6 | 6 / 6 |
| Lanmolas, each (16) | 8 / 8 | 8 / 4 | 4 / 2 | 2 / 2 |
| Moldorm (12) | 6 / 6 | 6 / 3 | 3 / 2 | 2 / 2 |
| Helmasaur King, after the mask (≤31) | — / ≤8 | ≤8 / ≤4 | ≤4 / ≤2 | ≤2 / ≤2 |
| Arrghus (32) | — / 8 | 8 / 4 | 4 / 2 | 2 / 2 |
| Arrghi, each (8) | — / 2 | 2 / 1 | 1 / 1 | 1 / 1 |
| Mothula (32) | 16 / 8 | 8 / 4 | 4 / immune | immune / immune (poke: 4 hits) |
| Kholdstare (64) | — / 16 | 16 / 8 | 8 / 4 | 4 / 4 |
| Vitreous (128) | — / 32 | 32 / 16 | 16 / 8 | 8 / 8 |
| Vitreous small eye (48) | — / 12 | 12 / 6 | 6 / 3 | 3 / 3 |
| Trinexx head, each (40) | — / 10 | 10 / 5 | 5 / 3 | 3 / 3 |

  The Fighter's Sword spin does *less* to an Armos Knight than its slash (2 vs 4) because the spin uses the Master Sword's class (DA-006). Not derived: Agahnim (immune to every weapon class; DA-009), Blind (several heads and phases in his own code), Ganon (HP reset per phase; DA-005), Kholdstare's shell (fire only) and Trinexx's rock head (impervious flag until its phase ends). Validation: Wikibooks' sword columns give the per-hit damage for these bosses; the disagreements are the cells in DA-006 and DA-009.

### Drops

- **DA-010** Seven prize packs. Packs 1–3 and 5–7 drop on half of kills, pack 4 (bombs) on every kill. Each pack walks its own 8-item list in order rather than picking at random: 1 hearts and green rupees; 2 rupees; 3 magic; 4 bombs (1, 4 or 8); 5 arrows and hearts; 6 mixed small; 7 mixed large (includes the only fairy). Enemy pack ids per sprite are in `sprites.json`.
- **DA-011** The Pond of Happiness luck roll, when a throw does not reach 100: ¼ good luck, ¼ bad luck, ½ nothing. Good luck makes every one of the next 10 pack-carrying kills drop; bad luck stops pack drops for the next 10. (zelda3 `Sprite_HappinessPond` state 14 and the prize-drop luck branch in sprite.c.)

### Chests and collectibles

- **DA-012** The chest table has 168 entries; 161 are real chests (11 big). Seven entries belong to rooms that draw no chest, so they can never be opened (D04 marks them unused): room 0x16 (Swamp Palace, 3 bombs and a compass — this is the source of Swamp's two "extra" chests), 0x7E (Ice, small key), 0xB3 (Mire, a second small key), 0x5B (Ganon's Tower spike pit, small key), 0x05 (unused room) and 0x13D (room that doesn't exist). Real chests per dungeon: Hyrule Castle 3 + sewers/sanctuary 5, Eastern 5, Desert 4, Hera 4, Agahnim's Tower 2, Darkness 13, Swamp 9, Skull Woods 7, Thieves' Town 7, Ice 7, Mire 7, Turtle Rock 11, Ganon's Tower 26; caves and houses 51. Two rooms (0x55 and 0x80) list the Lamp: the game swaps an already-owned Lamp for another item at open time (not decoded).
- **DA-013** 11 heart containers in data: the Sanctuary chest (receipt 0x3F) and one per dungeon boss (receipt 0x3E). Starting at 3 hearts, 3 + 11 + 24 ÷ 4 = 20, which is the HUD's 20-heart maximum.
- **DA-014** All 24 heart pieces located. 6 in chests (rooms 0x2F, 0x10A, 0x10C, 0x10D, 0x11D, 0x124); 16 as placed sprites (overworld screens 0x03, 0x05, 0x28, 0x30, 0x35, 0x3B, 0x4A, 0x5B, 0x81; rooms 0xE1, 0xE2, 0xEA, 0x11B ×2, 0x126, 0x127); and 2 from minigame code:
  - **Treasure chest game, room 0x106** (30 rupees for 2 picks; zelda3 `OpenMiniGameChest`, `kDungeon_MinigameChestPrizes1`): each chest rolls one of 8 prizes, and slot 7 is the heart piece (1 in 8 per chest). A save flag makes it appear only once; after that the slot gives 100 rupees instead (slot 0). Rooms 0x100 (Lost Woods game) and 0x118 (mini game) roll rupees only.
  - **Digging game** (80 rupees; zelda3 `DiggingGameGuy_AttemptPrizeSpawn`): each dig has a 4-in-8 chance of a rupee or small magic. The heart piece can only appear from the 25th dig of a session onward, on a 1-in-8 × 1-in-4 roll (1 in 32 per dig), once per session, and only in the field above the game's lower boundary (y < 0xB18).
  No other code grants receipt 0x17 (no `Link_ReceiveItem(0x17)` call in zelda3), so 6 + 16 + 2 = 24.

- **DA-040** Keys per dungeon (US data; `decoded/keys.json`). Small-key sources are real chests (unused entries excluded), pots, keys carried by an enemy (drops when it dies), standing keys, and keys on a torch you dash into (sprite 0x3B). Lead until the walkthrough pass confirms each location.

| Dungeon | Small keys | Where (room) | Big key |
|---|---|---|---|
| Hyrule Castle + sewers | 4 | sewer chest 0x32; rat in 0x21; blue guards in 0x71 and 0x72 | carried by the Ball and Chain trooper, 0x80 |
| Eastern Palace | 2 | pot 0xBA; Eyegore in 0x99 | chest 0xB8 |
| Desert Palace | 4 | pots 0x43, 0x53, 0x63; torch in 0x73 | chest 0x75 |
| Tower of Hera | 1 | standing key 0x87 | chest 0x87 |
| Agahnim's Tower | 4 | chests 0xD0, 0xE0; red spear guard 0xB0; blue archer 0xC0 | none |
| Palace of Darkness | 6 | chests 0x2A ×2, 0x0A, 0x6A, 0x19, 0x09 | chest 0x3A |
| Swamp Palace | 6 | chest 0x28; pots 0x16, 0x35, 0x36, 0x37, 0x38 | chest 0x35 |
| Skull Woods | 5 | chests 0x57, 0x68, 0x59; pot 0x56; Gibdo in 0x39 | chest 0x57 |
| Thieves' Town | 3 | chest 0x45; pots 0xAB, 0xBC | chest 0xDB |
| Ice Palace | 6 | chests 0x5F, 0xAE; pots 0x3F, 0x9F; blue Baris in 0x0E and 0x3E | chest 0x1F |
| Misery Mire | 6 | chests 0xB3, 0xC2, 0xA2; pots 0xA1, 0xB3; blue Bari in 0xC1 | chest 0xD1 |
| Turtle Rock | 6 | chests 0xB6, 0xB7, 0xD5, 0x04; Pokeys in 0x13 and 0xB6 | chest 0x14 |
| Ganon's Tower | 8 | chests 0x7D, 0x8D, 0x3D; pots 0x7B, 0x8B, 0x9B; mini Helmasaur in 0x3D; torch in 0x8C | chest 0x1C |

  Rooms map to dungeons through the dungeon-map layouts; room names come from the walkthrough. A dungeon's key count is how many exist, not how many a route needs.

### Items, magic, capacities and prices

- **DA-015** Magic meter holds 128. Costs normal / half: Fire Rod and Ice Rod 16/8, medallions 32/16, Powder 8/4, Somaria block 8/4, lamp flame 4/2, Byrna start 16/8 then 4/2 every 24 frames while active, Cape 1 point every 4 frames (every 8 with half magic). The table has a quarter-magic column, but vanilla only ever sets half (the Mad Batter).
- **DA-016** Bomb capacity 10 → 15 → 20 → 25 → 30 → 35 → 40 → 50; arrows 30 → 35 → … → 60 → 70. Seven upgrades each at the Pond of Happiness, one per 100 rupees thrown (5 or 20 per throw before the first upgrade, 25 or 50 after), so 1,400 rupees for both maximums. Asking for an eighth upgrade refunds the 100.
- **DA-017** Rupee cap 999.
- **DA-018** Prices: shop Red Potion 150, Fighter's Shield 50, Fire Shield 500, heart 10, 10 arrows 30, 10 bombs 50, bee 10; Witch's hut potions green 60, red 120, blue 160; bottle vendor 100; King Zora (flippers) 500; Smithy tempering 10; Bomb Shop 30 bombs for 100 (3 + a 27 refill), Super Bomb 100; digging game 80; archery 20; Village of Outcasts chest game 30, mini chest game 20, Lost Woods chest game 100; Kiki 10 then 100; Dark World hint NPC 20; fortune teller 10, 15, 20 or 30 at random.
- **DA-019** Shop stock by room: room 0x10F red potion, Fighter's Shield, bombs; room 0x110 Fire Shield, bee, arrows; rooms 0x112 and 0x11F red potion, heart, bombs. Which overworld door leads to which room needs the entrance table (D01) or the walkthrough.

### Saving and resets

- **DA-020** Two in-game save points, both from the code (zelda3 `DisplaySelectMenu`, `Module0E_0B_SaveMenu`, `GameOver_SaveAndOrContinue`): pressing **Select** during normal play (once the opening's progress flag is set) opens Continue / Save and Quit; the Game Over screen offers Save and Continue, Save and Quit, or Continue. Save and Quit returns to the file select. Plain Continue does not write the save: progress since the last save stays in memory, so a later power-off or reset loses it.
- **DA-021** After a death Link restarts with part of his meter (`kHealthAfterDeath`): 3 hearts with a meter of up to 4 hearts, rising in steps to 10 hearts with a full 20-heart meter.
- **DA-022** There is no soft-reset button combo: no joypad combo check exists in the game code (D04 bank $00 reset vector only; D02 has none). Resets are the console Reset or the emulator's Restart. zelda3's own reset is the `Reset` key (default Ctrl+R in `zelda3.ini`), which restarts the game keeping the save file.
- **DA-023** zelda3's death counter: with `MiscBugFixes` on, only the two save options count a death; vanilla counts all three.

### Difficulty and behaviour knobs

- **DA-024** Vanilla has no difficulty setting or harder mode anywhere in the code; the guide's max-difficulty rule is met by default.
- **DA-025** zelda3 defaults (`zelda3.ini`, all off) that change vanilla behaviour when enabled: `ItemSwitchLR`, `ItemSwitchLRLimit`, `TurnWhileDashing`, `MirrorToDarkworld`, `CollectItemsWithSword`, `BreakPotsWithSword`, `DisableLowHealthBeep`, `SkipIntroOnKeypress`, `ShowMaxItemsInYellow`, `MoreActiveBombs` (4 bombs out instead of 2), `CarryMoreRupees` (9,999 cap), `MiscBugFixes` (42 code sites: glitch fixes such as walking on water, Somaria magic overflow, death-counter rule), `GameChangingBugFixes` (2 sites, e.g. Misery Mire Zoras spawning in shallow water), `CancelBirdTravel`, plus visual-only `DimFlashes`, `NoSpriteLimits`, `ExtendedAspectRatio`, MSU audio. Two compatibility fixes are always on (`kBugFix_PolyRenderer`, `kBugFix_AncillaOverwrites`): they change the rotating-polygon animation speed and an ancilla slot bug, not progression.
- **DA-026** zelda3 also ships hotkeys the guide must lock out: state `Save`/`Load` (Shift+F1–F10 / F1–F10), `Autosave` of state on quit (off by default), `Turbo` (Tab), and cheat keys `CheatLife` (W), `CheatKeys` (O), `CheatWalkThroughWalls` (Ctrl+E). Unbind them in `00-setup`.

### Version notes

- **DA-030** zelda3 accepts two Redux ROMs by SHA-1 (`B2A07A59E64C498BC1B2F28728F9BF4014C8D582`, the translation release, and `9325C22EB0A2A1F0017157C8B620BC3A605CEDE1`, the hack release) and treats them as a "redux" language variant. Whether that means the Redux gameplay changes run under zelda3 is for the Redux/runtime research.

### ROM-confirmed and late claims (D01 present)

- **DA-042** Byte check (`validate-rom.cjs`). D04's numeric data values match D01 226,578 / 226,808; code immediates 24,810 / 24,864. All 284 mismatches are 24-bit RAM or ROM addresses written as `dl` or long immediates that the script reads with the wrong width (only the low two bytes are in the ROM at that point), not data. Every table this file uses (sprite HP, contact damage, vulnerability blob, subclass values, prize packs, chests, pots, room sprite lists with keys and heart pieces, pond and shop code) is inside the matched set. So D04-derived values are D01 values.
- **DA-043** Entrance table (`decoded/entrances.json`, 129 overworld door slots; D04 bank 1B `OverworldEntranceScreens/ID` joined to bank 02 `EntranceData.room_id`). Several entrances share one interior room, which matters for database ids: room 0x115 serves every Great Fairy fountain and the Pond of Happiness (the pond logic branches on the room, DA-016); the Pyramid fairy has her own room, 0x116; 0x10F serves three Dark World shops; 0x112 the Lake Hylia shop and the Dark Death Mountain shop; 0x11F the Kakariko shop; 0x11C the Bomb Shop. Shops, caves and houses carry no game-phase condition (only the castle front door does, MI-001).
- **DA-044** Names. In-game names are in the compressed text bank, which stays private. Database names should be written in our own words. The disassembly's English labels (D03/D04 enumerations: sprite, item-receipt, room and entrance names) are the disassembler's own wording, not the game's text, and are safe to use as working ids.
- **DA-045** After Agahnim 2 nothing traps Link at the Pyramid. The ending of that fight runs a scripted drop: Link is set down on the Pyramid and a bat breaks the hole, which sets a permanent overworld flag (screen 0x5B, bit 0x20; zelda3 ending.c PrepForPyramidLocation … DropOffPlayerAtPyramid, overworld.c `CreatePyramidHole`). Control then returns as normal overworld play: no forced warp or lock follows, and the hole stays open on reload. Re-entering Agahnim 2's room after the flag is set does not replay the sequence (dungeon.c `RoomTag_Agahnim`). Link can leave, shop, save and come back.
- **DA-046** Smiths (zelda3 sprite_main.c `Smithy_Main`, `SpritePrep_Smithy`). They temper only after the lost partner has been brought home (progress flag `$7EF3C9` bit 0x20). They accept a sword below the Tempered level (Fighter's or Master; in practice the Master) for 10 rupees. Link then has **no sword**: the sword value is set to "away" (0xFF), which the game treats as no sword (no swing, no spin, HUD shows none). A save flag (bit 0x80) remembers the job across saves. To collect it, leave the smithy's area (any overworld screen change) and come back: no timer. Once Link holds the Tempered Sword they refuse further work, so it is a one-time service.
- **DA-047** Pyramid fairy (room 0x116; the Dark World branch of the wish-pond code, zelda3 sprite_main.c `Sprite_WishPond3`). Throw in the **Tempered Sword** and she returns the **Golden Sword**. Throw in a **normal Bow** (with or without arrows) and she returns the **Silver Arrows bow**. Anything else, including the Master Sword, comes back unchanged. The room is reached through a cracked wall only the Super Bomb opens. The Bomb Shop sells the Super Bomb once Link has the **Misery Mire and Ice Palace crystals** (bits 0x01 and 0x04 of `$7EF37A`; crystal bits from zelda3 `kDungeonCrystalPendantBit`) **and** the smiths are reunited (`SpritePrep_BombShoppe`).
- **DA-048** Consequence for a swordless Ganon's Tower run on the 100% file (inference from DA-045 to DA-047): leave the Master Sword with the smiths, clear the tower with Link swordless, then collect the Tempered Sword, upgrade it at the Pyramid fairy and drop into the hole. Nothing in the data forces Ganon right after the tower. Whether every Ganon's Tower fight can be won without a sword is a separate damage-table question (DA-003/DA-041). **Correction 2026-12-21 (Stage 4, game data):** settled: every Ganon's Tower fight can be won swordless (Armos Knights and Lanmolas one Silver Arrow each, Moldorm by Hammer hits on the tail, Agahnim 2 by returning his energy balls with the Hammer); the medallions can't be used without a sword (phase notes 31 and 32).
- **DA-049** Bottle 4's locked chest (sprite 0xB4, zelda3 sprite_main.c `SpritePrep_PurpleChest` and `Sprite_B4_PurpleChest`) appears in the Dark World smithy once the smiths are reunited (`$7EF3C9` bit 0x20), and not after its bottle has been given (bit 0x10) or while it is already following (follower 12). The **Tempered Sword is not needed**. The man who opens it (sprite 0x39, `Sprite_39_Locksmith`) gives item 0x16, a bottle, and sets bit 0x10. Corrects stages.md ST-084 and S003's "Tempered Sword route" condition.
- **DA-050** The smiths' tempering is three yes/no prompts (`Smithy_Main` states 1 to 3); any "no", or fewer than 10 rupees, cancels and keeps the sword. They speak only when talked to. Reunion alone sets bit 0x20 (sprite_main.c line 10020). That bit is all that bottle 4 (DA-049) and the Super Bomb (DA-047) need besides the crystals, so an untempered Master Sword blocks neither.
- **DA-051** The bottle seller (sprite 0x75) is in both Kakariko sprite lists, before and after the first Agahnim fight (usdasm bank_09.asm `Overworld_Sprites_Screen18_1` line 15745 and `_Screen18_2` line 16224). Buying bottle 1 and selling a fish or the Good Bee aren't missable. Cuccos (0x0B) are in both lists too.
- **DA-052** The man who opens bottle 4's chest stands on Light World screen 0x3A, south-west by the desert, in both the phase-2 and phase-3 lists (bank_09.asm `Overworld_Sprites_Screen3A_1/2`). This matches S041's "by the desert entrance" and corrects ST-104 ("south of the Eastern Palace").

## Databases

2026-12-21, Stage 4 item 7. The reference databases are generated from the decoded tables by script, never typed. Tools (private, `source-notes/tools/`):

- `lib.cjs`: shared paths, decoded-table readers and the phase and step parser.
- `gen.cjs`: writes `data/items.json` (47: every Y item, medallion, sword, shield, mail and gear piece, the bottle and its contents, half magic and the two capacity upgrades), `data/enemies.json` (90), `data/bosses.json` (12) and `data/dungeons.json` (13). Deterministic. Ids are the game's own: `item-<ITEMGET hex>` (`upgrade-*` for the three upgrades that have no receipt id), `sprite-<sprite hex>` for enemies and bosses, `dungeon-<DUNGEON id hex>`. Numbers come from `sprites.json`, `chests.json`, `keys.json`, `player.json`, `prize-packs.json` and `rupee-costs.json`; where-to-get and `firstSeen` come from the step that collects each coverage item. Enemy `firstSeen` is the earliest route phase of any room or overworld list that places the sprite (D04 bank 09 lists, their game-state tables and the overlords that spawn enemies; rooms map to dungeons through the dungeon-map layouts and caves to Light or Dark World through `entrances.json`). Redux differences sit in `variants` keyed `mod:redux` (MD-020, MD-021, MD-022, MD-026, MD-060, MD-011); its sprite tables are unchanged (MD-070), so enemy cards need none.
- `link.cjs`: adds one-line `db:` links (idempotent): every boss step to its boss card, every step a card's route field names to that item card, each dungeon's first step to its dungeon card, and one line in handbook topics 03, 06, 07, 10 and 11.
- `audit.cjs`: pack-vs-data audit; output in `source-notes/audit-output.txt`, summary in `audit.md`.

Re-run: `node gen.cjs`, `node link.cjs`, `node audit.cjs`.

- **DA-053** Some enemies change health and touch damage by world or colour in their setup routine, after the table values load (zelda3 `SpriteModule_Initialize` calls `SpritePrep_LoadProperties`, then the sprite's own prep). By world (Light / Dark): Raven 4 / 8 HP, touch group 1 / 8; Octorok and the four-way Octorok 2 / 4, group 3 / 5; Rat 2 / 8, group 0 / 5; Keese 1 / 4, group 0 / 5; Rope 4 / 8, group 1 / 5. By colour (set from the spawn position): Hardhat Beetle 32 or 6 HP, group 5 or 3; Tektite 8 or 12 HP, group 3 or 5. `gen.cjs` reads these from `kSpritePrep_Main` and the prep bodies; the per-sprite table values in `sprites.json` are overridden for these sprites. The Combat topic's touch-damage table was corrected from this (`audit.md`).

## Gaps after D01

- **Entrance table: closed** (DA-043). It was never ROM-only: D04 holds it as source.
- **Lamp-chest swap: closed** in `missables.md` MI-003 (5 rupees instead of the Lamp if it is already owned). The Sanctuary heart container is a fixed item, not a substitution.
- **Names for database ids: closed with a caveat** (DA-044).
- **Still open:** overworld secrets under bushes and rocks are in D04 as source but not parsed (`OverworldData_HiddenItems`; Redux diff only, MD-076). Overworld and room *maps* (tile layouts) were not rendered; nothing in the guide needs them.

## Finishing with D01 (done 2026-12-21, steps 1, 2 and 4 partly; 3 belongs to the runtime decision)

1. Owner places the ROM outside the repo and gives the path. Hash it (SHA-1, CRC32); refuse anything but the D01 values (strip a 512-byte header first if the size is 1,049,088).
2. Extend `decode.cjs` to read the same addresses from the ROM (US LoROM: $0DB173 is file offset 0x6B173) and diff every table against the D04 values. Expect zero differences.
3. Run zelda3's `extract_assets` against it if zelda3 is the chosen runtime (it verifies the same SHA-1).
4. Decode the text bank for in-game names (names only; no text goes into the repo) and the entrance table for shop and cave names.
