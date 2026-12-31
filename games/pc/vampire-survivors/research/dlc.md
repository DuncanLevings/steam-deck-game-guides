# DLC unlock chains

Researched 2026-12-30 for the Steam build in `data.md` (all 8 DLC, unmodded, fresh save).

**Marks:** [data] = the game's own tables. [wiki] = vampire.survivors.wiki, read 2026-12-30. [official] = poncle's unlock guide images, read on the wiki 2026-12-30. [inferred] = worked out from those two, not stated by either.

**Tables:** every row's condition and reward is [data] unless marked. They cover all 276 DLC achievements. Conditions that the game leaves blank or stores as codes were joined to weapon, enemy, item and stage names. Display names follow the wiki where the raw table only holds a placeholder. Weapon chains need the evolved weapon to be obtained once; the accessory it needs is under each chain.

## Summary

| DLC | Stages | Fresh-save entry |
|---|---|---|
| Legacy of the Moonspell | Mt.Moonspell | Open from the start [data] |
| Tides of the Foscari | Lake Foscari, Abyss Foscari | Lake open from the start; Abyss after the first seal [data] |
| Emergency Meeting | Polus Replica | Open from the start [data] |
| Operation Guns | Neo Galuga, Hectic Highway | Galuga open from the start; Highway after evolving the C-U-Laser [data] |
| Ode to Castlevania | Ode to Castlevania | Open from the start [data] |
| Emerald Diorama | Emerald Diorama | Locked: buy the Emerald Disk in Moongolow [data + wiki] |
| Ante Chamber | Ante Chamber | Locked: buy the Joker Disk in Moongolow [data + wiki] |
| Legacy of the Bloodmoon | Red Moon Manor | Open from the start [data] |

So two DLCs wait for the base game's Moongolow. The other six can start on the first session. All stages run 30 minutes except Hectic Highway, which runs 20 [data].

**How most chains work.** Open a coffin, survive 15 minutes with that character to keep their weapon, evolve the weapon to unlock the next character, repeat. One run as the newest character can do both the 15-minute step and the evolution [inferred], because the character starts with that weapon. A stage's 25-minute boss, map and 6,000-kill counts can be folded into the same runs if the run is on that stage.

## Legacy of the Moonspell

**Stage: Mt.Moonspell.**

- Coffin (Miang): inside the large temple, far north-east, beside the Stone Mask [wiki].
- Map: north-east of the start [wiki].
- Night Sword: north of the start, at the end of the outer mountain path. Attractorb: the frozen lake to the north-west. Spinach south-east, Pummarola south-west, Candelabrador and Duplicator in the northern cave [wiki]. Taking a stage item draws a Goshadokuro [wiki].
- Hyper boss: Orochimario at 25:00 [data + wiki].

**Order**

1. One run: coffin, map, Night Sword, Orochimario.
2. Miang, Menya, Syuuto, Babi-Onna, McCoy-Oni in that order, one run each at best.
3. Kappa kills (6,000 total): they live on the frozen lake and along the southern river near the Gold Ring [wiki]. This gives Mille Bolle Blu and Gav'Et-Oni; evolving Mille Bolle Blu gives Spiritoso.
4. Spiritoso starts with LunarMight [wiki]. Get all three Lunar weapons to level 6, then unite them for Gekkojin.
5. Gekkojin to level 80 gives Spiritosa. Starting a run as Gekkojin makes the Pearl Magatama available, in the north-west corner of the map [wiki].
6. Miang with the Pearl Magatama: Silver Wind to Festive Winds, then max Torrona's Box for the third form [data].
7. Two 100,000-kill runs, one as Menya and one as Syuuto.

**Evolution needs [data]:** Silver Wind: Pummarola. Four Seasons: Candelabrador. Summon Night: Duplicator. Mirage Robe: Attractorb. Night Sword: Stone Mask. Mille Bolle Blu: Spellbinder. All at max level. Lunar union: all three weapons at max level.

| ID | Condition | Gives |
|---|---|---|
| MOON01_FindCoffin | Open Miang Moonspell's coffin | Miang Moonspell |
| MOON02_Survive15Miang | Play Miang Moonspell, survive 15 min | Silver Wind (weapon) |
| MOON03_EvolveSilverWind | Obtain Festive Winds | Menya Moonspell |
| MOON04_Survive15Menya | Play Menya Moonspell, survive 15 min | Four Seasons (weapon) |
| MOON05_EvolveFourSeasons | Obtain Godai Shuffle | Syuuto Moonspell |
| MOON06_Survive15Syuuto | Play Syuuto Moonspell, survive 15 min | Summon Night (weapon) |
| MOON07_EvolveSummonNight | Obtain Night's Reach | Babi-Onna |
| MOON08_Survive15BabiOnna | Play Babi-Onna, survive 15 min | Mirage Robe (weapon) |
| MOON09_EvolveMirageRobe | Obtain J'Odore | McCoy-Oni |
| MOON10_Survive15McCoy | Play McCoy-Oni, survive 15 min | 108 Bocce (weapon) |
| MOON11_Defeat100kVanya | Play Menya Moonspell, defeat 100000 enemies in one run | Megalo Menya Moonspell |
| MOON12_Defeat100kVadjouel | Play Syuuto Moonspell, defeat 100000 enemies in one run | Megalo Syuuto Moonspell |
| MOON13_Defeat6kWater | Defeat 6000 Kappa | Mille Bolle Blu (weapon); Gav'Et-Oni |
| MOON14_FindNightSword | Have collected Night Sword | Night Sword (weapon) |
| MOON15_EvolveNightSword | Obtain Muramasa | Gold only (50,000 [wiki]) |
| MOON17_EvolveBubbles | Obtain Boo Roo Boolle | Spiritoso |
| MOON19_GetLunarMightToLevel6 | LunarMight to level 6 | LunarMight (weapon) |
| MOON20_GetLunarBightToLevel6 | LunarBight to level 6 | LunarBight (weapon) |
| MOON21_GetLunarSightToLevel6 | LunarSight to level 6 | LunarSight (weapon) |
| MOON22_UniteLunarWeapons | Obtain LunarFlight | Gekkojin |
| MOON23_ReachLevel80WithGekkojin | As Gekkojin, reach level 80 | Spiritosa |
| MOON24_FindPearlMagatama | Obtain Pearl Magatama | Pearl Magatama (weapon) |
| MOON25_EvolveFestiveWinds | As Miang, hold the Pearl Magatama and evolve Festive Winds (max Torrona's Box) | Megalo Miang Moonspell |
| MOON16_DefeatBossRuins | Defeat Orochimario | Hyper Mt.Moonspell |
| MOON18_FindMap_Moonspell | Pick up Mt.Moonspell Map | Mt.Moonspell Map |

## Tides of the Foscari

**Stage: Lake Foscari.**

- Coffin (Eleanor): far north-west [wiki]. Map: north-east [wiki].
- Armor is in the north-east forest maze, Bracer to the north, Crown in the northern hedge maze, Skull O'Maniac to the east [wiki].
- Seal of the Lake: a green crystal. Its exact spot is not in either source.
- Hyper boss: Avatar of Gaea at 25:00 [data + wiki].

**Stage: Abyss Foscari.**

- No coffin and no map relic [data].
- Seal of the Abyss: red crystal; opens the dark section. Seal of the Banished: blue crystal; appears once the red one is gone, and opens the Je-Ne-Viv fight [wiki].
- Prismatic Missile lies to the south-west, Shadow Servant to the west near Je-Ne-Viv once the blue seal is broken [wiki].
- Hyper boss: Je-Ne-Viv. She is a placed fight, not a timed one: she is missing from the minute table [data].

**Order**

1. Lake run: coffin, map, Avatar of Gaea.
2. Eleanor: keep SpellString, level SpellStream and SpellStrike to 6, unite all three. One long run can hold all four steps [inferred].
3. Maruto, then Keitha. Keitha needs an evolved Flash Arrow in Lake Foscari, so evolve it there and break the first seal in the same run.
4. Abyss as Maruto with Legionnaire (red seal), then as Eleanor with SpellStrom (blue seal) and beat Je-Ne-Viv in that run.
5. Luminaire and Genevieve: 15 minutes and an evolution each. Genevieve's 100,000-kill run can include both [inferred].
6. Sammies only appear regularly at two spots in Lake Foscari [wiki]; the stage table also sends swarms of them at minutes 0, 6 and 7 [data]. Rotting Ghouls are Abyss enemies: in the waves at minutes 5, 6 and 13, with swarms at 0, 9, 10 and 23 [data].

**Evolution needs [data], at max level:** Spell union: all three spell weapons. Eskizzibur: Armor. Flash Arrow: Bracer. Prismatic Missile: Crown. Shadow Servant: Skull O'Maniac.

| ID | Condition | Gives |
|---|---|---|
| FOSC01_FindCoffin | Open Eleanor Uziron's coffin | Eleanor Uziron |
| FOSC02_Survive15Eleanor | Play Eleanor Uziron, survive 15 min | SpellString (weapon) |
| FOSC03_GetStreamToLevel6 | SpellStream to level 6 | SpellStream (weapon) |
| FOSC04_GetStrikeToLevel6 | SpellStrike to level 6 | SpellStrike (weapon) |
| FOSC05_UniteSpells | Obtain SpellStrom | Maruto Cuts |
| FOSC06_Survive15Viktor | Play Maruto Cuts, survive 15 min | Eskizzibur (weapon) |
| FOSC07_EvolveEskizzibur | Obtain Legionnaire | Keitha Muort |
| FOSC08_Survive15Keira | Play Keitha Muort, survive 15 min | Flash Arrow (weapon) |
| FOSC09_EvolveFlashArrow | Obtain Millionaire | Gold only (50,000 [wiki]) |
| FOSC10_BreakSeal1 | As Keitha, break the Seal of the Lake with Millionaire [weapon: wiki] | Stage: Abyss Foscari |
| FOSC11_BreakSeal2 | As Maruto, break the Seal of the Abyss with Legionnaire [weapon: wiki] | Luminaire Foscari |
| FOSC12_BreakSeal3 | As Eleanor, break the Seal of the Banished with SpellStrom [weapon: wiki] | Genevieve Gruyère |
| FOSC13_Survive15Luminaire | Play Luminaire Foscari, survive 15 min | Prismatic Missile (weapon) |
| FOSC14_EvolvePrismatic | Obtain Luminaire | Gold only (50,000 [wiki]) |
| FOSC15_Survive15Genevieve | Play Genevieve Gruyère, survive 15 min | Shadow Servant (weapon) |
| FOSC16_EvolveShadow | Obtain Ophion | Gold only (50,000 [wiki]) |
| FOSC17_Defeat100kGenevieve | Play Genevieve Gruyère, defeat 100000 enemies in one run | Je-Ne-Viv |
| FOSC18_Defeat6kFairy | Defeat 6000 Sammy the Caterpillar | Sammy |
| FOSC19_Defeat6kHorror | Defeat 6000 Rotting Ghoul | Party Popper (weapon); Rottin'Ghoul |
| FOSC20_DefeatBossLake | Defeat Avatar of Gaea, in Lake Foscari | Hyper Lake Foscari |
| FOSC21_DefeatBossAbyss | Defeat Je-Ne-Viv, in Abyss Foscari | Hyper Abyss Foscari |
| FOSC22_FindMap_Foscari | Pick up Lake Foscari Map | Lake Foscari Map |

## Emergency Meeting

**Stage: Polus Replica.**

- Coffin (Crewmate Dino): south, just below the snow and east of the lava [wiki]. Map: Admin room, south of the start in the middle of the map [wiki].
- Lifesign Scan: MedBay, north-east [wiki]. This is the only stated source before it is unlocked.
- Each weapon evolves with its own mini crewmate, and these are stage items: Crewmate in the Office, Engineer in Weapons, Ghost in O2, Shapeshifter outside the Laboratory, Guardian in Communications, Impostor in the far south-east ruins, Scientist in the Specimen Room [wiki].
- Hyper boss: Suspicious Eyes at 25:00 [data + wiki].

**Order**

1. One run: coffin, map, Lifesign Scan to level 7 and evolved with the mini Ghost, Suspicious Eyes. This opens Dino and Ghost Lino together.
2. Ghost Lino needs a single kill, which opens Guardian Pina.
3. Dino, Rina, Gino, Mina, Nino in turn.
4. Rina's 100,000 kills can replace her 15-minute run [inferred].
5. Horse: 6,000 kills of the counted enemies build up over these runs.

**Evolution needs [data], at max level:** Report!: mini Crewmate. Sharp Tongue: mini Impostor. Lucky Swipe: mini Engineer. Science Rocks: mini Scientist. Just Vent: mini Shapeshifter. Lifesign Scan: mini Ghost. Clear Debris: mini Guardian.

| ID | Condition | Gives |
|---|---|---|
| CHAL01_FindCoffin | Open Crewmate Dino's coffin | Crewmate Dino |
| CHAL02_Survive15Red | Play Crewmate Dino, survive 15 min | Report! (weapon) |
| CHAL03_EvolveReport | Obtain the Report! evolution | Impostor Rina |
| CHAL04_Survive15Purple | Play Impostor Rina, survive 15 min | Sharp Tongue (weapon) |
| CHAL05_EvolveTongue | Obtain the Sharp Tongue evolution | Engineer Gino |
| CHAL06_Survive15Orange | Play Engineer Gino, survive 15 min | Lucky Swipe (weapon) |
| CHAL07_EvolveSwipe | Obtain the Lucky Swipe evolution | Scientist Mina |
| CHAL08_ReachLv50Pink | Play Scientist Mina, reach level 50 | Science Rocks (weapon) |
| CHAL09_EvolveSamples | Obtain the Science Rocks evolution | Shapeshifter Nino |
| CHAL10_Survive15Green | Play Shapeshifter Nino, survive 15 min | Just Vent (weapon) |
| CHAL11_EvolveVent | Obtain Unjust Ejection | Gold only (50,000 [wiki]) |
| CHAL12_GetMedicalToLevel7 | Lifesign Scan to level 7 | Lifesign Scan (weapon) |
| CHAL13_EvolveMedical | Obtain the Lifesign Scan evolution | Ghost Lino |
| CHAL14_KillOneWithYellow | Play Ghost Lino, defeat 1 enemy | Guardian Pina |
| CHAL15_ReachLv50Blue | Play Guardian Pina, reach level 50 | Clear Debris (weapon) |
| CHAL16_EvolveGarbage | Obtain Clear Asteroids | Gold only (50,000 [wiki]) |
| CHAL17_Defeat6000Cute | Defeat 6000 suspicious enemies [wiki]; data text says Moon Rabbits (see conflicts) | Hats (weapon); Horse |
| CHAL18_Defeat100kPurple | Play Impostor Rina, defeat 100000 enemies in one run | Megalo Impostor Rina |
| CHAL19_DefeatBoss25 | In Polus Replica, defeat Suspicious Eyes | Hyper Polus Replica |
| CHAL20_FindMap | Pick up Polus Replica Map | Polus Replica Map |

## Operation Guns

**Stage: Neo Galuga.**

- Coffin (Bill Rizer): far east, right below the Arcana chest. Map: middle of the third bridge east of the start, just before the city [wiki].
- Each run places 4 Weapon Power-Ups, 7 Grenades, 6 Barriers and 4 Rapid Fires; the numbers are fixed but the places change [wiki].
- Hyper boss: Taka at 25:00 [data + wiki].
- Big Fuzz: from 27:00, step on the red plate at the far top right of the city [wiki; the 27:00 event is also in the data]. It has 70 base HP that scales with level and is immune to freeze and Rosary [data].

**Stage: Hectic Highway.** 20 minutes, scrolling. Coffin (Brad Fang): on the stage, exact spot not given. It does not scroll with the road [wiki]. No map and no Hyper boss: Hyper unlocks with the stage [data].

**Order**

1. Galuga run: coffin, map, Taka at 25:00, then Big Fuzz after 27:00. This opens Bill and Colonel Bahamut.
2. Bill, Lance, Ariana, Lucia. Evolving the C-U-Laser opens Hectic Highway.
3. Highway: Brad's coffin, then Brad, Browny, Sheena.
4. Barriers, Rapid Fires and Grenades count across runs. Pick up every one on Galuga from the first run; they open Probotector, Stanley and Newt.

**Evolution needs [data]:** every gun needs the Weapon Power-Up. Short Gun also needs Bracer, Spread Shot Empty Tome, C-U-Laser Tiragisu, Firearm Candelabrador, Sonic Bloom Armor, Homing Miss Duplicator, Diver Mines Attractorb, Blade Crossbow Clover, Prism Lass Wings, Metal Claw Hollow Heart. The Long Gun needs only the Power-Up. The table sets no max-level requirement for these.

| ID | Condition | Gives |
|---|---|---|
| FB_01_Find__Coffin | Open Bill Rizer's coffin | Bill Rizer |
| FB_02_SurvivLong | Play Bill Rizer, survive 15 min | Long Gun (weapon) |
| FB_03_EvolveLong | Obtain Prototype A | Lance Bean |
| FB_04_SurvivShort | Play Lance Bean, survive 15 min | Short Gun (weapon) |
| FB_05_EvolveShort | Obtain Prototype B | Ariana |
| FB_06_SurvivSpread | Play Ariana, survive 15 min | Spread Shot (weapon) |
| FB_07_EvolveSpread | Obtain Prototype C | Lucia Zero |
| FB_08_SurvivLaser | Play Lucia Zero, survive 15 min | C-U-Laser (weapon) |
| FB_09_EvolveLaser | Obtain the C-U-Laser evolution | Hyper Hectic Highway; Stage: Hectic Highway |
| FB_10_Find__Coffin | Open Brad Fang's coffin | Brad Fang |
| FB_11_SurvivFire | Play Brad Fang, survive 15 min | Firearm (weapon) |
| FB_12_EvolveFire | Obtain Fire L3G5 | Browny |
| FB_13_SurvivSonic | Play Browny, survive 15 min | Sonic Bloom (weapon) |
| FB_14_EvolveSonic | Obtain Wave Beam | Sheena Etranzi |
| FB_15_SurvivCross | Play Sheena Etranzi, survive 15 min | Blade Crossbow (weapon) |
| FB_16_EvolveCross | Obtain BFC2000-AD | Gold only (50,000 [wiki]) |
| FB_17_Find__Barrier | Collect 14 Barrier pickups in total | Probotector |
| FB_18_SurvivPrism | Play Probotector, survive 15 min | Prism Lass (weapon) |
| FB_19_EvolvePrism | Obtain Time Warp | Gold only (50,000 [wiki]) |
| FB_20_Find__Rapid | Collect 21 Rapid Fire pickups in total | Stanley |
| FB_21_SurvivHoming | Play Stanley, survive 15 min | Homing Miss (weapon) |
| FB_22_EvolveHoming | Obtain Multistage Missiles | Gold only (50,000 [wiki]) |
| FB_23_Find__Grenade | Collect 28 Grenade pickups in total (see conflicts) | Newt Plissken |
| FB_24_SurvivMines | Play Newt Plissken, survive 15 min | Diver Mines (weapon) |
| FB_25_EvolveMines | Obtain Atmo-Torpedo | Simondo Belmont |
| FB_26_DefeatSpecial | Defeat Big Fuzz, in Neo Galuga | Colonel Bahamut |
| FB_27_SurvivClaw | Play Colonel Bahamut, survive 15 min | Metal Claw (weapon) |
| FB_28_EvolveClaw | Obtain Big Fuzzy Fist | Gold only (50,000 [wiki]) |
| FB_29_DefeatBoss | Defeat Taka, in Neo Galuga | Hyper Neo Galuga |
| FB_30_Find__Map | Pick up Neo Galuga Map | Neo Galuga Map |

## Ode to Castlevania

**Stage: Ode to Castlevania (Dracula's Castle).** One large map of linked areas. Gate relics open it in order.

| Relic | Drops from | Where | Opens |
|---|---|---|---|
| Stallion Gate | Giant Bat | End of the first hallway | Gallery and Laboratory; Heart Refresh pickups |
| Scorpion Gate | Puppet Master | South-east corner of the Laboratory | Library and stairway; Karma Coins |
| Capra Gate | Paranoia | South-east entrance of the Library | Outer walls and Clock Tower; Mirrors of Truth |
| King's Gate | Abaddon | Top of the Clock Tower | Throne Room; Neutron Bombs |
| Black Disk | Death, as Richter (see conflicts) | Top of the right-most tower | Sewer entrance, new areas, 20 more characters |
| Serpent Gate | Menace | Right side of the Sewer | Ice Cave, Catacombs, east side; the four clockwork weapons |
| Beast Gate | Eligor | Banquet Hall | Beelzebub's door |
| Pile of Secrets | Beelzebub | Far north-west | The secret characters (`secrets.md`) |
| Ebony and Crimson Stones | Legion | Far south-east | Megalo forms |
| Wood Carving Score | Treant | Woods south of the start, after the Pile of Secrets | Master Librarian on every stage |
| Castlevania Map | Not stated | Not stated | Map in the pause menu |

Bosses, places and prerequisites in this table are [wiki]. That gates 1 to 4 enable Heart Refresh, Karma Coin, Mirror of Truth and Neutron Bomb is also [data]. Beelzebub's and Legion's doors need all six gates [wiki].

**Coffins [wiki].** 1 Leon: by the Tiragisu at the drawbridge. 2 Julius: far north-east of the starting area. 3 Dracula: Throne Room, reached as Richter, after the scene there. 4 Reinhardt: lower castle, after the Black Disk [data confirms the Disk].

**Other places [wiki].** Gergoth is under the Library, above the Capra Gate. The Familiar Forge is in the aqueduct, once you hold the Black Disk. Slogra follows Gaibon when you use the same plate again.

**Hyper boss:** Malphas at 25:00 [data + wiki].

**Order**

1. As anyone: Leon's coffin, Giant Bat, Stallion Gate. Collect 7 Heart Refreshes (Sonia).
2. As Leon: 6 minutes for the Alchemy Whip and the Giant Medusa Head (Trevor), in one run.
3. As Trevor: 10 minutes, evolve the Dragon Water Whip (Grant), beat the Doppelganger (Alucard), in one run.
4. As Grant: Gaibon and Slogra (Sypha).
5. As anyone, on the way: Scorpion, Capra and King's Gate; 7 Karma Coins (Hector); 7 Mirrors (Charlotte); Julius's coffin; Malphas.
6. As Julius: Gergoth (Soma) and 20 minutes (Vanitas Whip). As Soma: Abaddon (Yoko).
7. Whip line: Simon comes from the Jet Black Whip, Juste from the Wind Whip, Christopher from the Alucart Sworb. Simon keeps the Wind Whip and Christopher keeps the Jet Black Whip, so Alucard's sword starts the loop: Alucard, Christopher, Simon, Juste.
8. Weapons: Jonathan (Hand Grenade), Eric (Javelin), John (four elemental spells), Shanoa (Iron Ball and Alucard Spear), Richter (Guardian's Targe), then Maria.
9. As Richter: reach the Throne Room, survive the showdown, open Dracula's coffin and take the Black Disk.
10. Black Disk set: 20 more characters. Most come from one evolution each, so a run with six such weapons can open up to six [inferred].
11. Glyph kill counts (1,000 to 8,000 in one run) and the six level-based ones, then the five selectors.
12. Sewer to Beelzebub, then Legion and the Treant. Then `secrets.md`.

**Shared runs.** The survive-time whip unlocks (6 to 20 minutes) share a run with that character's boss or evolution. The eight projectile weapons unlock at rising levels, 1 to 8, so several share one run.

**Evolution needs [data].** Items marked * must be at max level; the table does not require it for the others.

- Whips: Alchemy: Tiragisu. Sonic: Skull O'Maniac. Dragon Water: Attractorb. Wind: Crown. Jet Black: Stone Mask. Vibhuti: Candelabrador. Platinum: Clover. Vanitas: Hollow Heart.
- Projectiles: Curved Knife: Bracer. Shuriken: Empty Tome. Javelin: Spellbinder. Iron Ball: Armor. Discus: Parm Aegis*. Silver Revolver: Karoma's Mana. Hand Grenade: Candelabrador*. Wine Glass: Tiragisu*.
- Spells: Raging Fire: Spinach*. Ice Fang: Spellbinder*. Gale Force: Bracer*. Rock Riot: Stone Mask*. Fulgur: Duplicator*. Keremet Bubbles: Armor*. Refectio: Clover*. Hex: Skull O'Maniac*.
- Weapons: Alucart Sworb: no accessory. Tyrfing: Spinach. Alucard Spear: Wings. Trident: Duplicator*. Mace: Hollow Heart*. Star Flail: Pummarola*. Iron Shield: Parm Aegis. Guardian's Targe: Pummarola.
- Glyphs: Confodere: no accessory, two evolutions. Optical Shot: Karoma's Mana*. Luminatio: Crown*. Umbra: Attractorb*. Globus: Empty Tome*. Sonic Dash: Wings*. The three Custos unite, and so do the three Dominus.

| ID | Condition | Gives |
|---|---|---|
| TP_Leon_FindCoffin1 | Open Leon Belmont's coffin | Leon Belmont |
| TP_Sonia_HeartRefresh | Collect 7 Heart Refresh | Sonia Belmont |
| TP_Trevor_Boss1 | Play Leon Belmont, defeat Giant Medusa Head | Trevor Belmont |
| TP_Sypha_EvoDragonwater | Play Grant Danasty, defeat Gaibon + Slogra in one run | Sypha Belnades |
| TP_Grant_Boss2 | Obtain Hydrostormer Tip | Grant Danasty |
| TP_Alucard_Boss3 | Play Trevor Belmont, defeat Doppelganger | Alucard |
| TP_Hector_KarmaCoins | Collect 7 Karma Coin | Hector |
| TP_Christopher_EvoSworb | Obtain Alucard Swords | Christopher Belmont |
| TP_Simon_EvoLemuria | Obtain Mormegil Tip | Simon Belmont |
| TP_Juste_EvoCurse | Obtain Spirit Tornado Tip | Juste Belmont |
| TP_Julius_FindCoffin2 | Open Julius Belmont's coffin | Julius Belmont |
| TP_Yoko_Boss4 | Play Soma Cruz, defeat Abaddon | Yoko Belnades |
| TP_Soma_Boss5 | Play Julius Belmont, defeat Gergoth | Soma Cruz |
| TP_Jonhathan_EvoRPG | Obtain The RPG | Jonathan Morris |
| TP_Charlotte_Mirrors | Collect 7 Mirror of Truth | Charlotte Aulin |
| TP_John_EvoSpells | Have collected Salamender + Cocytus + Pneuma Tempestas + Gemma Torpor (across runs) | John Morris |
| TP_Eric_EvoJavelin | Obtain Long Inus | Eric Lecarde |
| TP_Shanoa_EvoTwo | Have collected Thunderbolt Spear + Wrecking Ball (across runs) | Shanoa |
| TP_Maria_unlock | Finish a run on any stage as Shanoa and one as Juste | Maria Renard |
| TP_Richter_EvoBeasts | Obtain Sacred Beasts Tower Shield | Richter Belmont |
| TP_Teleport1 | Pick up Stallion Gate | Stallion Gate |
| TP_Teleport2 | Pick up Scorpion Gate | Scorpion Gate |
| TP_Teleport3 | Pick up Capra Gate | Capra Gate |
| TP_Teleport4 | Pick up King's Gate | King's Gate |
| TP_Teleport5 | Pick up Serpent Gate | Serpent Gate |
| TP_Teleport6 | Pick up Beast Gate | Beast Gate |
| TP_Relic_BlackDisk | Pick up Black Disk | Black Disk |
| TP_Relic_CastleMap | Pick up Castlevania Map | Castlevania Map |
| TP_Relic_LibrarianCard | Pick up Wood Carving Score | Wood Carving Score |
| TP_Relic_PileOfSecrets | Pick up Pile of Secrets | Pile of Secrets |
| TP_Relic_EbonyCrimsonStone | Pick up Ebony and Crimson Stones | Ebony and Crimson Stones |
| TP_Hyper_Castle | Defeat Malphas | Hyper Ode to Castlevania |
| TP_Dracula_FindCoffin3 | Open Vlad Tepes Dracula's coffin (needs Black Disk) | Vlad Tepes Dracula |
| TP_Lisa_WineGlass | Obtain Meal Ticket (needs Black Disk) | Lisa Tepes |
| TP_Shaft_Light | Obtain Vol Luminato (needs Black Disk) | Shaft |
| TP_Elizabeth_Dark | Obtain Vol Umbra (needs Black Disk) | Elizabeth Bartley |
| TP_Vincent_Spells | Have collected Keremet Morbus + Tenebris Tonitrus (across runs) (needs Black Disk) | Vincent Dorin |
| TP_Mina_Shield | Obtain Dark Iron Shield (needs Black Disk) | Mina Hakuba |
| TP_Albus_Confodere | Obtain Melio Confodere (needs Black Disk) | Albus |
| TP_Barlowe_Spite | Obtain Acerbatus (needs Black Disk) | Barlowe |
| TP_Isaac_Mace | Obtain Stamazza (needs Black Disk) | Isaac |
| TP_SaintGermain_Chauve | Obtain Gungnir-Souris (needs Black Disk) | Saint Germain |
| TP_Julia_Energy | Obtain Nitesco (needs Black Disk) | Julia Laforeze |
| TP_Sara_AlchemyWhip | Obtain Vampire Killer (needs Black Disk) | Sara Trantoul |
| TP_Rinaldo_Flail | Obtain Moon Rod (needs Black Disk) | Rinaldo Gandolfi |
| TP_Quincy_PlatinumWhip | Obtain Cross Crasher Tip (needs Black Disk) | Quincy Morris |
| TP_Maxim_HolyWhip | Obtain Daybreaker Tip (needs Black Disk) | Maxim Kischine |
| TP_Nathan_SonicWhip | Obtain Crissaegim Tip (needs Black Disk) | Nathan Graves |
| TP_Reinhardt_FindCoffin4 | Open Reinhardt Schneider's coffin (needs Black Disk) | Reinhardt Schneider |
| TP_Henry_Slash | Obtain Rune Sword (needs Black Disk) | Henry |
| TP_Cornell_Gun | Obtain Jewel Gun (needs Black Disk) | Cornell |
| TP_Carrie_Custos | Obtain Trinum Custodem (needs Black Disk) | Carrie Fernandez |
| TP_Weapon_WHIP_1 | Play Leon Belmont, survive 6 min | Alchemy Whip (weapon) |
| TP_Weapon_WHIP_2 | Play Sonia Belmont, survive 8 min | Sonic Whip (weapon) |
| TP_Weapon_WHIP_3 | Play Trevor Belmont, survive 10 min | Dragon Water Whip (weapon) |
| TP_Weapon_WHIP_4 | Play Simon Belmont, survive 12 min | Wind Whip (weapon) |
| TP_Weapon_WHIP_5 | Play Christopher Belmont, survive 14 min | Jet Black Whip (weapon) |
| TP_Weapon_WHIP_6 | Play Juste Belmont, survive 16 min | Vibhuti Whip (weapon) |
| TP_Weapon_WHIP_7 | Play Richter Belmont, survive 18 min | Platinum Whip (weapon) |
| TP_Weapon_WHIP_8 | Play Julius Belmont, survive 20 min | Vanitas Whip (weapon) |
| TP_Weapon_PROJECTILE_1 | Curved Knife to level 1 | Curved Knife (weapon) |
| TP_Weapon_PROJECTILE_2 | Shuriken to level 2 | Shuriken (weapon) |
| TP_Weapon_PROJECTILE_3 | Javelin to level 3 | Javelin (weapon) |
| TP_Weapon_PROJECTILE_4 | Iron Ball to level 4 | Iron Ball (weapon) |
| TP_Weapon_PROJECTILE_5 | Discus to level 5 | Discus (weapon) |
| TP_Weapon_PROJECTILE_6 | Silver Revolver to level 6 | Silver Revolver (weapon) |
| TP_Weapon_PROJECTILE_7 | HandGrenade to level 7 | HandGrenade (weapon) |
| TP_Weapon_PROJECTILE_8 | Wine Glass to level 8 | Wine Glass (weapon) |
| TP_Weapon_SPELL_1 | Obtain Salamender | Raging Fire (weapon) |
| TP_Weapon_SPELL_2 | Obtain Cocytus | Ice Fang (weapon) |
| TP_Weapon_SPELL_3 | Obtain Pneuma Tempestas | Gale Force (weapon) |
| TP_Weapon_SPELL_4 | Obtain Gemma Torpor | Rock Riot (weapon) |
| TP_Weapon_SPELL_5 | Obtain Tenebris Tonitrus | Fulgur (weapon) |
| TP_Weapon_SPELL_6 | Obtain Keremet Morbus | Keremet Bubbles (weapon) |
| TP_Weapon_SPELL_7 | Obtain Sanctuary | Refectio (weapon) |
| TP_Weapon_SPELL_8 | Obtain Nightmare | Hex (weapon) |
| TP_Weapon_WEAPON_1 | Deal 10,000 total damage with it [wiki] | Alucart Sworb (weapon) |
| TP_Weapon_WEAPON_2 | Deal 20,000 total damage with it [wiki] | Tyrfing (weapon) |
| TP_Weapon_WEAPON_3 | Deal 30,000 total damage with it [wiki] | Alucard Spear (weapon) |
| TP_Weapon_WEAPON_4 | Deal 40,000 total damage with it [wiki] | Trident (weapon) |
| TP_Weapon_WEAPON_5 | Deal 50,000 total damage with it [wiki] | Mace (weapon) |
| TP_Weapon_WEAPON_6 | Deal 60,000 total damage with it [wiki] | Star Flail (weapon) |
| TP_Weapon_WEAPON_7 | Deal 70,000 total damage with it [wiki] | Iron Shield (weapon) |
| TP_Weapon_WEAPON_8 | Deal 80,000 total damage with it [wiki] | Guardian's Targe (weapon) |
| TP_Weapon_GLYPH_1 | Play Shanoa, defeat 1000 enemies in one run | Confodere (weapon) |
| TP_Weapon_GLYPH_2 | Play Albus, defeat 2000 enemies in one run | Optical Shot (weapon) |
| TP_Weapon_GLYPH_3 | Play Lisa Tepes, defeat 3000 enemies in one run | Luminatio (weapon) |
| TP_Weapon_GLYPH_4 | Play Shaft, defeat 4000 enemies in one run | Umbra (weapon) |
| TP_Weapon_GLYPH_5 | Play Saint Germain, defeat 5000 enemies in one run | Globus (weapon) |
| TP_Weapon_GLYPH_6 | Play Nathan Graves, defeat 6000 enemies in one run | Sonic Dash (weapon) |
| TP_Weapon_GLYPH_7 | Dextro Custos to level 6 | Dextro Custos (weapon) |
| TP_Weapon_GLYPH_8 | Sinestro Custos to level 6 | Sinestro Custos (weapon) |
| TP_Weapon_GLYPH_9 | Play Cornell, defeat 7000 enemies in one run | Centralis Custos (weapon) |
| TP_Weapon_GLYPH_10 | Dominus Anger to level 6 | Dominus Anger (weapon) |
| TP_Weapon_GLYPH_11 | Dominus Hatred to level 6 | Dominus Hatred (weapon) |
| TP_Weapon_GLYPH_12 | Play Barlowe, defeat 8000 enemies in one run | Dominus Agony (weapon) |
| TP_Selector_FamiliarForge | Pick up a Familiar Forge | Familiar Forge (weapon) |
| TP_Selector_MorningStar | Unlock the 8 magic whips | Morning Star (weapon); 13 skins: Leon Belmont, Sonia Belmont, Trevor Belmont and 10 more |
| TP_Selector_SpectralSword | Unlock the 8 magic weapons | Spectral Sword (weapon); 8 skins: Jonathan Morris, Jonathan & Charlotte, Reinhardt Schneider and 5 more |
| TP_Selector_Spellbook | Unlock the 8 spells | Belnades Spellbook (weapon); 15 skins: Charlotte Aulin, Charlotte & Jonathan, Sypha Belnades and 11 more |
| TP_Selector_Diabologue | Unlock the 12 glyphs | Ebony Diabologue (weapon); 9 skins: Isaac, Elizabeth Bartley, Shaft and 6 more |
| TP_Selector_CoatOfArms | Unlock the 16 vampire killing tools | Coat of Arms (weapon); 11 skins: Jonathan Morris, Jonathan & Charlotte, Reinhardt Schneider and 8 more |
| TP_Selector_Candybox | Unlock all five of the selectors above; wiki adds that each must also be used [wiki] | 3 skins: Soma Cruz, Shanoa, Alucard |
| CompleteAdv_OdeToCastlevania | Finish the Ode to Castlevania adventure once | 1 skin: Soma Cruz |

## Emerald Diorama

**Entry.** Buy the Emerald Disk from Xanthia, the merchant in Moongolow, for 50,000 gold [wiki]. The data lists the Disk both in her stock and among Moongolow's relics. Moongolow itself is a base-game unlock.

**Stage: Emerald Diorama.** A hub (The Junction) with portals to six worlds. On a first visit only one portal is open and a line of light leads to it. A world's exit shuts when its boss spawns and reopens when it dies [wiki].

| World | Place (Inverse) | Boss | Boss drop | Coffin |
|---|---|---|---|---|
| Miyako City | North (south) | Divine Wood Spirit | Pummarola | Tsunanori |
| Yomi | North-west (south-east) | Specter of Iwanaga-hime | Bullova | |
| Witchdom Pulchra | North-east (south-west) | Earth Dragon | Glaive | |
| Avalon | South-west (north-east) | Iron Maiden | Khukuri | |
| Grelon | South-east (north-west) | Malevolent Door Spirit | Flamberge | |
| Providence | South (north) | Living Anguish | Skull O'Maniac | Siugnas |
| The Junction | Centre | Psychic Ogre | Emerald Rapture | |

All of this table is [wiki]. The Inverse places apply only with Visually Invert Stages on. The Ogre is reached by flying or clipping out of bounds [wiki]. The stage has no map relic [data].

**World order [official].** Beating a world's boss opens the next: Miyako City, Witchdom Pulchra, Grelon, Avalon, Yomi, Providence. Siugnas comes after Living Anguish in Providence.

**Glimmer.** Techs are learned by using the DLC's weapons; the chance follows Luck [wiki].

**Hyper boss:** the 25:00 boss is the Cursed Monarch [data stage table + wiki]. See conflicts.

**Order**

1. First run: Tsunanori's coffin in Miyako City, then Siugnas's in Providence. Beat the bosses that drop Glaive, Flamberge, Khukuri and Bullova: fully evolving each one is its own unlock.
2. Tsunanori (Fleuret, then Splashers), Bonnie (Punch, then Kick), Formina (Machine Gun, then Eagle Gun), Diva No. 5 (Super Missile, then Twin Dragon), Ameya (Spirit Rings). For the first four, the first weapon's full evolution opens the skin that uses the second, and the second weapon opens the next character.
3. Siugnas: Town Sword, then Sanguine Star, which gives the Intuition selector.
4. Inverse runs, one named character per boss. They cannot share a run, except the Divine Wood Spirit, which any character can beat.
5. Diva No. 5: all six bosses in one normal run, then all six in one Inverse run. The Inverse run also covers Mr. S.

**Evolution needs [data].** Fleuret, Town Sword, Punch, Machine Gun, Super Missile, Glaive and Flamberge evolve twice with no accessory. Spirit Rings evolve once with none. Splashers and Kick: Spellbinder (the Kick's first record names Pummarola instead, see conflicts). Eagle Gun: Spinach. Twin Dragon: Karoma's Mana. Khukuri: Parm Aegis. Bullova: Skull O'Maniac. Sanguine Star: Stone Mask. Emerald Rapture: Crown.

| ID | Condition | Gives |
|---|---|---|
| EME_FindEmeraldDisk | Pick up Emerald Disk | Stage: Emerald Diorama; Emerald Disk |
| EME_FindCoffin1 | Open Tsunanori Mido's coffin | Tsunanori Mido |
| EME_GetRapierToLV6 | Fleuret to level 6 | Fleuret (weapon) |
| EME_AllAttacksRapier | Obtain Espada Ropera | 3 skins: Tsunanori Mido |
| EME_GetDualSwordsToLV6 | Splashers to level 6 | Splashers (weapon) |
| EME_AllAttacksDualSwords | Obtain Pursuant Blades | Bonnie Blair |
| EME_GetPunchToLV6 | Punch to level 6 | Punch (weapon) |
| EME_AllAttacksPunch | Obtain Gilded Hand | 3 skins: Bonnie Blair |
| EME_GetKickToLV6 | Kick to level 6 | Kick (weapon) |
| EME_AllAttacksKick | Obtain Triangle Kick | Formina Franklyn |
| EME_GetCannonToLV6 | Saber Machine Gun to level 6 | Saber Machine Gun (weapon) |
| EME_AllAttacksCannon | Obtain Divergence | 3 skins: Formina Franklyn |
| EME_GetPistolToLV6 | Eagle Gun to level 6 | Eagle Gun (weapon) |
| EME_AllAttacksPistol | Obtain Pendragon | Diva No. 5 |
| EME_GetMechToLV6 | Super Missile to level 6 | Super Missile (weapon) |
| EME_AllAttacksMech | Hyperion Bazooka to level 1 | 1 skin: Diva No. 5 |
| EME_GetKatanaToLV6 | Twin Dragon to level 6 | Twin Dragon (weapon) |
| EME_AllAttacksKatana | Obtain Gekkabijin | Ameya Aisling |
| EME_GetSpiritRingToLV6 | Spirit Rings to level 6 | Spirit Rings (weapon) |
| EME_EvolveMagic | Obtain Rings of Calamity | 1 skin: Ameya Aisling |
| EME_AllAttacksSpear | Obtain Lohengrin | Glaive (weapon) |
| EME_AllAttacksGreatSword | Obtain Galatyn | Flamberge (weapon) |
| EME_AllAttacksKnife | Obtain Jetstream | Khukuri (weapon) |
| EME_AllAttacksAxe | Obtain Bilqis | Bullova (weapon) |
| EME_FindCoffin2 | Open Siugnas's coffin | Siugnas |
| EME_GetLongSwordToLV6 | Town Sword to level 6 | Town Sword (weapon) |
| EME_AllAttacksLongSword | Obtain Dayblade | 1 skin: Siugnas |
| EME_GetBloodToLV6 | Sanguine Star to level 6 | Sanguine Star (weapon) |
| EME_AllAttacksBlood | Obtain Blood Chalice | Inspiration (weapon) |
| EME_DefeatBoss1Inverse | Defeat Divine Wood Spirit, with Inverse on | Kugutsu |
| EME_DefeatBoss2Inverse | Play Tsunanori Mido, defeat Earth Dragon, with Inverse on | Lita Caryx |
| EME_DefeatBoss3Inverse | Play Bonnie Blair, defeat Malevolent Door Spirit (Final Emperor form), with Inverse on | Final Emperor |
| EME_DefeatBoss4Inverse | Play Ameya Aisling, defeat Iron Maiden, with Inverse on | Macha Alter Ego |
| EME_DefeatBoss5Inverse | Play Siugnas, defeat Specter of Iwanaga-hime, with Inverse on | Dolores |
| EME_DefeatBoss6Inverse | Play Diva No. 5, defeat Living Anguish, with Inverse on | Mr. S |
| EME_MechSkinM | As Diva No. 5 in the Retro Pod skin, glimmer 7 techs | 1 skin: Diva No. 5 |
| EME_MechSkinT | As Diva No. 5 in the Virginia skin, glimmer 11 techs | 1 skin: Diva No. 5 |
| EME_MechDefeatAllBosses | Play Diva No. 5, defeat Divine Wood Spirit + Earth Dragon + Malevolent Door Spirit (Final Emperor form) + Specter of Iwanaga-hime + Iron Maiden + Living Anguish in one run | 1 skin: Diva No. 5 |
| EME_MechDefeatAllBossesInverse | Play Diva No. 5, defeat Divine Wood Spirit + Earth Dragon + Malevolent Door Spirit (Final Emperor form) + Specter of Iwanaga-hime + Iron Maiden + Living Anguish in one run, with Inverse on | 1 skin: Diva No. 5 |
| EME_EvolveSecretWeapon | Obtain Emerald Wave | Emerald Rapture (weapon) |
| EME_DefeatBoss25m | Defeat EME_BOSS_OGRE (see conflicts) | Hyper Emerald Diorama |

## Ante Chamber

**Entry.** Buy the Joker Disk from Xanthia in Moongolow for 50,000 gold [wiki]. Data places it as it does the Emerald Disk.

**Stage: Ante Chamber.** Coffin (Jimbo): about 4 tilesets north-east of the start [wiki]. Outer Saboteur, the accessory every weapon here evolves with, lies directly below the start [wiki; evolution need is data, at max level]. No map relic [data]. Hyper boss: Crimson Heart at 25:00 [data + wiki].

**Order.** One run can take the coffin and the Crimson Heart. Then one run each, or two weapons per run, for Infernolatro (Canio), Fibonacci Spritz (Chicot), Gros Michel (Perkeo) and Celestial Booster (gold only, 77,777 per the wiki).

| ID | Condition | Gives |
|---|---|---|
| LEM_FindJokerDisc | Pick up Joker Disk | Stage: Ante Chamber; Joker Disk |
| LEM_FindCoffin1 | Open Jimbo's coffin | Jimbo |
| LEM_GetInfernolatroToLevel6 | Infernolatro to level 6 | Infernolatro (weapon) |
| LEM_EvolveInfernolatro | Obtain NaneInferno | Canio |
| LEM_GetFibonacciToLevel6 | Fibonacci Spritz to level 6 | Fibonacci Spritz (weapon) |
| LEM_EvolveFibonacci | Obtain Royal Flush | Chicot |
| LEM_GetGrosMichelToLevel6 | Gros Michel to level 6 | Gros Michel (weapon) |
| LEM_EvolveGrosMichel | Obtain Cavendish | Perkeo |
| LEM_GetRichRocketToLevel6 | Celestial Booster to level 6 | Celestial Booster (weapon) |
| LEM_EvolveRichRocket | Obtain Negative Space | Gold only (77,777 [wiki]) |
| LEM_DefeatBoss | Defeat Crimson Heart, in Ante Chamber | Hyper Ante Chamber |

## Legacy of the Bloodmoon

**Stage: Red Moon Manor.**

- Coffin (Malice): south-west of Descent Into Misery, before the maze. Map: north-east of the start, past the first doorway [wiki].
- Ashtart appears when you enter the manor. Sargon is called by a button on the north side, above Descent Into Misery. Congregation appears when you enter the maze [wiki].
- Baal'Thasar: take the pentagram in the middle of the maze, cross the area it leads to and use the teleporter at the far end. Beating him ends the stage [wiki], so do everything else first.
- Kujata statue: the graveyard, bottom left. Break it with 108 Bocce or 108 Responsive Prayers; the union of the two does not count [wiki]. A 108 Bocce pickup is north-west of the start if you own Moonspell [wiki].
- Jaman Jatos gather in the north-east alcove of the maze, above the northern Pummarola [wiki].
- Golden Eggs and Survarots are off until all four bosses are down [wiki].
- Hyper boss: Batti Lei at 25:00 [data + wiki].

**Order**

1. One run: coffin, map, Descent Into Misery to level 9 (Nameless Fool), Batti Lei at 25:00.
2. Malice, Calogero, Ashtart, Sargon in turn.
3. As Sargon: FireBall and FireWall to level 6.
4. Nameless Fool: die 7 times in total. Revivals may count, not confirmed. This opens Congregation.
5. Screams from the Void: level 7, then evolve it for the Velvet Dodecahedron. Its source before the unlock is not stated.
6. Sargon with the Dodecahedron and all three fire weapons united: Megalo Sargon.
7. A four-boss run ending at Baal'Thasar: Nameless Saint and Baal'Thasar together.
8. Baal'Thasar: 15 minutes, then the Dodecahedron and Damnation for Baal'Thamut.

**Evolution needs [data], at max level:** Scarlet Needle: Pummarola. Ashella: Duplicator. Incineration: Candelabrador. Screams from the Void: Attractorb. Blacken Firmament: Torrona's Box. Fire union: all three fire weapons. Descent Into Misery unites with Kyra-Stones, and 108 Bocce with 108 Responsive Prayers; no achievement needs either union.

| ID | Condition | Gives |
|---|---|---|
| BMN01_FindCoffinMalice | Open Malice Bloodmoon's coffin | Malice Bloodmoon |
| BMN02_Survive15Malice | Play Malice Bloodmoon, survive 15 min | Scarlet Needle (weapon) |
| BMN03_EvolveScarletNeedle | Obtain the Scarlet Needle evolution | Calogero Bloodmoon |
| BMN04_Survive15Calogero | Play Calogero Bloodmoon, survive 15 min | Ashella (weapon) |
| BMN05_EvolveAshella | Obtain the Ashella evolution | Ashtart |
| BMN06_Survive15Ashtart | Play Ashtart, survive 15 min | Incineration (weapon) |
| BMN07_EvolveIncineration | Obtain the Incineration evolution | Sargon |
| BMN10_Survive15Sargon | Play Sargon, survive 15 min | FireFall (weapon) |
| BMN11_GetFireBallToLevel6 | FireBall to level 6 | FireBall (weapon) |
| BMN12_GetFireWallToLevel6 | FireWall to level 6 | FireWall (weapon) |
| BMN13_UniteFire | As Sargon, obtain Velvet Dodecahedron + FireStall | Megalo Sargon |
| BMN14_GetMiseryToLevel9 | Descent Into Misery to level 9 | Descent Into Misery (weapon); Nameless Fool |
| BMN15_Die7TimesWithFool | Die 7 times in total as Nameless Fool | Congregation |
| BMN16_GetScreamsToLevel7 | Screams from the Void to level 7 | Screams from the Void (weapon) |
| BMN17_EvolveScreamsOfTheVoi | Obtain the Screams from the Void evolution | Velvet Dodecahedron (weapon) |
| BMN18_Defeat6000Witches | Defeat 6000 Jaman Jato (all four ordinary variants) | 108 Responsive Prayers (weapon); Jaman Jato |
| BMN19_DefeatAllBosses | Defeat Ashtart, Sargon, Congregation and Baal'Thasar in one run | Nameless Saint |
| BMN20_BreakStatue | Break the Kujata statue with 108 Bocce or 108 Responsive Prayers | In' Kujata |
| BMN21_DefeatBaal | Defeat Baal'Thasar | Baal'Thasar |
| BMN22_Survive15BaalThasar | Play Baal'Thasar, survive 15 min | Blacken Firmament (weapon) |
| BMN23_EvolveBlackenFirmam | As Baal'Thasar, obtain Velvet Dodecahedron + Damnation | Baal'Thamut |
| BMN24_25MinuteBoss | Defeat Batti Lei | Hyper Red Moon Manor |
| BMN25_FindMap_Bloodmoon | Pick up Red Moon Manor Map | Red Moon Manor Map |

## Conflicts

1. **Counts in Operation Guns: settled.** The raw text says 7, 14 and 21; the checks and the official unlock guide [official] both say 14 Barriers, 21 Rapid Fires and 28 Grenades, in either stage. The wiki text has 21 Grenades, which is wrong.
2. **Counts in Castlevania: settled.** Text says 14, 21 and 28; the check, the wiki and the official guide [official] say 7 Heart Refreshes, 7 Karma Coins and 7 Mirrors.
3. **Grant and Sypha.** Their raw texts and ids are swapped against the checks. The checks and the wiki agree: evolve the Dragon Water Whip for Grant; beat Gaibon and Slogra as Grant for Sypha.
4. **Soma and Yoko.** Raw text names Blackmore and Paranoia; the checks are Gergoth and Abaddon. The wiki matches the checks.
5. **Mina and Pina.** Raw text says 15 minutes; the check and the wiki say level 50.
6. **Horse.** Raw text says 6,000 Moon Rabbits and the row has no stored condition. The wiki says Pinthot & Coldellini, Space Apparition and Suspicio.
7. **Hyper Emerald Diorama: use the Cursed Monarch.** The official guide [official] and the wiki say to beat the Cursed Monarch after 25:00. The stored check names `EME_BOSS_OGRE`, which the stage table sends at 21:00, so if Hyper does not open, beat that one too.
8. **Final Emperor.** The stored check names Bonnie only; the official guide [official] and the wiki allow Bonnie or Formina. Bonnie satisfies all three.
9. **Black Disk.** One wiki page says Death drops it after Dracula is unlocked. Another says you survive the Throne Room as Richter. The stored check is only that you pick it up. Dracula's own check needs both his coffin and the Disk [data], so take both in that run.
10. **Selectors.** Data text says unlock each weapon group; the wiki says evolve every line. No condition is stored.
11. **Kick.** Its first record lists Pummarola as the partner; the evolved record requires Spellbinder.
12. **Pearl Magatama.** The check is to obtain it. The wiki adds that it only appears after a run as Gekkojin.
13. **Abyss Foscari.** One wiki line calls it Adventure only. The stage table and the wiki's own unlock text treat it as a normal stage.

## Settled on 2026-12-30

- Evolved Summon Night: the weapon table's name is Night's Reach, G02 calls it Echo Night. The guide shows both.

- Seal of the Lake: north-east; the Academy Badge appears there after it breaks [wiki: Lake Foscari].
- SpellStream and SpellStrike appear under Eleanor at levels 10 and 20 [data + wiki].
- LunarSight and LunarBight appear for Spiritoso on overhealing [wiki], or every 10 levels [raw text].

## Not confirmed

- Exact spots: Brad's coffin, the Castlevania Map, the Giant Medusa Head, the Doppelganger, and Gaibon's plate.
- How FireBall, FireWall and Screams from the Void first reach a run before they are unlocked.
- Whether revivals count toward the Nameless Fool's 7 deaths.
- The 8 magic-weapon damage totals come from the wiki alone; the data row has no condition.
- The official guide images for Bloodmoon, Operation Guns and Castlevania are icon charts. Their order was compared by eye, not icon by icon; the numbers above were readable.

## Corrections from writing part 6 (2026-12-30)

- Kick's partner is Pummarola, not Spellbinder.
- Bullova evolves into the item called Falconwind in the game; the unlock text says Bilqis.
- Emerald Diorama evolutions also need the weapon's tech learned.
- Nameless Saint's coffin in the Bloodmoon adventure: the condition table says chapter 2, the game text chapter 3.
- The hidden Ogre is south of The Junction (north if the map is flipped) [Steam players]. Only flying looks reach it.
