# What Very Hard combat changes (Valheim 1.0.32, solo)

World: Combat slider on Very Hard, everything else default. Labels as in `systems.md`: **(D)** data or code, **(R)** reported, **(J)** judgement, **(U)** unsettled.

## 1. The four keys (D)

| Key | Value | Effect |
|---|---|---|
| `playerdamage` | 70 | Everything that is not a player takes 70% damage |
| `enemydamage` | 200 | Hits by a creature on a player are doubled |
| `enemyspeedsize` | 120 | Creatures move 20% faster and are 20% larger. Size is not raised inside dungeons; speed is |
| `enemyleveluprate` | 140 | Star chance x1.4 |

For comparison, Hard is 85 / 150 / 110 / 120.

**Nothing else moves.** The combat slider does not touch raid rate, resource yield, death penalty, portals, stamina, food, or boss health in the data. The game's named presets (Hard, Hardcore) do set other keys, so set the Combat slider, not a preset.

Achievements: kills count for the current and all lower difficulties (`data.md`).

## 2. How the damage is applied (D)

**Your hits**
- Resistance first, then x0.7. Every creature behaves as if it had **43% more health**.
- The x0.7 also covers poison, fire and spirit ticks, hits by tamed animals and summons, and your own hits on tamed animals.
- Stagger is built from the reduced damage, so it takes 43% more hits to stagger.
- The floating damage number is written **before** the x0.7. It overstates real damage by 43%. Do not use it to count hits.

**Their hits**
- Doubled first, then block, resistances and armour. Poison and fire carried by a creature's hit are doubled too.
- **Not doubled:** falling, drowning, freezing, smoke, lava, and anything else with no attacker.

**Why it feels worse than double.** Past half the hit, armour lets through `damage² / (4 x armour)`. Twice the damage is four times the hurt. The other side: armour, blocking and resistances are worth much more than on Normal.

## 3. Hits against armour by stage (D for formula and attack values; gear level is an assumption)

Full three-piece set at quality 3 (leather quality 2), no cape, no shield, no resistance. Health is a full set of two health foods and one stamina food for that stage, rounded.

| Stage | Armour | Health | Attack | Base | Normal takes | **Very Hard takes** | One star, Very Hard |
|---|---|---|---|---|---|---|---|
| Meadows | 12 | 85 | Boar | 10 | 2 | **8** | 18 |
| | | | Eikthyr antlers | 20 | 8 | **28** | - |
| Black Forest | 36 | 125 | Greydwarf | 14 | 1 | **5** | 12 |
| | | | Skeleton | 25 | 4 | **17** | 39 |
| | | | Bear bite | 55 | 21 | **74** | 129 |
| | | | Troll slam | 70 | 34 | **104** | 174 |
| | | | Elder stomp | 60 | 25 | **84** | - |
| Swamp | 54 | 143 | Draugr | 48 | 11 | **43** | 90 |
| | | | Draugr elite | 58 | 16 | **62** | 120 |
| | | | Abomination | 80 | 30 | **106** | 186 |
| | | | Bonemass punch (with poison) | 130 | 76 | **206** | - |
| Mountain | 72 | 165 | Wolf | 70 | 17 | **68** | 138 |
| | | | Fenring leap | 95 | 31 | **118** | 213 |
| | | | Stone golem | 110 | 42 | **148** | 258 |
| | | | Moder bite | 120 | 50 | **168** | - |
| Plains | 90 | 205 | Fuling | 85 | 20 | **80** | 165 |
| | | | Deathsquito | 90 | 23 | **90** | 180 |
| | | | Berserker, lox | 130 | 47 | **170** | 300 |
| | | | Yagluth nova | 130 | 47 | **170** | - |
| Mistlands | 108 | 211 | Seeker claw, soldier slam | 120 | 33 | **132** | 252 |
| | | | Gjall spit | 130 | 39 | **152** | 282 |
| | | | Queen bite (with poison) | 240 | 132 | **372** | - |
| Ashlands | 126 | 260 | Charred warrior, Morgen | 160 | 51 | **194** | 354 |
| | | | Valkyrie spin | 220 | 96 | **314** | 534 |
| | | | Fader bite | 210 | 88 | **294** | - |
| Deep North | 144 | 279 | Jotun warrior | 170 | 50 | **196** | 366 |
| | | | Barka backslam (with frost) | 270 | 127 | **396** | 666 |
| | | | Void Troll | 220 | 84 | **296** | 516 |
| | | | Kall slam | 160 | 44 | **176** | - |
| | | | Kall flurry | 250 | 109 | **356** | - |

Reading it:
- With current armour and full food, one clean hit from most ordinary enemies costs a third to three quarters of your health, all game long.
- Unblocked **one-hit kills at full health**: Bonemass punch without poison resistance, Queen bite, Valkyrie spin, Fader bite, Barka backslam, Void Troll, Kall flurry, and most one-star heavies from the Swamp on.
- Entering a biome in the previous tier's armour makes one-hit kills normal there, not rare (J).

## 4. Food (J from the numbers above)

- Food health does two jobs: it survives a hit, and it sets the stagger bar (40% of maximum health) that decides whether a block holds.
- Default to two health foods and one stamina food everywhere outside base.
- In the first hours, eat three foods before leaving the starting stones. 25 health is dead in two boar hits without armour.
- Refresh at half time; the third food is worth more than an armour level early on.

## 5. Parrying: what a shield can stop (D for formula; skill level is an assumption)

A block fails when what gets past it fills the stagger bar. Incoming damage is already doubled here. Shields at quality 3. The numbers in the last two columns still have to pass through armour.

| Stage and shield | Block skill | Attack | Doubled hit | Bar | Gets past a parry | Gets past a plain block |
|---|---|---|---|---|---|---|
| Bronze Buckler | 20 | Greydwarf brute | 60 | 50 | 12 | 29 |
| | | Bear bite | 110 | 50 | 39 | fails |
| | | Troll slam | 140 | 50 | **fails** | fails |
| | | Elder stomp | 120 | 50 | 47, barely | fails |
| Banded Shield | 30 | Draugr | 96 | 57 | 25 | 37 |
| | | Draugr elite | 116 | 57 | 36 | 54, barely |
| | | Abomination | 160 | 57 | **fails** | fails |
| Iron Buckler | 30 | Draugr elite | 116 | 57 | 29 | fails |
| | | Abomination | 160 | 57 | 56, barely | fails |
| Silver Shield | 40 | Wolf | 140 | 66 | 38 | 57 |
| | | Fenring leap | 190 | 66 | **fails** | fails |
| | | Stone golem | 220 | 66 | **fails** | fails |
| Black Metal Shield | 45 | Fuling | 170 | 82 | 44 | 66 |
| | | Berserker, lox | 260 | 82 | **fails** | fails |
| Carapace Buckler | 50 | Seeker claw, soldier slam | 240 | 84 | 51 | fails |
| | | Queen slap | 260 | 84 | 60 | fails |
| Flametal Shield | 55 | Charred warrior, Morgen | 320 | 104 | **fails, just** | fails |
| | | Fader bite | 420 | 104 | **fails** | fails |
| Nord Buckler | 60 | Jotun warrior | 340 | 112 | 89 | fails |
| | | Kall slam | 320 | 112 | 79 | fails |
| | | Void Troll, Kall flurry | 440, 500 | 112 | **fails** | fails |

What follows:
- **Bucklers beat round shields here**, because only the parried value is high enough. Iron Buckler (28 +6 per level, x2.5) and Carapace Buckler are the key ones. Mountain, Plains and Ashlands have no buckler of their own.
- Tower shields cannot parry, and even the Nord Greatshield does not hold a Jotun's hit at Block 60. Treat them as poor on Very Hard.
- **Dodge** trolls, golems, berserkers, lox, Valkyries, Fader's bites and Void Trolls.
- Bonemass's power lowers physical hits by 25% and is applied after the block, so it helps armour, not the block itself.
- Raise Block early: greylings, then greydwarfs. Each parry counts double.
- A parried hit then meets armour. A Jotun's 340 becomes 89, then 14 against 144 armour, and leaves him open to double damage. A clean parry is the best attack in the game at this setting.

## 6. Bosses

Health in the data is unchanged. "Feels like" is health divided by 0.7.

| Boss | Health | Feels like | Resists | Weak to | Parry staggers it |
|---|---|---|---|---|---|
| Eikthyr | 500 | 714 | - | - | Yes |
| The Elder | 2,500 | 3,571 | Poison immune | **Fire (very)** | No |
| Bonemass | 5,000 | 7,143 | Pierce and fire (very), slash; poison immune | **Blunt**, frost | No |
| Moder | 7,500 | 10,714 | Frost immune | Fire | No |
| Yagluth | 10,000 | 14,286 | Pierce (very), fire; poison immune | - | No |
| The Queen | 12,500 | 17,857 | Pierce | - | No |
| Fader | 25,000 | 35,714 | Pierce; fire immune | - | No |
| Kall, phase 1 | 10,000 | 14,286 | Pierce, fire, frost, lightning | - | No |
| Kall, phase 2 | 7,000 | 10,000 | Immune to direct damage | see `stages.md` | No |
| Kall, phase 3 | 30,000 | 42,857 | As phase 1 | - | No |

- No boss can be staggered by damage (factor 0), so there is no double-damage window. Only Eikthyr is opened by a parry.
- Fights last 43% longer, so arrows, meads and food must be packed for that. A fight can pass 10 minutes: bring a second set of foods (J).
- Summoned help does 70% damage too.
- **Kall resists pierce, fire, frost and lightning.** Bring slash or blunt; the Thunderblood version loses least.
- Resistance first, armour second. Poison mead for Bonemass and the Queen, frost mead for Moder, fire resistance for Yagluth and Fader, frost for Kall. Halving 260 before 90 armour takes a hit from 170 to 47.

## 7. Stars

- Step chance is 14% instead of 10%: about 12% one-star and 2% two-star, up to 24% one-star in Dark Meadows.
- Stars multiply with the setting: a one-star creature hits for x3 base and feels like x2.9 health, a two-star x4 and x4.3.
- Early rule (J): walk away from any starred greydwarf brute, bear, troll or draugr elite until a tier ahead.
- The upside: more two-star boar and wolves to tame, and more doubled drops.

## 8. Raids

- Rate, timer and conditions are the same as on Normal: every 46 minutes, 20%.
- Raiders are always starless, apart from ticks and the escorts in Hildir's boss raids.
- They still hit twice as hard and 43% longer. The hard ones for their stage are trolls (once one is killed and the Elder is dead) and wolves, which need no base at all.
- **Buildings and ships take normal damage.** The doubling is applied only when a creature hits a player (D: building damage runs through separate code that never reads these keys).
- Preparation by stage (J): fight on open ground beside the base; keep a ranged weapon and a full rested buff; delay the first troll kill until the base can take it.

## 9. Solo facts (D)

- Enemy damage and health scale by nearby players: each extra player adds 4% damage and 30% health within 100 m. **Solo is the baseline**, with no hidden reduction or penalty.
- Boss drops, raids and offerings do not change for solo.
- Nobody can revive you or hold attention. The Dead Raiser, tamed wolves and Trollstav do the second job from later stages.
- Sleeping needs only you. The night can always be skipped when the bed is valid.

## 10. What this means for the route (J)

1. Never enter a new biome in the old tier without the matching resistance mead.
2. Armour before weapon at each tier: the formula rewards it more than on Normal.
3. Carry a buckler and a dodge plan; mark in each fight which attacks are for which.
4. Use bows, fire and terrain for the first trolls, abominations and golems.
5. Bank the skills before risky fights: 5% per death adds up. A second death inside 10 minutes costs none.
6. State damage targets in hits with the player's listed weapon x0.7, not by the numbers on screen.

## Unsettled

- Attack values are the listed weapon damage of each creature. Some attacks may carry extra multipliers on projectiles or areas that were not traced one by one.

## Sources

- **Y1** Game data 1.0.32: KeySlider, ServerOptionsGUI, Humanoid, ItemDrop, Game, SpawnSystem, RandEventSystem.
- **Y2** `assembly_valheim.dll` 1.0.32: Character.RPC_Damage and ApplyDamage, Humanoid.BlockAttack, HitData.ApplyArmor, Game difficulty methods, SpawnSystem.
- **Y5** Pindrop, world modifiers: https://pindrop.gg/valheim/guides/world-modifiers. Same four values.
- **Y6** Search listing for valheim.fandom.com World Modifiers: same four values. The page itself returned HTTP 402 and was not read.
- **Y7** All Things How, weapon tier list (updated 26 December 2026): https://allthings.how/valheim-weapon-tier-list/. Agrees on Kall's resistances.
