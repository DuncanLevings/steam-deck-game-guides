---
id: 045-rigel-plains
title: "Rigel Plains and Rigelian Village"
spoilerTitle: "Rigel Plains and Rigelian Village"
summary: "Part of the enemy army changes sides. Its leader must live."
est: 85m
deathRisk: high
---

With the prisoner free, half of the enemy army on the plains changes sides. The village behind it has the last smith on Alm's road.

::area[Rigel Plains]{ends="the plains are won"}

:::::step{#045-rigel-plains-win-with-zeke-alive at="The southern bank, the bridge, the fields in the north" kind=boss priority=required est=45m learn="hb:07-arts-and-magic#healing-spells" missable="Zeke is lost for good if he falls here, or if you fight here before Tatiana is free" risk="Zeke fights in the middle of the enemies from the first turn, and you don't control him"}
### Win with Zeke alive
**Check first: is Tatiana in your army?** If not, turn back to Nuibaba's Abode.

**Goal:** defeat every enemy. You lose if Alm falls. **Zeke must live too.** Up to fifteen units.

- **The map:** you start in the **south**. A river crosses the map with **one bridge** in the middle. Fliers cross anywhere, and Gold Knights wade slowly. All others need the bridge.
- **At the start of turn 1** Zeke, six Paladins and three Bow Knights in the **northeast** turn green and attack the others.
- **Who:** Mathilda with your **lance against riders**, Clive, Clair, Silque with Warp, Tatiana with Physic, Delthea with the Mage Ring, Luthier, Faye, Python, Tobin, Alm.
:::variant{when="!mod:lunatic"}
- **Drop:** a Gold Mark from **Jerome**, the leader.
:::
:::variant{when="mod:lunatic"}
- **Drops:** Silver Lance and a Gold Mark from **Jerome**, the leader. [Killer Bow](db:items/item-killer-bow) from the northern Bow Knight, a second Silver Lance from the southern Gold Knight, [Silver Shield](db:items/item-silver-shield) from the western Arcanist.
:::

Map facts: [Rigel Plains](db:maps/map-rigel-plains). Save in slot 1.

::::threats
- **Jerome** and nine others: three Paladins, two Bow Knights, two Gold Knights, two Arcanists. Nearly all go for **Zeke's men**, not for you.
:::variant{when="!mod:lunatic"}
- **Jerome:** 51 HP, 18 Defence, 7 Resistance. He does only about 7 to Zeke, who has 47 HP. Several enemies together are the danger.
:::
:::variant{when="mod:lunatic"}
- **Jerome:** 52 HP, 37 Defence, 37 Resistance, 34 Speed. He does **50 minus Defence**. Against Zeke's 37 Defence that is only 13.
- The Gold Knights hit for 45, the Bow Knights shoot five tiles far for 41, with many criticals. Your own front needs 25 Defence.
:::
::::

::::plan
1. **Turn 1:** Silque **warps Mathilda** to the east side of Zeke's men. Everyone else hurries to the bridge.
2. **Hit the riders in the back** with that lance while they are busy with the green units.
3. **Watch Zeke's HP every turn.** Under **25**, heal him with Physic. Tatiana and Faye both have it.
4. Kill the **Bow Knights** before Clair flies over the river.
:::variant{when="!mod:lunatic"}
5. **Jerome on turn 3 or 4,** in one turn: Delthea's Aura 24, Excalibur 14, Ridersbane +1 15. That is 53 against his 51 HP.
:::
:::variant{when="mod:lunatic"}
5. **Let Zeke's men fight.** They are as strong as the enemies. Take the wounded ones, and heal the green units.
6. **Jerome last.** Zeke wears him down. [Knightkneeler](db:arts/art-knightkneeler) with the Rhomphaia +3 does 31 with 20 Attack. He answers twice, so strike only when that hit kills him.
:::
::::

**Fallback:** Zeke is in trouble? Physic first, then block the way to him with Mathilda. If he falls, reset.
:::variant{when="mod:lunatic"}
**Mathilda can't take a hit there?** Then don't warp her. Hold the bridge with the best wall and let the green units do the first four turns.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 6 turns. Add this battle's turns to your count.
:::

Done when: all enemies are beaten and Zeke is alive. Save in slot 1.
:::::

::area[Rigelian Village]{ends="Alm stands in the village and the next step is Celica's"}

:::step{#045-rigel-plains-ask-zeke-to-join at="The first house" kind=recruit priority=required est=3m missable="He is only here if he lived through Rigel Plains and Tatiana was freed before it"}
### Ask Zeke to join
1. Go to the **first house** of the village and talk to [Zeke](db:units/unit-zeke). Say **yes**.
2. He is a Gold Knight with **40 HP and 20 Attack**. Give him the best lance that Mathilda doesn't use.
3. Read the new base conversations: Zeke, Tatiana, Luthier, Mathilda, Delthea.

Done when: Zeke is in Alm's army.
:::

::::step{#045-rigel-plains-collect-the-village at="Entrance, both houses, smithy and square" kind=collect priority=required est=22m learn="hb:08-forging#what-to-forge,hb:08-forging#weapons-that-change-into-others" ifSkipped="A memory prism is left behind, and your lances are too weak for the castle"}
### Collect the village and forge
1. **First house:** two Wine and Garlic. **Second house:** Water. **Entrance:** Flour.
2. **Leave the village and come back** with Zeke and Tatiana in the army. Now **Memory Prism 7** lies at the entrance.
3. **Smithy:** another Water. Then forge, in this order:
:::variant{when="!mod:lunatic"}
   - the **Ridersbane to +3**: 80 silver and 1 gold if it has two stars already. The first star costs 50 silver, the second 1 gold
   - Python's Silver Bow +1 into a [Killer Bow](db:items/item-killer-bow): 15 and 100 silver. Still a Steel Bow +1? First 100 silver for the Silver Bow
   - the Royal Sword +1: 1 gold
:::
:::variant{when="mod:lunatic"}
   - **the first [Rhomphaia](db:items/item-rhomphaia)** to +3, if it isn't yet: 50 silver, then 50 silver and 1 gold, then 100 silver and 2 gold
   - **the second one** the same way, as far as the gold goes. Still a Ridersbane? 50 silver, then 1 gold for the change
   - **Short of silver?** Sell spare Silver Lances, or play [Wretches and Riches](db:maps/map-wretches-and-riches) for about 240 a run.
   - Zeke holds one **from now on**. After 15 fights it teaches him [Knightkneeler](db:arts/art-knightkneeler), the last blow at Rigel Castle.
:::
4. The smith wants four Dragon Scales for a shield, and the scholar in the square wants a delicacy. **Accept both quests**, but don't hunt for anything.

Done when: Memory Prism 7 is yours and your best lance against riders is at +3. Save in slot 1.
::::

:::step{#045-rigel-plains-finish-the-prisoners-whereabouts at="Forest Village, the first house" kind=collect priority=required est=15m risk="Enemy groups can stand on the road south"}
### Finish The Prisoner's Whereabouts
1. Walk back south to **Forest Village**. A squad on the road? **Wait** until it stands next to you and fight it alone, or walk round it.
2. **First house:** talk to the **Merchant's Wife**. Her husband from the abode is home.
3. You get a [Mila Carving](db:items/item-mila-carving) and 200 renown.
4. Return to **Rigelian Village**. **Don't go north to Dragon's Maw yet:** Celica has to finish her tower first.
5. Save in slot 1. The next step is about [parcels for Celica](step:046-parcels-send-every-parcel).

**The wife has nothing to say?** Then the merchant is still in the cell. Go back to the abode and talk to him.

Done when: the quest is finished and Alm stands in Rigelian Village.
:::
