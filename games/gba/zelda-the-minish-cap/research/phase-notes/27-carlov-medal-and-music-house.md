# Phase notes — 27-carlov-medal-and-music-house

Research pass 2026-12-25 (batch 21–27), library and decomp.

## Evidence

- Last-ten cost: about 164 draws vanilla (floor 6%), Reborn about 56, DE about 58 (formula as in phase 25).
- Carlov Medal at 136 owned; afterwards shells stop dropping and selling and shell chests give Rupees (EG-008, decomp `figurineMenu.c`).
- **Glitched figurine (to-confirm item) — resolved by decomp trace.** In `figurineDevice.c` the shown chance is 0 once every available figurine is owned, but the hidden floor is applied at the draw anyway. A winning roll then searches for an unowned figurine, finds none and leaves the result index at the random start (1–128). `figurineMenu.c` then sets that figurine's owned bit without raising the figurine count, so the count stays one short of 136 and the Medal never triggers. Nothing is written to the save until the player saves, so a soft reset without saving undoes it. The step tells the player never to draw when Carlov says there's nothing new, and to soft reset without saving if it happens. The main session should close the to-confirm entry with this.
- **Herb** (decomp `sittingPerson.c`): first talk sets an intro flag; the house opens when every figurine 1–130 is owned, with or without the credits (sources say 136 after the credits; the data wins). Talk twice. House contents: PoH f180 (DATA-004) and three 200-Rupee chests (S002 w-postgame, S003).
- Phonograph: 28 tracks before the credits, 52 after; Yes to start, Up/Down, A, B (S003 phonograph, endgame.md).
- Strongest-state list from coverage.json groups and endgame.md (20 hearts, 8 scrolls + 3 upgrades, 999/99/99, 4 bottles).

## Decisions

- All 136 figurines and the Medal map to the last grind step (a full set is only guaranteed there); grind steps in 25 and 26 collect nothing.
- Herb's step stays `recommended` and is reachable even if the Medal grind is skipped, as long as 1–130 are owned.

## Coverage mapping

figurine-001 … figurine-136 (all 136) -> 27-carlov-medal-and-music-house-carlov-medal
carlov-medal -> 27-carlov-medal-and-music-house-carlov-medal
poh-house-interiors3-figurine-house-f180 -> 27-carlov-medal-and-music-house-music-house

## To confirm

None. (The glitched-figurine item is resolved above.)
