# Phase note: 00-setup (Stage 4, 2026-12-27)

Evidence: research/device-compat.md ("Chosen runtime", settings table, fallbacks, open items); docs/research/steam-deck-delivery.md and app Help (R4 behaviour); text bank (difficulty menu, Game Options, lowest-difficulty rule); difficulty.md (Legend multipliers).

## Steps
- check-rpcs3-firmware-game: device-compat revised plan 1; old series freeze fixed 2026-10-02 (PR #19606); update file size from state/intake; 01.01 fixes the hidden Yerek gold bolt.
- set-per-game-config: device-compat settings table (Read Color Buffers, Vulkan, LLVM, XFloat default, defaults for ZCULL etc., never PS3 Native, 250% leak #18688); fallbacks (#20069 Accurate SPU DMA etc.). Performance overlay added for the 60 fps check.
- turn-unlock-fps-patch: patch file v1.2, Unlock FPS 1.0 for 01.01; half-Vblank cap; Vblank 120, Framelimit Off.
- install-sunshine-pc-pick: Sunshine docs (gamepad driver, Web UI, apps); command uses RPCS3 `--no-gui` plus `--fullscreen`; Desktop-app fallback.
- install-moonlight-deck-pair: Flathub Moonlight 6.2.0; combos from gamepad.cpp lines 419/451. L4 long press = Ctrl+R is a new proposal (unverified).
- map-sunshine-pad-as: XInput/DS4 handler, PS cleared.
- remove-save-state-routes: shortcut list from device-compat; savestates folder; boot-menu rules.
- app-switching (planned id was 00-setup-learn-habit-pause-game): project rule id 00-setup-app-switching; content per guide-authoring R4 rule plus the streaming pause-first habit.
- understand-single-autosave-retry: text bank (one save, New Game overwrites, saving icon); reset = Restart then Continue; PAL black-screen #7182 check.
- start-new-game-legend: text bank difficulty menu, lowest-difficulty rule; difficulty.md multipliers.
- check-patch-hash-rpcs3, check-game-timers-run: device-compat play checks; Pest Control 30 s on Legend from data/arena.json (device-compat still says 40 s; data wins).

## Decisions and route changes (for the coordinator)
- Used `00-setup-app-switching` instead of the planned `00-setup-learn-habit-pause-game` (project rule for new packs; stub note named it). No other file linked the planned id.
- device-compat.md says Pest Control 40 s; the arena data says 30 s on Legend. Worth correcting in device-compat.

## Gaps
- Sunshine and Moonlight menu labels follow docs, not screenshots.

## To-confirm
- 60 fps with the patch and per-game config on the owner's PC. Tried: patch notes, RPCS3 issue search. Untried: play.
- Game timers and physics at 60 fps (Pest Control stopwatch). Tried: patch notes, engine reasoning from ACiT. Untried: play.
- Sunshine command boot with `--no-gui --fullscreen` and the .iso path. Tried: docs. Untried: play.
- L4 long press sending Ctrl+R through Moonlight to RPCS3. Tried: none found. Untried: play.
- Stream survival while the Decky plugin pauses Moonlight; reconnect after sleep. Tried: delivery research. Untried: play.
- Title screen with a save present (old PAL black-screen issue). Tried: issue tracker. Untried: play.
