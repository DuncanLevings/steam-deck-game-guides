# Loadout: B plus EpicLoot

Researched 2026-12-31 for Valheim 1.0.32: solo, Very Hard combat, new character and world. Nothing was installed or run here.

**Mods:** ValheimCommunityPatch, EquipmentAndQuickSlots (EAQS), Quick Stack, PlantEasily, MultiCraft, VNEI, Gizmo, Monstrum, Warfare, Armory, Wizardry, More World Locations (MWL), PlantEverything, MissingPieces, AchievementEnabler, EpicLoot. Versions are in `mods.md`.

**How to read this file**

- *Fact*: stated by a source in the last section. *Judgment*: my recommendation or inference. *Unknown*: not found.
- EpicLoot numbers come from its public source at commit `73697ce5` (2026-12-18). Its manifest says 0.16.3; the changelog lists only two fixes in 0.16.4. The names of the profile's settings were also found in the 0.16.4 file in `mods/` [S9]; **re-checked 2026-12-31 in that file:** the profile's setting names, the numeric defaults, the preset drop mixes, and the settings named for Achievement Enabler, Warfare, Monstrum and More World Locations. At Legendary, `minimal` has a lower top roll than `balanced` for 100 of the 154 effects compared, the same for 54 and higher for none. Loot tables were not re-read. The installed files win if they differ.
- Setting names in `code` are exact. Names the sources only describe are marked.

## Read first

1. **The modded flag is certain, not possible.** Jotunn's startup code sets `Game.isModded = true` [S7], and EpicLoot, EAQS, VNEI, MWL, MissingPieces and ValheimCommunityPatch need Jotunn. Combined with data.md D3, achievement progress is off for this loadout unless AchievementEnabler or the game's own bypass (D4) is active. mod-data.md M1 found the same in the packages.
2. **EpicLoot ships a preset for this case.** Its `minimal` balance template is described as reduced enchantment power for use with vanilla difficulty options [S1].
3. **Close versions of this combination have run together.** A bug list from 2026-12-27 covers EpicLoot 0.16.4, Valheim 1.0.32, Warfare 2.0.2 and Monstrum 1.7.2 among about 24 mods [S3]. It lists defects, but no failure to load. It also names other content packs, so it is not this exact set.
4. **Nothing found forces a change of loadout.**

## 1. How EpicLoot works

### Rarity (fact, S1)

| Rarity | Usual effects (80% / 18% / 2%) | Shard slots on a drop |
|---|---|---|
| Magic | 1 / 2 / 3 | 0 (90%), 1 (10%) |
| Rare | 2 / 3 / 4 | 0 (75%), 1 (25%) |
| Epic | 3 / 4 / 5 | 0 (50%), 1 (45%), 2 (5%) |
| Legendary | 4 / 5 / 6 | 0 (15%), 1 (55%), 2 (30%) |
| Mythic | 5 / 6 / 7 | 0 (5%), 1 (30%), 2 (40%), 3 (25%) |
| Ancient | 6 / 7 / 8 | 1 (20%), 2 (40%), 3 (30%), 4 (10%) |

Uniques roll one more effect than their rarity. By default set pieces come up at Legendary and above; the `Unique Item Drop Chance` text says uniques are Legendary by default, while the 0.16.0 changelog also gives them at Mythic and Ancient.

### Drops (fact, S1)

A kill rolls a number of drops, then an item set, then rarity. Stars raise all three. Chance of at least one drop from an unstarred creature, with the main rarity weights:

| Table | Biome of a normal creature | Drop chance | Main rarities |
|---|---|---|---|
| Tier0Mob | Meadows | 0% (needs stars) | Magic |
| Tier2Mob | Black Forest | 10% | Magic 50, Rare 47 |
| Tier3Mob | Swamp | 15% | Magic 24, Rare 73 |
| Tier4Mob | Mountain | 20% | Rare 75, Epic 24 |
| Tier5Mob | Plains | 25% | Rare 50, Epic 49 |
| Tier7Mob | Mistlands | 35% | Rare 15, Epic 70, Legendary 15 |
| Tier8Mob | Ashlands, Deep North | 40% | Epic 25, Legendary 65, Mythic 5 |

The biome column is the mod's rule for sorting creatures that have no table. Vanilla creatures are assigned one by one, so treat it as a guide. Tougher creatures use the elite version of a table, which can also drop shardstones.

| Boss | Items | Rarity weights (Magic to Ancient) |
|---|---|---|
| Eikthyr | 1 to 2 | 177, 20, 2, 1, 0 |
| The Elder | 1 to 3 | 59, 29, 10, 2, 0 |
| Bonemass | 2 to 4 | 20, 60, 15, 5, 0 |
| Moder | 2 to 5 | 0, 40, 50, 10, 0 |
| Yagluth | 3 to 6 | 0, 0, 80, 19, 1 |
| The Queen | 3 to 6 | 0, 0, 20, 70, 10 |
| Fader | 3 to 6 | 0, 0, 0, 80, 20 |
| Frozen King (final phase) | 4 to 7 | 0, 0, 0, 60, 35, 5 |

Bosses up to Fader also have a 50% chance of their own shardstone; no such table turned up for the Frozen King.

Each drop then becomes one of four things by relative weight: a finished item, an unidentified item, a shardstone or enchanting materials. By default a biome's gear appears only after that biome's boss is dead; before that, the drop becomes a lower item of the same type.

### Enchanting table (fact, S1 and S2)

Build cost: 10 fine wood and 1 surtling core, so the Black Forest is the earliest practical point (judgment). It starts with Sacrifice only. Every other feature is unlocked, then raised to level 7. Costs follow the biomes.

| Feature | What it does | First unlock |
|---|---|---|
| Sacrifice | Breaks magic items and trophies into materials; identifies items | Built in |
| Convert Materials | Raises material rarity (5 to 1, plus coins from Epic up), salvages junk | 20 wood, 4 bone fragments, 10 resin |
| Enchant | Makes a plain item magic at a chosen rarity | 5 Magic dust, 3 surtling cores, 2 copper |
| Augment | Rerolls one effect and offers choices (2 at first, up to 6) | 3 Magic shards, 3 surtling cores, 200 coins |
| Disenchant | Returns an item to plain | 5 surtling cores, 3 iron bounty tokens |
| Rune | Moves an effect into a runestone and onto another item | 5 surtling cores, 2 bronze |
| Storage | Holds materials (100 at first) | 20 fine wood, 10 resin, 50 coins |

- **Runestones are the brake on enchanting.** Each enchant costs 1 runestone of that rarity, plus 5 dust and 5 essence for a weapon. Sacrificing boss trophies gives them: Eikthyr 1 Magic, The Elder 1 Rare, Bonemass 1 Epic, Moder 2 Epic, Yagluth 1 Legendary, The Queen 2 Legendary, Fader 1 Mythic, Frozen King's drop 1 Ancient. Haldor sells them for 5 to 30 forest tokens.
- **Upgrades eat useful items.** Rune level 5 (the sixth step) takes 2 Sealbreakers, the top Enchant level takes 2 of the Frozen King's drop, and Sacrifice levels take trophies. The table refunds its upgrades when destroyed.
- **Trophies serve several systems.** Sacrifice, Warfare's Rune Power, Monstrum altars and MWL shrines all consume them. Keep the ones needed for display or summoning first (judgment).

### Shard slots (fact, S1)

Magic items can carry up to 4 slots. A shardstone's effect depends on its colour and the item type. Etched runestones fit the same slots. Brokkr's Gift adds slots up to the rarity's limit.

### Merchant and adventure mode (fact, S1 and S2)

Haldor gets extra tabs, so all of this starts when he is found.

- **Secret Stash:** one material offer per rarity each day (5 coins for Magic up to 1,000 for Ancient), Andvaranaut (1,998 coins, finds treasure chests within 20 m), Skuld's Thread (1,500, points to bounty targets within 100 m).
- **Gamble:** a few items of random rarity per day. Token offers guarantee at least Rare, Epic or Legendary.
- **Treasure maps:** refresh every 7 days. The only default source of forest tokens.

| Biome | Coins | Forest tokens | Distance from centre |
|---|---|---|---|
| Meadows | 100 | 5 | 0 to 3,000 m |
| Black Forest | 200 | 10 | 500 to 6,000 m |
| Swamp | 300 | 15 | 2,000 to 6,000 m |
| Mountain | 400 | 20 | 2,000 to 6,000 m |
| Plains | 500 | 25 | 3,000 to 6,000 m |
| Mistlands | 600 | 30 | 5,000 to 9,000 m |
| Ashlands | 700 | 35 | 8,000 to 10,500 m |
| Deep North | 800 | 40 | 8,000 to 10,500 m |

  Each chest holds 3 to 5 magic drops.
- **Bounties:** refresh every 7 days, and are the only default source of iron and gold tokens. Iron targets have 1 to 2 stars and double health; gold targets have 2 stars and triple health. Rewards run from 50 coins and 2 iron tokens (Meadows) to 1,600 coins, 20 iron and 14 gold (Deep North). With Very Hard on top, gold targets are real fights (judgment).
- **Tempering** (Hildir): 1 iron token (Epic and below) or 1 gold token per try to raise a rolled value, even past its normal maximum at falling odds.

## 2. EpicLoot balance settings

File: `BepInEx/config/randyknapp.mods.epicloot.cfg`. Most can be changed in game through the **Mod Config** button on the main or pause menu, which opens Quick Configure.

### Facts: section `Balance`

| Setting | Default | Options |
|---|---|---|
| `Balance Template` | balanced | `balanced`, `minimal`, `legendary` |
| `Item Drop Limits` | `BossKillUnlocksCurrentBiomeItems` | `Unlimited`, `BossKillUnlocksNextBiomeItems`, `PlayerMustKnowRecipe`, `PlayerMustHaveCraftedItem`, `CurrentBiomeGradualUnlock` |
| `Global Drop Rate Modifier` | 1 | 0 to 4 |
| `Star Loot Scaling` | 1 | 0 to 3 |
| `Item Drop Ratio` | 0.7 | 0 to 1, relative weight |
| `Items Unidentified Drop Ratio` | 0.1 | same |
| `Shard Stone Drop Ratio` | 0.2 | same |
| `Materials Drop Ratio` | 0.1 | same |
| `Set Item Drop Chance` | 0.15 | 0 to 1 |
| `Unique Item Drop Chance` | 0.1 | 0 to 1 |
| `Health Critical Enchantments` | true | off stops low-health effects, Instant Mead and Automatic Mead from rolling |
| `Transfer Enchants to Crafted Items` | true | keeps effects when a magic item is a recipe ingredient |
| `Elite Runestone Drops` | false | `Elite Runestone Drop Chance` 0.1 |
| `Gated Freebuild Mode` | `BossKillUnlocksCurrentBiomePieces` | also `Unlimited`, `BossKillUnlocksNextBiomePieces` |
| `Defer Chest Loot Roll` | true | rolls a chest when first read, using current boss progress |

The boss trophy, crypt key and wishbone drop modes only add drops for extra players, so they do nothing solo.

**Presets also set the drop mix** (item / unidentified / materials / shardstone): balanced 0.6 / 0.3 / 0.15 / 0.1, minimal 0.1 / 0.5 / 0.25 / 0.1, legendary 1.0 / 0.1 / 0 / 0.1. Pressing the preset in Quick Configure applies both. Changing only `Balance Template` in the file is not shown to change the mix, so check the four ratios.

**What `minimal` changes** (percent or points, at Epic, then at Ancient):

| Effect | balanced | minimal |
|---|---|---|
| Damage (`ModifyDamage`) | 2 to 3, then 5 to 6 | 1 to 2, then 3 |
| Armour (`ModifyArmor`) | 6 to 10, then 12 to 18 | 2 to 6, then 4 to 12 |
| Health (`IncreaseHealth`) | 8 to 14, then 14 to 20 | 3 to 6, then 6 to 12 |
| Life steal | 2.5 to 5, then 8.5 to 13 | 1 to 2, then 3 to 5 |
| Avoid damage | 4 to 8, then 7 to 14 | 1 to 8, then 1 to 14 |
| Carry weight | 70 to 100, then 150 to 175 | 10 to 20, then 16 to 36 |

### Facts: other sections

| Section | Setting | Default |
|---|---|---|
| `Enchanting Table` | `Upgrades Active` | true |
| | `Table Features Active` | all eight tabs |
| | `Temper Base Chance` | 0.5 |
| | `Temper Decrement Amount` | 0.15 |
| | `Temper Fail Downgrades Effect` | false |
| | `Temper Fail Destroys Item` | false |
| `Shardstones & Runes` | `Allow Rune Socketing` | true |
| | `Shard Stack Mode` | `Diminishing` (also `Blocked`, `Full`) |
| | `Shard Removal Mode` | `BreakValueless` (also `Free`, `BreakAll`, `Permanent`) |
| | `Rune Extract Mode` | `ReduceEnchants` (also `KeepItem`, `ReduceEnchantsAndRarity`, `DestroyItem`) |
| `Adventure` | `Adventure Mode Enabled` | true |
| | `Gated Bounty Mode` | `Unlimited` (also `BossKillUnlocksCurrentBiomeBounties`, `BossKillUnlocksNextBiomeBounties`) |
| | `Enable Bounty Limit`, `Max Bounties Per Player` | false, 5 |
| | `Remove Purchased Gambles` | false |

- **Crafting limits:** the levers found are the table tabs, table upgrades, costs in `enchantcosts.json` and the runestone supply. There is no per-boss cap on the rarity you may enchant among these settings.
- **World luck:** no setting by that name, or containing "luck", exists in this version's config code. The nearest are `Global Drop Rate Modifier` and `Star Loot Scaling`. Luck is also an effect on gear.

### Approved profile (owner, 2026-12-31)

Approved with the changes to the other mods: More World Locations trainers, port teleporting and blacksmith stones off; Achievement Enabler vanilla-only lists on and every cheat-mark clearing option off; Warfare's weapon achievement set to Vanilla. The values are settled; the reasons below are judgment.

Press the **minimal** preset first, then change the rest. Do it before the first drop: whether items already rolled are rescaled is unknown (socketed shardstones are).

| Setting | Value | Why |
|---|---|---|
| `Balance Template` | `minimal` | The author's own setting for vanilla difficulty. It cuts the damage, armour, health and life steal that cancel Very Hard |
| Four drop ratios | 0.1 / 0.5 / 0.25 / 0.1 (preset) | Most finds need identifying or crafting, so gear costs effort |
| `Global Drop Rate Modifier` | 1 | Unstarred Meadows creatures already drop nothing and Black Forest ones 10%. Fallback if gear outpaces the biome: 0.75 |
| `Star Loot Scaling` | 1 | Starred enemies are the hard fights on Very Hard and should pay |
| `Item Drop Limits` | `BossKillUnlocksCurrentBiomeItems` (default) | Loot never outruns the boss you still have to beat, and the guide can predict it. `CurrentBiomeGradualUnlock` is stricter but needs 200 kills (Meadows) up to 1,200 (Deep North) per biome |
| `Health Critical Enchantments` | false | Automatic meads and low-health bonuses remove the punishment for mistakes |
| `Shard Stack Mode` | `Blocked` | Stops stacking one strong colour |
| `Allow Rune Socketing` | false | Slots hold shardstones only. Etching at the table still works. Warfare already adds another power layer |
| `Rune Extract Mode` | `DestroyItem` | Copying a perfect effect costs the source item |
| `Temper Fail Downgrades Effect` | true | Pushing a value past its maximum carries a risk |
| `Gated Bounty Mode` | `BossKillUnlocksNextBiomeBounties` | Opens a biome's bounties once the previous boss is dead, which matches arrival |
| `Remove Purchased Gambles` | true | Coins from many added locations cannot buy endless rolls |
| `Transfer Enchants to Crafted Items` | true (default) | Armory upgrades consume the older armour piece; this carries its effects over |
| `Elite Runestone Drops` | false (default) | Keeps runestones tied to bosses and maps |
| `Set Item Drop Chance`, `Unique Item Drop Chance` | defaults | Rare finds are what keeps loot exciting |

If magic gear feels pointless by the Swamp, relax `Health Critical Enchantments` first, then `Allow Rune Socketing`. Avoid switching to `balanced`: it roughly doubles defensive rolls.

## 3. Interactions

### Do modded weapons get magic effects?

**Yes, without patch files (fact, S1).** `Auto Add Equipment`, `Only Add Equipment With Recipes`, `Auto Add Remove Equipment From Loot Lists` and `Auto Add Creatures To Loot Tables` are on by default. Gear is placed by the biome of its recipe materials or station. Creatures are placed by biome and health.

Reported gaps [S3]:

- **Warfare scythes** never appear as loot, though they can be enchanted.
- **Unknown materials:** gear made only from another mod's materials takes the biome of its crafting station, so it can be gated too early.
- **Creatures:** some modded creatures are sorted before their spawns exist and get the wrong table or none. `creaturesorter-report.txt` shows the result.
- **Loot mix:** with gear packs installed, utility items take a large share of drops.

Patches belong in `BepInEx/config/EpicLoot/patches`. None is needed to start. One optional patch, filing scythes with `Polearms`, is only worth it if the guide leans on them (judgment).

### Two socket systems

**They are separate and can both apply (facts from S1 and S4; overlap is my reading).**

| | EpicLoot shard slots | Warfare Runeforge |
|---|---|---|
| Starts | First magic item | Mistlands (station needs refined eitr and a Majestic Carapace) |
| Fits | Any magic gear with slots | Gems: Ashlands and Deep North weapons, boss weapons, elemental staffs from the Mistlands. Infusions: Mistlands gear and later, boss weapons, some utility items |
| Fuel | Shardstones from drops | Runes made from trophies, gems, essences |
| Limit | Up to 4 slots | One infusion per item, plus a gem or essence |

Warfare gives way to EpicLoot: infusions with a similar effect go inactive and the tooltip says why. Its resonance and essence combos also switch off [S9]. The switch is `6 - Compat / Defer to Epic Loot`. **Leave it on** so the two do not double up.

**Lean on EpicLoot for the whole route (judgment).** Treat the Runeforge as a late addition: gems, essences and infusions with no EpicLoot equivalent. Which infusions stay active is not listed, so read the tooltip before paying. EpicLoot runestones, EpicLoot runes and Warfare runes are different things; the guide must always say which.

### Mod by mod

| With EpicLoot | Facts | Advice (judgment) |
|---|---|---|
| EAQS | Loads after EpicLoot by its own soft dependency. EpicLoot hides quick-slot items from the sacrifice list and keeps its shard panel clear of the slots | Safe. Leave `Equipment Slots / Utility Slot Count` at 1: more slots means more magic items worn |
| Warfare | Filled quivers can be sacrificed with their arrows. One-per-set shards can be worn twice using a quiver (both S3) | Empty quivers before using the table. Do not use the double shard |
| Armory | Upgrades take the previous armour piece. EpicLoot's transfer drops effects the new item cannot hold, and a set or unique loses its set and name (S3) | Never use a set piece or unique as an upgrade ingredient |
| Wizardry | 1.3.1 keeps eitr cost reductions from EpicLoot. EpicLoot only rolls damage effects on staffs that deal damage | Works by design. Rarity on Wizardry sets is unverified |
| Monstrum | A Deep North bounty on frozen greydwarfs could not be finished with 1.7.2 because Monstrum removes the shaman. Since 1.7.3 the shaman follows the `Remove frozen greydwarves` setting | Turn that removal off, or skip that bounty |
| MWL | EpicLoot 0.15.5 improved load times beside large location mods. EpicLoot looks chests up by name | Chests with MWL's own names may hold no magic loot. Unverified |
| VNEI | Shows EpicLoot conversions, salvage and some sacrifices, not gear sacrifices | Do not rely on it for enchanting |

### Controller

- **EAQS:** LB + D-pad.
- **EpicLoot shard slots:** RT + X on the selected item (`Socket Overlay Gamepad Button`, `Socket Overlay Gamepad Modifier`).
- **EpicLoot abilities:** LT + right stick click, left stick click or X. On the Alternative 1 layout the modifier is LB, shared with EAQS. Use the Default layout (judgment).
- **Bug at the augment choice:** pressing B frees the list behind it, and a second augment destroys the first choice (S3). Always pick an effect, never back out.
- **Bug, cosmetic:** the shard slot panel shows plain yellow with a controller (S3).
- EpicLoot's readme still warns of gamepad issues beside inventory mods.
- VNEI's documented shortcuts are keyboard keys. Map them in Steam Input.

### Other EpicLoot 0.16.4 bugs worth a warning (S3)

- You cannot jump out of deep water against a dock or wall.
- Cancelling an augment lets you select effects that should be locked.
- Shipwreck chests never hold magic loot.

**Load order:** no source asks for a manual order; dependencies handle it.

## 4. Settings in the other mods

### Set before creating the world

World content is placed when an area is first visited, and locations when the world is made. Install all content mods first, launch once to create the config files, edit them, then create the world.

| Mod | Setting | Default | Proposal (judgment) |
|---|---|---|---|
| MWL | `0 - Features / Enable Trainers` | On | **Off.** Skill books sell up to +5 levels for 500 coins. No achievement id in our data is about skill levels |
| MWL | `0 - Features / Enable Traders` | On | On, with the stones removed (below) |
| MWL | `0 - Features / Use Custom Location YAML` | Off | Off. On reads quantities from `warpalicious.More_World_Locations_LocationConfigs.yml` |
| MWL | `0 - Shipment Ports / Enable Port Locations` | On | On |
| Warfare | `Crystal vein chance per zone`, `Dark Crystal vein chance per zone`, `Volcanic Crystal vein chance per zone`, `Glacier vein chance per zone` (`2 - Gameplay`) | 15%, 15%, 10%, 5% | Defaults |
| Monstrum | Altars (10, 15 and 12 per world) and Vegvisirs | on | Defaults. No quantity setting found |
| Wizardry | Mushroom groups appear only in unexplored land | on | Defaults |

Armory and EpicLoot place nothing that must exist at world creation, as far as the sources show. Repair commands exist for missed content (`warfare_veins`, `monstrum_locations`, and MWL's through Upgrade World), but a new world should not need them.

### Can be changed later

| Mod | Setting | Default | Proposal (judgment) |
|---|---|---|---|
| MWL | `0 - Features / Use Custom Trader Configs` | Off | **On**, then delete the `MWL_blacksmithStone_tier1`, `tier2` and `tier3` entries from `warpalicious.More_World_Locations_TraderItems.yml`. They push gear to quality 5, 6 and 7, past its normal maximum |
| MWL | `0 - Shipment Ports / Teleport To Ports` | Source code: On. Readme: off | **Off.** Check the generated file |
| MWL | `0 - Features / Enable Shrines` | On | Off is stricter; On is acceptable. Rare (5% of eligible sites), +5 to 20% regeneration or skill gain |
| MWL | `0 - Features / Enable Waystones` | On | On. Reveals 200 to 800 m of map |
| MWL | `Analytics / Enabled` | On | Off |
| Warfare | `5 - Loot / Boss weapons craftable` | Off | Off. Drop chances are 3 to 7% |
| Warfare | `2 - Gameplay / Craft all weapons achievement` | Vanilla | **Vanilla.** Takes effect after a restart |
| Warfare | `2 - Gameplay / Iron sledge and iron / crystal battleaxe versions` | Warfare | **Both.** Keeps the three vanilla recipes visible. Not strictly needed: Warfare's versions count for the achievement too |
| Warfare | `6 - Compat / Defer to Epic Loot` | On | On |
| Warfare | `1 - General / Monstrum items in recipes` | Auto | Auto |
| Warfare | "Skulds Wager failure consumes the binding" (`4 - Balance`) | Off | Off. Turning it on is an optional extra risk |
| Monstrum | `Remove frozen greydwarves` (`3 - Creatures`, Deep North) | Off | **Off**, so EpicLoot's Deep North bounty can be finished |
| Monstrum | `Serpent rework` (`3 - Creatures`, Ocean, Serpent) | On | On. Makes sea travel harder |
| Monstrum | `Enable vanilla Bear`, `Enable Black Bear` (`3 - Creatures`, Black Forest, Black Bear) | On | Both on. The vanilla Bear must stay: with it off, recipes ask for Black Bear parts instead |
| Armory | Every recipe is editable | - | Defaults. Ymir's Belt (+300 carry weight) is a large easing: the guide should make it optional |
| Wizardry | `2 - Set eitr`: `Black Forest`, `Swamp`, `Mountain`, `Plains`, `Mistlands` | 10, 15, 20, 25, 30 | Defaults (0 turns one off). The changelog's 1.3.1 values replace the 20 to 40 still in the readme table |

Shrine and waystone toggles destroy those objects on load when off, so switching them off and on again may not restore them.

**Version freeze:** Monstrum 2.0 is announced for 29 January 2027, and major versions of Armory and Wizardry are planned. Stay on the versions in `mods.md` for the whole run.

## 5. Achievements

### What can stop or distort progress

| Cause | Mods | Effect |
|---|---|---|
| Modded flag | Any mod using Jotunn (see Read first) | All progress stops without a bypass (D3, D4) |
| Longer "all of X" lists | Warfare, Monstrum, Armory, Wizardry, MissingPieces, PlantEverything, EpicLoot, MWL | More weapons, items, pieces, foods and trophies may be required (D7) |
| Hidden vanilla recipes | Warfare | Hides three vanilla weapons and the vanilla gem weapons from crafting |
| Cheat commands | EpicLoot spawn commands, VNEI's `Allow Cheating` | Mark the character or items as cheated. Never use them |

**Weapon achievement (AllWeaponCraft):** Warfare's own setting text settles how hidden recipes count [S9]. With `Craft all weapons achievement` on **Vanilla**, Warfare's extra weapons are not required, and a vanilla weapon whose recipe Warfare hides counts when you make Warfare's version of it: a gem or Nord essence socketed at the Runeforge, or its iron sledge and battleaxes. **Superseded 2027-01-01:** the prepared folder now sets `Vanilla gem weapon recipes` to On, so gem and essence weapons are made at the Black Forge as in the base game (setting text; `AchievementCredit.Taken` steps aside when it is on) and the Runeforge stays optional. `Tree tool tiers` is off for the same reason: it would ask for an Ashlands axe on northern trees. Without the first setting, the **Runeforge is required for this achievement** even though the guide leans on EpicLoot for power (judgment from that text). Untested: how this works together with `VanillaOnlyRequirements`, which edits the same list.

**Kill lists:** Monstrum's creatures are not marked for the kill achievements in its files (mod-data.md M3), so the kill lists should stay vanilla either way. The frozen greydwarf and shaman share their name with the ordinary ones in our game data, and the list keeps one entry per name. Monstrum removing them should not block the kill achievements (judgment from data).

### AchievementEnabler settings

File: `BepInEx/config/MidnightsFX.AchievementEnabler.cfg`. Defaults come from a file generated by 0.5.1 in a public repository [S6]. All the names are also in the 0.5.2 file in `mods/` [S9]. 0.5.2 only lists a compatibility update to 1.0.21, so 1.0.32 support is unconfirmed.

| Section | Setting | Default | Use |
|---|---|---|---|
| `General` | `Enabled` | true | true |
| `Achievements` | `VanillaOnlyRequirements` | false | **true** |
| `Achievements` | `BackfillAchievementStats` | true | **false.** It would copy in progress made while the game had achievements switched off. A new character with the mod from the start has nothing to recover |
| `Achievements` | `KeepBestStats` | true | true. It only protects real records |
| `CheatFlags` | `ClearCharacterCheatFlag` | true | **false** |
| `CheatFlags` | `IgnoreWorldCheatFlag` | true | **false** |
| `CheatFlags` | `ClearItemCheatFlagOnLoad` | true | **false** |
| `AchievementsPanel` | `ShowAllRequirements` | false | Owner's choice. Shows which items are still missing |
| `AchievementsPanel` | `ShowSecretAchievements` | false | false (spoilers) |

**Check the log once.** The mod can fail to record vanilla content before the lists are built, and then leaves them long. Its message starts with "Vanilla content was not recorded" [S9]. If it appears in `BepInEx/LogOutput.log`, the vanilla-only option is not working.

**Limit of these settings:** they do not bring back the game's own cheat checks. The changelog for 0.3.0 says cheats stop affecting achievements and new items are no longer flagged, and there is no switch for that part. With clearing off, old marks stay visible but do not block progress. Playing clean relies on not using commands.

The game's own bypass (D4) would also lift the modded flag, but it has no vanilla-only list, so AchievementEnabler is the better fit (judgment).

## Open

- **First launch:** confirm that all mods load on 1.0.32, and that progress counts, with an early, easy achievement before investing hours.
- **Weapon achievement:** test that Warfare's `Craft all weapons achievement` and AchievementEnabler's `VanillaOnlyRequirements` agree. Warfare's text also mentions a similar Wizardry option; none was found in Wizardry 1.3.2.
- **Section names:** read from the mods' code (mod-content.md). Compare them once with the generated files.
- **Infusions:** settled, 45 of 100 go inactive; the active ones are listed in mod-content.md.
- **MWL chests:** whether they receive magic loot.
- **Difficulty:** the effect of this profile on Very Hard is reasoned from numbers, not played.
- **Steam Deck:** still open from `mods.md`.

## Sources (read 2026-12-31)

| Id | Source |
|---|---|
| S1 | EpicLoot source and config, `github.com/RandyKnapp/ValheimMods`, commit `73697ce5`: `ELConfig.cs`, `BalancePreset.cs`, `AutoAddEnchantableItems.cs`, `Bounties.cs`, `PendingChestLoot.cs`, `loottables.json`, `enchantingupgrades.json`, `enchantcosts.json`, `adventuredata.json`, `biomedata.json`, `itemsorter.json`, `magiceffects.json` (minimal, balanced). Readme and changelog of 0.16.4 |
| S2 | EpicLoot wiki on Thunderstore: enchanting table, adventure mode, loot rolling, config patching. Parts are older than 0.16; S1 wins where they differ |
| S3 | EpicLoot GitHub issues 777, 778, 779, 784, 785 (2026-12-27). User reports, some read from code only |
| S4 | Warfare 2.0.4, Monstrum 1.7.4, Armory 1.5.2 and Wizardry 1.3.2 readmes and changelogs; Therzie Mods Wiki (Runeforge, veins, Monstrum locations, console commands) |
| S5 | MWL 5.5.0 readme and changelog; source `github.com/jneb802/MoreWorldLocations_All` (`BepinexConfigs.cs`, `PortInit.cs`, `Analytics.cs`, trader YAML) |
| S6 | AchievementEnabler 0.5.2 readme and changelog; config generated by 0.5.1 in `github.com/barrrettt/valheim` |
| S7 | Jotunn source `JotunnLib/Main.cs`, `github.com/Valheim-Modding/Jotunn` |
| S8 | EAQS 3.2.3 and VNEI 0.17.6 readmes and changelogs |
| S9 | Text strings read from the DLLs in the pack's `mods/` folder (EpicLoot 0.16.4, Warfare 2.0.4, Monstrum 1.7.4, Wizardry 1.3.2, AchievementEnabler 0.5.2, MWL 5.5.0). Read as data, never run. Strings show a name exists, not its section or default |

Warfare's Thunderstore wiki only points to a Google sheet, which was not opened. GitHub code search hit its rate limit near the end; the missing names came from S9 instead.
