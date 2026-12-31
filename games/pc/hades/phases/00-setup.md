---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Protect the old save, start a Hell Mode save, and set the game up on the Deck."
est: 30m
---

Protect your save from 2021 first, then set the game up on the Deck. Hell Mode can only be chosen when a save is created, so that step deserves care.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Set your mod list in this app
1. Open this game's mod settings in the app.
2. Turn on exactly the mods you will install. Steps, numbers and handbook pages change to match.
3. Leave all of them off if you play the game as Steam installs it.

Done when: the switches match what you will play with.
:::

:::step{#00-setup-backup-save kind=prep priority=required est=3m verify="What Steam Cloud does with a save this old when a second device joins was not tested. To be confirmed while playing"}
### Back up the old save on the PC
Do this before the Deck starts Hades for the first time. Steam may copy the old save to the Deck, or ask which side to keep.

1. On the PC, open **Documents** → **Saved Games** and find the **Hades** folder.
2. Copy the whole folder to a place that nothing syncs, such as a USB stick.
3. Check that the copy holds the same files.
4. If Steam reports a cloud conflict before you have started your new save, either side is fine. After that, keep the side you last played on.

The backup is insurance only. This guide starts a new save and leaves the old one alone.

Done when: a copy of the Hades folder exists outside Documents.
:::

::::step{#00-setup-install kind=prep priority=required est=5m}
### Install Hades on the Deck
1. In Steam on the Deck, install **Hades**.
2. Leave **Properties** → **Compatibility** alone. No forced Proton version is needed.
3. Start it once with **Vulkan** when Steam asks for a renderer, wait for the title screen, then quit from the game's own menu.

:::variant{when="mod:pony-qol | mod:room-secret-indicator | mod:electros-tweaks | mod:pony-balance"}
If this copy was ever modded, delete the game's `Content` folder and use **Properties** → **Installed Files** → **Verify integrity of game files** first. The mod files need clean originals.
:::

Done when: the title screen has appeared on the Deck.
::::

::::step{#00-setup-mods-copy kind=prep priority=required est=5m when="mod:pony-qol | mod:room-secret-indicator | mod:electros-tweaks | mod:pony-balance" learn="hb:01-basics#saving-and-quitting"}
### Copy the prepared mod folder into the game
The folder is ready and its settings are already made. Only install, change or remove mods between attempts, never while one is saved halfway.

1. On the PC, open `games/pc/hades/mods/ready` in this guide's project. Copy the `Content` folder to a USB stick or over the network to the Deck.
2. From that copy, delete the parts you left off, as described below.
3. On the Deck, switch to **Desktop Mode**. In Steam, choose **Hades** → **Manage** → **Browse local files**.
4. The folder that opens must be called **Hades**. The importer refuses other names.
5. Copy your `Content` folder into it. Choose to merge folders and replace files.

What to keep in the copy: `modimporter`, `Mods/ModUtil` and the parts named here. Delete every other folder inside `Mods`.

:::variant{when="mod:pony-qol"}
Keep `Mods/PonyQOL`.
:::

:::variant{when="mod:pony-balance"}
Keep `Mods/PonyAB`.
:::

:::variant{when="mod:room-secret-indicator"}
Keep `Mods/RoomSecretIndicator`.
:::

:::variant{when="mod:electros-tweaks"}
Keep the `Scripts` and `Game` folders of the copy, with the `ElectroTweaks` files, `RoomManager.lua` and `HelpText.en.sjson` in them.
:::

:::variant{when="!mod:electros-tweaks"}
Delete the `Scripts` and `Game` folders from the copy. They belong to a mod you left off.
:::

Done when: the game's `Content` folder holds a `Mods` folder and a file called `modimporter`.
::::

::::step{#00-setup-mods-import kind=prep priority=required est=5m when="mod:pony-qol | mod:room-secret-indicator | mod:electros-tweaks | mod:pony-balance" verify="The mod files were imported without errors on a PC, but the Linux importer has not been run on a Deck. To be confirmed while playing"}
### Run the mod importer
1. Still in Desktop Mode, open the game's `Content` folder.
2. Right-click `modimporter` → **Properties** → **Permissions** and allow it to run as a program.
3. Right-click an empty spot in the folder and open a terminal (Konsole) there.
4. Type `./modimporter` and press Enter.
5. Read the last lines. There must be no error.

:::variant{when="mod:pony-qol & mod:room-secret-indicator & mod:electros-tweaks & mod:pony-balance"}
With all four mods the result is "13 base files import a total of 23 mod files". Another number means a folder is missing.
:::

:::variant{when="mod:electros-tweaks"}
To go back to the unmodded game later, first open `Scripts/ElectroTweaksConfig.lua` and set every option to `false`. Load your save, enter one chamber and quit. Only then verify the game files. Skipping this can break the save.
:::

A game update, or **Verify integrity of game files**, removes the mods. Copy and import again when that happens. Verifying is also how you return to the unmodded game.

Done when: the importer finished without an error.
::::

:::step{#00-setup-renderer kind=prep priority=required est=3m}
### Choose the renderer and power limit
1. Start Hades from Gaming Mode and choose **Vulkan**.
2. Open the Quick Access menu → **Performance**.
3. Set the frame limit to **90** on a Deck OLED, or **60** on an LCD.
4. Set the power limit to **8 W**. Raise it if you see the frame rate drop in a crowded chamber.

The game runs in 16:9, so thin black bars above and below are normal. If the sound crackles after sleep, restart the game between two chambers.

Done when: the title screen runs at the frame limit you set.
:::

:::step{#00-setup-guide-r4 kind=prep priority=required est=4m verify="Switching away and back has not been tested with this game on either renderer. To be confirmed while playing"}
### Learn the guide switch
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. In the game, press **Menu** to pause.
3. Press R4 to bring the guide up, then R4 to return. Do it ten times in a row.
4. If the game crashes, start it again with **DirectX** and repeat the test. Keep the one that survives.
5. Never use the Steam menu's **Exit Game** to switch. It closes the game.

Done when: you have gone to the guide and back ten times and the game carried on.
:::

:::step{#00-setup-controls kind=prep priority=required est=3m learn="hb:01-basics#controls-and-screen"}
### Match the guide's words to your buttons
This guide uses the game's own names for actions. Open **Controls** in the game's menu and compare.

| Action | Usual button |
|---|---|
| **Attack** | X |
| **Special** | Y |
| **Dash** | A |
| **Cast** | B |
| **Interact** | R1 |
| **Call** | R2 |
| **Summon** | L2 |

1. If the Controls screen shows something else, trust that screen.
2. Read off the buttons for **Gift & Misc.**, **Open Codex**, **Boon Info** and **Reload**. You need all four later.
3. In the settings, turn **Damage Numbers** and **Subtitles** on.
4. If Zagreus walks by himself, raise **Dead Zone** a little.

Done when: you can name the button for each action in the table.
:::

:::step{#00-setup-hell-save kind=prep priority=required est=2m learn="hb:01-basics#hell-mode-and-heat"}
### Start a Hell Mode save
Hell Mode is a fixed choice. You can't turn it on for an existing save, and you can't turn it off again.

1. On the title screen choose **Play** and pick a slot marked **( Empty Save Slot )**. Don't touch the slot with your old save.
2. On the starting settings screen, select **Hell Mode**.
3. Read the summary once more before you confirm. A normal save means starting over later.

Hell Mode keeps five conditions of the Pact of Punishment on from the first attempt. That is **5 Heat**, and it never goes lower. Foes hit harder, have more health and come in greater numbers, you heal less, and a hit no longer gives you a safe moment. The game never forces you to go above that.

Done when: the new save has started and Zagreus stands in the first chamber.
:::

::::step{#00-setup-mods-check kind=prep priority=required est=2m when="mod:pony-qol | mod:room-secret-indicator | mod:electros-tweaks | mod:pony-balance" verify="Nobody has confirmed that Steam achievements still unlock with these mods. To be confirmed while playing"}
### Check that the mods work
1. Play the first two chambers and look for the signs below.
2. Watch for a Steam achievement when you first earn one. It is likely to be **Escaped Tartarus** or **Skelly Slayer**, in the next phases.
3. If the game earns something this app lists as an achievement and Steam stays silent, look at the game's page in your Steam library. If it is missing there too, go back to the unmodded game before you play on.

:::variant{when="mod:pony-qol"}
Sign: a chamber counter is on the screen.
:::

:::variant{when="mod:room-secret-indicator"}
Sign: when a cleared chamber holds something extra, such as a Fishing Point, a line of text names it.
:::

:::variant{when="mod:electros-tweaks"}
Sign: once you can use the Mirror of Night, its talents show more ranks than this guide's normal numbers. Death Defiance has five.
:::

:::variant{when="mod:pony-balance"}
Its changes are in the numbers of single boons and weapons, so there is nothing to see yet. The importer listing it without an error is enough.
:::

Done when: every sign you can check so far has appeared.
::::
