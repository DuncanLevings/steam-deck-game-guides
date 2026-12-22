# Game data

Status: **readable, and validated for gems, eggs and Moneybags prices.** Read 2026-12-22 from the owner's Steam install, build 3849171. Pak checksums and the basic storage rules are in [the first game's data.md](../../spyro-the-dragon-reignited/research/data.md). Source ID: D001.

## Tools

Private, in source-notes/tools/, adapted from the second game's pack; output is in source-notes/data/. New here: `gems3.mjs` and `sbg2.mjs` (gem totals), `eggpos.mjs` (egg names and places), `quests.mjs` (which part of a level holds which egg), `speed3.mjs` (speedways). `ach.mjs`, `gates2.mjs`, `roster.mjs` and `land.mjs` work as before.

## Gems

Values: red 1, green 2, purple 5, yellow 10, magenta 25 (as in the second game).

| Levels | Gems each |
|---|---|
| Sunrise Spring, its 4 levels, Sheila's Alp | 400 |
| Midday Gardens home | 400 |
| Its 4 levels, Sgt. Byrd's Base | 500 |
| Evening Lake home | 400 |
| Its 4 levels, Bentley's Outpost | 600 |
| Midnight Mountain home | 400 |
| Its 4 levels, Agent 9's Lab | 700 |
| 4 Sparx levels | 200 |
| 4 speedways | none placed |
| Super Bonus Round | 5000 |

- **Check**: 13,400 placed in the main game, plus 4 speedways at 400 each (written sources), makes 15,000. The Super Bonus Round comes to exactly 5,000: loose gems and headbash chests 550, 5 thieves 750, 7 submarines 1225, 7 flying saucers 1225, one race chest 1250.
- **Extra storage rules in this game**: Desert Ruins enemies drop what their death state says, not their saved list. Gems also sit in destructible scenery with its own loot (Seashell Shore turrets, Dino Mines cacti, Sparx level crates).
- **Not explained**: Crawdad Farm reads 205 (one crate probably refills) and Fireworks Factory 598. Written totals are used for both.

## Eggs

150 placed: 149 in the main game and 1 in the Super Bonus Round. Names and level parts come from each level's quest object, places from the egg objects.

| World | Eggs |
|---|---|
| Sunrise Spring | home 5; 4 levels x 6; Sheila's Alp 3; speedway 3; Buzz 1; Crawdad Farm 1 = **37** |
| Midday Gardens | home 5; 4 levels x 6; Sgt. Byrd's Base 3; speedway 3; Spike 1; Spider Town 1 = **37** |
| Evening Lake | home 5; 4 levels x 6; Bentley's Outpost 3; speedway 3; Scorch 1; Starfish Reef 1 = **37** |
| Midnight Mountain | home 6; 4 levels x 6; Agent 9's Lab 3; speedway 3; Sorceress 1; Bugbot Factory 1 = **38** |
| Super Bonus Round | 1 |

## Moneybags

12 prices in the game's own prompts. They add up to 8,000, the number in the achievement 8000 Reasons to Kick Butt.

300 Sheila, 200 bellows, 300 thieves' den, 700 Sgt. Byrd, 500 ice rink, 500 door (Spooky Swamp), 1000 Bentley, 800 cat hockey rink, 600 steps, 1300 Agent 9, 1000 bridge, 800 tomb password. Places are matched in stages.md.

## Portals

Only two egg counts are in readable text: 10 and 14. The rest are in compiled code and come from written sources.

## Speedways

Four targets of 8. The time attack has a fixed limit and **no time added per target**, unlike the first two games.

| Speedway | Seconds | Targets | Blue / red stars placed |
|---|---|---|---|
| Mushroom | 70 | rings, dandelions, spiders, butterflies | 5 / 0 |
| Country | 70 | rings, tractors, cows, planes | 13 / 3 |
| Honey | 100 | honeycombs, bear boats, hives, bees | 8 / 3 |
| Harbor | 85 | lobsters, seagulls, sardines, gates | 8 / 2 |

## Powerups

No enemy count is needed in this game. Seconds: Sunrise Spring superfly 11; Midday Gardens superflame 30; Evening Lake invincibility 8.5; Lost Fleet invincibility 25 (three gates); Crystal Islands superfly 50; Super Bonus Round 300. Bamboo Terrace superflame and Fireworks Factory flight with superflame are marked permanent.

## Achievement and skill point objects

- **Achievements**: Sunny Villa 11 coward Rhynocs; Sheila's Alp 6 headbash chests; Icy Peak 6 of 10 icy things; Enchanted Towers 6 balloons; Sgt. Byrd's Base 3 chests; Lost Fleet 7 vultures and 3 cannons; Frozen Altars 18 enemies placed, 12 needed; Bentley's Outpost 8 totems; Honey Speedway 8 blue stars placed; Crystal Islands 6 bears; Desert Ruins 2 butterfly jars; Haunted Tomb 7 sarcophagi; Agent 9's Lab 6 balloons.
- **Skill points**: Sunny Villa 8 trees; Spooky Swamp 8 piranha signs; Sgt. Byrd's Base 8 gophers; Lost Fleet 105 seconds; Agent 9's Lab 7 palm trees; Molten Crater 5 tiki heads. Bentley's Outpost has two trigger places.
- **Funky chicken**: the skill point sits on the *swimming* diving duck, 3 placed in Seashell Shore.
- **Yeti, saucer**: the Super Bonus Round's last boss has 15 health.

## Not decoded

- Script logic: only objects, counts and settings were read. Methods come from written sources.
- Skateboard score targets and most portal counts.
