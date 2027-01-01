# Endgame: achievements, collections, cycles and farms (The Convergence 2.2.1)

Written 2026-12-31 for mod version 2.2.1 on PC with both DLCs. Marks: **DATA** = decoded from the installed mod files or the game program; **WEB** = page named; **INFERRED** = reasoning. Unmarked prices, places and chances are DATA. Look anything up with `source-notes/tools/avail.mjs item "<name>"` and `shops.mjs`. "Unmodded" = `games/pc/dark-souls-iii/research/endgame.md`. Area access is in `stages.md`, quests in `missables.md`.

## 1. What shapes the route

1. **36 of the 43 achievements can still be earned as far as the files show; 7 can't**: Rings, Sorceries, Pyromancies, Miracles, Expression, Oceiros, and therefore The Dark Soul (section 2). So 100% has to mean "36 achievements plus everything this mod can give".
2. **Bosses can be fought again in the same playthrough.** Statues in the Kindled Coliseum (Firelink) resurrect 26 bosses, and their soul rewards have no "already given" mark. By the files each rematch pays the soul again, so boss-soul trades don't need extra playthroughs (section 4).
3. **Three playthroughs, the third only partial** (section 5): two rings exist only from NG+, one weapon only from NG+2.
4. **A new way to the Usurpation ending**: beat Soul of Cinder while carrying the Fragment of the Abyss, then use "Embrace the Darkness" in the Kiln. No quest needed.
5. **Covenant materials are the long farm**: 1,085 for every trade-only spell, ring and weapon, about 508 of them left to farm after two playthroughs' pickups (section 6).
6. Nothing on this page needs online play.

## 2. The 43 achievements

### How the lists are checked (DATA, game program)

The program holds no fixed list of rings or spells. It builds the list while running: every ring row with a trophy group set (ring table byte 0x47) and every goods row with one (goods table word 0x32), read **in ID order and cut off after the first 128 rows**. The achievement comes only when every listed row of its group has been owned. The mod's own tables therefore set the requirement, blank rows included. The same reading applied to the unmodded tables gives 107 rings and 34, 26 and 35 spells, all obtainable, which matches the ordinary game. This answers data.md's open question (group column or count): it is the group column.

### Impossible (7)

| Achievement | Proof |
|---|---|
| Master of Rings | 157 rows flagged, the first 128 count, **71 of those have no source**: blank placeholder rows and removed +1, +2 and +3 rings. DATA |
| Master of Sorceries | 36 required. No source for **Great Farron Dart, Soul Geyser, Hidden Weapon** |
| Master of Pyromancies | 43 required (of 48 flagged). No source for **Firestorm** |
| Master of Miracles | 49 required (of 54 flagged). No source for **Dead Again** and one blank row (3843000) |
| Master of Expression | Check unchanged (event common/6099, 26 gestures). **Prayer, Rejoice, Quiet Resolve and Sleep** are given only by dialogue files whose characters aren't placed in this mod. **Curl Up** needs Loretta's Bone, which has no source (found in `missables.md`) |
| Oceiros, the Consumed King | Waits for flag 13010830, which nothing sets. The Consumed King fought in his place sets 13000830 |
| The Dark Soul | Needs all the others |

"No source" was tested against treasure, enemy drops, scripts, dialogue, shops, trades and starting classes. A leftover Great Farron Dart lot (3100265) exists with nothing placed to pick up.

### Possible (36)

The boss award event (common/250) is unchanged; only the boss standing behind some flags differs. **Names on the pop-up won't match the boss.**

| Achievement | What earns it here |
|---|---|
| Enkindle; Embrace the Flame | Unchanged: light a bonfire; become a Host of Embers |
| Iudex Gundyr | **Watchdog of Firelink**, Cemetery |
| Vordt of the Boreal Valley | Vordt |
| Curse-rotted Greatwood | **Archdruid Caimar**, Undead Settlement |
| Crystal Sage | Crystal Sage |
| Deacons of the Deep | Deacons |
| High Lord Wolnir; Old Demon King | Same bosses |
| Pontiff Sulyvahn; Dancer | Same bosses |
| Dragonslayer Armour | **Beheaded Knight**, upper Lothric Castle |
| Champion Gundyr | **Lilianne, Martyr of Londor** (with the Vessel of Kaathe), Untended Graves |
| Ancient Wyvern | **Dragonslayer Armour**, Archdragon Peak |
| The Nameless King | King of the Storm, then **Faraam, First Born** |
| Abyss Watchers; Yhorm; Aldrich; Lothric | Same Lords |
| Untended Graves; Archdragon Peak | Enter the area; award event unchanged and its trigger areas still exist. The Undead Settlement now has a "Travel to Archdragon Peak" warp (event 20008200, entity 3100015) |
| Covenant: Warrior of Sunlight | Own the item: ground, Farron Keep Perimeter (103 m), or an Altar of Sunlight |
| Covenant: Way of Blue | Its item number is now **Assassin's Brotherhood**: ground, Dilapidated Bridge (24 m), checked on the next load. Emma's Way of Blue badge also sets the flag |
| Covenant: Blue Sentinels | Now **Followers of Flame**: Cornyx's shop, or start as Pyromancer or Izalith Legionnaire |
| Covenant: Blade of the Darkmoon | Now **Darkmoon Faithful**: Yorshka |
| Covenant: Rosaria's Fingers | Rosaria |
| Covenant: Mound-makers | Ground, Farron Keep Perimeter (36 m), or the scripted meeting in the Undead Settlement |
| Covenant: Watchdogs of Farron | Old Wolf |
| Covenant: Aldrich Faithful | Ground, Cathedral (Upper Cathedral 16 m; Sacrificial Chamber 15 m, chest), or McDonnell |
| Supreme Weapon Reinforcement | Take one weapon to **+10**. An ordinary weapon needs one Titanite Slab. Items that stop at +5 don't count |
| Master of Infusion | Infuse with all **15** types at Andre: Heavy, Sharp, Refined, Air, Crystal, Light, Chaos, Lightning, Essence, Dark, Luck, Raw, Stone, Divine, Grave. Every gem has a source, and the four coals are sold by the Handmaid (1,000 each) from the start |
| Ultimate Bonfire; Ultimate Estus | Same dialogue thresholds as unmodded. 12 Undead Bone Shards and 12 Estus Shards here, against 10 and 11 unmodded, so there is a spare or two |
| To Link the First Flame; The End of Fire | Kiln events identical to unmodded. The End of Fire needs the Eyes of a Fire Keeper (ground, Untended Shrine 25 m) given to the Fire Keeper |
| The Usurpation of Fire | New event 14105815: carry the **Fragment of the Abyss** when Soul of Cinder dies, then "Embrace the Darkness". It takes the item. The old Anri and Yuria route looks broken, since Anri's wedding files have no placed character (INFERRED) |

The seven impossible ones and these 36 make 43. The Fragment drops from the Untended Graves demon (entity 4000040); after that Ludleth also sells one for 50,000 souls (stock 1).

### Do achievements unlock with Mod Engine offline?

**Uncertain; no direct source found.**

- No page found says either way for DS3 with Mod Engine. Nexus (page 672 and its articles) refused automated reading (403). convergencemod.com doesn't mention it. Two Steam threads about this mod (3088898048355411313, Oct 2021; 596267825340899261, Feb to Apr 2025) don't either.
- One 2024 post on the **Elden Ring** forum says mods don't stop achievements there (WEB, search extract, thread 6725643788913303869; another game, one user).
- The award code and its script calls are in place in this mod (DATA), and the settings file only blocks the game's network access (`blockNetworkAccess=1`). So unlocking is likely with Steam itself online and the game offline (INFERRED).
- Steam's own Offline Mode is a separate risk: reports for unmodded DS3 conflict (`games/pc/dark-souls-iii/research/device-compat.md`).
- Test at once: the first bonfire should give Enkindle. If the account already has achievements from the ordinary game, nothing new will show for those. The guide should be ticked by hand.

**How covenants are awarded.** Two ways set each flag. Event common/9080 (identical to unmodded, started by common/50) checks once per map load whether the numbered badge is owned; so a badge from the ground or a shop counts, at the latest after the next loading screen. Some lots also set the flag directly: Emma's Way of Blue badge (6770), Horace's (6740, if he can be met), Yorshka's, Hodrick's (6710), and the Estus Ring pile in the Undead Settlement (6700, so the Warrior of Sunlight award can pop there).

## 3. Boss rematches (Kindled Coliseum)

DATA: map script m40, events common_func/20008202 to 20008209, with "Resurrect ..." prompts 30013 to 30038. Using a statue clears that boss's defeat flag and warps you to the arena.

- **Bosses (26)**: Watchdog, Vordt, Caimar, Crystal Sage, Deacons, Abyss Watchers, Wolnir, Old Demon King, Pontiff, Aldrich, Yhorm, Dancer, Consumed King, Kaathe (Lilianne's fight), Dragonslayer Armour, Faraam, Beheaded Knight, Twin Princes, Soul of Cinder, Master of the Depths, Friede, Demon Prince, Euclus, Midir, Gael, Royal Darkwraith.
- **Works after** the Watchdog is dead (flag 9801) and that boss has been beaten once this cycle. Resurrecting the Watchdog switches the statues off until he dies again.
- **Reward**: event common/970 gives the soul when the flag comes back on. In the unmodded game each soul lot has a once-only flag; here those flags were removed (-1) for the souls and Remains, while Cinders of a Lord kept theirs. So every rematch pays again; the cinders don't.
- The statues also test one condition not decoded (check 3[28] with 40 and 10).
- Lothric Castle, Untended Graves and similar gates open from the same flags, so expect side effects while a boss is resurrected. Finish the rematch before doing anything else (INFERRED).
- Resurrecting Soul of Cinder also removes a carried Fragment of the Abyss. WEB (search extract of Nexus article 194): the ending prompts are hidden while he is resurrected, which confirms the feature.
- **Rekindled** fights are separate: carry Kindled Cinders of the Lords (Soul of Cinder's reward; also a Grand Archives enemy) to the Abyss Watchers' and Yhorm's arenas. They give the Rekindled Farron Greatsword and Rekindled Yhorm's Machete, once each.

### Not fightable

The Grand Archives script has boss bars for a Dragonkin Beast (3410840) and a second Consumed King (3410850), but neither is in the map file. "Soul of the Dragonkin Beast" has no source either.

## 4. Boss-soul trades (Ludleth)

One soul per trade, plus souls (in brackets); stock 1 each. No Transposing Kiln exists or is needed.

| Soul | Trades | Kills for all |
|---|---|---|
| Archdruid Caimar | Arstor's Spear, Essence Wisps, Essence Storm (5,000); Caimar's Greatstaff (7,500) | **4** |
| Watchdog | Fire Breath (7,500); Pontiff's Right Eye, Legionnaire's Cutlass (5,000) | 3 (2 if you started as Izalith Legionnaire) |
| Vordt | Vordt's Great Hammer, Pontiff's Left Eye, Frost Form (5,000) | 3 (2 as Forlorn Soldier) |
| Undead Legion (Abyss Watchers) | Siphon (5,000); Farron Greatsword, Wolf Knight's Sword (10,000) | 3 |
| Yhorm | Great Machete, Greatshield (10,000); Chaos Bed Vestiges (7,500) | 3 |
| Royal Darkwraith | Royal Dark Sword, Abyssal Flame (7,500) | 2 |
| Wolnir | Call Bonewheel Skeleton, Black Ice Burst (5,000) | 2 |
| Old Demon King | Meteor Shower, Old King's Great Hammer (7,500) | 2 |
| Pontiff | Moon Lance, Blades of the Tyrant (7,500) | 2 |
| Aldrich | Call Deep Accursed, Crown of the Dark Sun (10,000) | 2 |
| Dragonslayer Armour | Greataxe, Greatshield (7,500) | 2 |
| Beheaded Knight | Havel's Ring, Lightning Conduit (7,500) | 2 (1 as Dreadnought) |
| Consumed King | Halberd, Prisoner's Chain (7,500) | 2 |
| Twin Princes | Lorian's Greatsword, Lothric's Holy Sword (10,000); Ludleth's dialogue then gives the combined greatsword | 2 |
| Midir | Tail of the Darkeater (20,000), Old Moonlight (10,000) | 2 |
| Gael | Greatsword, Repeating Crossbow (10,000) | 2 |
| Euclus | Homing Light Soulmass, Scythe of Oolacile (7,500) | 2 |
| One trade each | Crystal Sage: Crystal Hail (5,000). Deacons: Archdeacon's Great Staff (7,500). Dancer: Enchanted Swords (7,500). Faraam: Faraam's Fury (7,500). Lords: Firelink Greatsword (10,000). Friede: Great Scythe (10,000). Master of the Depths: Frozen Memory (7,500). Demon Prince: Forbidden Sun (10,000). Lilianne: Morion Spear (5,000) | 1 |
| Stray Demon | Gravel Spray, Demon's Fist, Boulder Heave (5,000) | 3; **2 souls per cycle** (Farron Keep; Orcus, m38) |
| Frigid Wyvern | Hoar Frost, Frigid Curved Greatsword (10,000) | 2; **1 soul per cycle** (m37; the m35 script's wyvern isn't placed) |
| Greater Foe | 14 Shell rings (7,500 each); a Titanite Slab (10,000, unlimited) | 14; **11 souls per cycle** |

- The last three have no statue. They need **two cycles**: 4 Stray Demon souls for 3 trades, 2 wyvern souls for 2, 22 Greater Foe souls for 14 rings.
- Greater Foe carriers placed: upper Lothric Castle 1, m33 1, m35 1, m37 2, m38 2, m39 1, m40 2, m51 1. Three scripted ones (m32, m45, a third in m38) name an enemy that isn't in the map.
- If rematches turned out not to repay souls, Caimar alone would force four playthroughs.
- Never consume a boss soul for its souls.

## 5. Playthroughs

| Cycle | Must contain |
|---|---|
| 1 | Everything: all bosses, areas, covenants, scrolls and tomes, spells, Divine Blade. Rematches for the extra souls. Fragment of the Abyss in hand for Soul of Cinder gives the Usurpation ending, or take another ending |
| 2 (NG+) | **Life Ring+1** (High Wall, Fallen Wyvern 18 m) and **Ring of Steel Protection+1** (Consumed King's Garden 28 m). Remaining Shell rings, third Stray Demon trade, second wyvern trade. Second ending |
| 3 (NG+2) | **Lion's Fury** (Irithyll, Distant Manor 14 m). Third ending, if still open |

- These three are the only gear, rings or spells behind NG+ (`avail.mjs ng`). Other gated pickups are consumables.
- **Endings**: the two unmodded endings stop working once any ending has been taken in that cycle (flags 9920 to 9923). The Embrace the Darkness event has no such check. So in principle: take one ending, decline the next journey, resurrect Soul of Cinder with a second Fragment, and take the Usurpation in the same cycle (INFERRED, untested). One ending per cycle is the safe plan and fits the three cycles.
- If the owner drops Lion's Fury, two full cycles cover everything but one ending, and possibly that too.
- Scrolls, tomes and ashes: assume they are lost between cycles as in the unmodded game. Buy out each teacher before moving on (not checked here).

### What competes

- Boss souls: section 4.
- **Divine Fragment**: 6 per cycle (High Wall, Archdragon Peak, Irithyll, Profaned Capital, Painted World, Filianore's Rest) for one Divine Blade. No conflict, but it needs both DLCs.
- **Titanite Slab**: 7 on the ground per cycle plus scripted ones; then 50,000 souls each, unlimited, from the Handmaid with the Alchemist's Ashes. No shortage.
- Covenant materials: spells, weapons and armour share one pile (section 6).

### Souls needed

- Cheapest listed source for all 301 spells: about **1.62 million** souls including Ludleth's and the altars' charges.
- Trade-only spells, rings and weapons at the altars: about 560,000 souls. The altar spells are already in the figure above.

## 6. Farming

### Item discovery in this mod (DATA)

Base 100. Covetous Gold Serpent Ring +75 (Profaned Labyrinth 68 m; the +1 to +3 versions have no source). **Symbol of Avarice +250** (Profaned Labyrinth 98 m). Crystal Sage's Rapier +50 (ground, near the Crystal Sage). Shell of Abaddon +25. Rusted Coin +50, Rusted Gold Coin +100. Luck Elixir +100. Grand Alchemist set +25 per piece. How these add together, and any drain from the Symbol, wasn't checked.

### Covenant materials

Worn covenant items roll on each qualifying kill (event common/872): **10%** at base (weights 90 to 10), and discovery applies. With weight times discovery (INFERRED): 20% at 225 (ring and rapier), about **34% at 475** (with the Symbol). Doesn't run in six regions (three in m35, one each in m31, m39, m50).

**Corrected 2027-01-01:** the Gear column is too low for five materials. The altar steps need Swordgrass 38, Pale Tongue 45, Proofs 160, Medals 90 and Shackles 60, 1,138 in all (phase-notes/playread-late.md). Handbook topic 12 has the right figures; the table below keeps the old ones.

"Gear" = spells, rings and weapons whose only source is the trade. "Fixed" = ground and scripted pickups per cycle, at most. The last three columns are what is left to farm.

| Material | Gear | Armour | Fixed | Gear, 1 cycle | Gear, 2 cycles | Gear and armour, 2 cycles |
|---|---|---|---|---|---|---|
| Proof of a Concord Kept | 150 | 70 | 18 | 132 | 114 | 184 |
| Filianore's Spear Ornament | 45 | 70 | 15 | 30 | 15 | 85 |
| Wolf's Blood Swordgrass | 20 | 82 | 14 | 6 | 0 | 74 |
| Human Dregs | 65 | 65 | 39 | 26 | 0 | 52 |
| Sunlight Medal | 85 | 47 | 14 | 71 | 57 | 104 |
| Vertebra Shackle | 55 | 70 | 11 | 44 | 33 | 103 |
| Pale Tongue | 30 | 70 | 24 | 6 | 0 | 52 |
| Storm Debris | 105 | 35 | 23 | 82 | 59 | 94 |
| Frozen Tear | 80 | 70 | 24 | 56 | 32 | 102 |
| Chaos Remnant | 55 | 70 | 24 | 31 | 7 | 77 |
| Divine Relic | 100 | 70 | 32 | 68 | 36 | 106 |
| Essence Shard | 70 | 70 | 23 | 47 | 24 | 94 |
| Gravelord Relic | 95 | 35 | 11 | 84 | 73 | 108 |
| Broken Manacle | 90 | 45 | 17 | 73 | 56 | 101 |
| Bloody Coin | 40 | 105 | 19 | 21 | 2 | 107 |
| **Total** | **1,085** | | | **777** | **508** | **1,443** |

Expected kills, and hours at 6 kills a minute (the pace is INFERRED; budget only):

| Target | Discovery 100 | 225 | 475 |
|---|---|---|---|
| 508 (gear, after 2 cycles) | 5,080, 14 h | 2,540, 7 h | 1,470, 4 h |
| 777 (gear, all in cycle 1) | 7,770, 22 h | 3,890, 11 h | 2,250, 6 h |
| 1,443 (with armour sets) | 14,430, 40 h | 7,220, 20 h | 4,180, 12 h |

- **Ordinary kills count.** Wear the covenant item of a material still needed from the first hour, and most of this disappears into normal play.
- **Buying instead**: every altar sells its own material without limit for 1,000 souls plus 3 of a common material. For Broken Manacle, Bloody Coin and Wolf's Blood Swordgrass that is Titanite Shards, which the Handmaid sells at 1,000 each without limit (Dreamchaser's Ashes): **4,000 souls apiece, no luck involved**. Irina (Divine Relic) and Cornyx (Chaos Remnant) charge only 500.
- Largest needs: Proof of a Concord Kept (150), Storm Debris (105), Divine Relic (100), Gravelord Relic (95), Broken Manacle (90).

### Gems

Mostly 10% drops, and the Handmaid sells them after certain ashes (`shops.mjs item "Gem"`): buy, don't farm. No weapon, ring or spell depends only on a chance drop.

## 7. Checklist

Counts are things with a real source. Teachers' tomes and ashes are placed in data.md (tables "Scrolls and tomes" and "Handmaid's ashes").

| Group | Count | Note |
|---|---|---|
| Bosses with a health bar | 28 fights in the story and DLC | Section 2's list plus Consumed King, Royal Darkwraith, Rekindled Watcher, Rekindled Yhorm, Soul of Cinder, Friede, Greatwolf / Master of the Depths, Demon Prince, Euclus, Midir, Gael |
| Special enemies worth a tick | 14 | 11 Greater Foe carriers, 2 Stray Demons (one is Orcus), Frigid Wyvern |
| Endings | 3 awards | Section 5 |
| Spells | 301 of 312 | Lists below |
| Scrolls and tomes | 33 | One copy each |
| Rings | 108, plus 29 covenant items | 2 only from NG+ |
| Weapons, shields, catalysts | 414 rows | 1 only from NG+2; 138 are new (data.md) |
| Armour pieces | 526 of 606 rows | No achievement; optional |
| Boss-soul trades | 68, plus the slab | 40 from the 17 souls with two to four trades, 9 single, 3 Stray Demon, 2 wyvern, 14 Shell rings |
| Handmaid's ashes | 11 | Orbeck's too, only if he dies |
| Coals | 4 | Bought at the start |
| Estus Shards / Undead Bone Shards | 12 / 12 | Places in data.md |
| Divine Fragments | 6 | Divine Blade |
| Gestures | 21 of 26 | Five impossible (section 2) |

### Covenant items (29)

- **Count for achievements (8)**: section 2.
- **Found**: Spears of the Church (Farron Keep 23 m), Forossan Sages (Church of Sacrifices 103 m), Forlorn Dissenters (Snowfield 41 m), Izalith Disciples (Demon Ruins 17 m), Lloyd's Devout (Upper Cathedral 98 m; Sacrificial Chamber 9 m), Unkindled Warriors (Untended Shrine 45 m), Apprentice Alchemist (Fallen Wyvern 43 m), Journeyman Alchemist (Profaned Capital 25 m), Master Alchemist (Grand Archives 95 m), The Conclave (Great Spirit-Tree 9 m), Minions of the Gravelord (Catacombs of Carthus 63 m), Clan of Giants (Halfway Fortress 9 m).
- **Bought**: Students of the Dragon (Orbeck), Children of Velka (Karla), Way of White (Irina), Stray Wanderers (Morax), Forossan Survivors (Volaris), Oolacile Survivors (Halflight), Seekers of Sunlight (Edyrem).
- **From people**: Blue Sentinels (Horace), Way of Blue (Emma).

### Upgrades by school of magic

Catalysts use their own stones by type (Crystal, Molten, Galvanic, Etched, Metallic, Ebony Titanite; shard, large shard, chunk, slab), many bought with Hollow's, Soldier's and Knight's Remains. Remains come from bosses and named enemies, repeat with rematches (section 3), and Aedan sells Hollow's (10,000) and Soldier's (100,000) without limit. Level costs: `upgrades.mjs`.

### Left out: no source

- Spells (11): Great Farron Dart, Soul Geyser, Hidden Weapon, Air Spike, Pacify, Firestorm, Flame Fan, Snap Freeze, Dead Again, Terror, Carthus Orb.
- Rings (37): Ring of the Unscathed, Undead Hunter Band, and 35 upgraded versions (`avail.mjs none ring`).
- Weapons: Evangelist's Sacred Libram, Essence Curved Sword, Demonbrandt, Soulbrandt, Smouldering Broken Greatsword, Crucifix of the Mad King, Glaive of Judgment, Lycanthrope Claws, Firecracker Fists, Blades of Disparity; also **Northern Regalia**, since its script needs Demonbrandt and Soulbrandt.
- Gestures: Prayer, Rejoice, Quiet Resolve, Sleep, Curl Up.

## 8. Generated lists

Number = metres to the nearest bonfire of that name (straight line). `^` = some starting classes also have it. One source is shown, ground pickups first; others with avail.mjs. "Volantis" is the authors' label for Volaris, "Cryomancer Ymir" for Einar.

### Spells (301, generated)
- **Ground, Cathedral of the Deep** (1): White Dragon Breath (Cathedral of the Deep 49)
- **Ground, Dreg Heap** (2): Demon Breath (Within the Earthen Peak Ruins 30); Filianore's Reproach (Earthen Peak Ruins 152)
- **Ground, Irithyll Dungeon and Profaned Capital** (2): Profaned Flame (Irithyll Dungeon 53); Erupting Flames (Profaned Labyrinth 66)
- **Ground, Lothric Castle, upper** (1): Static Charge (Dragon Barracks 5, chest)
- **Ground, Road of Sacrifices and Farron Keep** (1): Soul Greatsword (Farron Keep 149)
- **Ground, Undead Settlement** (3): Great Lightning Spear (Foot of the High Wall 74); Blood Orb (Foot of the High Wall 37); Blood Mass (Dilapidated Bridge 114)
- **Scripted or once-only drop, Archdragon Peak** (1): Lightning Storm (Archdragon Peak - Gesture)
- **Scripted or once-only drop, Irithyll Dungeon and Profaned Capital** (1): Call Writhing Corpse (scripted)
- **Scripted or once-only drop, Lothric Castle, upper** (1): Divine Displacement (named or special enemy)
- **Shop, Brazius - Dead** (3): Call Warden Skeleton (7000); Bone Spike (6000); Weight of the Dead (7000)
- **Shop, Brazius - Immortal** (5): Call Lycanthrope (7500); Call Darkwraith (8000); Gravelord Dance (6000); Creeping Rot (8000); Lich Form (8000)
- **Shop, Brazius - Necromancer** (7): Call Thrall (4000); Wither (5000)^; Turn Undead (5000); Putrid Fumes (4000)^; Call Hollow Manservant (6000); Plague Strike (6000); Knit (7500)
- **Shop, Brazius - Start** (4): Call Hollow Soldier (3000); Call Skeleton (3000)^; Skull Throw (2000)^; Putrefied Blade (5000)
- **Shop, Cornyx - Spells** (4): Fireball (2000)^; Profuse Sweat (5000); Flame Wisps (5000); Flame Dart (2000)^
- **Shop, Cornyx - Spells - Carthus** (3): Carthus Flame Arc (5000); Carthus Beacon (6000); Flame Dash (5000)^
- **Shop, Cornyx - Spells - Great Swamp** (6): Fire Orb (3000); Fire Surge (2000)^; Great Combustion (4000); Flash Sweat (3000); Bursting Fireball (4000); Flame Mortar (6000)
- **Shop, Cornyx - Spells - Izalith** (7): Power Within (10000); Great Chaos Fire Orb (8000); Chaos Storm (8000); Fire Whip (5000); Floating Chaos (7500); Sacred Flame (6000); Seething Chaos (6000)
- **Shop, Cryomancer Ymir - Spells** (5): Frozen Weapon (5000); Frost Orb (2000); Ice Burst (3000)^; Black Flame Arc (3000); Dark Flare (2000)^
- **Shop, Cryomancer Ymir - Spells - Frozen Tome** (5): Ice Rush (6000); Seething Frost (7500); Ice Spear (8000); Frostfire Flowers (7500); Priscilla's Benediction (7500)
- **Shop, Cryomancer Ymir - Spells - Grave Warden** (5): Black Serpent (4000); Black Flame (4000); Black Fire Orb (5000); Dark Storm (6000); Oblivion (4000)
- **Shop, Edyrem - Spells** (2): Lightning Spear (5000)^; Lightning Touch (2000)^
- **Shop, Edyrem - Spells ** (1): Lightning Blade (8000)
- **Shop, Edyrem - Spells - Blessed** (3): Soothing Sunlight (10000); Lightning Arrow (5000)^; Lightning Stake (7500)
- **Shop, Edyrem - Spells - Lordran** (4): Bountiful Sunlight (10000); Great Lightning Arrow (7500); Sunlight Spear (10000); Ball Lightning (6000)
- **Shop, Halflight - Spells** (4): Cast Light (2000)^; Repair (3000); Chameleon (3000); Flash (2000)^
- **Shop, Halflight - Spells - Golden Scroll** (5): Twisted Sphere of Light (6000); Coruscation (5000); Light Beam (5000); Lightfall (6000); Luminous Blade (7500)
- **Shop, Halflight - Spells - Oolacile Scroll** (6): Hidden Body (8000); Final Flash (8000); Enfeeble (5000); Light Channel (3000)^; Teleport (5000); Parallax Weapon (2500)
- **Shop, Halflight - Spells - Scroll of Dusk** (2): Ritual Spears (8000); Light Shell (6000)
- **Shop, Irina - Spells** (4): Heal Aid (500)^; Homeward (3000); Force (2000)^; Divine Reprisal (7500)^
- **Shop, Irina - Spells - Carim** (10): Heal (1000); Med Heal (4000); Replenishment (2000); Caressing Tears (3000); Emit Force (8000); Way of White Corona (5000); Holy Arrow (2000)^; Lloyd's Favor (4000); Divine Hammer (6000); Lloyd's Protection (6000)
- **Shop, Irina - Spells - Mystery** (5): Wrath of the Gods (8000); Magic Barrier (4000); Sacred Oath (8000); Smite (7500); Lloyd's Pilgrimage (6000)
- **Shop, Irina - Spells - Righteous** (11): Great Heal (8000); Bountiful Light (5000); Tears of Denial (10000); Projected Heal (10000); Great Magic Barrier (7500); Blessed Weapon (9000); Divine Pillars of Light (7500); Divine Spear (8000); Force Field (6000); Lloyd's Wisdom (6000); Angelic Reprieve (8000)
- **Shop, Karla - Spells** (3): Pestilent Mist (5000)^; Dreg Dart (1000)^; Dark Affliction (5000)^
- **Shop, Karla - Spells - Tome of Darkness** (5): Deep Soul (2000); Affinity (6000); Shadow Form (3000)^; Mind Corruption (7500); Dreg Burst (6000)
- **Shop, Karla - Spells - Tome of Dregs** (4): Great Deep Soul (3000); Dark Edge (8000); Dreg Swarm (8000); Curse of the Abyss (7500)
- **Shop, Karla - Spells - Tome of Manus** (4): Great Soul Dregs (8000); Dreg Bolt (9000); Void (8500); Curse of Mortality (10000)
- **Shop, Morax - Spells** (2): Poison Mist (2000)^; Mud Throw (1000)
- **Shop, Morax - Spells - Earthen Tome** (4): Toxic Mist (4000); Stone Form (6000)^; Boulder Throw (3000)^; Poison Orb (5000)
- **Shop, Morax - Spells - Forbidden** (5): Acid Surge (8000); Bombardment (7500); Earth Missile (8000); Noxious Swarm (7500); Aspect of the Ancients (8000)
- **Shop, Morax - Spells - Quelana** (5): Iron Flesh (6000); Rapport (8000); Warmth (5000)^; Great Boulder Throw (5000); Earthen Restoration (5000)
- **Shop, Olek - Conclave** (4): Call Sewer Centipede (5000); Call Rock Lizard (5000); Water Dart (2000); Regrowth (5000)^
- **Shop, Olek - Nature** (4): Call Giant Crab (8000); Verdant Rage (7000); Life Force (7000); Waterspout (5000)
- **Shop, Olek - Start** (4): Call Hound (3000); Call Hound-Rat (3000)^; Essence Strike (3000)^; Living Flame Arc (5000)
- **Shop, Olek - Verdant** (7): Call Giant Rat (4000); Call Ghru (8000); Virulent Strike (5000); Carapace (5000)^; Water Orb (5000); Deluge (6000); Call Wretch (4000)
- **Shop, Orbeck - Spells** (7): Farron Dart (1000)^; Soul Arrow (2000); Magic Weapon (2000)^; Magic Shield (3000); Spook (5000)^; Aural Decoy (2000); Farron Flashsword (3000)^
- **Shop, Orbeck - Spells - Crystal Scroll** (6): Homing Crystal Soulmass (8000); Crystal Soul Spear (8000); Crystal Magic Weapon (5000); Soul Stream (10000); Soul Instability (4000); Soul Stability (8000)
- **Shop, Orbeck - Spells - Logan's Scroll** (3): Homing Soulmass (4000); Soul Spear (6500); Soul Blade (6000)
- **Shop, Orbeck - Spells - Sage's Scroll** (6): Heavy Soul Arrow (3000); Great Magic Weapon (3000); Great Magic Shield (5000); Farron Hail (3000); Soul Burst (6000); Counterspell (4000)
- **Shop, Volantis - Spells** (2): Gust (2000)^; Forossan Windsword (1500)^
- **Shop, Volantis - Spells - Forossan Scroll** (4): Air Blade (5000); Vortex (5000); Cloud Form (5000)^; Repulse (3000)^
- **Shop, Volantis - Spells - Tempest Scroll** (6): Hurricane (8000); Storm Strike (7500); Cyclone Blast (7500); Asphyxiate (6000); Lion Knight's Gambit (8000); Tornado (8000)
- **Shop, Vyasa - Blood Tome** (3): Blood Feast (5000); Vampirism (5000)^; Lifehunt Blade (4000)^
- **Shop, Vyasa - Spells** (2): Gnaw (4000)^; Bite (2000)^
- **Shop, Vyasa - Spells - Deep** (4): Dorhys' Gnawing (8000); Lifehunt Scythe (8000); Deep Protection (8000); Vampiric Grasp (7500)
- **Shop, Vyasa - Spells - Londor** (6): Vow of Silence (8000); Blood Blade (9000); Atonement (4000); Wrathful Spirits (8000); Blood Assault (8000); Rise Again (7500)
- **Trade, Aldrich Faithful** (5): Dark Pact (15x Human Dregs + 3750); Umbral Bead (15x Human Dregs + 5000); Nightfall (15x Human Dregs + 5000); Abyssal Genesis (10x Human Dregs + 5000); Umbral Edge (10x Human Dregs + 5000)
- **Trade, Darkmoon Faithful** (9): Darkmoon Blade (5x Proof of a Concord Kept + 5000); Gwyndolin's Retribution (15x Proof of a Concord Kept + 5000); Moon Orb (10x Proof of a Concord Kept + 4000); Moon Hail (15x Proof of a Concord Kept + 5000); Moon Wave (10x Proof of a Concord Kept + 4000); Homing Darkmoon Soulmass (15x Proof of a Concord Kept + 5000); Crystal Moon Storm (20x Proof of a Concord Kept + 5000); Moon Stream (10x Proof of a Concord Kept + 5000); Moon Blast (20x Proof of a Concord Kept + 5000)
- **Trade, Forlorn Dissenters** (4): Call Outrider Knight (15x Frozen Tear + 5000); Glacial Sphere (10x Frozen Tear + 4000); Abyssal Comet (15x Frozen Tear + 5000); Avalanche (10x Frozen Tear + 5000)
- **Trade, Forossan Sages** (4): Storm of Swords (20x Storm Debris + 4000); Tempest Lance (15x Storm Debris + 5000); Storm's Eye (20x Storm Debris + 5000); Storm Front (10x Storm Debris + 5000)
- **Trade, Izalith Disciples** (3): Apocalyptic Flames (15x Chaos Remnant + 5000); Detonation (10x Chaos Remnant + 5000); Chaos Beam (10x Chaos Remnant + 5000)
- **Trade, Lloyd's Devout** (7): Vindicate (15x Divine Relic + 8000); Divine Ascension (20x Divine Relic + 5000); Angelic Wrath (10x Divine Relic + 5000); Judgment of the Gods (15x Divine Relic + 5000); Entreat the Light (10x Divine Relic + 4000); Retribution (15x Divine Relic + 5000); Allfather's Blessing (10x Divine Relic + 5000)
- **Trade, Ludleth** (21): Crystal Hail (Soul of a Crystal Sage + 5000); Old Moonlight (Soul of Darkeater Midir + 10000); Faraam's Fury (Soul of Faraam the First Born + 7500); Fire Breath (Soul of the Watchdog + 7500); Homing Light Soulmass (Soul of Euclus + 7500); Chaos Bed Vestiges (Soul of Yhorm the Giant + 7500); Boulder Heave (Soul of a Stray Demon + 5000); Frost Form (Soul of Boreal Valley Vordt + 5000)^; Frozen Memory (Soul of the Master of the Depths + 7500); Gravel Spray (Soul of a Stray Demon + 5000); Black Ice Burst (Soul of High Lord Wolnir + 5000); Hoar Frost (Soul of the Frigid Wyvern + 10000); Meteor Shower (Soul of the Old Demon King + 7500); Essence Wisps (Soul of Archdruid Caimar + 5000); Essence Storm (Soul of Archdruid Caimar + 5000); Lightning Conduit (Soul of the Beheaded Knight + 7500); Siphon (Soul of the Undead Legion + 5000); Forbidden Sun (Soul of the Demon Prince + 10000); Moon Lance (Soul of Pontiff Sulyvahn + 7500); Call Deep Accursed (Soul of Aldrich + 10000); Call Bonewheel Skeleton (Soul of High Lord Wolnir + 5000)
- **Trade, Minions of the Gravelord** (5): Miasma (15x Gravelord Relic + 10000); Soul Devouring (10x Gravelord Relic + 7500); Sacrifice (15x Gravelord Relic + 10000); Call Pus of Man (15x Gravelord Relic + 10000); Living Death (10x Gravelord Relic + 7500)
- **Trade, Mound-makers** (3): Seismic Crack (10x Vertebra Shackle + 4000); Stone Rain (10x Vertebra Shackle + 5000); Orogeny (15x Vertebra Shackle + 5000)
- **Trade, Rosaria's Fingers** (3): Blood of the Dark Soul (15x Pale Tongue + 5000); Rain of Blood (15x Pale Tongue + 5000); Exsanguinate (10x Pale Tongue + 4000)
- **Trade, Spears of the Church** (3): Light Sentry (10x Filianore's Spear Ornament + 3750); Light Storm (15x Filianore's Spear Ornament + 5000); Solar Zenith (10x Filianore's Spear Ornament + 5000)
- **Trade, The Conclave** (5): Call Ravenous Lizard (10x Essence Shard + 10000); Call Elder Ghru (10x Essence Shard + 10000); Water Surge (10x Essence Shard + 8000); Essence Shatter (15x Essence Shard + 10000); Life Weaving (15x Essence Shard + 10000)
- **Trade, Warrior of Sunlight** (5): Sunlight Arrow (15x Sunlight Medal + 5000); Sunlight Rift (15x Sunlight Medal + 5000); Sunlight Clash (10x Sunlight Medal + 5000); Gwyn's Vengeance (15x Sunlight Medal + 5000); Lightning Strike (10x Sunlight Medal + 5000)

### Rings (108, generated)
- **Ground, Archdragon Peak** (4): Ring of Steel Protection (Archdragon Peak 64); Thunder Stoneplate Ring (Dragon-Kin Mausoleum 55); Hornet Ring (Archdragon Peak 111); Band of Quickening (Dragon-Kin Mausoleum 85)
- **Ground, Catacombs and Smouldering Lake** (7): Flame Stoneplate Ring+1 (Demon Ruins 81, chest); Speckled Stoneplate Ring (High Lord's Antechamber 53); Witch's Ring (Smouldering Lake 45); Carthus Milkring (Catacombs of Carthus 36); Fire Clutch Ring (Demon Ruins 61); Carthus Bloodring (Catacombs of Carthus 97); Nether Ring (High Lord's Antechamber 8)
- **Ground, Cathedral of the Deep** (1): Lloyd's Sword Ring (Sacrificial Chamber 124)
- **Ground, Cemetery, Firelink, Untended Graves** (1): Covetous Silver Serpent Ring (Untended Shrine 31)
- **Ground, Grand Archives** (2): Fleshbite Ring (Grand Archives 111); Scholar Ring (Grand Archives 89)
- **Ground, High Wall and Lothric Castle** (7): Life Ring+1 (Fallen Wyvern 18 NG+1 only); Ring of Steel Protection+1 (The Consumed King's Garden 28 NG+1 only); Ring of Sacrifice (Lothric Castle 75); Laggard's Ring (Lothric Castle Courtyard 98); Obscuring Ring (Lothric Castle 85); Calamity Ring (The Consumed King's Garden 91); Ring of Manipulation (Lothric Castle 63)^
- **Ground, Irithyll and Anor Londo** (6): Dark Stoneplate Ring (Water Reserve 87); Leo Ring (Distant Manor 45, chest); Ring of the Sun's First Born (Realm of Moonlight 8); Magic Clutch Ring (Merchant's Caravan 38); Reversal Ring (Water Reserve 149); Ring of Manus (Merchant's Caravan 61)
- **Ground, Irithyll Dungeon and Profaned Capital** (8): Toxicbite Ring (Profaned Capital 23); Cursebite Ring (Profaned Capital 75); Dusk Crown Ring (Profaned Labyrinth 107); Bellowing Dragoncrest Ring (Irithyll Dungeon 76); Covetous Gold Serpent Ring (Profaned Labyrinth 68)^; Stone Clutch Ring (Profaned Labyrinth 51); Lightning Clutch Ring (Profaned Capital 22); Ring of the Evil Eye (Irithyll Dungeon 55, chest)
- **Ground, Lothric Castle, upper** (3): Red Tearstone Ring (Dragon Barracks 71); Knight's Ring (Royal Treasure Room 50); Battlemage Band (Dragon Barracks 23)
- **Ground, Ringed City** (1): Chloranthy Ring+3 (Ringed Inner Wall 48)
- **Ground, Road of Sacrifices and Farron Keep** (11): Chloranthy Ring (Sage's Ruins 42); Poisonbite Ring (Farron Keep 81); Young Dragon Ring (Sage's Ruins 37)^; Morne's Ring (Road of Sacrifices 76)^; Silvercat Ring (Road of Sacrifices 77); Ashen Estus Ring (Farron Keep 76); Redeye Ring (Depths of the Swamp 64); Dark Wood Grain Ring (Depths of the Swamp 112); Telekinetic Band (The Great Bridge 86); Static Ring (The Great Bridge 77); Crystalline Loop (The Great Bridge 131)
- **Ground, Undead Settlement** (8): Ring of Favor (Undead Settlement 45); Flame Stoneplate Ring (Dilapidated Bridge 44); Lingering Dragoncrest Ring (Church of Sacrifices 102); Sage Ring (Foot of the High Wall 38); Hawk Ring (Church of Sacrifices 42)^; Hunter's Ring (Dilapidated Bridge 124); Flynn's Ring (Undead Settlement 124); Charred Band (Undead Settlement 51)
- **Scripted or once-only drop, Catacombs and Smouldering Lake** (1): Knight Slayer's Ring (Knight Slayer Tsorig 100%)
- **Scripted or once-only drop, Cathedral of the Deep** (2): Deep Ring (Deacon - Script)^; Aldrich's Sapphire (Deep Accursed - Script)
- **Scripted or once-only drop, Cemetery, Firelink, Untended Graves** (1): Farron Ring (Hawkwood)
- **Scripted or once-only drop, Grand Archives** (1): Blue Tearstone Ring (Greirat of the Undead Settlement 100%)
- **Scripted or once-only drop, High Wall and Lothric Castle** (1): Magic Stoneplate Ring (Cathedral Knight - Script)
- **Scripted or once-only drop, Irithyll and Anor Londo** (1): Sun Princess Ring (Irithyll)
- **Scripted or once-only drop, Irithyll Dungeon and Profaned Capital** (1): Dark Clutch Ring (named or special enemy)
- **Scripted or once-only drop, m36** (1): Aldrich's Ruby (named or special enemy)
- **Scripted or once-only drop, Painted World** (1): Chillbite Ring (Sister Friede)
- **Scripted or once-only drop, Road of Sacrifices and Farron Keep** (1): Great Swamp Ring (Great Crab - Script)^
- **Scripted or once-only drop, Undead Settlement** (2): Bloodbite Ring (Giant Rat - Script); Estus Ring (scripted)
- **Shop, Aedan** (1): Ring of the Lost (75000)
- **Shop, Edyrem - Shop** (1): Saint's Ring (2000)
- **Shop, Patches** (1): Horsehoof Ring (4000)
- **Shop, Shrine Handmaid** (5): Life Ring (Dreamchaser Ashes, 10000); Wood Grain Ring (Easterner's Ashes, 15000); Priestess Ring (Untended Graves, 5000); Lloyd's Shield Ring (Paladin's Ashes, 32000); Dragonscale Ring (Dragon Chaser's Ashes, 10000)
- **Shop, Yuria** (2): Untrue White Ring (5000); Untrue Dark Ring (5000)
- **Trade, Assassin's Brotherhood** (1): Assassin’s Insignia (10x Bloody Coin + 10000)
- **Trade, Clan of Giants** (1): Ring of Valor (5x Broken Manacle + 10000)
- **Trade, Darkmoon Faithful** (2): Darkmoon Ring (5x Proof of a Concord Kept + 25000); Infiltrator's Signet (5x Proof of a Concord Kept + 10000)
- **Trade, Lloyd's Devout** (1): Ring of Devotion (5x Divine Relic + 10000)
- **Trade, Ludleth** (18): Havel's Ring (Soul of the Beheaded Knight + 7500)^; Prisoner's Chain (Soul of the Consumed King + 7500); Pontiff's Right Eye (Soul of the Watchdog + 5000); Pontiff's Left Eye (Soul of Boreal Valley Vordt + 5000); Shell of Anse Syen (Soul of a Greater Foe + 7500); Shell of Graz'zt (Soul of a Greater Foe + 7500); Shell of Orcus (Soul of a Greater Foe + 7500); Shell of Gamosh-Ra (Soul of a Greater Foe + 7500); Shell of Zuggtmoy (Soul of a Greater Foe + 7500); Shell of Polarri (Soul of a Greater Foe + 7500); Shell of Asmodeus (Soul of a Greater Foe + 7500); Shell of Focalor (Soul of a Greater Foe + 7500); Shell of Cathbad (Soul of a Greater Foe + 7500); Shell of Rad'Noj (Soul of a Greater Foe + 7500); Shell of Sabnock (Soul of a Greater Foe + 7500); Shell of Abaddon (Soul of a Greater Foe + 7500); Shell of Malphas (Soul of a Greater Foe + 7500); Shell of Vepar (Soul of a Greater Foe + 7500)
- **Trade, Orbeck - Shop** (1): Slumbering Dragoncrest Ring (5x Arcane Crystal + 9000)
- **Trade, Rosaria's Fingers** (1): Loop of the Leech (5x Pale Tongue + 10000)
- **Trade, Watchdogs of Farron** (1): Wolf Ring (3x Wolf's Blood Swordgrass + 12500)

### Weapons, shields, catalysts and ammunition rows (414, generated)
- **Ground, Archdragon Peak** (10): Maelstrom Razor (Archdragon Peak 28); Lion Knight Axe (Dragon-Kin Mausoleum 85)^; Dragon Tooth (Dragon-Kin Courtyard 66); Dragonslayer Spear (Dragon-Kin Courtyard 47); Dragon Fists (Dragon-Kin Mausoleum 82); Mendicant's Staff (Dragon-Kin Courtyard 86); Tempest Staff (Archdragon Peak 83); Man Serpent Twinaxes (Archdragon Peak 84); Havel's Greatshield (Dragon-Kin Courtyard 66); Ancient Dragon Greatshield (Archdragon Peak 47)
- **Ground, Catacombs and Smouldering Lake** (19): Molten Dagger (Chaos Citadel 84); Blade of the Fallen Prince (Demon Ruins 107); Demon's Scar (Chaos Citadel 64); Gravelord Sword (High Lord's Antechamber 53); Black Blade (Smouldering Lake 97); Black Knight Greatsword (Smouldering Lake 75); Black Knight Sword (Smouldering Lake 55); Wolnir's Holy Sword (Smouldering Lake 81); Demon's Greataxe (Chaos Citadel 67); White Hair Talisman (Smouldering Lake 15); Chaos Flame (Chaos Citadel 48); Stifled Flame (Demon Ruins 11, chest); Gravelord's Talisman (Catacombs of Carthus 61, chest); Dragonrider Bow (Chaos Citadel 103); Carthus Crossbow (Catacombs of Carthus 45); Capra's Paired Machetes (Demon Ruins 27); Llewellyn Shield (Catacombs of Carthus 92); Dragon Crest Shield (Demon Ruins 41); Shield of Want (Chaos Citadel 68)
- **Ground, Cathedral of the Deep** (19): Quickening Shank (Cathedral of the Deep 99); Cleric's Candlestick (Upper Cathedral 68); Executioner's Greatsword (Upper Cathedral 71); Threaded Hexed Sword (Upper Cathedral 96)^; Astora Greatsword (Upper Cathedral 132); Cathedral Knight Greatsword (Upper Cathedral 21); Mallum Mortis (Cathedral of the Deep 74)^; Saint Bident (Cathedral of the Deep 83); Witchtree Branch (Cathedral of the Deep 94); Essence Bloom (Cathedral of the Deep 48); Pyromancer's Parting Flame (Upper Cathedral 100); Grave Soil Root (Sacrificial Chamber 104); Entombed Flame (Upper Cathedral 149); Blood Talisman (Upper Cathedral 52); Arbalest (Upper Cathedral 92); Sanguine Bow (Upper Cathedral 117); Warden Twinblades (Upper Cathedral 74); Drang Hammers (Cathedral of the Deep 73); Curse Ward Greatshield (Upper Cathedral 82)
- **Ground, Cemetery, Firelink, Untended Graves** (8): Dagger (Untended Shrine 37); Broken Straight Sword (Untended Shrine 56); Morion Blade (Cemetery of Flame 116); Chaos Blade (Untended Shrine 38); Morion Greatsword (Firelink Shrine 27); Toralad’s Axe (Cemetery of Flame 37); Black Birch Wand (Kindled Coliseum 27); Plank Shield (Untended Shrine 37)
- **Ground, Dreg Heap** (6): Aquamarine Dagger (The Dreg Heap 52); Murky Hand Scythe (The Dreg Heap 126); Lothric War Banner (Earthen Peak Ruins 80); Golden Censer (Earthen Peak Ruins 160); Ashen Flame (Within the Earthen Peak Ruins 52); Giant Door Shield (Within the Earthen Peak Ruins 80)
- **Ground, Grand Archives** (7): Irithyll Rapier (Grand Archives 104); Witch's Locks (Grand Archives 67); Crystal Chime (Grand Archives 67); Elementalist Flame (Grand Archives 66); Avelyn (Grand Archives 45); Bow of the Scaleless (Grand Archives 67, chest); Lorian's Shield (Twin Princes 26)
- **Ground, High Wall and Lothric Castle** (19): Galvanic Quickblade (Lothric Castle Courtyard 53); Broadsword (Fallen Wyvern 41); Astora Straight Sword (Lothric Castle Courtyard 74, chest)^; Moonlight Straight Sword (Lothric Castle 50)^; Mail Breaker (Fallen Wyvern 13); Threaded Falchion (Lothric Castle Courtyard 108); Claymore (Fallen Wyvern 59); Lothric Knight Greatsword (Lothric Castle Courtyard 28); Club (High Wall of Lothric 36); Lucerne (Fallen Wyvern 48); Winged Knight Halberd (Fallen Wyvern 60); Claw (The Consumed King's Garden 45); Court Sorcerer's Staff (Lothric Castle 22); Miasmic Scepter (Lothric Castle 94); Living Flame (The Consumed King's Garden 39); Alchemical Blades (Fallen Wyvern 44)^; Crest Shield (High Wall of Lothric 25); Silver Eagle Kite Shield (Fallen Wyvern 68, chest); Paladin's Aegis (The Consumed King's Garden 212)^
- **Ground, Irithyll and Anor Londo** (18): Blue Flame (Distant Manor 12)^; Silver Knight Sword (Distant Manor 57, chest); Pontiff Knight Curved Sword (Anor Londo 140); Painting Guardian's Curved Sword (Merchant's Caravan 78); Greatsword of Judgment (Irithyll Cathedral 24); Dragonslayer's Axe (Central Irithyll 67); Returning Axe (Central Irithyll 16); Silver Knight Spear (Distant Manor 16, chest); Arachnid Spear (Distant Manor 50); Pontiff Knight Great Scythe (Realm of Moonlight 29)^; Star of Despair (Realm of Moonlight 48); Manikin Claws (Realm of Moonlight 83); Man-grub's Staff (Irithyll of the Boreal Valley 55); Yorshka's Chime (Merchant's Caravan 14); Sunless Talisman (Merchant's Caravan 68, chest); Dragonslayer Greatbow (Water Reserve 70); Lion's Fury (Distant Manor 14 NG+2 only); Silver Knight Shield (Distant Manor 57, chest)
- **Ground, Irithyll Dungeon and Profaned Capital** (15): Handmaid's Dagger (Profaned Labyrinth 73); Infectious Dagger (Irithyll Dungeon 92)^; Murakumo (Irithyll Dungeon 47); Profaned Greatsword (Profaned Labyrinth 113, chest); Storm Ruler (Profaned Labyrinth 206); Eleonora (Irithyll Dungeon 48); Pickaxe (Irithyll Dungeon 46); Gargoyle Flame Spear (Profaned Labyrinth 85, chest); Soldering Iron (Irithyll Dungeon 73); Torturer's Catchpole (Profaned Capital 59)^; Izalith Staff (Profaned Labyrinth 66); Void Flame (Irithyll Dungeon 60); Onislayer Greatbow (Profaned Labyrinth 42); Pierce Shield (Profaned Capital 46); Greatshield of Glory (Profaned Labyrinth 131)
- **Ground, Lothric Castle, upper** (13): Lothric Priest Sword (Dragon Barracks 67)^; Lothric Knight Ultra Greatsword (Dragon Barracks 59); Greatlance (Royal Treasure Room 50); Lothric Knight Long Spear (Dragon Barracks 38); High Priestess' Spear (Royal Treasure Room 59); Caitha's Chime (Royal Treasure Room 11, chest); Pilgrim's Crook (Dragon Barracks 50); Chime of Gwyn’s Conquest (Royal Treasure Room 10); Sacred Chime of Filianore (Lothric Castle 42); Sniper Crossbow (Lothric Castle 65); Gotthard Twinswords (Dragon Barracks 29); Sacred Bloom Shield (Lothric Castle 29); Spirit Tree Crest Shield (Dragon Barracks 21)
- **Ground, Painted World** (11): Priscilla's Dagger (Ariandel Chapel 20); Follower Sabre (Depths of the Painting 35); Millwood Battle Axe (Rope Bridge Cave 138); Earth Seeker (Snowy Mountain Pass 131); Quakestone Hammer (Sister Friede 116); Follower Javelin (Snowfield 37); Crow Talons (Corvian Settlement 36); Rose of Ariandel (Ariandel Chapel 26); Frozen Flame (Rope Bridge Cave 74); Follower Shield (Snowy Mountain Pass 96); Follower Torch (Snowy Mountain Pass 156)
- **Ground, Ringed City** (8): Ringed Knight Straight Sword (Ringed City Streets 28); Frayed Blade (Ringed Inner Wall 106); Ringed Knight Greatsword (Ringed Inner Wall 10); Stone Hammer (Ringed City Streets 83)^; Ringed Knight Spear (Ringed City Streets 14); Preacher's Right Arm (Ringed City Streets 82); Dragonhead Shield (Ringed City Streets 37); Dragonhead Greatshield (Ringed City Streets 82)
- **Ground, Road of Sacrifices and Farron Keep** (42): Scholar's Candlestick (Depths of the Swamp 102); Arched Ebony Blade (Sage's Ruins 55); Corvian Greatblade (Halfway Fortress 96)^; Rotten Ghru Curved Sword (Farron Keep Perimeter 26); Sword of Apocrypha (Farron Keep 108); Jade Sword (Sage's Ruins 53); Crystal Sage's Rapier (Crystal Sage 76); Crescent Moon Sword (Depths of the Swamp 63); Greatsword (The Great Bridge 118); Dark Sword (Depths of the Swamp 17); Brigand Axe (Road of Sacrifices 70); Earthsplitter Hatchet (The Great Bridge 92)^; Bronze Axe (Halfway Fortress 58); Heysel Pick (Halfway Fortress 54); Hammer of the Great Swamp (Farron Keep 28); Azure Spear (Sage's Ruins 44); Glaive of Antiquity (Farron Keep 14)^; Jagged Willow Staff (Halfway Fortress 42); Dark Hand (Farron Keep Perimeter 67); Soul Fists (Farron Keep 121); Spotted Whip (Farron Keep 13); Storyteller's Staff (Farron Keep 86); Sage's Crystal Staff (Crystal Sage 76); Heretic's Staff (Sage's Ruins 52)^; Sunlight Talisman (Farron Keep Perimeter 28); Corrupted Talisman (Sage's Ruins 63); Saint's Talisman (Farron Keep Perimeter 44); Vinheim Battlestaff (Farron Keep 148); Bramble Horn (Depths of the Swamp 86); Sceptre of Shadows (Abyss Watchers 67); Azal's Staff (The Great Bridge 100); Windswept Bow (The Great Bridge 27); Crossbow of Oolacile (Depths of the Swamp 59); Crossbow of the Conclave (Sage's Ruins 47); Sellsword Twinblades (Farron Keep 43); Brigand Twindaggers (Road of Sacrifices 78); Hermit's Buckler (Farron Keep 41); Golden Falcon Shield (Sage's Ruins 45); Grass Crest Shield (Sage's Ruins 68); Stone Parma (Depths of the Swamp 42); Shield of Alacrity (Farron Keep 23); Twin Dragon Greatshield (Halfway Fortress 60)
- **Ground, Undead Settlement** (22): Etched Spellblade (Church of Sacrifices 70); Necromancer's Dagger (Undead Settlement 74)^; Irithyll Straight Sword (Undead Settlement 117); Estoc (Undead Settlement 87); Sidesword of the Crusader (Church of Sacrifices 83); Bloodoath Rapier (Undead Settlement 24); Harald Curved Sword (Undead Settlement 61); Evangelist's Axe (Foot of the High Wall 84)^; Reinforced Club (Dilapidated Bridge 16); Large Club (Undead Settlement 97); Maul of the Dead (Church of Sacrifices 24)^; Iklwa (Dilapidated Bridge 40)^; Partizan (Undead Settlement 47); Demon's Spear (Foot of the High Wall 80); Great Scythe (Dilapidated Bridge 132); Caestus (Undead Settlement 66); Short Bow (Undead Settlement 58); Small Leather Shield (Undead Settlement 94); Caduceus Round Shield (Undead Settlement 20); Blue Wooden Shield (Dilapidated Bridge 91); Wargod Wooden Shield (Undead Settlement 68); Torch (Dilapidated Bridge 75)^
- **Scripted or once-only drop, Archdragon Peak** (2): Drakeblood Greatsword (Drakeblood Knight); Dragonslayer Swordspear (Archdragon Peak - Gesture)
- **Scripted or once-only drop, Catacombs and Smouldering Lake** (4): Gravelord's Khopesh (scripted); Fume Ultra Greatsword (Knight Slayer Tsorig 100%); Murky Longstaff (named or special enemy); Black Iron Greatshield (Knight Slayer Tsorig 100%)
- **Scripted or once-only drop, Cathedral of the Deep** (2): Saint-tree Bellvine (Cathedral of the Deep); Gold Leaf Wand (Cathedral of the Deep)
- **Scripted or once-only drop, Cemetery, Firelink, Untended Graves** (4): Uchigatana (named or special enemy); Twin Princes' Greatsword (Ludleth of Courland); Hawkwood's Shield (Hawkwood); Sunset Shield (Sirris of the Sunless Realms)
- **Scripted or once-only drop, Grand Archives** (2): Onikiri and Ubadachi (named or special enemy); Golden Wing Crest Shield (named or special enemy)
- **Scripted or once-only drop, High Wall and Lothric Castle** (5): Irithyll Dagger (scripted)^; Lothric Knight Sword (named or special enemy)^; Gargoyle Flame Hammer (Faraaz); Black Knight Glaive (scripted); Lothric Knight Shield (named or special enemy)
- **Scripted or once-only drop, Irithyll and Anor Londo** (1): Drang Twinspears (named or special enemy)
- **Scripted or once-only drop, Irithyll Dungeon and Profaned Capital** (1): Rekindled Yhorm's Machete (Boss - Rekindled Yhorm)
- **Scripted or once-only drop, Lothric Castle, upper** (1): Winged Knight Twinaxes (Dino)
- **Scripted or once-only drop, Painted World** (1): Onyx Blade (Sir Vilhelm)
- **Scripted or once-only drop, Ringed City** (1): Ringed Knight Paired Greatswords (Ringed Knight - Script)
- **Scripted or once-only drop, Road of Sacrifices and Farron Keep** (5): Exile Greatsword (named or special enemy); Rekindled Farron Greatsword (Boss - Rekindled Abyss Watcher); Butcher Knife (invader); Great Club (named or special enemy); Black Bow of Pharis (Elder Ghru - Script)
- **Scripted or once-only drop, Undead Settlement** (6): Sacrificial Blade (Schiyo)^; Forossan Scimitar (Eden)^; Greatwood Hammer (scripted); Forossan Drake Staff (Eden)^; Valorheart (scripted); Moaning Shield (Eygon of Carim 100%)
- **Shop, Aedan** (1): Marrowstrike (50000)
- **Shop, Brazius - Start** (1): Necromancer's Talisman (3000)^
- **Shop, Greirat** (12): Rapier (600)^; Ricard's Rapier (7500); Zweihander (6000); Glaive (3500); Corrupted Priest's Chime (3000)^; Knight's Crossbow (3000)^; Iron Round Shield (500); Elkhorn Round Shield (1500); Pontiff Knight Shield (3000); East-West Shield (400); Porcine Shield (500); Lothric Knight Greatshield (5000)
- **Shop, Halflight** (3): Eagle of Light (5000)^; Golden Ritual Spear (10000); Pilgrim Staff (1000)^
- **Shop, Morax - Shop** (2): Doused Flame (1000)^; Stone Greatshield (16000)
- **Shop, Olek - Start** (3): Jade Dagger (3000)^; Thorn-Wrapped Cudgel (3500)^; Verdant Bough (1000)^
- **Shop, Shrine Handmaid** (68): Bandit's Knife (1500)^; Parrying Dagger (2000); Rotten Ghru Dagger (Dreamchaser Ashes, 2200); Harpe (Mortician's Ashes, 2500); Corvian Greatknife (Dreamchaser Ashes, 3000); Shortsword (600)^; Long Sword (1000); Barbed Straight Sword (Paladin's Ashes, 7000); Shotel (4000); Scimitar (600); Falchion (1500); Carthus Curved Sword (Grave Warden's Ashes, 2500); Carthus Curved Greatsword (Grave Warden's Ashes, 5000); Carthus Shotel (Grave Warden's Ashes, 7500); Washing Pole (Easterner's Ashes, 7500); Bastard Sword (3000); Flamberge (Mortician's Ashes, 8000); Hand Axe (450); Battle Axe (1000)^; Crescent Axe (Paladin's Ashes, 4000); Greataxe (8000); Thrall Axe (Mortician's Ashes, 2000); Man Serpent Hatchet (Dragon Chaser's Ashes, 7500); Mace (600); Morning Star (Paladin's Ashes, 2500); Great Mace (Paladin's Ashes, 8000); Great Wooden Hammer (Mortician's Ashes, 5000); Warpick (1500); Spiked Mace (Mortician's Ashes, 7500); Spear (600); Winged Spear (1500); Four-Pronged Plow (Mortician's Ashes, 1500); Rotten Ghru Spear (Dreamchaser Ashes, 5000); Tailbone Spear (Dragon Chaser's Ashes, 10000); Pike (2000); Halberd (1500); Great Corvian Scythe (Dreamchaser Ashes, 8000); Red Hilted Halberd (3500); Whip (800); Notched Whip (Prisoner Chief's Ashes, 6500); Canvas Talisman (1000)^; Sorcerer's Staff (1000)^; Cleric's Sacred Chime (1000)^; Pyromancy Flame (1000)^; Dark Flame (1000)^; Composite Bow (Dreamchaser Ashes, 3500)^; Soldier's Crossbow (1000); Longbow (3500); Temple Knight's Crossbow (2500); Great Machete (Mortician's Ashes, 7500); Buckler (2000)^; Round Shield (1000)^; Large Leather Shield (800); Wooden Shield (Mortician's Ashes, 75); Kite Shield (Dreamchaser Ashes, 2500); Ghru Rotshield (Dreamchaser Ashes, 500); Target Shield (Dreamchaser Ashes, 1500); Warrior's Round Shield (600); Red and White Round Shield (Mortician's Ashes, 1000); Leather Shield (500); Crimson Parma (Mortician's Ashes, 800); Eastern Iron Shield (Easterner's Ashes, 3000); Knight Shield (Paladin's Ashes, 1500)^; Carthus Shield (Grave Warden's Ashes, 750); Spiked Shield (Paladin's Ashes, 1000); Spider Shield (Dreamchaser Ashes, 750); Ethereal Oak Shield (Captain's Ashes, 2500); Cathedral Knight Greatshield (Paladin's Ashes, 4000)
- **Shop, Stone-humped Hag** (1): Splitleaf Greatsword (12000)
- **Shop, Yuria** (1): Darkdrift (7000)
- **Trade, Assassin's Brotherhood** (3): White Birch Bow (10x Bloody Coin + 150); Crow Quills (10x Bloody Coin + 5000); Dragon's Blood Blades (10x Bloody Coin + 3750)
- **Trade, Clan of Giants** (8): Harald Curved Greatsword (10x Broken Manacle + 4000); Axe of Rust (10x Broken Manacle + 5000); Smough's Great Hammer (10x Broken Manacle + 15000); Blacksmith Hammer (10x Broken Manacle + 2500); Black Knight Greataxe (10x Broken Manacle + 9000); Giant's Greatbow (10x Broken Manacle + 2500); Giant Berserker's Clubs (15x Broken Manacle + 10000); Black Knight Shield (10x Broken Manacle + 7500)
- **Trade, Darkmoon Faithful** (3): Moonlight Greatsword (10x Proof of a Concord Kept + 4250); Moonlight Swordspear (10x Proof of a Concord Kept + 6000); Darkmoon Longbow (10x Proof of a Concord Kept + 6000)
- **Trade, Forlorn Dissenters** (3): White Mist (10x Frozen Tear + 5000); Leviathan Axe (10x Frozen Tear + 6000); Millwood Greatbow (10x Frozen Tear + 150)
- **Trade, Forossan Sages** (3): Tailbone Short Sword (10x Storm Debris + 2500); Storm Curved Sword (10x Storm Debris + 5000); Whirlwind Twinblades (20x Storm Debris + 10000)
- **Trade, Forossan Sages - Divine Quest** (1): Divine Blade (6x Divine Fragment + 20000)
- **Trade, Izalith Disciples** (2): Chaos Bow (10x Chaos Remnant + 2500); Demonic Dual Swords (10x Chaos Remnant + 6000)
- **Trade, Lloyd's Devout** (1): Morne's Great Hammer (10x Divine Relic + 10000)
- **Trade, Ludleth** (28): Gael's Greatsword (Soul of Slave Knight Gael + 10000); Royal Dark Sword (Soul of a Royal Darkwraith + 7500); Wolf Knight's Sword (Soul of the Undead Legion + 10000); Legionnaire’s Cutlass (Soul of the Watchdog + 5000)^; Farron Greatsword (Soul of the Undead Legion + 10000); Yhorm's Great Machete (Soul of Yhorm the Giant + 10000); Lorian's Greatsword (Soul of the Twin Princes + 10000); Lothric's Holy Sword (Soul of the Twin Princes + 10000); Firelink Greatsword (Soul of the Lords + 10000); Frigid Curved Greatsword (Soul of the Frigid Wyvern + 10000); Dragonslayer Greataxe (Soul of the Dragonslayer Armour + 7500); Vordt's Great Hammer (Soul of Boreal Valley Vordt + 5000); Old King's Great Hammer (Soul of the Old Demon King + 7500); Tail of the Darkeater (Soul of Darkeater Midir + 20000); Arstor's Spear (Soul of Archdruid Caimar + 5000); Morion Spear (Soul of Lilianne + 5000); Consumed King's Halberd (Soul of the Consumed King + 7500); Friede's Great Scythe (Soul of Sister Friede + 10000); Caimar's Greatstaff (Soul of Archdruid Caimar + 7500); Scythe of Oolacile (Soul of Euclus + 7500); Demon's Fist (Soul of a Stray Demon + 5000); Archdeacon's Great Staff (Soul of the Deacons of the Deep + 7500); Abyssal Flame (Soul of a Royal Darkwraith + 7500); Repeating Crossbow (Soul of Slave Knight Gael + 10000); Dancer's Enchanted Swords (Soul of the Dancer + 7500); Blades of the Tyrant (Soul of Pontiff Sulyvahn + 7500); Dragonslayer Greatshield (Soul of the Dragonslayer Armour + 7500); Yhorm's Greatshield (Soul of Yhorm the Giant + 10000)
- **Trade, Minions of the Gravelord** (3): Sarcophagal Swordspear (10x Gravelord Relic + 12000); Gravelord's Scythe (10x Gravelord Relic + 7500); Bonewheel Shield (10x Gravelord Relic + 7500)
- **Trade, Mound-makers** (3): Bloodlust (5x Vertebra Shackle + 4500); Ledo's Great Hammer (10x Vertebra Shackle + 7500); Bow of the Ancients (10x Vertebra Shackle + 1750)
- **Trade, Spears of the Church** (1): Sword of Guiding Light (10x Filianore's Spear Ornament + 7500)
- **Trade, The Conclave** (1): Living Crystal Bardiche (10x Essence Shard + 15000)
- **Trade, Warrior of Sunlight** (4): Sunlight Straight Sword (5x Sunlight Medal + 4000); Twin Tails of the Penitent (10x Sunlight Medal + 5000); Dragonslayer Paired Greatswords (10x Sunlight Medal + 5000); Sunlight Shield (5x Sunlight Medal + 750)
- **Trade, Watchdogs of Farron** (6): Sword of the Evil Eye (5x Wolf's Blood Swordgrass + 6000); Wolf Knight's Greatsword (5x Wolf's Blood Swordgrass + 3250); Hollowslayer Greatsword (5x Wolf's Blood Swordgrass + 3250); Old Wolf Curved Sword (5x Wolf's Blood Swordgrass + 7500); Black Lotus (10x Wolf's Blood Swordgrass + 10000); Wolf Knight's Greatshield (5x Wolf's Blood Swordgrass + 5000)

## 9. Conflicts

- The brief expected fixed item numbers in the program. The code builds the lists from the game tables instead.
- data.md counts 35 required rings without a source; the check itself finds 71, because blank rows count and the list is cut at 128. Same verdict.
- data.md says the "same boss flags" grant achievements: true, but Oceiros's flag is no longer set by anything.
- **Covenants, against `missables.md`**: it says a badge from the ground doesn't set the flag and that Blue Sentinels is unreachable. That looked only at lots. Event common/9080 sets the same flag for owning the badge (items 10040, 10050, 10020, 10030, 10070, 10000, 10080, 10060 to flags 6700 to 6770), so all eight are possible, and Cornyx's Followers of Flame gives the Blue Sentinels award. Cheap test: buy it, rest or warp, see whether the award comes.
- Event scripts name 14 Greater Foe carriers; only 11 are placed.

## 10. Unknown, and what was tried

- **Do achievements unlock with Mod Engine 1?** Four searches, two Steam threads and the mod's site; Nexus blocked. Test with the first bonfire.
- **Do rematches repay the soul?** Read from lot flags and events; not seen in play. Test by resurrecting Vordt.
- Statue condition 3[28] (40, 10): not decoded; unmodded Firelink scripts use the same check.
- Taking a second ending in one cycle: read from scripts only.
- Whether each scripted once-only drop is reachable, and whether scrolls, tomes and ashes really reset in NG+: not checked.
- How discovery bonuses add, and the Symbol of Avarice's drawback in this mod.
- Starting Estus charges against the +12 shard thresholds were not compared.
