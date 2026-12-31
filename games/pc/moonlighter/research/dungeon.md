# Dungeons, combat, companions and missables

Build 16760112 (`1.15.8`). Labels: **D** decoded (class::method, constant or prefab), **W** written (source named), **U** unclear.
Player-facing names from `data/en.json`: Merchant Pendant, Merchant Emblem (the catalyst portal), Merchant Mirror, Le Retailer (rival).
Scripts: `tools/dungeon-fn.cjs` (print a method), `dungeon-grep.cjs`, `dungeon-find.cjs` (prefab values by content), `dungeon-go.cjs` (by object name), `dungeon-script.cjs` (which prefab carries a script), `dungeon-items.cjs`, `dungeon-ids.cjs`.
Boss chests and the campsite were read from the install's own dungeon bundles (unpacked to scratch, deleted after).

## 1. Floors and rooms

All D, `.DungeonGenerator::GenerateDungeonCoroutine`, `FloorGenerationSaveInfo::ResetValues`, constants.

| Per floor | Floor 1 | Floor 2 | Floor 3 |
|---|---|---|---|
| Target rooms (plus the exit or boss room; can overshoot slightly) | 10 | 12 | 14 |
| Chest rooms | 2-3 | 3-4 | 4-5 |
| End room | miniboss | corrupted miniboss | boss |

- Always on every floor: start room, healing pool about halfway to the exit, Crazy Pete campsite, exit room.
- Healing pool capacity: Golem 100, Forest 250, Desert 450, Tech 800 HP.
- Once per run, on a random floor: one corrupted room with another dungeon's enemies.
- Desert only: one wave shrine room per run in the room with most enemies.
- Skeletons: 15% per room, at most 2 per floor. Mimics: 7% of wooden, iron and gold chests, never pink.
- Chest-timer rooms never generate (integer range 0 to 1, upper bound exclusive).
- The Wanderer: appears after 360 s on a floor, 720 s if gold is at or below half the current Pendant cost, never at 50 gold or less. **Never in a dungeon whose boss is already beaten**, nor once the boss room was entered. Confirms the forum comment in `web.md`. `.DungeonManager::OnGeneratedDungeon`, `::SpawnWanderer`.

**Secret rooms (D).** Four types:

| Type | Contents |
|---|---|
| Send-home chest | A chest that sends items to the shop |
| Wave shrine | Horde Mode |
| Wanderer nest | History I of that dungeon; taking it summons the Wanderer |
| Abandoned items | Loose dungeon materials from a fixed list |

- A fresh run picks 2 different types on 2 different floors: **2 secret rooms per full three-floor run, guaranteed; one of the 3 floors has none.** Which types is random, so no given type can be forced.
- In one long game session, floors chosen for earlier types are not cleared, so later runs can hold up to 4. Restarting the game resets it. This is a bug; do not route it.
- Host: a room whose only obstacle is a pit layout, never the start room.
- Tell: a particle effect on one pit tile for 1.3 s **each time you enter**. Any pit in that room works. No fall damage. Leave by the rope once enemies are dead.
- **No Secrets**: +1 on first drop into each secret room, 10 needed, counted across saves. About 5 full runs.
- **Horde Mode**: hold the action button on the shrine for 4 waves. Do not open the chest before wave 4 is beaten; closing it destroys the shrine. Wave 4 leaves a **pink chest** (`.EnemyWavesShrine::ChestSpawn`). W (sg-1712327712) agrees.
- Third-floor achievements (10 per dungeon) count each *generation* of floor 3. Returning through a saved Emblem portal does not count again.

## 2. Leaving

D, `.HeroMerchant`, constants. Cost = base x (1 + 0.5 per floor below the first). NG+ x5.6.

| Dungeon | Pendant F1/F2/F3 | Emblem F1/F2/F3 |
|---|---|---|
| Golem | 200 / 300 / 400 | 1,000 / 1,500 / 2,000 |
| Forest | 800 / 1,200 / 1,600 | 4,000 / 6,000 / 8,000 |
| Desert | 3,200 / 4,800 / 6,400 | 12,000 / 18,000 / 24,000 |
| Tech | 12,800 / 19,200 / 25,600 | 40,000 / 60,000 / 80,000 |

- **Pendant**: keeps the bag, ends the run. Works in combat and in a boss fight after the intro. Not in the final dungeon.
- **Emblem**: opens a two-way portal. The dungeon is stored exactly and stays through sleeping, shop days, saving and quitting. One return only. Entering any other dungeon discards it.
- Emblem needs a cleared room, no combat, not a secret room, not a live boss room.
- Unlocks: Mirror on reaching Golem floor 2, Emblem on reaching Golem floor 3. Le Retailer also becomes available at Golem floor 2.
- After a boss dies and its chest is closed, a free portal opens.
- **Going for supplies**: open the Emblem portal in the room **directly south of the boss room**. It counts when the portal opens. Not in the final dungeon.

## 3. Death

- **Lost (D, `.DungeonResultsPanel::EndResult`)**: everything in the bag outside the 5 pocket slots. **Kept**: pocket, equipped gear, gold. Lost equipment is offered for sale by Le Retailer. Trick weapons are always lost.
- Falls cost 5% of max HP.
- **There is no avarice without penalty**: die with every bag and pocket slot filled. A Fenix Amulet revive does not count as a death.
- **The death counter looks dead in this build.** Careful Merchant checks saved deaths > 40 at the ending (`.EndGameCinematic::PlayEndGameAnimation`). The saved number comes from `HeroStatistics.totalWillDeaths`, which only `RegisterWillDeathBy*` raises. **No code in the decompile calls those methods.** Support: Steam shows Careful Merchant at 13.1% and Hero or Merchant? at 13.0% (`raw/ach-steam.html`), so practically every finisher gets it.
- Caveat (U): a call by reflection or from a prefab event cannot be fully excluded. Tell players to stay at 40 or fewer, but do not build the route around deaths.
- So on the evidence nothing counts: not falls, the Wanderer, the tutorial or the DLC.
- The saved number is **not** reset by New Game+.
- Quitting before the results screen writes nothing, so it would avoid a count if there were one.
- Tutorial deaths restart the room and drop unsafe items (`.TutorialScene*::HeroMerchant_OnDieInScene*`).

## 4. Saving

D. The game writes its save (`SerializeGameSlot`) only when:

1. sleeping in the bed;
2. a shop session ends;
3. entering a dungeon at floor 1, or through the Emblem portal;
4. arriving back in town from a dungeon by any way, death included;
5. starting a Wanderer dungeon run or using its lift;
6. creating New Game+.

- No save between floors, at a boss, or on quitting. **Continue always starts in town**, never in the dungeon.
- Pause and quit work during a boss fight after the intro, not during death or transitions.
- Quitting mid-run returns to the moment of entry. **Lost**: loot, kill counts, potions found, Pete notes, secret-room count, time. **Restored**: entry bag, gold, potions. Achievements already unlocked on Steam stay.
- **Boss retry**: open the Emblem portal just before the boss, go to town (saves), walk back in (saves with the portal still stored). If it goes wrong, quit to menu and Continue: town, portal open again, boss untouched. The Emblem is paid once. W: `web.md` "Retry method" describes the same thing.
- This uses only the game's own saves, but it does undo a death. **Owner decision needed.** Without it, a failed attempt costs a new run and, for the perfect boss achievements, dying or leaving by Pendant before the kill still allows another try.
- Quitting after the kill but before the return to town also revives the boss, and loses the Janitor step.
- Slots: 4. NG+ copies into another slot and leaves the original, so keep one free.

## 5. Bosses

- **Golem King, Carnivorous Mutae, Naja and Energy Flux: one kill each per playthrough (D).** Once the kill is saved the room holds normal enemies and chests. NG+ brings them back. The Wanderer dungeon's boss can be refought.
- **Perfect rule (D, `.DungeonBossRoom::EnterRoom`, `::OnHeroDamaged`)**: set on first entry, cleared by the first damage call on you, even if it takes 0 HP.

| Event | Perfect kept? |
|---|---|
| Hit absorbed by the bed's shield, bonus HP or Barrier Amulet | **No** |
| Poison, burn or other tick; falling in a pit | **No** |
| Sword-and-shield block facing the attack | Yes: the check returns before damage. Contact with Naja and her projectiles are blockable |
| Rolling through an attack | Yes for normal attacks (intangible layer, D). U for every boss-specific hitbox |
| Companion hit | Yes |

- Golem King's fist, rocks and slime arm have **no** shield check. His beam does. Mutae's body contact has none; its spores do. **Energy Flux: every attack goes through the shared hit check, so all can be blocked by facing the boss with shield up**, and its beams only look for you on the normal layer, so a roll passes through (`.TeslaBoss::AttackHit`, `::WhileHalfCircleAttack`, `::CheckCollision`). Agrees with the Japanese guide in `web.md`. Blocks are limited: 6 at tier 5, then the shield breaks.
- **Janitor (D)**: the only test is that the Broom Spear is **the weapon in hand when the boss dies**. The last hit may be yours, a companion's or a poison tick. Order must be Golem, Forest, Desert, Tech. The count is global across saves.
- Broom Spear: 6 strength (11 with base) against 45 or more for tier 1. Weaken with the main weapon, then switch weapon set. Its enchantment adds 5 speed, not damage.
- Perfect and Janitor can be done in the same kill.

## 6. Scribe

D, `.CultureManager::DiscoverItem`, `::ResetCultureInfo`, boss chest and enemy prefabs.

- Needs **every Golem, Forest, Desert and Tech item: 32 + 31 + 27 + 26 = 116**.
- **Counts**: materials, artifacts, and 2 rings per dungeon. **Does not count**: the Merchant section (weapons, armour, potions, general rings), decorations, eggs, any DLC section.
- An item registers when it enters the bag, is equipped, or when you **open a chest containing it, even if you leave it there**.
- Every requirement is reachable again except the boss set:

| Dungeon | Only from the boss (all 100%) | Also only from chests |
|---|---|---|
| Golem | Golem King Energy Crystal (drop), Golem King Jottings, Golem Designs I-III, Golem History II-III, Golem King Amulet | Anti-Confusion Amulet: pink chests |
| Forest | Carnivorous Mutae Seeds (drop), Carnivorous Mutae Jottings, Forest History II-III, Carnivorous Mutae Amulet | Anti-Poison Amulet: pink chests |
| Desert | High Levitation Core (drop), Naja Jottings, Desert History II-III, Naja Amulet | Anti-Fire Amulet: pink chests |
| Tech | Flux Energy Jottings, Tech History II-III, Energy Flux Amulet | Anti-Electric Amulet: pink chests |

- History I also comes from the Wanderer nest.
- **Always open the boss chest and pick up the boss's own drop.** Opening registers everything, so bag space does not matter for the chest.
- Energy Flux has no unique drop in the prefab search. Items marked "no chest" otherwise all have a normal enemy that drops them.
- Finish inside one playthrough: NG+ checks the plus versions, so progress starts again.
- `web.md` flags this as highest risk (sg-2003054203: no longer unlocks after rings and DLC were added). **In this build the logic is sound**: DLC sections are exempt, and the check repeats on every later item and on load. The missing piece is most likely a ring. Final pop still to be confirmed while playing.

## 7. Crazy Pete, Healthcare System, Exterminator

- **Archeologist (D)**: 12 notes, 3 each in Golem, Forest, Desert, Tech. Every floor has a campsite and each gives the lowest unread note, so three floors of one dungeon give all three. Per save, and lost if you quit before returning.
- **Special Place (D, prefab `Camp` > `Camp_Corner` at +235, +127)**: walk into the **upper-right corner** of any campsite room. Works in the first dungeon. W: guide comments say "the corner".
- **Healthcare System (D)**: 20 HP potions dropped by the skeletons in rooms. Counts when it drops. Skeletons drop 90% of the time, 40% of that a potion, but **coins instead when gold is under half the Pendant cost**. Carry gold. DLC potions do not count.
- **Exterminator (D)**: walk over 100 small critters. Global count.
- Achievement counters are local or global as in section 12.

## 8. Companions

D, `.Enemy::SpawnFamiliarEgg`, `.FamiliarsManager`, `familiars` bundle.

- **Egg rule**: kill the required number. The kill that hits the number **always** drops the egg; every later kill has 50%. Not if you already own it, are hatching it, or have the egg in bag, chests or shop.
- The egg is taken from the bag or chests on arrival in town (`.FamiliarsYard::CheckEggItems`) and hatches in **3 days**. Equip at the sign of the farm east of the shop. One companion at a time.
- Damage: 20% of your strength per hit, except where noted.

| Companion | Kills | What it does | Attack every |
|---|---|---|---|
| Golem Turret | 10 | Shoots; good reach | 1.5 s |
| Flying Golem | 10 | Hits enemies and **brings dropped items** | 3 s |
| Blade Tree Sprout | 10 | Throws its leaf | 6.5 s |
| Wind Tree Sprout | 10 | Leaf gust, pushes | 3 s |
| Bard Puppet | 10 | **Heals 2% max HP, one charge per kill in the room, every 2 s.** No attack | - |
| Mother Golem | 10 | Sends elementals | 4.5 s |
| Recharger | 10 | 10% per corpse to make an HP potion of that dungeon's tier (I-IV) | - |
| Graaf Generator | 10 | Charging shock | 3 s |
| Mimic | 15 mimics of any kind | Bites, collects items, extra storage | 4.5 s |
| Golem / Forest / Desert / Tech Baby Slime | 35 of that slime | 4.5 s attack, and your main hits get 20% chance of stun / poison / burn / shock | 4.5 s |
| Gas Suit, Spike Chain (DLC) | 10 | See `dlc.md` | - |

- **Baby slime, Gas Suit and Spike Chain kills are never written to the save** (no save line for them, unlike the others). The 35 kills must happen in **one game session, without closing the game**. The others accumulate across runs.
- Strong: Bard Puppet for long runs, Golem Turret for steady damage, Mimic or Flying Golem for hauling. None changes a boss fight much.
- No Steam achievement for the 13 base companions. DLC: A Bigger Family needs the two DLC ones.

## 9. Rings

D, `.AmuletUtility`, `ChestGeneration::GenerateChestContent`, `*AmuletEffect` prefab values. The game calls them rings in text and Amulets in names.

- Source: **every pink chest holds one ring you do not own, up to 2 rings per run.** The 20% constant is loaded but unused.
- Pink chests: wave 4 of the shrine (certain), or 10% of floor 3 chests.
- Weights: that dungeon's Anti- ring 0.7, each general ring 0.2. With none owned the Anti- ring is 0.7 / 2.7 = **26%**; it rises as you own more general rings (keep them, do not sell).
- Boss rings are certain from the boss chest.

| Ring | Effect |
|---|---|
| Fenix Amulet | Revives once, then breaks |
| Emergency Attack | +50% attack under 20% HP |
| Emergency Defense | +30% defence under 20% HP, within the cap |
| Emergency Speed | +10% speed under 20% HP |
| Emergency Health | Potions +50% under 20% HP |
| Vampire Amulet | -20% attack, heals 2% of direct damage dealt |
| Barrier Amulet | +1 shield (absorbs one hit) each floor; falls cost 20% |
| Black Cat Amulet | No fall damage or slowing; -20% enemy drops |
| Luck Amulet | +20% enemy drops; -10% defence |
| Wanderer Amulet | +5% attack; 1% per attack to call the Wanderer |
| Anti-Confusion / Poison / Fire / Electric | Immune to that effect |
| Golem King Amulet | +20% HP, -5% speed |
| Carnivorous Mutae Amulet | +20% HP, -10% defence |
| Naja Amulet | +20% HP, -10% attack |
| Energy Flux Amulet | +20% HP, secondary attacks lose their double damage |

- Best on Very Hard by the numbers: Energy Flux Amulet if you rarely use secondaries, Golem King Amulet, Barrier Amulet, Fenix Amulet.

## 10. Weapons and armour

D, items, recipes, `.Weapon::OnMainAttackHit`, animation clips. Strength = 5 + weapon + enchantments. Combos are 3 hits, the third deals double. Every secondary deals double.

| Class | Seconds per hit 1/2/3 | Strength multiplier | Sustained damage | Secondary |
|---|---|---|---|---|
| Short sword | 0.58 / 0.50 / 0.75 | 1.00 | 2.97 | Shield block |
| Big sword | 1.17 / 1.17 / 1.33 | 1.25 | 1.91 | Spin, 1.3 s |
| Spear | 0.58 / 0.58 / 0.75 | 1.00 | 2.65 | Charge run |
| Gloves | 0.42 / 0.42 / 0.83 | 1.00 | **3.10** | Dash punch, untouchable |
| Bow | 0.58 each, no triple | 0.70-0.75 | about 2.3 | Charged shot |

- Sustained = weapon strengths per second, chaining as early as allowed (55% of the swing, spear 65%) and a full third swing. My arithmetic from decoded values, single target. Big sword hits a wide arc and costs 10 speed.
- Shield breaks after 2 / 3 / 4 / 5 / 6 blocked hits by tier; the count resets after 2 s.

| Tier | Plain path | Effect path | Big sword plain/effect | Bow plain/effect | Enchant per level (bow) |
|---|---|---|---|---|---|
| 1 | 20 | - | 25 | 15 | 7 (5) |
| 2 | 50 | 40 stun | 62 / 50 | 35 / 30 | 24 (18) |
| 3 | 150 | 110 poison | 185 / 135 | 105 / 77 | 25 (19) |
| 4 | 250 | 175 burn | 310 / 215 | 175 / 125 | 26 (20) |
| 5 | 400 | 300 shock | 500 / 375 | 300 / 200 | 31 (24) |

- Weapons take 3 enchantment levels, armour 1. Weapon effects trigger on 50% of main hits.
- Companion poison and burn deal 3 ticks of 20% strength at 0.5 s. U whether weapon effects use the same numbers. If so, the plain path is still equal or better at every tier and needs no luck; stun (tier 2) is the exception for control.
- The effect path is needed anyway for Weaponmaster.

| Armour set (3 pieces) | HP by tier 1/2/3/4 | Speed (base 185) |
|---|---|---|
| Fabric | 75 / 150 / 300 / 675 | +20 |
| Iron | 100 / 200 / 400 / 900 | 0 |
| Steel | 125 / 225 / 500 / 1,225 | -16, then -20 from tier 2 |

- Base HP is 100. **Armour gives no defence until enchanted**: helmet 15, chest 20, boots 5 (Iron Boots I: 15). With base 10 a fully enchanted set reaches the **50% cap**, halving every hit. That is worth more than a weapon level on Very Hard. Enchant armour first.
- 1 s of invulnerability after each hit taken.
- Suggested by the numbers: gloves or short sword and shield as main, bow as second, plain path; iron or steel, steel at tier 4 (+325 HP over iron for 20 speed).

## 11. Bag curses and the Mirror

D, `.*SlotAction`, effect prefabs. Player-facing text in `ITEMS/EFFECT_*`.

| Curse | Effect |
|---|---|
| Vertical position | Must sit in the top or bottom row |
| Horizontal position | Must sit in the left or right column |
| Fragile | Breaks after about 8 hits taken in total |
| Unknown | Item hidden until you leave |
| Destroyer (arrow) | Destroys the item in that direction on return to town |
| Alchemist (arrow) | Turns the item in that direction into a copy of itself on return |
| Purifier (arrow) | Removes the curse of the item in that direction at once, then its own |
| Rescue (arrow) | Sends the item in that direction to the shop at once |

- "Blocks an adjacent slot" and "becomes the neighbour" have text but are not in the active list.
- Wooden chests never curse items. Iron 90%, gold 90%, pink always.
- Best use: point an Alchemist arrow at a full stack of cheap goods. The whole stack becomes copies of the cursed item, up to its own stack limit. Rescue frees bag space.
- **Mirror**: pays a random 25-35% of the item's price per unit, at least 1 gold. Use only on overflow.

## 12. New Game+

D, `.StartGamePanel::UpdateSlotToNewGamePlus`, `::ResetShop`. Offered on a finished save, into another slot.

- **Kept**: gold, money in the bank (paid out), equipped armour as it was, equipment in the bag, rings (upgraded to plus), Pete notes, saved deaths.
- **Sold at half value into gold**: every other item in bag, shop chests, showcases, sale box, bed chest, Mimic storage. **Equipment and rings left in chests go too: carry them in the bag.**
- **Reset**: shop and town upgrades, decorations, companions and eggs, dungeon progress, bosses, playtime, quests, item prices, weapon collection, equipped weapon 1 (replaced by Training Short Sword +, the old one goes to the bag).
- Broom Spear + is given at the start.

| Factor | NG+ | NG+ after beating the DLC |
|---|---|---|
| Enemy HP / strength | x22.17 / x7.5 | x102.17 / x90.5 |
| Weapon strength and enchants | x20.07 | x80.5 |
| Armour HP | x10 | x102.17 |
| Potions | x8.5 | x202.17 |
| Values, recipes, Pendant | x5.6 | x5.6 |

- Every recipe becomes its + version. Pirate weapons (all five classes) are NG+ only. None is needed for the 67 achievements.
- **Counters.** Global across saves (Steam stats, not reset by NG+): total kills, Forest / Desert / Tech kills, Janitor, No Secrets, third floors, Healthcare, Exterminator, banker, sales, witch slime, money tree, thieves/visitors, Le Retailer purchases. Per save: **Golem kills (1,000)**, Pete notes, weapons, gold, endings. This agrees with the wiki and settles the contradiction in `web.md`.
- Kills count for the dungeon the **room** belongs to.
- "100%" unlocks by itself once the other base-game achievements are done.

## 13. Missable in one playthrough

| What | Deadline | Recovery |
|---|---|---|
| Perfect Golem King, Mutae, Naja, Energy Flux | Each boss's saved kill | NG+ or new save |
| Janitor: broom in hand, in order | Each boss's saved kill | Count is global: finish the next one needed on NG+ or a new save |
| Boss drop and boss chest for Scribe | Before leaving that boss room for good | NG+ or new save, but then all 116 again |
| Gotta go fast!: 10 h (36,000 s) | The final boss | NG+ restarts the clock |
| Careful Merchant: 40 deaths or fewer | The final boss | Counter appears inactive; not reset in NG+ |
| Going for supplies | Not missable in practice: the room south of the boss | - |
| Weapon sets, Scribe, 1,000 Golem kills, Pete notes | Before starting NG+ **on that slot** | The original slot stays playable |

Nothing else is lost: dungeons stay open after their boss, so floors, chests, pink-chest rings, secret rooms, campsites and kills can all be done later. After the boss is beaten the Wanderer also stops appearing there, which makes farming calmer.

## Open points

- U: no caller for the death counter (section 3). Settled only by dying more than 40 times, not worth it.
- U: whether rolling clears every Golem King and Mutae body hitbox; whether a held shield uses up blocks on Energy Flux beams.
- U: tick damage of weapon poison and burn; area size of each swing.
- U: whether Scribe pops with the DLC installed; logic says yes.
