# Phase note — 14-vindicator-tournament

Written 2026-12-23, Stage 4.

## Evidence
- Stock (slot 5): Harbinger 2,000,000, Time Bomb 250,000, Fission Lance 32,000, Beta Ravager 100,000, Go-Comet XR 75,000: data.md T2/T4; S002 B1306-1360 (advises leaving the Harbinger). Four bot weapons: Shield Link (01), Bogo (06), Range Warrior (10), Beta Ravager.
- Prizes 22-26, 39: T4. Routes and boss: S001 L1496-1566, S002 B1362-1416; Eviscerator Raider S003 L236-242 (green laser, kill the summoned enemies with the Flail too).
- Replay pay (half, quarter, nothing): data.md T4.

## Decisions
- Time Bomb on the Hunter Mine Launcher for now (S001 L1488).
- Freeze on the Flail for the boss is this guide's suggestion (S001 used Acid).
- Bolt check kept optional, with its done condition = the four items owned.
- est 50m; step sum 54m including the 10m optional grind.

## Verify
- `14-vindicator-tournament-bolt-check`: verify removed in the Stage 5 review (2026-12-23). Whether drops have covered the shopping list is the player's own bolt state, i.e. readiness, which the rules keep out of `verify`; the step already handles both outcomes (skip if the shop step is complete, otherwise replay for half and quarter prizes until the four items are owned). Drop amounts stay a planning budget in rates.md.
