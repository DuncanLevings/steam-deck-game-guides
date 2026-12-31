# Steam Deck compatibility

Status: researched 2026-12-30, **not tested on the owner's Deck.** Rated well, but with real problem reports since version 5.

## For

- Valve: Deck Verified, all four checks passed (controls, glyphs, text, performance) [S7]
- ProtonDB: Platinum. Native Linux build, Deck players mostly report no tinkering [S1, S8]
- The scripts have a "Pause Game When Out of Focus" option [D1]. Turn it on for Desktop Mode, where R4 doesn't pause the game.

## Against

| When | Report | Source |
|---|---|---|
| Dec 2026 | Crashes after a few minutes | S22 |
| Oct 2026 | Starts at 90 fps, falls to 15 then 8 within minutes. SteamOS. No fix in the thread | S23 |
| about Sep 2026 | Crashes often, only since a recent update | S8 |
| Jul 2026 | Doesn't start. The developer suggests changing the renderer | S24 |
| May 2026 | Lag spikes in the second half of a Dense Iron run while moving in the mine, otherwise 60 fps | S25 |
| Apr 2026 | Buttons pressed during startup can leave all input dead until a restart | S22 |
| Apr 2026 | Crashes often; another player had none for hours and suggests verifying files or another Proton version | S26 |
| 2022–24 | Small text; docked controller problems; "automatic detection of preferred gamepad" broke the controls | S8, S22 |

## Planned 00-setup

1. Native build first, all files verified. Don't press anything while it starts.
2. If it doesn't start or runs badly: launch option `--rendering-driver opengl3` or `--rendering-driver vulkan`, both from the developer's pinned post [S27]. One 2024 player lost the resource sprites on OpenGL, so check that iron is visible.
3. Then try a Proton version.
4. Frame limit 60. If late runs stutter, turn on render at half resolution and reduced particles (both named by a player in S25; whether they help is not reported).
5. Leave "automatic detection of preferred gamepad" off.
6. **Test run:** one full small-map run before any long run.
7. The game saves at each wave, so a crash should cost at most one cycle [D1, U-12]. After the relic is delivered it no longer saves.

## Unknown

- Behaviour when R4 freezes and resumes the game: no reports found. It uses no online connection in single player.
- Late frame rate on huge maps in 5.0.8.
- Whether saves carry between the native and Proton builds.
- All three need the owner's Deck.
