# Steam Deck: Seeker of Fire 2

Evidence: web-research.md sections 7 and 8, the downloaded files, and the base pack's device-compat.md and mods.md. **Nothing has been tested on the owner's Deck.**

- Launch option (author): `WINEDLLOVERRIDES="dinput8=n,b" %command%`. Without it one Deck player ran the game with parts of the mod missing.
- Install (from the file layout): fresh game files, 2.1.5 main build into `Game`, then the `SeekerOfFire_2` folder of the 2.1.6 update over it. Leave out `SeekerOfFire_Seamless`. Delete any older copy first.
- `modengine.ini` in the owner's 2.1.5 download has `blockNetworkAccess=1` (read 2026-12-27). The web says 2.1.5 first shipped with 0, so setup still checks it.
- Texture and model quality must be High, or loading never ends or the game crashes.
- New character only. The save file is shared with the unmodded game: back it up before installing (a safety copy, not a way to undo play).
- Deck reports: stable with the Lighting Engine to the Bastille (2.0.7); frame drops then a freeze (2.0.5); a black screen at the first giant (2.0.8.3). None for 2.1.5 or 2.1.6. The game itself is Verified unmodded.
- Setup therefore starts with a launch test, a sleep test, and a "beat the first giant" checkpoint before many hours go in.
- Unknown: frame rate, whether achievements unlock with the network block on (check on the first one, Self Recollection, at character creation), the default jump button.
