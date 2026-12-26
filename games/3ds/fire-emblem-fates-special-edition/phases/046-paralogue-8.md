---
id: 046-paralogue-8
title: "Paralogue 8: Kiragi"
spoilerTitle: "Paralogue 8"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

Every enemy on this map flies. Bows win it, but the first exchange starts on turn 1, and Takumi's son stands alone in the open.

::area[Paralogue 8, preparations]{ends="the battle starts"}

::::step{#046-paralogue-8-marry at="Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits"}
### Check the marriage and what Kiragi inherits
1. In the castle, watch **every waiting support talk**. **Takumi** must be married: rank **S**.
2. Save a copy in **slot 2**.
3. Kiragi already knows [Skill +2](db:skills/skill-skill-plus-2) and [Quick Draw](db:skills/skill-quick-draw). Only another skill in slot 5 of a parent adds something.

:::variant{when="pass:birthright"}
**The mother is Oboro.** Put [Seal Defense](db:skills/skill-seal-defense) in her slot 5.

- **Team:** Takumi + Oboro, Kaden + Mozu, Corrin + Kaze, Azama + Hinoka, Kagero, Azura, Sakura. Kaden + Mozu need six fights together.
- One place is left: **Reina**, for her bow. If Hinata + Setsuna aren't married yet, they take Kagero's place and this one.
- **Azama stands in front of Hinoka** at the start. As his passenger no bow can hit her.
:::
:::variant{when="pass:revelation"}
**The mother is Rinkah.** Put [Seal Resistance](db:skills/skill-seal-resistance) in her slot 5.

- **Team:** Takumi + Rinkah, Corrin + Jakob, and four couples who each need six fights: Kaden + Orochi, Arthur + Elise, Silas + Beruka, Benny + Selena.
- **Saizo and Mozu** aren't at S yet? This is their last map before Paralogue 9. Bring them for Benny and Selena, who can catch up in Paralogue 21 in place of Ryoma and Kagero.
- **Silas stands in front of Beruka** at the start. As his passenger no bow can hit her.
- Elise and Jakob heal. Azura stays home, all places are taken.
:::

4. Buy a Steel Yumi for Takumi if he has only the Fujin Yumi, and Vulneraries for every lead. A [Rescue](db:items/item-rescue) staff helps on the first turn.

Done when: Takumi is married and Paralogue 8 can be chosen.
::::

::area[Paralogue 8, the battle]{ends="the last enemy falls"}

::::step{#046-paralogue-8-kiragi at="Turns 1 and 2" kind=recruit priority=required est=8m missable="Kiragi is lost for good if he falls in this battle. He starts alone, away from your army"}
### Recruit Kiragi
[Kiragi](db:units/unit-kiragi) obeys you from the first turn. He is an [Archer](db:classes/class-archer) and stands **six tiles east and four south** of Corrin's start.

1. **Turn 1:** walk him **northwest**, towards your army, as far as he gets.
2. **Turn 2:** pair him up behind a strong unit. From then on he shoots from inside your block.
3. Takumi can talk to him. It only plays a scene.

:::plan
Before he moves, kill the two Sky Knights just east of your start: one of them reaches him on the first turn. If one survives, send a strong pair to stand between them, or let a healer pull him over with Rescue. A Vulnerary is in his bag.
:::

Done when: Kiragi stands inside your lines.
::::

:::step{#046-paralogue-8-items at="When the leader falls, late in the battle" kind=collect priority=recommended est=4m when="mod:abyssal-bloodline" missable="Only the leader carries it, and the map ends with the last enemy" ifSkipped="One long-range healing rod less"}
### Take the map's items
The leader, a **Falcon Knight** who starts in the far **southeast corner**, drops a [Wane Festal](db:items/item-wane-festal). It heals from up to ten tiles away.

1. Keep a place free in the bag of the unit that beats her.
2. Give the rod to your second healer.

Done when: you hold the Wane Festal.
:::

:::::step{#046-paralogue-8-clear at="The whole map" kind=story priority=required est=40m learn="hb:05-lunatic#before-you-end-a-turn" risk="Several enemies reach your start on turn 1. Kinshi Knights carry bows, which do triple damage to your own fliers"}
### Clear Paralogue 8
**Goal:** defeat all 29 enemies. You start in the **northwest**. You lose if Corrin falls. There is no Dragon Vein and nobody arrives later.

- Bows do triple damage to every enemy here. Magic hurts them too: most have little Resistance, the Sky and Falcon Knights more.
- Stay in the northwest for the whole map. They come to you.

Map facts: [Paralogue 8](db:maps/map-paralogue-8).

::::threats
- **Turn 1:** two Sky Knights stand just east of you, a Malig Knight and a Kinshi Knight just west. All four can strike at once. Another Kinshi Knight and a Sky Knight wait a little further south.
- **The rest set out in groups:**
  - **Turn 2:** one Sky Knight from the northeast, one from the south.
  - **Turn 3:** four from the southwest corner, a Kinshi Knight among them.
  - **Turn 4:** three from the south.
  - **Turn 5:** three from the south, further east.
  - **Turn 6:** six from the east side.
  - **Turn 7:** everyone left, with the leader from the southeast corner.
- **Kinshi Knights** shoot from two tiles away and reach ten tiles in all.
- **Malig Knights** throw magic from two tiles away.
- **Falcon Knights** are the fastest common enemy.
:::variant{when="pass:birthright"}
- Falcon Knights have 21 Speed: units under 17 are hit twice. Wyvern Riders and Sky Knights have 21 to 23 HP.
:::
:::variant{when="pass:revelation"}
- Falcon Knights have 23 Speed: units under 19 are hit twice. Wyvern Riders and Sky Knights have 23 to 26 HP.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Falcon Knights and the leader fly straight through your line** and strike whoever is inside it.
- When Falcon Knights and Sky Knights **attack**, they count as 5 faster: add 5 to the Speed you need.
- Malig Knights strike first when they're below half HP.
- Some riders carry weapons that turn the weapon triangle round. Press **A** first.
:::
::::

::::plan
1. **Turn 1, your move:** Takumi shoots the **Kinshi Knight or the Malig Knight in the west**, whichever he can kill. The others kill the two **Sky Knights** in the east. Kiragi walks towards you.
2. End the turn as a tight block near the northern edge: strong pairs in the **west** and **south**, healers in the middle, no flier in front.
3. **Turn 2:** finish what attacked you. Take Kiragi in.
4. **Turns 3 to 5:** hold the block. Archers and mages stand inside and shoot over the front row. Never send a unit out alone.
5. **Your own fliers** may lead once all three Kinshi Knights are dead.
6. **End of turn 5 and of turn 6:** everybody at full HP. The two largest groups arrive after that.
7. **The leader** comes last. Bows and magic from two tiles away.
:::variant{when="mod:abyssal-bloodline"}
Put healers and Kiragi **behind a partner** when Falcon Knights are near. A place in the middle doesn't protect them.
:::

**If the block breaks:** pull back into the corner, so only two sides are open, and pair everyone up. Killing can wait a turn, healing can't.
::::

Done when: all 29 are beaten and Kiragi is alive. Save in slot 1.
:::::
