# Device compatibility: Dolphin on Steam Deck

Nothing here has been tested on the owner's Deck.

| ID | Finding | Evidence | Status |
|---|---|---|---|
| DC-01 | Rated playable (4 stars) in Dolphin | S002 | settled for Dolphin generally |
| DC-02 | The game can hang or crash between the last base and the team screen of the final chapter when more than about 68 units have joined. Workaround: emulated CPU clock at exactly 6% during the scene before it (issues 4709, 9664, the latter with RFEE01) | S002, bug tracker | still listed for current builds, 2026-12-24; not tried on a Deck |
| DC-03 | Anisotropic filtering draws lines on faces | S002 | reported |
| DC-04 | The transfer has worked in Dolphin with two US discs. Reported failures were region mismatches | S009 | old desktop reports |
| DC-05 | With a GCI folder as the memory card, Dolphin also loads other games' saves from the same region's folder, unless a current-game-only option is set or the card is nearly full. So a Path of Radiance save should be visible | S010 source, read 2026-12-24 | read in code, untested |
| DC-06 | No report of the transfer on a Deck, on Linux or on a recent build | Searches 2026-12-24 | **unproven: check in Setup** |
| DC-07 | Early US discs could freeze when the card held an Easy Path of Radiance clear; later prints fixed it | S006 | whether Rev 1 is the fixed print is presumed. No Easy save is planned |
| DC-08 | Plays with a Wii Remote, Classic Controller or GameCube controller. Map the Deck to only one | S002 | settled |
| DC-09 | EmuDeck's defaults put a GameCube controller in port 1 and use dual core and Vulkan | S012 | configuration read, not run |
| DC-11 | No soft-reset button combination was found. A reset is Dolphin's own Reset, or Home menu then Reset (reported in Dolphin issue 8328) | search 2026-12-24 | check in Setup |
| DC-10 | A Deck video exists but gives no settings detail | S003 | weak |
