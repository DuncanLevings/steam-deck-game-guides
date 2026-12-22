---
id: 02-redux-changes
title: "What Redux changes"
summary: "Everything the Redux patch adds, changes or removes compared with the original game (mods.md)."
when: mod:redux
---

**A Link to the Past Redux** is a fan patch for the US cartridge. It keeps the same world, dungeons, items, story and 100% checklist, and changes how the game handles: easier item switching, a rebuilt item menu, a few rule tweaks, a handful of rebuilt rooms, a new script and many bug fixes. It has **no difficulty setting** and nothing in it makes the game harder. The guide uses the main Redux patch from the build named in [Links](hb:01-links) with **no optional patches**.

Everything below is compared with the original game. Each change says what it means for you; the full explanation of each system is in the topic linked.

## Controls and menus

- **L and R switch items.** During play, **R** puts your next item on **Y** and **L** the previous one, skipping empty slots and stepping through each bottle. One press, one step. In the original you must open the item menu every time. See [Items](hb:06-items#selecting-and-using-items).
- **A new item menu.** Every item has its own slot, and so does each of the four bottles. In the original, the four bottles share one slot. The menu also shows a play-time clock.
- **The Shovel stays.** In the original, the Shovel disappears when you dig up the flute, because they share a slot. Here it stays as its own item, and you can dig anywhere outdoors for small finds (below).
- **Sword swings follow the D-pad.** You can change direction mid-swing. Once you start charging a spin, the direction locks as usual. See [Combat](hb:03-combat#your-sword).
- **Dashing can turn.** With the Pegasus Boots you can steer during a dash, and the dash carries on across the edge of the screen. In the original a dash runs dead straight and stops at the edge.
- **Cancel the bird.** On the bird's map you can press **B** to back out without travelling.
- **Skip the title screen** with a button press.

## Items, capacities and healing

- **Bigger bomb and arrow limits.** The bomb limit starts at **20** (original: 10) and the Pond of Happiness raises it to **60** (original: 50). Arrows still start at 30 but go to **99** (original: 70), in steps of 10. There are still seven upgrades each at 100 rupees, so the pond costs the same 1,400 rupees. See [Equipment and upgrades](hb:07-equipment-and-upgrades#bomb-and-arrow-capacity).
- **Fairies heal 8 hearts** (original: 7), both loose and as the bottled spare life. See [Health and healing](hb:04-health-and-healing#fairies).
- **Sword beams are stronger.** The beam does Master Sword damage (4) with any sword that fires it, instead of always Fighter's Sword damage (2). It still needs full hearts. See [Combat](hb:03-combat#spin-attack-and-sword-beam).
- **The sword breaks pots and picks things up.** A swing smashes pots (in the original you must lift and throw them), and hitting a dropped heart, rupee or jar with the blade collects it.
- **Digging with the Shovel** anywhere outdoors turns up small things now and then: a heart, a small magic jar, or a 1- or 5-rupee coin. Nothing permanent is buried, so it changes nothing for 100%.
- **Mail order is fixed.** The first mail chest you open gives the Blue Mail and the second the Red Mail, whichever order you take them in. The route takes the Ice Palace one first anyway.
- **:spoiler[Mothula]** can be hurt by the fourth sword's slash and the third sword's spin. In the original, a bug makes it immune to them.
- **:spoiler[Kholdstare's]** icy shell fades gradually as it melts. Graphics only.
- **Half magic** turns the magic meter blue once you have it. See [Magic](hb:05-magic#half-magic).

Prices, Heart Containers, Pieces of Heart, chest contents, keys, enemy health and enemy damage are all unchanged.

## Overworld and dungeon changes

- **A shortcut to Kakariko.** A new liftable rock south-west of Hyrule Castle (Power Glove in the Light World, Titan's Mitt at the same spot in the Dark World) opens a faster way west. Nothing is behind it that you can't reach otherwise.
- **The bird's first landing point** on Death Mountain is moved slightly, and the map marker with it.
- **Two Death Mountain caves are swapped** so that each entrance leads to the cave that matches it on the map.
- **The Sanctuary** has one extra doorway restored.
- **Skull Woods**: one room has skull statues instead of small blocks.
- **The Ice Palace** has a reworked section in two rooms, with three pushable blocks and a lever that reopens a door. One room has two fewer pots with hearts, and one gains a heart under a pot. Keys and treasure are where they always were.
- **:spoiler[Ganon's Tower]**: :spoiler[in one room a Cannonball Soldier replaces a red spear soldier, and it now drops that room's small key.]
- **Zora's Domain** has a restored sign. **The Eastern Palace** has new decorations. Neither changes anything.

## Text and presentation

- **A new English script.** All dialogue, the item menu and the credits are rewritten. Some names change:
  - the flute is the **Ocarina**,
  - the Good Bee is the **Golden Bee**,
  - Faerie becomes **Fairy**, Medicine becomes **Potion**, the Pegasus Shoes are the **Pegasus Boots**, and the Wise Men are the **Sages**.
- **Two pendants swap names**: the blue pendant is the Pendant of **Wisdom** and the red one the Pendant of **Power**.
- **New colours**: Link's hair and cap, a red-robed wizard, a red-clad king, visible gloves, and a redrawn uncle.
- **Gentler flashes**: lightning, the title screen and one late-game seal flash less harshly.
- **Less slowdown** in busy scenes, because the patch runs the game faster.
- **Optional enhanced music** if you add separate audio files. This guide doesn't use them; without them the normal music plays.
- **Boss icons** return to the dungeon map once you have the compass.

## Fixes

Bugs in the original that this patch fixes, and what each means for you:

- **Pond overflow.** In the original, throwing rupees into the pond when both limits are already full is reported to wipe Pieces of Heart. Fixed here, but the route still never throws rupees once both are full.
- **The Magic Cape can't grab.** In the original, grabbing and pulling things while wearing the Cape upsets its magic drain. Here you simply can't grab or pull with the Cape on.
- **The death counter** no longer goes up when you choose Save and Quit.
- **Swamp Palace**: one water gate floods only its corridor, as intended.
- **A crash** when leaving a room by a trapdoor with the Cane of Somaria is fixed.
- **Small fixes** to sounds, colours (gloves, shield, bunny), the third pendant's drop position and menu flicker.

Saving, where you restart and the Dark World restart point all work exactly as in the original.

## Optional patches

The Redux project also ships optional add-on patches. **This guide uses none of them**, and some would change it:

- **Start at Full Hearts** and **Pikit Cannot Steal Shields** make the game easier. Leave them off.
- **Original Bomb-Arrow Amounts** and **Max Bomb-Arrow Amounts** change the limits in [Bomb and arrow capacity](hb:07-equipment-and-upgrades#bomb-and-arrow-capacity), so the numbers there would be wrong.
- **Mirror Works in Both Worlds**, **Move Blocks Indefinitely**, **Static Tunic Order**, the two dash options and **Remove HUD Timer** change how things work from what the steps describe.
- The rest are graphics and audio options.

Never apply the **Retranslation** patch on top of Redux, or an **Original HUD** patch on top of either: each is a separate whole-game patch, and stacking them breaks the game's graphics.

## Common mistakes

- **Following a description of the original game.** Pieces of Heart, chests and prices are the same, but the item menu, the bomb and arrow numbers, the Ice Palace rooms and the names in dialogue are not. This guide's Redux notes cover them.
- **Opening the menu for every item swap.** **L** and **R** are much faster, and the game doesn't stop while you use them, so cycle when you're out of danger.
- **Looking for the "Good Bee" or "Flute" by those names.** The menu calls them the Golden Bee and the Ocarina.
- **Adding optional patches part-way through.** They change numbers and behaviour the guide relies on, so the steps stop matching your game.
