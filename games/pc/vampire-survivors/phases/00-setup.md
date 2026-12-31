---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the Windows version, keep any old save safe, set the options and test switching to this guide."
est: 22m
---

Set everything up once, so nothing needs changing in the middle of a run. An old cloud save stays safe next to your new one.

:::step{#00-setup-proton kind=prep priority=required est=5m}
### Choose Proton before the first start
The guide uses the Windows version from the beginning, so you never have to move a save between two versions.

1. In Steam, open Vampire Survivors → **gear icon → Properties → Compatibility**.
2. Tick **Force the use of a specific Steam Play compatibility tool** and pick the newest numbered **Proton**.
3. In **Properties → DLC**, tick all eight DLCs.
4. Let the download finish. Don't start the game yet.

Done when: the game is installed with Proton selected and every DLC ticked.
:::

:::step{#00-setup-old-save kind=prep priority=required est=8m verify="No source says where the save slot button sits, how many slots there are, or whether each slot is kept in Steam Cloud. Searched the game's own text and the update notes. To be confirmed while playing."}
### Keep the old save and make a new slot
1. Start the game. If Steam asks which save to keep, choose the **cloud** save.
2. If you see old progress, leave through the game's own **Quit**. No old progress? Go on to step 5.
3. In Desktop Mode, open this folder. The number at the end is your own:
   `~/.steam/steam/steamapps/compatdata/1794680/pfx/drive_c/users/steamuser/AppData/Roaming/Vampire_Survivors_…`
4. Copy the whole folder to **Documents**. If the game is on a microSD card, look for `compatdata` on the card.
5. Start the game, open the **save slots** and create a **new slot**. Never use **Delete Save**.
6. Play for a minute, quit and start again.

Done when: the new slot is still there after a restart, and any old slot is too.
:::

:::step{#00-setup-options kind=prep priority=required est=4m}
### Set the options
Open **Options** from the main menu.

1. **Performance mode**: on.
2. **Flashing VFX** and **Strong Visual Effects**: off. The screen gets very busy late in a run.
3. **Weapons ScreenShake**: off.
4. **Target Frame Rate**: 60.
5. **Show menu helpers**: on.
6. **Damage Numbers**: on for now. Switch them off when a run starts to stutter.

If a long run stutters later, turn on **Reduce Huge Projectiles** too.

Done when: all six are set.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="No report covers how this game behaves after R4 or sleep. Searched Deck reports and the game's own files. To be confirmed while playing."}
### Bring this guide up with R4
1. Start the **Game Guides** shortcut first, then Vampire Survivors. If Steam asks to quit an app, choose **Cancel**. The app's **Help → Using it alongside a game** has the details.
2. Start a run, then **pause it**. Press **R4** to show the guide and **R4** again to return. Gaming Mode freezes the game meanwhile. Desktop Mode doesn't, so the pause protects you there.
3. Never use Steam's **Exit Game** to switch.
4. Before you put the Deck to sleep, pause the run. Before you shut it down, finish or quit the run: don't count on a run surviving that.
5. If the game comes back frozen or silent, restart it. Gold and unlocks from finished runs are saved.

Done when: you pressed R4 to bring the guide up and again to go back, and the run carried on.
:::

:::step{#00-setup-loader kind=prep priority=recommended est=8m when="mod:vs-ux | mod:evolution-helper | mod:coin-bag | mod:more-slots | mod:vs3d" learn="hb:06-mods" verify="Build 794 has one report of working with this game version, and none on a Steam Deck. To be confirmed while playing."}
### Install the mod loader
Do this only after the game runs without mods.

1. In Desktop Mode, open the [BepInEx builds page](https://builds.bepinex.dev/projects/bepinex_be). Download **BepInEx-Unity.IL2CPP-win-x64**, build **794 or newer**. Builds 788 and 793 crash this version of the game.
2. In Steam, choose **Manage → Browse local files** and extract the zip into that folder. `winhttp.dll` must sit next to `VampireSurvivors.exe`.
3. Copy `winhttp.dll` in the same folder and name the copy `version.dll`.
4. In **Properties → General → Launch options**, enter `WINEDLLOVERRIDES="version=n,b" %command%`
5. Start the game. The first start can take a few minutes.

If it crashes, open `BepInEx/config/BepInEx.cfg`, set `UnityLogListening = false` and try once more. Still crashing? Clear the launch option and play without mods. The route doesn't need them.

Done when: the title screen appears and `BepInEx/LogOutput.log` exists.
:::

::::step{#00-setup-mod-files kind=prep priority=recommended est=8m when="mod:vs-ux | mod:evolution-helper | mod:coin-bag | mod:more-slots | mod:vs3d" learn="hb:06-mods" verify="These mods were made for version 1.16 or earlier loader builds. No report shows them running on 1.17. To be confirmed while playing."}
### Add your mods one at a time
Add one, start the game, test it, then add the next. That way you know which one fails.

:::variant{when="mod:vs-ux"}
**Vampire Survivors UX:** put `VampireSurvivorsUx.dll` in `BepInEx/plugins`. Works if a **Retry** button stands beside **Done** after a run.
:::

:::variant{when="mod:evolution-helper"}
**VS Evolution Helper:** put the BepInEx version's files in `BepInEx/plugins`. Works if a tooltip opens when you rest on a level-up choice for half a second. One player reports a big frame rate drop with 1.14.5, so take it out if runs get slow.
:::

:::variant{when="mod:coin-bag"}
**Always Pick Coin Bag:** put `AlwaysPickCoinBag.dll` in `BepInEx/plugins`. You can only see it work once everything in a run is maxed. Until then, look for its name in `BepInEx/LogOutput.log`.
:::

:::variant{when="mod:more-slots"}
**More Weapon Slots and Passive Slots:** put its `.dll` in `BepInEx/plugins`. Works if you can take a seventh weapon in a run.
:::

:::variant{when="mod:vs3d"}
**VS3D:** copy the zip's `BepInEx` folder over the one in the game folder. Runs start in 3D. **F8** switches back, so bind F8 to **L4** in the controller settings.
:::

If the game fails to start, take the last file out again.

Done when: the game starts and every mod you kept passed its test.
::::

:::step{#00-setup-workshop kind=prep priority=optional est=5m when="mod:workshop-characters" grants="Extra characters to play" ifSkipped="Nothing. No unlock in this guide needs them." learn="hb:06-mods"}
### Optional: Subscribe to the Workshop characters
1. Open the game's [Workshop page](https://steamcommunity.com/app/1794680/workshop/) in Steam and sort by most subscribed.
2. Subscribe to the ones you like from the list in the handbook.
3. Restart the game.

Use them for fun, not for the route: many unlocks ask for one particular character.

Done when: they show up on the character screen.
:::

:::step{#00-setup-mod-achievement kind=prep priority=recommended est=3m when="mod:vs-ux | mod:evolution-helper | mod:coin-bag | mod:more-slots | mod:vs3d | mod:workshop-characters" verify="No source says whether achievements still unlock with mods. Searched the mod pages and the official Workshop guide. To be confirmed while playing."}
### Check that achievements still unlock
1. With your mods on, start a run in the Mad Forest with Antonio and survive one minute.
2. Leave the run and open the game's achievements in Steam.

If the one-minute achievement isn't there, take the mods out before you go on.

Done when: Steam shows the achievement, or the mods are out.
:::
