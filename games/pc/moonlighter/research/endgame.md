# End of the game, New Game+ and the DLC

Order that loses nothing (evidence in achievements.md, shop.md and dlc.md):

1. **First run, before the last boss:** keep deaths at 40 or fewer. Finish the town board and all base decorations before buying the DLC shop upgrade or any DLC decoration.
2. **Slime portals** on floors 1 and 2 of the four dungeons give temporary trick weapons. In the code, picking one up counts for Trick Weapon Collector.
3. **Between Dimensions** opens after the last boss and one night's sleep. Finish the lifts, trick weapons and the two DLC companions in this save.
4. **New Game+** clears companions, decorations, the town, discovered weapons and all DLC progress. It copies the save into another slot and leaves the original playable.

New Game+ comes in two strengths. Starting it after beating the Wanderer uses the harder one:

| | Before the DLC is beaten | After |
|---|---|---|
| Enemy health / damage | x22.17 / x7.5 | x102.17 / x90.5 |
| Weapon strength | x20.07 | x80.5 |

Relative to matching gear, the harder version is moderately tougher. **Plan:** make the New Game+ slot just before the Wanderer fight, go back to the first save, finish the DLC there, then play the New Game+ slot. The strength is fixed when the slot is made (`StartGamePanel::UpdateSlotToNewGamePlus`), so this gives the easier version and loses nothing.

The 10-hour clear goes in New Game+, where the clock restarts. The death counter doesn't appear to reset.
