# Echoes Lunatic Mode Hack 1.5.1 (`lunatic`)

Compared on 2026-12-25: the original game (US cartridge plus update 1.1) against the mod's own files, decoded. All enemy numbers are for **Hard**.

**How to read this file**

- Stat rows are HP/Str/Skl/Spd/Lck/Def/Res. "Atk" is strength plus weapon might.
- **[Inference]** marks a conclusion from the numbers, not a value read in the files.
- Enemy stats are averages worked out from base, growth and level. The game may round or roll a point differently.
- "Phantom" enemies in the Thabes labyrinth are the hostile ghosts of ordinary classes.

## 1. Short version

| Question | Answer |
|---|---|
| Playable units' bases, growths, caps, skills | Unchanged |
| Class change tree and level requirements, weapon evolutions, sub-quests, joining events | Unchanged |
| Playable changes | Higher class bases for many male classes, faster experience, Invoke removed from three women, some weapons stronger |
| Enemies | Same maps, nearly the same positions, much higher levels and better growths |
| Quest that cannot be finished | A Few Gears Short |
| Resurrection springs | All three replaced by stat springs. A lost unit stays lost |
| Walls | Berkut (Border and Duma Temple), Nuibaba, Rudolf, Jedah, Duma |
| Safest levelling | The DLC experience map Lords of the Grave, which the mod does not touch |

## 2. Identity and installing

| Field | Value |
|---|---|
| File | `151.7z`, GameBanana mod 534372, version 1.5.1 |
| Size, MD5 | 296,935 bytes, `7da1aebc3dd579f4475e10c01e8dc5c7` (both checked) |
| Contents | `v1.5.1/romfs` and a readme |
| Replaces | Class, person, item, skill and spell-list tables, map and dungeon enemy lists, encounter groups, item and skill text, one asset table |
| Really different | 73 files. The rest are identical to the originals after unpacking |
| Install | Put the `romfs` folder in the emulator's mod folder for the game's title, or in the 3DS LayeredFS folder |

- The author built it around Hard, and says it was **not tested on update 1.1** but should work. The mod's data tables do not overlap the 1.1 patch's data: the only 1.1 file under `Data` is one village event, which the mod leaves alone.
- World-map groups already created in a save keep their old enemies. Dungeons, items and later acts change at once. **Choose original or mod before starting a new save.**

## 3. General rules

### Experience

| What | Original | Mod |
|---|---|---|
| Exp value of enemy classes | for example Cavalier 40, Paladin 80, Gold Knight 200, Pegasus Knight 40, Priestess 15 | 60, 120, 255, 80, 200. About 1.5 times, capped at 255 |
| Yield multiplier of enemies | 100 | Most 140 to 200. Lich 225, White Dragon 250, Entombed 275, Fire Dragon 450, Fell Dragon 750 |
| Gain factor of our classes | falls steeply after promotion | higher everywhere, most after promotion |

Gain factors, original to mod: Fighter 5 to 7, Hero 2 to 5, Cavalier 6 to 8, Paladin 3 to 6, Gold Knight 1 to 5, Soldier 8 to 10, Knight 5 to 8, Baron 1 to 5, Mercenary 7 to 9, Myrmidon 4 to 7, Dread Fighter 2 to 6, Archer 7 to 9, Sniper 3 to 6, Bow Knight 1 to 5, Mage (m) 5 to 8, Sage 2 to 6, Mage (f) 6 to 9, Priestess 1 to 6, Cleric 8 to 9, Saint 2 to 6, Pegasus Knight 6 to 9, Falcon Knight 1 to 6, Celica's Priestess 5 to 7, Princess 2 to 5. Villager stays 10.

**[Inference]** The field names suggest these three numbers multiply. The author describes the result as about double. Promote on time: the old penalty for promoted units is mostly gone.

### Enemies

- **Luck and Resistance.** Original enemy classes mostly have 0 Luck. Now they have both a base and a growth. Our critical rate drops and theirs rises.
- **Growths.** Third-tier enemies grow at 80 to 127% in nearly everything. Late enemies sit at the caps, about 52 HP and 39 to 43 elsewhere.
- **Levels.** Roughly +3 to +8 in Act 1, +10 to +20 in Act 3, +15 to +30 in Act 4, +60 and more in Thabes.
- **Summoners.** Cantors now call groups of level 20 to 62 late in the game, not level 5. Kill the summoner first.
- **New class skills.**

| Enemy | New trait |
|---|---|
| Entombed, Deathgoyle, Garuda, Balor | Attack twice |
| Fiend, Guardian, Fire Dragon | Swords do half damage |
| Titan, Deimos | Lances do half damage |
| Titan, Dagon, Fire Dragon, Guardian | Bows do half damage |
| Dagon, Fire Dragon | Immune to ailments |
| Arcanist, Cantor | +10 magic hit |

- **Duma's class skill** has two changed values (damage rate 100 to 120, defence pierce 0 to 10). **The 120 is damage taken, not dealt:** the same fields hold 50 in skills that halve the damage their holder takes. The code also reads them only for skills it names, and this one isn't among them, so it probably does nothing (code-answers 17).

### Random drops

| Source | Original | Mod |
|---|---|---|
| Gargoyle, strong Gargoyle, Deathgoyle, Garuda | 0.01, 0.02, 0.02, 0.05% | 0.05, 0.1, 0.1, 0.25% |
| Mogall, strong Mogall, Balor | 0.04, 0.08, 0.2% | 0.2, 0.4, 1% |
| Guardian | 1.25% | 6.25% |
| Fiend, strong Fiend | 0.2, 0.25% | 1.8, 2.25% |
| Deimos | none | 4% Rusted Axe (Devil Axe) |

These are the rusted weapons that become Astra, Sol and Luna.

## 4. What changes for playable units

### Checked and unchanged

Person rows of every playable unit, their class growth modifiers and caps, the class change table, evolutions, arts of existing weapons, and forging of existing weapons except Mercurius.

### Invoke is gone

Silque, Tatiana (level 7) and Genny (level 4) no longer learn Invoke. Their other spells stay, and nobody else's list changed. Warp on Silque is untouched. Plans that send summoned phantoms ahead as bait do not work in the mod.

### Promotion floors

Class change raises each stat to the new class's base, except Resistance. The mod raised many of those bases, mostly Luck. So a few men gain a little on promotion.

| Class | Floors raised that matter |
|---|---|
| Cavalier, Paladin, Gold Knight (male only) | Luck 4, 10, 16. Gold Knight Speed 12 to 15 |
| Soldier, Knight, Baron | Luck 1, 8, 12. Baron Skill 6 to 10 |
| Mercenary, Myrmidon, Dread Fighter | Luck 2, 6, 15. Dread Fighter Skill 16 to 18 |
| Archer, Sniper, Bow Knight | Luck 3, 6, 12. Skill 4, 10 and **19 (was 8)** |
| Mage (m), Sage | Luck 5, 8 |
| Mage (f), Priestess, Falcon Knight | Luck 7, 12, 12 |

Unchanged: Villager, Fighter, Hero, Pegasus Knight, Cleric, Saint, Princess, and the female Cavalier line. Mathilda gains nothing. Alm and Celica gain nothing.

Example, average Python at Bow Knight 5: original 41.6/17.6/**10.6**/12.5/5.4/10.8/4.7, mod 41.6/17.6/**20.4**/12.5/12.8/10.8/4.7.

## 5. Items

### New or repurposed

The amiibo weapons were overwritten. **[Inference]** Amiibo heroes who carried them now carry the replacements.

| Item | Replaces | Stats | How to get it |
|---|---|---|---|
| Fernand's Lance | new | Mt 6, Wt 1, hit 90, crit 5. Six forge steps, last +6 Mt, +30 hit, +20 crit. Art: Death Blow (anti-armour) | Fixed drop, a Fiend in the Berkut fight, Duma Temple |
| Trebuchet | new | Bow, Mt 11, Wt 8, **range 1-5**, crit 20, +10 Skill, heals | Fixed drop, Bow Knight, Thabes final battle |
| Trident | new | Lance, Mt 17, Wt 6, hit 85, crit 15 | Fixed drop, Baron, Thabes final battle |
| The End | new | Shield, +5 Def, +5 Res | Fixed drop, the Creation |
| Glaive | Exalted Falchion | Lance, Mt 18, Wt 3, crit 25, +7 Luck. Hurts cavalry and fliers | Fixed drop, Falcon Knight, Thabes final battle |
| Tizona | Binding Blade | Sword, Mt 22, Wt 6, hit 65, crit 40. Keeps the hidden dragon-killing trait | Fixed drop, Dread Fighter, Thabes final battle |
| Golden Shortbow | Parallel Falchion | Mt 25, Wt 8, range 1-2, hit 60, crit 50 | Random, Bow Knight ghosts and dead in Thabes, 0.1 to 0.3% |
| Golden Sword | Ragnell | Mt 9, Wt 0, crit 40, +5 Luck, +5 Res | Random, Dread Fighter ghosts and dead in Thabes, 0.1 to 0.3% |
| Ancient Blade | Yato | Mt 14, Wt 4, hit 80, crit 15, +3 Str, +10 Skl, +7 Res | Random, Bonewalkers, 0.1 to 0.2% |
| Great Axe | new | Mt 50, crit 30 | Enemy only, a Titan in Thabes |

None of these is needed for a medal (section 9).

### Existing items that changed

| Item | Change |
|---|---|
| Mercurius | Hit 80 to 85, avoid +5. Second forge step now +4 Mt, -1 Wt, +20 hit, +20 crit |
| Astra | Mt 10 to 12 |
| Sol | Mt 15 to 20, crit 10, hurts armour |
| Luna | Mt 10 to 16, hit 125, crit 25 |
| Emperor Lance | Mt 7 to 17, crit 25, wearer +12 HP and +2 to all |
| Kriemhild | Mt 10 to 16, hit 95, crit 15, wearer **+10 Def and +10 Res** (was +5) |
| Splitting Axe, Devil Axe | Mt 1 to 8. Devil Axe Mt 20, crit 20 |
| Venin Sword, Lance, Axe, Bow | Mt 1 to 10, 13, 12, 15, with 10 to 40 crit |
| Medusa | Hit 70 to 85, avoid +50 |
| Death, Miasma, Mire | Mt 18, 4, 12 |
| Apocalypse | Now used by bosses: Mt 30, range 1-2, hit 90 |
| Monster weapons | Tentacle Mt 25, Fire Breath 18, Water Breath 12, claws 7 to 9 |
| Animus Ring | Crit +10 |
| Silver Purse | Wearer loses 4 HP. Do not leave one equipped |

## 6. Pickups, chests and springs

Breakables, random item lists and encounter rates are identical. These are all the changes.

| Place | Original | Mod |
|---|---|---|
| Priory, entrance | Cog | Gold Mark |
| Pirate Throne, vault | Cog | Gold Mark |
| Desaix's Fortress, war room | Cog | Gold Mark |
| Temple of Mila, entrance | Cog | Gold Mark |
| Temple of Mila, control room | Cog | Gold Mark |
| Dragon Shrine, area 1 chest | Iron Lance | Ridersbane |
| Dragon Shrine, springs room | Cog | Gold Mark |
| Dragon Shrine, springs room | **Resurrection spring, 3 uses** | Defence spring, 4 uses |
| Lost Treescape, area 1 chests | Silver Bow, Silver Lance, Silver Sword | Radiant Bow, Saunion, Zweihänder |
| Secret Shrine, springs room | Gold Mark | Gold Purse |
| Secret Shrine, springs room | **Resurrection spring** | Luck spring, 4 uses |
| Fear Mountain Shrine, area 4 | Shadow Sword | Ilwoon |
| Fear Mountain Shrine, area 4 | Cog | Gold Mark |
| Fear Mountain Shrine, area 4 | **Resurrection spring** | Skill spring, 4 uses |
| Duma Tower, area 2 chest | Cog | Gold Purse |
| Thabes, floor B2 chest | Silver Sword | Radiant Bow |

## 7. Fixed drops

### Moved or lost

| Enemy and map | Original | Mod |
|---|---|---|
| Barth and Garth | Dried Meat | Splitting Axe |
| Berkut, Forest Crossroads | Blessed Ring | Angel Ring |
| Fernand | Honey, Bread, Iron Lance | none |
| Grieth | Gold Mark | **Mercurius**. A Cantor there has the mark |
| Berkut, Border | Coral Ring | Silver Lance. An Arcanist there has the ring |
| Garcia | Gold Mark | none. A Cantor has a Gold Purse |
| Nuibaba's Cantor | Gold Mark | Gold Purse |
| Gazelle | purse | Killer Bow |
| Magnus | Silver Purse++ | **Gradivus**. A Cantor has the purse |
| Rigel Falls | 2 Mana Herbs, Steel Shield | none |
| Mueller | Silver Bow | none |
| Rudolf | Angel Ring | none |
| Jamil | Gold Mark | Mage Ring. A Cantor has the mark |
| Dolth | Dragon Scale | none. A Necrodragon in the Mire Boneyard has it |
| Archanea Seaway 2 | Ham | Devil Axe |

### Added

| Where | New drops |
|---|---|
| Act 1 | Southern Zofia 1 boss Steel Lance. Zofia Gate Steel Lance (Knight), Iron Lance (Slayde) |
| Act 2 | Pirate Throne Iron Bow. Seaway 4 boss Steel Sword |
| Act 3, Alm | Northern Zofia Javelin, Iron Lance. Desaix Javelin. Zofia Forest 2 Silver Lance (Lawson), Steel Lance. Forest Northside Silver Purse+. Delthea Grimoire Ring |
| Act 3, Celica | Zofian Coast Rapier. Desert Stronghold Lightning Sword, Coral Ring, Steel Bow. Northern Desert Ilwoon. Southern Desert Silver Shield, Iron Shield. Grieth's Citadel Silver Purse++, Steel Bow. Temple of Mila Mage Ring (Mikhail), Killer Bow, Gold Mark |
| Act 3, graveyard groups | Lightning Sword, Brave Sword, Silver Purses |
| Act 4, Alm | Border Javelin. Rigel Forest Silver Sword. Fear Mountain **Gradivus**, Radiant Bow, Ridersbane, Javelin. Nuibaba's Abode **Mercurius**, Longbow, Angel Ring. Rigel Plains 2 Silver Lances, Killer Bow, Silver Shield, Gold Mark (Jerome), Iron Lance (Zeke). Rigel Falls 2 Silver Lances, Radiant Bow, Silver Shield. Last Bastion Exotic Spice (Slayde) |
| Act 4, Celica | Mire Boneyard purses, Gold Mark, Dragon Scale. Duma Gate Lightning Sword, Gold Mark. Swamps Gradivus |
| Dragon's Maw interior | Several purses |
| World-map squads | Witch squad Mercurius. Bow Knight squad Silver Purse+ |
| Act 6 | Archanea Seaway 4 Silver Shield. Thabes final battle 2 Dracoshields, 2 Prayer Rings, Mage Ring, Angel Ring, Kriemhild, Mila's Ring and the weapons in section 5. Thabes groups Boots, Speed Ring, Venin Axes, Duma's Shield and others |

Kill enemies that carry a drop while the map lasts. The Swamps of Duma battle ends by itself on turn 6.

## 8. The Cogs

| Point | Original | Mod |
|---|---|---|
| Cogs lying in the world | 8 | **0** |
| Cog from the quest Craving Cute | 1, a random reward | 1 at most |
| Needed for A Few Gears Short (`G_SUB_09`) | 9 | still 9 |
| Turnwheel uses at most | 12 | 4 |

- **A Few Gears Short cannot be completed.** The quest script is untouched and still wants a Cog count of 9.
- Lost with it: one Ambrosia and 300 renown. Ambrosia is still available from Hestia and from A Dazzling Delicacy.
- The Turnwheel loss does not matter for this guide, which does not use it.
- No medal asks for every sub-quest. For 100%, **exclude this quest under `lunatic`** with this reason, and advise against accepting it.

## 9. Medals and accolades

| Medal | Effect of the mod |
|---|---|
| Archanea's Regalia (Mercurius, Gradivus, Parthia) | Easier. Mercurius is a fixed drop from Act 3 and Gradivus from Act 4. Parthia is still made or found as before |
| Mystery Relics (Astra, Luna, Sol) | Much easier. Rates are 5 to 9 times higher |
| Gold Fiend (30 Gold Marks) | Easier. Seven Cogs became Gold Marks and one became a Gold Purse. A few fixed drops moved |
| Undertaker, Dragonslayer, Seasoned Hero, Indomitable Army | Kill and battle counts are unchanged, but each fight is harder and slower |
| Meteoric Rise | Growths are unchanged. Faster levels give more tries |
| Fire Emblem (Hard, Classic, no losses) | Much harder. No revival exists |
| Blitzkrieg (500 turns) | See section 14 |

## 10. AI and map changes

- Almost every enemy stands where it stood. Exceptions: Ram Valley has 12 enemies, not 11. Nuibaba's Abode has one more Bow Knight and four moved enemies. Forest Northside has one enemy fewer. One roamer in Fear Mountain Shrine moved slightly.
- Some Archers and Snipers became Snipers and Bow Knights. Some Myrmidons and Mercenaries in the desert and Rigel Forest became Dread Fighters and Myrmidons.
- Win conditions are the same.

| Enemy | Original | Mod |
|---|---|---|
| **Rudolf** | Has no trigger of his own and spares Alm | Attacks anyone in his range, no longer spares Alm, takes half from bows, crits more below half HP |
| **Duma** | Stays put, mixes attacks and summons | Aims for Alm and advances |
| Desaix, Zofia Gate | Guards his supplies | Hunts the nearest unit |
| Barth, the Thieves' Shrine boss, Seaway 5 boss | Wait | Advance |
| Garcia, Dolth, Jedah | Only summon | Summon and attack |
| Nuibaba | Hunts the nearest unit | Retreats to the supply tile to heal when hurt |
| The Creation | Waits for range | Active from turn 1 |

## 11. Story maps in play order

Counts include reinforcements only where shown. Level ranges are original > mod.

### Prologue and Act 1

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Prologue, Mycen's battle | scripted | - | Much stronger Slayde and Cavaliers, but they aim at Mycen. **[Inference]** Keep Alm back |
| Ram Woods | 6 | 1 > 3 | Every Brigand two levels up against level 1 villagers |
| Fleecer's Forest | 8 | 1-3 > 3-9 | Level 9 Brigand |
| Thieves' Shrine boss | 7 | 1-6 > 4-13 | Boss with 42 HP, 13 Str, and he advances at once |
| Ram Valley | 11 > 12 | 1-6 > 3-12 | Mercenary 37/12/15/17, one extra enemy |
| Southern Outpost | 8 | 2-5 > 4-10 | Boss 37 HP, 16 Str, Javelin |
| Southern Zofia 1 | 10 | 2-6 > 6-13 | Level 13 boss with Steel Lance |
| Southern Zofia 2 | 8 | 2-6 > 7-14 | Eight Cavaliers, the best 40/16/10/12 |
| Zofia Gate | 11 + 9 | 3-5 > 8-16 | Desaix 52/37/20/13/17/34/17 now chases. Reinforcement Cavaliers are level 16 |

### Act 2

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Novis Cemetery | groups | 1-5 > 4-8 | More Revenant HP |
| Zofia Seaway 1 | 8 | 1-3 > 3-7 | Higher levels only |
| Zofia Seaway 2 | 11 | 1-5 > 3-10 | Higher levels only |
| Pirate Throne | 13 | 1-15 > 5-20 | Barth 49/16/9/11 advances |
| Zofia Seaway 3 | group | 5 > 12 (Cantor) | Stronger summons |
| Seabound Shrine | 2 Necrodragons | 3 > 6-8 | 48 HP, 20 Str |
| Zofia Seaway 4 | 10 | 3-7 > 13-21 | Boss 48/16/21/23 with Steel Sword outspeeds everyone |
| Zofia Seaway 5 | 7 | 1-5 > 7-10 | Boss advances |
| Zofia Castle | group | 3 > 12-17 | Level 17 Cantor, level 12 Arcanists |

### Act 3, Celica

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Zofian Coast | 18 | 5-15 > 14-32 | Garth 52/21/13/16, Splitting Axe |
| Mountain Graveyard | groups | 1-12 > 20-36 | Entombed 41/42/27/25 attack twice. Bonewalkers with Brave and Lightning Swords |
| Desert Stronghold | 16 | 3-8 > 10-27 | Lightning Sword at range |
| Northern Desert | 10 | 5-12 > 14-27 | Deen 52/35/40/40, Brave Sword. Dread Fighters 49/33/36/36 |
| Southern Desert | 10 | 5-10 > 12-25 | Sonya 48/25/21/24, Witches level 15-20 |
| Grieth's Citadel | 18 | 3-10 > 13-35 | Grieth 47/30/33/33/27/25/26 with Mercurius |
| Valley Approach | 8 | 5-12 > 19-31 | Blake 52/33/38/39/33/31/29 |
| Dragon Shrine | groups | 1-20 > 21-33 | Necrodragons 64/30, inner ones 78/39 |
| Temple of Mila | 10 | 5-15 > 25-35 | Snipers 52/30/35/20 with Killer Bow and Longbow, Mikhail attacks through level 27 summons |

### Act 3, Alm

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Northern Zofia | about 14 | 3-8 > 7-17 | Zakson 49/29/11/7, Fernand 45/19/16/16 |
| Zofia Forest 1 | 10 | 3-10 > 8-19 | Ten Arcanists with magic hit bonus |
| Forest Crossroads | small | 3-10 > 15-24 | **Berkut 52/29/22/24/20/25/15**, Fernand level 24 |
| Desaix's Fortress | about 9 | 1-8 > 10-18 | Desaix 52/34/26/13/22/37/18, Javelin |
| Zofia Forest 2 | 20 | 5-7 > 21 | Lawson 52/29/25/29 with Silver Lance, a wave of level 21 Cavaliers |
| Forest Northside | about 10 | 3-8 > 18-24 | Five Snipers 52/27/31/18, Gazelle 52/35/40/23 |
| Sluice Gate | 10 | 5-16 > 15-29 | Delthea 39/18/19/16, Tatarrah 52/23, Arcanists level 17-23 |

### Act 4, Alm

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Border | 20 | 5-10 > 19-25 | **Berkut 52/41/32/37/39/38/29**, Fernand 52/33/26/28, Knights with 40 Str |
| Rigel Forest | 10 | 3-10 > 16-26 | Xaizor 52/41/41/42, a Dread Fighter with Golden Sword |
| Fear Mountain | 15 | 1-15 > 10-31 | Barons 52/39/27/16 with Gradivus |
| Nuibaba's Abode | 10 > 11 | 5-28 > 24-50 | **Nuibaba level 50 with Medusa**, three Dread Fighters with Mercurius |
| Rigel Plains | 11 + 10 | 3-10 > 16-25 | Jerome 52/42/39/39, Bow Knights 52/40/42/29 with Killer Bow |
| Dragon's Maw | 5 | 5-7 > 22 | Necrodragons 65/31 |
| Dragon's Maw interior (optional) | 5 to 20 a wave | 7-18 > 24-48 | Last boss 96/50/22/26/25/43/33 |
| Rigel Falls | about 20 | 3-15 > 22-50 | Magnus with Gradivus, four Gold Knights 52/42/35/39 |
| Last Bastion | 20 | 3-15 > 22-33 | Mueller and five Bow Knights shoot from **5 tiles** |
| Rigel Castle | 20 | 7-20 > 20-38 | **Rudolf**, eight range-5 Bow Knights, four Gradivus Gold Knights |

### Act 4, Celica

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Dead Man's Mire | 10 | 5-12 > 16-33 | Snipers became Bow Knights with Longbow and Parthia |
| Mire Boneyard | groups | 1-12 > 29-47 | Entombed 54/53/43/41 attack twice |
| Dolth Keep | 9 | 3-18 > 19-40 | Dread Fighters 52/39/42/42 with Mercurius |
| Duma Gate | 18 | 5-28 > 20-48 | Nine Witches, five Dread Fighters, Fiends 76/47 |
| Duma Tower | groups | 5-28 > 17-55 | Fiends 77/48, Mogalls 97/47, Dread Fighters |
| Swamps of Duma | 7 | 8-20 > 32-36 | Five Fiends 79/50/22/13/27/52/15 with Gradivus, Jedah. Ends on turn 6 |

### Act 5

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Duma Temple floors | groups | 5-40 > 22-60 | Gargoyles at the caps, class ghosts near 82 HP carrying Astra, Sol or Luna |
| Berkut and Rinea | 11 | 10-20 > 22-52 | **Berkut 52/45/42/39/27/45/42**, Rinea with Apocalypse, Fiends 82/52 |
| Royal hall fights | 3 fights | 7-20 > 38-64 | Deathgoyles 71/37/46/51 attack twice. White Dragons 89/51 |
| Final battle | 20 | 8-20 > 50-55 | **Duma 250/42/45/25/20/35/35**, ten Mogalls 94/46, Jedah, three elite guards with Astra and Sol |

### Act 6

| Map | Enemies | Levels | Most dangerous change |
|---|---|---|---|
| Archanea Seaway 2, 4, 6 | 12, 10, about 25 | 7-40 > 22-69 | Level 60s brigands and monsters |
| Thabes groups | groups | 3-46 > 18-102 | Villager ghosts with 165 HP, Deimos and Liches level 80-101 |
| Thabes gate | dragon and escort | 5 > 40 | Fire Dragon 52/41/29/19, escort with Tizona and Glaive |
| The Creation | large | 24 > 103 | **250 HP and 50 in every stat**, a Titan with Mt 50 axe |

One Arcanist reinforcement in the last battle has broken numbers (Skill 244, Speed 239, Defence 251). They look like negative values stored wrongly. What the game shows is unknown.

## 12. Bosses that become walls

### Rules used

- Damage = Atk (Str or magic + might) - Def or Res. A Japanese-derived calculation page gives a minimum of 1.
- Attack speed = Speed - weapon weight. The faster side strikes again with a lead of **1 or more**.
- A critical hit does triple damage. An effective weapon triples its might. Ridersbane is Mt 4, or 9 fully forged, so 12 or **27** against riders.
- **Rhomphaia** is Mt 5, or 11 fully forged. Its Knightkneeler art adds 5 and hurts riders. **[Inference]** That gives at least 11 x 3 + 5 = **38**, or 48 if the art's might is tripled too. It costs 4 HP and works on our turn.

### What our side has, on average

| Unit | Str | Spd | Def | Res |
|---|---|---|---|---|
| Alm, Fighter 12 | 15.5 | 10.9 | 10.5 | 4.3 |
| Alm, Hero 10 | 24 | 18.6 | 19 | 4.8 |
| Alm, Hero 20 | 29 | 23.1 | 24 | 5.1 |
| Clive, Gold Knight 10 | 21.6 | 17.3 | 17.7 | 1.4 |
| Gray, Dread Fighter 10 | 18.1 | 21.1 | 12.8 | 2 |
| Gray, second time at Dread Fighter 10 | 27.3 | 30.1 | 18.1 | 2 |
| Lukas, Baron 5 | 23.4 | 6.7 | 20 | 2.4 |
| Celica, Princess 10 | 24.8 | 20 | 13.8 | 8.1 |

Alm counts from Fighter 20. Others promote at the lowest level allowed.

### Berkut, Forest Crossroads (52/29/22/24/20/25/15)

- He does 29 - 10 = 19 to Alm at Fighter 12, twice, because 24 beats 11. That is 38 against 35 HP. **Alm dies in one exchange.**
- Forged Ridersbane from a unit with 15 Str: 15 + 27 - 25 = 17. Four hits.
- Magic is better: he has 15 Res. A mage with 27 Atk does 12.
- Original for scale: 39 HP, 17 Str, 12 Spd, 13 Def.
- He moves when someone enters range, or on a later turn, and aims at Alm. Keep Alm away, or fight him with prepared lances and mages.

### Berkut, Border (52/41/32/37/39/38/29)

- Silver Lance Atk is 49. Against 20 Def that is 29 a hit, twice. Two hits kill anyone we have.
- 22 Str with forged Ridersbane: 22 + 27 - 38 = 11, so five hits. With Knightkneeler: at least 22.

### Nuibaba (52/32/24/37/32/22/40, Medusa)

- Medusa drops a target to 1 HP, and a second hit kills. In the original she has 16 - 11 = 5 attack speed and rarely gets a second hit.
- Now she has 37 - 11 = **26**. **[Inference]** Anyone with 25 attack speed or less can die in one exchange from full HP. Most Dread Fighters need a second trip through the class loop to be safe.
- Her Resistance is 40, so magic fails. Defence is 22: one kill needs 74 Atk, two hits need 48 each, three hits need 40.
- Medusa also gives +50 avoid. Gang up from outside her range in one turn, with bows and high-hit arts. Do not end a turn with a wounded or slow unit in range.
- This map is optional for the ending but needed for 100%. **Do it late in Act 4.**

### Rudolf (52/43/42/39/41/42/40)

- The Emperor Lance makes him 64 HP, Str 45, Spd 41, Def 44, Res 42. Atk 62, attack speed 35, crit 25 or more.
- He does 62 - 20 = 42 to a Baron and hits twice.
- Alm at Hero 20 with Royal Sword (Mt 6) and Double Lion (+5): 29 + 11 = 40, against 44 Def. **No real damage.**
- Forged Ridersbane at 27 Str does 10 a hit, seven hits. At 34 Str it does 17, four hits. Knightkneeler at 27 Str does at least 21, four hits.
- In the original he has 52 HP and 25 Def, and he spares Alm.
- He now acts only when someone is in range. Clear the castle first, then strike with three or four lances in one turn.

### Berkut, Duma Temple (52/45/42/39/27/45/42, Kriemhild)

- With Kriemhild he has **55 Def and 52 Res**. Atk 61, range 1-3, attack speed 37. Magic and bows do half.
- Forged Ridersbane at 29 Str: 56 - 55 = **1**. At the 41 cap: 13, or 39 on a critical hit.
- Knightkneeler at 29 Str does at least 12, five hits. At 36 Str at least 19, three hits.
- He does not move, but the map is a rout, so he must fall. Clear everything else outside 3 tiles first. Heal between rounds.
- Rusted-weapon Sol (Mt 20) does nothing here: it hurts armour, not riders.
- Original for scale: 19 Def and 8 Res before the lance.

### Jedah (52/40/41/40, 40 Def, 41 Res)

- Death gives Atk 58, Apocalypse 70. Res 8 Celica takes 50 or more, so most units fall to one double attack.
- His protection still cancels most rounds: only every fourth round of combat hurts him.
- At the Swamps he also wears a Dracoshield. **[Inference]** Do not try to kill him there. Leave him and rout or survive to turn 6.

### Duma (250/42/45/25/20/35/35)

- Mila's Ring stops our critical hits and heals him. Attack speed 17, so 18 or more doubles him.
- Falchion is Mt 10. Alm at 29 Str does **4** a hit, or 18 with Scendscale (+14, costs 16 HP). At 41 Str it is 16 and 30.
- Below 52 HP only Falchion, Nosferatu and other marked weapons hurt him. At 29 Str that is **three** Scendscales, at 41 Str **two**.
- His beam is Atk 52. Alm with 5 Res takes 47 and he now aims at Alm. The class skill adds nothing to it (code-answers 17). Give Alm a Dracoshield (+13 Def and Res, weight 10, so he stops doubling).
- Everyone else must bring him from 250 to 52: 198 damage. At 50 Atk that is 15 a hit, 14 hits or 7 doubles.

### The Creation (250 HP, all 50)

Atk of 50 does nothing useful, 60 does 10. It moves from the first turn and its helpers have about 50 in most stats. **[Inference]** Bring capped or overclassed units and everything from Thabes.

## 13. Maps that need another plan, and level targets

### Different strategy

| Map | Do this under the mod |
|---|---|
| Zofia Gate | Do not trade with Desaix (34 Def, 37 Str). Killing Slayde makes him leave. Skip his drop |
| Zofia Seaway 4, Pirate Throne | Block the gangplanks. Bosses come to us |
| Forest Crossroads | Alm stays out of Berkut's range |
| Forest Northside, Temple of Mila | Snipers do 40 or more to the frail. Close in on one flank or wait out of range |
| Northern Desert | Dread Fighters and Lightning Swords reach far. Hold a line of high Resistance or high Defence units |
| Grieth's Citadel | Let small groups come. Grieth last |
| Nuibaba's Abode | Postpone |
| Last Bastion, Rigel Castle | Range-5 bows make waiting at the edge useless. Warp in or rush one side |
| Duma Gate | Nine teleporting Witches. Keep fragile units in the middle of a closed group |
| Duma Temple, final battle | Enter only when ready. No return to the world map until the ending |

### Encounters that look unwinnable without extra levels **[Inference]**

1. Forest Crossroads, if the aim is to kill Berkut.
2. Northern Desert, with units still in their first class.
3. Border and Nuibaba's Abode.
4. Rigel Castle, because of Rudolf.
5. Berkut in Duma Temple.
6. The final battle, because Alm needs strength for the last 52 HP.
7. Everything in Act 6.

### Suggested levels **[Inference, to be tuned while playing]**

| Before | Original game | Mod |
|---|---|---|
| End of Act 1 | Alm 8-10, others 5-7 | Alm 12+, villagers promoted, most others promoted once or ready to |
| End of Act 2 | Celica 8, others 5-7 | Celica 12+, Mages 10+, Saber promoted |
| Mid Act 3 (Desert, Crossroads) | first promotions | Everyone in the second tier |
| End of Act 3 | second tier 5-8 | Second tier finished, several in the third tier. Alm 18-20 |
| Border, Dolth Keep | third tier 1-3 | Third tier 5+. One or two units on their second villager loop |
| Rigel Castle, Duma Gate | third tier 5 | Third tier 10-15. Three lance users with 30+ Str |
| Duma Temple | third tier 8-10 | Third tier 20 or a DLC overclass. Alm Hero 20, Str 35+ from strength springs |
| Thabes | third tier 15-20 | Overclasses, or repeated loops near the caps |

Alm and Celica cannot loop. At most Alm averages 29 Str, so **spend the strength spring uses and stat gains on Alm** if the plan keeps him as the Duma finisher. Forge Ridersbane early: the Dragon Shrine and Fear Mountain now give more of them.

### Grinding places

| Place | Original | Mod | Use |
|---|---|---|---|
| DLC Band of Bandages | weak | practically the same | Best early levelling |
| DLC Lords of the Grave | strong | **identical enemies** | Best from Act 3 on. The enemies did not grow, but our gain factors did |
| Thieves' Shrine | Brigands 1-3 | 4-6 | Fine early |
| Deliverance Hideout | 1-10 | 5-17 | Avoid the Entombed (31/34, two attacks) |
| Lost Treescape | 1-16 | 16-37 | Good in Act 3. Entombed 55/53 kill |
| Dragon Shrine | 1-20 | 23-33 | Slow Revenants with 74 HP give good experience at range |
| Secret Shrine | 1-40 | 25-84 | Dangerous |
| Fear Mountain Shrine | 3-40 | 10-68 | Dangerous. One Brigand has 100 HP |
| Duma Tower, Duma Temple | 5-40 | 17-60 | Late game only |
| Rare Terrors in shrines | 3-20 | 55-77 | Run, or bring a finished team |
| Thabes | 3-46 | 18-102 | After the ending |

## 14. Blitzkrieg: 500 turns in all battles

- A documented run of the original game finished the final battle at **343** turns: 56 after Act 1, 86 after Act 2, about 187 at the end of Act 3, 312 after Rigel Castle. That leaves 157.
- Under the mod, enemies need more hits and safe play needs more waiting. **[Inference]** Two extra turns on about 50 story and dungeon battles add 100. That leaves about 57 for levelling.
- Faster experience helps, but the levels in section 13 cannot be earned in 57 turns of ordinary groups.
- DLC battles count too (`data.md` DAT-23).
- **Judgement: practical in the original, very tight in the mod.** Together with zero deaths and full optional content before the ending it is not realistic.
- **Suggested plan under `lunatic`:** record the total at the end of every act. Leave Thabes, extra shrine groups and medal grinding until after the ending. If the total passes about 300 before Act 4 ends, treat Blitzkrieg as a separate, faster playthrough.

| Checkpoint | Original run | Mod budget **[Inference]** |
|---|---|---|
| End of Act 1 | 56 | 75 |
| End of Act 2 | 86 | 125 |
| End of Act 3 | 187 | 275 |
| Before Duma Temple | 312 | 440 |
| Ending | 343 | 500 |

## 15. DLC

**The mod contains no DLC files and overwrites none.** DLC has its own maps, people, items and overclass tables with separate names. No item number clash was found. But DLC maps borrow ordinary enemy classes and people from the main tables, so many DLC enemies grow with the mod.

| DLC | Enemies that change | Effect |
|---|---|---|
| Astral Temple | 28 of 28 | Mostly Luck and Resistance |
| Inner Sanctum | 22 of 22 | Ghost Myrmidon 36/15/15/18 becomes **63/34/33/33** |
| Wretches and Riches | 10 of 10 | Small |
| Wealth Before Health | 59 of 59 | Ghost Gold Knight 45/20/9/14 becomes 67/25/22/19. Snipers 43/18 become **70/33/38/32**, Paladins 41/18 become 70/36 |
| Band of Bandages | 5 of 6 | One or two points |
| Lords of the Grave | **0 of 14** | Own class table. Unchanged |
| Lost Altars, overclasses | no battles | Overclass stats unchanged. Levels to reach them come faster |
| Rise of the Deliverance, four maps | 86 of 92 | Mostly Luck and Resistance. The first map's bosses barely change |
| Cipher Companions, two maps | 42 of 46 | A few points |

- DLC prologue maps use fixed units, so level-ups cannot repair a bad start there. The changes are small.
- Do Wealth Before Health and the Inner Sanctum later than in the original.
- The DLC items use their own numbers, so the replaced amiibo weapons do not affect them.
- Whether DLC loads together with the mod on the chosen emulator is a set-up check, not something the files prove.

## 16. Still open

| Question | Why it is open | How to settle it |
|---|---|---|
| Does Duma's 120 mean damage dealt or taken? | One field, two readings | Compare his battle forecast with Atk 52 minus Resistance |
| Is Knightkneeler's +5 might tripled? | Not visible in the tables | Read one forecast against a rider |
| Levels of recruits placed on changed maps (Valbar, Kamui, Leon, Palla, Catria) | Map entry levels differ, person rows do not | Compare on recruitment |
| The broken Arcanist in the last battle | Overflowed values | Inspect when he appears |
| Do DLC battles add to the 500 turns? | **Settled: yes** (`data.md` DAT-23) | - |
| Mycen's battle in the prologue | Slayde far stronger | Play it. No choice is lost |
| Desaix's drop at Zofia Gate | He leaves when Slayde falls | Skip unless strong enough |

## 17. Evidence

| Evidence | Used for |
|---|---|
| `source-notes/decoded/moddiff.txt`, `core-*`, `maps-*`, `world-*`, `events-rom.txt`, `lists-rom.txt`, `dlc.txt` | All numbers |
| `source-notes/mod/` readme | Install notes, author's warnings |
| `source-notes/raw/samurai/` calculation page | Damage, attack speed and follow-up rules |
| `source-notes/raw/wiki/` battle pages | Turn counts of the original run, Duma and Jedah rules |
| `source-notes/raw/serenes/` class change and DLC pages | Promotion rule, DLC names |
