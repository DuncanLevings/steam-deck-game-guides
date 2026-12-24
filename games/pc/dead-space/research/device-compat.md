# How it runs: streamed from the PC

**Owner's decision, 2026-12-23:** likely stream from the PC instead of running on the Deck. The setup phase is planned for streaming. The Deck settings stay below as a fallback.

## The PC

GeForce RTX 4090, Ryzen 7 7800X3D, 64 GB RAM, wired network, 1080p 120 Hz display (read 2026-12-23). Far above what the game needs, so High or Ultra settings are fine. The Proton choice no longer matters.

- Short freezes when entering new areas happen on powerful PCs too (S021). See mods.md.
- The Deck screen is 16:10 and the PC display 16:9, so expect thin black bars unless the PC switches to a 1280×800 mode.

## Streaming app

The owner doesn't want Steam Remote Play (2026-12-23). **Plan: Sunshine on the PC, Moonlight on the Deck.** Checked 2026-12-23 at each project's repository (S027).

| Host | State | Verdict |
|---|---|---|
| Sunshine | Actively maintained; stable release 2026-09-15 | **Use this.** It can set the PC display to the resolution the Deck asks for, if the display offers it |
| Vibepollo | Apollo's active successor by another developer; stable release 2026-11-19. Has a virtual 1280×800 display | Second choice, if black bars or resolution changes annoy |
| Apollo | Newest stable release 2025-07-13. Its code got the fix for a critical login bypass (GHSA-ph75-mgxh-mv57) in May 2026, after that release | Avoid until it has a new release |

Moonlight 6.2.0 (2026-10-04) is the Deck app. Keep Sunshine updated: it fixed several serious flaws in September 2026. Home network only, no router ports opened.

- Set the game to **borderless**, not fullscreen. Players report Alt+Tab freezing the game in fullscreen; one fixed it by leaving fullscreen (S028).
- Quitting Moonlight's stream leaves the game running on the PC, by design. The game is not paused.

## Where the guide opens

**Plan: guide and game both on the PC, swapped by one Deck button.** The owner's idea. Nothing below has been tested.

1. The guide runs as its own Chrome app window on the PC.
2. In Moonlight's Steam Input layout, a back button sends a key combination, which Moonlight passes to the PC.
3. A small AutoHotkey v2 script on the PC (v2 is installed) swaps the two windows. It can also **suspend the game while the guide is up**, which the Deck plugin can't do for a streamed game. Apollo's wiki describes the same method for stream disconnects, with one crash on resume in another program.
4. The guide reads the controller only while its window is active (app/src/lib/controller.ts), and touch reaches the PC through Moonlight.

- **Button: R4** (owner, 2026-12-23). R4 also triggers the Deck plugin, which would show "Game Guides is not running". The owner may change the plugin to ignore R4 while Moonlight runs. It can: its `toggle()` in `src/index.tsx` already lists the running apps by name, so it could return early when one is called Moonlight. If that isn't done, use L4.
- **Progress syncs between the PC and the Deck** when both are signed in with cloud sync on (docs/cloud-sync.md). Wait for Synced before changing device.
- If suspending upsets the game, turn that part off and open the pause menu before swapping.

**Alternative: guide on the Deck with R4.** Turn off the plugin's pause option, since freezing Moonlight may drop the stream (our inference). Open the pause menu first, because the game keeps running.

### Swap script: not built (owner, 2026-12-23: note it for later)

What it needs to do:

- Shortcut Ctrl+Alt+G, the same as the Deck's Desktop Mode toggle. Moonlight's Steam Input layout sends it from R4.
- Find exactly one Chrome window titled "Game Guides", with or without the browser suffix. Otherwise do nothing and say so.
- Guide not in front: remember the active window, bring up the guide, then suspend the game's process.
- Guide in front: resume the game, then bring it back.
- Always resume the game when the script exits or restarts, or when another window takes over. Only ever suspend a game, never the desktop or a launcher.
- Ignore repeats within 400 ms.
- Until it exists, open the pause menu and use Alt+Tab.

## Stream safety

- On Impossible there is no autosave. Save, then pause, before sleep or a long break.
- The game needs the PC and the home network. Saves live on the PC.

## Not found

No report covers this game with Moonlight. `00-setup` tests the swap 10 times, a suspend and resume, and a dropped stream, before run 1 and again before Impossible.

## Fallback: running on the Deck

Valve: Playable. ProtonDB: Gold, 267 reports, mixed on combat performance (S021).

| Setting | Value |
|---|---|
| Runtime | Proton 9.0-4 |
| Resolution | 1280×800, FSR 2 Balanced |
| Light quality | Medium, or Low |
| Shadows, reflections, volumetrics, depth of field | Low |
| Ambient occlusion | Off |
| Frame limit | 30 |

From S022 and S024. Uses Denuvo, so start it once online on each machine.

## Saves

Hard also autosaves; Impossible doesn't. Two players had autosaves that trapped or misplaced Isaac, so keep several manual saves on Hard.
