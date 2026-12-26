# Phase notes — 22-four-sword-and-last-fusions

Research pass 2026-12-25 (batch 21–27), library and decomp only.

## Evidence per step

- Library check: MI-002 (library closes at the Four Sword); Reborn keeps it open (mods.md, reborn.diff). Librari fusion 084 can also be done at Lake Hylia (fid 84 list in `fusers.json`; S002 w-completing-the-four-sword).
- Four Sword and dark-castle opening: S001 6.1–6.2, S002 w-completing-the-four-sword and w-dark-hyrule-castle, S003 completing-the-sword / dark-hyrule-castle. Sources agree on order (King's beam → key, fake doors, four-Link block, Dungeon Map, exit). Global progress 9 set when the sword is placed (decomp `UpdateGlobalProgress`).
- Schoolyard PoH f126 (MinishPaths_HyruleTown, DATA-004): S002 heart #, S003 completing-the-sword; needs four-Link split.
- Late Forest Minish fid 77, min progress 9, list [random shared, 31, 18] (`fusers.json`); decomp `GetFusionToOffer` / `GetRandomSharedFusion`: the first slot offers a random still-open shared fusion and is skipped when none remain. Location from S002/S003 (house east across the water).
- Librari HC: fusion 018 opens the crack (world event Lake Hylia x152 y520); room LakeHylia Librari; S001 6.2, S003. Exit route per S002.
- Goron fusion 014 (fid 108 min 9, rightmost Goron) wakes Biggoron (VeilFallsTop x320 y104).
- Veil Falls: fusion 031 platform (x232 y664) → VeilFallsDigCave PoH f77 plus 50-shell chests (ROM chest data). Dock PoH f161 (VeilFalls_Main x152 y604) is the Flippers piece (S002 heart list #31).
- Reborn shield trade: reborn.diff BigGoron gate changed from GAMECLEAR to EZERO_1ST and timer to 10 frames; shipped patch not checked, so `verifyWhen="mod:reborn"` with an after-credits fallback.
- Tingle Trophy: 100 fusions then any Tingle brother (coverage.json; S003); kinstone drops stop after (EG-008, S002 postgame).

## Decisions

- **f161 mislabel:** coverage.json names f161 "raised platform (fusion 031)", but f161 is the dock piece reachable with Flippers (phase 11/18). The 031 platform piece is f77. I mapped f161 here as a catch-up line on the Veil Falls step; the main session should rename the coverage entry and move its primary mapping to whichever earlier phase visits the Veil Falls dock (route plan step for 18).
- The 18 shared fusions are collected on the Tingle Trophy step (the step that proves all 100 are done), not on the sweep step in 21.
- Biggoron's Small Shield trade in vanilla goes to 25 (needs the credits save).

## Coverage mapping

item-four-sword -> 22-four-sword-and-last-fusions-four-sword
poh-minish-paths-hyrule-town-f126 -> 22-four-sword-and-last-fusions-schoolyard
fusion-031 -> 22-four-sword-and-last-fusions-forest-minish
fusion-018 -> 22-four-sword-and-last-fusions-forest-minish
hc-librari -> 22-four-sword-and-last-fusions-librari
fusion-084 -> 22-four-sword-and-last-fusions-librari
fusion-014 -> 22-four-sword-and-last-fusions-biggoron-fusion
poh-veil-falls-dig-cave-main-f77 -> 22-four-sword-and-last-fusions-veil-falls
poh-veil-falls-main-f161 -> 22-four-sword-and-last-fusions-veil-falls
item-mirror-shield -> 22-four-sword-and-last-fusions-reborn-shield (Reborn only)
tingle-trophy -> 22-four-sword-and-last-fusions-tingle-trophy
fusion-024, fusion-045, fusion-053, fusion-054, fusion-055, fusion-057, fusion-060, fusion-068, fusion-070, fusion-071, fusion-078, fusion-080, fusion-083, fusion-085, fusion-086, fusion-088, fusion-095, fusion-096 -> 22-four-sword-and-last-fusions-tingle-trophy

## To confirm

- **Reborn: does Biggoron take the shield before the credits?**
  - Question: in the shipped Reborn patch, does Biggoron accept the Small Shield once awake (before the credits), and is the chew wait effectively instant?
  - Tried: reborn.diff (BigGoron gate EZERO_1ST, timer 10); Reborn readme and handbook notes in mods.md.
  - Untried: diffing the shipped BPS output against the source build; playing the patch.
  - Blocked: no patched ROM run in this environment. Step carries `verifyWhen="mod:reborn"` and an after-credits fallback. To be confirmed while playing.
