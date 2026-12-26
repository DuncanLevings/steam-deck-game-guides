---
id: 017-zofian-coast
title: "Zofian Coast"
spoilerTitle: "Zofian Coast"
summary: "Celica goes first. Two sisters fight here and both must live."
est: 55m
deathRisk: high
---

From now on you lead two armies on one world map. Celica moves first in Act 3, because she finds something Alm needs. Leave Alm at Zofia Castle for now.

::area[Zofian Coast]{ends="the last bandit falls"}

:::::step{#017-zofian-coast-win-with-both-sisters-alive at="The whole map" kind=boss priority=required est=40m missable="If either green sister dies here, neither of them ever joins" risk="Every bandit attacks from turn 1. The younger sister has 24 HP and little Defence, and stands between two gangs" learn="hb:05-two-armies#who-moves-when"}
### Win with both sisters alive
**Goal:** defeat all eighteen bandits. You lose if Celica falls. [Palla](db:units/unit-palla) and [Catria](db:units/unit-catria) are green allies in the **north**. They act by themselves. **If one of them falls, restart at once.**

You bring Celica and seven others, in two groups:

- **West** (the start tiles by the western river): [Valbar](db:units/unit-valbar) with your best shield, Celica, Mae, Genny. Boey takes the eastern end of this group.
- **Middle** (the three start tiles further northeast): Saber, Leon, Kamui.

Before you start:

- Give Saber and Kamui your best swords, and Leon a real bow.
- Save in slot 1.
:::variant{when="!mod:lunatic"}
- The leader **Garth** drops Dried Meat.
:::
:::variant{when="mod:lunatic"}
- **Garth** drops a Splitting Axe, which a quest in the next town needs. The swordsman near the northern bridge drops a [Rapier](db:items/item-rapier).
- Put your two strongest fighters in the middle. The sisters are no stronger than usual, the bandits are.
:::

Map facts: [Zofian Coast](db:maps/map-zofian-coast).

::::threats
- **Everyone comes at you or the sisters from turn 1.** Nobody waits.
- **The northeast gang** (seven Brigands, one Mercenary) falls on the sisters. Catria, the younger one, is in the most danger.
- **The west gang** (Garth, six Brigands, a Mercenary, an Archer) has to cross one narrow bridge to reach your western group.
- **One strong Brigand** starts in the small fort in the southeast and arrives behind your middle group around turn 4.
:::variant{when="!mod:lunatic"}
- A Brigand does 4 or 5 to Catria, Garth 8. She has 24 HP.
:::
:::variant{when="mod:lunatic"}
- A Brigand does about 9 to 11 to Catria. Two or three hits kill her.
- The two Mercenaries strike both sisters twice.
- Garth hits for 29 before Defence and the Brigand in the southeast for 28.
:::
::::

::::plan
1. **Turn 1, west:** Valbar steps onto the tile just **south of the bridge**. There, only one bandit can strike him at a time, plus the Archer. Celica and Mae stand behind him, Genny behind them.
2. **Turn 1, middle:** Saber runs straight **north**, towards the bridge over the northern river. Leon follows two tiles behind. Boey crosses the sand to join them. Kamui watches the west, so nobody comes at Leon from behind.
3. **Turns 2 and 3, west:** put every spell on the Brigand on the bridge until he falls, then on the next. Bandits have little Resistance.
4. **Turns 2 and 3, middle:** hold the south end of the northern bridge and kill whatever crosses, the Mercenary first. Leon and Boey shoot over the river at the bandits next to Catria. Hurry: each dead one is a hit less on her.
5. **Every turn:** look at both sisters' HP. If one is under half, heal her with [Physic](db:magic/spell-physic) if Genny knows it (level 8).
:::variant{when="!mod:lunatic"}
6. Genny can also cast [Invoke](db:magic/spell-invoke). The bandits then waste blows on her phantoms.
:::
7. **Turn 4:** one fighter from the middle turns round and meets the lone Brigand at the long bridge in the south.
8. **Garth last.** Magic does the work. Give the kill to whoever needs the experience.

**When it goes wrong:** if a sister keeps dying, move Genny and one more fighter to the middle. Valbar, Celica and Mae can hold the western bridge alone. If Valbar is weak, use Saber on the bridge and Kamui in the middle.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 6.
:::

Done when: all eighteen are beaten and Palla and Catria are both alive.
:::::

::area[Back to Zofia Harbor]{ends="Celica leaves for the Mountain Graveyard"}

:::step{#017-zofian-coast-ask-palla-and-catria-to-join at="Zofia Harbor, entrance" kind=recruit priority=required est=8m missable="They leave the army again if Valley Approach is cleared before a certain cell in a later fortress is opened. The guide handles that in time" ifSkipped="No Triangle Attack and no fliers in Celica's army" learn="hb:05-two-armies#enemy-squads-on-the-road"}
### Ask Palla and Catria to join
The sisters don't join on the battlefield. They wait one stop back.

1. Walk back to **Zofia Harbor**.
2. At the **entrance**, talk to [Palla](db:units/unit-palla) and [Catria](db:units/unit-catria) and say **yes**. Palla brings a [Javelin](db:items/item-javelin), Catria an [Angel Ring](db:items/item-angel-ring). Bows are deadly to both.
3. Still at the entrance, talk to the **Royal Chef** and accept **A Fishy Request**. It opens another quest later.
4. In the **tavern**, talk to **Lord Fugue** and accept **Taken Treasure: Grieth's Vault**. You will find his shield in this act.
5. Read any base conversation your own people offer.

From now on enemy squads can appear on Celica's roads. If one is near, stop **two stops away** and pick **Wait** until it stands next to you. Then attack it, so that you get the first turn.

Done when: Palla and Catria are in Celica's army.
:::

:::step{#017-zofian-coast-hand-in-the-coral-if-it-is-still-open at="Zofia Harbor, pier" kind=collect priority=required est=7m when="vanilla" missable="Closes for good when Act 4 begins, and two later quests with it" ifSkipped="No Coral Ring from Alm's side, no Merchant of Death, 700 renown less"}
### Finish Corraling Coral if it's still open
1. On the **pier**, talk to **Alessio**. If he no longer asks for coral, you finished this in Act 2 and the step is done.
2. Hand him [Coral Fragments](db:items/item-coral-fragment), one at a time, until he has **five**. Each pays 10 silver.
3. **Too few?** One lies at the harbor entrance. The rest come from grass, barrels, pots and crates in [Seabound Shrine](db:dungeons/dungeon-seabound-shrine). Sail back, cut the grass in its first area, and leave.

Done when: Alessio has five and pays 200 renown.
:::
