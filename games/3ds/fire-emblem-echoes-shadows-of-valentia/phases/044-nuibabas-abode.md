---
id: 044-nuibabas-abode
title: "Nuibaba's Abode"
spoilerTitle: "Nuibaba's Abode"
summary: "A curse with a long reach, and a prisoner to free before you go to the plains."
est: 90m
deathRisk: high
---

The manor on the hill sends out the Witches you have met on the road. Its owner can bring anyone down to 1 HP from seven tiles away. Who stands in her reach, and when, decides the battle.

::area[The battle]{ends="the manor is empty"}

:::::step{#044-nuibabas-abode-win-against-nuibaba at="The southern edge, then the manor on the hill" kind=boss priority=required est=70m learn="hb:07-arts-and-magic#healing-spells,hb:04-zero-loss#witches-and-summoners" risk="Whoever is hit by Nuibaba's spell has 1 HP left. Any second hit in the same turn kills"}
### Win against Nuibaba
**Goal:** defeat every enemy. You lose if Alm falls. Up to fourteen units.

- **The map:** you start at the **southern edge**. The manor stands on a hill in the middle. **Wide stairs** lead up on its south side, a narrow door is in the north. Rock surrounds it, which only people on foot can climb. Lanes run up both sides.
- **Who:** Alm as a Hero, Gray as a Dread Fighter, Silque with [Warp](db:magic/spell-warp), Faye with [Physic](db:magic/spell-physic) and [Rescue](db:magic/spell-rescue), Lukas, Python, Tobin, Delthea, Mathilda, Clair.
:::variant{when="!mod:lunatic"}
- **Gear:** [Hexlock Shield](db:items/item-hexlock-shield) on **Gray**, [Blessed Shield](db:items/item-blessed-shield) on **Lukas**.
- **Drops:** [Mage Ring](db:items/item-mage-ring) from Nuibaba, a Gold Mark from the Cantor.
:::
:::variant{when="mod:lunatic"}
- Bring **Forsyth** as a Baron too.
- **Gear:** the **Angel Ring** from Forest Crossroads on **Gray**: it heals, and its Luck lowers the chance of a critical hit. The Rhomphaia +3 on **Forsyth** for the first turn, then on Mathilda.
- **Drops:** [Mage Ring](db:items/item-mage-ring) from Nuibaba, **Gold Purse** from the Cantor (5 gold), [Mercurius](db:items/item-mercurius) from a Dread Fighter, [Angel Ring](db:items/item-angel-ring) from an Arcanist, [Longbow](db:items/item-longbow) from the Bow Knight in the manor.
:::

Map facts: [Nuibaba's Abode](db:maps/map-nuibabas-abode). Save in slot 1.

::::threats
- **Nuibaba's Medusa** reaches **1 to 7 tiles** and leaves its target on **1 HP**. It only kills somebody who already has 1 HP. **Dread Fighters lose just half.**
- She stands on a tile that heals her every turn.
:::variant{when="!mod:lunatic"}
- **She never leaves that tile,** so seven tiles is all she reaches.
:::
:::variant{when="mod:lunatic"}
- She can walk **four tiles** before she casts, so she reaches up to **eleven**. Trust the reach the game marks. Afterwards she walks back to a healing tile.
:::
- **The Cantor** calls **Gargoyles** from turn 1. They fly down to you.
- **Three Dread Fighters, four Arcanists and a Bow Knight** wait in the manor. They come when you are in reach, or after about ten turns. The Arcanists heal her.
:::variant{when="!mod:lunatic"}
- Nuibaba has 44 HP, 12 Defence and 14 Resistance. Her spell is heavy: anyone with more than 5 attack speed hits her **twice**. The Hexlock Shield also halves her spell.
- The Bow Knight does 20, five tiles far. The Dread Fighters do 21.
- Gargoyles leave the manor for certain.
:::
:::variant{when="mod:lunatic"}
- **A second Bow Knight stands in the southeast,** outside the manor. He hunts you from turn 1, shoots **seven** tiles far and does **48 minus Defence**.
- Nuibaba has 52 HP, 22 Defence and **40 Resistance**. With 26 attack speed she casts twice at everyone slower, and the second cast **kills**. While she can cast, most attacks miss her. A round against a slower unit costs her 14 HP on your turn and 14 on hers.
- The Dread Fighters carry **Mercurius**: 50 minus Defence, with many criticals.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turns 1 to 4: stay at the southern edge.** Lukas blocks the stair from the start area. Python and Tobin shoot the Gargoyles: bows do triple damage.
2. **Move up as one block** in a side lane, and stop **outside seven tiles** of the manor's centre.
3. **Gray goes first** with the Hexlock Shield. He draws out the Bow Knight and the western Dread Fighter. The others kill them. Heal Gray every turn.
4. **The strike, in one turn:** Silque warps **Delthea** next to Nuibaba. Two casts of Aura do about 34. Then **Alm**: the Royal Sword does about 10 twice, [Double Lion](db:arts/art-double-lion) more. Keep a third attacker ready.
5. **One unit is enough** if it hits twice with 34 Attack in all, or 36 with magic.
6. Faye **rescues** whoever ended with 1 HP. Nobody with 1 HP stays in anyone's reach.
7. The Cantor dies in the same turn or the next, then the rest.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1: the southeastern Bow Knight.** [Knightkneeler](db:arts/art-knightkneeler) with the Rhomphaia +3 and 24 Attack does 45 of his 52 HP, with 31 Attack it kills at once. If nobody has 31, Forsyth goes first, because bows do only half to a **Baron**. **This can kill him:** the archer answers twice for half of 48 minus Defence, and every second shot is critical, for triple damage. He survives one critical if four times one shot is less than his HP: about 26 Defence with 45 HP. Did he fall? Soft reset, only a turn is lost. Then Mathilda takes the lance and kills. Everyone else stays more than 15 tiles away or behind Forsyth.
2. **Turns 2 to 6: stay at the southern edge** and shoot Gargoyles. Lukas blocks the stair.
3. **First the Dread Fighters.** They reach eight tiles, she up to eleven. **Use no bait:** 50 minus Defence, twice, with one blow in three critical, kills even Lukas about every second time. Python goes inside the reach of **one** of them and **outside hers**, and holds him with [Encloser](db:arts/art-encloser) from five or six tiles. Faye waits outside every reach: if the arrow misses, she pulls Python back with Rescue, and you try again next turn. Is the Dread Fighter held? Then the others wound him from two tiles or more. [Dragonhaze](db:arts/art-dragonhaze) strikes last, only when it **kills**: 26 with 24 Attack and 20 Speed. He answers twice, and he heals 5 HP a turn. **Not finished by turn 9?** Retreat before all of them come. The dead stay dead.
4. **Then Gray alone goes into Nuibaba's reach,** at full HP. Her spell halves his HP, as long as no other enemy reaches him too. Physic fills him up **every turn**. The Arcanists die next, so that nobody heals her.
5. **Now wear her out.** Each cast costs her **7 HP**, and she gets about 10 back per turn. When Gray attacks her she casts back, twice if he's slower. In her own turn she casts again. Heal him in between. That is about three rounds. At **7 HP or less she can't cast**, but she heals above that again on her next turn.
6. **Then finish her at once.** Without her spell she is easier to hit. Alm with 30 Attack in all does 8, Clair and Python follow.
7. **Others may only help** at full HP **and** with more than 25 attack speed, after the forecast shows she strikes once. Rescue them in the same turn.
8. The Cantor dies as soon as Clair or a bow reaches him safely.
:::
::::

**Fallback:** go back to the southern edge. From turn 3 you can **Retreat**, and dead enemies stay dead.
:::variant{when="mod:lunatic"}
**It doesn't work?** Return to [Lords of the Grave](step:043-levels-3-level-alms-army). A second Dread Fighter helps most, for example Tobin or Kliff. Three hits with 40 Attack each, weapon included, also bring her down.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 16 turns. Add this battle's turns to your count.
:::

Done when: every enemy is beaten and the Mage Ring is yours. Save in slot 1.
:::::

::area[Inside the manor]{ends="Alm leaves for the plains"}

:::step{#044-nuibabas-abode-ask-tatiana-to-join at="Inside, the first cell" kind=recruit priority=required est=5m missable="She must be free before Alm fights at Rigel Plains. Otherwise another ally there is lost for good"}
### Ask Tatiana to join
1. Go in and walk through the hall to the **first cell**.
2. Talk to [Tatiana](db:units/unit-tatiana) and say **yes**. She is a Saint already and heals from afar with [Physic](db:magic/spell-physic).
3. Read her base conversation.

Done when: Tatiana is in Alm's army.
:::

::::step{#044-nuibabas-abode-collect-the-abode at="Inside, the hall and both cells" kind=collect priority=required est=15m learn="hb:11-alm-team#equip-and-keep-act-by-act" ifSkipped="Alm misses a strong food, and a quest in Forest Village can't be finished"}
### Empty the manor
1. **Hall:** [Medicinal Syrup](db:items/item-medicinal-syrup) and [Nethergranate](db:items/item-nethergranate). **Alm eats the Nethergranate. Keep the syrup.**
2. **First cell:** [Blue Cheese](db:items/item-blue-cheese) and Water. The cheese is food for whoever is tired.
3. **Second cell:** [Dubious Mask](db:items/item-dubious-mask). If you read the note in Sylvan Shrine, a **Village Merchant** sits here. Talk to him and set him free. His wife waits in Forest Village.
4. **Three peddlers** stand in the same cell. **Give them nothing yet.** Their turn comes [later](step:046-parcels-send-every-parcel).
5. The **Mage Ring** goes to **Delthea**. Her spells now reach two tiles further.
:::variant{when="mod:lunatic"}
6. **Gray** takes the **Mercurius**. The five gold pay for lances later. Don't spend them on anything else.
:::

Done when: both cells and the hall are empty, the merchant is free and the peddlers still have nothing. Save in slot 1.
::::
