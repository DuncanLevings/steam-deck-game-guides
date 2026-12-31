# Systems — Megabonk

Read from the decoded tables and the code listing of version 1.0.69 [D1] on 2026-12-30. No web page was used. Data wins over anything written online.

- Marks: **data** = decoded table, **code** = code listing. Evidence in brackets is `Class::Method` or a table name.
- Full tables for later databases: `source-notes/readers/` (`characters`, `weapons`, `tomes`, `items`, `shop`, `passives`, `shrine-stats`, `enemies`, `stages`, `challenges`, `xp-table`, `chest-prices`, all `.json`). `gen.mjs` rebuilds them and this file from `systems.tpl.md`: edit the template, not this file.
- `N` = copies held. `hyper(x, max, k)` = x / (x + k) x max, a curve that flattens towards max.
- Prices marked "Silver" are what the player pays (table price x 1.75).

## What changes the route

- **Quests count when completed, not when claimed.** Every type counts, skin quests and challenges too (SYS-44).
- **Every completed challenge is worth +1% Silver for good**, and challenge runs pay x1.5 to x2 (SYS-40).
- **Rank 100 needs 349,180 run XP per character**, in any number of runs (SYS-46). Long runs pay far more than short ones.
- **All purchases cost 11,642 Silver**, skins and shop included. Quest claims return 1,111 (SYS-43).
- Chest prices reset each run and pass 2,600 gold after 15 chests (SYS-33).
- Luck, Difficulty and XP gain feed everything else. Difficulty raises enemy numbers as well as their health (SYS-22, SYS-24).

## Stats

- SYS-01: Final stat = (base + flat bonuses) x (1 + sum of percent bonuses) x each separate multiplier. Percent bonuses of one stat add up; only separate multipliers (Damage Tome, balance shrine, map tier) compound. **code** [PlayerStatsNew::UpdateStat]
- SYS-02: Base values: max HP 100, regen 10 HP per minute, evasion 1%, crit chance 1%, jump height 7, pickup range 5. Multiplier stats start at 1, the rest at 0. Each level gives +1 max HP. **code** [PlayerStatsNew::GetBaseValue, PlayerHealth::OnLevelUp]
- SYS-03: Armor and evasion flatten out. Armor used = a / (a + 0.75); evasion used = e / (e + 1). Both stop just short of 100%. Armor: 25% raw gives 25%, 75% gives 50%, 225% gives 75%. Evasion: 100% raw gives 50%. **code** [PlayerStatsNew::CheckFinalValue]
- SYS-04: Projectiles and bounces round down to whole numbers. Max HP and shield stop at 50,000. XP gain stops at x10. **code** [PlayerStatsNew::CheckFinalValue, PlayerHealth::UpdateMaxValues, PlayerXp]
- SYS-05: Crit chance over 100% rolls for higher tiers. Tier 1 is x2, tier 2 is x4, then (n/2)^2 + n + 1, all times crit damage. **code** [DamageUtility::GetCritDamageMultiplier]
- SYS-06: Weapon damage = the weapon's own damage x the damage stat. Projectiles, bounces and crit from weapon and player add up. Attack speeds multiply. Damage doesn't fall with bounces. **code** [WeaponUtility]
- SYS-07: On-hit effects roll at chance x the weapon's proc value, so high-proc weapons (Sniper 1.5) trigger items more per hit. **code** [ItemBase, WeaponData.procCoefficient]

## Staying alive

- SYS-08: After a hit there is 0.15 s before the next can land. The least damage is 1. **code** [PlayerHealth]
- SYS-09: Armor works in full against normal hits, at half against stage-boss attacks and at three quarters against final-boss attacks. A few attacks ignore it. **code** [DamageUtility]
- SYS-10: Shield refills 6 s after the last hit, at 25 per second or 2.5x regen, whichever is higher. The hit that breaks it does no HP damage. **code** [PlayerHealth]
- SYS-11: Lifesteal is a chance per hit to heal 1 HP; above 100% it heals more. Overheal drains by 3% of its maximum per second. **code** [PlayerHealth]
- SYS-12: Bleeding stops all healing. Poison costs 1% max HP per second. Neither can kill. Fall damage can't kill either. **code** [PlayerHealth]
- SYS-13: Aegis blocks a normal hit down to 5% (all of it as Athena), a stage-boss hit by 33% and a final-boss hit by 75%. **code** [DamageUtility]
- SYS-14: 0.25 s of invulnerability follows a level-up screen. **code** [PlayerHealth]

## XP, levels and slots

- SYS-15: The first level costs 7 XP. Level i costs 5.325 x i^1.065 + 5. Total: level 10 = 377, 20 = 1,415, 50 = 8,732, 100 = 35,642, 150 = 81,658, 200 = 147,303. **code** [XpUtility; checked by script, `xp-table.json`]
- SYS-16: Enemies are worth 1 XP, elites 10x. **data + code** [EnemyData.xp, EnemyData::GetEliteXp]
- SYS-17: You start with 2 weapon and 2 tome slots. The shop adds 2 of each, to 4 and 4. The Minimalist challenge allows 1 and 1. **code** [InventoryUtility::GetNumAvailableWeaponSlots]
- SYS-18: Level caps: weapon 40, tome 99. The Pot raises the weapon cap, the Wizard's Hat the tome cap. Items have no slot limit. Once every slot is full and capped, level-ups give nothing. **code** [InventoryUtility, EncounterWindows::IsPlayerMaxed]

## Rarity, Luck and upgrade offers

- SYS-19: Odds at 0 Luck. **code** [Rarity]

| Roll | Common | Uncommon | Rare | Epic | Legendary |
|---|---|---|---|---|---|
| Upgrades and charge shrines | 75.1% | 15.0% | 7.5% | 2.0% | 0.4% |
| Items | 75.7% | no such tier | 16.2% | 6.5% | 1.6% |

- SYS-20: Luck shrinks each lower tier's weight; the further below Legendary, the harder. A tier d steps under Legendary is multiplied by 1.5^(-1.5 x d x ln(1 + Luck)). The gain per point falls as Luck rises. **code** [Rarity::CalculateRarityWeights]
- SYS-21: An upgrade's value is multiplied by its rarity: Common 1, Uncommon 1.2, Rare 1.4, Epic 1.6, Legendary 2. **code** [Rarity::GetMultiplier]
- A level-up shows 3 offers. Each has a 1 in 3 chance of being something you own and 2 in 3 of something new, while both exist. With full slots only owned ones appear, so **filling slots early focuses the levels**. **code** [InventoryUtility::GetRandomUpgrades]
- A weapon upgrade raises 2 of its stats. Common ones raise only 1 half the time. Each Anvil adds 1. **code** [UpgradeData::GetUpgradeOffer]

## Difficulty and enemy scaling

- SYS-22: `t` = minutes in the run (not reset by a new stage), `D` = Difficulty (0.1 = 10%), `f` = minutes of Final Swarm. **code** [CombatScaling, EnemyStats]

| | Enemy value |
|---|---|
| HP | base x tier x (1 + 0.1t + (4^f - 1) + stage + 1.1D) |
| Damage | base x tier x (1 + 0.028t + (2^f - 1) + stage + D) |
| Speed | base x tier x (1 + 0.025t + Final Swarm part, at most 20 + stage + 0.5D) |

| | Tier 1 / 2 / 3 | Stage 1 / 2 / 3 |
|---|---|---|
| HP | 0.8 / 0.95 / 1.05 | 0 / 27(1 + 0.45D) / 145(1 + 0.45D) |
| Damage | 0.75 / 0.95 / 1.1 | 0 / 2 / 4 |
| Speed | 0.85 / 0.98 / 1.065 | 0 / 0.18 / 0.46 |

- Stage 2 is the wall: ordinary enemies jump from about 2x to about 29x their base HP. Stage 3 is about 148x. The Graveyard always uses tier 3 values. Scaling challenges multiply the `t` part. **code** [CombatScaling::GetStageHpMultiplier]
- SYS-23: Elites have 10x HP and 1.5x damage. The base chance is 0.6%, times the elite spawn stat. **code** [EnemyStats, RunConfig]
- SYS-24: Spawns: both the spawn rate and the number of enemies kept alive scale with 1 + 0.7D + 0.4 per stage passed. The most alive at once is 550. A new enemy type joins every 60 s. **code** [BaseSummoner, StageSummoner]
- SYS-25: Golden and XP skeletons appear every 100 s and leave after 7 s. **code + data** [SpecialSkeletonSummoner, EnemyData.despawnTime]
- SYS-26: Freeze and stun work at most 15 times per enemy; late in a Final Swarm the limit falls to 0. Evasion and armor also start to be ignored after an hour of Final Swarm. **code** [Enemy, CombatScaling]
- SYS-27: Sources of Difficulty: Cursed Tome, Skuleg, Cursed Grabbies, greed shrines (+5% each), gravestones (+5% each), charge shrine offers, Sir Chadwell. **code + data**

## A run's timeline

- SYS-28: Tier 1 is one stage, tier 2 two, tier 3 three. Beating the last stage's boss opens the way to the final boss. **code** [MapController::IsTierFinalStage]
- SYS-29: Times in minutes of the stage. Each swarm lasts 30 s. **data** [StageData.stageTimeline]

| Stage | Length | Minibosses | Swarms |
|---|---|---|---|
| Forest and Desert 1 | 10 | 3, 8 | 4, 7 |
| Forest and Desert 2 | 9 | 2, 7 | 3, 6 |
| Forest and Desert 3 | 8 | 1.5, 5 | 2.5, 4 |
| Graveyard | 16 | 3, 7, 10, 13 | 4, 8, 11, 14 |

- SYS-30: The 1st to 4th minibosses of a stage have 3x, 9x, 20x and 40x HP. **code** [EnemyStats]
- SYS-31: Stage bosses, base HP: Forest 9,000 / 8,000 / 10,000, Desert 8,000 each, before scaling. On top of that, bosses get x2.5 on stage 2 and x5 on stage 3. **data + code** [EnemyData, EnemyStats]
- Killing the stage boss collects all XP on the map and brings the Final Swarm forward to 10 s away. **code** [InteractableBossSpawner]
- SYS-32: **Final Swarm** starts when the stage timer ends. HP rises x4 and damage x2 per minute. Ghosts come at once, Greater ones after 1 minute, Purple after 6, Red after 12. No powerups drop. Leaving for the next stage ends it. **code** [CombatScaling, FinalSwarm classes]
- **Final boss**: takes one of your weapons every 3 s, starting 4 s in. At 75%, 50% and 25% HP it can't be hurt until you charge three pylons; doing so returns a weapon. Pylons heal the boss while active, so charge them first. All weapons return at the end. **code** [FinalFightController]
- **Ghost King** (Graveyard, 500,000 base HP): light the lamps. With 0, 1, 2, 3 or 4 lit he ignores 99%, 95%, 80%, 60% or 0% of damage. Lava rises from time to time. When the room goes dark, stand by a lit lamp. **code + data** [GraveyardBossRoom, EnemyData]
- Boss curses: each adds one more miniboss, stage boss or coffin ghost per spawn, and +16% boss HP. **code** [EnemyStats, InteractableShrineCursed]

## Chests, keys and gold

- SYS-33: The price depends on how many chests were bought **this run**, times the chest price stat. **code** [MoneyUtility::GetChestPrice; `chest-prices.json`]

| Chests bought | 0 | 5 | 10 | 15 | 20 | 25 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|---|---|
| Price | 30 | 256 | 569 | 2,617 | 5,301 | 12,451 | 24,243 | 118,811 | 726,147 |

- SYS-34: A Key gives a chance that a chest is free (9% with 1, 33% with 5, 50% with 10). A free opening doesn't raise the price. 5% of chests are placed free. **code** [InteractableChest, ItemKey, RandomObjectPlacer]
- SYS-35: A new save's first chests are scripted by lifetime count: Rare at 1, Epic at 3, Legendary at 6, Common for the others up to 6. After that they are random. **code** [InteractableChest]
- SYS-36: Enemies drop 1 gold, times the gold stat. Small and big pots give 0.3 and 0.6 of a chest's price (small capped at 1,000). Greed shrines give 10% of it, at least 25. **code** [MoneyUtility, InteractablePot, InteractableShrineGreed]
- SYS-37: Run limits: Anvil 1, Overpowered Lamp 2, Joe's Dagger 10, Za Warudo 25 pickups. **data** [ItemData]
- SYS-38: Banished items leave the pool for that run. Fewer items in a rarity means better odds for the rest. **code** [RunUnlockables::BanishItem]
- SYS-39: Robinette's damage grows with gold held: +20% per 1,000 for the first 10,000, 8.5% to 200,000, 6% to 1 million, 3.5% after. Spending gold lowers it. **code** [PassiveAbilityStonks]

## Silver

- SYS-40: Kills drop at most 1 Silver every 60 s, divided by the Silver multiplier. The number of kills doesn't matter, only time alive. **code** [MoneyUtility::OnEnemyDied]

| Source | Effect |
|---|---|
| Silver shop upgrade | +2.5% per level, +50% at 20 |
| Completed challenges | +1% each, up to +55% |
| Silver Tome | +12% x rarity per level |
| Map tier | x1 / x1.1 / x1.2 |
| Running a challenge | its own bonus, x1.5 to x2, added to the tier's |
| Final Swarm | x1 rising to x8 over 4 minutes (code defaults, see Open) |

The first three add together; the others multiply the result. **code + data** [ChallengesTracker::OnInventoryInitialized, RunConfig::GetSilverMultiplier, FinalSwarmSilverUi, ShopItemData, TomeData]

- SYS-41: Silver pots don't use that timer: 1 for a small one, 2 for a big one. Forest and Desert stages have about 7, the Graveyard about 13. They are on by default and can be switched off in the settings. A Desert tumbleweed gives 1 Silver 25% of the time, but resets the timer. **code** [InteractablePot, RandomObjectPlacer, CFGameSettings, InteractableTumbleWeed]
- SYS-42: Claiming a quest pays 1 (Easy), 2 (Medium), 4 (Hard) or 8 (Cooked). All 306 enabled quests and challenges pay 1,111. **code + data** [MyAchievement.difficulty; summed by script]
- SYS-43: Unlocks cost the table price x 1.75. Skins cost by type: Kills 10, Speedrun 21, Final Boss 32, Gold 42, Crypt 116, special ones 52 to 126. **code + data** [UnlockableBase::GetPrice, SkinData::GetPrice; summed by script, may differ by a few Silver from rounding]

| Group | Silver |
|---|---|
| Characters | 437 |
| Weapons | 487 |
| Tomes | 132 |
| Items | 669 |
| Subtotal, everything the "unlock everything" quest checks | 1,725 |
| Hats | 1,209 |
| Skins | 5,133 |
| Shop upgrades | 3,575 |
| **Total** | **11,642** |

### Shop

Shop prices aren't multiplied by 1.75. A refund returns the last level's price. **data + code** [ShopItemData::GetLevelPrice]

| Upgrade | Levels | Price of each level | Total | Unlock | Refund |
|---|---|---|---|---|---|
| Banish | 6 | 8, 15, 24, 33, 43, 55 | 178 | a_banish | yes |
| Boombox | 1 | 5 | 5 | a_boombox | no |
| Refresh | 6 | 8, 15, 24, 33, 43, 55 | 178 | a_refresh | yes |
| Silver gain (+2.5% each) | 20 | 5, 11, 18, 25, 32, 40, 49, 59, 70, 82, 97, 113, 133, 156, 184, 217, 258, 307, 368, 442 | 2666 | from the start | no |
| Skip | 6 | 8, 15, 24, 33, 43, 55 | 178 | a_skip | yes |
| Toggler | 1 | 50 | 50 | a_toggler | no |
| Tome slots | 2 | 35, 135 | 170 | a_tomeSlots | yes |
| Weapon slots | 2 | 25, 125 | 150 | a_weaponSlots | yes |

## Unlock gates

- SYS-44: `questsCompleted` is set to the number of **all** completed quests: every type, skin quests and challenges included, claimed or not. `challengesCompleted` counts quests of the Challenges type. `unlocksPurchased` counts purchases. **code** [TrackStats::OnAchievementUnlocked]

| Quests done | Opens |
|---|---|
| 20 | Refresh |
| 25 | third weapon slot |
| 30 | Skip |
| 35 | third tome slot |
| 40 | Banish |
| 45 | fourth weapon slot |
| 55 | fourth tome slot |
| 100 | Dicehead |

| Other count | Opens |
|---|---|
| 2 / 3 / 6 challenges | Tony McZoom / Anvil / Spaceman |
| 40 purchases | Toggler |

**data** [MyAchievement.statName, targetValue]. These open the purchase; the shop still charges for it.

- SYS-45: Menus open by lifetime runs: Unlocks 1, Leaderboards 2, Quests 4, quick quests 5, Shop 6. A run counts when the player dies. Challenge quests show only after that map tier is beaten, skin quests only for unlocked characters. **code** [MenuMeta, TrackStats, MyAchievements]

## Character rank

- SYS-46: After a run the character gains 10% of the run's XP. Rank uses the same XP table. The star, and the Gold skin quest, need rank 100: 34,918 character XP, or **349,180 run XP**. Nothing else was found that gives rank. **code** [ProgressionSaveFile::OnGameOver, CharacterProgression]

| Run ends at level | Rank XP | Such runs for rank 100 |
|---|---|---|
| 50 | 873 | 40 |
| 100 | 3,564 | 10 |
| 150 | 8,166 | 5 |
| 200 | 14,730 | 3 |
| 304 | 34,900 | 1 |

- Half the XP to rank 100 comes after rank 70. For all 21 characters the total is 7.3 million run XP, so XP gain (Tome, Time Bracelet, Spaceman, shrines) is the main lever. **code** [computed by script]

## Skip, Refresh, Banish and Toggler

- SYS-47: Charges per run = the shop level, up to 6 each. One free charge comes with 3 lifetime runs (Skip), 6 (Refresh) and 9 (Banish). **code** [PlayerInventory::InitSkipRefreshBanish]
- SYS-48: Each use of the same tool costs gold in the run: 0, 5, 25, 50, 85, 140 and so on. **code** [LevelupScreen::GetShopToolPrice]
- Skip closes the offer. Refresh rolls it again. Banish removes a weapon, tome or item for the run. **code** [LevelupScreen, RunUnlockables]
- SYS-49: The Toggler takes owned weapons, tomes and items out of the pool for every run until switched back. Only things with both a price and an unlock quest qualify, plus a few marked in the data. **This is the strongest build tool**: a small pool means better offers. **code** [MyAchievements::CanToggleActivation, IsAvailable]

## Shrines and interactables

- SYS-50: What a Forest or Desert stage tries to place. Placement can fail, so real counts can be lower. **code + data** [RandomObjectPlacer, SpawnInteractables, MapData, StageData]

| Object | Stage in Forest or Desert | Graveyard |
|---|---|---|
| Chests | 46 x the chest stat | x1.5 |
| Mixed shrines: challenge, magnet, Moai, Shady Guy, cursed (even odds) | 14 | x2, balance shrines added |
| Charge shrines | 15 (+2 per Beacon) | x1.5 |
| Greed shrines | 8 | x1.5 |
| Microwaves | 1 to 2 | 3 to 5, x1.5 |
| Small / big pots | 40 / 15 | 50 / 20 pumpkins, x1.5 |
| Small / big silver pots | 6 / 1 | 8 / 1, x1.5 |
| Gravestones | none | 15, x1.5 |

One of the mixed shrine kinds is held back until more than 2 lifetime runs.

| Object | What it does | Evidence |
|---|---|---|
| **Charge shrine** | Stand in it for 5 s (less with Wrench). Leaving drains it 4x as fast. Pick one stat; rarity follows Luck. 0.8% are golden and always Legendary | **code** [ChargeShrine] |
| **Magnet shrine** | Pulls in all XP on the map | **code** [InteractableShrineMagnet] |
| **Challenge shrine** | Spawns a group of one enemy type with 7x HP. Half the time it is elites only, with 15x. Kill all of them for a chest | **code** [InteractableShrineChallenge] |
| **Cursed shrine** | +1 boss curse | **code** [InteractableShrineCursed] |
| **Greed shrine** | Gold, and +5% Difficulty for the run | **code** [InteractableShrineGreed] |
| **Balance shrine** | One stat x2, another x0.5 | **code** [EncounterUtility::GetBalanceShrineOffers] |
| **Moai** | Three kinds, a third each: 2 items at half Luck, 3 items at normal Luck, 3 items at 1.5x Luck. 1% are all Legendary. Take one | **code** [InventoryUtility::GetRandomItemsMoai] |
| **Shady Guy** | Buy 1 of 3 items at half Luck, never below his rarity; then he leaves. Black = Common, blue = Rare, pink = Epic, gold = Legendary. Each price is moved by x0.5 to x1.5 | **code** [InteractableShadyGuy, InventoryUtility::GetRandomItemsShadyGuy] |
| **Microwave** | Copies an item you pick, and uses up a **random other** item of the same rarity. Needs 2 different items of that rarity. Costs 34% of a chest. Uses: Common 3, Rare and Epic 2, Legendary 1, then it explodes | **code** [InteractableMicrowave] |
| **Pots** | XP 45%, gold 45%, health 10%. Each adds +0.5% Luck, more on later stages and from big pots | **code** [InteractablePot] |
| **Gravestone** | +5% Difficulty, +10% XP gain, and a ghost that gets stronger each time | **code** [InteractableGravestone] |
| **Coffins** | Four ghost bosses, in a fixed order; health scales with your level. Beating a coffin's ghosts makes a Crypt Key appear | **code** [InteractableCoffin] |
| **Crypt** | Needs 4 Crypt Keys. Going in resets the stage and Final Swarm timers. Its own timer runs; overtime brings an invincible, ever faster ghost | **code** [InteractableCrypt, dungeon classes] |
| **Tumbleweed** (Desert) | 25% 1 Silver, 75% XP. Stage 1 can give the Katana quest (5%), stage 2 the Shotgun quest (5%) | **code + data** [InteractableTumbleWeed, MyAchievement] |

- Charge shrine, Chaos Tome and Gamba values (Uncommon x1.2, Rare x1.4, Epic x1.6). The Chaos Tome and Gamba never give jump height. **code** [EncounterUtility::GetRandomStatValue; read by script]

| Stat | Common | Legendary | Kind |
|---|---|---|---|
| max HP | +15 | +30 | added to the base |
| regen | +20 | +40 | added to the base |
| shield | +5 | +10 | added to the base |
| Thorns | +5 | +10 | added to the base |
| armor | +5% | +10% | added to the base |
| evasion | +5% | +10% | added to the base |
| size | +8% | +16% | percent bonus |
| duration | +8% | +16% | percent bonus |
| projectile speed | +10% | +20% | percent bonus |
| damage | +12% | +24% | percent bonus |
| attack speed | +6% | +12% | percent bonus |
| projectiles | +1 | +2 | added to the base |
| lifesteal | +6% | +12% | added to the base |
| crit chance | +5% | +10% | added to the base |
| crit damage | +10% | +20% | percent bonus |
| elite and boss damage | +10% | +20% | percent bonus |
| knockback | +10% | +20% | percent bonus |
| move speed | +8% | +16% | percent bonus |
| jump height | +10% | +20% | percent bonus |
| pickup range | +20% | +40% | percent bonus |
| Luck | +5% | +10% | added to the base |
| gold | +7.5% | +15% | percent bonus |
| XP | +7.5% | +15% | percent bonus |
| Difficulty | +8% | +16% | added to the base |
| elite spawns | +15% | +30% | percent bonus |
| powerup strength | +10% | +20% | percent bonus |
| powerup chance | +5% | +10% | percent bonus |
| jumps | +1 | +2 | added to the base |

- Desert storms: 1 to 3 per stage, 8 to 18 s each, never in the first 30 s. The Tornado quest needs 5 charge shrines finished during a storm, more than 2 s in. **code + data** [MapEventsDesert, TrackStats]
- SYS-51: Golden Ring: 0.25% of Legendary chest rolls give it once the save has 6 runs. It isn't in the normal pool. **code** [ItemUtility::GetRandomItemFromRarity]
- SYS-52: Powerups: 1% per kill x powerup chance, up to 2x more often if none dropped for 2 minutes. Haste lasts 20 s, Rage, Shield and Stonks (x2 gold) 15 s, Time Freeze 12 s, all x powerup strength. A burger or health pickup heals 33% of max HP. **code** [PickupManager, PowerupConstants, PlayerHealth]

## Characters

SYS-53: **data + code** [CharacterData, PassiveData, PassiveAbility classes]. "Shows after" is the number of quests done before the character is visible in the selection screen.

| Character | Weapon | Starting stats | Passive, per level | Silver | Shows after quests |
|---|---|---|---|---|---|
| Amog | Poison Flask | pickup range +5, duration +20%, size +20%, max HP +30, armor +10% | **Plague**: Poison damage +1%; a poisoned enemy that dies spreads poison (level/5 stacks) | 26 | 24 |
| Athena | Aegis | max HP +25, armor +15%, Thorns +5 | **Lock in**: Thorns +2; up to (1+1%) damage as HP falls; +150% attack speed while Aegis has no charges | 16 | 10 |
| Bandit | Dexecutioner | jump height +1, evasion +10%, pickup range +4, move speed +5% | **Flowstate**: Attack speed +1% | 30 | 25 |
| Birdo | Tornado | jump height +2, pickup range +5, jumps +1, move speed +5% | **Float**: Airborne damage +1%; can glide | 23 | 20 |
| Bush | Sniper Rifle | evasion +10%, pickup range +6 | **Bullseye**: Crit damage +0.01; marks an enemy every 5 s (0.04 s sooner per level, min 0.75) that explodes when hit | 21 | 14 |
| Calcium | Bone | move speed +15%, jump height +1.5, pickup range +3 | **Speed Demon**: Speed builds +0.85% per second while running, up to +150%; ramming damage | 9 | 0 |
| Sir Chadwell | Corrupted Sword | move speed -3%, max HP +50, armor +20%, Difficulty +10% | **Curse**: Difficulty +1% | 33 | 35 |
| CL4NK | Revolver | move speed +7%, shield +50, jump height +2, fall damage reduction +50%, pickup range +3, max HP -60 | **Crit Happens**: Crit chance +1% | 14 | 0 |
| Dicehead | Dice | evasion +5%, pickup range +5, crit chance +5%, gold +5% | **Gamba**: One random stat, smaller at high levels | 35 | 50 |
| Fox | Firestaff | jump height +1, evasion +5%, Luck +15%, pickup range +4, move speed +4% | **RNG Blessing**: Luck +1.5% | free | 0 |
| Sir Oofie | Sword | move speed -2%, max HP +50, armor +15% | **Reinforced**: Armor +1% | free | 0 |
| Megachad | Aura | move speed -5%, jump height +1, max HP +20 | **Flex**: Blocks one hit every 12 s (slowly less, min 4), with a stun and damage | 10 | 0 |
| Monke | Bananarang | max HP +35, jump height +2, fall damage reduction +25%, damage +15% | **Monke Grip**: Max HP +2; can climb walls | 18 | 10 |
| Ninja | Katana | move speed +15%, jump height +2, fall damage reduction +50%, pickup range +3, evasion +5% | **Shadowstep**: Evasion +0.5%; an evade executes a non-boss attacker | 32 | 25 |
| Noelle | Frostwalker | jump height +3, move speed +7.5%, evasion +5%, pickup range +5 | **Enduring**: Size +0.75% (max +400%); damage +1.5% per frozen enemy (max x3) | 24 | 22 |
| Ogre | Axe | move speed -6%, damage +10%, max HP +40, Luck -1%, armor +5%, jump height +0.35 | **Warrior**: Damage +1.5% | 12 | 0 |
| Roberto | Scythe | jump height +2, evasion +15%, pickup range +4, move speed +4% | **Hoarder**: A free chest every 60 s, 2.5 s later each time up to 120 s; hovers | 37 | 22 |
| Robinette | Bow | move speed +7.5%, jump height +3, fall damage reduction +25%, pickup range +3, gold +5% | **Stonks**: Gold +1%; damage grows with gold held (SYS-39) | 18 | 10 |
| Spaceman | Black Hole | pickup range +5, max HP +10, XP +5% | **Quantum XP Theory**: XP +1% | 28 | 24 |
| Tony McZoom | Wireless Dagger | max HP -30, shield +10, move speed +30%, jump height +3, fall damage reduction +100%, pickup range +3 | **Zap**: Pickup range +2%; a zap about every 167 m moved, 3x base damage, 6 m | 19 | 12 |
| Vlad | Blood Magic | jump height +2, move speed +4%, evasion +5%, pickup range +5, lifesteal +5% | **Vampire**: Lifesteal +1% | 32 | 30 |

## Weapons

SYS-54: **data** [WeaponData, UpgradeData]. Damage and projectiles are at level 1. Values listed as percent on crit, size and duration change the weapon's own stat. Two weapons have limited size growth: Revolver x4, Wireless Dagger x3.5. Dice has no base damage: each throw rolls 1 to 6, and every six adds 0.5% crit chance for the run.

| Weapon | Damage | Projectiles | Cooldown s | Proc | Possible upgrades (Common value) | Silver |
|---|---|---|---|---|---|---|
| Aegis | 10 | 2 | 1.5 | 1 | size +15%, damage +2, knockback +25%, projectiles +1 | 9 |
| Aura | 6 | 0 | 0.3 | 0.7 | size +14%, damage +1.4 | 9 |
| Axe | 6 | 2 | 1.4 | 0.7 | size +10%, damage +1.5, projectiles +1, duration +10% | 9 |
| Bananarang | 9 | 1 | 0.8 | 1 | size +14%, damage +2, projectiles +1, projectile speed +10% | 9 |
| Black Hole | 4.5 | 1 | 1 | 0.7 | damage +1.25, projectiles +1, size +13%, duration +12% | 23 |
| Blood Magic | 9 | 1 | 1.5 | 1 | size +15%, damage +1.5, projectiles +1 | 23 |
| Bone | 11 | 1 | 0.4 | 1 | damage +2.5, projectiles +1, projectile speed +0.2, bounces +1, crit chance +12%, crit damage +25% | free |
| Bow | 9 | 1 | 0.92 | 1 | projectile speed +20%, damage +1.75, projectiles +1, size +15%, crit chance +8%, crit damage +18% | free |
| Chunkers | 12 | 3 | 1.5 | 0.8 | size +20%, damage +3, knockback +25%, projectiles +1, projectile speed +0.35 | free |
| Corrupted Sword | 12 | 1 | 0.8 | 0.8 | size +15%, damage +2, projectiles +1, projectile speed +4 | 37 |
| Dexecutioner | 9 | 1 | 0.8 | 1 | size +20%, damage +2, projectiles +1, crit chance +5% | 21 |
| Dice | 0 | 1 | 0.5 | 1 | projectile speed +0.2, damage +2, projectiles +1, size +15%, crit chance +10%, crit damage +20% | 33 |
| Dragon's Breath (Fire) | 16 | 0 | 2 | 0.7 | size +15%, damage +4, duration +20% | 32 |
| Firestaff (Fire) | 10 | 1 | 0.5 | 1 | projectile speed +20%, damage +2.5, projectiles +1, size +16% | free |
| Flamewalker (Fire) | 5 | 1 | 0 | 0.8 | size +15%, damage +2, projectiles +1, duration +12% | free |
| Frostwalker (Ice) | 9 | 0 | 1.25 | 0.9 | size +10%, damage +2, duration +12% | 18 |
| Hero Sword | 11 | 1 | 0.75 | 0.8 | size +15%, damage +2, projectiles +1, projectile speed +4 | 35 |
| Katana | 11 | 1 | 0.4 | 0.95 | size +20%, damage +2.2, projectiles +1, crit chance +8%, crit damage +20% | 26 |
| Lightning Staff (Lightning) | 7 | 1 | 1.1 | 1 | size +20%, damage +2, projectiles +1, bounces +1 | free |
| Mines | 10 | 1 | 1 | 0.8 | size +15%, damage +3, projectiles +1, duration +40% | 18 |
| Poison Flask | 1 | 1 | 0.8 | 0.9 | damage +0.5, projectiles +1, size +15%, duration +100%, projectile speed +2 | 24 |
| Revolver | 5 | 6 | 1.4 | 0.9 | damage +2.5, projectiles +1, crit chance +10%, crit damage +20%, bounces +1, projectile speed +20% | 9 |
| Scythe | 11 | 1 | 0.85 | 0.8 | size +12%, damage +1.5, projectiles +1, knockback +15% | 44 |
| Shotgun | 9 | 1 | 1 | 1 | damage +3, projectiles +1, size +15%, crit chance +10%, crit damage +20% | 18 |
| Slutty Rocket | 11 | 1 | 0.3 | 1 | projectile speed +20%, damage +2, projectiles +1, crit chance +8% | 18 |
| Sniper Rifle | 22 | 1 | 1 | 1.5 | damage +4, projectiles +1, size +13% | 18 |
| Space Noodle | 10 | 0 | 1 | 0.75 | size +20%, damage +2, duration +20% | 18 |
| Sword | 11 | 1 | 0.75 | 0.8 | size +20%, damage +2, projectiles +1, knockback +25% | free |
| Tornado | 8 | 1 | 0.8 | 1 | projectile speed +20%, damage +2, projectiles +1, knockback +20%, size +14% | 18 |
| Wireless Dagger (Lightning) | 9 | 1 | 0.5 | 0.9 | damage +2, projectiles +1, bounces +1, projectile speed +15% | 18 |

## Tomes

SYS-55: **data + code** [TomeData, TomeUtility]. Each level adds the Common value x rarity. The Damage Tome is its own multiplier, so it compounds with every other damage bonus. The Chaos Tome (35 Silver) raises a random shrine stat by 1.4x its value each level. Gambler, Hoarder and Balance tomes are disabled in this build.

| Tome | Common, per level | Legendary, per level | Silver |
|---|---|---|---|
| Agility Tome | move speed +15% | move speed +30% | free |
| Armor Tome | armor +12% | armor +24% | 9 |
| Attraction Tome | pickup range +75% | pickup range +150% | 9 |
| Bloody Tome | lifesteal +10% | lifesteal +20% | 9 |
| Cooldown Tome | attack speed +7.5% | attack speed +15% | free |
| Cursed Tome | Difficulty +3.5% | Difficulty +7% | 21 |
| Damage Tome | its own damage multiplier +8% | its own damage multiplier +16% | free |
| Duration Tome | duration +15% | duration +30% | 9 |
| Evasion Tome | evasion +10% | evasion +20% | free |
| Golden Tome | gold +12% | gold +24% | free |
| HP Tome | max HP +25 | max HP +50 | free |
| Knockback Tome | knockback +20% | knockback +40% | free |
| Luck Tome | Luck +8% | Luck +16% | 10 |
| Precision Tome | crit chance +7% | crit chance +14% | free |
| Projectile Speed Tome | projectile speed +15% | projectile speed +30% | free |
| Quantity Tome | projectiles +1 | projectiles +2 (fractions add up, then round down) | 9 |
| Regen Tome | regen +40 | regen +80 | free |
| Shield Tome | shield +25 | shield +50 | free |
| Silver Tome | Silver +12% | Silver +24% | free |
| Size Tome | size +10% | size +20% | free |
| Thorns Tome | Thorns +15 | Thorns +30 | 9 |
| XP Tome | XP +7% | XP +14% | 12 |

## Items

SYS-56: **code** for effects [`ItemImplementations/Item*`], **data** for rarity and price [ItemData]. Items stack without limit unless SYS-37 lists them. Two more items are quest keys (cage key, crypt key).

**Common**

| Item | Effect | Silver |
|---|---|---|
| Battery | Attack speed +8% each | 5 |
| Borgar | 2% +1% per extra copy to drop a burger on a kill; it heals 8+2N HP plus 8% of max HP | free |
| Boss Buster | Damage to elites and bosses +15% each | 5 |
| Cactus | When hit, fires 1+2N spikes; damage 5N plus Thorns | 7 |
| Clover | Luck +10% each | free |
| Cursed Doll | Curses 2N enemies; each loses 30% of max HP per second (bosses take 0.7x base damage instead) | 5 |
| Forbidden Juice | Crit chance +10% each | 5 |
| Ghost | Using an interactable summons 6N ghosts for 30 s, 2x base damage | 7 |
| Golden Glove | 15%N chance of +1 gold per kill; each full 100% is a sure +1 | free |
| Gym Sauce | Damage +10% each | free |
| Ice Crystal | Freeze on hit, chance hyper(0.075N, 1, 0.75), for 2.5+0.1N s (max 6) | 7 |
| Key | Chance a chest is free, hyper(0.1N, 1, 1): 9% / 17% / 33% / 50% at 1 / 2 / 5 / 10 copies | 5 |
| Medkit | HP regen +45 per minute each | free |
| Moldy Cheese | Poison on hit, 40%N | free |
| Oats | Max HP +25 each | free |
| Old Mask | Elite spawns +15% each | 7 |
| Skuleg | Difficulty +7% each | 7 |
| Slippery Ring | Evasion +15% each (before the evasion curve) | free |
| Tactical Glasses | Damage +20% each to enemies at 90% HP or more | 5 |
| Time Bracelet | XP +8% each | free |
| Turbo Socks | Move speed +15% each | 5 |
| Wrench | Charge shrines charge 4%N faster and give 7.5%N more | free |

**Rare**

| Item | Effect | Silver |
|---|---|---|
| Unstable Transfusion | Bloodmark on hit, 35%N | free |
| Backpack | Projectiles +1 each | free |
| Beacon | +2 charge shrines per copy on stages generated afterwards; a finished shrine leaves a zone healing 2.5% max HP per tick, radius 8+2N | free |
| Beer | Damage +20% each, max HP -5% each | free |
| Brass Knuckles | Damage +25% each to enemies within 8+2N m | 9 |
| Campfire | After 0.6 s standing still: +1,100 HP regen per minute each | free |
| Coward's cloak | Move speed +5% each; after a hit, a speed burst (up to x2) for 2.5+0.5N s | free |
| Credit Card (Red) | Damage +2.5% per chest opened, each | free |
| Demonic Blade | Crit chance +1% (first copy only); 25%N chance to heal 1 HP on a crit | 9 |
| Demonic Blood | Max HP +0.5 per kill, up to +100 per copy | 9 |
| Echo Shard | 12%N chance of an extra XP shard per kill | 9 |
| Electric Plug | When hit, shocks 6+4(N-1) enemies for 0.8x base damage | free |
| Feathers | Jump height +15% and +1 jump each | free |
| Thunder Mitts | Every 10 s: 3Nx damage in 8 m and a stun | free |
| Moldy Gloves | Every 8.5 s: 1.5Nx damage in 15 m and 10 poison per copy | 9 |
| Golden Shield | Gold when hit: (6 + a fifth of your level, up to +20) x N | free |
| Golden Sneakers | 0.1 gold per metre moved, +50% per extra copy | 9 |
| Idle Juice | Damage +4% per second standing still, up to +100%N | 10 |
| Leeching Crystal | Max HP +50 each, HP regen -50% | 12 |
| Phantom Shroud | Evasion +5% each; after an evade, a speed and attack buff for 3+0.5(N-1) s (max 6) | free |
| Pumpkin | +8N small and +2N big pots on stages generated afterwards; pots give 18%N more | 16 |

**Epic**

| Item | Effect | Silver |
|---|---|---|
| Kevin | 25%N chance per hit dealt to take 1 damage yourself | 14 |
| Beefy Ring | Max HP +10 each; damage +0.2%N per point of max HP | free |
| Bob (Dead) | Every 14 m moved, N ghosts, 1.5x base damage | 12 |
| Bob's Light | Explosion every 45-3N s (min 5), radius 50+10N (max 250) | 16 |
| Credit Card (Green) | Luck +2% per chest opened, each; chest price +10% | free |
| Demonic Soul | Damage +0.1% per kill, up to +100% per copy | 12 |
| Eagle Claw | Knock-up chance hyper(0.08N, 1, 0.5); +66% damage to airborne enemies | 12 |
| Gamer Goggles | Below half HP, up to +100%N crit as HP falls | 12 |
| Gas Mask | Per poisoned enemy: +0.5% armor and overheal, up to +40%N armor and +25%N overheal | 12 |
| Slurp Gloves | Every 9 s: 3.15Nx damage in 10 m, bloodmark, heals 7.5% per enemy hit | free |
| Cursed Grabbies | On hit, chance hyper(0.05N, 0.5, 0.8) of a 4 m blast that can execute; max HP x0.8 per copy, Difficulty +10%N | 14 |
| Grandma's Secret Tonic | Crit chance +2% each; 50% of crits splash half damage in 3+N m (max 8) | 12 |
| Mirror | Reflects a hit for x(1+0.25N) and gives 0.5 s of invulnerability, every 8-N s (min 4) | free |
| Quin's Mask | Thorns +20 each; Thorns damage has a 50% chance to splash | 12 |
| Scarf | Damage +50% each while airborne | free |
| Shattered Knowledge | XP pickups hit enemies for Nx base damage and fly faster | 12 |
| Slutty Cannon | Rocket on hit, chance hyper(0.2N, 1, 0.5), at most 60% | 12 |
| Spiky Shield | Armor +10% each; Thorns +200N x raw armor | free |
| Toxic Barrel | When hit, 5N poison within 7+N m | 12 |
| Turbo Skates | Attack speed grows with move speed, up to +40%N | 12 |

**Legendary**

| Item | Effect | Silver |
|---|---|---|
| Anvil | Each weapon upgrade raises 1 more stat. Limit 1 | 21 |
| Bloody Cleaver | 50% bloodmark on hit; lifesteal procs also apply N bloodmark | 26 |
| Big Bonk | 2% +1.5% per extra copy for a 20x hit (+10x per extra copy), radius 6+N (max 10) | free |
| Chonkplate | Overheal +75% and lifesteal +20% each | 18 |
| Dragonfire | Dragon fire on hit, chance hyper(0.15N, 1, 0.5) | 18 |
| Energy Core | 5+2N orbs every 4 s, 2x base damage +8 | 19 |
| Giant Fork | Crit chance +15% each; 14%N of crits deal x4 more | free |
| Power Gloves | On hit, chance hyper(0.08N, 1, 0.5): 1.25Nx damage in 10+5N m; pause 3.2-0.2N s, kept within 0.2 to 1.5 | free |
| Golden Ring | Not in the item pool: see SYS-51. Effect not found | free |
| Holy Book | Max HP +100, regen +50, overheal +25% each; heals send out damaging pulses | 18 |
| Ice Cube | On hit, chance hyper(0.2N, 1, 0.5): 0.4Nx ice damage, may freeze, hyper(0.4N, 1, 0.6) | free |
| Joe's Dagger | 1% execute on hit; damage +1%N per execute. Limit 10 | 24 |
| Lightning Orb | Lightning on hit, chance hyper(0.25N, 0.9, 0.6) | 18 |
| Overpowered Lamp | On-hit items trigger N extra times per hit. Limit 2 | free |
| Pot (stainless steel) | Raises the weapon level cap: +10, then 1 less per extra copy, never under +2 | 37 |
| Snek | 400%N poison on hit (4 stacks per copy); 5%N burst | 35 |
| Soul Harvester | 2 souls per kill, each 1.75Nx base damage -9 | 23 |
| Speed Boi | Below half HP: slows time to 0.3 for 8+2N s (max 15) and doubles damage; 10 s cooldown after | 18 |
| Spicy Meatball | 25% of hits explode for 65% damage in 3+N m (max 8) | free |
| Sucky Magnet | Pulls pickups within 100+50N m every 15/N s | 18 |
| Wizard's Hat | Raises the tome level cap the same way as the Pot | 38 |
| Za Warudo | On death: used up, full HP, 15 s time freeze. Limit 25 pickups per run | free |

## Quest logic worth knowing

- SYS-57: Conditions read from the quest tracker that the in-game text may not make clear. **code** [AchievementTracker]

| Quest | What the code checks |
|---|---|
| Sucky Magnet (`a_suckyMagnet`) | Every charge shrine on the map charged |
| Chaos Tome (`a_chaosTome`) | On stage 3, charge shrines finished with no interruption |
| Holy Book (`a_holyBook`) | A stage boss beaten with no damage taken in the whole run |
| Hero Sword (`a_heroSword`) | A stage boss beaten with no items, no powerups and no shrines charged |
| Speed Boi (`a_speedBoi`) | Enough boss curses at once |
| Gamer Goggles (`a_gamerGoggles`) | A stage boss beaten at low HP |
| Aura (`a_aura`) | 2 minutes in a row without damage |
| Desert (`a_desert`) | Reach Forest stage 2 as CL4NK |
| Pot (`a_potSteel`) | Open every chest and pot in the first crypt |
| Medieval hat (`a_hatMedieval`) | Forest final boss as Sir Oofie, holding Hero Sword, Corrupted Sword and Scythe with his Sword |
| Cheese hat (`a_hatCheese`) | Final boss as Amog with 8 Moldy Cheese and 1 Snek |

- Challenge list with map, tier and conditions: `challenges.json`. Hyper gives x2 XP and gold but x4 scaling; Turbo cuts chest prices by 96% but has x5 scaling. Hard, Harder and Hardest raise enemy HP, damage and speed by 1.25x, 1.5x and 2x. **data** [ChallengeModifierStats]

## Possible exploits

- None of the systems above is a bug. Two need a judgement before they are routed: staying in the Final Swarm for its Silver bonus, and the crypt resetting the timers. Both look intended: the first has its own on-screen counter, the second is written into the crypt's entry code.

## Open

- **Final Swarm Silver**: the x8 and 4 minutes are code defaults. The on-screen object holding the real values wasn't decoded.
- **Golden Ring**: no effect class was found under that name. What it does is unconfirmed.
- **Shrine held back for new saves**: the kind wasn't identified.
- **Pot and Wizard's Hat**: how the +10, +9 and so on add up over many copies should be checked in play.
- **Chest price above 40**: the last two terms count from 30, not from 40 and 50, in the listing. This makes a jump in price there. Not checked in play.
- **Microwave rarity odds**: its own weights weren't read.
- **Bush and Megachad passives**: which number is the interval and which the radius is likely, not certain.
- **Scripted first chests**: the count may be read before or after the chest is added, which would shift the order by one.
- **Hidden settings**: the listing has settings hidden from the menu that make the tools free or unlock everything (`BetterSetting`). They are developer cheats, so the guide should not use them.
- **Rounding**: the game's rounding of halves wasn't confirmed, so single prices may be 1 Silver off.
