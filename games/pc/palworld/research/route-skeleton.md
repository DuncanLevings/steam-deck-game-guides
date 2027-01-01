# Route outline

Made by `source-notes/tools/skeleton.mjs`. It stops if a coverage item has no phase, a mission comes before one it needs, or a phase runs over 90 minutes. Phase files are written after approval.

| Part | Phases | Budget |
|---|---|---|
| Setup | 1 | 0h45m |
| 1. Home hills | 10 | 12h05m |
| 2. Forest | 11 | 12h43m |
| 3. Volcano | 11 | 13h22m |
| 4. Desert | 14 | 16h20m |
| 5. Snow | 14 | 17h32m |
| 6. Sakurajima | 10 | 11h45m |
| 7. Feybreak | 14 | 17h44m |
| 8. Sunreach | 14 | 17h47m |
| 9. World Tree | 13 | 16h42m |
| 10. After the ending | 37 | 47h50m |
| **Total** | **149** | **184h35m** |

## How the time was worked out

Planning budgets, not measurements:

- New Pal kinds: 8 minutes each for five catches
- Effigies, notes and fast travel points: 1.5 minutes each on a flying loop
- Field bosses: 7 minutes each with travel
- Arena fights: 3 minutes each, 120 net wins for Legend
- Everything else: set by hand from its steps

**Not in the total:** lost fights, waiting for eggs, research and expeditions (they run behind other phases), and extra levelling if the catches leave you short. Levels 70 to 80 need more EXP than 1 to 70, so the World Tree part is the likeliest to grow. The perfect teams depend on breeding luck and can take far longer than their budget.

## EXP rate

Start at 0.3 (owner, 2026-12-31). Raise to 0.5 at the start of part 5, about level 44, and to 1, the game's default, at the start of part 6, about level 53. Each part from 2 on opens with a level check, so the rate can be corrected early.

Modelled player level when the outline reaches each point (`source-notes/tools/exp-model.mjs`):

| Point | Aim | Rate 1 all the way | Hard's 0.8 | 0.3, 0.5, then 1 |
|---|---|---|---|---|
| Tower 1 | 11 | 16 | 15 | 11 |
| Tower 2 | 21 | 30 | 28 | 22 |
| Tower 4 | 41 | 51 | 49 | 39 |
| Tower 5 | 51 | 60 | 58 | 50 |
| Tower 7 | 63 | 67 | 64 | 62 |
| World Tree | 73 | 71 | 69 | 69 |
| Final boss | 80 | 77 | 75 | 76 |

The model is rough. It counts five catches of every kind, missions, Alphas and towers, and leaves out crafting, exploring and extra fights. Two things are unproven: whether the capture bonus grows with every bonus catch (assumed, because it fits the owner's own fast early levelling), and whether the rate also scales that bonus (KeenGamer says it doesn't). If the bonus is fixed, 0.3 slows the early game less, and the level checks catch it.

## Where the long grinds sit

| Grind | Where | Skippable |
|---|---|---|
| Catching five of each kind | spread through every part, as the main levelling | yes, one of each is enough for the Paldeck |
| Map loops | one per region early, the rest at any time after flying is fast | extra effigies past the upgrades: yes |
| Research, expeditions, crafting totals, cake | background from part 2 on | no |
| Arena | after the ending | no, two achievements |
| Perfect combat team and base crew | after the ending | each Pal is its own choice, except the five maxed Pals and the Trust 10 achievements |

## Base locations and layouts

Every base has its own phase, with a map position, a layout picture and a build order. Sites come from counting every resource node in the game files (`bases.md`).

| Phase | Base |
|---|---|
| First base | 71, -403: nine ore nodes, about 350 m north of the first village |
| Base level 7 | starter layout, second stage |
| Second base | ore and coal at -168, -220 (wild Pals 18 to 28), or -250, -460 |
| Power and assembly lines | generator, sphere line and mining site at the second base |
| Third base | farm, ranch and breeding on wide flat ground, around level 39 |
| Factory upgrade | second-generation lines |
| Oil and Plasteel | the second base adds a high-pressure extractor and keeps its place |
| Fourth base | base level 25, around level 58 |
| Final bases | last layouts, and which bases to keep or move |

Handbook: one topic on choosing and moving bases, one with every layout. Layouts come in a normal size and a larger one for the base radius mod.

## Missable

One mission: Stockpiling Hexolite Quartz. It sits in "Feybreak jobs", before the Feybreak leader's recruitment.

## Mods

The route works unmodded. Ticking a mod changes:

- Base radius: larger layouts
- Storage, unlimited stations, building restrictions: fewer trips and denser layouts
- QualityOfLife: statue upgrades cost 60 effigies instead of 100, 30 copies per maxed Pal instead of 48, shorter expeditions, fast travel from anywhere
- Map collectibles: the map loops point at the in-game icons

## Left out of the 100% count

- 15 missions that only replace a lost recruited boss, and the repeat of "That's That Me, Depresso!": they need a loss or are repeats.
- Hardcore mode, by owner rule.
- One-time pickups such as Stat Lotuses and hack terminals have no checklist yet. They are collected on the map loops; lotus positions are decoded, terminal positions are not.

## Handbook topics

1. Basics: controls, loop, difficulty settings
2. Combat, dodging and elements
3. Capture and the five-catch bonus
4. Levels, stats and technology points
5. Bases: where to build and when to move
6. Base layouts: a picture and build order for each
7. Base workers, sanity and raids on bases
8. Production: ore to Plasteel and beyond
9. Food and cakes
10. Research laboratory
11. Expeditions
12. Breeding: pairs, potential and passives
13. Mutation
14. Condensing, souls and implants
15. Trust
16. Awakening and the World Tree rules
17. Field bosses, sealed realms and dungeons
18. Summoned raids
19. Rampaging Pals, bounties and crime
20. Fishing and salvage
21. Arena
22. Merchants and currencies
23. Weapons, armour and schematics
24. Effigies, notes and map loops
25. Recruiting the leaders
26. Perfect combat team
27. Perfect base crew
28. Mods: what each one changes

## Databases from the game files

Pals (with sources and breeding pairs), skills and passives, items and recipes, technology, research, bosses and raids, missions, base sites. Shops and drop rates follow once checked against a second source.

# Setup

## 00-setup · Setup (45m)

Get the game, mods and world settings right before the first minute.

- Test the game and mods on the Deck
- Graphics, controls and text size
- Install and update the chosen mods (only if used)
- Create the world: Hard, 2x damage taken, half health regeneration, EXP rate 0.3
- Switch between game and guide safely

# 1. Home hills

## 01-first-camp · First camp (1h, level 1-3)

Follow the opening missions in order; early ones do not credit work done ahead.

- Great Eagle Statue and the survival guide
- Workbench, axe, pickaxe
- First stat point
- First catch
- Carry materials to the first base site

Covers: Activate Great Eagle Statue, The First Islander, How to Stay Alive, Set Up a Workbench, Crafting an Axe and a Pickaxe, Enhance Stats, Catching a Pal, Beginning of the Legend

## 02-first-base · First base (1h15m, level 3-6)

Build at 71, -403: nine ore nodes on flat ground, about 350 m north of the village.

- Place the Palbox (site picture and starter layout)
- Base levels 1 to 4
- Lamball, cloth outfit, shield, parachute
- Assign the first workers

Covers: Putting Pals to Work, Filling Your Belly, The Weakest Pal, Gearing Up

## 03-hunt-a1 · Hill hunt 1 (1h20m, level 4-7)

Catch 10 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 10 kinds: Lamball, Cattiva, Chikipi, Lifmunk and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 04-settlement · Small Settlement (1h15m, level 6-8)

Meet the chief and clear the village jobs.

- Small Settlement and the first Pal gear
- Pal's Blessing, A Special Dish, Captured Adventurer
- Paldeck and display requests opened
- Shops: what to buy and never buy

Covers: Small Settlement, Crafting Pal Gear, Pal's Blessing, A Special Dish, Captured Adventurer, Dressed to Impress, Newbie Pal Tamer, Freshman Surveyor

## 05-hunt-a2 · Hill hunt 2 (1h20m, level 7-9)

Catch 10 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 10 kinds: Gumoss, Pupperai, Pengullet, Clovee and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 06-base-seven · Base level 7 and tower kit (1h15m, level 9-11)

Smelting, better weapons and a Ground team for the first tower.

- Base levels 5 to 7
- Starter layout, second stage
- Weapon, armour and team check

Covers: Intermediate Pal Tamer

## 07-tower-one · The Rayne Syndicate (1h, level 11-12)

First tower, then report back.

- Tower boss 1 (level 10)
- Return to the chief
- Talk at the tower

Covers: The Rayne Syndicate, The Key Sphere, Zoe Rayne, Grizzbolt, Normal, Hillside Sovereign

## 08-hunt-a3 · Hill hunt 3 (1h20m, level 11-13)

Catch 10 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 10 kinds: Flambelle, Rooby, Melpaca, Mau and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 09-hunt-a4 · Hill hunt 4 (56m, level 12-14)

Catch 7 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 7 kinds: Eikthyrdeer, Direhowl, Hangyu, Woolipop and 3 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 10-map-hills · Hills loop 1 (1h24m, level 13-15)

About 56 pickups on one flying loop.

- Effigies, notes and fast travel points (region total: 21 / 14 / 21)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

# 2. Forest

## 11-second-base · Second base: ore and coal (1h15m, level 14-16)

Base level 8 opens a second base. Put it on ore and coal.

- EXP check: aim for level 14; 4 or more above, drop to 0.2; 3 or more below, go up to 0.5
- Base level 8 and 9
- Build at -168, -220, after a site check (fallback 190, -40)
- Mining layout
- Move smelting here

## 12-hunt-b1 · Forest hunt 1 (1h12m, level 14-17)

Catch 9 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 9 kinds: Jolthog Cryst, Tanzee Ignis, Sparkit, Munchill and 5 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 13-forest-jobs · Forest jobs (1h25m, level 15-18)

Side missions around the forest and the islands.

- Hungry for Recruits, Medical Bills, Give a Fuack, Dungeon Hunt
- The Rookie Expedition Team
- A Fine Day for Fishing

Covers: Hungry for Recruits, Medical Bills, Give a Fuack, Dungeon Hunt, A Fine Day for Fishing, The Rookie Expedition Team, Skilled Pal Tamer

## 14-alphas-one · Field bosses 11 to 19 (1h15m, level 17-20)

Ten Alphas for Ancient Technology Points.

- Ten Alphas in map order
- First sealed realms
- Open the Veteran Hunter reward

Covers: Request from a Veteran Hunter, Rookie Pal Slayer

## 15-hunt-b2 · Forest hunt 2 (1h12m, level 18-20)

Catch 9 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 9 kinds: Tocotoco, Univolt, Gobfin, Loupmoon and 5 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 16-tower-two · Thou Shalt Not Harm Pals (1h, level 21-22)

Second tower with a Fire team.

- Gear and team check
- Tower boss 2 (level 20)

Covers: Thou Shalt Not Harm Pals, Lyleen, Normal, Forest Sovereign

## 17-lab-and-breeding · Research, breeding and expeditions (1h20m, level 19-23)

Start the three systems that run for the rest of the game.

- Research lab: first projects and the order for all 168
- Breeding Farm, cake supply, incubators
- Expedition Station and first runs
- Breeding Basics

Covers: Breeding Basics, Novice Pal Dispatcher

## 18-hunt-b3 · Forest hunt 3 (56m, level 21-23)

Catch 7 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 7 kinds: Bristla, Cinnamoth, Finsider, Caprity and 3 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 19-lily-recruit · Recruit: the forest leader (50m, level 22-25)

Her chain opens after the second tower.

- Find her, then the stolen partner
- The battle and the medicine errand

Covers: Thou Shalt Not Deceive Thyself, Departing the Dark Woods

## 20-map-forest1 · Forest loop 1 (1h09m, level 22-25)

About 46 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 58 / 9 / 25)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 21-map-forest2 · Forest loop 2 (1h09m, any time)

About 46 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 58 / 9 / 25)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

# 3. Volcano

## 22-hunt-c1 · Forest leftovers (1h20m, level 23-26)

Catch 10 new kinds, five of each for the full EXP bonus.

- EXP check: aim for level 23; 4 or more above, drop to 0.2; 3 or more below, go up to 0.5
- Catch 5 each of 10 kinds: Vanwyrm, Vanwyrm Cryst, Sweepa, Elgrove and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 23-fisherman · Fisherman's Point (1h05m, level 25-27)

The southern port and its first jobs.

- Heat gear
- Stockpiling Sulfur and Hardwood
- Wise Hunter capture rewards
- Start of the third tower mission

Covers: Stockpiling Sulfur, Stockpiling Hardwood, Request from a Wise Hunter

## 24-power · Power and assembly lines (1h, level 26-28)

Electricity arrives: base level 12 and better spheres.

- Ore Mining Site (technology 24)
- Generator and Sphere Assembly Line
- Base level 12
- Hyper Spheres and a handgun

## 25-hunt-c2 · Two coasts hunt (1h28m, level 27-29)

Catch 11 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 11 kinds: Robinquill, Leafan, Beegarde, Tarantriss and 7 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 26-alphas-two · Field bosses 20 to 30 (1h30m, level 28-30)

Nine Alphas in map order.

- Seven Alphas at 23 to 28
- Blazehowl and Elphidran at 30

Covers: Seasoned Pal Tamer

## 27-zoe-chain · Recruit: the first leader (1h30m, level 29-31)

Catch a Grizzbolt in the first sanctuary, then finish her chain.

- Don't Get Cocky, I Still Don't Trust You, A Warm Memory
- Happy Halloween!
- Zoe's Sphere (a later replacement, 30 enemies)

Covers: Don't Get Cocky, I Still Don't Trust You, A Warm Memory, Happy Halloween!, Zoe's Sphere, Earning Her Respect, Inhuman Act, Alpha Pal Slayer, No. 18 Penking, No. 32B Eikthyrdeer Terra, No. 66 Vaelet, No. 63 Elphidran

## 28-tower-three · Flawless Victory Fixation (1h15m, level 31-32)

Heat gear, then the volcano tower.

- Heat protection
- Talk to the carrier and climb
- Tower boss 3 (level 30)

Covers: Flawless Victory Fixation, Orserk, Normal, Volcano Sovereign

## 29-hunt-c3 · Volcano hunt (1h04m, level 32-33)

Catch 8 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 8 kinds: Pyrin, Moldron, Incineram, Ragnahawk and 4 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 30-dungeon-run · Dungeons and camps (1h30m, level 30-33)

Technical manuals, schematics and two achievements.

- Volcano dungeons
- First enemy camp
- Base level 13

Covers: Successful Infiltration, Junior Surveyor, No. 48 Gloopie, No. 97 Ghangler, No. 112B Blazehowl Noct

## 31-map-volcano1 · Volcano loop 1 (50m, level 32-34)

About 33 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 45 / 5 / 16)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 32-map-volcano2 · Volcano loop 2 (50m, any time)

About 33 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 45 / 5 / 16)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

# 4. Desert

## 33-hunt-d1 · Northern hills hunt (1h20m, level 32-35)

Catch 10 new kinds, five of each for the full EXP bonus.

- EXP check: aim for level 32; 4 or more above, drop to 0.2; 3 or more below, go up to 0.5
- Catch 5 each of 10 kinds: Katress, Rayhound, Chillet, Relaxaurus and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 34-hunt-d2 · Desert and oasis hunt (1h20m, level 33-36)

Catch 10 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 10 kinds: Killamari Primo, Celaray Lux, Surfent Terra, Dazemu and 6 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 35-duneshelter · Duneshelter (1h15m, level 34-37)

Jobs around the desert town.

- No Mercy for Pal Thieves, Hunting Essentials
- Arrogant Foodie list
- Dog Coin and bounty shops

Covers: No Mercy for Pal Thieves, Hunting Essentials, Request from an Arrogant Foodie

## 36-hunt-d3 · Woods and lakes hunt (1h28m, level 35-38)

Catch 11 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 11 kinds: Elizabee, Warsect, Mossanda, Azurobe and 7 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 37-third-base · Third base: farm and breeding (1h20m, level 39-41)

Base level 15 opens a third base on wide flat ground.

- Base levels 14 to 16
- Farm, ranch and breeding layout
- Coal Quarry (technology 37)
- Cake on a steady supply

Covers: Pal Labor Student

## 38-tower-four · Ruler of the Sands (1h15m, level 41-43)

Duneshelter leads, then the fourth tower with a Water team.

- Follow the leads
- Tower boss 4 (level 40)

Covers: Ruler of the Sands, Faleris, Normal, Desert Sovereign, Elite Pal Dispatcher

## 39-hunt-d4 · Tower hills and snow line hunt (1h12m, level 39-42)

Catch 9 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 9 kinds: Robinquill Terra, Dinossom Lux, Gorirat Terra, Sekhmet and 5 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 40-marcus-recruit · Recruit: the desert leader (40m, level 42-44)

Opens after the fourth tower.

- Prison visit and investigation
- The battle

Covers: Incarcerated Ruler, Survival of the Fittest

## 41-hunt-d5 · Second sanctuary and night hunt (40m, level 41-43)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Majex, Incineram Noct, Jellroy, Maraith and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 42-loose-ends · Loose ends (1h, level 42-45)

Three jobs that looked early but are not.

- The Fugitive: a level 40 enemy near the volcano tower
- Budding: a Rampaging Lovander, level 45
- Growth: a Might Remedy

Covers: The Fugitive, Budding, Growth, Predator Hunter

## 43-first-raid · First raid: Bellanoir (1h15m, level 43-45)

Summoning Altar and a raid layout away from the main bases.

- Slab from four fragments, fought in the Raid Area
- Raid at level 35
- Egg into an incubator

Covers: Bellanoir, Twilight Siren, No. 195 Bellanoir

## 44-alphas-three · Field bosses 30 to 39 (1h25m, level 42-45)

Twelve Alphas.

- Twelve Alphas in map order
- Sealed realms 35 to 40

Covers: No. 102B Mossanda Lux, No. 134B Wumpo Botan

## 45-map-desert1 · Desert loop 1 (1h05m, level 43-45)

About 43 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 56 / 8 / 22)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 46-map-desert2 · Desert loop 2 (1h05m, any time)

About 43 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 56 / 8 / 22)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

# 5. Snow

## 47-hunt-e1 · Snow valley hunt (1h15m, level 44-46)

Catch 5 new kinds, five of each for the full EXP bonus.

- EXP rate: raise it from 0.3 to 0.5
- Catch 5 each of 5 kinds: Quivern, Wumpo, Icelyn, Cryolinx and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 48-factory-base · Factory upgrade (1h20m, level 45-48)

Second-generation assembly lines at the second base.

- Base levels 16 to 18
- Quartz by hand with cold gear
- Pal Metal and the Assault Rifle
- Start the crafting totals: spheres, ingots, ammo

Covers: Pal Labor Researcher

## 49-hunt-e2 · Volcano giants hunt (1h15m, level 45-48)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Reptyro, Blazehowl, Pierdon, Skutlass Ignis and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 50-snow-jobs · Snowfield jobs (1h05m, level 46-48)

Northern side missions.

- Lock In, A True Ascent Ends in Descent, Stockpiling Pure Quartz
- Taking Down a Bounty

Covers: Lock In, A True Ascent Ends in Descent, Stockpiling Pure Quartz, Taking Down a Bounty

## 51-axel-recruit · Recruit: the volcano leader (50m, level 47-49)

Needs a Blazamut win and a rematch, so it waits for levels.

- Follow his follower
- Blazamut, then the rematch

Covers: Rekindling a Burnt-Out Soul, The Distant Peak

## 52-hunt-e3 · Western island by day (1h25m, level 47-49)

Catch 7 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 7 kinds: Shroomer, Shroomer Noct, Kikit, Turtacle Terra and 3 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 53-hunt-e4 · Western island by night (1h, level 48-50)

Catch 4 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 4 kinds: Sootseer, Wixen Noct, Katress Ignis, Bushi Noct and 0 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 54-hunt-e5 · High snow and strays (1h15m, level 49-51)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Reptyro Cryst, Dualith, Relaxaurus Lux, Tetroise and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 55-libero · Raid: Bellanoir Libero (1h30m, level 49-51)

Snow dungeons for the slab, then a level 45 raid with two stages.

- Snow dungeons: fragments and Whalaska
- Dragon team, then a Fire team
- Raid and egg

Covers: Bellanoir Libero, Eclipsed Siren, No. 195B Bellanoir Libero, No. 151 Whalaska

## 56-oil · Oil and Plasteel (1h30m, level 51-52)

The high-pressure extractor needs no oil field, so the second base keeps its place.

- Base levels 19 to 22
- Big generator and extractor (technology 50 and 51)
- Plasteel armour

## 57-alphas-four · Field bosses 44 to 52 (1h15m, level 51-53)

Seven Alphas, among them Kingpaca Cryst.

- Seven Alphas
- Kingpaca Cryst at -385, 356

Covers: No. 21B Kingpaca Cryst

## 58-tower-five · Interspecies Experiments (1h20m, level 52-54)

Research units, then the fifth tower with a Dragon team.

- Find the research units
- Tower boss 5 (level 50)

Covers: Interspecies Experiments, Shadowbeak, Normal, Astral Sovereign, Exceptional Pal Tamer

## 59-victor-recruit · Recruit: the snow leader (1h20m, level 52-54)

Catch a Shadowbeak in the third sanctuary.

- Sanctuary catch with three more kinds
- Rematch and report

Covers: Subject Under Observation, Research Subject, No. 189 Shadowbeak, No. 83 Fenglope, No. 99B Menasting Terra, No. 136 Carnibora

## 60-map-snow · Snow loop 1 (1h12m, any time)

About 48 pickups on one flying loop.

- Effigies, notes and fast travel points (region total: 37 / 3 / 8)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

# 6. Sakurajima

## 61-hunt-f1 · Sakurajima hunt (1h10m, level 53-55)

Catch 7 new kinds, five of each for the full EXP bonus.

- EXP rate: raise it from 0.5 to 1 and leave it there
- Catch 5 each of 7 kinds: Verdash, Quivern Botan, Yakumo, Chillet Ignis and 3 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 62-tower-six · A Fine Night for a Drink (1h15m, level 55-57)

Recover the katana, then the sixth tower.

- The ninja fight
- Tower boss 6 (level 55)

Covers: A Fine Night for a Drink, Selyne, Normal, Blossom Sovereign

## 63-sakura-jobs · Sakurajima jobs (55m, level 55-57)

Recruit the tower leader and help two strangers.

- Recruit the tower leader: Ice Organ, Cotton Candy
- Easygoing Adventures
- The Sable Loner

Covers: Drunk on Freedom, Easygoing Adventures, The Sable Loner, The Flow of Time

## 64-fishing · Fishing (1h30m, level 55-57)

Rods, baits, three new kinds and the four angler achievements.

- 50 fish and a Lunker
- Two electric variants and a night frog
- Lunker spots around the island

Covers: Novice Angler, Seasoned Angler, Veteran Angler, Lunker Hunter, No. 17B Pengullet Lux, No. 18B Penking Lux, No. 9B Croajiro Noct

## 65-hunt-f2 · Four corners hunt (1h, level 56-58)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Broncherry Aqua, Azurobe Cryst, Nitemary Botan, Woolipop Terra and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 66-terraria · Beyond Dimensions (1h30m, level 57-58)

The Terraria dungeon and its level 50 raid.

- Dungeon run
- Celestial Sigil and the Moon Lord raid

Covers: Beyond Dimensions, From the Far Side of the Moon, Celestial Sigil

## 67-alphas-five · Field bosses 55 (1h30m, level 57-59)

Eight Alphas, four of them new kinds.

- Eight Alphas in map order

Covers: No. 159 Knocklem, No. 158 Astegon, No. 139 Anubis, No. 121 Jormuntide

## 68-ryu · Raid: Blazamut Ryu (1h15m, level 58-60)

Level 55 raid.

- Slab and team
- Raid and egg

Covers: Blazamut Ryu, Incarnation of the Eternal Flame, No. 137B Blazamut Ryu

## 69-map-sakura1 · Sakurajima loop 1 (50m, any time)

About 33 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 48 / 5 / 13)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 70-map-sakura2 · Sakurajima loop 2 (50m, any time)

About 33 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 48 / 5 / 13)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

Covers: Sakurajima Guru

# 7. Feybreak

## 71-hunt-g1 · Feybreak hunt 1 (1h15m, level 59-61)

Catch 5 new kinds, five of each for the full EXP bonus.

- EXP check: aim for level 59 (rate stays at 1)
- Catch 5 each of 5 kinds: Dazzi Noct, Smokie, Nyafia, Fenglope Lux and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 72-fey-jobs · Feybreak jobs (1h25m, level 60-62)

Hexolite, Nightstar Sand, Chromite and ten Splatterina.

- Stockpiling Hexolite Quartz: before the leader recruitment
- Sparkly and Smooth, Metal on Your Mind
- Operation: Splatterina Spree
- Reminiscent Wandering

Covers: Stockpiling Hexolite Quartz, Sparkly and Smooth, Metal on Your Mind, Operation: Splatterina Spree, Reminiscent Wandering

## 73-hunt-g2 · Feybreak hunt 2 (1h10m, level 60-62)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Prunelia, Caprity Noct, Warsect Terra, Gildane and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 74-hexolite-gear · Hexolite gear (1h20m, level 61-63)

Base level 24, then armour and spheres from the new metal.

- Gigantic Furnace and Advanced Sphere Assembly Line
- Chromite from supply drops and the Shield Dragon Tunnel
- Hexolite armour, helmet, Exotic Spheres

Covers: No. 160 Silvegis

## 75-oil-rigs · Oil rigs (1h30m, level 61-63)

Three rigs: Ancient Civilization Cores, schematics and one helicopter.

- Drilling rig, large rig, platform rig
- The Attack Chopper

Covers: Conqueror of the Sea, No-Fly Zone

## 76-tower-seven · Bearer of All Burdens (1h25m, level 62-64)

The Calamity sites, then the seventh tower.

- Calamity sites
- Tower boss 7 (level 60)

Covers: Bearer of All Burdens, Bastigor, Normal, Feybreak Sovereign

## 77-hunt-g3 · Feybreak hunt 3 (1h30m, level 63-65)

Catch 7 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 7 kinds: Smokie Cryst, Cryolinx Terra, Kitsun Noct, Omascul and 3 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 78-bjorn-recruit · Recruit: the Feybreak leader (1h05m, level 63-65)

Only after the Hexolite delivery.

- Three Rampaging Pal fights
- The last talk
- Formidable Faleris Aqua

Covers: The True Jarl, Formidable Faleris Aqua, A Noble Pursuit

## 79-fourth-base · Fourth base (1h15m, level 64-65)

Base level 25 opens the last base slot: oil and quarries at 398, -466.

- Large-Scale Electric Egg Incubator: 20 cores
- Site and layout
- Oil, Hexolite Quartz and Coralum

## 80-alphas-six · Field bosses 58 to 63 (1h30m, level 64-65)

The Alphas left below level 64.

- Eleven Alphas on Feybreak
- Lyleen and Lyleen Noct on Sakurajima
- Farewell Under the Sakura Tree: Advanced Recovery Meds, technology 61

Covers: Farewell Under the Sakura Tree, No. 142B Tetroise Primo, No. 186 Lyleen, No. 186B Lyleen Noct

## 81-alphas-seven · Field bosses 64 to 66 (1h15m, level 65-66)

Six strong Alphas, one of them a new kind.

- Six Alphas in map order

Covers: No. 157 Celesdir

## 82-legends · Legendary field bosses (1h20m, level 65-67)

The five legends below level 66.

- Frostallion, and the scholar at 60, -324
- Paladius and Necromus
- Frostallion Noct, Neptilius

Covers: No. 198 Paladius, No. 199 Necromus, No. 200 Frostallion, No. 200B Frostallion Noct, No. 201 Neptilius, Holy Knight of Legend, Dark Knight of Legend, Legendary Steed of Ice, Prove the Legend!

## 83-map-fey1 · Feybreak loop 1 (52m, any time)

About 35 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 42 / 4 / 23)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 84-map-fey2 · Feybreak loop 2 (52m, any time)

About 35 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 42 / 4 / 23)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

Covers: Feybreak Guru

# 8. Sunreach

## 85-hunt-h1 · Southern sky islands hunt (1h30m, level 65-67)

Catch 6 new kinds, five of each for the full EXP bonus.

- EXP check: aim for level 65 (rate stays at 1)
- Catch 5 each of 6 kinds: Valentail, Snock, Souffline, Lapiron and 2 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 86-hunt-h2 · Middle and western islands hunt (1h15m, level 66-68)

Catch 5 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 5 kinds: Slowatt, Lapure, Gloopie Primo, Dynamoff and 1 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 87-xenolord · Raid: Xenolord (1h20m, level 67-69)

Level 65 raid and the Pals that come with it.

- Slab and team
- Raid and egg
- Xenovader and Xenogard at fallen meteorites

Covers: Xenolord, Invader from Space, No. 196 Xenolord, No. 145 Xenovader, No. 146 Xenogard

## 88-tower-eight · Hope Springs Eternal (1h30m, level 68-70)

Six power sources, then the last tower.

- Six power sources
- Tower boss 8 (level 68)
- The Sunreacher and The Calamity
- All eight Key Spheres

Covers: Hope Springs Eternal, The Sunreacher, The Calamity, Gathering the Key Spheres, Shaolong, Normal, Sunreach Sovereign

## 89-ancient-gear · Ancient gear (1h30m, level 68-70)

Coralum and Soralite: base levels 28 to 31, then the best armour below the World Tree.

- Soralite by hand with the Plasma Multicutter
- Ancient Furnace and Ancient Workbench
- Ancient armour and helm, Sol Spheres

Covers: Stockpiling Soralite

## 90-hunt-h3 · Azure Tapestry hunt (1h05m, level 69-70)

Catch 4 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 4 kinds: Tropicaw, Pierdon Cryst, Suzaku Aqua, Frostplume and 0 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 91-sun-jobs · Sunreach jobs (1h30m, level 69-71)

Recruit the last leader and finish the old knight.

- After a Thousand Autumns, Spring
- A Sterile Flower: one level 70 opponent
- The Proxy, The Past, The Knight's Last Stand

Covers: After a Thousand Autumns, Spring, The Proxy, The Past, The Knight’s Last Stand, A Sterile Flower, Spring Breezes Bring the Dawn

## 92-alphas-eight · Field bosses 65 to 69 (1h30m, level 70-71)

Seven Alphas on the sky islands, four of them new kinds.

- Seven Alphas in map order

Covers: No. 181 Wistella, No. 174 Flaracle, No. 171 Eidrolon, No. 175 Ophydia

## 93-hunt-h4 · Three far corners (1h30m, level 70-72)

Catch 4 new kinds, five of each for the full EXP bonus.

- Catch 5 each of 4 kinds: Jormuntide Ignis, Prixter Lux, Knocklem Ignis, Dualith Noct and 0 more
- Weapon, sphere and element tips for the area
- Done when each has the capture bonus mark

## 94-jetragon · Jetragon and the katana (50m, level 71-72)

The fastest mount and a level 70 mission fight.

- Jetragon (level 70)
- The Unsheathed Katana: one level 70 opponent

Covers: No. 202 Jetragon, Legendary Celestial Dragon, The Unsheathed Katana

## 95-hartalis · Raid: Hartalis (1h15m, level 71-73)

Level 70 raid with two full health bars.

- Slab and two teams
- Raid and egg

Covers: Hartalis, King of Salvation, No. 197 Hartalis

## 96-panthalus · Panthalus (1h30m, level 72-74)

Four Echobones, the flute and a guaranteed catch.

- Echobones at four map points
- Deserted Islet and the flute
- Panthalus (level 70)

Covers: Panthalus, Panthalus, Normal, Legendary Ocean King, No. 203 Panthalus

## 97-map-sun1 · Sunreach loop 1 (46m, any time)

About 31 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 48 / 6 / 7)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 98-map-sun2 · Sunreach loop 2 (46m, any time)

About 31 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 48 / 6 / 7)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

Covers: Sunreach Guru

# 9. World Tree

## 99-world-tree · To the World Tree (1h, level 73-74)

Break in, learn the Holy Water rule and talk to the survivors.

- EXP check: aim for level 73 (rate stays at 1)
- Enter with Panthalus
- World Tree Holy Water
- Sin, and Surviving the World Tree

Covers: To the World Tree, Sin, Surviving the World Tree, To the World Tree

## 100-hunt-i1 · Forest and lake hunt (1h20m, level 73-75)

Six new kinds in the eastern forest and by the lake.

- Grizzbolt by the entrance
- Petallia Ignis and Whalaska Ignis in the grove
- Dupin, Starryon Primo and Shaolong by the lake

## 101-hunt-i2 · Ravine and summit hunt (1h20m, level 74-76)

Seven new kinds, four of them in the snow.

- Snock Terra, Roujay, Orserk
- Bastigor, Elgrove Cryst, Univolt Cryst, Beakon Cryst
- Falling icicles

## 102-paloxite · Paloxite (1h15m, level 74-76)

The last metal: first ingots, better spheres and base level 33.

- Mining route under Holy Water
- Ancient Shield and Tactical Grenade Launcher
- Paloxite Ingots and Ancient Spheres
- Base levels 32 and 33

## 103-map-tree1 · World Tree loop 1 (50m, level 75-76)

About 36 pickups on one flying loop, part 1 of 2.

- Effigies, notes and fast travel points (region total: 47 / 9 / 15)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

## 104-hunt-i3 · Cloister and ruins hunt (1h25m, level 76-77)

Seven new kinds in the south and the ruined city.

- Sibelyx Primo, Mycora, Loomen
- Solmora Lux and Selyne
- Solenne and Faleris

## 105-guardians · The Sealed Calamity (1h30m, level 77-78)

Three guardians, two of them catchable.

- Shinespore Root
- Rotmist Root
- The laboratory gauntlet
- Path to the Abyss

Covers: The Sealed Calamity, Path to the Abyss, Dandilord, Normal, Silvance, Normal, Grizzbolt, Normal, No. 194 Dandilord, No. 193 Silvance

## 106-alphas-last · Mist hunt and last field bosses (1h30m, level 77-79)

Two kinds in the mist and the five Alphas still open.

- Venusa, Eidrolon Ignis
- Renjishi
- Mycora, Aegidron, Celesdir Noct, Moldron Cryst

Covers: No. 178 Venusa, No. 171B Eidrolon Ignis, No. 183 Renjishi, No. 184 Aegidron, No. 157B Celesdir Noct, No. 105B Moldron Cryst

## 107-map-tree2 · World Tree loop 2 (52m, any time)

About 36 pickups on one flying loop, part 2 of 2.

- Effigies, notes and fast travel points (region total: 47 / 9 / 15)
- Stat lotuses and hack terminals on the same loop
- Offer the effigies at a Statue of Power

Covers: World Tree Guru

## 108-ravine-farm · The ravine loop (1h30m, level 76-78)

One farming loop for EXP, Holy Water and gems, and two kinds from eggs.

- Dusty Ravine loop to level 78
- Kingpaca and Suzaku from eggs

Covers: No. 21 Kingpaca, No. 122 Suzaku

## 109-final-base · Final bases (1h20m, level 78)

Base level 35, the best rifle and the last layouts.

- Base levels 34 and 35
- Plasma Rifle
- What each base does now

## 110-level-eighty · Level 80 (1h30m, level 78-80)

The same loop to the level cap, then the last armour.

- Level 80
- Lightweight Ancient Armor
- The final team

## 111-awakening · Awakening (1h20m, level 80)

Level 80, full kit, then the story ending.

- Team and gear check
- The sealed door
- Final boss (level 80)

Covers: Awakening, Astralym, Normal, Savior of Palpagos

# 10. After the ending

## 112-astralym · The End of the World (1h, level 80)

A beach meeting, a long chain and the Astralym egg.

- The chain
- Hatch the egg

Covers: The End of the World, A Precious Present, No. 204 Astralym

## 113-forbidden-lab · Level the whole roster (45m, level 80)

Training expedition: about 310M Pal EXP per run.

- 851,000 strength, 1 hour
- Who gets the manuals

## 114-awaken-1 · Awaken the leaders 1 (1h30m, level 80)

25 Radiant Gems each, and the first awakened Pal.

- Gem farm by element
- Zoe, Lily, Axel, Marcus

Covers: With You, Maybe, Upholding Promises, To Greater Heights, Survival of the Fittest, Hidden Potential

## 115-awaken-2 · Awaken the leaders 2 (1h30m, level 80)

25 Radiant Gems each.

- Victor, Saya, Bjorn, Auri

Covers: Experiment: Ability Enhancement, Defying Eternity, Marching Forth as One, To Usher In the Dawn

## 116-last-variants · Last variants (45m, level 80)

The two kinds that come only from the pond or from eggs.

- Finsider Ignis, Ghangler Ignis
- Any kind still missing

Covers: No. 88B Finsider Ignis, No. 97B Ghangler Ignis

## 117-critics · The Pal critics (1h30m, level 80)

Nine critics who want to see 54 Pals, and the researcher.

- Load the party per critic
- Nine critics in map order
- Paldeck rewards

Covers: Request from a Pal Ecological Researcher, Sub_PalDisplay_A_01, Sub_PalDisplay_B_01, Sub_PalDisplay_C_01, Sub_PalDisplay_D_01, Sub_PalDisplay_E_01, Sub_PalDisplay_F_01, Sub_PalDisplay_G_01, Sub_PalDisplay_H_01, Sub_PalDisplay_I_01

## 118-small-jobs · Two small jobs (40m, level 80)

A costume and a honey order.

- That's That Me, Depresso!
- A Sweet Deal

Covers: That's That Me, Depresso!, A Sweet Deal

## 119-arena-1 · Arena: to Master (1h30m, level 80)

Level 20 to 65 opponents, and the tickets for Serenity.

- One win per rank
- Climb to Master
- Serenity implant

Covers: Silver Champ, Arena Champion

## 120-perfect-1 · The first perfect Pal (1h30m, level 80)

The whole method on one fighter.

- Passives
- Stars, souls, awakening, trust
- First mutation

Covers: All for One, Meddling With Mutation

## 121-perfect-2 · A finished party (1h30m, level 80)

Five Pals for player and mount fights.

- Three damage helpers
- Trust 10

Covers: Best Friends Forever

## 122-best-gear-1 · Camps, maps and tickets (1h30m, level 80)

Where legendary schematics come from.

- Ten enemy bases
- Five treasures
- Relic Recycler

Covers: Unstoppable Streak, A Nose for Treasure

## 123-hard-1 · Hard towers 1 and 2 (1h15m, level 80)

Levels 72 and 74, 10 minutes each.

- Zoe
- Lily

Covers: Grizzbolt, Hard, Lyleen, Hard

## 124-hard-2 · Hard towers 3 and 4 (1h15m, level 80)

Levels 76 and 78.

- Axel
- Marcus

Covers: Orserk, Hard, Faleris, Hard

## 125-hard-3 · Hard towers 5 and 6 (1h15m, level 80)

Level 80.

- Victor
- Saya

Covers: Shadowbeak, Hard, Selyne, Hard, Champion of the Palpagos Islands

## 126-hard-4 · Hard towers 7 and 8 (1h15m, level 80)

Level 80.

- Bjorn
- Auri

Covers: Bastigor, Hard, Shaolong, Hard

## 127-hard-expeditions · Hard expeditions (40m, level 80)

Each opens with the Hard boss of its region.

- 1.6M strength, 2 hours
- Kinship Peaches

## 128-best-gear-2 · Legendary kit (1h30m, level 80)

Craft the best weapon, armour and accessories.

- Weapon
- Armour and shield
- Elixirs and fruits

## 129-crew-1 · Perfect base crew 1 (1h30m, level 80)

Crafting and heat.

- Work passives
- Handbooks

## 130-crew-2 · Perfect base crew 2 (1h30m, level 80)

Mines, farm and five Pals at four stars.

- The other jobs
- Five at four stars

Covers: Voice of Resentment

## 131-army-1 · The raid crew 1 (1h30m, level 80)

Fifteen Necromus: a clean breeding pair.

- Parents with the four passives
- Mass breeding

## 132-army-2 · The raid crew 2 (1h30m, level 80)

Stars and moves.

- 48 copies each
- Three moves

## 133-army-3 · The raid crew 3 (1h30m, level 80)

Souls, awakening and trust.

- Souls
- Crystals
- Trust

## 134-ultra-1 · Ultra raids 1 (1h30m, level 80)

Level 80 raids.

- Hartalis (Ultra)
- Moon Lord, Master sigil

Covers: Hartalis (Ultra), Celestial Sigil [Master]

## 135-ultra-2 · Ultra raids 2 (1h30m, level 80)

Level 80 raids.

- Bellanoir Libero (Ultra)
- Blazamut Ryu (Ultra)

Covers: Bellanoir Libero (Ultra), Blazamut Ryu (Ultra)

## 136-ultra-3 · Ultra raid 3 (1h, level 80)

Level 80 raid.

- Xenolord (Ultra)

Covers: Xenolord (Ultra)

## 137-astralym-hard · Final boss, Hard (1h30m, level 80)

Level 100.

- Crew and kit gate
- The fight
- World Tree expedition, Hard

Covers: Astralym, Hard

## 138-arena-2 · Arena: Legend (1h30m, level 80)

Level 80 teams.

- Team of three
- 6,000 points

Covers: Arena Legend

## 139-research-1 · Finish research 1 (1h, any time)

What the last projects need.

- Manuscripts, parts, cores
- Queue by material

## 140-research-2 · Finish research 2 (1h, any time)

The long branches.

- Queue the last branches

Covers: Base research: Handcraft, Base research: EmitFlame, Base research: Watering, Base research: Seeding, Base research: GenerateElectricity, Base research: Deforest, Base research: Mining, Base research: Cool, Base research: ProductMedicine, Pal Labor Professor

## 141-craft-totals · Crafting totals (30m, any time)

Top up spheres, ingots and ammo; mostly done in the background.

- 2,000 spheres, 10,000 ingots, 20,000 ammo

Covers: Sphere Craftsman, Iron Heart, Blood and Iron

## 142-technology · Every technology (1h, level 80)

Manuals for the points still missing.

- Count points
- Manual sources

Covers: Technology tree

## 143-last-pickups · Last pickups (1h30m, any time)

Compare every counter with the lists.

- Effigies, notes, fast travel points
- Areas, dungeons
- Alphas left

Covers: 27 coverage items

## 144-panthalus-extreme · Panthalus, Extreme (1h30m, level 80)

48.7M health against a 10 minute limit.

- Crew over water
- The fight

Covers: Panthalus, Extreme

## 145-army-4 · The last crew (1h30m, level 80)

Fifteen Hartalis, then a second fifteen.

- Breeding pair
- Moves
- Second crew

## 146-breakers-1 · Barrier breakers 1 (1h30m, level 80)

One crew per element.

- Dragon, Electric, Grass, Water

## 147-breakers-2 · Barrier breakers 2 (1h30m, level 80)

One crew per element.

- Fire, Dark, Ice, Ground

## 148-astralym-extreme · Final boss, Extreme (1h30m, level 80)

Level 120: the last fight of the guide.

- Palbox pages
- The fight

Covers: Astralym, Extreme
