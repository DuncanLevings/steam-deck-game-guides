# Loot — Ghol Acid Ritualist loot watch and the keep list

Written 2026-12-21. Grim Dawn 1.3.1.2 (D001) and Grimarillion v98 (D002), decoded from the owner's install. Original text; numbers come from the game data unless a source is named.

## How this was read

- **Drop sources.** Every record in the merged databases was scanned for references to other records, giving a reverse graph from an item through loot tables to the creatures, chests, blueprints and merchants that drop or sell it (`source-notes/tools/lootgraph.py`, `lootq.py`, `lootsum.py`; private output in `source-notes/loot/`). Setups `vanilla` and `grim`.
- **Drop chances.** A creature's slot chance (`chanceToEquip<Slot>`) times the slot's item weight, times each table's weight share on the way down (`lootprob.py`). Level variants of one item are summed: the game picks the variant that fits the monster's level (`forceHighestLevel`). So "100%" means "every kill drops one, at the variant for that level". Figures are per kill on the creature named. They ignore the general random-legendary tables, which every monster also rolls.
- **Where creatures spawn.** New this pass: the full world map (`gdx3/resources/Levels.arc` → `world001.map`, 2,044 levels; Grimarillion's own map, 2,028 levels) was read level by level for the record paths it places (`levelrefs.py`). Each level carries the riftgate region the game's map window assigns it (38 regions, e.g. "Korvan Sands", "Darkvale Gate"). A creature's regions are the regions of every placed proxy, spawn pool or shrine that can spawn it (`lootsrc.py`). Region names are coarse: one region covers several named areas. Creatures in shared "random hero" pools show up in 15+ regions and are listed as "anywhere". Quest bosses spawned by scripts have no placed proxy; their places come from the route phases and stages.md.
- **Route places** are the phase ids in game.json. Normal recommended levels are the phases' own.
- **Grimarillion.** Each build item was re-run on the `grim` setup. Grimarillion never removes a source for a build item; it adds merchants. Where it removes a monster-infrequent slot elsewhere, it usually drops an augury card instead (death hooks in `scripts-grim/.../deathhooks.lua`).

## 1. Build items

"MI" = monster infrequent: a named Rare that only certain monsters drop. Levels are the required levels of the variants.

### Levelling gear

| Item (slot) | Variants (req. level) | Source and per-kill chance | Where on the route | Grimarillion |
|---|---|---|---|---|
| **Warden's Judgment** (mace, +3 Raise Skeletons) | 12, 28, 52, 70 | Warden Krieg, guaranteed (main-hand slot, `warden02.dbr`) | 03-act-1-warden (Krieg sits at the lab's level, 16-30 on Normal, so the level-12 variant can roll) | same, plus the Darkest Dawn smith |
| **Scorpius Pummeler** (scepter, +3 Blight Fiend, +3 Briarthorn) | 20, 40, 55, 70, 84, 94 | The Duskreaper 42%; scorpion heroes 15% each (four named heroes plus four at devotion shrines, 5% for Thorprinx); Korvan Scorpius champions 1-1.5% | 05-fg-korvan-sands and 06-fg-cult: scorpions fill the Korvan Sands, Korvan Plateau, Sunbane Oasis and Lost Oasis regions; the Duskreaper is 06-fg-cult-duskreaper. Also random stock at the Tomb of the Heretic's skeleton merchant (`merchanttbl_c201`) | same, plus the Darkest Dawn smith |
| **Vitriolic Gallstone** (component, needs level 20) | 20 | Crafted: known by every blacksmith from the start (`craftingDefaultRecipes`); 4 Mutagenic Ichor + 4 Aether Crystal + 2,000 Iron Bits. Mutagenic Ichor drops from insect beasts, the scorpions included | 05-fg-korvan-sands, same scorpions | also fits spears and staves |
| **Bloodsworn Codex** (off-hand, +3 Briarthorn, +8-9% pet health) | 20, 35, 50, 70, 84, 94 | Zaria, the Carver ~99%; Bloodsworn cultist heroes 30% (six named, roam random hero pools); FG bounty target Ludia Bloodwhisper 30%; Bloodsworn champions 0.7-9% | 14-act-3-darkvale (Zaria, optional village boss in Darkvale). Champions with keys also spawn in the Burrwitch, Lower Crossing, Pine Barrens, Twin Falls and Lone Watch regions, but on Normal Act 1 they're below level 20, so no variant can roll there | same, plus the Darkest Dawn smith and a "Replica" |
| **Zaria's Pendant** (amulet, +1 Shaman, +8% pet health) | 32, 52, 70, 84, 94 | Zaria, the Carver, guaranteed; nothing else drops it | 14-act-3-darkvale (Normal 34-37: the level-32 variant) | same, plus the Darkest Dawn smith |
| **Wendigo Gaze** (medal, +3 Undead Legion, +6% pet speed) | 40, 55, 70, 84, 94 | Handarroth, Ollivioth and Yuvolloth 33% each; wendigo heroes 10-15%; wendigo champions 1.25-2.5%; the Barrowholm wendigo-altar chest (one of ten Wendigo-cult items in its table) | 22-aom-gloomwald (altar chest, Barrowholm) and 23-aom-ugdenbog (The Feast sends out the three; wendigo packs around Barrowholm and Ugdenbog). Normal 42-46 fits the level-40 variant | same |
| **Emblem of the Leaping Mantis** (medal augment) | 1 | Cult of Bysmiel quartermaster, Friendly (data.md §6) | Bysmiel is the build's Normal cult (04-fg-conclave onwards) | same |

### Final gear

| Item (slot) | Variants | Source | Where on the route | Grimarillion |
|---|---|---|---|---|
| **Black Hand of Sanar'Siin** (mace; Epic, Awakened version Legendary) | Epic 60, 94; Awakened 94 | Random Epic from the general tables; no fixed source. Best odds in the data: the Iron Maiden and Fabius nemeses, ~0.18% per kill | 46/49/53 farm phases; awakened in 45-ashes-and-awakening | unchanged |
| **Reaper of the Accursed** (off-hand) | 58, 84 (Legendary) | Random legendary; best odds Larria and Janaxia (Ugdenbog witches) ~0.06% | 46/49/53 | unchanged |
| **Rotmender's Ring** ×2 | Epic 65, 94; Awakened 94 | Random Epic. The seven Magi of the Tomb of the Heretic have a dedicated ring table that holds it: ~0.36% per Magus kill | 49-endgame-farm-2 (Magi) and the farm phases; awakened in 45 | unchanged |
| **Blightshard Amulet** | Epic 24, 65, 94; Awakened 94 | Random Epic; Grul'Thunn of the Crimson Tides ~0.12% | 30-foa-utak-kunar (Grul'Thunn), farm phases; awakened in 45 | unchanged |
| **Ghol's Mark / Raiment / Reach / Mantle** (Ghol's Malice set) | 94 (Legendary) | Random legendaries. The Fangs of Asterkarn key-dungeon bosses roll set tables that hold them: Yurra Voideye ~0.24% (Ascendant version), Naddo the Anointed ~0.17%, Rinn'Valgoth ~0.15% per kill, per piece. Ghol's Raiment also has a blueprint in the legendary blueprint table (boss and special chests, monster totems, a few quest bosses) | 29-foa-ulo (Yurra), 31-foa-dread-wastes (Naddo), 30-foa-utak-kunar (Rinn'Valgoth), 44-noktukari (key dungeons in Ascendant), 46/49/53 | Grimarillion adds Shattered versions of Mark and Reach (build notes) |
| **Eyes of Mogdrogen's Chosen** (helm) | 94 | Guaranteed from **Mogdrogen the Wolf in the frozen north** when you make him hostile **on Ultimate** (`areahmogdrogen.lua`: Normal and Elite spawn `mogdrogenthewolf_01`, which drops Spaulders of Mogdrogen; Ultimate spawns `_02` and Ultimate in Ascendant `_03`, both dropping the Eyes). The script makes him a boss "for this session only", so the fight can be repeated in later sessions. He's at level 90-100 plus scaling. **Not** the Avatar at Mogdrogen's Shrine in Asterkarn Valley: that one drops Spaulders (Normal/Elite) and Mantle of Mogdrogen (Ultimate) | 32-foa-black-citadel area (Mogdrogen the Wolf, west of the Aurora Pinnacle riftgate); the route has no step for this fight yet | unchanged |
| **Deathwalker's Grace** (boots) | 75, 94 (Legendary) | Random legendary; Grul'Thunn ~0.4% | 30, farm phases | unchanged |
| **Bysmiel-Sect Legguards** (rare, rolled affixes) | 30, 60, 75, 84, 94 | Guardian of Bysmiel, guaranteed; nothing else | 17-act-4-fort-ikon (Bysmiel's Path). For the final level-94 copy the Guardian has to die at 94+: whether he can be refought after the Hidden Path quest is unknown | same |
| **Lunal'Valgoth's Waistguard** (rare, +1 Necromancer) | 40, 55, 70, 84, 94 | Lunal'Valgoth, 50% (the other 50% is Lunal'Valgoth's Girdle) | 24-aom-malmouth-outskirts (spawned by the Void quest script, `areaequestvoid.lua`) | same |
| **Medusa's Sash** (Grimarillion only) | 25 Epic, 50, 75, 94 Legendary | Random, general tables; best ~0.2% per kill | anywhere | Grimarillion only |
| **Mogdrogen's Ardor** (relic) | 90 | Crafted from its blueprint. The blueprint is in the Mythical relic tables (boss and special chests, totems, some quest bosses) and in the quest-reward pool `tdyn_blueprints_questreward_seta04`, which the quests Black Heart of the Void (Outcast) and The Origin of the Slith (Devil's Crossing) use. Which difficulty uses which reward pool isn't readable (binary quest files) | 19 (Black Heart of the Void, Outcast pick only), Origin of the Slith (Devil's Crossing Honored, no route step yet: state.md); otherwise farm phases | unchanged |

### Components and augments

| Item | Req. level | Source | Where |
|---|---|---|---|
| Vitriolic Gallstone | 20 | default recipe (above) | from 05 |
| Silvercore Bolts | 27 | blueprint: Devil's Crossing quartermaster, Respected; also in a general blueprint table (`tdyn_blueprints_b03`). 4 Imbued Silver + 4 Roiling Blood + 12 Aether Shards + 12,000 | Devil's Crossing reputation (42/43) |
| Mark of Mogdrogen | 27 | blueprint: Rovers quartermaster, Respected; also `b03`. 4 Mark of the Traveler + 4 Wardstone + 12 Aether Shards + 12,000 | Rovers reputation |
| Black Tallow | 24 | blueprint: Kymon's Chosen or Order of Death's Vigil, Respected; also `b03`. 3 Riftstone + 1 Chthonic Seal of Binding + 1,500 | Act 3 faction (13) |
| Aether Soul | 24 | blueprint: Devil's Crossing, Respected; also `b03` | 42/43 |
| Scaled Hide | 7 | default recipe | any time |
| Eldritch Mirror, Sacred Plating | 75 | blueprint drop only (`tdyn_blueprints_components_b101`); each also needs 16 Ugdenbloom | farm phases |
| Enchanted Earth, Bloodied Crystal | 75 | blueprint drop only (`..._a101`); 8 Ugdenbloom each | farm phases |
| Ravager's Eye, Kurn Roc Eye, Ateph's Will, Dreeg's Veilward, Sylvarria's Essence | 90 | faction quartermasters at Revered (Barrowholm, Kurn, Bysmiel, Dreeg, Coven) | 42/43 reputation |
| Rune of the Dark Progenitor | 90 | blueprint only, in the mobility-rune table that 48 chest tables roll | farm phases |

Grimarillion: the same, except Silvercore Bolts' changed skill (build notes).

## 2. What to look for on random gear, by level band

From the final sheet (VLJzWyMN), the levelling sheet and the brackets in build-notes. Resistances: the cap is 80% on every difficulty; Elite takes 25 points off fire, cold, lightning, pierce and poison; Ultimate takes 50 off those and 25 off aether, chaos, vitality and bleeding (systems.md §1).

| Band | Skills being raised (brackets) | Look for, in order |
|---|---|---|
| 1-20 | Raise Skeletons, Undead Legion, Necromancer | +Raise Skeletons, +Undead Legion, +Necromancer; Bonus to All Pets: damage %, health %; then Physique and health. Resistances aren't a problem yet on Normal; fix any very low one. |
| 20-40 | Will of the Crypt, Blight Fiend to 16, Shaman opens, Briarthorn | +Summon Blight Fiend, +Summon Briarthorn, +Shaman and the skeleton skills above; pet damage %, pet acid and poison %, pet attack speed and health. Fill resistances toward the cap as Act 3-4 enemies hit harder. |
| 40-60 | Respec at 50 to the Fiend and Briarthorn core; Blight Burst, Rotting Fumes, Ill Omen | +Blight Fiend, +Briarthorn, +Necromancer, +Shaman; pet acid, poison and total damage %, pet health; +Undead Legion stops mattering after the respec. Elite usually starts in this band: before it, bring fire, cold, lightning, pierce and poison to 105% on the sheet so they sit at 80% after the penalty. |
| 60-85 | Master of Death, Mogdrogen's Pact, Spectral Binding, Oak Skin, Heart of the Wild | Same pet stats, plus +Master of Death and +Spectral Binding; +all skills. Before Ultimate: 130% on those five and 105% on aether, chaos, vitality and bleeding, so all nine sit at 80%. Physique-heavy gear for health. |
| 85-100 | Shaman to 40, Emboldening Presence, Wendigo Totem; final gear | The named final pieces (section 1). On rolled rares (the legs and belt slots) look for resistances you're missing, +Necromancer, pet damage %. The final sheet holds 80-83% on nine resistances and 13% physical. |

## 3. Extra levelling items for this build, with fixed sources

Only items whose data shows a fixed source on or near the route (≤40 creature sources, or a faction quartermaster). Stats are the ones that matter for this build. "R/E/L" = Rare/Epic/Legendary. Faction items need the reputation tier shown.

Corrected 2026-12-22: pet figures are for the version at the level in the Req. column (D001 `petBonusName` records). Seven rows had quoted the level-70 version. Not re-checked: Ixall's Dominion, Zantarin's Mantle.

**Levels 1-30 (skeleton phase)**

| Item | Req. | Build stats | Source (per kill) | Route |
|---|---|---|---|---|
| Warden's Judgment (R mace) | 12 | +3 Raise Skeletons | Warden Krieg ~100% | 03-act-1-warden |
| Korvaak's Burning-Blade (R dagger) | 20 | +3 Raise Skeletons | Korvaak "Ascended" heroes 15% | 05-07 (Korvan regions) |
| Bloodsworn Codex | 20 | above | above | 14 |
| Spectral Crown (R helm) | 30 | +3 Raise Skeletons, pets +32% damage, +12% health | Wraith of Sorrows ~100% | 14-act-3-darkvale (A Stranger in Need) |
| Death-Watcher Pendant (R amulet) | 30 | +1 Necromancer | Master Ravok ~100%; Order heroes 30% | 14-act-3-darkvale-ravok (Kymon pick: Normal and Elite) |
| Ascended Casque (R helm) | 18 | +3 Spectral Binding | outlaw "aether-touched" heroes 15% | Acts 2-3 (Arkovian Foothills to Rotting Croplands regions) |
| Marrow Band (E ring), Acolyte's Cord (E belt) | 14, 17 | +2 Raise Skeletons, pet health (Band also +2 Briarthorn) | random Epics, no fixed source | worth equipping if they drop |

**Levels 30-50**

| Item | Req. | Build stats | Source | Route |
|---|---|---|---|---|
| Zaria's Pendant | 32 | above | Zaria | 14 |
| Bloodsworn Signet (R ring) | 35 | pets +32% damage, +8% health, +3 Emboldening Presence | Thall'Nosh 30% | 14-act-3-darkvale-karroz |
| Rhowari Void Codex (R off-hand) | 35 | pets +18% damage, +8% health, +7% attack speed | Rovers, Respected | Rovers reputation |
| Rhowari Shoulderguard (R) / Rhowari Cuirass (R) | 35 | +2 Briarthorn, pets +18% / +2 Undead Legion, pets +20% | Rovers, Respected | Rovers reputation |
| Rhowari Lifecaller (E amulet) | 40 | +2 Briarthorn, pets +18% damage, +5% attack speed | Rovers, Honored | 18 (Rhowari Legacy needs Honored anyway) |
| Bargoll's Core (R scepter) | 40 | +3 Blight Fiend, pets +25% | Bargoll 33% | hidden area south-east of the Ugdenbog riftgate: on the route in 31, reachable from 23 |
| Bound Wraith (R off-hand) | 40 | +3 Raise Skeletons, pets +32% | Ugdall 50% (if banished); Vengeful Spirit; Vladris bounty 15% | 23-aom-ugdenbog-ugdall |
| Ascendant Cowl (R helm) | 40 | +3 Undead Legion, +3 Briarthorn, pets +32% | Malmouth "Ascendant" heroes 7.4% | 24-26 |
| Wendigo Gaze | 40 | above | above | 22-23 |
| Ixall's Dominion (R amulet) | 40 | +1 all skills, pets +40% | Ixall (nemesis) ~100% | 48-superbosses-1 (Korvan nemesis) |
| Nyarlathon's Eye / Gaze (R helm) | 40 | +1 Necromancer / +1 Shaman | Nyarlathon ~100%; Kruul 10-20% | 52-superbosses-2 |
| Dread Mask (R helm) | 40 | +1 all skills | The Dread ~100% | 34 / 52 |
| Chains of Brandis (R belt) | 50 | +1 Shaman | Watcher Brandis ~100% | 20-port-valbury |
| Zantarin's Mantle (R shoulders) | 50 | +3 Blight Fiend, pets +40% damage, +10% speed | Zantarin, the Order's nemesis ~100% | appears once the Order of Death's Vigil turns hostile (the Kymon pick on Normal/Elite); no route step |
| Ignus' Shoulderguards (R) | 50 | +3 Briarthorn | Curate Ignus, Kymon's nemesis ~100% | Kymon hostile (the Order pick on Ultimate); no route step |
| Legion Hand Cannon / Legion Voidcutter (R) | 50 | pets +27% (and +10% health / +7% attack speed) | Black Legion, Respected | 13-15 reputation |

**Levels 55-75**

| Item | Req. | Build stats | Source | Route |
|---|---|---|---|---|
| Legion Conjuration Seal (E ring) | 55 | +2 Blight Fiend, pets +35%, +7% attack speed | Black Legion, Honored | reputation |
| Legion Mark of the Void (E medal) | 55 | +2 Raise Skeletons, pets +27% | Black Legion, Honored | reputation |
| Bysmiel Flameshroud Headguard / Pauldrons, Stormshroud Cuirass (R) | 65 | pets +60%, plus +2 Briarthorn (helm) or +8% health | Bysmiel, Respected | Normal cult pick |
| Solael Vile Headguard (R) | 65 | +2 Raise Skeletons, +2 Master of Death, pets +60% | Solael, Respected | Elite cult pick |
| Coven Lifebinder Mantle (R) | 65 | +2 Blight Fiend, +2 Raise Skeletons, +6% pet attack speed | Coven of Ugdenbog, Respected | 23 onwards |
| Kurn Bloodsoaked Mantle / Kurn Void Helm (R) | 65 | +2 Master of Death, pets +60% / pets +60% | Kurn, Respected | 28 onwards |
| Wendigo Spellweaver Spaulders (R) | 65 | +2 Briarthorn, pets +60%, +8% health | Barrowholm, Respected | Barrowholm friendly passes (Elite, Ultimate) |
| Spaulders of Mogdrogen (E) / Mantle of Mogdrogen (L) | 65 / 75 | pets +40% / +50% | Avatar of Mogdrogen (Asterkarn shrine and the frozen-north wolf) | 48 |
| Soulless Gaze (E helm) | 75 | +1 Necromancer | Handarroth, Ollivioth, Yuvolloth 15% | 23 on Ultimate |

Grimarillion differences for this section: the same sources, plus Darkest Dawn smith and swamp smith listings for Warden's Judgment, Ascended Casque, Bound Wraith, Ascendant Cowl and others. Grimarillion **removes** the monster sources of Allostria's Sigil and Signet (Allostria now drops augury cards), Gorger Ring, Harbinger's Dominator Blade and Manticore Girdle; none of those is in the build. Two Grimarillion-only Epics turned up (Amulet of Unrealized Potential, Cursed King's Pendant) with no drop source found.

## 4. Keep list (any build)

Items worth stashing because they come from one place, gate later crafting, or need a faction or difficulty you won't revisit easily. Recipes and counts are from the D001 blueprints.

**A. Endgame crafting materials** (Awakening at the Runed Orb, Ascension at Jornn, Mythical blueprints)

| Item | Where it comes from | Why keep |
|---|---|---|
| Ashes of Awakening | Voidmarked heroes 60% each; Voidmarked containers (116 chest tables) | Awakening (8 each) and Ascension (2 each); 165 blueprints use it. Phases 41, 45 |
| Soul Echo → Soul Fragment | Echo: the Dread (guaranteed), Beronath and the Obsidian Swordsman 30%, 42 chest tables. Fragment: 6 Echoes + 25,000 at the Kurnhold smiths (Galla, Golldrin) or the Runed Orb; the Dread's stronger versions (`thedread_02/03`) and Callagadra's `_03` version drop Fragments directly | 5 per Ascension. Phases 32, 34, 52, 50 |
| Frozen Aster → Aspect of Beronath | Aster: Glacial Defiler ~15%, 98 chest tables, Tomb of the Heretic merchant. Aspect: 10 Asters + 25,000 at the Runed Orb; or 5 Eldritch Essence | 1 per Ascension |
| Eldritch Essence, Celestial Lotus | Essence: heroes and bosses (166 sources). Lotus: bosses and quest bosses (72 sources), Callagadra guaranteed; or 4 Eldritch Essence | 1 Lotus per Ascension; 51 blueprints use Lotus |
| Aetherial Mutagen | heroes and bosses (63 sources); or 1 Wendigo Spirit + 10,000 at Gaius Ember (Lone Watch), or Polished Emerald + 6 Tainted Brain Matter at Kaylon | Ascension, the Tonic of Reshaping |
| Wendigo Spirit, Tainted Brain Matter, Ancient Heart, Blood of Ch'thon, Aetherial Missive | heroes and bosses (60-490 sources each) | the base of most Mythical blueprints (50+ each) and the Mutagen conversions |
| Manticore Eye | manticore heroes and two quest manticores 30%, Deathstalkers 25% | 19 blueprints |
| Bloodbound Totem | Vessera Gulder (guaranteed), Nyarlathon 35%, Fangs bosses 8-20% | 15 blueprints |
| Celestial Essence | Grand Magus Morgoneth only, ~10% | rare reagent |
| Royal Jelly | Ronaprax (guaranteed), giant-wasp heroes 50%, wasp nests | Royal Jelly potions and balms |
| Ugdenbloom | swamp golems and living-plant heroes (70-90%) | the level-75 components (8-16 each), Lotus and Aster conversions |
| Chthonic Seal of Binding | Zaria 85%, Thall'Nosh 80%, Salazar 75%, cultist heroes 57% | Black Tallow and other recipes |
| Skeleton Keys | crafted; also Tomb of the Heretic merchant stock | sealed dungeons and key dungeons (one per run) |

**B. Fixed-source set pieces and legendaries** (Ultimate or Ascendant boss farms)

| Items | Only from | Route |
|---|---|---|
| Crimson Moon pieces (armour, claws, furs, amulet) | Naddo the Anointed, Yurra Voideye | 29, 31, 44 |
| Apoclypton's Gaze, Halo, Portents, Stone | Yurra Voideye | 29, 44 |
| Branded Cage, Guard, Slayer, Visage | the Obsidian Swordsman | 28, 32 |
| Gutstompers, Gutwader Legwraps, Gutwrencher Grips, Gutwrencher's Effigy | Grul'Thunn, Rinn'Valgoth, the Obsidian Swordsman | 30, 28/32 |
| Morgoneth's set (Black Heart, Dark Mantle, Grip, Visage, Legplates, Step), Nightbringer, Prime Ring of Morgoneth | Grand Magus Morgoneth; Scion of Hunger (not on a route step) | 49 |
| The Magi rings (Seal and Ring of Anubar, Basti, Khonsar, Orissia, Sethris, Shuroth, Tawrot) | the seven Magi | 49 |
| Alkamos' rings (Agony, Anguish, Dread, Torment, Touch of Anguish, Touch of Dread), Soulrend | Alkamos | 11, 44 |
| Shar'Zul's Furnace, Incinerator, Worldeater | Shar'Zul | 19, 44 |
| Beronath's Voidlost Horn | Beronath | 32, 41 |
| Eyes of Mogdrogen's Chosen, Mantle and Spaulders of Mogdrogen | the two Avatar of Mogdrogen fights (section 1) | 32 area (no step), 48 |
| Callagadra's Gaze and Visage | Callagadra | 48 |
| Dread Mask, Dread Mantle, Dread Shadow | the Dread | 34, 52 |
| Kaisan's and Ixall's amulets | Kaisan, Ixall | 48 |
| Scorv's Glyphs and Visage | Scorv | 22-23 area, 43 |
| Mark of Nerf | N'erfatal (uber) | 33 |

**C. One-boss rares that are hard to get again** (good levelling or rolled-affix pieces for other builds)

| Items | Only from | Route |
|---|---|---|
| Hidden Path legguards: Dreeg-, Solael-, Bysmiel-Sect | the three Guardians | 16, 17 |
| Chains of Brandis, Ordas, Ygraad (belts) | the three Watchers | 20 |
| Lunal'Valgoth's Girdle and Waistguard | Lunal'Valgoth | 24 |
| Zaria's Pendant; Bloodsworn Signet; Spectral Crown | Zaria; Thall'Nosh; Wraith of Sorrows | 14 |
| Warden's Judgment, Warden's Fortress | Warden Krieg | 03 |
| Nemesis shoulders: Zantarin's, Shriek's (Order), Ignus' (Kymon), Iron Maiden's (Kymon), Fabius' (outlaws) | that faction's nemesis, only while you're hostile with it | per-difficulty faction picks |
| Valaxteria's robes, Terrnox's tomes, Ascendant Authority | Valaxteria; Terrnox | 26; 24 |
| Decree / Scepter of Aldritch | Overlord Van Aldritch | 20 |

**D. Blueprints from one-shot or limited sources**

- **Quest-reward relic blueprints:** The Depths of Old Arkovia (`seta02`, 09-10), The Sacred Ashes (Kymon or Order, `seta03`, 13-14), Black Heart of the Void (Outcast) and The Origin of the Slith (`seta02b`, `seta03`, `seta04`: the last holds 24 Mythical relics, Mogdrogen's Ardor among them). One reward per quest per difficulty.
- **Faction component blueprints** (Silvercore Bolts, Aether Soul at Devil's Crossing; Mark of Mogdrogen at the Rovers; Black Tallow at Kymon's Chosen or the Order): read them once bought; the Kymon/Order one depends on the side picked.
- **Legendary and mobility-rune blueprints** come mostly from boss and special chests and monster totems; the 30 one-shot chests (S001) roll these tables.
- Whether a read blueprint is shared between characters isn't in the decoded data.

## 5. Gaps and how they were handled

- **Creature areas are regions, not named areas.** The map's per-level data gives the riftgate region each level belongs to, not the area name the game shows. Named areas come from stages.md and the phases. Random hero pools ("anywhere") can't be pinned at all.
- **Script-spawned bosses** (Duskreaper, Lunal'Valgoth, the Feast wendigos, both Mogdrogens) have no placed proxy; their places come from the phases and scripts. The data places the three Feast wendigos' proxies in the Fort Ikon and Korvan Sands regions as well, which the route text doesn't mention; the route's Ugdenbog/Gloomwald is used.
- **Respawns.** Whether Zaria, the Guardian of Bysmiel and Lunal'Valgoth can be killed again on the same difficulty isn't in the decoded data. Only the frozen-north Mogdrogen's script says "this session only". Matters for the level-94 Legguards and Waistguard copies.
- **Quest reward pools per difficulty** (which `questreward_set` table each difficulty uses) are in the binary quest files and weren't decoded.
- **Chances ignore** the general random tables every monster also rolls, the Veteran/Grimmest bonus loot and Grimmest's extra heroes. Legendary chances are rough (weights only, no level gating).
- **Grimarillion's map** was read too, but the region lookup uses each setup's own map; spot checks found the build creatures in the same regions.
- **Route gaps found:** no step for the Ultimate fight with Mogdrogen the Wolf (the source of Eyes of Mogdrogen's Chosen); no step for The Origin of the Slith; Zantarin and Ignus only appear when their faction is hostile.
