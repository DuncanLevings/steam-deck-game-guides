---
id: 022-northern-zofia
title: "Alm: castle quests and the road north"
spoilerTitle: "Alm: castle quests and the road north"
summary: "New quests in the castle, then two battles."
est: 85m
deathRisk: medium
---

You play Alm again, from Zofia Castle to the woods in the north. Do the castle first: enemy squads start to walk the roads after the first battle.

::area[Zofia Castle]{ends="you leave the castle for the north"}

:::step{#022-northern-zofia-collect-memory-prism-8-and-the-castle-quests at="Zofia Castle, every room" kind=collect priority=required est=20m learn="hb:05-two-armies#who-moves-when,hb:10-supports#base-conversations"}
### Collect the prism and take the castle quests
1. **World map:** switch to **Alm** and enter **Zofia Castle**. Everyone here has new things to say, so visit every room.
2. **Great Hall, Cheese Lover** (quest **The Grand Duke of Dairy**): hand over a [Blue Cheese](db:items/item-blue-cheese), then a [Holey Cheese](db:items/item-holey-cheese). You get a Medicinal Syrup and a Honey. The third cheese comes later.
3. **Great Hall, Lord Rion** (quest **Taken Treasure: Desaix's Vault**): talk to him, then give him the [Rion Shield](db:items/item-rion-shield) that Celica sent. You get a [Pegasus Cheese](db:items/item-pegasus-cheese).
   - No shield in Alm's convoy? Then Celica hasn't given it to the peddler in Mountain Village yet. Switch to her and do it: it arrives at once.
4. **Keep that Pegasus Cheese.** It gives 2 Speed for good, and Alm eats it after his next class change.
5. **Treasury, Scholarly Man:** accept **One Man's Trash...** It puts one special enemy into the Deliverance Hideout. You fight it later.
6. **Balcony:** examine **Memory Prism 8**. It is only there while Forsyth and Python are both in your army.
7. Pick the new **base conversations** of Lukas, Gray, Tobin, Kliff, Faye, Silque, Clair, Clive, Forsyth and Python. Do this at every stop where a unit has something to say.

Done when: the prism is taken, Lord Rion has his shield, and One Man's Trash... is in your quest list.
:::

::area[Northern Zofia]{ends="the last enemy falls"}

:::::step{#022-northern-zofia-clear-northern-zofia at="Northern Zofia, two stops north of the castle" kind=story priority=required est=35m learn="hb:04-zero-loss#witches-and-summoners" risk="Two enemies can appear next to any unit on any turn. A healer or an archer who stands alone can die to them"}
### Clear Northern Zofia
Walk through the North Gate to Northern Zofia. **Goal:** defeat all fifteen enemies. You lose if Alm falls.

- **Places:** Alm and ten more. Bring Lukas, Forsyth, Gray, Clive, Silque, Faye, Python, Tobin, Kliff and Clair.
- **Class changes first:** no road is dangerous yet. If Clive, Lukas or Forsyth is level 7 and still in the first class, use the statue in the Deliverance Hideout. Clive becomes a [Paladin](db:classes/class-paladin), the other two become [Knights](db:classes/class-knight).
- **Gear:** [Ridersbane](db:items/item-ridersbane) on Clive, your best shield on Lukas, the [Lightning Sword](db:items/item-lightning-sword) on Gray.
- **The start is split.** Most of you stand in the **southeast**, four in a column a little west of them, and **one unit far out in the west**. Open the unit list before the battle and swap a sturdy fighter there.
:::variant{when="!mod:lunatic"}
- One enemy drops a **Bread**.
:::
:::variant{when="mod:lunatic"}
- Two enemies drop gear: a **Javelin** and an **Iron Lance**.
:::

Map facts: [Northern Zofia](db:maps/map-northern-zofia). Save in slot 1.

::::threats
- **Two Witches** in the north warp next to one of you, on any turn. They choose somebody weak.
- **Seven foot soldiers** come over the only bridge: two Knights, three Soldiers, two Archers.
- **Fernand** waits on the western edge with three Cavaliers and an Arcanist. They ride out together on turn 3, or earlier if you come near. **Fernand goes for Clive.**
- **Zakson**, a Knight with a Javelin, leaves his small fort in the northeast and arrives last. He hits from two tiles away.
:::variant{when="!mod:lunatic"}
- Fire from a Witch does 14 minus Resistance, twice against slow units. Fernand does 11 minus Defence. Zakson does 23 minus Defence.
:::
:::variant{when="mod:lunatic"}
- Fire from a Witch does 19 minus Resistance and hits nearly everybody twice. Fernand does 25 minus Defence, Zakson 32 minus Defence.
:::
::::

::::plan
1. **Turn 1:** don't cross the river. Pull the western units in to the main group and form a tight block. Knights stand north, Clive on the west edge, healers and archers in the middle. Leave no free tile next to them.
2. **Whenever a Witch lands,** kill her before anything else. She has little Defence: two units are enough.
3. **Turns 2 and 3:** the Soldiers and Archers reach you first. Shoot them, then finish them with Alm and Gray.
4. **Turns 3 to 5:** the riders arrive from the west. Clive must be at full health. He strikes them with the Ridersbane, which counts its power three times against riders.
5. If Clive is too weak for that, put Lukas in front of him. Fernand still comes, and you hit him from two sides.
6. **Knights and Zakson** last. Use magic: they have almost no Resistance.
:::variant{when="mod:lunatic"}
7. Leave out anybody who would die to two Fire spells.
:::
::::

:::variant{when="!mod:lunatic"}
A safe battle takes about 7 turns. Add this battle's turns to your count.
:::

Done when: all fifteen are beaten and nobody fell. Save in slot 1.
:::::

::area[Zofia Forest]{ends="the last enemy falls"}

:::::step{#022-northern-zofia-clear-zofia-forest-1 at="Zofia Forest, the next stop north" kind=story priority=required est=30m learn="hb:05-two-armies#enemy-squads-on-the-road,hb:02-basics#hit-damage-and-double-attacks" risk="Ten mages. Five spells on one unit kill almost anybody, and trees don't help against magic"}
### Clear the first battle in Zofia Forest
**Goal:** defeat all ten Arcanists. You lose if Alm falls. Nothing drops here.

- **On the road:** from now on a squad of riders can ride out of Desaix's Fortress after each move. If one stands two stops away, choose **Wait** and let it step next to you. Then attack it: the attacker moves first. One of them drops a Silver Purse.
- **Places:** Alm and ten more. Gray, both archers and both healers matter most. Knights are poor here: no Resistance.
- Python and Tobin should get many kills. Each becomes a [Sniper](db:classes/class-sniper) at level 7.
- You start in two groups, in the **west** and in the **south centre**. A small fort in the southwest heals whoever stands on it.

Map facts: [Zofia Forest](db:maps/map-zofia-forest-1). Save in slot 1.

::::threats
- **Eight Arcanists** come from turn 1. Three of them start further south than the rest and arrive alone.
- **The leader and one guard** stay in the north until somebody is in reach. Both cast **Mire** from up to three tiles away.
- The Arcanists heal each other, so a half-dead one comes back.
- Trees slow you down and give nothing against magic.
:::variant{when="!mod:lunatic"}
- Miasma does 12 or 13 minus Resistance. Mire does 19, the leader's 22, minus Resistance.
:::
:::variant{when="mod:lunatic"}
- Miasma does 16 to 18 minus Resistance. Mire does 24 minus Resistance. The leader's does 30, and he wears a ring that makes it reach even further.
:::
::::

::::plan
1. **Turn 1:** stay among the southern trees. Bring the two groups together. Don't step into the open band across the middle.
2. **Turns 2 and 3:** the first three arrive. Kill all three in one turn. Shoot from three tiles away: Miasma can't answer that far.
3. Step back afterwards, so that only a few of the next five can reach anyone.
:::variant{when="!mod:lunatic"}
4. Nobody ends a turn in reach of more than three of them.
:::
:::variant{when="mod:lunatic"}
4. Nobody ends a turn in reach of more than two of them.
:::
5. **Turns 3 to 5:** the next five come in a loose line. Finish each one you hurt.
6. **The last two:** heal everybody to full first. Send Gray or Alm in, with a healer behind. Kill the leader in one turn if you can: his tile heals him.
7. If someone is badly hurt, pull them out of reach rather than healing them in reach.
::::

:::variant{when="!mod:lunatic"}
A safe battle takes about 7 turns. Add this battle's turns to your count.
:::

Done when: all ten are beaten and nobody fell. Save in slot 1.
:::::
