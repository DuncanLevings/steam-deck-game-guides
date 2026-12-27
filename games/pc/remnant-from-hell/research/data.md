# Game data: From Hell 1.2.4.2

Decoded 2026-12-26 from the owner's copy of the mod file (S003), layered over the owner's Steam install, with the scripts in `source-notes/tools/`. Everything here is from the files unless a line names another source.

## What the mod touches

- 2,051 packages: 1,524 new, 527 changed. The only changed map is Ward 13. World and dungeon layouts are the base game's.
- Quests with changed spawns or scripts: Church siege, Undying King, Ward 17, Ward Prime creature, Ward 13, Root Dragon (Singe), Brabus, Root Brute, Root Wraith, Two Lizzes, Shield Warden, Abandoned Throne, Wasteland Guardian, Swamp Guardian, Sentinel (Raze).

## Difficulty

The four slots now read Hard, Nightmare, Apocalypse, Hell. Hell uses the slot that was Apocalypse, which a new character can pick, so **Hell is open from the start**.

| Value | Apocalypse | Hell |
|---|---|---|
| Enemy health | 2.75 | 2.75 |
| Enemy damage | 4.5 | 5.4 |
| Spawn amount | 1.15 | 2 |
| Spawn weight | 1 | 1.6 |
| Elite health / damage | 1 / 1 | 1.2 / 1.15 |
| Brute health / damage | 1.05 / 1 | 1.32 / 1.15 |
| Boss health | 1.5 | 3 |
| Boss damage | 0.9 | 1 |
| Scrap | 1.5 | 1.75 |
| Experience | 1.5 | 2 |

Boss and enemy lines multiply together.

## Dark Sliver

| Kill | Hard | Nightmare | Apocalypse | Hell |
|---|---|---|---|---|
| Boss | 0 | 1 | 2 | 4 |
| Challenger | 1 | 2 | 3 | 5 |

- Survival doesn't award it. The Root Mother in Ward 13 makes one from 5 Lumenite Crystals, 5 Glowing Fragments and 50 scrap.
- **Everything costs 488**: 116 at the trinket seller, 372 at McCabe. That is 98 Challengers or 122 bosses on Hell with no crafting.
- S011 gives 292 for everything. It is from the first release and its prices are out of date.

## Shops

**Trinket seller**, third booth in Ward 13. Amulets 6 slivers and 500 scrap, rings 4 and 350.

| Amulet | Effect |
|---|---|
| Blood Oath | Gun kills put 6% of reserve ammo into the magazine |
| Cryogen Blast | Your explosions add frost damage over 5 seconds, and Frostbite |
| Frenetic Shard | 20% faster consumables. A Dragon Heart gives 35% critical chance and damage for 10 seconds |
| Jade Mirror | Fast backstep that reflects damage. 80% less armour, double stamina cost |
| Locket of the Empress | Charged melee hits add 9 to elemental resistances for 15 seconds, 5 stacks |
| Martyr's Oath | 50% faster firing and melee below half health |
| Peltier's Transfer | 20% more fire damage to frozen enemies and frost damage to burning ones |
| Petrified Bone | 20% more Rot damage, 3% of it healed |
| Riposte Relic | 20% faster dodge. A perfect dodge gives 30% damage and melee speed for 2 seconds |
| Sharpshooter's Idol | 7% ranged damage after a reload for 4 seconds, 3 stacks |
| Spinal Tap | 10% critical chance. Each ranged critical trades 2% chance for 5% critical damage until a hit isn't critical |
| Traitor's Necklet | For each 20% of health missing: 25% chance to keep a Dragon Heart, 10% faster use |

| Ring | Effect |
|---|---|
| Bogo's Ring | 10% chance on a gun hit to refill the stowed gun |
| Burden of the Lucid Dreamer | Turns critical chance and damage into plain damage |
| Charred Circlet | Charged melee hits burn for 100 over 10 seconds. Also needs the Charred Bough |
| Disturbed Tear | Radiation damage lowers enemy damage 3% for 15 seconds, 5 stacks |
| Outlaw's Sigil | 10% reload speed after a reload for 12 seconds, 3 stacks |
| Oxide Charm | Triple stagger on armoured spots |
| Parry Pearl | A perfect dodge sets off a 150 damage blast within 3 m |
| Phasic Amber | A kill gives a shield against one hit, 15 seconds, 30 second cooldown |
| Ring of the Traveler | 15% move speed; stamina returns 1.25 times as fast with fewer than two enemies near |
| Spirit Conduit | Mods last 25% longer, your status effects 50% longer |
| Vyxworm Heart | Reload after dealing 75% of a magazine's damage: 35% chance to keep a Dragon Heart for 4 seconds |

**McCabe**

| Price | Items |
|---|---|
| 12 slivers, 1,000 scrap | Ashen Mangrove, Battle Rifle, Blood Tithe, Cleveland Chunkwriter, The Greaser, Jolt Rifle, Trogdor's Song |
| 10, 800 | Blightmaker, Devotion, Six-shooter, Zeta-Ray |
| 10, 850 | Adventurer's Pickaxe, Boomhammer, Goresword, Mantis Claw, Torben; with a material: Hammer of the Headless, Iskal Glaive, Iskal's Embrace, Shields of the Warden |
| 8, 650 | Aegis, Pulse Rifle, Street Sweeper, Waster's Boomcannon, Wisteria; each armour piece (Boomer, Rhino, Rough Rider, Sentinel) |
| 6, 500 | Model .45 |
| 4, 500 | Dragon's Breath, Immolation, Jester's Taunt, Rot Shot |

| Material | From | Makes |
|---|---|---|
| Charred Bough | Singe killed with its wings broken | Charred Circlet |
| Obryk's Helm | The Shield Warden killed with its mask broken; otherwise it drops Obryk's Bracelet | Shields of the Warden |
| Noble's Hammerhead, Vyxworm's Vessel | Queensguard, always | Hammer of the Headless; Iskal's Embrace |
| Corrupted Core, Vyr's Vyxworm | Corrupted Construct, always | Iskal Glaive; Iskal's Embrace |

**Reggie:** 2 Tattered Books, 100 scrap and 5 Glowing Fragments make one hour-long consumable: Beetle Extract, Divine Nectar, Golden Plum, Houndmaster's Jerky, Icefruit, Mudtooth's Stew or Mudtooth's Tonic. Tattered Books come from trait books found at the trait point limit.

**Armour sets**

| Set | Effect |
|---|---|
| Boomer | Your explosions hurt you less and enemies more |
| Rhino | A sprinting slide becomes a headbutt that weakens enemies 15 seconds. 15% move speed. Heavy |
| Rough Rider | Swapping guns stacks up to 6% ranged and mod damage, 5 stacks, 3 seconds. 50% faster swaps. Light |
| Sentinel | Up to 50% firing and reload speed, 5% damage reduction a piece. Aiming roots you and absorbs hits; overheating ends it for 10 seconds |

## Challengers

Chance is per matching spawn point, not per world. The hardest group in an area is the one meant here unless a row says otherwise.

| World and place | Challenger |
|---|---|
| Earth, first streets | Bahamut 50%; Veil or Grout 50% in a side group |
| Earth, second streets | Veil or Grout, always |
| Rural Earth, barns | One of Bahamut, The Tumbleweed, Veil, Grout; and one of Meh-Teh, Tarloc |
| Rural Earth, plains | Behemoth 50% |
| Rhom, plains | Stalker 50% in towns; Torment 15% in ruins; Fade and Fracture 50% in a desert side group |
| Yaesha, both overworlds | One of Interloper, Kincaller, Tempest, Fyre, Fury |
| Reisum, forests | Meh-Teh 30% |
| Reisum, villages | Tarloc 30% |
| Corsus, Abandoned Throne | Nothing. The table names a Relentless Challenger, but its class file is in no pak |
| Corsus, bog | Corrupted Construct, 1 in 3 of its group |
| Corsus, town | Queensguard, 1 in 2 of its group |

Cleave and The Thrall are in the files but nothing spawns them.

Base health: Behemoth 4,250, Bahamut 4,000, Queensguard 3,000, Torment 2,900, Interloper 2,800, Meh-Teh 2,800, Corrupted Construct 2,500, Grout 2,450, Kincaller 2,000, The Tumbleweed 1,950, Tempest 1,900, Stalker 1,750, Veil 1,750, Tarloc 1,500, Fade and Fracture 1,500 each, Fyre 1,100, Fury 1,000. Names were matched to the files through each character's own label.

## Reworked fights

| Fight | Change |
|---|---|
| Undying King | Base health 5,000, was 2,500. Opens with melee adds, elite melee and an elite mage |
| Two Lizzes | New waves: Seed Callers, Root Snipers, Shotgunners, Nova Priest, Snare Brutes, Wraith Bombers, Screamer, two Juggernauts. The sisters have 300 health, faster healing and more resistance |
| Root Mother siege | Wraiths and one kind of brute join. She heals 40 a second |
| Root Horror | Base health 2,800 |
| Nightmare | Adds can include Gorefist, Shroud, Ent and Singe kinds |
| Singe | Starts with two Immolators |
| Gorefist | Snare Brutes join |
| Raze | Minions are two or three Sentinels |
| Shroud | Two or three wraiths join in one phase |

## Changed base items

Only those that matter to a build or a description. Full list: `source-notes/data/diff.txt`.

- **Bandit set:** bullet return tops out at 40%, was 35%. The ammo bonus is now 25% more maximum ammo, not pickups.
- **Song of Swords:** power cost 550, was 1,100. **Skewer** 320, was 640. **Incinerator** 650, was 900.
- **Frostborne:** deals frost damage, 55 a hit. **Alternator** adds Frostbite.
- **White Rose:** 40% melee damage for each empty gun slot.
- **Band of Castor:** adds 20% melee speed. **Band of Pollux:** adds 20% melee damage.
- **Gunslinger's Ring:** 75% swap speed, 10% reload speed, 25% maximum ammo, 15% less recoil.
- **Ring of the Admiral:** 15% damage, but you can't heal above 14% health.
- **Akari set:** consumable speed 15, 30, 50% and dodge speed up to 30%.
- **Cold Spear, Fan of Knives, Wildfire Shot:** three charges each.
- **Blizzard, Spore Shot, Vampiric, Flicker Cloak:** stronger. **Summons:** three to six times the health.
- **Mender's Aura:** can be switched off after 5 seconds.
- **Regrowth, Harden, Bloodlust, Wanderer, Hunter's traits:** retuned.
- **Renamed:** Talisman of Animosity is Tragic Emblem. The Leto skin is Astora.
- **World Breaker, Riven:** Radiation damage. **Pride of the Iskal:** Corrosive.
- Warrior and Siphoner move out of the **Survival** trait drops only. The campaign traits are unchanged.

## Limits

- The Wonderbuss and Velocity Core have recipes but no item behind them. Whether McCabe and the trinket seller still list them isn't known.
- Spawn tables give chances per spawn point, not how often a whole world roll contains a Challenger.
- Behaviour held in blueprint code isn't decoded. State names and base classes are, and show which attacks a Challenger has (fightstr.mjs).
