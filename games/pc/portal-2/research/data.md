# Game data

Portal 2 build 27196539, read 2026-12-24 with `source-notes/tools/lib.mjs` (git-ignored). Nothing is encrypted: `pak01_dir.vpk` in `portal2`, `portal2_dlc1` and `portal2_dlc2`, and plain entity text in the `.bsp` maps.

- DATA-01 Achievements: `portal2_dlc2/resource/portal2_english.txt` names 50, 29 single-player and 21 co-op. Steam shows 51: the extra one is Talent Show (co-op)
- DATA-02 Challenge mode: `portal2_dlc1/challenge_maplist.txt`, 51 single-player and 48 co-op maps
- DATA-03 Commentary: 44 `*_commentary.txt` files, 82 points. The game's own text says you can't save in commentary mode
- DATA-04 Story: 9 chapters plus credits
- DATA-05 Deck layout: `steam_input/controller_gyro_neptune.vdf` puts Use on the upper right back button (R4), which clashes with the guide button
