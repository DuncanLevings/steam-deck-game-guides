# Phase note: 05-silox-relay-and-pumps (Stage 4, 2026-12-27)

Evidence: `stages.md` ST-05; NS:597-640 (S001 Silox); P01:440-560; W070-W072, W026:52-54, W075:22, W014:171 and 190-201; Lua `haunted_city/global.lua:384-410` (fuel 45 on Legend, Vandal = 41 windows via `on_num_alive(breakable_windows, 41 - XAmount)`, XAmount 41 in `skillpoint.csv`); text bank (Vandal "breakable glass windows", Vote Gumblebrick "two statues at the start of the jetpack segment", Death Defying "less than 5m above the water for 10 seconds"); `vendor.csv` via D§4 (Nether Blades 16,000, Plasma Striker 45,000); CT (10 vendor objects on Silox).

## Steps
- `-break-window-you-pass`: W014:190-198 (cyan glass, four stretches); count from Lua. No coverage id here; `sp-vandal` closes in 06.
- `-take-holo-plan-behind`: NS:625, P01:446-450 (also the raritanium gap), W075:22.
- `-buy-nether-blades`: D§4; W073 (vendor at the end of the sewers) and NS:633 (vendor before the gunship) for the fallback.
- `-start-train` (new, story): P01:452-460, W070. Added so the train-station area ends on an action.
- `-take-gold-bolt-above`: NS:630, W026:52, W071 (Comet Strike for the bot).
- `-defend-relay-station` (new, story): P01:470-540 (23 s and 25 s cranks, gunship attacks), W071 (relay waves include a Voltanoid). Route puzzles in `:::plan`. Voltanoid scare as a backup for 04.
- `-destroy-both-gold-gumblebrick`: W014:201, Lua seg2_1:372 / seg5_1:145, text bank.
- `-hover-low-over-water`: text bank, W014:171. verify (which water).
- `-power-three-pumps-take`: W072 (pump positions, guards), NS:639-640, W026:54 (NE corner).

## Changes from the skeleton
- Two story steps added (`-start-train`, `-defend-relay-station`) for self-sufficiency. All planned ids and covers kept.

## To-confirm
- **Death Defying water on Silox.** Tried: S001, W014, W072, P01, Lua global.lua (no water volume named). Untried: play. The step points to Thram (part 10) as the fallback.
