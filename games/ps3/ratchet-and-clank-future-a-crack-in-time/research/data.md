# Game data — Ratchet & Clank Future: A Crack in Time (PS3), USA BCUS98124 disc v01.01

Updated 2026-12-25 (Stage 2, game-data pass 1). This comes from the owner's disc image and disc key, read on the owner's PC. Decrypted files, extracts, decoded tables and text dumps stay in `source-notes/data/` (git-ignored), and the scripts are in `source-notes/tools/` (git-ignored). Only names and numbers appear below, and conditions are paraphrased. The packing is the same as Quest for Booty (QfB) and Tools of Destruction (ToD), but ACiT is a newer engine build: the moby instance file, the instance names and the bytecode version all changed, so new `acit_*` tools were written (§2).

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/*.iso`, SHA-256 8a3bb3eb…68077 | `data/hash.txt` |
| `PARAM.SFO` | BCUS98124, VERSION 01.01, APP_VER 01.00 | `data/x/PARAM.SFO`, `intake.md` |
| `USRDIR/EBOOT.BIN` | 14,517,584-byte SELF, SHA-256 49dce223…dc626. Still signed | not decrypted (owner to do with RPCS3, §12) |
| `PACKED/GAME/GLOBAL_CACHED.PSARC` | 222 MB zlib PSARC, 1,192 entries: 18 designer CSVs plus their Lua readers, 12 global scripts (`tags`, `global_ryno`, `eventtypes`…), Scaleform menus (`pausemenu`, `vendor`, `myblaster`…), 30 cinematics, text banks in 7 languages | `data/global_cached.list`, `data/gc/` |
| `GAME.PSARC`, `DEBUG.PSARC` | a TOC each, nothing else | `data/GAME.list`, `data/DEBUG.list` |
| `<LEVEL>_LEVEL_CACHED.PSARC` × 22 | about 100 entries each: **level scripts as plain `.lua` beside the shipped `.lc`**, `default/instances.lua` (named handles), `default/gp_prius.dat` (moby instances), a 1–2 KB `gameplay.dat`, geometry, textures, sound, `dialogue.<lang>.pkg`, lipsync | `node psarc.cjs <file> list` |

Extracted: all of GLOBAL_CACHED into `data/gc/`, and from each level PSARC only the `.lua` scripts, `instances.lua`, `gameplay.dat`, `gp_prius.dat` and `dialogue.us.pkg`, into `data/lv/<LEVEL>/`. Textures, geometry and audio stay packed. Level scripts are in `levels/<level>/scripts/`. 16 scripts used bare-CR line endings and were normalised to LF in the extract.

**Shipped logic check.** The level scripts ship as Lua 5.1 bytecode (magic `1B 4C 75 61 51`, ToD and QfB were 5.0). All **605 / 605** level `.lua` scripts have a `.lc` beside them, and spot strings (`SKILLPOINT_HOVERBOOT_PRO` in the Molonoth chase script, `all_zoni_collected` in `global_ryno`) are present in the bytecode. So the source is the shipped logic. The designer CSVs are read at boot by their `.lua` readers, which the table tool copies.

## 2. Tools (`source-notes/tools/`)

Copied from QfB and used unchanged: `psarc.cjs` (lister and extractor), `trp.cjs` (trophy file → `data/trp/trophies.json`, 37 trophies). New for this build (usage in each file's header):

- `acit_mobys.cjs <data/lv> <out.json>` → `data/tables/mobys.json`. ACiT moved moby instances from `gameplay.dat` to `default/gp_prius.dat`: section 0x25048 holds the instances (0x50 bytes: a per-level class slot at +0, pvar offset and size, position at +0x14), and section 0x2504C holds each instance's 64-bit TUID in the same order. Names come from `instances.lua`, which now gives `moby_handle:new(zone, index) -- 0xTUID`, joined on the TUID. **23,385 instances, 100% named** in all 22 levels.
- `acit_text.cjs <data> <text dir> <tsv>` → `data/text/*.us.json` (53 US banks: core, 30 cinematics, 22 level dialogue banks) and `data/text_all.tsv` (22,759 strings). The bank layout matches ToD's reader (entry table second to last, strings last).
- `acit_tables.cjs <configs> <text_all.tsv> <outdir>` → `data/tables/acit_tables.{json,txt}`: weapons, vendor, Constructo parts, level-up stat lists, armour, hero, difficulty, Zoni ship upgrades, ship and space enemies, allies, Battleplex, skill points, levels, enemies, totals, and a name check against the text banks.
- `acit_collect.cjs <tables.json> <mobys.json> <data/lv> <outdir>` → `data/tables/collectibles.{json,txt}`: designer counts per segment, named collectible mobys with positions, Battleplex rewards, and every award call in the level scripts with file and line.

## 3. Levels, sectors and story order

Space sectors are hub levels the Aphelion flies around; planets are landed on from them. Sector names come from the moon names in the text bank (moon counts match the segment lists): SS1 Phylax, SS2 Vela, SS3 Korthos, SS4 Bernilius, SS5 Corvus. Planet names are text-bank location names. Order is from `set_level` calls, `space_unlock_level` calls, completion flags, the `debug.lua` progress presets in each space sector, and the story-recap tags; entry into Great Clock sectors B, C and D is not in any script (no `set_level` to them), so it is driven by the EBOOT.

| # | Folder | Place | How it opens / what it opens (script evidence) | Story trophy (`unlock_trophy`) |
|---|---|---|---|---|
| 1 | GREAT_CLOCK_A | Great Clock, Sector One (Clank) | new game; ends with `set_level(ZOLAR_FOREST)` | Rude Awakening |
| 2 | ZOLAR_FOREST | Quantos | first planet; 3 Zoni repair the Aphelion (`zoni.csv`) | It Belongs in a Museum |
| 3 | SPACE_SECTOR_1 | Phylax sector | Vorselon chase and battle; Vorselon's ship clue; opens SS2 | – |
| 4 | GALACTON_SHIP visit 1 | Vorselon's warship | infiltrate, escort, escape pod | – |
| 5 | GREAT_CLOCK_B | Sector Two (Clank) | boss, then `set_level(SPACE_SECTOR_2)` | Junior Caretaker |
| 6 | SPACE_SECTOR_2 | Vela sector | Molonoth then Axiom (`go_after_molonoth`, `go_after_axiom`); opens SS3 | – |
| 7 | MOLONOTH | Torren IV, Molonoth Fields | Hoverboots, final-exam chase | The General's Pupil |
| 8 | AXIOM_CITY | Terachnos | boss at the end | Savior of Axiom City |
| 9 | GREAT_CLOCK_C | Sector Three (Clank) | then `set_level(SPACE_SECTOR_3)` | Senior Caretaker |
| 10 | SPACE_SECTOR_3 | Korthos sector | Valkyrie Libra fight, then Krell and the Battleplex open together | – |
| 11 | KRELL_CANYON / AGORIAN_ARENA | Lumos / Agorian Battleplex | either order (presets `go_after_arena_and_krell` and `go_after_krell_and_arena`). Bronze Cup final sets `arena_complete` and gives the Nefarious security card | Apogee Explorer (Krell) |
| 12 | TOMBLI | Zanifar, Tombli Outpost | needs Krell done and the card | Paradox Hero |
| 13 | GALACTON_SHIP visit 2 | Vorselon's warship | rescue Azimuth, Vorselon fight 2; Buzz Blades go on sale here; vorselon exit scene opens SS4 | Leave no Lombax Behind |
| 14 | GREAT_CLOCK_D | Sector Four (Clank) | recap tag set after visit 2; then `set_level(SPACE_SECTOR_4)` | Time Keeper |
| 15 | SPACE_SECTOR_4 | Bernilius sector | Valkyrie Carina fight; Vapedia then Nefarious (`go_before_nefarious`); opens SS5 | – |
| 16 | VALKYRIE_FLEET | Vapedia, Valkyrie Citadel | rescue Clank | Just Like Old Times |
| 17 | NEFARIOUS_STATION part 1 | Nefarious Space Station | destroy the fleet, then `set_level(GIMLICK)` | Party Crasher |
| 18 | GIMLICK_VALLEY | Morklon | boss, then take-off `set_level(NEFARIOUS_STATION)` | Somebody Call For Backup? |
| 19 | NEFARIOUS_STATION part 2 | Nefarious Space Station | Nefarious boss, then `set_level(GREAT_CLOCK_E)` | Revenge of the Squishy |
| 20 | GREAT_CLOCK_E | Orvus Chamber | Azimuth boss; `beat_game_trophy()`, credits, `ROLLED_CREDITS`, then `set_level(SPACE_SECTOR_5)` | 88 MPH |
| 21 | SPACE_SECTOR_5 (post-game) | Corvus sector | Vorselon arrives after credits; his ship opens only with all 40 Zoni (`f_check_vorselon3_unlocked`) | – |
| 22 | GALACTON_SHIP visit 3 | Vorselon's warship | final Vorselon fight; then the museum moon opens | (Terraklon Assassin: not in scripts) |
| 23 | INSOMNIAC_MUSEUM | via a teleporter on an SS5 moon | `unlock_museum()` runs only when Vorselon has arrived, all 40 Zoni are held and visit 3 is done | Insomniac |

- `level.csv` sectors: Zolar 1; Molonoth, Axiom 2; Krell, Battleplex, Tombli 3; Valkyrie, Nefarious 4; Gimlick, Galacton 5.
- After the credits, if visit 3 is already done the game shows the replay (Challenge Mode) screen at once; otherwise it plays the Vorselon arrival scene, which also ends in the replay screen. Text says the player can warp back to before the Azimuth fight or start Challenge Mode.
- The Battleplex second visit (Raritanium Cup, `visit = 1` rows) unlocks when the player enters SS4 (`f_arena2_unlock` sets `Arena_Visit2` on SS4/SS5 entry and adds an optional "return to the Battleplex" mission).

## 4. Weapons and devices (`weapon.csv`, `vendor.csv`)

Every weapon has **10 levels**. Levels 1–5 are the normal tier (level 5 carries the upgraded name), levels 6–10 the Omega tier, bought at the vendor's Omega price. Names were assigned by hand, then corrected 2026-12-25 (systems pass, conflict C6): vendor prices and cup prizes in the written sources show ELECTROBALL = Dynamo of Doom, TURRET = Tesla Spikes (designer note "aka Tesla Towers"), FANBOY = Spiral of Death (Silver Cup) and CHRONOFLUX = Chimp-o-Matic (Raritanium Cup). **All 58 base, upgraded and Omega names were found verbatim in the US text banks**. "Price 0, not on sale" weapons are given by scripts or Battleplex prizes. XP is cumulative weapon XP per level.

| ID | Base / L5 / Omega names | Price | Ammo price | Omega price | Sale opens / teased | XP L5 / L10 | Dmg L1 / L5 / L10 | Ammo L1 / L10 |
|---|---|---|---|---|---|---|---|---|
| CUSTOM_PISTOL | Constructo Pistol / Mega / Omega | given | 5 | 96,000 | – | 9,500 / 75,000 | 2 / 3.4 / 7 | 40 / 70 |
| CUSTOM_BOMB | Constructo Bomb / Mega / Omega | 1,000 | 10 | 104,000 | Zolar | 9,500 / 75,000 | 9 / 14 / 26 | 10 / 16 |
| SUBWOOFER | Sonic Eruptor / Super Sonic Eruptor / Omega | 4,000 | 15 | 122,000 | Zolar (script) | 9,000 / 72,000 | 5 / 8 / 16 (max 10 / 16 / 32) | 14 / 20 |
| ZURKON | Mr. Zurkon / Zurkon the Destroyer / Omega | 6,000 | 250 | 147,000 | Galacton (teased Zolar) | 9,000 / 72,000 | 1 / 2.5 / 7 per shot | 5 |
| ELECTROBALL | Dynamo of Doom / Dynamo of Devastation / Omega | 16,000 | 20 | 171,000 | Molonoth | 16,000 / 133,000 | 20 / 34 / 68 | 9 / 15 |
| TURRET | Tesla Spikes / Storm Spikes / Omega | 19,000 | 20 | 205,000 | Axiom | 14,000 / 109,000 | 5 / 7 / 10 | 6 / 12 |
| GROOVITRON | Groovitron Glove / Groovibomb Glove / Omega | 22,000 | 400 | 249,000 | Battleplex | 7,500 / 75,000 | 0 / 50 / 100 | 3 / 6 |
| XBOW | Plasma Striker / Plasma Slayer / Omega | 33,000 | 75 | 233,000 | Krell | 15,000 / 133,000 | 16 / 22 / 32 | 8 / 14 |
| MINE | CryoMine Glove / Blizzard Mine Glove / Omega | 41,000 | 20 | 287,000 | Tombli | 14,000 / 133,000 | 5 / 7.5 / 15 | 8 / 14 |
| BUZZ_BLADES | Buzz Blades / Doom Blades / Omega | 48,000 | 5 | 312,000 | Galacton visit 2 (script) | 30,000 / 160,000 | 3 / 6 / 12 | 75 / 150 |
| MAGNET | Mag-Net Launcher / Mag-Net Cannon / Omega | 74,000 | 25 | 402,000 | Valkyrie Fleet | 16,500 / 142,000 | 8 / 11 / 15 | 12 / 18 |
| GATECRASHER | Rift Inducer 5000 / Rift Ripper 5000 / Omega | 91,000 | 500 | 499,000 | Nefarious Station | 28,000 / 210,000 | 30 / 55 / 90 | 3 / 6 |
| ROCKET_LAUNCHER | Negotiator / Judicator / Omega | Bronze Cup prize | 20 | 244,000 | – | 24,000 / 144,000 | 36 / 64 / 112 | 8 / 14 |
| FANBOY | Spiral of Death / Spiral of Carnage / Omega | Silver Cup prize | 30 | 278,000 | – | 18,000 / 136,000 | 24 / 31 / 62 | 14 / 20 |
| CUSTOM_SHOTGUN | Constructo Shotgun / Mega / Omega | Gold Cup prize | 15 | 255,000 | – | 23,000 / 144,000 | 16 / 21 / 40 | 16 / 22 |
| CHRONOFLUX | Chimp-o-Matic / Chimpositron / Omega | Raritanium Cup prize | 40 | 501,000 | – | 27,500 / 141,000 | 25 / 45 / 90 | 6 / 12 |
| RYNO | RYNO V / Mega RYNO V / Omega RYNO V | 1,000 (vendor row; Smuggler builds it after 10 plans) | 10 | 1,000,000 | – | 50,000 / 250,000 | 10 / 18 / 28 bullets, 30 / 50 / 100 rockets | 1,500 / 3,000 |

- Wrench (Omniwrench): 5 flat damage plus 10% of Ratchet's HP, smash radius 1, box-basher radius 8, grapple range 16.
- Time Bomb (Clank): one level, 8 bombs, slows to 0.25× for 15 s, no ammo drops. Gadgets: Swingshot (range 15), Hoverboots, OmniSoaker (OMNISOAKER tags). `WPN_BOOPER` is a Battleplex training item. Cut weapons with rows but no use: Phoenix (museum text says it was cut), Razor Claws.
- Totals: the 12 weapons with a price cost **356,000** (355,000 without the RYNO row). All 17 Omega upgrades cost **5,105,000**.
- `upgrades.csv` lists, per weapon, the four stats its level-ups improve (for example Mr. Zurkon: damage, range, rate of fire, HP). All values are 0 there; the per-level numbers above are what change.
- **Hoverboot upgrades: none in the data.** There is no Hoverboot table, and the weapon row has no levels.

## 5. Constructo weapons and mods (`custom.csv`, scripts)

27 parts: 3 weapons × 3 slots × 3 choices. Slots: Pistol stock / barrel / clip, Shotgun stock / barrel / clip, Bomb glove / type / effect. Each part row holds stat changes (for example Pistol rapid stock −20% damage, +66% rate of fire, +50% ammo; Shotgun slugs +30% damage, −30% spread, −20% rate). Six parts are owned from the start (Pistol single stock and bullet barrel, Shotgun spread stock and pellet barrel, Bomb glove and explosive type): a debug start-of-game list grants all 27 including these, and the other designer lists never include them. **That leaves 21 mods to collect, which equals the 21 in `level.csv`** (Zolar 1, SS1 1, SS2 1, Molonoth 1, Axiom 2, SS3 3, Krell 2, Battleplex 4, Tombli 1, SS4 2, Valkyrie 1, Nefarious 1, SS5 1).

Which part each pickup gives is in the pickup's pvars, not decoded. A designer debug script (`great_clock_e/.../herosetup.lua`) annotates all 21 with a source: Zolar pistol charge stock; SS1 pistol beam barrel; SS2 bomb mine glove and pistol blast barrel; Molonoth pistol rapid stock; Axiom bomb grenade glove; SS3 bomb shockwave and both shotgun stocks; Krell bomb pillar and shotgun slugs; Battleplex bomb shrapnel, pistol explosive clip, shotgun taser and bomb clips; Tombli shotgun flechettes; SS4 bomb lava and shotgun piercing; Valkyrie pistol hot shot; Nefarious pistol ricochet; SS5 bomb bomblets. That note disagrees with `level.csv` on SS2 (2 vs 1) and Axiom (1 vs 2), and Axiom has two placed part mobys, so it is a lead only. Krell's two pickups are named for their parts (bomb pillar, shotgun slugs), which agrees with the note.

## 6. Armour (`armor.csv`, `vendor.csv`)

| Row | Damage taken | Price | Sale opens / teased |
|---|---|---|---|
| ARMOR_BASE | ×1.00 | – | cinematics only |
| ARMOR_LVL1 | ×1.00 | – | starting armour |
| ARMOR_LVL2 | ×0.85 | 10,000 | Axiom (teased SS2) |
| ARMOR_LVL3 | ×0.70 | 50,000 | Battleplex (teased Axiom) |
| ARMOR_LVL4 | ×0.50 | 250,000 | Gimlick (teased Battleplex) |

The text bank names four armours: Holoflux, Ectoflux, Thermaflux and Hyperflux. The text tags are hashed (§10), so which name goes with which row is not settled from the data. Holoflux is the starting set by a written source (Ratchet Galaxy); the order of the other three is to be confirmed.

## 7. Hero, XP and bolts (`hero.csv`, `level.csv`, `enemy.csv`)

- **19 hero levels:** L1 0 XP / 10 HP … L13 252,000 XP / 100 HP (marked "single playthrough max") … L19 1,000,000 XP / 199 HP (marked "absolute max").
- Level pools (designer weighting over each level's enemies and crates). Story bolt pools total **897,350** and XP pools **430,000** (excluding the 7,000 default row). Big pools: Galacton 152,000 bolts across visits (12,000 / 40,000 / 100,000), Nefarious 135,000, SS5 104,600, Gimlick 96,000, Valkyrie 84,000. Great Clock sectors give bolts but 0 XP.
- Gold bolt and Zoni reward per level (`GoldBoltReward`, `ZoniXPReward`) rises by sector: 250 / 100 in sector 1 up to 5,000 / 1,600 in sector 5 (meaning of the numbers: EBOOT).
- Battleplex challenge bolt prizes total **152,000** (Bronze 12,500, Silver 25,000, Gold 39,500, Raritanium 75,000).
- `enemy.csv` holds 30+ enemy classes with per-variant HP, damage, XP, bolts and ammo-drop chance (in `acit_tables.txt`).

## 8. Difficulty and Challenge Mode

- **Three settings at the start: Casual, Medium, Hard, plus Hardcore after a clear** (text bank; also a `NORMAL` / `HERO` pair of unused labels). Scripts read `get_difficulty()` as 0, 1, 2 (`DIFF_HARD = 2`). Script-level Hard changes found: no help pop-ups on Nefarious Station; Axiom timed rounds get +10 s on Casual and +5 s on Medium; a Battleplex platform challenge sinks faster with difficulty; many space-sector help lines only below Hard. A Scaleform flag `ultraDifficultyUnlocked` exists in every menu movie, and the text bank has a "Hardcore" string (corrected 2026-12-25, C9): a fourth, post-game setting, which written sources describe as unlocking after the first clear.
- `difficulty.csv` is an 11-column table (columns 1–11, likely a dynamic rating 0–10 as in QfB): hero damage ×1.5 → ×0.7, enemy damage ×0.5 → ×1.5, crate heal 60% → 20% of max health, ammo per crate ×1.2 / ×1 / ×1.3, enemy projectile speed ×0.6 → ×1.6, and Challenge Mode enemy HP and damage ×1.5 → ×2.5. **Which column each setting uses, and whether the rating moves during play, is EBOOT-only.** If ACiT pins the rating as QfB did (0 / 5 / 10), Hard would be column 11: Ratchet deals ×0.7, takes ×1.5, crates heal 20%, projectiles ×1.6, and Challenge Mode scales enemies ×2.5.
- The text has a mid-game prompt offering to change difficulty, and two variants of a warning that changing difficulty "may affect" or "will not affect" trophies (§9).
- **Challenge Mode exists.** Scripts check `is_in_replay()` (Zolar, Great Clock B). Unlocked after the credits via the replay screen, and from the Extras menu. Text says it starts a new save against tougher enemies and keeps experience, weapons, armour, bolts, Zoni and gold bolts, and that a bolt multiplier unlocks. Omega upgrades (levels 6–10) are on the vendor rows. Bolt multiplier size and rules, and whether Omega is Challenge-only: EBOOT-only.

## 9. Trophy logic (scripts)

16 trophies are awarded by `unlock_trophy(TI_…)` in level scripts. The `TI_` enum values are in the EBOOT; the pairing below is by place and description (all 16 pair one-to-one with the 16 hidden story trophies, in the trophy file's own order).

| Trophy | `TI_` id | Where awarded |
|---|---|---|
| It Belongs in a Museum | BEAT_ZOLAR | `gameplay_zolar_07.lua` 154 |
| Rude Awakening / Junior / Senior Caretaker / Time Keeper | BEAT_CLK_A–D | end of each Clock sector `main.lua` |
| 88 MPH | BEAT_CLK_E | `great_clock_e/end.lua` 14 |
| Leave no Lombax Behind | BEAT_GALACTON | Azimuth freed, visit 2 (and again after Vorselon dies on visit 3) |
| The General's Pupil | BEAT_MOLONOTH | Hoverboot chase end |
| Savior of Axiom City | BEAT_AXIOM | Axiom boss end |
| Apogee Explorer | BEAT_KRELL | Krell end |
| Paradox Hero | BEAT_TOMBLI | Tombli end |
| Somebody Call For Backup? | BEAT_GIMLICK | Gimlick end |
| Just Like Old Times | GET_CLANK | Valkyrie Citadel, Clank freed |
| Party Crasher | BEAT_VALKYRIE | Nefarious Station, fleet destroyed |
| Revenge of the Squishy | BEAT_NEFSTATION | Nefarious boss end |
| Insomniac | SEE_MUSEUM | museum `main.lua` on load |

- **Difficulty trophies (Q-Force Cadet / Hero / Champion):** the scripts call one function, `beat_game_trophy()`, right after the Azimuth kill. It takes no argument, so **which of the three it awards (and whether Hard also awards Medium and Casual) is decided in the EBOOT**. The text's "changing difficulty may / will not affect which trophies unlock" pair suggests the EBOOT tracks the setting through the run. Not answerable from scripts.
- **Challenge Mode:** the same `end.lua` runs in Challenge Mode (no `is_in_replay` check there), so `beat_game_trophy()` fires on a Challenge clear too. Whether it counts for difficulty trophies, and how Glutton for Punishment is awarded, is EBOOT-only.
- **The Samaritan:** each space sector sets one flag with `set_space_level_miss_complete(SPACE_SECn_MISS_FLAG)` when all its optional missions are done: SS1 3 (Thin the Ranks, radioactive space, tow), SS2 3 (comet, lost ship, junk), SS3 6 (champion escort, transport, prized junk, 3 ad wars), SS4 2 (poke, convoy), SS5 2 (star, clean-up) = **16 missions, 5 flags**. The trophy itself is granted in the EBOOT. Declining a mission is not permanent (the NPC re-enables).
- **Not in any script** (EBOOT-only): Terraklon Assassin, My Blaster Runs Really Really Hot (10 arcade cabinets in the Battleplex lobby run `MyBlaster`), the four cup trophies (scripts only complete the cup missions), Fastoon Warrior, the four bolt trophies, Zoni Collector, Bolt Collector, The Gunsmith, Preferred Customer, Glutton for Punishment, and the platinum.
- **Bolt trophies (10k / 50k / 250k / 1M):** no script; a `StatId.Bolts` stat exists in `scaleformstats.csv`. Total collected vs held at once: EBOOT-only.
- **Missable from the data read:** nothing permanent found. Planets stay revisitable (text says so), space missions can be declined and retaken, the museum and Vorselon 3 are post-game, and Challenge Mode is a new save.

## 10. Collectibles and other 100% items

| Item | Count | Source of the count | Cross-check |
|---|---|---|---|
| Gold bolts | **40** | `level.csv` per level (later rows win): GCA 1, GCB 2, GCC 2, GCD 3, Zolar 4, SS1 2, SS2 4, Molonoth 3, Axiom 2, SS3 1, Krell 5, Battleplex 2, Tombli 1, SS4 2, Valkyrie 3, Gimlick 1, SS5 2 | designer's own "bolt total 40"; 39 named gold-bolt mobys plus the moon-reward spawns; Ratchet Galaxy per level, 40 / 40 |
| Zoni | **40** | Zolar 3, SS1 3, SS2 5, Molonoth 2, Axiom 3, SS3 4, Krell 4, Battleplex 4, Tombli 2, SS4 4, Valkyrie 2, Nefarious 1, SS5 2, Gimlick 1 | `global_ryno.lua` checks 40; `zoni.csv` says 40 unlocks Vorselon; Ratchet Galaxy per level, 40 / 40 |
| RYNO V holo-plans | **10** | Galacton visit 1, Molonoth, Axiom, Krell, Battleplex 2, Tombli, Valkyrie, Nefarious part 2 (boss traverse), Gimlick | `global_ryno.lua` completes at 10 (Smuggler message at 5 and 7, build mission at 10). Ratchet Galaxy lists 11 (two on Molonoth); data says 1 on Molonoth plus 1 Constructo mod there, so the data wins |
| Constructo mods | **21** (27 parts) | §5 | 27 − 6 starting parts = 21 = `level.csv` |
| Skill points | **46** | `skillpoint.csv` unique IDs (one duplicate row) with point values 5–55 | Ratchet Galaxy lists 46. Only 12 are awarded by level scripts (Vandalism, Grave Robber, Hoverboot Pro, Baggage Handler, Braniac, Temporal Pacifism, Thug for Less, Treasure Hunter, Pest Control, Noobs, Outta Time, Luggage); the rest are EBOOT. Script names `NOOBS`, `OUTTA_TIME`, `LUGGAGE` are not CSV rows, so the enum lives in the EBOOT |
| Battleplex challenges | **20** in 4 cups of 5 | `arena.csv` (2 procedural-test rows excluded). Raritanium Cup is second-visit | prizes: 4 Zoni, 2 gold bolts, 2 holo-plans, 4 Constructo mods, Negotiator, Chimp-o-Matic, Constructo Shotgun, Dynamo of Doom, Box Basher, a bolt-magnet item, Treasure Mapper. Ratchet Galaxy's Silver 1 and Gold 1 bolt prizes (4,000, 6,500) match |
| Moons | SS1 5, SS2 7, SS3 7, SS4 6, SS5 4 (+ museum moon) = **29** | `level.csv` moon segments | text moon names: Phylax 5, Vela 7, Bernilius 6, Corvus 5 (incl. museum moon) |
| Zoni ship upgrades | 10 upgrades at 6–35 Zoni | `zoni.csv` + `give_reward()`: 3 repair, 6 Thrustmaster 500, 9 Harmonic Plating, 12 Ship Tether, 15 Kinetic Demolishers, 18 Plasma Torpedoes, 21 Quantum Reflector, 24 Polarity Plating, 27 Proton Cutters, 30 Swarm Rockets, 35 Xulian Overthruster; 40 opens Vorselon 3 | names verified in text |
| Space missions | 16 | §9 | – |
| Clank time puzzles | bonus "bucket of win" segments: GCA 1, GCB 5, GCC 8, GCD 3 | `level.csv` segment names | bypassing a puzzle forfeits its reward (text) |
| Hoverboot races | 2 tracks in the Insomniac Museum (lap race against an Azimuth bot); a Battleplex race script exists but no challenge uses it | museum scripts | no reward found |
| My Blaster Runs Hot | arcade in the Battleplex lobby | `set_arcade_game(..., "MyBlaster")` × 10 | 10,000-point trophy rule: EBOOT |
| Insomniac Museum | post-game: all 40 Zoni → Vorselon 3 → museum moon in SS5 | §3 | also a pre-order "Discovery Package" text |
| Skins / cheats | skins cost gold bolts, cheats cost skill points (Scaleform `skinGB`, `cheatSP`) | values not in data files | skin enum: Furioso, Agorian, Dan, Koro Koro, Azimuth, Nefarious, QfB (captain hat, from a QfB save) + ToD leftovers. Cheat names in text include Big Head Enemies, Big Head Hero, Mirrored Levels, Rainbow Trails, Ratchet the Merciless, Weapons at Max Level |

Per-segment placement (which part of each level, and positions of named pickups) is in `data/tables/collectibles.txt`.

## 11. Validation

| Table | Check | Result |
|---|---|---|
| Gold bolts | `level.csv` sum vs designer total row vs Ratchet Galaxy per level | 40 = 40 = 40, all 17 levels agree |
| Zoni | `level.csv` sum vs script threshold vs `zoni.csv` vs Ratchet Galaxy per level | 40 = 40 = 40 = 40, all 14 levels agree |
| RYNO plans | `level.csv` sum vs `global_ryno.lua` threshold vs Ratchet Galaxy | 10 = 10; RG 11 (one Molonoth entry is the Constructo mod) |
| Constructo | 27 parts − 6 starting vs `level.csv` vs designer debug list | 21 = 21 = 21 (two per-level disagreements, §5) |
| Battleplex rewards | arena rewards vs the Battleplex row of `level.csv` | Zoni 4 = 4, gold bolts 2 = 2, plans 2 = 2, parts 4 = 4 |
| Skill points | CSV unique IDs vs Ratchet Galaxy list | 46 = 46 |
| Names | weapon, upgrade and Omega names, ship upgrades, armour names in the US text | 58 / 58 weapon names; 10 / 10 ship upgrade names |
| Moby decode | TUID join between `gp_prius.dat` and `instances.lua` | 23,385 / 23,385 named, 22 / 22 levels |
| Shipped logic | `.lc` present for each level `.lua`; spot strings in bytecode | 605 / 605; 2 / 2 |
| Sector names | moon counts in the text vs moon segments | Phylax 5, Vela 7, Bernilius 6 match SS1, SS2, SS4 |

Not validated: weapon damage, XP and price numbers (no independent source checked; internally consistent and monotonic), armour name order, difficulty column mapping.

## 12. Not decoded, and EBOOT-only questions

Not decoded: the text-tag hash (CRC-32, FNV-1/1a, djb2 and sdbm tried on two known pairs, none match); global moby class IDs (the `gp_prius` slot is a per-level index, so collectibles are found by instance name); per-instance pvars (which Constructo part each pickup holds); Scaleform ActionScript (only strings read).

**EBOOT-only list** (answered from the 01.20 executable, §13; statuses below):

1. **Answered** (`confirm-code.md` §1): `beat_game_trophy()`: which difficulty trophies it awards; does a Hard clear also give Medium and Casual; is it the current setting or the lowest used; what the two "difficulty change may / will not affect trophies" prompts mean; does a Challenge Mode clear count, and how Glutton for Punishment is checked.
2. **Answered, prompt trigger open** (§2): Difficulty: which `difficulty.csv` column Casual, Medium and Hard use, whether the rating adapts during play, what triggers the "adjust difficulty?" prompt, and what `ultraDifficultyUnlocked` is.
3. **Answered** (§3, §11): Challenge Mode: bolt multiplier size and rules, whether Omega upgrades are Challenge-only, how the ChallengeHP / ChallengeDmg scales apply, what carries over or resets.
4. **Answered** (§4): Bolt trophies: cumulative bolts collected or held at once.
5. **Answered** (§5): Trophies with no script call: Terraklon Assassin, My Blaster 10,000, the four cups, Fastoon Warrior (which level index counts as "level 5"), Zoni Collector, Bolt Collector, The Gunsmith (21 mods or 27 parts), The Samaritan (all 5 sector flags?), Preferred Customer (which vendor rows count: RYNO, Mr. Zurkon, Constructo Bomb?), Thrifty, platinum; the `TI_` enum to confirm the §9 pairing.
6. **Answered except per-skill conditions** (§6): Skill-point table and enum (which of the 46 the EBOOT awards and their conditions); cheat skill-point costs and skin gold-bolt costs.
7. **Partly answered** (§7: entry is data-driven by a placed object; which object is open): Great Clock B, C and D entry triggers (no script `set_level` reaches them).
8. **Answered except the name switch** (§8; the name switch was not traced, data §4 ties it to level 5): Hero level cap (19 rows) and weapon XP per kill; when the level-5 name switch happens.
9. **Answered** (§9): Ship shield levels and HP boosts (`space_set_shield_level` 1 / 11 / 16 vs `HPBase` 100, boosts 10 / 20).

## 13. Executable (01.20)

- File: `source-notes/data/eboot/0120/EBOOT.elf`, decrypted by the owner with RPCS3 from update 01.20 (`EBOOT.BIN` and `PARAM.SFO` beside it). 14,515,488 bytes, SHA-256 `dd304912f85cb9afc344f4a0d4e071d05a08b2af8de216d458b26060417549ad`, ELF64 big-endian Cell PPU. The update replaces only the executable; all data files above are the disc's.
- Findings, addresses and confidence: **`confirm-code.md`**. Tool outputs in `source-notes/data/eboot/0120/` (bindings, constants, disassembly excerpts); tools in `source-notes/tools/eboot/` (sibling readers re-pointed at this file and its single TOC 0xd347b0, plus `bind2`, `tocv`, `poolref`, `statcalls`, `near`, `cfguse`).
- Corrections to this file from the executable: §8 Hard plays as column 10 (9 or 8 only after repeated deaths), Hardcore as column 11, and `ProjectileSpeedFactor` is not read at all; Challenge Mode XP is doubled and the multiplier caps at ×20 (confirm-code §3). §9 the difficulty trophies follow the lowest setting used, and Hardcore counts as Hard. §10 skill points are 46 in the enum (the CSV's `SKILLPOINT_COUNTER_SNIPE` row is not loaded; total 1,040), 37 awarded by the executable and 9 by scripts; skins cost 9 / 16 / 24 / 32 / 40 gold bolts; cheats unlock at skill-point totals 100–1,000; The Gunsmith counts the 21 placed mods.

## 14. Databases (`data/*.json`)

Generated by `source-notes/tools/acit_gen_dbs.cjs <pack>` (2026-12-26), which also writes the `databases` block of `game.json` and `source-notes/data/tables/db_cov.json` (coverage id → card, for the linker). Rerun it once `phases/` is written: step links are only written for step ids that exist (147 were pending at the first run), and `firstSeen` comes from coverage steps, else `source-notes/skeleton-map.txt`. `acit_link_dbs.cjs <pack> [--dry]` adds the "Cards:" lines to steps; `acit_audit.cjs <pack> [--list]` checks numbers and counts. Names and numbers only; every description is our paraphrase or the pack's own coverage text.

| File | Entries | Source |
|---|---|---|
| `weapons.json` | 18 (wrench + 17) | `weapon.csv` levels 1 / 5 / 10 (XP, damage, ammo), `vendor.csv` prices, ammo and Omega prices, `upgrades.csv` level-up stats; ToD half price, Preferred Customer set and CM-only Omega from `confirm-code.md` §3, §5, §12 |
| `constructo-mods.json` | 21 | `custom.csv` stat changes; place notes from `coverage.json` |
| `armour.json` | 4 (Holoflux + 3 bought) | `armor.csv`, `vendor.csv` (§6) |
| `aphelion-upgrades.json` | 10 | `zoni.csv` thresholds (§10); ship HP from `confirm-code.md` §9 |
| `skill-points.json` | 46 (1,040 points) | `skillpoint.csv` values read directly (the table tool drops the first row, OUTTA_TIME), in the executable's enum order (`data/eboot/0120/sp_enum.txt`); conditions from `coverage.json` |
| `hero-levels.json` | 19 | `hero.csv` (§7) |
| `unlocks.json` | 15 (8 skins, 7 cheats) | skin costs and cheat thresholds from `confirm-code.md` §6 |

- **Names.** `acit_tables.json` still carries the pre-C6 names on four rows (ELECTROBALL, TURRET, FANBOY, CHRONOFLUX); the generator re-points them as in §4 and checks every name against `coverage.json` and the US text banks (all found).
- **Pairings made by slot and kind, not by text tag** (tags are hashed): part id → mod name for the 21 mods (for example `BOMB_EFFECT_LAVA` = Toxic Upgrade, `SHOTGUN_STOCK_WIDE` / `NARROW` = Double / Choke Barrel, by elimination); internal skill-point id → display name (all 46 agree on points and counts with the written list). Armour name order is the written sources' (§6).
- **Head Like a Rock:** the in-game description says 100 crates; `skillpoint.csv` holds 25. The card says to aim for 100.
- Not in the databases: the 6 one-option cheat unlocks at 175–925 skill points (concept art, names not settled), the Aphelion's 3-Zoni repair, enemy stats (`enemy.csv`, no route need yet).
