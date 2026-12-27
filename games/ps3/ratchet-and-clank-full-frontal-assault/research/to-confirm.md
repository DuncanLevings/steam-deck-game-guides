# To confirm: Ratchet & Clank: Full Frontal Assault (PS3)

Stage 5 final pass, 2026-12-27. Every item below was retried with new approaches (`source-notes/final-pass.md`, `confirm-code.md`, the phase notes' To-confirm sections); what is left can only be seen on the Deck or on screen. No source is blocked and no relay request is open.

## Open

| Step | Open question | Tried | Untried |
|---|---|---|---|
| `00-setup-custom-per-game-config` | Deck frame rate solo and in split screen with Read Color Buffers and Strict Rendering on; whether the after-load freeze reported on the European disc (#20098) happens | RPCS3 compatibility and config databases, wiki and forum pastes, issue tracker, the one 2023 Deck report; nothing in the game files measures emulator performance | device (owner, while playing) |
| `00-setup-pads-sdl-player-1` | Whether the cleared PS binding stays cleared after restarts; whether L4's long press reaches RPCS3 | RPCS3 source, as in the A Crack in Time pack | device |
| `00-setup-background-input-off-pause` | Starting from a Steam launch option; pause on focus loss in Gaming Mode | RPCS3 source and options | device |
| `00-setup-app-switching` | RPCS3 surviving the guide's pause; sleep and wake; resume right after an autosave | R4 tested with another game; RPCS3 issue #12123 | device |
| `00-setup-how-game-saves-game` | Whether relaunching a planet resumes its partial progress at once or offers a choice | Level and global save scripts, text bank | play |
| `00-setup-retry-reset-routine-rpcs3` | Which main-menu label (PLAY or CONTINUE) carries on the campaign save | Text bank, Frontend menu constants | play |
| `00-setup-new-game-pick-hard` | Where DIFFICULTY sits in the lobby and whether Hard persists | 01.05 menu file (Normal and Hard only), executable readers of the setting | play |
| `05-zurgos-lair-play-co-op-split` | How player 2 joins split screen, and the "not supported at this resolution" message | Text bank (late-join and resolution strings), device-compat.md | play with the second pad |
| `11-weapons-to-v3-laggards-first-warmonger-14` | Whether the near outer sides of the Balkai key-node guard areas can be walked through | Guard volume bounds decoded from the placement data (final-pass item 8), refill code (20 s) | play |

## Resolved in the final pass (2026-12-27)

| Step | Question | Answer | Source |
|---|---|---|---|
| `02-hidden-city-of-balkai-7-wave-major-assault` | Wave 7 heavy units | Two upgraded Missile Minions (flyers), not tanks | `final-pass.md` item 1 |
| `03-plasma-harvester-weapon-used-least-once` | What Variety counts | A kill with each of 10 weapons, a melee kill and a Groovitron dance; lifetime counters | item 2 |
| `04-balkai-snow-storm` dance step | Elites for Dance Party | Not separate; 9 classes required | item 3 |
| `05-zurgos-lair-stuart-zurgo-qwark-mech` | Dan Johnson after a replay | Unlocks from saved medals at any time | item 4 |
| `06-korgon-defenseless` plan | Generator repair vs Defenseless | Does not break it | item 5 |
| `09-snow-storm-and-purchases-untimed-replay-buy-sell` | Refunds and the 25-purchase count | Full-refund sales take the purchase back; route rewritten (09, 12) | item 6 |
| `10-ironmadman-1-time-5-minute-boost` | When distance counts | Every frame; skill points pop mid-level | item 7 |
