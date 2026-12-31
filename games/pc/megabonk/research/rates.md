# Rates — Megabonk

No source gives a measured rate for 1.0.69 (route-survey.md). Every time below is a **budget**; the amounts are from code or data.

| ID | Grind | Amount | Budget and assumptions |
|---|---|---|---|
| RATE-01 | Rank 100, per character (SYS, ACH-177) | about 349,000 run XP | **3 h**: four long Tier 3 runs of 45 min (about 27,000 kills, average XP gain x3.5, so about 95,000 XP each). Range 2 to 5 h. Agrees with the 1 to 4 runs in RTE-59 |
| RATE-02 | Skin kills, per character | 15,000; 50,000 to 500,000 for the extras | 15,000: one full Tier 3 run. 100,000: comes with rank 100. Roberto: about 108,000 from rank and 300,000 from the top hat run leave about 92,000, so 2 h 45 min. The 500,000 (Roberto) and 300,000-in-one-run (Looong top hat) quests are the longest |
| RATE-03 | Silver for every purchase (SYS-43) | about 11,640, less 1,111 from quest claims | Kill Silver is limited by time, so challenge runs (x1.5 to x2) come first |
| RATE-04 | One stage | 10-minute timer | Plan 15 minutes for one stage, 40 for three, more with a long Final Swarm |
| RATE-05 | Crypt skins, 21 characters | 16 to 24 seconds, random layout | Retry count unknown; optional |

## Where the kill rate comes from (code, 2026-12-30)

- StageSummoner earns 1 + 0.5 x run minutes spawn credits per second, times 1 + 0.7 x Difficulty + 0.4 per stage passed; a quarter of that while the target number is alive. Most enemies cost 1 to 1.5 credits.
- Full timers on Tier 3 (27 min) at 0 Difficulty: 2,100 + 6,237 + 10,800 = 19,137 credits, or about 13,700 kills at 1.4 credits each. At 50% Difficulty about 16,800. Swarm events come on top.
- Final Swarm: 5% of the target number per second, target up to 400 (300 after 2 min): 900 to 1,200 kills a minute before the multiplier, as long as the build still kills.
- Assumed, not measured: kills keep up with spawns, 5 minutes of Final Swarm per run, average XP gain x3.5, 1 XP per kill.
- 300,000 kills in one run needs high Difficulty and more than an hour by this model. One guide reports 54 to 60 minutes (RTE-44). Expect several tries; the 90 min budget is for one.

Character sessions are longer than 90 minutes on purpose: their rank step is meant to be put on Later and spread out.

Phase estimates use RATE-04. Replace budgets with the owner's own times once known.
