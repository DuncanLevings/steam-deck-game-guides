# Phase note: 07-kragg-silver-cup (Stage 4, 2026-12-27)

Evidence: `stages.md` ST-04; arena tables (`data/tables/arena.txt`, `arena.json`, pack `data/arena.json`): order, prizes, Legend timers (To the Skies 65 s, Like a Flying Lombax 95 s, Zero Hour Blitz 110 s); NS:470-506; P02:240-245; W014:236; `confirm-code.md` §6 (Snowman City fails on any hero damage not from the Winterizer); EN (Winged Demon arena variant 250 HP); text bank ("Shoot the Gargathon's horns to take them out quicker").

## Steps
- `-buy-winterizer-mr-zurkon`: D§4 (Kragg vendor), NS:425.
- `-win-skies-put-through`: arena data; NS:472-494. verify for the To the Skies prize display (C-ST2).
- `-win-zero-hour-blitz`: arena data, NS:495-501, `confirm-code.md` §6. Fallback: win normally, replay Winterizer-only.
- `-beat-rabid-gargathon-scare`: NS:502-506, P02:245, W017:121-123; Winged Demon class scare (`confirm-code.md` §5).

## Changes from the skeleton
- None.

## To-confirm
- **To the Skies first prize on screen** (5,000 in data vs 8,000 in two guides; C-ST2). Tried: arena script, `confirm-code.md` §8 (story ×1). Untried: play.
