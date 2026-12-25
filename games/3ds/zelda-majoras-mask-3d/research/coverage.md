# Coverage evidence — The Legend of Zelda: Majora's Mask 3D (3DS, USA)

Original summary, Stage 2, 2026-12-24, coverage agent. Feeds `../coverage.json`: 0 achievements, 356 tracked collectibles, 9 excluded entries. Claim IDs `CV-nnn` are permanent. Inputs: `stages.md` (ST-, HP and SF numbering from S001), `systems.md` (SY-), `data.md` (DATA-, decoded tables in `source-notes/decoded/`), S060 (the cartridge's US message file: item, notebook-event and notebook-result strings; referenced by message id, never quoted), D06 (MM3D randomizer vanilla location table, cross-reference only). One web search was used (S300, `source-notes/manifest-cov.md`). Coverage items have empty `steps` until Stage 4 maps them, as OoT3D's did at its gate; the validator warns, it doesn't fail, while the pack is a draft.

Evidence grades: **data** = the decoded cartridge places it (DATA-004 to DATA-007); **game text** = S060 names the reward or condition; **D06** = the randomizer's vanilla table lists it; **2 sources** / **1 source** = written guides.

## What 100% means here

- **CV-001 No achievements, no completion percentage.** The 3DS has none (intake). The game's own trackers are the Bombers' Notebook (63 events), the Quest Status screen (masks, songs, remains, hearts), the Stray Fairy count per temple and the fishing journal. Everything is ticked by hand.
- **CV-002 Definition.** Every mask (24), Piece of Heart (52), Heart Container (4), Boss Remains (4), song (12; the composed Scarecrow's Song is excluded, CV-061), Stray Fairy (60 temple + Clock Town), Great Fairy gift (5; the Great Fairy's Mask sits under Masks), Gold Skulltula token (60; their rewards sit under Masks and Upgrades), inventory item (13), Gilded Sword, Mirror Shield and the Notebook, capacity upgrade (7), bottle (7), Bombers' Notebook event (63), fish species (24), Tingle map (6), owl statue (10), and Majora defeated. Minigame prizes are not a separate group: each prize that is a tracked item sits in its own group and each minigame is also a notebook event (CV-040).
- **CV-003 Group counts.** Masks 24; Pieces of Heart 52; Heart Containers 4; Boss Remains 4; Songs 12; Stray Fairies 61 (Clock Town 1, Woodfall 15, Snowhead 15, Great Bay 15, Stone Tower 15); Great Fairy gifts 5; Gold Skulltulas 60 (Swamp 30, Oceanside 30); Inventory items 13; Equipment and quest items 3; Upgrades 7; Bottles 7; Bombers' Notebook events 63; Fishing journal 24; Tingle maps 6; Owl statues 10; Story milestones 1. Total 356.
- **CV-004 Heart arithmetic.** 3 starting hearts + 4 containers + 52/4 = 13 from pieces = 20 (EG-001). 48 pieces before the moon, 4 on it.
- **CV-005 Both setups.** No coverage item changes with Project Restoration: no reward, minigame prize, fairy reward or collectible is moved or removed (mods.md, "Changes against vanilla" and the boss table). So no item carries `when`. Re-check if a later source-wide audit of the mod finds one.

## Cross-checks against the decoded data and game text

- **CV-010 Gold Skulltulas: 60, data-validated.** 30 unique flags in each Spider House; D06 lists 30 + 30 (DATA-004). Names follow S001's room order (stages.md GS-S, GS-O). **Container counts disagree with S001's wording:** the data puts tokens in 2 pots, 2 crates, 4 beehives and 3 soft-soil patches (Swamp) and 1 pot, 1 crate, 1 barrel and 2 picture frames (Oceanside); S001 describes five Oceanside and four Swamp tokens as "jar" or "pot" ones and two Oceanside ones as crates. Soil, beehive, barrel and picture counts agree. So some "jar" tokens are wall tokens beside or behind jars. The count is not in doubt; Stage 4 matches each token to its decoded room and position (`item-locations.json`) before writing steps (stages.md G-03).
- **CV-011 Stray Fairies: 61, data-validated.** 15 per temple plus Clock Town (DATA-005; D06 totals agree). Woodfall's 15 sit in rooms 0 (4), 1 (4), 2 (2), 3 (2), 5, 9 and 10 (one each); Stone Tower's 15 are all chests, each present in both orientations under one flag. Names follow S001's 3DS numbering.
- **CV-012 Pieces of Heart: 52.** 26 placed in scene data (17 freestanding, 8 chests, 1 grotto beehive; DATA-007) plus 26 rewards, each confirmed by a notebook result or reward string in S060 or listed by D06. The placed scenes match the table one for one (data column). S001, S002 and S005 all count 52.
- **CV-013 Great Fairy gifts follow the 3DS assignment.** S060's notebook results name the Woodfall fairy for doubled magic and the Snowhead fairy for the spin attack (C-01). D06 labels them the N64 way; the game text wins.
- **CV-014 Notebook: 63 events, from the game.** S060 holds exactly 63 event titles (message ids 0x4F4C to 0x4F8D) and a result string for each step; S051 also says 63. The coverage names are our own short labels, not the in-game titles. Several events have more than one step (for example the three lottery days, the five title-deed trades, the four Gossip Stones, the frog choir's five steps); an event counts as done when every step shows completed.
- **CV-015 Fish: 24, from the game.** The fishing journal lists 12 species per hole (S060 0x5AA0 to 0x5AB7). One species' in-game name is the Nuptuna (systems.md had Neptuna). No completion reward was found (SY-183), but the owner's 100% includes fishing, so each species is tracked.
- **CV-016 Bottles: 7.** Every one has a reward string (S060) or D06 entry; the 3DS adds the Gorman milk errand and turns Koume's cruise into a bottle.

## Group notes

- **CV-020 Gold Skulltula rewards.** Swamp: Mask of Truth (`mask-truth`). Oceanside: Giant Wallet on Day 1 only; a Day 2 clear gives 50 rupees and a Final Day clear 20 (S060 0x113B, 0x1140, 0x51B0, 0x51B1; D06 day-1/2/3 entries). The mask-order Piece of Heart is separate (`hp-oceanside-mask-order`).
- **CV-021 Bank.** 200 banked gives the Adult Wallet, 1,000 a Blue Rupee (D06; not tracked), 5,000 a Piece of Heart.
- **CV-022 Songs.** The 12 learned songs; the Goron Lullaby Intro is a step toward the Lullaby, not separate.
- **CV-023 Upgrades.** The bow's base 30 comes with `item-bow`. The 30 bag is sold by the Bomb Shop only after the old lady is saved, otherwise by the Curiosity Shop on the Final Night (SY-134); either counts.
- **CV-024 Owl statues and Tingle maps** are kept across cycles (SY-013) and shown on the map; they are cheap to list and help the player see what's left. The owl in South Clock Town is forced.

## Minigames and what they give

- **CV-040** Tracked prizes per minigame: Town gallery `upg-quiver-40`, `hp-town-gallery-perfect`; Swamp gallery `upg-quiver-50`, `hp-swamp-gallery`; Honey & Darling `hp-honey-darling`; Deku Playground `hp-deku-playground`; Treasure Chest Shop `hp-treasure-chest-goron`; Swordsman's School `hp-swordsman-school`; Postman `hp-postman-counting`; Keaton `hp-keaton-quiz`; Koume's cruise `bottle-koume-cruise`; pictograph contest `hp-pictograph-contest`; Goron Race `bottle-goron-race`; Romani's balloons `song-epona`; Doggy Racetrack `hp-doggy-race`; Gorman Track `mask-garo`; beaver races `bottle-beaver-race`, `hp-beaver-race-2`; fisherman `hp-fisherman-jumping`; Spirit House `hp-spirit-house`; Secret Shrine `hp-secret-shrine`; Marine Lab `hp-marine-lab-fish`. Prize-less or rupee-only games (lottery, Zora pots, stage lights, Lulu pictographs, single-day wins) are tracked only through their notebook events (`nb-lottery`, `nb-zora-pots`, `nb-stage-lights`, `nb-lulu-pictograph`).
- **CV-062 Sakon raid is a step, not an event (2026-12-24).** S060 0x5147 (the raid on Sakon's hideout) is a notebook result string between the pendant (0x5146) and the Couple's Mask (0x5148), not one of the 63 event titles (0x4F4C to 0x4F8D). It counts toward `nb-anju-kafei-vow`, which maps the raid step and the reunion step.
- **CV-041 Lottery (resolved 2026-12-24).** `nb-lottery` needs a win on each of the three days. The N64 code draws the three days' winning numbers once, when the file is created, and never redraws them (D01 `z_sram_NES.c` Sram_InitNewSave → Sram_GenerateRandomSaveFields, the only caller besides the debug save; `z_en_kujiya.c` CHECK_LOTTERY_NUMBERS compares the guess with `lotteryCodes[day]`). The 3DS announces each day's winning numbers in the evening and a losing ticket's notebook entry records them (S060 0x2B65, 0x51C9 to 0x51CB). Route: buy any ticket on each day of one cycle, read the three numbers from the notebook, buy those numbers in a later cycle. Intended play, no save reloads. That the 3DS keeps the per-file draw is strong inference (the notebook recording the numbers only helps if they repeat); it's confirmed by the first winning ticket.

## Data agent's leads, settled here

- **CV-050 10-Deku-Nut chest in `z2_openingdan`:** reachable and on the forced opening path (Deku flights to a small chest; S001 prologue > chasing Skull Kid, S002 first three days). A consumable; not tracked.
- **CV-051 Empty chest on the Moon's Goron trial:** the trial's rolling track uses chests as bumpers you bounce off (S001 the-moon, S004 the-moon). Not an item; not tracked.
- **CV-052 Grotto beehive heart piece:** the same grotto D06 calls the Bio Deku Baba grotto; S006 and S001 describe it as the west-boulder grotto whose beehive drops the piece into the water (HP-27). Settled: one place, three descriptions.
- **CV-053 Pirates' Fortress barrel with the fairy drop index:** every temple total already matches at 15 (DATA-005), and Stray Fairies outside temples other than Clock Town are not known to exist. Not tracked; noted in to-confirm.md as a play-time curiosity only.

## Exclusions

- **CV-060** Excluded with reasons (also in `coverage.json` group "Exclusions"): achievements; dungeon maps, compasses, keys and minor chests; starting gear and the Razor Sword; one-cycle quest keepsakes; the Scarecrow's Song; records and repeat prizes; Gossip Stones and the Sheikah Stone; cows, milk, shop stock and Business Scrub sales; test-scene content.
- **CV-061 Scarecrow's Song.** Set at the Astral Observatory or Trading Post scarecrow, forgotten at every reset (SY-012), needed only for HP-28 and HP-29. Excluded as a collectible; the two heart steps set it in their own cycle.

## Tables

### Masks (24)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| mask-deku | Deku Mask | Opening cycle: Song of Healing from the Mask Salesman (forced) | ST-013; SY-101; S060 notebook |
| mask-goron | Goron Mask | Darmani's ghost in Goron Village, Lens of Truth, Song of Healing (forced) | ST-061; SY-102 |
| mask-zora | Zora Mask | Mikau on Great Bay Coast, Song of Healing (forced) | ST-110; SY-103 |
| mask-fierce-deity | Fierce Deity's Mask | Moon: all four trial children, 20 masks given; last | ST-173; SY-126; S060 notebook result |
| mask-great-fairy | Great Fairy's Mask | Return the Clock Town Stray Fairy again as Hylian | ST-010; SY-105; S060 |
| mask-blast | Blast Mask | Stop the thief in North Clock Town just after 00:00, Night 1 | ST-022; SY-121; S060 |
| mask-bremen | Bremen Mask | Guru-Guru at the Laundry Pool, Night 1 or 2, as Hylian | ST-026; SY-120; S060 |
| mask-bunny-hood | Bunny Hood | Cucco Shack: march the ten chicks with the Bremen Mask, daytime | ST-094; SY-108; S060 |
| mask-kafei | Kafei's Mask | Madame Aroma, Mayor's Residence, Day 1 or 2 from 10:00 | ST-036; SY-106; C-07 |
| mask-keaton | Keaton Mask | Curiosity Shop man in Kafei's hideout, Final Day afternoon (Anju and Kafei chain) | ST-102; SY-109; S060 |
| mask-couples | Couple's Mask | Anju and Kafei reunion, Stock Pot Inn, end of the Final Night | ST-102; SY-114; S060 |
| mask-all-night | All-Night Mask | Curiosity Shop, Final Night from 22:00, 500 rupees, only after saving the old lady that cycle | ST-029; SY-107; DATA-008 |
| mask-kamaro | Kamaro's Mask | Kamaro, north Termina Field, 00:00 to 06:00, Song of Healing | ST-025; SY-117; S060 |
| mask-scents | Mask of Scents | Deku Butler race after Woodfall is cleared and the princess returned | ST-053; SY-122; S060 |
| mask-truth | Mask of Truth | Swamp Spider House: all 30 tokens in one day | ST-054; SY-118; S060 |
| mask-don-gero | Don Gero's Mask | Rock sirloin from the Goron Shrine chandelier to the hungry Goron (winter Mountain Village) | ST-064; SY-116; S060 |
| mask-postman-hat | Postman's Hat | Give the Special Delivery to Mama to the Postman, Final Night | ST-102; SY-113; S060 |
| mask-romani | Romani's Mask | Escort Cremia's wagon, Night 2, after the alien defence that cycle | ST-093; SY-111; S060 |
| mask-troupe-leader | Troupe Leader's Mask | Milk Bar sound check (Romani's Mask), Night 1 or 2, all four forms | ST-105; SY-112; S060 |
| mask-garo | Garo's Mask | Win the Gorman Track race on Epona (forced for Ikana) | ST-096; SY-110; S060 |
| mask-captains-hat | Captain's Hat | Defeat Captain Keeta in Ikana Graveyard (forced) | ST-130; SY-124 |
| mask-stone | Stone Mask | Shiro in Pirates' Fortress (Lens of Truth), give a Red Potion | ST-107; SY-119; S060 |
| mask-gibdo | Gibdo Mask | Pamela's father, Music Box House, Song of Healing (forced) | ST-134; SY-115 |
| mask-giant | Giant's Mask | Twinmold fight, after the first worm (3DS change; forced) | ST-162; SY-123 |

### Pieces of Heart (52)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| hp-clock-tower-ledge | South Clock Town, Clock Tower ledge (HP-01) | Deku flower after the Moon's Tear trade | freestanding (data, SCT) |
| hp-nct-tree | North Clock Town, tree by the slide (HP-02) | climb from the pillars | freestanding (data, NCT) |
| hp-deku-playground | Deku Scrub Playground, three days (HP-03) | beat the record D1, D2 and D3 in one cycle | S060 result; D06 |
| hp-inn-toilet-hand | Stock Pot Inn toilet hand (HP-04) | 00:00 to 06:00, give a title deed or letter (C-12) | S060 result; D06 |
| hp-swordsman-school | Swordsman's School expert course (HP-05) | all 10 logs with jump attacks | S060 result; D06 |
| hp-postman-counting | Postman's 10-second count (HP-06) | Day 1 from 15:00 (C-08); Bunny Hood shows the timer | S060 result; D06 |
| hp-bank-5000 | Bank, 5,000 rupees banked (HP-07) | cumulative across cycles | S060 result; D06 |
| hp-tf-peahat-grotto | Termina Field, Peahat grotto (HP-08) | kill the Peahat, chest | chest (data); D06 |
| hp-tf-dodongo-grotto | Termina Field, Dodongo grotto (HP-09) | two Dodongos, chest | chest (data); D06 |
| hp-rosa-sisters | Rosa Sisters, West Clock Town (HP-10) | Kamaro's Mask, Night 1 or 2 | S060 result; D06 |
| hp-swamp-road-tree | Road to Southern Swamp, tree (HP-11) | climb or Deku hop | freestanding (data); D06 |
| hp-deku-palace-garden | Deku Palace, west garden (HP-12) | Deku form | freestanding (data); D06 |
| hp-pictograph-contest | Swamp Tourist Center pictograph contest (HP-13) | Deku King picture before Woodfall is cleared that cycle | S060 result; D06 |
| hp-tourist-center-roof | Swamp Tourist Center roof (HP-14) | Land deed traded for the Swamp deed, Deku flower | freestanding (data); D06 |
| hp-woodfall-platform-chest | Woodfall, chest on a platform (HP-15) | Deku flights outside the temple | chest (data, Woodfall bridge) |
| hp-town-gallery-perfect | Town Shooting Gallery, perfect 50 (HP-16) | bow | S060 result; D06 |
| hp-swamp-gallery | Swamp Shooting Gallery, 2,180+ (HP-17) | bow (C-02) | S060 result; D06 |
| hp-honey-darling | Honey & Darling, three days (HP-18) | perfect D1, D2, D3 in one cycle; bombs, Bombchus, bow | S060 result; D06 |
| hp-gossip-stones | Four Gossip Stone grottos, one colour (HP-19) | Sonata, Lullaby or Bossa Nova at all four | S060 result; D06 |
| hp-doggy-race | Doggy Racetrack, 150 rupees won (HP-20) | bet 50, Mask of Truth | S060 result; D06 |
| hp-goron-village-ledge | Goron Village ledge (HP-21) | Swamp deed traded for the Mountain deed | freestanding (data); D06 |
| hp-treasure-chest-goron | Treasure Chest Shop as Goron (HP-22) | first win as Goron | S060 result; D06 (set at run time) |
| hp-graveyard-night-2 | Beneath the Graveyard, Night 2 (HP-23) | Captain's Hat, Iron Knuckle, chest | chest (data); S060 result |
| hp-graveyard-night-3 | Dampé's digging, Night 3 (HP-24) | Big Poe, chest (3DS; C-11) | chest (data, flag 0x10); S060 result |
| hp-pirates-sewer-cage | Pirates' Fortress sewer cage (HP-25) | Goron switch, Zora | freestanding (data); D06 |
| hp-pinnacle-rock | Pinnacle Rock sea snakes (HP-26) | Seahorse, kill all eight snakes | S060 result; D06 |
| hp-tf-beehive-grotto | Termina Field, beehive grotto (west boulder) (HP-27) | shoot the hive, dive as Zora; same grotto D06 calls the Bio Deku Baba grotto | beehive drop (data, grotto room 11); D06 |
| hp-snowhead-road-pillar | Road to Snowhead, pillar (HP-28) | Lens, Scarecrow's Song, Hookshot | freestanding (data); D06 |
| hp-great-bay-ledge | Great Bay Coast, cliff ledge (HP-29) | Magic Bean, water, Scarecrow's Song, Hookshot | freestanding (data); D06 |
| hp-marine-lab-fish | Marine Research Lab, feed the fish (HP-30) | bottled fish, 4 to 7 feedings | S060 result; D06 |
| hp-zora-cape-like-like | Zora Cape, Like Like by the waterfall (HP-31) | Zora, underwater | freestanding (data); D06 |
| hp-beaver-race-2 | Beaver brothers, second race (HP-32) | after the first win | S060 result; D06 |
| hp-oceanside-mask-order | Oceanside Spider House, mask order (HP-33) | Captain's Hat, bow | chest (data); S060 result |
| hp-zora-hall-lulu-room | Zora Hall, Lulu's room ledge (HP-34) | Mountain deed traded for the Ocean deed | freestanding (data, band room); D06 |
| hp-ikana-canyon-ledge | Ikana Canyon ledge (HP-35) | Ocean deed traded, Deku flower | freestanding (data); D06 |
| hp-telescope-scrub | Business Scrub in the field hole (HP-36) | watch him through the telescope, refuse 150, pay 100 | S060 result; D06 |
| hp-grandma-carnival | Anju's Grandmother, carnival story (HP-37) | All-Night Mask, Day 1 or 2 | S060 result; D06 |
| hp-grandma-giants | Anju's Grandmother, giants story (HP-38) | All-Night Mask, answer you don't know | S060 result; D06 |
| hp-zora-hall-evan | Zora Hall, Evan's song (HP-39) | Mikau's diary, Japas, then Evan as Hylian | S060 result; D06 |
| hp-fisherman-jumping | Fisherman's jumping game (HP-40) | after Gyorg, 20 points | S060 result; D06 |
| hp-frog-choir | Frog choir, spring Mountain Village (HP-41) | Don Gero's Mask, four frogs | S060 result; D06 |
| hp-goron-road-spring-chest | Road to Goron Village, underwater chest (HP-42) | spring, Zora dive | chest (data, Twin Islands ramp) |
| hp-spirit-house | Spirit House, Poe sisters (HP-43) | 30 rupees, inside the time limit | S060 result; D06 |
| hp-ikana-castle-roof | Ikana Castle roof (HP-44) | crystal switch, Deku flowers | freestanding (data); D06 |
| hp-secret-shrine | Secret Shrine (HP-45) | Light Arrows, four mini-boss rooms | chest (data); S060 result |
| hp-postman-hat-mailbox | First mailbox opened with the Postman's Hat (HP-46) | any mailbox | D06 postbox; ST-035 |
| hp-keaton-quiz | Keaton quiz (HP-47) | Keaton Mask, five answers | S060 result; D06 |
| hp-mayor-couples-mask | Mayor's meeting with the Couple's Mask (HP-48) | Mayor's Residence from 10:00 | S060 result; D06 |
| hp-moon-odolwa-trial | Moon, Odolwa child's trial (HP-49) | 2 masks given; Deku trial | freestanding (data); D06 |
| hp-moon-goht-trial | Moon, Goht child's trial (HP-50) | 4 masks given; Goron trial | freestanding (data); D06 |
| hp-moon-gyorg-trial | Moon, Gyorg child's trial (HP-51) | 6 masks given; Zora trial | freestanding (data); D06 |
| hp-moon-twinmold-trial | Moon, Twinmold child's trial (HP-52) | 8 masks given; Link trial | freestanding (data); D06 |

### Heart Containers (4)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| hc-odolwa | Heart Container: Odolwa | Woodfall Temple boss | ST-051; D06 |
| hc-goht | Heart Container: Goht | Snowhead Temple boss | ST-071; D06 |
| hc-gyorg | Heart Container: Gyorg | Great Bay Temple boss | ST-121; D06 |
| hc-twinmold | Heart Container: Twinmold | Stone Tower Temple boss | ST-163; D06 |

### Boss Remains (4)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| remains-odolwa | Odolwa's Remains | Woodfall Temple | ST-051; D06 |
| remains-goht | Goht's Remains | Snowhead Temple | ST-071; D06 |
| remains-gyorg | Gyorg's Remains | Great Bay Temple | ST-121; D06 |
| remains-twinmold | Twinmold's Remains | Stone Tower Temple | ST-163; D06 |

### Songs (12)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| song-time | Song of Time | Ocarina retrieved from Skull Kid, first cycle (forced) | ST-013; D06 |
| song-healing | Song of Healing | Mask Salesman, first cycle (forced) | ST-013; D06 |
| song-soaring | Song of Soaring | Owl stone, Southern Swamp (forced) | ST-040; D06 |
| song-sonata | Sonata of Awakening | Deku Palace monkey (forced) | ST-042; D06 |
| song-goron-lullaby | Goron Lullaby | Goron Elder's intro, then the baby (forced) | ST-062; D06 |
| song-epona | Epona's Song | Romani's balloon game, Day 1 | ST-091; SY-214; D06 |
| song-bossa-nova | New Wave Bossa Nova | Seven Zora Eggs in the Marine Lab (forced) | ST-114; D06 |
| song-storms | Song of Storms | Beneath the Graveyard, Night 1 (forced) | ST-131; S060 result |
| song-elegy | Elegy of Emptiness | Igos du Ikana (forced) | ST-136; D06 |
| song-oath | Oath to Order | After Odolwa (forced) | ST-051; D06 |
| song-inverted-time | Inverted Song of Time | Scarecrow hint (Observatory or Trading Post) | SY-031; ST-006 |
| song-double-time | Song of Double Time | Scarecrow hint (Observatory or Trading Post) | SY-031; ST-006 |

### Stray Fairies: Clock Town (1)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| sf-clock-town | Clock Town Stray Fairy | Laundry Pool by day, East Clock Town by night; return to the North Clock Town fountain | ST-010; DATA-005 (flag 0x7F, half-day mask) |

### Stray Fairies: Woodfall Temple (15)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| sf-wf-01 | Woodfall Stray Fairy 01: entrance room, middle platform | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-02 | Woodfall Stray Fairy 02: chest reached by a Deku flower | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-03 | Woodfall Stray Fairy 03: Deku Baba in the main room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-04 | Woodfall Stray Fairy 04: pots in a main-room corner | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-05 | Woodfall Stray Fairy 05: Skulltula in the bridge room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-06 | Woodfall Stray Fairy 06: chest after the Black Boe room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-07 | Woodfall Stray Fairy 07: north-east corner of the lower flower maze (3DS) | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-08 | Woodfall Stray Fairy 08: north end of the main room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-09 | Woodfall Stray Fairy 09: beehive (3DS: upper level of the flower room) | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-10 | Woodfall Stray Fairy 10: switch that spawns a south chest | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-11 | Woodfall Stray Fairy 11: beehive in the bridge room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-12 | Woodfall Stray Fairy 12: bubble at the back left of the last room | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-13 | Woodfall Stray Fairy 13: east alcove | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-14 | Woodfall Stray Fairy 14: higher up on the east side | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |
| sf-wf-15 | Woodfall Stray Fairy 15: west side | - | S001 woodfall pages; S006; DATA-005 (15: rooms 0x4, 1x4, 2x2, 3x2, 5, 9, 10) |

### Stray Fairies: Snowhead Temple (15)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| sf-sh-01 | Snowhead Stray Fairy 01: bubble right of the bridge | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-02 | Snowhead Stray Fairy 02: middle pillar | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-03 | Snowhead Stray Fairy 03: by the map room | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-04 | Snowhead Stray Fairy 04: small chest behind a false wall, pillar room | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-05 | Snowhead Stray Fairy 05: ceiling bubble in the White Boe room (Lens) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-06 | Snowhead Stray Fairy 06: basement lava switch chest | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-07 | Snowhead Stray Fairy 07: chest after three Freezards (3DS: east end) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-08 | Snowhead Stray Fairy 08: crate on a pillar (bomb) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-09 | Snowhead Stray Fairy 09: switch and block chest | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-10 | Snowhead Stray Fairy 10: chest behind the block door | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-11 | Snowhead Stray Fairy 11: invisible platforms, Bombchu room (Lens) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-12 | Snowhead Stray Fairy 12: cubby in the Eeno room (Lens) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-13 | Snowhead Stray Fairy 13: first Dinolfos | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-14 | Snowhead Stray Fairy 14: second Dinolfos | - | S001 snowhead pages; S003, S004; DATA-005 (15) |
| sf-sh-15 | Snowhead Stray Fairy 15: hidden cubby below the central pillar (Lens) | - | S001 snowhead pages; S003, S004; DATA-005 (15) |

### Stray Fairies: Great Bay Temple (15)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| sf-gb-01 | Great Bay Stray Fairy 01: four-torch chest | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-02 | Great Bay Stray Fairy 02: under the entry platform | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-03 | Great Bay Stray Fairy 03: upper ledge by a Skulltula | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-04 | Great Bay Stray Fairy 04: barrel up the ladder, central chamber | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-05 | Great Bay Stray Fairy 05: jar at the bottom centre | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-06 | Great Bay Stray Fairy 06: pots in the map room | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-07 | Great Bay Stray Fairy 07: Bio Deku Baba room chest | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-08 | Great Bay Stray Fairy 08: jar in the compass room | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-09 | Great Bay Stray Fairy 09: upper chest after the first green switch | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-10 | Great Bay Stray Fairy 10: chest beyond the gear via the torch platform | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-11 | Great Bay Stray Fairy 11: north alcove chest (freeze the waterfall) | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-12 | Great Bay Stray Fairy 12: barrel under the see-saw | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-13 | Great Bay Stray Fairy 13: fenced chest via the green pipes | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-14 | Great Bay Stray Fairy 14: bubble in the exit passage | - | S001 great-bay pages; S004; DATA-005 (15) |
| sf-gb-15 | Great Bay Stray Fairy 15: bubble under the final room's central platform | - | S001 great-bay pages; S004; DATA-005 (15) |

### Stray Fairies: Stone Tower Temple (15)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| sf-st-01 | Stone Tower Stray Fairy 01: eye-switch chest, entrance | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-02 | Stone Tower Stray Fairy 02: ceiling Hookshot chest, switch and bridge room | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-03 | Stone Tower Stray Fairy 03: sun-face chest, mirror room | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-04 | Stone Tower Stray Fairy 04: alcove behind the sun block | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-05 | Stone Tower Stray Fairy 05: hot-air room chest (pound the switch first) | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-06 | Stone Tower Stray Fairy 06: second hot-air room chest | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-07 | Stone Tower Stray Fairy 07: Eyegore chest, inverted bridge room | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-08 | Stone Tower Stray Fairy 08: sun face at the inverted entrance | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-09 | Stone Tower Stray Fairy 09: frozen eye switch chest, air room | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-10 | Stone Tower Stray Fairy 10: statue on a switch holds the flames off the chest | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-11 | Stone Tower Stray Fairy 11: Wizrobe chest | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-12 | Stone Tower Stray Fairy 12: upright entrance lower chest (after the inverted crystal switch) | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-13 | Stone Tower Stray Fairy 13: sun block and Beamos chest, upright bridge room | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-14 | Stone Tower Stray Fairy 14: water room chest spawned earlier | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |
| sf-st-15 | Stone Tower Stray Fairy 15: under the Hiploop bridge | - | S001 stone-tower pages; S004; DATA-005 (15, all chests) |

### Great Fairy gifts (5)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| gf-magic | Magic meter (Great Fairy of Magic) | Clock Town fairy returned as Deku Link | ST-010; SY-140; D06 |
| gf-double-magic | Doubled magic meter (Woodfall fountain) | 15 Woodfall fairies; 3DS swap (C-01) | S060 result 0x5162 |
| gf-spin-attack | Stronger spin attack (Snowhead fountain) | 15 Snowhead fairies; 3DS swap (C-01) | S060 result 0x5163 |
| gf-double-defense | Double Defense (Zora Cape fountain) | 15 Great Bay fairies | S060 result 0x5164; D06 |
| gf-great-fairy-sword | Great Fairy's Sword (Ikana Canyon fountain) | 15 Stone Tower fairies | S060 result 0x5165; D06 |

### Gold Skulltulas: Swamp Spider House (30)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| gs-swamp-01 | Swamp Spider House 01: entrance, water at the foot of the ramp | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-02 | Swamp Spider House 02: entrance, north-east pillar | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-03 | Swamp Spider House 03: entrance, jar left of the ramp | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-04 | Swamp Spider House 04: entrance, soft soil by the east wall (bugs) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-05 | Swamp Spider House 05: entrance, soft soil by the west wall (bugs) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-06 | Swamp Spider House 06: tombstone room, crate third from left (north-west) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-07 | Swamp Spider House 07: tombstone room, south-west crate | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-08 | Swamp Spider House 08: tombstone room, north-east boulder (bean and lily ride) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-09 | Swamp Spider House 09: tombstone room, on the tombstone (upper floor) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-10 | Swamp Spider House 10: tombstone room, behind a torch (upper floor) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-11 | Swamp Spider House 11: main room upper floor, north-west pillar | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-12 | Swamp Spider House 12: main room upper floor, north wall (Deku flower) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-13 | Swamp Spider House 13: main room upper floor, south-east soft soil (bugs) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-14 | Swamp Spider House 14: jar room, first beehive | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-15 | Swamp Spider House 15: jar room, second beehive | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-16 | Swamp Spider House 16: jar room, northern pot | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-17 | Swamp Spider House 17: jar room, second-southernmost pot | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-18 | Swamp Spider House 18: jar room, pots at the south end | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-19 | Swamp Spider House 19: jar room, vines in the north alcove | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-20 | Swamp Spider House 20: jar room, upper-ledge wall (wake the Deku with the Sonata) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-21 | Swamp Spider House 21: golden room, north beehive | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-22 | Swamp Spider House 22: golden room, north-east pillar | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-23 | Swamp Spider House 23: golden room, ladder after the crystal switch | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-24 | Swamp Spider House 24: golden room, west end (bean and spring water) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-25 | Swamp Spider House 25: tree room, north-east beehive | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-26 | Swamp Spider House 26: tree room, roll into the tree (1 of 3) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-27 | Swamp Spider House 27: tree room, roll into the tree (2 of 3) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-28 | Swamp Spider House 28: tree room, roll into the tree (3 of 3) | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-29 | Swamp Spider House 29: tree room, grass on the west side | - | S001 swamp-spider-house; DATA-004 (30 flags) |
| gs-swamp-30 | Swamp Spider House 30: tree room, perimeter grass | - | S001 swamp-spider-house; DATA-004 (30 flags) |

### Gold Skulltulas: Oceanside Spider House (30)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| gs-ocean-01 | Oceanside Spider House 01: entry ramp (1 of 2) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-02 | Oceanside Spider House 02: entry ramp (2 of 2) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-03 | Oceanside Spider House 03: lower entrance, behind the ceiling web (fire) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-04 | Oceanside Spider House 04: library, behind the west push bookcase (1 of 2) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-05 | Oceanside Spider House 05: library, behind the west push bookcase (2 of 2) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-06 | Oceanside Spider House 06: library, behind the pulled-apart north shelving | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-07 | Oceanside Spider House 07: library, behind the north-west Skull Kid painting | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-08 | Oceanside Spider House 08: library, north ceiling | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-09 | Oceanside Spider House 09: library, top of the south-east bookshelf | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-10 | Oceanside Spider House 10: library, behind the south-west painting | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-11 | Oceanside Spider House 11: stairwell, first jar | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-12 | Oceanside Spider House 12: stairwell, webbed last jar | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-13 | Oceanside Spider House 13: stairwell, wall | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-14 | Oceanside Spider House 14: stairwell, rafters | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-15 | Oceanside Spider House 15: stairwell, crevice between floors | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-16 | Oceanside Spider House 16: stairwell, jar by the door | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-17 | Oceanside Spider House 17: stairwell, hole behind the webbed crates | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-18 | Oceanside Spider House 18: stairwell, top jar on the crates | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-19 | Oceanside Spider House 19: stairwell, mask on the wall | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-20 | Oceanside Spider House 20: storage room, south brown crate | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-21 | Oceanside Spider House 21: storage room, north brown crate | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-22 | Oceanside Spider House 22: storage room, west wall | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-23 | Oceanside Spider House 23: storage room, ceiling web | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-24 | Oceanside Spider House 24: storage room, barrel above the south crates (Hookshot) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-25 | Oceanside Spider House 25: dining room, jar under the red mask | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-26 | Oceanside Spider House 26: dining room, behind a painting | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-27 | Oceanside Spider House 27: dining room, wall-ceiling crack seen from the table | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-28 | Oceanside Spider House 28: dining room, Goron pound on the table (1 of 3) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-29 | Oceanside Spider House 29: dining room, Goron pound on the table (2 of 3) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |
| gs-ocean-30 | Oceanside Spider House 30: dining room, Goron pound on the table (3 of 3) | - | S001 oceanside-spider-house; DATA-004 (30 flags) |

### Inventory items (13)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| item-ocarina | Ocarina of Time | Clock Tower top, first cycle (forced) | ST-013; D06 |
| item-bow | Hero's Bow | Woodfall Temple, Dinolfos (forced) | ST-050; D06 |
| item-fire-arrow | Fire Arrows | Snowhead Temple, Wizrobe (forced) | ST-070; D06 |
| item-ice-arrow | Ice Arrows | Great Bay Temple, Wart (forced) | ST-120; D06 |
| item-light-arrow | Light Arrows | Stone Tower Temple, Garo Master (forced) | ST-160; D06 |
| item-bombchu | Bombchus | Bomb Shop (10 for 40) or chests | SY-135; DATA-008 |
| item-deku-stick | Deku Sticks | Drops or Trading Post | SY-137; DATA-008 |
| item-deku-nut | Deku Nuts | Drops, opening chest or Trading Post | SY-137; DATA-006 |
| item-magic-beans | Magic Beans | Deku Palace grotto bean seller | ST-042; D06 |
| item-powder-keg | Powder Keg | Goron keg test, then Bomb Shop or Goron shop (forced) | ST-080; S060 result |
| item-pictograph-box | Pictograph Box | Koume after the Red Potion (forced) | ST-040; D06 |
| item-lens | Lens of Truth | Goron Village owl path chest (forced) | ST-061; DATA-006 |
| item-hookshot | Hookshot | Pirates' Fortress chest (forced) | ST-111; DATA-006 |

### Equipment and quest items (3)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| equip-gilded-sword | Gilded Sword | Razor Sword (100) on Day 1 plus Gold Dust by Day 2, same cycle | ST-082; SY-130; S060 result |
| equip-mirror-shield | Mirror Shield | Beneath the Well (forced) | ST-135; DATA-006 |
| quest-bombers-notebook | Bombers' Notebook | Mask Salesman after the Deku Mask (forced, 3DS) | ST-013; SY-150 |

### Upgrades (7)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| upg-adult-wallet | Adult Wallet (200) | Bank: 200 banked | S060 result 0x516C; D06 |
| upg-giant-wallet | Giant Wallet (500) | Oceanside Spider House cleared on Day 1 (C-05) | S060 0x113B, 0x1140, 0x516E; D06 |
| upg-bomb-bag | Bomb Bag (20) | Bomb Shop, 50 rupees (forced) | DATA-008; D06 |
| upg-big-bomb-bag | Big Bomb Bag (30) | Bomb Shop 90 after saving the old lady, or Curiosity Shop 100 | SY-134; DATA-008 |
| upg-biggest-bomb-bag | Biggest Bomb Bag (40) | Goron Village scrub as Goron: Big bag plus 200 | SY-134; S060 0x1600 |
| upg-quiver-40 | Quiver (40) | Town Shooting Gallery, 40+ | S060 result 0x516F; D06 |
| upg-quiver-50 | Quiver (50) | Swamp Shooting Gallery, all targets | S060 result 0x5170; D06 |

### Bottles (7)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| bottle-kotake | Bottle 1: Kotake's Red Potion | Woods of Mystery, saving Koume (forced) | ST-040; D06 |
| bottle-koume-cruise | Bottle 2: Koume's target cruise | After Odolwa that cycle, 20+ targets | S060 result 0x5189; D06 |
| bottle-goron-race | Bottle 3: Goron Race (Gold Dust) | Spring, first place | S060 result 0x5190; D06 |
| bottle-alien-defense | Bottle 4: Romani's barn defence (milk) | Night 1 from 02:00 | S060 0x515A, 0x515B; D06 |
| bottle-beaver-race | Bottle 5: Beaver race, first win | Waterfall Rapids, Zora | S060 result 0x519E; D06 |
| bottle-gorman-milk | Bottle 6: Gorman's Mystery Milk errand (3DS) | Troupe Leader's Mask, Day 2 morning to noon, 2 real minutes | ST-106; S060 0x5DC5-0x5DC8; D06 |
| bottle-aroma-chateau | Bottle 7: Madame Aroma (Chateau Romani) | Special Delivery to Mama, Milk Bar, Final Day | S060 result 0x514A; D06 |

### Bombers' Notebook events (63)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| nb-bombers-code | Bombers' hide-and-seek code (first cycle) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-inn-reservation | Room Key: claim the Goron's inn reservation | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-anju-letter | Anju's letter to Kafei and the pendant | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-anju-kafei-vow | Anju and Kafei reunion | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-mayor-meeting | Mayor's meeting ended with the Couple's Mask | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-aroma-search | Madame Aroma's search: Kafei's Mask and the Mama delivery | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-postman-count | Postman's counting game | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-postman-delivery | Postman delivers the Mama letter (Postman's Hat) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-all-night-mask | All-Night Mask bought at the Curiosity Shop | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-bomb-business | Old lady saved, Big Bomb Bag, Biggest Bomb Bag | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-grandma-carnival | Grandmother's carnival story | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-grandma-giants | Grandmother's giants story | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-toilet-hand | Inn toilet hand | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-guru-guru | Guru-Guru's story (Bremen Mask) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-kamaro | Kamaro's dance and the Rosa Sisters | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-sound-check | Milk Bar sound checks (Troupe Leader's Mask) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gorman-race | Gorman Track race | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-alien-defense | Romani's balloon game and barn defence | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-cremia-escort | Cremia's milk escort | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-cucco-chicks | Cucco Shack chicks (Bunny Hood) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-shiro | Shiro the invisible soldier (Stone Mask) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gf-clock-town | Great Fairy of Clock Town | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-town-gallery | Town Shooting Gallery (40+ and perfect) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-honey-darling | Honey & Darling, three days | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-lottery | Lottery wins, three days | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-swordsman | Swordsman's School expert course | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-treasure-chest | Treasure Chest Shop as Goron | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-deku-playground | Deku Scrub Playground, three days | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-keaton | Keaton quiz | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-bank | Bank deposits (200 and 5,000) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-deed-chain | Moon's Tear and the title deed trades | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gossip-stones | Four Gossip Stone grottos | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-telescope-scrub | Telescope Business Scrub | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-swamp-gallery | Swamp Shooting Gallery (perfect and 2,180+) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-pictograph-contest | Swamp pictograph contest | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-swamp-spider-house | Swamp Spider House cleared | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gf-woodfall | Great Fairy of Woodfall | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-koume-cruise | Koume's target cruise | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-deku-princess | Deku Princess and the Butler race | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-goron-grief | Goron Elder's son, chandelier and rock sirloin | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gf-snowhead | Great Fairy of Snowhead | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-keg-test | Powder Keg test | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-goron-race | Goron Race | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-smithy | Razor and Gilded Sword | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-frog-choir | Frog choir | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-doggy-race | Doggy Racetrack win | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-marine-lab-fish | Marine Lab fish feeding | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-ocean-spider-house | Oceanside Spider House cleared | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-ocean-mask-order | Oceanside mask-order treasure | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-seahorse | Seahorse and the Pinnacle Rock snakes | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-zora-pots | Zora pot-breaking game | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-beaver-races | Beaver races (both) | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-stage-lights | Zora Hall stage lights | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-lulu-pictograph | Lulu pictograph sold | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-zora-song | Mikau's song with Japas and Evan | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gf-great-bay | Great Fairy of Great Bay | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-fisherman-jumping | Fisherman's jumping game | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-graveyard-nights | Beneath the Graveyard, three nights | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-spirit-house | Spirit House Poe sisters | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-secret-shrine | Secret Shrine | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gf-stone-tower | Great Fairy of Stone Tower | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-moon-children | Moon children and the Fierce Deity's Mask | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |
| nb-gorman-milk | Gorman's Mystery Milk errand | - | S060 event list 0x4F4C-0x4F8D; S051 checklist |

### Fishing journal (24)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| fish-termina-bass | Termina Bass (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-termina-loach | Termina Loach (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-groovy-carp | Groovy Carp (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-sweet-ranchfish | Sweet Ranchfish (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-fragrant-reekfish | Fragrant Reekfish (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-mooranha | Mooranha (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-postal-salmon | Postal Salmon (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-cuccofish | Cuccofish (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-ancient-fish | Ancient Fish (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-ferocious-pirarucu | Ferocious Pirarucu (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-colossal-catfish | Colossal Catfish (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-lord-chapu-chapu | Lord Chapu-Chapu (Swamp fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-termina-seabass | Termina Seabass (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-goodta-goby | Goodta Goby (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-ambrosial-amberjack | Ambrosial Amberjack (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-bashful-angler | Bashful Angler (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-dancing-sea-bream | Dancing Sea Bream (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-fairy-fish | Fairy Fish (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-ninja-flounder | Ninja Flounder (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-skullfish | Skullfish (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-nuptuna | Nuptuna (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-grand-swordfish | Grand Swordfish (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-savage-shark | Savage Shark (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |
| fish-great-fairy-fish | Great Fairy Fish (Ocean fishing hole) | - | S060 journal 0x5AA0-0x5AB7; SY-182 |

### Tingle maps (6)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| map-clock-town | Tingle's map: Clock Town | 5 rupees | SY-155; D06 |
| map-woodfall | Tingle's map: Woodfall | 20 or 40 | SY-155; D06 |
| map-snowhead | Tingle's map: Snowhead | 20 or 40 | SY-155; D06 |
| map-romani-ranch | Tingle's map: Romani Ranch | 20 or 40 | SY-155; D06 |
| map-great-bay | Tingle's map: Great Bay | 20 or 40 | SY-155; D06 |
| map-stone-tower | Tingle's map: Stone Tower | 20 or 40 | SY-155; D06 |

### Owl statues (10)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| owl-south-clock-town | Owl statue: South Clock Town | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-milk-road | Owl statue: Milk Road | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-southern-swamp | Owl statue: Southern Swamp | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-woodfall | Owl statue: Woodfall | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-mountain-village | Owl statue: Mountain Village | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-snowhead | Owl statue: Snowhead | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-great-bay-coast | Owl statue: Great Bay Coast | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-zora-cape | Owl statue: Zora Cape | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-ikana-canyon | Owl statue: Ikana Canyon | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |
| owl-stone-tower | Owl statue: Stone Tower | check it (Song of Soaring point) | SY-021 (S053, S054, S060) |

### Story milestones (1)

| coverage id | Name | How / gate | Evidence |
| --- | --- | --- | --- |
| story-majora | Majora defeated and the credits watched | Moon, final night | ST-174; EG-027 |

### Exclusions (9)

| coverage id | Name | Reason |
| --- | --- | --- |
| excl-achievements | Achievements | The 3DS has no achievement system; collectibles are ticked by hand |
| excl-dungeon-chests | Dungeon maps, compasses, keys and minor chests | Not tracked; maps and compasses are kept but give nothing new; the dungeon steps sweep all 86 item chests anyway |
| excl-starting-gear | Kokiri Sword, Hero's Shield and the Razor Sword | Starting gear, or forged into the Gilded Sword; the Razor Sword is lost at every reset |
| excl-quest-keepsakes | Moon's Tear, title deeds, Room Key, letters, Pendant of Memories, Zora Eggs, Deku Princess, Seahorse | One-cycle quest items lost at reset; their events are tracked by the notebook entries |
| excl-scarecrow-song | Scarecrow's Song | Player-composed and forgotten at every reset; it is a means to two Pieces of Heart, set again in the cycle they are taken |
| excl-minigame-extras | Records and repeat prizes | Repeat rupee prizes (Honey & Darling and Playground single days, Treasure Chest as Hylian, Deku or Zora, Zora pots, stage lights, Lulu pictographs), fish size records and repeat chest rupees give no tracked item |
| excl-gossip-sheikah | Gossip Stones and the Sheikah Stone | Hints only; never tracked |
| excl-cows-shops | Cows, milk, shop stock and Business Scrub sales | Consumables; the bags and capacity they relate to are tracked |
| excl-test-scenes | Test-scene chests and heart piece | Unreachable developer scenes |
