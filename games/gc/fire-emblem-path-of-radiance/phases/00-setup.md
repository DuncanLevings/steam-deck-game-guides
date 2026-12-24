---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Dolphin on the Steam Deck: save states locked out, one-button reset, a clean exit and R4 for the guide."
est: 35m
deathRisk: low
---

Do this once before the first file. Afterwards no button can save or load a state, one button resets the game, and you know how to quit without losing a save. Button names in brackets are EmuDeck's defaults; yours may differ.

:::step{#00-setup-disc kind=prep priority=required est=3m}
### Check your disc image
The guide is built on the **US** release, game ID **GFEE01**, revision 0. Other regions differ in items, shops and difficulty settings.

1. Copy your own disc image to the Deck. With EmuDeck, use `Emulation/roms/gamecube`.
2. In Dolphin's game list, right-click the game and choose **Properties** → **Info**.
3. Check that the game ID is **GFEE01**.

Done when: the ID reads GFEE01.
:::

:::step{#00-setup-dolphin kind=prep priority=required est=5m}
### Add the game to Dolphin
1. In Desktop Mode, install **EmuDeck** with Dolphin, or install **Dolphin** on its own from the Discover store.
2. Open Dolphin and add the folder with your disc image under **Config** → **Paths**.
3. Start the game once from Dolphin and wait for the title screen.
4. For Gaming Mode, add it to Steam: EmuDeck does this through **Steam ROM Manager**.

If the game freezes when you open the Steam menu or wake the Deck, turn off **Config** → **General** → **Enable Dual Core**. One player on a Deck fixed it that way.

Done when: the game reaches its title screen from Gaming Mode.
:::

:::step{#00-setup-picture kind=prep priority=recommended est=5m}
### Set the picture and the controller
1. **Graphics** → **Enhancements**: internal resolution **2x**. Leave texture filtering on default and anti-aliasing off; stronger settings draw lines on faces.
2. Keep **Widescreen Hack** off. The game is 4:3, with black bars at the sides.
3. **Controllers** → Port 1 → **Standard Controller** → **Configure**: check that A, B, X, Z, Start, the Control Stick and the C-Stick each have a button.
4. In the game's own options, turn **battle animations** off when you've seen enough of them.

Done when: you can move the cursor, open a menu and turn the camera.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=7m}
### Clear every save-state hotkey
Your progress lives only in the game's own saves. This removes the shortcuts around them.

1. In Desktop Mode, open Dolphin → **Options** → **Hotkey Settings**.
2. Open the tab **Save and Load State**. Right-click each entry that shows a button or key, so it's empty.
3. Do the same on **Other State Management**: slot selection and every undo entry.
4. EmuDeck puts these on Select + R1, Select + L1, Start + R1 and Start + L1. Check that none of them does anything now.
5. Close the window so the settings are saved.

Dolphin's **Emulation** menu still lists states in Desktop Mode, and no setting hides them. Don't use them.

Done when: both tabs show no button and no key at all.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:03-permadeath-saves-and-branches#resetting-after-a-death"}
### Learn the reset and the clean exit
1. **Options** → **Hotkey Settings** → **General**: find **Reset** and note its button (EmuDeck: **Select + L3**). If it has none, set one. It must not contain Start, B or X.
2. Start the game and press it. The game goes back to its opening, as if you'd pressed the console's button.
3. The game's own reset is the fallback: hold **Start + B + X**. Try it once.
4. To quit, save in the game first and wait about five seconds. Then use Dolphin's **Exit** hotkey (EmuDeck: **Select + Start**).
5. Never quit through the Steam menu while a save is being written: that can lose it.

Done when: you've reset once each way and quit once with the Exit hotkey.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="R4 switching was checked on the Deck with another game, not yet with Dolphin, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. It needs the Deck setup in this app's **Help → Using it alongside a game**.

1. In the game's Steam controller settings, clear **R4**. EmuDeck's layout sends Tab from it.
2. If the layout has something on **L5** or **R5** when held, clear that too: EmuDeck's can close the emulator by force.
3. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
4. Press **R4** at the title screen, then **R4** again. The game should carry on with sound and buttons working.
5. Switch only during your own turn, never in the enemy phase.
6. Before the Deck sleeps, **Suspend** from the map menu and wait five seconds.

Done when: you've gone to the guide and back, and the game carried on where it was.
:::

:::step{#00-setup-save-slots kind=info priority=required est=3m learn="hb:03-permadeath-saves-and-branches#suspend-and-full-saves"}
### Plan your save slots
The game keeps up to five files. This guide uses them like this:

- **Slot 1:** the main file. Every "save" in this guide means here.
- **Slot 2:** a spare main file. Save here as well at the base of every **even** chapter, so you can go back if you find a mistake late.
- **Slot 3:** branch copies: an extra play of one map for one goal.
- **Slots 4 and 5:** finished files, for the Trial Maps.

If a death happens: reset, load slot 1, play the chapter again.

Done when: you know which slot is which.
:::
