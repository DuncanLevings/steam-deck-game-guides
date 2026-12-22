# Steam Deck compatibility

All three games are one Steam app, so the full research is in [the first game's file](../../spyro-the-dragon-reignited/research/device-compat.md) (accessed 2026-12-21, sources S005, S006, S013, S014 there). Not tested on the owner's Deck.

Carried over unchanged:

- Verified and ProtonDB Platinum; default Proton.
- Windowed 1280x800, in-game cap 30, shadows Low.
- *Reignited* controls on the default gamepad layout, R4 left unbound for the guide.
- Autosave only, 3 slots. Don't close the game while the saving icon shows.

For this game:

- The known frame rate bug that blocks a level is in the first game (Alpine Ridge). No Spyro 2 level is named in that source. The cap of 30 stays so all three games share one setup.
- Above 120 FPS Spyro slides while standing still, so never play uncapped.
- **When to bring the guide up**: standing still on safe ground. Avoid it in speedways, on the Breeze Harbor trolley, during a powerup and in boss fights. Gaming Mode pauses the game; Desktop Mode doesn't.

## Planned 00-setup

1. Start the right game (existing step `00-setup-start`).
2. Display and frame cap.
3. Controls.
4. Bring this guide up with R4 (`00-setup-app-switching`).
5. Start a new save.

A player coming from the first guide already has steps 2 to 4 done; each says so.

## Open (on the device only)

- Frame rate at these settings; sleep and wake with this game.
