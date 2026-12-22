# To confirm — Core Keeper

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-mods
- **Question**: The full set of mods hasn't been run together on a Deck. Whether every one loads, and what frame rate they leave, was researched but not tested.
- **Tried**: device-compat.md, mods.md; no report of this set on a Deck

### 00-setup-app-switching
- **Question**: R4 switching was checked on the Deck with another Proton game, not with Core Keeper.
- **Tried**: checked on the Deck with another Proton game

### 00-setup-controls
- **Question**: No source gives the Deck's default use of R4 in this game or a tested preset for this version.
- **Tried**: device-compat.md; no tested preset found

### 00-setup-test-world
- **Question**: Pausing in a solo world and waking from sleep have no reliable report for this version.
- **Tried**: game code (keeps running without focus) and player reports; no answer for this version

### 00-setup-backup
- **Question**: The Proton folder path is worked out from the Windows path and Steam's standard layout.
- **Tried**: Windows save path plus Steam's standard Proton layout

### 00-setup-character
- **Question**: The option numbers come from the order in the game's data, which should match the menu order.
- **Tried**: option order in the game data (achievement-methods.md)

### 03-clay-caves-big-larva
- **Question**: Whether a Big Larva can be talked to without the larva disguise is unknown. The decoded game files give it an interaction and show no gear check, but no source reports doing it undisguised.
- **Tried**: creature data has an interaction and no gear check; guides

### 09-seasons-one-cherry-trees
- **Question**: Whether planted trees far from you still count is unknown: the achievement text only says to plant 10. The steps avoid the question by planting them side by side.
- **Tried**: achievement text, game code, Codex II p.9

### 21-metropolis-cards
- **Question**: The rooms of a city are drawn at random. We checked the game's data, two books and player reports and couldn't settle whether every world has a working Vending Machine and a sewer.
- **Tried**: scene data, Codex II p.47, Codex IV p.65, player reports

### 23-morpha-and-blue-hole-cobra
- **Question**: Our sources place it in the Blue Hole in the Sunken Sea. The game's files give no distance, and our books don't list it. Where it usually lies?
- **Tried**: scene data gives no biome or distance; Codex II and IV

### 28-desert-secrets-ancient-pickaxe
- **Question**: The game's files allow one of these shrines at most and don't promise it, and no map marks it. Whether every world has one?
- **Tried**: scene data (one at most), Codex II p.56

### 30-frontier-arenas
- **Question**: The game's files hold the giant shell and its necklace, but not whether every world has one.
- **Tried**: scene list, Codex II p.66

### 36-core-commander-commander
- **Question**: After a lost fight, whether the large crystal comes back or you need the merchant's idol.
- **Tried**: Codex II p.73-74 and its merchant lists

### 42-veil-crux-temple
- **Question**: Players report that placed scepters can't be taken back, and the game's data marks them as locked in place. Not tested here.
- **Tried**: game data (locked in place), player guides (gap-research.md)

### 43-breakers-reach-relucite
- **Question**: Which station shows the extra relucite tools, and what they cost, wasn't recorded in the research.
- **Tried**: mod-data.md; the mod isn't installed on this PC

### 45-credence-figurines
- **Question**: No source says how a creature that dies is replaced.
- **Tried**: Codex II p.93-94, scene list

### 48-colonel-sonora-colonel
- **Question**: Read from the mod's files, not tested: whether Hard doubles her rockets, grenades and fire and the soldiers' dash, and whether the oath keeps the soldiers calm while you beat them.
- **Tried**: the mod's files (apostles.md)

### 51-eggs-two-pet-colours
- **Question**: Four colours of one of the six extra species may also earn this, because they have only four each. The mod files show the four colours but not how the achievement counts them. Use the slimes.
- **Tried**: the mod's files and the game's colour count (pet-tree.md)

### Worded as open in the handbook (no step depends on them)
- **15-seasons:** do cherry trees planted far apart all count? Same question as 09-seasons-one-cherry-trees.
- **18-balance-changes:** do bonuses the balance mod adds or removes also show on upgraded copies? Check: upgrade a Jailor's Ring once and look for minion critical damage.
- **21-prehistoric:** does the Scale wing's flight work in play? The mod's own log text asks for a check.
- **22-pet-trees:** does a back button bound to the P key work while the game is in controller mode? The mod only maps keyboard and mouse.

### Known limits, not stated as fact in the guide
- Portal charge without the instant-charge mod: the code constant is 360 seconds, the game text says 10 minutes.
- Does attack speed quicken drills? No readable answer in the files.
- Does Hard double radiation damage? The data value is 80.
- Cobra's prices, and where Pumpkin Coins are exchanged.
- Slime respawn cycle of 15 to 22 minutes: one fan site only.
- No source shows a solo Hard clear with any of the three builds.

## Resolved

- **How near you must be for machines, crops, pots and incubators to run:** within 100 tiles (plus a 9-tile margin); nothing found that catches up afterwards. Game code: `DisableEntitiesSystem` in Pug.Other.dll. 2026-12-22
- **Clay Caves fish:** plain water there uses the blister head table (power 20), the same fish as the hive's acid pools (power 60). Guppies, Gem Crab and Rock Jaw live only in the Undergrounds. Game data: fishing table in resources.assets; Codex II p.17. 2026-12-22
- **Pinegrapple seeds:** Sunken Sea jellyfish, about 1 roll in 24 (game data). **Tower Shell Necklace:** the giant shell in the Frontier (Codex II p.66). 2026-12-22
- **Momo and Dave the Diver:** Lounging Egg is Momo, Rubbery Egg is Dave (game data: PetMomoEgg, PetDaveEgg). 2026-12-22

- **Oracle Deck:** needs the Thread of Fate, which carries the recipe. Game data; Core Codex II p.77. 2026-12-21

- **Oracle Card Metropolis:** Vending Machine in the Forlorn Metropolis, Sunken Sea. Game data; Core Codex IV p.65 (listed at 3,988 coins). 2026-12-21
- **Veil Crux temple:** needs Blightbloom Scepter, Runestone Scepter, Pandoric Scepter, Abyssal Scepter, Hollowcore Scepter. The Pandoric Scepter is crafted at a Rift Statue in the Passage, so the temple comes after reaching the Passage. Game data; Core Codex II p.76. 2026-12-21
- **Prince Slime egg:** guaranteed King Slime drop (Oozy Royal Egg). Game data. 2026-12-21

<!-- Move entries here when settled: answer, source, date. -->
