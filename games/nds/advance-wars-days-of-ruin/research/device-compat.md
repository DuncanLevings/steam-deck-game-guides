# Device compatibility: Days of Ruin on the Steam Deck

Nothing here is confirmed on the Deck. The DS setup is shared with the Pokémon Platinum pack: use [PD-01 to PD-20](../../pokemon-platinum/research/device-compat.md) for RetroArch on Steam with the DeSmuME core, the left/right screen layout, touch input, the save lockdown, button plan and clean exit.

## What differs for this game

| Id | Topic | State |
|---|---|---|
| AD-01 | Known issues in DeSmuME | Two old reports, both closed: [flickering terrain tiles](https://sourceforge.net/p/desmume/bugs/379/) (2009, fixed) and [slowdown over a long battle](https://sourceforge.net/p/desmume/bugs/408/) (2009, closed). Read as search extracts. No report found for the current RetroArch core or the Deck |
| AD-02 | Soft reset | L + R + Start + Select returns to the title screen (official manual). No RetroArch hotkey may use that combination |
| AD-03 | Saving | Autosave after a cleared map; save on the world map; Quick Save during battle, which overwrites the last one (official manual) |
| AD-04 | Screens and input | The battle map is on the **touch screen**, unit and terrain details on the top screen. Buttons do everything in battle: D-pad moves the cursor, A selects, B cancels or shows attack range, L jumps to the next unit that hasn't moved, R zooms, X switches the top screen, Start opens the map menu, Select shows the minimap (official manual). So give the touch screen the larger share of the layout. Settings and sizes: AD-06 |
| AD-06 | Screen layout | **Hybrid/Bottom, ratio 2:1, small screen 1:1px on, show both off, cursor always small off.** Lower screen about 853×640, upper about 427×320 on 1280×800. The defaults (3:1, 1:1px off, cursor on small screen) drop eight of nine pixels on the small screen and send taps to it. Arithmetic and evidence: [dual-screen play](../../../../docs/research/dual-screen-play.md) DS-01 to DS-05. Replaces the first setup text, which kept those defaults |
| AD-07 | Swap button | L2 remapped to Quick Screen Switch, which also removes the default lid-close on L2. R3 stays the reset. Saved per game, so the Pokémon packs keep left/right |
| AD-08 | Hacks for one screen | None found for this game (searches 2026-12-22). None needed: every battle action has a button (official manual) |
| AD-05 | Bringing the guide up over the game | As PD-19: unreported for this core. The game is turn-based, so nothing is lost on your own turn |
