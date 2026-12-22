# Steam Deck compatibility

Accessed 2026-12-21. Not tested on the owner's Deck. Applies to all three games: they are one Steam app.

## Rating

- ProtonDB: Platinum, 243 reports; Deck status Verified. [S006]
- Deck owners report it working without changes on Proton 9.0-4 and 10.0-3. [S006]

## Settings that matter

- **Frame cap**: some physics follow the frame rate. When the game's own cap is reached, the Green Druids in **Alpine Ridge** may not use their magic, and the level can't be finished. The fix is the in-game cap at **30**, or **Unlimited** with a cap set outside the game. [S005]. A search summary also mentioned wizards failing to open doors at 60; that is probably the same bug.
- Above 120 FPS Spyro slides while standing still. [S005], [S006]
- Jump height drops slightly at higher frame rates. [S005]
- **Display mode**: two Deck reports say Fullscreen performs worse. One uses Windowed or Fullscreen Windowed at 1280x800 and gets 60 FPS on Medium. [S006]
- **Shadows on Low**: one Deck report ties heavy slowdown while breathing fire in some levels (Sunny Flight first) to higher shadow settings. [S006]
- Stutter during level transitions is reported and doesn't affect play. [S006]
- Entering a Spyro 1 portal takes about 25 seconds on any hardware. [S005]

Working choice, for the gate: Windowed, 1280x800, in-game cap 30. PCGamingWiki names 30 as a fix for the druid bug, and a Deck owner reports playing at that cap. [S005], [S006] "Unlimited" plus SteamOS's own limiter is the alternative for 40 to 60 FPS.

## Spyro 3 frame rate effects

Recorded here once for the third pack. [S005]

- Slides in Crystal Islands and Haunted Tomb: turning is weaker at high frame rates.
- Fireworks Factory: the twin dragons bunch up and are harder to hit.
- Sparx levels: Sparx fires faster at higher frame rates.

## Saving and switching

- Autosave only, in 3 slots. [S014], [D001] A saving icon shows at the bottom right; don't close the game while it's visible (the game's own warning).
- Nothing in the default controls uses a back button, because the game only knows a standard Xbox pad. [D001] R4 is free unless a Steam Input layout binds it: use the default gamepad layout, not a community one.
- R4 switching and pausing were already checked on the Deck with another Proton game (guide-authoring.md). This game adds nothing known to break it.
- The game has no online play or timers that run while paused. Flight levels are the one place not to switch in Desktop Mode, where the game isn't paused.

## Planned 00-setup

1. Install, force nothing: default Proton.
2. Windowed or Fullscreen Windowed 1280x800, cap 30 in game, shadows Low, motion blur to taste.
3. Default gamepad layout, *Reignited* controls, R4 unbound.
4. Bring this guide up with R4 (`00-setup-app-switching`).
5. New save in Spyro 1; what autosave means and how to leave safely.

## Open (on the device only)

- Sleep and wake with this game.
- Frame rate at the settings above.
