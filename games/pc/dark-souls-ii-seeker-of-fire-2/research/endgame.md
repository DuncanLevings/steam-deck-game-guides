# Endgame: achievements, checklists, trades, cycles and farms (Seeker of Fire 2, 2.1.5 + 2.1.6)

DATA = decoded mod files (or the game's own program file, read only). WEB = `web-research.md`. INFERRED = our reading. Base facts: `../../dark-souls-ii-scholar-of-the-first-sin/research/endgame.md`. "From 1" = first playthrough at normal intensity; "[c2]" = needs intensity 2 (one Ascetic, or New Game Plus). The Cheat Room is left out everywhere. Regenerate lists: `node tools/list.mjs <group or name> full` in `source-notes/`.

## 1. What shapes the route

1. **Two achievements cannot be earned in the mod: Curious Map and Master of Sorcery.** The Dark Soul (all others) falls with them. The other 35 are possible offline (section 2).
2. The mod runs as the same Steam game, so the three can be earned in the unmodded game with a separate save (INFERRED: achievements belong to the account).
3. **Every achievement except Curious Map and Master of Sorcery is reachable in the first playthrough**, with 5 Ascetics for the last miracles, pyromancies and hexes (a sixth completes the sorceries that exist). Nothing depends on New Game Plus 2 any more.
4. The full collection (all boss weapons) needs **two playthroughs**: Alsanna's and Nadalia's souls come once per playthrough and each has two uses.
5. No long farm is needed for an achievement. The 30 medals are gone (Sunlight Spear lies in Majula) and Hidden Weapon needs 5 bell wins instead of 30.
6. Darklurker is required: he carries Climax (Pilgrims rank 3), Selfless Giver and two spells.

## 2. The 38 achievements

How they fire (DATA):
- 25 different numbers are given by event scripts through one shared routine: a flag turns on, a number is awarded. The mod keeps all 36 calls, with the same flags and numbers. Every setter of those flags was compared.
- The program file ties King's Ring and Ancient Dragon to **getting the item** (King's Ring, Ashen Mist Heart).
- Each time you get a spell or gesture, the program checks **every** item of the same group (ItemParam 0x51) and awards nothing if a single one is missing. So an unobtainable grouped item blocks the achievement. This was read from the machine code by hand.

| Achievement | Verdict | How, first playthrough | Evidence |
|---|---|---|---|
| The Dark Soul | **Impossible in the mod alone** | Needs all others | Follows from the two below |
| Curious Map | **Impossible** | The eighth flame never lights | Section 3 |
| Master of Sorcery | **Impossible** | 37 of 38 can be owned | A second "Yearning Echoes" (31360000) is in the group without any source, Cheat Room included. Present since the 2024 version |
| Master of Miracles (33) | Possible | Lord of Light Soul twice: 2 Ascetics at Eygil's Idol, or one plus New Game Plus | All sources checked |
| Master of Pyromancy (30) | Possible | Izalith Soul twice: 2 Ascetics at Lower Saltfort | Navlaan's Forbidden Sun is the quest item |
| Master of Hexes (29) | Possible | Darklurker twice; Climax; Numbness from Agdayne | All sources checked |
| Gesture Maestro (20) | Possible | Same teachers and conditions as the base game | Givers' scripts unchanged, or changed without touching the gift |
| Self Recollection | Possible | Create the character | Script 1 |
| This is Dark Souls | Possible | Die once | Program, unchanged |
| Supreme Weapon | Possible | Any weapon to its limit | Program; costs unchanged |
| The Heir | Possible | Either ending | Program; WEB: endings played |
| Last Giant | Possible | Fallen Giant, Cardinal Tower | Boss call unchanged |
| Looking Glass Knight | Possible | Central Castle Drangleic | Boss call unchanged |
| Vendrick | Possible | Undead Ditch | Boss call unchanged |
| Sinner's, Iron Keep, Gulch, Brightstone Bonfire | Possible | Light the primal bonfire | Flags 100300, 100360, 100400, 100461 unchanged |
| King's Ring | Possible | Corpse, Undead Crypt | Item check |
| Ancient Dragon | Possible, **earlier and elsewhere** | Pick up the Ashen Mist Heart in the metal chest near The Tower Apart, Lost Bastille | Item check. The dragon gives the Kindling Rite now and does not award it |
| Brilliant, Protector, Sanguinary, Meek, Clangorous, Ancients, Fittest, Abysmal, Gnawing Covenant (9) | Possible | Discover each; no rank needed | Flags and calls unchanged. Tokens: section 8 |
| Selfless Giver | Possible | Rank 3 in Pilgrims of Dark: three chasms, then Darklurker | Program fires on reaching rank 3 in any covenant |
| Change of Clothes | Possible | Dress Rosabeth | Program; her talk scripts keep the flags |
| Gathering of Exiles | Possible | Same conditions as the base game: seven people to Majula, residents alive | Same checks in the Majula event script |
| Moonlight Greatsword | Possible | Benhart; he gives the Bluemoon Greatsword | Lot 1743000 unchanged |
| Holder of the Fort | Possible | Drummond after the Giant Lord | His talk reads the Giant Lord's new flag 100969, correctly |
| Lucatiel | Possible | Three shared wins, then Aldia's Keep | Talk unchanged. All her standing places and signs still exist |
| Smith for Life | Possible | McDuff: Dull Ember, 14,000 souls of work | Threshold unchanged |
| Garrulous Miser | Possible | Gilligan: buy his longest ladder (talk script, flag 102174); the 20,000-soul figure was wrong |
| Reflections on Disembodiment | Possible | Vengarl's head and body, Shaded Woods | Talk unchanged |

"Possible" means every trigger, flag and item was found. **Nobody reports having earned them all in the mod** (WEB), and the author said in March 2024 that not all work [2.0.7]. That fits the three above.
Steam names each keep one row; the grouped rows hold 4 and 9.

## 3. Curious Map: the missing flame

| Flame | Waits for | Set in the mod by |
|---|---|---|
| Forest, Lost Sinner, Old Iron King, Rotten, Freja | 100971, 100963, 100952, 100966, 100951 | The boss, as before |
| Undead Crypt | 100804 | Undead Crypt, as before |
| Throne side | 100974 | The Smelter Demon at Throne Passage |
| **Dragon Shrine** | **103140 or 100977** | **Nothing** |

- In the base game 100977 is the Ancient Dragon's kill flag and 103140 is set when he gives his gift. The mod moved both to **100972** and left the map script alone.
- One line that would set 103140 remains, in the conversation script of Vendrick's memory. No path leads to it, in either version.
- **No order avoids it.** Talking, killing, or taking the Ashen Mist Heart early makes no difference.
- The Majula talk still asks for 8. So the map's own Cale reward (lot 1751010) is unreachable. His helm comes with the House Key in the Forest instead (lot 1751000), so **Navlaan's tasks still work**.
- Web guesses "missing Last Giant soul" and "a giant memory" are wrong; "Dragon Shrine" is right. The report fits all versions from 2.0.4 on.

## 4. Spells

130 in the groups: 38 sorceries, 33 miracles, 30 pyromancies, 29 hexes. **All new spells joined.** All but one can be had in the first playthrough. The number in a source is the price; (+n) = more sources.

Easy to miss or needing a plan:

| Spell | Only source |
|---|---|
| Forbidden Sun, Unleash Magic | Navlaan's tasks |
| Climax | Pilgrims of Dark, rank 3 |
| Hidden Weapon | Bell Keepers, rank 2 (5 wins) |
| Numbness | Agdayne's gift |
| Heavy Homing Soul Arrow, Soul Shower, Bursting Fireball, Floating Chaos, Yearning Echoes, Soothing Sunlight, Frigid Storm, Outcry | One boss soul each at Straid |
| Dark Burst + Lifedrain Patch | Two Darklurker souls |
| Great Chaos Fireball + Chaos Storm | Two Izalith Souls [c2] |
| Bountiful Sunlight + Blinding Bolt | Two Lord of Light Souls [c2] |
| White Crystal Breath | Scaleless Soul [c2] |

### Sorceries (38)

| Item | From | Sources |
|---|---|---|
| Soul Arrow | 1 | Forest corpse, Cardinal Tower 29; shop: Carhillion 1000; shop: Carhillion 1000 {after Winter door} |
| Soul Dart | 1 | Forest corpse, Soldiers' Rest 26; shop: Melentia 800 |
| Soul Orb Mass | 1 | shop: Carhillion 7000; shop: Straid 7000; shop: Ornifex 7000 |
| Great Soul Arrow | 1 | Bastille corpse, Straid's Cell 10; shop: Carhillion 3000; shop: Carhillion 3000 {after Winter door} |
| Heavy Soul Arrow | 1 | Copse corpse, Cliffside Ravine 13; Gutter corpse, Hidden Chamber 42; shop: Carhillion 2000; shop: Carhillion 2000 {after Winter door} |
| Great Heavy Soul Arrow | 1 | shop: Carhillion 4500; shop: Carhillion 4500 {after Winter door}; Bastille corpse, Straid's Cell 10 [c2] |
| Homing Soul Arrow | 1 | shop: Straid 6500; shop: Ornifex 6500 |
| Heavy Homing Soul Arrow | 1 | trade: Straid <Soul of Ruin Sentinel> 1500 |
| Homing Soulmass | 1 | Amana corpse, Rhoy's Resting Place 61; shop: Ornifex 6000 |
| Homing Crystal Soulmass | 1 | Eleum corpse, Abandoned Dwelling 50 |
| Soul Spear | 1 | Woods metal chest, Shaded Ruins 130; shop: Agdayne 9000 st3; shop: Carhillion 9000 {after Winter door}; shop: Navlaan 9000 st3 |
| Crystal Soul Spear | 1 | Eleum metal chest, Outer Wall 101; shop: Navlaan 15000 st3 |
| Shockwave | 1 | Bastille corpse, Straid's Cell 70 |
| Soul Spear Barrage | 1 | Copse corpse, Cliffside Ravine 45; shop: Carhillion 2600; shop: Carhillion 2600 {after Winter door} |
| Soul Shower | 1 | trade: Straid <Soul of Scorpioness Najka > 1500 |
| Soul Greatsword | 1 | Eleum corpse, Abandoned Dwelling 107; shop: Wellager 5000; drop: Majula Carhillion 100% of 1 near The Far Fire; drop: Wharf Carhillion 100% of 1 near Moonlight Pub; award Carhillion |
| Soul Vortex | 1 | Harvest Valley corpse, Central Earthen Peak 72 |
| Soul Bolt | 1 | shop: Straid 7500; shop: Straid 7500 st3 {after Winter door} |
| Soul Geyser | 1 | Aldia corpse, Foregarden 23 |
| Magic Weapon | 1 | Wharf metal chest, Moonlight Pub 59; shop: Carhillion 2000; shop: Carhillion 2000 {after Winter door} |
| Great Magic Weapon | 1 | Gutter corpse, Central Gutter 58; shop: Navlaan 6000; shop: Targray 6000; Wharf metal chest, Moonlight Pub 59 [c2] |
| Crystal Magic Weapon | 1 | Tseldora metal chest, Dollmakers' House 40; shop: Navlaan 7500 |
| Strong Magic Shield | 1 | Gutter metal chest, Hidden Chamber 88; Crypt corpse, Crypt Entrance 29; shop: Straid 6300; shop: Navlaan 6300 |
| Yearning Echoes | 1 | trade: Straid <Soul of Mytha, the Baneful Queen> 3000 |
| Hush | 1 | War Era corpse, 9,-29,-194 |
| Fall Control | 1 | Bastille corpse, Straid's Cell 14; shop: Ornifex 4800 |
| Hidden Weapon | 1 | covenant Bell Keepers rank 2 |
| Repair | 1 | Wharf metal chest, Moonlight Pub 70 |
| Cast Light | 1 | Wharf metal chest, Moonlight Pub 70; shop: Straid 3000 st3 |
| Chameleon | 1 | Saints corpse, Rat Entrance 42 |
| Unleash Magic | 1 | award Navlaan |
| Soul Flash | 1 | Eleum corpse, Outer Wall 83 |
| Focus Souls | 1 | Shulva metal chest, Hidden Sanctum Chamber 60 |
| White Crystal Breath | 1 | trade: Straid <Scaleless Soul> 10000 |
| Guiding Moonlight | 1 | Castle metal chest, Central Castle Drangleic 52; shop: Straid 10000 {Mirror Knight beaten} |
| Frigid Storm | 1 | trade: Straid <Soul of Alsanna, Silent Oracle> 15000 |
| Soul Beam | 1 | shop: Carhillion 8000 {The Lost Sinner beaten}; shop: Carhillion 8000 st3 {after Winter door} |
| Yearning Echoes | none | NONE |

### Miracles (33)

| Item | From | Sources |
|---|---|---|
| Heal | 1 | Bastille corpse, The Tower Apart 29; shop: Melentia 1000; shop: Licia 1000; shop: Licia 1000 {after Winter door} |
| Med Heal | 1 | Saints corpse, Grave Entrance 48; Brume corpse, Iron Passage 12; shop: Licia 3000; shop: Licia 3000 {after Winter door} |
| Great Heal Excerpt | 1 | War Era corpse, 44,-25,-208; shop: Licia 4500; shop: Licia 4500 {after Winter door} |
| Great Heal | 1 | Brume corpse, Upper Floor 10; shop: Cromwell 8000; shop: Cromwell 8000 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Soothing Sunlight | 1 | trade: Straid <Soul of Velstadt> 18000 |
| Replenishment | 1 | Bastille metal chest, Straid's Cell 29; Saints corpse, Grave Entrance 10; shop: Licia 3000; shop: Licia 3000 {after Winter door}; shop: Cromwell 3000; shop: Cromwell 3000 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Resplendent Life | 1 | Amana corpse, Crumbled Ruins 141; shop: Straid 4500; shop: Licia 4500; shop: Licia 4500 {after Winter door} |
| Bountiful Sunlight | 1 | trade: Straid <Lord of Light Soul> 11000; covenant Blue Sentinels rank 3 |
| Caressing Prayer | 1 | Forest corpse, Cardinal Tower 11; shop: Licia 2000; shop: Licia 2000 {after Winter door}; shop: Cromwell 2000; shop: Cromwell 2000 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Force | 1 | shop: Melentia 1200; shop: Licia 1200; shop: Licia 1200 {after Winter door} |
| Wrath of the Gods | 1 | Gutter corpse, Hidden Chamber 27; shop: Cromwell 8200; covenant Blue Sentinels rank 2; Wharf corpse, Moonlight Pub 61 [c2]; shop: Cromwell 8200 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Emit Force | 1 | Wharf corpse, Moonlight Pub 61; shop: Targray 4200 |
| Heavenly Thunder | 1 | Harvest Valley corpse, Central Earthen Peak 64; shop: Cromwell 3300; shop: Targray 3300; shop: Cromwell 3300 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Lightning Spear | 1 | Saints corpse, Grave Entrance 17; Brume corpse, Upper Floor 100; shop: Licia 6000; shop: Licia 6000 {after Winter door} |
| Great Lightning Spear | 1 | Harvest Valley metal chest, Central Earthen Peak 29; Eleum corpse, Lower Residential 100; shop: Targray 13000; covenant Heirs of the Sun rank 2; shop: Cromwell 13000 st3 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Sunlight Spear | 1 | Majula metal chest, The Far Fire 64; Crypt metal chest, Undead Ditch 36; shop: Straid 24700 {Velstadt, the Royal Aegis beaten}; covenant Heirs of the Sun rank 3 |
| Soul Appease | 1 | Crypt corpse, Undead Ditch 26; shop: Agdayne 8800; shop: Licia 8800; shop: Licia 8800 {after Winter door} |
| Blinding Bolt | 1 | trade: Straid <Lord of Light Soul> 10000 |
| Magic Barrier | 1 | Woods corpse, Ruined Fork Road 109; Amana corpse, Crumbled Ruins 107; Crypt corpse, Undead Ditch 36; shop: Cromwell 2700; shop: Cromwell 2700 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Great Magic Barrier | 1 | shop: Wellager 9300; Crypt corpse, Undead Ditch 36 [c2] |
| Homeward | 1 | Wharf metal chest, Moonlight Pub 54 |
| Guidance | 1 | Majula corpse, The Far Fire 71; shop: Licia 3700; shop: Licia 3700 {after Winter door} |
| Sacred Oath | 1 | Harvest Valley metal chest, Central Earthen Peak 30 |
| Unveil | 1 | shop: Straid 2200; shop: Targray 2200 |
| Perseverance | 1 | Tseldora corpse, Dollmakers' House 25; shop: Cromwell 3500; shop: Cromwell 3500 {Royal Army Campsite bonfire intensity 2+} [c2] |
| Sunlight Blade | 1 | Amana metal chest, Crumbled Ruins 76; shop: Straid 12400 {Velstadt, the Royal Aegis beaten} |
| Denial | 1 | Shulva metal chest, Hidden Sanctum Chamber 26 |
| Splintering Lightning Spear | 1 | Shulva metal chest, Hidden Sanctum Chamber 41 |
| Judgment | 1 | Amana corpse, Rhoy's Resting Place 143 |
| Lightning Sword | 1 | Bastille corpse, The Tower Apart 31; shop: Licia 7000; shop: Licia 7000 {after Winter door} |
| Lightning Strike | 1 | Aerie metal chest, Dragon Shrine Entrance 44; Eleum corpse, Grand Cathedral 223 |
| Haste | 1 | Iron Keep corpse, Belfry Sol 10 |
| Emit Shock | 1 | Forest corpse, Soldiers' Rest 52; shop: Melentia 1500 |

### Pyromancies (30)

| Item | From | Sources |
|---|---|---|
| Fireball | 1 | Forest corpse, Cardinal Tower 89; shop: Melentia 1000; shop: Rosabeth 1000; shop: Rosabeth 1000 st3 {after Winter door}; Forest corpse, Cardinal Tower 89 [c2] |
| Seething Flame | 1 | shop: Straid 10000 |
| Fire Orb | 1 | Forest corpse, Fallen Fortress Ruins 32; shop: Rosabeth 3400 |
| Great Fireball | 1 | Amana corpse, Rhoy's Resting Place 22; Brume corpse, Upper Floor 88; shop: Rosabeth 7500 |
| Great Chaos Fireball | 1 | trade: Straid <Izalith Soul> 8400 |
| Firestorm | 1 | Copse corpse, Cliffside Ravine 55; shop: Rosabeth 4500 {after Winter door}; shop: Magerold 4500 |
| Fire Tempest | 1 | Iron Keep metal chest, Belfry Sol 19; Eleum corpse, Lower Residential 96 |
| Chaos Storm | 1 | trade: Straid <Izalith Soul> 7200 |
| Combustion | 1 | Betwixt corpse, Dwelling Limbo 60; Gutter corpse, Gutter Entrance 51; shop: Rosabeth 1500; shop: Rosabeth 1500 st3 {after Winter door}; shop: Magerold 750; drop: Majula Rosabeth 100% of 1 near The Far Fire; drop: Majula Rosabeth 100% of 2 near Old Residents |
| Great Combustion | 1 | Harvest Valley corpse, Central Earthen Peak 22; shop: Rosabeth 4800; shop: Magerold 4800 |
| Fire Whip | 1 | Iron Keep metal chest, Belfry Sol 20; Brume corpse, Upper Floor 9; shop: Rosabeth 3800 {after Winter door}; shop: Titchy Gren 3800 |
| Poison Mist | 1 | shop: The Rat King 3400; drop: Pharros enemy 2262 100% of 1 near Gyrms' Respite; drop: Saints enemy 2262 100% of 1 near Rat Entrance |
| Toxic Mist | 1 | Harvest Valley corpse, Poison Pool 31 |
| Acid Surge | 1 | Gutter corpse, Gutter Entrance 26 |
| Lingering Flame | 1 | Bastille metal chest, Servants' Quarters 23; shop: Straid 6700 |
| Flame Swathe | 1 | shop: Straid 9500 |
| Forbidden Sun | 1 | award Navlaan |
| Flame Weapon | 1 | Harvest Valley metal chest, Lower Earthen Peak 48; shop: Magerold 10000 |
| Flash Sweat | 1 | Iron Keep corpse, Merchants' Hallway 36; shop: Rosabeth 2300 |
| Iron Flesh | 1 | Iron Keep corpse, Eygil's Idol 72; shop: Rosabeth 3500 |
| Warmth | 1 | shop: Rosabeth 5200 |
| Immolation | 1 | Gutter corpse, Gutter Entrance 64 |
| Fire Snake | 1 | Brume corpse, Iron Passage 67 |
| Dance of Fire | 1 | Brume corpse, Upper Floor 41 |
| Outcry | 1 | trade: Straid <Soul of Nadalia, Bride of Ash> 10000 |
| Bursting Fireball | 1 | trade: Straid <Soul of Skeleton Lords> 1500 |
| Floating Chaos | 1 | trade: Straid <Soul of the Lost Sinner> 5000 |
| Black Flame | 1 | Castle corpse, Central Castle Drangleic 26; Brume corpse, Upper Floor 52 |
| Great Toxic Orb | 1 | Shulva corpse, Sanctum Interior 36 |
| Black Serpent | 1 | Brume metal chest, Throne Floor 59 |

### Hexes (29)

| Item | From | Sources |
|---|---|---|
| Dark Orb | 1 | Copse corpse, Undead Purgatory 76; Gutter corpse, Gulch Retreat 45; shop: Grandahl 600; shop: Felkin 600 |
| Dark Dart | 1 | Bastille corpse, Lower Saltfort 43; shop: Grandahl 300; shop: Felkin 300 |
| Dark Hail | 1 | Harvest Valley corpse, The Sun Altar 84; shop: Grandahl 1500; shop: Titchy Gren 1500 |
| Dark Assault | 1 | Tseldora corpse, Dollmakers' House 10; shop: Agdayne 3500; shop: Grandahl 3500; shop: Navlaan 3500; shop: Titchy Gren 3500 |
| Dark Fog | 1 | Gutter corpse, Gulch Retreat 45; Amana metal chest, Crumbled Ruins 121; shop: Felkin 5200 |
| Affinity | 1 | Shulva corpse, Sanctum Nadir 59 |
| Dead Again | 1 | Shulva corpse, Priestess' Chamber 68 |
| Dark Weapon | 1 | shop: Felkin 2700 |
| Whisper of Despair | 1 | Tseldora wooden chest, Dollmakers' House 48; Woods metal chest, Ruined Fork Road 111; shop: Cromwell 3500 |
| Repel | 1 | shop: Grandahl 5000 |
| Twisted Barricade | 1 | Gutter corpse, Gutter Entrance 64 |
| Numbness | 1 | award Agdayne |
| Dark Greatsword | 1 | Eleum metal chest, Inner Wall 41 |
| Recollection | 1 | Shulva metal chest, Hidden Sanctum Chamber 65 |
| Dark Burst | 1 | trade: Straid <Soul of Darklurker> 10000 |
| Scraps of Life | 1 | Aldia corpse, Manor Depths 24; Woods corpse, Shaded Ruins 78; shop: Navlaan 2200 |
| Darkstorm | 1 | Aldia metal chest, Foregarden 141; shop: Navlaan 4700; drop: Gutter enemy 3210 100% of 1 near Central Gutter |
| Resonant Soul | 1 | Bastille corpse, Lower Saltfort 49; shop: Grandahl 1100; shop: Felkin 1100 |
| Great Resonant Soul | 1 | Brume corpse, Upper Floor 9; shop: Felkin 3400 |
| Climax | 1 | covenant Pilgrims of Dark rank 3 |
| Resonant Flesh | 1 | shop: Felkin 3400 |
| Resonant Weapon | 1 | Castle corpse, Under Castle Drangleic 21; shop: Felkin 4000 |
| Lifedrain Patch | 1 | trade: Straid <Soul of Darklurker> 5000 |
| Profound Still | 1 | shop: Grandahl 13000 |
| Promised Walk of Peace | 1 | Shulva corpse, Priestess' Chamber 31 |
| Dark Dance | 1 | Shulva corpse, Sanctum Interior 34 |
| Dark Javelin | 1 | Tseldora corpse, Spider Den 8; shop: Agdayne 20000 {Darklurker beaten}; drop: Tseldora enemy 3210 100% of 1 near Mercenary Campsite; covenant Pilgrims of Dark rank 2; boss: Darklurker [c2] |
| Great Dark Orb | 1 | Castle wooden chest, Servants' Chamber 21; shop: Agdayne 20000 {Darklurker beaten}; shop: Grandahl 10000; Castle wooden chest, Servants' Chamber 21 [c2] |
| Wrath of Darkness | 1 | shop: Felkin 10000; shop: Felkin 10000 st3 {after Winter door} |

## 5. Boss souls and trades

S = Straid, O = Ornifex. Ornifex has a free first trade. Prices in souls. Bold = spell: buy it first.

| Soul | Copies | Choices | Extra copies |
|---|---|---|---|
| Mytha | 3 | Bent Blade S1500, Baneful Spear S1500, **Yearning Echoes** S3000 | Upper Earthen Peak |
| Flexile Sentry | 3 | Warped Sword, Barbed Club, Arced Sword S1500 | Moonlight Pub |
| Ruin Sentinel | 3 | **Heavy Homing Soul Arrow** S1500, Mace S1200, Shield S1200 | Priestess' Chamber |
| Nashandra | 3 | Scythe O5000, Chime O5000, Bow O10000 | Throne Passage |
| Dragonrider | 3 | Halberd, Bow, Twinblade S1500 | Boss at Servants' Chamber; certain drop from a Dragonrider in Dragon Aerie |
| Izalith [c2] | 2 | **Great Chaos Fireball** S8400, **Chaos Storm** S7200 | Lower Saltfort |
| Lord of Light [c2] | 2 | **Bountiful Sunlight** S11000, **Blinding Bolt** S10000 | Eygil's Idol |
| Gravelord [c2] | 2 | Darkdrift S5000, Crypt Blacksword S/O5000 | Hidden Chamber |
| Scaleless [c2] | 1 | **White Crystal Breath** S10000 | Spider Den |
| Lost Sinner | 2 | **Floating Chaos** S5000, sword S/O1500 | Lower Saltfort |
| Darklurker | 2 | **Dark Burst** S10000, **Lifedrain Patch** S5000 | Under Castle Drangleic |
| Velstadt | 2 | **Soothing Sunlight** S18000, Chime Hammer O5000 | Undead Ditch |
| Skeleton Lords | 2 | **Bursting Fireball** S1500, Roaring Halberd S1500 | Cliffside Ravine |
| Alsanna | 2 | **Frigid Storm** S15000, Eleum Loyce O3000 | **New Game Plus only** |
| Nadalia | 2 | **Outcry** S10000, Chime of Screams O5000 | **New Game Plus only** |
| Fume Knight | 2 | Sword O3000, Ultra Greatsword O5000 | Lowermost Floor |
| Freja | 2 | Spider's Silk, Spider Fang S/O1500 | Spider Den |
| Mirror Knight | 2 | Thorned Greatsword, King's Mirror O3000 | Central Castle Drangleic |
| Guardian Drake | 2 | Spitfire Spear O1500, Drakewing S/O3000 | Manor Depths |
| Chariot | 2 | Lance, Shield Crossbow S1500 | Undead Purgatory |
| Corpse Rats | 2 | Bracing Knuckle Ring, Ash Knuckle Ring S0 (second also a drop in Eleum Loyce) | Grave Entrance |
| Pursuer | 2 | Ultra Greatsword, Greatshield S1500 | A Forest event gives one more |
| King Vendrick | 2 | Ruler's Sword, Ultra Greatsword O5000 | Second lies in the Shrine of Amana |
| Smelter Demon | 2 | Smelter Sword, Aged Smelter Sword S/O3000 | Both Smelter bosses give it |

**Mytha:** only the boss gives her soul, one per win. The Bent Blade, Baneful Spear and Yearning Echoes have no other source, so whoever takes the spell needs a second win for the spear.

One use each: Najka (**Soul Shower**), Aava, Sir Alonne, Prince of Alken (Sol Greatsword), Moon Princess (Darkmoon Greatsword), Lud, Zallen, Rotten, Giant Lord, Old Iron King, Sir Yorgh, Gargoyles, Dragonslayer, Covetous Demon, Elana, Song Demon, Ancient Dragon, Ivory King.
No trade: Fallen Giant. No longer traded: Moonlight Greatsword (Tseldora corpse), Blade of Old Chaos and Dragonslayer Greatbow (Eleum Loyce chests), King's Shield (Undead Crypt corpse), Crystal Soul Spear, Sacred Oath, Flame Weapon.

## 6. Playthroughs and Ascetics

| Plan | Ascetics | Gives | Cost |
|---|---|---|---|
| A. One playthrough | **5**: Lower Saltfort 2, Eygil's Idol 2, Under Castle Drangleic 1. **Sixth** at Spider Den for White Crystal Breath | All 35, and every spell with a source | Two bosses fought at intensity 3 |
| B. New Game Plus for the great bosses | 2 (second Izalith and Lord) plus the rest of the run | All 35 | A second trip to four bosses and Darklurker |
| C. Whole collection, one playthrough | About 24 | All but Eleum Loyce and Chime of Screams | Too many; intensity 3 at seven bonfires |
| **D. A, then New Game Plus with Ascetics (suggested)** | 6, then about 5 | **Everything with a source** | Two playthroughs |

- D: in New Game Plus each boss gives another soul, and Eleum Loyce and Brume Tower give Alsanna's and Nadalia's again. Third copies still owed after both runs: Mytha, Flexile Sentry, Ruin Sentinel, Nashandra, and one Gravelord. Count is INFERRED arithmetic.
- An intensity raised in run 1 stays raised, so those bosses are one step harder in run 2. Keep to the four bonfires in A.
- **Certain Ascetics in run 1: about 18** (section 7), so A and D are affordable.
- Before each: pick up everything there. Metal chests don't refill; corpses and wooden chests do (DATA, reset lists).
- WEB warnings: an Ascetic in Majula can remove people; the Giant Lord's Ascetic is reported to misbehave (talk to the Ancient Dragon first); the Covetous Demon doesn't return. None is needed.

First available only at [c2]: the four old great souls and the Monastery Scimitar (Heide Ruins corpse, or a 20% drop). Nothing else.

## 7. Counted items

**Estus Flask Shards: 6, needed 5** (level 6 of 6: 15 uses). All metal chests, one each per playthrough.

- Forest metal chest, Cardinal Tower 9
- Tseldora metal chest, Dollmakers' House 14
- Bastille metal chest, Straid's Cell 35
- Iron Keep metal chest, Eygil's Idol 60
- Gutter metal chest, Hidden Chamber 37
- shop: Wellager 5000

**Sublime Bone Dust: 5, needed 5.** No spare.

- Majula corpse, The Far Fire 127
- Tseldora metal chest, Spider Den 34
- Bastille metal chest, The Tower Apart 100
- Iron Keep metal chest, Eygil's Idol 64
- Gutter metal chest, Hidden Chamber 93

**Soul Vessels: 12 in run 1.**

- Majula metal chest, The Far Fire 134
- Forest wooden chest, Cardinal Tower 32
- Bastille wooden chest, Upper Ramparts 41
- Shulva metal chest, Hidden Sanctum Chamber 15
- Brume corpse, Upper Floor 50
- Eleum corpse, Lower Residential 102
- shop: Straid 6000
- shop: Navlaan 6000
- drop: Betwixt enemy 3000 100% of 1 near Dwelling Limbo
- drop: Woods enemy 3080 100% of 1 near Shaded Ruins
- boss: Grand Warlocks
- award Crestfallen Saulden


**Bonfire Ascetics.** Also 20 0.000000rom eight kinds of chasm enemy (50 0x0p+0t intensity 2).

- Aldia metal chest, Foregarden 105
- Iron Keep corpse, Merchants' Hallway 33
- Gutter metal chest, Hidden Chamber 88
- Aerie metal chest, Dragon Shrine Entrance 67
- Amana metal chest, Crumbled Ruins 132
- Castle metal chest, Servants' Chamber 24
- Shulva metal chest, Priestess' Chamber 87
- Brume metal chest, Upper Floor 40
- Brume metal chest, Foyer 44
- Eleum metal chest, Outer Wall 112
- shop: Straid 7500 {after Winter door}
- shop: Navlaan 3750
- drop: Tseldora enemy 2131 100% of 1 near Dollmakers' House
- drop: Aldia enemy 1150 100% of 1 x2 near Foregarden
- boss: Aldia, Scholar of the First Sin
- award Wellager
- award Crestfallen Saulden

**Fragrant Branches: 17** (9 lying about, 5 certain drops, 3 bought; Tark gives his alive or dead). They vanish at New Game Plus.

- Betwixt corpse, Dwelling Limbo 73
- Majula metal chest, The Far Fire 98
- Tseldora corpse, Dollmakers' House 49
- Wharf metal chest, Moonlight Pub 54
- Iron Keep corpse, Belfry Sol 45
- Gutter chest, Hidden Chamber 45
- Woods metal chest, Shaded Ruins 34
- Woods corpse, Shaded Ruins 70
- Shulva corpse, Shulva Residents 21
- shop: Melentia 7500
- shop: Magerold 7500
- shop: Sweet Shalquoir 7500
- drop: Betwixt enemy 7056 100% of 1 near Dwelling Limbo
- drop: Majula enemy 3210 100% of 1 near The Far Fire
- drop: Aldia enemy 3210 100% of 1 near Manor Depths
- drop: Woods Manscorpion Tark 100% of 1 near Shaded Ruins
- drop: Crypt enemy 8860 100% of 1 near Undead Ditch
- award Manscorpion Tark

**Pharros' Lockstones: 17 lying about, 10 bought.** Also 3% from one enemy in the Doors of Pharros.

- Majula corpse, The Far Fire 81
- Forest wooden chest, Fallen Fortress Ruins 30
- Tseldora corpse, Mercenary Campsite 29
- Aldia corpse, Manor Depths 55
- Bastille wooden chest, Upper Ramparts 41
- Bastille corpse, Lower Saltfort 21
- Harvest Valley corpse, The Sun Altar 57
- Gutter corpse, Hidden Chamber 83
- Woods corpse, Shaded Ruins 43
- Pharros wooden chest, Ordeal's End 64 x5
- War Era corpse, 119,-15,-188
- Crypt corpse, Undead Ditch 34
- Eleum corpse, Abandoned Dwelling 87
- shop: Gavlan 4000
- shop: Melentia 4000 st3
- shop: Chloanne 3200 st5
- shop: Titchy Gren 4000
- Aerie wooden chest, Dragon Shrine Entrance 41 [c2]
- boss: Crystal Stallion [c2]

## 8. Covenants offline

Thresholds (DATA, VowParam) and rewards. Discovery alone gives the nine achievements.

| Covenant | Ranks now (before) | Rewards worth it | Offline |
|---|---|---|---|
| Pilgrims of Dark | 1/2/3 (same) | Ring of Humanity and Dark Sword / Dark Javelin / **Climax** | Yes |
| Bell Keepers | 3/5/8 (10/30/100) | rank 2 **Hidden Weapon** | Yes, belfry phantom |
| Heirs of the Sun | 3/5/8 (10/20/30) | Nothing unique | Yes: 8 medals lie in the world (Majula 5, Blue Cathedral 3) |
| Company of Champions | 3/5/10 (10/25/50) | rank 2 **Vanquisher's Seal**, rank 3 a Slab | Yes, Awestones |
| Way of Blue | 1/3/5 (1/5/10) | Nothing unique | Yes, invaders (INFERRED, base rule) |
| Rat King | 3/5/8 (10/20/35) | Crest on joining | Yes, tails |
| Dragon Remnants | 1/3/5 (10/20/30) | Greatsword, also a certain drop | Yes: 3 scales in Shulva, 1 from the Ancient Dragon |
| Blue Sentinels, Brotherhood of Blood | 1/2/3 (50/150/500) | All rewards sold or placed elsewhere | **No rank** |

- **The two that can't rank up are the Blue Sentinels and the Brotherhood of Blood** (WEB, author: duels disabled on purpose). DATA: tables and talk scripts are complete, but only duel wins count, and those are online. It blocks no achievement and no item.
- Joining: Token of Fidelity from the Moonlight Princess, a corpse at Undead Refuge or three certain drops in the Blue Cathedral. Token of Spite from the Executioner's Chariot, or 4% drops.

## 9. Rings

One tier each for most families; "+1" is the best left. Seals come on joining a covenant.

| Item | From | Sources |
|---|---|---|
| Life Ring | 1 | Majula metal chest, Old Residents 14 |
| Life Ring+1 | 1 | drop: Castle enemy 3210 certain near Central Castle Drangleic; drop: Castle enemy 3210 certain near Central Castle Drangleic [c2] |
| Chloranthy Ring | 1 | Amana wooden chest, Tower of Prayer 54 |
| Chloranthy Ring+1 | 1 | Eleum corpse, Lower Residential 75 |
| Havel's Ring | 1 | Bastille metal chest, Straid's Cell 30 |
| Havel's Ring+1 | 1 | Castle metal chest, Servants' Chamber 30 |
| Ring of Favor | 1 | drop: War Era Captain Drummond certain near; award Captain Drummond |
| Ring of Steel Protection | 1 | Iron Keep metal chest, Ironhearth Hall 21 |
| Spell Quartz Ring | 1 | Woods metal chest, Shaded Ruins 50 |
| Spell Quartz Ring+1 | 1 | shop: Carhillion 16000 {Velstadt, the Royal Aegis beaten} |
| Flame Quartz Ring | 1 | Brume corpse, Foyer 50 |
| Flame Quartz Ring+1 | 1 | drop: Aerie enemy 6115 certain near Aerie |
| Thunder Quartz Ring | 1 | Saints corpse, Rat Entrance 38 |
| Thunder Quartz Ring+1 | 1 | Brume metal chest, Foyer 53 |
| Dark Quartz Ring | 1 | Gutter corpse, Central Gutter 49 |
| Dark Quartz Ring+1 | 1 | drop: Crypt Leydia Black 2% of 4 near Undead Ditch |
| Dark Quartz Ring+1 | 1 | Shulva corpse, Sanctum Interior 37 |
| Poisonbite Ring | 1 | Pharros corpse, Gyrms' Respite 39 |
| Bloodbite Ring | 1 | Forest metal chest, Cardinal Tower 33 |
| Bracing Knuckle Ring | 1 | trade: Straid <Soul of Corpse Rats> 0 |
| Bracing Knuckle Ring+1 | 1 | Shulva corpse, Sanctum Interior 33 |
| Cursebite Ring | 1 | drop: Majula Melentia certain near The Far Fire; drop: Forest Melentia certain near Cardinal Tower; award Melentia |
| Ash Knuckle Ring | 1 | trade: Straid <Soul of Corpse Rats> 0; drop: Eleum enemy 3210 certain near Outer Wall |
| Dispelling Ring | 1 | award Navlaan |
| Ring of Resistance | 1 | Eleum corpse, Inner Wall 127 |
| Ring of Blades | 1 | Bastille metal chest, McDuff's Workshop 11 |
| Ring of Blades+1 | 1 | Brume corpse, Alonne's Quarters 54; drop: Castle The Pursuer certain near Central Castle Drangleic [c2] |
| Ring of Knowledge | 1 | Tseldora metal chest, Spider Den 34 |
| Ring of Prayer | 1 | Amana wooden chest, Crumbled Ruins 83 |
| Stone Ring | 1 | Copse corpse, Undead Purgatory 26 |
| Red Tearstone Ring | 1 | Harvest Valley corpse, Central Earthen Peak 30 |
| Blue Tearstone Ring | 1 | Forest corpse, Soldiers' Rest 25 |
| Wolf Ring | 1 | shop: Head of Vengarl 12000; award |
| Old Leo Ring | 1 | boss: Dragonslayer Ornstein; boss: Dragonslayer Ornstein [c2] |
| Ring of Soul Protection | 1 | Majula corpse, The Far Fire 62 |
| Ring of Life Protection | 1 | Bastille corpse, McDuff's Workshop 24; drop: Majula Milfanito certain near The Far Fire; drop: Amana Milfanito certain near Altar of the Dead; nest: Petrified Something w2 |
| Lingering Dragoncrest Ring+1 | 1 | Shulva corpse, Sanctum Walk 57; award |
| Clear Bluestone Ring | 1 | shop: Carhillion 2000 |
| Clear Bluestone Ring+1 | 1 | drop: Tseldora Tseldora certain near Spider Den |
| Northern Ritual Band | 1 | Woods corpse, Ruined Fork Road 56 |
| Northern Ritual Band+1 | 1 | drop: Aldia enemy 3210 certain near Manor Depths |
| Southern Ritual Band+1 | 1 | drop: Castle The Old Ruin Keeper certain near Central Castle Drangleic |
| Covetous Gold Serpent Ring | 1 | Harvest Valley metal chest, Central Earthen Peak 60 |
| Covetous Silver Serpent Ring | 1 | Amana metal chest, Altar of the Dead 26 |
| Ring of the Evil Eye | 1 | Gutter corpse, Hidden Chamber 70 |
| Ring of Restoration | 1 | Heide metal chest, The Blue Cathedral 30 |
| Ring of Binding | 1 | Betwixt corpse, Dwelling Limbo 98 |
| Silvercat Ring | 1 | shop: Sweet Shalquoir 6700 |
| Redeye Ring | 1 | drop: Iron Keep The Pursuer certain near Ironhearth Hall |
| Gower's Ring of Protection | 1 | Pharros wooden chest, Ordeal's End 57 |
| Slumbering Dragoncrest Ring | 1 | Forest metal chest, Fallen Fortress Ruins 33 |
| Hawk Ring | 1 | Brume metal chest, Foyer 113 |
| Old Sun Ring | 1 | Brume metal chest, Throne Floor 59 |
| Illusory Ring of a Conqueror | 1 | award |
| King's Ring | 1 | Crypt corpse, Undead Ditch 70 |
| Ring of Blossoming | 1 | Crypt metal chest, Undead Ditch 40; drop: Majula Licia certain near The Far Fire; drop: Heide Licia certain near Lookout Tower; drop: Castle Imprisoned Milfanito certain near Central Castle Drangleic (+1) |
| Ring of Thorns | 1 | drop: Forest Mild-mannered Pate certain near Soldiers' Rest; drop: Tseldora Mild-mannered Pate certain near Dollmakers' House; drop: Harvest Valley Mild-mannered Pate certain near Central Earthen Peak |
| Ring of Thorns+1 | 1 | shop: Agdayne 16500; award Mild-mannered Pate; covenant Brotherhood of Blood rank 3; award |
| Delicate String | 1 | Majula wooden chest, The Far Fire 78 |
| White Ring | 1 | nest: Small Smooth & Silky Stone w1.4; nest: Smooth & Silky Stone w1.4; nest: Petrified Something w1.4 |
| Ring of Whispers | 1 | Woods corpse, Shaded Ruins 38 |
| Illusory Ring of the Exalted | 1 | award |
| Crest of the Rat | 1 | award The Rat King; covenant Rat King on joining |
| Bell Keeper's Seal | 1 | award Bell Keeper; covenant Bell Keepers on joining |
| Guardian's Seal | 1 | covenant Blue Sentinels on joining |
| Crest of Blood | 1 | covenant Brotherhood of Blood on joining |
| Blue Seal | 1 | covenant Way of the Blue on joining |
| Abyss Seal | 1 | covenant Pilgrims of Dark on joining |
| Vanquisher's Seal | 1 | covenant Company of Champions rank 2 |
| Sun Seal | 1 | covenant Heirs of the Sun on joining |
| Ancient Dragon Seal | 1 | covenant Dragon Remnants on joining |
| Simpleton's Ring | 1 | Brume corpse, Upper Floor 20 |
| Strength Ring | 1 | Iron Keep metal chest, Merchants' Hallway 47 |
| Dexterity Ring | 1 | Brume metal chest, Upper Floor 20 |
| Ivory Warrior Ring | 1 | Eleum corpse, Inner Wall 22 |
| Sorcery Clutch Ring | 1 | Eleum metal chest, Outer Wall 74 |
| Lightning Clutch Ring | 1 | Shulva metal chest, Hidden Sanctum Chamber 40 |
| Fire Clutch Ring | 1 | Brume metal chest, Foyer 35 |
| Dark Clutch Ring | 1 | shop: Navlaan 17200 |
| Baneful Bird Ring | 1 | Brume metal chest, Foyer 50 |
| Flynn's Ring | 1 | Eleum corpse, Outskirt Ruins 128 |
| Ring of the Embedded | 1 | Eleum corpse, Lower Residential 66 |
| Ring of Humanity | 1 | covenant Pilgrims of Dark rank 1 |
| Yorgh's Ring | 1 | Shulva corpse, Sanctum Nadir 88 |
| Agape Ring | 1 | Majula wooden chest, The Far Fire 78 |

- Cursebite Ring is also Melentia's gift, so spare her. The plain Ring of Thorns comes only from Pate's death; the better +1 is his quest reward, or Agdayne's for 16,500.
- Illusory Rings: finish without dying, or without resting. Lots exist; not tested. Leave them out, as in the base guide.
- Southern Ritual Band (plain) is a starting gift only; its +1 is a certain drop in Drangleic Castle.

## 10. Weapons, shields, tools

Boss-soul weapons are in section 5. First, those that only drop by chance: **the real farms of the collection**.

| Item | From | Sources |
|---|---|---|
| Thief Dagger | 1 | drop: Wharf Rogue 1% of 9 near Moonlight Pub |
| Retainer's Short Sword | 1 | drop: Eleum Retainer 2% of 24 near Outer Wall |
| Ashen Warrior Sword | 1 | drop: Iron Keep enemy 6530 1.5% of 5 near Merchants' Hallway |
| Royal Greatsword | 1 | drop: Bastille Royal Swordsman 5% of 10 near Straid's Cell |
| Old Knight Greatsword | 1 | drop: Iron Keep Old Knight 1% of 2 near Belfry Sol; Forest wooden chest, The Crestfallen's Retreat 98 [c2] |
| Charred Loyce Greatsword | 1 | drop: Abyss Charred Loyce 1% of 2 |
| Lion Greataxe | 1 | drop: Aerie enemy 3081 2% of 7 near Aerie |
| Black Dragon Greataxe | 1 | drop: Aerie enemy 8350 0.5% of 7 near Dragon Shrine Entrance |
| Stone Soldier Spear | 1 | drop: Castle enemy 1170 3% of 5 near Servants' Chamber |
| Full Moon Sickle | 1 | drop: Harvest Valley enemy 1390 1.5% of 1 near The Sun Altar |
| Malformed Claws | 1 | drop: Wharf Shadow 3% of 2 near Moonlight Pub |
| Retainer Staff | 1 | drop: Eleum Retainer 0.2% of 8 near Inner Wall |
| Black Witch's Staff | 1 | drop: Crypt Leydia Black 2% of 4 near Undead Ditch |
| Sanctum Crossbow | 1 | drop: Shulva Sanctum Knight 5% of 5 near Hidden Sanctum Chamber |
| Old Knight Ultra Greatsword | 1 | drop: Castle Old Knight 1% of 2 near Central Castle Drangleic |
| Stone Twinblade | 1 | drop: Castle enemy 1500 5% of 5 near Central Castle Drangleic |
| Old Knight's Shield | 1 | drop: Iron Keep Old Knight 1% of 2 near Belfry Sol; Forest wooden chest, The Crestfallen's Retreat 98 [c2] |
| Charred Loyce Shield | 1 | drop: Abyss Charred Loyce 1% of 2 |
| Stone Parma | 1 | drop: Castle enemy 1500 3% of 5 near Central Castle Drangleic |
| Slumbering Dragon Shield | 1 | drop: Heide Archdrake 1% of 3 near Heide Ruins |
| Hollow Soldier Shield | 1 | drop: Forest Hollow Soldier 1.5% of 10 near Fallen Fortress Ruins |
| Bell Keeper Shield | 1 | drop: Bastille Bell Keeper 1% of 1 near Servants' Quarters |
| Black Dragon Shield | 1 | drop: Aerie enemy 8352 3% of 4 near Dragon Shrine Entrance; Aerie corpse, Aerie 109 [c2] |
| Bone Shield | 1 | drop: Aldia Dragon Acolyte 1% of 10 near Manor Depths |

### Everything else

| Item | From | Sources |
|---|---|---|
| Dagger | 1 | Betwixt corpse, Dwelling Limbo 42; shop: McDuff 500 (+6) |
| Bandit's Knife | 1 | Forest corpse, The Crestfallen's Retreat 96; shop: Melentia 750 |
| Shadow Dagger | 1 | Harvest Valley wooden chest, Lower Earthen Peak 41 |
| Broken Thief Sword | 1 | Majula corpse, The Far Fire 84 |
| Parrying Dagger | 1 | Tseldora corpse, Mercenary Campsite 29 |
| Manikin Knife | 1 | Harvest Valley corpse, Poison Pool 33 |
| Royal Dirk | 1 | shop: Wellager 5000 |
| Blue Dagger | 1 | Brume corpse, Foyer 23 |
| Umbral Dagger | 1 | Brume corpse, Iron Passage 23 |
| Broken Straight Sword | 1 | Betwixt corpse, Dwelling Limbo 121 |
| Lenny's Broken Straight Sword | 1 | nest: other accepted item w10 |
| Shortsword | 1 | Majula corpse, The Far Fire 58 |
| Longsword | 1 | Heide corpse, 7,-61,383; shop: Lenigrast 1300 |
| Broadsword | 1 | Forest metal chest, Soldiers' Rest 20; shop: McDuff 1700 |
| Foot Soldier Sword | 1 | Forest wooden chest, The Crestfallen's Retreat 98 |
| Puzzling Stone Sword | 1 | Shulva metal chest, Sanctum Nadir 77; nest: Smooth & Silky Stone w0.7 |
| Possessed Armor Sword | 1 | Brume corpse, Iron Passage 95 |
| Varangian Sword | 1 | Bastille corpse, Exile Holding Cells 42 |
| Blue Flame | 1 | Tseldora corpse, Dollmakers' House 52; Crypt metal chest, Crypt Entrance 65 (+1) |
| Heide Knight Sword | 1 | drop: Forest enemy 3010 certain near The Crestfallen's Retreat |
| Red Rust Sword | 1 | shop: Head of Vengarl 7000 {set in Woods script (Vengarl)} |
| Black Dragon Sword | 1 | Aerie wooden chest, Dragon Shrine Entrance 91 |
| Sun Sword | 1 | Harvest Valley corpse, The Sun Altar 9 |
| Drakekeeper's Sword | 1 | Aerie corpse, Aerie 82 |
| Estoc | 1 | Harvest Valley corpse, Central Earthen Peak 27; shop: Lenigrast 1500 |
| Mail Breaker | 1 | Wharf corpse, Moonlight Pub 26 |
| Chaos Rapier | 1 | shop: Felkin 7500 |
| Espada Ropera | 1 | shop: Wellager 8200 |
| Rapier | 1 | Forest corpse, The Crestfallen's Retreat 71; shop: Lenigrast 1000 |
| Black Scorpion Stinger | 1 | shop: Melentia 5000 {Tark dead}; drop: Woods Manscorpion Tark certain near Shaded Ruins (+1) |
| Ricard's Rapier | 1 | Eleum metal chest, Inner Wall 34 |
| Ice Rapier | 1 | Eleum corpse, Abandoned Dwelling 94; nest: Smooth & Silky Stone w0.7 |
| Falchion | 1 | Copse corpse, Cliffside Ravine 55; Shulva corpse, Hidden Sanctum Chamber 60 (+2) |
| Shotel | 1 | Copse corpse, Undead Hunting Grounds 39 |
| Manikin Sabre | 1 | Harvest Valley corpse, Central Earthen Peak 52 |
| Scimitar | 1 | Bastille metal chest, McDuff's Workshop 19; shop: McDuff 1200 |
| Red Rust Scimitar | 1 | shop: Head of Vengarl 7500 {set in Woods script (Vengarl)} |
| Melu Scimitar | 1 | shop: Gilligan 12000; drop: Majula enemy 7045 certain near The Far Fire (+2) |
| Monastery Scimitar | 2 | Heide corpse, Heide Ruins 27 [c2] |
| Uchigatana | 1 | Forest corpse, Soldiers' Rest 52; Brume corpse, Throne Floor 41 (+1) |
| Washing Pole | 1 | Harvest Valley metal chest, The Sun Altar 86 |
| Blade of Old Chaos | 1 | Eleum metal chest, Grand Cathedral 11 |
| Black Iron Katana | 1 | Iron Keep corpse, Merchants' Hallway 17 |
| Hitokiri | 1 | Shulva metal chest, Priestess' Chamber 61 |
| Berserker Blade | 1 | Brume corpse, Throne Floor 50; nest: Smooth & Silky Stone w0.7 |
| Bastard Sword | 1 | Forest corpse, Fallen Fortress Ruins 31; drop: Majula Crestfallen Saulden certain near The Far Fire |
| Flamberge | 1 | shop: Head of Vengarl 4200; shop: Wellager 4200 |
| Claymore | 1 | Bastille corpse, Lower Saltfort 60; Eleum corpse, Lower Residential 118 (+1) |
| Majestic Greatsword | 1 | Eleum metal chest, Outer Wall 75 |
| Drangleic Sword | 1 | Forest metal chest, Soldiers' Rest 33 |
| Bluemoon Greatsword | 1 | drop: Forest Benhart of Jugo certain near Cardinal Tower; drop: Majula Benhart of Jugo certain near Old Residents (+3) |
| Moonlight Greatsword | 1 | Tseldora corpse, Mercenary Campsite 57 |
| Mastodon Greatsword | 1 | Castle metal chest, Central Castle Drangleic 37 |
| Dark Sword | 1 | covenant Pilgrims of Dark rank 1; nest: Petrified Something w1 |
| Mirrah Greatsword | 1 | drop: Aldia Lucatiel of Mirrah certain near Foregarden; drop: Bastille Lucatiel of Mirrah certain near The Tower Apart (+4) |
| Old Mirrah Greatsword | 1 | Harvest Valley metal chest, Central Earthen Peak 30 |
| Black Dragon Greatsword | 1 | drop: Aerie Dragonfang Villard certain near Dragon Shrine Entrance; covenant Dragon Remnants rank 3 |
| Black Knight Greatsword | 1 | Saints metal chest, Grave Entrance 36 |
| Key to the Embedded | 1 | boss: Song Demon; award (+1) |
| Drakeblood Greatsword | 1 | Shulva corpse, Sanctum Interior 24 |
| Greatsword of the Forlorn | 1 | Castle metal chest, Central Castle Drangleic 112; shop: Straid 10000 {Forlorn defeat count (weapon)} (+1) |
| Hand Axe | 1 | Forest corpse, The Crestfallen's Retreat 96; shop: Melentia 700 |
| Battle Axe | 1 | Copse corpse, Cliffside Ravine 87; shop: McDuff 1500 |
| Bandit Axe | 1 | Woods corpse, Shaded Ruins 43 |
| Infantry Axe | 1 | shop: Lenigrast 1000 |
| Gyrm Axe | 1 | Pharros corpse, Ordeal's End 65 |
| Dragonslayer's Crescent Axe | 1 | Woods corpse, Ruined Fork Road 117 |
| Silverblack Sickle | 1 | shop: Wellager 5000 {Velstadt, the Royal Aegis beaten} |
| Crescent Axe | 1 | shop: Targray 2000 |
| Greataxe | 1 | shop: McDuff 6200 |
| Bandit Greataxe | 1 | Amana corpse, Rhoy's Resting Place 55; shop: Magerold 6800 |
| Gyrm Greataxe | 1 | drop: Harvest Valley Gavlan certain near Poison Pool; drop: Wharf Gavlan certain near Moonlight Pub (+2) |
| Black Knight Greataxe | 1 | Harvest Valley metal chest, Lower Earthen Peak 30; Aerie corpse, Aerie 109 (+1) |
| Drakekeeper's Greataxe | 1 | Aerie corpse, Aerie 93 |
| Club | 1 | Majula metal chest, The Far Fire 100; shop: Melentia 800 |
| Mace | 1 | Copse corpse, Undead Hunting Grounds 65; shop: Lenigrast 1200 |
| Morning Star | 1 | Harvest Valley corpse, Central Earthen Peak 78 |
| Reinforced Club | 1 | Brume wooden chest, Upper Floor 8; shop: Gilligan 1600 (+1) |
| Craftsman's Hammer | 1 | Bastille wooden chest, McDuff's Workshop 15 |
| Ornate Flower Club | 1 | shop: Head of Vengarl 1000 |
| Mace of the Insolent | 1 | Shulva metal chest, Sanctum Interior 47 |
| Ladle | 1 | drop: Betwixt Milibeth certain near Dwelling Limbo |
| Handmaid's Ladle | 1 | award Milibeth |
| Blacksmith's Hammer | 1 | Iron Keep corpse, Eygil's Idol 38; drop: Majula Lenigrast 100% of 2 near The Far Fire (+1) |
| Black Dragon Warpick | 1 | Aerie metal chest, Dragon Shrine Entrance 105 |
| Aldia Hammer | 1 | Aldia corpse, Manor Depths 56 |
| Large Club | 1 | Bastille corpse, Straid's Cell 57 |
| Pickaxe | 1 | Harvest Valley corpse, The Sun Altar 77; shop: Chloanne 1000 (+3) |
| Great Club | 1 | nest: Petrified Something w2 |
| Gyrm Great Hammer | 1 | Harvest Valley corpse, The Sun Altar 58 |
| Malformed Skull | 1 | drop: Aldia enemy 3210 certain near Foregarden |
| Dragon Tooth | 1 | Eleum metal chest, Outer Wall 110 |
| Giant Warrior Club | 1 | award |
| Demon's Great Hammer | 1 | Eleum corpse, Inner Wall 206 |
| Archdrake Mace | 1 | Bastille corpse, Straid's Cell 48 |
| Old Knight Hammer | 1 | Castle corpse, Servants' Chamber 46 |
| Drakekeeper's Great Hammer | 1 | Aerie corpse, Aerie 67 |
| Sanctum Mace | 1 | Shulva corpse, Shulva Residents 24; nest: Smooth & Silky Stone w0.7 |
| Spear | 1 | shop: Lenigrast 1400 |
| Winged Spear | 1 | Majula corpse, The Far Fire 87; shop: McDuff 2500 |
| Pike | 1 | Copse metal chest, Undead Refuge 56 |
| Partizan | 1 | Brume corpse, Foyer 31; shop: Lenigrast 3000 (+2) |
| Silverblack Spear | 1 | shop: Wellager 14000 {Velstadt, the Royal Aegis beaten} |
| Heide Spear | 1 | drop: Bastille enemy 3010 certain near Lower Saltfort |
| Pate's Spear | 1 | drop: Forest Mild-mannered Pate certain near Soldiers' Rest; drop: Tseldora Mild-mannered Pate certain near Dollmakers' House (+2) |
| Channeler's Trident | 1 | Tseldora metal chest, Dollmakers' House 14 |
| Heide Lance | 1 | drop: Gutter enemy 3010 certain near Central Gutter |
| Heide Greatlance | 1 | Heide metal chest, The Blue Cathedral 127; Heide metal chest, The Blue Cathedral 127 [c2] |
| Grand Lance | 1 | War Era metal chest, 100,-21,-213 |
| Rampart Golem Lance | 1 | Eleum corpse, Abandoned Dwelling 73 |
| Smelter Hammer | 1 | Brume metal chest, Upper Floor 54 |
| Great Scythe | 1 | Saints wooden chest, Grave Entrance 68 |
| Great Machete | 1 | shop: Magerold 5000 |
| Crescent Sickle | 1 | shop: Titchy Gren 10000; covenant Brotherhood of Blood on joining |
| Scythe of Nahr Alma | 1 | shop: Melentia 8800 {Titchy Gren dead}; shop: Titchy Gren 8800 {Skeleton Lords beaten} (+2) |
| Scythe of the Forlorn | 1 | Woods metal chest, Shaded Ruins 71; shop: Straid 7500 {Forlorn defeat count (weapon)} (+1) |
| Lucerne | 1 | Amana corpse, Crumbled Ruins 101 |
| Glaive | 1 | shop: McDuff 3500; drop: Iron Keep Magerold certain near Merchants' Hallway |
| Halberd | 1 | Forest corpse, Fallen Fortress Ruins 27 |
| Helix Halberd | 1 | Pharros metal chest, Ordeal's End 15 |
| Santier's Spear | 1 | Brume metal chest, Alonne's Quarters 106 |
| Mastodon Halberd | 1 | Castle metal chest, Central Castle Drangleic 37 |
| Blue Knight's Halberd | 1 | shop: Targray 8000; drop: Heide Targray certain near The Blue Cathedral (+1) |
| Black Knight Halberd | 1 | Forest metal chest, Fallen Fortress Ruins 32 |
| Syan's Halberd | 1 | shop: Wellager 5000 |
| Old Knight Pike | 1 | Harvest Valley corpse, The Sun Altar 75 |
| Drakekeeper's Warpick | 1 | Aerie corpse, Aerie 68 |
| Claws | 1 | shop: Gilligan 1200; shop: Gilligan 1500 {Gilligan moved to Majula} |
| Manikin Claws | 1 | Harvest Valley corpse, Central Earthen Peak 28; Harvest Valley corpse, Central Earthen Peak 28 [c2] |
| Work Hook | 1 | shop: Chloanne 3000; drop: Majula Chloanne certain near The Far Fire (+1) |
| Caestus | 1 | shop: Melentia 1000 |
| Bone Fist | 1 | Eleum corpse, Abandoned Dwelling 76; nest: Small Smooth & Silky Stone w0.7 |
| Whip | 1 | Forest corpse, The Crestfallen's Retreat 107; shop: Gilligan 1440 (+1) |
| Notched Whip | 1 | Copse corpse, Undead Refuge 65 |
| Bloodied Whip | 1 | Shulva corpse, Priestess' Chamber 67 |
| Old Whip | 1 | Saints corpse, Grave Entrance 79 |
| Sorcerer's Staff | 1 | Forest corpse, Soldiers' Rest 26; shop: Carhillion 1000 |
| Staff of Amana | 1 | Amana corpse, Rhoy's Resting Place 49 |
| Witchtree Branch | 1 | Amana metal chest, Crumbled Ruins 60 |
| Lizard Staff | 1 | Woods corpse, Shaded Ruins 126 |
| Olenford's Staff | 1 | Crypt metal chest, Undead Ditch 36 |
| Archdrake Staff | 1 | Bastille corpse, Lower Saltfort 53; shop: Felkin 4000 |
| Bat Staff | 1 | Tseldora corpse, Dollmakers' House 16 |
| Bone Staff | 1 | shop: Rosabeth 4500 |
| Staff of Wisdom | 1 | shop: Straid 10000 {after Winter door}; drop: Bastille Straid 100% of 2 near Straid's Cell (+1) |
| Sunset Staff | 1 | drop: Copse Felkin certain near Undead Refuge; award Felkin |
| Pilgrim's Spontoon | 1 | Eleum metal chest, Abandoned Dwelling 85 |
| Azal's Staff | 1 | Eleum corpse, Lower Residential 74 |
| Cleric's Sacred Chime | 1 | Majula corpse, The Far Fire 71; shop: Melentia 1400 (+1) |
| Witchtree Bellvine | 1 | Amana metal chest, Crumbled Ruins 60 |
| Priest's Chime | 1 | Forest metal chest, Fallen Fortress Ruins 33; Eleum corpse, Outer Wall 120 |
| Dragon Chime | 1 | drop: Gutter Grandahl certain near Hidden Chamber; drop: Woods Grandahl certain near Shaded Ruins (+2) |
| Archdrake Chime | 1 | Amana corpse, Crumbled Ruins 95; shop: Felkin 4000 |
| Idol's Chime | 1 | drop: Majula Licia certain near The Far Fire; drop: Heide Licia certain near Lookout Tower (+2) |
| Caitha's Chime | 1 | Tseldora corpse, Dollmakers' House 37 |
| Protective Chime | 1 | Saints corpse, Grave Entrance 17; Saints corpse, Grave Entrance 17 [c2] |
| Disc Chime | 1 | Iron Keep corpse, Belfry Sol 38 |
| Short Bow | 1 | Majula wooden chest, The Far Fire 65; Majula wooden chest, The Far Fire 65 [c2] (+1) |
| Long Bow | 1 | Shulva corpse, Sanctum Walk 61; shop: McDuff 2000 |
| Composite Bow | 1 | War Era corpse, 97,-30,-165; Amana wooden chest, Altar of the Dead 82 (+1) |
| Sea Bow | 1 | Bastille corpse, Exile Holding Cells 75 |
| Bell Keeper Bow | 1 | nest: Small Smooth & Silky Stone w0.7 |
| Hunter's Blackbow | 1 | Eleum metal chest, Outer Wall 107 |
| Alonne Greatbow | 1 | Brume corpse, Alonne's Quarters 8; drop: Iron Keep Alonne Captain certain near Merchants' Hallway [c2] |
| Dragonslayer Greatbow | 1 | Eleum metal chest, Abandoned Dwelling 86 |
| Possessed Armor Greatbow | 1 | Brume corpse, Foyer 110; covenant Brotherhood of Blood rank 2 |
| Twin-headed Greatbow | 1 | Shulva metal chest, Hidden Sanctum Chamber 12 |
| Light Crossbow | 1 | Forest corpse, Soldiers' Rest 62; shop: McDuff 1500 |
| Heavy Crossbow | 1 | shop: McDuff 4000; shop: Ornifex 4000 (+1) |
| Avelyn | 1 | Tseldora corpse, Dollmakers' House 18; nest: Small Smooth & Silky Stone w1 |
| Sanctum Repeating Crossbow | 1 | Shulva corpse, Hidden Sanctum Chamber 30 |
| Murakumo | 1 | Bastille corpse, Servants' Quarters 29; shop: Ornifex 5800 |
| Curved Nil Greatsword | 1 | Eleum metal chest, Inner Wall 42 |
| Zweihander | 1 | Wharf metal chest, Moonlight Pub 48; nest: Small Smooth & Silky Stone w0.7 |
| Greatsword | 1 | Shulva corpse, Sanctum Interior 66; shop: Head of Vengarl 5000 |
| Drakekeeper's Ultra Greatsword | 1 | Aerie corpse, Aerie 141 |
| Black Knight Ultra Greatsword | 1 | Brume metal chest, Foyer 68 |
| Twinblade | 1 | Forest corpse, Fallen Fortress Ruins 45; shop: Ornifex 5000 |
| Red Iron Twinblade | 1 | Brume metal chest, Upper Floor 24 |
| Curved Twinblade | 1 | Bastille metal chest, The Tower Apart 65; covenant Brotherhood of Blood rank 1 |
| Sorcerer's Twinblade | 1 | drop: Eleum enemy 5001 certain near Lower Residential |
| Pyromancy Flame | 1 | Betwixt corpse, Dwelling Limbo 60; shop: Rosabeth 3000 (+2) |
| Dark Pyromancy Flame | 1 | Gutter corpse, Central Gutter 41 |
| Black Flamestone Dagger | 1 | Gutter metal chest, Central Gutter 61; award |
| Yellow Quartz Longsword | 1 | Brume corpse, Iron Passage 39 |
| Bound Hand Axe | 1 | Copse metal chest, Undead Purgatory 25 |
| Homunculus Mace | 1 | Aldia metal chest, Foregarden 99 |
| Transgressor's Staff | 1 | shop: Grandahl 8000 |
| Sword of Moonlight | 1 | Majula metal chest, The Far Fire 66 |
| Ebony Murakumo | 1 | Brume corpse, Alonne's Quarters 53; nest: Petrified Something w2 |
| Fine Iron Katana | 1 | War Era metal chest, 53,-21,-157; nest: Petrified Something w2 |
| Dark Sting | 1 | Bastille corpse, Upper Ramparts 24; nest: Petrified Something w2 |
| Golden Greataxe | 1 | Tseldora corpse, Dollmakers' House 18; nest: Petrified Something w2 |
| Bone Crusher | 1 | Gutter metal chest, Central Gutter 81 |
| Crimson Caestus | 1 | Copse corpse, Undead Purgatory 82; nest: Petrified Something w2 |
| Binoculars | 1 | Majula corpse, The Far Fire 56 |
| Volgen Cutlass | 1 | Woods corpse, Ruined Fork Road 59; shop: Maughlin 2000 {Maughlin spending stage 3} |
| Buckler | 1 | Forest corpse, The Crestfallen's Retreat 73; shop: Maughlin 650 {Maughlin spending stage 3} |
| Benhart's Parma | 1 | shop: Melentia 5000 {Benhart dead}; drop: Forest Benhart of Jugo certain near Cardinal Tower (+4) |
| Small Leather Shield | 1 | Majula corpse, The Far Fire 58 |
| Iron Parma | 1 | shop: Maughlin 1200 |
| Foot Soldier Shield | 1 | Forest wooden chest, The Crestfallen's Retreat 98 |
| Target Shield | 1 | Bastille metal chest, Straid's Cell 38; shop: Maughlin 3200 {Maughlin spending stage 3} |
| Golden Falcon Shield | 1 | Amana corpse, Crumbled Ruins 103 |
| Catarina Pierce Shield | 1 | shop: Maughlin 3000 {Maughlin spending stage 3} |
| Manikin Shield | 1 | Harvest Valley corpse, The Sun Altar 59 |
| Llewellyn Shield | 1 | shop: Wellager 5000 |
| Crimson Parma | 1 | Wharf wooden chest, Moonlight Pub 39 |
| Cleric's Parma | 1 | Heide corpse, Heide Ruins 27; Heide corpse, Heide Ruins 27 [c2] |
| Cleric's Small Shield | 1 | Tseldora corpse, Dollmakers' House 25 |
| Magic Shield | 1 | Crypt metal chest, Crypt Entrance 65 |
| Cursed Bone Shield | 1 | Aldia metal chest, Manor Depths 46 |
| Sanctum Shield | 1 | Shulva metal chest, Priestess' Chamber 16 |
| Varangian Shield | 1 | Bastille corpse, Exile Holding Cells 24; shop: Maughlin 1350 {Maughlin spending stage 3} |
| Bell Shield | 1 | Bastille metal chest, Servants' Quarters 18 |
| Large Leather Shield | 1 | Wharf metal chest, Moonlight Pub 69; shop: Maughlin 1000 {Maughlin spending stage 3} (+1) |
| Blue Wooden Shield | 1 | Forest corpse, Soldiers' Rest 45 |
| Silver Eagle Kite Shield | 1 | Forest corpse, Cardinal Tower 48; Harvest Valley corpse, Poison Pool 86 (+2) |
| Drangleic Shield | 1 | Forest metal chest, Cardinal Tower 56 |
| Lion Clan Shield | 1 | Woods corpse, Shaded Ruins 47 |
| Archdrake Shield | 1 | Bastille corpse, Straid's Cell 48 |
| King's Shield | 1 | Crypt corpse, Undead Ditch 70 |
| Mirrah Shield | 1 | drop: Harvest Valley enemy 3210 certain near Lower Earthen Peak |
| Spirit Tree Shield | 1 | Heide metal chest, The Blue Cathedral 161; covenant Blue Sentinels rank 1 |
| Golden Wing Shield | 1 | Heide corpse, The Blue Cathedral 44 |
| Vessel Shield | 1 | Eleum corpse, Abandoned Dwelling 85 |
| Shield of the Insolent | 1 | Crypt corpse, Crypt Entrance 43 |
| Silverblack Shield | 1 | shop: Wellager 4000 {Velstadt, the Royal Aegis beaten} |
| Grand Spirit Tree Shield | 1 | Bastille metal chest, Upper Ramparts 24 |
| Moon Butterfly Shield | 1 | Shulva metal chest, Sanctum Interior 47 |
| Chaos Shield | 1 | shop: Felkin 7000 |
| Wooden Shield | 1 | Forest corpse, Fallen Fortress Ruins 68; shop: Gilligan 960 (+1) |
| Royal Kite Shield | 1 | shop: Wellager 2400 |
| Red Rust Shield | 1 | shop: Head of Vengarl 4500 {set in Woods script (Vengarl)} |
| Rampart Golem Shield | 1 | Eleum corpse, Abandoned Dwelling 108 |
| Sol Shield | 1 | Iron Keep metal chest, Ironhearth Hall 15 |
| Drakekeeper's Shield | 1 | Aerie corpse, Aerie 93 |
| Porcine Shield | 1 | Copse corpse, Undead Hunting Grounds 32 |
| Twin Dragon Greatshield | 1 | War Era corpse, 145,0,-269; shop: Maughlin 2000 |
| Greatshield of Glory | 1 | Castle metal chest, Servants' Chamber 17 |
| Orma's Greatshield | 1 | Crypt metal chest, Crypt Entrance 71 |
| Reeve's Greatshield | 1 | Crypt metal chest, Crypt Entrance 73 |
| Dragonrider Greatshield | 1 | Castle metal chest, Central Castle Drangleic 111 |
| Crimson Dragonrider Greatshield | 1 | shop: Magerold 12000 {Dragonrider Sentry beaten} |
| Mastodon Greatshield | 1 | Castle metal chest, Central Castle Drangleic 37 |
| Havel's Greatshield | 1 | Eleum metal chest, Outer Wall 109 |
| Gyrm Greatshield | 1 | Gutter corpse, Central Gutter 40 |
| Pate's Shield | 1 | shop: Melentia 5800 {Pate dead}; drop: Forest Mild-mannered Pate certain near Soldiers' Rest (+3) |
| Old Knight Greatshield | 1 | Harvest Valley corpse, The Sun Altar 75 |
| Tower Shield | 1 | shop: Ornifex 8000 {Grand Warlocks beaten} |
| Phoenix Parma | 1 | Iron Keep corpse, Ironhearth Hall 62 |
| Sunlight Parma | 1 | Harvest Valley corpse, The Sun Altar 9 |
| Watchdragon Parma | 1 | shop: Wellager 10000; drop: Heide Dragonfang Villard certain near The Blue Cathedral |
| Blossom Kite Shield | 1 | War Era metal chest, 34,-29,-193 |
| Rebel's Greatshield | 1 | Brume metal chest, Upper Floor 19 |
| Wicked Eye Greatshield | 1 | Iron Keep metal chest, Ironhearth Hall 42 |
| Black Flamestone Parma | 1 | Gutter metal chest, Central Gutter 61; award |
| Yellow Quartz Shield | 1 | Brume corpse, Iron Passage 84 |
| Bound Wooden Shield | 1 | Copse metal chest, Undead Purgatory 25 |
| Homunculus Wooden Shield | 1 | Aldia metal chest, Foregarden 99 |
| Transgressor's Leather Shield | 1 | shop: Grandahl 8000; drop: Aldia enemy 3210 certain near Manor Depths |

- Certain drops from friendly people (Licia, Grandahl, Melentia, Gavlan, Creighton, Pate, Milibeth) cost the person. Leave them for the end of a run. Where a dead person's goods move to Melentia, she sells them.
- Grandahl also **gives** the Dragon Chime and Licia the Idol's Chime (gift lots 1725000, 1769000), so neither needs a kill.

## 11. No source at all (leave off the checklist)

- **Spell:** Yearning Echoes 31360000 (duplicate name).
- **Weapons and shields:** Old Knight Halberd, Malformed Shell, Jaded Castinova, Drakekeeper's Greatshield, the second Majestic Greatsword (1831000) and second Santier's Spear (3251000).
- **Armour:** Black Dragon Helm, Armor, Gauntlets, Leggings.
- **Rings:** God Ring (not even in the Cheat Room), Ring of the Operator (a name without an item), Name-engraved Ring, and some 35 unused lower tiers. **Leaping Dragon Ring: Cheat Room only.**
- **Others:** Weapon and Armor Smithbox, Aldia Key, Dragon Talon, Heavy Iron Key, Darksign, Lacerating Arrow, Dried Fingers, Black Separation Crystal, Soul of the Pale Hound. Soul of a Casual: Cheat Room only.
- WEB: the Great Club's corpse in Brume Tower is missing. DATA agrees: only the nest trade is left (2% per Petrified Something).

## 12. Gestures

All 20 exist and are grouped. 8 from the start; 12 from Saulden, Creighton, Targray, Benhart, Tark, Drummond, Wellager, Agdayne, Gilligan, Vengarl, Straid and the sun altar, as in the base research (section 7 there). Lots present and the giving talk checked. Drummond's needs no change for the new Giant Lord flag.

## 13. Farms

Chances are the base rate without discovery gear. Kills = needed / chance.

| Farm | Chance | Expected kills | Needed for |
|---|---|---|---|
| 5 bell wins | One phantom per visit at best | 5 | **Hidden Weapon** (checklist only, since Master of Sorcery is blocked) |
| Sunlight Medal | 5% Falconers (Tseldora 10, Woods 4); 1% others | 0: 8 lie about | Nothing |
| 5 Awestones | 1% Drakekeepers and Archdrakes; a certain one from Vengarl if hostile (don't); invaders (WEB) | 500 by drops alone | Vanquisher's Seal |
| Rat Tail | 2% rats; 1 from the Crypt Apostle | 350 for 7 | Nothing unique |
| Dragon Scale | 1 to 3% | 0 to 100 | Nothing unique |
| Retainer Staff | 0.2%, 8 there | 500 | Collection |
| Black Dragon Greataxe | 0.5%, 7 there | 200 | Collection |
| Old Knight Greatsword, Shield | 1%, or one Ascetic at The Crestfallen's Retreat (wooden chest) | **Use the Ascetic** | Collection |
| Old Knight Ultra Greatsword | 1%, 2 there | 100 | Collection |
| Bell Keeper Shield | 1%, 8 there | 100 | Collection |
| Charred Loyce Greatsword, Shield | 12% at Grand Cathedral | 8 to 16 | Collection |
| Royal Greatsword 5%, Sanctum Crossbow 5%, Stone Twinblade 5%, Black Dragon Shield 3% | | 20 to 35 each | Collection |

Discovery adds as in the base game (INFERRED, same table layout). The Gold Serpent Ring has one tier. Jester's Cap now lies in Drangleic Castle; the Symbol of Avarice is a certain drop in Eleum Loyce; Watchdragon Parma from Villard in Heide or Wellager, 10,000.

## 14. Conflicts

| Topic | Versions | Used |
|---|---|---|
| Cheat Room place | WEB "Things Betwixt"; DATA Huntsman's Copse map | DATA |
| Cheat Room objects | `data.md` says 10236320 to 10236343; positions show **10236300 to 10236346** | The wider range, now used for every "no source" and "from 1" here: it adds the new sorceries, Ruin Knight Mace, Leaping Dragon Ring |
| Ancient Dragon achievement | Steam text and base guide: from the dragon. DATA: the item | Bastille chest |
| Estus Shards | WEB 5 in the world plus Wellager; DATA the same | 6 |
| Bone Dust in Majula | WEB disputed; DATA a corpse in the Majula map | DATA |
| Curved Nil Greatsword needs New Game Plus 9 (WEB, one user) | DATA: metal chest, Inner Wall, Eleum Loyce, first run | DATA |
| Wellager sells more spells in New Game Plus (WEB) | DATA: none | DATA |

## 15. Unknown, and what was tried

- Whether achievements unlock with the mod loader's network block on. No source; files can't tell.
- Whether owned copies in the item box count for the spell check. Keep every spell on you when the last one of a school is collected.
- Whether someone could light the eighth flame by other means: all event and talk scripts and all tables were searched for 103140 and 100977.
- Generic Awestone drop from invaders: an unlinked 100% lot still exists; no table points to it, as in the base game.
- Exact place of some event awards (Pursuer's extra soul): read the Forest script if the route needs it.
