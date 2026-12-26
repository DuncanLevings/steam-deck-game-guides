---
id: "03-reborn-changes"
title: "What Minish Cap Reborn changes"
summary: "Everything the enhancement adds or changes, by area, with numbers."
when: mod:reborn
---

## Building and running it

**Minish Cap Reborn** (version 1.1, by Admentus) is a rebuild of the game from its reconstructed source code. It keeps the story, the map, the dungeons and every item where it was, and changes difficulty, controls, the figurine machine and a handful of side quests. Everything below is read from the patch's own source code; the patched game itself hasn't been played for this guide.

- **It is built on the European release.** The Patcher64+ Tool first converts your US cartridge file to the European one, then applies the patch. Setup does this once on a PC and checks the result; the finished file is a separate ROM with its own save (see Setup).
- **The tool's extra options stay off.** It offers extras such as a Kinstone drop boost, an earlier Music House and swapped A and B. The guide assumes none of them.
- Because the base is European, finish **Eenie's fusion in the Goron Cave in one go**, without cancelling or leaving the area: the European release had a bug there that could stall the Goron quest. The route already does it this way.

## Difficulty levels

Each file has its own level, stored in the file. On the file screen, highlight the file and press **R** for its options. Below message speed and brightness is a row of four element icons, Earth, Fire, Water and Wind from left to right; the current one blinks. Press **L** to move one step (it wraps round) until the one you want blinks, then press **A** and confirm the save. A new file is saved as soon as it is named, so you can set it before the first start. You can change it later the same way. A new townsperson in South Hyrule Field explains the levels in game.

| Level | What changes |
|---|---|
| **Earth** | The game as released. |
| **Fire** | Enemies hit **2×** as hard. Hearts no longer drop more often when you are low. |
| **Water** | Enemies hit **2×** as hard; Link's attacks do **½** damage. **No hearts or fairies drop** from enemies, grass or pots (a green Rupee appears instead). |
| **Wind** | Enemies hit **4×** as hard; Link's attacks do **¼** damage. No hearts or fairies drop. |

**This guide plays on Wind.** What it means in play:

- **Every enemy hit costs four times as much.** A quarter-heart hit becomes a full heart. Most early rooms can take a whole heart bar if you trade blows.
- **Every attack does a quarter**, swords, bombs and arrows alike (at least 1 point per hit). Bosses take about four times as many hits, so fights last longer and you dodge more often.
- **Healing comes only from what you carry or find on purpose**: bottled fairies, potions, milk and fairy fountains. Fairy fountains are not random drops, so they still work. Keep **every bottle full** before a dungeon.
- **Nayru's charm cancels Wind exactly**: the game multiplies damage by 4 first, then the charm divides by 4, so with it on, hits cost what they cost on Earth. **Din's charm** doubles your damage before the quarter is taken, so with it you do half of normal. All three charms are on offer in this version (see [Kinstones and the oracles](#kinstones-and-the-oracles)).

**About resets and Wind.** The patch has a check that wrongly treats Wind as invalid in the shared settings block at the front of the save (the file cursor, language, message speed and brightness). After a soft reset or a restart, that block can go back to its defaults, so the cursor may sit on the first file or the language may jump back. Each file's own level is stored in the file and isn't touched, so your Wind file stays on Wind, and its own options come back when you highlight it. Check the blinking Wind icon on your file each time you load.

## Buttons and the extra item slots

- **Two more item slots.** Holding **L** turns A and B into a second pair of slots: L+A and L+B. Put items there on the item screen by moving to the item and **holding Select**, then pressing A or B.
- **L+R** uses the Pegasus Boots, so they never need a slot.
- **L+Select** plays the Ocarina of Wind.
- **L** still starts a Kinstone fusion when you stand at a fuser.
- **Select** alone still asks Ezlo for a hint, but Ezlo speaks up on his own far less: most automatic hints in the dungeons and on Mt. Crenel are gone, and he no longer recaps when you load a file. The guide never relies on his hints.
- Small Keys and Kinstone pieces no longer play the pickup scene every time.

None of these chords overlap the soft reset (A + B + Select + Start) or Setup's hotkeys on L3 and R3.

## Figurines and shells

The figurine machine is far kinder (how it works: [The real odds](hb:11-figurines-and-shells#the-real-odds)).

- **The hidden minimum chance is tripled**: 45% while you own under 50 figurines, 36% under 80, 27% under 110 and 18% after that (as released: 15, 12, 9 and 6).
- **Shells cap at 9,999** instead of 999, and Stockwell's shell sale follows the new cap, so nothing is lost to overflow.

A full set drawn one shell at a time with all 136 in the pool costs about **360 shells** expected, against about 520 as released. The route's draw phases shrink to match.

## Kinstones and the oracles

- **Din, Nayru and Farore offer their fusions two story stages earlier.** Their three fusions grant the Joy Butterflies (faster arrows, swimming and digging), so the route takes them in the Lantern sweep instead of late in the game.
- **The oracle who never gets a house still offers her charm.** As released, only the two oracles you house hand out charms; here all three do. What each charm does: [Charms](hb:05-hearts-and-healing#charms).

Fusion rewards, shapes and chances are otherwise unchanged (see [Kinstones and fusions](hb:10-kinstones-and-fusions)).

## The shield trade and the library

- :spoiler[**Biggoron trades the Mirror Shield before the ending.** As released, he only accepts your Small Shield after the credits and makes you wait a long while. Here the trade opens as soon as he is awake and the wait is almost nothing. The route collects the shield right after the fusion that wakes him, instead of after the credits.]
- **The library never closes.** :spoiler[The guard who shuts it when the Four Sword is made is gone], so nothing there has a deadline (see [What changes at the Four Sword](hb:16-checklist-and-missables#what-changes-at-the-four-sword)).

## Rupee Likes and Like Likes

- **Rupee Likes** (enemies disguised as a Rupee) now always bite exactly ten times when they catch you. If you have no Rupees left, they take your Small Shield, then a quarter heart per bite. Avoid them: on Wind every bite after the shield costs a full heart.
- **Like Likes can no longer swallow the :spoiler[Mirror Shield].** They can still take the Small Shield.

## Text and names

- The script is the US wording with small changes: only a few dozen messages differ, mostly shortened hints.
- :spoiler[**The Light Arrows are called the Bow of Light**, on the item screen and when you receive them. The guide's steps say Light Arrows; it's the same item.]
- The tool can also build French, German, Spanish or Italian text; the guide assumes English.
- A few other small edits (one Goron's punching spot, a map tile that updates late in the story) change nothing on the route.

## Saves

- This version moves some save data and adds the difficulty value, so **its save is not compatible** with the game as released. Never copy a save between them.
- Setup gives it its own ROM file name, so RetroArch keeps its save separate automatically.
