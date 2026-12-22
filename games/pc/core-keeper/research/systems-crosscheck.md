# Systems cross-check — Core Keeper

Checks the claims in systems.md that rest on one fan site (RD) against Core Codex and the game's own data.

**Sources**

- CX2, CX3, CX4: Core Codex II, III, IV (game 1.3.0.6; page numbers are the printed ones). CX says it was researched and written with Claude from wikis, videos and game data, so its agreement with RD is **not fully independent**.
- Code: constants read from the installed 1.3.1.3 `Pug.Base.dll`. Decode: `source-notes/data/items.json`. Both win over any book.
- Not read: Core Codex I (not held) and the decorating pages of CX3. "Not covered" means not in the pages read.
- Vanilla values throughout. MiniBalance, Pet Tree and InstantPortalCharge change some of them.

## Biggest conflicts

| Topic | RD / systems.md | Book | Code or decode | Use |
|---|---|---|---|---|
| Upgrade cost, level 1 to 20 | 4,869 coins | 4,347, the sum of its table (CX3 p10) | Decoded: 4,347 (data.md) | 4,347 |
| Portal charge | About 6 min | Up to 10 min (CX3 p44, p52; CX2 p80) | `kPortalChargeUpTime` = 360, 6 min if in seconds; item text says 10 | Moot: InstantPortalCharge is in the loadout. Vanilla unconfirmed |
| Collecting a Titan's soul | Within 5 min | Omoroth's can vanish; fish him up again after about 12 s (CX2 p49). Titan re-summon about 20 s (CX2 p72) | Not found | Touch the soul at once; a repeat fight recovers it |
| Fishing XP | Rod only | A grenade exploding in water also counts as a catch (CX3 p36) | Not checked | Plan on the rod |
| World-option levels | "Off to Chaos" | Not covered | Enum: Off, Low, Normal, High, Extreme. The menu text also has an unused-looking "Chaos" label | Five levels |
| No spawns near the Core | 12 tiles | 12 tiles (CX2 p95-96) | One constant is 20 tiles (400 squared); what uses it is unknown | 12, `verify` |
| Oracle Deck | Nine cards plus Thread of Fate | Thread of Fate plus nine cards (CX2 p77) | The Thread carries the deck's recipe (decoded) | Thread plus nine cards |

## System by system

| System | Claim | Verdict | Book or code value |
|---|---|---|---|
| SKILL | Combat XP follows the attack interval | Confirmed | 2.5 points x weapon cooldown per hit, about 2.5 a second for any weapon (CX3 p17-20) |
| SKILL | Guarding Shrooman Brute, Materializer as targets | Confirmed | CX3 p17, p19 |
| SKILL | Summoning trained by minion attacks | Confirmed | 1 point per minion attack; summoning gives nothing (CX3 p22) |
| SKILL | Explosives need an enemy | Confirmed | 1 point per enemy hurt; 2,006 to max; walls give none (CX3 p24-25) |
| SKILL | Mining needs 12+ damage | Confirmed | 1 point per hit of 12+; Great Wall, bombs and dug ground give none (CX3 p26-27) |
| SKILL | Running on foot only | Confirmed | About 1 point a tile (CX3 p28) |
| SKILL | Vitality | Confirmed, extra | Capped at 1,000 per kill; burn kills give none (CX3) |
| SKILL | Crafting with bridges | Confirmed | 2 points a bridge, about 15,000 crafts (CX3) |
| SKILL | Cooking by hand; gardening from mature plants, not robot arms | Confirmed | CX3 |
| TALENT | 8 per tree, 5 points each, 25 points, 200-coin reset | Confirmed | 1 point every 5 levels plus 5 at level 100. Only the top tier is open at first; lower ones open as you fill those above (CX3 p14) |
| COOK | Rare and epic multipliers; two golden crops x1.15 | Confirmed | Rare x1.25 in code |
| COOK | A repeated effect keeps the stronger | Confirmed | CX3 p62-67 |
| COOK | Food replacement rule by duration | Not covered | - |
| FARM | 10 min growth, 5x5 sprinkler | Confirmed | Seed Extractor 2 seeds per 40 s; 75% seed return (CX3 p62-67) |
| FARM | Golden 3% rising to 18% | Confirmed | Base 3% in code, +3% per talent point. CX3 p34 quotes only the talent's 15% |
| FISH | Fishing thresholds 20 to 280; rods not upgradable; optional minigame | Confirmed | CX3 p36-37; schools bite in 3-5 s |
| FISH | 40/60 split of fish and items | Not covered | - |
| FISH | Nets and catchers | Confirmed, extra | 8-12 min a catch (CX3) |
| PET | 30 min incubation, level 10, 9 rolled talents, 5 points | Confirmed | Level 10 needs 99,718 XP. Rows: 3 talents open, 3 more after one point, 3 after two (CX3 p43) |
| PET | 19 pets | Conflicts, explained | CX4 lists 17 (1.3.0.6). 1.3.1 added two; the decode has 19 |
| CATTLE | 30 meals; saddles | Confirmed | Meal every 10 min; a baby needs 8. Saddle +23.5%, Racing Saddle +43% over walking, so about 16% faster than the plain saddle (CX3 p68-72) |
| CATTLE | Two adults within 2 tiles | Not covered | - |
| VEHICLE | Return to inventory on death | Confirmed | CX2 |
| MAGIC | Mana sustain | Confirmed, extra | See Mana and barrier |
| SUMMON | 1 base minion, up to 11; Chieftain +2 | Confirmed | Decoded sums reach 11 (build-plans.md) |
| BOOM | No critical hits; bonuses do not raise wall damage | Not covered | - |
| BOOM | Own-blast reduction | Extra | Composite armor 80%; one tester found a stop near 90% (CX3 p25) |
| GEAR | Reinforce, repair, salvage | Confirmed | See Repair and reinforce |
| SET | 70 sets | Not comparable | CX4 p10 counts 56 armour sets; RD adds jewellery |
| SOUL | +10% health, armour and damage; Azeos beam on 10% of melee crits | Confirmed | The beam breaks your base blocks (CX2) |
| SOUL | Omoroth 3%, Ra-Akar 5% | Not covered | - |
| TRAVEL | Waypoints and portals share a network; waypoints can be moved | Confirmed | CX2 p80; CX3 p52 |
| AUTO | Generator needs no fuel | Confirmed | Code: range 25, lever 13, no use of fuel |
| AUTO | Drill diminishing returns | Not covered | - |
| SPAWN | Tile-count maths, 6 tiles from the player | Not covered | - |
| SPAWN | Materializer copies drop nothing | Confirmed | CX3 |
| NPC | Room rules, 25-35 min restock | Confirmed | 4 to 64 tiles. A gate does not close a room. Merchants stray at most 30 tiles from their bed (CX3 p49) |
| SEASON | Override setting | Not covered | - |
| MUSIC | Controller keys | Not covered | CX2 p75 and p93 give door tunes |
| DEATH | Bag in tombstone, hotbar and gear kept | Confirmed | See Death |
| WORLD | Hard: health x1.5, damage x2, boss loot x1.5 | Confirmed | Code |
| SAVE | Paths, zip shortcut | Not covered | - |

## Gaps filled

### Set bonuses for the three builds

All from CX4; page in brackets.

| Build | Set | Pieces and bonus |
|---|---|---|
| Summoner | Witch Doctor (10) | 3: minion attack speed +31.5% |
| Summoner | Chieftain (11) | 2: +2 minions |
| Summoner | Corrupt Warden (14) | 3: minion critical chance +15% |
| Summoner | Scholar's (16) | 2: minion damage +23.7% |
| Summoner | Grim (19) | 3: 48% of your magic damage bonus goes to minions |
| Summoner | Desert Guardian (20-21) | 2: minion damage +25%. 3: minions explode for 500% when they disappear |
| Drill | Warrior (10) | 3: melee attack speed +3.6% |
| Drill | Miner's (17) | 3: move speed +16% after mining. **5: 8% of mining damage added to melee** |
| Drill | Ancient Gem (35) | 2: 13% of mining damage added to melee |
| Drill | Rock and Stone rings | 2: mining damage +49 |
| Drill | Iron | 3: armour +19% at low health |
| Drill | Scarlet | 3: critical chance +3% per kill, up to 15% |
| Drill | Octarine | 3: attack speed rises as health falls |
| Drill | Galaxite, Solarite | 3: damage +12.7% and +23.6% at full health |
| Drill | Pandorium | 3: melee +80% until you are hit, move speed +14.3%; no armour |
| Drill | Core Commander | 2: damage aura +25%. 3: radioactive aura |
| Drill | Void-Fused | 3: stores 300% of damage taken (up to 800), then releases it |
| Any | Shadow | 2: damage +31.3% for you and allies. Drops from Oblidra (CX2 p92) |
| Any | Sentry | 2: +20% against bosses |
| Magic | Apprentice (10) | 3: 6% of barrier added as magic damage |
| Magic | Soaring (12) | 2: move speed +6.4%. 3: magic damage +23% briefly after a critical hit |
| Magic | Sorcerer (16) | 3: up to +26% magic damage by mana left |
| Magic | Arcane Monk (20) | 3: mana regeneration while casting +30%; no barrier on the pieces |
| Magic | Warped ring and necklace (35) | 2: 1% of barrier a second as mana |
| Magic | Moonbell | 2: mana absorbs 11% of damage |

### Mana and barrier (code, unless a page is given)

- Base mana 100. Regeneration 10 a second, starting 1 s after you stop casting. While casting it runs at 50%.
- A staff's secondary use costs twice as much. Staff costs run from 4 (Corrosion) to 56 (Corrupted Meteor) (CX3 p20).
- Magic barrier takes damage before health. It starts refilling 6 s after damage. Rate constant 0.1, **read as** 10% a second (inference).
- Minions reserve 27 mana at tome level 0, one less per level, with a floor of 15 at level 12 (matches CX4 p8). Efficient binding then takes off 40%.
- A curse lasts 8 s: minions deal 40% more to that target.
- Titan Breath: each beam hit raises cost and damage by 10%, up to 400%. It fades 2.5 s after the last hit.
- Mana Potion restores 30%, Greater Mana Potion 40%; 5 s cooldown.
- Moonstone: mana absorbs 58% of damage taken (83% at level 20).
- **Not known:** the order in which flat and percentage magic bonuses combine.

### Go-kart tracks

- **Kart race room**, Shimmering Frontier (CX2 p68, p76): hit the starting dynamo and finish before the gate shuts. Reward: Tome of Decay. The decode has the scene `PuzzleNCrystal1T3Kart`, at most one per world, so it can be missing.
- **Desert track** (CX2 p56): a Primitive Go-Kart may stand there. No reward is mentioned.
- Go-Kart Workbench (Galaxite Workbench): 70 Coral Wood Plank, 35 Galaxite Bar, 20 Scarlet Bar.
- Karts: Primitive 10 tin, 10 copper, 5 mechanical parts. Renegade 60 galaxite, 40 iron, 40 copper, 15 parts, 10 Strolly Poly Plate. Speeder 60 galaxite, 40 scarlet, 40 copper, 15 parts, 10 wool.
- No achievement depends on a race time.

### Expert Lure

- The decode gives it **no fishing bonus**. Its only use is calling Omoroth.
- Craft at the Sea titan shrine or the Ancient Hologram Pod: 1 Purple Lure, 20 Spicy, 20 Sweet, 20 Glowing, 20 Octarine Bar, 10 Ancient Gemstone.
- Off-hand, with an Octarine rod or better, cast into one of the five whirlpools. It is used up, so make two. Then put your real off-hand back (CX2 p49).
- Purple Lure: 10 coins, Fishing Merchant.
- Other lures (decode): Spicy bites 9% faster; Sweet +10% fish; Glowing +10% items; Green 7% speed and 7% fish; Red 8% speed plus a double chance; Purple rarity. Sticky doubles: 6.6% decoded, 11% in CX3 p37.

### World options

- Eight settings: biome chaos, ore density, tunnels, chambers, rivers, lakes, pits, ceiling holes.
- Five levels each: Off, Low, Normal, High, Extreme (code).
- Biome chaos sets how far biomes overlap and appear inside each other (game text).
- **Still unknown:** the effect of each level in numbers, and whether an extreme can block completion. Keep every option on Normal.

### Upgrade cost per level

CX3 p10. Each row lifts the item one level **from** the level shown. The coins add up to 4,347.

| From | Bars | Coins | | From | Bars | Coins |
|---|---|---|---|---|---|---|
| 1 | 2 Copper | 18 | | 11 | 18 Octarine | 240 |
| 2 | 3 Copper | 31 | | 12 | 20 Octarine | 269 |
| 3 | 4 Copper | 47 | | 13 | 23 Galaxite | 300 |
| 4 | 5 Copper | 66 | | 14 | 25 Galaxite | 332 |
| 5 | 7 Tin | 86 | | 15 | 28 Solarite | 365 |
| 6 | 8 Tin | 108 | | 16 | 30 Solarite, 1 Jungle Emerald | 398 |
| 7 | 10 Iron | 132 | | 17 | 33 Solarite, 1 Ocean Sapphire | 432 |
| 8 | 12 Iron | 157 | | 18 | 35 Solarite, 1 Desert Ruby | 468 |
| 9 | 14 Scarlet | 183 | | 19 | 38 Pandorium | 504 |
| 10 | 16 Scarlet | 211 | | | | |

- Upgrade Station: Scarlet Workbench, 20 Plank, 10 Scarlet Bar, 5 Iron Bar.
- Upgrading does not repair the item (CX3 p9).

### Repair, reinforce, salvage

- Salvage and Repair Station: Basic Workbench, 5 Wood, 5 Copper Bar.
- **Reinforce:** stats x1.15 and durability x2, for up to 50% of the item's materials (code). The bonus lasts only while durability is above the normal maximum, so do it at the arena door (CX3 p11).
- **Repair:** up to 100% of the material cost (code). Scrap Parts cost 5 coins from the Bearded Merchant.
- **Salvage:** returns 30-49% of materials (code).
- The item must be in the bag, not worn. Legendaries cannot be repaired, reinforced or salvaged, but can be upgraded (CX3 p9, p11).

### Portal

- Octarine Workbench: 50 copper, 50 iron and 50 octarine bars, 50 Coral Wood Plank, 15 Mechanical Part, 20 Ancient Gemstone (CX2 p45).
- Large creatures crush it, so wall it in.
- `kWayPointChargeUpTime` is 2, unit unknown; a moved waypoint's text says 10 minutes.

### Death

- The bag drops in a tombstone where you died. Worn gear, the hotbar and pouch contents stay with you (CX2 p7, CX3 p7).
- Up to 4 pouches of 5, 8 or 10 slots, so pouches protect loot.
- Worn gear loses 15% durability (code); RD adds 1 point more.
- Not covered: how several tombstones behave, or whether one expires.

## Still open

- Numeric effect of the world options; whether extremes are safe.
- Vanilla portal time.
- Everything marked "not covered" stays on one source.
