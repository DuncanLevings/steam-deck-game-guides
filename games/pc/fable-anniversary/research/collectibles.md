# Collectibles

Researched 2026-12-23. **Placement and contents come from the game's files**; S1 and S2 (both The Lost Chapters) supply names and methods.

**Citations.** Keys: `S1-fable-silverkeys-php.md`, `S2-fablethelostchapters-silver-keys-z66.md`. Key chests: `S1-fable-silverchests-php.md`, `S2-fablethelostchapters-silver-key-chests-z77.md`. Doors: `S1-fable-demondoors-php.md`, `S2-fablethelostchapters-demon-doors-z55.md`. Dolls: `S1-fable-walkthrough-collecttheherodolls-php.md`, `S2-fablethelostchapters-collect-the-hero-dolls-z63c.md`. Legendary: `S2-fablethelostchapters-legendary-weapons-z88.md`. Vanilla data: `source-notes/levels-vanilla.txt`. REDUX data: `levels-redux.txt`, `diff-redux.txt`, `keys-redux.txt`. RX = REDUX's `readme.txt`. Maps: `S1-fable-walkthrough-map*-php.md`. Coordinates are the files' X/Y.

## Totals

| Set | Vanilla | REDUX |
|---|---|---|
| Key entries in level files | 27 | 27 |
| Less the prison guard's key (see below) | -1 | -1 |
| Darkwood Lake pillar (scripted) | +1 | +1 |
| Quest or contest keys | +3 | +3 |
| **Keys the guides' list supports** | **30** | **30** |
| Silver key chests | 12 | 23 |
| Demon Doors that speak | 15 | 15 |
| Dolls needed for the quest | 7 | 7 assumed (6 placed, 1 bought) |

**This corrects data.md**, which guessed at a second Fisher Creek and second Bowerstone South key. Those are the fishing contest and the book collection; the third is Chicken Kicking.

**The odd key.** `PrisonCells_1` has a prison guard (25/42) holding a silver key, in both versions. He exists only during Rescue Scarlet Robe (level section `Q_PrisonEscapeRescueMother`). Neither guide mentions a key there. It may stand in for the cell key, or be a real 31st. **Unresolved: check in play.**

## Vanilla silver keys

Keys aren't used up by chests [S2]. Numbers follow S1. Both sources agree unless noted.

| # | Place | Method | Data entry |
|---|---|---|---|
| 1 | Guild Woods | fish the pond | `GuildWoods` fishing 48/29 |
| 2 | Lookout Point | cut the glowing bushes near the statue | `LookoutPoint` loose 103/62 |
| 3 | Orchard Farm | fish from the pier | `OrchardFarmEast` fishing 91/72 |
| 4 | Fisher Creek | fish north of the house | `Fisherman` fishing 48/71 |
| 5 | Bowerstone South | tailor's upstairs balcony | `BowerstoneSlums_v2` loose 199/80 |
| 6 | Greatwood Lake | up the slope near the key chest (S2: by the broken bridge) | `Greatwood_3` loose 68/139 |
| 7 | Darkwood Lake | shoot an arrow into the hole in the pillar | scripted: `Darkwood_6` object `TargetForKey` 25/19 |
| 8 | Ancient Cullis Gate | fish from the west bridge | `Darkwood_9` fishing 42/35 |
| 9 | Oakvale Memorial Garden | dig under the statue's axe after the ghost pirate quest | `OakvaleMemorialGarden_v2` dig 65/88 |
| 10 | Twinblade's Camp | dig by the chest in the south | `BanditCampMain` dig 86/33 |
| 11 | Rose Cottage | dig in the flower ring | `GrannysHouse` dig 13/31 |
| 12 | Hobbe Cave, Focus Chamber | dig in the mushroom ring, north side | `HobbeCaveNymphFocal` dig 58/76 |
| 13 | Grey House | fish by the Demon Door | `HauntedHouse` fishing 74/91 |
| 14 | Knothole Glade | dig in the plant ring between two southern houses | `KnotholeGladeMainTown` dig 57/49 |
| 15 | Witchwood Stones | fish by the Demon Door | `Witchwood_3` fishing 26/46 |
| 16 | Witchwood Lake | dig at the statue | `Witchwood_6` dig 55/43 |
| 17, 18 | Windmill Hill | dig in two flower rings: by the garden or cottage, and behind the windmill | `DesertedFarm` dig 47/49 and 105/95 (which is which: not settled) |
| 19 | Lychfield Graveyard | dig Mary Sutter's grave | `Graveyard_1` dig 125/54 |
| 20 | Lychfield Graveyard | sarcophagus in the southern crypt | `Graveyard_1` sarcophagus 130/33 |
| 21 | Lychfield Graveyard | fish the pond by the gravekeeper | `Graveyard_1` fishing 154/45 |
| 22 | Cliffside Path | dig in the mushroom ring | `PrisonSecretPassageExterior` dig 64/81 |
| 23 | Headsman's Hill | fish the pond Thunder knocks you down to | `ExecutionTree` fishing 30/54 |
| 24 | Bowerstone Manor | search Lady Grey's bed | `MayorsHouseBedroom` bed 19/15 |
| 25 | Hook Coast | cabinet inside the lighthouse (S2: break the door) | `HookCoast` cupboard 90/45 |
| 26 | Fisher Creek | fishing contest, second prize | **quest only** |
| 27 | Oakvale | Chicken Kicking, 150-249 points | **quest only** |
| 28 | Bowerstone South | give the school 25 books | **quest only** |
| 29 | The Lost Bay | dig the grave by the ruined building | `LostBay` dig 79/52 |
| 30 | Necropolis | fish the river | `NorthernWastes2` fishing 195/43 |

Name of the grave in 19: `S1-fable-walkthrough-maplychfieldgraveyard-php.md`.

## REDUX silver keys

**Five removed:** 2 (Lookout Point), 5 (tailor's balcony), 6 (Greatwood Lake), 10 (Twinblade's Camp), 11 (Rose Cottage). A key chest or other loot takes some of those spots.

**Five added:**

| Place | Method | Data entry | Region match |
|---|---|---|---|
| Bowerstone Quay, barns | break a barrel | `BowerstoneSlumsWarehouses` 71/61 | Good: RX mentions the Quay chest in the barns. RX says some items may need Freeroam |
| Bowerstone tavern cellar | chest; look at the Lookout Point statue about 21:00 first | `BowerstoneTavernCellar` 10/13 | Certain |
| Darkwood Chapel of Skorm | chest | `DarkwoodChapel` 48/33 | Certain (S1's assassin shirt chest) |
| Greatwood Entrance | statue chest; look at the statue about 13:00 | `Greatwood_1` 42/120, section `V_StatueMaster` | Certain |
| Oakvale, west side | chest | `OakValeWest_v2` 5/88 | Certain for the area (S1's assassin boots chest) |

**Unchanged (25):** 1, 3, 4, 7, 8, 9, 12 to 30. For 9 the axe beside the key becomes steel. 7 and 26 to 28 are scripted; REDUX's level files keep the pillar target, and nothing found suggests the others changed, but the contest scripts weren't decoded.

## Vanilla silver key chests

Counts come from S1 and S2, which agree on all 12, and match the script name wherever there is one.

| Keys | Place | Contents (Data) | Data entry |
|---|---|---|---|
| 5 | Greatwood Lake | Elixir of Life | `Greatwood_3` 90/113 |
| 5 | Hobbe Cave larder | Will Master's Elixir | `HobbeCaveLarder` 15/6 |
| 10 | Grey House, upstairs | sharpening augmentation | `HauntedHouse` 35/49 |
| 10 | Circle of the Dead | piercing augmentation | `GraveyardCircle` 35/37 |
| 15 | Darkwood Lake | Arken's Crossbow | `Darkwood_6` 50/45 |
| 15 | cave behind the Witchwood Stones door | health augmentation | `WitchwoodCavern` 37/30 |
| 15 | Headsman's Cave | mana augmentation | `HeroDualAreaCave` 13/28 |
| 15 | Bowerstone Manor bedroom | Katana Hiryu | `MayorsHouseBedroom` 28/16 |
| 15 | Hook Coast lighthouse, top | The Murren Greataxe | `HookCoast` 85/45 |
| 20 | Heroes' Guild | The Murren Greathammer | `HeroGuildComplexInside` 189/69 |
| 25 | Necropolis | Archon's Battle Armour, five pieces | `NorthernWastes2` 190/64 (no script name) |
| 30 | The Lost Bay | The Avenger, six gems | `LostBay` 77/6 (no script name) |

## REDUX silver key chests (23)

Key counts come from the script names. Item names in `code` have no player-facing name in the sources.

| Keys | Place | Contents | Data entry |
|---|---|---|---|
| 5 | Greatwood Lake | Elixir of Life | `Greatwood_3` 90/113 |
| 5 | Hobbe Cave larder | Will Master's Elixir | `HobbeCaveLarder` 15/6 |
| 5 | Fisher Creek (new) | 3 health potions, leather gauntlets | `Fisherman` 59/64 |
| 10 | Grey House | silver augmentation | `HauntedHouse` 35/49 |
| 10 | Circle of the Dead | piercing and sharpening augmentations | `GraveyardCircle` 35/37 |
| 10 | Abandoned Road (new) | `HERO_HAT_WIZARD` | `BanditCampPath_1` 170/42 |
| 10 | Lookout Point (new) | diamond, health and will potion, 500 gold | `LookoutPoint` 102/64 |
| 15 | Twinblade's Tent (new) | 2 amethysts, 2 diamonds | `BanditCampBoss` 39/35 |
| 15 | Greatwood Cullis Gate (new) | plate gauntlets, boots, leggings and chest; Resurrection Phial; diamond; 5,000 gold | `GreatwoodTeleport` 109/16 |
| 15 | Headsman's Cave | mana augmentation | `HeroDualAreaCave` 13/28 |
| 15 | Hook Coast lighthouse | The Murren Greataxe, 2 `ADRENALINE_POTION` | `HookCoast` 85/45 |
| 15 | outside Knothole Glade (new) | `BANDIT_SWORD_LIEUTENANT_02`, 2,000 gold | `KnotholeGlade` 59/11 |
| 15 | Witchwood Stones cave | Will Bright Armor, four pieces; `EBONY_PUMPCROSSBOW` | `WitchwoodCavern` 37/30 |
| 20 | Darkwood Lake (was 15) | Arken's Crossbow | `Darkwood_6` 50/45 |
| 20 | Gibbet Woods (new) | `RIVAL_HERO_SCYTHE_WEAPON`; health, mana and silver augmentations | `GibbetWoods` 75/65 |
| 20 | Heroes' Guild | Ages of Might, Skill and Will; 3 `ADRENALINE_POTION` | `HeroGuildComplexInside` 189/69 |
| 20 | Oakvale, west (new) | `LEGENDARY_PUMPCROSSBOW` | `OakValeWest_v2` 83/42 |
| 20 | Cliffside Path (new) | Katana Hiryu | `PrisonSecretPassageExterior` 62/29 |
| 25 | Witchwood Cullis Gate (new) | `RIVAL_HERO_THUNDER_SWORD`, amethyst, `ADRENALINE_POTION`, 10,000 gold | `Witchwood` 40/28 |
| 30 | Bowerstone Quay barns (new) | 12 `CRYSTAL_` weapons, 50,000 gold | `BowerstoneSlumsWarehouses` 81/63 |
| 30 | Lychfield Graveyard (new) | 100,000 gold, 3 `ADRENALINE_POTION`, Resurrection Phial, Elixir of Life, Will Master's Elixir | `Graveyard_1` 200/49 |
| 30 | The Lost Bay | The Avenger, six gems | `LostBay` 77/6 |
| 30 | Necropolis (was 25) | Archon's Battle Armour | `NorthernWastes2` 190/64 |

- The Bowerstone Manor chest is **gone**. The manor still matters for key 24.
- **Four chests need 30 keys**, so every missable key counts (missables.md).
- By number: 3 of 5, 4 of 10, 6 of 15, 5 of 20, 1 of 25, 4 of 30.

## Demon Doors

S1 lists 15. S2 lists 11 and leaves the 4 story doors to its walkthrough. Data places 15 faces.

| Place | Condition | Vanilla reward | REDUX reward | Data |
|---|---|---|---|---|
| Heroes' Guild | shine the lamp | Elixir of Life | 3 health and 3 will potions, 100 gold; *Making Friends* removed | `HeroGuildComplexInside` |
| Greatwood Gorge | evil: kill innocents in front of it, eat 10 crunchy chicks, or already look evil | Wellow's Pickhammer | same | `GreatwoodBanditToll` |
| Greatwood Caves | combat multiplier 14 (**24 in REDUX**, RX) | Cutlass Bluetane | same; two extra balverines outside | `GreatwoodHobbeCave` |
| Darkwood Marshes | beat its Hobbe guards | Will Dark Armor | **The Murren Greathammer** | `Darkwood_3` |
| Darkwood Bordello | ten sexual encounters | pimp hat | pimp hat, red wig | `Bordello` |
| Barrow Fields | be fat: S1 says about 30 pies or meat at full health | Will Master's Elixir | **Will Dark Armor**, obsidian katana | `BarrowFields` |
| Rose Cottage | give a rose or chocolates | Will Bright Armor | 3 health and 3 will potions, ruby | `GrannysHouse` |
| Abandoned Road | wear full Bright Plate, then Will Dark, then Bandit | The Dollmaster's Mace | same | `BanditCampPath_1` |
| Knothole Glade | shoot it with a strong bow shot, up close and fully drawn | Elixir of Life | same | `KnotholeGlade` |
| Grey House | be married to Lady Grey | Ronok the Axe | same | `HauntedHouse` |
| Necropolis | give **all** silver keys; they aren't returned | The Bereaver | same | `NorthernWastes2` |
| Witchwood Stones (story) | hit the stones H-I-T-S | cave loot and key chest | see above | `Witchwood_3` |
| Lychfield Graveyard (story) | return Nostro's armour | path onward | same | `Graveyard_1` |
| Headsman's Hill (story branch) | beat Thunder | way back to Gibbet Woods | same | `ExecutionTree` |
| Lookout Point (story) | opens after Jack of Blades | the Fire Heart | same | `GuildExterior` |

- **Multiplier.** Build it in Hobbe Cave with Physical Shield. It halves on changing area, so leave with about 25 for a target of 14 [S2]. S1: leave with 20+ and rebuild on the troll outside. For REDUX's 24 the same rule gives 48 or more; RX also softens losses. That 24 is from the readme, not decoded.
- **Abandoned Road in REDUX** needs the dark robes from Barrow Fields, not the Marshes. Bright Plate is sold in the Arena (both).
- S1 bundles Witchwood's loot with the door; the health augmentation there is in the key chest.

## Hero Dolls

Take the set to the Bowerstone South headmaster for the Jack of Blades doll. The doll of yourself doesn't count (both). S1 needs seven, including Thunder. S2 lists six and omits Thunder. **Follow S1.**

| Doll | Vanilla (score in quests.md) | REDUX place (Data) | Match |
|---|---|---|---|
| Briar Rose | card pairs, Bowerstone South | Hook Coast, `HookCoast` 106/139 | Certain |
| Whisper | coin golf, Oakvale | Knothole Glade, `KnotholeGladeMainTown` 146/125 | Certain |
| Twinblade | spot the addition, Twinblade's Camp | Clifftop Path, `BanditCampPathEntrance` 30/38 | Good: quest list names this level for the Seeress quest, which S1 starts there |
| Scarlet Robe | card sorting, Knothole Glade | Greatwood Gorge, `Greatwood_4` 99/39 | Good: same level as the toll bandits' chests |
| Maze | shove ha'penny, Hook Coast | Guild Woods, `GuildWoods` 48/14 | Certain |
| Scythe | coin golf, Snowspire | Snowspire, `SnowspireVillage` 83/141 | Certain; RX says it is awkward to pick up |
| Thunder | buy: Arena anteroom or Bowerstone North shop | **not placed**: same shops | Shop records in REDUX's `game.bin` still stock it |

**REDUX's taverns no longer give dolls.** Its six tavern records hold an augmentation where vanilla and Heroic hold the doll. If its `game.bin` isn't loaded in the Heroic slot, taverns give dolls again as well (RX says the same). That is a quick in-game test of whether the rename worked.

## Legendary weapons

Damage is from S2 (vanilla TLC) and won't hold in REDUX.

| Weapon | Damage | Vanilla source | REDUX source |
|---|---|---|---|
| Solus Greatsword | 314 | buy in Bowerstone North, or a gift from Lady Grey | not placed in levels; shop stock not checked |
| The Bereaver | 285 | Necropolis Demon Door | same |
| The Murren Greathammer | 270 | Guild, 20 keys | Darkwood Marshes Demon Door |
| Skorm's Bow | 264 | Chapel of Skorm | not checked |
| The Sentinus | 255 | Temple of Avo | not checked |
| The Murren Greataxe | 240 | Hook Coast, 15 keys | same |
| Avo's Tear | 230 | The Hidden Sword quest | not checked |
| Sword of Aeons | same as Avo's Tear | kill Theresa after Jack | not checked |
| Arken's Crossbow | 220 | Darkwood Lake, 15 keys | Darkwood Lake, 20 keys |
| Katana Hiryu | 214 | Bowerstone Manor, 15 keys | Cliffside Path, 20 keys |
| The Harbinger | 198 | sword in the stone, Temple of Avo | same |
| The Avenger | 180 | Lost Bay, 30 keys | same |
| Cutlass Bluetane | 165 | Greatwood Caves Demon Door | same |
| Ronok the Axe | 165 | Grey House Demon Door | same |
| The Dollmaster's Mace | 135 | Abandoned Road Demon Door | same |
| Wellow's Pickhammer | 120 | Greatwood Gorge Demon Door | same |
| Orkon's Club | 140 stored x10 | ordinary chest, Archon's Shrine (`NorthernWastes3` 14/29, `CLUB_GUARD_03`; match inferred from Prima's place) | 190 stored x10; same chest (checked) |
| `LEGENDARY_PUMPCROSSBOW` | not stated | not placed in vanilla | Oakvale, 20 keys |

- 17 in vanilla (Orkon's Club added from Prima and the data); **16 per hero**, since Avo's Tear and the Sword of Aeons exclude each other.
- RX: the Sword of Aeons, Avo's Tear, Avenger, Bereaver and Harbinger become heavy and need physique 3.

## REDUX chests that appear late

Four chests sit in a level section named `DummyQuestForScarletRoseStatue`. RX says some chests appear only after the human Jack fight, so these are the likely ones (inference).

| Place | Contents | Data entry |
|---|---|---|
| Bowerstone Quay barns | sharpening augmentation, `PIRATE_WEAPON` | `BowerstoneSlumsWarehouses` 13/103 |
| Greatwood Lake | diamond, 5,000 gold, wedding ring | `Greatwood_3` 37/99 |
| Heroes' Guild | red apprentice outfit, 1,000 gold | `HeroGuildComplexInside` 172/67 |
| Witchwood Cullis Gate (good match: the assassin there spawns in this level) | Resurrection Phial, `ADRENALINE_POTION`, 2,000 gold; `CRYSTAL_WARHAMMER` and a health potion beside it | `Witchwood_2` 35/73 |
