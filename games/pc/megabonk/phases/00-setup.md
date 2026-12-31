---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Deck, start a fresh save without losing the old one, and set the options that matter."
est: 48m
---

Get the game running on the Deck and start a fresh save without losing the old one. Do the steps in order: the old save can come back through Steam Cloud if the game starts too early.

:::step{#00-setup-back-up-old-save kind=prep priority=required est=5m}
### Back up the old save on the PC
Skip this if you've never played Megabonk on this Steam account.

1. On the PC, close Megabonk.
2. Press **Windows + R**, paste `%USERPROFILE%\AppData\LocalLow\Ved\Megabonk\Saves` and press **Enter**.
3. Copy the **CloudDir** folder to a place outside **Saves**, such as Documents.

Done when: the copy holds a folder with a long number, with `progression.json` and `stats.json` inside.
:::

::::step{#00-setup-install-fresh kind=prep priority=required est=15m verify="The fresh start was worked out from the game's files and not tested on a Deck. To be confirmed while playing"}
### Install on the Deck with a fresh save
Don't start the game until number 4.

1. Install Megabonk, then open its page → gear icon → **Properties** → **General**. Turn off **Keep game saves in the Steam Cloud**.
2. Choose the build under **Properties** → **Compatibility**.

:::variant{when="vanilla"}
Leave **Force the use of a specific Steam Play compatibility tool** off. Steam then uses the Linux build, which the developer recommends for speed.
:::

:::variant{when="mod:more-shop-upgrades | mod:slot-expansion | mod:spawn-tracker | mod:quest-tracker"}
Turn on **Force the use of a specific Steam Play compatibility tool** and pick the newest **Proton**. The mod loader needs the Windows build; the one report of it on the Linux build ended in a crash.
:::

3. In Desktop Mode, check that no old save has arrived. Open the file manager and turn on hidden files (**Ctrl + H**).
   - Linux build: `Home/.config/unity3d/Ved/Megabonk/Saves/CloudDir`
   - Proton: `steamapps/compatdata/3405340/pfx/drive_c/users/steamuser/AppData/LocalLow/Ved/Megabonk/Saves/CloudDir`, inside your Steam library folder
   - No such folder is the normal result. If it holds `progression.json` and `stats.json`, move both somewhere else.
4. Start the game and open the character screen.

Only **Fox** and **Sir Oofie** should be playable. If more are, quit and do number 3 again.

From now on:
- Leave Steam Cloud off for this game on the Deck. If Steam ever asks which save to keep, keep the **local** one.
- Copy the **CloudDir** folder somewhere safe now and then, because nothing else backs it up.
- Never use **Settings → Other →** the option that recovers lost progress from Steam Achievements. It would copy the old unlocks into this save.
- Achievements you already own on Steam don't pop again. Tick them here when the game's own quest list shows them done.

Done when: only Fox and Sir Oofie are playable.
::::

::::step{#00-setup-install-mods kind=prep priority=recommended est=15m when="mod:more-shop-upgrades | mod:slot-expansion | mod:spawn-tracker | mod:quest-tracker" verify="Not tested on a Deck, nor with several of these together. To be confirmed while playing"}
### Install the mods
Add them one at a time and start the game after each, so you know which one breaks if something does.

1. In Desktop Mode, open the mod's page on **thunderstore.io** (the links are in this guide's mod list) and use **Manual Download**. Get **BepInExPack IL2CPP** the same way.
2. In Steam: Megabonk → **Properties** → **Installed Files** → **Browse**. Copy the contents of the BepInExPack folder next to `Megabonk.exe`: `BepInEx`, `dotnet`, `winhttp.dll` and `doorstop_config.ini`.
3. In **Properties** → **General** → **Launch Options**, enter `WINEDLLOVERRIDES="winhttp=n,b" %command%`
4. Start the game once and quit. The first start takes a minute or more.
5. Put each mod's `.dll` files in their own folder under `BepInEx/plugins`.
6. In the game's settings, turn off uploading scores to the leaderboards.

:::variant{when="mod:more-shop-upgrades"}
**MoreShopUpgrades** was built with BepInExPack **6.0.755**. It needs `MorePots.dll` and `MoreSlots.dll`.

Start the game once more and quit, then open `BepInEx/config/com.megabonkmods.morepots.cfg`. Under `[ManualFire]`, set `Enabled = false`. Otherwise your weapons only fire when you press a button, and no build in this guide works that way.
:::

:::variant{when="mod:slot-expansion"}
**Tome and Weapon Slot Expansion** was built with BepInEx **6.0.0-be.788** and also needs **MochiFlow Mods** from the same author.
:::

:::variant{when="mod:quest-tracker"}
**Quest Tracker** uses keyboard keys. Double-tap a quest in the main-menu list to pin it. In the Steam controller layout you can put **T** (pin), **F7** (list) and **F6** (hide) on **L4** or a trackpad menu.
:::

Done when: the game starts and each mod shows up in it.
::::

:::step{#00-setup-test-run kind=prep priority=required est=5m}
### Test the build with one short run
Shortly after release, the Linux build froze for some players when they opened chests or used shrines. No patch note says it was fixed.

1. Start **Forest**, Tier 1, with **Fox**.
2. Open a chest, stand in a glowing shrine circle until it finishes, then let the enemies kill you.

If the game hangs, turn on the newest **Proton** under **Properties → Compatibility** and start again. The new build starts its own empty save, and you only lose this run.

Done when: you've opened a chest, used a shrine and died without a freeze.
:::

:::step{#00-setup-options kind=prep priority=required est=5m}
### Set the options that matter
1. **Settings → Video:** set **FPS Limit** to 60. If late runs stutter, lower **Shadow Quality**, **Grass Quality** and **Ambient Occlusion**.
2. **Settings → Visuals:** leave **Particles Auto Opacity** on. If long runs still slow down, set **Particles Opacity** to 0, which the developer names as the biggest help.
3. **Settings → Game:** leave **Skip Chest Animation** off. With it on, you can't banish items from chests.
4. Leave silver pots switched on. They're extra Silver on every stage.
5. **Settings → Controls → Quick Reset:** bind a button you won't press by accident, never **R4**. Holding it for a second restarts the run, which you'll do a lot in speed and crypt quests.

Done when: Quick Reset has a button and Skip Chest Animation is off.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching and sleep weren't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Megabonk. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does, so press **Start** first.
3. The best moments to read are the main menu, a level-up screen and the pause menu.
4. Never use the Steam menu's **Exit Game** to switch or to quit. Progress is written when you quit from the game's own menu.
5. Finish or pause the run before the Deck sleeps. If the game comes back frozen or silent, restart it. The run is lost, but your unlocks and Silver are kept from earlier runs.

Done when: you've gone to the guide and back, and the game carried on.
:::
