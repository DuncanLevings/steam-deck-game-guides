# Endgame and 100% scope: Prepare to Die Again 9.4.2

Tags: DATA (mod files), WIKI, GUIDE, VANILLA (base pack research), INFERRED. Positions are map x, height, z. "Run 1" is the first playthrough, run 2 is New Game Plus.

## Bottom line

| Question | Answer |
|---|---|
| Achievements possible | All 41 (DATA for the item, boss and ending ones; the covenant ones rest on unchanged dialogue commands) |
| Fewest runs for achievements | **2** (vanilla 3), if both Sif souls, both Quelaag souls and so on are spent as budgeted below |
| Fewest runs for every unique item | **4**: the five +3 rings are sold only from run 4 (DATA) |
| All ten upgrade paths in run 1 | Yes. The second Red Titanite Slab now exists |
| Boss soul weapons | Made from a **+0** base weapon, not +10 |
| Crystal and Lightning | Start from **+5**, not +10 |
| Next run starts | Only when you use the Ticking Trinket. After an ending you return to Firelink in the same world |

## Achievements

Identical award ids and events to vanilla (DATA: `achv.mjs ach`), and no trophy field differs on any weapon, spell, ring or item row (DATA).

| # | Achievement | Trigger in the mod | Earliest |
|---|---|---|---|
| 0 | The Dark Soul | all others (VANILLA) | run 2 |
| 1 | To Link the Fire | ending, m18_00 event 20 | run 1 |
| 2 | Dark Lord | ending, m18_00 event 21 | run 2 (one ending per run) |
| 3 | Knight's Honor | own the 47 rare weapons | run 2 |
| 4 | Wisdom of a Sage | own 24 counted sorceries | run 1 |
| 5 | Bond of a Pyromancer | own 19 counted pyromancies | run 1 |
| 6 | Prayer of a Maiden | own 23 counted miracles; needs one Soul of Gwyn for Sunlight Spear | run 1, after Gwyn, before the Trinket (INFERRED), else run 2 |
| 7 | Covenant: Way of White | join (Petrus or Rhea) | run 1 |
| 8 | Covenant: Princess's Guard | join (Gwynevere) | run 1 |
| 9 | Covenant: Blade of the Darkmoon | join (Gwyndolin) | run 1 |
| 10 | Covenant: Warrior of Sunlight | join (Sunlight Altar) | run 1 |
| 11 | Covenant: Forest Hunter | join (Alvina) | run 1 |
| 12 | Covenant: Darkwraith | join (Kaathe) | run 1 |
| 13 | Covenant: Path of the Dragon | join (Everlasting Dragon) | run 1 |
| 14 | Covenant: Gravelord Servant | join (Nito's coffin) | run 1 |
| 15 | Covenant: Chaos Servant | join (the Fair Lady) | run 1 |
| 16 | Strongest Weapon | weapon to +15 | run 1 |
| 17, 18 | Crystal, Lightning Weapon | path to +5 | run 1 |
| 19 | Raw Weapon | path to +5 | run 1 |
| 20, 22, 24 | Magic, Divine, Fire Weapon | path to +10 | run 1 |
| 21, 23, 25 | Enchanted, Occult, Chaos Weapon | path to +5 | run 1 |
| 26 | Enkindle | kindle a bonfire (engine side: no script or item row carries id 26; the name is VANILLA, the pairing INFERRED) | run 1 |
| 27 | Estus Flask | own the flask (goods trophy 27) | run 1 |
| 28 | Reach Lordran | m18_01 events 11810000, 11810150 | run 1 |
| 29, 30 | Bell of Awakening, Parish and Quelaag | m10_01 11010700, m14_00 11400200 | run 1 |
| 31, 34 | Rite of Kindling (Pinwheel), Lordvessel | goods trophy 31, 34 | run 1 |
| 32 | Art of Abysswalking | Covenant of Artorias ring (ring trophy 32) | run 1 |
| 33 | Reach Anor Londo | m15_00 11500210 | run 1 |
| 35, 36 | Defeat Nito, Bed of Chaos | m13_01 11310001, m14_01 11410001 | run 1 |
| 37, 38 | Defeat the Four Kings, Seath | m16_00 11600001, m17_00 11700001 | run 1 |
| 39, 40 | Defeat Gwyndolin, Priscilla | m15_01 11510900, m11_00 11100000 | run 1 |

- 66 counted spells: every one has a source in the mod (DATA). The 30 new spells do not count.
- The number-to-name pairing of the item and covenant rows follows vanilla. The covenant triggers are engine side. The mod's join commands in dialogue match vanilla's for every covenant (DATA); it adds one more join prompt for Kaathe at the Kiln.

## Boss souls: one copy each per run

- Every boss soul lot has a once-only flag, so each run gives exactly one (DATA).
- **Ornstein or Smough, not both**: the last one killed pays. If Gwyndolin was killed first, the boss becomes Executioner Smough, who pays Soul of Smough through the same lot and flag, so it is no extra copy (DATA: 11510001, flag 11512241, lot 2620).
- **No dream boss gives a boss soul.** The only reward of that kind is a Titanite Slab from the Dream of Gwyn (DATA: m18_00 11802040).
- The Painted World event 11100300 that awards Chaos Blade is an unused vanilla leftover: nothing sets its flags, and it is identical in vanilla (DATA). Do not plan on it.

| Soul | Counted uses | Needed | Runs |
|---|---|---|---|
| Sif | Greatsword of Artorias (true); Greatshield of Artorias | 2 | 2 |
| Artorias | Cursed Greatsword of Artorias (**changed**, was a Sif soul) | 1 | 1 |
| Gwyn | Great Lord Greatsword; Sunlight Spear (spell) | 2 | 2 |
| Quelaag | Quelaag's Furysword; Chaos Blade | 2 | 2 |
| Iron Golem | Golem Axe; Dragon Bone Fist | 2 | 2 |
| Moonlight Butterfly | Butterfly Horn; Crystal Ring Shield | 2 | 2 |
| Gwyndolin | Darkmoon Bow; Tin Darkmoon Catalyst | 2 | 2 |
| Smough | Smough's Hammer | 1 | run 1: kill Ornstein first |
| Ornstein | Dragonslayer Spear | 1 | run 2: kill Smough first. This also gives Homing Bolt, a run 2 only miracle |
| Priscilla | Lifehunt Scythe | 1 | 1 |
| Manus | Manus Catalyst (not counted) | 0 | - |

- **Why 2 runs work**: vanilla's third run came from Sif needing three souls. Artorias's own soul now covers the cursed sword (DATA).
- Run 2 must still reach Gwyn. His second soul can be used after the ending, because the world stays open until the Trinket is used (INFERRED from the scripts).
- Abyss Greatsword now drops together with the Soul of Artorias, and Pursuers together with the Soul of Manus (DATA: lots 2690, 2700). Izalith Catalyst and Quelaag's Fury drop from Quelaag in **every** run (DATA: 11400001 has no run check).

### Recipes

Cost: 5,000 souls and one boss soul. The base weapon must be +0 (DATA; that a reinforced copy is refused is INFERRED).

| Result | Base weapons |
|---|---|
| Greatsword of Artorias (true) | Broken Straight Sword, Straight Sword Hilt (every class starts with the Hilt) |
| Cursed Greatsword of Artorias; Great Lord Greatsword | any dagger, straight sword, greatsword of the ordinary kind, Zweihander, Greatsword, Demon Great Machete |
| Greatshield of Artorias; Crystal Ring Shield | ordinary shields |
| Quelaag's Furysword | Scimitar, Falchion, Shotel, Painting Guardian Sword, Server, Murakumo |
| Chaos Blade | Uchigatana, Washing Pole, Iaito |
| Golem Axe | Hand Axe, Battle Axe, Crescent Axe, Butcher Knife, Gargoyle Tail Axe, Greataxe, Demon's Greataxe |
| Dragon Bone Fist | Caestus, Claw |
| Dragonslayer Spear | Spear, Winged Spear, Partizan, Pike, Halberd, Four-pronged Plow. Avoid Demon's Spear and Channeler's Trident: some of their rows still ask for +5 or +10 |
| Smough's Hammer | clubs and hammers |
| Lifehunt Scythe | Halberd, Lucerne, Scythe, Great Scythe, Gargoyle's Halberd, whips |
| Butterfly Horn | the same list as the Dragonslayer Spear |
| Darkmoon Bow; Tin Darkmoon Catalyst | Short, Long, Pharis, Composite; any plain catalyst |

- **Do not spend a counted rare as the base** (Crescent Axe, Channeler's Trident, Astora's and similar).
- Two different grips or variants of one result count as one weapon (VANILLA).

## The 47 weapons

| Weapon | Best source (DATA) | Run |
|---|---|---|
| Priscilla's Dagger | cut Priscilla's tail | 1 |
| Silver Knight Straight Sword | corpse, Anor Londo 513, 135, 223; 2% drop | 1 |
| Astora's Straight Sword | Darkroot 175, -10, -30 | 1 |
| Drake Sword | shoot the Hellkite's tail, Undead Burg bridge | 1 |
| Stone Greatsword | Shiva 15,000; 3% stone knights | 1 |
| Moonlight Greatsword | cut Seath's tail | 1 |
| Dragon Greatsword | cut the Everlasting Dragon's tail (Ash Lake) | 1 |
| Dragon King Greataxe | cut the Gaping Dragon's tail | 1 |
| Black Knight Sword | 20%: one-time knights (Burg and Parish, Asylum return), then respawning ones in Demon Ruins/Izalith and the Kiln | 1, Kiln farm |
| Black Knight Greatsword | 20%: Burg and Parish knight, then the Kiln | 1, Kiln farm |
| Black Knight Greataxe | 20%: Catacombs knight, then the Kiln | 1, Kiln farm |
| Black Knight Halberd | certain: corpse, Izalith 380, -369, 315 | 1 |
| Black Knight Shield | 5% from any Black Knight, Kiln farm | 1 |
| Silver Knight Spear | 2% Silver Knights, Anor Londo | 1 |
| Silver Knight Shield | 1% Silver Knights | 1 |
| Gravelord Sword | join Gravelord Servant | 1 |
| Dark Hand | join Darkwraith (Kaathe) | 1 |
| Velka's Rapier | Painted World -29, 102, 856 | 1 |
| Crescent Axe | Patches 10,000 (one); 10% hollow cleric | 1 |
| Grant, Sanctus | Paladin Leeroy, invader in the Tomb of the Giants | 1 |
| Dragon Tooth, Havel's Greatshield | Havel in **Ash Lake**, with the whole Havel set (event 11322080) | 1 |
| Channeler's Trident | corpse, Archives 379, 260, 564; 1% drop | 1 |
| Giant's Halberd | Giant Blacksmith 5,000 | 1 |
| Dragonslayer Greatbow | Anor Londo 449, 144, 269 | 1 |
| Crest Shield | Asylum -18, 185, -20 | 1 |
| Dragon Crest Shield | Valley side 20, -155, -63 | 1 |
| Stone Greatshield | Darkroot 161, -78, -16 | 1 |
| Effigy Shield | Tomb of the Giants 87, -206, 69 | 1 |
| Bloodshield | **Tomb of the Giants** 84, -210, 12 | 1 |
| Black Iron Greatshield | Tarkus, a hostile NPC in **Anor Londo** 504, 141, 223 (also his set and a Greatsword) | 1 |
| Greatsword of Artorias (true and cursed), Greatshield of Artorias, Great Lord Greatsword, Quelaag's Furysword, Chaos Blade, Golem Axe, Dragon Bone Fist, Dragonslayer Spear, Smough's Hammer, Lifehunt Scythe, Butterfly Horn, Crystal Ring Shield, Darkmoon Bow, Tin Darkmoon Catalyst | boss souls, above | 1 and 2 |

## Embers and slabs per run

| Ember | Place (DATA) |
|---|---|
| Large | Depths -130, -98, -38 |
| Very Large | New Londo 81, -148, 24 |
| Crystal | Duke's Archives 401, 230, 566 |
| Large Magic | Duke's Archives 289, 388, 534 |
| Enchanted | Darkroot 200, 33, 67 (tower after the Butterfly, with the Crest of Artorias and Grass Crest Shield) |
| Divine | Undead Parish side 17, 5, -18 |
| Large Divine | Tomb of the Giants 66, -201, 155 |
| Dark | Painted World -41, 63, 888 |
| Large Flame | Demon Ruins 413, -304, 44 |
| Chaos Flame | Demon Ruins 129, -354, -4; from run 2 this chest is a mimic that drops it |

One of each per run. WIKI: embers must be collected again every run.

| Slab | Certain copies per run (DATA) | Needed for the achievements |
|---|---|---|
| Titanite | 6: Painted World -21, 86, 851; Township 936, -366, 946; Siegmeyer's story (one, by either outcome); Stray Demon in the Asylum; the eight Scorched Knight souls; Dream of Gwyn. Also **unlimited at the Giant Blacksmith, 100,000** | 3 (Strongest, Crystal, Lightning) |
| Blue | 3: DLC 996, -397, 884; Archives 273, 284, 526 and 256, 160, 683 | 2 (Magic, Enchanted) |
| White | 3: DLC 884, -525, 893; Tomb 84, -192, 98 and -96, -255, -61 | 2 (Divine, Occult) |
| Red | 2: Izalith 409, -384, 289; Centipede Demon's cut limb (event 11415386) | 2 (Fire, Chaos) |

- **Red has no spare.** Only a 0.2% drop from one Demon Ruins/Izalith enemy type (npc 324000, 324001) adds more. The Snuggly trade row for a Red Slab exists in the data as in vanilla, but its trade item could not be tied to anything obtainable.
- A Kiln corpse at 244, -94, 134 also points at a slab. Not proven lootable.

### Materials for all ten paths, one weapon each (material rows unchanged, start levels DATA)

| Path | Start | Total |
|---|---|---|
| Strongest +15 | - | 9 shards, 9 large, 7 chunks, 1 slab |
| Crystal, Lightning +5 | **+5** | each 9 shards, 8 chunks, 1 slab (no large shards) |
| Raw +5 | +5 | 9 shards, 10 large |
| Magic, Divine, Fire +10 | +5 | each 9 shards, 10 green, 7 coloured chunks, 1 coloured slab |
| Enchanted, Occult, Chaos +5 | first path at +5 | each 9 shards, 10 green, 8 coloured chunks, 1 coloured slab |
| **Sum** | | 90 shards, 19 large, 23 chunks, 60 green, 15 blue, 15 white, 15 red chunks, 3/2/2/2 slabs |

The Giant Blacksmith sells shards 800, large 3,800, green 4,800, twinkling 8,000, **chunks 10,000** and slabs 100,000 without limit. Coloured chunks are not sold.

**Bows, crossbows and 29 ordinary shields can no longer be infused at all** (DATA). Use a melee weapon for each path.

## Only in later runs

The gate is a script flag set at the start of each run (DATA: 11812000 run 2 on, 11812040 run 3 on, 11812060 run 4 on). No shop row uses the vanilla run counter. Items stay available in every later run as well.

### Run 2 on

| Item | Source |
|---|---|
| Fairy Dust | Priscilla |
| Moonlight Cascade | Moonlight Butterfly |
| Gravelord's Flame | Pinwheel |
| Chaos Combustion | Ceaseless Discharge |
| Homing Bolt | Ornstein and Smough, **only if Ornstein dies last** |
| Moonlight Soulmass | Gwyndolin |
| King's Wrath | Four Kings |
| Crystalline Outburst | Seath |
| Dark Hail | Manus |
| Black Dragon's Tempest | Kalameet |
| Endless Arrow | Sen's Fortress 88, 22, 257 |
| Endless Lightning Spear | Ash Lake -582, -414, -134 (guarded) |
| Endless Fireball | Quelana, 10,000 |
| Life Ring+1 | Painted World -23, 78, 869; or Darkroot event 11202110 in place of the Divine Blessing |
| Covetous Silver Serpent Ring+1 | Depths -136, -98, -26 |
| Cursebite Ring+1 | giant rat in the Depths, in place of the Blighttown Key |
| Bloodbite Ring+1 | Bell Gargoyles |
| Poisonbite Ring+1 | Blighttown -289, -147, 50 |
| Ring of Steel Protection+1 | Sen's Fortress 87, 38, 287 |
| White Seance Ring+1 | Catacombs 57, -111, 247 |
| Chloranthy Ring+1 | invader in the Tomb of the Giants at 78, -207, 32, only while Nito lives (event 11312070) |

Not unique but new in run 2: Master Key corpse at Firelink, a second chance at the Thorns set from Kirk in Blighttown once his three earlier invasions are done (flags 11000810, 11410810, 11410811), extra knives, vessels and titanite.

### Run 3 on

| Item | Source |
|---|---|
| Life Ring+2 | Painted World -35, 63, 893 |
| Ring of Steel Protection+2 | Burg and Parish -27, 9, -110 (guarded) |
| Covetous Silver Serpent Ring+2 | Oolacile 891, -400, 930 |
| White Seance Ring+2 | Archives 304, 289, 513, in place of Twin Humanities |
| Chloranthy Ring+2 | Darkroot 166, -33, -176 |

### Run 4 on

Oswald, 100,000 each, **500,000 in all**: Life+3, Chloranthy+3, Steel Protection+3, Covetous Silver Serpent+3, White Seance+3.

- White Seance+3 points at the +2 effect, so it does nothing more (DATA, a mod bug).
- **Risk**: Life+3 and Silver Serpent+3 share one shop row id (4412). One of them may not appear in the shop. Life+3 also shares its stock flag with Oswald's Purging Stones. Test in play.

### Things gone or changed from run 2

- Firelink Gold Pine Resin chest, the Darkroot Oolacile Ivory Catalyst chest and the Chaos Flame Ember chest become mimics.
- **The Blighttown Key is not dropped by the Depths rat from run 2** (Cursebite+1 instead).
- Centipede Demon fight starts two demons; the second Gargoyle joins earlier; Depths enemies are swapped wholesale.
- From run 2 **one bell opens Sen's gate** (DATA: both bell events set flag 11500200 alone when the run 2 flag is on). In run 1 both are needed, for the gate and for the ring of light to Anor Londo.

## Collectible scope

| Group | Count and content |
|---|---|
| New spells | 30. Run 1 (17): Festering Weapon, Ire of Flames, Soothe, Time Distortion, Holy Weapon, Death's Feast, Sacred Oath, Weight of the Void, Slumbering Flame, Bursting Fire, Bouncing Soul Orb, Soul Stake, Congregation, Meltdown, Crackling Storm, Searing Flux, Quelaag's Fury. Run 2 (13): table above. Replaced: Dark Orb is Poverty, Dark Fog is Suffocate (a pyromancy). Newly obtainable: Escape Death |
| New rings | 14: Untouchable, Red-Blossom, Knight King, Fragile Crystal, Red-blue Tearstone, Ignorance, Golden-Feather, Soulfire, Eye of Madness, Onyx Abyss, Elder Twin and Junior Twin, Cursed, Starvation |
| Upgraded rings | 18 rows: +1 to +3 of Life, Chloranthy, Steel Protection, Covetous Silver Serpent, White Seance; +1 only of Bloodbite, Poisonbite, Cursebite |
| New weapons | 2: **New Londo Reaver** (missable, below), Oil Stick (New Londo 19, -157, 74; 1% drop) |
| New armour | none (DATA). All vanilla sets keep a source |
| Weapons with no source now | Occult Club, Crystal Knight Shield |
| Keys | the vanilla keys, plus Key to Izalith (Eingyi 50,000). Residence Key is now a corpse in the Burg, Crest of Artorias a chest with the Enchanted Ember, Master Key costs 5,000 at Domhnall. Lift Chamber Key: no reachable source, unused in vanilla too |
| Tools | Dark Estus Flask, Leather Pouch, Pulsating Eye of Death, Ember of Valor, Vial of Pygmy Blood, Ticking Trinket, Eye of Chaos, Twin-Eye Orb, Soul of an Ancient Dragon, usable Broken Pendant |
| Flints | 7, each opens ammo in shops (systems.md) |
| Bronze coins | 16, for 16 ferrymen |
| Estus | Fire Keeper Souls 7 per run: Parish 14, 44, 135; Lautrec; Anor Londo keeper; Blighttown -197, -169, 63; Fair Lady; New Londo event 11602990; Archives 357, 230, 513. Two of them mean killing a fire keeper |

### Easy to lose

- **New Londo Reaver**: enter the Abyss wearing the Dark Mask or the Onyx Abyss Ring **before killing the Four Kings**, wait for all four and let them speak, then kill Gwyndolin and return dressed the same way. Gives the Reaver and strengthens the Onyx Abyss Ring (DATA: 11602000, ends on flag 13). **Killing Gwyndolin before the first visit also locks it.**
- Path of the Dragon now takes **Ancient Blood**, not scales: the Dragon Torso Stone comes at **4** (vanilla 30 scales), next ranks 2 and 6 (DATA). A run holds exactly 6: Hellkite, Painted World dragon, Gaping Dragon, Priscilla, Kalameet, Valley of Drakes dragon. Do not sell them.
- Ring of the Cursed (Ingward, 8,000) and Vial of Pygmy Blood (Kaathe, 5,000) share a stock flag, so buying one probably marks the other as sold out. Take the ring in one run, the Vial in the next.
- Eight Scorched Knight souls: hand all over for the Ember of Valor and a slab. Using one for its 10,000 souls loses the reward for that run.

## Unknown

- Whether a reinforced base weapon is accepted for boss weapons. Tried: origin rows only name +0.
- Whether the duplicate shop row hides Life+3 or Silver Serpent+3. Tried: row order and ids; needs the game.
- Whether the Kiln corpse slab can be taken, and whether it repeats (its lot has no once-only flag).
- Which script flags survive the Trinket. The run flags prove the run counter does; contract and Dream of Gwyn flags are untested.
- Red Slab trade at Snuggly: slot and lot are unchanged from vanilla, the accepted item was not identified.
