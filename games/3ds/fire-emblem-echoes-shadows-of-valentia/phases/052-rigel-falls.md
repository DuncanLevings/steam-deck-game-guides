---
id: 052-rigel-falls
title: "The tower roof and Rigel Falls"
spoilerTitle: "The tower roof and Rigel Falls"
summary: "The last stairs of Duma Tower open Alm's road north."
est: 75m
deathRisk: high
---

Celica's half of the act ends with a scene. After it the crater on Alm's road is empty, and he can walk on to the falls, where his army fights in two teams.

::area[The tower roof]{ends="Celica's army has left the map"}

:::step{#052-rigel-falls-take-the-roof-with-celica at="Duma Tower, floor 4, the last stairs" kind=story priority=required est=5m learn="hb:05-two-armies#points-of-no-return" missable="Everything open on Celica's side closes here until Act 6. The Merchant of Death closes for good" risk="Don't leave the tower to check something small. The guards of every floor come back"}
### Take the roof with Celica
1. Load **slot 1**. Celica stands on **floor 4**, before the last stairs. **Stay in the tower.**
2. Is every line of [Celica's closing list](step:048-duma-tower-check-celicas-closing-list) true? The five Steel Lances matter most.
3. Save in slot 1, then **copy it to slot 2**. Leave slot 2 alone until the Last Bastion is won.
4. Climb the **last stairs**. No battle waits there, only a long scene.
5. Celica's army is gone from the map now. That's meant to happen.

Done when: the scene is over and only Alm's army is on the map. Save in slot 1.
:::

::area[Dragon's Maw]{ends="Alm stands before Rigel Falls"}

::::step{#052-rigel-falls-walk-through-dragons-maw at="Rigelian Village, then the crater north of it" kind=story priority=required est=10m learn="hb:08-forging#what-to-forge"}
### Walk through Dragon's Maw
1. In **Rigelian Village**, open the convoy. Everything Celica sent is already in it.
:::variant{when="!mod:lunatic"}
2. **Hand out:** Silver Bow to Python if he has no better one, else to Tobin, Silver Lance to Clive, [Hexlock Shield](db:items/item-hexlock-shield) to whoever faces the mages.
:::
:::variant{when="mod:lunatic"}
2. **Hand out:** [Mage Ring](db:items/item-mage-ring) to Luthier, [Saunion](db:items/item-saunion) to a rider. Tobin takes the [Radiant Bow](db:items/item-radiant-bow) from Fear Mountain. The Ridersbane is for a third Rhomphaia, if gold is left after two at +3.
:::
3. Forge what you can pay for. The lance against riders comes first.
4. Walk **north** to **Dragon's Maw**. The dragons are gone. No battle starts.

**A pack of dragons stands there?** Then the roof scene hasn't happened. Go back and take the stairs with Celica.

Done when: Alm stands on the crater and Rigel Falls lies ahead. Save in slot 1.
::::

::area[Rigel Falls]{ends="both banks are clear"}

:::::step{#052-rigel-falls-clear-rigel-falls at="Both banks, then the fort in the northwest" kind=boss priority=required est=60m learn="hb:04-zero-loss#witches-and-summoners,hb:04-zero-loss#retreating" risk="Your army starts in two halves that can't help each other for many turns"}
### Win at Rigel Falls
**Goal:** defeat every enemy. You lose if Alm falls. Up to sixteen units in **two teams**.

- **Places 1 to 10** start in the **southwest**. **Places 11 to 16** start in the **northeast**. Change places with **Swap** before you begin.
- **The map:** east of the southwestern start is a **bridge one tile wide**. In the far west a long stair leads up to the northern bank. The enemy fort lies in the **northwest**, with one gate in its south wall.
- **Team south:** Alm, Lukas, Forsyth, Delthea, Luthier, Gray, Silque, Faye, Clive, Kliff.
- **Team north:** Mathilda, Zeke, Clair, Python, Tobin, Tatiana. Mages can't walk over the northern bridge later, so put one of them here if you have a spare.
:::variant{when="!mod:lunatic"}
- **Drops:** [Ambrosia](db:items/item-ambrosia) from **Hestia**, Silver Purse++ from **Magnus**, two Mana Herbs and a [Steel Shield](db:items/item-steel-shield) from Arcanists.
:::
:::variant{when="mod:lunatic"}
- **Drops:** [Ambrosia](db:items/item-ambrosia) from **Hestia**, [Gradivus](db:items/item-gradivus) from **Magnus**, Silver Purse++ from the Cantor, a Silver Lance from each Baron at the bridge, [Silver Shield](db:items/item-silver-shield) from the western Arcanist, [Radiant Bow](db:items/item-radiant-bow) from a Bow Knight.
:::

Map facts: [Rigel Falls](db:maps/map-rigel-falls). Save in slot 1.

::::threats
- **Riders** hunt the southern team from turn 1: two groups of Gold Knights and Bow Knights with an Arcanist each.
- **At the northern bridge** two Barons, three Arcanists and two Bow Knights wait until you are in reach. The Bow Knights ride eight tiles and shoot four, so they also reach the ground **east of the fort**. The Arcanists reach seven tiles.
- **In the fort:** **Magnus** waits, but he walks up to **four tiles** to attack. **Hestia** calls Witches and the **Cantor** calls Gargoyles until they die.
:::variant{when="!mod:lunatic"}
- Gold Knights do 20, Bow Knights 17, Barons 24 plus their Javelins, minus Defence. Hestia's Aura does 29 minus Resistance.
- **Magnus:** 52 HP, 25 Defence, 7 Resistance.
:::
:::variant{when="mod:lunatic"}
- Gold Knights do 50 minus Defence. The Bow Knights shoot **magic** four tiles far for 38 minus **Resistance**.
- **Magnus** throws Gradivus from one or two tiles: 56 minus Defence. 42 Defence, 26 Resistance.
- **Hestia:** 52 HP, 19 Defence, 40 Resistance. Weapons only.
:::
::::

::::plan
1. **South, turns 1 to 6:** Lukas stands at the **west end of the bridge**, Forsyth at the **foot of the stair**. Mages stand between them, two tiles from every enemy.
2. Riders die at these two plugs: Aura and Excalibur first, then your lances.
3. **North:** wait two turns at the start, then ride **west** in one group. Python shoots the **Cantor** over the wall from the east side.
4. **Hestia:** put one unit with full HP and good Resistance in her reach. She walks out, and the bows and lances kill her in that turn. New Witches can't act on the turn they appear.
:::variant{when="mod:lunatic"}
   Only **Gray as a Dread Fighter** at full HP should be the bait: she casts twice for 49 minus Resistance, and he takes half. It isn't quite safe: about one cast in five is critical, for triple damage, and can kill him. Outrange her with bows if you can. Start him in the north and put Clair in the south.
:::
5. **The bridge guard** is caught from both sides. Pull them one at a time: bows on the Arcanists, magic on the Barons.
6. Bring the southern team up the stair. Mages stay south, or Silque **warps** them over.
:::variant{when="!mod:lunatic"}
7. **Magnus last:** Aura does 24, Seraphim 19. He walks up to whoever is within five tiles, so finish him in one turn or leave a wall in front.
:::
:::variant{when="mod:lunatic"}
7. **Magnus last.** He attacks anyone within **six tiles**, so stay farther away until everything is ready. Python holds him with [Encloser](db:arts/art-encloser) from five or six tiles, before anything else, **every turn**. If it misses, nobody else goes near, and Faye pulls Python back with [Rescue](db:magic/spell-rescue). So wait for this until she has come over with the southern team. While Magnus is held he still reaches two tiles, so stand **three tiles** away. The tile under him heals 5 HP a turn. The Mage Ring lets Delthea cast [Ragnarok](db:magic/spell-ragnarok) from there: 18 with 24 Attack. Sagittae from Luthier does up to 9, Thunder only 1 or 2. Step back, heal, repeat. This takes several turns.
:::
::::

**Fallback:** the northern team rides back east, the southern team holds its two plugs. **Retreat** from turn 3 if one team can't hold.
:::variant{when="mod:lunatic"}
**A plug can fall in one turn.** A Gold Knight strikes twice for 50 minus Defence. Full HP and 28 Defence survive that only without a critical, about every second time. So end your turns with **nobody in the riders' marked reach** where you can. They then stop in front of you, and you strike first. Retreat as soon as a plug is under full HP and can't be healed.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 12 turns. Add this battle's turns to your count.
:::

**Afterwards** Alm eats the **Ambrosia**.

Done when: both banks are clear and nobody fell. Save in slot 1.
:::::
