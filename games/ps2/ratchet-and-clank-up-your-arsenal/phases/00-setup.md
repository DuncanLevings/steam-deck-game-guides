---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Set up PCSX2 with your own disc image and BIOS, turn on the 16:9 patch, give it a Deck layout with R4 free, lock out save states, and start a new game."
est: 45m
---

Set PCSX2 up for your own NTSC-U disc, with the widescreen patch and a controller layout that leaves R4 for this guide, then remove every emulator shortcut that could undo the game's own outcomes. Nobody has reported this game on a Steam Deck yet, so a few steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/intake-findings.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-pcsx2 kind=prep priority=required est=6m}
### Install PCSX2 and add your own BIOS
PCSX2 is a PlayStation 2 emulator, and it needs a BIOS file dumped from **your own** PS2 console. Never download a BIOS. If you already set PCSX2 up for another game, check your BIOS is still listed and skip to the next step.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open **Discover**, search for **PCSX2** and install it.
3. Copy your BIOS dump (a `.bin` file, with any files that came with it) into a folder of its own, e.g. `~/Emulation/bios/`.
4. Start PCSX2. The setup wizard opens on first run: on its **BIOS** page, point it at that folder and pick your BIOS from the list. Leave the other pages for the next steps.
5. **OpenRAC**, the native port used for the first two Ratchet games, was checked again on 2026-12-24 and still lists this game as in progress, so this guide uses PCSX2.

Done when: PCSX2 opens to its game list and **Settings** → **BIOS** shows your BIOS selected.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=4m}
### Add your disc image and check it's the right disc
The guide is written for the **NTSC-U v1.00** disc, serial **SCUS-97353**. Its prices, prizes and counts were read from that exact disc wherever the game's data holds them.

1. Copy your disc image (`.iso` or `.chd`) to the Deck into a folder of its own, e.g. `~/Games/PS2/UpYourArsenal/`.
2. In PCSX2, **Settings** → **Game List** → **Add** that folder. **Ratchet & Clank: Up Your Arsenal** appears in the game list.
3. Right-click it → **Properties** → **Summary**. Check:
   - **Serial:** SCUS-97353
   - **CRC:** 45FE0CC4
4. If either differs, stop: your disc is a different version (a Greatest Hits pressing, or PAL), and some numbers in this guide may not match.

Done when: the game's properties show serial SCUS-97353 and CRC 45FE0CC4.
:::

:::step{#00-setup-picture kind=prep priority=required est=6m verify="No one has reported this game on a Steam Deck, so whether it holds full speed with the Vulkan renderer, and at what internal resolution, is unknown. The game is reported to be heavy on the PS2's main processor, with slowdown when many small enemies are on screen, and a PCSX2 forum thread reports freezes at Daxx and Blackwater City (its fix wasn't read). To be confirmed while playing"}
### Set the picture and turn on the 16:9 patch
PCSX2 applies this game's known fixes by itself from its built-in game database (blending, texture and timing fixes, including one for Aquatos not drawing): leave them on.

1. Right-click the game → **Properties**. Everything set here applies to this game only.
2. **Graphics** → **Renderer**: **Vulkan**.
3. **Graphics** → **Internal Resolution**: start at **2x Native**. If big fights slow down, drop to **Native**.
4. **Patches**: tick **Widescreen 16:9**, the only patch your disc's file has. It turns on a widescreen picture.
5. **Graphics** → **Aspect Ratio**: **Widescreen (16:9)**.
6. Leave **Enable Game Fixes** and **Enable Compatibility Patches** on (under **Advanced** or **Game Fixes**), as they are by default.
7. If fights still slow down at Native, try **Advanced** → **EE Cycle Rate**: **130%**. Players report it helps this game. Set it back if anything gets worse.

Done when: the game boots to its title screen in widescreen, with no stretching, and Veldin's first fight runs smoothly.
:::

:::step{#00-setup-memory-card kind=prep priority=required est=3m}
### Give the game a fresh memory card
The game's saves live on a virtual memory card. A card of its own keeps this file separate, and keeps saves from the first two Ratchet games off it: the game reads those, and they would change prices and unlock bonuses this guide doesn't plan for.

1. **Settings** → **Memory Cards** → **Create**. Name it `UpYourArsenal`, type **8 MB (standard)**. The game needs 600 KB.
2. Put **UpYourArsenal** in **Slot 1**. Leave **Slot 2** empty.
3. Never copy a Ratchet & Clank or Going Commando save onto this card.
4. Every few sessions, copy the card file (in the folder shown on that page) to a USB stick. Restore a copy only if the card is damaged, never to undo something that happened in play.

Done when: the Memory Cards page shows the new UpYourArsenal card in Slot 1, and nothing else on it.
:::

::::step{#00-setup-controls kind=prep priority=required est=7m}
### Make a Deck layout that leaves R4 empty
The game reads the Deck as a PlayStation pad: **A** is Cross, **B** is Circle, **X** is Square, **Y** is Triangle, the bumpers are L1 and R1, the triggers L2 and R2, **☰** is Start and **⧉** is Select. This guide always names the PlayStation buttons ([controls](hb:02-basics#controls-on-the-steam-deck)). **R4** stays empty: it brings this guide up. **L4** opens PCSX2's own menu, for resetting and quitting.

1. In PCSX2, **Settings** → **Controllers** → **Controller Port 1**: choose **Automatic Mapping** and pick the Steam Deck's controller. Test a few buttons.
2. In Steam (Desktop or Gaming Mode), open PCSX2's controller layout. Start from the **Gamepad with Mouse Trackpad** template.
3. Back buttons: **R4** → nothing. **L4** → keyboard key **Escape** (PCSX2's **Open Pause Menu**). Leave **L5** and **R5** empty.
4. Save the layout under a name of your own.
5. In the game, press R4: nothing should happen in the game.

Done when: your saved layout has R4 unbound and L4 opening PCSX2's pause menu, and the game ignores R4.
::::

::::step{#00-setup-lockdown kind=prep priority=required est=5m}
### Remove PCSX2's save-state, rewind and speed shortcuts
PCSX2 can save and load states, cycle state slots, and run the game faster or slower. Any of them could undo a lost fight or slow down a timed run, so take them away now. This guide uses the game's own saves only. PCSX2 has no rewind, so there is nothing to turn off for it.

1. **Settings** → **Controllers** → **Hotkeys**. In the **Save States** group, clear every entry (by default **F1** saves, **F3** loads, **F2** and **Shift+F2** change slot). Clear any undo-state entry too.
2. In the same list, clear every speed entry: **Toggle Turbo**, **Toggle Slow Motion**, **Frame Advance** and **Toggle Frame Limit**.
3. Leave only **Open Pause Menu** (Escape) bound. Check that no controller button is bound to any hotkey.
4. **Settings** → **Advanced**: make sure **Save State On Shutdown** is off.
5. **Rules of play** for the menu entries PCSX2 won't let you remove:
   - Never use **Load State** or **Save State** in the pause menu.
   - If PCSX2 ever offers to **load a resume state**, decline.
   - When closing, untick **Save State For Resume**, or choose **Exit Without Saving**.
6. If you ever try the OpenRAC port later, never use its launcher's save editor: it changes bolts and collectibles directly.

Done when: the Save States group and the speed hotkeys are empty, Save State On Shutdown is off, and L4 still opens the pause menu.
::::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=5m verify="The launch options were not tried on a Deck. If the game doesn't start straight away, the quoted path or the Discover version's file access may need adjusting. To be confirmed while playing"}
### Add the game to Steam for Gaming Mode
1. In Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → tick **PCSX2** → **Add Selected Programs**.
2. Right-click the new entry → **Properties**. Rename it **Ratchet & Clank: Up Your Arsenal**.
3. At the end of **Launch Options**, after what's already there, add a space and then: `-fullscreen -batch "/home/deck/Games/PS2/UpYourArsenal/<your image file>"` with your own file name. `-batch` closes PCSX2 when you quit the game.
4. Make sure the controller layout from [the controls step](step:00-setup-controls) is the one on this entry.
5. Switch to Gaming Mode and start the entry.

Done when: from Gaming Mode, the entry goes straight to the game's title screen, full screen.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching hasn't been tried with PCSX2 in Gaming Mode: whether buttons pass to the game behind the guide, and whether sleep and wake work with PCSX2 running, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. **Press Start first, every time.** The game keeps running behind the guide; its pause menu stops anything you press from moving Ratchet.
3. Press **R4**. The guide comes up. Press **R4** again to go back.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game without letting PCSX2 finish writing the memory card.
5. Never bring the guide up mid-fight without pausing, and never during a timed run.
6. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, quit through PCSX2's menu ([quitting](step:00-setup-reset-and-exit)) and start again from your last save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-saves kind=prep priority=required est=2m learn="hb:02-basics#saving-retrying-and-restarting" verify="The game's own text shows it auto-saves, and that a failed save turns auto-save off until you save by hand, but no source says when it auto-saves (on landing, after a mission, or both) or whether the AUTOSAVE entry in its menus is a switch. The game code was searched too: the AUTOSAVE label is filed next to help-message titles rather than menu labels, and no code or table reference to it, or to an auto-save trigger, was found. To be confirmed while playing"}
### Learn how the game saves
The game has 4 save files on the card and saves in two ways. Only its own saves are used in this guide ([saving and retrying](hb:02-basics#saving-retrying-and-restarting)).

1. **Saving by hand:** pause → **Options** → **Save**, and pick a file. The guide asks for this before each new planet and before each big fight. Use one file for the run, and a second file only where a step asks for one.
2. **Auto-save:** the game also saves by itself at points of its own. Don't count on it: save by hand whenever a step says so.
3. **If the game says auto-save has been disabled** (after a failed save or a card problem), save by hand once to turn it back on.
4. **Loading:** pause → **Options** → **Load**, or **Load** from the title screen.
5. **Retrying:** a death sends you back to the last checkpoint. To restart a run that can no longer count (a hit on a no-hit task, the wrong weapon), quit instead: pause → **Options** → **Quit Game**, then load your save. Quitting never counts as a death.
6. Open pause → **Options** once now and find **Save**, **Load** and **Quit Game**. Look for an **AUTOSAVE** setting: if there is one, leave it on.

Done when: you've found Save, Load and Quit Game under pause → Options.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=2m}
### Learn how to reset and quit cleanly
Never quit while the game shows its **Saving Data** message: an interrupted write can damage the save.

1. **PCSX2's menu:** press **L4**. It pauses the emulator; **Resume** goes back.
2. **Quit:** L4 → **Exit Without Saving** (or **Close Game**, with **Save State For Resume** unticked). With the Steam entry's `-batch`, PCSX2 closes too. Your progress is whatever the game last saved.
3. **Reset:** L4 → **Reset System** restarts the console, like its power button, and boots to the title screen. Use it if the game freezes, or to get back to your last save when the game's own **Quit Game** isn't available; then load your save.
4. **Retrying inside the game** never needs a reset otherwise: quit or end the challenge and start it again, or load your save from the pause menu.

Done when: you've quit once through L4 and started again from the title screen.
:::

:::step{#00-setup-new-game kind=prep priority=required est=2m learn="hb:03-difficulty#the-story-s-hidden-easing"}
### Start a new game and know the death rules
The game has no difficulty setting: the hard run is **Challenge Mode**, offered after the credits ([No difficulty menu](hb:03-difficulty#no-difficulty-menu)).

1. On the title screen, choose **New Game** and pick an empty save file on your card.
2. Pause → **Options** → **Controls/Camera**: choose the **third-person** scheme, the one where holding L2 or R2 strafes. The guide's button names follow it ([controls](hb:02-basics#controls-on-the-steam-deck)).
3. Know the two death rules before you play:
   - **The story eases off where you die repeatedly**, and nothing turns that off. Never die on purpose; the guide's plans assume you aren't dying ([hidden easing](hb:03-difficulty#the-story-s-hidden-easing)).
   - **One achievement needs the story finished with 50 deaths or fewer.** Keep a tally from now on, and quit instead of dying when a run is spoiled ([the 50-death limit](hb:03-difficulty#the-50-death-limit)).
4. Play until Ratchet is in control on Veldin.

Done when: your new file is running on Veldin, set to the third-person scheme.
:::
