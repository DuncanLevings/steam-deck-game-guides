---
id: "02-basics"
title: "Basics"
summary: "Buttons on the Deck, the TV and GamePad screens, saving and where you restart, resetting safely with Cemu, and what happens when Link falls."
---

## Controls and the two screens

You play Link in real time, seen from behind, across islands scattered over one big ocean. There are no levels or experience points: Link gets stronger only through items, hearts and upgrades. The guide plays the whole file on **Hero Mode**, where enemies hit twice as hard and no hearts drop (see [Hero Mode](hb:03-hero-mode#what-changes)).

This guide names buttons the way the game does, with the **Wii U GamePad names**. Setup (phase 00) puts them on the Deck; the on-screen prompts always show the game's letters.

| Wii U button | What it does |
|---|---|
| Left stick | Move. Push a little to walk, fully to run. Running off a ledge jumps on its own; there is no jump button. |
| **A** | Action: talk, open, pick up, throw, climb, roll while running. When the sword icon flashes during a fight, A is the **parry** (see [Combat](hb:05-combat-and-enemies#targeting-and-the-parry)). |
| **B** | Draw and swing the sword. Hold, then let go, for a spin attack. |
| **X**, **Y**, **R** | Use the item set on that button. |
| **ZL** | Target the nearest enemy or person and keep the camera on it. |
| **ZR** | With the sword out, raise the shield. Without it, crouch (tilt the stick to crawl). |
| Right stick | Camera. **R3** looks around in first person. |
| D-pad Up | Take out the **Wind Waker** once you have it. It never needs a button of its own. |
| **+** | Pause. The paused screen can also set items. |
| **−** | Off-TV play. Don't press it; Setup's screen swap does the job better. |

**The two screens.** The Wii U shows the game on the TV and a second picture on the GamePad. The Deck shows the **TV picture** full screen. Press **L4** to swap to the **GamePad picture**, and L4 again to swap back. Tap the Deck's touch screen while the GamePad picture is showing to touch it. The GamePad picture holds:

- **Items**: every item you own. Drag one onto the **X**, **Y** or **R** icon to set it to that button.
- **Map**: the **Sea Chart** outside, the **Dungeon Map** inside a dungeon (see [The Sea Chart](hb:07-sea-chart-and-salvage#the-sea-chart-and-fishmen)).
- **Bottles**: messages from other players. That service closed years ago, so ignore it.
- **Save** and **Options**.

**The game keeps running while you look at the GamePad picture.** Enemies still move and attack. Swap only where Link is safe, or press **+** first to pause, then swap.

**Options** has the settings worth knowing: **targeting** as Hold (keep ZL held; the default the guide assumes) or Switch (tap to lock), camera direction, first-person invert, motion aiming, and whether the button prompts show. Setup aims through the right stick, so leave motion aiming as Setup sets it.

**Bringing up this guide.** Press **R4** (set up in Setup). Do it when Link stands somewhere safe. In Gaming Mode the guide freezes the game while it is up. In Desktop Mode the game does not pause and may still read your buttons, so press **+** to pause before you bring the guide up.

:::variant{when="mod:minimap-hd"}
**With Minimap HD on**, three D-pad directions and L3 control the on-screen map: **D-pad Left** shows or hides it, **D-pad Right** switches compact and expanded, **D-pad Down** zooms in dungeons, and aboard the boat D-pad Down and L3 cycle its sailing views and charts. D-pad Up is still the Wind Waker. Full list: [What the minimap enhancement changes](hb:04-minimap-hd#buttons).
:::

## Saving and where you restart

**Save from the GamePad picture.** Press **L4**, tap **Save**, confirm, wait for the saving message to clear, then press L4 again. You can do this almost anywhere, at any time, and the save stays on the file until you save over it. The only other place to save is the **Game Over** screen.

**Loading does not always put you where you saved:**

- **In a dungeon**, you restart at the **dungeon's entrance**.
- **On an island or at sea**, you restart in the same sea square, usually at the point where you last arrived on that island rather than the exact spot you stood.

Keys, chests and switches you've already dealt with stay done; only Link's position changes. Each step that matters tells you where you'll land.

**Two questions at every load.** After you pick a file, the game asks which controller to use: choose **Wii U GamePad**. The file screen also shows **NORMAL MODE** or **HERO MODE** for that file, and either can be picked at every load. Check that **HERO MODE** is selected each time.

**When to save:** before every boss door, before any fight or task that can go badly, after every collectible you'd hate to repeat, and before you quit or put the Deck to sleep.

## Resetting and quitting safely

The game has **no soft-reset button combination**. To go back to your last save, quit Cemu and start again:

1. **Hold L5** (a long press; Setup binds it to Cemu's quit, Ctrl+Q). Cemu closes without saving.
2. Start the game again from Steam.
3. On the title screen, choose the GamePad, pick your file, check **HERO MODE**, and load. You're back at your last save.

When to reset:

- **Link dies**, or a fight goes badly: reset and load the save the step told you to make. This is the route's rule for every death.
- **Something goes wrong that you'd rather undo**: a wasted purchase, a lost minigame attempt that cost an item, a photo window you fumbled.
- **Never while the saving message is on screen.** Wait until it has gone.

**Quitting for the day:** save, wait for the message to clear, then hold **L5**. Don't use Steam's Exit Game.

Progress lives only in the game's own saves. Cemu adds no other way to keep or undo progress. Setup's save backup is for a lost or broken file only, never to undo play.

## Game Over

Link's health is a row of **hearts** at the top left of the TV picture. You start with **3** and can reach **20** (see [Heart Pieces and Containers](hb:12-great-fairies-and-upgrades#heart-pieces-and-containers)). In Hero Mode every hit takes twice as much as normal, so hearts go fast.

When the last heart empties:

- **A fairy in a bottle** revives Link on the spot automatically and heals him. Carry one into every boss and every risky fight (see [Potions, fairies and Elixir Soup](hb:03-hero-mode#potions-fairies-and-elixir-soup)).
- **Without one, it's Game Over.** The screen first offers to **save**, then asks whether to **Continue** (you restart at a set point on that island or at the dungeon entrance) or go to the title screen.

**The route's rule: never save at Game Over.** Say No to the save, then reset (hold **L5**) and load your last save, so every retry starts from the same known spot. Saving there would lock in whatever went wrong.

**Water and drops.** Link can swim, but only while his air meter lasts; when it empties he loses some health and is put back where he entered the water. Falling into a pit or a bottomless drop also costs health and returns him to the last solid ground. In Hero Mode both cost more than you'd expect, so treat long swims and narrow ledges as risks.
