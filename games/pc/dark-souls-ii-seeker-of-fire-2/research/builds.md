# Builds: Seeker of Fire 2 (2.1.6)

Researched 27 December 2026. **DATA** = decoded from the mod's 2.1.6 tables (vanilla tables beside them where compared). **WEB** = player or published source. **INFERRED** = ours. Nothing was play-tested. The Cheat Room is never used as a source. Unlabelled numbers in tables are DATA or calculated from DATA with the method in section 2.

> Correction 2026-12-27: Moonlight Greatsword infusion is a **Faintstone** (McDuff, 4,000), not a Magic Stone; Lightning Sword is 858, not 496 (flat 250 missed). The build files are right.

## 1. Verdict

| Rank | Build | Strength | How early | Distinctive | Fit with first-time 100% | Use |
|---|---|---|---|---|---|---|
| 1 | **Moonlight knight** | High | Medium: online at Tseldora | Very high | High: sword, shots and spells all on Intelligence | **Main** |
| 2 | **Dragonslayer** | High, best average elements | **Early**: Ornstein's soul | High | High: healing, armour, a soul spent on one weapon | Second |
| 3 | **Darkwraith** | Medium on bosses, high on the way | Medium: needs Grandahl | High | Medium: death costs more, dark is resisted | Third, optional |
| 4 | Heavy crusher (Bone Crusher) | High | Late (Gutter) | Low | High | Fold into the shared strength build |
| 5 | Bleeding blades | Medium, weak on bosses | Early | Medium | Medium | Not recommended as a boss build |
| 6 | Queen's spear (Baneful Spear) | Medium | Medium | Medium | Medium | Side weapon of build 1 |
| 7 | Black flame pyromancer | Medium | Late | High | Low: fire is the most resisted element | Weak. Not recommended |

Why Moonlight as main: it plays differently from the lightning rapier (each swing choice is also a range choice), its best sword lies on a corpse instead of behind New Game Plus, and two more pieces (Sword of Moonlight, Guiding Moonlight) exist only here. **Honest cost:** it is a sorcerer with an ordinary sword until Tseldora, and it is not the highest number. The Dragonslayer is earlier and about equal; if the owner wants the strongest start, swap ranks 1 and 2.

**"Only this mod" check.** Moonlight Greatsword and Dragonslayer Spear also exist in the unmodded game, but there the Moonlight Greatsword needs an old great soul (New Game Plus or an Ascetic), and the spear has much less lightning. What makes both mod-only is the reworked weapon, the source, and the spells around it. Of the three, Moonlight has the most pieces with no vanilla equivalent.

## 2. Is the damage method right?

Weapon total = base at that level × share kept after infusion × infusion multiplier, plus the stat bonus × scaling × share, per element. A spell hit = (casting tool's attack in that element + flat amount) × multiplier.

| Check on unmodded data | Published | Calculated |
|---|---|---|
| Greatsword +10, 50 Str / 10 Dex | 579 | 579 |
| Sun Sword +10, 40/40 | 350 | 350 |
| Moonlight Greatsword +5 magic, 39 and 99 Int | 512 / 608 | 511 / 608 |
| Moonlight Greatsword +5 raw and enchanted, 39 Int | 511 / 445 | 511 / 445 |
| Lightning Longsword +10, Warrior start stats | 174 + 172 | 176 + 173 |
| Lightning Heide Knight Sword +10, 50 Fth | 151 + 253 | 152 + 253 |
| Lightning Bandit Axe +10 | 232 + 232 | 231 + 233 |
| Magic Sorcerer's Staff +10, 52 Int; dark, 30/30 | 357; 361 | 357; 361 |
| Spells, flat and multiplier: Soul Arrow, Great Soul Arrow, Soul Spear, Lightning Spear, Fireball, Dark Orb | wiki.gg table | Six of six equal |

- **Misses:** three old comments did not match: Moonlight Greatsword at "18 Int" (published 9 to 30 higher), Blacksteel Katana (+160 against +140, launch patch), Silverblack Sickle (+136 against +128). Defender Greatsword ">300" lightning gives 262. Probably old patches or misquoted stats.
- **Sources (WEB):** fextralife weapon pages and comments, wiki.gg spell table, gamersheroes, Steam thread 1739980540126093247.
- **Safe to use:** weapon totals (within about 1%) and listed spell hits.
- **Relative only:** damage on bosses, damage per second, power-stance output, weapon buffs. The boss figures use the community rule (physical has defence and resistance, elements only a percentage) with defence ÷ 10, which is INFERRED.
- The older `ar.mjs` in the base pack is up to 10% off on elemental weapons. Use `ar2.mjs`.

**Bosses in the mod (DATA, 40 fights, first member).** Mean magic, lightning, fire and dark resistance, vanilla in brackets: lightning 31% (27), magic 34% (32), dark 37% (35), fire 40% (34). Bosses at 40% or more: lightning 9, magic 12, dark 16, fire 16.

## 3. The numbers side by side

**Weapon totals** (Str/Dex/Int/Fth shown; "+2" to "+3" is a realistic level when the weapon is new)

| Weapon | About SL50 | About SL100 | About SL150 |
|---|---|---|---|
| **Moonlight Greatsword** | 349 (+2); **439** (+3 magic), 9/18/30 | **616** (+5 magic), 18/18/50 | 628, 20/20/60 |
| **Sword of Moonlight** | not yet reachable | 405 (+5 magic) | 411 |
| **Dragonslayer Spear** | 379 (+3), 16/25/Fth 20 | **562** (+5 lightning), Fth 42 | 570, Fth 50 |
| **Dark Sword** | 355 (+2 dark), 16/16/20/20 | 457 (+5 dark), 30/30 | 462, 40/40 |
| Baneful Spear | 296 (+2) | 443 (+5 magic) | 449 |
| Bone Crusher | 422 (+6), 28 Str | 553 (+10), 40 Str | 567, 50 Str |
| *Ordinary:* lightning Rapier | 296 (+6), 10/20/Fth 20 | 384 (+10), 14/30/Fth 40 | 394 |
| *Ordinary:* magic Longsword | 302 (+6) | 383 (+10) | 386 |
| *Ordinary:* magic Claymore | 375 (+6) | 474 (+10) | 477 |
| *Ordinary:* Greatsword, plain | 416 (+6), 28 Str | 563 (+10), 40 Str | 581, 50 Str |

**Against bosses, both hands, about SL100, mean of 37 bosses, repeats removed (relative only)**

| Weapon | First light attack | Heavy | Worst cases for the light attack |
|---|---|---|---|
| Moonlight Greatsword, magic | 454 | swing about 285 + wave about 460 | Freja, Fume Knight, Old Ruin Keeper's group, Mytha, Skeleton Lords |
| Dragonslayer Spear, lightning (spear throw is the one-handed heavy) | 438 | stab about 365 + thrown spear about 415 | Mirror Knight, Freja, Ornstein, Velstadt |
| Greatsword, plain | 634 | about 760 | None far below the mean |
| Claymore, magic | 402 | about 480 | Freja, Velstadt, Fume Knight |
| Dark Sword, dark | 376 | about 475 | Darklurker, Nashandra, Freja, Fume Knight, Elana |
| Sword of Moonlight, magic | 286 | swing about 145 + wave about 290 | Freja, Fume Knight |
| Rapier, lightning | 316 | about 380 | Freja, Mirror Knight, Velstadt, Ornstein |

A plain Greatsword still beats everything per hit; it pays in stamina and speed. Whether swing and wave both land at touching distance is INFERRED (each has its own hit in the data).

**Spells, one hit before resistance** (Staff of Wisdom +5 at 50 Int = 448; Cleric's Sacred Chime +10 lightning at 42 Fth = 342; Sunset Staff +5 dark at 30/30 = 572; Pyromancy Flame +10 at 30/30 = 441)

| Spell | Needs | Casts at base attunement | Hit | Vanilla for comparison |
|---|---|---|---|---|
| Guiding Moonlight | Int 45, 2 slots | 2 | 822 wave + 426 burst | none |
| Soul Greatsword | Int 28 | 5 | 1,082 | 3 casts, stronger hit (×1.9 against ×1.55) |
| Soul Spear | Int 40 | 3 | 1,102 | 2 casts, ×1.8 against ×1.65 |
| Great Soul Arrow | Int 14 | 15 | 538 | same |
| Great Lightning Spear | Fth 28 | 6 | 718 | Fth 42, 2 casts, ×1.75 |
| Lightning Sword | Fth 20 | 8 | 496, with a second hit of the same size | none |
| Lightning Strike | Fth 38 | 4 | 188, then up to five bolts of 889 | none |
| Dark Dart | Int 10 / Fth 8 | 30 | 629 | none |
| Wrath of Darkness | Fth 30 / Int 12 | 3 | 1,144 burst | none |
| Great Resonant Soul | Int 9 / Fth 26, 2 slots | 4 | 1,372, costs souls | higher Int, higher soul cost |
| Great Combustion | Int 15 / Fth 9 | 10 | 809 | fewer casts, no stat needs |
| Black Flame | Int 20 / Fth 15 | 5 | 882 | none |

## 4. Mod-only candidates in detail

Stats are written Vigor / Endurance / Vitality / Attunement / Strength / Dexterity / Intelligence / Faith / Adaptability. Start classes are the mod's own (DATA). SL = soul level.

### 4.1 Moonlight knight (recommended main)

**Identity:** a light greatsword that throws a wave of moonlight, backed by sorcery.

**Why the mod:** DATA
- Moonlight Greatsword: free on a corpse in Tseldora. Now part physical (100 + 280 base at +5, vanilla 0 + 380), so magic resistance hurts it a little less. The plain total is unchanged (527), the magic-infused one is higher (616 against 540). One-handed heavy swing ×0.9 (vanilla ×0.5) plus a ×1.0 wave that flies further and faster. Two-handed heavy: ×0.75 swing plus ×1.25 wave.
- Sword of Moonlight: a new straight sword, weight 3, needs 10 Str / 10 Dex / 15 Int. Its wave comes from the two-handed heavy.
- Guiding Moonlight: new spell. Soul Greatsword has 5 casts instead of 3.

| Core piece | Source (DATA) | Price | When |
|---|---|---|---|
| Sorcerer's Staff and Soul Dart | Sorcerer class start | free | Start |
| Soul Arrow; Great Soul Arrow; Great Heavy Soul Arrow | Forest corpse near Cardinal Tower or Carhillion; Bastille corpse near Straid's Cell or Carhillion; Carhillion | 1,000; 3,000; 4,500 | Forest, Wharf, Bastille |
| **Moonlight Greatsword** | Brightstone Cove Tseldora corpse, 57 m from Mercenary Campsite, pickup 10146200. An Ascetic there gives a second | free | Tseldora (Doors of Pharros, Crystal Stallion, one Pharros' Lockstone) |
| Magic Stone | **Cromwell, also in Tseldora** | 7,000 | Same visit. Chloanne 7,000 later |
| Twinkling Titanite: 6 for +3, 15 for +5 | Forest (near Cardinal Tower, two spots), Wharf, Bastille chest, Harvest Valley ×2, Shaded Ruins, Crystal Stallion | 9,400 souls to +5 | +2 or +3 on the day you find it |
| Crystal Magic Weapon; Great Magic Weapon | Tseldora metal chest near Dollmakers' House; Gutter corpse | free | Tseldora, Gutter |
| Clear Bluestone Ring; Ring of Blades | Carhillion; Bastille metal chest near McDuff's Workshop | 2,000; free | Wharf, Bastille |
| Soul Greatsword | Wellager; Eleum Loyce corpse | 5,000 | Castle |
| Lion Mage set; Spell Quartz Ring | Shaded Ruins metal chests | free | Shaded Woods |
| Guiding Moonlight | Castle metal chest near Central Castle; Straid after Mirror Knight | free; 10,000 | Castle |
| Sword of Moonlight | Majula pit metal chest, 66 m from The Far Fire, pickup 10045020 | free | After the **Forgotten Key** (hidden giants, Black Gulch) |
| Staff of Wisdom, 45 Int | Straid after the Shrine of Winter opens | 10,000 | Late middle |

| | Stats | Note |
|---|---|---|
| Start | Sorcerer, SL8: 5/7/4/15/5/8/12/2/3 | |
| SL50 | 12/10/4/15/9/18/30/2/3 | Strength 9 is enough **in both hands** (18 in one) |
| SL100 | 22/14/8/15/18/18/50/2/6 | One-handed waves |
| SL150 | 40/22/17/20/18/18/54/2/12 | 48 Int already casts Crystal Soul Spear |

- **How it plays:** walk in with light attacks, step out with a heavy so the wave covers the retreat, use the heavy as a ranged opener, and keep Soul Greatsword for long recoveries. Every option uses Intelligence.
- **Resisted by:** Old Ruin Keeper's group 50, Mytha 50, Skeleton Lords 50, Freja 55, Aldia 47, Fume Knight 47, Velstadt 45, Nashandra 45, Aged Smelter 44, Burnt Ivory King 44. Fix: raise a plain **Mace** (308 at +10 with 18 Str) or keep the bridge sword.
- **Bridge:** Sorcerer class. Soul Dart (35 casts) and Soul Arrow carry the Forest. Melee: a Longsword (Lenigrast 1,300; 222 at +6) or the Uchigatana from the Forest (232 at +6). The **Drangleic Sword** is in a Forest metal chest near Soldiers' Rest (241 at +0, 339 at +5), but it needs 25 Str (13 in both hands) and 20 Dex and eats the same Twinkling Titanite. Suggested: take it at +0 only.
- **Weaknesses:** very low Vigor until SL60. The wave also wears the sword (projectile attacks cost extra durability, WEB); durability is 85, so carry Repair Powder. On the way to Tseldora the Crystal Stallion deals heavy magic damage (WEB, route video), and this build cannot answer it with the sword yet.
- **Optional end form:** two Moonlight Greatswords. Players report strong paired projectile attacks (WEB, 2.0). In the data the paired hits dropped from ×0.90/0.83 to ×0.73/0.68, and no wave is attached to them, so do not promise it. Power stance needs 27/27/27 by the 1.5× rule (WEB).

### 4.2 Dragonslayer (recommended second)

**Identity:** Ornstein's spear, thrown lightning, and a lightning blade cast from a chime.

**Why the mod:** Ornstein is an early boss at Heide. His spear has 175 + 175 (vanilla total at +5 lightning, 42 Fth: 466; here 562), and its one-handed heavy throws a bolt at ×1.26 with +150 flat. Lightning Sword and Lightning Strike are new. Lightning Spear has 8 casts for 20 Faith; Great Lightning Spear 6 casts for 28 Faith.

| Core piece | Source (DATA) | Price | When |
|---|---|---|---|
| Cleric's Sacred Chime | Cleric class start; Majula corpse; Licia | free / 1,400 | Start |
| Lightning Sword | Licia, or Bastille corpse near The Tower Apart | 7,000 / free | Heide |
| Emit Shock | Forest corpse near Soldiers' Rest; Melentia | free / 1,500 | Forest |
| Lightning Spear | Grave of Saints corpse; Licia | free / 6,000 | Heide |
| **Dragonslayer Spear**, 16 Str / 25 Dex / 14 Fth | Straid or Ornifex for the Soul of the Old Dragonslayer. Ornifex has one free trade | 3,000 | Ornstein, then Straid (Bastille) or Ornifex (Shaded Woods) |
| Petrified Dragon Bone | Wharf, Bastille chest, Harvest Valley, Tseldora, Iron Keep, others | free | From the Wharf |
| Boltstone | Targray (Blue Sentinels) | 4,000 | Heide, if he offers it on joining (INFERRED) |
| Great Lightning Spear | **Harvest Valley metal chest** near Central Earthen Peak | free | Harvest Valley |
| Sacred Oath, now 1 slot | Harvest Valley metal chest | free | Harvest Valley |
| Old Dragonslayer armour | Melentia after Ornstein | 3,500 / 7,000 / 4,000 / 5,000 | Heide |
| Sunlight Blade, 28 Fth | Amana metal chest | free | Amana |
| Sunlight Spear, 42 Fth | Undead Crypt metal chest; Majula pit chest | free | Crypt |
| Lightning Strike, 38 Fth | Dragon Aerie metal chest | free | Aerie |
| Dragon Chime | Gift from Grandahl | free | Late |

| | Stats |
|---|---|
| Start | Cleric, SL5: 8/5/5/10/10/7/2/10/2 |
| SL50 | 13/10/6/10/16/25/2/20/2 |
| SL100 | 25/15/11/13/16/25/2/42/5 |
| SL150 | 40/24/20/16/16/25/2/50/11 |

- **How it plays:** poke behind a shield, throw the bolt when the boss backs off, use Lightning Sword for a big close opening, heal yourself.
- **Resisted by:** Mirror Knight 70, Ornstein 60, Freja 50, Velstadt 50, Fume Knight 47, Old Prince of Alken 45, Aldia 40. Weak to it: Pursuer 10, Old Ruin Keeper's group 10, Rotten 15, Flexile Sentry 15, Aged Smelter 20.
- **Bridge:** Morning Star or Mace (Lenigrast 1,200) with Emit Shock and Lightning Sword. Dexterity 25 is only for the spear, so it is dead weight until Ornstein is down.
- **Weaknesses:** 13 to 16 points of Dexterity before the weapon works; bolts cost durability; it is still a lightning thruster, which the owner found dull on the rapier. The throws and the sword spell are what change that.

### 4.3 Darkwraith (recommended third, only if the owner likes hexes)

**Identity:** the Dark Sword and dark bolts from one stat pair.

**Why the mod:** the Dark Sword (280 at +5) and Ring of Humanity are rank 1 rewards in the Pilgrims of Dark, whose ranks now take 1, 2 and 3 steps. Dark Dart, Great Dark Orb, Wrath of Darkness and Dark Assault are new. Hex needs were lowered; the Sunset Staff got stronger (dark attack at 30/30: 572 against 524).

| Core piece | Source (DATA) | Price | When |
|---|---|---|---|
| Dark Dart | Bastille corpse near Lower Saltfort; Felkin; Grandahl | free / 300 | Copse |
| Dark Orb | Huntsman's Copse corpse; Felkin | free / 600 | Copse |
| Dark Weapon, Great Resonant Soul | Felkin | 2,700 / 3,400 | Copse |
| Wrath of Darkness | Felkin | 10,000 | Copse |
| Sunset Staff | Gift from Felkin | free | Copse, when his stat check passes |
| **Dark Sword, Ring of Humanity** | Pilgrims of Dark rank 1. The sword also from a Petrified Something trade (odds unverified) | free | After joining Grandahl (Shaded Woods, Gutter, castle) |
| Darknight Stone | Grandahl | 7,000 | Same |
| Great Dark Orb | Castle wooden chest near Servants' Chamber; Grandahl | free / 10,000 | Castle |

| | Stats |
|---|---|
| Start | Cleric, SL5 |
| SL50 | 10/5/5/10/16/16/20/20/2 |
| SL100 | 22/14/8/13/16/16/30/30/5 |
| SL150 | 35/20/14/16/16/16/40/40/7 |

- **Resisted by 16 of 40 bosses at 40% or more:** Darklurker 70, Nashandra 70, Elana 51, Aldia 51, Pursuer, Freja, Ornstein, Chariot, Rotten, Vendrick, Old Ruin Keeper's group 50.
- **How it plays:** darts from range, two-handed heavies up close (×1.51), Wrath of Darkness when surrounded.
- **Bridge:** Longsword, then Dark Weapon on it.
- **Weaknesses:** late weapon; a magic Claymore has a higher total than the Dark Sword (474 against 457). Ring of Humanity trades power for harsher hollowing on death, the wrong way round for a first-time player; its size is not in the tables read. Players called the sword overpowered in 2.0 (WEB); the 2.1.6 data does not show that.

### 4.4 Heavy crusher

- **Core:** Bone Crusher, a new great club: 28 Str / 4 Dex, durability 180. Gutter metal chest near Central Gutter, free. Regular titanite to +10. Pair or successor: Smelter Hammer (Brume Tower chest near Upper Floor), Ruin Knight Mace (Straid, Ruin Sentinel soul + 1,200).
- **Stats:** Warrior SL6. SL50 20/16/15/6/28/5/5/3/6; SL100 32/22/25/6/45/5/5/3/11; SL150 45/32/35/6/60/5/5/3/13.
- **Numbers:** 553 at +10 with 40 Str, the same as the vanilla Great Club. It is strong and not new to play. **Best use:** it replaces the Great Club in the shared strength build, because the Great Club has only a nest trade here.
- **Resisted by:** nothing much; physical is the safe choice everywhere. **Bridge:** Craftsman's Hammer, Bastille wooden chest. **Weakness:** slow, late.

### 4.5 Bleeding blades

- **Core:** many katanas, curved swords and maces now bleed by themselves. Uchigatana (Swordsman start; Forest corpse; 325 at +10), Dark Sting (new rapier with bleed, Bastille corpse near Upper Ramparts), Volgen Cutlass (Shaded Woods corpse; Maughlin 2,000), Hitokiri, Berserker Blade, Ebony Murakumo (480 at +10, Brume Tower corpse).
- **Stats:** Swordsman SL5. SL50 16/14/8/5/14/30/3/3/10; SL100 36/18/14/5/20/40/3/3/14; SL150 45/31/22/5/28/50/3/3/16.
- **Players rate it** (WEB: one full 2.0 run on two katanas). **Against it (DATA):** Pursuer, Gargoyles, Old Iron King, Mirror Knight, both Smelters, Nashandra, Aldia, Skeleton Lords, Darklurker, Elana and Ruin Sentinels are immune to bleed; paired hits fell to ×0.73. Good for clearing areas, a poor headline.
- **Plays:** fast cuts, power stance when stats allow. **Bridge:** none needed, it starts on day one.

### 4.6 Queen's spear

- **Core:** Baneful Spear, 15 Str / 15 Dex / 22 Int, 150 + 150. Straid, Mytha's soul + 1,500, Petrified Dragon Bone to +5. After Mytha **and** Straid. Mytha's soul also buys Yearning Echoes (3,000), and spell completion needs that one, so the spear costs a second Mytha soul.
- **Stats:** Sorcerer. SL50 14/9/4/15/15/15/26/2/3; SL100 26/15/9/15/15/15/50/2/6; SL150 42/22/18/20/15/15/54/2/15.
- **Numbers:** 443 at +5 magic, against 474 for a magic Claymore and 616 for the Moonlight Greatsword. **Weak as a main weapon**; a fine shield-poke for a sorcerer. Same resistances as 4.1. **Bridge:** 4.1's.

### 4.7 Black flame pyromancer

- **Core:** Pyromancy Flame (Things Betwixt corpse), Great Combustion (Harvest Valley corpse; Rosabeth 4,800; 10 casts, ×1.835), Flash Sweat, **Black Flame** (castle corpse near Central Castle), Seething Flame (Straid, 10,000), Dark Pyromancy Flame (Gutter corpse).
- **Stats:** Sorcerer. SL50 14/10/4/15/12/8/20/15/5; SL100 24/14/10/15/12/9/30/30/9; SL150 40/20/16/20/12/9/40/40/6.
- **Verdict: weak on bosses.** Fire is resisted at 40% or more by 16 of 40 (Old Iron King and Ancient Dragon 85, Fume Knight 79, Smelter and Aldia 70). Black Flame counts as **fire**, although its description calls it dark. It arrives at the castle, and it beats the much earlier Great Combustion by 9% with half the casts. Pyromancies now need both stats.
- **Use it as:** two or three pyromancies for any caster. **Plays:** close bursts. **Bridge:** Fireball, Great Combustion.

### Ruled out

| Item | Why |
|---|---|
| God Ring, Ring of the Operator, Leaping Dragon Ring | No source outside the Cheat Room |
| Mytha's Spear | A name only, no weapon record |
| Haste | Movement speed only, 30 Fth, 1 cast, 7,500. Utility |
| Pursuer's gear | Pursuer's Ultra Greatsword from Straid needs 30 Str (WEB); the armour (Magerold after the Pursuer, 8,200 / 13,500 / 9,500 / 11,600) is a set, not a build |
| Bewitched Alonne Sword | Strong (WEB) but from Sir Alonne's soul, late, and possible in vanilla |
| Sorcerer's Twinblade | Eleum Loyce only |

## 5. The six shared builds

Infusing starts far earlier for all of them: the **Dull Ember is in a Forest metal chest** near Fallen Fortress Ruins. Faintstone McDuff 4,000, Boltstone Targray 4,000, Magic Stone Cromwell 7,000, Darknight Stone Grandahl 7,000. Chloanne sells five of each at 7,000 after boss gates. All DATA.

| Build | Works? | Better or worse | What moved or changes |
|---|---|---|---|
| **Sorcerer** | Yes | **Better** | More casts on the big spells, lower Int (Crystal Soul Spear 48 and 1 slot, Staff of Wisdom 45), slightly smaller hits. Soul Spear now a Shaded Ruins metal chest, or 9,000. Ring: Clear Bluestone 2,000. Magic means are a little more resisted. Tseldora's sword gives it a real melee weapon |
| **Lightning rapier** | Yes, same totals | **Slightly worse** | Rapier: Bandit start, Forest corpse or Lenigrast 1,000. First stabs are slower; lightning resistance rose from 27 to 31; Ornstein (60) comes early. Sunlight Blade needs 28 Fth, not 36. Boltstone earlier |
| **Strength** | Yes, needs a new opening | **Worse early, equal late** | The Wharf Greatsword is gone: Vengarl 5,000 (Shaded Woods), rare drops, Shulva. Great Club only by nest trade: use **Bone Crusher**. Open with Craftsman's Hammer or Large Club (both Bastille corpses or chests), or a Warrior's Battle Axe. Greatsword +10 lightning, 40 Str / 20 Fth: 645 |
| **Lightning cleric** | Yes | **Much better** | Lightning Spear 20 Fth with 8 casts, Great Lightning Spear 28 Fth in a Harvest Valley chest, Sunlight Spear 42 Fth, Lightning Sword from Licia, more heals. The class now starts with a Morning Star; Mace from Lenigrast 1,200. Becomes the Dragonslayer with 18 more Dex |
| **Dark swordsman** | Yes | **Better spells, tougher bosses** | Lower needs, Dark Dart from 300 souls, stronger Sunset Staff, early Dark Sword. Caitha's Chime moved to a Tseldora corpse, Witchtree Branch to an Amana chest. Dark is resisted by 16 bosses, so the lightning Mace stays |
| **Twin blades** | Yes | **Worse on paper** | Paired hits ×0.90/0.83 to ×0.73/0.68 for straight and curved swords. General stamina costs fell about 20%. Scimitar: Bastille metal chest or **McDuff 1,200, unlimited**, so the pair is easy. Swordsman now starts with one Uchigatana, not two light blades. Shortsword: one Majula corpse and rare drops |

**Overlap for writing:** main 1 shares its first third with Sorcerer; second shares its first third with Lightning cleric; third shares with Dark swordsman. That allows one opening per pair.

## 6. Published builds

- **None found** for Seeker of Fire 2 (own searches, and `web-research.md`, which read the mod page's comments). Mod page: https://www.nexusmods.com/darksouls2/mods/978. Its posts tab refused our own fetch.
- Player reports are in `web-research.md` section 6: paired katanas with bleed, Bewitched Alonne Sword, Dark Sword, pure caster, parry dagger, paired Moonlight Greatswords, Dragonslayer Spear with Ice Rapier. Most are from version 2.0, before the 2.1.4 and 2.1.5 rebalances. A full 2.0 run used two katanas: https://www.youtube.com/watch?v=SpCwqedv_PQ
- The author has a video on the main weapon: https://youtu.be/BzdlkAf6NpA (2.1.5, no captions; worth the owner's look before Tseldora).

## 7. Conflicts

| Topic | Side A | Side B | Used |
|---|---|---|---|
| Dark Sword | Overpowered, author agreed (WEB, 2.0) | 457 at +5 dark, below a dark Claymore (DATA, 2.1.6) | DATA |
| Paired Moonlight Greatswords throw waves | Players (WEB, 2.0) | No shot on the assumed paired attack slots (DATA; the slot meaning is INFERRED) | Unresolved |
| Black Flame's element | Description says dark | Damage record says fire (DATA) | DATA |
| Pure casters | Strong everywhere (WEB, 2.1.5) | Weaker on DLC bosses (WEB, 2.0) | Newer |
| Cheat Room pickup ids | `data.md` lists 10236320 to 10236343 | Other pickups in that room lie outside that range, such as 10236300 (DATA, position) | Treat any Huntsman's Copse pickup 95 m or more from Undead Hunting Grounds as Cheat Room |

## 8. Unknown

| Unknown | Tried | Left |
|---|---|---|
| Way down to the Moonlight Greatsword corpse and which side it is reached from | Position and height against bonfires (25 m below Mercenary Campsite) | Author's video, or in play |
| Whether the Majula door that takes the Forgotten Key is the one before the Sword of Moonlight chest | Scripts: the key opens one door in Majula (event 4200) and two in the Gutter; both awards of the key are Black Gulch events. Same room as in vanilla, so very likely | In play |
| Size of Ring of Humanity, Clear Bluestone, Lion Mage and weapon buff effects | Not in the tables read | Special-effect tables |
| Wave wear on the sword | Durability only; the mod notes say eased | In play |
| Meaning of attack slots 52 and 53 | Compared across classes; they behave like paired attacks | Animation tables |
| Rank steps for Grandahl and whether he must be met in three places | Rank counts are data | Talk scripts |
| When Targray first sells the Boltstone | Shop line has no boss gate | Covenant gate, in play |

## 9. Tools added

In `source-notes/tools/`, run with node from that folder: `ar2.mjs` (weapon totals), `tot.mjs` (section 3), `mv.mjs` (attack multipliers and shots), `spellcmp.mjs` (spells side by side), `bossdps.mjs` (boss table), `srcs.mjs` (sources without the Cheat Room), `coldiff.mjs`, `dps.mjs`, `txt.mjs`.
