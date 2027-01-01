# Warframe: Steam achievements (193: ACHIEVEMENT_1-170, 172-194; there is no 171)

Sources: see `source-notes/sources-A.md`. A01 = official list `data/tables/achievements.json`, A02 = wiki Challenges, A03 = Steam 100% guide (dated U42; parts are stale). "Solo" = no other player needed.

## Rules that apply to all
- Launch through Steam. A03 says an achievement earned via the standalone launcher cannot be unlocked on Steam later (single source, unverified; obey it anyway).
- All 193 are still obtainable as far as sources show. None found retired; "Dark Sectors" lost its old clan-contest wording but still works (A02).
- A02 patch history: challenge script errors fixed in 42.0.1 and 45.0.4; Counter Intelligence not registering fixed in 44.0; Revive/Cipher progress showing 0 after platform swap on Cross Save fixed in 37.0.1; Plains challenges not progressing after The New War fixed in 31.0.6. No currently listed tracking bug found on the wiki.
- In-game challenge screen (pause menu > Challenges) shows progress counts (A02, patch 31.5).

## Automatic / tiered rows (no special method)

| IDs | Name(s) | Condition | Notes |
|---|---|---|---|
| 1-2 | We Shape Our Tools, Our Tools Shape Us | 1 mod; 4 different mods on one item | Tutorial era |
| 3-8 | Blade Mastery I-III / Proficiency I-III | Longsword or Dual Short Blades to R10/20/30: one weapon (Prof.) or five (Mastery) | See weapon rule below. 3-5 are Mastery, 6-8 Proficiency |
| 9-14 | Bow | one / two Bows | 9-11 Mastery, 12-14 Prof. |
| 15-20 | Brawler | one / three Gauntlet or Hand-to-Hand (A01 wording) | 15-17 Mastery |
| 21-23 | Weaponsmith, Inventor, Scientist | 1 / 10 / 20 Foundry builds | |
| 24 | Tailor Made | recolour a Warframe | |
| 25-30 | Dagger | one / three Dagger or Dual Daggers | 25-27 Mastery |
| 31-34 | Payday, Nestegg, Where Credit is Due, Money is Power | earn 1k/10k/100k/1M Credits | |
| 35-38 | Secrets of the Orokin ... So Many Choices | find 1/20/100/1,000 Mods | |
| 39 | Greater Than the Sum | fuse a mod with Endo | |
| 40-45 | Heavy Weapon | one / two Heavy Axe, Hammer or Sword | 40-42 Mastery |
| 46 | Angel of Death | 100 kills in one mission | Any endless or exterminate |
| 47 | A Watchful Eye | own a Sentinel | A03: Taxon blueprint from Venus Junction on Earth |
| 48-50 | Building a Stable ... Each Tool with Its Own Purpose | own 2/5/10 Warframes | Keep 10 at once to be safe (A03, unverified). Needs Warframe slots (Platinum, so trade first) |
| 51-56 | Pistol | one / five Pistol or Akimbo | 51-53 Mastery |
| 57-59 | Hooked, It Keeps Getting Better, Pride of The Lotus | 2/10/100 h in missions | Only mission time counts, not Steam playtime (A03) |
| 60-89 | Initiate ... True Master (30 ranks) | Reach Mastery Rank 1 to 30; each is one rank in order | MR test per rank, solo only (wiki mastery_rank). Total mastery for MR30 = 2,250,000 (A03; MR n needs 2,500 x n^2) |
| 90-95 | Pole Weapon | one / three Scythe, Polearm or Staff | 90-92 Mastery |
| 100-105 | Rifle | one / five Rifle or Machine Gun | 100-102 Mastery |
| 106-107 | Entrepreneur, Merchant | sell 1 item; sell 10,000 Credits worth | Menu > Equipment > Inventory also sells (A03) |
| 108-113 | Sentinel | one / three Sentinels to R10/20/30 | 108-110 Mastery |
| 114-119 | Shotgun | one / two Shotguns | 114-116 Mastery |
| 120-125 | Shuriken | one / three Boomerang, Throwing Discs or Throwing Daggers | 120-122 Mastery |
| 131-132 | No Longer a Rookie, Practice Makes Perfect | any frame / weapon to Rank 2 | |

Weapon rule: ranks are per item and one R30 weapon satisfies R10/20/30 at once. Level five blades, five pistols, five rifles, three of each other melee/thrown class, three Sentinels, two bows/shotguns/heavies on the way to MR30. All solo. Tracking of these was fixed in 30.9 (A02).

## Non-automatic

### Grind counters

| ID | Name | Condition | Best solo method / place | Earliest | Others? | Notes |
|---|---|---|---|---|---|---|
| 96-99 | All for One ... Cheater of Death | Revive 1 / 10 / 100 / 1,000 allies (lifetime) | Public squads; be the first to reach a downed player (5 s revive; faster with help, Vazarin Mending Soul halves it to 2.5 s after its instant revives). Endless public missions where players go down (Arbitration, Steel Path survival), and Eidolon/Profit-Taker squads are candidates (my inference) | First public mission | Yes: needs other players to go down. A03: reviving companions does not count (unverified) | Longest social grind; 4 revives per player per mission caps it. Do not arrange deliberate downs as a farm unless the owner accepts that (not a bug, but contrived). Jade Ophanim Eyes revives at 20 m; Sirius/Nekros augments revive at range (wiki revive). Whether ability revives count: open |
| 126-129 | Agent, Special Agent, Operative, Cryptographer | Solve 1 / 10 / 100 / 1,000 ciphers (hacks) | Spy missions (several consoles each), then any mission with lockers/consoles. Alarm and Rescue consoles add more | First mission | No (solo gets every console) | Cipher gear auto-solves (500 Credit blueprint, reusable); whether auto-solves count is open, so hack by hand. Cannot use Ciphers in Nightmare |
| 130 | Counter Intelligence | Hack in under 5 s | Any low-level console | Tutorial | No | Fixed in U44 |
| 138 | Hats off to you! | Destroy 200 Corpus Crewman helmets | Aim at heads on low-level Corpus exterminate/capture (Venus) | Venus | No | Corpus Crewmen only |
| 144 | No Witnesses | 100 stealth kills | Low-level mission with melee on unalerted enemies, invisibility frame helps | Early | No | |
| 152 | Shield Saver | Block/deflect 1,000 projectiles with melee | Hold block facing Grineer gunners in a low-level endless mission | Early | No | Do with a low-damage block stance while idle enemies shoot |
| 156 | The Camera Adds 10 Pounds | Destroy 150 cameras | Corpus tiles: shoot cameras in Spy/Rescue/exterminate on Venus | Venus | No | |

### Mission feats

| ID | Name | Exact condition | Best solo method and place | Earliest | Others? | Notes / bugs |
|---|---|---|---|---|---|---|
| 133 | Alchemist | 10 successful Mod Transmutes (4 mods into 1) | Transmute duplicate commons in the Mods screen | Early (needs spare mods + Credits) | No | |
| 134 | Combat Specialist | 3 Sorties | One per day, level-30 frame | MR5 + The War Within + Oro (Earth) node (wiki sortie) | No | Defense sortie 6 waves; Spy needs all 3 vaults |
| 135 | Control Freak | Interception: win and extract with enemy at 40% or less | Earth Gaia with a strong area-damage or crowd-control frame; easy with 2-4 players | Gaia | Solo ok; squad much easier (A03) | |
| 136 | Dark Sectors | Complete 5 Dark Sector missions (any planet mix) | Earth Tikal (Excavation) or Coba (Defense); Venus Malva (Survival) | Earth | No | A02 wording still mentions clan contest; no clan needed now (A02 notes: 5 Dark Sector nodes "should" complete it). Other nodes: Mars Kadesh/Wahiba, Ceres Gabii/Seimeni, Phobos Memphis/Zeugma, Jupiter Cameria/Sinai, Europa Cholistan/Larzac and higher |
| 139 | Hive Five! | 5 Hive (Infested hive sabotage) missions | Eris Naeglar (L30-34), the only standard Hive node. Destroy 5 tumours then the hive, 3 hives. Repeat 5 times | Eris (or earlier via quests) | No | A03: the Patient Zero quest gives 3 and Hidden Messages 1 (unverified, one-time). Syndicate Hive missions also use this mode. Hive missions are not counted as "Sabotage" for Nightwave; whether Syndicate/quest hives count here is unverified |
| 137 | Egg Timer | Start a Kubrow incubation | Howl of the Kubrow quest | A03: after Mercury Junction (on Venus); Incubator Power Core from Mars Junction | No | |
| 140 | Into the Void | 10 Void Fissure missions | Lowest Lith fissure capture/exterminate | First relic | No | |
| 141 | KABOOM! | 10+ kills with one explosion | Explosive launcher (e.g. Tonkor) into a grouped low-level Defense/Survival pack; group first with Vauban/Nidus-type pull | Early with a launcher | No | A03 says Rhino Stomp works (not an explosion; unverified) |
| 142 | Liberator | Free 10 hostages without the execution timer starting | Rescue: Earth Pacific, stealth the prison block (invisible frame). Sorties also count (A02) | Earth | No | Fail = timer starts when spotted in the last room (A03) |
| 143 | Mercenary | Battle Pay from 5 different Invasions | Each invasion needs 3 missions for one side; pay arrives by inbox when the invasion ends (A03) | Once invaded nodes are unlocked | No | Calendar-gated: invasions are constant but take time to resolve; rewards must be unique invasions |
| 145-146 | Polarize This / That | Use 1 Forma; then re-rank that item to 30 | Forma a favourite weapon, re-level | First rank 30 + Forma | No | |
| 147 | Ride the Wave | Complete 20 Defense waves and extract | Low-level Defense (Earth Lith, Mercury Lares) with a room-clearing frame; extract at the first exit at or after wave 20 | Early (gear-limited) | Solo ok | |
| 148-151 | Saviour of Mercury, Venus, Uranus, Sedna | Kill the planet boss and extract | Mercury Tolstoj (Vor); Venus Fossa (Jackal); Uranus Titania (Tyl Regor); Sedna Merrow (Kela De Thaym). Node names match nodes.json | Star chart order | No | Only 4 Saviour challenges are Steam achievements |
| 153 | Tenno and Hooch | 10 missions with a Kubrow equipped | Any short mission | After Howl of the Kubrow | No | Returning from town/dojo no longer counts (fixed 30.3) |
| 154 | Tenno of all Trades | Kill with primary, secondary and melee within 5 s | Low-level spawn cluster | Early | No | |
| 155 | The 8-fold Path | Survive 8 Defense waves using only melee | Solo, unequip primary AND secondary (merely not firing them fails, A02), Mercury Lares or Earth Lith, tanky frame with melee. Get through wave 8; safest to finish and extract | Early | No; in a squad nobody may have guns equipped (A03) | Firing a Gunblade is fine (A02). Abilities and companions allowed per A03 (unverified). Exalted weapons: unknown, avoid |
| 157 | The Sword Alone | 10 missions with no primary or secondary equipped | Short captures; stack with 155 | Early | No | |
| 160 | What a Nightmare | 10 Nightmare missions | Complete every node on a planet to unlock. One marked Nightmare node per planet, can be done once per 8 h cycle per planet. Use early planets (Earth, Mercury, Venus) with 2-4 planets = 10 in a few days. No Ciphers; up to 2 modifiers (e.g. no shields); avoid companions like Specters (turn hostile) | Full clear of one planet | No | Endless types become fixed (3 waves Defense etc). Old "melee only" modifier: see wiki Retired Challenges, not relied on |
| 161 | Without a Hitch | Hijack with the payload never rolling back | Ceres Ludi. Stay next to the core; it drains shields, so bring shield/energy sustain (A03: Trinity, or Limbo + Guardian sentinel) | Ceres | Solo ok; squad easier | |
| 158 | The War Within | Complete quest | Main story | A03: MR5 + Second Dream chain | No | |
| 175 | Saya's Vigil | Complete quest | From Konzu after a bounty, Cetus | A03: MR1, 1 Cetus bounty | No | |
| 176 | The Sacrifice | Complete quest | Main story after Chains of Harrow and Apostasy | After TWW | No | |
| 159 | This is What You Are | 10 Ways active in one Focus tree (unlock only) | All 10 nodes at rank 0: central 25k + 5 x 60k + 4 x 95k = 705,000 Focus (+50,000 if not your starting school). Unbound Way-Bounds from other schools also count (A02), but cost far more. Use Focus lens; grab Convergence Orbs | The War Within + Saya's Vigil + visit The Quills | No | Daily cap 250,000 + 5,000 x MR. A03's 450k-595k totals are stale |

### Plains of Eidolon (Cetus, Earth)

| ID | Name | Condition | Method | Earliest | Others? | Notes |
|---|---|---|---|---|---|---|
| 162 | From on High | 100 kills on ground enemies while in Archwing | Archwing Launcher over a Grineer camp, fire downward | The Archwing quest + Launcher | No | A02: also works on K-drive due to a BUG: excluded, do not use. A03: Titania flight reported to count (unverified). Since 30.8 the in-game text includes Vallis/Cambion |
| 164 | Champion of the People | 10 Ostron bounties (Konzu) | Lowest tier repeatedly | Saya/Cetus access | No | |
| 165 | By the Dawn's Early Light | Survive a whole night on the Plains | Go out just before dusk, stay until dawn (night = 50 min of a 150 min cycle), solo | Cetus | No | Combine with Teralyst, lures, fishing |
| 166 | Marathoner | 100,000 m on foot on the Plains | Run/bullet jump during bounties and mining; fast frame (Gauss, Volt) | Cetus | No | K-drive and Archwing excluded (A03); Blinkpads excluded (fixed 32.0) |
| 167 | Sleds of Sunshine | 500 m in one slide | Launch Archwing very high, dismount, slide during the long fall (A03) | Launcher | No | A03 also suggests an extraction-timer teleport trick: looks like an exploit, do not use. Whether the fall method always registers: verify |
| 168 | Master Angler | Catch 10 fish | Any open world; spear from Fisher Hai-Luk | Cetus | No | |
| 169 | Sharp Shooter | Kill from over 100 m on the Plains | Sniper/accurate rifle; mark target to read distance | Cetus | No | |
| 170 | Pest Control | Kill 100 Plains beasts (wildlife) | At night beasts are aggressive (A03) | Cetus | No | Vasca Kavat bug fixed 29.6.9 |
| 172 | Plains Prospector | Mine 100 deposits | Nosam Cutter (Old Man Suumbaat); Mount Nang cave is very rich (wiki) | Cetus | No | |
| 173 | Tomb Looter | Explore all Eidolon caves | See cave list; step inside each. Bounty-locked doors: take bounties until the cave opens (wiki); community says touching the door can count (unverified) | Cetus | No | Exact required count not stated by any source read |
| 177 | Joyride | 10,000 m on a stolen Dargyn | Kill/eject a pilot or take a parked skiff at a camp, fly long straight laps | Cetus | No | Skiffs can be destroyed; steal another, progress is cumulative |
| 174 | The Great Eidolon Hunt | Defeat a Teralyst (kill is enough; capture not required) | Night only. Operator Void damage breaks the shield (wiki), then shoot joints with guns. Public or Recruiting squad recommended: wiki calls solo possible but extremely difficult. An Amp and lures help | The War Within (Transference) | Practically yes | |
| 163 | Forged in Fire | Craft a first Zaw (Hok, Cetus) | Buy strike/grip/link blueprints with standing, build | Cetus standing | No | Buying a ready-made one for Platinum does not count (A03) |

#### Plains caves (9 mapped entrances)
Coordinates from the wiki interactive map (A08), 4000 x 4000, origin bottom-left (north = higher second number). Bearings are from the named Grineer base; distances in map units. The wiki does not name these caves and does not say which need a bounty.

| # | Map position | Where |
|---|---|---|
| 1 | 1187, 3276 | 50 SW of Mount Nang |
| 2 | 3045, 2966 | 330 N of Ostwan Range |
| 3 | 3261, 2516 | 210 SE of Ostwan Range |
| 4 | 618, 2181 | 850 N of Er-Phryah's Vigil |
| 5 | 3069, 2007 | 640 S of Ostwan Range |
| 6 | 978, 1419 | 430 E of Er-Phryah's Vigil |
| 7 | 560, 1411 | 80 N of Er-Phryah's Vigil |
| 8 | 1562, 1275 | 660 S of Hek's Stiletto |
| 9 | 1527, 911 | 1020 S of Hek's Stiletto |

Also from the wiki text: the one large cave open without a bounty is by the geyser pond near the Twin Horns, west of the Cetus entrance; the Mount Nang cave system is entered from the top of the hill base.

### Orb Vallis (Fortuna, Venus) and K-Drive

| ID | Name | Condition | Method | Earliest | Others? | Notes |
|---|---|---|---|---|---|---|
| 178 | Bounty Hunter | 6 bounties within 60 min | Stay in the Vallis the whole time (take next bounty from the Solaris agent in the field), lowest tier, solo, Launcher/blinkpads; repeats are fine (A03) | Fortuna + strong gear | No | A03: do not return to Fortuna |
| 179 | Airborne Exterminator | Destroy 10 Raknoids while airborne | Aim-glide kill; find packs in caves/fungus | Fortuna | No | Unequip companion so it does not steal kills |
| 181 | Money Can't Buy Happiness | Max rank with Solaris United | Bounties, conservation tags, mined gems, fish; daily cap | Vox Solaris quest (A03) | No | 29.10 fix for not unlocking |
| 180 | Ride or Die | Max rank (5) with Ventkids | Races (200 standing per gate) and tricks; daily cap 16,000 + 500 x MR | Vox Solaris quest; clubhouse via Fast Travel > Roky | No | Rank thresholds 5k, 22k, 44k, 70k, 99k (wiki ventkids); about 240,000 total if they add up, roughly 12 days at MR10 (my estimate) |
| 182 | Moa Money, Moa Problems | Own a Moa companion | Craft from Legs' parts | Fortuna standing | No | Ready-made purchase does not count (A03) |
| 183 | K-Driven | 1,000,000 m on K-drives, lifetime | Any open world counts (A03). Ride long flat stretches (Plains water, old community tip); races add distance and standing | K-drive from Vox Solaris | No | K-Drives do not work in Tau (update-45.md). Merulina (Yareli) does NOT count (A02). Community report: 550,000 m in 3-4 h, so about 6-7 h total (old, unverified) |
| 184 | Hang Tenno | 50 m K-drive jump | Charged jump off a high ledge | K-drive | No | |
| 185 | Stay Frosty | Fall 275 m into coolant on a K-drive | Climb a Weeping Tower (one near Fortuna exit) or launch with Archwing, mount K-drive high, land in coolant | K-drive | No | A03: sometimes needs retries |
| 186 | Vallis Spelunker | Explore all Orb Vallis caves | 30 caves, list below. Discovered caves stay marked on minimap | Fortuna | No | A player report of 29/30 despite revisits (search summary, unverified): check map for unmarked ones |
| 187 | Race Ace | Finish all 22 Vallis races | Only 5 active per day (reset with daily standing); log each one. Minimum 5 days, realistically 2-4 weeks by rotation. Entry costs 5 Ventkids standing per gate | K-drive + Ventkids | No | Cambion's 8 races do not count. Do before finishing Ride or Die |
| 188 | Animal Lover | 10 perfect captures in Orb Vallis | Tranq Rifle before the animal notices; no abilities (exceptions: Ivara Quiver/Navigator/Prowl, Baruuk Lull, night Equinox Rest) (wiki conservation) | Fortuna | No | |

#### Orb Vallis caves (30)
From the wiki interactive map (A07), same coordinate system. "Fish" = cave has a fishing spot. Fortuna is at 1960,1710. Bearings are from the named Corpus base on that map.

| # | Map position | Where | Fish |
|---|---|---|---|
| 1 | 1869, 3535 | 1050 N of Grow Site | yes |
| 2 | 1564, 3473 | 1000 N of Grow Site | no |
| 3 | 2657, 3373 | 560 NW of Reflector Control | yes |
| 4 | 3335, 3057 | 240 E of Reflector Control | no |
| 5 | 733, 3013 | 810 NW of Temple Fabrication | no |
| 6 | 1966, 2814 | 390 NE of Grow Site | yes |
| 7 | 675, 2761 | 660 NW of Temple Fabrication | yes |
| 8 | 3086, 2540 | 490 S of Reflector Control | yes |
| 9 | 384, 2536 | 820 W of Temple Fabrication | no |
| 10 | 3444, 2291 | 810 SE of Reflector Control | no |
| 11 | 1537, 2153 | 400 SW of Grow Site | yes |
| 12 | 772, 2071 | 480 SW of Temple Fabrication | yes |
| 13 | 628, 2039 | 600 N of The Pearl | no |
| 14 | 740, 1999 | 550 SW of Temple Fabrication | no |
| 15 | 2264, 1950 | 340 S of Central Maintenance | no |
| 16 | 2862, 1789 | 670 NW of Orokin Dig Site | no |
| 17 | 3405, 1787 | 680 NE of Orokin Dig Site | no |
| 18 | 355, 1627 | 150 N of The Pearl | no |
| 19 | 2724, 1603 | 580 NW of Orokin Dig Site | no |
| 20 | 2791, 1436 | 420 NW of Orokin Dig Site | no |
| 21 | 3396, 1273 | 300 E of Orokin Dig Site | no |
| 22 | 2298, 1073 | 530 NE of Transit Depot | yes |
| 23 | 1539, 1063 | 370 NW of Transit Depot | yes |
| 24 | 2089, 836 | 260 E of Transit Depot | no |
| 25 | 2207, 679 | 410 E of Transit Depot | yes |
| 26 | 1232, 615 | 630 W of Transit Depot | no |
| 27 | 2841, 600 | 640 SW of Orokin Dig Site | yes |
| 28 | 452, 548 | 930 S of The Pearl | yes |
| 29 | 682, 439 | 1080 S of The Pearl | no |
| 30 | 1570, 426 | 480 SW of Transit Depot | no |

#### Orb Vallis races (22)
Anyo's Ointment, Bomb the Spaceport, Breakdown or Bust, Catalyst, Deathgrip, Dog Line, Fortuna's Folly, Frost Merchant, Grinding the Void, Kubrodon Twist, Lord of the Board, Meat and Greet, Mumsie Dadsie, Pobber's Drop, Puffin' Pastures, River Run, Roky's Roll, Shaving Nef, Skeggin' Out, Sky-Eye, Taxman's Curve, The Hard Way. Start points are on the wiki map (A07).

### Kuva Lich and Railjack

| ID | Name | Condition | Method | Earliest | Others? | Notes |
|---|---|---|---|---|---|---|
| 189 | The Abyss Gazes Into You | Create a Kuva Lich | Level 20+ Grineer mission (not Sortie, Fissure, Invasion, Quest, Dark Sector, Uranus): when lights flicker yellow kill 15 enemies, down the Larvling and Mercy it | The War Within + MR5 + own a Railjack (wiki; A03 omits the Railjack) | No | Cannot mercy if you already have a Lich, Sister or Coda |
| 190 | That Which Does Not Kill Us | Vanquish a rank 5 Kuva Lich | Rank it up by failing the Requiem sequence on purpose (each failure ranks it up, to Kuva Fortress), then solve with Requiem mods; it flees to Saturn Proxima; choose VANQUISH, not Convert | Lich + Intrinsics rank 5 in one tree (wiki) | No (A03 rumour that host matters: unverified; go solo) | A rank 5 Lich spawns at level 75. Requiem mods have 3 charges |
| 191 | Gonna Need a Bigger Boat | Enter a Dry Dock | Fast travel to Dry Dock in clan dojo. Relay Dry Docks exist on Saturn/Pluto tier relays; whether those count is unverified | Join clan | No | |
| 192 | Some Assembly Required | Build all Railjack parts | Rising Tide quest: 6 components, each 1 min after resources | The War Within + Dry Dock (wiki) | No | Do the quest: the Market purchase that skipped it is retired (update-45.md) |
| 193 | From out of the Sun | Shoot down 100 enemies while in a Railjack | Earth Proxima skirmishes, pilot guns | Railjack | No | |
| 194 | I'm the Captain Now | Pilot a hijacked enemy crewship | Archwing out to an enemy crewship, board, kill crew, take the helm | A Proxima with crewships | No | Solo: leave your ship in a safe spot first |

## Long background progress: when to start

| Achievement(s) | Size | Start |
|---|---|---|
| Master ranks (60-89) | MR30, hundreds to thousands of hours | Day 1: level every new item to 30 |
| Weapon/Sentinel mastery rows | many items at R30 | Day 1, folded into MR |
| Pride of The Lotus (59) | 100 h in missions | Automatic |
| Cheater of Death (99) | 1,000 revives | First public mission; always divert to downed players |
| Cryptographer (129) | 1,000 hacks | Day 1; hack every console, favour Spy |
| So Many Choices, Money is Power | 1,000 mods, 1M credits | Automatic |
| Shield Saver, Camera, Hats, No Witnesses | 1,000 / 150 / 200 / 100 | Early, while low-level Grineer and Corpus content is current |
| Nightmare (160) | 10, 8 h per planet cycle | As soon as a planet is fully cleared |
| Sorties (134) | 3, one per day | When unlocked |
| Mercenary (143) | 5 invasions | From first eligible invasion |
| Race Ace (187) | 22 races, 5 per day rotating | First day of K-drive; check races daily |
| Ride or Die (180), Solaris (181) | daily standing caps, 1-3 weeks | First day in Fortuna |
| K-Driven (183) | 1,000,000 m | First day of K-drive; travel by K-drive |
| Marathoner (166) | 100,000 m | First Plains visit; run, do not Archwing |
| Focus (159) | 705,000+ Focus | Right after The War Within, lens equipped |

## Open
1. Tomb Looter: required cave count, which caves are bounty-locked, and cave names. Map lists 9 entrances (some caves may share several). TrueAchievements refused (403) and the Steam Tomb Looter guide returned 429. To be confirmed while playing.
2. Vallis/Plains cave descriptions are positional only; in-game check needed. Steam cave-map guide 1563196925 returned 429.
3. Do ability revives, Specter/companion revives and operator revives count toward 96-99?
4. Do Cipher-item solves count toward 126-130?
5. Do Syndicate/quest Hive missions count toward 139?
6. 8-fold Path: companions, exalted weapons, whether extraction is needed. Defense wave/rotation length under U45 not checked.
7. Solaris United standing total and rank-up sacrifices not checked; Ventkids total is an estimate.
8. Dry Dock: does a relay Dry Dock count? Unlock requirements for Junction/quest items quoted from A03 (U42 guide) need the quest reader's confirmation.
9. Sleds of Sunshine fall method reliability.

## Settled by the main session

- Tomb Looter: a Steam guide (sharedfiles 1255248666, 2018) says it unlocks after entering every cave on the Plains, which fits the nine mapped entrances. Players there report some doors only open during a bounty. The other Steam cave guide (1563196925) failed again with a server error.
