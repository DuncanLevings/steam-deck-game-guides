---
id: 28-calibration
title: "Calibration run"
spoilerTitle: "Out in the void"
summary: "Fit the vessel out and fly the calibration course."
est: 60m
when: "mod:the-prototype"
---

A new radio message sends the vessel out over the western void to fly a fixed pattern. Something attacks you on the way.

::area[Before you go]{ends="you reach the start"}

:::step{#28-calibration-prepare kind=prep priority=required est=12m at="At the vessel"}
### Fit it out
1. Fit the **Ion Barrier** and **Maintenance Bots**.
2. Fill every power source. Ion prisms last longest.
3. Wait for the third radio message, about 17 minutes after the last terminal. Play it.
4. Save.

Done when: a marker shows at **-2720, 420** and the game is saved.
:::

::area[The course]{ends="the run is complete"}

:::step{#28-calibration-run kind=story priority=required est=15m at="-2720, 420, 390 m deep" learn="hb:20-alien-symbols#bearings"}
### Fly the six points
Stay in the vessel at **390 m** the whole way. Pass within 30 m of each point, in this order:

| Point | East, north |
|---|---|
| Start | -2720, 420 |
| 1 | -3220, 1286 |
| 2 | -2720, 1286 |
| 3 | -2470, 853 |
| 4 | -3470, 853 |
| 5 | -3220, 420 |

Drive in straight lines. The usual hunters of the void no longer appear, now that you have used the last terminal. A wrong point, going 600 m from the centre or losing the vessel starts it over.

Done when: the vessel says the calibration is complete.
:::

::::step{#28-calibration-fight kind=boss priority=required est=8m at="During the run" learn="hb:14-leviathans"}
### Survive the attack
The :spoiler[wyrm] attacks during the run. You don't have to kill it. Go in with full power, the Ion Barrier and the Maintenance Bots.

:::threats
- Rams the vessel for 200 damage.
- Darts past, then turns for another run.
- Charges a beam and fires it at you.
:::

:::plan
1. **It charges a beam:** turn on the **Ion Barrier**. It throws the beam back.
2. **It comes straight at you:** turn sideways and keep moving.
3. Between attacks, keep to the course. The bots repair the hull.
4. If the hull gets low, don't fight. Drive to the next point.
:::

If you lose the vessel, build it again for 1 advanced wiring kit and 1 matrix, or load your save.

Done when: the run is complete and you are away from the area.
::::

::area[The device]{ends="you have the last blueprint"}

:::step{#28-calibration-device kind=story priority=required est=12m at="-533, 1641, 472 m deep"}
### Find the last blueprint
1. About 17 minutes after the last terminal, a scream sounds and a marker appears at the reactor site.
2. Go back there. A hidden door now stands open.
3. Take the **Transmission Device** blueprint at **-533, 1641**.
4. Play the radio beside it, at **-534, 1645**.

Done when: you have the Transmission Device blueprint.
:::
