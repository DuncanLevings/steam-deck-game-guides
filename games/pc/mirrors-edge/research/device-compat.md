# How it runs on the Steam Deck

Researched 2026-12-24. Nothing here has been tested by the owner. Full notes are in the private `deck.md`.

- **Valve: Verified. ProtonDB: Platinum**, 303 reports. Default controls work, with the right button icons (S10, S11)
- **First launch:** the PhysX installer can hang or show a licence window. Accept it by touch, or start the game once in Desktop Mode (S10)
- **PhysX: off.** With it on, players report single-digit frame rates in gunfights and breaking glass (S10)
- **Frame rate:** the game caps itself near 62. Keep that cap, and set an OLED Deck to 60. Higher rates change some movement and enemy behaviour (S09, S13)
- **Screen:** the game is fixed at 16:9. Tweaks can fill the Deck's 16:10 screen. Whether the unmodified game shows bars or offers 1280×800 wasn't found
- **Saves:** `steamapps/compatdata/17410/pfx/drive_c/users/steamuser/Documents/EA Games/Mirror's Edge/TdGame/Savefiles`. **No Steam Cloud.** Deleting the game's compatibility data deletes the save (S12, S14)
- **Switching to the guide:** with PhysX on, losing focus can freeze the game (S12). With PhysX off, no report either way
- **R4:** the game has no use for it. Check that the chosen Steam layout leaves it empty
- **Leaving cleanly:** wait for the saving icon, then quit through the menus

## Applying Tweaks

| Route | State |
|---|---|
| Unofficial Linux build by Dwarf1er, 5.0.0-avalonia.1 | Runs in Desktop Mode and finds the game itself. New project, no independent Deck report |
| Official 5.0.0 on a Windows PC, then copy the changed files | The owner's PC has the game, build 252134. No source describes it. Untested |
| Official 5.0.0 inside Proton | Fragile in the reports read |
| No Tweaks | Works. PhysX off covers the performance problem. Only the full-height picture is lost |

Needed parts: unlocked aspect ratio, and the skip for the dead online login. Steam's file check should put the original files back.

## Setup phase plan

1. Install, first launch, PhysX licence
2. Video settings: PhysX off, 60 cap
3. Tweaks, if chosen
4. `00-setup-app-switching`: R4 test
5. Save check: take a checkpoint, quit, continue
