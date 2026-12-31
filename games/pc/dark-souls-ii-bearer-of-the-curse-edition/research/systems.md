# Rules, enemies and the 100% scope: what differs from the unmodded game

Difference report for version 1.5.1, written 2026-12-30. Base: `../../dark-souls-ii-scholar-of-the-first-sin/research/` (systems.md, endgame.md, missables.md, skeleton-coverage.md).

**Marks.** DATA = decoded from the mod's tables and compared with the unmodded ones. WEB = mod page, its posts, or video captions (`web-research.md`, `source-notes/raw/`). INFERRED = my reading. Numbers are written base > mod. NG = first playthrough. Tools named here are in `source-notes/tools/`.

## 0. What changes the route

1. **All 38 achievements fit in the first playthrough with no Bonfire Ascetic** (DATA for the items and scripts; INFERRED as a whole). The base route needed three playthroughs for them.
2. The spell reasons for a third playthrough are gone: the four Old souls drop on the first kill, Wellager sells his three spells in NG, and Sunlight Spear lies in a Brume Tower chest.
3. Playthrough 2 is now only for +2 rings and second boss souls. Playthrough 3 is only for one weapon, the King's Shield.
4. Covenant ranks need a tenth or less of the base offerings in most covenants. The two bell-watch phases, both medal phases and the rat-tail phase shrink to minutes.
5. About 20 bosses have 15 to 150% more health in NG. Old Dragonslayer (phase 07) is the first wall for a new player.
6. Roll protection starts near 12 frames whatever the Adaptability, so early points there buy nothing for rolling.
7. The mod's Awestone source is unproven, because the base route's farm target (Rhoy, Grave of Saints) was replaced. One unique item hangs on it: Vanquisher's Seal (6 Awestones). Slumbering Dragoncrest Ring now also comes from Manscorpion Tark.

## 1. The 38 achievements

All possible offline in NG. "Same" means the requirement and its data are unchanged. Checked: item groups, item sources, all boss kill flags (`BossBattleParam`), talk scripts (every one byte-identical), 50 of 53 map scripts byte-identical.

| Achievement | State | What changed |
|---|---|---|
| Self Recollection; This is Dark Souls | Same | Automatic |
| Supreme Weapon | Same | Reinforcement cost table identical |
| The Heir | Same rule | Nashandra 8,770 > 10,524 health |
| Last Giant; Sinner's, Iron Keep, Gulch, Brightstone Bonfire | Same flags | Tougher bosses except Freja's health (section 4) |
| Looking Glass Knight | Same flag | Boss now named Mirror Knight, 6,540 > 10,988 |
| Vendrick; King's Ring | Same | Still miss-able per run: before the last boss |
| Ancient Dragon | Same | Talk only. Attacking him isn't needed |
| Meek, Protector, Sanguinary, Clangorous, Brilliant, Ancients, Gnawing, Abysmal, Fittest Covenant (9) | Same | Leaders all present, some moved a few steps |
| Selfless Giver | **Much easier** | Rank 3 can be 3 or 5 offerings (section 1.3). Pilgrims of Dark still needs three chasms and Darklurker |
| Master of Sorcery, Miracles, Pyromancy, Hexes (4) | **Easier: all in NG** | Section 1.1 |
| Gesture Maestro | Same | All 20 gestures keep their sources |
| Curious Map | Works | Section 1.2 |
| Change of Clothes | Same | Rosabeth stands by The Far Fire bonfire after moving |
| Gathering of Exiles | Same | Section 1.4 |
| Moonlight Greatsword (Benhart); Lucatiel; Holder of the Fort (Drummond) | Same scripts | Allies hit faster and have 1,000 to 3,000 more health, so keeping them alive is easier (INFERRED). Lucatiel's sign moved in the Bastille; her valley spot is beside The Mines |
| Smith for Life | Same | 14,000 souls; Dull Ember still in the Bastille chest near The Tower Apart |
| Garrulous Miser | Same | 20,000 threshold; Ladder Miniature now 7,999 |
| Reflections on Disembodiment | Same | Vengarl's threshold unchanged |
| The Dark Soul | Possible | Follows from the rest |

WEB: the author and players say Steam achievements fire. One player reported every spell but Sunlight Spear, then found that too.

### 1.1 Spells

- **The groups are the same**: 31 sorceries, 28 miracles, 24 pyromancies, 23 hexes, same ids (`spellsrc.mjs`). Every one has a source. The Seeker of Fire 2 fault (an extra spell with no source) isn't here.
- **None needs NG+, an Ascetic, or a covenant farm** (DATA).

| Spell | Cheapest source now | Other sources |
|---|---|---|
| Sunlight Spear | Metal chest, Brume Tower, near Foyer (obj 50365540) | Heirs of the Sun rank 3: 5 medals |
| Hidden Weapon | Corpse, Shaded Woods, near Ruined Fork Road | Bell Keepers rank 1, Way of Blue rank 1 |
| Wrath of the Gods | Wellager 8,200 after Mirror Knight | Way of Blue rank 2, Blue Sentinels rank 2 |
| Great Chaos Fireball | Wellager 17,400 after Mirror Knight | Metal chest at Grand Cathedral, Eleum Loyce; Brotherhood rank 3 |
| Bountiful Sunlight | Wellager 11,000 | Metal chest near Shrine Entrance, Dragon Aerie; Licia; Blue Sentinels rank 3 |
| Climax | Pilgrims rank 3 | Navlaan's shop 17,600 |
| Affinity | Base source | Brotherhood rank 2 |
| Flame Weapon, Blinding Bolt, Crystal Soul Spear, Numbness | Straid or Ornifex, for an Old soul from the first kill | None |
| Crystal Magic Weapon | Metal chest near Outer Wall, Eleum Loyce (moved) | None |
| Splintering Lightning Spear | Near Hidden Sanctum Chamber, Shulva (moved) | None |
| Great Magic Weapon | Join the Company of Champions | None |
| Immolation; Warmth | Rosabeth 6,350; 5,200 | None |
| Soul Arrow; Heal; Guidance; Combustion | Corpses in Majula; Heide; Majula; Things Betwixt | Melentia no longer sells Soul Arrow or Heal |

- **Still tied to a quest:** Unleash Magic and Forbidden Sun (Navlaan; fallbacks: killing him, and a certain drop in Aldia's Keep) and Soothing Sunlight (Licia's invasion, unchanged).

### 1.2 Curious Map: tested against the Seeker of Fire 2 fault

All boss kill flags are unchanged, the Ancient Dragon still sets his own flag, Majula's map script is byte-identical, and Cale still gives the House Key. **It works as in the base route**, including light eight, which accepts either the king or the dragon.

### 1.3 Covenant ranks (DATA)

| Covenant | Base | Mod | Rewards by rank |
|---|---|---|---|
| Heirs of the Sun | 10/20/30 | 1/3/5 | Sunlight Parma; Sun Sword; Sunlight Spear |
| Bell Keepers | 10/30/100 | 1/3/5 | Hidden Weapon; **Illusory Ring of a Conqueror**; Bell Keeper set |
| Rat King | 10/20/35 | 1/3/5 | Stones; Bracing Knuckle Ring+1; **Illusory Ring of the Exalted** |
| Way of Blue | 1/5/10 | 1/3/5 | Hidden Weapon; Wrath of the Gods; Spirit Tree Shield |
| Blue Sentinels | 50/150/500 | 1/2/3 | Spirit Tree Shield; Wrath of the Gods; Bountiful Sunlight |
| Brotherhood of Blood | 50/150/500 | 1/2/3 | Curved Twinblade; Affinity; Great Chaos Fireball |
| Dragon Remnants | 10/20/30 | 1/2/3 | Head Stone; Torso Stone; Black Dragon Greatsword |
| Company of Champions | 10/25/50 | 3/6/9 | **Slumbering Dragoncrest Ring**; Vanquisher's Seal; 4 Titanite Slabs |
| Pilgrims of Dark | 1/2/3 | 1/2/3 | Unchanged spells; Xanthous set |

- **First Dragon Ring** is now in a metal chest near Cardinal Tower, Forest of Fallen Giants, not a Champions reward.
- **Slumbering Dragoncrest Ring** also comes from Tark with the Steel armour, in the award that gave a Fragrant Branch of Yore in the base game (lot 1502000). So no rat tails or Awestones are needed for it, and that one branch is missing from the base count. A branch now lies in Majula instead (obj 10046100).
- **Quickest Selfless Giver:** 5 rat tails. The rat drop rose from 1% to 10%, and both rat bosses give one each. Darklurker isn't needed for this one, but Resonant Soul and Great Resonant Soul still need Pilgrims ranks 1 and 2.
- **Dragon Scales:** 3 in all. One lies near Ritual Site and one is a script award in Aldia's Keep. Villard drops them at 10%, shrine knights at 1%, one Shulva enemy at 3%.
- **Sunlight Medals:** still 1% in the tables, from Falconers in Tseldora and Shaded Woods. Two rewards (Parma, Sun Sword) need 3 medals.

### 1.4 The town

The resident conditions are unchanged. Melentia, Rosabeth and Chloanne only stand on new spots: Melentia at (-7, -6), Rosabeth and Chloanne by the bonfire. Leave the killing of any resident until the achievement shows, as in the base guide.

## 2. Playthroughs and Ascetics

### 2.1 Items that still need a harder world (`ngplus.mjs`)

| Item | Where | Needs |
|---|---|---|
| Chloranthy Ring+1 | Executioner's Chariot | NG+ or 1 Ascetic (the +2 is now an NG chest in Shulva) |
| Southern Ritual Band+2 | Najka | same |
| Covetous Gold Serpent Ring+2 | Belfry Gargoyles | same |
| Covetous Silver Serpent Ring+2 | Mytha | same |
| Ring of Steel Protection+2 | Mirror Knight | same |
| Royal Soldier's Ring+2 | Velstadt | same |
| Ring of the Evil Eye+2 | Throne Watcher and Defender | same |
| Ring of Blades+2 | Pursuer in Drangleic Castle | same |
| Ring of Giants+2 | Giant Lord | same |
| Clear Bluestone Ring+2 | Skeleton Lords | same (or a 1% drop from Spellsword Dennis in NG) |
| Lingering Dragoncrest Ring+2, Ring of Thorns+2 | The three explorers, Priestess' Chamber, Shulva | same. **New** |
| Moon Butterfly Wings, Cuffs, Skirt | Maughlin | The Far Fire at intensity 2 |
| Moon Butterfly Hat; Moon Butterfly Shield | Maughlin; wooden chest | The Far Fire at intensity 3 |

No longer need it: the Old souls with their spells and weapons, the Dragonrider set (Wellager, 11,500, after Mirror Knight; WEB agrees), the Monastery and Dingy sets, Blood-Stained Skirt, Heide Greatlance. The other names on a 103 > 69 list of items with only a rare drop or nothing in NG are non-unique armour and weapons. That list was made with a source filter (drops under 5% count as rare); every ring in the table above comes from it.

### 2.2 Boss souls needed more than once

No boss-soul weapon or spell has a source other than its trade, in either version (`alt.mjs`). Counts equal the base game's.

| Copies | Souls |
|---|---|
| 4 (2 per playthrough) | Dragonrider |
| 3 | Flexile Sentry, Nashandra, King (Vendrick's body) |
| 2 | Pursuer, Chariot, Velstadt, Freja, Mirror Knight, Guardian Dragon, Throne Defender, Throne Watcher, Fume Knight, Nadalia, each of the four Old souls (one spell, one weapon), Smelter Demon (one from each demon, so NG is enough) |

The Soul of the King comes once per playthrough. An Ascetic gives no second one (base pack).

### 2.3 Cheapest plan

| Part | Purpose | Ascetics |
|---|---|---|
| Playthrough 1 | All 38 achievements, all spells, DLC, first copy of every soul | 0 |
| Playthrough 2 | All +2 rings, second souls, second King soul, Old-soul weapons, other ending | 1 at Unseen Path to Heide (third Flexile soul), 1 at King's Gate (third Nashandra soul), 1 at The Far Fire (intensity 3, Butterfly set and shield) |
| Playthrough 3, optional | Third King soul for the King's Shield. Main road to Velstadt only | 0 |

- The Far Fire needs two Ascetics if it's done in NG, one in NG+.
- **Alternative:** Ascetics in NG for every ring boss except Vendrick's soul. It avoids no playthrough, because of the king, and makes those areas harder for good. Not advised for a first-time player.
- Supply is ample: over 20 Ascetics in chests and on bodies, plus Grandahl's 10 at 7,500.

## 3. Rules

### 3.1 Checked and identical (DATA, byte comparison)

Soul cost per level, attribute gains per level, equip-load thresholds (30/70/100/120%), weapon scaling tables, reinforcement and infusion costs, enemy damage and soul scaling per playthrough, Champions damage, flask reinforcement steps, common event settings.

### 3.2 Changed

| Rule | Base > mod | Mark | Route effect |
|---|---|---|---|
| **Roll protection** | Agility 1 to 19 now all count like 20: about 12 frames. Same as base from about 25 up (13 at 25) | DATA, frames INFERRED | Drop the base advice to raise Adaptability early. WEB author: 12.75 frames at the start, growth again after 24 or 25; 1.5.1 fixed a fault with this |
| Item use speed (Agility) | 1: 0.98 > 0.90; 8: 0.97 > 0.94; 10 to 25 same; 30: 1.20 > 1.21; 99: 1.20 > 1.30 | DATA | Below 10 Agility, drinking is a little slower than in the base game |
| Another Agility speed | 20: 1.05 > 1.10; 50: 1.32 > 1.35; 99: 1.5 > 1.6 | DATA; INFERRED weapon swap and guard | Minor |
| **Poise from attributes** | 0.30 > 0.45 a point; 20: 6 > 9.45; 40: 11 > 18.45; 99: 18 > 45 | DATA | Endurance and Adaptability pay in poise |
| **Estus uses** | Flask level 1: 1 > 3; 2: 2 > 5; 3: 3 > 6; then +1 each; full 12 > 15 | DATA | Same 11 shards. A shard is also a starting gift |
| Drinking while walking | Yes | WEB, several | Say it in phase 01 |
| Heal per flask level | No change found | DATA, partly | Keep base numbers |
| **Stamina** | Base action cost 300 > 252 (-16%); recovery 519 > 600 (+16%); most swings cost 8 to 35% less | DATA | More hits per opening |
| Rolls, jumps | First roll 300 > 252; second roll in a row 375 > 252; backstep 210 > 239; jump 360 > 252 | DATA, names INFERRED | Double rolls are cheap |
| Sprint exhaustion | Several timers cut to a half or less | DATA, meaning INFERRED | Don't quote numbers |
| Equip weight | Thresholds same | DATA | Keep the 70% rule |
| Fall damage | One height value 5 > 2, one 30 > 20, death height same | DATA, meaning unknown | Promise no safe height |
| **Durability** | 161 weapons up (usual factor 1.33, highest 4), 169 same, 4 down: Eleum Loyce, Scythe of Want, Santier's Spear (500 > 20), Wrathful Axe | DATA | Santier's Spear loses its base-guide value as an unbreakable weapon |
| Weapon arts | At half durability or more, some weapons spend about 10 durability a use | WEB | Put it in the handbook, `verify` per weapon |
| Dual-wielding | One more allowed pairing, 341 more motion rows. Paired moves work on meeting the attributes, without the stance | DATA; WEB | Simplify the handbook topic |
| Critical-counter damage | Thrust 1.15 and 1.30 > 1.50 | DATA, meaning INFERRED | Spears gain |
| Hexes that burn souls | Soul cost halved | DATA | Good for hex builds |
| Torch | 300 > 600 seconds each | DATA | Less torch budgeting |
| Effigies | Also heal a hollow character | WEB | Hollowing table itself: one row changed, unread |
| Quartz, clutch and similar rings | Many durabilities 30 > 60; the Dragon Rings 20 to 30 > 60 to 90 | DATA | Fewer repairs |
| Silvercat Ring | Now also a starting gift | DATA | Shalquoir still sells it at 6,000 |
| Crystal lizards | Some variants have 10 health | DATA | One hit kills those |
| Lifegems | Melentia about 100, unlimited later in the game | WEB author | Estus is the main heal |
| Souls per kill | One enemy type's reward changed among 478 compared (bosses aside) | DATA; WEB author agrees | Base soul budgets hold |

Agility comes mostly from Adaptability, partly from Attunement, as in the base game.

### 3.3 Do enemies stop returning?

**Yes, as in the base game.** The per-placement kill limit still exists, with the same coding (0 default, 12, 24, 1 = once, 255 = no limit), and only about 60 placements changed (DATA, `generatorparam`). That the default means 12 stays INFERRED from the base pack.

| Area | Change |
|---|---|
| Tseldora, Chapel Threshold | 13 default > once only |
| Huntsman's Copse, Bridge Approach | 8 now once only (the prisoner group) |
| Brume Tower, lower part | 9 now once only |
| Eleum Loyce, Inner Wall and Expulsion Chamber | 11 now once only, 3 at 12 |
| Things Betwixt; Heide, near The Blue Cathedral | 4 and 3 now 12 |
| Aldia's Keep, Ritual Site | 2 once only > default |

### 3.4 Parrying

WEB is the author's list of 14 Nov 2024. DATA agrees that riposte windows were added to these models.

| Group | Bosses |
|---|---|
| Parry and riposte | Pursuer, Dragonrider, Old Dragonslayer, Ruin Sentinels, Belfry Gargoyles, Lost Sinner, Skeleton Lords, Mytha, Throne Defender, Throne Watcher, the three explorers |
| Parry, no riposte | Velstadt, Najka (pincers only) |
| Not on the list | Everyone else, Fume Knight included |

- After the parry, move about two paces to the front or side, then R1. The window is short.
- Don't build a first-time player's boss steps on it. Offer it as an option.

### 3.5 Classes, gifts, controls, dying

- **Attributes are the same for all classes.** Only gear differs.

| Class | Gear now |
|---|---|
| Warrior | Battle Axe, Brigand set |
| Knight | Broadsword, Silver Eagle Kite Shield, Alva set |
| Swordsman | Uchigatana, Scimitar, Falconer armour, Strength Ring |
| Bandit | Bandit's Knife, Short Bow, Hunter's Hat, leather |
| Cleric | Hand Axe, chime, Heal, Shield of the Insolent |
| Sorcerer | Staff, Dagger, Soul Arrow, Northwarder set |
| Explorer | 20 Lifegems, 8 Witching Urns, 4 Aromatic Ooze, 5 Prism Stones, Fragrant Branch, Repair Powder, Pharros' Lockstone, Covetous Gold Serpent Ring, Broken Straight Sword |
| Deprived | Club, Foot Soldier Shield, 20 Dung Pies, Prisoner's clothes |

- **Gifts:** Silvercat Ring, 5 Human Effigies, Rotunda Lockstone, 5 Black Firebombs, Estus Flask Shard, a soul item, Brightbug.
- **Advice (INFERRED): Estus Flask Shard for a first-timer.** Check in `gates.md` what a Rotunda Lockstone opens before advising it.
- **Ring of Binding** is on a corpse in Things Betwixt (DATA), not Heide. It fits phase 01.
- **Jump** (WEB): Game Options, jump control, left stick click. At the default, the roll button jumps instead. No run-up needed. It belongs in 00-setup. Accidental clicks can be made a long press in Steam Input.
- **Dying:** no change found in the death tables apart from one unread hollowing row. Soul recovery and health loss: treat as base, INFERRED.
- **Gravestones:** talk scripts are unchanged. Two price-like columns fell sharply for most residents (Saulden 36,000 > 3,600, Straid 18,000 > 3,000, Licia 14,400 > 3,300). INFERRED: speaking to a dead resident costs far less. Keep "don't kill residents".
- **Maughlin** reaches his last stage at 5,000 souls spent (base 15,000) and then gives Covetous Silver Serpent Ring+1.

## 4. Bosses

Health is NG. "Weak" and "resists" come from the damage reductions in `diff-bosses.txt` (percent; lower is better for you) and the slash/thrust/strike factors. Physical defence rises are given as "def". Bosses keep their base spots and kill flags.

| Phase | Boss | Health | Weak | Resists | Changed |
|---|---|---|---|---|---|
| 04 | Last Giant | 2,530 > **4,030** | Any physical | Elements 30 each | Dark 10 > 30; turns to follow you faster |
| 05 | Dragonrider | 3,050 > 4,050 | Strike, lightning, fire | Magic, dark 30 | Tracks better |
| 06 | Flexile Sentry | 3,150 > 4,150 | Fire | Others 30 | Tracks better |
| 07 | **Old Dragonslayer** | 2,880 > **7,290** | None | Dark 50 | def 488 > 610; tracks better; one lightning attack leaves extra projectiles |
| 09 | Pursuer | 3,110 > 4,110 | Strike, lightning | Dark 50 | New effect on one attack |
| 11 | Ruin Sentinels | 2,330 each, same | Strike | Magic, fire 35 | Lightning 15 > 30: no longer the weak spot |
| 12 | Belfry Gargoyles | 1,400 each, same | Strike, magic, **dark** | Lightning, fire 30; poison 95 | Dark 30 > 15 |
| 13 | **Lost Sinner** | 3,560 > **6,408** | None | Fire 50 | Magic 15 > 30, def +100; extra projectile with a dark hex's damage; helpers only from the third playthrough |
| 15 | Executioner's Chariot | 4,140 > 5,570 | Lightning, fire | Dark 50, strike | Tracks better |
| 16 | Skeleton Lords | 520/780/780 > 1,280/1,310/1,310 | Strike | Magic 50, thrust | Fire 10 > 30 |
| 18 | Covetous Demon | 4,440 > 6,440 | Thrust | Lightning 50, strike | Fire, magic 15 > 30; def +200; noticeably faster |
| 18 | **Mytha** | 3,570 > **6,783** | Thrust | Magic, lightning 50 | Fire 15 > 30; tracks better |
| 19 | Smelter Demon | 5,970 same | Strike | Fire 70; poison 95 | None in health |
| 20 | **Old Iron King** | 6,070 > **10,319** | Lightning, strike | Fire 85 | One hazard lasts longer; tracks better |
| 23 | Najka | 5,910 > 6,910 | Thrust | Magic 50 | Fire 15 > 30 |
| 25 | Royal Rat Authority | 4,330 same | Fire | Poison 70 | def +100 |
| 26 | Congregation | 1,100 same | Lightning | Magic, dark 50 | def +200 |
| 27 | Freja | 4,220 same | Strike, fire | Thrust; others 50 | def 502 > 702; bleed 15 > 70; tracks better |
| 28 | Royal Rat Vanguard | 1,410 same | Fire | Poison 70 | None |
| 30 | **The Rotten** | 7,080 > **10,620** | Thrust, slash | Dark 50 | Lightning 15 > 30; one attack uses a hex-like projectile |
| 32 | Twin Dragonriders | 3,670 and 1,470 > 5,730 and 3,670 | Lightning, fire, strike | Magic, dark 30 | The archer is no longer a quick kill |
| 33 | **Mirror Knight** | 6,540 > **10,988** | Strike | Lightning 70 | Faster; adds a gargoyle-like flame |
| 34 | Demon of Song | 6,180 > 9,641 | Magic, dark | Others 30 | Health only |
| 35 | **Velstadt** | 6,290 > **11,448** | Strike | **Lightning 55**, dark 50 | Lightning 15 > 55, bleed 50 > 90 |
| 37 | **Guardian Dragon** | 5,270 > **11,251** | Any physical | Fire 50 | Magic, dark 10 > 30; extra fire projectiles |
| 38 | Ancient Dragon | 19,840 same | Any physical | Fire 85 | None. Optional |
| 39 | Throne Defender, Watcher | 3,910, 2,760 same | Defender **magic**; Watcher lightning | Defender **lightning 50**; Watcher magic 50 | Defender's two values swapped: use different damage on each |
| 40 | **Giant Lord** | 5,970 > **10,746** | Any physical | Magic, lightning, fire 47 | Dark 10 > 35. No time limit found (gates.md) |
| 41 | Darklurker | 5,770 same | Physical | Dark 70 | Lightning 15 > 35 |
| 44 | Elana | 9,280 same | Physical | Dark 51 | Magic 16 > 30 |
| 44 | Sinh | 10,030 > 13,030 | Physical | Fire 51 | Lightning 16 > 30 |
| 45 | Durgo, Varg, Rhoy | 2,540, 3,310, 3,550 same | None | Varg 44 to all | New names only |
| 47 | Fume Knight | 10,100 > 12,100 | Physical | Fire 79 | New fire-pillar chain and a dark projectile |
| 48 | Smelter Demon, blue | 9,260 same | **Lightning, dark 20** | Magic 72; poison 95 | Easier with those two |
| 48 | Sir Alonne | 10,140 > 12,140 | Physical | Fire 44; bleed 90 | Health only |
| 49 | Aava | 5,070 > **4,070** | Fire | Magic 37 | Easier |
| 51 | Burnt Ivory King | 8,040 > 12,256 | Physical | Elements 44 | Adds ice shards like Aava's |
| 52 | Lud and Zallen | 8,930 > 10,930 | Thrust | Magic 40 | Fire 23 > 30 |
| 55 | Vendrick | 11,450 same | Any but dark | Dark 50 | None. The giant-soul rule stays (not re-tested) |
| 58 | Nashandra | 8,770 > 10,524 | Lightning, strike | Dark 50 | Several new homing dark orbs |
| 58 | Aldia | 6,800 > 11,424 | Slash | Strike; fire, dark 51 | Now pays 100,000 souls |

**New attacks: how sure?** The changed projectile and behaviour rows are DATA. Which move uses them, and what it looks like, is INFERRED from ids. Write them as "watch for" with `verify`.

**Clearly harder for a new player, in route order:** Last Giant (04, first boss, +59%), **Old Dragonslayer (07, +153%, the first wall)**, Lost Sinner (13), Mytha (18), Old Iron King (20), Rotten (30), Mirror Knight (33), Velstadt (35), Guardian Dragon (37, +113%), Giant Lord (40), Ivory King (51), Aldia (58).

- **Move Old Dragonslayer later** (INFERRED): after the Pursuer or after a first weapon upgrade and more Estus. Nothing before the end game needs him in the base route; the covenant behind him isn't urgent.
- **Lightning is a worse all-round plan than in the base game:** Velstadt, Throne Defender, Ruin Sentinels, Rotten, Sinh and Ivory King all gained resistance. Keep an uninfused strike weapon beside it.
- **Soul rewards that moved:** Darklurker 35k > 85k, Lud and Zallen 56k > 86k, Velstadt 50k > 70k, Mirror Knight 34k > 54k, Guardian Dragon 37k > 57k, Demon of Song 26k > 46k, Dragonslayer 20k > 30k, twin riders 26k > 36k; down: blue Smelter 75k > 55k, Ancient Dragon 120k > 100k, Nashandra 90k > 80k, Giant Lord 75k > 65k, Najka 23k > 17k.
- WEB opinion splits: some call the bosses much tougher, others find the better rolls make up for it.

## 5. Enemies by area

From `diff-spawns.txt` and `npcmove.mjs`. Areas not listed: only small moves. **Whether each named phantom is an enemy or a helper wasn't separated for all of them;** check the base `stages.md` list before writing "invader".

| Area | Change | Danger |
|---|---|---|
| Things Betwixt | The three ogres stay (1,300 health, 1,000 souls), so "leave the ogres for later" stands. Six enemies of another type became weak hollows; four 310-health enemies (200 souls) replace three weak ones | The four new enemies, about 60 m from the Fire Keepers |
| Forest of Fallen Giants | Hollow Soldiers 7 > 9, Ironclads 4 > 6 at Soldiers' Rest; one strong knight (1,020 health, 3,000 souls) there; invaders remain | Soldiers' Rest |
| Heide | One more Drakekeeper near The Blue Cathedral, once only; the Guardian Dragon is gone; new phantoms | The cathedral approach |
| No-man's Wharf | One more Varangian | Little |
| Lost Bastille | Flexile Sentry removed; bell dwarfs lower in the belfry; a 10,350-health phantom, Luet, by The Saltfort; a 4,500-soul knight near Straid's Cell | The Saltfort |
| Huntsman's Copse | Four prisoners near Bridge Approach; Sharron replaces Roenna | Bridge Approach |
| Harvest Valley, Earthen Peak | New phantoms, two removed | Little |
| Iron Keep | Alonne Knights 21 > 19 and slower, captains 3 > 5; named phantoms Sharron, Aidel (13,462 health), Dennis, a Relic Collector | Eygil's Idol, Ironhearth Hall |
| Shaded Woods | Three Falconers at Ruined Fork Road; a big enemy (3,380 health, 3,000 souls) in the ruins | Ruined Fork Road |
| Doors of Pharros | Fewer big rats, more small ones; two Relic Collectors | Ordeal's End |
| Tseldora | Two more Falconers by Royal Army Campsite; a Relic Collector at Chapel Threshold | Chapel Threshold |
| Grave of Saints | **Rhoy the Explorer replaced by two Relic Collectors at Grave Entrance** | Right at the bonfire |
| The Gutter | Eight enemies of another type replace hollows; their attack 80 > 30; two named phantoms gone | Less than base |
| Drangleic Castle | Mastodons 2 > 6 near King's Gate, Ruin Sentinels, a Pursuer already in NG (4,970 health, 6,000 souls), Alonne captains 1 > 3 | King's Gate |
| Shrine of Amana | Archdrakes 12 > 15 but attack at 60 to 80% speed; three more of enemy 2100 (350 health) | Rise of the Dead |
| Aldia's Keep | A second Prowling Magus; Forlorn and one gargoyle gone | Ritual Site |
| Dragon Aerie | 17 weak enemies of a new type (850 health) replace exploding hollows; Villard twice | Shrine Entrance |
| Memory of Vammar | Drummond and Benhart sturdier | Time |
| Shulva | Two phantoms gone, others in; Agdayne as ally | Little |
| Brume Tower | Sharron, Waslo, Aidel added | Foyer, Lowermost Floor |
| Eleum Loyce | Flexile Sentries gone, knights 13 > 15; Benhart as ally | Lower Garrison |

### Soul farming

Souls per run and health to cut through; sums exclude phantoms and once-only enemies (DATA). Placements stop after the kill limit, so an area pays about 12 times.

| When | Bonfire | Enemies | Souls | Health |
|---|---|---|---|---|
| Early | Soldiers' Rest | 49 | 8,000 | 15,600 |
| Early | Straid's Cell | 40 | 13,400 | 10,600 |
| Middle | Ironhearth Hall | 18 | 16,100 | 12,000 |
| Late | Undead Ditch | 34 | 20,300 | 20,000 |
| Late | King's Gate | 30 | 18,400 | 25,600 |
| DLC | Inner Wall | 21 | 26,400 | 24,400 |

- **Best early: Straid's Cell.** 20 enemies there have 80 health and give 260 souls each. **Best middle: Ironhearth Hall**, as in the base game.
- Bosses with an Ascetic aren't needed for souls.
- One-off payers: Relic Collectors 8,000 (six placed), Sharron 8,800 to 12,000, Villard 9,600, Forlorn 16,000.

## 6. Champions, New Game Plus, times

### 6.1 Company of Champions

- Damage tables identical to base (DATA). No summons (WEB, two players). No kill limit: carried over, INFERRED.
- Joining now gives **Great Magic Weapon**, needed for Master of Sorcery. Join for a moment, take it, then leave (leaving rule: base `missables.md`).
- **Awestones: 3 for Slumbering Dragoncrest (Tark gives it too), 6 for Vanquisher's Seal, 9 for Slabs.** The tables tie them only to a duel result, in both versions. The base farm target is gone. Killing another returning invader as a Champion is the likely replacement (WEB belief, weak). `verify`.

### 6.2 New Game Plus

- Soul and damage multipliers unchanged (DATA).
- Many NG+ health values equal the base's, so bosses raised in NG grow less: Pursuer 4,110 > 6,220, Demon of Song 9,641 in both. Lost Sinner, Mytha, Old Iron King, Rotten, Mirror Knight, Velstadt and Nashandra run roughly one playthrough ahead of base.
- One of the three Skeleton Lords has less health in NG+ (1,040) than in NG (1,280); the other two go 1,310 > 1,560.
- The Lost Sinner's helpers and the Wharf's second wave come at intensity 3, not 2.

### 6.3 Time budget changes (INFERRED, against the base phases)

| Phase(s) | Base | Now | Why |
|---|---|---|---|
| 01 | 45m | 50m | Four stronger enemies; Ring of Binding, Combustion, jump setup |
| 04 | 60m | 70m | Last Giant |
| 07 | 50m | 80m | Old Dragonslayer; move later |
| 13 | 70m | 85m | Lost Sinner |
| 18 | 85m | split, 55m + 55m | Two tougher bosses |
| 20 | 70m | 85m | Old Iron King |
| 30, 33, 34, 35, 37 | 75 to 85m each | +10 to 15m each; split any above 90m | Health |
| 40 | 80m | 90m | Giant Lord, no time limit found |
| 41 | 85m | 85m | Pilgrims unchanged |
| 47, 48, 51, 52, 58 | 75 to 90m | +5 to 15m each; split any above 90m | Health |
| 49 | 85m | 80m | Aava easier |
| 53, 54 bell watch | 170m | 25m | 5 wins, not 30; no spell depends on it |
| 59 | 80m | 60m | Fewer rare farms |
| 62, 65, 66, 67 (run 2) | 290m | 290m | Old souls now buy weapons, not spells |
| 73 to 78 (run 3) | 440m | drop | Old souls are finished in run 2 |
| 79 Wellager | 60m | 10m in run 1 | Stock open in NG |
| 80, 81 medals | 170m | 30 to 45m, run 1 or 2 | 3 medals, not 30 |
| 82, 82 (king) | 120m | about 5h if done from the start of run 3, optional | Only the King's Shield; a third run is otherwise dropped |
| 83 Champion rings | 90m | 45m, `verify` | 6 Awestones for Vanquisher's Seal only; First Dragon Ring is a chest |
| 84 rat tails | 90m | 15m | 5 tails at 10%, now for Illusory Ring of the Exalted |
| 85 dragon scales | 90m | 20m | 3 scales, 2 of them certain |

Rough totals: run 1 about 74 h (base 73), run 2 about 16 h (base 16), run 3 none or 5 h (base 17).

## 7. Conflicts

- **Medals.** The changelog says Falconers drop more; the table still says 1%, and there are more Falconers. Plan on 1%.
- **Fall damage.** Players feel less; the values can't be read either way.
- **Roll frames.** Author says 12.75, growing after 24 or 25. Data gives about 12 up to 20 and base values after 25, with one of three columns slightly higher. Same advice either way.
- **Mod page:** its covenant and medal text dates partly from 1.0. DATA wins.
- **Brume Tower script.** The Memory of the Old Iron King entry now needs the Old Iron King dead and the Heavy Iron Key, not the Fume Knight and Ashen Mist Heart. DATA and the changelog agree; the base order (47 before 48) is now optional.

## 8. Unknown

| Question | Tried | Left |
|---|---|---|
| Where Awestones come from offline | Lots, drops, scripts, player posts | Play test, or videos of a Champion invader kill |
| Which move uses each new boss projectile | Behaviour, projectile and damage tables | Boss videos of 1.5 |
| Memory time limits (Vammar, Old Iron King) | Map scripts: three constants differ, same oddity as in Seeker of Fire 2 | Time one memory. Settled since: gates.md finds no limit in the scripts; phase 56 still asks the player to confirm |
| Fall height, sprint and hollowing values | Table comparison | Play test |
| Gravestone prices | Column comparison only | Play test |
| Weapon-art list and exact wear | Page and posts | Weapon tables, by whoever writes `build-candidates.md` |
| Friend or foe for each new phantom | Positions, health | Spawn conditions and teams |
| Soul of the King twice by Ascetic | Base pack web evidence only | Play test |
