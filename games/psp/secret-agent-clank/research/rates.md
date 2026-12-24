# Rates — Secret Agent Clank (PSP, USA UCUS-98697 v1.01)

Updated 2026-12-24 (Stage 2; §3-§5 reworked from the game code the same day, `confirm-code.md` §8). Prices, prizes, XP and multiplier rules are game data (`data.md`). **No source times any grind or measures a bolt rate** (S001, S003, S004, S005, W01, W02, RA comments checked; S005's farm remarks are from the PS2 port, where enemy bolts are worth far more, W02 L172), so every time and rate below is a **planning budget** with its assumptions, labelled as such. Owner rules: intended bolt farms allowed, glitches excluded, in-game saves only, new game. Tags as in `systems.md`.

## 1. Time budgets per chapter (planning budgets)

Assumptions: first-time player with the guide open; a story visit includes the chapter's titanium bolts, challenges and the skill points that fit on the visit; CM visits add the alien codes and run faster but fights take longer. Skill point retries are budgeted separately (§4).

| Chapter (levels) | Story | CM | Notes |
|---|---|---|---|
| 1 Boltaire + Max-Security Cells (1-3) | 60 min | 45 min | 2 bolts need Jet Boots (end of level); CM: Therm-Optic Shades + 3 codes; arena 5 challenges |
| 2 Asyanica + Gadgebots + Qwark (4-5) | 60 min | 40 min | 3 Gadgebot challenges (Speed Demon 1:25), 5 Clank skill points |
| 3 Glaciara + Mess Hall (7-9) | 60 min | 35 min | dance rhythm, 3 snowboard challenges (rings), Bolt Extractor |
| 4 Rionosis + Qwark (10-11) | 55 min | 45 min | 4 titanium bolts, 6 codes, Kingpin tail skill points |
| 5 Casino + Exercise Yard (13-15) | 60 min | 40 min | 20-takedown run, poker rhythm (Lucky Sevens) |
| 6 Venantonio + Canals + Opera (16-18) | 70 min | 45 min | 3 hydrofoil challenges, opera skill points |
| 7 Fort Sprocket + Gadgebots + Showers (19-21) | 75 min | 45 min | Vault Vault 8:25 |
| 8 Graveyard + Saint Qwark + Quasar Fields (22-24) | 70 min | 45 min | 4 titanium bolts, Min Maxing 1,075 (story) |
| 9 Breakout + Dam's Edge + Qwark dam (25-27) | 75 min | 45 min | 3 car challenges, Perfect Mirror (20 rounds) |
| 10 Bunker + Base + Klunk (28-30) | 75 min | 50 min | Cereal Decoder Ring 4:30, I'm Not There, Klunk skill points |
| Treehouse (31) | — | 15 min | after all 27 codes |
| **Run total** | **about 11 h** | **about 7.5 h** | play only |

Extra budgets: hard skill point retries 4-8 h (rhythm perfection, Perfect Mirror, Revenant, I'm Not There, Vault Vault, Speed Demon, A Gadgebot Stands Alone); CM bolt farm 6 h and Ratchet's arena levelling about 5.5 h (§4, §5, reworked from the code 2026-12-24). **Full plan: about 43 h** (skeleton.md: 42h50m).

## 2. What the money has to buy (game data; detail in `endgame.md` §2)

| Run | Purchases | Bolts |
|---|---|---|
| Story | 5 weapons 178,000; items 105,000; 14 vendor mods 280,000 | 563,000 |
| CM | 3 Clank mods 400,000 (Agency PDA, CM only); RYNO 2,000,000; Hot Foot 2.1 200,000; 8 Titans 3,200,000; 6 Protos 1,500,000 (Blowtorch and Umbrella 50,000 each, S005 L539, L604 = D§4 V4 row) | 7,300,000 |
| **Total** | | **7,863,000** |
| Ammo | Titan/Proto rounds cost 2-3x story ammo; Agency/Ratchet PDA ammo costs ten times the vendor price (S005 L742-745, L1825-1827); RYNO ammo is never bought (Ratchet starts each arena event fully loaded, S005 L1148, L1776-1777) | not fixed |

## 3. Income (game code, `confirm-code.md` §8, unless marked)

| Source | Rule | Multiplied? | Repeats |
|---|---|---|---|
| Clank-level enemies | The level's bolt total (a setting in the compressed level file, value unknown), **×2 in Challenge Mode**, split over the level's enemies by class weight (placed enemies plus expected spawns) | yes | full while an enemy has died fewer than 3 times this run (spawned classes: fewer than 3 × expected spawns), then ×0.25; Challenge Mode start resets the counts. So each Clank level pays full enemy bolts on **three visits per run** (the run's own visit and two Case Files replays) |
| Breakable scenery | The level's breakable total ÷ pieces per break, ×2 in Challenge Mode. Default totals (used only when a level has no settings object): arenas 100, Boltaire 900, rooftops 1,400, alley 300, gondolas 1,500, casino 1,000, lab 1,900, Mine Shafts 3,500, Graveyard 2,500, base 1,500 | yes | every visit, every break |
| Crates | base + random range from the level's bolt settings | yes | every visit |
| Lab drone spawner | Drones share the lab's enemy total (weight 3, 15 expected spawns); no limit on how many it makes | yes | full for the first 45 drones of the run, then ×0.25 without end |
| Arena kills | the challenge's 1,000-bolt pool (×0.25 once won), needs the Bolt Extractor | **no** | per run; at most 250 a run once won |
| Arena prizes | first win: prize, or its bolt value if already owned (6,000 / 8,000 / 10,000 / 12,000 / 14,000 per arena); bolt prizes 9,000-15,000 | no | second win ×0.25, later ×0.0625; first Challenge Mode win full again |
| Gadgebot / vehicle prizes | 4,000-18,000 (D§9) | no | Gadgebot ×0.25 every replay; vehicle ×0.25 once, then nothing; first Challenge Mode win full again |
| Stealth bonus | experience only (×1.03 per step, cap ×1.30) | — | — |
| Bolt Grabber | pick-up range only | — | — |

Challenge Mode first wins pay once more: arena 257,000 (challenges 2-5 after phase 39: 193,000), Gadgebot 56,000, vehicle 95,000.

**Experience** (code, `confirm-code.md` §8.4, §8.12):

- Clank levels: a per-level pool, split like the bolts. Challenge Mode pools: Boltaire 6,500, Main Halls 3,900, rooftops 10,400, villa 5,200, alley 3,900, gondolas 13,000, casino 7,800, lab 14,300, Mine Shafts 14,950, Graveyard 15,600, Quasar Fields 11,700, base 16,250 (123,500; story 100,000). Full on a level's **first two visits** in a run, ×0.25 after that.
- Arenas: per challenge, Challenge Mode 3,500 / 3,800 / 4,000 / 4,400 / 5,000 by arena; ×0.25 once won (story pools 100,000 for all 25 first wins).
- Weapons get the kill's experience × k², capped at a third of the level per kill. In Challenge Mode a **Titan gets ×1**; the RYNO ×16 / ×9 / ×4 at V1 / V.2 / V.3; a Proto V1 up to ×9 and V.2 up to ×4 on late levels (Clank weapons' catch-up bytes 1-3).

## 4. Grinds

| Grind | Grants | Done when | Rate / budget | Basis |
|---|---|---|---|---|
| Story money | all story weapons, items, mods | 563,000 spent before the credits | **Budget:** normal play plus 290,000 of first-win prizes. Fallback: phase 25's pillar step, up to 20 min | D§4, D§9 |
| Weapon V4 (story) | Titan/Proto purchase in CM | all 14 upgradable weapons at V4 | 282,000 XP. **Budget:** most comes in play; 0-1 h | D§4; S005 |
| Multiplier x12 | RA 87 | x12 once | 50 kills without a hit; 10 min | D§7 CM-4 |
| CM money | RYNO, Hot Foot 2.1, 3 Clank mods, 8 Titans, 6 Protos | 7,300,000 spent | Challenge Mode run about 2,000,000 (budget below), farm 5,400,000 at **0.9 M/h** (budget, §5) ⇒ **6 h** in four sessions (33, 37, 38, 39) | §5 |
| Jingling Pockets | RA 86 | 5,000,000 held at once | inside the CM money grind (RYNO and Titans held back) | endgame.md §2 |
| Titans to V.4, RYNOCERATOR | RA 64-72, strongest state | 8 Titans and the RYNO maxed | Titans 8 × 24,000 = **192,000 kill XP** (×1); RYNO 14,300 × (1/16 + 1/9 + 1/4) = **6,058**. Only arena kills count. Rides on Ratchet's hero XP below | code §8.12 |
| Ratchet health 90 | strongest state | Ratchet level 70 (333,600 hero XP) | Story first wins give 100,000; the Challenge Mode run's five first challenges 20,700 ⇒ **212,900 left after phase 39**. Nineteen more first wins (all but the Breakout Mega) 77,800 at 6 min each (story ests 5-13 min) ⇒ 114 min. Rest 135,100 by **Restart Challenge** on the unwon Prison Breakout Mega Challenge: budget 4,500 a run in 7 min ⇒ 38,600 an hour ⇒ **210 min**. Arena block **324 min** plus setup: phase 40 (90 min: the restart test and 14 wins) and phase 41's Titan step (240 min: 5 wins and the restarts, over several sittings; the phase runs past the 90-minute guideline because adding phases needs a `game.json` change). If restarting loses the XP (verify), won challenges pay a quarter (about 10,000 an hour) and the restart part runs about 10 h longer | code §3, §8 |
| Clank health 85 | strongest state | Clank level 70 (469,200 hero XP) | Full-rate sources: story pools 100,000 minus Quasar Fields 9,000 (no class data there, so probably not paid as kill XP) plus story replays about 27,000 ⇒ about 118,000; Challenge Mode visit 111,800; farm replays' second visits up to 111,800; third visits a quarter, about 17,000; stealth bonus up to +30% on what's earned stealthily (budget +5%). **About 375,000 ⇒ 95,000 short**, made up at the drone spawner (a quarter, rate unknown) or fourth visits (a quarter, about 8,000 an hour). **Budget:** the farm replays plus 25 min in 41, re-budgeted from the player's own reading after the farm. The gap is the plan's largest budget risk: at an assumed 30,000 an hour at the spawner (about 54 XP a drone at a quarter, 10 drones a minute; neither measured) the whole estimated 95,000 would take about 3 h | code §8.4; D§6 |

**Challenge Mode run money (budget, unchanged at 2,000,000):** 13 Clank levels × 21,000 (A1) × 2 (code) × 3.5 (average multiplier while exploring, budget) = 1,911,000, plus the run's first-win prizes (the five story arena challenges 50,000, Gadgebot 56,000, vehicle 95,000) ≈ 2,100,000. It pays Clank's 2,100,000 of gear as it goes.

## 5. Best intended farms

### Bolts: Case Files replays of Clank levels at x12 (chosen), the lab drone spawner as the measured alternative

The code rules out the old arena plan: a won challenge's kills drop at most 250 unmultiplied bolts a run, and prizes fall to a quarter, then a sixteenth. The multiplied sources are Clank-level enemies, scenery and crates. Each Clank level pays its whole enemy total on its first three visits of the run, so the run's own visit leaves **two full replays per level**: 12 levels × 2 = 24 replays available, more than the plan needs.

**Planning rate, arithmetic (assumptions marked):**
- A1 (budget): a story Clank level pays about 21,000 bolts at ×1. From the story balance: 563,000 spent − 290,000 first-win prizes = 273,000 from 13 Clank levels.
- A2 (budget): the richest levels (base, Graveyard, Mine Shafts, lab, gondolas: story XP pools 10,000-12,500, average 11,400) pay about 1.4 × the average (8,300): ≈ 30,000.
- Code: ×2 in Challenge Mode.
- A3 (budget): average multiplier ×7.5 on a straight replay (x12 most of the time, rebuilt after hits).
- One rich replay: 30,000 × 2 × 7.5 = **450,000**. A4 (budget): 30 minutes ⇒ **0.9 M/h**.
- Farm: 5,400,000 (RYNO 2,000,000 + Titans 3,200,000 + 200,000 ammo) ÷ 0.9 M/h = **6 h** = 12 replays, four sessions of 90 min (33, 37, 38, 39).

**Order** (richness proxy: XP pool and default scenery total): base (29), Graveyard (22), Mine Shafts (19), gondolas (11), casino (13), Boltaire (1), alley (10). The lab (16) and rooftops (4) are left for phase 36's Proto replays and come last. Farm 1 (33) can only use levels already reached (1-21). Second visits first (they also pay Clank full experience), then third visits of the richest.

**Alternative: the lab drone spawner.** Endless, but at a quarter once 45 drones have died this run (phase 31 already spends many). Per drone: lab total × 2 × 3 ÷ Σ(count × weight) × ¼ × multiplier, none of it known. Measured in phase 33: if its bolts per hour are more than **twice** the replay's, farm there, because the replays then still have to be played for Clank's experience.

**Not used:** arena loops (above); the Cells pillars (arena scenery default 100 per arena, ×2; S005's "boat loads" is the PS2 port) stay a 5-minute test in phase 33; Gadgebot replays (3,000 at most, unmultiplied).

**Measurement (phase 33):** one full replay of the Mine Shafts at x12 (bolts and minutes), 10 minutes at the drone spawner, 5 minutes of pillars. Re-budget: minutes per session = 1,350,000 × 60 ÷ your rate.

**Classification:** all intended. Case Files replays, the multiplier and spawners are normal systems; the quarter rules show the designers expected repeat play and damped it instead of blocking it. No glitch. The Treehouse concept-art credit is not used.

### Experience: Ratchet in unwon arena challenges, then Restart Challenge

Titans and Ratchet's health level only from arena kill pools. Plan: win the 19 challenges not yet won in this run (pools in full, prizes 193,000), leaving the Prison Breakout Mega Challenge unwon (it has no dependents; keeping an earlier challenge unwon would lock its arena's Mega); then play it and **Restart Challenge** before the last enemies fall, so it is never won and every run pays the full 5,000 pool. Intended menu option, no glitch. Restart keeps the XP if, as the code suggests, kills add it straight to the totals; the restart path itself was not traced (verify, tested in phase 40). Prizes from the 19 wins: 127,000 in phase 40, 66,000 in phase 41. Clank's experience comes with the farm replays (second visits full).

## Open
- The levels' real bolt totals and the spawner's per-drone value: measure in phase 33.
- Whether XP earned before Restart Challenge is kept (to-confirm).
- Clank's real total after the farm: read it in phase 41.
