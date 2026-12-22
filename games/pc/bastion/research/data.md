# Game data

Source S030: the owner's Steam install, build 3406487 (Windows, FNA), read 2026-12-22. Nothing copied into the repo. Tables are plain XML and script text in `Content/Game`; Vigil goals and New Game Plus rules were read from `Bastion.exe` without running it. Upgrade costs come from `source-notes/extract-upgrades.mjs`.

## Vigils (all 23; no written guide used)

Tier A opens with the Memorial, B with its upgrade, W once that weapon is owned.

| Vigil | Goal | Fragments | Tier |
|---|---|---|---|
| The Valediction | Build the Memorial | 250 | A |
| The Dynasty | First prize in 7 Proving Grounds | 5000 | A |
| The Culture | Hold 15 mementos | 1500 | A |
| The Service | Own 20 Secret Skills | 2000 | A |
| The Country | Raise 13,000 land pieces | 2000 | A |
| The Mercy | Defeat 15 species | 1000 | A |
| The Masons | Kill a foe with one Cael Hammer blow of 70+ damage | 500 | A |
| The Breakers | Kill 3 foes with one Breaker's Bow power shot | 500 | A |
| The Trappers | Kill a foe with more than 20 health using the last bolt of a Fang Repeater clip | 500 | A |
| The Gravers | 15 War Machete hits within 5 seconds | 500 | A |
| The Menders | Kill with a melee counter-block while under 20% health | 500 | A |
| The Marshals | Kill 10 foes with one Scrap Musket shot | 500 | A |
| The Inspiration | 5 weapons at upgrade level 3 | 2000 | B |
| The City | Spend 10,000 Fragments | 2500 | B |
| The Conscience | Reach level 5 | 1500 | B |
| The Sanctuary | Build and upgrade all six buildings (12 ranks) | 2000 | B |
| The Faith | Finish a dream with one or more idols | 3000 | B |
| The Brushers | Hit a foe with a Brusher's Pike thrust, then kill the same foe with a throw | 500 | B |
| The Slingers | 12 Dueling Pistols hits on one foe within 5 seconds | 500 | B |
| The Triggers | Kill with an Army Carbine shot from at least 85% of its range | 500 | W |
| The Cinders | 20 Fire Bellows kills in one held burst without being hurt | 500 | W |
| The Skippers | 999 damage with one Galleon Mortar shell | 500 | W |
| The Mancers | Kill 3 foes with one Calamity Cannon blast | 500 | W |

- One achievement at 12 Vigils, another at 23. They count Vigils **turned in** at the Memorial, not just completed.
- Kill and hit Vigils only track once unlocked, so build the Memorial early.
- S004's 2,000 for The Dynasty is wrong: the game pays 5,000.

## Upgrade costs (Fragments per tier)

| Weapon | 1 | 2 | 3 | 4 | 5 | Total |
|---|---|---|---|---|---|---|
| Cael Hammer | 250 | 500 | 750 | 1250 | 1500 | 4250 |
| Fang Repeater | 150 | 300 | 450 | 900 | 1400 | 3200 |
| Breaker's Bow | 175 | 375 | 675 | 975 | 1325 | 3525 |
| War Machete | 150 | 325 | 625 | 1225 | 1625 | 3950 |
| Scrap Musket | 200 | 400 | 800 | 1750 | 2350 | 5500 |
| Dueling Pistols | 325 | 650 | 1275 | 1575 | 1950 | 5775 |
| Brusher's Pike | 200 | 475 | 825 | 1650 | 2075 | 5225 |
| Army Carbine | 200 | 400 | 800 | 1600 | 2400 | 5400 |
| Fire Bellows | 150 | 325 | 725 | 1350 | 1675 | 4225 |
| Galleon Mortar | 225 | 450 | 1075 | 1850 | 2225 | 5825 |
| Calamity Cannon | 500 | 1000 | 1500 | 2000 | 3000 | 8000 |

All 11 weapons: 54875 Fragments. Tiers 4–5 need the upgraded Forge. Each tier also uses one material.

**Materials: 55 needed, 55 available in one run.** Every weapon has 2 in levels, 2 as Proving Ground prizes (its own ground and one other) and 1 in the Lost-and-Found, so Man-at-Arms doesn't need New Game Plus. This corrects S004.

## Spirit costs in the tables

Squirt Cider 75, Dreadrum 125, Fetching Fizz 50, Hop-Scotch 325, Hearty Punch 325, Bastion Bourbon 300, Werewhiskey 350, Falling Malt 200, Lunkhead Liqueur 200, Mender Mead 250, Cinderbrick Stout 125, Black Rye 275, Whale Ale 350, Bull Brandy 500, Stabsinthe 400, Lifewine 600, Graver Gimlet 750, Leechade 1000, Doomshine 1250, Cham-Pain 1500. Treated as Lost-and-Found prices for the eight it sells; check one in the shop.

## Lost-and-Found stock

- Built: Stabsinthe, Lunkhead Liqueur, Bastion Bourbon, Whale Ale; one material each for hammer, bow, repeater, machete, musket; the first skill of machete, musket, pistols, pike once owned.
- Upgraded: Bull Brandy, Mender Mead, Graver Gimlet, Leechade; one material each for the other six weapons; the first skill of carbine, bellows, mortar, cannon.
- Idols: Jevel and Hense once Shrine and shop are both built; Yudrig and Lemaign once both are upgraded.

## Idols

First run (8): Pyth (Pyth Orchard), Acobi (Shrine), Micia and Garmuth (upgraded Shrine), Jevel, Hense, Yudrig, Lemaign (shop). New Game Plus and Score Attack unlock all ten as soon as the Shrine is built.

## Unlock order

Cores and Shards deposited: Workmen Ward and Breaker Barracks 1; Melting Pot, Sundown Path 2; Jawson Bog 7; Roathus Lagoon 8; Point Lemaign 9; Colford Cauldron 10; Mount Zand 11; Burstone Quarry 12; Urzendra Gate 13. Hanging Gardens needs Melting Pot and Sundown Path; Langston River needs Pyth Orchard and Cinderbrick Fort. So levels 10–18 run in one fixed order.

Proving Grounds open after: Windbag Ranch, Melting Pot; Trapper Shingle, Sundown Path; Bullhead Court, Pyth Orchard; Zulwood Grove, Cinderbrick Fort; Scrap Yard, Prosper Bluff; Slinger Range, 7 Cores (after Wild Outskirts); Camp Dauncy, 9 Cores and Shards; Trigger Hill, Point Lemaign; Grady Incinerator, Colford Cauldron; Boundless Bay, Mount Zand; Mancer Observatory, Zulten's Hollow.

## Achievement triggers

- Dream idol achievements check for 5 and 10 idols active at the win. No-Sweat Mode blocks them in the first three dreams only.
- Calamity Kid needs either ending with the New Game Plus flag. **Score Attack sets that flag too**, so finishing its story also counts.
- The Survivor and The Singer: talk to them in the Bastion.
- Pet Sitter counts four pets as they appear. The Turret doesn't count.
- The Gel Canister unlocks when the Arsenal is built in New Game Plus or Score Attack.

## What New Game Plus resets

It loads a separate save made at the ending. It clears level progress, buildings, mementos and Proving Ground prizes, and **un-completes four Vigils: The Valediction, The Dynasty, The Culture, The Sanctuary**. The other 19 stay turned in.

## Settled while writing (Stage 4, S030)

- The Pecker Nest belongs to Colford Cauldron. The Fractured Monument comes from talking about the fight after the Wild Outskirts.
- Dreams: 20 waves each, 30 in the Stranger's Dream. They open on returning from Cinderbrick Fort, Point Lemaign and Zulten's Hollow; the fourth after the Workmen Ward, New Game Plus only.
- A better Proving Ground result opens the lower cages too. The ground closes on leaving with all three prizes. Targets for first and second prize: `data/grounds.json`.
- New Game Plus: all six buildings can be built from the first Core. Doomshine and Cham-Pain unlock in the opening area. Score Attack unlocks all 19 Spirits there.
- Idol bonuses add up: +10% for Hense, Pyth, Roathus, Olak and Garmuth, +5% for the other five.
- Prices in the databases are the cost values in the game tables. `source-notes/make-databases.mjs` generates `data/*.json` and checks the totals (54,875 upgrades, 28,750 Vigils).
