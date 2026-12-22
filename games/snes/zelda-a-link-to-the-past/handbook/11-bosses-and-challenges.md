---
id: 11-bosses-and-challenges
title: "Bosses and challenges"
summary: "How boss fights work, the challenge and no-damage achievements, and the save-before-the-boss retry routine (DA-041, MI-014)."
---

## How boss fights work

Every dungeon ends in a boss room. Bosses don't scale or level up: each has a fixed amount of health and a fixed set of attacks, so once you've learned a boss's pattern, it plays out the same way every time.

**What you win.** Every dungeon boss drops a **Heart Container** (a whole extra heart) and its dungeon's prize: a **pendant** for the first three, a **crystal** for the seven in the second half. Pick up both before you leave. :spoiler[The castle tower wizard, his second fight and the final boss] give no Heart Container.

**A boss fights only once per file.** Once beaten it never comes back, and neither does anything you could only earn during that fight. That's why every boss step tells you to save first.

**How much your sword does.** Against an ordinary enemy, a slash does 2 with the Fighter's Sword, 4 with the Master Sword, 8 with the Tempered and 16 with the Golden. A spin attack hits one sword tier higher (so a Fighter's spin hits like a Master slash). Some bosses break these rules:

- Several bosses in the second half can't be hurt by the Fighter's Sword at all.
- :spoiler[The wizard] can't be hurt by any weapon. You beat him by hitting his own magic back at him.
- :spoiler[The final boss can only be finished with the Silver Arrows.]

Sword hits each boss takes, from the game's data. The first three are fought with the Fighter's Sword, the rest with the Master Sword. Hits are slash / spin:

| Boss of | Health | Hits |
|---|---|---|
| Eastern Palace, each of the knights | 48 | 12 / 24 (by the data, the spin does *less* here) |
| Desert Palace, each of the three | 16 | 8 / 8 |
| Tower of Hera | 12 | 6 / 6 |
| :spoiler[Palace of Darkness], once its armour is broken | 31 or less | up to 8 / 4 |
| :spoiler[Swamp Palace], the core | 32 | 8 / 4 |
| :spoiler[Skull Woods] | 32 | 8 / 4 |
| :spoiler[Ice Palace] | 64 | 16 / 8 |
| :spoiler[Misery Mire], the big eye | 128 | 32 / 16 |
| :spoiler[Turtle Rock], each head | 40 | 10 / 5 |

**Full hearts pay off.** At full hearts, the Master Sword and better fire a beam with every swing. In a no-damage fight you're always at full hearts, so you always have the beam. It's weak (it hits like the Fighter's Sword) but safe, since it reaches from a distance.

**Taking a hit.** After any hit you're safe for about a second while Link flashes. Better armour reduces most hits (see [Equipment and upgrades](hb:07-equipment-and-upgrades)).

:::variant{when="mod:redux"}
The sword beam hits as hard as a Master Sword slash, whichever sword you hold.
:::

Each boss's health, what hurts it and its achievements: [Bosses](db:bosses).

## Challenge achievements

Every boss carries **two achievements**, and the route gets both on the same file:

- **A challenge**: beat the boss under a rule. Usually it's one weapon only, or a particular finishing blow. One is timed.
- **A no-damage achievement**: beat the boss without being hit even once. From the second half onwards these also ban the two items that make you untouchable, the Magic Cape and the Cane of Byrna.

The early ones show what to expect:

- Eastern Palace: the last knight standing is finished off with the boomerang only.
- Desert Palace: all damage comes from arrows.
- Tower of Hera: win within 20 seconds, using the Fighter's Sword and no hammer.
- The castle tower wizard: beaten with the Bug-Catching Net alone, swatting his magic back.

Later challenges use the two rods, the hammer, the Cane of Somaria, bombs, arrows and a bottled bee. A few also fix *when* a boss may be fought, which is why the route is out of story order (see [the 100% checklist](hb:12-checklist-and-missables#why-the-route-visits-dungeons-twice)).

**What counts as damage.** Any hit that takes hearts, including your own bombs. Drinking a potion or using a fairy doesn't break anything, but if a fairy has saved you, you've already been hit.

**Win both at once.** Plan the fight so the challenge's weapon is all you use, and stay untouched while you use it. You tick both by hand, so aim to meet both in the same kill. If you break either rule, reset and go again.

:::variant{when="mod:redux"}
:spoiler[The Skull Woods boss] takes normal damage from every sword. In the original game the Golden Sword's swings and the Tempered Sword's spin do nothing to it, which doesn't matter on this route because it's fought with the Master Sword.
:::

## Retrying a challenge

The route never uses save states or rewind. A failed challenge is undone with a reset to your last in-game save. The routine, every boss:

1. **Prepare.** Full hearts and magic, bottles filled, enough arrows and bombs, and the challenge's item on **Y**. The step lists what to bring.
2. **Save outside the boss room.** Press **Select** and choose **Save and Quit**, then load the file. You start at the dungeon's entrance (see [Dungeons](hb:10-dungeons#saving-inside-a-dungeon)); walk back to the boss. Every door you've opened is still open.
3. **Fight.**
4. **If you're hit** (hearts drop, Link flashes) **or break the rule** (a forbidden weapon touches the boss, or the time runs out): press **R3** (RetroArch's Reset Content, from [Setup](step:00-setup-reset-button)) straight away. Load your file and walk back. The boss is alive again and nothing from the failed try was kept.
5. **If you fall:** choose **Continue**, never a Save option, then reset with **R3**.
6. **When the boss falls and the fight met both rules**, pick up the Heart Container and the prize, then save.

A retry costs only the walk from the entrance, so don't hesitate to reset the moment an attempt goes wrong.

## Common mistakes

- **The wrong item on Y.** One stray sword swing or arrow can break a one-weapon challenge. Check **Y** before you open the boss door, and remember a charged spin is still the sword.
- **Using the Cape or the Cane of Byrna.** They ban the no-damage achievement from the second half on, even if they never stop a hit.
- **Saving after a failed try.** Save and Continue on the Game Over screen, or Save and Quit after a bad fight, locks in the boss's death and the missed achievements for good.
- **Fighting a boss the route says to leave.** Some must wait for a later item or for another boss to fall first. Take the treasure, then leave.
- **Not saving before the fight.** Without a save at the door, a reset sends you back much further.
