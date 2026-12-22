# Dual-screen games on the Steam Deck

How to play DS, 3DS and Wii U games on one 1280×800 screen. Researched 2026-12-22 for Advance Wars: Days of Ruin. **Nothing here is confirmed on the Deck yet.** Sizes are arithmetic, not measurements. The rules agents follow are in `docs/agents/research-and-sourcing.md` → Dual-screen systems.

## Choosing a layout

Ask what the player looks at while deciding, and whether the game needs touch.

| The game… | Use |
|---|---|
| plays on one screen, and the other holds details you read often | Hybrid with the main screen large, 2:1 ratio, plus a swap button |
| plays on one screen, and the other is rarely needed (a map, a status page) | Single screen at full size, plus a swap button |
| needs both screens equally, or needs touch often while you watch the other screen | Left/right |
| spans one picture across both screens | Top/bottom |
| is held sideways like a book | A rotated layout, or rotate the display. Check the buttons still make sense |

### DS sizes on 1280×800

| Layout | Main screen | Other screen |
|---|---|---|
| Single | 1067×800 | hidden |
| Hybrid 3:1 | 961×720 | 320×240 |
| Hybrid 2:1 | 853×640 | 427×320 |
| Left/right | 640×480 | 640×480 |
| Top/bottom | 533×400 | 533×400 |

On the 7-inch LCD Deck, 427 pixels is about 50 mm wide. A DS Lite screen is about 61 mm. At 3:1 the small screen is only about 38 mm, so 2:1 is the default choice when its text matters.

## DS: DeSmuME core (RetroArch on Steam)

From the core's source and option list ([libretro/desmume](https://github.com/libretro/desmume/tree/master/desmume/src/frontend/libretro)). The public docs page is older: it omits the ratio option and shows other values for the scale.

- **DS-01** The small hybrid screen is drawn by keeping one pixel in nine at 3:1, or one in four at 2:1, unless **Hybrid Layout: Scale So Small Screen is 1:1px** is enabled. Text is unreadable without it. Default: disabled.
- **DS-02** **Hybrid Layout: Ratio** is 3:1 (default) or 2:1.
- **DS-03** In Hybrid/Bottom, taps go to the small copy of the lower screen by default. Disable **Cursor Always on Small Screen** to touch the large one, and **Show Both Screens** to hide the duplicate.
- **DS-04** **Quick Screen Switch** (RetroPad R3) swaps the pair in use. Our packs use R3 for reset, so remap the switch to a free button. L2 is a good one: by default it closes the DS lid, which can put a game to sleep.
- **DS-05** Save layout and remap **per game** (**Manage Core Options** → **Save Game Options**, **Save Game Remap File**), because the best layout differs between games.
- **DS-06** One 2017 post reports a crash with the 1:1px option while a Scale2x video filter was on. No filter, no crash ([thread](https://forums.libretro.com/t/desmume-core-crashes-when-changing-hybrid-layout-scale-setting/9610)).

## DS: melonDS

- **melonDS DS core**: more choice, but it isn't part of Steam's RetroArch and has to be installed by hand. Up to eight layouts cycled with **Next Screen Layout** (R2). Layouts include large screen, hybrid, single and rotated; ratio 2:1 (default) or 3:1 ([options source](https://github.com/JesseTG/melonds-ds/blob/main/src/libretro/config/definitions/screen.hpp)).
- **EmuDeck's standalone melonDS**: hybrid by default, L4 or R4 swaps screens. Its profile **conflicts with our rules**: R4 brings up the guide, Select + R1 and Select + L1 are save states, and Select + Start stops emulation ([EmuDeck](https://emudeck.github.io/emulators/steamos/melonds/)). Unbind those before recommending it.
- Version 1.0 added multiple windows ([releases](https://github.com/melonDS-emu/melonDS/releases)), which a real second display needs.

## 3DS: Azahar

- Layouts: default (stacked), single, large screen, side by side, separate windows, hybrid, custom. **Large screen proportion** runs from 1 to 16 (default 4), and the small screen can sit in any corner, above or below ([settings source](https://github.com/azahar-emu/azahar/blob/master/src/common/settings.h)).
- Default keys: **F9** swaps screens, **F10** changes layout, and neither has a controller button. Bind swap to a free button through Steam Input.
- A custom layout can place both screens freely, which suits games with a wide top screen and a simple lower one.
- EmuDeck's older Citra page puts layout and swap on L4/R4 and L5/R5. R4 is ours, so rebind it. No current Azahar page was found there.

## Wii U: Cemu

- EmuDeck lists **Toggle Screens** (L4 or R4) and **Swap Screens** (L5 or R5) for native Cemu ([page](https://emudeck.github.io/emulators/steamos/cemu/cemu-native/), read as a summary). R4 needs rebinding.
- Showing TV and GamePad pictures together uses Cemu's **Separate GamePad View**, a second window meant for a second display ([Steam Deck HQ](https://steamdeckhq.com/tips-and-guides/how-to-play-wii-u-games-dual-screen-using-cemu/)). On the Deck alone, plan for one picture and a toggle.

## Hacks that remove the need for a second screen

Search per game. There is no general patch that turns a DS game into a one-screen game.

| Game | Hack | What it does |
|---|---|---|
| Zelda: Phantom Hourglass (US) | [Button Controls](https://github.com/swyfter/phantom-hourglass-button-controls) | Buttons for movement, menus and shops. The stylus is still needed for drawing and aiming, and the microphone in places. Tested by its author in melonDS DS |
| Zelda: Phantom Hourglass, Spirit Tracks | [D-pad patches](https://retrogamecorps.com/2020/09/24/guide-enable-d-pad-controls-on-the-legend-of-zelda-nintendo-ds-games/) | Older and smaller: movement and basic actions on buttons |
| Zelda: Ocarina of Time 3D | [Ocarina ReFramed](https://ocarinareframed.com/), single-screen edition | Moves items, gear, map and songs to the main screen. Its author tested it in Azahar |
| Zelda: The Wind Waker HD | [Minimap HD](https://github.com/Chironeyes/The.Wind.Waker.HD-Minimap.HD/releases) | Puts the map on the TV picture |
| Advance Wars: Days of Ruin | None found | Not needed: every battle action has a button |
| Pokémon DS games | [NoSplitNX](https://github.com/IamCarron/NoSplitNX) | Not usable: it runs only on a modded Switch |

## A real second screen

People attach a 7-inch portable touchscreen above the Deck with a magnetic stand ([XDA](https://www.xda-developers.com/steam-deck-ds-like-gaming-machine/)), then run the emulator with one window on each display. One other report, read only as a search extract, says this needs Desktop Mode. It's extra hardware, so mention it as an option and never make a guide depend on it.

## Not settled

- Which core version Steam's DeSmuME DLC ships, and so whether every option above is in it.
- Legibility of the 2:1 small screen on the device.
- Touch behaviour in Gaming Mode.
