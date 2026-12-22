# Apostles of Ambition: read from the installed files

Read 2026-12-21 from version 1.1.20 (`ModManifest.json`), Workshop item 3751395692. Nothing here was tested in the game.

**How to read the references**

- `Name.cs` is a file under the mod's `Scripts/` folder. `bundle` is the decoded prefab data (`source-notes/data/mod-apostles.json`, listed by `tools/aoa-items.cjs`).
- `chances` is `tools/aoa-chances.cjs`: the mod's drop entries put through its own injection rule on the vanilla loot tables.
- `sets` is `tools/aoa-sets.cjs`: set multipliers put through the vanilla formula, which reproduces all 82 vanilla set values. Another mod that adds sets can move these numbers by up to about 10%.
- (Inf) marks our inference. Hard = health x1.5 and enemy damage x2, from `difficulty.md` and `data.md`.
- MiniBalance and Smart Loot may shift these numbers. That was not calculated.

## The four facts that shape the route

1. **The mod crowds out Core Commander's own gear.** She makes one guaranteed roll. The transceiver takes 95% of it on every kill, and her five vanilla items (Void Gun, Trinity Heart, Core Commander Helm, Brigandine, Greaves) share the last 5%: about 1% each instead of 20%. (`Systems/LootTableInjectionSystem.cs`, `Core/StandaloneDropRegistry.cs`; chances)
2. **Urschleim and S.A.H.A.B.A.R. also drop fewer of their own normal items.** The beacon or log takes half of every normal roll. Their guaranteed roll is untouched. (chances)
3. **Both routes can be finished in one world by one character**, in either order and repeatedly. Oath first is the sensible order. (See "Can both routes be finished?")
4. **The Black Miko set is probably the strongest summoner setup**, because its bonus needs the Puppet Ring, Soul Medallion and Scratched Stone that our plan already wears. (See "Against our builds")

## Start of the content

| Step | What happens | Reference |
|---|---|---|
| 1 | Kill the Core Commander: 95% Broken Military Transceiver, on any kill | `Core/StandaloneDropRegistry.cs`, `Systems/LootTableInjectionSystem.cs` |
| 2 | Use the broken unit as a recipe: + 1 Electricity Generator, 3 Copper Bars, 3 Iron Bars = Military Transceiver | bundle |
| 3 | Place it. It is a crafting station for the first weapons, armour and vinyls | bundle |
| 4 | Get a Chronolith Beacon and an Advanced Extraction Log. The character only has to have **discovered** both; they are not handed in | `Systems/DiscoveryRecipeGateSystem.cs`, bundle |
| 5 | Craft the Improved Transceiver Blueprint (10 Fiber), then the Improved Transceiver: blueprint, Military Transceiver, 10 Scarlet Bars, 6 Copper Bars, 6 Ancient Gemstones | bundle |
| 6 | Put the Improved Transceiver in a closed room with a bed and at least one free tile. The mod checks every 5 seconds and moves the Colonel in | `Systems/ColonelHousingSpawnSystem.cs` |

She does not move in during a manhunt, and cannot be hurt while she is a merchant (`Systems/ColonelHousingSpawnSystem.cs`, bundle).

### Where the two quest items drop

"At least one" covers all rolls of one kill or chest. Reference for every row: `Core/StandaloneDropRegistry.cs` and chances.

| Item | Source | At least one |
|---|---|---|
| Chronolith Beacon | Urschleim | 97% |
| | Nimruza | 24% (the mod lists 33%) |
| | Passage Chest | 7% (listed 10%) |
| | Passage fishing | 0.9% |
| | Amoeba worms, Cicada Nymph | 0.8% |
| | Void larva, void cavelings, robots, Electro-Pest | 0.5% |
| Advanced Extraction Log | S.A.H.A.B.A.R. | 97% |
| | Relucite Chest | 6% (listed 10%) |
| | Passage fishing | 0.9% |

- Urschleim usually dies before anyone needs a beacon. The beacon drops anyway, so **keep it**.
- **Do not sell them** (8,700 and 9,800 coins). A full collection uses 4 beacons (three Tactician pieces, Railman's Rifle) and 4 logs (three Destroyer pieces, Gore Cradle). (bundle)

## The Colonel's shop

Currency is the Imperial Bill (sells for 60 coins). Bills come from **Railmen Tokens**: buy a token with goods, use it, get 10 bills. (bundle)

| One token costs any of | Amount |
|---|---|
| Jar of Ears | 1 |
| Caveling Ears | 5 |
| Gold Bar, Scarlet Bar | 10 |
| Tin Bar, Iron Bar | 20 |
| Marbled Meat (object `Meat`) | 30 |
| Carrock, Bloat Oat, Heart Berry, Sunrice, Lunacorn | 90 |

| Stock | Price | Needs |
|---|---|---|
| Chainsaw | 400 bills | - |
| Belt Knives | 300 bills | - |
| Crimson Fury | 400 bills | - |
| Gateway Portal | 30 Tin, 50 Iron, 5 Gold, 5 Scarlet Bars, 1 Electricity Generator | - |
| Enlisting Paper | Free | - |
| Military Workbench | 150 bills | Imperial Oath |
| Ammo Box | 5 bills | Imperial Oath |
| M.R.L-3 | 1,200 bills | Imperial Oath |
| Hover Bike | 1,000 bills | Imperial Oath |
| Au Revoir-ver | 600 bills | Imperial Oath |

Reference: bundle (`Crafting~` and `AoaDiscoveryRequirement~`). One of everything is 4,055 bills, or 406 tokens: about 8,120 iron bars or 2,030 ears (Inf: arithmetic).

The shop is closed while you have any Patience stack, during a manhunt and during Personal Grudge (`Patches/ColonelTradeApprovalPatch.cs`).

## Oath route

| Step | Condition and value | Reference |
|---|---|---|
| 1 | Take the free Enlisting Paper and use it: Imperial Oath | `Systems/BuffUseSystem.cs`, bundle |
| 2 | Oath-only stock opens; troops stay friendly even if hit | `Core/ImperialOath.cs`, `Systems/RailmenAggroSystem.cs` |
| 3 | Buy the Military Workbench, then the Hover Bike, M.R.L-3 and Au Revoir-ver | bundle |

- **What ends it:** dying, being hunted, or Personal Grudge after beating the Colonel. There is no practical timer. (`Core/ImperialOath.cs`)
- **What it locks out:** nothing. Take another free paper to swear again. (bundle)
- **Imperial Approval** is separate. Each trade adds 1, up to 10, and each stack lasts 120 seconds. Activating a Gateway Portal also adds 1. Troops are friendly while you have any. (`Core/ApprovalBuff.cs`, `Patches/ColonelTradeApprovalPatch.cs`)

## Betrayal route

| Step | Condition and value | Reference |
|---|---|---|
| 1 | Craft a Gateway Portal, place it far away, insert a Void Bomb | bundle |
| 2 | After 2.6 s, 2 or 3 waves arrive 50 s apart: 3 Swordsmen, 2 Riflemen, 1 Mining Unit each | bundle (`AoaRailmenPortal~`) |
| 3 | Each soldier brought to 10% health or killed, or Mining Unit killed, adds 1 Patience stack | `Systems/MinerDeathStackSystem.cs`, `Core/PatiencePersistence.cs` |
| 4 | Stacks fade after 180 s each; a new kill refreshes them | same |
| 5 | At **9 stacks** the Colonel leaves home and appears within 3 tiles of you after 1.5 s | `Systems/FinalTestamentSystem.cs` |
| 6a | You win: a Colonel Chest, then Personal Grudge for 600 s: truce, no shop, Oath and Approval removed | same |
| 6b | You die: the manhunt ends, stacks return to 0, no Grudge | same |
| 7 | She moves back into the room afterwards | `Systems/ColonelHousingSpawnSystem.cs` |

- Two waves give at most 12 kills, so one portal can be enough (Inf).
- Nine kills must come close together: a gap of three minutes loses the stacks.
- Being under Oath does not stop the fight. The manhunt removes the Oath. (`Core/ImperialOath.cs`)
- The manhunt survives saving and quitting (`Core/PatiencePersistence.cs`).

## Can both routes be finished in one world by one character?

**Yes, from the code.** No permanent flag was found that closes either route. The Oath can be sworn again, the Colonel returns, and the fight repeats with nine new stacks.

- These states are kept per world and character in the mod's own config, `ApostlesOfAmbition/customprefs.json` and `introdialogs.json`, **not in the world save** (`Core/CloudPrefs.cs`, `Core/IntroPrefs.cs`, `Core/BuffPersistence.cs`). Back them up together with the save (Inf).

## Enemies

All soldiers belong to one neutral group. Hitting one makes the group hostile for 12 seconds, unless you have Approval, Oath or Grudge (`Systems/RailmenAggroSystem.cs`). They heal 50% per 5 s after 5 s out of combat (bundle).

| Enemy | Level | Health normal / Hard | Attacks (normal damage) | Reference |
|---|---|---|---|---|
| Swordsman | 20 | 22,000 / 33,000 | Melee 600. Dash 400 and 1.5 s stun: used at 4-10 tiles, 1 s charge, every 35 s (15 s when enraged). Enrages at 70% health | bundle, `Systems/RailmanDashSystem.cs` |
| Rifleman | 20 | 15,000 / 22,500 | Shot every 6 s at 2-15 tiles, 1.5 s wind-up. Within 2.5 tiles he throws a grenade: radius 2.5, 2 s stun, every 8 s. Enrages at 50% | bundle |
| Mining Unit | 16 | 80,000 / 120,000 | Melee 400. Explodes when hurt (radius 3.5, 10,000 damage to other enemies and objects, not players), at most every 120 s | bundle (`AoaExplodeOnDamage~`) |

- The Swordsman's dash writes its damage directly, so whether Hard doubles it, or armour lowers it, is unknown (`Systems/RailmanDashSystem.cs`).
- At 10% health a soldier stops, charges for 1.5 s and blows apart. No code dealing that blast to players was found.
- **They destroy dropped items.** Swordsmen (2 tiles) and Mining Units (3 tiles) take loose, non-placeable items of Rare rarity or lower and delete them. Collect loot at once. (`Systems/EnemyPlunderSystem.cs`)

### Soldier drops

Reference: bundle (`AoaEnemyLoot~`). Each line is its own roll.

| Enemy | Drops |
|---|---|
| Rifleman | Caveling Ears 2-5 80%; Rifle Parts 50%; Jar of Ears 30%; Lieutenant Shako 10%; Lieutenant Jacket 10%; Ring of Valor 8%; Railmen Pants 5%; Dog Tag 5%; Screen Device, Data Slate, Processor Chip 3% each; figurine 3% |
| Swordsman | Caveling Ears 2-5 80%; Jar of Ears 30%; Gold Ore 3-4 15%; Sergeant Cap 10%; Sergeant Coat 10%; Sergeant's Saber 5%; Railmen Pants 5%; Dog Tag 5%; figurine 3%; Ear Plate, Triangle Trinket, Amber Chunk, Caveling Medal, Sealed Beverage 2% each; Luxurious Handmirror, Golden Caveling Mask 1% each |
| Mining Unit | Mechanical Plates 2-5 40%; each ore 30%: Copper 80-100, Iron 80-120, Gold 50-100, Scarlet, Octarine, Galaxite, Solarite 40-80; Bearing Ring 15%; figurine 3% |

## Boss: Colonel Sonora

| Fact | Value | Reference |
|---|---|---|
| Health | 660,000 normal, **990,000 Hard** | bundle |
| Level | 20 | bundle |
| Phases | Phase 2 at 66%, phase 3 at 33% (cooldowns x0.7) | bundle (`AoaSonoraBoss~`) |
| Pause between special moves | 0.8-1.6 s | same |
| Leash | Beyond 10 tiles she teleports next to you: 0.58 s, every 8 s. Water and pits do not stop her; she lays ground 5 tiles wide | bundle (`AoaEnemyTeleport~`, `AoaGroundFiller~`) |
| Healing | None in combat, full once combat ends | bundle |
| End | At 1% she is downed for 1 s, a scene plays, and she leaves a Colonel Chest | `Systems/SonoraWoundedSystem.cs` |

Damage below is the normal value; Hard doubles enemy damage (Inf for the rockets, grenades and fire).

| Attack | Phase | Timing and size | Answer (Inf) |
|---|---|---|---|
| Two sword hits | 1+ | 650 each, 0.27 s wind-up, radius 1.3 | Stay out of melee, or keep the shield up |
| Rifle shot | 1+ | 1.67 s wind-up, 5-15 tiles | Step aside when she stops |
| Side dashes | 1+ | 2 or 3 hops of 4.5 tiles, every 6-10 s | **Stop attacking**: damage dealt during a dash is undone (`Systems/SonoraDashSystem.cs`) |
| Reinforcements | 1+ | 2 Swordsmen and 2 Riflemen, every 40-60 s, at most 6 alive | Kill the Riflemen first |
| Forward dash | 2+ | 0.35 s charge, 6-18 tiles, every 12-18 s | Move sideways; hold damage |
| Four rockets | 2+ | 750 each, 0.6 s wind-up, every 14-20 s. The first lands on you, the rest 3-8 tiles away | One short step, not a long run |
| Five grenades | 3 | 30-degree fan, 100 on impact, radius 3, then fire 2.5 tiles wide for 6 s at 40 a second; every 16-24 s | Leave the fan, avoid the fire |

Reference: bundle (`AoaSonoraBoss~`) unless named.

- Prepare a wide, flat, enemy-free field away from the base and get the ninth kill there (Inf).
- The authors' web page mentions an easy method. The files do not describe one, so nothing is recorded here.

### Colonel Chest

Reference: bundle (`AoaChestLoot~`). Each line is its own roll.

| Drop | Chance |
|---|---|
| Medal of Valor, Omen Implant, Project Cleanup Blueprint, Field Officer Cap, Field Officer Coat | 40% each |
| Caveling Ears 3-5 | 33% |
| Arbiter's Teleporter | 25% |
| **Yadavar** | **20%, Hard only** |
| Colonel Sonora Figurine | 3% |
| Gold, Scarlet and Iron Bars 5-10 each; Imperial Bills 8-15 | 100% |

On average 5 wins for Yadavar and 4 for the teleporter; 10 wins give 89% and 94% (Inf: arithmetic).

## Weapons

Reference: bundle. Damage is at the item's own level.

| Weapon | Level | Damage and speed | Special | Source |
|---|---|---|---|---|
| 108 Pistol | 6 | 72 ranged, 0.5 s | +20% ranged damage standing still | Hive Mother 8%; larva fishing 2.8%; Big Larva 0.2% |
| Obsidian Greatsword | 16 | 666 melee, 3.33 s | 12% crit, +10% to bosses | Igneous 11%; Lava dungeon chest 8.5%; lava fishing 0.2% |
| Sergeant's Saber | 16 | 315 melee, 0.4 s | Dash strike 8 tiles with 1.5 s stun; +2% crit per kill (10 stacks) | Swordsman 5% |
| Crimson Fury | 16 | 455 melee, 0.5 s | +20% melee speed, 10 life on hit; bleeds you for 40 a second while held | Shop |
| Chainsaw | 16 | 46 melee, 0.17 s | 10% stun, speed while running | Shop |
| Belt Knives | 16 | 133 melee, 0.3 s | Charged throw adds four knives | Shop |
| Yadavar | 17 | 344 melee, 0.4 s | 12% triple damage, 40 bleed, dash strike | Colonel Chest, Hard |
| Railman's Rifle | 18 | 639 ranged, 2 s | 10% crit, +25% crit damage | Transceiver: 1 Beacon, 60 Iron, 80 Pandorium, 50 Mechanical Parts, 3 Ancient Gemstones |
| Railgun | 18 | 466 ranged, 3 s | Pierces and mines walls (2,800) | Use Rifle Parts: 5 Rifle Parts, Railman's Rifle, 2 Generators, 15 Iron |
| M.R.L-3 | 18 | 155 a rocket, 3 s | +40% to bosses, burning, slows you 10% | Shop, Oath |
| Au Revoir-ver | 18 | 320 ranged, 1 s | Bullets bounce; 20% chance to kill a target that has less health than you | Shop, Oath |
| The Prototype | 18 | 111 blast, 5 s, **2 uses** before repair | Poison, burning and bleeding | Use the blueprint: 3 Mechanical Plates, 50 Scarlet, 40 Iron |
| Gore Cradle | 19 | 57 a shot, several shots, 2 s | 12% crit per shot, burning | Transceiver: 1 Log, 60 Iron, 80 Relucite, 60 Mechanical Parts, 15 Ancient Gemstones |

No drill, staff, tome or scepter is added.

## Armour sets

Per-piece chances are "at least one" for one chest or kill (chances). Stats: bundle. Set lines: sets, plus the set's own file in `Items/Armor/`.

| Set, level | Pieces | Set bonus | Source per piece |
|---|---|---|---|
| Juggernaut, 7 | Each +26 health, 17 armour, +3% damage, -15% speed, -10 dodge | 3: **34% less damage taken**, blast when hit | Iron Chest 5.7%; stone fishing 0.2% |
| Maid, 9 | Headband 9% crit; Dress +15% ranged; Loafers +6% ranged speed, 7 dodge; +20 health each | 3: +26% ranged speed, piercing | Ivy 7% |
| Miko, 11 | Mask +16% minion damage; Garments and Geta +1 minion each; each +6% minion crit, +7% to bosses, about -34 health; Garments -16% armour | 3: +10% minion speed, 24% less mana reserved | Mold dungeon chest 7.2%; forest and mold fishing 0.4%; Infected Caveling, Mold Tentacle 0.2% |
| Whisperer, 11 | Horns 90 barrier, +81 mana, +66% mana regeneration while casting, 3% triple damage; Robe +48 health, 2% stun, 3% triple damage | 2: hits slow by 62% and can snare | Azeos 15%; Scarlet Chest 5.7%; forest fishing 0.3% |
| Buccaneer, 13 | Hat 45 barrier, boat speed; Cloak explosives +27; Pants +4% speed | 3: +11% damage; 32% more armour beside water | Morpha 7% |
| Muse, 13 | Helm **-80% own damage**, 30% damage aura; Shirt -20% ranged speed; Pants -20% melee speed | 3: healing and slowing auras. **Needed for hidden songs** | 2.6-3.8% in Sea, City, Desert, Lava, Solarite, Alien, Passage, Cicada and Relucite chests |
| Scourger, 16 | Each -220 health, +30% damage taken, +5% melee | 2: no burning. 3: +90% melee until you are hit, +470% crit damage | Igneous 9%; Lava dungeon chest 6.9%; lava fishing 0.3% |
| Sergeant, 16 | Cap +42 health, 22 armour, +12% melee; Coat +48 health, 22 armour, +14% melee; hits can bleed | 2: 10 life on hit | Swordsman 10% |
| Lieutenant, 16 | Shako +48 health, 23 armour, +28% crit damage; Jacket +10% ranged speed, +20% ranged standing still | 2: +26% to bosses | Rifleman 10% |
| Railmen Pants, 16 | +41 health, 23 armour, +5% damage, +10% speed, longer dash | - | Either soldier 5% |
| Arcane Seer, 17 | Mr. Wagana 1,000 barrier, +50 mana, 13% crit damage, **2 durability**; Robe +60 mana, +10% magic, 5% crit | 2: 42% chance to survive a killing blow | Solarite Chest 4.5% |
| Field Officer, 17 | Cap +30 health, 15 armour, +30% ranged, 8% crit; Coat +40 health, 18 armour, **+30% melee, 18% crit** | 2: no slowdown while charging | Colonel Chest 40% |
| Tactician, 18 | Each **-160 health**. Earpiece 12% crit; Suit +12% ranged, 15% crit damage; Trousers slow enemies 16% | 3: 15% damage aura, shots pierce up to 100 targets | Transceiver, 1 Beacon each |
| Black Miko, 18 | Mask **-3 minions**; Garments 50% chance on hit to kill an enemy that has less health than you; each +16% minion crit, 10% less mana reserved, about -56 health | 6, with Puppet Ring, Soul Medallion, Scratched Stone: **+462% minion damage**, +109% minion speed, +84% minion crit damage | Passage Chest 4.7%; Passage fishing 0.3%; amoeba worms 0.2% |
| Destroyer, 19 | Each +19 health, 27 armour; Receiver +325 explosives | 3: longer dash, damage from running | Transceiver, 1 Log each |
| Dominator Beta, 20 | Headpiece +45 health, healing aura, 12% damage aura; Coat +52 health, healing aura, 80 barrier aura; Pants +48 health, 8% damage aura | 3: drone, **25% less damage taken** within 25 tiles | Military Workbench from the Tactician piece |
| Dominator Alpha, 20 | +164 health and 79 armour together, +28% speed, burn immunity, explosives | 3: drone, **+20% attack speed** within 25 tiles, 25% shorter off-hand cooldown | Military Workbench from the Destroyer piece |

### Recipes for the crafted sets

Reference: bundle.

| Piece | Materials |
|---|---|
| Tactician Combat Earpiece | 1 Beacon, 30 Iron, 60 Pandorium, 20 Mechanical Parts, 2 Ancient Gemstones |
| Tactician Neural Suit | 1 Beacon, 10 Wool, 50 Iron, 50 Pandorium, 30 Mechanical Parts, 20 Cytoplasm |
| Tactician Trousers | 1 Beacon, 50 Iron, 70 Pandorium, 20 Mechanical Parts, 20 Poison Slime, 20 Slippery Slime |
| Destroyer Command Receiver | 1 Log, 60 Iron, 50 Pandorium, 50 Relucite, 30 Mechanical Parts |
| Destroyer Battle Suit | 1 Log, 60 Iron, 70 Pandorium, 50 Relucite, 40 Mechanical Parts |
| Destroyer Exoskeleton | 1 Log, 80 Iron, 50 Pandorium, 35 Mechanical Parts, 20 Slippery Slime |
| Dominator Beta: Headpiece, Coat, Pants | Matching Tactician piece + Scarlet 4, 3, 2 + Iron 2, 2, 4 |
| Dominator Alpha: Headpiece, Torso, Shins | Matching Destroyer piece + Scarlet 6, 8, 7 + Iron 5, 12, 4 |

### Vanity sets (no stats)

Reference: `Items/Armor/`, `Core/StandaloneDropRegistry.cs`, chances.

| Set | Source per piece |
|---|---|
| Rebecca, Lucy, David, Mugiwara | Ivy, Morpha, Igneous, Omoroth: 26% each |
| Wayfarer (three pieces add a small companion light) | Moss destructibles 6% |
| Evening | Valentine present 4% |
| Toy Soldier | Large Christmas present 4% |

## Accessories and tools

Reference: bundle.

| Item | Level | Effect | Source |
|---|---|---|---|
| Dog Tag (necklace) | 15 | 29 armour, healing below half health | Either soldier 5% |
| Medal of Valor (necklace) | 17 | 5% triple damage, 5% less damage taken | Colonel Chest 40% |
| Ring of Valor | 17 | +18% attack speed. With the Medal: +50% parry window | Rifleman 8% |
| Bearing Ring | 18 | +52 mining damage, armour from speed, 35% slower hunger | Mining Unit 15% |
| Omen Implant (off-hand) | 18 | +8% damage, -52 health; its dash parries for 0.2 s (`Systems/DashParrySystem.cs`) | Colonel Chest 40% |
| Ammo Box | 5 | Buff that saves explosives and durability | Shop, Oath |

**Arbiter's Teleporter** (level 18): hold the use button, then pick any activated portal or waypoint on the map. Works 5 s after your last combat. 10 uses, then repair for 5 Tin, 10 Iron, 5 Gold, 5 Mechanical Parts. (bundle, `AoaArbiterTeleporter~`)

**Hover Bike**: speed x1.75; crosses water, pits and low obstacles; rams for 250 every 0.5 s. If you save beside it you are put back on it when loading. (bundle, `Systems/HoverBikeAutoMountSystem.cs`)

### Military Workbench

Reference: bundle, `Systems/AoaDurabilitySystem.cs`. Its buildings lose only a few points per enemy hit.

| Building | Materials |
|---|---|
| Reinforced Metal Wall | 25 stone wall, 25 desert wall, 10 Iron, 5 Tin |
| Reinforced Metal Floor | 5 desert wall, 5 Iron, 2 Tin |
| Railroad Bridge | 1 Galaxite, 10 Iron, 2 Tin |
| Prison Bars | 8 Iron, 8 Tin |
| Armored Electrical Door | 8 Iron, 3 Tin, 3 Mechanical Parts |

It also makes both Dominator sets.

## Hidden songs

Needs the **full Muse set** and any playable instrument. Allies and enemies within 25 tiles are affected; an effect can be stacked twice. (`Patches/BardSongDetection.cs`, `Systems/ServerSongSystem.cs`; notes from `Core/BardSong.cs`)

Only the note name counts, not the octave.

| Song | Notes | Effect | Lasts / rests |
|---|---|---|---|
| Armor | B D A B D A | +50 armour | 30 s / 15 s |
| Battle | E A B C D E | All-damage value 15 | 180 / 120 |
| Grand Battle | F C G A G D A B D D G A F# | All-damage value 30 | 180 / 120 |
| Shield | E G E D C E | 100 barrier | 180 / 120 |
| Grand Shield | A E A B E A B A E E D C B G | 300 barrier | 180 / 120 |
| Charming | A C E A F C F A B D F A E D E G# | Your hits charm (100% chance) | 18 s / 30 s |
| Healing | C G C G F C G F | 25 health a second, 3 s | - / 7 |
| Supreme Healing | E F G C D E G C D | 50 a second, 3 s | - / 8 |
| Grand Healing | G D E D E E G A G A A B A B G E | 100 a second, 3 s | - / 8 |
| Grand Paralyze | G G A F# A E B A G E D | Slowing aura of 90% around you | 30 s / 50 s |
| Grand Attack | C C G A D A G | 500 damage over 2 s | - / 6 |
| High Attack | G B B F# B A E B A G E D D G | 2,000 over 2 s | - / 8 |
| Grand Finisher | G A D A E B A G E D C A D A G G | 2,800 over 2 s | - / 8 |
| Fire Aura | F C F A C C E G | 50 burning | 60 / 50 |
| Radiating Aura | G C D G D D F# A | 50 radiation | 60 / 50 |

- **The Battle songs are weaker than their text says.** The code adds 15 and 30 where vanilla items use 50 for 5%, so they give 1.5% and 3% (Inf).
- Hints are on coloured vinyls made at the transceiver from 5 Roly Poly Plates, 5 Gleam Wood Planks, 5 Glass and one item. (bundle)

| Vinyl | Extra item | Songs |
|---|---|---|
| Red | Flintlock Musket | Battle, Grand Battle, Fire, Radiating, Charming |
| Yellow | Throwing Daggers | Grand Healing, Paralyze, Grand Attack, High Attack, Finisher |
| Blue | Hunting Spear | Shield, Grand Shield |
| Green | Scholar's Staff | Healing, Supreme Healing |
| Railmen Polka | Fireball Staff | Music only |

**Turntable** (transceiver): Caveling Helm, Caveling Breastarmor, 5 Roly Poly Plates, 20 Planks, 5 Iron, 2 Gold.

### Biome vinyls (chance of at least one)

| Vinyl | Best source | Vinyl | Best source |
|---|---|---|---|
| Dirt | Copper Chest 5.9% | Metropolis | City dungeon chest 13% |
| Clay | Hive dungeon chest 7.6% | Desert | Desert dungeon chest 11% |
| Stone | Iron Chest 5.7% | Lava | Lava dungeon chest 13% |
| Moss | Large moss destructible 19% | Oasis | Nimruza 4.2%; Cicada Nymph 3.9% |
| Meadow | Copper Chest 5.9% | Crystal | Solarite Chest 5.1% |
| Wilderness | Scarlet Chest 11% | Passage | Passage Chest 5.8% |
| Mold | Mold dungeon chest 13% | Mine | Relucite Chest 5.3% |
| Sea | Sea biome chest 13% | | |

Reference: `Core/StandaloneDropRegistry.cs`, chances.

## Danger to the base

- **No timed raids** were found in the code.
- The manhunt follows you anywhere, base included, and she lays ground over water and pits (`Systems/FinalTestamentSystem.cs`, bundle).
- **Mining Units roam up to 150 tiles from their portal.** They dig ore and walls and crush objects in their way. Both transceivers, the armoured door and the portal are safe from crushing. (`Systems/MinerRoamSystem.cs`, bundle)
- So place the Gateway Portal **more than 150 tiles** from the base, farms and boss arenas you care about. Unlike the web page says, no second scene appears: the Philosopher scene is switched off in this version (`sceneOnFirstActivation` is 0, bundle).

## New world, and commands to avoid

- The mod adds its drops to loot tables when the game loads. It adds no required world generation, so the quest works in an old world. Chests generated earlier probably keep their old contents (Inf), so install it before creating the world.
- **Never type `aoa.give` or `aoa.removeClosest`** in chat (`Commands/AoaCommands.cs`). Our rule is that console commands block achievements.
- Removing the mod removes its items (Inf).

## Against our builds

Compared with `build-plans.md`. Vanilla stats come from `tools/mb-core.cjs` without MiniBalance. MiniBalance changes are in `minibalance.md`. Every verdict is (Inf).

| Build | Stage | Mod item | Against the plan's pick | Verdict |
|---|---|---|---|---|
| Summoner | Azeos | Miko Fox Mask | Witch Doctor Hat (+1 minion, 8% less reserved) | About equal damage, 40 less health. Optional |
| Summoner | Azeos | Full Miko | Hat + two Chieftain pieces | Two fewer minions, about 140 less health. **Do not use** |
| Summoner | Passage on | **Black Miko, 6 pieces** | Grim Hood, Chieftain Tunic and Shorts (11 minions) | About 3 minions instead of 11, but each hits roughly 3 to 4 times as hard and faster: about 1.3 to 2 times the damage, depending on food and talents. **Best damage set; about 290 less health and barrier.** Farm it, test it, keep the old set for hard fights |
| Summoner | Final | Dominator Beta | Same | Safer: 145 health, healing, 25% less damage taken, but no minion slots. Emergency set |
| Drill | Core Commander | Core Commander pieces | - | Now about 1% each. **Plan without them** |
| Drill | After the Colonel | **Field Officer Coat** | Brigandine (7% damage, 9% speed, 30 armour) | Better damage (+30% melee, 18% crit), 16 less health, 12 less armour. **New final chest** |
| Drill | Soldiers | Railmen Pants | Greaves | Close; also adds speed. **New final legs** |
| Drill | Before the Colonel | Sergeant Coat | Solarite Cuirass | +14% melee against life on hit. Better damage, less safe |
| Drill | Breaker's Reach on | Dominator Alpha, 3 pieces | Atlantean Worm Helmet + others | +20% attack speed, 164 health, 79 armour. Best safe set. Whether attack speed quickens a drill is unknown |
| Drill | Final | Bearing Ring, Ring of Valor | Topaz Ring (23% mining) | Keep Topaz |
| Drill | Final | Omen Implant | Omoroth's Beak (29% melee) | Keep the Beak |
| Magic | Azeos on | **Whisperer Horns** | Soaring Headgear (25 barrier); Sorcerer Hood (60 barrier, 44 mana, 16% magic) | 90 barrier, 81 mana and 66% mana regeneration. **Best early helm**, and a good answer to MiniBalance's Sorcerer Hood cut |
| Magic | Frontier | Arcane Seer Robe | Arcane Monk Cloak | About equal, no health. The 2-piece rescue needs Mr. Wagana. Skip |
| Magic | Frontier | Mr. Wagana | Any helm | 1,000 barrier would add a lot through The best offense, but it has 2 durability. Unknown value; not a plan item |
| Magic | Final | Omen Implant | Blue Leather Tome (10% magic, mana) | Keep the Tome |
| Any | Final | Medal of Valor | Damage necklaces | Good spare for tanky setups |
| Any | Clay Caves | Juggernaut, 3 pieces | Iron set | 34% less damage taken, 45% slower. Only for fights that need no movement |

Crimson Fury, Yadavar and the rifles do more per hit than our weapons at that stage, but fit none of the three builds.

## Recommended place in our route (Inf)

| When | Do |
|---|---|
| Before the world is made | Install the mod |
| Azeos stage | Magic: Whisperer Horns from Azeos and Scarlet Chests |
| After Core Commander | Craft the Military Transceiver. Skip farming her armour |
| The Passage | Kill Urschleim, keep the beacon. Farm Passage Chests for Black Miko if summoning |
| Breaker's Reach | Kill S.A.H.A.B.A.R., keep the log. Craft the Improved Transceiver and house the Colonel |
| Then, Oath | Swear, buy the Workbench and Hover Bike, then the two Oath weapons |
| Then, Dominator sets | Repeat Urschleim and S.A.H.A.B.A.R. for the extra beacons and logs |
| Last, Betrayal | With level 20 gear: portal far away, nine kills, beat the Colonel. Repeat until the chest list is done |

## Unknown

- Solo Hard difficulty of the Colonel. No test exists.
- Whether Hard scales the Swordsman dash, rockets, grenades and fire.
- Whether one Urschleim or S.A.H.A.B.A.R. kill can give more than one beacon or log.
- How Black Miko adds up with talents, food and MiniBalance in play.
- How often the Arcane Seer set can save you from a killing blow.
