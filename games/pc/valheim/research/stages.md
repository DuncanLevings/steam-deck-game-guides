# Stages: Meadows to Deep North

Base game 1.0.32, solo, Very Hard, new world. Written 2026-12-31.

- **[D]** = read from the decoded game data or code (build 1.0.32). Unmarked numbers in tables are [D].
- **[W1]** to **[W12]** = published guides, listed at the end. Where they disagree with the data, the data wins and the conflict is listed.
- **[I]** = inference from the data, not seen in play.
- Boss and creature health is the base value, before the Very Hard modifier.
- Gear and food targets are recommendations built from what is craftable at that point. No guide used here was written for Very Hard.

## 1. The chain

### Fixed links

Each link is an item or key that has only one source [D].

| Needed for | Comes from | Why it is fixed |
|---|---|---|
| Copper and tin (first metal) | Eikthyr | Hard Antler makes the Antler Pickaxe, the first pickaxe |
| Smelter, kiln, portals | Burial Chambers and other core sources | Surtling Cores |
| Iron | The Elder | Swamp Key opens the Sunken Crypts. The key is not used up |
| Silver tools tier | Iron Pickaxe | Silver and obsidian need tool tier 2 |
| Finding silver | Bonemass | Wishbone. It only detects; it is not a tool requirement |
| Black metal, linen, windmill flour | Moder | Dragon Tear builds the Artisan Table, which leads to the Blast Furnace, Spinning Wheel and Windmill |
| Clearing mist | Yagluth | Torn Spirit builds the Wisp Fountain. The only wisp pickup in the data is the one lured by that fountain |
| Yggdrasil wood, black marble | Black Metal Axe and Pickaxe | Shoots need axe tier 4, giant remains need pickaxe tier 3 |
| Ashlands boat, ash protection | The Queen | Majestic Carapace builds the Artisan Press, which makes Ceramic Plates for the Drakkar and the Shield Core |
| Bloodgold (all Nord gear, the Intricate Key) | Fader | Kindled Ribs build the Eternal Pyre. Its lured Embers are the only Embers source, and Ember Charges are the only thing that breaks a petrified Gammeltroll |
| Kall Fimbulbringer | Three Mörkhalla loops | Each Intricate Key is used up; each loop gives one invasion and one Malicious Blood |
| Ending | Kall, third phase | Sacrificial Blood |

No boss altar checks that an earlier boss is dead [D]. The order comes from materials. Eight bosses in the usual order is agreed by W1, W2, W3, W6, W8 and W9.

### Can be moved

| Item | Earliest sensible point | Latest useful point |
|---|---|---|
| Haldor (belt, circlet) | As soon as found, Black Forest from 1,500 m out | Before iron hauling: Megingjord is worth the most there [W1] |
| Hildir and her three chests | Brenna after bronze or iron, Geirrhafa after silver, Zil and Thungr after black metal | Any time; needed for achievements and cosmetics |
| Bog Witch | From the Swamp | Before Mistlands, for feasts. One spice needs the final boss |
| Serpents, chitin, fishing | From the Karve or Longship | Any time |
| Frost Caves | With frost protection | After Moder; not needed for Moder |
| Forge of Potential | Any mountain stage | Any time; it destroys gear on failure (data.md D14) |
| Lord Reto and Dyrnwyn | After Flametal and a Bloodstone | Any time after |
| Lox and Asksvin taming, moose mount | Their biome | Any time |
| Deep North landing and first camp | As soon as a Longship and frost protection exist | See stage 8: little can be done without Embers |

Two boss positions have some give: Yagluth can be fought before every Plains upgrade is done, and Moder before the Frost Caves. Neither can be skipped.

### Where the biomes are

World radius is about 10,000 m; the code places biomes by distance from the centre [D].

| Biome | Distance |
|---|---|
| Meadows | centre, out to about 5,000 m |
| Black Forest | from about 600 m |
| Swamp | 2,000 to 8,000 m |
| Mountain | by height, not distance |
| Plains | 3,000 to 8,000 m |
| Mistlands | 6,000 to 10,000 m |
| Ashlands | southern edge, starting near 8,000 m due south |
| Deep North | northern edge, starting near 8,000 m due north |

## 2. Meadows

- **Entry:** start of the game.
- **Gather:** wood, stone, flint, resin, leather scraps, deer hide, feathers, honey (Queen Bee), raspberries, mushrooms, dandelions.
- **Build:** Workbench (10 Wood). Level 2 with the Chopping Block (10 Wood, 10 Flint); level 3 with the Tanning Rack (10 Wood, 15 Flint, 20 Leather Scraps, 5 Deer Hide). Cooking station, bed, fire, first Beehives.
- **Gear target:** Leather set (6 Deer Hide a piece, Workbench 2), Flint Axe, Flint Knife or Spear, Wood Shield, Crude Bow with Flinthead Arrows.
- **Food:** cooked boar and deer meat, honey, neck tail.
- **Enemies:** Boar, Neck, Deer, Greyling. After Eikthyr dies, Greydwarfs appear here at night; after The Elder, Brutes and Shamans too [D].
- **Places:** Eikthyr altars (3, within 1,000 m), abandoned villages, small stone circles. The "Dark Meadows" variant, 1,900 m or more out, adds Draugr and Elites around a village [D]. Treat it as swamp-level danger.
- **One-off things:** Curious Axe Head and Mysterious Axe Head from two kinds of buried Meadows chest. Together with 4 Wood they make the Early Axes.
- **Trader:** Hildir, see section 11.
- **Boss: Eikthyr**, 500 health, no resistances.
  - Found by the runestone at the start area.
  - Offering: **2 Deer Trophies**.
  - Drops 3 Hard Antler and the trophy.
  - Power: running, jumping and swimming use 60% less stamina.
- **Unlocks:** Antler Pickaxe (10 Wood, 1 Hard Antler).
- **Raids:** Necks and Boars until Eikthyr dies, then Greydwarfs until The Elder dies.

## 3. Black Forest

- **Entry:** Antler Pickaxe, leather, shield, bow.
- **Gather:** copper, tin, Surtling Cores (Burial Chambers), corewood, blueberries, thistle, carrot seeds, Greydwarf Eyes, Ancient Seeds, troll hide, bear hide.
- **Build in order:**
  1. Charcoal Kiln and Smelter (20 Stone and 5 Surtling Cores each).
  2. Forge (4 Stone, 4 Coal, 10 Wood, 6 Copper).
  3. Bronze Axe (tool tier 2) for birch and oak finewood.
  4. Portal pair (each 20 Finewood, 10 Greydwarf Eye, 2 Surtling Core).
  5. Cauldron (10 Tin), Mead Ketill (4 Tin, 6 Copper, 2 Leather Scraps), Fermenter (30 Finewood, 5 Bronze, 10 Resin).
  6. Cultivator and a carrot plot.
  7. Workbench 4 with the Adze (10 Finewood, 3 Bronze).
  8. Forge upgrades: Anvils (5 Wood, 2 Bronze) and Forge Cooler (25 Finewood, 10 Copper).
- **Gear target:** Troll set (15 Troll Hide, 3 Bone Fragments) for stealth and bow, Bear set (7 armour a piece) or Bronze set (8 a piece). Bronze Buckler for parrying, Finewood Bow, Bronze Mace or Atgeir. Troll Hide Cape optional.
- **Food:** Deer Stew 45/15, Carrot Soup 15/45, Queen's Jam 14/40 (health/stamina).
- **Meads to start:** Minor Healing, Minor Stamina, Poison Resistance (10 Honey, 5 Thistle, 1 Neck Tail, 10 Coal).
- **Enemies:** Greydwarf family, Skeletons and Rancid Remains, Ghosts, Bear (500 health), Troll (600, weak to pierce).
- **Places:** Burial Chambers (600 candidate sites), Troll Caves (200), Bear Caves (50), The Elder's altars (4, from 1,000 to 7,000 m).
- **Mini-boss:** Brenna in the Smouldering Tomb. See section 11.
- **Trader:** Haldor.
- **Sailing:** Raft (20 Wood, 6 Leather Scraps, 6 Resin) for short crossings only. The Karve (30 Finewood, 10 Deer Hide, 20 Resin, 80 Bronze Nails) is the first real boat, with cargo space.
- **Boss: The Elder**, 2,500 health, very weak to fire, immune to poison and spirit.
  - Found by vegvisir stones in Burial Chambers and ruins.
  - Offering: **3 Ancient Seeds** (Brutes, Shamans and nests).
  - Drops the Swamp Key and the trophy.
  - Power: 30% more health regeneration, plus faster chopping and mining. W3 and W9 give the chopping and mining figure as 60%.
- **Unlocks:** Sunken Crypts. Haldor adds Ymir Flesh and Thunder Stone. The Bog Witch adds Woodland Herb Blend and Corked Vials.
- **Raids:** Greydwarf raids stop. Draugr and skeleton raids start and last until Bonemass dies. Troll raids need The Elder dead **and** a Troll killed.
- **World change:** Misty Draugr in the Meadows at night, and the first chance to see Odin.

## 4. Swamp

- **Entry:** Swamp Key, Poison Resistance Mead, bronze-tier armour or better, a blunt weapon.
- **Gather:** scrap iron (crypt muddy piles, Antler Pickaxe is enough), Withered Bones, ancient bark, guck, bloodbags, entrails, ooze, turnip seeds, chain, roots.
- **Build:**
  1. Iron Axe and Iron Pickaxe (20 Iron each; the pickaxe is the silver gate).
  2. Stonecutter (10 Wood, 2 Iron, 4 Stone) for a stone base.
  3. Longship (100 Iron Nails, 10 Deer Hide, 40 Finewood, 40 Ancient Bark).
  4. Cauldron 2 with the Spice Rack (3 Dandelion, 2 Carrot, 5 Mushroom, 3 Thistle, 3 Turnip).
  5. Iron Cooking Station (3 Iron, 3 Chain) and Food Preparation Table (5 Iron, 20 Finewood, 15 Leather Scraps).
  6. Forge upgrades: Smith's Anvil (20 Iron, 5 Wood), Forge Bellows (5 Wood, 5 Deer Hide, 4 Chain), Forge Tool Rack (15 Iron, 10 Wood), Grinding Wheel (25 Wood, 1 Sharpening Stone).
- **Gear target:** Iron set (14 a piece, 60 Iron, Forge 2). Root Harnesk is worth keeping: its pierce resistance is used against Seekers two biomes later [W1, W2]. Iron Mace for the crypts and Bonemass, Banded Shield or Iron Buckler, Huntsman Bow.
- **Food:** Sausages 55/18, Black Soup 50/17, Turnip Stew 18/55, Serpent Stew 80/26 if a serpent has been killed.
- **Enemies:** Draugr, Draugr Elite, Blob, Oozer, Leech, Wraith (night), Surtling (fire holes), Abomination (800), Writhan (400, weak to slash).
- **Places:** Sunken Crypts (175 sites), Bonemass altars (5, from 2,000 m), fire holes (surtling cores and coal), infested trees.
- **Trader:** the Bog Witch, 3,000 to 8,000 m out. A Kvastur (700 health) roams near her hut and returns.
- **Hauling:** iron cannot go through a wooden portal. Ship it, or build the forge near the crypts.
- **Boss: Bonemass**, 5,000 health. Weak to blunt and frost, resists slash, strongly resists pierce and fire, immune to poison.
  - Found by vegvisir stones in Sunken Crypts.
  - Offering: **10 Withered Bones**.
  - Drops the Wishbone and the trophy.
  - Power: some blunt, slash and pierce resistance; blocking costs no stamina and returns 5. W2 names it the best power for The Queen and Fader.
- **Unlocks:** silver by Wishbone.
- **Raids opened:** wolves, skeletons, blobs, ghosts and wraiths, and Moder's drakes (until Moder dies). Surtling raids also need a Surtling killed, bat raids a Bat killed. The wolf raid can hit away from a base, in the Mountain and Plains.
- **World change:** Skeletons at night in most biomes.

## 5. Mountain

- **Entry:** Iron Pickaxe, frost protection (Frost Resistance Mead: 10 Honey, 5 Thistle, 2 Bloodbag, 1 Greydwarf Eye), Wishbone.
- **Gather:** silver, obsidian, wolf pelts and fangs, freeze glands, onion seeds, crystal, dragon eggs; in caves, fenris hair and claws and red jute.
- **Build:**
  1. Wolf Fur Cape (6 Wolf Pelt, 4 Silver, 1 Wolf Trophy) or Wolf Hide Chestpiece, to stop relying on mead.
  2. Workbench 5 with the Tool Shelf (4 Iron, 10 Finewood, 4 Obsidian).
  3. Cauldron 3 with the Butcher's Table (2 Ancient Bark, 4 Corewood, 4 Finewood, 2 Silver).
- **Gear target:** Wolf set (20 a piece, about 60 Silver), Frostner (30 Silver, 5 Ymir Flesh, 5 Freeze Gland, 10 Ancient Bark) or Silver Sword, Draugr Fang, Silver Shield or Serpent Scale Shield. The Fenris set (10 a piece) is the light option from the caves.
- **Food:** Wolf Skewer 65/21, Onion Soup 20/60, Eyescream 21/65.
- **Enemies:** Wolf, Drake, Stone Golem (800), Fenring (night), Bat, Ulv, Cultist.
- **Places:** Frost Caves (120 sites), drake nests (eggs regrow after 480 minutes), Moder altars (3, within 8,000 m), Forge of Potential (one per world, at least 2,500 m out, marked on the map once found).
- **Mini-boss:** Geirrhafa in the Howling Cavern. See section 11.
- **Boss: Moder**, 7,500 health. Weak to fire, immune to frost and spirit.
  - Found by vegvisir stones in mountain ruins and caves.
  - Offering: **3 Dragon Eggs** in three holders. An egg weighs 200 [W3] and does not teleport through a wooden portal. Carry one at a time or by cart, and pick the altar nearest a nest.
  - Drops **10 Dragon Tears** and the trophy.
  - Power: following wind, frost resistance, 300 extra carry weight, 10% more movement speed.
- **Unlocks:** Artisan Table (10 Wood, 2 Dragon Tear). Haldor adds Wider Pockets (1,000 coins, one inventory row). The Bog Witch adds the Scythe Handle, Toadstool, Fragrant Bundle and Mountain Peak Pepper Powder.
- **Raids:** drake raids stop. Fuling raids start and last until Yagluth dies.

## 6. Plains

- **Entry:** Artisan Table built, Wolf or fully upgraded iron armour, a good shield. Deathsquitos punish low health.
- **Gather:** black metal scrap, barley, flax, cloudberries, lox meat and pelts, needles, tar, Fuling Totems.
- **Build:**
  1. Blast Furnace (20 Stone, 5 Surtling Core, 10 Iron, 20 Finewood).
  2. Spinning Wheel (20 Finewood, 10 Iron Nails, 5 Leather Scraps).
  3. Windmill (20 Stone, 30 Wood, 30 Iron Nails) and Stone Oven (15 Iron, 20 Stone, 4 Surtling Core).
  4. Cauldron 4 with Pots and Pans (5 Iron, 5 Copper, 5 Black Metal, 10 Finewood).
  5. Barley and flax fields. Defend them.
- **Gear target:** Padded set (26 a piece: 30 Iron, 55 Linen Thread), Black Metal Shield, Black Metal Atgeir or Sword, or Porcupine; Lox Cape. **Black Metal Axe is required** for the Mistlands. The Black Metal Pickaxe (25 Black Metal, 3 Yggdrasil Wood) can only be made after the first Mistlands wood.
- **Food:** Lox Meat Pie, Blood Pudding 25/75, Bread, Fish Wraps 70/23.
- **Meads:** Medium Healing and Stamina, Fire Resistance Barley Wine.
- **Enemies:** Fuling (175), Berserker (800), Shaman, Deathsquito, Lox (1,000), Growth (tar pits), Vile (1,200, night).
- **Places:** Fuling camps, tar pits, Yagluth altars (4), Sealed Tower (3 sites).
- **Mini-bosses:** Zil and Thungr in the Sealed Tower.
- **Boss: Yagluth**, 10,000 health. Strongly resists pierce, resists fire, immune to poison.
  - Found by vegvisir stones in Plains ruins.
  - Offering: **5 Fuling Totems**. The altar in the data has five totem holders; its unused item-count field says 3. See conflicts.
  - Drops 3 Torn Spirits and the trophy.
  - Power: lightning resistance, 25 Farming skill, and 10% more damage [W3, W9].
- **Unlocks:** Wisp Fountain (10 Stone, 1 Torn Spirit, at a Stonecutter). Haldor sells Eggs (1,500 coins). The Bog Witch adds Grasslands Herbalist Harvest.
- **Raids:** Fuling raids stop. Seeker raids start (Black Forest, Plains, Mistlands, Ashlands, Deep North) and Gjall raids (Mistlands only), both until The Queen dies.
- **World change:** Fulings at night in the Meadows, Black Forest and Mountain.

## 7. Mistlands

- **Entry:** Wisplight (1 Silver, 1 Wisp). Wisps come to the fountain at night. Black Metal Axe. Padded armour, ideally with the Root Harnesk as the chest piece for pierce resistance [W1, W2]. A Longship, since the biome starts about 6,000 m out.
- **Gather, in this order:**
  1. Yggdrasil wood, then the Black Metal Pickaxe, then black marble and soft tissue from giant remains.
  2. Black Cores from Infested Mines: 5 each for the Black Forge, Galdr Table and Eitr Refinery, so **15** for all three [D, W2]. W1 counts 10 as the minimum and 25 as the full amount.
  3. A Dvergr Extractor from Dvergr crates. Damaging Dvergr property near their ward turns them hostile. Two published ways round it are ramming the ward with a cart, or letting Seekers or a Gjall clear the camp [W1, W2]. The route leaves the cart method out (section 14); the other method is plainly intended play.
  4. Sap Extractor (10 Yggdrasil Wood, 5 Black Metal, 1 Dvergr Extractor) on an Ancient Root.
  5. Sealbreaker Fragments from Infested Mines: **9**.
- **Build:** Black Forge (10 Black Marble, 10 Yggdrasil Wood, 5 Black Core); Eitr Refinery (20 Black Marble, 5 Black Metal, 10 Yggdrasil Wood, 5 Black Core, 3 Sap); Galdr Table (20 Yggdrasil Wood, 10 Black Metal, 5 Black Core, 5 Refined Eitr).
  - Black Forge 2: Cooler (5 Iron, 5 Copper, 4 Black Marble). Level 3: Vice (5 Iron, 8 Copper, 2 Mechanical Spring).
  - Galdr Table 2: Rune Table (10 Black Marble, 5 Yggdrasil Wood, 10 Refined Eitr).
  - Cauldron 5: Mortar and Pestle (8 Black Marble, 6 Finewood, 4 Corewood).
- **Gear target:** Carapace set (32 a piece) for melee, or Eitr-weave set (16 a piece) with Staff of Embers and Staff of Protection. Feather Cape (10 Feathers, 5 Scale Hide, 20 Refined Eitr) for falls; it makes fire hurt much more [W2]. Weapons: Mistwalker, Himminafl, Krom, Demolisher, Arbalest.
- **Grappling Hook:** 10 Yggdrasil Wood, 10 Refined Eitr, 4 Mandible, 1 Hook (Hook only from Dvergr chests). Make it here: the Mörkhalla entrance is high up [W10].
- **Food:** Misthare Supreme 85/28, Salad 26/80, Mushroom Omelette 28/85, Seeker Aspic and Yggdrasil Porridge for eitr.
- **Enemies:** Seeker (200, resists physical damage), Seeker Soldier (1,500, soft abdomen at the back), Gjall (1,500), Tick, Seeker Brood, Hare. Dvergr are neutral until provoked.
- **Places:** Infested Mines (240 entrance sites), Dvergr towers and excavations, giant remains, Infested Citadel (5 sites).
- **Boss: The Queen**, 12,500 health. Resists pierce, immune to spirit.
  - Found by vegvisir stones in Infested Mines, which point to a Citadel.
  - Offering: none for the first fight. The Sealbreaker (9 fragments, Galdr Table) opens the vault and is kept. She is already inside [D].
  - Later fights: 3 Seeker Soldier Trophies at the Hive Seat.
  - Drops 5 Majestic Carapaces and the trophy.
  - Regenerates when left alone; Poison Resistance Mead is the main prep item [W2].
  - Power: eitr regeneration doubled, no sneak stamina cost, poison resistance.
- **Unlocks:** Artisan Press (5 Black Marble, 5 Bronze, 1 Majestic Carapace), then Ceramic Plates and Shield Cores. Haldor adds Deeper Pockets (2,000 coins, a second extra row). The Bog Witch adds Herbs of the Hidden Hills.
- **Raids:** Seeker and Gjall raids stop. Charred raids (two kinds) start and last until Fader dies.
- **World change:** Seekers in older biomes at night.

## 8. Ashlands

Checked against W1 (full section), W2 (stage page plus the Ashlands, Fader and Lord Reto pages) and the data.

- **Entry conditions**
  - Drakkar: 100 Iron Nails, 30 Ceramic Plate, 50 Finewood, 25 Yggdrasil Wood. It is the only ship flagged as Ashlands-ready [D]. The boiling sea destroys the others.
  - Carapace armour or upgraded Eitr-weave with staffs at level 3 [W1].
  - Fire Resistance Barley Wine.
- **Sailing:** due south. Aim for the middle of the coast rather than its far ends [W2]. Bonemaw (1,100 health) hunts ships near the shore. Swimming builds heat, then does heavy damage. Bring repair wood.
- **Landing kit:** Stonecutter materials, a wooden portal, Shield Generator (5 Iron, 5 Copper, 1 Shield Core; the core is 1 Black Core, 1 Surtling Core, 5 Ceramic Plate) and bone fragments to fuel it. Cinder rain burns wood, so build in Grausten.
- **First goals, in order**
  1. Shield Generator and portal at the landing point.
  2. Molten Cores from Putrid Holes and other Ashlands sites.
  3. **Stone Portal** (30 Grausten, 10 Greydwarf Eye, 2 Molten Core). It lets every item through except Sacrificial Blood [D], so it ends metal shipping from here on.
  4. Flametal: from lava spires and lava leviathans (Black Metal Pickaxe). Basalt Bombs (1 Asksvin Hide, 1 Asksvin Bladder, 3 Proustite Powder for 5) make footing on lava.
  5. Charred Fortresses for gems, Bell Fragments and the Fader vegvisir.
- **Stations**
  - Black Forge 4: Metal Cutter (5 Black Marble, 5 Flametal, 5 Ashwood, 4 Charred Bone). Level 5: Gem Cutter (5 Flametal, 8 Ashwood, 2 Morgen Sinew, 1 Bloodstone).
  - The order of upgrades is free; only the count matters. Flametal gear needs level 3. Gem weapons, Dyrnwyn and every Nord cast need level 4.
  - Galdr Table 3: Unfading Candles (10 Black Marble, 3 Skeleton Trophy, 10 Refined Eitr, 15 Resin). Level 4: Feathery Wreath (8 Celestial Feather, 1 Asksvin Trophy, 10 Refined Eitr, 3 Ashwood).
  - Cauldron 6: Rolling Pins and Cutting Boards (8 Ashwood, 6 Finewood, 4 Flametal).
- **Gear target:** Flametal set (38 a piece), Ask set (28, medium) or Embla set (19, mage). Ashen Cape or Asksvin Cloak. Weapons: Nidhögg, Flametal Mace, Slayer, Ripper, then one gem variant. Mage staffs: Dundr, Staff of the Wild, Trollstav, Staff of Fracturing. Flametal Shield.
- **Food:** Mashed Meat 100/34, Fiery Svinstew 95/32, Scorching Medley 32/95, Spicy Marmalade 30/90, Marinated Greens and Sparkling Shroomshake for eitr, Piquant Pie and Roasted Crust Pie.
- **Enemies:** Charred Twitcher, Warrior (600), Marksman (200), Warlock (600); Morgen (1,600); Asksvin (800, can be tamed); Fallen Valkyrie (1,500); Volture; Lava Blob; Bonemaw. Charred stone spawners keep producing Twitchers until destroyed. Many resist pierce or ignore poison; spirit, frost and lightning work best [W2].
- **Charred Fortress:** 20 sites. Ways in: raise earth against the wall, or a Battering Ram (20 Ashwood, 10 Flametal, 2 Surtling Core) or Catapult (20 Ashwood, 10 Flametal, 1 Charred Cogwheel) [W1, D]. Each bell altar gives 2 to 4 Bell Fragments, so plan on three fortresses and hope for fewer.
- **Mini-boss chain: Lord Reto**
  1. A vegvisir in some Putrid Holes shows the first Mysterious Location.
  2. The three locations each exist once per world. The first two hold the Dyrnwyn tip and blade and point to the next.
  3. The third holds Lord Reto. He does not respawn. He drops the hilt.
  - Base health 2,500. W2 says he is always two-star, so 7,500, and that blocking him fails.
  - Dyrnwyn: 3 fragments, 20 Flametal, 1 Bloodstone, Black Forge 4.
  - He counts for the mini-boss achievement, with Brenna, Geirrhafa, Zil and Thungr [D].
- **Boss: Fader**, 25,000 health. Resists pierce, immune to fire and spirit.
  - Found by vegvisir stones in Charred Fortress towers. Three altars exist.
  - Offering: **3 Bells**, each 3 Bell Fragments at the Black Forge, so 9 fragments.
  - Drops 5 Kindled Ribs and the trophy.
  - His attacks wreck nearby buildings. Keep the portal well out of sight of the arena [W2].
  - Power: fire resistance, half the stagger build-up, faster adrenaline.
- **Unlocks:** Eternal Pyre (10 Stone, 1 Kindled Ribs, at a Stonecutter) for Embers. The Bog Witch adds Fiery Spice Powder.
- **Raids:** Charred raids stop. The next raids depend on Deep North kills, not on Fader.
- **World change:** Charred Warriors and Marksmen in older biomes at night.

**Make before leaving:** Eternal Pyre running at home, a stock of Embers, Snow Shovel (5 Finewood, 4 Flametal, 2 Embers, Black Forge 3), Grappling Hook, frost cape, Stone Portal materials (two sets), Frost Resistance Mead, Blast Furnace materials.

## 9. Deep North

Checked against W1 (Part IX), W3, W4, W5, W10 and the data. W2's own Deep North page is thin on the dungeon loop.

- **Entry conditions**
  - Any seaworthy ship; the Longship is enough. Due north, from about 8,000 m [D].
  - Freezing at all hours. One source of frost resistance is enough: Wolf Fur Cape, Lox Cape, Feather Cape, Ashen Cape, Asksvin Cloak or mead [W2].
  - Fader is not checked by the biome, but without his Embers there is no Bloodgold, so no Nord gear, key or final boss.
- **Dangers of the ground:** ice is slippery, floating ice damages ships, and deep snow must be cleared with the Snow Shovel before building [W1, W2, W11].
- **Landing kit:** wooden portal at once, then a Stone Portal so Petrified Tissue and Bloodgold can move. Bloodgold is marked non-teleportable for wooden portals; a Stone Portal takes it [D]. W1 says it does not; the code disagrees.

### The Deep North loop

1. **Seals** (400 health, weak to fire): Seal Pelt and Blubber.
2. **Ember Charges:** 2 Seal Pelt and 1 Embers make 10, at a Workbench.
3. **Winding Tunnels** (40 sites; pits under large village buildings). Collect Frostcores from the walls, moulds, larvae and Dead Pulp. Elakings drop the Intricate Key mould 20% of the time, Eyeless Ones 50%. Refuse piles can hold it too.
4. **Gammeltroll** (3,000 health; resists physical damage, immune to fire and spirit). Its body turns to stone. Break it with Ember Charges for Petrified Tissue. Do not kill one without charges in the pack.
5. **Blast Furnace:** Petrified Tissue becomes Bloodgold.
6. **Smith's Aprons** (5 Bloodgold, 8 Timberwood, 2 Moose Hide) for the last Black Forge level. Any four upgrades are enough for the Nord recipes' level 4.
7. **Frigid Kiln** (20 Stone, 10 Frostcore, 5 Ice): 5 Ice make 1 Liquid Frost. **Frost Foundry** (15 Iron, 20 Stone, 10 Frostcore).
8. **Cast, then foundry.** Each mould is used up by one cast. The cast goes into the Frost Foundry with Liquid Frost and comes out as the item.
9. **Intricate Key:** 5 Bloodgold and the mould at Black Forge 4, then the foundry.
10. **Mörkhalla** (40 sites). No building within the site. The way in is high up, so use the Grappling Hook [W10]. The inner gate uses up the key [D].
11. **Malicious Ice** at the bottom. Breaking it starts one Jotun invasion.
12. **Jotun invasion:** appears on the map in a Meadows, Swamp, Mountain, Black Forest or Plains area, at least 1,000 m from the centre and 400 m from another invasion. No time limit. At most three at once [D]. It freezes the area, so bring frost protection. Break the central ice for **1 Malicious Blood**.
13. Repeat 9 to 12 until there are three. Total: 3 moulds, 15 Bloodgold, 3 keys.

Farm an invasion before ending it: its Jotun respawn, and it is the easiest place for Nornathread, Leather Straps and the armour moulds [W1]. The central ice ends it.

### Stations, gear and food

- **Galdr Table 5:** Standing Loom (5 Timberwood, 10 Nornathread). Caller casts need level 3, the Cape of the Caller level 4.
- **Cauldron 7:** Smoker (5 Bloodgold, 6 Timberwood).
- **Armour:** Protector (44 a piece, heavy), Vanguard (34, medium), Caller (22, mage). Capes: Moose Hide Cape and Cape of the Caller (12).
- **Weapons:** most Nord weapons cost 20 Bloodgold, 10 Timberwood and the mould. Frostfire and Thunderblood versions cost the Nord weapon, 20 more Bloodgold and one essence.
- **Essences:** 3 Memorial Coal at an Ancient Altar in a memorial site (15 sites) call a Fallen Warrior (750 health). Each essence is listed at 50% [D]. W4 calls the rate low.
- **Mould sources:** village and lumber camp containers, granaries, buried memorial chests, tunnels, Mörkhalla. Vanguard, Protector and Caller armour moulds also drop from Krigen (3% each) or Hexen (5% each).
- **Food:** Meat In Bread and Seal Meat Soup 110/37, Smoked Moose Meat 105/35, Oat Milk 37/110, Pancakes 39/115, Fish Soup and Meatballs and Poteitr for eitr. Farm kale, oats and poteitr from local seeds.
- **Moose:** can be tamed and ridden; saddle at Black Forge 2 (4 Bloodgold, 5 Seal Pelt, 5 Timberwood, 15 Linen Thread).

### Enemies

Gammeltroll 3,000; Barka 2,200 (weak to fire); Moose 1,000; Seal 400; frozen Greydwarfs and Skeletons; Frysling 100 (Frostcore); Shadow 750 (night); Elaking 350; Eyeless One 1,400; Krigen 1,300; Hexen 800 (weak to fire); Imprisoned Dvergr 1,500; pulp blobs in Mörkhalla. Hexen drop a finished Intricate Key 10% of the time, which can save a mould.

### Raids

- Eyeless One and Elaking raid: after the first Eyeless One kill. Deep North only.
- Jotun raid: after the first Jotun kill. Most biomes, so home bases too.
- Both stop when Kall's third phase dies.

### Boss: Kall Fimbulbringer

- **Found:** the Aesir Passage (3 candidate sites). Vegvisir stones at the bottom of Mörkhalla mark it [W4].
- **Offering:** **3 Malicious Blood** in the Strange Bowl outside. This opens the gate for good.
- **First fight needs no more blood.** Kall is already placed inside the room, the same way The Queen is [D]. The second bowl, in his room, calls him again for 3 more. W2 says six for the first fight; the data and W1, W3, W4, W5, W8 and W10 say three.
- **Resistances:** resists pierce, fire, frost and lightning; immune to spirit; cannot be staggered [W2]. Blunt, slash and poison do full damage.

| Phase | Health | Notes |
|---|---|---|
| 1 | 10,000 | Chained, long melee reach |
| 2 | 7,000 | Sealed in ice. Calls Aspects of the seven earlier bosses, 1,500 to 3,000 health each. Each death takes 1,000 off him [W2] |
| 3 | 30,000 | Fire and frost added. Below 35% an unblockable spike volley [W2] |

- **Prep:** a blunt weapon is the safest pick, since no Aspect resists it [W2]. Frost resistance, best healing mead, three top foods.
- **Reward:** Sacrificial Blood and Crown Jewel. No trophy and no Forsaken power.
- **Unlocks:** Seasoning of the Gourd at the Bog Witch.

## 10. The ending and after

1. Carry the Sacrificial Blood to the Sacrificial Stones where the game began. **It cannot pass through any portal, stone included**, and the "portal items" world setting does not change that [D]. It is the only such item. Plan a voyage from the far north to the centre.
2. Place it on the central platform of the stones. A valkyrie appears; using "Journey to Valhalla" plays the ending and the credits.
3. The game then logs out [D]. The world stays playable, and the ravens say so in the closing text.

Do optional tidying first only if wanted: nothing found in the data closes after the ending.

**What is left afterwards**

- Crown of Valheim: 5 Bloodgold and the Crown Jewel, Black Forge 4, 50 armour. W1 says creatures stop attacking the wearer. The item carries a "Crowned" effect, but its behaviour was not confirmed.
- Northern Morning Fare: this feast needs Seasoning of the Gourd, so **The Gourmet and The Artisan cannot be finished before Kall**. The Master Chef can: feast platters are not on its list.
- The random Jotun and Elaking raids are over.
- Forge of Potential upgrades, remaining achievements, trophies, feasts, fish.
- Bosses can be fought again with fresh offerings.

## 11. Traders and mini-bosses

Three traders exist in the data. No fourth was found.

### Haldor (Black Forest, 1,500 m or more out)

Ten possible sites; the first one found is kept.

| Stock | Price | From |
|---|---|---|
| Megingjord | 950 | start |
| Dverger Circlet | 620 | start |
| Fishing Rod / 20 Bait | 350 / 10 | start |
| Barrel Hoops x3 | 100 | start |
| Yule Hat | 100 | start |
| Ymir Flesh | 120 | The Elder |
| Thunder Stone | 50 | The Elder |
| Wider Pockets | 1,000 | Moder |
| Egg | 1,500 | Yagluth |
| Deeper Pockets | 2,000 | The Queen |

### Bog Witch (Swamp, 3,000 to 8,000 m)

| From | Stock |
|---|---|
| start | Candle Wick x50 100, Love Potion x5 110, Fresh Seaweed x5 75, Cured Squirrel Hamstring x5 80, Powdered Dragon Eggshells x5 120, Pungent Pebbles x5 125, Ivy Seeds x3 65, Serving Tray 140 |
| The Elder | Woodland Herb Blend x5 120, Corked Vial x5 150 |
| a Serpent kill | Seafarer's Herbs x5 130 |
| a Writhan kill | Crown of Roots 3,000 |
| Moder | Scythe Handle 200, Toadstool 85, Fragrant Bundle x5 140, Mountain Peak Pepper Powder x5 140 |
| Yagluth | Grasslands Herbalist Harvest x5 160 |
| The Queen | Herbs of the Hidden Hills x5 180 |
| Fader | Fiery Spice Powder x5 200 |
| Kall | Seasoning of the Gourd x5 220 |

### Hildir (Meadows, 3,000 to 8,000 m)

- From the start: Simple Undyed Dress or Tunic 250, Simple Red or Purple Cap 150, Headband 175, Sparkler 150, Iron Pit 75, Barber Kit 600.
- Her map table marks the three sites below. Each returned chest opens more clothing; the third also opens Basic Fireworks (50).
- Her chests cannot go through a wooden portal.

| Chest | Holder | Place | Health | Weak / immune |
|---|---|---|---|---|
| Brass | Brenna | Smouldering Tomb, Black Forest, 3,000 to 8,000 m | 1,200 | blunt, frost / fire |
| Silver | Geirrhafa | Howling Cavern, Mountain, 1,000 to 8,000 m | 3,700 | fire / frost |
| Bronze | Zil and Thungr | Sealed Tower, Plains | 2,400 and 4,200 | not listed |

After each chest quest, a short raid with a weaker version of that mini-boss can occur. It drops no chest.

## 12. Raid timetable

The game rolls every 46 minutes, with a 20% chance each time [D]. World settings can change this.

| Raid | Opens | Closes |
|---|---|---|
| Boars and Necks | start | Eikthyr |
| Greydwarfs | Eikthyr | The Elder |
| Draugr and Skeletons | The Elder | Bonemass |
| Trolls | The Elder and a Troll kill | stays |
| Wolves, Skeletons, Blobs, Ghosts | Bonemass | stays |
| Surtlings / Bats | Bonemass and a kill of each | stays |
| Drakes | Bonemass | Moder |
| Fulings | Moder | Yagluth |
| Seekers / Gjall | Yagluth | The Queen |
| Charred (two kinds) | The Queen | Fader |
| Eyeless Ones | first Eyeless One kill | Kall |
| Jotun | first Jotun kill | Kall |

"Stays" means no closing boss is set in the data.

## 13. Conflicts

| Topic | Guides | Data | Used |
|---|---|---|---|
| Yagluth's totems | W1, W2, W3, W8, W9: 5. data.md D9: 3 | Five totem holders in the altar. The count of 3 sits in a field that holder-type altars do not use | **5**. D9 corrected 2026-12-31 after re-reading the altar code |
| Eikthyr's trophies | W6: 3 | 2 | 2 |
| Blood for the first Kall fight | W2: 6. Six other guides: 3 | Kall is placed in the room already | 3 |
| Sacrificial Blood in portals | W1: cannot | Its ordinary flag says it can, but the portal code blocks it separately | Cannot, in any portal |
| Bloodgold and Petrified Tissue in Stone Portals | W1: one key metal cannot (not named) | Stone Portal allows all items except Sacrificial Blood | Can |
| Wolf raid | W1: first wolf kill | Bonemass dead | Bonemass |
| Troll raid | W1: one Troll kill | The Elder dead and a Troll killed | Both |
| Black Metal Pickaxe | W1: 20 Black Metal | 25 | 25 |
| Eitr-weave Hood | W1: 15 Linen | 16 | 16 |
| Jotun drops | W4: leather scraps | Leather Straps | Leather Straps |
| Mountain terrain inside the Deep North | W2: yes | The biome code tests for Deep North before it tests height | Doubtful; do not route on it |
| Artisan Table stage | W7: Plains | Built from Moder's drop | After Moder |

## 14. Open items

- **Crown of Valheim effect.** Settled from code, see endgame.md: creatures that target the wearer flee, bosses excepted. Not tested in play.
- **Very Hard readiness.** No source used Very Hard. Gear targets are one step above what the guides call enough, where a step exists.
- **Cart against the Dvergr ward.** Two guides report it. In the code a ward reacts only to damage that has an attacker, and a cart's impact carries none (data.md D17), so the trick slips past the rule. Left out of the route as a likely loophole; Seekers or a Gjall clearing the camp is ordinary play. The owner can overrule this at the gate.
- **Aspects in Kall's second phase.** W2 says one appears for each Forsaken killed. In this route all seven are dead first, so it makes no difference.
- **BigRockClearing** (Black Forest, one per world) has no confirmed content. The ghost called The Void belongs to a disabled Deep North location, not to this clearing.

## 15. Sources

All read 2026-12-31. Captures are in `source-notes/walkthroughs/` (git-ignored).

| Id | Page | Author and date | Version | Reviewed | Missing |
|---|---|---|---|---|---|
| W1 | https://requnix.com/complete-valheim-guide-ashlands/ | David Allen, 2026-09-20, updated 2026-11-02 | 1.0 | All stage parts, Meadows to ending | Mod list details and link lists. Author plays with mods and a softer death penalty |
| W2 | https://valheim-guides.com/biomes/progression-guide, plus its pages on the Mistlands, Ashlands, Deep North, The Queen, Lord Reto, Fader and Kall | Not named, updated 2026-10-21 to 2026-11-23 | 1.0 | Progression, Kall and Deep North pages in full; the other five in part | Little on raids, traders and the ending |
| W3 | https://www.pcgamer.com/games/survival-crafting/valheim-biome-order/ | Andrea Shearon, 2026-09-09, updated 2026-09-11 | 1.0 | Full | Mistlands and Ashlands are resource lists only |
| W4 | https://allthings.how/valheim-deep-north-guide-working-through-the-final-biome-in-1-0/ | AllThingsHow Staff, 2026-09-10 | 1.0 | Full | Deep North only |
| W5 | https://pinehosting.com/blog/valheim-deep-north-progression-guide-bloodgold-morkhalla-kall/ | "Hecate", date not captured | 1.0 | Full | Deep North only |
| W6 | https://finalboss.io/valheim-how-to-follow-the-biome-progression-order-1-0-route | FinalBoss, 2026-09-10 | 1.0 | Nearly all | End of the Deep North part. General advice, one wrong count |
| W7 | https://valheims.com/progression/ | "Alex" | before 1.0 for the Deep North | All but the closing FAQ | Deep North. Several errors; weak |
| W8 | https://valheim.wikirealm.com/guides/boss-order/ | Valheim Wiki, 2026-09-19, checked 2026-10-14 | 1.0 | Full | Says it was compiled with AI help and not from play |
| W9 | https://gamerant.com/valheim-gear-biome-progression-guide-bosses/ | Marc Santos, 2026-09-11 | 1.0 | Full | Resource lists and powers; little method |
| W10 | https://www.dtgre.com/2026/09/valheim-1-0-guide-deep-north-progression-new-gear.html | DTG Reviews, 2026-09-09, updated 2026-09-10 | 1.0 | Deep North loop up to the boss | Closing sections. Deep North only |
| W11 | https://gamesfuze.com/guides/valheim-1-0-deep-north-complete-biome-guide/ | Andrés, 2026-09-09 | 1.0 | Full | Written at launch, before the boss was reached |
| W12 | https://www.techbloat.com/?p=1981159 | TechBloat Team, 2026-10-03 | 1.0 | Full | Repeats W3 |

- **Complete walkthroughs for 1.0:** W1 and W2 cover every stage. W3, W6, W8 and W9 cover the order of all eight biomes in less depth.
- **Shared origins:** W12 takes its Deep North route from W3, so it is not independent. W2 states its numbers come from the game files, so its agreement with [D] on figures is not independent evidence. No other shared origin was established.
- **Blocked:** mobalytics.gg (three pages) and games.gg returned HTTP 403 with a bot check on the first request. Not retried.
