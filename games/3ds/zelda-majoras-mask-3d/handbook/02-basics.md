---
id: 02-basics
title: "Basics"
summary: "Buttons, the touch screen, the screen layout on the Deck, saving at owl and quill statues, resetting safely with Azahar, and what happens when Link falls."
---

## Controls and the touch screen

You play Link in real time, seen from behind, in a 3D world. There are no levels or experience points: Link gets stronger only through items, hearts, masks and upgrades. The game has a single difficulty, so the route plays it as shipped. What makes it hard is not the enemies but the **clock**: the moon falls on Termina after three in-game days, and everything is built around replaying those three days (see [The three-day cycle](hb:04-the-three-day-cycle#what-resets-and-what-stays)).

This guide names buttons the way the game does, with the **3DS names**. Setup (phase 00) puts them on the Deck's controls. In the controller profile it uses, the 3DS **L** and **R** are on the Deck's **L2** and **R2** triggers, and **ZL** and **ZR** are on **L1** and **R1**.

| 3DS button | What it does |
|---|---|
| Circle Pad (left stick) | Move. Push a little to walk, fully to run. Running off a ledge jumps automatically; there is no jump button. |
| **A** | Action: talk, open, climb, pick up, throw, roll. While targeting, A does a jump attack. The top screen shows what A will do. |
| **B** | Swing the sword. Hold, then let go, for a spin attack (see [Combat](hb:05-combat-and-enemies#shield-and-spin-attack)). |
| **X**, **Y** | Use the item or mask on that button. |
| **L** | Target the nearest enemy or object, and centre the camera behind Link. |
| **R** | Raise the shield. |
| **START** | Open the **Bombers' Notebook** once you have it (see [The Bombers' Notebook](hb:10-bombers-notebook#events-and-schedules)). START does **not** save. |
| Right stick | Free camera (the New 3DS C-stick). |

**The ocarina's five notes** are **A**, **L**, **R**, **X** and **Y**, so every song is a pattern of those buttons (see [Songs](hb:09-songs-and-the-ocarina#every-song-and-what-it-does)).

**The touch screen** is the 3DS's lower screen. It shows your hearts, magic meter and rupees, and it holds everything the buttons don't:

:::variant{when="!mod:project-restoration"}
- **Item slots I and II**: two more item buttons, used only by tapping them.
- **The ocarina**: tap its icon to take it out.
- **View / Pictograph**: look around in first person, or take a picture once you have the Pictograph Box.
- **Items, Masks, Gear and Map** tabs. Tap a tab to open that screen.
- **Assigning**: on the Items or Masks screen, drag an item or mask onto X, Y, I or II.

You need the touch screen constantly in the normal game: the ocarina and the transformation masks recur everywhere, and slots I and II can only be tapped. On the Deck you tap the lower screen directly.
:::

:::variant{when="mod:project-restoration"}
With Project Restoration almost every routine action has a button, so the touch screen is mostly for reading hearts and the map:

| Button | What it does with the patch |
|---|---|
| **D-pad Left / Up / Down** | Put on or take off the Zora, Goron or Deku Mask. Only Zora works in water. |
| **ZR + D-pad Up** | Put on :spoiler[the Fierce Deity's Mask], once you have it. |
| **D-pad Right** or **ZR + A** | Take out the ocarina. |
| **SELECT** | Open the Items screen. |
| **START** | Open the Bombers' Notebook. |
| **ZR + START** / **ZR + SELECT** | Open Gear / the Map. |
| **ZL** | View, or the Pictograph Box. With an arrow drawn, ZL cycles normal, fire, ice and light arrows. |
| **ZR + X** / **ZR + Y** | Use item slot I / II. |

On the Items and Masks screens, highlight something and press **X**, **Y**, **ZR + X** or **ZR + Y** to put it on that slot. For ZL and ZR to work at all, set **Circle Pad Pro** to **Use** in the game's Options (Setup does this). Full list: [What Project Restoration changes](hb:03-restoration-changes#controls-and-buttons).
:::

**Options** (reached from the touch screen) has the settings worth knowing: **Motion Controls** (aiming by tilting; the route aims with the Circle Pad, so leave it off), **targeting** as hold or switch (hold is the default and the route assumes it), and **swimming** with normal or inverted up and down.

**Time stops** whenever a conversation is on screen and while any of the Items, Masks, Gear, Map or Notebook screens is open. Use them as a free pause.

**Bringing up this guide.** Press **R4** (set up in Setup). Do it when Link stands somewhere safe. In Desktop Mode the game pauses while the guide has focus; in Gaming Mode the freeze plugin pauses it.

## Screen layout and swapping

The Deck has one screen, so Setup shows both 3DS screens on it: the **top screen large**, filling most of the display, and the **lower screen small in the bottom-right corner**. The small screen has to stay visible, because your **hearts and magic are drawn there**, not on the top screen.

Press **L4** to **swap** the two screens. The lower screen then fills the display and the game shrinks to the corner. Swap whenever you assign items or masks, change gear, read the map or the notebook in detail, then swap back to play. Taps land on the lower screen in both layouts.

If the small screen is too small to read hearts on your Deck, Setup's fallback is the side-by-side layout.

## Saving at owl and quill statues

The game saves **only at statues**. Walk up to one and press **A** to save. You keep playing afterwards; the save is permanent and stays on the file until you save over it. There are **three save files**.

- **Owl statues** (10 of them, one per region and town) save, and once you have looked at one it also becomes a **Song of Soaring** warp point (see [Owl statues and Soaring](hb:09-songs-and-the-ocarina#owl-statues-and-soaring)).
- **Quill statues** (shaped like a feather) only save. Several stand inside the temples and at other risky spots.

**Loading a file puts you back at that statue, at that moment**: same day, same hour, same items. That makes a statue save before a risky task a perfect retry point.

What does **not** save, and what catches new players:

:::variant{when="!mod:project-restoration"}
- **The Song of Time does not save.** It sends you back to the first day, but if you quit after it without visiting a statue, the file still holds your last statue save.
:::

:::variant{when="mod:project-restoration"}
- **The Song of Time does not save by itself.** With the patch, a prompt after the song offers to save (it defaults to **No**). The route never relies on it, but saying Yes is a handy way to start each cycle with a fresh save.
:::

- **The moon falling does not save** either. Everything since your last statue save is gone.
- **START and the menus never save.** There is no save option anywhere except the statues and the one save the game makes after the credits.

**Quitting.** Save at a statue, wait until the save has finished, then close Azahar from its own menu (**File → Exit**). Never quit with Steam's **Exit Game**: it kills the emulator, and a save still being written could be lost.

## Resetting safely

The game has **no soft-reset button combination**. To go back to your last save, use **Azahar's Restart** (menu **Emulation → Restart**, keyboard F6). Setup binds it to a **long press of L5**. Restart reboots the game without asking; then load your file from the title screen, and you're back at your last statue save.

**Hold no buttons while the game starts.** A four-button hold after the 3DS logo, before the title screen, is the game's own command to **erase all save data**. Take your thumbs off the face buttons and triggers whenever you restart, until the title screen is up.

When to reset:

- **Link dies**, or a fight goes badly: reset and load the statue save the step told you to make. This is the route's rule for every death.
- **Something goes wrong that the game won't undo**: a bug, a Takkuri stealing an item you can't buy back in time, or a minigame you can't retry this cycle. Reset to the statue save from before it.
- **Never in the middle of a save.** Wait for the statue to finish.

Progress lives only in the game's own saves. Azahar's save states and their hotkeys are switched off in Setup and never come back.

## Game Over and fairies

Link's health is shown as **hearts** on the lower screen. You start with 3 and can reach **20** (see [Damage and defence](hb:05-combat-and-enemies#damage-and-defence)). When the last heart empties:

- **A fairy in a bottle** revives you on the spot automatically, with some hearts restored. This is the best insurance in the game: carry one into every boss and risky fight.
- **Without one, it's Game Over.** The game restarts you at the **entrance of the temple** you're in, or the **entry point of the area** outside. It does **not** load a save: the clock, your items and everything you did this cycle are kept, only your position changes.

The route still resets and loads your statue save after a death, so every retry starts from the same known spot. Because the moon keeps falling either way, it pays to save at a statue before any fight or task you might fail.

Free-flying fairies turn up in the world, and a shop that sells them charges 50 rupees. Bottle a free-flying fairy by swinging an empty bottle at it (see [Bottles](hb:08-items-and-equipment#bottles-and-what-goes-in-them)).

## Grottos

**Grottos** are small underground rooms reached through a hole in the ground, mostly around Termina Field. Walk into the hole to drop in. Some holes are in plain view; others hide under tall grass or a boulder that you have to clear first.

Inside can be a chest, a fight for a Piece of Heart, a Business Scrub selling something, or a Gossip Stone. The route names every grotto worth visiting and where its entrance is, so you don't need to hunt for them.
