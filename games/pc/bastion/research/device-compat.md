# Steam Deck

- Valve rates it **Playable**; ProtonDB Platinum, 36 reports (S003, read 2026-12-22).
- Runtime: native Linux build (FNA) or Proton. Deck reports are good on both. A desktop user found the X button dead and the picture stretched on the native build, fine on Proton. Several Deck players used Proton 9.0-4 without tweaks.
- **Proposal: Proton 9.0-4**, because its Deck reports are the most numerous. The native build is the fallback.
- Locked to 60 FPS; removing the cap breaks the game (S014). Players run it at 8 W.
- Known issues: rare crashes when changing area (two in about 8 hours) or leaving a Proving Ground; it autosaves on arrival, so little is lost. Rare audio faults fixed by a restart. White item names can be hard to read.
- Saves: automatic only, on returning to the Bastion or reaching a new area. Windows path `Documents\Saved Games\Bastion`, Linux `$XDG_DATA_HOME/Bastion`. Steam Cloud is supported. Switching between native and Proton may change the save folder: choose once, before starting.
- Not found: reports on freezing and resuming (the R4 guide toggle), sleep, or 1280×800 framing. `verified: false`.
