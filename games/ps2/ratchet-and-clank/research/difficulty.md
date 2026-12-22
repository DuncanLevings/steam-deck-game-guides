# Difficulty — Ratchet & Clank (2002)

Owner decision (intake, 2026-12-21): the game has no difficulty menu. "Max" = a normal story run, then **Challenge Mode** for the rest of 100%.

## What Challenge Mode does

| Claim | Finding | Evidence |
|---|---|---|
| C-CM-1 | Starting it: after beating the final boss, save "for challenge"; the game restarts from the beginning keeping bolts, weapons and most items. A per-slot counter records how many times. | decomp `src/game/ui/pause.c:4767, 5473-5586, 7234-7262`; S007 F06 |
| C-CM-2 | Enemy bolt drops are doubled, and the cap on a single drop's scaling is 1,000 instead of 500. | decomp `src/overlays/shared/moby_path_and_manipulators.c:106-130` |
| C-CM-3 | **Settled: Challenge Mode does not make enemies tougher.** On the owner's disc, every code reference to the two Challenge Mode flags (US 0x15EEA0 / 0x15EE20; 460 hits over the executable and all 19 level overlays, each overlay SHA-1-validated) sits in an explained function: restart and save bookkeeping, Goodies menu flag, movie/cutscene skipping, autosave-icon popup, cheat-code entry, bolt drops ×2 (cap 1,000), teleporters and gold weapon cases. None touches enemy health, damage, count or AI. Fandom's "tougher enemies" claim is wrong for this game. | D001 + decomp; `source-notes/data/levels/challenge_xrefs.txt`; tools/dec/mips.cjs |
| C-CM-8 | Cheat codes can only be entered once a Challenge Mode run exists (`scan_hero_input_sequences` checks the flags). | same scan |
| C-CM-4 | The Novalis gold-weapons teleporter appears only once `challenge_mode_count` > 0. All 10 gold weapons are sold only in Challenge Mode (Gemlik room sells 5 before). | `gold_bolts_and_teleporters.c:1636`; S007 F04 |
| C-CM-6 | What Challenge Mode keeps: gold weapons, a listed subset of items (`preserved_item_available_indices`; which gadgets are reset is not yet decoded), ammo, every gold bolt flag, quick select, vendor stock, skill points, cheats, Goodies, bolts, Premium/Ultra Nanotech (max health 5/8). The run counter goes up by one. | decomp `src/game/ui/pause.c:7195-7262` (`load_level_zero_preserving_progress`) |
| C-CM-7 | The post-win "go back" option reloads the save from before the final level, keeps the final level's gold bolts, skill point index 29 and Goodies, and sets `challenge_mode` = 1, so the doubled bolt drops of C-CM-2 also apply in that post-game state. Decomp comment marks the reading as assumed. | `pause.c:4720-4770` |
| C-CM-5 | Goodies menu unlocks with Challenge Mode (or the post-game time warp). | `pause.c:178`; S007 F05 |

## Consequence for "max"

C-CM-3 holds: Challenge Mode is mostly a power and bolt pass, not a harder one, and the only harder setting available is a self-imposed rule or a mod. The owner rejected the OpenRAC Difficulty mod at intake; the question goes back to them at the gate with this evidence.

Other in-game levers the guide should respect without being asked: health is a fixed count of hits (4, then 5 with Premium Nanotech, 8 with Ultra Nanotech; every hit costs exactly one, S007 F06). Dying only costs ammo and returns you to the last checkpoint.

## Open
- None for C-CM. The meaning of "max" goes back to the owner (gate).
