# Stages, events and secrets — Megabonk 1.0.69

Researched 2026-12-30 from the decoded game files (build 21750826). Marks: **data** = decoded table, **code** = read from the code listing, **2 sources** / **1 source** = web. Tables are in `source-notes/data/game/mono/`, code in `source-notes/data/isil/`. Web sources are listed at the end.

Words used here: **stage** = the 1st, 2nd or 3rd map of a run (`MapController.index` 0 to 2). **Tier** = the 1 to 3 picked before the run (`RunConfig.mapTierIndex`).

## Maps, tiers and unlocks

- STG-01 **code**: a Tier N run on Forest or Desert has N stages. The boss portal only opens a next stage while the stage number is below the tier (`InteractableBossSpawner`, `MapController::IsTierFinalStage`). Tier 1 ends at stage 1, Tier 2 at stage 2, Tier 3 goes through stage 3 to a separate final boss arena.
- STG-02 **code**: a tier becomes selectable when the one below it is completed on that map (`MapStatsWindow::RefreshTiers`, `MapProgress::CompleteTier`). Graveyard only shows one tier.
- STG-03 **code**: the Challenges button for a map and tier needs that same tier completed first (`MapStatsWindow::Refresh`).
- STG-04 **data**: Forest is open from the start. Desert needs the quest `a_desert`, Graveyard needs `a_graveyard` (MapData → achievementRequirement).
- STG-05 **code**: Desert unlocks on **arriving** at Forest stage 2 as CL4NK (Tier 2 or 3). The stage does not have to be beaten (`AchievementTracker::OnStageStarted`).
- STG-06 **code**: Graveyard unlocks by killing the Skeleton King statue's boss on Desert Tier 2 or 3 as Calcium (`InteractableSkeletonKingStatue::OnEnemyDied`). 2 sources agree on Desert Tier 2 as Calcium (W2, W3).

| | Tier 1 | Tier 2 | Tier 3 | Graveyard |
|---|---|---|---|---|
| Enemy HP | x0.80 | x0.95 | x1.05 | x1.05 |
| Enemy speed | x0.85 | x0.98 | x1.065 | x1.065 |
| Enemy damage | x0.75 | x0.95 | x1.10 | x1.10 |
| Silver | x1.0 | x1.1 | x1.2 | x1.0 (tier index 0) |

- STG-07 **code**: the table above (`RunConfig::GetEnemyHp`, `GetEnemySpeed`, `GetEnemyDamage`, `.ctor`). A challenge adds its own Silver bonus on top: tier value + (challenge value - 1).
- STG-08 **code**: the big jump is the stage, not the tier. Stage 2 adds +27 to the enemy HP multiplier and stage 3 adds +145, both times the player's Difficulty factor. Damage adds +2 and +4, speed +0.18 and +0.46 (`CombatScaling::GetStage*`).
- STG-09 **code**: every minute adds +10% enemy HP, +2.8% damage and +2.5% speed (`CombatScaling::.cctor`). The difficulty clock (`difficultyTimer`) does not run in the final boss arena, but the run clock (`runTimer`) does, so Speedrunner limits include the arena (`MyTime::Update`, re-read 2026-12-30).
- STG-10 **code**: a run is recorded as a win once the last stage boss of the tier dies, and is saved at game over (`ChallengesTracker::OnGameOver`). The player may stay on the map after the win.

## Timers and waves

| Stage | Timer | Minibosses at (min) | Swarms at (min) |
|---|---|---|---|
| Forest 1 | 10:00 | 3, 8 | 4 Goblin, 7 Strong Goblin |
| Forest 2 | 9:00 | 2, 7 | 3, 6 |
| Forest 3 | 8:00 | 1.5, 5 | 2.5, 4 |
| Desert 1 | 10:00 | 3, 8 | 4 Mummy, 7 Scorpion |
| Desert 2 | 9:00 | 2, 7 | 3, 6 |
| Desert 3 | 8:00 | 1.5, 5 | 2.5, 4 |
| Graveyard | 16:00 | 3, 7, 10, 13 | 4 Ghost, 8 Black Ghost, 11 Purple Ghost, 14 Red Ghost |
| Final boss arena | 10:00 | none | none |

- STG-11 **data**: the table above (StageTimeline). A swarm lasts 30 seconds.
- STG-12 **code**: minibosses are drawn from the map's pool without repeats until the pool is empty (`EventMiniboss`). Forest: Stone Golem, Chunkham the Terrible. Desert: Scorpionussy, Sand Golem. Graveyard: Calcium's Dad, Ghostham the Dead.
- STG-13 **code**: timeline events stop in the Final Swarm, in a crypt and in a boss room.
- STG-14 **data**: enemies join by time on the stage (EnemyData → canSpawnAfterTime): 90 s Golem and armoured skeletons; 180 s Goblin Tank, Mummy Tank, Big Scorpion, Black Ghost; 360 s Ancient Mummy; 420 s Purple Ghost; 720 s Red Ghost. The spawner adds a new enemy type about every 60 s (**code**).
- STG-15 **code**: at most 550 enemies are alive at once; in the Final Swarm it is 400, and 300 after 2 minutes (`EnemyManager::GetNumMaxEnemies`).

## Bosses and portals

- STG-16 **code**: the boss portal can be used at any time. The boss does not wait for the timer (`InteractableBossSpawner`). Normal spawns slow down for 30 s when it is called.
- STG-17 **data**: stage bosses. Forest: Lil Bark, Chadbark, Bark Vader (9,000 / 8,000 / 10,000 base HP). Desert: Lil' Anubis, Anubruh, Juge Anubis (8,000 each). Base HP is before stage, time and boss multipliers.
- STG-18 **code**: each Boss Curse shrine used adds one more stage boss and one more of every miniboss for the rest of the run. All copies must die before the portal opens (`InteractableShrineCursed`, `InteractableBossSpawner`). The coffin ghosts on Graveyard are multiplied too (`InteractableCoffin::Interact`).
- STG-19 **code**: when the last boss copy dies, all XP on the map flies to the player.
- STG-20 **code**: on stage 3 the portal leads to the final boss arena. There the boss (Bark Vader or Juge Anubis) starts taking the player's weapons after 4 s, one every 3 s. All come back when it dies (`FinalFightController`).
- STG-21 **code**: pylons in the arena heal the boss until charged (`BossPylon`, 5 s charge each). Orb attacks start at about 15, 30 and 45 s. Extra enemies come every 60 s.
- STG-22 **code**: Final Swarm starts when the stage timer runs out. A stage boss death moves the timer to 10 s before its end (`SummonerController::OnBossDied`, subscribed to the event of `InteractableBossSpawner`; re-read 2026-12-30, corrects an earlier note). Only Ghosts spawn from then on. The enemy HP multiplier grows by 4 to the power of minutes in the swarm, damage by 2 to the power of minutes, and the speed bonus is capped at +20.

  | Minutes in the swarm | HP bonus | Damage bonus |
  |---|---|---|
  | 1 | +3 | +1 |
  | 2 | +15 | +3 |
  | 4 | +255 | +15 |
  | 6 | +4,095 | +63 |

## What spawns on every stage

- STG-23 **data**: Forest and Desert: about 46 chests, 14 random shrines (Challenge, Magnet, Moai, Shady Guy, Boss Curse), 15 Charge Shrines, 8 Greed Shrines, 1 to 2 microwaves, 40 small and 15 big pots, 6 small and 1 big silver pots (SpawnInteractables, RandomObjectPlacer). About 5% of chests are free.
- STG-24 **data**: Graveyard multiplies chests by 1.5 and shrines by 2, adds the Balance shrine, and has 3 to 5 microwaves, 50 small and 20 big pumpkins, 8 small and 1 big silver pots, and 15 gravestones (MapData → MapGraveyard).
- STG-25 **code**: the Beacon item adds Charge Shrines to later stages (`RandomObjectPlacer::GenerateInteractables`). That makes the "every Charge Shrine" quests longer.
- STG-26 **code**: microwaves by rarity: Common 3 uses, Rare and Epic 2, Legendary 1. Each use costs a chest's price and takes 4 s plus 2 s per rarity step. It copies one of the player's own items of that rarity, and refuses when the player holds only one kind of item in that rarity (`InteractableMicrowave`). It explodes when the last use is spent.
- STG-27 **code**: a gravestone gives +10% XP gain and +5% Difficulty for the rest of the run and calls Ghosts (`InteractableGravestone`, **data**).

## Desert events

- STG-28 **code**: each Desert stage has 1 to 3 sandstorms at random times, never in the last 2 minutes of the timer. Each lasts 8 to 18 s (`MapEventsDesert`).
- STG-29 **code**: a Charge Shrine counts for the Tornado quest only if it finishes during a storm and more than 2 s after the storm began. A shrine needs 5 s, so stand by to start one as the fog comes in.
- STG-30 **code**: 25 tornadoes are placed at the start of each Desert stage. They are there without a storm.
- STG-31 **code**: one tumbleweed appears every 2.2 s and lives 45 to 60 s, so about 20 to 27 are out at once. Breaking one gives XP or gold.
- STG-32 **code**: no storms or tumbleweeds in the final boss arena.

## Graveyard, in order

1. STG-33 **code**: the run starts inside the **first crypt**. The clock starts at a trigger past the start point (`CryptDetectStart`). Three middle rooms are drawn from nine (**data**: RsgController, RsgPiece).
2. STG-34 **data + code**: the time limit is the drawn rooms' own times (11 to 28 s each) added up and multiplied by 1.2. Rooms can also appear mirrored or reversed.
3. STG-35 **code**: when it runs out, Spooky Steve spawns next to the player (`GameManager::Update`). One touch kills: his damage is the largest number the game can hold. Leaving the crypt removes him (`GameManager::StopDungeon`).
4. STG-36 **code**: leaving the crypt records the time (skin quests) and sets the goal of finding 4 Crypt Keys. The 16:00 stage timer does not run while in a crypt.
5. STG-37 **code**: outside, 4 coffins each start a fight against a ghost: Jeff, Mike, Ted, Gary, always in that order whichever coffin is opened (1,100 / 2,250 / 5,500 / 9,000 base HP). Only one coffin fight can be active at a time. Each win gives a key (**2 sources**: W3, W5).
6. STG-38 **code**: the crypt door takes 4 keys. Entering **resets the stage timer and stops the Final Swarm** (`InteractableCrypt::Teleport`), and clears living enemies. Steve's timer applies in the second crypt too.
7. STG-39 **code**: the second crypt leads to Big Bob's arena. He appears 3 s after entry. The stage timer is set back to 0 at that moment (`GraveyardBossRoom::Activate`).
8. STG-40 **code**: the gate opens 3 s after Big Bob dies and leads back to the Graveyard. The tier is won at his death.

### Big Bob

- STG-41 **data**: 500,000 base HP, the highest of any normal boss. He can't be executed outright.
- STG-42 **code**: 4 lamps stand in the arena. Each lit lamp removes part of his armour; with all 4 lit he has none (`GraveyardBossRoom::RefreshBossArmor`). A lamp takes 3 s to charge and goes out by itself after 20 to 75 s.
- STG-43 **code**: his darkness attack comes first after about 15 s, then every 30 to 50 s, with a 6.5 s build-up (**data**: EnemyData → GhostKing). Stand in a lit lamp's circle or it is close to certain death. It puts out the lamp the player stood in.
- STG-44 **code**: lava rises 30 s after each low period and stays up for about 25 s. Lamps and high ground are the safe places (Budget: check in play).
- STG-45b **code**: lamp, Bob's Light and nuke damage carries the flag BypassAll (5), and `Enemy::Damage` skips the boss's armour for it. So each takes its full share of max HP whatever is lit and whatever the difficulty: about 23 lamp blasts kill Big Bob on their own.
- STG-45c **code**: the arena checks 25%, 50% and 75% in that order after each hit (`FinalFightController::OnEnemyDamage`), so one hit that crosses two marks starts only one set of pylons.
- STG-45 **code**: every lamp that finishes charging explodes for 4.5% of max HP on bosses in range (`KillEnemyTrigger`).

### Spooky Steve

- STG-46 **data + code**: his HP is the largest number the game can store (3.4 x 10^38), so normal damage does nothing (`EnemyStats::GetHp`). W1 to W5 agree on the size.
- STG-47 **code**: an **execute** on a boss deals 2% of its maximum HP (`DamageUtility::ApplyExecute`). That is 50 executes. The Dexecutioner weapon and Joe's Dagger can both execute. This is a designed rule, not a bug.
- STG-48 **code**: Bob's Light deals 4% of a boss's max HP per pulse and a Nuke pickup deals 15% (**data**: KillEnemyTrigger). His entry has `nukeProtection: true`, but the nuke code itself does not check it. Unclear, so not routed. Also from his entry: he can't be knocked back, and `maxSuckTime` is 1 against 15 for others, so Black Hole may hardly hold him. No web source reports trying it.
- STG-49 **2 sources** (W2, W4, W5): Dexecutioner to kill, Black Hole and Frostwalker to hold him, Aegis (Athena) against the one lethal touch. Fight him in the **second** crypt, when the build is ready, by letting that timer run out.
- STG-50 **1 source** (W4): 1 to 2 minutes once he is held. **1 source each** (W2, W5): too many freezes and stuns may make him resist them.

## Secrets and fixed objects

| ID | Object | Where | What it does |
|---|---|---|---|
| STG-51 | Hidden banana | One per stage on any map with random filling, until found (**code**: `SpawnInteractables::SpawnOther`). Web guides only name Forest (W6) | Gives Bananarang |
| STG-52 | Boomboxes | 3 on every Forest stage until the quest is done. The count restarts on each stage (**code**) | Turn on all 3 on one stage |
| STG-53 | Frog egg | Every Forest stage: green on stage 1, blue on 2, red on 3 (**data**) | Breaking it releases 3 frogs that run away. Kill all 3 for the hat |
| STG-54 | Present | Every Forest stage until found (**code**) | Santa hat |
| STG-55 | Monke's cage and key | Every Forest stage until Monke is freed. Both at random spots (**code**) | Pick up the Golden Key, then open the cage |
| STG-56 | Bush | Every Forest stage: a shaking bush (10,000 base HP). Counts as a miniboss (**code**) | First win unlocks Bush. Stronger once he is unlocked |
| STG-57 | Bandit statue | Every Desert stage (11,000 base HP). Counts as a miniboss (**code**) | First win unlocks Bandit. Stronger once unlocked |
| STG-58 | Desert graves | Every Desert stage, **only** as Calcium on Tier 2 or 3 (**code**) | Four fights in a chain: Ghost, Black Ghost, Purple Ghost, Red Ghost. Then the golden statue calls Calcium's Dad: Graveyard |
| STG-59 | Old Mask | Graveyard, a fixed object (**data**: InteractableUnlock → OldMask) | Pick it up. Exact spot: Open |
| STG-60 | Snek | Crypt, a side spot in one of the rooms. Not in Crypt Escape challenges. After it is found, a chest stands there instead (**code**: `DungeonSnekSpawner`) | Pick it up. W7 puts it in the upper version of the high lava room (**1 source**) |
| STG-61 | Pumpkins | about 105 on the Graveyard: 50 + 20, x1.5 (**data + code**, SYS-50) | Break all as Roberto |

- STG-62 **code**: frogs scale with player level and flee, so take the eggs with a fast or ranged build. Eggs stay on later runs and give a chest.
- STG-63 **code**: Katana, Shotgun and Luck Tome drop an **object** that must be picked up. The kill or the tumbleweed alone does not count.

## Combining

- One Tier 3 Forest run passes all three frog eggs, boombox, present, Bush, Monke and banana chances (from the rows above).
- Graveyard first crypt: chests, pots and Snek need a slow visit. The skin time needs a fast one. Don't mix them.

## Open

- Settled 2026-12-30 (**data**, `tools/scenepos`): the Old Mask lies on top of the building on Graveyard_Tile6, 64 m up, with blocks around the walls at 3 to 50 m. Tile6 is one of 12 flat tiles the map is filled with, so its place changes and it can be absent.
- Settled 2026-12-30 (**data**, `tools/scenepos`): Snek is only in Room1, the only crypt room with a pressure plate. The plate's Blocker stands next to Snek. Jump pads, lava below.
- Whether a boss's lamp explosion also unlocks the lamp quest on other enemies. The code only checks that a lamp explosion killed something it does percentage damage to. Plan for Big Bob, as the quest says.
- Conflict: W3 says Steve is fought in the starting crypt; W2 and W5 prefer the second. The code allows both.
- Settled: the Final Swarm follows a stage boss kill after 10 s (STG-22).
- Lava safe spots in Big Bob's arena are not confirmed.

## Web sources

- W1 https://progameguides.com/megabonk/how-to-defeat-spooky-steve-in-megabonk/ — search extract only, the site refused access (403).
- W2 https://allthings.how/megabonk-spooky-steve-boss-the-athena-build-that-actually-works/ — Pallav Pathak, 19 Dec 2025, no version.
- W3 https://allthings.how/megabonks-spooky-update-unlocking-the-graveyard-map-and-roberto/ — Pallav Pathak, 18 Dec 2025, no version.
- W4 https://www.treyexgaming.com/kill-spooky-steve-unlock-roberto-in-megabonk/ — Eric Langell, 17 Dec 2025, no version.
- W5 https://macmyths.com/megabonk-how-to-beat-spooky-steve-boss-guide/ — MacMyths Team, 8 Aug 2026, no version.
- W6 https://deltiasgaming.com/?p=382866 — search extract only.
- W7 https://vortexgaming.io/en/postdetail/619377 — no date or author, no version.
