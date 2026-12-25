---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Dolphin on the Steam Deck: save states locked out, a reset button, a clean exit, and your Path of Radiance file tested."
est: 40m
deathRisk: low
---

Do this once before the first run. Afterwards no button can save or load a state, one button resets the game, and you know whether your Path of Radiance file works. Button names in brackets are EmuDeck's defaults; yours may differ.

:::step{#00-setup-disc kind=prep priority=required est=3m}
### Check your disc image
The guide is built on the **US** release, game ID **RFEE01**, version 1.01 (Rev 1). Other regions differ in difficulty names, shops and promotion rules.

1. Copy your own disc image to the Deck. With EmuDeck, use `Emulation/roms/wii`.
2. In Dolphin's game list, right-click the game and choose **Properties** → **Info**.
3. Check that the game ID is **RFEE01**.

Done when: the ID reads RFEE01.
:::

:::step{#00-setup-dolphin kind=prep priority=required est=5m}
### Add the game to Dolphin
1. In Desktop Mode, install **EmuDeck** with Dolphin, or **Dolphin** on its own from the Discover store.
2. Open Dolphin and add the folder with your disc image under **Config** → **Paths**.
3. Start the game once from Dolphin and wait for the title screen.
4. For Gaming Mode, add it to Steam. EmuDeck does this through **Steam ROM Manager**.

Done when: the game reaches its title screen from Gaming Mode.
:::

:::step{#00-setup-picture kind=prep priority=recommended est=5m}
### Set the picture and one controller
1. **Graphics** → **Enhancements**: internal resolution **2x**. Leave texture filtering on default; stronger settings can draw lines on faces.
2. The game takes a Wii Remote, a Classic Controller or a **GameCube controller**. Use the last one: **Controllers** → Port 1 → **Standard Controller** → **Configure**.
3. Check that A, B, X, Y, Z, L, R, Start, the Control Stick and the C-Stick each have a button.
4. Give the Deck's buttons to this one controller only. Set the emulated Wii Remotes to **None**, unless the game asks for one to start.
5. In the game's own options, turn **battle animations** off when you've seen enough of them.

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

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:03-two-runs-and-saves#resetting-after-a-death"}
### Learn the reset and the clean exit
The game has no button combination of its own that we could find, so the reset is Dolphin's, which works like the button on the console.

1. **Options** → **Hotkey Settings** → **General**: find **Reset** and note its button (EmuDeck: **Select + L3**). If it has none, set one.
2. Start the game and press it. The game starts again from the beginning.
3. To quit, save in the game first and wait about five seconds. Then use Dolphin's **Exit** hotkey (EmuDeck: **Select + Start**).
4. Never quit through the Steam menu while a save is being written: that can lose it.

If the Reset button does nothing, exit and start the game again. It has the same effect.

Done when: you've reset once and quit once with the Exit hotkey.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="R4 switching was checked on the Deck with another game, not yet with this one, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. It needs the Deck setup in this app's **Help → Using it alongside a game**.

1. In the game's Steam controller settings, clear **R4**. EmuDeck's layout sends Tab from it.
2. If the layout has something on **L5** or **R5** when held, clear that too: EmuDeck's can close the emulator by force.
3. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
4. Press **R4** at the title screen, then **R4** again. The game should carry on with sound and buttons working.
5. Switch only during your own turn, never in the enemy phase.
6. Before the Deck sleeps, save or **Suspend** from the map menu and wait five seconds.

Done when: you've gone to the guide and back, and the game carried on where it was.
:::

:::step{#00-setup-transfer-test kind=prep priority=recommended est=7m learn="hb:20-path-of-radiance-file#how-to-load-it" ifSkipped="You lose Soren's last base conversation, some stat bonuses and a few extra lines. Everything else in the guide still works" verify="It has worked in Dolphin with two US games, but we found no report from a Steam Deck. To be confirmed while playing"}
### Test your Path of Radiance file
A finished US Path of Radiance file gives small bonuses here. It must sit on Dolphin's GameCube memory card, not on the Wii side.

1. In Dolphin: **Config** → **GameCube** → **Slot A** → **GCI Folder**, the same setting you used for Path of Radiance.
2. Check that Path of Radiance (GFEE01) still shows its **clear file** when you load it.
3. Start Radiant Dawn and begin a **new game**. The game should offer to load Path of Radiance data.
4. Accept, and check that it finds your file. Then reset. You start for real in the next phase.

If it finds nothing:

1. Set **Slot A** to a normal **Memory Card** instead.
2. Copy the Path of Radiance save onto it with **Tools** → **Memory Card Manager**, and test again.
3. If the game **freezes** instead, look for a Path of Radiance save made on Easy and remove it from the card.
4. Still nothing? Play without it.

Done when: the game finds the file, or you've decided to play without it.
:::

:::step{#00-setup-save-slots kind=info priority=required est=3m learn="hb:03-two-runs-and-saves#battle-saves-on-normal"}
### Plan your save slots
- **Slot 1:** the main file. Every "save" in this guide means here.
- **Slot 2:** a spare. Save here as well whenever a step says so, so you can go back if you find a mistake late.
- **Slot 3:** branch copies: an extra play of one map for one goal.
- **Clear data:** the file you save after the ending. Give it a slot of its own and never write over it: the second run starts from it.

If somebody dies: reset, load slot 1 and play the map again.

Done when: you know which slot is which.
:::
