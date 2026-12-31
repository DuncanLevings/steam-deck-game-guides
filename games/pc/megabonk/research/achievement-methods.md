# Achievement, challenge and skin methods — Megabonk 1.0.69

Researched 2026-12-30 from the decoded game files (build 21750826). Conditions and numbers: `MyAchievement.json`, `ChallengeData.json` (**data**). What really counts: the code listing (**code**), mainly `AchievementTracker` and `TrackStats`. Web sources are named where used and listed at the end. Stage and enemy facts are in `stages.md` (STG).

**How to read the tables.** Quest = internal name in `MyAchievement.json`, and every row's condition is **data** from that entry. *Runs* = "all" adds up over every run, "one" must happen inside one run. Where a row says "code:", the code was read for that point. Methods without a web source are **drawn from the data and code, not tested in play**.

## Rules that apply to every quest

- ACH-01 **code**: quests unlock the moment the condition is met. No code path turns them off, including in challenge runs (`MyAchievements::TryUnlock`, `AreAchievementsDisabled`). A run in a challenge can finish other quests too.
- ACH-02 **code**: skins and challenges count as completed quests (`TrackStats::OnAchievementUnlocked`, stat `questsCompleted`). Reaching "20 quests" or "100 quests" is much faster than the 139 list suggests.
- ACH-03 **code**: a quest unlocks the thing for purchase. Items, weapons, tomes, characters and hats then cost Silver (**data**: price).
- ACH-04 **code**: "defeat the stage 1, 2 or 3 boss" quests check the map and the stage number, never the tier. One Tier 3 run pays out all of them on that map.
- ACH-05 **code**: nothing on the list is lost for good. Every object quest comes back on later runs until it is done. What can be lost is a single attempt (see "What can spoil a run").
- ACH-06 **code**: a miniboss for quest purposes is any boss that is not a stage boss: timeline minibosses, Bush, Bandit, coffin ghosts, Calcium's Dad.

## Characters (19)

| ID | Quest | Condition | Runs | Earliest and needs | Method |
|---|---|---|---|---|---|
| ACH-07 | `a_calcium` | Kill 1,000 skeletons | all | Run 1 | Any Forest run. code: normal, dusty, armoured, golden and XP skeletons all count |
| ACH-08 | `a_megachad` | Damage Tome to level 7 | one | Run 1 | Take every Damage Tome offer |
| ACH-09 | `a_clank` | Beat the Forest stage 1 boss | one | Run 1 | Call the boss early once the build holds |
| ACH-10 | `a_robinette` | Beat the Forest stage 2 boss | one | Forest Tier 2 | |
| ACH-11 | `a_chadwell` | Beat the Forest stage 3 boss | one | Forest Tier 3 | code: this is the final boss in the arena |
| ACH-12 | `a_ninja` | Beat the Desert stage 1 boss | one | Desert | |
| ACH-13 | `a_vlad` | Beat the Desert stage 2 boss | one | Desert Tier 2 | |
| ACH-14 | `a_bush` | Beat Bush on Forest | one | Forest | Shake the odd bush. 10,000 base HP, so come back mid-run |
| ACH-15 | `a_bandit` | Beat Bandit on Desert | one | Desert | Touch the statue mid-run |
| ACH-16 | `a_monke` | Free Monke on Forest | one | Forest | Find the Golden Key, then the cage. Both at random spots each stage |
| ACH-17 | `a_ogre` | Kill 15,000 goblins | all | Forest | Comes with Forest farming. code: the three goblin types count |
| ACH-18 | `a_tony` | Complete 2 challenges | all | First challenges | |
| ACH-19 | `a_spaceman` | Complete 6 challenges | all | | |
| ACH-20 | `a_dicehead` | Complete 100 quests | all | Late middle | Skins and challenges count |
| ACH-21 | `a_athena` | Thorns Tome to level 9 | one | Needs `a_thornsTome` | |
| ACH-22 | `a_noelle` | Microwave Ice Crystal 3 times in a row | one stage | Needs `a_iceCrystal` | One **Common** microwave has 3 uses, enough by itself. Hold an Ice Crystal and **three** other Common items: each cook removes one (`CookItem`), and it refuses with only one kind left. code: any other cook, or a new stage, restarts the count |
| ACH-23 | `a_birdo` | 100 kills with Tornado while a tornado carries you | all | Desert, needs `a_tornado` | code: you must be touching a tornado and the Tornado weapon must get the kill. Ride the map's own tornadoes through a crowd |
| ACH-24 | `a_amog` | 50,000 Moldy Cheese procs | all | | Moldy Cheese is available from the start. Stack it with fast multi-hit weapons on every farming run |
| ACH-25 | `a_roberto` | Kill Spooky Steve | one | Graveyard, needs `a_dexecutioner` | About 50 executes, held in place by Black Hole and Frostwalker. See STG "Spooky Steve" (**2 sources** for the build, **code** for the 2% rule) |

## General (16)

| ID | Quest | Condition | Runs | Unlocks | Method |
|---|---|---|---|---|---|
| ACH-26 | `a_refresh` | 20 quests | all | Refresh | |
| ACH-27 | `a_weaponSlots` | 25 quests | all | Weapon slot | |
| ACH-28 | `a_skip` | 30 quests | all | Skip | |
| ACH-29 | `a_tomeSlots` | 35 quests | all | Tome slot | |
| ACH-30 | `a_banish` | 40 quests | all | Banish | |
| ACH-31 | `a_weaponSlots2` | 45 quests | all | Weapon slot 2 | |
| ACH-32 | `a_tomeSlots2` | 55 quests | all | Tome slot 2 | |
| ACH-33 | `a_toggler` | Buy 40 unlocks | all | Toggler | Buy cheap items first (3 to 5 Silver each) |
| ACH-34 | `a_challenges1` | 5 challenges | all | Reward | |
| ACH-35 | `a_challenges2` | 10 challenges | all | Reward | |
| ACH-36 | `a_challenges3` | 20 challenges | all | Reward | |
| ACH-37 | `a_challenges4` | 30 challenges | all | Reward | |
| ACH-38 | `a_desert` | Reach Forest stage 2 as CL4NK | one | Desert | Needs CL4NK and Forest Tier 2. code: done on arrival |
| ACH-39 | `a_graveyard` | Beat the undead boss on Desert Tier 2 as Calcium | one | Graveyard | Four graves in a row, then the golden statue. code: Tier 2 or 3, any stage |
| ACH-40 | `a_boombox` | Turn on 3 boomboxes on one Forest stage | one stage | Reward | All 3 are on every Forest stage until done |
| ACH-41 | `a_wallHugger` | **Hidden.** Avoid fall damage 10 times by touching a wall | all | none | code: fall faster than 25, touch a wall within 0.1 s of stopping, and take no fall damage. Jump off high Forest cliffs and slide down the face of the next wall. A crouch or ramp check in the same code was not fully read |

## Items (49)

| ID | Quest | Condition | Runs | Method and notes |
|---|---|---|---|---|
| ACH-42 | `a_battery` | Cooldown Tome level 5 | one | Pair with `a_turboSkates` |
| ACH-43 | `a_turboSocks` | Agility Tome level 5 | one | Pair with `a_turboSkates` |
| ACH-44 | `a_turboSkates` | Cooldown **and** Agility Tome level 5 | one | Finishes the two above |
| ACH-45 | `a_bossBuster` | Stage boss dead under 30 s | one | code: from its spawn. Call the stage 1 boss late with a strong build |
| ACH-46 | `a_tacticalGlasses` | Miniboss dead under 25 s | one | code: from its spawn. Bush, Bandit and coffin ghosts count |
| ACH-47 | `a_cactus` | 100 Cactus Shooters killed by thorns | all | Desert. Thorns Tome or a thorns character |
| ACH-48 | `a_cursedDoll` | Die 10 times | all | code: deaths, not runs. Comes by itself |
| ACH-49 | `a_forbiddenJuice` | 100 critical hits | all | Comes by itself |
| ACH-50 | `a_ghost` | 60 s of Final Swarm | one | code: swarm time only |
| ACH-51 | `a_bob` | 2 min of Final Swarm | one | Enemy count drops after 2 min, but HP and damage keep climbing |
| ACH-52 | `a_soulHarvester` | 6 min of Final Swarm | one | Enemy HP bonus is about 4,000 by then. Stage scaling (+145 HP, +4 damage) is small beside +4,095 and +63 by then, so go where the level is highest: stage 3 of Tier 3 (corrected 2026-12-30) |
| ACH-53 | `a_iceCrystal` | 50 Frostwalker kills | all | Needs `a_frostwalker` |
| ACH-54 | `a_key` | Buy 25 chests | all | Comes by itself |
| ACH-55 | `a_oldMask` | Pick up the Old Mask on Graveyard | one | Position: Open |
| ACH-56 | `a_skuleg` | 40% Difficulty | one | Greed Shrines, Cursed Tome, gravestones (+5% each) |
| ACH-57 | `a_brassKnuckles` | 5,000 Sword kills | all | Sir Oofie starts with it |
| ACH-58 | `a_demonicBlade` | Heal 350 HP by lifesteal | all | |
| ACH-59 | `a_demonicBlood` | 400 Blood Magic procs | all | Vlad starts with it |
| ACH-60 | `a_echoShard` | XP Tome level 8 | one | Needs `a_xpTome` |
| ACH-61 | `a_goldenSneakers` | Break 150 pots | all | Pumpkins are pots in the code |
| ACH-62 | `a_idleJuice` | 500 kills standing still | all | code: average speed under 0.1. The AFK Gaming challenge does it |
| ACH-63 | `a_leechingCrystal` | Regen Tome level 8 | one | |
| ACH-64 | `a_kevin` | Hold 3 Leeching Crystals | one | Needs `a_leechingCrystal`. A Rare microwave copies it |
| ACH-65 | `a_poisonGloves` | Microwave Moldy Cheese 3 times in a row | one stage | Same trick as `a_noelle`: a Common microwave and three other Common items |
| ACH-66 | `a_pumpkin` | Break every pumpkin on Graveyard as Roberto | one | About 105 pumpkins (SYS-50). Beat the crypt, then sweep before the coffins |
| ACH-67 | `a_bobsLantern` | Finish Big Bob with a lamp's explosion | one | Each lamp explosion takes 4.5% of his max HP. Leave one lamp unlit, bring him just under that, then stand in it for 3 s |
| ACH-68 | `a_cursedGloves` | Cursed Tome level 10 | one | Needs `a_cursedTome` |
| ACH-69 | `a_demonicSoul` | Level 30 as Calcium | one | |
| ACH-70 | `a_bloodyCleaver` | Level 50 as Vlad | one | |
| ACH-71 | `a_eagleClaw` | 10,000 kills as Birdo | all | On the way to his 15,000 skin |
| ACH-72 | `a_gasMask` | 5,000 kills as Amog | all | On the way to his skins |
| ACH-73 | `a_gamerGoggles` | Beat a stage boss at 10% HP or less | one | code: checked at the boss's death. Use a shield or Aegis build and let health stay low. Do it on stage 1 |
| ACH-74 | `a_grandmasTonic` | 3,000 Sniper Rifle kills | all | Bush starts with it |
| ACH-75 | `a_quinsMask` | Finish a stage boss with Aegis as Athena | one | code: the killing hit must be Aegis. Take few other weapons |
| ACH-76 | `a_shatteredKnowledge` | Attraction Tome level 8 | one | Needs `a_attractionTome` |
| ACH-77 | `a_sluttyCannon` | 5,000 Slutty Rocket kills | all | Needs `a_sluttyRocket` |
| ACH-78 | `a_toxicBarrel` | 2,000 poison kills | all | Moldy Cheese or Poison Flask |
| ACH-79 | `a_anvil` | 3 challenges | all | |
| ACH-80 | `a_chonkplate` | 500 Max HP | one | Max HP Tome plus shrines |
| ACH-81 | `a_dragonfire` | 4,000 fire kills | all | code: by damage element. Fox starts with Firestaff |
| ACH-82 | `a_lightningOrb` | 3,000 lightning kills | all | code: by damage element |
| ACH-83 | `a_energyCore` | Kill 2 final bosses | all | Two Tier 3 clears. Whether Boss Curse copies appear in the arena was not confirmed |
| ACH-84 | `a_holyBook` | Beat a stage boss with no damage taken that run | one | Stage 1. The Fragile challenge does the same thing |
| ACH-85 | `a_joesDagger` | 10,000 Dexecutioner kills | all | Bandit starts with it |
| ACH-86 | `a_potSteel` | Open every chest and pot in the first Graveyard crypt | one | code: not in a Crypt Escape or no-items challenge. Doesn't have to beat the clock, but Steve arrives when it ends |
| ACH-87 | `a_snek` | Pick up Snek in a Graveyard crypt | one | Its room is not in every crypt. W5: upper version of the high lava room (**1 source**) |
| ACH-88 | `a_speedBoi` | Beat a stage boss with 2 or more Boss Curses | one | Pair with `a_hatHeadset` |
| ACH-89 | `a_suckyMagnet` | Charge every Charge Shrine | one | code: counts every shrine **so far this run**, so do it on stage 1 (15 shrines) |
| ACH-90 | `a_wizardsHat` | A weapon above level 40 as Vlad | one | Level 40 is the normal cap; the Pot item passes it (**data**: quest entry). Needs `a_potSteel` |

## Weapons (23)

| ID | Quest | Condition | Runs | Method and notes |
|---|---|---|---|---|
| ACH-91 | `a_revolver` | 7,500 kills | all | Comes by itself |
| ACH-92 | `a_axe` | 2,000 Sword kills | all | Sir Oofie |
| ACH-93 | `a_dexecutioner` | 12,500 Sword kills | all | Sir Oofie. Needed for Spooky Steve |
| ACH-94 | `a_aegis` | Block 500 damage with armour as Sir Oofie | all | |
| ACH-95 | `a_aura` | No damage for 2 minutes | one | code: restarts on each hit. Easiest in the first minutes |
| ACH-96 | `a_bananarang` | Pick up the hidden banana | one | One per stage until found. Web guides know no fixed spot (**2 sources**, W6) |
| ACH-97 | `a_blackHole` | Knockback Tome level 10 | one | |
| ACH-98 | `a_bloodMagic` | Bloody Tome level 12 | one | Needs `a_bloodTome` |
| ACH-99 | `a_corruptedSword` | Cursed Tome level 20 within 10 minutes | one | Needs `a_cursedTome`. code: run clock. Refresh, banish and XP items help. Pair with `a_cursedGloves` |
| ACH-100 | `a_dice` | Luck Tome level 12 | one | Needs `a_luckTome` |
| ACH-101 | `a_dragonsBreath` | 1,000 Wisps as Fox | all | code: any weapon. Data: Wisps live only on the Desert |
| ACH-102 | `a_frostwalker` | Freeze 1,000 enemies with Ice Cube | all | Ice Cube is Legendary. Copy it in a Legendary microwave when possible |
| ACH-103 | `a_heroSword` | Beat a stage boss with no items, powerups or shrines | one | code: Charge Shrines, chest items and powerup pickups spoil it. Weapons, tomes and levels are fine. Do it on Forest stage 1 |
| ACH-104 | `a_katana` | 5% per tumbleweed, Desert stage 1 | one | One appears every 2.2 s. Pick up the object that drops |
| ACH-105 | `a_shotgun` | 5% per tumbleweed, Desert stage 2 | one | Same, on stage 2 |
| ACH-106 | `a_mines` | 7,500 Slutty Rocket kills | all | Needs `a_sluttyRocket` |
| ACH-107 | `a_poisonFlask` | Kill 3 Scorpionussy | all | Desert miniboss. Each Boss Curse adds one |
| ACH-108 | `a_scythe` | Beat Big Bob on Graveyard | one | See STG "Big Bob" |
| ACH-109 | `a_sluttyRocket` | 15,000 kills as CL4NK | all | Same number as his kill skin |
| ACH-110 | `a_sniperRifle` | Precision Tome level 10 | one | |
| ACH-111 | `a_spaceNoodle` | Beat Desert stage 2 as Tony McZoom | one | |
| ACH-112 | `a_tornado` | Charge a shrine in a Desert sandstorm | all | Target is **5** and the code adds 1 per shrine. The quest text reads as if one is enough. Storms last 8 to 18 s, 1 to 3 per stage |
| ACH-113 | `a_wirelessDaggers` | Lightning Staff level 15 | one | |

## Tomes (10)

| ID | Quest | Condition | Runs | Method and notes |
|---|---|---|---|---|
| ACH-114 | `a_bloodTome` | 12,500 kills | all | Comes by itself |
| ACH-115 | `a_quantityTome` | Fire 5,000 projectiles | all | Comes by itself |
| ACH-116 | `a_armorTome` | 5,000 kills as Sir Oofie | all | |
| ACH-117 | `a_attractionTome` | Use 8 Magnet Shrines | all | |
| ACH-118 | `a_durationTome` | Axe level 10 | one | Needs `a_axe` |
| ACH-119 | `a_thornsTome` | Block 250 hits with Aegis | all | Needs `a_aegis` |
| ACH-120 | `a_xpTome` | Break 20 pots | one | 55 pots per normal stage |
| ACH-121 | `a_luckTome` | 0.01% per kill | one | 1 in 10,000 kills on average. Drops an object: pick it up. code: at most one drop per run |
| ACH-122 | `a_cursedTome` | Beat a stage boss before 5:00 | one | code: run clock, stage 1 |
| ACH-123 | `a_chaosTome` | Charge every shrine on all 3 stages of a Tier 3 run, never stepping out | one | About 45 shrines. One early exit or one missed shrine ends the attempt. Finishes on the last shrine of stage 3. Skip Beacon (adds shrines) |

## Hats (22)

| ID | Quest | Condition | Runs | Method and notes |
|---|---|---|---|---|
| ACH-124 | `a_santaHat` | Open the present on Forest | one | |
| ACH-125 | `a_hatFrog1` | Green frogs, Forest stage 1 | one | Break the egg, kill all 3 frogs |
| ACH-126 | `a_hatFrog2` | Blue frogs, Forest stage 2 | one | |
| ACH-127 | `a_hatFrog3` | Red frogs, Forest stage 3 | one | |
| ACH-128 | `a_hatShadyBlack` | Buy 100 Common items from Shady Guy | all | |
| ACH-129 | `a_hatShadyBlue` | Buy 80 Rare | all | |
| ACH-130 | `a_hatShadyPink` | Buy 60 Epic | all | |
| ACH-131 | `a_hatShadyGold` | Buy 50 Legendary | all | Slow. Buy one every time he sells it, from the first run |
| ACH-132 | `a_hatMicrowave` | 50 microwaves exploded | all | code: only when the last use is spent. Graveyard has 3 to 5 |
| ACH-133 | `a_hatKevin` | 100,000 punches from Kevin | all | Needs `a_kevin`. Take him on farming runs |
| ACH-134 | `a_hatClown` | 500 Quin's Mask kills as Athena | all | Needs `a_quinsMask` |
| ACH-135 | `a_hatPilot` | 1,000 Mines kills in the air as Birdo | all | Needs `a_mines` |
| ACH-136 | `a_hatCheese` | Final boss as Amog with 8 Moldy Cheese and 1 Snek | one | Needs `a_snek`. Microwave the cheese |
| ACH-137 | `a_hatHeadset` | Desert stage 1 boss as Ninja with 2 Boss Curses | one | All 3 bosses must die |
| ACH-138 | `a_hatMagic` | Firestaff, Lightning Staff and Blood Magic at level 40 as Fox | one | Take nothing else. Tier 3 with an XP build |
| ACH-139 | `a_hatMedieval` | Forest final boss as Sir Oofie with Sword, Hero Sword, Corrupted Sword and Scythe | one | Needs all four, and 4 weapon slots |
| ACH-140 | `a_hatPot` | Hold 4 Pots (stainless steel) as Roberto | one | Needs `a_potSteel`. Legendary: a Legendary microwave copies one |
| ACH-141 | `a_hatSheriff` | Boss or miniboss dead under 1 s as CL4NK | one | code: 1 s after its arrival. A first miniboss with a late-run build |
| ACH-142 | `a_hatSunglasses` | Big Bob within 60 s as Calcium | one | code: the clock is zeroed on entering the arena and he takes 3 s to appear. Light lamps first: each one also hits for 4.5% |
| ACH-143 | `a_hatTophat` | 100,000 kills in one Forest run | one | Final Swarm farming |
| ACH-144 | `a_hatTophatLong` | 300,000 kills in one Forest run | one | Same run if it holds. Very long |
| ACH-145 | `a_hatCrown` | Rank 100 on **all 21** characters | all | Same work as the 21 Gold skins. Last quest in the game |

## Challenges (55)

- ACH-146 **data + code**: three win rules. **Kill the tier's last boss** (50 challenges): done the moment it dies. **Escape the first crypt** (4). **Reach the Final Swarm** (1, AFK Gaming): stay alive for the 10:00 of Forest stage 1.
- ACH-147 **code**: the button for a map and tier opens after that tier is completed normally. Some challenges stay hidden until 1 to 3 other challenges are done, or a named one (`ChallengeData::CanShow`).
- ACH-148 **code**: speedrun limits use the whole run's clock. Running out kills the player.
- ACH-149 **data**: `ChallengeData.json` names 55 enabled entries. Graveyard's three general ones carry internal names starting `a_forest1`; the coverage list should key on `$name`.

| ID | Family | Where | Rule | Silver bonus | Method |
|---|---|---|---|---|---|
| ACH-150 | Hard, Harder, Hardest (21) | Every tier of Forest and Desert, and Graveyard | Enemy HP, damage and speed x1.25 / x1.5 / x2 | x1.5 / 1.75 / 2 | Late: permanent shop upgrades and all slots first. Hardest on Tier 3 is the game's top difficulty |
| ACH-151 | Speedrunner (7) | Tier 1: 6 min. Tier 2: 14. Tier 3: 30. Graveyard: 14 | Time limit | x1.5 | Find the portal early, farm beside it (W8). Tier 3 averages 10 min per stage, close to a normal run |
| ACH-152 | Speedrunner+ (7) | Tier 1: 4.25 min. Tier 2: 12. Tier 3: 26. Graveyard: 9 | Time limit | x2 | Graveyard's 9 min includes both crypts and 4 coffins |
| ACH-153 | Fragile (3) | Forest Tier 1, 2, 3 | Any damage or touch kills, falls included | x1.6 | Long range and crowd control, open ground, no cliffs. CL4NK or Megachad (**1 source**, W9). code: the kill hooks A_DamagePlayerCalled, fired at the top of PlayerHealth::Damage before CheckStopDamage (evade, Aegis, Flex), so blocks do not help; only the statuses Shield, TimeFreeze and Invulnerability do. W9's Megachad advice therefore rests on Aura, not on Flex |
| ACH-154 | AFK Gaming | Forest Tier 1 | No moving or jumping | x1.5 | Megachad with Axe and Aegis (W10), or Athena (W11). Not certain on the first try |
| ACH-155 | Pacifist | Forest Tier 1 | No weapons | x2 | Shield and Thorns Tomes, Cursed Doll, Moldy Cheese; Athena (W12) or Sir Oofie (W13) |
| ACH-156 | Sticks and stones | Forest Tier 1 | No items | x1.5 | Weapons, tomes and Charge Shrines only |
| ACH-157 | Weird Controls | Forest Tier 1 | Controls inverted | x1.5 | Megachad or another build that needs little steering (Budget) |
| ACH-158 | Blind | Forest Tier 1 | Thick fog | x1.5 | Aura and auto-aim weapons. code: "blind" switches off the minimap (MinimapUi::IsJammed) and the full map (FullMap::FixedUpdate), fog density 0.035. Search the walls and corners (ACH-195) |
| ACH-159 | Smol Boi | Forest Tier 1 | Damage, speed and size x0.8 | x1.5 | Easy. Do early |
| ACH-160 | Turbo Mode | Forest Tier 1 | Chest price -96%, twice the chests, enemy scaling x5 | x1.5 | Open chests for the first minutes, then call the boss early |
| ACH-161 | Hyper | Desert Tier 1 | XP and gold x2, enemy scaling x4 | x1.5 | Boss early |
| ACH-162 | Chonk Mode | Desert Tier 1 | Enemy size and HP x2, damage x1.5, speed x0.85 | x1.5 | |
| ACH-163 | Swarm | Desert Tier 1 | Twice the enemies, speed x1.5, XP x0.75 | x1.5 | Area damage |
| ACH-164 | The Floor is Lava | Desert Tier 1 | Lava covers the low ground | x1.5 | code: starts after about 10 s; rises over 30 s, stays 15 s, falls over 15 s, stays low 20 s. Be on high ground when it peaks |
| ACH-165 | Crypt Escape, +, ++, +++ (4) | Graveyard | Leave the first crypt in 25 / 20 / 15 / 10 s | x1.5 | code: a **fixed** layout, so it can be learned. Fast characters: Tony McZoom, Calcium, Monke |
| ACH-166 | Loot Goblin | Graveyard | No XP, no levels | x2 | Chests, gold and Shady Guy. No source found |
| ACH-167 | Minimalist | Graveyard | 1 weapon, 1 tome, no items | x2 | No source found. Lamps and their 4.5% explosions still work on Big Bob |

- ACH-168 **data**: easiest first set for `a_tony`, `a_anvil` and `a_spaceman` once Tier 1 is done on Forest and Desert: Smol Boi, Turbo Mode, Speedrunner (6 min), Weird Controls, Hyper, Chonk Mode. All are open with no other challenge done.

## Skins (112)

| ID | Family | Condition (**data**) | What the code checks | Method |
|---|---|---|---|---|
| ACH-169 | Kills (21) | 15,000 kills with the character | Lifetime, any map or mode | One long Final Swarm run usually covers a big part |
| ACH-170 | Speedrun (21) | First stage boss in under 6 min | Any stage boss while the **run** clock is at 6:00 or less. Any map, any tier | Forest Tier 1. Pairs with `a_cursedTome` (5 min) and the Speedrunner challenge |
| ACH-171 | Final boss (21) | A final boss on Tier 3 | Final boss arena, either map | One Tier 3 clear per character |
| ACH-172 | Crypt (21) | First crypt under a set time | Random layouts only: Crypt Escape challenges **don't count** | Restart until a short crypt comes up. Sliding and bunny-hopping; restart on the long room (**1 source**, W5) |
| ACH-173 | Gold (21) | Rank 100 | See the rank rule below | Farm total XP |
| ACH-174 | Extras (6) | Amog 50,000 and 100,000 kills; Tony McZoom 50,000 and 100,000; Dicehead 50,000; Roberto **500,000** | Lifetime | Use these four for general farming |
| ACH-175 | Megachad + Kevin hat (1) | Forest final boss in under 60 s wearing the Kevin hat | Megachad, Forest arena, hat worn | Needs `a_hatKevin`. The boss starts taking weapons after 4 s, so burst it |

- ACH-176 **data**: crypt times in seconds. 16 Tony McZoom. 18 Calcium, Monke. 19 Noelle, Roberto. 20 Birdo, Ninja. 21 Amog, Bandit, CL4NK, Dicehead, Robinette. 22 Bush, Fox, Megachad, Vlad. 23 Athena, Ogre. 24 Sir Chadwell, Sir Oofie, Spaceman.
- ACH-177 **code**: rank XP is **10% of the XP earned in the run**, added at game over (`ProgressionSaveFile::OnGameOver`, `CharacterProgression`). Rank 100 needs 34,918 rank XP, so about 349,000 XP over all runs. Ranks use the same XP table as levels in a run.
- ACH-178 **code**: one run that ends around **level 305** gives rank 100 by itself. Smaller runs add up: level 100 is worth about 3,500 rank XP, level 200 about 14,700. A few very long runs beat many short ones. XP Tome and XP items count.

## Good combinations

- ACH-179 **Forest Tier 3, any strong character**: `a_clank`, `a_robinette`, `a_chadwell`, the three frogs, `a_santaHat`, `a_boombox`, `a_bush`, `a_monke`, that character's final boss skin, and half of `a_energyCore`.
- ACH-180 **CL4NK on Forest Tier 2 or 3**: adds `a_desert`.
- ACH-181 **Desert Tier 3 as Ninja with 2 Boss Curses on stage 1**: `a_hatHeadset`, `a_speedBoi`, `a_ninja`, `a_vlad`, `a_bandit`, Katana, Shotgun, storms, Scorpionussy.
- ACH-182 **Per character**: one Forest Tier 1 rush (speedrun skin), one Tier 3 clear that stays in play for kills and XP (final boss, kills, Gold), a few crypt attempts.
- ACH-183 **Calcium on Desert Tier 2**: `a_graveyard`, `a_vlad` and `a_demonicSoul`.
- ACH-184 **Final Swarm run on Forest**: `a_ghost`, `a_bob`, `a_soulHarvester`, `a_hatTophat`, then `a_hatTophatLong`, with Kevin and Moldy Cheese in the build.
- ACH-185 **code**: a portal run never reaches a long Final Swarm on stage 1 or 2, because leaving restarts the swarm clock. Pick the stage to farm on, then stay.

## What can spoil a run

- ACH-186 `a_heroSword`: a chest item, a powerup or a Charge Shrine. `a_holyBook`: any damage. `a_chaosTome`: one early step out, or leaving a stage with a shrine unused. `a_suckyMagnet`: leaving stage 1 early.
- ACH-187 `a_katana`, `a_shotgun`, `a_luckTome`: leaving the dropped object behind.
- ACH-188 `a_noelle`, `a_poisonGloves`: cooking a different item between.
- ACH-189 `a_quinsMask`, `a_bobsLantern`: another weapon taking the last hit.
- ACH-190 Methods checked for exploits: none here relies on a bug. The one to watch is `a_wallHugger`. The code calls the function that counts it a fall damage *bug* check, but the developer made it a quest, so it is the intended way.

## Open

- `a_tornado`: text and target disagree (one shrine or 5). The code needs 5. Watch the counter in play.
- `a_chaosTome`: the code does not check the tier, but stage 3 only exists on Tier 3.
- `a_bobsLantern`: the entry holds a stray value of 5 that the code does not use.
- `a_hatPilot`: the airborne check was not found in the counting code. Kill while in the air, as the quest says.
- Settled 2026-12-30 (**code**): `GameManager::OnTeleportAway` (called by the final portal) fires the same event as `GameManager::OnDied`, and `ProgressionSaveFile::Init` subscribes to that event. Rank XP is saved either way. Not read: whether quitting or restarting from the pause menu saves it.
- What `a_challenges1` to `4` and `a_boombox` give is not decoded.
- No source or test for Loot Goblin, Minimalist, Hardest on Tier 3, or Fragile on Tier 2 and 3. Methods there are Budget.
- Time per rank 100 is unknown. No dated source gave a rate for 1.0.69.
- W10, W12 and W13 predate the December 2025 update.

## Added from the owner's pastes (S7, S8), 2026-12-30

Both by Shah Zaib, Pro Game Guides. S7 is dated 28 Oct 2025, before the Graveyard existed, and lists Tier 3 as "TBA". S8 is dated 17 Dec 2025.

- ACH-191 (S7) Sticks and Stones: Robinette, because gold can't be spent and her damage grows with it. Plus Damage Tome.
- ACH-192 (S7) The Floor is Lava: Birdo or Monke, or another fast character; ranged weapons; a Shield Tome or shield from shrines as insurance. Buildings and shrines are safe ground.
- ACH-193 (S7) Pacifist: Athena, pots first for XP, then Thorns and Shield Tomes, Regen or Armor after. Third source for Athena (W12, RTE-30).
- ACH-194 (S7) Fragile: CL4NK for range or Birdo, Monke or Calcium for distance; Damage, Quantity and Cooldown Tomes; stay away from cliff walls because enemies drop on you. Agrees with W9 on CL4NK. Written for Tier 1.
- ACH-195 (S7) Blind: follow the outer wall and check all four corners for the portal, then the middle. Fast characters.
- ACH-196 (S7) AFK Gaming: Aura and Aegis with Lightning Staff and Bananarang, Knockback Tome; Megachad, Sir Oofie or Athena.
- ACH-197 (S7) Smol Boi: Size and Damage Tomes. Speedrunner: two weapons only, Moldy Cheese if offered.
- ACH-198 (S8) Spooky Steve, two builds sharing Dexecutioner, Frostwalker, Black Hole and Cooldown, XP, Duration and Size Tomes. Megachad adds Aura and relies on Flex; Athena adds Aegis and thorns items, faster but harder. Items: Ice Crystal, Boss Buster. Duration Tome to about 10. Agrees with G (RTE-22) on Dexecutioner, Black Hole and Frostwalker: now **3 sources**.
- Neither page covers Loot Goblin, Minimalist, any Tier 3 challenge, or Fragile on Tiers 2 and 3. Those stay Budget.

## Web sources

- W5 https://vortexgaming.io/en/postdetail/619377 — crypt rooms; no date, author or version.
- W6 https://gamerblurb.com/articles/megabonk-banana-guide-bananarang-weapon and https://deltiasgaming.com/?p=382866 — search extracts only.
- W8 https://megabonk-org.pages.dev/guides/challenges — no author, checked by them 11 Aug 2026, no version.
- W9 https://gamerblurb.com/articles/megabonk-fragile-challenge-guide-how-to-beat-it — GamerBlurb Team, 26 Sep, year not shown.
- W10 https://www.gamepressure.com/newsroom/the-best-way-to-complete-afk-gaming-in-megabonk-this-challenge-is/z8866d — Agnes Adamus, 24 Sep 2025.
- W11 https://rogueranker.com/megabonk-afk-challenge/ — no author, updated March 2026. First part read only.
- W12 https://www.treyexgaming.com/megabonk-pacifist-challenge-guide/ — Eric Langell, 6 Oct 2025.
- W13 https://gamerblurb.com/articles/megabonk-pacifist-run-guide — GamerBlurb Team, 22 Sep, year not shown.
- Read, nothing usable: https://selphie1999gaming.com/game-guides/megabonk/megabonk-how-to-get-100-completion/ (Desiree, updated 25 Oct 2025), https://megabonk-org.pages.dev/guides/achievements (no date).
- Refused access: progameguides.com (403), destructoid.com (403), deltiasgaming.com (405).
