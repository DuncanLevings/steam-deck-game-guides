# How it runs on the Steam Deck

Researched 2026-12-24 and 25. Not tested by the owner.

- **Valve:** Half-Life 2, Lost Coast and Episode Two are Verified. Episode One's own app is Playable, with an audio note (S002). The guide runs all of them from app 220
- **ProtonDB:** Platinum, 221 reports, 24 from a Deck (S003, `?device=steamDeck`, read in full 2026-12-25). Most Deck reports are from before or around the anniversary update
- **Runtime:** a native Linux version exists. One Deck player had crashes near the end, after which the game stopped starting; Proton 8 fixed it. Plan: native first, Proton as the fallback

## Known issues (Deck reports, S003)

| Issue | Reports | What helped |
|---|---|---|
| Audio crackles after sleep, whole Deck | 1 | Restarting the Deck |
| Gyro drifts after sleep | 1 | Restarting the game |
| Loud distorted audio, rare | 1 | Not said |
| Shadow glitches | 5 | Harmless |
| Lighting missing | 1 | Turning HDR back on |
| Game stuck after many quickloads in seconds | 1 | Restarting Steam |

Advice for setup: save and quit before sleep instead of sleeping mid-level. Wait for each quickload to finish.

## Controls (shipped layout, DATA-14)

| Button | On foot | Driving |
|---|---|---|
| R2 / L2 | Fire / second fire | Fire / second fire |
| A, B, X, Y | Jump, use, reload, last weapon | B leaves the vehicle, X looks behind |
| L1, R1 | Sprint, turn around | Boost, turn around |
| L3, R3 | Crouch (toggle), reset camera | Boost, reset camera |
| D-pad | Weapon groups 1 to 4 | |
| View | Zoom | Zoom |
| L4, L5 | Crouch (hold), jump | Second fire, boost |
| **R4**, R5 | **Gravity gun swap**, squad command | **Fire**, handbrake |

- **R4 clashes with the guide button** in all three button sets (on foot, driving, menus), so setup clears it in each. Fire stays on R2. Gravity gun swap needs a new home
- **No quicksave or quickload is bound.** The keyboard keys are F6 and F9, and Steam Input can put a key on a button. The pause menu's Save Game is the fallback
- Proposed: quicksave on L4 (crouch stays on L3), gravity gun swap on L5 (jump stays on A). No quickload button, so it can't be hit by accident

## Open

- What the button names in the file map to on the real Deck: upper right as R4 follows the Portal 2 finding
- How the game takes the R4 switch mid-fight. No report found
- Whether an F6 key binding works inside this layout. To check in setup
