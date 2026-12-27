# Systems: Prepare to Die Again 9.4.2

Tags: DATA (mod files), WIKI, GUIDE, VANILLA, INFERRED. "Unchanged" means the data rows were compared with vanilla and match. Percentages are multipliers read from the effect rows.

## Contract of Caitha (optional harder mode)

- **Source**: put in your bag about two seconds after the game starts. It comes back whenever you hold neither the contract, nor the Pale Tearstone, nor the curse (DATA: common 776999).
- **Sign it** by using the item. You then get the Pale Tearstone. Crushing that lifts the curse (DATA: 777999, 778999, effect 9020). WIKI calls the stone "Tear of Caitha"; same item.
- **Crushing costs**: the stone's effect row also clears carried souls and touches humanity (clearSoul 1, humanity field 99). Spend souls and humanity first. That both are lost is INFERRED from the fields.

| While signed (DATA, effect 9008) | |
|---|---|
| Maximum HP | x0.75 (**WIKI says -50%; the data says -25%**) |
| Damage taken, all types | +30% |
| Physical, magic, fire, lightning attack | -20% |
| Stamina recovery | -20 points (base 45, VANILLA) |
| Weapon durability | -40 |
| Poison, toxic, bleed, curse resistance | halved |
| Souls gained | **+25%** |

- **Reward**: finish a run with the contract honoured. It must be signed **before the Asylum Demon dies** and the stone never crushed. At the ending the curse is lifted, the stone is taken, and you become Caitha's Champion (DATA: flags 16, 22, 30; 781999, 782999).
- **What the reward does**: 1 HP back every 2 seconds (effect 9056). Its row also zeroes the equip load multipliers, whose result in play is unknown.
- **Nothing is locked to it**: no achievement, item, door or NPC checks those flags (DATA).
- **For the route**: skip it, or sign it only in a later run. If signed after the Demon, it is only a penalty with 25% more souls.

## New tools

| Item | What it does | Source |
|---|---|---|
| Ticking Trinket | starts the next run two seconds after use, and removes the Broken Pendant. **Endings no longer start it** (DATA 930) | Firelink after an ending (event 11022130) |
| Leather Pouch | toggles open or closed. Open: each death adds 1 Inner Soul Fragment. Closed: a death removes them all (DATA 950). A death counter only; nothing takes the fragments | Asylum corpse -14, 185, -30, just outside the cell |
| Pulsating Eye of Death | marks the current area as infected, once per area (DATA 920). Extra red phantoms come (WIKI) | Asylum -14, 185, -38 |
| Ember of Valor | endless Homeward Bone (same effect row as the bone) | hand 8 Scorched Knight souls to the knight in the Burg/Parish map (event 11012070); a Titanite Slab comes with it |
| Dark Estus Flask | costs 1 humanity a use, no charges. Heals 2% of max HP per tick for half a second, about 30% if it ticks every frame (INFERRED) | New Londo 81, -163, 17 |
| Vial of Pygmy Blood | one bonfire use: puts that fire **out** and gives humanity (+2 in effect 9100). Do not use it on a needed bonfire | Kaathe 5,000, one (WIKI says 10,000) |
| Broken Pendant | now usable: warps from the DLC back to Darkroot (DATA 990). GUIDE says the only way out is a coin or the coffin, which this corrects | with the usual pendant source |
| Eye of Chaos | needed for Quelana to show in Quelaag's Domain | Ceaseless Discharge, certain |
| Key to Izalith | opens the Demon Ruins shortcut gate | Eingyi 50,000 |
| Congregation | miracle, 18 Faith, 2 slots, 4 uses. Summons one ally for 20 seconds, chosen by area; ally moves 10% faster. All 17 maps have one (DATA 860) | Asylum starting cell, on the **return** visit side of the cell -14, 185, -47 |

### Deformed Bronze Coins

16 ferrymen take one coin each, and 16 coins exist per run (DATA; WIKI's list of 9 is incomplete). A paid ferryman stays open.

| Area | Coins at |
|---|---|
| Firelink | -39, -50, -3; -27, -63, 148; -15, -40, 105 |
| Burg and Parish | -2, -5, -99; Undead Merchant 1,000 (one, WIKI says two); statue event 11012100 |
| Depths | -137, -95, -3 |
| Darkroot | 137, -16, -154 |
| Blighttown | -354, -215, 100; -171, -168, 52 |
| Great Hollow | -328, -262, 138 |
| Painted World | -40, 56, 923 |
| Valley of Drakes | 22, -155, -70 |
| Catacombs, Tomb | 45, -119, 203; 87, -202, 31 |
| Oolacile | 966, -405, 924 |

Ferrymen per map: Depths 1, DLC 2, Catacombs 2, Tomb 1, Great Hollow/Ash Lake 2, Demon Ruins/Izalith 2, Sen's 1, Anor Londo 1, New Londo 1, Archives 3. Destinations: WIKI `systems.md`.

## Area hazards (new, DATA)

An on-screen message appears about 5 seconds after exposure. The GUIDE's "frost" and "Abyss debuff" are two of four.

| Hazard | Where | Effect | Countered by |
|---|---|---|---|
| Toxic air | Blighttown and Quelaag's map | 2 HP a second | any one helmet from list A |
| Biting cold | Painted World; parts of Crystal Cave | 1 HP every 2 s, stamina recovery -20, equip limit x0.8 | body from list B **and** legs from list C; or a pyromancy flame in hand, Great Lord Greatsword, Soulfire Ring, or a weapon under Charcoal Pine Resin |
| Scorching heat | Demon Ruins and Izalith | 0.4% HP every 1.5 s, physical, magic and lightning attack -30%, durability -20 | helmet from list D **and** body from list E; or Black Knight Helm or Armor, Dingy Robe, Gwyn's crown or robe, Gold-Hemmed Black Cloak, an ascended flame, or Flash Sweat active |
| Dark of the abyss | parts of the Chasm | 1% HP a second, damage taken **+50%** | Covenant of Artorias, Onyx Abyss Ring, or one of: Dark Mask, Mask of the Sealer, Sunlight Maggot, Crown of the Dark Sun, Helm or Armor of Artorias, Crimson Robe, Witch Cloak, Bloated Heads |

- **A (air)**: Thief Mask, Shadow Mask, Dark Mask, Sack, Paladin, Smough's, Six-Eyed, Favor, Wise, Stone, Crystalline, Sealer, Thorns, Painting Guardian, Ornstein's, Xanthous, Black Knight, Brass, Giant, Mother/Father/Child masks, Fang Boar, Artorias, Porcelain, Gough's, Guardian.
- **B (cold body)**: Cleric, Elite Cleric, Hard Leather, Black Leather, Elite Knight, Wanderer, Eastern, Paladin, Dark, Channeler, Crystalline, Sun, Tattered Robe, Xanthous, Moonlight, Lord's Blade, Chester's.
- **C (cold legs)**: the matching legs of most of those, plus Catarina, Brigand, Holy, Witch, Steel, Heavy Boots.
- **D (heat head)**: Catarina, Brigand, Black Iron, Smough's, Thorns, Dingy, Havel's, Brass, Golem.
- **E (heat body)**: Catarina, Black Iron, Smough's, Stone, Crimson, Thorns, Tattered, Ornstein's, Havel's, Brass, Guardian.
- Cheapest answers: Thief Mask for Blighttown; a pyromancy flame in the off hand for the cold; Covenant of Artorias for the Chasm. The Cleric or Elite Knight set covers the cold too.

## Combat rules

### Parry

- **Medium shields cannot parry; they bash** (DATA: parry switched off, new move category). Lost it: East-West, Wooden, Heater, Knight, Tower Kite, Grass Crest, Hollow Soldier, Balder, Crest, Dragon Crest, Silver Knight, Black Knight, Caduceus Kite, Sanctus, Bloodshield.
- **Shields that still parry**: Small Leather, Leather, Large Leather, Target, Buckler, Cracked Round, Plank, Caduceus Round, Warrior's Round, Red and White Round, Iron Round, Spider, Sunlight, Gargoyle's, Effigy.
- **Weapons that parry**: daggers, curved swords, katanas, thrusting swords, fists, claws, Dark Hand, whips, Gold and Dark Silver Tracer.
- **Never**: greatshields, Crystal Ring, Spiked, Crystal, Pierce.

### Backstab and riposte

- **Black Knights and Silver Knights cannot be backstabbed or riposted** (DATA: throw distance set to 0).
- **Gwyn cannot be riposted** (DATA). The vanilla parry strategy fails.
- Man-serpent class enemy c2690 lost the riposte too, not the backstab.
- All other pairs are unchanged.

### Status

- **Poison and toxic make the victim take 20% more damage** of all types on nearly every source, on you and on enemies (DATA; WIKI says "lowers defences").
- **Human form gives +5% souls** (DATA 779999). WIKI adds +20% HP, not found in that effect.
- Flash Sweat: fire damage to 20% for 15 s (vanilla 55%, 60 s). Transient Curse: 60 s (vanilla 300 s). Replenishment: 80 HP every 5 s for 120 s.
- No fast middle roll: WIKI says 25 to 50% load rolls like fast. In the data only movement row 5 changed: walk a third slower, run a tenth slower, sprint a third slower. INFERRED to be the overloaded row. Stay under 50%.

## Stats and scaling

- **Strength and Dexterity**: soft cap moved from 40 to **50**. Scaling reached: 5% at 10, 50% at 20, 85% at 50, 100% at 99 (vanilla 85% at 40). Useful targets: 20, then 50.
- **Pyromancy flame now scales with Intelligence and Faith together** (DATA: vanilla gave a flat bonus from flame level alone).

| Flame | Int / Faith scaling (vanilla flat value) |
|---|---|
| +0 | 10 / 10 (0) |
| +5 | 35 / 35 (25) |
| +10 | 60 / 60 (55) |
| +15 | 85 / 85 (90) |
| Ascended +0 to +5 | 90 to 100 each (96 to 130) |

  The curve gives 40% of that at 20, 55% at 30, **95% at 40**, 100% at 99. So a pyromancer wants **40 Intelligence and 40 Faith**. With low stats, pyromancy is weaker than vanilla until high flame levels.
- **Bows and crossbows** now do more base damage and weigh more; crossbows gain Strength and Dexterity scaling (vanilla none) but weaker upgrade multipliers (1.1 to 3.0 instead of 1.7 to 6.2).
- **Stat needs lowered** on the heavy and rare weapons. Largest: Smough's Hammer Str 58 to 36, Grant 50 to 35, Dragon Greatsword 50 to 40, Demon's Greataxe 46 to 36, Demon Great Machete 40 to 32, Dragonslayer Spear Str 24 to 12 with 12 Faith (new), Silver Knight Spear Str 10 with 15 Faith (new), Silver Knight Straight Sword 12/10 with 8 Faith (new), Drake Sword Str 10 Dex 16, Stone Greatsword Str 32 with 15 Int (new). Raised: Heavy Crossbow Str 25, Black Bow of Pharis Dex 27, Black Knight Halberd Str 20 Dex 32.
- Drake Sword is 150 physical + 100 fire (vanilla 200 physical). Dragon King Greataxe 250 (vanilla 380) but now scales and applies poison. Priscilla's Dagger 90. Astora's 100 physical + 100 lightning, with slow healing below half HP. Black Knight weapons add 30 to 40 fire.

## Upgrades

| Path | Starts from | Vanilla | Ember |
|---|---|---|---|
| Normal to +15 | - | same | Large at +5, Very Large at +10 |
| **Crystal, Lightning** | **+5** | +10 | Crystal for Crystal, none for Lightning (VANILLA) |
| Raw | +5 | same | Large |
| Magic, Divine, Fire | +5 | same | none to +5; Large Magic, Large Divine, Large Flame from +5 |
| Enchanted, Occult, Chaos | parent path +5 | same | Enchanted, Dark, Chaos Flame |
| **Boss weapon** | **+0** | +10 | none; 1 boss soul, 5,000 |

- Material amounts and prices are unchanged (DATA). Totals: endgame.md.
- **No infusion at all** for every bow and crossbow and for 29 common shields (all the standard small, medium and most great shields) (DATA).
- WIKI contradicts itself on embers; the data shows vanilla costs with only the changes above.

## Classes and gifts (DATA, matches WIKI)

All classes start holding a **Straight Sword Hilt**. The real gear is on the Asylum corpses, one weapon, one shield and one tool per class, at 39, 195, 17; 38, 193, -12; -10, 209, -32.

| Class | SL | Vit | Att | End | Str | Dex | Res | Int | Fth | Asylum weapon | Shield | Extra |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Warrior | 4 | 11 | 8 | 12 | 13 | 13 | 11 | 9 | 9 | Battle Axe | Heater | - |
| Knight | 4 | 13 | 10 | 10 | 13 | 12 | 10 | 8 | 10 | Partizan | Tower Kite | Talisman, knows Heal |
| Wanderer | 4 | 10 | 11 | 10 | 10 | 14 | 12 | 11 | 8 | Falchion | Leather | - |
| Thief | 5 | 8 | 11 | 11 | 9 | 15 | 10 | 12 | 11 | Bandit's Knife | Target | Master Key **not** included |
| Bandit (WIKI: Mercenary) | 7 | 10 | 8 | 12 | 16 | 10 | 20 | 5 | 8 | Bastard Sword | Large Leather | Chain set |
| Hunter | 4 | 11 | 9 | 11 | 12 | 14 | 11 | 9 | 9 | Estoc | Caduceus Round | Short Bow, 30 small arrows |
| Sorcerer | 1 | 9 | 15 | 8 | 8 | 12 | 8 | 15 | 8 | Mail Breaker | Small Leather | Catalyst, Soul Arrow |
| Pyromancer | 1 | 9 | 11 | 10 | 11 | 14 | 10 | 10 | 8 | Whip | Cracked Round | Flame, Fireball |
| Cleric | 2 | 10 | 12 | 9 | 12 | 9 | 10 | 8 | 14 | **Mace** | East-West | Canvas Talisman, Heal, Force |
| Deprived | 1 | 10 | 10 | 10 | 11 | 11 | 11 | 10 | 10 | Broken Straight Sword | Plank | - |

- The Cleric finds a Mace, not only the talisman WIKI lists. NEXUS's "winged spear" for the Knight is a Partizan in this version; it needs Str 13 Dex 12, which the Knight has.
- Parrying shields at the start: Wanderer, Thief, Bandit, Hunter, Sorcerer, Pyromancer, Deprived. Not Warrior, Knight or Cleric.
- The Hilt at +0 is a valid base for the true Greatsword of Artorias. **Keep it.**

| Gift | Contents |
|---|---|
| Goddess's slot | Purging Stone |
| Firebombs | 10 Black Firebombs |
| Binoculars slot | Ring of Sacrifice |
| Pendant slot | Weapon Smithbox |
| Next | 3 Titanite Shards |
| Master Key slot | White Seance Ring. The class table holds id 114, that ring |
| Tiny Being's slot | Red-Blossom Ring |
| Old Witch's slot | Large Soul of a Proud Knight |

Slot labels follow the vanilla order and are INFERRED; contents are DATA. **No Master Key as a gift.** It costs 5,000 at Domhnall in the Depths.

## Rings

### New (DATA)

| Ring | Effect | Place |
|---|---|---|
| Red-Blossom | heals 1% max HP every 6 s | Catacombs 16, -115, 253, or gift |
| Untouchable | +15% all attack at full HP (WIKI 10%) | Darkroot 200, -16, -183 |
| Knight King | double stamina damage | Sen's 83, 77, 223 |
| Fragile Crystal | +25% all attack, durability -25 | Archives 275, 263, 641 |
| Red-blue Tearstone | max HP to **25%**, +40% attack and defence | Tomb 67, -207, 86 |
| Ignorance | periodic short invulnerability (WIKI; data holds only a special state) | Royal Wood 885, -308, 864 |
| Golden-Feather | equip limit +60%, physical defence -25% | Painted World -30, 58, 869 |
| Soulfire | +50 magic and +50 fire on the right weapon, souls halved, stops the cold | Demon Ruins 154, -341, 69 |
| Eye of Madness | +50% magic, fire and lightning attack, +50% damage taken, resistances to 20% | Valley 120, -152, -23 |
| Onyx Abyss | lose 0.3% HP every 5 s, hits give 2 souls and cost 2 HP; humanity items give 1 extra but cost 50% HP. Upgraded: 5 souls, **heals** 2 HP a hit, max HP +10%, heals 0.3% every 5 s | New Londo 67, -164, 26; upgrade: endgame.md, New Londo Reaver |
| Elder Twin | below half HP only: guard stamina field x1.1, taken as blocks costing about 10% less (WIKI agrees) | Painted World twins event 11100910 |
| Junior Twin | stamina recovery +11; with Elder Twin, enemies see you 80% worse | same |
| Cursed | hit ghosts | Ingward 8,000 |
| Starvation | **souls x2, but any death loses them all for good** | Gaping Dragon (event 970, lot 2500) |

### Upgraded

| Ring | Base | +1 | +2 | +3 |
|---|---|---|---|---|
| Life (was Tiny Being's) | HP +5% | +7.5% | +12.5% | +15% |
| Chloranthy | stamina +20 | +23 | +25 | +27 |
| Steel Protection | physical defence +50 | +60 | +70 | +80 |
| Covetous Silver Serpent | souls +20% | +25% | +30% | +35% |
| White Seance | 1 slot | 2 | 3 | 3 (bug) |
| Bloodbite, Poisonbite, Cursebite | x4 | x4.5 | - | - |

### Changed old rings

Havel's: equip limit **+20%** (vanilla +50%). Darkmoon Seance: 2 slots (vanilla 1). Dusk Crown: HP x0.67 (vanilla x0.5). Old Witch's: +10 fire attack and +5% fire defence added. All others have unchanged effects. Dark Wood Grain below 25% load only (WIKI). Several moved: pickups.md.

## Spells

### Old spells with changed needs (Int / Faith)

| Spell | Now | Spell | Now |
|---|---|---|---|
| Soul Spear | 30 | Crystal Soul Spear | 38 |
| White Dragon Breath | 36, 2 slots | Cast Light, Chameleon | 10, 12 |
| Resist Curse, Remedy | 13 | Dark Bead | 24 |
| Pursuers | 32, 1 slot | Heal | 0/10, 4 uses |
| Homeward | 0/22 | Sunlight Spear | 0/40 |
| Escape Death | 0/45, 2 slots | Fireball | 6/6 |
| Fire Orb | 8/8 | Great Fireball | 12/12 |
| Firestorm | 18/0 | Fire Tempest | 24/0 |
| Fire Surge | 14/0 | Fire Whip | 14/8 |
| Combustion | 10/10 | Great Combustion | 14/14 |
| Poison, Toxic Mist | 0/10, 0/15 | Acid Surge | 0/13 |
| Iron Flesh | 11/0 | Flash Sweat | 0/6 |
| Undead Rapport | 10/0 | Power Within | 0/11 |
| Black Flame | 18/18, 2 slots | Suffocate | 0/24 |

- Chaos pyromancies still need nothing. Gravelord dances: 3 uses (vanilla 40) but each cast spreads five extra pillars.
- To cast every spell: **42 Intelligence** (Moonlight Soulmass) and **48 Faith** (Soothing Sunlight). Owning them is enough for achievements.
- Damage changes: Soul Spear 280 (300), Crystal Soul Spear 340 (360), Lightning Spear 240 (270), Dark Bead 4 shots (7) and slower. Most dark spells now cost about 8% HP per cast; Poverty costs 1,000 souls.

### New spells (DATA; damage is the base number before catalyst or flame scaling)

| Spell | Type | Int/Faith | Slots | Uses | Effect | Place |
|---|---|---|---|---|---|---|
| Festering Weapon | sorcery | 16/0 | 1 | 3 | 60 s weapon poison | Blighttown -218, -150, 104 |
| Bouncing Soul Orb | sorcery | 15/0 | 1 | 15 | 4 orbs, 80 magic | Sen's 85, 69, 265 |
| Soul Stake | sorcery | 20/0 | 2 | 8 | 5 stakes, 80 magic | New Londo 51, -142, 34 |
| Weight of the Void | sorcery | 30/0 | 1 | 3 | 5 x 250 physical, costs 8% HP | Township 935, -379, 878 |
| Moonlight Cascade | sorcery | 28/0 | 1 | 10 | 5 x 150 magic | run 2 |
| Endless Arrow | sorcery | 30/0 | 2 | no limit | 130 magic | run 2 |
| Fairy Dust | sorcery | 32/0 | 1 | 8 | 5 x 100 magic | run 2 |
| Dark Hail | sorcery | 35/0 | 2 | 3 | 20 x 150 physical + 150 magic | run 2 |
| King's Wrath | sorcery | 38/0 | 1 | 4 | 100 magic, long lasting | run 2 |
| Crystalline Outburst | sorcery | 40/0 | 1 | 10 | crystal field, 400 magic | run 2 |
| Moonlight Soulmass | sorcery | 42/0 | 1 | 5 | 400 magic | run 2 |
| Ire of Flames | pyromancy | 10/20 | 1 | 5 | 175 fire bursts | Demon Ruins 231, -283, 57 |
| Slumbering Flame | pyromancy | 16/10 | 1 | 20 | fire trap for 20 s, 180 | Blighttown -129, -215, 176 |
| Bursting Fire | pyromancy | 18/12 | 1 | 5 | 3 x 150 fire | Izalith 373, -378, 373 |
| Meltdown | pyromancy | 25/25 | 1 | 5 | 290 fire | Izalith 582, -444, 446 |
| Searing Flux | pyromancy | 24/0 | 1 | 20 | 60 physical + 80 fire, costs HP | Kalameet, every run (lot 2710) |
| Quelaag's Fury | pyromancy | 12/12 | 1 | 3 | 60 s, +105 fire on weapon, scales | Quelaag, every run |
| Chaos Combustion | pyromancy | 0/0 | 2 | 4 | 325 fire + lava | run 2 |
| Endless Fireball | pyromancy | 15/15 | 2 | no limit | fire, number not found | run 2 |
| Black Dragon's Tempest | pyromancy | 25/25 | 2 | 2 | 3 x 150 + 150 magic | run 2 |
| Holy Weapon | miracle | 0/14 | 1 | 3 | 60 s, +70 physical, small HP return | Anor Londo 518, 152, 223 |
| Death's Feast | miracle | 0/18 | 1 | 12 | 30 + 80 magic, 70 bleed | Tomb -104, -248, -43 |
| Congregation | miracle | 0/18 | 2 | 4 | ally for 20 s | Asylum |
| Soothe | miracle | 0/22 | 2 | 2 | enemies ignore you for 15 s | Ash Lake -506, -413, -10 |
| Homing Bolt | miracle | 0/25 | 1 | 10 | 240 lightning, homing | run 2 |
| Endless Lightning Spear | miracle | 0/25 | 2 | no limit | 220 lightning | run 2 |
| Sacred Oath | miracle | 0/30 | 2 | 3 | 40 s, +20% attack, +30% defence | Painted World -48, 52, 930 |
| Crackling Storm | miracle | 0/32 | 1 | 3 | many 20 lightning hits | Anor Londo, npc 278010 drop |
| Time Distortion | miracle | 0/35 | 2 | 3 | enemies at 40% speed for 12 s | Tomb 76, -214, 44 |
| Gravelord's Flame | miracle | 0/38 | 1 | 8 | 350 fire | run 2 |

## Covenants

- Joining, first rewards and dialogue conditions match vanilla except the Dragon (DATA).
- **No rank farming**: Oswald sells Sunlight Medals, Eyes of Death and Souvenirs of Reprisal at 4,000 each without limit. Ten Souvenirs for Darkmoon Blade is 40,000 souls.
- **Path of the Dragon**: ranks at 2, 4 and 6 **Ancient Blood** instead of 10, 30 and 80 scales. Torso Stone at 4. Dragon Scales are no longer accepted.

## Flints and ammo

Holding a flint is enough: it opens an endless 99-stock line at the ammo sellers (DATA 880). Nothing is handed over.

| Flint | Place | Opens (price each) |
|---|---|---|
| Dense | Burg/Parish 21, 0, -96 | Blunt Bolt 10 |
| Explorer's | Darkroot 198, -8, 7 | Fire Arrow 100, Soul Bolt 100 |
| Muddy | Blighttown -105, -215, 141 | Poison Arrow 20 |
| Gleaming | Anor Londo 432, 127, 290 | Moonlight Arrow 150, Lightning Bolt 200 |
| Sharp | Painted World 7, 49, 878 | Lacerating Arrow 200 |
| Chaotic | Demon Ruins 194, -360, 118 | Exploding Bolt 150 |
| Corroded | Chasm 866, -447, 922 | Abyssal Bolt 300, Haunting Arrow 300 |

Sellers: Andre, Domhnall (part), Rickert, Vamos, Giant Blacksmith, the Sen's merchant (part). Small arrows and bolts cost 10 everywhere.

## Shops: only what changed

Seller names per row range follow vanilla; the ranges the dialogue opens are the same (DATA). Unlisted stock and prices are unchanged.

| Seller | Changes (price, stock) |
|---|---|
| Undead Merchant (Burg) | **Residence Key gone**, instead 5 Soul of a Proud Knight 2,200; Deformed Bronze Coin 1,000 (1); Lightning Urn 1,300; Black Firebomb 600; Green Blossom 1,100 |
| Undead Merchant (female) | 5 Soul of a Proud Knight 2,200 instead of Humanity; Lightning Urn; Black Firebomb; Green Blossom; Whip 300 |
| Andre | **Watchtower Basement Key 10,000 instead of the Crest of Artorias**; smithboxes and Repairbox 1,000 (vanilla 2,000) |
| Domhnall | Master Key 5,000 (as vanilla row); 5 Soul of a Great Hero 22,000 instead of Gold Pine Resin; Moonlight Globe 1,800 |
| Shiva | Server 10,000 instead of Flamberge; Stone set 8,000 a piece |
| Rickert | Pale Pine Resin 1,000; all ammo |
| Ingward | Ring of the Cursed 8,000 |
| Eingyi | Key to Izalith 50,000 |
| Quelana | Endless Fireball 10,000 (run 2 on) |
| Petrus | Divine Caestus 5,000; Divine Morning Star 10,000 |
| Oswald | Rare Ring of Sacrifice 15,000 instead of Poisonbite Ring; Velka's Talisman 10,000 (5,000); Sunlight Medal, Eye of Death, Souvenir 4,000; +3 rings 100,000 (run 4 on) |
| Sen's Crestfallen Merchant | Elite Knight set 10,000 a piece and Knight set 5,000 a piece instead of Catarina, Steel and Balder; Flamberge 30,000 (4) and Man-serpent Greatsword 45,000 instead of the Thunder and Spell rings; Mace instead of Greataxe; Soul of a Hero 11,000; Lacerating Knife 75; Tearing Salts 1,000 |
| Kaathe | Vial of Pygmy Blood 5,000 |
| Giant Blacksmith | **Titanite Chunk 10,000 and Titanite Slab 100,000, unlimited**; Gargoyle Helm 50,000 instead of the Giant Shield |
| Chester | Abyssal Vessel 2,500 and Lacerating Knife 120 instead of ammo |
| Gough | Great Arrows 500 (650) |

- **Soul items sell to Frampt for nearly their full use value** (270 to 18,000; vanilla 500 to 1,000). No reason to crush them one by one except speed (INFERRED).
- Fire Keeper Soul sells for 10,000. **Never sell one.**

## New Game Plus

- Enemy scaling rows are identical to vanilla (DATA). Run 2 multiplies enemies by area tier:

| Tier | HP | Attack | Defence | Souls |
|---|---|---|---|---|
| Early areas | x2.7 | x2.4 | x1.7 | x5 |
| Middle | x1.9 to 2.0 | x1.7 to 1.8 | x1.2 to 1.3 | x3 to 4 |
| Late | x1.54 | x1.37 | x0.97 | less (as vanilla) |

- On top of that the mod swaps and adds enemies from run 2, turns some chests into mimics and adds the run-only items in endgame.md.
- The next run starts only with the Ticking Trinket, so finish everything first.

## Unknown

- Exact Dark Estus heal, and Champion of Caitha's equip load field: no tick or neutral value in the data. Test in play.
- Ring of Ignorance timing and the +10% sign on the Elder Twin ring: engine states, WIKI only.
- Endless Fireball damage: its second bullet (9764) names no attack row that the tool could resolve.
- The middle roll change: only the slowest movement class differs in data; the rest would be in animation files, which were not decoded for this file.
- Whether crushing the Pale Tearstone takes humanity as well as souls.
