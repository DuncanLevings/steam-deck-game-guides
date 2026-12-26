---
id: 113-revelation-chapter-24
title: "Revelation Chapter 24: Days Lost"
spoilerTitle: "Revelation Chapter 24"
summary: "A dark cellar full of guards. Stay unseen and you are well paid."
est: 85m
deathRisk: high
repeat: [revelation]
---

A dark cellar with weak guards who walk their rounds. If none of them ever has you in reach, you get a rich reward at the end. Two people do the sneaking, the army waits.

::area[Chapter 24, preparations]{ends="the battle starts"}

:::step{#113-revelation-chapter-24-castle-fuga at="My Castle, after Chapter 23" kind=recruit priority=required est=2m when="mod:abyssal-bloodline" learn="hb:12-castle#castle-recruits"}
### Greet Fuga in the castle
1. [Fuga](db:units/unit-fuga), the old wind master from Chapter 9, comes to the castle by himself after Chapter 23. He needs no building.
2. **No scene?** Look again after Chapter 24.

With 29 Strength and 29 Defence he's a good spare wall. In this guide he stays home.

Done when: Fuga is in the unit list.
:::

::::step{#113-revelation-chapter-24-prepare at="Castle and preparations" kind=prep priority=recommended est=8m learn="hb:09-skills#how-skills-are-learned"}
### Prepare two scouts and an army
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. **The scouts are Kaze and Xander.** Check their skills:
   - **Kaze:** [Locktouch](db:skills/skill-locktouch). It opens every door and chest here.
   - **Xander:** [Shelter](db:skills/skill-shelter). It pulls a neighbour behind him.
3. **Twelve places:**
   - **Kaze** and **Xander**, not paired with anyone else
   - **Corrin + Jakob**, **Ryoma + Kagero**, **Camilla + Keaton**
   - **Effie**, **Leo**, **Azura**, **Elise**
4. A [Defense Tonic](db:items/item-defense-tonic) and an [HP Tonic](db:items/item-hp-tonic) for Xander. Three Vulneraries each for the scouts.

:::variant{when="!mod:abyssal-bloodline"}
5. New weapons: [Ragnarok](db:items/item-ragnarok) for Leo, [Silver Shuriken](db:items/item-silver-shuriken) for Kaze.
:::
:::variant{when="mod:abyssal-bloodline"}
5. There are **fourteen** places: add **Takumi** and **Hinoka**. The Spirit Dust goes to **Elise**.
:::

Map facts: [Chapter 24](db:maps/map-revelation-chapter-24).

Done when: Kaze and Xander have their skills and slot 1 is saved.
::::

::area[Chapter 24, the battle]{ends="the leader falls"}

::::step{#113-revelation-chapter-24-sneak at="From turn 1 until the third door is open" kind=collect priority=recommended est=30m missable="The reward is gone for this campaign if a guard ever has one of your units in reach before the third door is open, if you fight a guard, or if you open a wrong door" risk="Being seen brings seven or eight strong enemies, some of them right beside your start corner" ifSkipped="You lose Boots, 10,000 gold and another item, and have to fight waves of strong enemies"}
### Open three doors without being seen
You start in the **lower left corner**. Three doors lead to the leader. Until the **third** is open, **no guard may have one of your units in reach** when he stops, not even for a moment. Afterwards it doesn't matter any more.

- **Press X before every end of turn.** Nobody of yours may stand on a marked tile.
- **Don't attack any guard** and don't take chests yet. They wait for you.
- **A wrong door** explodes and leaves you with 1 HP.
- **Seen?** The first door takes only a few turns, so [reset](hb:02-basics#saving-and-restarting). Later it's your choice: reset, or fight on without the reward.

:::threats
- **First room:** one Samurai walks round it, starting in the upper middle: left, down the wall, along the bottom to the right, up, through the small room in the upper right, and back. About twelve turns. He reaches six tiles.
- **Behind the first door** two Spear Fighters appear, six tiles of reach each:
  - **right half:** he starts at the top right, goes left along the top, down the middle, right along the bottom, up the right wall
  - **left half:** he starts at the bottom left, goes right to the middle, looks into the small chest room, passes the two doors at the top, and goes back to his corner
- **Behind the second door** two Ninjas, seven tiles of reach each:
  - **northwest:** down the left wall, right to the middle, up, and back into the room in the top left corner
  - **east:** up the right side, through the small room at the top, then down the middle and back to the right wall
:::

:::plan
1. **Turn 1:** the whole army moves into the **three columns at the left wall** and stays there until the third door is open. Pair Kaze and Xander.
2. **First door:** the small room in the upper right has two doors in its top wall. The **left** one is right. From about turn 4 follow the Samurai along the bottom, at least eight tiles behind. Wait in the lower right corner while he looks into the small room. When he's back near the upper middle, go in, stand below the left door, and **Kaze** opens it.
3. **Second door:** it's at the top of the left half, the **left** one of two. Go along the bottom to the **right wall**, then round behind the right-hand guard: up the wall, left along the top. Cross to the left half when the other guard is on his way back to his corner. Open the left door.
4. **Go through on the very next turn, with Xander in front.** Pick **Switch** first: Kaze is too slow here, because one Ninja comes down the left wall, right beside the door. Xander uses **all eight tiles** of his move: two up through the door, then six to the **right** along the lower side of the hall. In the next turns go on to the right wall's side. Wait there until the eastern Ninja has left the small room at the top and comes down the middle.
5. **Third door:** go into that small room, stand below its **right** door. End the turn by picking **Separate**, so that Xander stands beside Kaze.
6. **Next turn:** Kaze opens the right door. He can't move afterwards, so **Xander uses Shelter on him** from a tile that isn't directly below the door. Xander is alone in front now, with Kaze safe behind him.
7. **No safe way on some turn?** Step back and let the guard finish his round. There's no turn limit.
:::

Done when: the right-hand door at the top is open and nobody has raised the alarm.
::::

:::::step{#113-revelation-chapter-24-items at="After the third door, before the leader falls" kind=collect priority=recommended est=10m missable="The chests are lost when the leader falls" ifSkipped="A staff or rod for Elise and strong ranged weapons less"}
### Fetch four chests with Kaze
Guards may see you now. They're weak: kill them on the way. Each drops a [Door Key](db:items/item-door-key), which you don't need.

:::variant{when="!mod:abyssal-bloodline"}
- **Small chest room in the middle**, open at the bottom: [Enfeeble](db:items/item-enfeeble), for **Elise**. Fetch it before you attack the leader.
- **Top left room**, two chests: [Surefire Yumi](db:items/item-surefire-yumi), for **Takumi**, and [Flame Shuriken](db:items/item-flame-shuriken). It uses Magic, so sell it.
- **Right wall of the upper hall**, behind a low wall: [Lightning](db:items/item-lightning), for **Leo** or **Corrin**. It strikes twice.

**The leader's room:**

- One of the two **Master Ninjas**, the one on the right: [Spy's Shuriken](db:items/item-spys-shuriken), for **Kaze**.
- The **Oni Chieftain**: [Silver Club](db:items/item-silver-club), for **Camilla**.
- **The leader:** [Pursuer](db:items/item-pursuer), for **Takumi** once he has rank S. It comes with the victory.

**The reward for staying unseen**, at the end of the battle: [Boots](db:items/item-boots) for **Ryoma**, a [Master Seal](db:items/item-master-seal) for **Rinkah**, who rides behind Takumi at the end, and **10,000 gold**.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Small chest room in the middle**, open at the bottom: [Silence](db:items/item-silence), for **Elise**. Fetch it before you attack the leader.
- **Top left room**, two chests: [Surefire Yumi](db:items/item-surefire-yumi), for **Takumi**, and [Spy's Shuriken](db:items/item-spys-shuriken), for **Kaze**.
- **Right wall of the upper hall**, behind a low wall: [Speedwing](db:items/item-speedwing), for **Ryoma**.
- **The leader:** [Pursuer](db:items/item-pursuer), for **Takumi** once he has rank S. It comes with the victory.

**The reward for staying unseen**, at the end of the battle: [Boots](db:items/item-boots) for **Ryoma**, an [Arms Scroll](db:items/item-arms-scroll) for whoever lacks a weapon rank, and **10,000 gold**.

**You were seen?** Three enemies behind the **left** door of the small room at the top carry the same three things. But that door leaves everyone near it with 1 HP and six strong enemies behind it. A reset is safer.
:::

Done when: all four chests are open.
:::::

:::::step{#113-revelation-chapter-24-clear at="The leader's room, top right" kind=boss priority=required est=35m learn="hb:05-lunatic#dangerous-skills,hb:05-lunatic#luring" risk="The room has one entrance, one tile wide, with an Oni Chieftain right behind it."}
### Bring the army up and defeat the leader
**Goal:** defeat the leader in the **top right corner**. You lose if Corrin falls. There is no turn limit, so [open the chests](step:113-revelation-chapter-24-items) first.

- The army needs about ten turns from the start corner through the three open doors. Start as soon as the third one is open.
- **Leave all other doors alone.**
- Heal everyone to full in the hall before the first fight.

::::threats
:::variant{when="!mod:abyssal-bloodline"}
- **After the third door** a Merchant and a Master of Arms appear in the leader's room at the end of the turn. They hunt you. More don't come, unless you were seen.
:::
:::variant{when="mod:abyssal-bloodline"}
- **After the third door** nobody new comes, unless you were seen.
:::
- **The others in the room hold** their places until somebody ends a turn in their reach.
- **If you were seen:** seven or eight promoted enemies for each room you've opened so far, from its left and right edges. In the first room they also come from the bottom, and **the left edge is where your army stands**. More follow when you go deep into a room. Nobody can block them.
:::variant{when="!mod:abyssal-bloodline"}
- **Guards:** two Master Ninjas (30 Speed), an Oni Chieftain (32 Strength, 31 Defence, 18 Resistance), a Great Master.
- **Mikoto**, the leader: 46 HP, 23 Strength, 20 Speed, 22 Defence, 26 Resistance, with a bow. She heals a third of her health each turn. **Magic damage comes back** at whoever deals it.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Guards:** two Master Ninjas (35 Speed), an Oni Chieftain (34 Strength, 34 Defence, 20 Resistance), a Great Master who **returns magic damage**, and **two dragons** right beside the leader (50 HP, 30 Strength, 31 Defence, 23 Resistance). The dragons never move and heal everyone near them.
- **Mikoto**, the leader, never moves: 55 HP, 29 Strength, 32 Speed, 24 Defence, 28 Resistance. She takes only **half** damage, heals a third of her health each turn, and shoots up to **four tiles**, also at the next one. From up to ten tiles away she can stop your magic.
:::
::::

::::plan
1. **The turn after the door:** Xander + Kaze have met the Oni Chieftain. Strike back or step out of the small room, down into the hall. Xander heals with a Vulnerary.
:::variant{when="!mod:abyssal-bloodline"}
2. **The two hunters** come after him. Beat them in the hall, or lead them down to meet the army.
:::
:::variant{when="mod:abyssal-bloodline"}
2. **Nobody follows him** out of the room. He waits in the hall for the army.
:::
3. Send Kaze round the chests with Xander while the army walks up. Kill the four or five weak guards on the way.
4. **Everyone here and healed?** Xander + Effie step to the open door, to the edge of the reach. The Oni Chieftain comes first: Leo and Corrin burn him.
5. **Then the Ninjas and the Great Master**, one or two at a time. Step back, kill, heal, repeat. Ryoma and Camilla do it.
:::variant{when="!mod:abyssal-bloodline"}
6. **Mikoto:** go in with **Ryoma, Camilla + Keaton** and Kaze. All in one turn, with Azura's song. **No magic from Leo or Corrin.** Elise's Enfeeble first makes it easier.
:::
:::variant{when="mod:abyssal-bloodline"}
6. **The dragon to the left of Mikoto** first. Leo and Corrin with magic from two tiles, Ryoma with a [Wyrmslayer](db:items/item-wyrmslayer). Only strong, healed units stand within four tiles of her.
7. **Mikoto:** Ryoma, Camilla, Takumi, Corrin and Azura's song. She heals about 16 HP a turn, so save your best blows for **one** turn.
:::
**You were seen?** In the first room: reset. Later: pull both groups together with a wall behind them, Xander and Ryoma in front, and beat the wave before you open another door.
::::

Done when: the leader is beaten and nobody fell. If you stayed unseen, the reward is in the convoy. Save in slot 1.
:::::
