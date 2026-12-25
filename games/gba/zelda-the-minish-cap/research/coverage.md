# Coverage — The Minish Cap (USA)

Sources: see `source-notes/manifest-systems.md` (S050–S057). "Data" means the zeldaret/tmc decompilation (S057, commit beaf1ad), read for behaviour only; the ROM decode agent settles lists and counts against the owner's dump.

Gate key: A start; B Deepwood cleared (Kinstone Bag); C Western Wood / King possessed; D Ocarina (Fortress of Winds cleared); E Water Element (Temple of Droplets cleared); F Royal Crypt done; G Wind Element (Palace of Winds cleared); H Four Sword; P post-game.

## Totals (CV-001)

| Item | Count | Agreement |
|---|---|---|
| Pieces of Heart | 44 (= 11 hearts) | S050, S053, S054 |
| Heart Containers | 6; max 20 hearts from 3 | S050, S053 |
| Kinstone fusions | 100, of which 9 gold | S050, S051, S053 |
| Figurines | 136 = 130 before the ending + 6 after | S050, S052, S053 |
| Tiger Scrolls / upgrades | 8 scrolls + 3 upgrades | S050, S052, S053 |
| Bottles | 4 | S050, S053, S054 |
| Wallet / bomb bag / quiver | 100→300→500→999; 10→30→50→99; 30→50→70→99 | S050; sizes in data (S057) |
| Joy Butterflies | 3 | S050, S051, S052 |
| Golden enemies | 9 (3 Octorok, 3 Tektite, 3 Rope), all from fusions | S050, S051, S053 |
| Wind Crests / Great Fairies | 8 / 3 | S050, S053 |

No achievements. Completion indicators (CV-002): the Kinstone Bag becomes the Tingle Trophy at 100 fusions (talk to a Tingle brother; S050, S052); the Mysterious Shell slot becomes the Carlov Medal at 136 (S050, S052); the quest status screen shows Piece of Heart progress, a sword-skill count and a rough bag-fullness icon (data: `pauseMenu.c`); a cleared file gets a triangle mark on file select (S050, single). Carlov's gallery and the map's fusion markers are the other in-game checks. No numeric fusion counter was found.

## Pieces of Heart (CV-010..)

Order and numbering are ours, from S050; S053 and S054 cover the same set of 44. K### = Kinstone fusion below.

| ID | Where | Needs | Gate |
|---|---|---|---|
| CV-010 | West of Deepwood Shrine entrance | — | A |
| CV-011 | Minish Village, screen east of the abbey | — | A |
| CV-012 | Deepwood Shrine, south exit off Madderpillar's room | Gust Jar | A |
| CV-013 | Deepwood Shrine, reached by the blue warp | — | A |
| CV-014 | South Hyrule Field tree | K001 | B |
| CV-015 | Mt. Crenel Base cave, bomb between two trees (west) | Bombs | B |
| CV-016 | Mt. Crenel, cave bombed between two rocks (west) | Bombs | B |
| CV-017 | Cave of Flames, B1 centre | — | B |
| CV-018 | Hyrule Town inn back room, via Romio's house as Minish | — | town |
| CV-019 | North Hyrule Field, bombed ladder cave (northwest) | Bombs | B |
| CV-020 | Veil Falls base, north end of Lon Lon Ranch | Cane of Pacci | B/C |
| CV-021 | Grayblade's dojo, Mt. Crenel | Grip Ring, 2 clones | C |
| CV-022 | Northwest Minish Woods, entered from Lake Hylia side | ranch access | C |
| CV-023 | Lon Lon Ranch, dash the tree, Minish path | Pegasus Boots | C |
| CV-024 | Melari beanstalk, Mt. Crenel | K037 | C |
| CV-025 | Swiftblade the First's tomb, Castor Wilds | Boots | C |
| CV-026 | Fortress of Winds 1F | — | C |
| CV-027 | Western Wood tree | K044 | D |
| CV-028 | Simon's Simulation reward (Hyrule Town) | rupees to play | E |
| CV-029 | Eastern Hills beanstalk | K052 | D |
| CV-030 | Grimblade's dojo area, Castle Garden | — | C+ |
| CV-031 | Castle Garden drained fountain | K022 | B+ |
| CV-032 | Mt. Crenel, Mitts cave beside the Hermit | Mole Mitts | D |
| CV-033 | Lake Hylia, pond dive by Stockwell's house | Flippers | D |
| CV-034 | West of Mayor Hagen's lake cabin | Flippers | D |
| CV-035 | Waveblade's dojo | Flippers | D |
| CV-036 | Royal Valley graveyard, northwest grave | clones | E/F |
| CV-037 | South Hyrule Field water arch, as Minish | Flippers | D |
| CV-038 | Veil Falls, in the water near the entrance | Flippers | D |
| CV-039 | Castor Wilds southeast arch, as Minish | Flippers | D |
| CV-040 | Wind Ruins small cave, middle vine | — | D |
| CV-041 | Palace of Winds 4F, under a grating | — | G (dungeon; see missables) |
| CV-042 | Lake Hylia small island | Roc's Cape | G |
| CV-043 | Lake Hylia cave then beanstalk | Cape, Mitts (fusion per S054) | G |
| CV-044 | Lake Hylia cave through to Lon Lon Ranch | Cape, Mitts | G |
| CV-045 | Castor Wilds northeast, push the right block | Flippers | D |
| CV-046 | Veil Falls, cave behind a waterfall | K085 | G |
| CV-047 | Veil Falls Mitts cave | K099 | H |
| CV-048 | Anju's Cucco game, level 10 | Flippers for the last cucco (S054) | D+ |
| CV-049 | Hyrule Town schoolyard Minish path | Four Sword | H |
| CV-050 | Hyrule Town, jump from the bridge by the bracelet cave | Bracelets-side access | D+ |
| CV-051 | Under the town bell | Roc's Cape | G |
| CV-052 | Minish Woods small caves, the left one | Flippers | D |
| CV-053 | Herb's (music) house, figurine set | 130 (or 136 if already cleared) | F–P |

Gates marked "+" are the earliest plausible from requirements, not stated by a source; stages.md settles route timing. S054 numbers fusions differently for some of these; use rewards, not its numbers.

## Heart Containers (CV-060)

Deepwood Shrine, Cave of Flames, Fortress of Winds, Temple of Droplets and Palace of Winds bosses; the sixth is from Librari in a Minish house near the Lake Hylia Wind Crest, opened by K100 (S050, S051, S053). Note S050's heart list describes it as "after the Four Sword", which matches K100's gate.

## Kinstone fusions (CV-100..CV-199: CV-099+N is fusion KN)

Numbering follows S050 and S053 (they agree). Partner "random" = offered by whichever eligible character rolls it; the reward is fixed. Shapes: G = green (sq = square notch, sl = slant, tri = triangle wedge), B = blue (S = S-curve, sq = squarish), R = red (jag, long, tri). Stage column is the gate at which it becomes possible (S051; S050 section order). Mysterious Walls and statues are objects.

Random fusions: **resolved, 18** (reconcile.md R01). The game's shared pool holds exactly 18 ids (24, 45, 53, 54, 55, 57, 60, 68, 70, 71, 78, 80, 83, 85, 86, 88, 95, 96) and they map one to one onto S051's K004–019, K021, K022. K020 (golden Tektite on Mt. Crenel, game id 59) sits in a fixed Mountain Minish list, so S053's 19 is wrong. A shared fusion is never tied to one character: every fuser with a random slot draws any unfused id from the pool, so the same fusion can be on offer from several people at once (decomp `src/common.c` `GetRandomSharedFusion`, `GetFusionToOffer`). Game ids for every fusion: `../coverage.json` (`fusion-NNN` = game id).

| K | Partner | Stone | Gate | Reward |
|---|---|---|---|---|
| 001 | Hurdy-Gurdy Man (forced) | B S | B | SHF tree: Piece of Heart |
| 002 | Mayor Hagen | R long | B | Ranch pool drains: big wallet |
| 003 | Stranger (Strato), Hyrule Town | R jag | B | Warp by Link's house to Wind Tribe home (Light Arrows chain) |
| 004 | random | G sq | B | Minish Woods chest: red stone |
| 005 | random | G sq | B | NW Minish Woods chest: blue stone |
| 006 | random | G sl | B | SHF pool: cave, 75 rupees |
| 007 | random | G tri | B | Golden Rope, Castle Garden |
| 008 | random | G tri | B | Castle Garden fairy fountain |
| 009 | random | G sq | B | Lon Lon north chest: 200 rupees |
| 010 | random | G tri | B | School Minish path chest: red stone |
| 011 | random | G tri | B | Village path chest: 200 rupees |
| 012 | random | G tri | B | North Field chest: 200 shells |
| 013 | random | G tri | B | Woods chest: red stone |
| 014 | random | G sl | B | Ranch Minish path chest: red stone |
| 015 | random | G sl | B | Golden Rope, Eastern Hills |
| 016 | random | G sq | B | Woods chest: 200 rupees |
| 017 | random | G sq | B | Woods crack: blue stone |
| 018 | random | G sl | B | SHF chest: 200 shells |
| 019 | random | G sl | B | Golden Octorok, Minish Woods |
| 020 | Melari's Mine Minish (fixed; game id 59) | G tri | B/C | Golden Tektite, Mt. Crenel |
| 021 | random | B S | B | North Field tree: fairies |
| 022 | random (game id 24, shared pool; C-03 resolved) | R tri | B | Castle Garden east fountain: Piece of Heart |
| 023 | Postman | B sq | C | Marcy sells the Swordsman Newsletter |
| 024 | Candy (inn) | B sq | C | Trilby Highlands platform |
| 025 | Fifi (Stockwell's dog, as Minish) | G sl | C | Minish path chest: blue stone |
| 026 | Smith | R tri | C | Eastern Hills chest: Empty Bottle |
| 027 | Smith | G sl | C | Trilby chest: red stone |
| 028 | Tingle | G sl | C | North Field switch tree (Magical Boomerang 1/4) |
| 029 | Eenie | B sq | C | Goron digger opens Goron Cave |
| 030 | Meenie | G sq | C | Crenel Wall chest: blue stone |
| 031 | Goron at the cave | B S | C | Goron Merchant comes to town |
| 032 | Ankle | G tri | C | Switch tree (Boomerang 2/4) |
| 033 | David Jr. | G sl | C | Switch tree + 200 shells (Boomerang 3/4) |
| 034 | Percy | R long | C | Western Wood tree raised, Percy's house |
| 035 | Crenel Base Minish | G sq | C | Chest: 200 rupees |
| 036 | Melari's Mine Minish | G tri | C | Woods chest: blue stone |
| 037 | Melari | R tri | C | Crenel beanstalk: Piece of Heart, 160 rupees |
| 038 | Mine Minish | G sq | C | Rainy path chest: blue stone |
| 039 | Mine Minish | G sl | C | Hot spring path chest: blue stone |
| 040 | Business Scrub, Castor Wilds | B sq | C | Woods tree with a stone-selling Scrub |
| 041–043 | Three statues, Castor Wilds | gold | C | All three break the path to the Wind Ruins |
| 044 | Lake Hylia Minish | R jag | D | Western Wood tree: Piece of Heart |
| 045 | Farore | R long | D | Gorman arrives (vacant house) |
| 046 | Bremor | R jag | D | Second house built |
| 047 | Zill or Minish Village Minish | G sq | D | Castor lilypad |
| 048 | Mama | G tri | D | Lake Hylia platform to cave |
| 049 | Wall, Minish Woods | B S | D | Goron (helper) |
| 050 | Zill or Village Minish | G sl | D | Castor lilypad |
| 051 | Zill or Village Minish | G tri | D | Castor lilypad |
| 052 | Eastern Hills Minish | B S | D | Beanstalk: Piece of Heart, 200 rupees, 200 shells |
| 053 | Woods Scrub (from K040) | G tri | D | Golden Octorok, Western Wood |
| 054 | Woods Scrub | G sl | D | Castor crack: red stone |
| 055 | Wall, Eastern Hills | B sq | D | Goron |
| 056 | South Field Minish | R tri | D | Syrup makes Red Potion |
| 057 | Western Wood Minish | B sq | D | Beanstalk: 320 rupees, red stone |
| 058 | Wall, Trilby | B sq | D | Goron |
| 059 | Knuckle | G sq | D | Switch tree + red stone (Boomerang 4/4) |
| 060 | Trilby Minish | G tri | D | Trilby pool: 75 rupees |
| 061 | North Field Minish | G sl | D | Wind Ruins chest: 200 shells |
| 062 | Castle Garden Minish | G sq | D | Western Wood dig spot: 400 rupees |
| 063 | Tingle | R jag | D | Golden Tektite, Mt. Crenel |
| 064 | Wind Ruins Minish | R long | D | Beanstalk: quiver to 70 |
| 065 | Wall, Mt. Crenel | B S | D | Goron |
| 066 | Librari (town library) | G sl | D | Golden Octorok, Wind Ruins. Library closes later (missable; he is reachable again after K100 per S050) |
| 067 | David Jr. | G sq | D | Melari path chest: 200 shells |
| 068 | Lake Hylia Minish | B sq | D | Beanstalk: Piece of Heart, 200 rupees, 200 shells |
| 069 | Belari | R jag | E | Wind Ruins chest: bomb bag to 99 |
| 070 | Gentari | R long | E | Remote Bombs |
| 071 | Spookter/Spekter ghost | B S | F | Harder chest game (Borlov) |
| 072 | Spookter/Spekter ghost | B sq | F | Ghost leaves town; Anju's henhouse opens |
| 073 | Dampé | B S | F/G | Grave opens: Gina, 100 shells |
| 074 | Dampé | G tri | F/G | Wind Ruins crack: red stone |
| 075 | Gina | G tri | F/G | Town waterfall: 200 shells |
| 076 | Gina | G tri | F/G | Western Wood chest: 100 shells |
| 077 | Din | R long | G | Joy Butterfly, Wind Ruins (faster arrows) |
| 078 | Nayru | R tri | G | Joy Butterfly, Royal Valley (faster swimming) |
| 079 | Farore | R jag | G | Joy Butterfly, Castor Wilds (faster digging) |
| 080 | Flurris | G sq | G | Golden Rope, Castor Wilds |
| 081 | Flurris | G sq | G | Western Wood dig spot: 300 rupees |
| 082 | Caprice | G sl | G | Veil Falls chest: blue stone |
| 083 | Source of the Flow door (story) | gold | F | Way up Veil Falls |
| 084 | Hailey | G sq | G | Golden Tektite, Veil Falls |
| 085 | Gale | R tri | G | Veil Falls waterfall: Piece of Heart |
| 086–090 | Five Mysterious Clouds (story) | gold | F | Tornado to the Wind Tribe |
| 091 | Siroc | G tri | G | Graveyard chest: red stone |
| 092 | Siroc | G sq | G | Graveyard chest: red stone |
| 093 | Tina | G sl | G | Trilby chest: red stone |
| 094 | Wall, north Lake Hylia | B S | G | Goron (S051: possible as soon as the Cape is held) |
| 095 | Waveblade | R tri | G | Greatblade's dojo |
| 096 | Grayblade | R jag | G | Scarblade's dojo |
| 097 | Grimblade | R long | G | Splitblade's dojo |
| 098 | Goron in the cave | R jag | H | Biggoron wakes (Mirror Shield) |
| 099 | Swim-house Minish, east of abbey | R long | H | Veil Falls platform: Piece of Heart |
| 100 | Same Minish | R jag | H | Lake Hylia crack: Librari, Heart Container |

Stage differences between sources on 083 and 086–090 (S050 lists them in the Royal Crypt block, S051 gives its stage 5): they are story fusions, so the route fixes their timing. S050 names Gale only as the K085 partner; S051 agrees.

## Figurines (CV-200) 

130 available before the ending, 6 more on a cleared file. A new figure joins the pool when its gate is met (S052 table; S050 list agrees in outline). The decode should supply the exact per-figure flags.

| Gate | Added | Pool | Figures |
|---|---|---|---|
| Deepwood cleared | 48 | 48 | Capless Link, Ezlo and Link, Ezlo (Cap), Zelda, King Daltus, Potho, Anju, Brocco, Festari, Forest Picori, Gentari, Hagen, Pina, Postman, Rem, Smith, Stamp, Stockwell, Funday School, Gregal & the Ghost, Mama's Cafe, Peaceful Hyrule 1–2, Carpenters, Wheaton & Pita, Zill and Friends, Acro-Bandits, Beetle, Bob-omb, Boulder, Business Scrub, Chaser, Chuchu, Helmasaur, Keaton, Keese, Octorok, Peahat, Pesto, Puffstool, Rollobite, Sluggula, Spiked Beetle, Spiny Beetle, Tektite, Trap, Big Green Chuchu, Madderpillar |
| Cave of Flames | 3 | 51 | Great Butterfly Fairy, Spiny Chuchu, Gleerok |
| Western Wood | 9 | 60 | Din, Farore, Nayru, Vaati, Eenie & Meenie, Happy Hearth Inn, Bow Moblin, Crow & Takkuri, Spear Moblin |
| Fortress of Winds | 25 | 85 | Borlov, Gorman, Great Mayfly Fairy, Melari, Minish Vaati, Monster Lady, Mountain Picori, Percy, Syrup, At Lon Lon Ranch, Cucco!, Vassals, Armos, Eyegore Statue, Floor Master, Leever, Like Like, Moldorm, Rope, Rupee Like, Spark, Stalfos, Wizzrobe, Darknut, Mazaal |
| Temple of Droplets sub-boss | 1 | 86 | Big Blue Chuchu |
| Temple of Droplets cleared | 12 | 98 | Dr. Left, Librari, Simon, Town Picori, Library, Peaceful Hyrule 3, Young Couple, Moldworm, Mulldozer, Scissors Beetle, Wallmaster, Big Octorok |
| Royal Crypt | 5 | 103 | Dampé, Great Dragonfly Fairy, Gustaf, Door Mimic, Ghini |
| Palace of Winds sub-boss | 6 | 109 | Biggoron, Wind Tribe, Cloud Piranha, Lakitu, Rock Chuchu, Red Wisp |
| Palace of Winds cleared | 10 | 119 | Carlov, Blade Brothers, Tingle Siblings, Bombarossa, Fire Wizzrobe, Gibdo, Ice Wizzrobe, Ball and Chain Soldier, Gyorg Pair, Red Darknut |
| Ending (cleared file) | 6 | +6 | Minish Ezlo, Zelda & Link, Black Knight, Vaati Reborn, Vaati Transfigured, Vaati's Wrath |

Eleven optional unlocks, +1 each (48+3+9+25+1+12+5+6+10 = 119; +11 = 130): Beedle (Gust Jar the dusty stall in town), Marcy (K023), Crenel Hermit (meet him), Joy Butterfly (K077/078/079), Gina (Dampé fusion), Goron (finish the Goron Cave), Goron Merchant (K031), Spookter & Spekter (ghost fusion K072), Golden Octorok, Golden Tektite, Golden Rope (a fusion that spawns each).

Machine (CV-201, S052 + data): Carlov, reached after the Cave of Flames (Cane of Pacci) through Hyrule Town; 1 shell per try plus extra shells to raise the shown chance (hold R for steps of 10); a duplicate refunds 5 rupees (S052; data message carries 5). Odds: SY-040. Rewards (CV-202): show the set to Herb outside Mama's Cafe to open the robot-roofed house (Piece of Heart, 3 × 200 rupees, phonograph; S050, S052, S053) — needs 130, or 136 once the file is cleared (S053); Carlov Medal at 136, after which shells stop being sold and dropped (S050; data).

Hazard (CV-203): do not trade when Carlov says there is nothing new. S050 and S053 report a glitched figure that can block the Medal. Not verified in USA code.

## Sword techniques (CV-300..)

| ID | Scroll / upgrade | Teacher, place | Needs | Gate |
|---|---|---|---|---|
| CV-300 | Spin Attack (required by story) | Swiftblade, Hyrule Town | Smith's Sword | B |
| CV-301 | Rock Breaker | Swiftblade | White Sword, 2 Elements | C |
| CV-302 | Dash Attack | Swiftblade | Pegasus Boots | C |
| CV-303 | Down Thrust | Swiftblade | Roc's Cape | G |
| CV-304 | Roll Attack | Grayblade, Mt. Crenel | Grip Ring, 2 clones | C |
| CV-305 | Sword Beam | Grimblade, Castle Garden | Lantern (torches) | E |
| CV-306 | Peril Beam | Waveblade, Lake Hylia | Flippers, 10 hearts | D |
| CV-307 | Great Spin Attack | Swiftblade the First, Castor Wilds | the other 7 scrolls, Boots | G |
| CV-308 | Faster Spin charge | Scarblade, Castor Wilds | K096 | G |
| CV-309 | Faster split charge | Splitblade, Veil Falls | K097 | G |
| CV-310 | Longer Great Spin | Greatblade, North Field | K095 | G |

Sources: S050, S052. Note S052 says Sword Beam from the Lantern, S050 the same; S050 puts Rock Breaker's condition at two Elements, S052 only "White Sword".

## Bottles, capacity, gear (CV-320..)

| ID | Item | Method | Gate |
|---|---|---|---|
| CV-320 | Bottle 1 | Business Scrub cave, Trilby Highlands, 20 rupees | B |
| CV-321 | Bottle 2 | Chest from K026 (Smith) | C |
| CV-322 | Bottle 3 | Stockwell's lake house: dog food errand, take it from the dog bowl (S053, S054) | C |
| CV-323 | Bottle 4 | Goron Cave innermost chest (all Goron fusions) | D–G |
| CV-330 | Wallet 300 / 500 / 999 | Stockwell 80 rupees; Great Butterfly Fairy; K002 | B+ |
| CV-331 | Bomb bag 30 / 50 / 99 | Stockwell 600; Great Mayfly Fairy (Crenel Wall, answer "neither"); K069 | B–E |
| CV-332 | Quiver 50 / 70 / 99 | Stockwell 600; K064; Great Dragonfly Fairy (Royal Valley quiz) | C–F |
| CV-333 | Remote Bombs | K070, then Belari swaps types | E |
| CV-334 | Boomerang / Magical Boomerang | Stockwell 300 / K028+032+033+059, four switches, North Field chest | B / D+ |
| CV-335 | Light Arrows | K003, clear the ghost on Gregal with the Gust Jar, return later (missable: missables.md) | D+ |
| CV-336 | Mirror Shield | Goron quest, K098; after beating Vaati give Biggoron the Small Shield and come back | P |
| CV-337 | Grip Ring, Power Bracelets, Flippers | Crenel Business Scrub; library/Minish side chain; return the library books | route |

Story gear (Sword tiers, Shield, Gust Jar, Bombs, Cane, Boots, Bow, Mitts, Ocarina, Lantern, Cape) is in S050 items page; stages.md covers it. Upgrade prices and gates: S050 gear page; sizes from data.

Great Fairy answers, **confirmed from data** (reconcile.md R11): Royal Valley quiz No, No, Yes, No, No (the choice tree in the USA message table only reaches the reward message along that path; script `graveyard/script_GreatFairyArrows.inc`); Mt. Crenel wall: the third option ("neither"); Minish Woods: agree twice. Agrees with S050.

## Other trackables (CV-340..)

- CV-340 Joy Butterflies: K077–079; each permanently speeds arrows, swimming, digging (S050, S052).
- CV-341 Anju's Cucco game: 10 levels (RT-030); level 10 gives the Piece of Heart (CV-048).
- CV-342 Wind Crests, 8: Hyrule Town (north exit), Minish Woods, South Field (by Link's house), Mt. Crenel (by Cave of Flames), Castor Wilds, Lake Hylia (auto, S050), Veil Falls, Cloud Tops (S050; S053 agrees on 8).
- CV-343 Phonograph sound test: 28 tracks before the ending, 52 after (S050; confirmed in data: `src/npc/phonograph.c` switches from 0x1C to 0x34 tracks on the game-clear flag, reconcile.md R12).
- CV-344 Tingle Siblings: Tingle, Ankle, Knuckle, David Jr. (fusions above); Tingle Trophy at 100.
- CV-345 Goron quest: K029/031, then five Walls (K049, 055, 058, 065, 094), then K098 (S050; S051 words the K029/wall order as interchangeable). S053 speaks of six Gorons digging.
- CV-346 Golden enemies: nine fusions (K007, 015, 019, 020, 053, 063, 066, 080, 084). Prize from data: 100 Rupees each; one golden Tektite form drops 200 (decomp `src/enemy/octorokGolden.c`, `ropeGolden.c`, `tektiteGolden.c`). Killing one with the Gust Jar does not set its defeated flag, so it comes back.
- Picolytes (six colours) are consumables, not a collection.

## coverage.json (CV-400, 2026-12-25)

Filled from data: 364 collectibles, no achievements. Pieces of Heart 44, Heart Containers 6, Kinstone Fusions 100, Figurines 136, Sword Techniques 11, Bottles 4, Capacity Upgrades 9 (3 wallet, 3 bomb bag, 3 quiver), Equipment 29, Joy Butterflies 3, Wind Crests 8, Great Fairies 3, Golden Enemies 9, Completion 2 (Tingle Trophy, Carlov Medal). IDs come from game data: placed heart pieces are `poh-<decomp room>-f<save flag>` plus three scripted ones; fusions `fusion-NNN` by game id; figurines `figurine-NNN` by figurine number; golden enemies `golden-a`…`golden-i` by the game's golden-enemy flag letter. Names are ours. Heart-piece names for the three Lake Hylia, two Minish Woods and two Veil Falls pieces are by map position; match them to CV-010..053 when the route is written. All `steps` arrays are empty until the route exists.
