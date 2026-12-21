# Game data — Grim Dawn (Steam) + Grimarillion v98

Written 2026-12-20. Owner's own install, read on the owner's PC. Dumps, extracted text and scripts stay in `source-notes/data/` (git-ignored); tools in `source-notes/tools/`. This file records what was read, how it was checked and the findings that other research files should take their numbers from.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Install | `D:\SteamLibrary\steamapps\common\Grim Dawn` | appmanifest_219990.acf |
| Steam build | 26655545 (TargetBuildID equal, so fully updated) | appmanifest |
| Game version | **v1.3.1.2** | version string in `x64/Engine.dll`; three 1.3.1.2 changes confirmed in the data (§3, V1) |
| DLC installed | base, GDX1 (Ashes of Malmouth), GDX2 (Forgotten Gods), GDX3 (Fangs of Asterkarn), Crucible (`mods/survivalmode`, `survivalmode1-3`) | install folders |
| Grimarillion | **v98**, Nexus mod 79, file uploaded 2026-11-17 (archive name `Grimarillion 79 v98 2026-11-17T18-34Z …7z`); `grimarillion.arz` dated 2026-11-14 | archive listing |

The intake's "1.3.2.0" mention is not what's installed: the owner plays 1.3.1.2. Grimarillion v98 states it follows 1.3.1.2 (intake/mods.md, Nexus note), so the mod and the game match.

### File hashes (SHA-256, size in bytes)

| File | SHA-256 | Size |
|---|---|---|
| database/database.arz | 5e6c9b590cabea1de5644fdc06f83a4da34832de958bc4a543d5112d447412e4 | 58530120 |
| gdx1/database/GDX1.arz | fea4c6a75ea10e1d4d7bf072392684d1163ab8a3034769581d15415e70196e9c | 42408746 |
| gdx2/database/GDX2.arz | 426326c6272420e8529722c9f7e3c20f0a1127aa9ae252e6bb5b8a17660a9fbb | 33125463 |
| gdx3/database/GDX3.arz | b9fce71fde8bde7f56d1ef0815b2772cc820b9e3671b3e74f83b831416382fbe | 49596871 |
| mods/survivalmode/database/SurvivalMode.arz | 1e24ecac831ff2b86ac79afa8059458d83960a449ea890f3f9dabc95be88eec4 | 7056091 |
| mods/grimarillion/database/grimarillion.arz | 96f743c80edfe8848fdd03f19745bd2c9518b838fbaeaeefb9dc5d8bdc08b4c9 | 78460432 |
| x64/Engine.dll | b0881e4e2f7bc689871cca2310adb589b35731972412561fe59d05b1cf20b63c | 4486656 |
| x64/Game.dll | 4e259d4f44d11b25086a975881f2a02c16b76c079a4cb3a3496b69b3bc7aa6f3 | 11383296 |
| Grimarillion v98 .7z (download) | 022479decdff6a4ecf7ae191b29b7e19193dfacff2f9a33b6a5eb8450165225b | 1827287994 |

A later Steam patch or Grimarillion update changes these hashes: re-extract and re-run the checks below (Rebuild).

## 2. Tools and method

- **ArchiveTool.exe** (ships with the game): `ArchiveTool.exe <file>.arz -database <out>` writes one `.dbr` text record per database entry; `ArchiveTool.exe <file>.arc -extract <out>` unpacks resource archives (text tags, quests, scripts).
- ArchiveTool writes `world001.map` (2.58 GB unpacked) as an empty file. `source-notes/tools/arc.py` reads the `.arc` v3 table of contents and LZ4-decompresses parts in pure Python; only the map's first 40 parts (its level list) are read.
- `source-notes/tools/gd.py` merges layers the way the game loads them: base → GDX1 → GDX2 → GDX3 (vanilla setup), then the mod's `.arz` on top (Grimarillion setup). Text tags layer the same way. Commands: `summary`, `rec`, `grep`, `tag`; `diff()` compares a record across setups.
- `source-notes/tools/tables.py` writes the tables in §3 to `source-notes/data/tables/{vanilla,grim}/*.json`; `buildcheck.py` checks named skills and items against both setups.
- Grimarillion diff normalisation: the mod's tools write every zero field out explicitly, so a raw comparison flags 4,363 records. Treating missing, `0` and empty as equal leaves **4,217 records with real value changes** (`source-notes/data/grim-real-diff.json`).

### Rebuild

1. Extract each `.arz` above into `source-notes/data/db-{base,gdx1,gdx2,gdx3,sm,sm1,grimarillion}` with `-database`.
2. Extract `Text_EN.arc` (base, gdx1-3, survivalmode) and `mods/grimarillion/resources/text_en.arc` into `text-*`; copy `mods/grimarillion/resources/text_en/grimarillion/*.txt` into `text-grimarillion-loose`.
3. Extract `Scripts.arc` and `Quests.arc` (base, gdx1-3, grimarillion) into `scripts-*` and `quests-*`.
4. `py -I gd.py summary`, then `py -I tables.py`. Record counts below must match, or the build changed.
5. `py -I gen_dbs.py` regenerates the pack's `data/*.json` (skills, devotions, factions, items); `py -I audit.py` re-runs the data audit (counts in `research/audit.md`).

## 3. Tables and validation

| Table | Vanilla | Grimarillion | Validation |
|---|---|---|---|
| Records (merged) | 83,214 (base 34,180; GDX1 18,451; GDX2 16,456; GDX3 25,252) | +62,951 new, 4,478 vanilla paths overridden, 4,217 really changed | Counts from the extractor log; no parse failures |
| Masteries and skills (`masteries.json`) | 10 masteries | 42 (the 10 vanilla plus 32 mod masteries) | V2 |
| Devotion constellations (`devotions.json`) | 110 records, 105 names (Crossroads ×5), 559 stars | same 105 names; 66 constellation skill records changed only in template lists / weapon flags | V3 |
| Item sets (`itemsets.json`) | 196 | 288 | V1 |
| Blueprints (`blueprints.json`) | 984 | 1,533 | V4 |
| Factions (`factions.json`) | 29 faction slots | 31 (adds Lanternkin and Winterkin, both hidden and no-reputation) | V5 |
| Bosses, heroes, quest monsters with resistances (`monsters.json`) | 1,656 (48 Boss, 409 Quest, 1,199 Hero) | 1,707 | **not yet validated** (lead) |
| Achievements (`achievements.json`, from text tags) | 236 descriptions (base 72, GDX1 50, GDX2 55, GDX3 59), 14 Hardcore-only | n/a | V6 |
| Faction vendor stock | not decoded yet | | next task |

Validation checks:

- **V1 (items, patch)**: the 1.3.1.2 playtest changelog as summarised in a reply on the build thread (post #16, 2026-10-21) says Ghol's Malice set gives pets 25% health, and Ghol's Mark gives Blight Fiend and Briarthorn poison 150 over 5 s plus 100 acid on Briarthorn. The decoded records match all three: `itemset_d212_petbonus` life modifier 25; `modifier_medal_d213_blightfiend` slow poison 150 / 5 s; `modifier_medal_d213_briarthorn` poison 100 plus 150 / 5 s. Sample 3 of 3. It confirms the decoder, the tag resolver and that the install carries 1.3.1.2.
- **V2 (masteries)**: the 10 vanilla mastery names match the official list including Berserker as the 10th (intake/game.md S2). The 32 Grimarillion masteries match the mod's documented bundle (Diablo 3 classes, Zenith, Grim Quest, Priest, D-classes; intake/mods.md G1). Skill records named in the Ritualist guide resolve to the expected masteries (Blight Fiend, Raise Skeletons, Bone Harvest, Ill Omen, Spectral Wrath: Necromancer; Wendigo Totem: Shaman).
- **V3 (devotions)**: names include every constellation the build thread and replies name (Bysmiel's Bonds, Mogdrogen, Manticore, Wendigo, Ishtak, Tree of Life). Shrine count is a map placement, not a record, so the 65-shrine achievement (GDX332) can't be checked here. Devotion point cap not read yet (to do with systems.md).
- **V4 (blueprints)**: the Vitriolic Gallstone component blueprint the build guide says is NPC-crafted exists (`craft_component_base_vitriolicgallstone`). Sample 1; enough to trust the table's paths, not its completeness.
- **V5 (factions)**: faction names resolve to the known factions (Homestead, Rovers, Barrowholm, Malmouth Resistance, Cult of Bysmiel/Dreeg/Solael, Kurn, …). The Hranaak faction named by achievement GDX327 doesn't appear under that name in the faction-name tags; to resolve with systems.md.
- **V6 (achievements)**: the base set has 72, matching the Steam stats page headline (72 base). DLC tags total 164 against the 162 the Steam page showed. Four Burning Depths entries (GDX356-359) have an empty boss name in the tags. Reconcile against the full Steam list (open: read it in the browser).

## 4. What Grimarillion v98 changes (data findings)

Real value changes by area (top): enemies 1,942 (1,894 gain a Grimarillion death hook; 344 lose a vanilla monster-infrequent loot slot. In the one case checked, an Aetherial horror shield's loot table is now referenced only by Grimarillion's own wave-spawn creatures; whether it still drops in the campaign is unchecked), area spawn proxies about 800, enchants 166, caravan/inventor/transmuter/vendor UI about 340, Shaman 87, Nightblade 79, devotion skills 66, loot tables 70, Inquisitor 31.

- **Shattered Realm: kept, with additions.** All 15 rule sets keep every vanilla floor. Sets 12-15 add one special floor; every set allows 14 more items (Grimarillion and Diablo 3 items); the nemesis boss pool adds Diablo 3 bosses. All 495 floor regions the rule sets reference are in Grimarillion's world map (the same 6 are absent in vanilla's map too). Grimarillion's Shattered Realm script adds two opt-in toggles (Boss Rush, Lootable), off by default. Conclusion: the 2023 forum guess that Grimarillion removes Shattered Realm chunks doesn't hold for v98.
- **Drang'Gal Fortress is missing.** Grimarillion's `world001.map` level list lacks 16 vanilla levels: the 13 `roguelike/rl_dranghoul_*` levels (Fangs of Asterkarn's roguelike dungeon: Ch'thuul Encampment, Drang'Gal Staging Grounds, Drang'Gal Fortress) and 3 frozen underground levels (`ug_frozenbasement_01`, `ug_frozenwaterfall_01/02`). The quest scripts still load, so the gate may exist with nothing behind it. Affected achievements: GDX350 (Slaughter Pit), GDX351-353 (Kollchok: Normal, Ultimate, Ascendant); GDX354 is Hardcore and already excluded. Which content the 3 frozen levels belong to is still unknown. **To confirm in play**; the owner's decision is needed on how to cover these (vanilla character, or accept the gap).
- **Burning Depths** (the other Fangs roguelike, achievements GDX355-358): its levels aren't in the removed list. Present.
- **Ritualist skills**: Necromancer has 2 changed records: Bone Harvest loses about 36-38% of its vitality damage, gains some pierce, and has slightly lower weapon damage; Ill Omen's change is an animation name only. Blight Fiend, Raise Skeletons and their pet records, Spectral Wrath and Wendigo Totem are unchanged. Shaman's 87 changes are Savagery, Savage Strike, passive weapon flags and Storm Totem (its item modifiers are removed and its pet nerfed); none touch the build's named skills.
- **Ritualist items**: Ghol's Malice set, Ghol's Mark, Ghol's Mantle, Black Hand of Sanar'Siin (all three versions), Blightstone Invoker, Scorpius Pummeler (6 variants), Rylok medals, Vitriolic Gallstone, Bysmiel's Bonds: all exist and are unchanged, except that the Vitriolic Gallstone component also fits spears and staves. Riftwarped Legwraps didn't resolve by name (name likely differs; check against the GrimTools build).
- **Item sets re-pointed**: 6 vanilla set records change; e.g. `itemset_d005/b` swaps a Berserker Onslaught bonus to the Blood Knight's Rive. Check every set a build uses.
- **Player record**: skill and devotion refund costs are set to 0 (respecs appear free: confirm in play), start gold 500, Grimmest spawn hook added, 32 extra skill trees.
- **Factions**: two hidden no-reputation factions added; no new reputation grind.
- **Engine record**: closer minimum camera zoom, larger inventory bag dimensions.
- **Quests**: Grimarillion ships 4 quest files (3 bounties, the Act 6 "The Emissary" main quest) and overrides 13 vanilla scripts (boss and nemesis scripts, three quest scripts, the Shattered Realm core, the loaders). Only two were read in full: the Shattered Realm core (above) and "A Forgotten Evil", which gains one Ultimate-only branch that hands out a secret belt (part of the mod's Grim Armory quest chain). The other 11 are still to diff.

## 5. Fangs of Asterkarn entry (from scripts and quest files)

- `areaHIntroQuests.GDX3EntranceTrigger` grants the breadcrumb quest "Trouble in Asterkarn" once the Act 4 main quest "A Forgotten Evil" (`GDAreaD/MQ_True_Threat`) is **in progress or complete**. No level check.
- The breadcrumb sends the player to Scout Avins in Fort Ikon; his quest "The Asterkarn Incident" goes northwest from Fort Ikon into the Frostveil Highlands (slay Garmir the Lost, speak to the scouts, then Ulfgarn). This confirms the single web source (intake/game.md S6).
- Grimarillion doesn't override these scripts or quests.

## 6. Faction vendors (decoded 2026-12-20)

Script: `source-notes/tools/vendors.py` → `tables/{vanilla,grim}/vendors.json`.

- How stock works: a faction quartermaster (`merchantType=Faction`) points to a market record with one stock table per reputation tier (Friendly, Respected, Honored, Revered). Each tier's stock is a **fixed list** (`marketStaticItems`), not random, so what a vendor sells at a tier is exact. Markets restock every 15-30 minutes.
- 15 faction markets in both setups (vanilla 1,113 stock entries, Grimarillion 1,126). Outcasts have only Honored and Revered stock.
- Grimarillion changes stock in only 7 places, all additions, nothing removed:
  - Devil's Crossing, Friendly: Tonic of Clarity (devotion reset, 12,000), Tonic of Reshaping (attribute reset, 12,000), Potion of Clarity (+100% XP for 1 hour, 50,000), Potion of Obscurity (-100% XP for 1 hour, 50,000), Champion's Merit (unlocks Elite, 70,000), Savior's Merit (unlocks Ultimate, 125,000), Infernus' Furnace (a note).
  - Black Legion, Bysmiel, Dreeg, Malmouth, Solael, Honored: Mysterious Card (224,000). Outcasts, Honored: Infernus' Furnace.
  - The Card and the Furnace now only point to two Grimarillion crafters in the Personal Hideout by the Devil's Crossing riftgate: Inusat (turns augury cards into items) and Infernus (turns a legendary's granted skill into a skill rune).
- Ritualist purchases (same in both setups): Ravager's Eye (Barrowholm vendors, Revered), Kurn Roc Eye (Kurn, Revered), Ateph's Will (Bysmiel, Revered), Dreeg's Veilward (Dreeg, Revered), Sylvarria's Essence (Coven of Ugdenbog, Revered), Emblem of the Leaping Mantis (Bysmiel, Friendly); blueprints Mark of Mogdrogen (Rovers, Respected) and Silvercore Bolts (Devil's Crossing, Respected). Rune of the Dark Progenitor, Scaled Hide, Sacred Plating and Eldritch Mirror are not sold by faction vendors.
- Not yet decoded: reputation thresholds per tier and what grants reputation (writs, bounties, kills); generic (non-faction) merchants' random tables.

## 7. Not decoded / not checked yet

- Faction reputation thresholds (**settled 2026-12-21**: `gamefactions.dbr`, systems.md §2).
- Quest rewards of skill and attribute points (**settled 2026-12-21**, S001 GrimTools checklist "Important Quests", built from the game files): levels give 237 skill points (`playerlevels.dbr`: 3 a level to 50, 2 to 90, 1 to 100) and 99 attribute points; quests give the other 13 and 10. Normal and Elite each: Kasparov's Experiment (1 skill), A Merciful End (1 attribute), The Hidden Path (1 attribute at the third shrine, 1 skill from the Keeper). Ultimate: the same four, plus The Other You (AoM, 1 skill); The Messenger (1 attribute), Tomb of the Eldritch Sun (1 skill), and the three Shattered Realm checkpoint quests Entering (1 skill), Exploring (1 skill), Conquering (1 skill + 1 attribute) (FG); Ritual of Cleansing (1 attribute), Cleanse the Land (1 attribute), Dirge of Night (1 skill), The Dread (1 skill) (FoA). Totals: skill 2 + 2 + 9 = 13, attribute 2 + 2 + 6 = 10, matching GrimTools' 250 and 109. Whether Grimarillion changes any of these quests isn't checked; it overrides three quest scripts (above).
- Monster resistance table validation (one plausible spot value: Ravager of Flesh 85% to everything; needs an independent check).
- Loot-table sources of monster infrequents under Grimarillion (it moves some): run per item when writing build notes.
- Quest files are binary (`QST2`); only strings were read. Map contents beyond the level list weren't parsed.
- Grimarillion's own changelog: **read 2026-12-21**, §8.

## 8. Grimarillion v98 changelog and Grimmest (read 2026-12-21)

Source G001: the Crate release thread (forums.crateentertainment.com/t/46587), read in the built-in browser: post #1 (description, edited for v98), post #4404 (v98 changelog, 2026-11-14), #4408 (database re-upload, 2026-11-14), #4420 (Nexus upload, 2026-11-17) and the last posts to #4434 (2026-12-04). The Nexus page (mods/79) has no changelog and points to the thread. The owner's Nexus copy (installed 2026-12-20) postdates the re-upload.

- **Grimmest follows Veteran.** On Normal difficulty, the game's Normal setting is Grimarillion's "Grimmer" and Veteran is "Grimmest" (post #1). Grimmest's early areas before Devil's Crossing are level-capped so a new character can cope. The separate "Ungrim" download was dropped in older versions; there's no other off switch. So max difficulty (Veteran) means full Grimmest spawns, and the build author's vanilla SR/Crucible results may overstate the build here (build notes).
- **v98 changes** (post #4404), in brief:
  - pets' resistance bonuses were removed from many Grim Quest items, sets, affixes and pet skills, to follow vanilla's pet-resistance rework (for example, Medusa's Sash lost its pet chaos and cold resistance; our data is v98, so the build-notes comparison already uses the new values);
  - all Diablo 3 affixes were removed to fix conflicts with Fangs of Asterkarn;
  - several outdated devotion skills were updated;
  - the engine file gained vanilla's pet resistance cap;
  - Halloween content: the Lanternkin, drawn out by pumpkin soup in the Hideout (a strong "pumpkin boss" per #4422);
  - Eternal (the Crucible-like mode): the Dread no longer breaks it, and drops fewer souls;
  - Grim Armory scripts: fixed a quest skip from abomination enemies and a Noktukari quest that wouldn't finish.
  - Nothing in the list touches vanilla Necromancer or Shaman skills.
- **Known v98 bugs reported after release** (posts #4421-4434, none answered with a fix yet): the Eternal rift's Reaper of Rot can't be hit, and its "upper gods" quest can't complete; the Tempest class's Dust Devil makes enemies briefly invincible; Titan Slam works only dual-wielding; Upheaval can't be bound to devotions; Nature's Kodama needs a point in its second node. None of these affect the Ritualist.
