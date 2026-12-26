# Delta: Daughters of Ash against vanilla Prepare to Die Edition

Written 2026-12-25. Evidence tags as in endgame.md: `file.py:line` = author's scripts, "W: Page" = mod wiki (mostly the Remastered build), "Vanilla" = the Prepare to Die pack's research.

**Verdicts**: unchanged, changed, new, removed, or **not established** (no source either way). The wiki sends readers to the base game wiki for anything the mod leaves alone (W: Prepare to die Edition), but silence about one rule is not treated as proof here.

## Character and survival

| System | Verdict | Detail | Evidence |
|---|---|---|---|
| Starting gifts | Changed | Named gifts: Master Key, **Etched Ring** (new), **Sunlight Elixir x3** (Divine Blessing's place). Full gift list not established | W: Master Key, Etched Ring, Sunlight Elixir |
| Master Key | Changed | Consumed by the first door it opens | m10_02:121 (message); W: Known Issues ("Not bugs") |
| Classes | Partly unchanged | Ten class slots remain. Thief still has the Master Key. Starting stats and full equipment **not established** | m18_01:254 |
| Hollow penalty | **New** | 25% less maximum HP while hollow. A wiki player report says about 20%. Hollow no longer weakens healing items (1.2.2) | common.py:2174; W: Mechanics, Patch Notes 1.2.2 |
| Reversing hollowing | Unchanged method | At a bonfire, as usual. The cost is **not established** | W: Mechanics |
| Humanity sources | Changed | Pickups moved; Chester 13, Patches 3, Moss Merchant 1. Bond to Beyond gives a 5% chance per kill | W: Humanity; common.py:2033 |
| Bonerust | **New** | See below | common.py:2077 |
| Curse | Partly changed | White Dragon Breath no longer curses. The rest not established | W: White Dragon Breath |

**Bonerust**

| Point | Detail | Evidence |
|---|---|---|
| Real odds | Hits labelled 3, 5, 10, 15 and 20% roll 2 in 60, 40, 30, 25 and 16. Same as 3.3, 5, 6.7, 8 and 12.5% | common.py:2110-2125 |
| Halved by | Effect 6890, the Grass Crest or Archwood shield | common.py:2128 |
| Immune | Serous Bond | common.py:2105 |
| Effect | Healing x0.75, stamina recovery -10 | W: Mechanics |
| Cures | Green Moss Clump, Remedy, Sunlight Elixir, or resting at a bonfire | common.py:2138 on |
| Unclear | Patch 1.3.1 mentions a defence boost; the wiki did not find it in the effect data | W: Mechanics |

## Weapons and upgrades

| System | Verdict | Detail | Evidence |
|---|---|---|---|
| Heavy gauntlets | **New** | Nine pairs count. **Owning** one makes the Bell Gargoyles appear; the wiki says you must **wear** it to pull the rusted bell lever. +80 attack. | m10_01:34, 584-609; W: Mechanics |
| Runes | **New** | Nine. One active at a time, and you need a Runic weapon in the right hand. Reaper's bonus ends on death, rest or some warps. In New Game+ a rune you own is not offered again | common.py:1909, 2187; W: Runes, Reaper's Rune |
| Rhythm Rune poise | New, likely broken | The poise bonus is reported not to work | W: Known Issues |
| Upgrade tree | Renamed | Voltaic = lightning, Runic = enchanted, Blessed = divine, Profane = occult, Chthonic = chaos. Levels and materials match vanilla on the page checked | W: Longsword |
| Runic weapons | Changed | Attack does not rise with level; the level feeds the runes | W: Longsword, Runes |
| Embers | Changed | Ten, with new names and places. Hallowed and Profane share one corpse. Embers leave the inventory once given | common.py:396; m11_00:819 |
| Demon Titanite | Renamed | Ensouled Titanite | W: Ensouled Titanite |
| Weapon roster | Changed | 123 weapons, 43 shields, 12 catalysts, 8 talismans, 2 flames. Heavy Crossbow not obtainable | W: Weapons, Shields |
| Boss soul weapons | Changed | New ones include Gwyn's Greatsword, Ruinous Hand, Profane Scepter, Misshapen Spine | W: weapon pages |

**Ember locations** (W: ember pages)

| Ember | Where |
|---|---|
| Faded | Top of Sen's Forge |
| Sen's | Hawkeye Gough, 30,000 souls |
| Blessed | After Haunting Semblance and Profane Image |
| Hallowed or Profane | Cloister of Exiles annex |
| Oolacile | Descended Township |
| Runic | Ash Lake |
| Rendain's | New Londo, drained |
| Crystal | Crystal Cave |
| Chthonic Spark | Capricious Thrall |

## Magic, rings, armour and items

| System | Verdict | Detail | Evidence |
|---|---|---|---|
| Spell roster | Changed | 72: the 71 vanilla names plus **Escape Death** | W: spell pages against vanilla systems.md |
| Spell sources | Changed | Many moved. Six have no known location and Great Chaos Fireball is unconfirmed (endgame.md) | W: spell pages |
| Spell numbers | Not established | No full comparison made | - |
| Rings | Changed | 46. Table below | W: Rings |
| Armour roster | Changed | 57 sets and 13 single pieces; many sources moved. Domhnall sells boss sets | W: Armor |
| Armour stats | Not established | The wiki lists values; not compared with vanilla | - |
| Divine Blessing | **Removed** | Sunlight Elixir stands in for it | W: Sunlight Elixir; no Divine Blessing page or stock |
| Soul items | Changed | Ten new soul items with side effects | W: soul item pages |
| Boss souls | Changed | Eating one gives a temporary or one-off effect. Some are quest keys | W: soul pages; common.py:984, 2066 |
| Key new items | **New** | Pale Eye Orb, Chthonic Spark, four Chaos Motes, Geminate Vestige, Malevolence | W: item pages |
| Black Eye Orb | Changed | The Lautrec invasion remains. The item page names Shiva and has no location, so its text is unreliable | W: Black Eye Orb, Knight Lautrec |

**Rings that differ by name**

| Not in the mod's list | In the mod's list only |
|---|---|
| Havel's, Red Tearstone, Blue Tearstone, Flame, Thunder, Spell and Speckled Stoneplate, White Seance, Steel Protection, Slumbering Dragoncrest, Fog, Rare Sacrifice, Old Witch's, Favor and Protection, Calamity | Rock (Havel's place), Amber and Cold Tearstone, Dreaming Dragoncrest, Embraced (Favor and Protection's place), Black Dragon's (Calamity's place), Allfather's, Ashen, Gwynevere's, Rendal's, Etched, Mark of Stone, Condemnation, Ephemera, Temptation, Twilight, and the four bonds |

Ring of the Embraced: +20% HP, stamina and equip load, but 20% fewer souls from kills, and it breaks when removed (W: Ring of the Embraced).

## World

| System | Verdict | Detail | Evidence |
|---|---|---|---|
| Merchants | Changed | Stock and places differ. Table below | W: merchant pages |
| Snuggly | Changed | 27 trade entries, nearly all with new rewards | m18_01:122-152 |
| Warp unlock | Changed | The option appears with the **Chthonic Spark or the Lordvessel** | common.py:738 |
| Warp list | Changed | Short list with the Lordvessel; full list with the Spark or a filled Lordvessel | common.py:2237 |
| Warp blocked | Changed | Painted World, Archive Tower, Dark Anor Londo until Jareel dies, Sanctum of Chaos | common.py:690 |
| Spark can be lost | **New** | Jeremiah steals it if he kills you | common.py:676; W: Velka's Pact Quest |
| Bonfire places | Changed | Several moved; one in The Undercrypt is a mimic | W: area pages; lua `294000 Baby Skeleton (Bonfire Mimic)` |
| Kindling | Partly unchanged | The Rite still comes from Pinwheel. Cost and limits **not established** | W: Rite of Kindling |
| Sen's Forge gate | Changed | Open from the start; the bells wake Nito instead | m10_01:1193-1202 |
| Anor Londo entry | Changed | Return the Pale Eye Orb, or go through the Painted World with the Peculiar Doll | m15_00:853-879; m11_00:774 |
| Crest door | Changed | The Crest of Artorias is gone; a Hawk, Hornet or Leo Ring opens it | W: Leo Ring; m12_00:1030-1035 |
| DLC entry | Changed | Two versions. The Broken Pendant opens the intended route before the Lordvessel; the first use fixes it for the cycle | m12_00:592-615 |
| Siege of Anor Londo | **New** | Dark Anor Londo, Jareel, and six dark spirit bosses | W: Bosses, Siege of Anor Londo Quest |

**Merchants**

| Merchant | Change |
|---|---|
| Andre | At the gate of Sen's Forge |
| Undead Merchant (male) | Havel's old tower |
| Undead Merchant (female) | The old Capra Demon room, now with a bonfire |
| Domhnall | Sluiceworks, then Firelink after both bells |
| Crestfallen Merchant | Adds Composite Bow and the Balder Set; no stoneplate rings or Catarina Set |
| Hawkeye Gough | Adds Sen's Ember |
| Chester | Adds Scarlet Blossom and Green Moss Clump |
| Oswald | No Karmic Justice; Velka's Rapier after her pact |
| Dusk, Elizabeth, Ingward, Laurentius, Griggs, Eingyi | Same spells and prices as vanilla |

Last row compares the wiki's stock with the vanilla pack's shop data (`source-notes/data/shops.txt`).

## Covenants, enemies, online, New Game+

| System | Verdict | Detail | Evidence |
|---|---|---|---|
| Covenant list and leaders | Unchanged | The same nine | W: Covenants |
| Chaos Servant | Changed | Joining gives Great Combustion. Rank 2 no longer opens the shortcut | W: Covenants, Chaos Servant |
| Forest Hunter | Changed | Rewards are Green and Scarlet Blossoms | W: Forest Hunter |
| Blade of the Darkmoon | Changed | The Seance Ring is in drained New Londo | W: Darkmoon Seance Ring |
| Path of the Dragon | Changed | Freed Havel kills the dragon | m13_02:205-216 |
| Covenant items at New Game+ | Unchanged plumbing | The carry-over table matches vanilla | common.py:532-543 |
| Secret pact with Velka | **New** | Not a covenant. Leads to Gwyn, Lord of Sunlight | W: Velka's Pact Quest |
| Bosses | Changed | 33 rows plus 6 dark spirit variants; new HP and drops | W: Bosses |
| Regular enemies | Changed | New types and AI (Pisacas, Chaos Bugs, Ash Hollows); some moved, such as Channelers in the Parish | lua file names in `source-notes/src` |
| Invaders | Changed | New or moved: Tishana, Depraved Apostate, Wicked Delys. Since 1.3.0 they do not need the area boss alive | W: Patch Notes |
| Online play | Mostly **removed** | Co-op mostly broken; every online item off except the Orange and White Sign Soapstones. Play offline | W: Installing the mod |
| Game version | - | 1.6.0 is the latest; it changed nothing for PTDE | W: Patch Notes |
| New Game+ counter | Unchanged | Still goes up at each ending | common.py:419; m18_00:336, 371 |
| Removed at New Game+ | Changed | Ashen Ring, Gwynevere's Ring, Silver Pendant, Crown of Gold, Darkmoon Seance Ring; also Rendal's and Etched Rings and most key items | common.py:598-604; W: Key Items, Rendal's Ring, Etched Ring |
| Kept at New Game+ | Changed | Orange Charred Ring. Runes, bonds, Condemnation and Twilight stay and are not offered again | W: Orange Charred Ring; common.py:582-595 |
| Safety chest at Firelink | **New** | Returns certain lost key items and embers | m10_02:238-330 |
| Enemy scaling at New Game+ | Unchanged | Effect rows 7400 to 7599 identical to vanilla | data.md |

## Bugs that affect a route

All from W: Known Issues. "Confirmed" and "likely" are the wiki's own ratings.

| Bug | Status | What to do |
|---|---|---|
| Two bosses show an id instead of a name outside English | Confirmed | Play in English |
| Empyrean Bond does not silence footsteps | Confirmed | Do not rely on it |
| Gravestalkers may not come down | Likely | Expect a reload |
| Tishana never invades Sen's Forge | Likely | Leave Tishana's Boots out of the scope |
| PTDE does not start on Windows 11 | Reported, no fix | Test on the Deck early |

## What only the mod's binary files can settle

| File | Questions |
|---|---|
| Item lot and shop params | The six spells with no location, Gwynevere's Talisman, Guardian Gauntlets, Channeler's Set |
| Weapon, goods and accessory params | Trophy fields, the cursed Greatsword of Artorias, stat changes |
| Character creation params | Class stats, equipment and the full gift list |
| Effect and New Game+ params | Hollow penalty value, enemy scaling, spell numbers |
| Talk files | Covenant achievements, Great Chaos Fireball, humanity and kindling costs |
