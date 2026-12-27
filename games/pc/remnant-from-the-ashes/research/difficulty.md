# Difficulty

Decoded from `Stats_Scaling_Difficulty` (data.md), and matches the Fextralife Difficulty page (read 2026-12-26). Boss figures are the enemy multiplier times the boss multiplier.

| Setting | Enemy HP | Enemy damage | Boss HP | Boss damage | Spawns | Scrap | Experience |
|---|---|---|---|---|---|---|---|
| Normal | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| Hard | 1.5 | 1.65 | 1.65 | 1.65 | 1.05 | 1.15 | 1.15 |
| Nightmare | 2.5 | 3.5 | 3.125 | 2.625 | 1.1 | 1.3 | 1.3 |
| Apocalypse | 2.75 | 4.5 | 4.125 | 4.05 | 1.15 | 1.5 | 1.5 |

Enemy damage and health rise together with scrap and experience, so the harder settings also pay more.

**Survival mode** uses its own table: enemy HP and damage are 1, 1.05, 1.1 and 1.15; bosses have 1.35 times HP on top. The time limit is 360, 330, 300 and 270 seconds, and falls by 90 after a boss in every setting (`SurvivalTimerBossDecrement`; how it applies in play is still to be read).

**Can a new character pick Apocalypse?** Very likely yes. The game's description of Nightmare calls it "not recommended as a starting difficulty", and players report starting new characters on Apocalypse (S031, forum, June 2020). Nothing read mentions an unlock. The route plans on it, with the setup step confirming it on the first screen.
