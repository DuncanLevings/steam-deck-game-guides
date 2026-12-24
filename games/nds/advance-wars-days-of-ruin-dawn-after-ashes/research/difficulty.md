# Difficulty and ranks

Max difficulty here is the **Hard** set with every Gameplay setting on Plus, and an S rank on every map. The scoring code is byte-identical to the original's and was read in full for this pack, so these rules replace the fitted ones in the base pack.

The total is Speed + Power + Technique. S 300, A 250, B 200. Each part tops out at 150.

## Speed

L is the day limit, d the day you win.

- On time: 100 + 100 × (L − d) ÷ L, at most 150. Half the limit gives 150.
- Late: 100 − 100 × (d − L) ÷ (3 × L).
- **No limit: Speed is 0.** That is Trial Maps 1 to 14. S then needs 150 Power and 150 Technique.

## Power

X = (damage percentages dealt + 100 per kill) ÷ attacks made. P = 2X − 100. The part of P above 100 is halved, and the top is 150. So:

- X of 100 gives 100. X of 150 gives 150.
- One attack that kills a full-health unit is worth 200 at most. Two attacks that share one full kill average 100.

## Technique

R = enemies destroyed ÷ (your deployed units + your lost units), and T = 125 × R. The part of T above 100 is halved, and the top is 150.

- Full marks need 1.6 enemies destroyed for every unit you deployed or lost. A lost unit counts twice: once as deployed, once as lost.
- **Capturing the HQ counts every enemy still alive as destroyed.**
- On maps where no property can build units, the game adds the difference when you started with more units than the enemy, never less than 0.

## Same-team allies

In the campaign, armies on your team add to the same totals.

## Check

V01's result screens, read from the transcripts, are compared in [stages.md](stages.md).

## Loading

Loading a Quick Save returns the counters of that save, so a retry costs nothing in score.

| Mission | Day | Limit | Speed shown | Formula | Power | Technique | Total |
|---|---|---|---|---|---|---|---|
| 19 | 20 | 16 | 92 | 92 | 111 | 103 | 306, S |
| 20 | 13 | 16 | 118 | 118 | 130 | 116 | 364, S |
| 21 | 33 | 16 | 65 | 65 | 122 | 123 | 310, S |
| 25 | 41 | 16 | 48 | 48 | 95 | 95 | 238, A |

Missions 23 (86, 118, 106) and 24 (90, 112, 119) fit days 23 and 21; the player didn't state those days.

**What this means for the route:** a late win costs about 2 points a day on a limit of 16, while one lost expensive unit or a run of weak attacks costs more. So a careful win on day 25 to 33 is still an S when Power and Technique are about 120.
