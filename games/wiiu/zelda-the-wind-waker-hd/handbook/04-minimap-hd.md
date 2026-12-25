---
id: "04-minimap-hd"
title: "What the minimap enhancement changes"
summary: "The on-screen map it adds, its buttons and what it means for map reading in this guide."
when: mod:minimap-hd
---

## What it adds

**Minimap HD** (version 1.4) is a Cemu graphic pack that draws a small map in a corner of the TV picture, so you can read your position without swapping to the GamePad picture. It uses the game's own island, dungeon and treasure-chart artwork with a frame and a few icons.

- **On islands** it shows the island map, but only for islands the game counts as discovered. Elsewhere it shows a faded "?" icon.
- **At sea, away from islands**, it shows only the game's compass. There is no whole-ocean map in the corner.
- **While sailing with a Treasure Chart**, it can show the chart you pick beside the map, which makes lining up a salvage much easier (see [Treasure Charts and salvage](hb:07-sea-chart-and-salvage#treasure-charts-and-salvage)).
- **In dungeons** it shows the floor you're on once you've found that dungeon's **Dungeon Map**. Chest and boss markers appear once you also have the **Compass**, and opened chests follow the game's own rules. The floor follows whoever you control, including companions in flight.
- **In the Tower of the Gods and the Forsaken Fortress** it follows the game's own map type, also while aboard or swimming.
- It hides itself in menus, in first-person view, during cutscenes and while loading.

It changes nothing else: items, progress, drops and difficulty are the same with it on or off, and nothing is written to your save. The guide's directions use compass points, Sea Chart squares and landmarks, so they read the same either way; the corner map is a quicker way to follow them.

## Buttons

On foot:

| Button | What it does |
|---|---|
| **D-pad Left** | Show or hide the map |
| **D-pad Right** | Switch between compact and expanded |
| **D-pad Down** | In dungeons, zoom, and turn the map to follow the camera |

Aboard the boat:

| Button | What it does |
|---|---|
| **D-pad Down** | Cycle the sailing views: compass only, map, map plus a Treasure Chart |
| **L3** | Cycle through the Treasure Charts you own (the GamePad's chart list follows) |

In the Tower of the Gods, aboard the boat with its Dungeon Map, D-pad Down cycles the map's size or hides it and L3 zooms; D-pad Left and Right keep the cannon and salvage crane.

**D-pad Up is still the Wind Waker.** The D-pad map buttons exist only with this pack on.

The pack's options (in Cemu's graphic pack window) are opacity, a faded opacity while moving, a black background and a wind arrow. Keep the defaults. Changes need a game restart, so set them before you load your file.

## Known limits

- **It doesn't replace the GamePad picture.** The full Sea Chart, Fishmen's tips, item setting and **Save** are still on the GamePad picture (press L4).
- **No boat or Link marker on a Treasure Chart**, and it does **not** pick the chart that matches the square you're in: cycle with L3 until the right number shows. Triforce Charts appear only once they've been deciphered.
- **Undiscovered islands show nothing** but the faded "?" icon.
- **Dungeons need the Dungeon Map** before anything shows, and the Compass for markers.
- It supports only the **USA and European version 0** of the game on Cemu, which is what Setup installs. Don't update the game.
- Its author tested it through to the ending but doesn't claim every room and event. If something looks wrong, untick it in Cemu's graphic packs and restart: the route doesn't depend on it. Don't combine it with another pack that changes the HUD, such as Remove HUD.
