# Build candidates: Bearer of the Curse Edition (1.5.1)

Researched 30 December 2026. **DATA** = decoded tables of the mod, with the unmodded tables beside them. **WEB** = author or player, mostly about 1.0.x. **INFERRED** = ours. Unlabelled numbers in tables are DATA or calculated from DATA (section 2). **Nothing was played.** Verdicts, "strong", "fun" and "easy" are judgements. The cheat room (objects 10236300 to 10236346) is never a source.

## 1. Verdict

| Rank | Build | Power | Together at | Only this mod? | Use |
|---|---|---|---|---|---|
| 1 | **Black blade samurai** (Kuro Murakumo, with an Uchigatana) | High | **04-forest-2**, about level 17 | The sword's moves and its place in the first hours. Its damage equals the ordinary Murakumo | **Main** |
| 2 | **Fist fighter** (Crimson Caestus) | Good against armoured early bosses, weak later | 04-forest-2, any level | Moves, yes | Second, optional: write it for fun |
| 3 | Giant's club (Stained Great Club) | **Highest numbers of all** | 04-forest-2, about level 15 | Moves, slightly | Not its own build: put it in the shared **Strength** build |
| 4 | Whip fighter | Low, high with an Old Whip | Whip at once, Old Whip by luck | Whips are 2 to 3 times faster here | Leave out |
| 5 | Golden Greataxe | High | About level 13 in two hands, 29 in one | Moves | Leave out: one line in Strength |
| 6 | Moonlight and dark sword casters (Bluemoon Sword, Blue Flame, Dark Greatsword) | Medium to high | Late, except the Bluemoon Sword | Partly | Leave out: **repeats both earlier picks** |

**Why the samurai as main (judgement):** a wide, quick curved blade held in both hands, no spells and no element needed, online in the second hour. It isn't the lightning rapier (big sweeps, half again the damage per swing, all points in Dexterity and health) and not a magic sword. No boss resists it badly.

**Honest costs**
- It's not the strongest. The Stained Great Club from the same chest does 26% more with light swings and is well ahead on heavies.
- Its attack total is the vanilla Murakumo's to the point. What the mod adds is speed, moves and getting it about 13 phases earlier.
- Two-handed second heavy swing is poor (x0.907). Use one heavy, then light swings.
- The two black blades **can't** be used together in power stance. A pair is Uchigatana + Kurotetsu Katana.

## 2. Method and what it can't say

- Weapon total = base at that level x infusion share and multiplier, plus stat bonus x scaling, per element (`ar2.mjs`, within about 1% of published totals in the last guide). The damage bonus tables are unchanged in this mod, checked.
- Boss hits: ((physical - defence / 10) x slash, thrust or strike factor + each element x (1 - resistance)) x move multiplier, averaged over 41 bosses. Defence / 10 is INFERRED. **Compare only, don't quote as real damage.**
- "Lights" = first + second two-handed light swing. "Heavies" the same for heavies.
- **Speed** = start-up factor of the motion, higher is faster (INFERRED from the pattern; WEB agrees on the Zweihander). Animation lengths aren't readable, so there is no true damage per second.
- **Stamina index** = class multiplier x weapon multiplier, for the first and second swing. Which column belongs to which swing is INFERRED. Low is good. Real costs unknown.
- "(n)" after a boss = number of two-swing chains to empty its first-run health, unbuffed.

## 3. The Majula mansion chest

- **DATA:** metal chest 10045500, cellar, next to the Soul Vessel. Bluemoon Sword, Kuro Murakumo, Kurotetsu Katana, Dark Sting, Golden Greataxe, Stained Great Club, Crimson Caestus: **one each per playthrough**, not renewed by an Ascetic.
- **DATA:** the front door takes the **House Key**. Its only source is Cartographer Cale in the Forest cave, by talking, as in the unmodded game. Door script unchanged.
- **So:** key in 03-forest-1, chest in 04-forest-2 at the existing mansion step. INFERRED 2 to 3 hours in for a first-time player. A skeleton guards the cellar (WEB). Both video players had it early.
- **WEB:** the save must have been started with the mod.
- The step becomes **required for the main build**. Take everything: the other builds want five of the seven.

**The seven against their ordinary twins (DATA).** Attack, scaling, requirements and weight are identical. Durability is higher and moves differ.

| Weapon (twin) | Needs Str/Dex | Weight | What's new in the hand |
|---|---|---|---|
| **Kuro Murakumo** (Murakumo) | 20/20, two hands 10/20 | 12 | Two-handed lights start far quicker (1.6 and 2 against 0.6 and 1.5). One-handed first heavy is slower (0.35 against 0.85). Two-handed second heavy weaker (x0.907 against x1.512) |
| **Kurotetsu Katana** (Blacksteel) | 14/25 | 8 | Very quick two-handed chop (2.6), straight-sword one-handed heavies. Bleeds |
| **Dark Sting** (Rapier) | 5/12 | 1.5 | Every heavy is a flurry of small stabs with a big last one. Two-handed light starts at 1.4 against 0.8 |
| **Golden Greataxe** (Greataxe) | 32/10 | 15 | Quicker, slightly weaker light swings |
| **Stained Great Club** (Great Club) | 28/4, two hands 14/4 | 15 | Greatsword swing as second light (x1.166), stronger rolling and running hits |
| **Bluemoon Sword** (Longsword) | 10/9 | 3 | Drangleic Sword style heavies |
| **Crimson Caestus** (Caestus) | 10/7 | 0.5 | Bone Fist moves: double hits, and a slow two-handed heavy with a large flat bonus |

## 4. The numbers side by side

**At +3, when the chest opens (Forest to Wharf)**

| Weapon, stats Str/Dex | Total | Lights | Heavies | Speed, lights | Stamina, lights | Pursuer | Old Dragonslayer | Lost Sinner |
|---|---|---|---|---|---|---|---|---|
| **Kuro Murakumo** 20/20 | 297 | 550 | 576 | **1.6 / 2** | 1.54 / 0.63 | 528 (8) | 545 (13) | 579 (11) |
| Kurotetsu Katana 14/25 | 186 | 296 | 401 | 2.6 / 1 | 1.53 / 1.53 | 289 (14) | 289 (25) | 323 (20) |
| Uchigatana 14/25 | 202 | 333 | 425 | 1 / 1.3 | 1.50 / 1.50 | 324 (13) | 326 (22) | 360 (18) |
| **Crimson Caestus** 20/8 | 147 | 278 | 505 | 1 / 1.2 | **0.99 / 1.00** | 343 (12) | 257 (28) | 301 (21) |
| Whip 10/20 | 178 | 278 | 346 | 2.5 / 2.4 | 1.09 / 1.11 | 272 (15) | 270 (27) | 304 (21) |
| Dark Sting 10/20 | 190 | 308 | 522 at least | 1.4 / 0.9 | 1.07 / 1.09 | 292 (14) | 292 (25) | 325 (20) |
| **Stained Great Club** 28/8 | 354 | **724** | **977** | 1 / 1 | 1.15 / 1.17 | 859 (5) | 693 (11) | 728 (9) |
| Golden Greataxe 32/10 | 320 | 603 | 788 | 1.2 / 1.15 | 1.17 / 1.19 | 577 (7) | 598 (12) | 632 (10) |
| *Strength:* Greatsword 28/10 | 339 | 646 | 846 | 1.4 / 1.4 | 1.93 / 0.79 | 618 (7) | 642 (11) | 676 (9) |
| *Rapier knight:* Rapier 10/20 | 190 | 308 | 384 | 0.8 / 0.8 | 1.07 / 1.09 | 292 (14) | 292 (25) | 325 (20) |
| *Cleric:* Mace 12/5 | 208 | 360 | 448 | 0.75 / 0.85 | 1.09 / 1.11 | 434 (9) | 340 (21) | 374 (17) |
| *Dark swordsman:* Longsword 10/9 | 187 | 298 | 358 | 0.8 / 0.8 | 1.50 / 1.50 | 291 (14) | 291 (25) | 325 (20) |
| *Twin blades:* Scimitar 11/24, one alone | 189 | 303 | 387 | 0.65 / 0.5 | 0.96 / 0.98 | 296 (14) | 296 (25) | 330 (19) |
| *Ordinary:* Zweihander 24/12 | 284 | 520 | 652 | 1.4 / 1.4 | 1.54 / 0.63 | 500 (8) | 515 (14) | 549 (12) |
| *Ordinary:* Claymore 20/13 | 242 | 424 | 532 | 1.2 / 1 | 1.21 / 1.34 | 409 (10) | 418 (17) | 452 (14) |

**Finished**

| Weapon | Stats Str/Dex/Int/Fth | Total | Lights | Heavies | Mirror Knight | Velstadt | Fume Knight | Sir Alonne | Burnt Ivory King |
|---|---|---|---|---|---|---|---|---|---|
| **Kuro Murakumo +10** | 20/40/4/5 | 475 | 957 | 1,003 | 901 (12) | 871 (13) | 921 (13) | 945 (13) | 921 (13) |
| the same, lightning | 20/40/4/10 | 585 | 1,007 | 1,055 | 725 (15) | 793 (14) | 933 (13) | 1,003 (12) | 888 (14) |
| Kurotetsu Katana +10 | 20/40 | 330 | 626 | 822 | 589 (19) | 559 (20) | 586 (21) | 610 (20) | 586 (21) |
| Uchigatana +10 | 20/40 | 325 | 614 | 785 | 579 (19) | 548 (21) | 575 (21) | 599 (20) | 575 (21) |
| **Crimson Caestus +10** | 40/20 | 245 | 580 | 826 | 680 (16) | 577 (20) | 505 (24) | 536 (23) | 505 (24) |
| Whip +10 | 20/40 | 287 | 527 | 658 | 497 (22) | 467 (25) | 487 (25) | 511 (24) | 487 (25) |
| Old Whip +5 | 20/40 | 422 | 836 | 1,042 | 787 (14) | 757 (15) | 799 (15) | 823 (15) | 799 (15) |
| **Stained Great Club +10** | 40/12 | 553 | **1,208** | **1,630** | 1,412 (8) | 1,258 (9) | 1,128 (11) | 1,152 (11) | 1,128 (11) |
| Golden Greataxe +10 | 40/12 | 501 | 1,017 | 1,330 | 957 (11) | 927 (12) | 981 (12) | 1,005 (12) | 981 (12) |
| Bluemoon Sword +10, magic | 18/18/50/5 | 383 | 589 | 720 | 595 (18) | 541 (21) | 534 (23) | 591 (21) | 501 (24) |
| *Strength:* Greatsword, lightning | 40/15/4/30 | 652 | 1,143 | 1,496 | 831 (13) | 908 (13) | 1,067 (11) | 1,141 (11) | 1,016 (12) |
| *Rapier knight:* Rapier, lightning | 14/30/4/40 | 384 | 601 | 748 | 402 (27) | 441 (26) | 527 (23) | 582 (21) | 495 (25) |
| *Cleric:* Mace, lightning | 18/8/4/42 | 404 | 657 | 818 | 527 (21) | 533 (21) | 577 (21) | 635 (19) | 543 (23) |
| *Dark swordsman:* Longsword, dark | 16/16/30/30 | 383 | 579 | 692 | 594 (19) | 468 (24) | 533 (23) | 590 (21) | 499 (25) |
| *Twin blades:* Scimitar, lightning, one alone | 22/33/8/20 | 356 | 558 | 713 | 386 (28) | 418 (27) | 494 (24) | 547 (22) | 465 (26) |
| *Ordinary:* Murakumo | 20/40 | 475 | 957 | 1,254 | 901 (12) | 871 (13) | 921 (13) | 945 (13) | 921 (13) |
| *Ordinary:* Claymore | 20/40 | 365 | 706 | 884 | 665 (17) | 634 (18) | 667 (18) | 691 (18) | 667 (18) |
| *Ordinary:* Longsword, plain | 20/40 | 300 | 557 | 666 | 525 (21) | 495 (23) | 517 (23) | 541 (22) | 517 (24) |

- **Twin blades** together: one paired swing of two lightning Scimitars averages 435 (x1.8, 0.90 a hand), against 290 for one two-handed light.
- **Spells, per cast before resistance:** Soul Spear 1,202 with the Staff of Wisdom +5 and 50 Intelligence, 1,039 with the Sorcerer's Staff +10. Great Lightning Spear 831 with the Dragon Chime +5 and 50 Faith, plus a splash. Sunlight Spear 1,188 plus splash. Dark Orb 734 with the Sunset Staff +5 at 30/30. Damage formulas of these four are unchanged.
- Missing from the table: weapon buffs, resins, rings, bleed and the small stabs of the Dark Sting (their number isn't in the tables).

**What stands out**
1. **Lightning gives the samurai only about 5% on the average boss** and costs damage on Mirror Knight, Velstadt and the Ivory King. Keep the black blade **plain**. That saves the Boltstone and any Faith.
2. Against the 13 toughest and best known fights the black blade's first light swing stays between 452 and 514. The lightning Rapier's falls to 209.
3. The Uchigatana beats the Kurotetsu Katana early (333 against 296) with lower requirements and less weight. The Kurotetsu is a style choice.
4. Crimson Caestus late is no better than a plain Longsword per chain. It lives off weight 0.5, low stamina and strike damage.

## 5. Main build: Black blade samurai

**Idea:** Swordsman class. Kuro Murakumo in both hands for nearly everything, a quick Uchigatana for tight rooms and small targets.

| Stage | Weapon | Level and stats | Total |
|---|---|---|---|
| Stand-in, 01 to 04 | **Uchigatana +0**, in hand from the first minute, needs 10/16 | 12: Str 9, Dex 16. One point of Strength for one hand, none for two | 151 |
| Online, 04-forest-2 | **Kuro Murakumo in both hands**: 10 Str, 20 Dex | **17** | 273 (+2) |
| Bastille | Kuro Murakumo **+6** | about 40: 14/25 | 361 |
| About 50 | +6 | Vig 20, End 11, Vit 8, Att 6, Str 14, Dex 25, Adp 6, Int 8, Fth 5 | 361 |
| Tseldora | +10 | about 85: 20/35, one hand now works | 463 |
| About 100 | +10 | Vig 35, End 17, Vit 12, Att 6, Str 20, Dex 40, Adp 10, Int 8, Fth 5 | 475 |
| About 150 | +10 | Vig 50, End 25, Vit 24, Att 6, Str 20, Dex 40, Adp 25, Int 8, Fth 5 | 475 |

Stat lines add up with the Swordsman's start (level 12: Vig 4, End 8, Vit 4, Att 6, Str 9, Dex 16, Adp 6, Int 7, Fth 5; DATA, unchanged). Levels per phase are INFERRED from the unmodded guide's pace. 30/50 instead of 20/40 adds only 12 to the total.

**Side weapons**

| Item | Source in this mod (DATA) | When |
|---|---|---|
| Uchigatana | Swordsman start. Also a corpse in the Forest's salamander pit, McDuff 5,000 | 01 |
| Kurotetsu Katana (14/25) | Mansion chest | 04, optional |
| Uchigatana + Kurotetsu in power stance: 21 Str, 38 Dex | both above | about 90, optional. Both blades bleed |
| Murakumo, a spare for the pair with the black one: 30/30, weight 24 | Harvest Valley corpse near Central Earthen Peak. Ornifex 5,800 | 17-18 |
| Berserker Blade +5: 326, bleeds | Mad Warrior, Iron Keep, 20% | 19, luck |
| Bewitched Alonne Sword +5: 313, bleeds | Ornifex, Sir Alonne's soul + 18,000 | after 48 |
| A blunt spare: Mace | Lenigrast 1,200 | only if wanted: slash is never below x0.93 |

**Rings (DATA places):** Life Ring in a Heide metal chest, First Dragon Ring in a Forest metal chest near Cardinal Tower, Ring of Blades from the Pursuer, Royal Soldier's Ring at the Wharf, Chloranthy Ring only in the Shaded Woods, Third Dragon Ring from Drummond.

**Bosses**
- Toughest for it: Velstadt 13 chains, Fume Knight, Sir Alonne and Burnt Ivory King 13, Old Dragonslayer 13 at +3.
- Nobody resists it by more than 7% through damage type. High defence is the only brake: The Duke's Dear Freja, Velstadt, Smelter Demon, Mirror Knight.
- Bleed is **not** a boss plan: resistance is 100 on eleven of 41 bosses and 70 to 99 on eleven more. It works on Vendrick (20), the Chariot (15), both rat bosses, Dragonriders and Flexile Sentry (30). The black blade itself doesn't bleed.
- Buff: Gold Pine Resin (5 in Things Betwixt) on the plain blade for the Pursuer, Dragonriders and Chariot.

**How it differs from the shared six:** nearest is Strength. The samurai swings a lighter sword with a quicker start, at 84% of the Greatsword's light damage and 67% of its heavies. **Fun check (judgement):** the wide curved sweep hits groups, and on small screens a slow opening is the main cause of first-time deaths, which the 1.6 start eases.

**Beginner risks:** no shield plan, little room for heavy armour before Vitality 12, wide swings catch walls in tight corridors (use the Uchigatana).

## 6. Second build: Fist fighter

| Stage | Weapon | Stats | Total | Lights / heavies |
|---|---|---|---|---|
| Stand-in | Caestus, Melentia 1,000 | 5/5 in both hands | ordinary moves | |
| Online, 04 | Crimson Caestus +3 | 20/8 | 147 | 278 / 505 |
| About 50 | +6 | 28/10 | 178 | |
| Finished | +10 | 40/20; 50/30 | 245; 268 | 580 / 826 |

- **For:** strike damage gets a bonus from Ruin Sentinels and Belfry Gargoyles (x1.35), Skeleton Lords (x1.5), Pursuer, Dragonriders, Mirror Knight and Old Iron King (x1.2). Weight 0.5 leaves the whole load for armour. Among the lowest stamina indexes in section 4.
- **Heavy hit:** two-handed second heavy x1.68 with 120 flat, but it starts at 0.5, very slow. Best on a staggered or recovering boss.
- **Parry:** the same early bosses can now be parried and riposted (WEB, author). The window after it is short and one player couldn't use it on the Pursuer. Offer it, don't build on it.
- **Against:** shortest reach. Weak late: 23 to 24 chains on Fume Knight, Alonne and Ivory King. **Worst: Aldia 28 chains, Covetous Demon** (strike x0.7). Then Rotten and Chariot (x0.85).
- Only one Crimson Caestus per playthrough. An ordinary Caestus pairs with it at 15/11. Bone Fist (Eleum Loyce) is weaker: 221 at 50/30.
- **Judgement:** fun, distinct from everything before, clearly harder. Optional, never the main for someone new to the series.

## 7. Left out, and why

| Candidate | Why |
|---|---|
| Stained Great Club alone | Best numbers in the mod: 5 chains for the Pursuer at +3. But it plays like the shared Strength build. WEB: one player called it far too strong. **Give it to Strength** |
| Golden Greataxe | 32 Strength in one hand, 16 in two. Weaker than the club, better only on Aldia, Covetous Demon and other strike-resistant bosses. Side note in Strength |
| Whip fighter | Start-up 2.5 against 0.8 unmodded, real change. But 527 for a finished chain is the lowest here. The Old Whip (836, weight 2.5) comes only from nest trades: 3.8% per Petrified Something, 3.4% per Smooth & Silky Stone, about **25%** with the eight stones reachable by the Bastille. Bleed fails on bosses. Nice as a found toy |
| Dark Sting | It's the Rapier build with a flurry. Use it **inside** that build |
| Bluemoon Sword, Moonlight Greatsword, Blue Flame | Magic sword: the last guide's main again. Moonlight Greatsword still needs the Old Paledrake Soul |
| Dark Greatsword, Soul Greatsword casters | Clearly better here (casts 3 > 6; x1.9 > x2.3 and x2.0), but Dark Greatsword needs 55 Int, 29 Fth and lies in Shulva. **Repeats the first earlier pick** |
| "Black armor" weapons | Yellow Quartz Longsword 288, Black Flamestone Dagger 208, Bound Hand Axe 306, all +10: ordinary or below. Homunculus Mace 373 from Aldia's Keep, late. Transgressor's Staff: no source found |
| Boss weapons with new arts | All after the first third, or need souls the route spends elsewhere. Curved Dragon Greatsword 539 needs the Ancient Dragon, Iron King Hammer 636 needs 50 Strength |
| Great Scythe reaper | 355 at +10 with bleed 800, from Tseldora or Gren: too late, bleed resisted |
| Dual-wield without stance | WEB: alternating R1 and L1 gives quicker chains and strong heavies at 1.5 times the needs. A technique for Twin blades, not a build. No damage can be read from the tables |

## 8. The six shared builds

**Common changes (DATA)**

| What | Consequence for all six |
|---|---|
| Ordinary weapon totals, scaling and bonus curves | **Unchanged, checked.** All damage advice holds |
| Recovery factor after swings raised nearly everywhere, start-up slightly slower | Combat feels quicker after a swing (WEB agrees) |
| Durability +20 on nearly all | Fewer repairs |
| **Start gifts:** no Healing Wares, so no Life Ring gift | Take the **Estus Flask Shard**. Life Ring comes from a Heide metal chest (05), not the Forest |
| **Chloranthy Ring:** Shaded Woods chest near Shaded Ruins (was the Forest) | Missing until phase 22-23 in all six. Ring of Binding (Things Betwixt), then Life Ring and First Dragon Ring (Forest chest) fill the gap |
| **Large Titanite Shards at McDuff: 4,000 each** (was 2,500) **and locked** by a flag that also opens Melentia's Brightbugs | See below. +6 for a second weapon in the Bastille no longer holds |
| Titanite Shards: Lenigrast unlimited at 800 (was 10) | +3 for any number of weapons is easier |
| Roll protection starts near 12 frames, grows only past about 25 Agility points of the table (`systems.md`) | Early Adaptability targets (15, 20, 24) buy no safer roll. Put those points into Vigor, keep only what drinking speed needs. The late targets stay |
| Dull Ember, Boltstone in the Shaded Ruins | **Unchanged places**, so infusion timing holds. Targray sells Boltstones at 7,000 without limit |
| Third Dragon Ring from Drummond, Second from Saulden, First in the Forest | First Dragon Ring much earlier, the others need a talk (section 9) |
| Lightning resisted more by Velstadt (15 > 55), Throne Defender (15 > 50), Darklurker, Ivory King, Sentinels, Rotten, Sinh | Four lightning builds lose ground late. Each needs its plain second weapon |

**+6 in the Bastille:** takes six Large Titanite Shards. Free ones up to there: Forest 2, Wharf 1 (a certain drop), Bastille 5, eight in all (DATA). **One weapon reaches +6 as planned, a second doesn't** until the lock opens. The script opens it when a world counter reaches 1. The counter's meaning wasn't found. A player also asked where McDuff's sales went (WEB, unanswered).

### Per build

| Build | Still true | Moved or changed | Do instead |
|---|---|---|---|
| **Sorcerer** | Class gear with staff and Soul Arrow, all spell needs, slots, prices. Soul Spear, Great Heavy Soul Arrow, Homing Soulmass damage. Witchtree Branch, Clear Bluestone Rings, Southern Ritual Band, Lion Mage robe, Hexer's Hood | **Staff of Wisdom: no longer in Tseldora, Straid gives it after four boss soul trades** (same counter and script that gave the Black set before). Southern Ritual Band+1 in Tseldora near Chapel Threshold. Pyromancy Flame in Things Betwixt instead of the Wharf. Soul Greatsword 6 casts, x2.0. Casting 8 to 20% faster. Lost Sinner resists magic more (15 > 30), Smelter in Brume Tower 72 | Full strength at 50 Int needs the four trades. Until then Sorcerer's Staff +10 (357 against 448). **Bluemoon Sword** or the lightning Mace as melee. Add Soul Greatsword from the castle |
| **Lightning rapier knight** | Rapier at Lenigrast 1,000, all totals, Craftsman's Hammer, Sunlight Blade, Ring of Blades | Knight starts in the Alva set, not Falconer, with a Silver Eagle Kite Shield already in hand (saves 1,500). Rapier thrusts x1.176 as before | **Dark Sting** from 04: same total, quicker start, flurry heavies. Never melee Mirror Knight with lightning (27 chains): hammer. Online at 49 as before |
| **Strength** | Greatsword needs and totals, Great Club in the Gutter, Craftsman's Hammer, Light Crossbow | **Greatsword is a corpse in the Forest's salamander pit, the Wharf chest now holds the Zweihander** (24/12, weight 12). Vengarl still sells the Greatsword. Greatsword's heavy swings reshuffled, still x1.512 | **Stained Great Club at 04 (14 Str in both hands) is the new start**, online at about level 15 instead of 21 at the Wharf. It replaces the Gutter club: a second big weapon 25 phases early. Lightning Greatsword stays as the partner |
| **Lightning cleric** | Chimes, lightning spears and their damage, Sunlight Blade, Mace totals | **Cleric starts with a Hand Axe, not a Mace.** Lightning Spear chest shifted near Central Earthen Peak. **Sunlight Spear lies in a Brume Tower chest near the Foyer**, no 30 medals. Splintering Lightning Spear in Shulva, not Eleum Loyce. Mace now bleeds, two-handed heavies cost much stamina as before | Buy the Mace from Lenigrast, 1,200, first. Move the 55 Faith target to 46-brume. Bring the plain Mace to Velstadt, Throne Defender, Mirror Knight |
| **Dark swordsman** | Dark Orb, Dark Weapon, Resonant spells, Longsword, Sunset Staff, Dark Clutch Ring, Old Leo Ring | The burning Longsword chest in the Forest cave is unchanged, infusion checked. Dark Greatsword x2.3 with 6 casts. Dark Dance much stronger. Last Giant, Gargoyles, Guardian Dragon resist dark more | As written. Darklurker is its worst (210 a swing): lightning Mace |
| **Twin blades** | Scimitar totals, pairs at 0.90 a hand, Maces, needs 11/24 | Swordsman starts with **Uchigatana + Scimitar**, not Shortsword + Scimitar. McDuff sells Scimitars at 1,200 without limit. Paired start-up faster (0.85 and 0.9 > 1.2) | Early pair: Uchigatana + Scimitar at 15/24, or skip the Shortswords. Two Scimitars at the Bastille, level 38, as before. Clearly **better** than unmodded |

**Winners:** Strength (earlier, stronger club), Twin blades, Rapier (free better sword). **Losers:** Sorcerer (staff costs four boss souls), Cleric (no Mace at the start, lightning resisted late) though its best spear is easier.

## 9. Conflicts

- **Salamander pit door.** The door script still asks for the Basement Key (the renamed Iron Key), and that key has **no source** in the item lists. Its old corpse in Iron Keep now holds Flash Sweat. But a player took the Greatsword from the pit on the first Forest visit (1.0.x), and another post lists both pit weapons as early. Probably the door is open or gone: settle in `gates.md`. Until then Strength shouldn't depend on it, the mansion club doesn't.
- **Saulden's Second Dragon Ring:** needs a counter of 9 or more in his talk script, after two earlier talks. The base notes tie the old gift (Ring of Steel Protection) to 100 deaths, which this branch doesn't match. INFERRED: residents of Majula. Killing him also drops it: don't.
- **Drummond's Third Dragon Ring:** DATA shows a world flag; WEB says after the Giant Lord. They fit.
- **Adaptability:** the mod page says scaling again after 25, a later author comment says 20. See `systems.md`.
- **Player opinions** (Stained Great Club, Uchigatana parries) are from 1.0.x.

## 10. Unknown, and what was tried

| Unknown | Tried |
|---|---|
| Animation lengths, so true damage per second | Only speed factors are in the tables |
| Real stamina cost per swing | Multipliers read, slot meaning INFERRED |
| Damage in alternating R1 and L1 play | 341 new motion rows exist, no player numbers |
| What opens McDuff's Large Titanite Shards | Flag traced to a counter in the Majula script (value 1 of 5). The counter isn't named |
| Hits in the Dark Sting's flurry | Not in the tables |
| Ring effect sizes | Durability changes only were compared. King's Ring and Ring of Restoration each have one changed value, meaning unknown |
| Whether the Caestus still parries in the left hand | Not checked, INFERRED yes |
| How any of it feels | Not played. The first hour with the black blade is the test |

**To confirm in play:** the mansion chest on a fresh save, the black blade's two-handed chain, whether the pit is open, McDuff's stock on the first visit.

## 11. Tools added

In `source-notes/tools/`: `chain.mjs mid|late` (two-swing chains, section 4), `bossdps2.mjs mid|late` (single swings, resistances, bleed), `buildtot.mjs`, `totals2.mjs`, `wdiff.mjs`, `reskin.mjs`, `anim.mjs`, `newmoves.mjs`, `wcols.mjs`, `col74.mjs`, `stam.mjs`, `spelldiff.mjs`, `srcdiff.mjs`, `objitem.mjs`, `nest.mjs`, `classes.mjs`, `shoprow.mjs`, and `dps.mjs` copied from the last guide. `srcs.mjs`, an existing tool, was changed: its cheat room filter now covers 10236300 to 10236346.
