# Worlds and what can roll in them

Generated from the game data by `source-notes/tools/pools.mjs` (data.md). Each list is every quest tagged for that slot. A quest fills a slot only if all the slot's tags match, so tags such as Sewer or Canopy limit some slots. Route order and links come from two walkthroughs, S010 and S011/S012; evidence in `source-notes/reader-stages.md`.

## Route order

Checked between S010 and S011/S012, and against the campaign slots below. Claims marked (single) have one source.

**Modes**
- ST-01: Campaign, Adventure and Survival are chosen at the Ward 13 World Stone, under World Settings (S010, S024).
- ST-02: a new character can start either campaign, From the Ashes or Subject 2923 (S010, single).
- ST-03: re-rolling the campaign makes new maps and erases its progress and quest items. Gear, traits, scrap and materials stay (S010, S029).
- ST-04: Adventure rolls one world separately. Re-rolling it never touches the campaign (S010, S024, S029). Worlds: Earth, Rhom, Yaesha, Corsus, Reisum (S023, S024, S028; Adventure quests for them are in the data).
- ST-05: difficulty is chosen when rolling, so changing it means a re-roll (S010, S029).
- ST-06: players report starting a new character on Apocalypse with no unlock (S031, forum). The game's own text agrees for Nightmare (difficulty.md).
- ST-07: an area's level follows your gear when you first enter it (S010, S029, S031), above the minimum levels listed below.
- ST-08: Survival needs Swamps of Corsus. A run starts in the Labyrinth with a Repeater Pistol and scrap, goes area, dungeon, boss, Labyrinth, and ends on death. Glowing Fragments and account rewards are kept; run gear is lost (S010, S025, S028).

**From the Ashes**
1. Prologue on the shore, then Ward 13: Ford, Ace (choose the archetype), the reactor, Reggie, Rigs, McCabe, the World Stone.
2. Earth: Founder's Hideout, Fairview, first dungeon (Gorefist or Shroud), Church of the Harbinger (protect the Root Mother), Westcourt, world boss (the Ent or Singe), Keeper's Tower.
3. Labyrinth: only the Rhom gate opens without the Labyrinth Key.
4. Rhom: The Eastern Wind, a dungeon, The Scouring Wastes, key boss (Claviger or the Harrow), Black Sun Gate, the Undying King.
5. **Choice at the Undying King.** Kill him for the Labyrinth Key and skip Corsus, or take his errand to Corsus for the Guardian's Heart.
6. Corsus: The Unclean One, the Iskal Queen, Ixillis XV and XVI. The Heart goes to the Queen (Slayer armour and Crossbow), or to the King (Labyrinth Key and Riven).
7. Yaesha: The Verdant Strand, Shrine of the Immortals siege, Scalding Glade, world boss (the Ravager or Totem Father), Founder's Prison.
8. Ward 17, through the terminal at the bottom of Ward 13: Dreamer, then Nightmare.

**Subject 2923**
1. Rural Earth with Bo and a barn siege (S011, single), then Ward Prime.
2. Reisum: Drolniir Woods, a dungeon, Brudvaak and Vargr, Rahla's Embrace, Deepfrost Expanse, a dungeon, the Guardian's Sanctum siege.
3. Ward Prime again: Harsgaard, then Harsgaard, Root Harbinger.

**Links between rolls**
- The Twisted Mask from Junk Town gives the peaceful Wailing Wood reward (S010, and the Bark Skin trait's own text).
- Mud Tooth's Pocket Watch changes the Brabus fight (S010, single).
- The Ancient Construct needs both the Wasteland Merchant and Maul's dungeon in the same roll (S010, single).
- The Stuck Merchant's Strange Curio opens the Root Horror's shrine (S010).
- The Cryptolith needs the Sigil from the Iskal Queen (S010, S018, S024).

**Open:** the rural Earth area's events beyond the data's pool; how often each quest rolls; two Steam guides not readable yet (S033, S034).

## Campaign slots

### Earth

Areas: Fairview; Westcourt (minimum level 4)

- Boss: City + Boss (minimum level 5)
- Church: Quest_Church (minimum level 2)
- Tower: Quest_LabyrinthTower
- Zone1_Dungeon1: City + Dungeon + Large + Sewer
- Zone1_Event01: City + Event
- Zone1_OverworldPOI: City + OverworldPOI
- Zone1_SmallD01: City + Dungeon + Small + Sewer
- Zone1_TraitBook: City + Trait
- Zone2_Dungeon1: City + Dungeon + Large (minimum level 5)
- Zone2_Dungeon1_Simulacrum: City + Simulacrum
- Zone2_Event01: City + Event
- Zone2_OverworldPOI: City + OverworldPOI
- Zone2_SmallD01: City + Dungeon + Small (minimum level 4)
- Zone2_TraitBook: City + Trait

### Rhom

Areas: The Eastern Wind (minimum level 6); The Scouring Wastes (minimum level 7)

- AkariWanderer: Quest_AkariWanderer
- Boss: Wasteland + BossDungeon (minimum level 8)
- Boss_Simulacrum: Wasteland + Simulacrum
- SunGate: Quest_SunGate
- UndyingKing: Quest_UndyingKing (minimum level 15)
- Zone1_Dungeon1: Wasteland + Dungeon + Large (minimum level 6)
- Zone1_Event1: Wasteland + Event
- Zone1_OverworldPOI: Wasteland + OverworldPOI
- Zone1_SideDungeon1: Wasteland + Dungeon + Small (minimum level 6)
- Zone1_TraitBook: Wasteland + Trait
- Zone2_Dungeon1: Wasteland + Dungeon + Large (minimum level 8)
- Zone2_Event1: Wasteland + Event
- Zone2_OverworldPOI: Wasteland + OverworldPOI
- Zone2_SideDungeon1: Wasteland + Dungeon + Small (minimum level 7)
- Zone2_TraitBook: Wasteland + Trait

### Corsus

Areas: The Fetid Glade (minimum level 9); The Mist Fen (minimum level 10)

- Boss: Quest_Boss_Fatty
- Guardian: Quest_Boss_SwampGuardian
- Zone1_Event1: Swamp + Event
- Zone1_Simulacrum: Swamp + Simulacrum
- Zone2_Dungeon1: Swamp + Dungeon + Large
- Zone2_Event1: Swamp + Event
- Zone2_OverworldPOI: Quest_OverworldPOI_ElfQueen
- Zone2_TraitBook: Swamp + Trait

### Yaesha

Areas: The Verdant Strand (minimum level 11); Scalding Glade (minimum level 12)

- Boss: Jungle + Boss
- FoundersPrison: Quest_FoundersPrison
- SlaveRevolt: Quest_SlaveRevolt
- Zone1_Event1: Jungle + Event
- Zone1_OverworldPOI: Jungle + OverworldPOI
- Zone1_SideDungeon1: Jungle + Dungeon + Small
- Zone1_Trait: Jungle + Trait
- Zone2_Dungeon1: Jungle + Dungeon + Large
- Zone2_Event1: Jungle + Event
- Zone2_OverworldPOI1: Jungle + OverworldPOI
- Zone2_Simulacrum: Jungle + Simulacrum
- Zone2_ToZone1_Dungeon: Jungle + Dungeon + Large

### Ward Prime campaign: Earth, rural

Areas: Goldcrest Hills

- Event: Rural + Event
- OverworldPOI: Rural + OverworldPOI
- RuralIntro: Quest_RuralIntro
- TraitBook: Rural + Trait

### Reisum

Areas: Drolniir Woods; Deepfrost Expanse

- Boss: Snow + Boss
- ClementineIntro: Quest_ClementineIntro
- SiegeGuardian: Quest_Siege_Guardian
- TheGiant: Quest_TheGiant
- Zone1_Dungeon1: Snow + Dungeon + Large
- Zone1_Event: Snow + Event
- Zone1_OverworldPOI: Snow + OverworldPOI
- Zone1_SideDungeon1: Snow + Dungeon + Small
- Zone1_TraitBook: Snow + Trait
- Zone2_Dungeon2: Snow + Dungeon + Large
- Zone2_Event: Snow + Event
- Zone2_OverworldPOI: Snow + OverworldPOI
- Zone2_SideDungeon1: Snow + Dungeon + Small
- Zone2_TraitBook: Snow + Trait

## Pools

### Earth Boss (2)

- Boss_RootDragon "Fire and Wood" [The Ash Yard]
- Boss_RootEnt "Branches and Bones" [The Choking Hollow]

### Earth Large (5)

- MiniBoss_RootWraith "The Horror in the Sewer" [The Hidden Sanctum; The Tainted Well] Quest_MiniBoss_RootWraith_Wall_Lore, Shadewood tags:Sewer
- MiniBoss_Splitter "Leto's Lab" [Research Station Alpha; The Cursed Station] Displacement Crystal, Quest_LetosLabKeycard
- MiniBoss_Brabus "Howlin' With The Mud Dogs" [Cutthroat Channel; The Depot] Shrapnel Shard
- MiniBoss_RootBrute "Lord of the Cesspool" [Sunken Passage; The Grinder]  tags:Sewer
- MiniBoss_RootTumbleweed "What Lies Beneath" [The Tangled Pass; The Artery] Hollow Seed tags:Canopy

### Earth Small (6)

- Siege_LizAndLiz "A Tale of Two Liz's" [The Warren; Land's End] Quest_Siege_LizAndLiz_Liz, Quest_Siege_LizAndLiz_Key, Chicago Typewriter
- SmallD_HuntersHideout "Hunter's Hideout" [Hidden Grotto] Hunting Pistol, Quest_SmallD_HuntersHideout_Key tags:Sewer
- SmallD_LastWill "The Supply Run" [Sorrow's Field] Assault Rifle, LastWill_Key_Item tags:Canopy
- Siege_RootShrine "The Root Shrine" [The Gallows]  tags:Canopy
- SmallD_RootCultist "Cult of the Root" [Marrow Pass] Braided Thorns, Root Circlet tags:Sewer
- SmallD_MadMerchant "Showdown at Junk Town" [Junk Town] Twisted Mask tags:Sewer

### Earth OverworldPOI (4)

- OverworldPOI_Cryptolith_City
- OverworldPOI_MudTooth "Mud Tooth's Hideout" [waypoint=Mud Tooth's Hideout]
- OverworldPOI_Settlement [waypoint=The Settlement]
- OverworldPOI_WailingWood "Wailing Wood" [waypoint=Wailing Wood]

### Earth Event (17)

- Event_ReggiesRing "Reggie's Ring" Quest_ReggiesRing
- Event_RingOfEvasion Ring of Evasion
- Event_AggressorsBane Aggressor's Bane
- Event_BandOfPollux Band of Pollux
- Event_DrifterMask Drifter's Mask
- Event_GunslingersCharm Gunslinger's Charm
- Event_MothersRing Mother's Ring
- Event_Penitent
- Event_AcesCoin "Ace's Coin" Quest_AcesCoin_Item
- Event_PillarOfStone Pillar of Stone
- Event_SageStone Sagestone
- Event_StockpileCirclet Stockpile Circlet
- Event_BandOfCastor Band of Castor
- Event_BurdenOfTheGambler Burden of the Gambler
- Event_GunslingersRing Gunslinger's Ring
- Event_HeartSeeker Heartseeker
- Event_Nexus

### Earth Simulacrum (1)

- Event_Simulacrum_City  {"MaxUsageCount":100}

### Earth Trait (1)

- Event_TraitBook_City  {"MaxUsageCount":100}

### Rhom Boss (2)

- Boss_WastelandGuardian "Turning the Tables" [The Spindle]
- Boss_TheHarrow "Scratch and Tear" [The Bunker]

### Rhom BossDungeon (2)

- Boss_TheHarrow_Dungeon
- Boss_WastelandGuardian_Dungeon [Loom of the Black Sun]

### Rhom Large (4)

- MiniBoss_Sentinel "Sacred Geometry" [Shackled Canyon; Lair of the Eyeless] Sentinel Shard {"MaxAdds":10}
- MiniBoss_SwarmMaster "Pest Control" [The Iron Rift; The Hive]  tags:BuriedCity
- MiniBoss_Vyr "The Anointed Machina" [The Ardent Temple; Hall of The Faithful] Black Tear tags:Citadel
- MiniBoss_HoundMaster "The New Alpha" [The Burrows; Stalker's Den]  tags:BuriedCity

### Rhom Small (3)

- Siege_TheLostGantry "The Lost Gantry" [Concourse of the Sun; The Lost Gantry] WeaponRack_BeamRifle_Vignette, Beam Rifle
- SmallD_ArmorVault [Vault of The Herald] Quest_SmallD_ArmorVault_Key, Akari Mask, Akari Garb, Akari Leggings
- SmallD_TheCleanRoom "The Clean Room" [The Purge Hall] Wastelander Flail

### Rhom OverworldPOI (3)

- OverworldPOI_Monolith "The Monolith" [waypoint=The Monolith]
- OverworldPOI_OldManAndConstruct "Let Sleeping Dogs Lie" [waypoint=Wasteland Merchant] Ancient Core
- OverworldPOI_Cryptolith_Wasteland

### Rhom Event (14)

- Event_BrutalMark Brutal Mark
- Event_CleansingJewel Cleansing Jewel
- Event_DeceiversBand Deceiver's Band
- Event_GalenicCharm Galenic Charm
- Event_HuntersHalo Hunter's Halo
- Event_RadioactiveEmber Radioactive Ember
- Event_BandOfStrength Band Of Strength
- Event_BurdenOfTheReckless Burden of the Reckless
- Event_CompulsionLoop Compulsion Loop
- Event_EzlansBand Ezlan's Band
- Event_GravityStone Gravity Stone
- Event_LeechEmber Leech Ember
- Event_RingOfElusion Ring of Elusion
- Event_TalismanOfAnimosity Talisman of Animosity

### Rhom Simulacrum (1)

- Event_Simulacrum_Wasteland  {"MaxUsageCount":100}

### Rhom Trait (1)

- Event_TraitBook_Wasteland  {"MaxUsageCount":100}

### Corsus Boss (2)

- Boss_SwampGuardian "Bloodshed on the Bridge" [The Ancient Span; waypoint=The Grotto]
- Boss_Fatty "Table Scraps" [Butcher's Bothy; waypoint=The Shack] Hammerhead's Ore, Unclean Heart

### Corsus Large (4)

- MiniBoss_Tyrant "What The Hell Are You?" [The Capillary; Musk Forge] Swarm Tusk tags:Mine
- MiniBoss_FlickeringHorror "Flickering Horror" [Hall of Whispers; Corrupted Sanctum]  tags:Temple
- MiniBoss_BarbTerror "The Cruel Wallflower" [Needle Lair; Throne of Barbs]  tags:Temple
- MiniBoss_SlimeHulk "Where the Rotten Things Are" [The Drowned Trench; Mire Hollow]  tags:Mine

### Corsus Small (4)

- Siege_BrainBug "A Smart Bug?" [Strange Pass; Mar'Gosh's Lair] Gift of the Iskal tags:Mine
- SmallD_Wisp "Population Control" [Circlet Hatchery] Soul Ember tags:Mines
- SmallD_FetidPool "Fetid Pools" [Fetid Pools] Quest_SmallD_FetidPool_Key, Hero's Ring, Rusted Amulet tags:Temple
- SmallD_QueensTemple "The Female of the Species" [Iskal Sanctum; link=Iskal Temple] Quest_OverworldPOI_GraveyardElf_IskalVial, Quest_SmallD_QueensTemple_CryptolithSigil tags:Temple

### Corsus OverworldPOI (2)

- OverworldPOI_Cryptolith_Swamp
- OverworldPOI_AbandonedThrone "Abandoned Throne" [waypoint=Abandoned Throne] Opalescent Shell

### Corsus Event (9)

- Event_BloodFont Blood Font
- Event_ButchersFetish Butcher's Fetish
- Event_RazorStone Razorstone
- Event_Sketterling_Mine "Sketterling Harvest" Hardened Carapace, Iskal Hunter Band, Amulet of Epicaricacy
- Event_AbrasiveAmulet Abrasive Amulet
- Event_BurdenOfTheDevoted Burden of the Devoted
- Event_DevouringLoop Devouring Loop
- Event_RockOfAnguish Rock of Anguish
- Event_Sketterling_Temple "Sketterling Harvest" Hardened Carapace, Iskal Hunter Band, Amulet of Epicaricacy

### Corsus Simulacrum (1)

- Event_Simulacrum_Swamp  {"MaxUsageCount":100}

### Corsus Trait (1)

- Event_TraitBook_Swamp  {"MaxUsageCount":100}

### Yaesha Boss (2)

- Boss_TotemFather "False Idols" [The Tempest Court]
- Boss_Wolf "The Old One" [The Ravager's Haunt]

### Yaesha Large (4)

- Miniboss_KinCaller "Toll of the Deid Bells" [The Halls of Judgement; The Ring of Trials]
- MiniBoss_BlinkFiend "Sleight of Hand" [Widow's Pass; Noble's Rest]  tags:Crypt
- Miniboss_ImmolatorAndZephyr "Fire Above, Hell Below" [Withering Village; Warden's Pulpit]
- MiniBoss_StormCaller "Storm Chaser" [Heretics' Nest; Martyr's Garden]  tags:Village

### Yaesha Small (4)

- Siege_WolfShrine [Temple of The Ravager; Martyr's Sanctuary] Elder Headdress, Elder Raiment, Elder Leggings
- SmallD_BlinkThief "Blink Thief" [Forgotten Undercroft] Weapon_Pan_Ricochet_Rifle_Child_Intro, Ricochet Rifle, Celerity Stone tags:Crypts
- Siege_TheRisen "The Risen" [Ahanae's Lament; The Radiant Tomb] Soul Anchor
- SmallD_DoeShrine "Doe Shrine" [Widow's Vestry] Scavenger's Bauble tags:Ziggurat

### Yaesha OverworldPOI (4)

- OverworldPOI_StuckMerchant "The Stuck Merchant" [Dungeon_Guardian Shrine; waypoint=Stuck Merchant] Guardian's Ring, Radiant Visage, Quest_ManyFaces_Key_Item
- OverworldPOI_Ruins [waypoint=Ruins]
- OverworldPOI_Cryptolith_Jungle
- OverworldPOI_Flautist [waypoint=Pan Flautist] Heart of the Wolf, Quest_Inject_SongBook_Vignette

### Yaesha Event (11)

- Event_BurdenOfTheFollower Burden of the Follower
- Event_KeepersRing Keeper's Ring
- Event_RestrictionCord Restriction Cord
- Event_StalkersBrand Stalker's Brand
- Event_StormAmulet Storm Amulet
- Event_VengeanceIdol Vengeance Idol
- Event_HuntersBand Hunter's Band
- Event_PearlOfLuminescence Pearl of Luminescence
- Event_RingOfShadows Ring of Shadows {"MaxUsageCount":100}
- Event_SpiritStone Spirit Stone
- Event_StoneOfBalance Stone of Balance

### Yaesha Simulacrum (1)

- Event_Simulacrum_Jungle  {"MaxUsageCount":100}

### Yaesha Trait (1)

- Event_TraitBook_Jungle  {"MaxUsageCount":100}

### Rural OverworldPOI (2)

- OverworldPOI_BarnSiege "The Barn Siege" [waypoint=Brookhaven]
- OverworldPOI_Homestead "The Homestead" [waypoint=Homestead] Vanguard Ring

### Rural Event (4)

- Event_BackbreakerRing Backbreaker Ring
- Event_AlchemistsJewel Alchemist's Jewel
- Event_FiveFingeredRing Five Fingered Ring
- Event_TerrorMargin Terror Margin

### Rural Simulacrum (1)

- Event_Simulacrum_Rural  {"MaxUsageCount":100}

### Rural Trait (1)

- Event_TraitBook_Rural  {"MaxUsageCount":100}

### Reisum Boss (1)

- Boss_RatRider "The Rider" [The Crimson Hold; waypoint=The Crimson Hold]  {"RequiredEntitlement":"ELicensedContent::DLC2"}

### Reisum Large (4)

- MiniBoss_BlizzardMage "The Eye of the Storm" [Wuthering Keep; The Sundered Court] Glacial Scepter {"RequiredEntitlement":"ELicensedContent::DLC2"} tags:IceShelf
- MiniBoss_ShieldWarden "The Best Defense..." [Exile’s Trench; The Warden’s Prison]  {"RequiredEntitlement":"ELicensedContent::DLC2"} tags:Warrens
- MiniBoss_TheJackal "Hunter, or Hunted?" [The Wild Reach; Den of the Jackal]  {"RequiredEntitlement":"ELicensedContent::DLC2"} tags:IceShelf
- MiniBoss_UrikkiBlademasters "A Knife in the Dark" [Valenhaag Mines; The Chasmic Vent]  {"RequiredEntitlement":"ELicensedContent::DLC2"} tags:Warrens

### Reisum Small (5)

- Siege_ShamanFlames [Grave of the Elders; Grave of the Elders] Prismatic Diamond Ring tags:Warrens
- SmallD_CreepersPeeper "Creeper's Peeper" [Watcher’s Hollow] Quest_SmallD_CreepersPeeper_Key, Quest_SmallD_CreepersPeeper_EyeGem tags:IceShelf
- SmallD_IceSkimmer "IceSkimmer" [The Frieran Sea] Warlord Skull, Warlord Boots tags:IceShelf
- SmallD_FrozenLords "The Frozen Lords" [Judgement’s Spear] Scavenger Helmet, Scavenger Armor, Scavenger Boots tags:IceShelf
- SmallD_WarningTotems "Warning Totems" [Magir’s Dirge] Bloodletter's Insignia, Evoker's Seal tags:Warrens

### Reisum OverworldPOI (3)

- OverworldPOI_VargylBones "VargylBones" [waypoint=Felmourn Burrow] Frostborne
- OverworldPOI_SnowRuins [waypoint=The Silent Snow]
- OverworldPOI_Afterbirth "Afterbirth" [waypoint=Chillwind Hovel] Blessed Necklace

### Reisum Event (9)

- Event_Driftstone Driftstone
- Event_PolishedWhetstone Polished Whetstone
- Event_SerpentsFang Serpent's Fang
- Event_CharcoalNecklace Charcoal Necklace
- Event_KrallBaby "KrallBaby"
- Event_JanitorsWatch "Janitor's Watch" Quest_Event_JanitorsWatch_Item
- Event_RazorwireNecklace Razorwire Necklace
- Event_VolatileGem Volatile Gem
- Event_BurdenOfTheWarlord Burden of the Warlord

### Reisum Simulacrum (1)

- Event_Simulacrum_Snow  {"MaxUsageCount":100}

### Reisum Trait (1)

- Event_TraitBook_Snow  {"MaxUsageCount":100}
