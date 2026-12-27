# Phase notes — 29-fishing-journal-and-lures

Research pass 2026-12-26 (batch 23–30).

- **Journal rule settled from the decomp:** only bobber catches log the Fish Journal. D01 `d_a_mg_rod.cpp`: `dComIfGs_addFishNum` is called only from `uki_catch` (the bobber catch). S050 and SY-111 agree that lure catches go to Hena's tank.
- **Hylian Loach journal entry:** S050 calls the loach lure-only (that's the big one in Hena's tank); S004 says young loaches come up on the bobber in the Kakariko Graveyard pond. Data supports S004: fish actor param 102 maps to `GEDOU_KIND_RI_2` (journal slot 1); the only species placed in Zora's Domain (F_SP113) is param 105 (slot 4 = Reekfish by elimination), so slot 1 = Hylian Loach. Param 102 fish are placed in Kakariko Graveyard (F_SP111, 9), Lake Hylia (11), a lake grotto (D_SB09) and Lakebed Temple. Slot order (D01 `d_a_mg_fish.cpp`): LM bass 0, RI loach 1, NP pike 2, CF catfish 3, KS reekfish 4, BG greengill 5.
- Lake Hylia (F_SP115) holds params 100, 101, 103, 104 (greengill, bass, pike, catfish) for the bobber fallback; Ordon (F_SP103) is mostly catfish (104).
- Sinking Lure: RC-09 (code conditions), S001, S004; spots flipped for Hero Mode, same as handbook 14.
- Rollgoal 1–8: S001 fishing guide and mini-games (5/10 Rupees, Frog Lure at 8, next board on re-entering the hut), S004 (Frog Lure at 8). Re-entry rule is single-source (S001); the decomp's board actor reads the level only when it is created (D01 `d_a_mg_fshop.cpp`, event reg read at create), which fits it.
- Order differs from the stub (lures before Rollgoal) so phase 30 continues at the board.

## Coverage mapping

fish-hylian-loach -> 29-fishing-journal-and-lures-loach
fish-greengill -> 29-fishing-journal-and-lures-journal-fish
fish-hyrule-bass -> 29-fishing-journal-and-lures-journal-fish
fish-ordon-catfish -> 29-fishing-journal-and-lures-journal-fish
fish-hylian-pike -> 29-fishing-journal-and-lures-journal-fish
lure-sinking -> 29-fishing-journal-and-lures-sinking-lure
lure-frog -> 29-fishing-journal-and-lures-frog-lure

## To confirm

None.
