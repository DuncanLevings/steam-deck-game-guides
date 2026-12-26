---
id: 027-paralogue-4
title: "Paralogue 4: Dwyer"
spoilerTitle: "Paralogue 4"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

Jakob's son is besieged at the far end of a sanctuary, with five allied Knights around him. The more of them live, the better your reward, so help has to be quick.

::area[Paralogue 4, preparations]{ends="the battle starts"}

::::step{#027-paralogue-4-marry at="My Castle, then the preparations" kind=prep priority=required est=9m learn="hb:11-children#what-a-child-inherits" missable="What the child inherits is settled before the battle. Arrange both parents' skills first"}
### Check Jakob's marriage and choose the team
The map opens when Jakob has watched an **S** talk. Watch every other waiting talk too.

:::variant{when="pass:birthright"}
1. Jakob's wife is **Rinkah**. **Not there yet?** Finish [Paralogue 2](step:026-paralogue-2-clear@birthright) with six fights as a pair first.
2. Last skill slot: **Gentilhomme** for Jakob, **Seal Resistance** for Rinkah.
3. **Team:** Jakob and Rinkah, Takumi and Oboro, Orochi and Hayato, Hana and Subaki, Hinoka and Azama, Corrin and Kaze.
4. Six fights each for Hana and Subaki, who can reach **S** here, and for Takumi and Oboro, Orochi and Hayato.
5. **Riders north:** Hinoka carries Jakob, Subaki carries Hana. Azama stays with the main group.
6. One attempt with a prisoner in the Prison.
:::
:::variant{when="pass:conquest"}
1. Jakob's wife is **Corrin**. The S talk from the last paralogue is enough.
2. Last skill slot: **Gentilhomme** for Jakob. Corrin has nothing special to hand down.
3. **Team:** Corrin and Jakob, Silas and Elise, Effie and Arthur, Odin and Azura, Niles and Mozu, and Nyx.
4. Six fights each for Odin and Azura, Niles and Mozu, Silas and Elise. Effie and Arthur can reach **S** here.
5. **Riders north:** Silas carries Jakob, Elise rides behind them.
:::
:::variant{when="pass:revelation"}
1. Jakob's wife is **Corrin**. The S talk from the last paralogue is enough.
2. Last skill slot: **Live to Serve** for Jakob if he knows it, else **Gentilhomme**. **Dragon Fang** for Corrin, from level 10.
3. **Team:** Corrin and Jakob, Kaze and Azura, Subaki and Sakura, Hana and Hayato, Gunter, Mozu and Rinkah.
4. Six fights each for Kaze and Azura and for Subaki and Sakura: both can reach **S** here. Hana and Hayato go on.
5. **Riders north:** Gunter carries Jakob, Subaki carries Sakura.
:::

Copy your save to **slot 2**. Put the riders and Jakob on the start places nearest the **stairs in the northeast** of the start yard.

Done when: Jakob is married, the skills are arranged and two riders are named.
::::

::area[Paralogue 4, the battle]{ends="the enemy leader falls"}

::::step{#027-paralogue-4-dwyer at="Turns 1 to 6" kind=recruit priority=required est=8m missable="Dwyer is lost for good if he falls. If he lives he also joins at the end" risk="Three spear carriers set out for his hall on turn 3. Their leader kills a Knight in two hits"}
### Take Jakob to Dwyer
[Dwyer](db:units/unit-dwyer) stands in the **hall in the far north**. He heals everyone who is hurt, and each heal uses up his own staves: [Mend](db:items/item-mend), [Sun Festal](db:items/item-sun-festal) and [Physic](db:items/item-physic). Reach him early and more of them are left.

:::plan
1. **The way:** out of the yard by the stairs in the northeast, north along the corridor at the **east edge** and straight on into the northeast room. Its **west side** has steps into the hall. No door is in the way.
2. **Turn 1:** both riders go up the corridor. Don't end a turn beside the **door in its west wall**: Ninjas wait behind it.
3. On **turn 4 or so** they reach the hall. Jakob separates from his rider, stands next to Dwyer and picks **Talk**.
4. Then the second rider's pair helps the two Knights in the southern doorway, and Jakob and Dwyer heal.
:::

Done when: Dwyer is blue.
::::

::::step{#027-paralogue-4-items at="At the end" kind=collect priority=recommended est=4m missable="The gift depends on how many of the five green Knights are alive when the battle ends" ifSkipped="A Talisman and a spare seal less"}
### Keep four of the five Knights alive
There are no chests. The Knights give you a present at the end:

:::variant{when="!mod:abyssal-bloodline"}
- **None or one** has fallen: [Friendship Seal](db:items/item-friendship-seal) and [Talisman](db:items/item-talisman).
:::
:::variant{when="mod:abyssal-bloodline"}
- **None or one** has fallen: [Partner Seal](db:items/item-partner-seal) and [Talisman](db:items/item-talisman).
:::
- **Two or three** have fallen: only the Talisman.
- **Four or five:** nothing.

The Talisman raises Resistance for good.
:::variant{when="pass:birthright"}
Keep it for :spoiler[Ryoma, who joins in Chapter 13].
:::
:::variant{when="pass:conquest"}
Keep it for :spoiler[Benny, who joins in Chapter 13].
:::
:::variant{when="pass:revelation"}
Keep it for :spoiler[Xander, who joins in Chapter 17].
:::

Done when: the battle ends with at least four Knights alive.
::::

:::::step{#027-paralogue-4-clear at="The whole map" kind=story priority=required est=39m learn="hb:05-lunatic#luring" risk="Ninjas open doors from behind. The Sniper hits for 22 Strength plus the bow, and arrows kill fliers"}
### Clear Paralogue 4
**Goal:** defeat the leader, an Onmyoji in the **southwest yard**. The map ends when he falls, so talk to Dwyer first. You lose if Corrin falls. You start in the **southeast yard**. Map facts: [Paralogue 4](db:maps/map-paralogue-4).

- The middle of the map is one large room. A **door in the east** joins it to your corridor. It leads north to the Knights' hall, and west and south to the leader.
:::variant{when="!mod:abyssal-bloodline"}
- A second **door in the west wall of your yard** leads straight to the leader. Leave it shut at first.
:::
:::variant{when="mod:abyssal-bloodline"}
- Your yard has no door to the leader. The way goes through the middle room.
:::
- Someone with **Locktouch** or a key opens doors. Two Ninjas and a Master Ninja on the other side can do it too.

::::threats
- **Turn 1:** two Samurai set out from the middle.
- **Behind the east door:** two **Ninjas** and a **Master Ninja** (30 HP, Resistance 20, poison). They wait until someone is in reach.
- **Turn 3, northwest:** a **Spear Master** (25 Strength) and two Spear Fighters go for the Knights.
- **Turn 5, west:** an **Oni Chieftain** (24 Defence) and two Oni Savages.
- **Turn 7, west of the middle:** a **Sniper** and two Archers.
- **Turn 9:** the leader's guards, two **Swordmasters** (they strike twice below 19 Speed) and two Diviners.
:::variant{when="!mod:abyssal-bloodline"}
- The **Master Ninja** strikes twice below 16 Speed.
- **The leader** has 32 HP, 13 Defence, 16 Resistance.
- **Arrivals:** four beside him at the end of turn 11, four in the southwest corner on turn 14, two Ninjas in the northwest on turn 17.
:::
:::variant{when="mod:abyssal-bloodline"}
- The **Master Ninja** strikes twice below 18 Speed.
- **The leader** has 34 HP, never moves, hits from two tiles away and strikes first when he is hurt.
- **Arrivals:** four near him at the end of turn 7, four in the southwest corner on turn 9, two Ninjas in the northwest on turn 11.
- **Archers** throw melee damage back.
:::
::::

::::plan
1. **Turns 1 and 2:** the riders go north. The rest walks up the stairs into the corridor and stops **south of the door**. One sturdy pair stands where the Ninjas can reach it. They open the door and come out one by one.
2. Kill the Ninjas with clubs, axes or bows. For the Master Ninja use blades, not magic.
3. **Turns 3 to 6:** go through the door into the middle room and kill the Samurai from behind while they fight at the hall.
4. **The Spear Master** reaches the hall about turn 5. Axes, clubs and bows beat him. Two or three attackers finish him in one turn. Pull the hurt Knights' neighbours aside and heal the Knights first.
5. **From turn 7** keep fliers away from the western side of the middle room. Kill the Archers with fighters on foot, two on one target.
6. Hit the **Oni Chieftain** with magic.
7. **From turn 9** the guards come to you. Meet the Swordmasters with lances, naginatas or shuriken in the middle room, not in the open yard.
8. Then walk south to the leader and kill him with blades. Finish other enemies first if you want the experience.
:::variant{when="!mod:abyssal-bloodline"}
**The short way:** open your yard's west door on turn 1 and kill the leader at once. He stands eight tiles behind it, between two Swordmasters. Only try it if a rider or flier gets there, Azura's song gives a second attack, and the forecast adds up to 32 HP with hits you can trust. The door stays shut until you have counted it.
:::

**If two Knights are down**, take the Talisman and play safely. The seal is a spare.
::::

Done when: the leader is beaten, Dwyer is yours and everyone is alive. Watch the support talks and save in slot 1.
:::::
