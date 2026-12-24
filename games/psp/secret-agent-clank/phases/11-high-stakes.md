---
id: 11-high-stakes
title: "The casino: High Stakes"
spoilerTitle: "Chapter 5"
summary: "Play the poker rhythm to exactly 77,700 points and win both Gadgebot fights without reviving a bot."
est: 35m
---

Both skill points fit in one run. Stop scoring once the counter shows 77,700 by the second Gadgebot break.

::area[The High Stakes Room]{ends="the poker game ends and Clank leaves the casino"}

:::step{#11-high-stakes-save kind=prep priority=recommended est=1m at="Before the poker table" learn="hb:02-basics#saving-retrying-and-restarting,hb:02-basics#case-files-and-replays"}
### Save before the poker table
1. As soon as you have control after the Yard, pause → **Options** → **Save** into file 1.
2. Retry rule for this phase: if either skill point fails, finish the mission anyway (it gives the co-ordinates to Venantonio), then replay it from pause → **Case Files** → **Special Missions** → **High Stakes Room**.

Done when: the save is made.
:::

::::step{#11-high-stakes-poker kind=story priority=required est=30m at="The whole mission" collects="sp-lucky-sevens,sp-a-gadgebot-stands-alone" achievement="ra-lucky-sevens,ra-a-gadgebot-stands-alone,ra-an-exchange-of-quips" learn="hb:05-rhythm#high-stakes-poker-and-lucky-sevens,hb:05-rhythm#timing-on-the-cursor,hb:05-rhythm#the-rhythm-bonus,hb:11-gadgebots#commands"}
### Play High Risk vs. High Stakes to exactly 77,700
**High Risk vs. High Stakes** is a button-timing poker game, broken twice by a Gadgebot fight against henchmen. The poker game ends at the **second** Gadgebot break; the game checks the score once, a few seconds after that.

- **Lucky Sevens**: finish the poker with **exactly 77,700** points. Going over fails it for that run, and the score never goes down, so you have to land on it.
- **A Gadgebot Stands Alone**: never use the **Revive** command in either Gadgebot fight.
- Time each press off the moving cursor at the right of the screen, not off the music.

:::threats
- In the Gadgebot fights, henchmen left alive set off traps that hurt Clank, so a slow fight costs health you need for the poker.
- Missed presses cost Clank health; running out ends the mission.
- Every hit is worth 100 times the Rhythm Bonus. The bonus goes up by one for every four hits in a row (up to ×20, 2,000 a hit), so a long streak late in the game can jump the score past 77,700 in a few presses.
- A missed cue drops the bonus back to ×1 but never takes points away.
:::

:::plan
1. **Poker, first part:** play normally and aim to have a little over half the target (about 39,000 or more) when the first Gadgebot break starts.
2. **Both Gadgebot fights:** hold △ and pick **Attack** to send the other two bots in, and bite (□) the henchmen yourself. Never pick **Revive**, even when a bot is down; finish the fight with whoever is standing.
3. **Poker, second part:** play normally, watching the score after every press, until you are about 1,000 short.
4. **The last 1,000:** miss one cue on purpose. From there each hit adds **100** for the first three hits after a miss, then 200, then 300. Before each press, check the gap: if the next hit would take you past 77,700, miss that cue instead; it puts you back on 100s and costs only a little health.
5. Once the counter reads exactly **77,700**, stop pressing buttons and let the remaining notes go by until the second Gadgebot break. Misses cost health, so arrive at 77,700 with as much health as you can.
6. If you go past 77,700, finish the mission and replay it from Case Files.
:::

Cards: [Lucky Sevens](db:skill-points/sp-lucky-sevens), [A Gadgebot Stands Alone](db:skill-points/sp-a-gadgebot-stands-alone).

Done when: the mission is complete, and the **Lucky Sevens** and **A Gadgebot Stands Alone** skill point messages have both appeared.
::::
