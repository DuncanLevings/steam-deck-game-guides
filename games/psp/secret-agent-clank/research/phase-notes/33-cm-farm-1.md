# Phase notes: 33-cm-farm-1

Stage 4, 2026-12-24, from the pack's source library only.

## Evidence used
- Money to hold back: RYNO 2,000,000, Titans 3,200,000 (endgame.md §2); +200,000 ammo; 5,400,000 per skeleton farm arithmetic. Planning rate 900,000/h (rates.md §4, a budget).
- Candidates: rates.md §5 (Showers arena at x12, Clank level, Cells pillars S005 L1252-1257, L1862-1865). Lab spawner S005 L331-335.
- Won challenges pay a quarter of their XP and 1,000-bolt drop pool (D01 code, `confirm-code.md` §3; corrects the R-A01 20% report). The Showers measurement now warns that the arena loop should measure low.

## Decisions
- Measurement before farming (the stub listed farm then record; measuring first is the useful order).
- Candidate B = the Venantonio lab with 10 minutes at the drone room; candidates A and C use only challenges already won in this run, so the unwon ones stay for Titan levelling (40).
- Session quota 1,350,000 (5,400,000 / 4). 33 is relative to its start; 37-39 use absolute balances 2,700,000 / 4,050,000 / 5,400,000 (assumes all Clank gear bought by the end of 36). Re-budget rule: minutes per session = 1,350,000 × 60 / measured rate.
- Whether replayed challenges pay prizes is observed in the measurement, not flagged.

## Gaps
- Real rate unknown until played.

## Farm rework, 2026-12-24 (game code)
- Evidence: `confirm-code.md` §8 (multiplier only on Clank-level enemy drops and scenery; ×2 in CM; full enemy bolts on three visits per run, CM start clears the kill tables; arena kill pool and repeat prizes unmultiplied and damped; lab spawner has no total limit). Planning rate unchanged at 0.9 M/h but re-derived: 30,000 × 2 × 7.5 per 30-minute rich replay (rates.md §5).
- Decisions: candidates are now a full Mine Shafts replay (its second visit) and 10 minutes at the lab drone spawner (steady quarter rate), with a 5-minute Cells pillar test kept optional. The Showers arena loop is dropped. Spawner chosen only if more than twice the replay rate, because replays also pay Clank's full experience. Farm order uses levels reached by 33 (gondolas, casino, Boltaire, alley); lab and rooftops left for 36 and 39. Step ids, grants targets and the 1,350,000 quota kept.
- Gaps: real level bolt totals and the drone value (compressed level files, not decoded).
