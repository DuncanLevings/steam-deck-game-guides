# Systems: how the game works, with numbers

Edition: Dark Souls III on PC with both DLCs, unmodded. Written 2026-12-31.

Marks: **DATA** = decoded game files (`source-notes/data/van/`; attack ratings from `source-notes/tools/ar.mjs`). **FX** = darksouls3.wiki.fextralife.com, **TG** = thegamer soft-cap article, **PR** = Prima eGuide, **ST** = Steam threads, **MI** = movieinspired; all WEB, read through a page summariser. **INFERRED** = my reasoning. **Common** = widely known, no page fetched for it.

## 1. What shapes a first character

1. **Vigor to 27 first** (1,000 HP, DATA). It is the steepest part of the curve.
2. **Stay at or under 70% equip load.** Above it the roll is slow (section 6).
3. **Raise the weapon before the damage stat.** Reinforcement alone doubles base damage by +10 (DATA). Damage stats give only 25% of their bonus at 18 and 75% at 40.
4. **Fire infusion is the best early choice** with low stats. It beats Raw at every level (DATA, section 5).
5. **Ember = +30% maximum HP** until death, and summon signs show only while embered.
6. **Dodging beats poise.** Poise only works during heavy attacks.
7. **Dying costs souls, never maximum HP.** Hollowing has no stat penalty, and it needs Dark Sigils.
8. **Enemies come back at every rest, without a limit** (Common), so farming never runs dry, unlike Dark Souls II.
9. **Five respecs per cycle**, so early mistakes can be undone.

## 2. Controls (pad)

Only the PlayStation list could be read (FX). FX's skills page gives RB for the right attack and LT for skills on Xbox. The other Xbox labels are converted by button position (**INFERRED**; confirm in the game's own controls menu).

| Action | Xbox layout |
|---|---|
| Move / camera | Left stick / right stick |
| Lock on | Click right stick |
| Roll, backstep, run | B with stick; B alone; hold B |
| Jump | Click left stick while running |
| Act, talk, pick up | A |
| Use item | X |
| Two-hand a weapon | Y |
| Right hand: light / strong | RB / RT |
| Left hand: guard or attack / skill or parry | LB / LT |
| Kick | Stick forward + RB |
| Falling attack | RB while falling |
| Spell / item / left weapon / right weapon | D-pad up / down / left / right |
| Menu | Menu button |
| Gestures | PlayStation: touchpad. Xbox: View button (unconfirmed) |

## 3. Classes (DATA)

| Class | Lv | VIG | ATT | END | VIT | STR | DEX | INT | FTH | LCK | Weapon | Extra |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Knight | 9 | 12 | 10 | 11 | 15 | 13 | 12 | 9 | 9 | 7 | Long Sword | 100% shield, heavy armour |
| Mercenary | 8 | 11 | 12 | 11 | 10 | 10 | 16 | 10 | 8 | 9 | Sellsword Twinblades | |
| Warrior | 7 | 14 | 6 | 12 | 11 | 16 | 9 | 8 | 9 | 11 | Battle Axe | |
| Herald | 9 | 12 | 10 | 9 | 12 | 12 | 11 | 8 | 13 | 11 | Spear | Heal Aid |
| Thief | 5 | 10 | 11 | 10 | 9 | 9 | 13 | 10 | 8 | 14 | Bandit's Knife | Bow |
| Assassin | 10 | 10 | 14 | 11 | 10 | 10 | 14 | 11 | 9 | 10 | Estoc | Spook |
| Sorcerer | 6 | 9 | 16 | 9 | 7 | 7 | 12 | 16 | 7 | 12 | Mail Breaker | Soul Arrow, Heavy Soul Arrow, Young Dragon Ring |
| Pyromancer | 8 | 11 | 12 | 10 | 8 | 12 | 9 | 14 | 14 | 7 | Hand Axe | Fireball, Great Swamp Ring |
| Cleric | 7 | 10 | 14 | 9 | 7 | 12 | 8 | 7 | 16 | 13 | Mace | Heal, Force |
| Deprived | 1 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | Club | |

Knight is the safest first class: enough Strength, Dexterity and Vitality for the starting kit (INFERRED).

## 4. Attributes and soft caps

| Attribute | Gives | Worth stopping at |
|---|---|---|
| Vigor | HP (DATA): 1 = 300, 15 = 550, **27 = 1,000**, **50 = 1,300**, 99 = 1,400 | 27, then toward 40 to 50 |
| Attunement | FP (DATA): 1 = 50, 15 = 120, **35 = 280**, 60 = 350, 99 = 450. Also spell slots | A slot step, or 35 |
| Endurance | Stamina: about 160 at 40, 170 at 99 (TG) | **40** |
| Vitality | Equip load 40 + 1 per point (FX, TG), some physical defence | As the load needs |
| Strength, Dexterity | Weapon scaling (DATA curve): 18 = 25%, **40 = 75%**, **60 = 85%**, 99 = 100% | 40, then 60 |
| Intelligence, Faith | Same curve on magic, lightning and catalysts. Fire of Chaos and dark of Dark: 20 = 45%, **30 = 80%**, 50 = 90% (DATA) | 40 for weapons, 60 for spells; 30/30 for Dark or Chaos |
| Luck | +1 item discovery per point; bleed and poison build-up; Hollow scaling | 40 |

- Two-handing multiplies Strength by 1.5 (FX, TG): 27 counts as 40, 40 as 60, 66 as 99. It also helps meet a weapon's Strength need.
- Dexterity shortens casting until 50 (FX, TG). The Sage Ring adds 30, 35 or 40 to that for casting only (FX).
- TG lists 27 and 44 for Vigor; DATA puts the second break at 50.

### Spell slots (FX, ST and PR agree)

| Attunement | 10 | 14 | 18 | 24 | 30 | 40 | 50 | 60 | 80 | 99 |
|---|---|---|---|---|---|---|---|---|---|---|
| Slots | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

Deep Ring +1, Darkmoon Ring +2.

## 5. Damage, reinforcement and infusions

- Attack is split into physical (standard, slash, strike, thrust), magic, fire, lightning and dark. Each part meets its own defence, so split damage loses more against strong defence (Common). Boss weaknesses are in `data.md`.

### Reinforcement (DATA)

| Type | Cost per level | Total |
|---|---|---|
| Normal weapons, to +10 | +1 to +3: 2, 4, 6 Titanite Shards. +4 to +6: 2, 4, 6 Large. +7 to +9: 2, 4, 6 Chunks. +10: 1 Slab | 12 + 12 + 12 + 1 |
| Special weapons, to +5 | 1, 2, 4, 8 Twinkling Titanite, then 1 Slab | 15 + 1 |
| Dragon weapons, to +5 | 1, 2, 4, 8 Titanite Scales, then 1 Slab | 15 + 1 |

- Boss soul weapons take Scales and other unique ones Twinkling Titanite (Common; the material table has a third, "Dragon Scale" row set that looks unused, INFERRED).
- Special and dragon weapons can't be infused (Common).
- Andre also charges souls. Slabs are limited: 8 per cycle in the base game (`endgame.md`). Take several weapons to +9 before spending one.

### Infusions: which and when

Changing infusion costs a gem and souls; the level is kept. Coals: `endgame.md`, section 6.

Long Sword attack rating (DATA, one hand):

| Stats | Infusion | +0 | +3 | +6 | +10 |
|---|---|---|---|---|---|
| STR 12, DEX 12 | Normal | 124 | 164 | 204 | 259 |
| | Raw | 137 | 198 | 246 | 309 |
| | **Fire** or **Deep** | **188** | **246** | **310** | **408** |

| Stats at +10 | Best | Others |
|---|---|---|
| STR 40, DEX 12 | Fire 408 | Heavy 382, Normal 351 |
| STR 60, DEX 12 | Fire 408, **Heavy 406** | |
| STR 12, DEX 40 | Fire 408, **Sharp 406** | |
| STR 40, DEX 40 | **Refined 445** | Sharp 428, Normal 416, Heavy 382; Hollow 402, or 448 with 30 Luck |
| INT 60 | **Crystal 459** | Simple 417 |
| FTH 60 | **Lightning 459** | Blessed 338 |
| INT 30, FTH 30 | **Dark or Chaos 473** | 394 at +6, 324 at +3 |
| INT 40, FTH 40 | **Dark or Chaos 487** | |

| Infusion | Use it when |
|---|---|
| **Fire** | From the first Fire Gem to about 40 in a damage stat. No scaling, no buffs |
| **Deep** | The same numbers in dark. Swap in where an enemy resists fire |
| Raw | Only when you want resins or weapon buffs on low stats |
| Heavy / Sharp / Refined | 40 or more in Strength / Dexterity / both. They can be buffed, which puts them ahead of Fire |
| Crystal / Lightning | 40 to 60 Intelligence / Faith |
| Dark / Chaos | 30 Intelligence and 30 Faith: the best return per level in the game |
| Simple / Blessed | Slow FP / HP recovery. Good on an off-hand weapon, weak as the main one |
| Hollow | Luck builds with 15 or more hollowing |
| Blood / Poison | Status builds only |

- Can take resins and weapon spells: uninfused, Raw, Heavy, Sharp, Refined, Hollow (FX). The elemental ones can't.
- Values are for one weapon. Weapons with strong own scaling pass Fire a little earlier.

## 6. Equip load and rolling (FX)

| Load | Roll |
|---|---|
| Up to 29.9% | Same invincibility, more distance |
| 30 to 70% | Normal, 13 invincible frames |
| 70.1 to 99.9% | Slow, 12 frames, long recovery, stamina returns 20% slower |
| 100% and over | No rolling or running |

- Raise the limit: Havel's Ring x1.15, 1.17, 1.18, 1.19 (+0 to +3). Ring of Favor: load x1.05, HP x1.03, stamina x1.09 (DATA).
- Shields and unused weapons in the slots count too.

## 7. Poise (FX, ST)

- Poise works **only in hyper-armour frames**: mid-swing with heavy weapons and some skills. Standing in heavy armour doesn't stop a stagger.
- Armour poise is a percentage that slows the drain of a hidden pool. The pool refills after about 30 seconds without being hit, or when it breaks.
- For a dodge player armour is worth wearing for absorption, not for poise. Wolf Ring helps heavy weapons only.

## 8. FP and weapon skills

- LT uses the skill of the left-hand weapon, or of the weapon held in two hands. Most right-hand weapons therefore need two-handing (Y) for their skill (FX).
- A left-hand shield marked **"Weapon Skill"** passes LT to the right-hand weapon; one with **Parry** parries.
- Without enough FP the skill still runs, but weaker, and it costs more stamina (FX).
- FP comes back with Ashen Estus, not over time. Simple infusion is the exception.

## 9. Estus, embers and recovery

| | Numbers |
|---|---|
| Estus heal by level (FX) | +0 250, +1 335, +2 410, +3 470, +4 515, +5 535, +6 550, +7 565, +8 580, +9 590, +10 600 |
| Flasks (FX) | 4 at the start (3 Estus, 1 Ashen), 15 with all 11 shards |
| Estus Ring, Ashen Estus Ring | x1.2 (FX, DATA) |

- **Bone shards pay early**: +1 to +4 give 265 of the 350 extra HP.
- **Split** the flasks between Estus and Ashen Estus with Andre, free, any time. Melee: all Estus or one Ashen. Casters: a third to a half Ashen (INFERRED).
- Killing groups refills some flasks through a hidden gauge (FX).
- **Ember**: +30% maximum HP (DATA 1.3), full heal on use, lasts until death. Beating a boss also embers you (FX).
  - Being embered shows NPC summon signs, and also lets NPC invaders in.
  - 54 lie on the ground in one playthrough (DATA). Handmaid sells them at 2,500, Greirat at 2,000, Patches at 5,000 (DATA).
  - Use one before a boss, not while exploring.

## 10. Item discovery

- Chance = w x D/100 ÷ (w x D/100 + the other weights) (FX; the DATA lots mark which items the multiplier touches). Discovery has steady but falling returns.
- D = 100 + Luck + gear. The sources, totals and farm tables are in `endgame.md`, section 9. It is read at the kill.

## 11. Status effects

| Effect | What it does | Cure |
|---|---|---|
| Poison | Slow HP loss | Purple Moss Clump |
| Toxic | Faster HP loss | Blooming Purple Moss Clump |
| Bleed | One burst. On you about 15% of maximum HP plus 50 to 200 (FX); most bosses lose about 8%, normal enemies 20% or more | Bloodred Moss Clump before it fills |
| Frostbite | One burst of about 11% of maximum HP plus 85, then about 7% more damage taken and slower stamina (FX) | Rime-blue Moss Clump |
| Curse | Instant death when the bar fills. Basilisks and some hexes | Purging Stone |
| Equipment breakage | Durability refills at a bonfire unless the item broke | Andre, or Repair |

- Divine Blessing and Caressing Tears clear most of them (FX).
- FX warns its bleed numbers mix tests before and after patch 1.11. Treat them as rough.
- Each boss's limits are in `data.md`: Vordt and Yhorm are immune to everything. The Old Demon King and the giants stop bleed.

## 12. Hollowing

- Only **Dark Sigils** cause it. Yoel gives one with each free level, up to five; Anri's rite adds three (DATA). Eight open the Usurpation ending.
- Each death then adds hollowing equal to the number of sigils (FX).
- No stat penalty. At 15 the character looks hollow and Hollow-infused weapons give +5 Luck each, at most two (FX).
- Lower the hollowing with a Purging Stone or the Velka statue in the Undead Settlement; both leave the sigils (FX).
- **The Fire Keeper can heal the sigils** (Fire Keeper Soul and souls). That ends Yuria's line and the Usurpation for the cycle (FX, MI). Never do it on that route.
- Untrue White Ring hides the look.

## 13. Respec

- Rosaria, in the Cathedral, for **1 Pale Tongue**. Up to **5 per cycle**, shared with appearance changes (FX).
- Three tongues lie on the ground each cycle (DATA) and Darkwraiths drop more at 5%.
- Attributes return to the class's start values. Reinforced gear isn't touched.
- Respec alone doesn't end Sirris's quest (FX; DATA in `missables.md`). Offering tongues does: `endgame.md`, section 3.
- The ten tongues for the Obscuring Ring come first.

## 14. New Game Plus

- The credits don't force the next cycle: the choice can wait, and the Firelink bonfire starts it later (FX). Do the farms and shopping first.
- **NG to NG+ is a big jump early and almost none late** (DATA):

| Boss | HP in NG | HP in NG+ | Boss attack | Souls |
|---|---|---|---|---|
| Iudex Gundyr | 1,037 | 3,561 | x1.90 | x5 |
| Vordt | 1,328 | 4,146 | x1.97 | x5 |
| Curse-rotted Greatwood | 5,405 | 15,444 | x1.77 | x5 |
| Crystal Sage | 2,723 | 6,413 | x1.68 | x5 |
| Abyss Watchers (first body) | 1,548 | 3,250 | x1.48 | x4 |
| Pontiff Sulyvahn | 5,106 | 7,777 | x1.31 | x3 |
| Yhorm | 27,822 | 41,149 | x1.24 | x3 |
| Dancer | 5,111 | 6,625 | x1.15 | x3 |
| Dragonslayer Armour | 4,581 | 5,456 | x1.13 | x2 |
| Nameless King | 7,100 | 7,108 | x1.09 | x2 |
| Soul of Cinder | 6,557 | 6,655 | x1.13 | x2 |

- From the third playthrough on, NG+ health times 1.10, 1.15, 1.20, 1.30, 1.35, 1.40 (DATA, checked against FX's Vordt page). It stops growing at NG+7.
- **Kept**: level, gear, spells, rings, Estus and bone upgrades, covenant ranks, hollowing. **Lost**: key items (ashes, tomes, scrolls, coals), sigils, bonfires, people's progress (FX).
- New in later cycles: 21 rings in the second and 16 in the third.

## 15. NPC phantoms: help that works offline

- Needs the ember state and the area's boss alive. Two phantoms at once; the Dried Finger allows a third (FX).
- **Cost: the boss gains health** (DATA; the column is INFERRED from its values):

| Boss | One phantom | Two |
|---|---|---|
| Most (Greatwood, Watchers, Wolnir, Old Demon King, Pontiff, Yhorm, Oceiros, Champion Gundyr) | x1.5 | x2.0 |
| Vordt, Nameless King | x1.3 | x1.8 |
| Crystal Sage, Aldrich | x1.5 | x1.8 |
| Deacons | x1.0 | x1.3 |
| Dancer, Friede | x1.5 | x2.25 |
| Lorian | x1.5 | x2.7 |
| Soul of Cinder | x1.5 | x2.8 |
| Dragonslayer Armour | x1.5 | x3.0 |
| Midir / Gael | x1.35 / x1.5 | x1.7 / x2.2 |

- For a beginner **one phantom** is usually worth it, as it splits the boss's attention. Two rarely pay at x2.5 and more (INFERRED).

| Boss | Signs (DATA; conditions FX) |
|---|---|
| Vordt | Lion Knight Albert (Emma alive); Sword Master (if you beat him outside Firelink) |
| Crystal Sage | Eygon of Carim (quest state) |
| Abyss Watchers | Black Hand Gotthard; Sirris; Londor Pale Shade (five sigils, Yuria friendly); Yellowfinger Heysel (after a tongue to Rosaria) |
| Deacons | Anri; Horace; Sirris |
| Old Demon King | Great Swamp Cuculus; Knight Slayer Tsorig (only after he was beaten: INFERRED from the flag) |
| Pontiff Sulyvahn | Anri; Gotthard; Londor Pale Shade |
| Oceiros | Hawkwood |
| Champion Gundyr | Sword Master |
| Dragonslayer Armour | Eygon; Sirris |
| Twin Princes | Sirris; Orbeck |
| Soul of Cinder | Yuria; Londor Pale Shade |
| Yhorm | No sign. Siegward joins if his quest was finished |
| Archdragon Peak | Hawkwood, for the area only |
| Friede | Gael |
| Demon Prince | Gael; Lapp |
| Halflight, Midir | Lapp (or Patches); Shira |

- None: Iudex Gundyr, Greatwood, Wolnir, Aldrich, Dancer, Nameless King (DATA: no sign event found for them).
- **NPC invaders** come offline too, only while embered with the area's boss alive. Event rows (DATA): Heysel twice and the Londor Pale Shade in the Farron Keep map, Longfinger Kirk in the Cathedral, Creighton and the Pale Shade in Irithyll, Tsorig in the Catacombs, Alva at the Irithyll Dungeon, Kriemhild in Untended Graves, Hodrick in the Undead Settlement (FX).

## 16. Rings worth knowing early

| Ring | Effect |
|---|---|
| Life Ring | HP x1.07, +3 x1.10 (DATA) |
| Chloranthy Ring | Stamina returns faster, +7 (DATA) |
| Ring of Favor | HP, stamina and load together |
| Prisoner's Chain | +5 to Vigor, Endurance and Vitality; about 4% more damage taken (DATA) |
| Covetous Silver Serpent Ring | Souls x1.1 (DATA) |
| Covetous Gold Serpent Ring | Item discovery +50 to +115 |

## 17. Conflicts

| Point | Sides | Used here |
|---|---|---|
| Later-cycle health | FX's general table: +7 to +25% for NG+2 to NG+6. DATA: x1.10 to x1.40 | DATA |
| Ember price | FX pages differ. DATA: 2,500, 2,000 or 5,000 by seller | DATA |
| Vigor's second break | TG 44; DATA 50 | DATA |
| Bleed on bosses | FX 7.8% to 16.8% by boss and test | About 8%, rough |
| Phantom health | FX "a lot"; other pages quote Dark Souls 1 numbers | DATA |

## 18. Unknown

- **Xbox buttons**: FX, Gamepressure (pictures only), Prima and StrategyWiki tried; two of them blocked. A look at the in-game menu settles it.
- **Whether NPC phantoms cost Estus charges.** No page found. Two searches.
- **Stamina curve**: 160 at 40 has one source (TG); the row in the game's curves wasn't identified.
- **Poison and Toxic loss per second**: one old test only.
- **Exact deep numbers of Frostbite and Bleed after patch 1.11.**
- **Poise values per armour piece** aren't decoded.
- **Burial gift list** isn't decoded; Life Ring and Fire Gem are known from FX.
- **Souls Andre charges** per level and per infusion weren't read.
