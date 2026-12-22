# Cake's prehistoric mod pack: bosses, enemies, items

Read 2026-12-21 from the owner's download (mod.io file dated 2026-12-03), against Core Keeper 1.3.1.3. **Nothing here has been seen in the game.** The mod was read, never run.

**Reference key**

- **S/** = `source-notes/raw/cakes-pack/Scripts/Runtime/`
- **B:Name** = settings asset or prefab `Name` in the mod's bundle, decoded to `source-notes/data/cakes-pack.json`. Bundle values replace the defaults written in the scripts, so B wins where they differ.
- **DLL** = the installed game's own code, read with `source-notes/tools/il-cecil.ps1` and `il-search-dll.ps1`.
- **(Inf)** = this author's inference.

## The three findings that matter most

1. **Hard barely touches this mod.** Normal bosses get x1.5 health and x2 damage; these three bosses don't get the health, and most of their attacks don't get the damage. See the next section.
2. **Two items and two repeat summons can't be got in survival:** Whistle of Mog, Obsidian Repear, and both bosses' Summoning Snacks. Alviols is therefore one kill per world.
3. **Use the Windows build under Proton.** The pack ships only a Windows bundle, and the loader skips bundles for another platform (section 7).

## How Hard mode applies

The game applies Hard while it converts each creature's data, not when a hit lands.

| Rule | Evidence |
|---|---|
| Health x1.5 is applied only to enemies whose health is worked out from a level | DLL `HealthAuthoring.ComputeMaxHealth`: the x1.5 sits inside the branch that needs `dontCalculateHealthFromLevel = 0` and an area level |
| All three bosses, the Prince's halves, Shroom Neck, Blue Tulip Ent, Stone Knight and Will-o-Wisp have fixed health | B prefabs: `dontCalculateHealthFromLevel = 1` |
| Damage x2 is applied to the native attack types (slime jump, jump, melee, ranged, mortar) at conversion | DLL `SlimeBossJumpStateConverter`, `JumpAttackStateConverter`, `RangeAttackStateConverter`, `MeleeAttackStateConverter` |
| The mod's own attacks pass their numbers straight to the hit code, which has no difficulty check | S/Alviols/AlviolsCombatSystem.cs, S/Mamaroc/MamarocChargeSystem.cs, S/StoneKnight/StoneKnightCombatSystem.cs; DLL `AttackPlayerSystem.RegisterPlayerHit` uses the world info only for faction checks |
| Shroom Neck uses native attacks, but the mod overwrites the converted damage | S/PrehistoricPackMod.cs, lines 455-535 |

**What does scale on Hard:** the Frozen Prince's jump (and his halves'), the Frozen royals' health and jump, and the Lava Golems' health and bolts. Everything else keeps the numbers below. Confidence: high from the code, untested in play.

**Boss loot x1.5** on Hard is a native drop-system rule (DLL `DropLootSystem.OnUpdate`). Whether it raises these bosses' fixed drops, such as the 10 potions, was not traced.

All damage figures are before armour.

## 1. Bosses

| | Frozen Prince | Alviols the Sealed Beast | Mamaroc (also spelled Magamroc) |
|---|---|---|---|
| Code name | ArcticOoze | Alviols | Mamaroc |
| Where | Any slime boss rune | One arena in the Forgotten Ruins, about 450 tiles out | Roams the Molten Quarry |
| How | Place a Frozen crown on the rune | Walk in; he is already there | Be in the quarry; no item |
| Repeats | Yes, one crown each | No, in survival | Yes, after 2 hours |
| Health, Normal and Hard | 31,188, then two halves of 15,594 | 52,000 | 100,111 |
| Damage to deal in all | about 46,800 | 52,000 | 100,111 |
| Suggested place on the route (Inf) | After Azeos, once a crown drops | After Azeos, before Omoroth | After Ra-Akar and Igneous |

### Frozen Prince

**Summon**

- Put the **Frozen crown** on the summoning rune of Glurch, Ivy, Morpha, Igneous or King Slime. The game refuses it while that rune's own optional boss is alive nearby. (S/ArcticOoze/ArcticOozeSummoning.cs)
- The crown has **no recipe**. Every ordinary slime killed has a separate **0.2%** chance to drop one: orange, red, poison, slippery, royal and lava slimes, plus Frozen royals. (S/ArcticOoze/FrozenCrownLoot.cs; B:ArcticOozeSettings `crownDropChance`)
- By arithmetic, half of players have one after about 350 slimes and nine in ten after about 1,150. There is no guaranteed drop.
- He has no natural spawn and no biome of his own. The arena is whichever rune you use.

**Phases**

- At 50% health he splits once into two smaller Princes. Each has 15,594 health and three-quarters of the size. Only the last one killed leaves the chest. (S/ArcticOoze/FrozenPrinceSplit.cs; B:FrozenPrinceHalfEntity)
- He enrages at 30% health: shorter windups and faster jumps. (S/ArcticOoze; B:ArcticOozeEntity)
- He heals 15% every 5 seconds out of combat and can't be pushed back. (B:ArcticOozeEntity)

**Attacks** (B:ArcticOozeSettings, B:ArcticOozeEntity; S/ArcticOoze/ArcticOozeCombat.cs, FrozenIcicleRain.cs)

| Attack | Timing | Normal | Hard |
|---|---|---|---|
| Jump | 0.65 s windup, 0.4 s in the air. Enraged: 0.43 and 0.2 | 152-183 | about 304-366 |
| Icicles, 2-5 on every landing | 1.1 s warning, 0.55 s fall; radius 4, within 7 tiles of you | 250-320, 2 s stun | same |
| Snowballs, 3-8 on every landing | Random directions | about 49 | same |

- A snowball slows by 20% for 10 s, and has a 20% chance to stun for 1 s.
- **Frozen royals** appear as he loses health, up to 12 nearby. Health 610 (Hard about 865). Jump 102 (Hard about 204), then one aimed snowball. (B:FrozenRoyalEntity; S/ArcticOoze/FrozenRoyalRuntime.cs, FrozenRoyalCombat.cs)

**Drops, all guaranteed** (B:FrozenPrinceHalfEntity; S/ArcticOoze/ArcticOozeRewardSystem.cs): Wand of Frosting, Ice Hammer, Lost Crown, Ring of the tall Stranger, 1 Snorrt Seed, 10 Healing Potions. A Snowball cannon is named in the files but switched off.

**When (Inf):** his health is close to King Slime's and Azeos', but on Hard one jump hits for over 300 and an icicle can stun you under the next. Level 9-10 gear or better. Don't farm slimes for the crown; summon him when it turns up. Glurch's rune is the easiest to reach.

### Alviols the Sealed Beast

**Find him**

- One arena per world, 65 by 65 tiles: a stone disc with a few built walls and Alviols in the middle. The scene holds nothing else: no rune and no chest. (B:AlviolsArenaScene)
- The game places it in the Forgotten Ruins, aiming for 450 tiles from the Core. The direction is random. (S/Alviols/AlviolsArenaGeneration.cs; B:AlviolsArenaSettings)
- **Repeat:** the code supports "Alviols' Summoning Snack", placed on open ground. No recipe, drop or shop was found for it; it's only added to the Creative menu. (S/Alviols/AlviolsCreativeUI.cs; B:AlviolsSnackEntity)

**Fight**

- 52,000 health, no healing, no phases. He notices you at 22 tiles and gives up 32 tiles from home. (B:AlviolsSettings, B:AlviolsEntity)
- He can be stunned, and a stun cancels his attack. (S/Alviols/AlviolsCombatSystem.cs)
- He pauses 0.6 s after every attack.

| Attack | Windup | Damage | Reach | Cooldown |
|---|---|---|---|---|
| Lightning, 3-5 shots | 0.54 s, then one every 0.95 s, each re-aimed | 142 each | 36 tiles | 7 s |
| Horn charge | 0.5 s | 250, 1.5 s stun | 18 tiles; only if you are over 4.5 tiles away | 9 s |
| Claw | hits at 0.44 s | 165 | 4.5 tiles, 110° in front | 2 s |
| Leap | 0.65 s, then 0.9 s in the air | 200 | lands up to 14 tiles away, radius 3.5 | 12 s |
| Tail | hits at 0.41 s | 65, and healing cut by 75% for 15 s | 10.5 tiles, 160° behind him | 4 s |

Source for the table: B:AlviolsSettings and S/Alviols/AlviolsCombatSystem.cs. Claw and leap break walls, so building cover doesn't last.

**Drops, all guaranteed** (S/Alviols/AlviolsRewards.cs; B:AlviolsEntity): the helm, cloak and shin guards of the sealed beast, Alviols Collar, Ring of the thunder ram, Alviols Tail.

**When (Inf):** his health isn't raised on Hard, so he sits between Azeos (about 47,700 there) and Ivy (about 58,700). His hits of 142-250 aren't doubled either. Good after Azeos with scarlet-level gear. The reward is level 15, well ahead of that point, which makes him the best early detour in the pack. Stay off his tail side when low on health.

### Mamaroc

**Find it**

- The mod looks for a spot every 8 seconds while you're in the **Molten Quarry** and none is alive. It appears 26-44 tiles from you on clear ground. (S/Mamaroc/MamarocRoaming.cs; B:MamarocSettings `naturalRoaming`)
- After a kill it returns after **2 hours of play in that world**. The clock is kept in the mod's own config file, not in the save. (S/Mamaroc/MamarocRoaming.cs)
- Its Summoning Snack is Creative-only as well. (S/Alviols/AlviolsCreativeUI.cs)
- **Warning:** it can turn up while you mine or fight Igneous in the quarry.

**Fight**

- 100,111 health. It heals 50% every 5 s once out of combat for 5 s, so don't run far. (B:MamarocEntity)
- Immune to burning, charm and knockback. Stuns work and cancel its attack. (B:MamarocSettings; S/Mamaroc/MamarocChargeSystem.cs)

| Attack | Windup | Damage | Burn | Details |
|---|---|---|---|---|
| Roar: 4-10 meteors | 0.66 s; each meteor warns for 1.1 s and falls for 0.5 s | 300-475 | 100 | First at 5 s, then every 120 s. Radius 4. Each impact spawns a Lava Golem, up to 6 alive |
| Crystal fireball | 0.75 s | 257-277 | 45 | Every 4-5 s. Half the time a second follows 1 s later. Leaves flames |
| Horn charge | 0.84 s | 250, 1.5 s stun | 50 | 18 tiles, leaves a fire trail. 9 s cooldown |
| Small stomp | 0.58 s | 222-266 | 35 | Within 3 tiles; radius 1.5. 6 s cooldown |
| Its three shockwaves | with the stomp | 188-222 | 30 | Fanned 30° apart |
| Big stomp | 0.84 s | 350-450 | 75 | Radius 4 in front, plus 2-3 meteors around you. 8 s cooldown |

Every burn lasts 8.4 s. Sources: B:MamarocSettings; S/Mamaroc/MamarocChargeSystem.cs, MamarocMeteorRain.cs, MamarocCrystalAttack.cs, MamarocMiniStomp.cs. None of these are doubled on Hard.

- **After a big stomp, stand still:** the extra meteors land in a ring around your position, not on it. (S/Mamaroc/MamarocMeteorRain.cs)
- **Lava Golems:** 2,452 health (Hard about 3,678), three bolts of 205 (Hard about 410) every 2 s, a fire trail lasting 30 s, no loot. (B:MamarocLavaGolemEntity; S/Mamaroc/MamarocLavaGolems.cs, MamarocGolemFire.cs)

**Drops** (S/Mamaroc/MamarocRewards.cs; S/MagamrocPet/MagamrocJuniorRewards.cs)

| Item | Chance |
|---|---|
| Heart of Magamroc | guaranteed |
| Ancient Seed | 22% |
| Magamroc egg | 22%, rolled separately |

**When (Inf):** after Ra-Akar and Igneous, with burn resistance or burn immunity. Igneous has about 241,000 health on Hard, so this is the shorter fight, but a big stomp plus burn can kill outright. The Heart gives 125 permanent health, so fight it before the hydras. For the egg, plan on several 2-hour waits: 5 kills give about a 71% chance.

## 2. Enemies

Each one is checked on a timer near the player. "Most" counts the whole world, including unloaded areas, so killing old ones frees room. All damage is the same on Hard.

| Enemy | Health | Where | Check | Most | Attacks |
|---|---|---|---|---|---|
| Shroom Neck | 2,050 | Undergrounds, fungal soil, 16-32 tiles from you | 21.9% every 80 s | 8 | Stomp 163 every 3 s, breaks walls; spit 150 at 4-13 tiles every 8 s; spawns Shroomans |
| Blue Tulip Ent | 750 | Fungal soil in any biome, 12-28 tiles | 17% every 100 s | 12 | Hidden until you're within 5 tiles, then a vine whip of 95 |
| Stone Knight | 3,500 | Fungal soil in any biome, 12-28 tiles | 21.1% every 165 s | 1 | Sword 180, two eye orbs of 105, ripples of 25 that slow by 50% for 10 s |
| Will-o-Wisp | 895 | Forgotten Ruins, stone ground, 36-52 tiles | 25% every 60 s | 12, 3 nearby | Homing shot of 135 every 2 s at up to 18 tiles; keeps its distance |
| Scale wing (tame) | 180 | Azeos' Wilderness, open ground, 24-40 tiles | 20% every 60 s | 12, 3 nearby | None |

Sources: B:ShroomNeckSettings, BlueTulipEntSettings, StoneKnightSettings, WillOWispSettings, ScaleWingSettings; the matching `*SpawnSystem.cs` and `*CombatSystem.cs` in S/.

**Danger for a new character (Inf):** a Stone Knight or Shroom Neck can appear on fungal soil in the first hour, with hits of 163-180 against roughly 100 health. Leave fungal ground if a large creature shows up.

**Drops** (chance per kill; B:ShroomNeckLootTable, BlueTulipEntLootTable, StoneKnightLootTable, WillOWispLootTable)

| Enemy | Drops |
|---|---|
| Shroom Neck | Mushroom 3-6 83%; Pact of Power Potion 1-2 52%; giant mushroom 1-3 25%; Wand of Shrooman buddies 12.9%; Shrooman Cap 10%; Septum Ring 10% |
| Blue Tulip Ent | Glow Tulip 3-6 83%; Wood 1-3 35%; Blue tulip Syrup 1-2 22%; Glow Tulip Whip, Cap, Garbs and Pants 5% each; Ancient Gemstone 2.5% |
| Stone Knight | Copper Ore 2-5 75%; Tin Ore 1-4 55%; Iron Ore 1-3 45%; Gold Ore 1-2 35%; Gem Crab 12.5%; Ancient Stone Helm, Plate, Garbs and Stone Knight Sword 3.5% each |
| Will-o-Wisp | Wand of Will-o-Wisp 4.2%; Golden Chocolate 1% |

**Added to vanilla enemies:** Caveling Skirmisher, Throwing Spear 2.89% (S/ThrowingSpear/SkirmisherSpearLoot.cs). Lava slime, Molten Furry 1% (S/MoltenBow/LavaSlimeBowLoot.cs).

## 3. Items

**No item in the pack is crafted at a station.** The only station the mod touches is the Egg Incubator. The material lists in the files are for repair and salvage. (S/MagamrocPet/MagamrocEggRuntime.cs; B item prefabs) Items scale when upgraded.

### Weapons

| Weapon | Level | Damage | Rate | Extras | Source |
|---|---|---|---|---|---|
| Wand of Shrooman buddies | 8 (the prefab says 5) | Melee minion, 71-93 a hit, about 1 a second | - | Native summoning controls and mana reserve | Shroom Neck 12.9% |
| Glow Tulip Whip | 5 | 51-86 melee | 3/s | Adds 20% of your current barrier as melee damage | Ent 5% |
| Ice Hammer | 8 | 67-82 melee, 198 mining | 1.45/s | 15% crit damage, 10% slower walking. Hold for 2.14 s to throw 1-5 snowballs | Frozen Prince |
| Throwing Spear | 9 | 145-167 ranged | 1.68/s | 15% crit damage | Skirmisher 2.89% |
| Wand of Will-o-Wisp | 9 | 178-222 magic, 15 mana | 1.2/s | Homing; 35% chance of a second shot | Wisp 4.2% |
| Stone Knight Sword | 10 | 215-255 melee | 1/s | 30% knockback, 8 armour | Stone Knight 3.5% |
| Wand of Frosting | 11 | 1-600 magic, 14 mana | 2.1/s | Crits return 10 mana; 15% chance to slow; kills drop snowballs | Frozen Prince |
| Alviols Tail | 15 | 69-125 melee | 3.5/s | 18% crit, 36% poison, longer reach | Alviols |
| Molten Furry (bow) | 15 | 171-198 ranged | 1.68/s | 35 burn | Lava slime 1% |
| Obsidian Repear | 15 | 257-325 melee | 2.7/s | 25% crit damage, 30% against burning, 5 life a hit | **None in survival** |
| Whistle of Mog | 10 | 2,500-4,500 magic, 100 mana | 15 s cooldown | Radius 3.2, 5,000 mining | **None in survival** |

Sources: the matching settings asset in B. For the last two, every mention in S/ is the Creative menu, a console command or the item's own behaviour (S/Alviols/AlviolsCreativeUI.cs; S/PrehistoricCommands.cs).

### Armour and accessories

| Piece | Level | Effects |
|---|---|---|
| Glow Tulip Cap | 4 | 12 health, 15 barrier, 2% magic damage, 2% melee speed |
| Glow Tulip Garbs | 4 | 15 health, 21 barrier, 1.2 mana a second, 1% melee speed |
| Glow Tulip Pants | 4 | 13 health, 17 barrier, 12 mana, 0.5 mana a second |
| **Glow Tulip set, 3 pieces** | | **25% magic damage**, 10 barrier |
| Ancient Stone Helm | 12 | 34 health, 25 armour, 4% damage, 5% slower, 10% melee knockback |
| Ancient Stone Plate | 12 | 45 health, 40 armour, 8% damage, 5% slower, 20% knockback |
| Ancient Stone Garbs | 12 | 40 health, 30 armour, 5% damage, 5% slower, 14% knockback |
| **Ancient Stone set, 3 pieces** | | **125 health**, 15% knockback |
| Helm of the sealed beast | 15 | 55 health, 18 armour, 12% melee damage, 6% melee speed |
| Cloak of the sealed beast | 15 | 85 health, 27 armour, **1 minion**, 8% melee damage, 14% melee speed, 30 thorns |
| Shin guards of the Sealed beast | 15 | 59 health, 22 armour, 13% speed, 8% dodge, 5% physical melee damage |
| Alviols Collar (necklace) | 15 | 22 health, 4% crit, 6% health from the pet |
| Ring of the thunder ram | 15 | 12% stronger pet bonuses, 6% pet attack speed |
| **Sealed beast set** | | 2: 5% minion attack speed, 0.5 health a second. 3: 30 thorns, 15 armour. 5: three orbs of 85 damage at up to 20 tiles, recharging in 3 s |
| Lost Crown (helm) | 11 | 38 health, 18 armour, 8% melee and ranged speed, 6% speed, orange glow |
| Ring of the tall Stranger | 15 | 48 health, 20% stronger health regeneration, 18 burn, 17% damage to burning targets, 15% explosives, 10% ranged speed, **35% slower walking** |

Sources: B:GlowTulipArmorSettings, AncientStoneSettings, SealedBeastSettings, LostCrownSettings, TallStrangerRingSettings; S/Equipment/SealedBeastRuntime.cs. The exact unit of the Collar's and ring's pet effects was not checked against the tooltip.

### Consumables and plants

| Item | Source | Effect |
|---|---|---|
| **Heart of Magamroc** | Mamaroc, always | **125 permanent health and 7 melee burn, once per character** (S/HeartOfMagamroc.cs) |
| Blue tulip Syrup | Ent 22% | 15% magic barrier and a blue glow for 60 s (S/BlueTulipSyrup.cs) |
| Snorrt | Seed from the Frozen Prince; 120 s a growth stage | Raw: 7 food, 4.1 health a second for 20 s. Cooked: 15 food, 10% crit for 600 s. **Both slow you by 8%** for the same time (B:SnorrtEntity) |
| Ancient Fruit | Ancient Seed, Mamaroc 22%; 120 s a stage | Raw: 12 food, 5.1 health a second for 20 s. Cooked, "Primal Bounty": 25 food and, for 300 s, 5% each of speed, crit, melee speed, ranged speed, armour, magic damage and minion attack speed (B:AncientFruitEntity; S/AncientFruit/PrimalBounty.cs) |

The mod adds its own soup and stew results for these two crops. The 100-recipe goal should say whether they count (owner decision).

### Pet: Magamroc Junior

- Magamroc egg (22%, Mamaroc), Egg Incubator for 30 minutes, then use the cracked egg. (S/MagamrocPet/MagamrocEggRuntime.cs)
- Ranged pet: three shockwaves of 122 base damage a volley. (B:MagamrocJuniorEntity)
- Talents come from a pool of eight (S/MagamrocPet/MagamrocJuniorTalents.cs):

| Talent | Per pick |
|---|---|
| World Furnace | Pet: 3 orange glow, 10% crit damage, 15 burn, 5% ranged speed. **You: 12% speed, 10 burn, 25 armour** |
| Smoldering Fury | Pet: 55 burn, 10% boss damage |
| Trike Power | You: 2 armour, 2% melee speed, 2% crit |
| Vanilla | Boss damage, burn-consume chance, ranged speed, crit, ranged damage |

### Mount: Scale wing

- Tame cattle of Azeos' Wilderness. Feeding, breeding and eggs work like Dodos. A chick grows after 8 meals. (B:ScaleWingEntity, ScaleWingChickEntity)
- A **saddle** turns an adult into a flying mount that crosses pits, water and lava. You can only dismount beside solid ground. (S/ScaleWing/ScaleWingRuntime.cs, ScaleWingFlightSystem.cs)
- The mod's own log text says flight still needs checking in play. (S/ScaleWing/ScaleWingRuntime.cs, `Audit`)
- Useful for the Sunken Sea and the quarry if it works (Inf).

## 4. Better than a pick in build-plans.md?

Compared on listed stats with vanilla values from `source-notes/data/items.json`. All verdicts are (Inf). MiniBalance may move either side.

| Build | Stage | Swap in | Instead of | Why |
|---|---|---|---|---|
| Every build | From the Molten Quarry | **Heart of Magamroc** | - | 125 permanent health |
| Summoner | Glurch to Malugaz | **Wand of Shrooman buddies** | Tome of the Dark or Breach | Level 8 minions in the first biome. One wand reserves the off-hand; compare its tooltip with Tome of Ashes |
| Summoner | Omoroth to Passage, when hits are the problem | Cloak and helm of the sealed beast | Chieftain Tunic and Witch Doctor Hat | Real armour and still 1 minion on the cloak, but **fewer minions in total** |
| Summoner | Final | No change | - | Breaking the Chieftain pair costs more minions than the cloak returns |
| Drill | Malugaz to Azeos | **Ancient Stone set** | Iron or Scarlet set | 95 armour, 244 health with the set. Luck: 3.5% a piece from one rare knight |
| Drill | Omoroth to Core Commander | **Sealed beast helm, cloak, shin guards** | Octarine or Galaxite set | 199 health, 82 armour with the set, 25% melee damage. Guaranteed from Alviols |
| Drill | Final | No change | - | Core Commander and Solarite pieces are higher level |
| Drill | Any | Not the Stone Knight Sword, Alviols Tail or Ice Hammer | Scarlet Sword | About 235, 340 and 110 a second against about 410 |
| Magic | Glurch and Ghorm | **Glow Tulip set** | Apprentice set | 63 barrier against 44, 25% magic damage and 1.7 mana a second |
| Magic | Malugaz to Azeos | **Wand of Will-o-Wisp** | Fireball Staff | 200 average, homing, 35% double shot |
| Magic | Omoroth and Ra-Akar | Wand of Frosting, if a crown dropped | Sun Caller | About 630 a second on paper against 330, but about 29 mana a second |
| Magic | Malugaz | Keep the Soaring set | - | More barrier than Glow Tulip, though the 25% magic damage is worth testing |

Keep list along the route: Glow Tulip pieces, Wisp wand, sealed beast set, any Magamroc egg or Ancient Seed.

## 5. World generation and removing the mod

- **Alviols' arena is a content bundle.** It switches on by itself for new worlds, and an existing world can turn it on in its content settings. (B:AlviolsArenaContent: `automaticallyAddedToNewWorlds`, `canBeActivatedByPlayer`; S/Alviols/AlviolsArenaGeneration.cs)
- **Plan: install before creating the world.** In an old world it presumably needs Ruins ground that hasn't been generated yet (Inf).
- The other two bosses, all enemies and the Scale wing need no new ground. They spawn from code around the player.
- **Mamaroc's timer** is in a separate file named after the world, so a save copied without it loses only the wait. (S/Mamaroc/MamarocRoaming.cs)
- **Removing the mod:** objects from a missing mod are deleted for good when the world loads, with a warning since 1.3.1.2 (device-compat.md). That means its gear, pet, mount, seeds and an unbeaten Alviols. The mod also declares that it can't be unloaded during a session. (S/PrehistoricPackMod.cs `CanBeUnloaded`)
- Whether the Heart's permanent health survives removal is unknown.

## 6. Commands and Creative entries to avoid

- **The mod switches the game's console on** by itself. (S/PrehistoricPackMod.cs line 41, `Manager.enableConsole = true`) Having it on doesn't block achievements.
- Achievements stop once a **native** console command has been used in the session. (DLL `AchievementsManager.TriggerAchievement`; `ConsoleCommands.CanUseConsoleCommands` sends the marker)
- The mod's own commands don't call that check, so they probably don't set the marker (Inf). They still hand out gear and bosses, so the rule stays: **never open the console on the guide's character.**
- All of them start with `prehistoric.` (S/PrehistoricCommands.cs):
  - **Gives items:** givemoltenbow, givespear, givemog, giveicehammer, givefrostingwand, givewispwand, givetuliparmor, givetail, givewhip, givereaper, givestonesword, givesyrup, givebeastset, givewand
  - **Spawns or builds:** testalviolsarena (**overwrites terrain**), testalviols, testmamaroc, spawnscalewing, spawnwisp, testwisp, spawnstoneknight, teststoneknight, spawntulipent, testtulipent, spawnshroomneck, testshroomneck
  - **Status only:** alviolsarenastatus, alviolsstatus, mamarocstatus, scalewingstatus, wispstatus, knightstatus, entstatus, icehammerstatus, lootstatus, status
- Bosses, snacks and gear are also added to the Creative menu. (S/Alviols/AlviolsCreativeUI.cs)

## 7. Native Linux

**Verdict: use Proton.**

| Evidence | Confidence |
|---|---|
| The pack holds one bundle, `CakesPrehistoricPack_Windows.assetbundle` (`ModManifest.json`) | Certain |
| The installed Windows game's loader reads the word after the underscore, compares it with a fixed "Windows", and otherwise logs "wrong platform" and skips the file (DLL `PugMod.Loader.LoadBundle`) | Certain |
| The Linux build compares with its own platform name, so it skips this bundle | Likely, about 90%. The word is fixed per build; the Linux build's files weren't available to read |
| The mod's scripts would still start, but with no bosses, items or art, because every asset is in that bundle | Likely |

Under Proton the Windows game runs, so the check passes. This agrees with device-compat.md, which already picks Proton.

**Performance note:** the mod turns off the fast compiled path for about a dozen game systems, including projectiles, player attacks and mortars. (S/PrehistoricPackMod.cs, `BurstDisabler` calls) That could cost frames on the Deck. Untested.

## 8. Unresolved

- Everything above is from files. No fight, spawn, drop or flight has been tested.
- Whether Hard's x1.5 boss loot changes any of these drops.
- Whether an existing world can still get the arena once its Ruins are explored.
- Linux behaviour, as in section 7.
- Whether the bosses count for any achievement. None was seen in the files (Inf: no).
- How often burn damage ticks, so the real cost of 100 burn for 8.4 s.
- The Shrooman wand's level: its settings say 8, the item prefab says 5. The tooltip will settle it.
- How MiniBalance's class-wide rules treat these items.
- Scale wing's Dodo-style products and saddle type: read from the prefab, not tested.
- Whether two mods that patch the same systems (Smart Loot, MiniBalance) clash with this one.
