---
id: 068-paralogue-22
title: "Paralogue 22: Nina"
spoilerTitle: "Paralogue 22"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

A thief robs a guarded mansion while you stand in its south hall. She is Niles's daughter, and you have to beat her before she gets out.

::area[Paralogue 22, preparations]{ends="the battle starts"}

::::step{#068-paralogue-22-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Nina inherits is fixed when the map starts"}
### Check the marriage and what Nina inherits
The map is on the world map once **Niles** is at **S**.

1. Watch every waiting support talk. Niles's list must show **S**.
:::variant{when="pass:conquest"}
2. **Mozu** is the mother. Put **Aptitude** in her **slot 5**.
:::
:::variant{when="pass:revelation"}
2. **Setsuna** is the mother. Put **Quick Draw** in her **slot 5**.
:::
3. **Niles:** Nina already knows Locktouch and Movement +1. If he has another skill, put it in slot 5. **Locktouch** must stay in one of his slots: he opens the doors.
4. Save in slot 1, then open the map.

**Twelve units.** Corrin and Niles must come. Front unit first:

:::variant{when="pass:conquest"}
- Niles + Mozu, Benny + Beruka, Camilla + Keaton, Leo + Charlotte, Corrin, Selena, Azura, Elise.
- Closest to their deadline: **Benny + Beruka**. They need S before Paralogue 17, so give them six fights here.
:::
:::variant{when="pass:revelation"}
- Niles + Setsuna, Benny + Selena, Xander + Effie, Ryoma + Kagero, Corrin + Jakob, Azura, Elise.
- Closest to their deadline: **Benny + Selena**. They need S before Paralogue 17, so give them six fights here.
- **Odin + Nyx** have missed two of their five maps? Bring them now for Kagero and Elise, and again in Paralogue 17. Jakob then heals alone, and Ryoma and Kagero catch up in a later map.
- **The map isn't open** because Niles has no S yet? Play Paralogue 18 first. Take Niles + Setsuna and Benny + Selena there in place of Ryoma + Kagero, Takumi and Elise, then come back.
:::

Put Niles, Azura and the sturdiest units on the **upper** starting tiles. **Benny** goes straight below the main door: as a General he just reaches it on turn 1.

Done when: Niles shows S, the skill is in slot 5 and the game is saved.
::::

::area[Paralogue 22, the battle]{ends="the last enemy falls or leaves"}

:::::step{#068-paralogue-22-nina at="Turns 1 to 8" kind=recruit priority=required est=12m missable="If she reaches the exit in the far west, the battle is lost" risk="She needs about eight or nine turns from her start to the exit"}
### Beat Nina before she escapes
[Nina](db:units/unit-nina) starts as an **enemy** in the hall north of you. She takes the treasure in the **north** and leaves by the **west edge**, a third of the way down. Beating her does her no harm: she joins when the battle is won.

She has about 24 HP and little Defence. Swords, axes and lances work best. She has far more Resistance.

::::plan
1. **Her way:** through the door in the middle of the hall's north wall to the chest, about turn 2. Back into the hall, left along its top, and out by the door in the **northwest corner**. Then around the small rooms there and down the far-left corridor.
2. Fight the hall group at your own door first, as in the [battle plan](step:068-paralogue-22-clear). Don't run after her on turn 1.
3. **As soon as the hall is thin,** about turn 3 or 4, send your fastest strong pair up its left side and through the northwest door. She has already opened it.
:::variant{when="pass:conquest"}
   - **Camilla + Keaton**.
:::
:::variant{when="pass:revelation"}
   - **Xander + Effie**.
:::
4. Just behind that door, on the **left**, is a **cracked wall**. Break it: attack it like an enemy. She walks around, you go straight through, and that saves six tiles.
5. Hit her in the small rooms or in the corridor. If the first attack doesn't finish her, a second unit behind yours should.
6. **Still short of her?** Get in front instead: a unit standing in the way makes her turn round.
::::

Done when: Nina is beaten.
:::::

:::::step{#068-paralogue-22-items at="Turns 2 to 10" kind=collect priority=recommended est=8m missable="Each thief who gets out takes one item along. A chest still closed when the battle ends is lost" ifSkipped="A bow against armour, a Goddess Icon, a spare class change and 3,000 gold less"}
### Take back the four treasures
Four thieves go for four chests. Beat the one who carries an item, and it's yours. If a chest is still closed when you pass, **Niles** opens it.

- **North:** [Goddess Icon](db:items/item-goddess-icon). Nina takes it.
- **Northwest:** [Shining Bow](db:items/item-shining-bow). Its thief leaves by the west edge, like Nina.
- **Northeast:** [Partner Seal](db:items/item-partner-seal).
- **Southeast room:** **3,000 gold**. The last two thieves leave by the **east edge**, just right of your starting hall.
- The Knight in the hall's upper left corner drops a [Door Key](db:items/item-door-key). You don't need it with Niles.

:::variant{when="pass:conquest"}
The bow is for **Niles**, the Goddess Icon for **Corrin**.
:::
:::variant{when="pass:revelation"}
The bow is for **Niles**, the Goddess Icon for whoever needs it.
:::

::::plan
**The west:** the pair that hunts Nina catches that thief too. He passes the same corridor.

**The east:** from the hall send a second pair to the right. The cracked wall on the hall's **right side**, near the top, opens a short way into the eastern corridor. Go down it to the junction right of your starting hall. **Both eastern thieves** cross there on their way out, at about turn 9.

**When the last of the four is gone,** beaten or escaped, all other enemies stop fighting and leave. Closed chests come before the last thief.
::::

Done when: the thieves are beaten or gone, and the items you got are in the convoy.
:::::

:::::step{#068-paralogue-22-clear at="The whole map" kind=boss priority=required est=33m learn="hb:05-lunatic#dangerous-skills,hb:05-lunatic#reinforcements-and-blocking" risk="Opening the main door or breaking the wall beside it can bring the whole hall down on you at once"}
### Clear Paralogue 22
**Goal:** defeat every enemy. You **lose** if Nina gets out, or if Corrin falls. You start in the closed **south hall**. Map facts: [Paralogue 22](db:maps/map-paralogue-22).

- **Main door:** in the middle of your north wall, three tiles wide. The great hall lies behind it.
- **Cracked wall** at the upper right corner of your room. It leads into the same hall.
- **Small door** at the lower left. Behind it lie the southwest rooms, a long way round to the west side.
- **Niles** opens a door from the next tile. Anyone can break a cracked wall by attacking it.

::::threats
- **The great hall:** three Knights, four Mercenaries and five Outlaws, then three more Knights and two Fighters along its top and sides. One Mercenary has a **Wyrmslayer**: deadly to Corrin and wyverns.
- **Shining Bows** in the hands of some Outlaws do **magic** damage at one or two tiles. Knights hate that.
- **Counter:** the two Fighters near the hall's upper corners return melee damage in full.
- **The southwest rooms:** four Knights and three Fighters. They hunt you from **turn 6**.
- **The corridors:** two Knights, two Dark Mages and an Outlaw in the west, three Dark Mages, two Knights and three Outlaws in the east.
- **Arrivals** at the end of the enemy's turn: **turn 5** on the stairs in the west and east corridors, four enemies on each side, in pairs. **Turn 7** two Fighters on the stairs in the northwest corner. None come if the thieves are already gone.
:::variant{when="pass:conquest"}
- The Fighters have about 19 Strength, the Knights 18 or more Defence.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now. The Fighters have 21 Strength, the Knights 20 Defence, and their captain is a General with 25.
:::
:::variant{when="mod:abyssal-bloodline"}
- A Knight in the southwest makes everyone near him hit softer, you as well as his friends. Kill him from two tiles away.
:::
::::

::::plan
1. **Turn 1:** Niles opens the **main door**. Azura sings for him, and he steps back.
2. Three sturdy pairs stand side by side **on your side of the door**, right below it. The passage is three tiles wide there, so nobody gets past. If one of them is still a Knight and too slow, let someone else hold that tile for a turn.
:::variant{when="pass:conquest"}
   - Benny in the middle, Camilla and Leo beside him. Leo takes the side where the Outlaws come.
:::
:::variant{when="pass:revelation"}
   - Benny in the middle, Xander and Ryoma beside him.
:::
3. **Leave the cracked wall alone** until the hall is thin. It would open your side.
4. **Turns 2 to 4:** the hall comes to you. Kill the Mercenary with the Wyrmslayer and the bows first. Healers and Azura stand two rows back.
5. Knights with **Wary Fighter** never strike twice, and neither do you. Magic is best. Hit the Fighters with **Counter** from two tiles away.
6. **From turn 3 or 4:** one pair goes after [Nina](step:068-paralogue-22-nina), one goes [east](step:068-paralogue-22-items). The rest follow into the hall together.
7. **Leave the small door shut.** The southwest group then has a long way to you. When it comes, meet it at a doorway.
8. A unit standing on a corridor's **stairs** at the end of turn 5 or 7 stops the arrivals there. Do it only if you're there anyway.

**In trouble?** Go back to your starting hall and hold the door. Once Nina and the other three are gone, the rest leave.
::::

Done when: the battle is won, Nina is in the army and nobody fell. Save in slot 1.
:::::
