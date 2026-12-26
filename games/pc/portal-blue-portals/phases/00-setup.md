---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the mod running on the Deck before anything else, then sort out the buttons."
est: 30m
---

Do these things once. Start with the launch test: nobody has reported trying this mod on a Steam Deck, so make sure it runs before you spend time on the rest.

:::step{#00-setup-install kind=prep priority=required est=8m}
### Put the mod on the Deck
You need **Portal** itself, and the mod's archive **BluePortals2014.7z**. It's the free download **Blue Portals 2014** on the ModDB website.

1. Install **Portal** from your Steam library and start it once. Then quit it.
2. Hold the power button and choose **Switch to Desktop**.
3. Copy **BluePortals2014.7z** to the Deck, from a USB stick or over your network.
4. Right-click it and extract it. You get a folder called **Blue Portals**.
5. Open the file manager's menu and turn on **Show Hidden Files**.
6. Go to **Home → .local → share → Steam → steamapps**. Open the folder **sourcemods**. If there isn't one, create it with exactly that name.
7. Move the folder **Blue Portals** in there. Inside it you should see **gameinfo.txt** straight away, not another Blue Portals folder.
8. Close Steam completely and start it again.

This is always the Deck's internal storage, even if Portal is on your memory card.

Done when: **Blue Portals** is in your Steam library.
:::

:::step{#00-setup-launch kind=prep priority=required est=7m verify="No report shows this mod running on a Steam Deck. Both ways to start it come from players of similar mods. To be confirmed while playing"}
### Check that the mod starts
**First way**

1. In your library, open **Blue Portals → Properties → Compatibility**.
2. Tick the box that forces a compatibility tool and pick the newest **Proton**.
3. Start it and wait for the menu. You should see **Campaign** and **Bonus Maps**.

**Second way**, if it's missing from the library, crashes or never loads

1. Open **Portal → Properties → Compatibility** and force the newest **Proton** there.
2. Under **General**, put this in the **launch options**, with the quotes:
   `-game "Z:/home/deck/.local/share/Steam/steamapps/sourcemods/Blue Portals"`
3. Start **Portal**. It should open Blue Portals instead. Clear the line again when you want to play Portal itself.

If both fail, try **Proton Experimental** in the same place.

Done when: you see the mod's main menu.
:::

:::step{#00-setup-buttons kind=prep priority=required est=5m learn="hb:01-basics#controls"}
### Add quicksave and quickload
The mod sets up its own gamepad buttons, but none for saving.

1. Quit the mod. On its page in the library, press the controller icon. If you used the second way, do this on Portal's page.
2. Choose the template **Gamepad**, then **Edit Layout**.
3. Set these. They're keyboard keys, and they work alongside the gamepad:

| Deck button | Set it to |
|---|---|
| L4 | F6 (quicksave) |
| L5 | F9 (quickload) |
| Menu button | Escape (pause menu) |

Done when: all three are set.
:::

:::step{#00-setup-free-r4 kind=prep priority=required est=1m}
### Free R4 for this guide
This guide opens with **R4**, so the mod must not use it.

1. In **Edit Layout**, look at **R4**. If anything is set there, clear it.

Done when: R4 is empty.
:::

:::step{#00-setup-options kind=prep priority=recommended est=2m ifSkipped="Everything still works, but the picture may be blurry and you may miss spoken lines."}
### Set picture and subtitles
1. In the options, set the resolution to **1280×800**.
2. In the audio options, switch captions to **subtitles**. They start switched off.
3. Some of the announcer's lines may stay silent, because Portal's sound files have changed since the mod was made. You don't need them.

Done when: the picture fills the screen and subtitles are on.
:::

:::step{#00-setup-new-game kind=prep priority=required est=4m learn="hb:01-basics#saving"}
### Test saving and the buttons
1. Choose **Campaign** and the first chapter, **Chambers 00-01**. You wake up in a glass bedroom.
2. Look around with the right stick. If it's too slow or too fast, change the stick's sensitivity in the options. You'll have to aim quickly later.
3. Press **L4**, walk a few steps, press **L5**. You should jump back.
4. Click the **left stick** to crouch, and again to stand up. Hold the **right stick** in to zoom.

Done when: saving, loading, crouching and zooming all work.
:::

:::step{#00-setup-guide-switch kind=prep priority=recommended est=3m verify="No report covers switching or sleep in this mod. To be confirmed while playing" ifSkipped="Pause the game each time before you open the guide."}
### Test the guide switch and sleep
1. In the game, press **R4** to bring the guide up and **R4** again to go back. Do it five times.
2. Put the Deck to sleep for a minute and wake it. Check the sound and the sticks.
3. If the game misbehaves, pause it before you switch.

Many rooms have short timers. Read the whole step first, then play it.

Done when: the game still reacts after five switches and one sleep.
:::
