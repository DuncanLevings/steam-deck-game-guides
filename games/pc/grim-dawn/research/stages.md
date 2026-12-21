# Stages — Grim Dawn (base + Ashes of Malmouth + Forgotten Gods + Fangs of Asterkarn), 1.3.1.2

Status: **draft, two sources compared for the base game, AoM and FG; FoA has two walkthroughs for 26 of its 48 rows** (2026-12-21). Enemy levels added for every act from S001's map data (2026-12-21). FoA single-source rows and conflicts checked against the game's quest journals (2026-12-21): 2 conflicts settled, Legacy of War's first giver and a few names, places and the FoA secret-quest question remain.

## How this file was built

- **First walkthrough, W001** (Japanese community wiki, quest pages for every act, captured in `source-notes/raw/W001-*`): read in full, act by act, by four parallel readers, which wrote the act sections below in original English with file:line evidence. Evidence abbreviations are defined at the top of each act group.
- **Act numbering.** This file follows W001: Acts 1-6 are the base game (1-4) and Ashes of Malmouth (5-6), **Act 7 is Forgotten Gods and Act 8 is Fangs of Asterkarn**. GrimTools (S001) numbers them the other way round (its Act 7 = FoA, Act 8 = FG). Each act heading gives both.
- **Shrines and one-shot chests** in the area tables come from S001 (GrimTools checklist, built from the game files), not from W001.
- **Names.** Quest names are the English ones the game uses. Most NPC names appear in W001 only in katakana and are kept that way until W002 or the game text supplies the English.
- **Spot checks.** Choice claims ST-3 (Allies Among the Ashes: one pick per difficulty, reputation reset), ST-7 (cult choice: permanent per difficulty) and ST-6 (The Bloodsworn Damned: helping adds an FG side quest) were read against the cited raw lines and match.

## Cross-checks (2026-12-21)

### Against the game's own quest files (D001)

The game's 475 quest files (`.qst`, all four layers) were read for their quest titles (`source-notes/data/qst-titles.json`): 233 are bounties, 221 are story, side, faction or secret quests.
- 246 of the 262 quest names in the act sections match a title in the game files exactly.
- Resolved names: the FoA quest W001 gives only in Japanese (ST-8-21) is **A Dreadful Encounter**; ST-6-07 "Sister Love" is **A Sister's Love**.
- **Quests in the game files that W001 doesn't list**, to settle in the next pass:
  - **A Pledge to Cairn**, one for Order of Death's Vigil and one for Kymon's Chosen (`sq_necros06_apledgetocairn`, `sq_zealots06_apledgetocairn`), Act 3 faction lines.
  - **Log In** (`sq_logs`, FoA).
  - **Drang'Gal Fortress** and **Issuing a Challenge** (`sq_kurn_04_dranggalfortress`, `sq_dranghouldrum`, FoA). Grimarillion lacks Drang'Gal Fortress (data.md), so these matter only for the vanilla setup.
  - **Horns of Corruption** (`testquest_killmammoth`, FoA): the file name marks it as a test quest; probably unused.
- Remaining mismatches are wording differences (e.g. "Pride of Jagged Waste" in the game file vs "Pride of the Jagged Waste" in W001 and W002) or grouping rows (e.g. ST-7-30 groups the four Shattered Realm quests).

### Against W002 (Fandom quest index)

`source-notes/raw/W002-fandom-quests-index.md` lists quests by act and location for the base game, AoM and FG. Every quest on it appears in the act sections below except grouping differences (the four Shattered Realm quests, The Hidden Path and the three secret quests are covered as their own sections) and one open item: W002 lists **Witch Gods** among FG's Korvan Basin side quests, but the game file named `sq_witchgods.qst` is The Hidden Path (base game). Whether W002's entry is a separate FG quest or a misfiled Hidden Path isn't settled. **W002 has no Fangs of Asterkarn section**, so FoA's second source has to be the game's quest files (above) plus the FoA-only sites listed in source-manifest.md.

**W002 quest pages, second-source pass (2026-12-21).** All 185 quest pages linked from W002's quest index were read in the built-in browser, one page load at a time, keeping the info-box fields (giver, location, type, prerequisites, unlocks, rewards): `source-notes/raw/W002-fandom-quest-infoboxes.md`. Compared with the act sections by script and by hand:
- **Agree:** every skill and attribute point (Kasparov's Experiment, The Hidden Path, A Merciful End, The Other You, Tomb of the Eldritch Sun, the three Shattered Realm quests), all four inventory bags (And Not a Drop to Drink, Clearing the Way, Culling the Swarm, Precious Resources), the main-quest chain order in Acts 1-6 and FG, and every branching choice the act sections list.
- **Reputation gates W001 left blank, now from W002:** The Seamstress (Friendly, Devil's Crossing), The Origin of the Slith (Honored, Devil's Crossing), A Royal Remedy (Friendly, Rovers), Rhowari Legacy (Honored, Rovers), Lost Armaments (Friendly, Black Legion), Service Beyond Death (Respected, Death's Vigil), Braving the Void (Respected, Kymon's Chosen), Kymon's Secret (Honored, Kymon's Chosen: confirms the W001 comment), Black Heart of the Void (Respected, Outcast), The Other You (Honored, Coven). The Final Seal, Legion Retribution, Rise of the Insurgence, The Future is Madness and The Word of Rahn: Honored in both.
- **Rewards W001 left blank, now from W002:** Braving the Void gives an epic item; Kymon's Secret and Legion Retribution give items; Making a Deal gives two rare partial components; Reaping What You Sow gives a random epic accessory.
- **Rhowari Legacy's "Devotion Point"** (W002) is the cleansing of Mogdrogen's Shrine in Asterkarn Valley. S001 counts that shrine among Normal's 55 devotion shrines, so it is not an extra point. It does mean **all 55 shrines need Rhowari Legacy finished, which needs Honored with the Rovers**.
- **Quests W001 doesn't give a row:** In Service of Bysmiel, In Service of Dreeg and In Service of Solael (W002 and the game files: the first quest of each FG faction arc); A Pledge to Cairn (W002 lists it as what Kymon's Secret unlocks; game files have one per Act 3 faction).
- **Single-source, still to settle:** the And Not a Drop to Drink bag is "Normal only" in W001; W002 doesn't say. The Tomb of the Eldritch Sun skill point is Ultimate only in W001 and S001; W002 doesn't say (no conflict).
- **Witch Gods** has no quest page linked from W002; still open.
- **NPC names:** W002 gives the English giver names for every quest above. They replace W001's katakana when the route is written.

**Fangs of Asterkarn second source.** W002 has no FoA quest pages. Quest existence and names for FoA are confirmed by the game's quest files (above: every FoA quest W001 lists has a file, plus Log In, the two Drang'Gal quests and a test quest W001 doesn't list). **FoA second walkthrough, W003 (Namu wiki, Korean, 2026-12-21).** Namu's quest page has a Fangs of Asterkarn section covering the 8 main quests, 26 side quests and the Noctukari faction, with giver, objective, Kurn reputation and the key facts per quest (`source-notes/raw/W003-namuwiki-foa-quests.md`). Compared with the Act 8 rows:
- **Agree** on giver, objective, location and choice outcomes for all main quests (ST-8-01 … 09, 11, 12) and for ST-8-13 … 17, 20, 23, 24, 26 … 35, 41 … 43, 46 and 47, including the Ritual of Cleansing ingredients and their locations, the Restless Dead options, the Black Lodge riddle rule, the A Chilling End reputation swing (+100 or -250) and the Thieving Grobles? ledger choice.
- **W003 adds:** Kurn reputation for every quest it covers; Old Wounds needs Kurn Friendly and lists its four relic locations; Old Alliances needs a higher Kurn tier (the Korean tier word isn't certain) and how to make the Magma Orb that melts the ice; Edge of Sanity's kill option gives 3 Blood of Ch'thon; the Great White Wolf's optional fight gives a +1 all skills item; Noctukari reputation comes only from three kinds of repeatable quest (200 kills +375, a full key dungeon +1500, 8 bosses +750).
- **Conflicts, checked against the game's quest journal text (D001, 2026-12-21):**
  - **Blood Rage (ST-8-25): settled.** No NPC gives it. It starts at a ruined Kurn lodge in Freyoll Valley, north of Kurnhold: either you find the boy first (then deal with his father Dagmar), or Dagmar attacks, you kill him and then search the lodge for survivors. Either way the boy Luklin goes to his aunt Rangerel in Kurnhold, where you turn it in. W001 and W003 each describe one of the two openings.
  - **Legacy of War (ST-8-48): narrowed.** The journal sends you to Thane Vilgar outside Bloodbound Bastion, north of the Ruins of Utak Kunar; you kill lieutenants Vok Bloodspill and Jaha Rhinhorn, then Warlord Gradda Ironeye, and report to Vilgar there. Rewards point to accessory loot tables. Who first offers it isn't in the journal (the file swaps an "initial NPC"), so W003's Chieftain Igra stays possible. To be confirmed while playing.
  - **Chillborn Curse (ST-8-28): settled, the choices differ.** Maldurf (cabin, south Freyoll Valley) → Lenoryth (Kurnhold) → her grandmother Kryn (east edge of Kurnhold), who offers two branches. Lift: fulminated wood from a lightning-struck tree on the east edge of the Frostveil Highlands, into Maldurf's hearth, then speak to him; this branch's reward record is Frozen Aster. Empower: Dire Hemlock Berries from a red-berry bush by the Voldur River north of Kurnhold, into the hearth; this branch's reward record is Ashes of Awakening. W003's counts (2 each) aren't in the file.
- **Single-source rows, checked against the game's quest journal text (D001, 2026-12-21).** The journals give objectives, places and reward records, but not who hands the quest out unless the text names them. All agree with W001 except the name spellings and two places noted:
  - **ST-8-18 A Different Hunger:** agrees. Two journal versions exist (you have or haven't met Scorv in Ugdenbog), which matches W001's condition. Kill Manged Bristlehorns in the Dread Wastes (west of Ulo's Springs) for 8 Tainted Meat and take it to Chieftain Scorv at **Ravager's Redoubt** (W001 wrote "Ravager's Redoubt"). The file references a Wendigo Spirit crafting material, probably the reward.
  - **ST-8-19 Spirit of Vengeance:** agrees. Elder **Noktukari** sends you to kill Scorv at Ravager's Redoubt and bring back the Echo of Ravager; reward record Ashes of Awakening. Needs Noktukari's trust flag.
  - **ST-8-21 A Dreadful Encounter:** agrees on the objective (use the Remnant of the Dread in Devil's Crossing to stop the Dread entering Cairn). "Ascendant mode only" stays W001-only.
  - **ST-8-22 The Dread:** agrees (after beating the Dread, find someone in Kurnhold who knows of it); reward record Ashes of Awakening. Elder Thorbjorn's name stays W001-only; the skill point is S001.
  - **ST-8-36 Heights of the Aurora:** agrees (the corrupted horn from Beronath; search the Aurora Peaks for a ritual site). The exact spot and recipes stay W001-only.
  - **ST-8-37 A Broken Blade:** agrees (broken blade in a forgotten burial in the Frostveil Highlands; show it to someone in the highlands, who is Skald Atolka by the next quest).
  - **ST-8-38 Reforged in Hellfire:** agrees. The two obsidian pieces come from the masters of the two chthonic tears in the Dread Wastes, **Grul'Thunn** and **Rinn'Valgoth** (W001's katakana names); reforge at the Purifying Altar in the northern Dread Wastes with Tainted Meat as fuel; deliver to Atolka at the wayfinder camp on the edge of the Dread Wastes. Needs the High Chieftain's blessing for Dread Wastes entry. Reward record Ashes of Awakening.
  - **ST-8-39 It Takes Guts:** agrees (Drak Kamur at Pilgrim's Rest; Obsidian Swordsman; return the **Profaned Effigy** to Atolka at Pilgrim's Rest). Reward records: the Obsidian Swordsman armour loot table, a two-handed sword and a greater soul material.
  - **ST-8-40 Battlefield Spoils:** agrees (Erulian seal at an old battlefield northwest of Fort Ikon, 4 seal parts, the Abandoned Stash outside Fort Ikon).
  - **ST-8-44 Toil and Trouble:** agrees, with two corrections: the brewer is **Akathon**, and the quest sits under Coven of Ugdenbog in the journal, so it's done in Ugdenbog (an AoM area) even though FoA added it. Ugdenbloom from the swamp, Sylvarrian Resin from Sylvarria's core in a hard-to-spot cavern in central Ugdenbog; reward a potion modifier blueprint and potion crafting at the coven.
  - **ST-8-45 The Last of the Elder Ones:** Herb-Tender **Nadala** says the last elder hides in a cave behind a waterfall south of Ulo's Springs (Elderveil). W001's route there (a hidden cliff path west of the Guardian's Sorrow rift) isn't in the file; not a conflict, but the path stays W001-only.
  - **ST-8-49 secret quests:** no FoA secret quest appears in W001, W003 or the quest files (the base-game secret quests have no quest files either, so the files can't rule one out). Left for the achievement pass.

### Enemy levels: how they were settled

- **Source:** GrimTools' world map (S001), which is generated from the game files. Each level region carries a [min, max] per difficulty; each named area was matched to the region its map label sits in. Full table: `source-notes/raw/S001-grimtools-map-area-levels.md`.
- **Not from the decoded files directly:** `world001.map`'s level list holds only positions and rift links, and the per-level blocks hold placed objects; the region levels sit elsewhere in the 2.6 GB map and weren't decoded within budget. The proxy files `limit_area001-008.dbr` turn out to be unused in 1.3.1.2 (only `limit_area000` is referenced), so they don't set area levels.
- **Cross-check against W002 area pages:** Normal minimum matches in all 5 checked (Burrwitch Outskirts, Arkovian Foothills, Ugdenbog, Korvan Plateau, Devil's Aquifer). Two of those pages match on every floor. The other three show much higher Elite/Ultimate ranges that match the old, now-unused proxy limits, so they're outdated.
- **Notable:** Forgotten Gods areas start at Normal 15-24, so the expansion is open to an Act 2 character; Fangs of Asterkarn starts at Normal 36 (Frostveil Highlands).
- **Still open:** 13 area labels fall outside every region (marked "no value"), and Grimarillion's own world map may change ranges.

### Not yet in this file

- **Bounties** (233 quest files, per faction): not listed here; they belong with factions in systems.md.
- **Grimarillion differences**: three overridden quest scripts and its four quest files (data.md); not merged into the acts yet.


---

# Act group a12: W001 Act 1, Act 2 and The Hidden Path (secret quest)

Pack: Grim Dawn 1.3.1.2. Evidence abbreviations (all under `source-notes/raw/`):
- A1 = `W001-wikiwikijp-quests-act1.md`, A2 = `W001-wikiwikijp-quests-act2.md`, HP = `W001-wikiwikijp-quests-the-hidden-path.md`
- SN / SU = `S001-grimtools-shrines-normal.md` / `-ultimate.md`; CH = `S001-grimtools-oneshot-chests-normal.md`; SQ = `S001-grimtools-quests.md`
- MAP = `W001-wikiwikijp-quests-mapname.md` (area and boss names only, used for EN names)
- NPC names: the pages give most of them in katakana only. They are kept in katakana here (no EN name stated); EN names appear where a page or MAP supplies them.
- S001 files are single-line-per-act, so S001 evidence is by act line (line 3 = Act 1, line 4 = Act 2 in all four S001 files; SQ: lines 4-7 = Normal/Elite list, lines 9-22 = Ultimate list).
- Elite shrine list is not captured; SU header (line 2) says Elite = Ultimate list minus 8 Ultimate-only shrines (from Acts 1-8; in Acts 1-2 only The Hidden Path) and otherwise the same costs except Tomb of the Damned (Act 4). So Elite costs below are inferred from that header. Elite/Ultimate chest pages are not saved (CH line 2): Ultimate has 1 more chest overall, location not stated.

---

## W001 Act 1 — Devil's Crossing and Burrwitch (GrimTools Act 1; base game, with Hallowed Hill / Hidden Path shrines tagged FG in S001)

**Hub:** Devil's Crossing (the player's base; facilities are unlocked through quests below). **Start:** new game, talk to the quest-marked NPCs (ジャーヴィス, バーボン, ルーク), then enter the Burial Hill hole to the north and kill the Reanimator (A1:43-51). **End:** kill Warden Krieg in his lab under his estate (A1:90-96). That ends Act 1; the story continues west from Devil's Crossing (A1:96) via the west-bridge repair into Act 2 (A2:30-31). With FG installed, an NPC appears at each town hub once the Warden is dead who starts the separate FG Act 7 (W001 numbering); Act 7 can be started any time and swapped with Acts 1-6 freely. A first character is advised to progress it until the FG faction merchant sells medal augment items (A1:97-99).

### Areas in route order
Order from the main-route sentence (A1:87), plus rift-list order (A1:13-32). Optional areas are placed where the page ties them to a route area. "Rift?" = on the page's Act 1 rift list; the marker (※) there means the area has a dynamite-gated region (A1:33-39).

| # | Area (EN) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes (MAP) | Shrines (S001: area; restore cost N / E+U) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Devil's Crossing (incl. Convict's Tunnel, Prison Dungeons, Devil's Aquifer) | Yes (#1) | Waking to Misery given (ジャーヴィス) and turned in (バーボン); Welcome to Devil's Crossing; Helping Out (バーボン) (A1:43-61, 65-71) | Spirit Guide (サディナ), Kasparov's Experiment (カスパロフ), And Not a Drop to Drink (バルナバス), Something for Nothing / Flesh and Iron (ハーモンド, stands just outside the entrance), Inventor's Apprentice (カスパロフ), Sister's Gift (シビル), faction quests (all Devil's Crossing reputation) (A1:65-83, 101-106, 114-117, 153-157, 173-204) | Viloth, the Corruptor (Devil's Aquifer) | Devil's Aquifer: Aether Crystal / Aether Shard (SN:3, SU:3) | none listed | Not talking to バーボン is allowed; see Choices (A1:52-61). Facilities unlock via quests: skill reroll (Spirit Guide), cooking (Ironclad Chef), blacksmith (Two Blacksmiths), inventor (Inventor's Apprentice, Dangerous Curiosity), Seamstress decor |
| 2 | Burial Hill / The Burial Cave | Not listed | Kill the Reanimator in the cave (Waking to Misery); also source of Aether Crystals for Kasparov's Experiment (A1:43-45, 78-79) | none beyond the above | Kyzogg the Reanimator | Burial Hill: The Burial Cave, Aether Crystal / Aether Shard (SN:3, SU:3) | none listed | Crystals come from breakable crystal clusters near the Burial Hill (A1:79) |
| 3 | Lower Crossing (incl. Hargate's Isle, Hargate's Laboratory) | Yes (#2 ※) | Route passes through Lower Crossing, Old Dump, Wightmire (A1:87) | Lost Survivor (ファルディス, west of Lower Crossing; added in beta 31 per page) (A1:111-113); Origin of the Slith boat trip from the west edge (A1:190-192); Dynamite blast point here leads to a hard secret quest (A1:37) = Dreeg's Path (HP:23-25) | Barrog, the Bloodied; Ellena, the First Slith (Hargate's Lab) | none listed | none listed | Needs 2 dynamite for the Dreeg route (HP:24) |
| 4 | The Old Dump (Putrid Den) | Not listed | on route (A1:87) | Something for Nothing target Farros here (A1:108) | Farros, the Rotted; Pusquill the Hoarder | none listed | none listed | |
| 5 | Wightmire (incl. Cavern, Sodden Hollow) | Yes (#3) | on route; rift needs spawned enemies killed before you can claim it (A1:88) | A Sister's Gift (Milton Hart in one of three houses east/west past the end of the main road), That Good Old Slith Charm (トーヴェン, west part, with a wandering merchant), A Rover Rescue (ジャスパー, in a cave east or west of the rift), A Sacrifice (アイザック, trapdoor in a small house on the main road before the Foggy Bank rift) (A1:116-131); Something for Nothing targets Jillius and Neegan in Sodden Hollow (A1:108) | Milton Hart; Jillius, the Decayed; Neegan, the Withered | none listed | Isaac's Stash (Wightmire) (CH:3) | A Sacrifice must be started by talking to アイザック before you find his hidden item, or it does not register (A1:131); the chest-to-quest link is not stated, name match only |
| 6 | Foggy Bank (incl. Cultist's Lair, Cavern) | Yes (#4) | on route (A1:87) | The Lost Caravan (auto-starts at a burning cart, turn-in ルーサー) (A1:134-136) | Primordian, the Forgotten One (Cavern) | Foggy Bank: Cavern, Defeat monsters (SN:3, SU:3) | none listed | ルーサー is caged NNW, NNE or E of the rift; a comment reports one case almost due east (A1:136, 223) |
| 7 | Flooded Passage (incl. Sunken Reliquary) | Yes (#5 ※) | optional, off main route (A1:33-36) | Blast point leads to Rolderathis, an Act 2 Rovers bounty (A1:38) | Ancient Shambler; High Priest Rolderathis | The Flooded Passage: Defeat monsters (SN:3, SU:3) | Exalted Stash (Sunken Reliquary) (CH:3) | Dynamite gate; page says do not detour to it at game start (A1:33-36) |
| 8 | Burrwitch Outskirts (incl. Depraved Sanctuary, Smuggler's Basin, Moldering Fields, Mud Row, a second Burial Cave) | Yes (#6) | on route (A1:87) | The Ironclad Chef (ウルグリム, in a hollow between the Outskirts and Village rifts), Tale of Two Blacksmiths (ダンカン by the rift; アングリム to the east), A Strange Key sanctuary east side (A1:140-152, 171-172); Something for Nothing / Flesh and Iron targets Balros and Hagra in Moldering Fields (A1:109) | Narbalgal, the Stormseeker; Salazar, Blade of Ch'thon (Depraved Sanctuary); Gutworm, the Maneater; Balros, the Malformed; Hagra, the Tormented | The Burial Cave (second one listed under this area), Aether Crystal / Aether Shard (SN:3, SU:3) | Exalted Stash (Depraved Sanctuary), Monster's Hoard (Festering Lair; 5 alternate spawn spots, Festering Lair is under Burrwitch Village per MAP) (CH:3) | See Choices: blacksmith and Dilenni |
| 9 | Burrwitch Village (incl. Flooded Cellar, Infested Cellar, Abandoned Waterfront, Burrwitch Estates, Dank Cellar, Musty Cellar, River Passage, Hallowed Hill) | Yes (#7 ※) | Securing Burrwitch (claim the village rift, needs spawned enemies killed) (A1:86-88) | A Cultist in the Midst (journal in a house just north of the village rift, turn-in at Devil's Crossing), Inventor's Apprentice (Dank Cellar, lower-right corner of the map, send the inventor by portal, report to カスパロフ), Seamstress (fabric from the Abandoned Waterfront) (A1:156-161, 179) | Grundleplith the Hoarder (Festering Lair) | Burrwitch Estates: Defeat monsters (SN:3, SU:3); Hallowed Hill: Aether Shard, tagged FG (SU:3; not in the Normal list) | Exalted Stash (Hallowed Hill; 3 alternate spots) (CH:3) | Dynamite blast point here opens East Marsh (A1:39) |
| 10 | East Marsh (incl. Craig's Crags, Burrwitch Cathedral) | Not listed | none | Hard secret quest (Temple of the Three entry, HP:50-55) and an Act 4 Exiles faction quest need this blast (A1:39) | Balegor, the Swamp King; Galeslice the Ruthless; Kalis Ka, the Bonehunter; Uroboruuk's Guardian; Father Abaddoth (Cathedral) | East Marsh: Craig's Crags, Chipped Claw (N) / Severed Claw (U) (SN:3, SU:3); Temple of the Three: Defeat monsters, tagged FG (SN:3, SU:3); The Hidden Path: Riftstone, FG, Ultimate only (SU:3) | none listed | Shrine cost differs per difficulty for Craig's Crags (items differ) |
| 11 | The Warden's Cellar to Hidden Laboratory (incl. Underground Transit, Abandoned Storerooms, Living Quarters, Ominous Lair, Inner Laboratory, Underground Jail) | Yes (#8, #9, #10; page says the lab has 3 rifts) | The Warden: enter the cellar under Warden Krieg's estate at the back of the village and follow the path to the lab; kill Warden Krieg (A1:90-96) | none | Gethrand, the Betrayed; Zanbrandt, the Ascended; Warden Krieg | Warden's Lab: Underground Transit, Aether Crystal / Aether Shard (SN:3, SU:3) | Warden's Chest (Hidden Laboratory), Exalted Stash (Abandoned Storerooms / Ominous Lair; 3 alternate spots) (CH:3) | Long dungeon (A1:94). Achievement Delivering Justice for the Warden (A1:92) |

Shrine count check: Normal Act 1 = 9 (SN:3), Ultimate Act 1 = 11 (SU:3: adds Hallowed Hill, The Hidden Path). Chest count: 7 (CH:3).

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Devil's Crossing | 1-4 | 1 | 1 |
| Devil's Aquifer, Prison Dungeons, Convict's Tunnel | 7-14 | 9 | 11 |
| Lower Crossing | 2-5 | 3 | 3 |
| Burial Hill, The Burial Cave, The Old Dump | 4-7 | 5 | 6 |
| Putrid Den | 5-9 | 8 | 10 |
| Hargate's Isle | 6-9 | 8 | 10 |
| Hargate's Laboratory (floors 1-2) | 30+ | 48 | 70 |
| Wightmire | 6-9 | 8 | 10 |
| Sodden Hollow | 7-10 | 9 | 11 |
| Foggy Bank, Cavern | 8-12 | 10 | 12 |
| Cultist's Lair, The Flooded Passage | 9-13 | 12 | 14 |
| Sunken Reliquary | 25+ | 30 | 35 |
| Burrwitch Outskirts, Moldering Fields, Mud Row, Flooded Cellar | 12-15 | 15 | 18 |
| Burrwitch Village, Estates, Abandoned Waterfront, Dank/Musty Cellar, second Burial Cave | 12-18 | 15 | 18 |
| Depraved Sanctuary, Smuggler's Basin, Hallowed Hill | 18+ | 21 | 24 |
| Festering Lair | 18-36 | 21 | 24 |
| River Passage | 16-30 | 19 | 22 |
| The Warden's Cellar | 15-25 | 18 | 21 |
| Underground Transit to Hidden Laboratory (all lab sections) | 16-30 | 19 | 22 |
| East Marsh, Craig's Crags, Burrwitch Cathedral, Old Grove | 35+ | 40 | 50 |
| Infested Cellar | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests
Type: main / side / faction / secret. Rewards are what the page states; "per diff" = the page says (難易度毎) / per difficulty.

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-1-01 | Waking to Misery | main | ジャーヴィス → バーボン | Kill the Reanimator (Kyzogg) in the Burial Hill hole north of town, return | none stated | Can be bypassed by skipping バーボン (see Choices) | A1:43-61 |
| ST-1-02 | Welcome to Devil's Crossing | main | ルーク → auto | Talk to ルーク, completes itself | Unlocks the crossing's facilities | none | A1:46-48 |
| ST-1-03 | Helping Out | main | バーボン → バーボン | Finish the three sub-tasks below | none stated | Reporting Waking to Misery opens it (two new quest requests per page; the page lists 3 children) | A1:65-83 |
| ST-1-04 | Kasparov's Experiment | main (child of Helping Out) | カスパロフ | Collect 4 Aether Crystals (crystal clusters near the Burial Hill) | 1 skill point (per diff); unlocks Kasparov sub-quests | S001 also lists it: 1 skill point on all difficulties (Normal/Elite/Ultimate), "Gather Aethercrystal Fragments and Return" | A1:67-70, 78-79; SQ:4,9 |
| ST-1-05 | And Not a Drop to Drink | main (child) | バルナバス | Collect 5 scrap; kill Slith in Devil's Aquifer | +1 inventory bag, Normal difficulty only | Bag is Normal only | A1:71-74, 80-81 |
| ST-1-06 | The Spirit Guide | main (child) | サディナ | Talk to her; tutorial quest completes automatically | Unlocks skill reroll facility | none | A1:75-77, 82 |
| ST-1-07 | Securing Burrwitch | main | バーボン | Claim the Burrwitch Village rift (passing Burial Hill to Lower Crossing, Old Dump, Wightmire, Foggy Bank, Outskirts) | none stated | Wightmire and village rifts only activate after you kill the enemies that spawn (A1:88) | A1:85-88 |
| ST-1-08 | The Warden | main | バーボン → バーボン | Kill Warden Krieg in the lab under his estate; three rifts in the dungeon | Achievement Delivering Justice | Act 1 clear; FG Act 7 NPCs appear after this | A1:90-99 |
| ST-1-09 | Something for Nothing | side | ハーモンド | Kill Farros (Old Dump), Jillius and Neegan (Sodden Hollow) | not stated | Kills before taking the quest still count (page and comment). Taking it first adds a map star to the targets | A1:102-109, 216 |
| ST-1-10 | Flesh and Iron | side (follows Something for Nothing) | ハーモンド | Kill Balros and Hagra, both in Moldering Fields | not stated | Counts if killed beforehand. A comment says the turn-in NPC becomes ハボス軍曹 (katakana only) unless Act 5 is cleared (unverified, single comment) | A1:105-109, 216, 225 |
| ST-1-11 | Lost Survivor | side | ファルディス | Speak to him (west of Lower Crossing), pick the rift option, then talk again in the Crossing | not stated | Added in beta 31 | A1:111-113 |
| ST-1-12 | A Sister's Gift | side | シビル | Find Milton Hart in Wightmire (one of three houses east or west of where the highway ends) and return the amulet | Amulet guaranteed to drop from him; no other reward stated | none | A1:114-117 |
| ST-1-13 | That Good Old Slith Charm | side | トーヴェン | Hand over 3 Slith necklaces and 100 scrap iron (鉄片) | Slith Primal Ring | Necklaces drop without taking the quest (page) | A1:118-122 |
| ST-1-14 | A Rover Rescue | side | ジャスパー | Speak to the Rover in a cave east or west of the Wightmire rift | not stated | You cannot escort the Rover back; the quest completes on talking | A1:123-126 |
| ST-1-15 | A Sacrifice | side | アイザック | Find what Isaac hid (see Wightmire note) | not stated | Finding the item before talking to アイザック means no quest credit | A1:127-131 |
| ST-1-16 | The Lost Caravan | side | auto → ルーサー | Free the merchant ルーサー and send him by rift | not stated | Auto-starts at the burning cart on Foggy Bank's road | A1:132-136 |
| ST-1-17 | The Ironclad Chef | side | ウルグリム | Send ウルグリム to the Crossing, talk to him there | Cooking facility; achievement No Soup for You; he serves a soup restoring health and energy | none | A1:137-143 |
| ST-1-18 | Tale of Two Blacksmiths | side | ダンカン → ダンカン or アングリム | Bring the Malleum Menhir to one of the two smiths | Blacksmith facility; achievement By the Malleum Menhir | Either/or: only one of the two; differences are on the crafting page, not here | A1:144-152 |
| ST-1-19 | The Inventor's Apprentice | side | カスパロフ | Find the inventor's apprentice (ダーレット) in the Dank Cellar, send him by portal, report back | Inventor facility (assembly side) | Dank Cellar is under Burrwitch Estates | A1:153-157 |
| ST-1-20 | A Cultist in the Midst | side | auto → ディレニ | Pick up the journal north of the village rift, then confront ディレニ in the Crossing | Kill: Blood of Ch'thon. Spare: Strange Key | Either/or; sparing makes ディレニ appear later as a mini-boss in Cronley's Hideout | A1:158-164 |
| ST-1-21 | A Strange Key | side (chain from -20) | auto → opening the sanctuary door | Use the key on the Ch'thon cult sanctuary door (east Outskirts); kill Salazar inside for the achievement | Achievement The End of Depravity (on killing Salazar); quest completes when the door opens | Also starts when a Ch'thon cultist drops a key | A1:165-172 |
| ST-1-22 | The Seamstress | faction (Friendly+) | コンスタンス | Bring 3 fabric from the Abandoned Waterfront | Crossing interior becomes a bit more decorated | Devil's Crossing reputation | A1:173-179 |
| ST-1-23 | Dangerous Curiosity | faction (Respected+) | カスパロフ | Hand over 3 dynamite | Inventor facility (disassembly) | Needs the Arkovian Foothills bridge repaired and the inventor rescued first | A1:180-184 |
| ST-1-24 | The Origin of the Slith | faction (Honored+) | カスパロフ | Take the boat from the west edge of Lower Crossing to the lab, fetch Hargate's recipe, hand it over or not | Leads to -25 or -26 | Floor is poison all the way, carry potions; needs previous faction quests done | A1:186-192 |
| ST-1-25 | Hargate's Mysteries | faction (follow-up, auto) | auto | Use the recipe at the crystal construct near the Infestation's flesh-factory exit | Hargate's Crystal, Ultimate only | Only if you did NOT hand the recipe over. Effectively an Act 6 quest. A comment: on Normal both options gave ethereal mutagen-type items (see Gaps) | A1:193-198, 214-215 |
| ST-1-26 | Kasparov's Gamble | faction (follow-up) | カスパロフ | After crossing the Edge of the Void to Act 6, talk to カスパロフ and attend his experiment | Kasparov's Crystal, Ultimate only | Only if you DID hand the recipe over | A1:199-204, 212-215 |

### Choices and missables
1. **Skip Act 1 without talking to バーボン.** You can repair the west bridge with scrap iron and scrap at any time and go on. Act 2 main quests do not start (sub-quests do); you can walk to Deadman's Gulch (MAP:138), speak with ウルグリム, and start Act 3 main. Page says it only makes sense as a fast way to unlock the next difficulty when FG is not installed (with FG, a difficulty unlock item is quicker). Skipping Act 1 main blocks AoM Acts 5-6, which need Act 1 main finished. Evidence: A1:52-61.
2. **Blacksmith (Angrim vs Duncan).** Hire one: with Angrim you talk to him in the east Outskirts and he joins; for Duncan you take the Malleum Menhir to him. Evidence: A1:144-152. Which smith is better is not on this page.
3. **A Cultist in the Midst: kill or spare ディレニ.** Kill = Blood of Ch'thon; spare = Strange Key. The key quest is auto-triggered; you also meet ディレニ in Cronley's Hideout as a mini-boss only if you spared. Evidence: A1:162-164. Comment: starting the Salazar bounty without the key is painful (A1:207), and the workaround is clearing the cultists outside the door and reloading via the Outskirts rift (A1:208-209). Keys drop randomly: some runs 4 on the road, others none after several sessions (A1:210). Another comment denies a level-difference penalty (A1:211).
4. **Origin of the Slith: give the recipe vs keep it.** Give = Kasparov's Gamble (Act 6) ; keep and use = Hargate's Mysteries. Crystal reward is Ultimate only for both. Evidence: A1:186-204.
5. **Missable by timing.** A Sacrifice (talk to アイザック before finding his item): A1:131. Something for Nothing / Flesh and Iron do not need taking first: A1:216.
6. **Per-difficulty only.** And Not a Drop to Drink bag: Normal only (A1:74). Hargate's Crystal and Kasparov's Crystal: Ultimate only (A1:195, 201, 215). Kasparov's Experiment skill point: all three difficulties per SQ:4,9. Ultimate shrines Hallowed Hill and The Hidden Path do not exist on Normal (SU:2 header and SN:3).
7. **Unverified comment (A1:226, 2026-07-18).** If the "Cultist orders" item is picked up before going to Act 2, ディレニ ends in jail and is sentenced to death, so the Cronley's Hideout elite fight is replaced by an ordinary version. Not on the page body; treat as unconfirmed.

### Gaps
- Enemy level ranges, level to be at each area, and rewards for ST-1-09 to ST-1-12, -14 to -16 not stated.
- Whether Burial Cave shrine at Burial Hill and the one listed under Burrwitch Outskirts (SN:3) are two different caves with the same name is not stated; MAP lists "The Burial Cave" under both Lower Crossing > Burial Hill and Burrwitch Outskirts.
- S001 does not tag Hallowed Hill chest as FG, but MAP puts Hallowed Hill under Burrwitch Estates and SU:3 tags its shrine FG. FG tag on Temple of the Three shrine (SN:3, SU:3) is also unexplained on the W001 page.
- Which of the Act 1 chests is tied to which quest (e.g., Isaac's Stash for A Sacrifice) is not stated by either source.
- Elite shrine costs are inferred from the SU header, not captured.
- ST-1-25 / -26: a commenter reports Normal gives Ethereal-type mutagen either way and Ultimate gives the crystal (A1:212-215); the page body gives only "Ultimate only" for the crystal. Normal and Elite reward not stated on the page body.
- The page header-less quote about key drop chance dropping with level gap is quoted in a comment (A1:211) but is not on the current page body.
- A2 line 30 and A1 line 96 agree on Act 2 starting by reporting Act 1; no S001 conflict found.
- Act 1 rift-list order puts Flooded Passage between Foggy Bank and Burrwitch Outskirts, while the main-route sentence (A1:87) skips it; treated as optional.

---

## W001 Act 2 — Arkovia and the Rovers (GrimTools Act 2; base game, Arkovian Coliseum chest is FG)

**Hub:** Devil's Crossing (rebuilt bridge west leads out). Rover camps at Arkovian Foothills and Old Arkovia act as secondary hubs. **Start:** report Act 1 to バーボン; Act 2 main auto-starts (A2:30). **End:** reach Act 3 via the dungeon past Smuggler's Pass (A2:53-54), after the Act 3 first quest We Need Food is taken at Devil's Crossing (A2:48).

### Areas in route order
Order from A2 rift list (A2:13-24) and the main-route paragraphs (A2:30-54). Per-area details from MAP.

| # | Area (EN) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes (MAP) | Shrines (S001: area; restore cost N / E+U) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Arkovian Foothills (incl. Kymon's Retreat, Crumbling Watch, Spined Cove, Staunton Mine, The Rocky Coast, Stirring Hive) | Yes (#1) | Murderers and Worse: repair the bridge (raw: north side of "the Crossing's west"; town or Lower Crossing not stated, see 09-act-2-arkovia-bridge verify; needs scrap and scrap iron), kill Edmund "Shanks" Doyle in the camp NW of the bridge (A2:29-32) | A Family Crisis (ステファン, Kymon's Retreat), Vengeance (ドリュー), Clearing the Way (バーナード) and The Lost Elder (グレヴェン), both at the Rover camp SW of the rift; Rover camp; dynamite from the west mine (A2:65-92) | Edmund "Shanks" Doyle; Baros Wradlith (Spined Cove); Nicholas Balthazar (Staunton Mine); Ronaprax, the Grand Queen (Stirring Hive) | Spined Cove: Defeat monsters (SN:4, SU:4); Rocky Coast: Frozen Heart (N) / Vengeful Wraith (E+U) (SN:4, SU:4) | Exalted Stash (Spined Cove) (CH:4) | Spined Cove is a ghost-enemy mini-dungeon NE of the rift with a shrine; champions and mini-bosses drop Spectral-set rare monster-infrequent items (A2:39-40). Clearing the Way and Lost Elder suggested together (A2:85) |
| 2 | Old Arkovia (incl. New Harbor, Four Hills, Hanneffy Mine) | Yes (#2) | The Warrior Among Rovers: talk to クエイド in the camp SW of the rift (A2:35-38) | Rover camp: Disarming the Enemy / A Life for an Eye (クエイド), Troll Rampage (ハイラム), A Royal Remedy (エヴァ, faction), Annals of Arkovia turn-in (アムカラ); New Harbor to the east: Paying Tributes (アリシア) (A2:94-125, 164-167) | Boris, Master of the Pit; Acedian Aldric and Rekt Byprotoss (Champions of the Pit); Halion "The Rat" (Hanneffy Mine) | Old Arkovia: Defeat monsters (SN:4, SU:4) | none listed | Four Hills holds 3 bandit forges (A2:98-99) |
| 3 | Cronley's Hideout | Yes (#3) | An Old Threat: kill Darius Cronley (A2:43-46) | Annals of Arkovia pickup (breakable pot south of the rift near a ruined shrine), Cronley's Secret (lab in boss room), For the Children captives next to the boss room (A2:126-132, 120) | "Moneybags" Martin; Darius Cronley (+ Dilenni mini-boss if spared in Act 1, A1:164) | Cronley's Hideout: Scavenged Plating (SN:4); Scavenged Plating + Scrap (SU:4) | Darius' Chest (CH:4) | After Darius, leave through the boss room exit to reach Twin Falls; a rift in the boss room is the safe return point (A2:47-52) |
| 4 | Twin Falls (incl. Arkovian Coliseum, Swarming Hive) | Yes (#4) | Taking We Need Food at Devil's Crossing points toward Twin Falls (A2:48-54) | none listed | Karnath Chillblood (Coliseum, FG); Ulraprax, the Hive Matriarch | none listed | Exalted Stash (Swarming Hive; 2 spots); Exalted Stash (Arkovian Coliseum / Broken Hills / Arkovian Docks; 3 spots, FG) (CH:4) | FG adds an area west of Twin Falls with a boss that has a unique item (A2:54-56) |
| 5 | Arkovian Undercity (Old Arkovia ruins, 3 levels) | Not listed (the page says take the rift just past the exit, A2:147) | Main route goes through it (A2:53) | The Depths of Old Arkovia (lectern fragments), Old Scars (バルヴォルーク) hunts here (levels 1 and 2), A Merciful End giver at the south-east exit (ミノーヴァ) (A2:134-156) | Nomos Dred, Laudos Vagra, Rhovena Kur; Kilrian, the Tainted Soul (depth 3) | Arkovian Undercity: Chilled Steel (N) / Coldstone (E+U) (SN:4, SU:4) | none listed | Fragments also drop above ground (see ST-2-15); depth 3 has a boss and a corrupted shrine (A2:148) |
| 6 | Broken Hills (incl. Corrupted Tomb, Steps of Torment, Barren Highlands) | Yes (#5) | on route (A2:53-54) | A Merciful End target Lutra the Abandoned (west of the Hills; a corrupted shrine means you overshot, A2:156); Descent into Torment (Steps of Torment, SW then west, then north, then SE; ~due south of the rift, A2:149) | Lutra the Abandoned; Naren Kur the Ostracized (Corrupted Tomb, FG); Grand Priest Zarthuzellan (Misery); Ilgorr, the Eternal; Alkamos, Lord Executioner | Barren Highlands: Polished Emerald (N) / Imbued Silver (E+U); Steps Of Torment: Misery, Defeat monsters (SN:4, SU:4) | Exalted Stash (Misery; 3 spots) (CH:4) | FG: boss with unique item just north of the Broken Hills rift (A2:55-56). Tusk beasts here are dangerous on higher difficulties (A2:57-60) |
| 7 | Smuggler's Pass | Yes (#6) | End of Act 2; dungeon past it leads to Act 3 (A2:54) | none | Voldrak, the Destroyer | none listed | none listed | |

Shrine count: Normal Act 2 = 7 (SN:4); Ultimate = 7 (SU:4). Chests: 5 (CH:4).

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Arkovian Foothills, Kymon's Retreat | 18-36 | 21 | 24 |
| Crumbling Watch, Spined Cove | 19+ | 22 | 25 |
| Staunton Mine, Hanneffy Mine | 21+ | 23 | 26 |
| Stirring Hive | 20+ | 23 | 26 |
| Rocky Coast, New Harbor, Four Hills | 20-37 | 23 | 26 |
| Old Arkovia, Twin Falls | 21-40 | 24 | 28 |
| Arkovian Undercity | 21-40 (first level); 22+ (deeper) | 24-25 | 28-30 |
| Swarming Hive | 22+ | 25 | 30 |
| Arkovian Coliseum | 23-45 | 26 | 32 |
| Broken Hills | 23-45 | 26 | 32 |
| Barren Highlands | 24-45 | 28 | 33 |
| Smuggler's Pass | 25-45 | 30 | 35 |
| Steps of Torment (Pain, Misery) | 25+ | 45 | 65 |
| Steps of Torment (Suffering, Anguish, Uroboruuk's Torment, Chamber of Souls) | 26+ | 48 | 70 |
| Corrupted Tomb | 25+ | 45 | 65 |
| Cronley's Hideout | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-2-01 | Murderers and Worse | main | モルネー | Repair the bridge, kill Edmund in the camp NW | none stated | Auto-starts when you report Act 1 to バーボン; required by map layout | A2:28-32 |
| ST-2-02 | The Warrior Among Rovers | main | モルネー → クエイド | Talk to クエイド at the Old Arkovia camp (SW of the rift) | none stated | Auto after -01 | A2:34-38 |
| ST-2-03 | An Old Threat | main | クエイド → モルネー | Kill Darius Cronley | none stated | After killing him do not rift home and ignore the exit; the way to Twin Falls is beyond the boss room, so return via the rift placed in the boss room before reporting and starting Act 3 | A2:42-54 |
| ST-2-04 | A Family Crisis | side | ステファン | Talk to ステファン (torch, at Kymon's Retreat, west and slightly south of the bridge), choose to help | Spared: Skinner family seal ring. Killed: Skinner's Torch (fire one-handed mace, guaranteed drop). Plus he moves into Devil's Crossing | Dialogue choice decides; a wrong dialogue answer ends the quest and he attacks | A2:63-70 |
| ST-2-05 | Vengeance | side | ドリュー → イザヤ | Follow the wagon ruts north past the Shanks camp to ドリュー, then to イザヤ | Spare: Act 3 sub-quest chain and a homestead merchant in Act 3+; Kill: not stated | See Choices | A2:71-80 |
| ST-2-06 | Clearing the Way | side | バーナード | Collect dynamite from the west mine, blow the bandit barricade north of the Rover camp | +1 inventory bag | Required by map layout | A2:81-85 |
| ST-2-07 | The Lost Elder | side | グレヴェン | Find the lost elder (マティアス) in a broken tower in the ruins north-northwest, report | If you lie ("no...") at the turn-in you keep a relic and get no reputation: Bone Talisman (Normal), Ivory (Elite), Sacred (Ultimate) | Either/or: reputation vs relic | A2:86-92 |
| ST-2-08 | Disarming the Enemy | side | クエイド | Destroy 3 bandit forges in Four Hills (highlighted, star on map) | not stated | Counter persists between sessions; decoy forges do not count | A2:93-100 |
| ST-2-09 | A Life for an Eye | side (follows -08) | クエイド | Kill "Moneybags" Martin in Cronley's Hideout | not stated | Can kill him before taking the quest | A2:95-102 |
| ST-2-10 | Troll Rampage | side | ハイラム | Kill グルゴス (katakana only), the large monster north of the Old Arkovia rift | not stated | none | A2:103-106 |
| ST-2-11 | Paying Tributes | side | アリシア (New Harbor) | Deal with サイラス: give scrap (5), pay 2500 scrap iron, or kill him | Achievement Difficult Decisions if you do NOT kill him | See Choices | A2:107-124, 189 |
| ST-2-12 | For the Children | side (only if サイラス killed) | auto → オスカー, ジュディス | Rescue the captive children next to the boss room in Cronley's Hideout | The children (オスカージュニア and ジュディス, katakana only) move into Devil's Crossing | Only after killing サイラス, and the village is then destroyed after some time | A2:110-124 |
| ST-2-13 | Annals of Arkovia | side | auto → アムカラ | Break the highlighted pot south of the Cronley's Hideout rift near a ruined shrine, deliver annals to the Rover camp | not stated | none | A2:125-128 |
| ST-2-14 | Cronley's Secret | side | auto | Destroy the crystals in Cronley's lab (boss room, near the bed) | Achievement Cronley's Secret; "keep some crystals" option gives an Aether clump | Completes instantly | A2:129-133 |
| ST-2-15 | The Depths of Old Arkovia | side | auto | Collect Forgotten Fragments from ancient lecterns in the Undercity or in 3 candidate spots above ground (one appears per session) | not stated | Count persists across sessions; can be finished without entering the Undercity | A2:134-138 |
| ST-2-16 | Old Scars | side | バルヴォルーク → カルデロス | Kill Nomos Dred, Laudos Vagra, Rhovena Kur in the Undercity (1 on depth 1, 2 on depth 2) | not stated | No rift in the Undercity; unlock the rift just past the exit first. Long detour | A2:139-148 |
| ST-2-17 | Descent into Torment | side (follows -16) | カルデロス | Kill Grand Priest Zarthuzellan at the bottom of the Steps of Torment (depth 3, Misery) | Skeleton Key blueprint | Entrance south-west of the Broken Hills rift (GrimTools marker URL on page, A2:150) | A2:142-150 |
| ST-2-18 | A Merciful End | side | ミノーヴァ | Kill Lutra (west of Broken Hills) and return | +1 attribute point | S001 confirms: 1 attribute point on all difficulties | A2:151-156; SQ:5,10 |
| ST-2-19 | Find Elsa | side | モルネー | Tell モルネー Elsa escaped the gang | not stated | Auto after -01; learn her fate from Cronley (optional dialogue) and meet her later | A2:157-160 |
| ST-2-20 | A Royal Remedy | faction (Rovers, Friendly+) | エヴァ | Collect Royal Jelly from hornet nests (rare drop; caves north or south if short) | Recipe: Royal Jelly salve (ローヤルゼリー香油) | none | A2:162-168 |
| ST-2-21 | Rhowari Legacy | faction (Rovers, Honored+) | アムカラ → Avatar of Mogdrogen | Collect two avatar pieces and an Ancient Heart (past Ch'thon warp points, one in Blood Grove, one in Plains of Strife), cleanse Mogdrogen's shrine east of the Asterkarn Valley rift | Unlocks dialogue with the Avatar | Effectively Act 4 content | A2:169-177 |

### Choices and missables
1. **A Family Crisis.** Help (right dialogue path) = ring and ステファン moves to Crossing; refuse or wrong answers = he attacks and drops Skinner's Torch; the page says a particular dialogue branch also blocks the quest. Evidence: A2:67-70.
2. **Vengeance.** Three outcomes at イザヤ: side with him (survives, Act 3 sub-quest), shake him down for scrap iron (survives, Act 3 sub-quest), or fight (he dies). Letting him live gives a homestead merchant in Act 3+. ドリュー dies and dissolves regardless. Evidence: A2:74-80.
3. **The Lost Elder.** Telling the truth = reputation; lying = keep the relic, no reputation. Evidence: A2:87-92.
4. **Paying Tributes.** (1) 5 scrap (2) 2500 scrap iron (3) kill サイラス. 1 and 2 end the quest with Difficult Decisions; 3 leads to the town being attacked after some time and For the Children (children rescued from Cronley's Hideout; if you do not leave the session and kill Cronley immediately they are still caged). Exception: if you never spoke to アリシア until Cronley is dead, talking to her afterwards still completes it and gives the achievement and the town is not attacked. Comments: leaving before choosing and killing Cronley also yields the achievement (A2:189); abandoned dialogue counts as never talked (A2:190); the quest log text differs depending on whether you talked first (A2:191). Evidence: A2:107-124, 189-191. This is a cross-act timing missable: decide whether to talk to アリシア before Cronley dies.
5. **Cronley's Secret.** The "keep some crystals" choice gives an Aether clump item; otherwise nothing extra. Evidence: A2:133.
6. **Per-difficulty.** Lost Elder relic changes by difficulty (A2:92). Rhowari Legacy, Rover faction gates need reputation levels (A2:162-177). Rocky Coast, Undercity and Barren Highlands shrine costs differ Normal vs Elite/Ultimate (SN:4, SU:4).
7. **Timing trap.** Report An Old Threat only after returning to the boss-room rift, or Act 3 navigation becomes confusing (A2:47-52).

### Gaps
- Rewards for -08, -09, -10, -13, -15, -16, -19 not stated. Enemy level ranges not stated.
- A2:150 cites the Steps of Torment entrance via a GrimTools marker link but the route text (SW, west, north, southeast; "roughly due south of the rift") is internally unclear.
- Shrine "Cronley's Hideout" cost lists an extra "Scrap" ingredient only on the Ultimate capture (SU:4); whether Normal/Elite lacks it is unclear (SN:4 shows only Scavenged Plating; the SU header says Elite costs equal Ultimate costs apart from Act 4, so Elite would also have it, inferred).
- Whether Rhowari Legacy in W001 counts as Act 2 or Act 4 content is stated by the page (effectively Act 4, A2:177) but listed under Act 2.
- The Undercity has no rift on the page's list (A2:13-24); Old Scars note says to unlock the one just outside (A2:147).
- No conflicts with S001 found for A Merciful End (matches SQ:5).

---

## The Hidden Path — secret quest, "Demon Gods and Their Worshippers" (GrimTools Act 1 region; base game; level 93 scaling noted for Ultimate)

Requires dynamite (2) at the first step, and stringent poison/acid resistance (page warning, HP:10-11). Four sections in order: Dreeg's Path, Solael's Path, Bysmiel's Path, then the Temple of the Three (HP:22-62). S001 flags it as shrine "The Hidden Path" (Riftstone, FG, Ultimate only) (SU:3). Rewards per difficulty: attribute point at the third shrine, skill point at the Keeper (SQ:6-7 Normal/Elite, SQ:11-12 Ultimate); not listed in the Act 1 table above because it is a separate quest page.

### Areas in route order (secret quest stages)

| # | Area (EN) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes | Shrines (S001) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Dreeg's Path (Lower Crossing, passage beside a house just above the Heavy Greatsword spot) | Lower Crossing rift | Clear route with 2 dynamite, kill the guardian, take Journal and Runestone (HP:23-25) | ST-S-hiddenpath-01 | Guardian of Dreeg (physical and poison/acid; constant gaze beams, use area damage or chip) | none listed | none listed | Needs 2 dynamite |
| 2 | Solael's Path (Broken Hills, south part, west side of the ring road) | Broken Hills rift | A sealed rock opens once the first is done (HP:30-34) | ST-S-hiddenpath-02 | Guardian of Solael (physical, fire, chaos, vitality; ground traps, keep moving) | none listed | none listed | Gate: Dreeg done |
| 3 | Bysmiel's Path (Asterkarn Valley/Road, NW wall; small cave) | Asterkarn Valley rift, then Asterkarn Road rift | Journal in a breakable wall NW of the valley rift, then sealed rock east of the road before the bridge (HP:35-43) | ST-S-hiddenpath-03 | Guardian of Bysmiel (physical, lightning, cold, chaos; fast, blinks); Rashalga, the Mad Queen (hidden, optional) | none listed | none listed | Rashalga is optional (HP:46-49). Attribute point on this step (HP:43) |
| 4 | Temple of the Three (East Marsh, north edge, concave on the map) | Burrwitch Village rift region | Pay 3 Runestones at the boulder, clear the path, enter, kill The Sentinel in the Sanctum of the Witch Gods, talk to The Attendant (HP:50-62) | ST-S-hiddenpath-04 | The Sentinel; Rashalga (see 3) | Temple of the Three: Defeat monsters, FG tag (SN:3, SU:3) | none listed | FG adds new areas so "north edge" navigation changes; use the concave map shape (HP:53) |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| The Hidden Path (Lower Crossing / Act 1 entrance) | 25+ | 35 | 45 |
| The Hidden Path (Broken Hills) | 23-45 | 26 | 32 |
| The Hidden Path (Asterkarn) | 30+ | 50 | 60 |
| Temple of the Three, Sanctum of the Witch Gods, Foundation of Corpses | 35+ | 60 | 74 |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-S-hiddenpath-01 | The Hidden Path: Dreeg's Path | secret | none (discovered) | Take the passage next to the house in the middle of Lower Crossing (2 dynamite), kill Guardian of Dreeg | Journal, Runestone of Dreeg | Guardian: physical + poison/acid damage, permanent gaze beams | HP:23-28 |
| ST-S-hiddenpath-02 | The Hidden Path: Solael's Path | secret | none | Open the sealed rock on the west side of the ring road around southern Broken Hills (needs Dreeg completed), kill Guardian of Solael | Journal, Runestone of Solael | Physical/fire/chaos/vitality; leaves persistent ground attacks | HP:29-34 |
| ST-S-hiddenpath-03 | The Hidden Path: Bysmiel's Path | secret | none | Read the journal hidden in a breakable wall NW of the Asterkarn Valley rift, then find the sealed rock east of the road before the bridge from Asterkarn Road rift; kill the cave guardian | Journal, Runestone of Bysmiel; +1 attribute point (per difficulty) at the third shrine | Physical/lightning/cold/chaos; fast with blink. A comment says holding the Dreeg and Solael runestones was enough and the valley journal was not needed (HP:90); another comment says the rock only opens after the earlier two are done (HP:98-99); page gate wording is "journal read and earlier done" (HP:37) | HP:35-45, 90, 98-99; SQ:6,11 |
| ST-S-hiddenpath-04 | The Hidden Path: Temple of the Three | secret | The Attendant | Pay 3 Runestones at the sealed rock in East Marsh, fight through, enter, kill The Sentinel, talk to The Attendant | +1 skill point (per difficulty); gear drops | The Sentinel appears at level 93 on Ultimate in the base game alone (HP:58); comments say the Attendant greets a player who killed the Sentinel as one of the Three's sentinels, and that dialogue may vary by class (HP:102-104, unverified) | HP:50-62; SQ:7,12 |
| ST-S-hiddenpath-05 | Rashalga, the Mad Queen (optional hidden boss) | secret (bonus) | none | Touch the moving stone in the NW of Bysmiel's cave to open the Foundation of Corpses | Mad Queen's Claw (legendary 1H sword) | Not needed for quest progress; hard (reflect risk per comment) | HP:45-49, 82, 94-97 |
| ST-S-hiddenpath-06 | Journals | secret (collectibles) | none | Journals are covered on a separate page (not captured) | not stated | none | HP:63-64 |
| ST-S-hiddenpath-07 | New Gears (the quest's items) | secret (loot) | none | Eight items: rare light-armour legguards (3) from the guardians; epic Eldritch-Keeper's Casque (heavy helm) and The Triumvirate (caster helm) from The Sentinel; legendaries Mad Queen's Claw (Rashalga), Eldritch Gaze (heavy helm) and Covenant of the Three (caster helm) from The Sentinel via blueprint | Item list as stated | Required levels: rares 30/60/75/94; epics 35/65/94; legendaries 75/94. Level 94 variants come with AoM; blueprint drops are restricted by difficulty (HP:85, details not stated) | HP:65-85 |

### Choices and missables
1. **Order is gated.** Each of Solael and Bysmiel needs the previous guardian done, and the Temple needs all three runestones (HP:30, 36-37, 54-55, 98-99). Not a missable, but it is a hard sequence.
2. **Runestones are tolerant.** A spare runestone is consumed or vanishes; quest items can be stashed and reused across difficulties (HP:87-88, 100-101).
3. **Per-difficulty points.** Attribute point (third shrine) and skill point (Attendant) are granted per difficulty (HP:43, 61; SQ:6-7, 11-12). Since 1.2.0.0 completing the quest on Elite or Ultimate also grants the lower difficulties' points (HP:118, quoted patch note; HP:115-117 discussion). A commenter did not receive the skill point when a difficulty unlock item had been used (HP:108-109, mechanism not explained).
4. **Rashalga is optional** and can be left until the build is ready (HP:46-49).
5. **Re-entry.** The Temple can be re-entered and its bosses refought after completion, with or without the expansions (HP:105-106). One user reported a red message at the boulder after moving a 2016 save to AoM+FG; no resolution (HP:107).
6. **FG changes the map near the Temple** (HP:53) and a Hidden Path shrine exists (Ultimate only, S001).

### Gaps
- Exact shrine location of "Third Shrine" (SQ:6) vs this page's "journal then sealed rock" wording: page says the attribute point is given "at this point" after finishing Bysmiel's Path (HP:43); S001 calls it "Third Shrine". Likely the same event; not confirmed.
- Whether a difficulty unlock item suppresses the skill point is a single comment (HP:108-109).
- Enemy levels for the three guardians and Rashalga are not stated (only Sentinel/Rashalga at 93 on Ultimate in base-game-only setups, HP:58).
- Blueprint drop restrictions for the legendaries are stated only as "limited by difficulty" (HP:85).
- Journals content is not on this page. Exact rift names near each path are inferred from the page's wording, not a list.

---

# Act group a34: W001 Act 3, Act 4 and the secret quest "The Story of D"

Sources (all under source-notes/raw/): A3 = W001-wikiwikijp-quests-act3.md, A4 = W001-wikiwikijp-quests-act4.md, SD = W001-wikiwikijp-quests-in-the-name-of-d.md, MAP = W001-wikiwikijp-quests-mapname.md, SH-N = S001-grimtools-shrines-normal.md, SH-U = S001-grimtools-shrines-ultimate.md, CH = S001-grimtools-oneshot-chests-normal.md, GQ = S001-grimtools-quests.md.

Reading notes. S001 shrine entries are read as shrine | area | restore cost | expansion tag. Where a cost list is ambiguous this is flagged. SH-N line 5 = Act 3, line 6 = Act 4. SH-U line 5 = Act 3, line 6 = Act 4. CH line 5 = Act 3, line 6 = Act 4. Shrine costs differ by difficulty (see Gaps). "Order from page layout" means the page lists areas/quests in that order and nothing more.

---

## W001 Act 3 — The Search for Food / The Trials of Homestead (GrimTools Act 3; base game, with FG-tagged areas)

Hub: Homestead (A3:28, A3:52). Faction towns also used: Sorrow's Bastion for both factions (Kymon's Sanctuary, Bastion of the Order; MAP:208-210).

Start: the main quest "We Need Food" begins from Morne's request carried over from Act 2; the trip to Homestead is long, and the Deadman's Gulch rift is effectively still Act 2 territory (A3:44-45). Homestead's west gate is opened by "A Timely Arrival" (A3:51).

End/unlocks: "The Inquisitor" (talk to Inquisitor Creed in Homestead) leads on to the Act 4 main quests (A3:136-137). The Darkvale Gate boss kill (Reaping What You Sow) is the Act 3 climax; Fort Ikon is reached afterwards (A4:59-62).

Rift points listed for Act 3, in page order: Deadman's Gulch, Prospector's Trail, Pine Barrens, Homestead, Rotted Croplands, Sorrow's Bastion, Blood Grove, Darkvale Gate (A3:21-36). The page also says additional MIs were added to Act 3 areas in later patches, with a link not captured (A3:37).

### Areas in route order

Order is from page layout and quest chain logic, not an explicit route. Shrine costs shown as Normal / Ultimate where they differ; Elite costs not captured except as noted in the SH-U header.

| # | Area (EN name) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes | Shrines (S001) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Deadman's Gulch | yes (Deadman's Gulch) | We Need Food (travel), A Timely Arrival taken from Ulgrim just NE of the rift (A3:46-52) | Too Late for Rescue (Colin, A3:142-149) | not stated for the gulch itself; MAP lists Ikrix, the Ravener in Mountain Deeps and Herald of Destruction in The Immolation (MAP:137-139) | none in the gulch itself | none | Ulgrim's quest sends you through Mountain Deeps and the west cave to Homestead; reporting both quests at Homestead (A3:52-55) |
| 1a | Mountain Deeps (cave just west of the rift) | no (not stated) | the way to Homestead (A3:53) | Too Late for Rescue target (Dahlia, marked with a star on the minimap, A3:146) | Ikrix, the Ravener (MAP:137) | Mountain Deeps: cost "Defeat monsters" on Normal and Ultimate (SH-N:5, SH-U:5) | none | none |
| 2 | The Immolation (reached NE from the Deadman's Gulch rift past the aether river area) | not stated | none | Legion Retribution (faction, Act 4 page, A4:107-112) | Herald of Destruction (MAP:139) | none in S001 | none | Needs aether resistance, speed, life, lightning resistance per A4:111-113 |
| 3 | Prospector's Trail | yes | none stated | access to Pine Barrens: a blast point east of the rift needs 3 dynamite (A3:162) | none stated | none | none | 3 dynamite needed to open the way to Pine Barrens (A3:162) |
| 4 | Withering Fields (under Prospector's Trail) | not stated | none | none | none | none | none | listed in MAP only (MAP:140-141) |
| 5 | Pine Barrens (optional branch, "side-trip spot", A3:162) | yes, only the Pine Barrens rift near the area entrance (A3:163) | none | Manticore Venom, Pride of the Jagged Waste (taken near the rift); chain through Jagged Waste, Shaded Basin, Tyrant's Hold (A3:162-205) | Mogara, the Prime Matriarch (Jagged Waste); Ungoliax, the Gloomweaver (Forgotten Depths); Ol' Bloodbriar (Bloodbriar's Lair); Bloodfeast the Ruthless (Tyrant's Hold); Rutnick the Cruel (Arkovian Docks, FG) (MAP:142-155) | Forgotten Depths: Serrated Spike (Normal) / Vicious Jawbone (Ultimate); Tyrant's Hold: Searing Ember (Normal) / Enchanted Flint (Ultimate) (SH-N:5, SH-U:5) | Tyrant's Hold: Exalted Stash (CH:5); A3 also says a dynamite chest is placed in Tyrant's Hold (A3:174) | No further rifts inside the chain, so finish it in one go (A3:163, comments A3:339-340). With FG, Arkovian Docks lies east of Tyrant's Hold above ground and joins Twin Falls via a bridge you repair (A3:168-169). The one-way exit in the boss area of Tyrant's Hold drops you back near the Pine Barrens rift (A3:170). The four quest bosses drop unique MI jewellery, boss MI drop rate is 100% since v1.2.0.0 (A3:171-173). Enemy levels here are noticeably higher than the Homestead side (A3:175) |
| 5a | Jagged Waste, Shaded Basin, Forgotten Depths, Bloodbriar's Lair, Tyrant's Hold, Arkovian Docks | not stated | none | the Pine Barrens chain (see Quests) | as row 5 | as row 5 | as row 5 | Bloodbriar's Lair entrance is in Shaded Basin, random position, no cave marker on the map (A3:189). Forgotten Depths has a marked entrance and quest star (A3:199-200). Killing Bloodbriar, then dropping through the large hole in the lair, reaches Forgotten Depths (A3:190). Arkovian Docks has Cronley's gang and Arkovian undead, usable for Devil's Crossing / Outcasts rep on Normal (A3:176-177) |
| 6 | Homestead (hub) | yes | The Black Legion's Finest (Sommer), Allies Among the Ashes (Ulgrim), Making a Deal, The Inquisitor | A Familiar Face (Isaiah), Lost Armaments (Weaponmaster Borov), A Final Salute, Lumber for the Legion, faction quests | Commander/Captain Sommer, Inquisitor Creed (names as given: Captain Sommer, Inquisitor Creed) | none at the hub | none | Homestead joins as a faction when Too Late for Rescue is reported (A3:147). Honored with Homestead needed for Making a Deal (A3:76) |
| 6a | Infested Farms (west of Homestead's west gate; target of the earwig eggs) | not stated | Infested Fields (A3:59-62) | Hidden Wealth trigger (A3:216) | none stated | Infested Farms: Mutagenic Ichor (Normal) / Mutated Scales (Ultimate) (SH-N:5, SH-U:5) | none | The west gate must be open (A Timely Arrival) before the eggs are reachable (A3:61). Target eggs are many and starred (A3:62) |
| 6b | Thornsbury Farm | not stated | none | Missing Diary (Daira Thornsbury, A3:209-212) | none | none | none | The diary sits on an aura-glowing book stand in ruins west of the west gate (A3:211) |
| 6c | The Conflagration (NE of the Homestead rift, green aether damage floor; not west and not past the north gate, A3:159) | not stated | none | Lost Armaments (A3:156-160) | Herald of the Flame (MAP:146) | The Conflagration: "Defeat monsters" (FG tag) (SH-N:5, SH-U:5) | Exalted Stash (CH:5) | The cannon is examined after the boss and a dialogue choice is picked to count as recovered (A3:160). Achievement Cleansing the Conflagration (A3:157) |
| 6d | Port Valbury Outskirts, Port Valbury and its sub-areas (Foundation, Old Town, High Town, Throne of Van Aldritch, Aldritch's Private Quarters) | not stated | none | none on the W001 Act 3 page | Herald of the Stars; Watcher Ordas; Jarren the Plaguewarped; Watcher Ygraad; Watcher Brandis; Overlord Van Aldritch (MAP:148-157) | Port Valbury: "Defeat monsters" (FG tag) (SH-N:5, SH-U:5) | Exalted Stash in Port Valbury Outskirts / Port Valbury, 3 alternative spots (CH:5) | The Act 3 page has no quest for this area; area placement from MAP only |
| 7 | Rotted Croplands | yes (Rotted Croplands) | Culling the Swarm (Royal Hive entry, A3:65-71); The Aetherial Farm (north to the Gruesome Harvest, A3:88-91) | Trapped and Alone, Hidden Wealth, Culling the Swarm | Swarm Queen Ravna (Hive Queen's Lair); Grand Vizier Lozakal and Grand Vizier Inixil (Royal Hive); Hive Guard Anoxis, the Tainted (Swarming Hatchery); Gollus, the Deepdweller (Den of the Lost); The Amalgamation (The Gruesome Harvest); Ballog'Nath, the Hellfire (Buried Crypt) (MAP:158-170) | Den of the Lost: "Defeat monsters" (SH-N:5, SH-U:5). Page says the queen's lair contains an offering shrine (A3:70) | Exalted Stash in Hive Queen's Lair / Skittering Den / Swarming Hatchery, 3 alternative spots; Hidden Wealth chest in Rotting Croplands (CH:5) | Royal Hive entrance is an unmarked cave in one of several candidate spots NNW of the rift, shown as "Queen's Nest" once inside (A3:69-70). Walls inside hide the shrine and a one-shot chest (A3:70, comments A3:349-351). Buried Crypt entrance is at the end of a single path N then W from the Outcasts camp south of the rift, needs dynamite (A3:221). The Aetherial Farm target is the far end of the track north of the rift going clockwise, with no rift on the way (A3:90-91) |
| 8 | Sorrow's Bastion (faction hub: Kymon's Sanctuary east over the bridge then north; Bastion of the Order west) | yes | none | all Kymon's Chosen or Order of Death's Vigil quests | none stated | none in S001 | none | Both factions use this hub (A3:257, A3:300) |
| 9 | Blood Grove | yes | Blood Harvest (rescue Lisandra, A3:114-118); Reaping What You Sow follows (A3:125-131) | A Final Salute, Lumber for the Legion, Burn the Taken, A Stranger in Need, plus faction items | Bolvar, the Bloodbinder (grove boss, often near the shrine); Rag'Nadar, the Great Maw (Ashen Waste); Wraith of Sorrows (Bone Pit); Venarius, the Backbreaker (Stonerend Quarry); Master Ravok (Kymon side) or Sister Bravna (Order side) at Fort Haron; Zaria, the Carver (Village of Darkvale) (MAP:171-186) | Blood Grove: Chthonic Seal of Binding on Normal; Chthonic Seal of Binding + Consecrated Wrappings on Ultimate (read from the entry list, SH-N:5, SH-U:5). Stonerend Quarry: "Defeat monsters" (FG tag), present on Ultimate, absent from the Normal list (SH-U:5 vs SH-N:5). Darkvale Village: "Defeat monsters" (SH-N:5, SH-U:5) | none in S001 for the grove itself | A hidden merchant near the Blood Grove rift is not shown on the route; it randomly sells some MI items and epic gear blueprints (A3:121-122). Burn the Taken, A Stranger in Need target areas listed in the quest table. The Blood Grove boss appears in the Kymon quest "Making a Stand" (A3:119-120) |
| 9a | Morton's Claim (east end of the grove, marked by "untouched meal") | not stated | none | A Stranger in Need (dynamite required) | Wraith of Sorrows (The Bone Pit) (MAP:176) | none | none | The dynamite opens the entrance; the target is at the deep NE end (A3:246-248) |
| 9b | Fort Haron (NNE of the Blood Grove rift) | not stated | none | Enemy of My Enemy (Kymon) | Master Ravok (Kymon version) or Sister Bravna (Order version) per MAP:181-182 | none | none | Kymon blessing buff given on accepting the quest (A3:275) |
| 9c | Stonerend Quarry (NE of the Blood Grove) | not stated | none | A Catalyst (Order) | Venarius, the Backbreaker (+ the quest spawn Novelia) (A3:315) | Stonerend Quarry (Ultimate list only in S001; see Gaps) | none | |
| 9d | Gryver's Mill | not stated | none | Lumber for the Legion (A3:232-235) | none | none | none | Enemies spawn when you walk near or into the mill buildings (A3:235) |
| 10 | Village of Darkvale and Darkvale Gate | yes (Darkvale Gate; a further fixed rift just beyond the boss room, A3:131) | Reaping What You Sow boss (Karroz, Sigil of Ch'thon) | none | Zaria, the Carver (village); Karroz, Sigil of Ch'thon (1st form) and Thall'Nosh, the Unraveler (2nd form) (MAP:185-188) | Darkvale Village: "Defeat monsters" (SH-N:5, SH-U:5) | Karroz's Chest in Darkvale Gate (CH:5) | The target is described as north of Sorrow's Bastion, but the real route is through the Blood Grove and Darkvale village, going southwest across the river from the grove rift, then north (A3:128-129). Pick up the drop and turn in (A3:129-130) |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Deadman's Gulch | 26-45 | 32 | 38 |
| Mountain Deeps | 26-60 | 32 | 38 |
| Prospector's Trail, Withering Fields, Homestead, Infested/Thornsbury/Elmsworth Farm, Rotting Croplands, The Gruesome Harvest | 28-60 | 35 | 42 |
| Buried Crypt, Pine Barrens, Jagged Waste, Shaded Basin, Kymon's Sanctuary, Bastion of the Order | 28+ | 45 | 65 |
| Skittering Den to Hive Queen's Lair | 28+ | 45 | 65 |
| Den of the Lost | 28+ | 50 | 70 |
| Tyrant's Hold, Forgotten Depths, Arkovian Docks | 30+ | 48 | 70 |
| Fallow Fields, Sorrow's Bastion | 30-60 | 36 | 44 |
| Blood Grove, Morton's Claim, Stonerend Quarry, Gryver's Mill, Fort Haron, Village of Darkvale, Shrine of the Forgotten God, The Bone Pit | 31-60 | 38 | 46 |
| Darkvale Gate | 33-60 | 40 | 48 |
| The Immolation, The Conflagration | 33+ | 45 | 65 |
| Port Valbury and all its sub-areas | 36+ | 55 | 75 |
| Bloodbriar's Lair | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

Claim ID prefix ST-3-. "Giver → turn-in" uses the names as written on the page. Reward lines list only what the page states.

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-3-01 | We Need Food | main | Barnabas → Douglas (page spells "Barbabas" once in A3:75) | Walk the Smugglers' Way to Homestead; finishes by talking to Douglas | none stated | Starts from Morne's Act 2 request. Turning in Ulgrim (next quest) can run in parallel | A3:41-47 |
| ST-3-02 | A Timely Arrival | main | Ulgrim → Ulgrim (at Homestead) | Clear and unlock the Homestead rift via Mountain Deeps, then report to Ulgrim, who sends you to Homestead | Opens Homestead's west gate (A3:51) | Must be done to get at later quests. Dialogue changes if you did the Act 1 side quest about the hardy cook, otherwise first meeting (A3:56) | A3:49-56 |
| ST-3-03 | Infested Fields | main | Douglas → Douglas | Destroy earwig egg nests near Homestead | none stated | After We Need Food. Targets are beyond the west gate, so A Timely Arrival must be done. Leads to Culling the Swarm | A3:58-62 |
| ST-3-04 | Culling the Swarm | main | Douglas → Douglas | Find the nest in Rotted Croplands and kill Swarm Queen Ravna and 2 others (3 fixed enemies) | +1 inventory bag; unlocks Homestead's cooking facility (A3:66-67) | Reported-turn-in bug: killing Ravna before accepting, or after her second form began, may leave it unreportable until you reset the session (A3:345-353) | A3:64-72, A3:345-353 |
| ST-3-05 | Making a Deal | main / faction | Douglas → Barnabas (Devil's Crossing) | Carry the message back to Barnabas | none stated | Needs the previous quests done and Honored with Homestead; both main and faction type (A3:76-78) | A3:73-78 |
| ST-3-06 | The Black Legion's Finest | main | Ulgrim → Captain Sommer | Speak to Captain Sommer at the foot of the stairs in Homestead | none stated | Offered after A Timely Arrival | A3:81-85 |
| ST-3-07 | The Aetherial Farm | main | Captain Sommer → Captain Sommer | Destroy the aetherial in the Gruesome Harvest (north of the Rotted Croplands rift, far end of the wheel track) | none stated | No rift en route, do it in one trip (A3:91) | A3:87-92 |
| ST-3-08 | The Way North | main (short guide quest) | Black Legion Infantryman near the NE (north) gate → Ulgrim | Go and talk to Ulgrim in Homestead | none stated | Given after The Aetherial Farm. Disappears if you accept Allies Among the Ashes first. Completes when Ulgrim gives you that quest (A3:95-98) | A3:93-98 |
| ST-3-09 | Allies Among the Ashes | main (faction choice) | Ulgrim → (completes on choosing) | Pick Kymon's Chosen or Order of Death's Vigil at the foot of the stairs | Opens Homestead's north gate on accepting (A3:102). Achievements tied to the factions (A3:111) | Trade-off between the two factions; chosen once per difficulty (3 chances). Faction relation and reputation reset between difficulties. See Choices | A3:100-111 |
| ST-3-10 | Blood Harvest | main | Captain Sommer → Captain Sommer | Find the captured farmers in the Blood Grove (centre; the page says the location may be random among several cages), talk to Lisandra, send her to Homestead | none stated | After The Aetherial Farm. Leads to Reaping What You Sow | A3:113-122 |
| ST-3-11 | Reaping What You Sow | main | Captain Sommer → Captain Sommer | Kill Karroz, Sigil of Ch'thon at Darkvale Gate, pick up the drop and report | Achievement "Blood for Blood" (A3:126) | After Blood Harvest. After the kill, take the top-right exit; a fixed rift is nearby (A3:131) | A3:124-131 |
| ST-3-12 | The Inquisitor | main | Captain Sommer → Inquisitor Creed | Talk to Creed upstairs in Homestead | none stated | Follows the previous quest; continues into Act 4 main quests (A3:137) | A3:133-137 |
| ST-3-13 | Too Late for Rescue | side | Colin → Colin | Enter Mountain Deeps and find Dahlia | Reporting adds Homestead as a faction with 100 reputation (A3:147) | Requires A Timely Arrival accepted. Can be reported at Homestead if not taken in Deadman's Gulch, but the directions in dialogue are then off (A3:148-149) | A3:141-149 |
| ST-3-14 | A Familiar Face | side | Isaiah → Isaiah | Talk to Isaiah in Homestead | Unlocks Isaiah's shop (A3:152) | Only happens if you let Isaiah live in the Act 2 quest "Vengeance". If you killed him, the quest does not occur and the daughter attacks in Act 2 territory (A3:153-154) | A3:150-154 |
| ST-3-15 | Lost Armaments | side | Weaponmaster Borov → Borov | Recover the lost cannon in the Conflagration | Achievement "Cleansing the Conflagration" (A3:157) | Needs A Timely Arrival done. Kill the boss, examine the cannon, choose the dialogue option, then report (A3:158-160) | A3:155-160 |
| ST-3-16 | Manticore Venom | side | Deathmark Cadris (page: Cadris) → Cadris | Get a manticore venom gland from a Manticore Wastestalker in Jagged Waste | Rare 1H sword Manticore Longsword; magical enhancement Manticore Venom (A3:181-182) | Only quest of the chain that must be accepted before the kill (A3:164) | A3:178-184 |
| ST-3-17 | Ol' Bloodbriar | side | Cadris → Cadris | Kill Ol' Bloodbriar in Shaded Basin | none stated (boss drops unique MI per A3:171) | Follows Manticore Venom. Lair entrance random in Shaded Basin and not marked (A3:189) | A3:185-191 |
| ST-3-18 | Pride of the Jagged Waste | side | Deathmark Valor ("Valar") → Valor | Kill Mogara in Jagged Waste (SW part, due west of the Pine Barrens rift) | none stated | The kill flag is set internally even if the quest is not yet accepted (A3:164-166) | A3:192-195 |
| ST-3-19 | The Gloomweaver | side | Valor → Valor | Find Ungoliax in the Forgotten Depths cave in Shaded Basin | none stated | After Pride of the Jagged Waste. Entrance is marked on the map and starred while the quest is active (A3:199-200) | A3:196-200 |
| ST-3-20 | The Groble Tyrant | side | Valor → Valor | Kill Bloodfeast the Ruthless in Tyrant's Hold | Crafting material Ancient Heart (A3:203) | The fortress is NE beyond Shaded Basin; no quest star (A3:205) | A3:201-205 |
| ST-3-21 | Missing Diary | side (auto-start) | automatic → Daira Thornsbury at Homestead | Pick up Daira's diary in Thornsbury Farm ruins, bring it back to Daira | none stated | Journal item stays after the hand-in (A3:212). Also a prerequisite for the secret quest in SD (SD:22) | A3:208-212 |
| ST-3-22 | Hidden Wealth | side (auto-start) | automatic → none | Find the hidden treasure (west end of the Rotted Croplands, north part, needs dynamite) | Achievement "Hidden Wealth" (A3:215) | Triggered by reading the journal "Martos Everbrook's Last Will" found on a corpse in one of 4 shacks in Infested Farms or Rotted Croplands (A3:216). The page does not list the 4 locations. Cannot be opened without reading it (A3:218). Comment says the will does not spawn at all in some sessions (A3:337) | A3:213-218, A3:337, A3:348 |
| ST-3-23 | Trapped and Alone | side | Callista → (not stated) | Find the girl Callista in an old tomb (Buried Crypt) | none stated | Needs dynamite. Entrance path is from the Outcasts camp south of the Rotted Croplands rift. Your answers to the girl produce one of 2 endings (A3:223). Elara's journal in the camp (A3:222) | A3:219-223 |
| ST-3-24 | A Final Salute | side | Scout Captain Lizel → Lizel | Collect insignia from fallen Black Legion soldiers in the Blood Grove | none stated | Needs Blood Harvest accepted; more insignia than needed are placed and starred (A3:228-230) | A3:226-230 |
| ST-3-25 | Lumber for the Legion | side | Sergeant Seliv → Seliv | Clear Gryver's Mill in the Blood Grove | none stated | Needs Blood Harvest accepted (A3:233) | A3:231-235 |
| ST-3-26 | Burn the Taken | side | Nathaniel → (not stated) | Free Laria or burn her; side with Nathaniel or Laria | Nathaniel's side: Witch's Spellblade (rare dagger, fire-themed). Laria's side: Witch's Effigy (rare off-hand with pet bonuses for casters) (A3:238, A3:243). With AoM, saving Laria leads on to Act 5 (A3:239) | Either/or. The captors count as Homestead's faction but killing them does not lower reputation (A3:242). Four NPCs southwest of the grove centre, east side of the path north of the Sorrow's Bastion rift (A3:240-241) | A3:236-243 |
| ST-3-27 | A Stranger in Need | side | Myra | Bring 1 dynamite to Myra Finnegan at Morton's Claim | none stated | Needs 1 dynamite; clear what is behind the dynamite-opened entrance to finish (A3:245-248) | A3:244-248 |
| ST-3-28 | The Prophet's Call | faction (Kymon) | Brother Mortea → Brother Elvias | Talk to Brother Elvias at Kymon's Sanctuary | none stated | Offered only after choosing Kymon in Allies Among the Ashes. Sanctuary is east across the bridge from the Sorrow's Bastion rift then north (A3:256-257) | A3:253-257 |
| ST-3-29 | Prove Yourself to the Cause | faction (Kymon) | Brother Elvias → Brother Elvias | Collect 3 Chthonic Seals of Binding | none stated (turn-in count 3, A3:261) | Drops come from Ch'thonic enemies in the Blood Grove onwards; can be farmed by respawning the grove boss (A3:262-263) | A3:259-263 |
| ST-3-30 | Making a Stand | faction (Kymon) | Brother Elvias → Elvias | Kill Bolvar, the Bloodbinder | none stated | Counts even if killed before accepting (A3:269) | A3:265-269 |
| ST-3-31 | Enemy of My Enemy | faction (Kymon) | Brother Elvias → Elvias | Kill Master Ravok at Fort Haron (NNE of the Blood Grove rift) | A timed buff "Kymon's Blessing" on accepting (A3:275). A comment says it is a one-time anti-Ch'thon/undead buff (A3:355) | | A3:271-275, A3:355 |
| ST-3-32 | The Sacred Ashes (Kymon version) | faction (Kymon) | Father Kymon → Father Kymon at Sorrow's Bastion | Bring the ashes of Archon Barthollem from his tomb in Act 4 (from Asterkarn Valley rift go NE into Fort Ikon's walls then NW) | none stated | On the Kymon side the boss at the tomb is Malkadarr, who drops the ashes (A3:282) | A3:277-282 |
| ST-3-33 | Braving the Void | faction (Kymon) | Father Kymon → Father Kymon | Destroy Bane'Gargoth at the Obsidian Throne (via Forsaken Wastes from Plains of Strife, then far NW) | none stated | | A3:284-288 |
| ST-3-34 | Kymon's Secret | faction (Kymon) | Father Kymon → Father Kymon | Find Korvaak's Eye: kill Shalanatu at the deepest point of the Tomb of Korvaak (east of Asterkarn Valley rift) | none stated | Deepest room needs the quest active (A3:293). Comment says it needs Honored or higher (A3:344). Another comment says the eye drops from the boss behind a hidden door by Harvoul (A3:336) | A3:290-293, A3:336, A3:344 |
| ST-3-35 | Seeking the Order | faction (Order) | Haruv → Master Valuk | Talk to Master Valuk | none stated | After choosing the Order. Bastion is west of the Sorrow's Bastion rift (A3:299-300) | A3:296-300 |
| ST-3-36 | Worthy of the Order | faction (Order) | Master Valuk → Valuk | Retrieve Malkadarr's body in the central Blood Grove (pale blue glow) | none stated | No keeper boss, but the area boss Bolvar roams the same area (A3:304-305) | A3:302-305 |
| ST-3-37 | Seals of Binding | faction (Order) | Master Valuk → Valuk | Collect 3 Chthonic Seals of Binding | none stated | Easier to gather in Blood Grove to Darkvale, and Act 1's Sanctuary of the Fallen (page wording) (A3:310) | A3:307-310 |
| ST-3-38 | A Catalyst | faction (Order) | Master Valuk → Valuk | Collect aetherial essence in Stonerend Quarry's deepest part (NE of the Blood Grove) | none stated | Quarry has Venarius plus a quest-only spawn Novelia (A3:314-316) | A3:312-316 |
| ST-3-39 | The Sacred Ashes (Order version) | faction (Order) | Keeper of the Great Tome → Keeper (Sorrow's Bastion) | Bring ashes from the Archon's tomb in Act 4, past Asterkarn Valley | none stated | On the Order side the boss is Archon Barthollem who drops the ashes (A3:321) | A3:318-321 |
| ST-3-40 | Service Beyond Death | faction (Order) | Keeper of the Great Tome → Keeper | Help revive Malkadarr: open the iron gate inside the Bastion, kill all waves in the room, report | none stated | | A3:323-327 |
| ST-3-41 | The Search for Uroboruuk | faction (Order) | Keeper of the Great Tome → Keeper | Find clues to Uroboruuk's disappearance at Craig's Crags in East Marsh (east of Burrwitch Village); kill the Uroboruuk guardian, deliver his memo | none stated | Achievements about Uroboruuk's disciples on the Order path are mentioned at A3:111 | A3:329-333 |

### Choices and missables

1. Allies Among the Ashes (Kymon's Chosen vs Order of Death's Vigil). Trade-offs; one selection per difficulty, 3 total across Normal/Elite/Ultimate; relation and reputation reset (A3:104-105). Accepting the quest opens the north gate, so you may delay the choice and fight on with both factions fighting beside you; once the common enemies are gone they fight each other (A3:105-108). Without a faction you cannot enter some shrine maps, you skip the faction quest and text XP, and you miss achievements "Servant of Empyrion" / "Disciple of Uroboruuk" (one side) and "Champion of the Order" / "Chosen of Kymon" (the other) (A3:109-111; mapping of achievement to side not stated). Comment: faction quest accepts are not synced in a party (A3:338). Another comment hints oil (fire/cold) over enhancers if you own DLC, or the one-time buff, as decision criteria (A3:354-355).
2. Burn the Taken: Nathaniel (fire dagger) or Laria (caster off-hand with pet bonuses) (A3:238-243). Saving Laria extends in Act 5 if AoM is installed (A3:239).
3. Trapped and Alone: the answers you give the girl branch to 2 outcomes; the page does not say what they are (A3:223).
4. A Familiar Face only appears if Isaiah was spared in the Act 2 quest Vengeance (A3:153-154). Killing him prevents it.
5. The Way North vanishes if Allies Among the Ashes is accepted before it (A3:96-97).
6. Too Late for Rescue: dialogue directions only match when taken in Deadman's Gulch (A3:148-149).
7. Culling the Swarm: killing Ravna before accepting, or accepting after her second form begins, can leave the quest unreportable (comments A3:345-353; fix: re-session and kill again).
8. Hidden Wealth: cannot open the treasure without first reading the will; the will may not spawn in some sessions (A3:218, A3:337).
9. Pine Barrens chain: Manticore Venom must be accepted before the kill; the other kills register without the quest (A3:164-166). The one-way exit of Tyrant's Hold sends you back to the Pine Barrens rift, so explore Arkovian Docks (FG) deliberately (A3:170).
10. Kymon's Secret: the deepest room of Korvaak's tomb requires the quest first (A3:293); comment says Honored or above is also needed (A3:344).
11. Per-difficulty shrine differences: Elite lacks Sanctum/other Ultimate-only shrines (SH-U header); in Act 3 the only difference between Normal and Ultimate lists is the missing Stonerend Quarry on Normal and different costs (SH-N:5 vs SH-U:5).
12. Making a Deal needs Honored with Homestead (A3:76).

### Gaps

- The page gives no enemy level ranges for Act 3 areas except the general comment that the Pine Barrens through Arkovian Docks block is much higher level than the Homestead side (A3:175); no numbers are stated.
- Rewards are "not stated" for most main and faction quests (experience, items). The page records only bag, cooking unit, achievements, buff and item reward lines shown above.
- Faction quest "Allies Among the Ashes" achievement names: the page gives four names (A3:111) but does not pair them to sides.
- The four shack locations for Hidden Wealth are not listed (A3:216).
- Ravna's two other fixed enemies are not named (A3:68). MAP gives Grand Vizier Lozakal / Inixil for Royal Hive (MAP:161-162) but does not tie them to the quest; unconfirmed.
- Order of exploration after Homestead (Rotted Croplands / Blood Grove / Pine Barrens branch / Conflagration) is not stated; the table order follows the quest chain.
- Port Valbury area has no quest on this page; MAP says Port Valbury and Throne of Van Aldritch exist and S001 gives a shrine and a chest there.
- Shrine restore costs: Normal vs Ultimate lists differ. Normal: Forgotten Depths = Serrated Spike, Tyrant's Hold = Searing Ember, Infested Farms = Mutagenic Ichor; Ultimate: Vicious Jawbone, Enchanted Flint, Mutated Scales; Blood Grove adds Consecrated Wrappings on Ultimate (SH-N:5, SH-U:5). Elite costs are not captured.
- Stonerend Quarry shrine absent from the Normal list but present on Ultimate; the SH-U header implies it also exists on Elite (not in its Ultimate-only list); not otherwise confirmed.
- The wiki says a Tyrant's Hold dynamite chest exists (A3:174); S001 shows an Exalted Stash there. Whether these are the same chest is not stated. The A3 "queen's lair holds a shrine and a one-shot chest" (A3:70) matches S001's Den of the Lost shrine and Hive Queen's Lair stash, but the page names no area for the shrine.
- Boss spelling conflict: A3 calls the quest giver "Barnabas" (A3:43) and "Barbabas" (A3:75), the same NPC; I treated it as Barnabas.
- Which boss in A3:119 means the Blood Grove area boss "Bolvar" (the page writes "Volva") is a transliteration difference; MAP gives Bolvar (MAP:171).
- Names in Japanese transliteration that I could not confirm in English: Morne (A3:44), Daira, Lizel, Seliv, Haruv, Mortea, Elvias, Callista.

---

## W001 Act 4 — The Chthonic Menace (GrimTools Act 4; base game)

Hub: Fort Ikon (A4:59-62, A4:66). Prerequisite: the Act 3 quest Reaping What You Sow (Karroz at Darkvale Gate) then talking to Sommer and Inquisitor Creed (A4:59-61). The journey from Darkvale Gate to Fort Ikon goes through Asterkarn Mountains, Road and Valley and has no main quest in between (A4:62-63).

End/unlocks: killing the final boss ends the main story. There is no movie or text saying so, only the subtitle that the next difficulty is available (A4:30-33). The next difficulty is selectable from the main menu. If you do not quit, Creed at Fort Ikon gives a legendary item on report (A4:35-36); at low level the reward may be epic or nothing, so the page suggests reporting on Normal after reaching level 50 on Elite (A4:36). With AoM, talking to Creed further after the reward starts the Act 5 movie (A4:39-40). Act 5's start temporarily disables the Spirit Guide on that difficulty (A4:42). A movie bug exists (A4:41).

Also recommended before leaving: do the hidden quest that gives an attribute/skill point, "The Hidden Path" (A4:37; named by the comments A4:151-152 and by GQ:5-7). The Hidden Path "Third Shrine" gives 1 attribute point, "Speak to Keeper" gives 1 skill point (GQ:5-6, GQ:11-12); these appear in the Normal and Elite lists too (GQ:3-7). Whether this lies in Act 4 or earlier is not stated on this page.

Rift points listed: Asterkarn Mountains, Asterkarn Road, Asterkarn Valley, Fort Ikon, Gates of Necropolis, Necropolis Interior (A4:16-27).

### Areas in route order

| # | Area (EN name) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes | Shrines (S001) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Asterkarn Mountains | yes | none (A4:62-63) | none | none stated | none | none | long walk from Darkvale Gate |
| 2 | Asterkarn Road | yes | none | none | none stated | none | none | |
| 3 | Asterkarn Valley | yes | none | Kymon's Secret and Sacred Ashes targets start from this rift: Tomb of Korvaak is east, the Archon's tomb NE (A3:281, A3:292) | Ragrathar Rageblood; Harvoul, the Earthshaker (Tomb of Korvaak) (MAP:217-219) | Asterkarn Valley: Cracked Lodestone (Normal) / Amber (Ultimate). Mogdrogen's Shrine: cost read as Runed Stone of Mogdrogen, Spirit of Mogdrogen, Ancient Heart (both lists; ambiguous list split) (SH-N:6, SH-U:6) | none | A comment says a hidden door near Harvoul leads to the boss who drops Korvaak's Eye (A3:336) |
| 4 | Fort Ikon (hub) | yes | A Forgotten Evil (talk to Creed), Betrayal at Fort Ikon (kill Commander Lucius in the Armory), The Necropolis | Precious Resources, The Aetherial Witch, Cult Activity; Outcast and Black Legion faction quests | Commander Lucius (Armory); Malkadarr or Archon Barthollem (tomb, per faction); Nacrathan, the Timeless (Lost Tomb of the Damned) (MAP:221-229) | Tomb of the Damned shrine in Lost Tomb of the Damned: Ancient Heart on Normal; Ancient Heart + Tainted Brain Matter + (page order) Blood of Ch'thon on Ultimate; the SH-U header says Elite uses Ancient Heart + Blood of Ch'thon (SH-N:6, SH-U:6) | none | Armory is NW of the fort (A4:69). Commander Lucius is a front-line commander possessed by an aetherial (A4:67-68) |
| 4a | Fort Ikon Armory | no | Betrayal at Fort Ikon | Precious Resources (supplies in a chest along the north wall) (A4:89-90) | Commander Lucius | none | none | Fight with the supply quest in the same trip (A4:88) |
| 4b | Fort Ikon Prison | no | none | The Aetherial Witch; Outcast faction quests | none | none | none | The cell is just west of the main camp (A4:95) |
| 4c | Tomb of Archon Barthollem / Lost Tomb of the Damned | no | none | The Sacred Ashes (A3 quests) | Malkadarr (Kymon path) or Archon Barthollem (Order path) (MAP:222-224) | see row 4 | none | |
| 5 | Plains of Strife, The Forsaken Wastes, Obsidian Throne | not stated | none (the way to the Necropolis, A4:74) | Braving the Void target (Kymon, A3:288) | Loxmere Nightmage (level 60+ per MAP:231); Bane'Gargoth (Obsidian Throne) (MAP:233) | none | Exalted Stash in the Obsidian Throne, 5 alternative spots (CH:6) | Aether resistance is essential here and in the first half of the Necropolis (A4:75). Obsidian Throne reached from Plains of Strife via the Forsaken Wastes then far NW (A3:288) |
| 6 | Gates of Necropolis, The Black Sepulcher | yes (Gates of Necropolis) | The Necropolis (talk to Ulgrim at the Necropolis, A4:72-73) | none | Plagius, the Decrepit (Black Sepulcher) (MAP:236) | Necropolis: "Defeat monsters" (Gates of Necropolis); Black Sepulcher: Roiling Blood (Normal) / Hollowed Fang (Ultimate) (SH-N:6, SH-U:6) | none | |
| 7 | Necropolis Interior | yes | The Bane of Cairn: destroy 3 blood wagons, which opens the Tomb of the Watchers, then stop Loghorrean (A4:78-82) | none | Bane'Galgalor (Tomb of the Watchers); Bloodlord Thalonis (Seal of the Loghorrean); Loghorrean, the Voice of Ch'thon (Edge of Madness; 3 phases) (MAP:238-242) | Tomb of the Watchers: "Defeat monsters" (FG tag) (SH-N:6, SH-U:6) | Exalted Stash in Necropolis Interior, 3 alternative spots; Loghorrean's Corruption in Edge of Madness (CH:6) | Main story ends after the final boss (A4:30-33) |
| 8 | Bastion of Chaos (side area) | not stated | none | Black Heart of the Void target (key door) | Balok'Anatu; Zal'Naroth and Harak'Bargoth (Fields of Despair); Lagoth'Ak (two level versions); Shar'Zul (MAP:243-249) | Bastion of Chaos: "Defeat monsters" (SH-N:6, SH-U:6). Ultimate adds Sanctum of the Immortal (cost Skeleton Key; area marked "???") (SH-U:6); the SH-U header lists it as Ultimate-only | Exalted Stash, 3 alternative spots (CH:6) | Obsidian shard is behind a locked door, a skeleton key is needed (A4:134-135) |
| 9 | Eastmarsh (Act 1 area) | | none | Wrath of the Beast target | Kalis Ka (Eastmarsh deepest part) | East Marsh has a shrine (A4:125); S001 lists Craig's Crags shrine in Act 1 | none | Collect the shrine first (A4:125) |
| 10 | Steps of Torment (Act 2 area, under Act 4 by quest) | | none | Secrets of the Lost target | Shade of Elnadrin | not in this act | none | Locked door, skeleton key (A4:129-130) |
| 11 | Port Valbury (Act 3 area) | | none | The Outcast's Revenge target | Archivist Theron | Port Valbury shrine appears in the Act 3 list | | Entry needs a skeleton key (A4:140-141) |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Asterkarn Road | 30+ | 50 | 60 |
| Asterkarn Valley | 33-60 | 40 | 48 |
| Fort Ikon Armory, Fort Ikon Prison, Plains of Strife | 34+ | 42 | 50 |
| Tomb of Archon Barthollem, Lost Tomb of the Damned, Tomb of Korvaak | 33+ | 45 | 55 |
| Forsaken Wastes, Obsidian Throne, Ashen Waste, Bastion of Chaos | 33+ | 45 | 55 |
| Gates of Necropolis | 35+ | 45 | 55 |
| The Black Sepulcher | 35+ | 50 | 70 |
| Necropolis Interior | 36+ | 46 | 56 |
| Seal of the Loghorrean, Edge of Madness | 36+ | 48 | 58 |
| Asterkarn Mountains, Fort Ikon, Tomb of the Watchers | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

Claim ID prefix ST-4-.

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-4-01 | A Forgotten Evil | main | Inquisitor Creed → Creed at Fort Ikon | After Karroz, report to Sommer, who tells you to speak to Creed; talk to Creed, then meet him at Fort Ikon after the long trek | none stated | No main quest events on the walk (A4:62-63) | A4:58-63 |
| ST-4-02 | Betrayal at Fort Ikon | main | Inquisitor Creed → Creed | Kill Commander Lucius (possessed by an aetherial) who holds the armory NW of the fort | none stated | Must be done to pass through the Plains of Strife to the Necropolis (A4:68-69) | A4:65-69 |
| ST-4-03 | The Necropolis | main | Creed → Ulgrim (at the Necropolis) | Fight through Plains of Strife and the first half of the Necropolis | none stated | Aether resistance essential (A4:75) | A4:71-75 |
| ST-4-04 | The Bane of Cairn | main | Ulgrim → Creed | After securing the inner rift, destroy 3 blood wagons; this opens the Tomb of the Watchers; stop Loghorrean | none stated | Page text names no boss here; MAP names Loghorrean for Edge of Madness (MAP:242) | A4:77-82 |
| ST-4-05 | Precious Resources | side | Weaponmaster Edric → (see choice) | Recover supplies from a chest on the north wall of the Fort Ikon Armory | +1 inventory bag (A4:87). Reputation of +500 (or +X% with a mandate-type item) to the side you deliver to, -250 to the other (A4:91) | Deliver either to Fort Ikon (Black Legion) or to Homestead (A4:90). Armory is shared with Betrayal at Fort Ikon | A4:84-91 |
| ST-4-06 | The Aetherial Witch | side / faction branch | Captain Reeve → (talk to Anasteria in the Fort Ikon prison) | Speak to Anasteria in the prison west of the fort | Opens the Outcast faction branch (A4:94) | Ally: hear her out and end with the line "I will oppose Reeve" (A4:96). Kill: choose to attack at any time, becomes an enemy faction (A4:97). Only a kill leads to Cult Activity (A4:98) | A4:92-98 |
| ST-4-07 | Cult Activity | side | Captain Reeve → (not stated) | Kill the cult priests in Korvaak's Tomb | none stated | Only after killing Anasteria (A4:98-100) | A4:99-101 |
| ST-4-08 | Legion Retribution | faction (Black Legion) | Spellbreaker Moira → (not stated) | Kill the Herald of Destruction in The Immolation (entrance through the aether river zone NE of the Deadman's Gulch rift; page text says that) | not stated | Needs Honored or higher with the Black Legion (A4:106). Lots of aether floor and crystals, aether-type enemies and endless gazers, so bring aether and lightning resistance, speed and life (A4:110-113). Location column says Fort Ikon but the text describes Deadman's Gulch | A4:105-113 |
| ST-4-09 | Power of our Enemies | faction (Outcast) | Anasteria → Anasteria | Collect an Ancient Heart, Blood of Ch'thon and Tainted Brain Matter | none stated | Hearts mainly from beast hero-level and up, blood from Ch'thonic, brain from humans (A4:118). If short, open dynamite chests, or have Horus in the Necropolis convert items (A4:119-120) | A4:115-120 |
| ST-4-10 | Wrath of the Beast | faction (Outcast) | Anasteria → Anasteria | Get a Bonehunter's Fang from Kalis Ka in the deepest part of East Marsh | none stated | Clear the East Marsh shrine first for an easier fight (A4:125) | A4:122-125 |
| ST-4-11 | Secrets of the Lost | faction (Outcast) | Anasteria → Anasteria | Obtain the record "Untold Fate" from Shade of Elnadrin behind a locked door in Steps of Torment | none stated | Skeleton key needed (A4:130). A comment reports the turn-in can stay unavailable; one reply suggests quest item picked up on another difficulty (A4:162-165) | A4:127-130, A4:162-165 |
| ST-4-12 | Black Heart of the Void | faction (Outcast) | Anasteria → Anasteria | Get the pulsing obsidian shard from behind a locked door in Bastion of Chaos | none stated | Skeleton key needed (A4:135) | A4:132-135 |
| ST-4-13 | The Outcast's Revenge | faction (Outcast) | Anasteria → Anasteria | Collect Archivist Theron's head from Port Valbury | none stated | Needs Honored with the Outcasts (A4:137). Needs a skeleton key to enter (A4:141). With AoM, finishing this moves Anasteria to Malmouth (A4:142) | A4:136-142 |

### Choices and missables

1. Precious Resources: deliver to Fort Ikon / Black Legion, or to Homestead; +500 to the target and -250 to the other (A4:90-91).
2. The Aetherial Witch: befriend Anasteria (unlocks the Outcast faction quests) or kill her (unlocks Cult Activity) (A4:94-98). Whether both can be done on different difficulties is not stated.
3. Final boss: killing him ends the story without notice; the next difficulty then becomes available (A4:30-33). Report to Creed for a legendary only if you did not close the game; level too low gives an epic or nothing (A4:34-36).
4. AoM: Act 5 start disables the Spirit Guide on that difficulty, and the page suggests that staying on Normal into Act 5-6 is optional (A4:42-47).
5. Outcast faction quests need skeleton keys for Secrets of the Lost, Black Heart of the Void and The Outcast's Revenge (A4:130, A4:135, A4:141).
6. The Hidden Path (mentioned by the page without naming it, A4:37; named by the comments A4:151-152): worth doing on every difficulty according to the S001 list (GQ:5-6). Ultimate adds more point quests (GQ:8-22).
7. Quest items from another difficulty may block turning in Secrets of the Lost (comment A4:165).

### Gaps

- The page never names the Act 4 final boss in the main-quest table (the names were removed from the page after a spoiler complaint, A4:156-157); MAP gives Loghorrean at Edge of Madness (MAP:242).
- No rewards are given for the main quests, for Cult Activity, The Aetherial Witch's outcome, Legion Retribution, or any Outcast quest.
- Faction thresholds: Legion Retribution says Honored+ (A4:106); Outcast's Revenge Honored+ (A4:137); earlier Outcast quests "from a certain reputation" (A4:102) with no figure.
- Lost-quest-giver names: Spellbreaker Moira, Weaponmaster Edric, Captain Reeve as given by transliteration; unconfirmed English spellings.
- Whether Precious Resources can be repeated per difficulty (reputation resets) is not stated.
- Enemy level ranges are not stated.
- The Act 4 page lists Legion Retribution under location Fort Ikon yet its body text points to Deadman's Gulch (Act 3) region, and The Immolation is also in the MAP Act 3 list (MAP:139). Unclear which is right.
- Shrines: the Asterkarn Valley / Mogdrogen's Shrine cost list could be 3 or 2 items; the mapping of "Ancient Heart" to each is ambiguous. On Ultimate the Tomb of the Damned shrine costs Ancient Heart, Blood of Ch'thon, Tainted Brain Matter; SH-U's header says Elite uses Ancient Heart and Blood of Ch'thon only. Black Sepulcher cost differs Normal vs Ultimate.
- Chest counts: Ultimate has 1 more one-shot chest than Normal in the whole game (CH header); which area is not captured.

---

## Secret quest: The Story of D ("D" no Na no Moto ni) (AoM only, Ultimate only; GrimTools Act 5-6 areas)

Page: SD. Claim IDs ST-S-d-NN. Whole event line is Ultimate only, uses internal flags not a normal quest log, and has very strong enemies; the page warns of major spoilers (SD:9-11). The page marks it as AoM-only content (SD:6).

### Steps (quest-style table)

| Claim ID | Step | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-S-d-01 | 1. Replay (prerequisite) | secret | none | Complete the Act 3 quest Missing Diary first (ST-3-21) | none | A comment says the Blazeheart-like prerequisite step is not needed for steps 2 onward (comment: reached Loroch without Blazeheart, Missing Diary done) (SD:105) | SD:21-22, SD:105 |
| ST-S-d-02 | 2. Remembrance | secret | none | In Devil's Crossing, walk around the corpse of the monster in front of the gate; a message appears and a rare amulet "Sadina's Token" (page: Sadina's keepsake) lands in your inventory | Rare amulet "Sadina's Token" | One per character; ordinary item, can be sold or dropped. If lost, pass one from another character via the shared stash (that character can then no longer advance this quest, because the item is lost later) (SD:25-28) | SD:23-28 |
| ST-S-d-03 | 3. Heart | secret | Nane's hideout / smith | Finish the Act 5 quest "Gloomwald's Hidden Cache" (page: the Gloomwald hidden stash), enter where Nane hides supplies; one level deeper is a dedicated blacksmith who crafts the Dark Heart ("Heart of Darkness") | Crafted item Dark Heart | Can craft any number with materials (SD:33). Smith location is a link to a GrimTools map marker (SD:34) | SD:29-34 |
| ST-S-d-04 | 4. Encounter | secret | none | Go to Desolate Wastes north of Barrowholm past Ratosh's altar; near the northern end (west of the rift leading to Void's Edge) is an altar. With the Dark Heart in your inventory, an old urn appears; break it for the Mythical item Storm Heart | Mythical Storm Heart | One per character; ordinary item (SD:39). Urn appears roughly left-up of centre of Desolate Wastes, upper left of the shrine, reached via the rift at Ratosh's altar (SD:40-41). Keep all three items equipped or in the inventory (SD:42) | SD:35-42 |
| ST-S-d-05 | 5. Ritual | secret | none | Picking up the Storm Heart spawns a bright blue walking dead called Flamond Brew SW or SE of the Malmouth Outskirts rift (random spawn spots). Lead him to the circle beside the shrine in southeast Malmouth Outskirts; an aetherial rift appears | Rift persists for that character across sessions (SD:48) | Spawn point is fixed at session start and unknown until it appears. Flamond is a normal champion-type enemy: if your attacks kill him you must reset the session. Avoid always-on AoE and retaliation builds; walk back and clear trash first; pet builds should clear the area, remove pet-bonus gear and dismiss pets (SD:46-53) | SD:43-53 |
| ST-S-d-06 | 6. Deja vu | secret | ghost in Mournedale | Entering the rift leads to north-west Mournedale (area name from page), where a ghost needs 3 items: the witch's pendant (Sadina's Token), a source of great darkness (Dark Heart), and a weapon forged by a master of death (Storm Heart). Give them to open a permanent fixed rift to the Sanctum of the Chosen; the shrine there takes 1 skeleton key and a hidden door behind it leads to the Edge of Reality | Permanent rift | Items can be passed through the shared stash; your own Token and Dark Heart are consumed when the rift opens (SD:58-60). The Sanctum of the Chosen shrine takes 1 skeleton key (SD:61; S001 lists the Act 6 shrine "Sanctum of the Chosen" with cost Skeleton Key, SH-U:7) | SD:54-62 |
| ST-S-d-07 | 7. Master | secret | none | The Edge of Reality is chaotic with Act 5-6 enemies and crawling rocks that chase you; they are not enemies, cannot be killed with normal attacks, only with retaliation. Go on to a place like Devil's Crossing overrun by aetherials, where "Not a Clone of John Bourbon" vanishes after a few lines. In a mid-way Act 5 area, a path west through a blood river leads on (personal rifts unusable beyond it, so set one first). Kill the plant "Root of All Evil", enter the aetherial rift, then fight the final boss (level 112 when the player is 100) | A unique set piece (see rewards) | Very high damage and fast multi-hit melee area skills. Drawn-out fights bring summoned minions. Melee builds need a lot of sustain; ranged kiting is easier. Details on a separate boss page (not captured) | SD:63-84 |
| ST-S-d-08 | Rewards | secret | none | Final boss drops one random piece of a 4-piece set on each kill: Loroch's Gaze (head), Loroch's Cape (shoulders), Loroch's Coat (chest), Loroch's Boots (feet) (page names "Loroch"/"ローカー") | One random set piece per kill (SD:87) | The four human-type "Rift-Claimed Follower" heroes at fixed spots in the Edge of Reality drop the four pieces of the "Gift of the Dark" set. Each hero is tied to one piece (order from the entrance: head, chest, arms, shoulders), so camping one spot never completes it (SD:92-95). The rewards are not obtainable from other endgame content (SD:96) | SD:85-96 |
| ST-S-d-09 | Replays | secret | none | The hidden route stays open per comments; "Not a Clone of John Bourbon" appears only once; the side-path boss can be fought repeatedly | none | Comment, not page text: SD:98-99; current boss is harder than before (SD:100-101) | SD:98-101 |

### Choices and missables

- Step 2 and 4 items are one per character; lost items can be borrowed from another character via the shared stash (SD:26-28, SD:39-40).
- Step 6 consumes your own Sadina's Token and Dark Heart at the ghost; borrowed items work for progress (SD:58-60).
- Flamond Brew dying to your own hits resets the attempt (SD:50-52).
- Event is Ultimate only (SD:9).

### Gaps

- Exact pickup trigger for Sadina's Token: no coordinates, only "around the corpse in front of the gate" (SD:24).
- The final boss is called "that person" in the page; the name appears only in the reward names (SD:76, SD:88-91). Its level is 112 at player level 100 (SD:76).
- The mechanical value of rewards (set bonuses) is not stated.
- The page links to a boss strategy page that is not in the inputs (SD:84).
- Relation of this event to GrimTools Act 5-6 areas: Gloomwald, Desolate Wastes (Act 5), Malmouth Outskirts, Sanctum of the Chosen (Act 6) are named; no S001 quest list covers it. The quest list GQ lists "The Other You" for AoM (GQ:12), which may be a different event.
- Whether Missing Diary completion is genuinely required: SD:22 says yes, comment SD:105 says reaching the boss was possible without Blazeheart (a different item) and with Missing Diary done, so there is no conflict.
- A comment says the ritual rift persists across sessions (SD:108-109); whether it persists after quitting the game is only answered with a very short reply.

---

# Act group a56: W001 Act 5, Act 6, secret quest "Stormheart"

Sources (relative to research/source-notes/raw/): W001 = W001-wikiwikijp-quests-act5.md (A5), -act6.md (A6), -story-of-the-stormheart.md (SH); area names from W001-wikiwikijp-quests-mapname.md (MAP, lines 218-273); S001 = GrimTools shrines (normal "SHN", ultimate "SHU"), one-shot chests normal ("CH"), quests ("SQ").
Conventions: "Ult only" means the S001 ultimate shrine list has it and the normal list lacks it; the SHU header says Elite lacks Den of the Ancient, Barrowholm Mine, The Infestation and Sanctum of the Chosen (Act 6) too (SHU:2). Restore costs are given as Normal / Ultimate where the two lists differ; the Elite cost is only known to differ for Tomb of the Damned (not in these acts), so assume Elite = Ultimate costs only where stated; otherwise "Elite cost not stated". Tonic names are given as the page gives them (Japanese only, no English names on the page). The page's diamond mark before rewards: the page header defines it as "AoM-only content" (A5:7), but it is used in front of rewards and notes.

---

## W001 Act 5 — The Coven of Ugdenbog and the Edge of Madness (GrimTools Act 5; AoM)

Hub: Fort Ikon (the page gives only アイコン砦; EN name not on page) and the Coven's Refuge; Barrowholm is the second settlement. Start: finishing Act 4 gives an automatic quest from Inquisitor Creed (A5:28-37). Which quest depends on whether Acts 1-2 main quests were done (see Choices). End: Along the Void's Edge, ending in Void's Edge, leads on to Act 6 (Malmouth). The page does not state an explicit hand-off line to Act 6; Act 6's first quest is given by Urgrim at Lone Watch (A6:27-28).
Rift list on page (A5:15-25): Gloomwald, Gloomwald Crossing, Coven's Refuge, Ugdenbog, Barrowholm.

### Areas in route order
Order is from the main-quest flow plus the area tree in MAP; where the sequence between faction/side areas is not given it is "order from page layout".

| # | Area (EN) | Rift? | Main quest beats | Side/faction/secret quests here | Named bosses / heroes (MAP) | Shrines (S001) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Fort Ikon (JA アイコン砦; EN not on page) | not stated | Return to Inquisitor Creed, or Devil's Crossing Needs You; Desperate Measures given by Creed (A5:28-43) | Lost Father (Amara) (A5:72-74) | none listed | none | none | Amara is only at Fort Ikon until the player first leaves; afterwards she is reported to have moved to Devil's Crossing (comment, A5:136-137). Start-quest variant depends on Act 1-2 main quests (A5:34-37) |
| 2 | Gloomwald (+ Decrepit Cellar, Overgrown Cellar, Den of Carraxus) | Yes: Gloomwald and Gloomwald Crossing both listed (A5:16-19) | Desperate Measures: kill Carraxus, bring his heart to Galadia (A5:40-42). Heart is the item; boss is Carraxus Foul in Den of Carraxus (MAP:222-224) | The Gloomwald Stash (item pickup; find Nane's hidden item) (A5:75-76) | Packla, the Turning; Avris Marrowill (Decrepit Cellar); Carraxus Foul (MAP:221-224) | Gloomwald: "Defeat monsters" (Normal, Ult; AoM) (SHN Act 5; SHU Act 5) | Nane's Stash, Gloomwald (AoM) | Finishing Desperate Measures is what lets Coven of Ugdenbog reputation start (A5:43) |
| 3 | Coven's Refuge | Yes (A5:20) | A Witch's Bargain (Galadia): go to Barrowholm for the artifact (A5:45-46). Into the Jaws of Madness: Galadia gives, Urgrim turns in (A5:64-66) | Coven faction quests; A Familiar Witch (Larria) (A5:77-78, 86-102) | none listed | none | none | Coven reputation tiers gate faction quests (see Quests). Larria seen here in A Familiar Witch; the enemy Larria, the Hexxer is a separate boss in Larria's Den (MAP:236) |
| 4 | Barrowholm | Yes (A5:23-24) | A Jewel in the Mud (Scorv): fetch the Ugdenbog artifact from Barrowholm; talk to Scorv and pick friendly or hostile (A5:46-51) | Wendigo Wards, Travelers Beware (friendly branch); Mine Pests, Meddling Witch, The Feast, Cast Off the Flesh (Barrowholm faction) (A5:52-58, 103-120) | Scorv, Servant of Ravager (Den of the Wendigo, hostile branch) (MAP:242) | none (the shrine is in Barrowholm Mine, below) | none | THE faction choice of the act (see Choices). Faction merchant appears NE of the village only after Meddling Witch is done (A5:109-113) |
| 5 | Barrowholm Mine | not stated | Mine Pests (faction quest; sweep the mine) (A5:105-107) | Mine Pests | Naxen Shade (MAP:240) | Barrowholm Mine: "Defeat monsters" (Ult only; FG-tagged in SHU) | none | Mine Pests needs Wendigo Wards done in addition to rep, per difficulty (A5:107). Mine Pests is not needed for the main quest (comment A5:124) |
| 6 | Forlorn Cellar -> Den of the Wendigo | not stated | Hostile branch only: after killing Scorv, enter cellar door in SE of village, go Forlorn Cellar then Den of the Wendigo, kill the area boss, take artifact back (A5:59-62) | none | Scorv, Servant of Ravager (MAP:242). The page says to kill "the area boss at the back" of the den; it does not name him in the quest text | none | none | Missable if skipped: the page says to go in after killing Scorv; a comment says a character that skipped the cellar and redid the choice on another difficulty became stuck (A5:138) |
| 7 | Ugdenbog (+ Janaxia's Den, Ancient Grove, Feral Thicket, Tainted Wood, Heart of the Forest, Trial of Corruption, Den of the Ancient, Larria's Den, The Undergrowth, Tomb of Ugdall) | Yes: Ugdenbog (A5:22-23) | none directly; main quest item is fetched in Barrowholm | The Wraith of Ugdenbog (Tomb of Ugdall) (A5:79-81); Cleanse the Corruption (Ancient Grove) (A5:82-83); Coven quests Allure of the Wendigo (Janaxia), Pruning the Weeds (Sylvarria), Power in the Circles (A5:93-99) | Bargoll, the Mouldering Mound (Ugdenbog); Janaxia, the Betrayer; Ragarroth the Tormented (Ancient Grove); Gulgazor, Slathsarr Aethergaze (Feral Thicket); Vilgazor (Tainted Wood); Gargarbol, Heart of the Wild (Heart of the Forest); Kra'vall (Den of the Ancient); Larria, the Hexxer; Sylvarria, Queen of the Undergrowth (The Undergrowth); Ugdall, Wrath of the Ugdenbog (Tomb of Ugdall) (MAP:226-238) | Tomb of Ugdall: Ectoplasm (Normal) / Vengeful Wraith (Ult), AoM. Ancient Grove: "Defeat monsters" (AoM). Ult only: Den of the Ancient (Ugdenbog area; AoM-tagged in SHU, cost token run reads Ugdenbloom three times, ambiguous) | Water-Logged Chest, Den of the Ancient (AoM). Exalted Stash, The Undergrowth (AoM). Exalted Stash, Tainted Wood (AoM) | Gargarbol shows split Normal vs Elite/Ult entries in MAP:233-234 ("first/second"), meaning not explained |
| 8 | Altar of Rattosh -> Desolate Wastes -> Void's Edge | Not stated | Into the Jaws of Madness: use the Altar of Rattosh to enter the Edge of Madness (A5:64-66). Along the Void's Edge: find the way out of Void's Edge (A5:68-69) | none | Ekket'Zul, Progenitor of Darkness (Void's Edge) (MAP:245) | Void's Edge: "Defeat monsters" (Ult and Elite; not in Normal list; FG-tagged in SHU) | Exalted Stash, Desolate Wastes (3 alternative spawn spots; AoM) | Elite lacks the shrines noted at the top except Void's Edge (SHU:2) |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Gloomwald | 36+ | 50 | 60 |
| Decrepit Cellar, Overgrown Cellar, Den of Carraxus | 38+ | 53 | 62 |
| Coven's Refuge, Ugdenbog (south) | 38+ | 55 | 64 |
| Barrowholm, Barrowholm Mine, Altar of Rattosh, Ugdenbog (north), Larria's Den, The Undergrowth, Tomb of Ugdall, Forlorn Cellar, Den of the Wendigo | 38+ | 58 | 66 |
| Desolate Wastes, Void's Edge | 40+ | 60 | 70 (cap 200) |
| Den of the Ancient, Ancient Grove, Feral Thicket, Tainted Wood, Heart of the Forest, Trial of Corruption | 50+ | 70 | 95 |
| Janaxia's Den | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

| Claim ID | Quest (EN) | Type | Giver -> turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty | Evidence |
|---|---|---|---|---|---|---|---|
| ST-5-01 | Return to Inquisitor Creed | main | automatic -> Creed (Fort Ikon) | Talk to Creed | not stated | Appears at the end of Act 4 only if Acts 1-2 main quests were completed. If those were skipped, ST-5-02 appears instead | A5:28-29, 34-35 |
| ST-5-02 | Devil's Crossing Needs You | main | automatic -> Creed | Help Devil's Crossing | Reward stated only in a comment: 18000 XP and nothing else (A5:125) | Appears if Acts 1-2 main were skipped. Its objective turns into talking to Creed once the first Act 2 quest (JA 殺人者たちとさらに悪い事; EN name not on page) is turned in, after which it plays like ST-5-01. A later comment says AoM can be started and finished without turning in that Act 2 quest | A5:30-37, 125, 140 |
| ST-5-03 | Desperate Measures | main | Creed -> Galadia | Bring Carraxus's heart to Galadia | JA 明晰のトニック (a "clarity" tonic; English name not on page) | Completing it starts Coven of Ugdenbog reputation | A5:39-43 |
| ST-5-04 | A Witch's Bargain | main | Galadia -> not stated | Go to Barrowholm to get the Ugdenbog artifact | not stated | Runs alongside ST-5-05 | A5:45-46 |
| ST-5-05 | A Jewel in the Mud | main | Scorv -> not stated | Retrieve the Ugdenbog artifact from Barrowholm | not stated | Contains the friendly/hostile branch. After reaching Barrowholm, talking to Scorv and choosing friendly starts Barrowholm reputation | A5:47-51 |
| ST-5-06 | Wendigo Wards | main (friendly branch) | Taivald -> not stated | Repair the wards | not stated | Friendly branch only. After it and ST-5-07 are done the artifact can be taken from a chest by Scorv | A5:54-56 |
| ST-5-07 | Travelers Beware | main (friendly branch) | Jordis -> not stated | Help the travellers of Ugdenbog (find them; comments say the targets are placed at random positions and the quest was hard to finish) | not stated | Friendly branch only. Comment: after this and Wendigo Wards, talking to Scorv opens Scorv's chest. Comments report it failing to complete for some players and advise a map-hack lookup or the wiki's integrity check for a stuck quest | A5:57-58, 124, 126-132 |
| ST-5-08 | Into the Jaws of Madness | main | Galadia -> Urgrim | Use the Altar of Rattosh to enter the Edge of Madness | not stated | Follows turning in the artifact (order from page layout) | A5:64-66 |
| ST-5-09 | Along the Void's Edge | main | Urgrim -> not stated | Find the exit from Void's Edge | not stated | Last Act 5 main quest on the page | A5:68-69 |
| ST-5-10 | Lost Father | side | Amara -> not stated | Find Garrett Toven (JA ギャレット トーヴェン) | JA 再構成のトニック (a "reconstruction" tonic; English name not on page) | Amara can disappear after you leave Fort Ikon (comment, unconfirmed) | A5:72-74, 136-137 |
| ST-5-11 | The Gloomwald Stash | side (item pickup) | item pickup -> not stated | Find the item Nane hid in Gloomwald | not stated | Comment says it was once unfinishable and is now fixed (2017) | A5:75-76, 123 |
| ST-5-12 | A Familiar Witch | side | Larria -> Larria | Meet Larria again at the Coven's Refuge | not stated | not stated | A5:77-78 |
| ST-5-13 | The Wraith of Ugdenbog | side | Ugdahl -> not stated | Gather the wendigo spirits (Tomb of Ugdall) | not stated | not stated | A5:79-81 |
| ST-5-14 | Cleanse the Corruption | side | Avatar of Mogdrogen -> not stated | Cleanse the Ancient Grove | not stated | not stated | A5:82-83 |
| ST-5-15 | Future Sisters | faction (Coven) | Watcher Cindia -> not stated | Rescue witches on pilgrimage | not stated | Faction tier not stated (listed before the first tier marker) | A5:88-89 |
| ST-5-16 | The Coven's Walls | faction (Coven) | Galadia -> not stated | Collect materials | not stated | Tier not stated | A5:90-91 |
| ST-5-17 | Pruning the Weeds | faction (Coven) | Galadia -> not stated | Kill Sylvarria | not stated | Tier not stated | A5:92-93 |
| ST-5-18 | Allure of the Wendigo | faction (Coven) | Matron Malostria -> not stated | Kill the traitor Janaxia | not stated | Needs Friendly or better | A5:94-96 |
| ST-5-19 | Power in the Circles | faction (Coven) | Matron Malostria -> not stated | Purify the circles of power in Ugdenbog | not stated | Needs Respected or better | A5:97-99 |
| ST-5-20 | The Final Seal | faction (Coven) | Matron Malostria -> not stated | Help with the coven's protective ritual | not stated | Needs Honored or better | A5:100-102 |
| ST-5-21 | Mine Pests | faction (Barrowholm) | Taivald -> not stated | Clear the mine | not stated | Tier not stated. Extra condition: Wendigo Wards must be done, on each difficulty | A5:105-107 |
| ST-5-22 | Meddling Witch | faction (Barrowholm) | Scorv -> not stated (the turn-in NPC relocates to a clearing in the NW of the village) | Warn Larria or kill her, then return to Barrowholm | not stated | Needs Friendly or better. Doing it, on each difficulty, is the only way the Barrowholm reputation merchant appears (NE house) | A5:108-113, 134-135 |
| ST-5-23 | The Feast | faction (Barrowholm) | Scorv -> not stated | Collect three ancient hearts | JA 再構成のトニック (reconstruction tonic) | Needs Respected or better | A5:114-117 |
| ST-5-24 | Cast Off the Flesh | faction (Barrowholm) | Scorv -> not stated | Choose who is to be the "chosen one" | not stated | Needs Honored or better. What each choice does is not stated | A5:118-120 |

### Choices and missables
- Barrowholm friendly vs hostile (A5:47-62). Friendly: Barrowholm reputation accrues, Wendigo Wards and Travelers Beware become the path, and the artifact is taken from a chest near Scorv. Hostile: Scorv is fought immediately; afterwards the SE cellar entrance opens, and the artifact comes from the boss at the end of Forlorn Cellar -> Den of the Wendigo. The page defers pros and cons to a faction page not in this capture. Reputation start is stated only for friendly (A5:50), so hostile presumably forgoes Barrowholm reputation and its quests; that is an inference, not stated.
- Lockout risk: a comment reports a multiplayer character that killed Scorv, skipped the cellar, then redid the choice as friendly on another difficulty and was permanently stuck with both A Witch's Bargain and A Jewel in the Mud flagged and the consistency check failing (A5:138). This is one player's report, but it suggests choices are per difficulty and that the branch should be settled before moving on.
- Meddling Witch (A5:109-113): either warning Larria or killing her unlocks the faction merchant; the page treats both as equal. It has to be done on each difficulty or the merchant never appears.
- Start-quest variant (A5:34-37): which Creed quest appears depends on Act 1-2 main completion, and a comment says AoM can be done without the first Act 2 quest turned in (A5:140).
- Per-difficulty: Mine Pests prerequisite Wendigo Wards applies on each difficulty (A5:107). Tomb of Ugdall cost changes with difficulty (S001).
- Cast Off the Flesh is a choice with undocumented effects (A5:118-120).

### Gaps
- No enemy level ranges, no reputation numbers, no rewards for most quests; no English names for tonic rewards; no named XP.
- Fort Ikon English name, and the exact quest-giver relocation of Amara, are not given.
- Order of side and faction content between the main beats is not stated (area order from page layout).
- Heart of the Forest Normal/Elite/Ult "first / second" split (MAP:233-234) not explained.
- S001 Den of the Ancient shrine cost tokens are ambiguous (parsing run "Den of the Ancient|Ugdenbog|Ugdenbloom|Ugdenbloom|Ugdenbloom|Forgotten Gods"); S001 tags it FG while the page area is AoM.
- No conflict found between W001 and S001 for Act 5 shrines or chests beyond that; S001 has no Act 5 quest entries (SQ gives only skill/attribute point quests; none in Act 5).
- Elite shrine costs for Gloomwald, Ancient Grove and Void's Edge are not stated.

---

## W001 Act 6 — Malmouth, the Fallen City (GrimTools Act 6; AoM)

Hub: Lone Watch (Urgrim), then the Sewer Hideout and Resistance Hideout. Start: Urgrim at Lone Watch after Act 5 (A6:27-28). End: The Living Factory (kill the Fleshweaver); this is the end of the AoM main story, with no cutscene, and NPCs in Malmouth and Devil's Crossing get new dialogue. The page points to the secret quest for those interested and says Forgotten Gods adds its own side Act (W001 Act 7) (A6:50-55).
Rift list (A6:14-24): Lone Watch, Malmouth Outskirts, Malmouth Sewers, Malmouth Steelcap District, Malmouth Crown Hill.

### Areas in route order
Order from the main-quest flow and the area tree (MAP:246-273).

| # | Area (EN) | Rift? | Main quest beats | Side/faction/secret quests here | Named bosses / heroes (MAP) | Shrines (S001) | One-shot chests (S001) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 1 | Lone Watch (and Mourndale, Cinder Wastes, Fringes of Sanity) | Yes: Lone Watch (A6:15) | Malmouth, the Fallen City (Urgrim) (A6:27-28) | Sister Love, Family Matters (Daila, Mourndale) (A6:58-69); The Bloodsworn Damned (Fringes of Sanity) (A6:70-75) | Lunal'Valgoth, Steward of Darkness (Fringes of Sanity); Bandragos (Cinder Wastes, quest target; MAP lists none) (MAP:252, A6:67) | none | none | Cinder Wastes is entered from a Chthonic rift somewhere in Mourndale (A6:67) |
| 2 | Malmouth Outskirts (Burning Cellar) | Yes (A6:17-18) | Quest to secure the road Outskirts to Sewers (A6:28) | Sister Love target is the Burning Cellar just south of the rift (A6:62) | Terrnox (Burning Cellar; Lv75 and below / above split); Krieg set piece boot drop (A6:124-131) | Malmouth Outskirts: Aether Shard (Normal) / Aethersteel Bolts (Ult), AoM | none | not stated |
| 3 | Malmouth Sewers | Yes (A6:19-20) | same road-securing step | not stated | Galakros, the Mountain (MAP:255) | none | none | not stated |
| 4 | Sewer Hideout, Candle District | not stated | Someone on the Inside: lower the Malmouth bridge and meet the Black Legion (Urgrim -> Creed) (A6:30-34). For the People (Creed): retake the Steelcap base (A6:35-37) | Bring Out Your Dead (A6:104-105); Savior (Candle District) (A6:76-77) | Bollag, Keeper of the Gates (Candle District) (MAP:257) | none | none | Finishing Someone on the Inside starts Malmouth Resistance reputation (A6:33) |
| 5 | Steelcap District (with Tomb of Herald Mathis, Ivonda's Hideaway, Ransacked Lighthouse, Swelling Depths, Malmouth Harbor, Blackiron Docks) | Yes: Steelcap District (A6:21-22) | Stoking the Flames given here (A6:45-48). Tip of the Spear sets off from the Resistance Hideout towards Crown Hill (A6:38-44) | Mad Ramblings, Survivors, Rictor's Thanks, Can't Leave Them, Arming the Resistance, Liberate the Liberators, The Blackiron Docks (A6:78-100, 106-117) | Fleshweaver Haraxis (Steelcap); Fleshshaper Hinissius (Ransacked Lighthouse); Blugrug the Living Plague (Swelling Depths) (MAP:258-262) | Ransacked Lighthouse: "Defeat monsters" (FG-tagged; both Normal and Ult) | Exalted Stash at Steelcap District / Swelling Depths (3 alternative spawns; FG). Rictor's Stash at Malmouth Harbor (AoM). Exalted Stash at Malmouth Harbor (AoM) | Mad Ramblings treasure trick (see Choices). The Resistance merchants unlock only via Liberate the Liberators |
| 6 | Crown Hill (with Chamber of the High Council) | Yes: Crown Hill (A6:23-24) | Tip of the Spear: secure the Crown Hill rift gate (A6:38-44) | Rise of the Insurgence (Chamber of the High Council) (A6:119-122) | Valaxteria (Crown Hill); Dreven Cole, Cyrian Marcan, Alberran Rein (Chamber of the High Council) (MAP:265-268) | Crown Hill: "Defeat monsters" (AoM) | none | A long way from the Steelcap base with many enemies; two unrelated dungeon entrances on the way; FG adds a fixed MI boss area before the Crown Hill rift (A6:41-44) |
| 7 | The Infestation, Fleshworks, Sanctum of Flesh | not stated | The Living Factory (Urgrim -> Creed): go deep into the flesh factory and kill the Fleshweaver (A6:49-52). Order from page layout: after Crown Hill | The Other You (Lugia, JA ルギア), Can't Leave Them, Burn The Womb (A6:88-100) | Allostria, the Mindthief (The Infestation); Hagalvar, the Bone Monger; Rodalgar, the Flesh Collector; Fleshweaver Krieg (Fleshworks); The Master of Flesh ~ Theodin Marcell (Sanctum of Flesh) (MAP:269-273) | The Infestation: "Defeat monsters" (Ult only; FG-tagged). Sanctum of the Chosen: Skeleton Key (Ult only; AoM; location shown as "???" in S001) | Fleshwarped Stash, The Infestation (AoM). The Master's Collection, Sanctum of Flesh (AoM) | Exhaust vents: The Other You starts once three heat vents are destroyed and the factory is enterable (A6:91). The page does not mention the Master of Flesh or Sanctum of Flesh in text |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Mourndale | 40+ | 60 | 70 |
| Cinder Wastes, Fringes of Sanity | 40+ | 60 | 70 (cap 200) |
| Malmouth Outskirts, Malmouth Sewers, Sewer Hideout | 42+ | 63 | 74 |
| Candle District | 43+ | 64 | 75 |
| Steelcap District, Malmouth Harbor | 44+ | 65 | 76 |
| Burning Cellar, Tomb of Herald Mathis, Ivonda's Hideaway, Ransacked Lighthouse | 45+ | 66 | 78 |
| Crown Hill | 46+ | 66 | 78 |
| Chamber of the High Council, The Infestation, Fleshworks, Sanctum of Flesh | 48+ | 70 | 82 |
| Lone Watch, Swelling Depths | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests

| Claim ID | Quest (EN) | Type | Giver -> turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty | Evidence |
|---|---|---|---|---|---|---|---|
| ST-6-01 | Malmouth, the Fallen City | main | Urgrim -> not stated (Lone Watch) | Clear a route through Outskirts and Sewers | not stated | not stated | A6:27-28 |
| ST-6-02 | Someone on the Inside | main | Urgrim -> Creed (Sewer Hideout) | Lower Malmouth bridge, link up with Black Legion | Starts Malmouth Resistance reputation | not stated | A6:30-33 |
| ST-6-03 | For the People | main | Creed -> not stated | Retake the Steelcap base | not stated | not stated | A6:35-36 |
| ST-6-04 | Tip of the Spear | main | Creed -> Urgrim (Resistance Hideout) | Secure the Crown Hill rift gate | not stated | Long distance, many enemies; one listed goal (a bomb) is lying right at its use site; FG places a fixed MI boss before the rift | A6:38-44 |
| ST-6-05 | Stoking the Flames | main (page lists with main) | Corinia -> not stated | Support the Resistance | not stated | Accepting it enables Malmouth Resistance faction quests from "Arming the Resistance" onward. Placed in the page between ST-6-04 and ST-6-07 with no arrow | A6:45-48 |
| ST-6-06 | The Living Factory | main | Urgrim -> Creed (Crown Hill) | Go through the flesh factory and kill the Fleshweaver | not stated | Final AoM main quest; ends AoM story | A6:49-55 |
| ST-6-07 | Sister Love | side | Daila -> Mourndale | Find proof Dravis passes through Malmouth Outskirts: his letter from an old lectern in the Burning Cellar by the rift | JA 明晰のトニック (clarity tonic) | Needs the Act 3 quest JA 紛失中の日記 ("lost diary"; EN name not on page) done first. Daila is NE of Mourndale | A6:58-63 |
| ST-6-08 | Family Matters | side | Daila -> Mourndale | Enter the Cinder Wastes via a Chthonic rift in Mourndale and kill Bandragos; bring Dravis's gift to Daila | Blazeheart (Ult only) | One Blazeheart per character, so do not lose it | A6:64-69 |
| ST-6-09 | The Bloodsworn Damned | side | Bloodsworn Nimia -> Fringes of Sanity | Help the bloodsworn person or abandon them | not stated | FG side effect: see Choices | A6:70-75 |
| ST-6-10 | Savior | side | Nico Elin -> Candle District | Rescue survivors | not stated | not stated | A6:76-77 |
| ST-6-11 | Mad Ramblings | side | Ivonda -> Steelcap District | Collect Ivonda's memories from a chest in a house at the north end of Malmouth Harbor | Chest from Ivonda | Quest item only spawns if the quest is taken. See Choices | A6:78-83, 137-138 |
| ST-6-12 | Survivors | side | Vivian Neven -> Steelcap District | Escort Vivian to the Resistance Hideout | not stated | not stated | A6:84-85 |
| ST-6-13 | Rictor's Thanks | side | Rictor Clark -> Steelcap District | Find Rictor's stash | not stated | Follows Survivors (arrow) | A6:86-87 |
| ST-6-14 | The Other You | side | Lugia (ルギア) -> Coven's Refuge | Find your other self: sealed flesh door in the Infestation opens; talk to Allostria, then kill | 1 skill point (Ult only; S001 agrees) | Available once three vents are destroyed and the factory is open | A6:88-92; SQ:#### ultimate list |
| ST-6-15 | Can't Leave Them | side | Livia -> Steelcap District | Find the women in the room on the west side of the flesh factory | not stated | They cannot be saved. Krieg is in the room; killing him is not part of the quest | A6:93-96 |
| ST-6-16 | Burn The Womb | side | automatic -> Fleshworks | Destroy the Aetherial womb | not stated | Same room as ST-6-15. Killing Krieg reveals a detonation point; burning it completes the quest | A6:97-100 |
| ST-6-17 | Bring Out Your Dead | faction (Resistance) | Captain Wilfore -> Sewer Hideout | Destroy the corpse wagons | not stated | Tier not stated | A6:104-105 |
| ST-6-18 | Arming the Resistance | faction | Captain Wilfore -> Steelcap District | Collect supplies | Unlocks the blacksmith | Needs ST-6-05 taken first | A6:106-108, 47 |
| ST-6-19 | Liberate the Liberators | faction | Captain Wilfore -> Steelcap District | Rescue resistance members | Unlocks spirit guide, inventor, curio dealer (open after restarting the session or leaving the area and returning) | Tier not stated | A6:109-112 |
| ST-6-20 | The Blackiron Docks | faction | Corinia -> Steelcap District | Defend Blackiron Docks: kill the Aetherials to clear it; docks are NW of the harbor | not stated | Needs Respected or better | A6:113-117 |
| ST-6-21 | Rise of the Insurgence | faction | Corinia -> Steelcap District | Kill the three council members Dreven Cole, Kilian/Cyrian Marcan, Alberran Rein in the High Council chamber, a tower east of the Crown Hill rift | not stated | Needs Honored or better. Page spells one name "キリアン マーカン" in the quest and "Cyrian Marcan" in MAP | A6:118-122; MAP:266-268 |

### Choices and missables
- The Bloodsworn Damned (A6:70-75): helping them adds a related FG side quest in the FG area, but on that difficulty the boss that drops the MI legendary no longer appears. A later version change reportedly makes a replacement boss drop an equivalent MI item. The page says to abandon the NPC if you want that gear, or not start/finish the quest.
- Mad Ramblings (A6:78-83): collecting the memories then giving them to Ivonda yields a thank-you chest (after one area change); alternatively use the unlit torch in the Tomb of Herald Mathis to open a hidden room chest; or do both for a double reward (use torch, port out with the rift, turn in, return). Giving the item to Ivonda first closes the double option (comment, A6:138). A comment says the double reward's loot was poor (A6:137).
- Blazeheart (ST-6-08) is one per character, Ult only (A6:66-69).
- The Other You skill point is Ult only (A6:90; SQ).
- Respawn/loot differences: Krieg set drops per boss; see Gaps for the page vs comment conflict.
- Page reads that the hint-less fates of a Malmouth NPC choice (comment about Hagalond, JA ハガロンド) have no effect: a comment citing the English wiki says choices have no consequences at present (A6:144-148). Not a page claim.

### Gaps
- Krieg's Armaments set (Lv94 requirement): page says Terrnox (Burning Cellar) drops feet, Valaxteria (Crown Hill, house near prayer shrine) drops arms/shoulders, Fleshweaver Krieg (Fleshworks, second level NW end) drops head/chest, not from Crucible or Shattered Realm (A6:123-131). Drop difficulty conflict: page body says Normal and Elite dropped in v1.1.9.8 and Elite dropped in v1.2, with no drops seen from 1.2.1.3 (A6:127); comments report no drops on Normal in many kills and none on Elite in 50 sets, one report of Elite drops (everything but chest) in v1.2.x, and a latest comment citing GrimTools data that says Ult only (A6:155-163). Treat as Ultimate only, unconfirmed; S001 shrine/chest files do not cover item drops.
- Two Ult-only secret-area sets are mentioned but not detailed here (A6:132-133).
- Quest rewards for almost all quests are not stated. No level ranges. Tonic names in Japanese only.
- Exact turn-in locations for several quests are blank.
- Order of the Act 6 side quests relative to main quests is not stated; area order is from page layout.
- The Infestation shrine is FG-tagged in SHU although the area is in the AoM story; Sanctum of the Chosen's location is "???" in S001; the page's quest text never says where it is.
- S001 Act 6 chests include The Master's Collection (Sanctum of Flesh) and Fleshwarped Stash (The Infestation) without a matching quest on the page.
- A comment says the boss-room extra paths in the Master's area hold nothing and later "something placed after nine years" (A6:139-143); unspecified.

---

## W001 Secret quest — The Secret-Story of the "Stormheart" (Ultimate only; page title "dear Daila")

Page title (SH:3). Not a real quest in game; internal flag progression only, treated as a quest by the wiki (SH:9).

### Quests (stages)

| Claim ID | Stage (EN) | Type | Giver -> turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty | Evidence |
|---|---|---|---|---|---|---|---|
| ST-S-stormheart-01 | Whole event | secret | none (flags only) | Eight stages, 1 to 8 | Final reward: secret item "ゲイザーマン" (JA; English name not given) from the last boss | Ultimate only. Very strong enemies at the end | SH:8-10, 76 |
| ST-S-stormheart-02 | 1. Get the Stormheart | secret | Daila (turn-in of journal) | Take Daila's journal from the NW house on Thornsbury Farm (JA ソーンズバリー農場), hand it to Daila, then visit Corvark's grave; the Stormheart is in a random urn | Stormheart | Keep the Stormheart in inventory/hand for the entire event: it is the flag for every later stage. A comment says the common version is required and the Mythical one is for the AoM secret quest; another says all letters and the sword must be kept; another asks if a Stormheart from a different build works (unanswered) | SH:22-26, 94-95, 92, 110 |
| ST-S-stormheart-03 | 2. Speak to Daila | secret | Daila (Homestead) | Talk to Daila holding or wearing the Stormheart; a special dialogue appears | none | Page says it is flavour only, any option is fine and it can be skipped. Page says it must be done before crossing the Altar of Rattosh (Malmouth move removes the option). Comments say Daila relocates to Mourndale after the Act 3 journal turn-in and later near Korvan city after Act 7 quests | SH:27-31, 98-106 |
| ST-S-stormheart-04 | 3. Weeping Oak | secret | none | Find the Weeping Oak, a big tree hung with ropes and corpses, in the SW of Blood Grove | Dravis's letter (1) appears in inventory | Needs Stormheart (flag) | SH:32-36 |
| ST-S-stormheart-05 | 4. Depths of Anguish | secret | none | Enter Depths of Anguish, last floor of The Steps of Torment (needs a Skeleton Key); step into the secret area to its SE | Dravis's letter (2) | Needs Skeleton Key | SH:37-42 |
| ST-S-stormheart-06 | 5. Childhood Home | secret | none | Find the house inside The Forsaken Wastes, a random Chthonic rift in the (JA 争いの平原) plains; approach the ruined house | Dravis's letter (3) | The rift spawns at random; its parent area is the page's JA name only | SH:43-47 |
| ST-S-stormheart-07 | 6. City of the Dead (Necropolis) | secret | none | From the Necropolis gate rift head east to the aether crystal cluster; through a gap in the east wall is a strange circle with a ghost; give it a Salt Bag to open a rift | Rift to the Sanctum of the Immortal | Salt Bag is a starting item of new characters: stash one beforehand (page advice) | SH:48-54 |
| ST-S-stormheart-08 | 7. Sanctum of the Immortal | secret | none | Place one Skeleton Key in the shrine (works like a normal shrine, not on the map); the last letter hints "light the pyre"; examine the torch on the west wall to open a rift | Rift to Edge of Reality. Shrine matches S001 Act 4 "Sanctum of the Immortal" (Skeleton Key, Ult only) | Costs one Skeleton Key | SH:55-59; SHU Act 4 |
| ST-S-stormheart-09 | 8. The Abyss and the Clones | secret | none | Fight through the Edge of Reality, meet Captain Bourbon clones (a developer joke), finally fight the clone at an area resembling Devil's Crossing. The clone splits as killed: normal, then fire/cold/lightning, then poison, then chaos/aether; one in each group is the "real" one. Killing the real ones brings the Final Form, then the "True Final Form" (celestial damage, blademaster type, similar to Fabius) | Secret item (see -01) | Level stated on page: your Lv85 vs enemy Lv90 (wording unclear). Dying heals the Final Form fully. Special music plays | SH:60-77 |

### Choices and missables
- Stormheart must be retained; losing or discarding it (for example after the later Act 7 clean-up) blocks restarting the chain (comment SH:107).
- Talking to Daila is optional (SH:30-31; comments SH:102-103).
- Daila relocation can make this talk impossible in the intended place (comments SH:98-100).
- Items needed in stock: Skeleton Key x2 (Depths of Anguish plus shrine), Salt Bag x1 (SH:40, 54, 58).
- All-Ultimate; the final fight can be failed without a lockout, but dying does not reset the boss progress per page.

### Gaps
- Journals page (JA ジャーナル) not captured here.
- English name of the secret item and the reward details not given.
- Stage 5's parent area name is JA only (争いの平原); the real EN name is not stated.
- Stage 8: how Elite or Normal affect the event is not stated beyond "Ultimate only"; "your Lv85" is ambiguous.
- Whether other-build or Mythical Stormheart satisfies the flag is disputed in comments (SH:94-95, 110).
- The Salt Bag and ghost method is from the page only; no S001 confirmation. S001 confirms the Sanctum of the Immortal shrine.

---

# Act group a78: Forgotten Gods (W001 Act 7) and Fangs of Asterkarn (W001 Act 8)

Sources: raw/W001-wikiwikijp-quests-act7.md ("A7"), -act8.md ("A8"), -fg-secret-quest.md ("FGS"); raw/S001-grimtools-shrines-normal.md ("SHN"), shrines-ultimate.md ("SHU"), oneshot-chests-normal.md ("CH"), quests.md ("GTQ").
Numbering: W001 Act 7 = FG = GrimTools Act 8. W001 Act 8 = FoA = GrimTools Act 7. S001 line numbers: act N of GrimTools is on line N+2 of each shrine/chest file (SHN:10 = GT Act 8 = FG, SHN:9 = GT Act 7 = FoA; same in SHU, CH). GTQ lines 6-22 hold the quest list.
Shrine notation: restore cost is what S001 lists; "Defeat monsters" means the shrine is restored by clearing monsters. Normal costs shown, Ultimate differences in brackets. S001 Elite = Ultimate minus the Ultimate-only shrines (SHU:2). One-shot chests: only the Normal list was saved (Ultimate has 1 extra chest, not saved; CH:2).

---

## W001 Act 7: The Eldritch Sun, Forgotten Gods (GrimTools Act 8; FG)

Hub towns: Conclave of the Three (secret council hall, mid-act hub, all faction NPCs and merchants) and Vanguard of the Three (forward camp, where the faction leader gives the later main quests) (A7:27, 39, 106, 123).
Start (prerequisite): the Emissary NPC appears in every old-campaign hub once the Act 1 final boss is dead on that difficulty; for characters made before FG it triggers automatically (A7:58-64). Reader comments (2026) add that the Emissary only appears after the Act 1 hub quest chain with Barbour has been reported as far as the Krieg kill; the commenters disagree on the exact trigger, so treat as unconfirmed (A7:466-471). A portal appears after talking to him (A7:64). FG main quests run independently of old-campaign acts, you can pause either (A7:65-66).
End: kill the boss in the Eldritch Throne, talk to the Emissary; this finishes all FG main quests and unlocks the long side quest Paying Debts (A7:252-253).
The W001 page also suggests advancing FG just far enough to unlock the FG faction merchants (medal augments) on a first character (A7:68-69).

### Areas in route order
Order from page layout (rift list A7:26-52 and the quest text). Main-quest column notes where the main quest brings you; the middle section depends on the faction you pick.

| # | Area (EN name) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes | Shrines (S001 GT Act 8, SHN:10 / SHU:10) | One-shot chests (CH:10) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 0 | Old-campaign hub, portal to FG | n/a | A Stranger Beckons, The Emissary (A7:58-77) | none | none stated | none | none | Hidden side path before the first FG rift holds an urn with bonus gear whose level requirement depends on difficulty (A7:77). Location in more detail: not stated |
| 1 | Conclave of the Three | Rift 1 (A7:27) | The Eldritch Trials (A7:80-84), Loyalty to the Three (A7:86-101) | Worthy of Merit (Elite/Ultimate) (A7:261-263); Now You Owe Me, Deeper in Debt (A7:265-270); Tome of Eanatum given here (A7:321); Tomb Brothers, Good Aspirants, Worthy of Solael, Maw of Enaht reporting; Shattered Realm quest line starts here (A7:370-373); faction quests (A7:395-434); secret room, see FGS | Trial waves with heroes (A7:82); faction leaders Alaan/Byscilla, Kira/Dreeg's, Raiken/Soleil as quest givers (names as given by W001 JA: アラーン, キラ, レイケン) | none | none | Faction choice here is permanent per difficulty (A7:89-92). Secret room on the Dreeg merchant wall, see Secret quest section |
| 2 | Korvan Plateau | Rift 2 (A7:28) | not stated | none stated | none stated | none in S001 | Exalted Stash, Korvan Plateau (CH:10) | Chest location detail: not stated |
| 3 | Temple of Osyr (field and dungeon) | Rift 3 (A7:30) | Bismeer: Blood of the Korvan Guardians kills (A7:108-112); Dreeg's: Eldritch Corruption kills (A7:144-151); Soleil: The Eye of Ekur boss (A7:175-179) | Good Aspirants/Worthy of Solael recruits are near here at the Osyr temple city (A7:279-282); secret quest hidden refuge north of the rift (A7:34-35 FGS) | Soleil path: an unusually strong undead boss right after the rift (A7:176-179); comment says it has no unique drops (A7:456) | Temple of Osyr: Defeat monsters (SHN:10, SHU:10) | not listed here | Hidden Refuge is a separate S001 shrine entry (see Korvan Oasis row) |
| 4 | Korvan Sands | Rift 4 (A7:33) | Dreeg's path: Hounds of Galfang pack kills west of the rift (A7:150-151) | Maw of Enaht: hidden path just east of the rift, pot with epic head gear (A7:314-316) | not stated | none in S001 under that name | none | Gear in the pot: epic helm with resists and slow resist, Lv 50/75/94 by difficulty; Elite and Ultimate versions have +1 all skills (A7:316-317). Journals appear after quest completion (A7:318-319) |
| 5 | Cairan Docks | Rift 5 (A7:35) | Bismeer: more guardian kills (A7:109); Dreeg's: Ishtar guardian kills (A7:149-150) | Tomb Brothers: Aral west of the rift, then Sandblown Ruins next to it (A7:305-310) | none stated | Cairan Docks: Defeat monsters (SHN:10) | none | none |
| 5b | Sandblown Ruins (dungeon off Cairan Docks) | no | none (Tomb Brothers boss, level 2 of the dungeon; A7:309-311) | Tomb Brothers | boss at the bottom of floor 2 (name not stated) | Sandblown Ruins: Defeat monsters (SHN:10) | Exalted Stash, Sandblown Ruins, 4 alternative spawn spots (CH:10) | Andelan's ghost walks home on its own after the boss dies (A7:311) |
| 6 | Sunbane Oasis | Rift 6 (A7:37) | Dreeg's: Dreeg's Usurper, dungeon Sanctuary of Horran before the rift; kill Navan (A7:158-160); Tome of Eanatum item found on a corpse before the rift (A7:325) | Tome of Eanatum; Kymon's Deserters (Bismeer faction): NPC before the rift (A7:402) | Usurper Navan (A7:155) | Sanctuary of Horran: Defeat monsters (SHN:10) | none | none |
| 7 | Vanguard of the Three | Rift 7 (A7:39) | Byscilla's Plan start/turn-in (Bismeer), A Future Foretold (Dreeg's), The Heart of Onarix (Soleil), Tomb of the Eldritch Sun main quest (A7:123, 163, 194, 218) | The Messenger (Prophet Laurna), Preemptive Strike (Volak) (A7:337, 344); secret quest Bonebleach Basin access (A7:437); chilled-heart event (FGS) | none | none | none | Branch ends here, all factions rejoin at the late-act quests (A7:134, 167, 205, 209) |
| 8 | Ruins of Abyd | Rift 8 (A7:41) | Bismeer: dungeon Atef Temple before the rift (A7:125-130); Soleil: Burning Spire altar in the field (A7:202) | Fate of the Bloodsworn (Atef Temple) (A7:331-335) | Atef Temple boss (A7:129); the boss changes with the Act 6 side quest outcome (A7:132, 332-333) | Ruins of Abyd: Chilled Steel + Cracked Lodestone + Searing Ember [Ultimate: Radiant Gem] (SHN:10, SHU:10) | Exalted Stash, Ruins of Abyd, 2 spots (CH:10) | A story-based boss swap, see Choices and missables |
| 8b | Burning Spire / Bloody Wastes (Soleil only) | no | The Heart of Onarix (A7:196-204) | none | boss at the bottom (A7:203) | Sunward Spire: Defeat monsters (SHN:10). Page does not link "Burning Spire" to "Sunward Spire" explicitly; likely same, not confirmed | none | Eye of Ekur is used at the altar to open a fixed rift (A7:202) |
| 9 | Infernal Wastes (Valley of the Chosen) | Rift 9 (A7:43) | none | Preemptive Strike: Elias's Tomb in the Valley of the Chosen (A7:346-347); The Future Is Madness: Tomb of Nephos (A7:411-415); Awakening of the Chosen NPC beside the rift (A7:360-362) | Dusk Reaper in Elias's Tomb (A7:347) | Tomb of Nephos: Defeat monsters (SHN:10) | Exalted Stash, Tomb of Sethan / Nephos / Ariath, 3 spots (CH:10) | Nephos tomb is on the road between Infernal Wastes and Korvan City, not near Abyd as the quest giver says (A7:415-416) |
| 10 | Korvan City (ruins) | Rift 10 (A7:45) | Tomb of the Eldritch Sun: kill Dravis at the tomb entrance, talk to Uroboruuk, seal opens (A7:222-223) | The Word of Rahn statues (Soleil faction) (A7:426); A Mother's Gift (A7:350-356); The Messenger dungeon branch (A7:340-341) | Dravis (A7:222) | none | none | Talk to Uroboruuk after the kill, before opening the seal: he leaves after you open it, and his story is lost (A7:225-226). Pick up the quest item he leaves behind (A7:227) |
| 11 | Tomb of the Eldritch Sun | Rift 11 (A7:47) | The Forgotten God: enter tomb, kill the final-floor boss (A7:248-249) | secret quest crate, second floor west (FGS 49-51) | final-floor boss, name not stated (A7:249) | Tomb of the Eldritch Sun: Defeat monsters (SHN:10) | none | none |
| 12 | Eldritch Gate / Starfield | Rift 12 (A7:49) | Use the Three's seal at the rift beyond the tomb to open the Starfield entrance (A7:250-251), final boss in the Eldritch Throne (A7:251) | none | final boss: name not stated (A7:251) | none | Korvaak's Essence, Throne of the Three (CH:10) | none |
| 13 | Lost Oasis | Rift 13 (A7:51) | none stated | none stated | none | none | none | Purpose not stated by the page |
| S | Hidden Refuge (Korvan Oasis in S001) | no | none | Secret quest crate, north of the Osyr rift (FGS:34-35) | none | Korvan Oasis (Hidden Refuge): Battered Shell [Ultimate: Rigid Shell] (SHN:10, SHU:10) | none | A shrine of prayer and an urn with a ring are here (FGS:34) |
| S | Splendors of the Shattered Realm | via waystone | Shattered Realm quests (A7:370) | Shattered Realm | none | Splendors of the Shattered Realm: Aether Crystal [Ultimate: Celestial Lotus] (SHN:10, SHU:10) | none | none |
| S | Tomb of the Heretic | dungeon | Paying Debts (A7:274-275) | Paying Debts | none stated | Tomb of the Heretic: Defeat monsters (SHN:10) | Exalted Stash, Tomb of the Heretic, 3 spots (CH:10) | Part of the Paying Debts page (separate W001 page) |
| S | Howling Depths | dungeon | none stated | none stated | none | none | Exalted Stash, Howling Depths, 4 spots (CH:10) | Linked to Paying Debts is not stated |
| S | Sanctum of the Chosen (Ultimate only) | n/a | none | none | none | ??? : Skeleton Key (Ultimate only, not on Elite; SHU:10, SHU:2) | none | none |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Conclave of the Three, Korvan Plateau, Korvan Sands, Temple of Osyr (field), Cairan Docks, Sunbane Oasis, Crawling Nest, Durg's Den | 15+ | 25 | 30 |
| Sandblown Ruins, Temple of Osyr (dungeon), Forgotten Cellar, Sanctuary of Horran | 16+ | 26 | 32 |
| Vanguard of the Three, Ruins of Abyd, Burning Spire, Basalt Crags (north), Howling Chasm | 18+ | 28 | 33 |
| Infernal Wastes, Valley of the Chosen, Eye of Ulzuin | 20+ | 30 | 35 |
| Bloodied Wastes, Veiled Den, Temple of Ateph, Tombs of Sethan/Nephos/Ariath | 20+ | 31 | 36 |
| Remnants of Korvan City, Path of Ascension, Sunward Spire, Map Room of Rahn, Pit of Atonement | 22+ | 33 | 40 |
| Tomb of the Eldritch Sun, The Eldritch Gate, Astral Fields, Throne of the Three | 24+ | 35 | 45 |
| Lost Oasis | 26+ | 50 | 70 (cap 200) |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.

### Quests
Evidence prefix: A7 = raw/W001-wikiwikijp-quests-act7.md. Giver names as given on the page (JA names transliterated where no EN name exists).

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-7-01 | A Stranger Beckons | main | auto / Emissary | Talk to the Emissary in an old-campaign hub; a portal to FG opens | not stated | New characters get the Emissary once the Act 1 final boss is dead on that difficulty; comments debate the exact trigger | A7:58-69, 466-471 |
| ST-7-02 | The Emissary | main | Emissary | Step through the portal, walk to the first fixed rift, talk to the Emissary waiting past it | not stated | Not shown in quest log; hidden side path holds a bonus gear urn | A7:72-77 |
| ST-7-03 | The Eldritch Trials | main | Canata / Emissary | Talk to Canata in the Conclave; several enemy waves with heroes spawn; kill all, talk to the Emissary | not stated | none | A7:80-84 |
| ST-7-04 | Loyalty to the Three | main | Emissary → faction leader | Pledge to one of Byscilla (Bismeer), Dreeg's leader, Seygon (Soleil) | not stated | Cannot redo on that difficulty; all three factions' reputation still accrues afterward; the Bismeer path is easiest mid-section per W001, Soleil short with a hard boss, Dreeg's slow (enemies scattered) | A7:86-101 |
| ST-7-05 | Blood of the Korvan Guardians (Bismeer) | main | Alaan → Alaan | Kill marked monsters in Osyr temple dungeon and Cairan Docks, collect Watcher's Blood | not stated | Osyr dungeon alone is enough; target monsters show a star on the map | A7:106-113 |
| ST-7-06 | The Power of Galfang (Bismeer) | main | Alaan → Alaan | Fixed rift appears; boss at the end of the dungeon; bring the item back; told to meet Byscilla at Vanguard | not stated | none | A7:115-118 |
| ST-7-07 | Byscilla's Plan (Bismeer) | main | Byscilla → Byscilla | Take the Galgan key; clear Atef Temple (before Ruins of Abyd rift); use the item at the altar in the boss room; report | not stated | Boss may differ by an Act 6 side quest choice. Finishes Bismeer branch | A7:120-134 |
| ST-7-08 | Eldritch Corruption (Dreeg's) | main | Kira → Kira | Kill quest-only packs: Ishtar's guardians (Cairan Docks), Galfang's packhounds (Korvan Sands), the one released in Okaros (inside the temple); about 5 each | not stated | Page's own text lists the guardian/Okaros locations swapped; a reader comment (2022) confirms the Okaros target is inside the temple dungeon; the author recommends clearing two groups then resetting the instance | A7:140-152, 462-463 |
| ST-7-09 | Dreeg's Usurper (Dreeg's) | main | Kira → Kira | Kill Usurper Navan in Sanctuary of Horran (before Sunbane Oasis rift) | not stated | Then Kira sends you to Dreeg's leader at Vanguard | A7:155-161 |
| ST-7-10 | A Future Foretold (Dreeg's) | main | Dreeg's leader → same | Fixed rift appears at Vanguard; kill Ishtar the Harvester of Hearts at the end | not stated | Completion also cures the mad NPC in the corner of the Conclave. Finishes Dreeg's branch | A7:163-167 |
| ST-7-11 | The Eye of Ekur (Soleil) | main | Raiken → Raiken | Dungeon right after the Osyr rift; kill boss, take the quest item from the fixed chest | not stated | The boss is very strong for the early FG, can one-shot some builds, no unique drops (comment) | A7:173-179, 456 |
| ST-7-12 | No Room for Weakness (Soleil) | main | Raiken → Raiken | Choose three sacrifice candidates among the Soleil NPCs in the Conclave and kill each through a dialogue choice | not stated | Which three you pick does not change the result; unkilled candidates have changed dialogue; then go to Seygon at Vanguard | A7:181-188 |
| ST-7-13 | The Heart of Onarix (Soleil) | main | Seygon → Seygon | Get the Eye of Ekur; use it at the altar at Burning Spire in Ruins of Abyd to open a fixed rift; kill the boss in the Bloody Wastes; report | not stated | Finishes Soleil branch | A7:191-205 |
| ST-7-14 | Tomb of the Eldritch Sun | main | any faction leader → Uroboruuk | Take the Three's Seal, kill Dravis at the entrance in Korvan City ruins, talk to Uroboruuk to unseal | Skill point +1 (Ultimate only) | Dravis's cannon turret applies Sunder (since v1.2); his skeletal golem minion applies a category B resist-reduction debuff | A7:212-228 |
| ST-7-15 | The Forgotten God | main | auto / Emissary | Boss spawns near the unsealed entrance; enter tomb, kill final-floor boss; use the seal at the rift beyond to open the Starfield; kill the boss in the Eldritch Throne; talk to the Emissary | Celestial Lotus; one random epic or legendary item | Skippable-by-unlocks note: if all rifts are unlocked via a difficulty-unlock item, the page says step 2 is enough to skip to step 4. Long route, personal rift recommended | A7:231-256 |
| ST-7-16 | Worthy of Merit | side | Marl → Marl | Buy the difficulty-unlock item at the merchant's jewelry tab | not stated | Only on Elite and Ultimate | A7:261-263 |
| ST-7-17 | Now You Owe Me | side | Rig → Rig | Talk to Rig, receive gear | gear (common base with affixes) | Part 1 of a debt chain | A7:265-266 |
| ST-7-18 | Deeper in Debt | side | Rig → Rig | Take a second deal | random epic or legendary item | Offered late in the main quest; repayment is Paying Debts after the main quest | A7:267-270 |
| ST-7-19 | Paying Debts | side | Rig → Rig | Three late-added dungeons plus a roguelike dungeon behind a seal (Tomb of the Heretic) | not stated | Details on a separate W001 page, not captured here | A7:271-276 |
| ST-7-20 | Good Aspirants are Difficult to Find | side | Kaizen → Kaizen | Find the Soleil recruits in the field a bit past the Osyr rift; send them home | not stated | Can send the NPC home before taking the quest | A7:278-282 |
| ST-7-21 | Worthy of Solael | side | Kaizen → Kaizen | Defeat the three recruits (Atlin, Niran, Riket), then decide pass or fail | not stated | Pass: recruits stay, Atlin gives backstory. Fail: they leave. No later help either way | A7:283-293 |
| ST-7-22 | Tomb Brothers | side | Anorak → Anorak | Send Aral home (west of Cairan Docks rift), examine the corpse on Sandblown Ruins floor 1, talk to Andelan's ghost, kill the floor 2 boss | not stated | none | A7:294-311 |
| ST-7-23 | The Maw of Enaht | side | special / Kalmak | Find the grotesque terrain through the hidden path east of the Korvan Sands rift; report to Kalmak | pot with epic head item (see area table) | Quest log shows nothing if Kalmak talked first; journals added after completion and inside the dungeon | A7:312-319 |
| ST-7-24 | The Tome of Eanatum | side | Kargon → Kargon | Fetch the tome from Kanen's corpse before the Sunbane Oasis rift | Kargon becomes an inventor; set-conversion on all inventors for that difficulty | Needs enough main-quest progress to be offered; item can be taken first | A7:320-329 |
| ST-7-25 | Fate of the Bloodsworn | side | special | Take the journal from the Bloodsworn corpse in Atef Temple after the changed boss falls | journal | Needs the Act 6 side quest NPC freed before moving past Vanguard; otherwise boss and corpse may never change | A7:330-335 |
| ST-7-26 | The Messenger | side | Prophet Laurna → Laurna | Kill Okaros "The Messenger" in the Pit of Atonement, reached from the fork on the way to the shrine ruins | attribute point +1 (Ultimate only) | none | A7:336-342; GTQ:11 |
| ST-7-27 | Preemptive Strike | side | Volak → Volak | Destroy the three conduits in Elias's Tomb (Valley of the Chosen), kill the boss that appears | not stated | none | A7:343-347 |
| ST-7-28 | A Mother's Gift | side | special / Deira | Pick up the Mother's Pendant Uroboruuk leaves; give it to Deira | Celestial Lotus | Needs Act 6 side quest "family trouble" done; Deira leaves permanently afterward | A7:348-357 |
| ST-7-29 | Awakening of the Chosen (Sister Gira) | side (not a real quest) | Gira | Talk to Gira near the Infernal Wastes rift; send her to the Fortress of Sorrow | none, flavor | Only for Kymon's Chosen faction members; changes NPC dialogue; Arcon Barthholem's dialogue changes if present | A7:358-364 |
| ST-7-30 | Shattered Realm quests (Enter, Explore, Conquer, Complete) | side | Mazan / auto | Clear shards 2, 6, 10, 20 | XP; journals at 6, 10, 20; Ultimate points: shard 2 skill +1, shard 6 skill +1, shard 10 skill +1 and attribute +1 | Details on a separate page | A7:366-388; GTQ:12-14 |
| ST-7-31 | Kymon's Deserters (Bismeer faction) | faction | Alaan → Alaan | Meet the NPC before the Sunbane Oasis rift; take the relic by dialogue or by killing | Lv33 medal augment blueprint, three tiers by difficulty | Needs Honored+ reputation and the late-quest seal | A7:393-404 |
| ST-7-32 | The Future Is Madness (Dreeg's faction) | faction | Kira → Kira | Use the stone on the sealed door in the Tomb of Nephos; talk to and kill Inarah | Lv33 medal augment blueprint | Tomb is late on the road to Korvan City | A7:408-416 |
| ST-7-33 | The Word of Rahn (Soleil faction) | faction | Raiken → Raiken | Talk to three statues in Korvan City ruins and solve riddles | Lv33 medal augment blueprint | Wrong answer gives a very long debuff; a hidden entrance behind the third statue's beam holds an achievement, closed on difficulties with a different faction | A7:420-434 |
| ST-7-34 | Bonebleach Basin (secret) | secret | none | see Secret quest section | see below | Ultimate only | A7:436-447 |

FG faction quests are offered only for the faction you chose on that difficulty; other factions have separate reputation quests offered regardless (A7:391-393).

### Choices and missables
1. Faction choice (Bismeer, Dreeg's, Soleil): permanent per difficulty, can be done again on another difficulty; only one faction's FG faction quests per difficulty (A7:89-92, 391-393).
2. Soleil sacrifices: any three, no effect on result (A7:184-188).
3. Worthy of Solael pass/fail: no downstream effect (A7:292-293).
4. Uroboruuk: talk after the kill and before unsealing; once unsealed he leaves and the information is lost (A7:226-227).
5. Fate of the Bloodsworn: only available if the Act 6 side quest NPC was freed first; moving beyond Vanguard before finishing that Act 6 quest can leave the boss unchanged and the corpse absent (A7:332-335).
6. A Mother's Gift: Deira vanishes after turn-in; no effect on secret quest flags (A7:356-357).
7. Maw of Enaht: do not miss the pot in the hidden path (A7:316).
8. Difficulty-specific: Worthy of Merit (Elite and Ultimate only); Tomb of the Eldritch Sun skill point, The Messenger attribute point, Shattered Realm points (Ultimate only); Bonebleach Basin (Ultimate only) (A7:262, 224, 342, 376-378, 441).
9. Soleil's The Word of Rahn achievement entrance is locked out on difficulties where you took another faction (A7:431-433).
10. Wrong riddle answers apply a long debuff (A7:428-429).

### Gaps
- Enemy level ranges: not stated anywhere in the page, except Bonebleach Basin minimum level 90 (A7:443).
- Boss names for most dungeon bosses: not stated (Galfang, Navan, Ishtar, Dravis, Okaros "The Messenger", and Dusk Reaper are given; the Tomb of the Eldritch Sun and Throne bosses are not).
- Faction leaders and some NPC names are given only in Japanese transliteration; EN spelling not on the page. Cross-check with S001.
- Order of Korvan Plateau / Lost Oasis in the route: not stated, only listed in the rift list.
- "Sunward Spire" (S001 shrine) vs "Burning Spire" (W001 page): the page and S001 do not link them. Treat as unconfirmed.
- Howling Depths and Throne of the Three chests: no W001 text on how to reach them.
- Emissary spawn trigger: the page body and reader comments conflict (A7:58-64 vs 466-471).
- Conflict with S001: S001 lists the GT Act 8 Ruins of Abyd shrine with three costs on Normal (Chilled Steel, Cracked Lodestone, Searing Ember) and one on Ultimate (Radiant Gem); W001 says nothing about shrines.

---

## W001 Act 8: Fangs of Asterkarn (GrimTools Act 7; FoA)

Hub town: Kurnhold (from rift 5 in the list, A8:30-31), with Icon's Fortress as the entry point (A8:51). Kurn bonfire is the first rift (A8:18-19).
Start: talk to the scout Avins at Icon's Fortress (right side up the stairs). The requirement is Act 3 done; no other expansion and not even the Icon's Fortress rift event is needed. The Ritual of Cleansing quest, however, needs AoM mid-game and FG late-game progress (A8:50-54).
End: kill Beronath the Corruptor of Asterkarn at the Roof of the World and report to Ugra/Igra at Kurnhold (A8:161). Beronath is stronger than earlier act bosses, superboss-level in Ascendant mode (A8:162). No personal rift in the fight area, open one near the storyteller first (A8:163).

### Areas in route order
Order from page layout (rift list A8:18-46 and quest text). Shrines from S001 GT Act 7 (SHN:9, SHU:9), chests from CH:9.

| # | Area (EN name) | Rift? | Main quest beats here | Side/faction/secret quests started or done here | Named bosses / heroes | Shrines (S001) | One-shot chests (CH:9) | One-offs, choices, missables, gates |
|---|---|---|---|---|---|---|---|---|
| 0 | Icon's Fortress (old campaign) | existing | Trouble in AsterKarn (A8:50-54) | Battlefield Spoils items on the way to the Kurn bonfire (A8:437) | none | none | none | Needs Act 3 only |
| 1 | Kurn bonfire | Rift 1 (A8:18) | none | A Hearth in the Blizzard (first FoA quest), Broken Blade turn-in, Cleanse the Land item hunt, Blasted Hemlock item for Chillborn Curse (A8:246-249, 415, 324) | Tundra's Bane Rugl, north to northeast (A8:247) | none | none | none |
| 2 | Frostveil Highlands | Rift 2 (A8:21) | The AsterKarn Incident: kill Garmil the Lost near the rift (A8:63-65) | Feathers of a Bird (Eirin) (A8:262-265); A Hearth in the Blizzard; Broken Blade (A8:413-415); Reforged in Hellfire starts (A8:424); Battlefield Spoils (A8:436-438) | Garmil the Lost, Rugl | Frostveil Highlands: Defeat monsters (SHN:9) | Kurn Offerings (Frostveil Highlands) and Exalted Stash (Frostveil Highlands) (CH:9) | Forgotten monument holds the blade shard (A8:414). Rock feathers: 1 far west, 4 more north (A8:265) |
| 3 | Icebound Passage | Rift 3 (A8:23) | Journey to Kurnhold, requires the quest item from Wolfgarn (A8:67-76) | none | none | none | none | You must talk to the sentry outside the gate; this is not tracked in the log (A8:77) |
| 4 | Freyoll Valley | Rift 4 (A8:25) | none | Cleanse the Land shrine; Blood Rage cabin (A8:287-292); Thieving Grobles? (A8:350-354); Chillborn Curse (Maldarf) (A8:320) | none | none | none | none |
| 5 | Kurnhold | Rift 5 (A8:27) | Bloody Sins, Source of Corruption, Ritual of Cleansing turn-ins, Ascend and Beronath turn-ins (A8:80-161) | Altar of Ascension, Kurn Solutions, Wondrous Elixirs, The Dread, Keep it in the Family, Sons and Daughters of Kurnhold, faction Old Wounds / Old Alliances / Legacy of War (A8:442-510) | Chief Igra, storyteller Magwyn | none | none | Hub |
| 6 | Voldur River | Rift 6 (A8:33) | Bloody Sins path (A8:87) | A Black Heart (Blackheart's lair west of the rift) (A8:204); The Mead Must Flow (A8:297-299); Cleanse the Land shrine (A8:191); Chillborn Curse option (A8:326) | Druid Blackheart | Voldur River: Frozen Aster (SHN:9) | none | Blackheart's mark-like skill absorbs 90% damage; step away to break the link (A8:205) |
| 7 | Guardian's Sorrow | Rift 7 (A8:35) | Bloody Sins: kill Yura Eye of the Void beyond the Voldur crossing (A8:87-88) | Night Hunt (Grisha) (A8:171-173); Old Alliances approach (A8:497) | Yura (A8:87); Everknight (A8:173) | none | none | Yura's cross-pattern attack is very strong, move out when you see it (A8:88). Last of the Elder Ones hidden path (A8:464) |
| 8 | Ulo's Springs | Rift 8 (A8:39) | none | Cleanse the Land shrine (A8:193); Into the Breach (Ulo's Regret) (A8:304-305); Dirge of Night first fragment (A8:380); Last of the Elder Ones; Different Hunger / Spirit of Vengeance doors (A8:231, 241) | Everknight; Elder Noktukari (hidden) | none in S001 for this area | none | Ravager's Redoubt entrance: item "magma orb" near the ice wall north of the rift (A8:231) |
| 9 | Utak Kunar | Rift 9 (A8:42) | none | Restless Dead (Utaro) (A8:217-226); Keep it in the Family family house northwest (A8:347); Legacy of War start east (A8:510) | Gund Thornbelly, Hasia Flameblood, Maruda the Forsaken, Kraknee the Usurper | Ruins of Utak Kunar: Frozen Aster (SHN:9) | none | The three targets are in the Scarfell Abyss east of the rift (A8:219) |
| 10 | Dread Wastes | Rift 10 (A8:45) | Source of Corruption: south, east, inside Black Fortress (A8:100) | Hounds of Ch'thon (A8:398-405); Edge of Sanity (A8:362); Dirge of Night second fragment (A8:382); Sons and Daughters (A8:393); Keep it in the Family (A8:343); Reforged in Hellfire altar (A8:427); magma orb ritual (A8:515) | Chief Grardil (A8:142); Rinn'Valgoth, Grul'Thunn (A8:427; D001 journal) | Dread Wastes: Defeat monsters (SHN:9) | none | Grardil is exceptionally hard for a story boss (A8:143) |
| 11 | Black Citadel / Black Fortress | Rift 11 (A8:19) | Beating Heart of the Void: three blood basins, rift in the world's crack (A8:141-142) | Source of Corruption (A8:100), magma orb merchant (A8:513) | Nadd the Consecrated deep in the rift (A8:142) | none in S001 listed | none | Magma orb seller sits northwest of the Black Citadel rift; costs 37,500 iron bits (A8:513) |
| 12 | Glacial Grotto | Rift 12 (A8:22) | Ascend the Roof of the World route across the glacier (A8:146) | none | none | none | none | none |
| 13 | Glacier's Edge | Rift 13 (A8:26) | none | The Black Lodge (Belladonna) (A8:329-334); Dirge of Night third fragment (A8:384) | Threshold guardian if riddles fail (A8:332) | none | Black Lodge Spoils (Black Lodge) (CH:9) | Riddle can be cancelled and re-picked; failures carry a penalty (A8:334) |
| 14 | Pilgrim's Rest | Rift 14 (A8:28) | none | A Chilling End (Valirren) (A8:276, 268); It Takes Guts (Drak Kamur ruins) (A8:433) | Obsidian Swordsman (A8:433) | none | none | Obsidian Swordsman set drop cannot be converted (A8:434) |
| 15 | Aurora Peaks | Rift 15 (A8:32) | Ascend the Roof of the World (A8:146-151) | Chilling End relic (A8:267) | none | Aurora Pinnacle: Defeat monsters (SHN:9) | Exalted Stash (Aurora Pinnacle) (CH:9) | none |
| 16 | Bitter Wind | Rift 16 (A8:35) | none stated | none stated | none | none | none | Page gives no content for this rift area |
| 17 | Aurora Pinnacle | Rift 17 (A8:37) | none | Great White Wolf (A8:209-211); Heights of the Aurora (A8:407-410) | none | none | Exalted Stash (Aurora Pinnacle) (CH:9) | none |
| 18 | Roof of the World | Rift 18 (A8:40) | Ascend (A8:151-154); Great Beast Beronath (A8:157-163) | Heights of the Aurora walls (A8:409) | Prodromus Harbinger of the End; Beronath Corruptor of Asterkarn | none | Beronath's Offerings (Roof of the World) (CH:9) | Cannot open a personal rift in the Beronath arena (A8:163) |
| 19 | Kruu'Sul Crags | Rift 19 (A8:44) | none | Old Alliances: Snarltooth's village, blood trial (A8:494-499) | Chief Snarltooth | none | none | Entrance needs a magma orb at the ice wall (A8:497) |
| S | Scarstone Depths | dungeon | none | none | none | Scarstone: Defeat monsters (SHN:9) | none | none |
| S | Temple of N'erf (Ultimate only) | dungeon | none | none | none | Threshold Between: Skeleton Key (Ultimate only, not Elite; SHU:9, SHU:2) | none | none |
| S | Lost Cairn Grotto, Crimson Expanse, Mammoth Burial Grounds | areas | none | none | none | none | Exalted Stash (Lost Cairn Grotto), Exalted Stash (Crimson Expanse), Vault of Bal-Eigan (CH:9) | W001 page has no text for these chests |
| S | Ravager's Redoubt / Elderveil | areas | none | A Different Hunger (Barrowholm friendly or unmet) / Spirit of Vengeance (Barrowholm hostile) (A8:228-242) | Chief Scorv; Elder Noktukari | none | none | See choices |

### Enemy levels (S001 map data, 1.3.1.2)
Monsters scale to your level inside each area's range: Normal gives min-max; Elite and Ultimate give the floor (cap 120 unless noted). Evidence: source-notes/raw/S001-grimtools-map-area-levels.md (GrimTools map data built from the game files), Normal minimum cross-checked against W002 area pages.

| Area | Normal | Elite floor | Ultimate floor |
|---|---|---|---|
| Frostveil Highlands, Icehowl Cavern, Frozen Cellar, Forgotten Memorial | 36+ | 45 | 60 |
| Kurnhold, Freyoll Valley, Guardian's Sorrow, Icebound Passage, Kurn Cellar, Fekk's Burrow, Blackheart's Hideout | 38+ | 48 | 62 |
| Ulo's Springs, Ulo's Remorse, Ruins of Utak Kunar, Evernight Valley, Ravager's Redoubt, Kruu'Sul Crags, Ch'thuul Rise, Bloodbound Bastion | 40+ | 50 | 64 |
| Dread Wastes, Tamarog, the Black Citadel, The World Tear, Crimson Expanse, Obsidian Wound, Elderveil | 42+ | 52 | 66 |
| Glacier's Edge, Pilgrim's Rest, Glacial Grotto, Mammoth Burial Grounds, Black Lodge | 44+ | 54 | 66 |
| Aurora Peaks, Yulgir's Overlook, Bitter Wind Pass, Kamur's Ridge, Ruins of Drak Kamur | 45+ | 55 | 67 |
| Roof of the World | 45+ | 56 | 68 |
| The Threshold Between and the Temple of N'erf areas | 75+ | 90 | 100 |
| Voldur River, Aurora Pinnacle | no value |  |  |

"+" = no Normal cap below 120. "no value" = the area's map label sits outside every level region in the data.
Grimarillion's own world map (D001: lacks Drang'Gal Fortress) may change these ranges; not decoded.

### Quests
Evidence prefix: A8 = raw/W001-wikiwikijp-quests-act8.md. ST-8-10 is unused. Line cites in area tables are approximate to the quest block; quest-table cites are the reliable ones.

| Claim ID | Quest (EN) | Type | Giver → turn-in | What you do | Rewards stated | Conditions / exclusions / difficulty notes | Evidence |
|---|---|---|---|---|---|---|---|
| ST-8-01 | Trouble in AsterKarn | main | Avins | Talk to Avins up the stairs at Icon's Fortress; enters FoA | not stated | Requires Act 3 only | A8:49-54 |
| ST-8-02 | The AsterKarn Incident | main | Avins / Wolfgarn | Kill Garmil the Lost, escort the scouts via rift, talk to Wolfgarn | not stated | none | A8:56-65 |
| ST-8-03 | Journey to Kurnhold | main | Wolfgarn / Chief Igra | Unseal Icebound Passage with the quest item, cross it, reach Kurnhold, talk to Igra | not stated | You also have to talk to the sentry outside the gate | A8:67-77 |
| ST-8-04 | Bloody Sins | main | Igra → Igra | Go to Guardian's Sorrow, kill Yura Eye of the Void, report | not stated | Yura's cross-shaped mark is strong | A8:79-88 |
| ST-8-05 | Source of Corruption | main | Igra → Igra | Clear enemies at the three Chthonic wounds (Dread Wastes south, east, inside Black Fortress), report | not stated | none | A8:90-100 |
| ST-8-06 | Ritual of Cleansing | main | Storyteller Magwyn → Magwyn | Do three apprentice quests, then talk to Magwyn | attribute point +1 (Ultimate only) | AoM mid-game and FG late-game progress needed for the sub-quests | A8:102-108, 54; GTQ:17 |
| ST-8-07 | Secrets of Ugdenbog | main (sub) | Colin Earnearn | Open the way into Ugdenbog via Burrwitch, collect Ugdenbog essence and Balgor essence | not stated | Essence from Balgor roots between Witch's Refuge and Barrowholm; Balgor essence from Balgor, Rotting Hill, secret area southeast of the Ugdenbog rift | A8:109-113, 134-136 |
| ST-8-08 | Cleansing Fire of a Forgotten God | main (sub) | Targil | Enter the Eldritch Sun tomb in the Korvan basin, take the ember from the first area | not stated | Ember unobtainable before accepting | A8:118-125, 137-139 |
| ST-8-09 | Beating Heart of the Void | main (sub) | Witra Stormspear | Offer Chthon's blood at three blood basins in Black Fortress, retrieve the void heart from the world's crack | not stated | West basin has Grardil, the crack's depths have Nadd: both strong | A8:126-133, 140-143 |
| ST-8-11 | Ascend the Roof of the World | main | Magwyn → Magwyn | Cross the glacier to Aurora Peaks, climb, kill Prodromus Harbinger of the End, report to Magwyn | not stated | none | A8:145-154 |
| ST-8-12 | Great Beast Beronath | main | Magwyn / Igra | Take it at the summit, kill Beronath, report to Igra | not stated | Beronath is a superboss-grade fight in Ascendant mode; no personal rift in the arena | A8:156-163 |
| ST-8-13 | The Night Hunt | side | Huntress Grisha → Grisha | Follow the message north-northeast into a hidden area, use hippogriff bait at the marker, kill Everknight | not stated | none | A8:167-174 |
| ST-8-14 | Cleanse the Land | side | Elfun → Elfun | Offer Frozen Aster at three Kurn shrines (Voldur River, Ulo's Springs, Dread Wastes), return | attribute +1 (Ultimate only) | Voldur shrine is southeast of the rift, north of a constellation shrine | A8:175-195; GTQ:18 |
| ST-8-15 | A Black Heart | side | Bloodraver Hors → Hors | Kill Druid Blackheart in his lair west of the Voldur River rift, deliver the heart | not stated | Blackheart's tether absorbs 90% damage | A8:196-205 |
| ST-8-16 | The Great White Wolf | side | Great White Wolf → same | After Ritual of Cleansing, follow vision to a person due west of Aurora Pinnacle rift | not stated | Fighting that person is possible but very hard | A8:206-212 |
| ST-8-17 | Restless Dead | side | Veilwalker Utaro | Free three spirits in Scarfell Abyss; return | binding stone (Necromancer-containing builds, if you capture) | Gund: dialogue only. Hasia: avoid combat only with Necromancer mastery. Maruda: give the Ancestral Sword (from Kraknee, northeast) to cleanse. Keeping the sword is possible but it is confiscated afterward | A8:213-226 |
| ST-8-18 | A different Hunger | side | Chief Scorv → Scorv | Collect tainted meat in the Dread Wastes and give it to Scorv in Ravager's Redoubt | not stated | Only if Barrowholm is friendly or unmet; entrance needs a magma orb | A8:227-232; D001 journal |
| ST-8-19 | Spirit of Vengeance | side | Elder Noktukari | Fight Scorv, take the Ravager's echo to Noktukari in Elderveil | not stated | Only if Barrowholm is hostile | A8:233-242; D001 journal |
| ST-8-20 | A Hearth in the Blizzard | side | Chief Salf Hinterland → same | Kill Tundra's Bane Rugl, take the flank meat | not stated | First FoA quest | A8:243-248 |
| ST-8-21 | Dread encounter (JA title only) | side | Dread Remnant | Auto-accepted on entering Kurnhold in Ascendant mode; talk to the remnant near Devil's Crossing rift | not stated | Ascendant mode only | A8:249-253; D001 journal |
| ST-8-22 | The Dread | side | Elder Thorbjorn | Auto-offered after beating the Dread once; talk to him at the east end of upper Kurnhold | skill point +1 (Ultimate only) | The Dread appears via the altar of ascension or Ascendant mode | A8:254-259; GTQ:20; D001 journal |
| ST-8-23 | Feathers of a Bird | side | Eirin → Eirin | Collect three rock feathers around Frostveil Highlands, return | not stated | none | A8:260-265 |
| ST-8-24 | A Chilling End | side | Valirren | Fetch Midwinter's relic from the corpse east of Roof of the World rift; take it to the Midwinter shrine at Pilgrim's Rest, choose | amulet "Midwinter's Relic" if you steal it | Stealing costs 250 Kurn reputation on every difficulty; spirit wraith fight if you keep it; the epic amulet can be awakened in normal, empowered, and mythical tiers; mythical needs the Ultimate quest | A8:266-285 |
| ST-8-25 | Blood Rage | side | Luklin / Langerel | Kill Dagmar northwest of Voldur River rift, speak to Luklin in the dungeon, report to Langerel | not stated | none | A8:286-292; D001 journal |
| ST-8-26 | The Mead Must Flow | side | Mikola → Mikola | Find Fek's lair, collect three mead barrels, return | not stated | A boss monster is near the barrels | A8:293-299 |
| ST-8-27 | Into the Breach | side | Yurgrin | Auto on examining Ulo's Regret; rescue Yurgrin, fight Chthonic group, talk at the exit | not stated | none | A8:300-305 |
| ST-8-28 | Chillborn Curse | side | Maldarf | Talk to Lenoris and Klin; item depends on Klin's dialogue: lift the curse (lightning-struck tree southeast of Kurn bonfire) or strengthen it (3 Dire Hemlock near the Voldur rift) | not stated | Occultist has an extra dialogue line; outcome likely the same (comment) | A8:306-326, 535; D001 journal |
| ST-8-29 | The Black Lodge | side | Belladonna | Enter the lodge, answer three riddles, talk to Leos at the exit | not stated | Failing a riddle even once turns the threshold guardian hostile; repeatable | A8:327-334 |
| ST-8-30 | Keep it in the Family | side | Vesela Gulder | Kill the Gulder family in the house northwest of Utak Kunar rift, take the shield back to Vesela, give or fight | Kurn reputation +75 on Normal if you kill her | If you pick up the shield before taking the quest, the attack option disappears and she is just a person seeking the shield; the family is still killed | A8:335-348, 532 |
| ST-8-31 | Thieving Grobles? | side | Jonast | Find the weapon east of the cage north of the Freyoll rift, bring it to Kurnhold | possible increased reward if you pick up the Strange Ledger | Ledger lets you choose between Jonast and Chief Olgar; giving to Olgar can progress without ever talking to Jonast | A8:349-358 |
| ST-8-32 | Edge of Sanity | side | Kovcha | Talk to Kovcha south of the cleansing altar in Dread Wastes; calm or fight | Drakulus recipe if you calm | Shaman and Berserker (werewolf/wereraven form) get extra options; Kovcha can be returned to human regardless of mastery (comments) | A8:359-365, 538-540 |
| ST-8-33 | Dirge of Night | side | Valiria → Valiria | Collect three poem fragments, talk to Valiria at Yurgil's Lookout | skill point +1 (Ultimate only) | Fragments: north of Ulo's Springs, northwest Dread Wastes, north of Glacier's Edge rift | A8:366-384; GTQ:19 |
| ST-8-34 | Sons and Daughters of Kurnhold | side | Mikkon / Talya | Rescue Deathmir southwest of the Black Fortress merchant, report to Talya | not stated | none | A8:385-393 |
| ST-8-35 | Hounds of Ch'thon | side | Pathreader Haldir | Take three reports from marked corpses in Dread Wastes | not stated | none | A8:394-405 |
| ST-8-36 | Heights of the Aurora | side | Orb of Runes | Auto when carrying Beronath's rare horn (drops after finishing FoA); use at the orb beyond the wall southeast of Roof of the World rift | recipes (3) | Needs a magma orb; horn drops on Ultimate and in theory on Normal/Elite (1% on Normal per comment); horn stays after use | A8:406-410, 542; D001 journal |
| ST-8-37 | A Broken Blade | side | Storyteller Atolka | Find the shard in the forgotten monument, show Atolka on the bridge east of Kurn bonfire | not stated | none | A8:411-415; D001 journal |
| ST-8-38 | Reforged in Hellfire | side | Atolka | Get pure obsidian shard (Rinn'Valgoth), pure obsidian fragment (Grul'Thunn), 10 tainted meat at the cleansing altar, deliver the sword to Atolka in Dread Wastes | not stated | none | A8:417-427; D001 journal |
| ST-8-39 | It Takes Guts | side | Atolka | Enter Drak Kamur ruins from a building by the Pilgrim's Rest rift, kill the Obsidian Swordsman, give Atolka the Profaned Effigy | Obsidian Swordsman set (chance drop) | Set cannot be converted | A8:429-434; D001 journal |
| ST-8-40 | Battlefield Spoils | side | none | Break crates to find Eluran seal fragments (4), open the abandoned hidden chest | Bloodbound Totem and several rares | Chest can be reopened after the quest | A8:435-438; D001 journal |
| ST-8-41 | Altar of Ascension | facility | Runekeeper Jorn | Talk to Jorn northwest of Kurnhold rift | unlocks ascension altar and ascending items | Needs level 50 and the Kurnhold journey done | A8:441-445 |
| ST-8-42 | Kurn Solutions | facility | Yurgrin | After Into the Breach, talk to him near the smith | Yurgrin becomes an inventor, inventors elsewhere get "Alter" | none | A8:446-449 |
| ST-8-43 | Wondrous Elixirs | facility | Herbkeeper Nadala | Talk to her near the Kurnhold smith | potion customization at Kurnhold | none | A8:450-452 |
| ST-8-44 | Toil and Trouble | facility | Brewer Akathon | Get Ugdenbloom and Silvarian resin; return | Menhirs recipe; potion customization at Witch's Refuge | Needs Wondrous Elixirs first | A8:454-461; D001 journal |
| ST-8-45 | The Last of the Elder Ones | facility | Nadala / Elder Noktukari | Follow the hidden cliff path west of Guardian's Sorrow rift, talk to Noktukari in Elderveil | not stated | Added in v1.3.1.0 as a hint to the otherwise unmentioned route | A8:462-465; D001 journal |
| ST-8-46 | Old Wounds | faction | Chief Vilgar | Collect four relics (Arkai, Wolfrin Bloodbeard, Grila Frostfire, Elder Tomakar), return | not stated | Johnny Scarcut: buy it, kill, or (Nightblade or Inquisitor mastery) get it free by dialogue | A8:466-488, 528-531 |
| ST-8-47 | Old Alliances | faction | Vilgar | Break the ice wall northeast of Guardian's Sorrow rift with a magma orb, talk to Snarltooth, survive the blood trial, report | not stated | Trial can be redone | A8:489-499 |
| ST-8-48 | Legacy of War | faction | Vilgar | Clear Bloodbound Fortress, kill Vok Bloodspill, Jaha Rhinohorn, General Ironeye | The three bosses later appear at Ironeye's Hideout north of Utak Kunar | Needs all Act 8 main quests, Old Alliances, Honored+ Kurn; Vok may fail to spawn (bug), try leaving and returning; boss may need elapsed time | A8:500-511, 544-546; D001 journal |
| ST-8-49 | Secret quests (FoA) | secret | none | Page marked unedited | not stated | none | A8:524-525 |

### Choices and missables
1. Restless Dead: three spirits; Gund can be cleansed without combat; Hasia needs Necromancer mastery to avoid combat; Maruda needs the sword from Kraknee. Necromancer-containing classes can capture instead of releasing for a one-use binding stone. The Ancestral Sword is confiscated after the quest; you cannot keep it (A8:219-226).
2. Barrowholm relationship decides A different Hunger (friendly or unmet) versus Spirit of Vengeance (hostile) (A8:229, 238).
3. A Chilling End: steal the relic or return it. Stealing costs 250 Kurn reputation on every difficulty, gets the amulet, forces a wraith fight; the mythical amulet needs the Ultimate quest (A8:278-285).
4. Chillborn Curse: lift or strengthen the curse; the two outcomes need different quest items (A8:322-326).
5. Keep it in the Family: hand over the shield or fight Vesela (+75 Kurn reputation on Normal if killed); taking the shield before the quest removes the attack option (A8:347-348, 532).
6. Thieving Grobles?: Strange Ledger opens a choice between Jonast and Chief Olgar; Ledger is not shown in objectives (A8:356-358).
7. Edge of Sanity: calm Kovcha for the Drakulus recipe, or fight (A8:363-364).
8. Old Wounds: Johnny Scarcut price via buying, killing, or free by Nightblade/Inquisitor-class dialogue (A8:488, 528-531).
9. Legacy of War is repeatable only through spawn quirk, see bug notes (A8:511, 544-546).
10. Difficulty-specific: attribute/skill points on Ultimate only for Ritual of Cleansing, Cleanse the Land, Dirge of Night, The Dread (A8:108, 180, 371, 256).
11. Magma orb: consumed on use per door; not soulbound, can be shared by stash; the inert orb can be bought multiple times by changing areas (A8:520-523).
12. Heights of the Aurora needs Beronath's horn from Ascendant fights or normal kills; the horn is not consumed (A8:408-410).
13. Mythical amulet awakening requires matching tiers (A8:284-285).

### Gaps
- Enemy level ranges: not stated.
- Rift 11's exact name: the page lists "Black Citadel" in the rift list but "Black Fortress" in quest text. Presumed the same area; not confirmed.
- Shrine-to-area mapping is from S001 names only; W001 mentions no shrines.
- Frostveil, Voldur, Utak Kunar shrines cost Frozen Aster per S001; the page says Frozen Aster is also consumed by Cleanse the Land (A8:189), so total need is not stated.
- Ritual of Cleansing: Colin Earnearn, Targil and Witra names in JA transliteration only.
- Secret quests: page "unedited" (A8:525).
- Lost Cairn Grotto, Crimson Expanse, Mammoth Burial Grounds chest access: no W001 text. Bitter Wind: nothing besides the rift list.
- Rift numbering on the page does not match travel order (rift 11 = Black Citadel); use the quest text for the path.
- S001 conflicts: none found beyond naming.

---

## Secret quest: Crate of Entertainment (FG, Ultimate only) page

Evidence prefix FGS = raw/W001-wikiwikijp-quests-fg-secret-quest.md. Claim IDs ST-S-fgsecret-NN.
Page says all of it is Ultimate only, tracked only by internal flags (not in the quest log) with very strong enemies (FGS:9-11).

| Claim ID | Step | What you do | Rewards / notes | Conditions / difficulty notes | Evidence |
|---|---|---|---|---|---|
| ST-S-fgsecret-01 | 1. First seal | Find an unmapped door near the Dreeg merchant's wall in the Conclave of the Three (mostly hidden by a tent). Inside is a plain Crate (Ultimate only). Break it; a Crate Spirit appears. | Triggers the other five crates to appear; order afterward does not matter | Room is enterable on every difficulty, crate only on Ultimate | FGS:23-31 |
| ST-S-fgsecret-02 | 2. Hidden Refuge | Hidden area north of the Osyr rift, marked by a prayer shrine; crate in the northwest, hidden behind a tree at the default camera angle | Urn with Leovinus Ring in the same area | none | FGS:32-35 |
| ST-S-fgsecret-03 | 3. Sunbane Oasis | Hidden area between Cairan Docks and Sunbane Oasis rifts, reached by walking north along the waterway | A hidden wreck only | Crate hidden by tree at default camera | FGS:36-39 |
| ST-S-fgsecret-04 | 4. Ruins of Abyd | Closer from the Vanguard rift: east out of Vanguard, then north to a breakable wall | none | none | FGS:40-43 |
| ST-S-fgsecret-05 | 5. Valley of the Chosen | South of Korvan City rift is the Tomb of Nephos entrance; east of it, a breakable ruin gate facing northwest hides the crate | none | Hard to see at default camera | FGS:44-47 |
| ST-S-fgsecret-06 | 6. Tomb of the Eldritch Sun | Second floor, western hidden area (where the journal "Korvan Elegy part 4" is), breakable wall inside, crate further in | After all six, a new message appears and Bonebleach Basin opens | Do step 7 first | FGS:48-53 |
| ST-S-fgsecret-07 | 7. Chilled Heart | At Vanguard, stand in the green swirling damage zone made by ritualists; the heart appears after cumulative time | Keep it in your pack, not stash | May be obtained on another character and moved via shared stash; the NPC south of the zone hints at it on Ultimate | FGS:54-62 |
| ST-S-fgsecret-08 | 8. Bonebleach Basin | At Cairan Docks (northwest), a ground drawing of a crate; after all six crates are broken the wall falls. Sandstorm damages almost all ground and grows with distance; shelter behind rocks and wrecks. Altar in the north needs the Chilled Heart to open the rift. | Journal "Sea of Dust" (3), a howling beast's drop, a grip with a drop attached, Bonebleach Halberd (MI of an enemy found only here, a camel) | No personal rifts here, no announcement. Aether lump (75% absorb, 8 s) helps; Primordis ignores the DoT (comment) | FGS:63-78, 126 |
| ST-S-fgsecret-09 | 9. Sanctum of the Chosen to Edge of Reality | Prayer shrine and five levers; hit them in item-rarity color order white, yellow, green, blue, purple. Open a personal rift first (usable here). Beyond is Edge of Reality with a field of giant maggots: do not attack, release pets. Aura toggles auto-on since v1.2.0.0, Yugol's Ichor disables them for 120 s. One slightly differently colored "completely ordinary" maggot is the target; burst it. A rift opens in the ruin. | none | Levers only on first visit; the maggot kill must be repeated each session | FGS:79-101 |
| ST-S-fgsecret-10 | 10. Crate of Entertainment boss | Rift leads to a Korvan-City-like area, then another rift to a fusion of Eldritch realm and Devil's Crossing; enter the prison and the box-headed boss attacks. Top-tier boss, needs counters | Guaranteed: a slightly funny box; 25%: Wilhelm's Wonderful War Gem; two chests in the prison; a rift to the Bonebleach Basin rift (no other way back) | none | FGS:102-113 |

Choices and missables (secret quest): crates need the first seal broken first (FGS:30-31); the Chilled Heart must be in the pack at the altar (FGS:58-60, 73); the maggot kill repeats each session (FGS:101); no way back from Bonebleach except via the sanctuary (FGS:113).
Gaps: no enemy level range except A7:443 (minimum level 90); no boss mechanics (separate page); boss item names (box, war gem) are only partly given.

Also see the Act 7 quest page: ST-7-34 (A7:436-447), which gives the same Bonebleach info and notes the quest log shows nothing (A7:446), and that two joke items drop there (A7:447).
