# Device compatibility: Dual Strike on the Steam Deck

Nothing here is confirmed on the Deck. The shared DS setup is in the Pokémon Platinum pack: [PD-01 to PD-20](../../pokemon-platinum/research/device-compat.md) covers RetroArch on Steam with the DeSmuME core, touch, the save lockdown, buttons and clean exit.

| Id | Topic | State |
|---|---|---|
| DD-01 | Known issues | One old report: a 2010 DeSmuME forum thread on an invisible cursor and an all-red movement range in this game. A developer said a later version fixed the cursor and pointed to the depth comparison threshold for the rest ([thread](https://forums.desmume.org/viewtopic.php?id=3749), read as a search extract). No report found for the current RetroArch core or the Deck |
| DD-02 | Reset | Start + Select + L + R (S001). No hotkey may use it |
| DD-03 | Saving | After a mission, or **Save** on the map menu during one (S001). Three campaign slots (S008) |
| DD-04 | Screens | You play on the touch screen. In a DS Battle it is the main front and the top screen shows the second front or the intel screen; X switches between them (S001). Buttons do everything outside Combat |
| DD-05 | Layout | **Hybrid/Bottom, 2:1, small screen 1:1px on, show both off, cursor always small off.** Chosen because orders are given on the touch screen while the other front is only watched. At 2:1 the top screen is 427×320, so its map stays readable. Left/right (640×480 each) is the alternative for the DS Battles if it proves too small. Arithmetic: [dual-screen play](../../../../docs/research/dual-screen-play.md) |
| DD-06 | Swap button | L2 to Quick Screen Switch, which enlarges the second front and removes the default lid close. Whether you give orders for that front on the top or the touch screen is to be checked in mission 9 |
| DD-07 | Combat | Real time. Touch aims without turning, and both guides prefer it (S014, S015). On the Deck that means the touchscreen or a trackpad as a mouse. A and Y also fire |
| DD-08 | Guide over the game | R4, as for every pack. Turn-based modes lose nothing. **Pause Combat with Start first** (S001). In Time Survival the clock may keep running: pause behaviour is unknown |
| DD-09 | The patch | Applied to the ROM on a computer beforehand; the result has CRC-32 `39c17032`. No report on the Deck |
