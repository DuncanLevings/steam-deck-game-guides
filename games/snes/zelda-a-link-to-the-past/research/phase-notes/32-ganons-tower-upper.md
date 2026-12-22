# Phase notes: 32-ganons-tower-upper

Research pass 2026-12-21, from the library.

- **Route.** S001 (floors 3–7, Agahnim) and S002 (13.2) agree room by room; S041 for the last chests and the Agahnim hammer method.
- **Chests.** 0x1C big key room 3 (big key, arrows, bombs), 0x8C Red Mail, 0x3D 3 (bombs x2, key), 0x4D Moldorm chest (20 rupees). Together with 19 in phase 31 that's 26. The Moldorm chest is the last one, so `boarglary` + `chests-ganons-tower` go on `32-ganons-tower-upper-chests`.
- **Doors.** The third-floor door above the corridor (0x6B north) and the top-floor door to Agahnim (0x1D north) are big-key doors (type 0x1E), not small-key doors; written that way. Small keys on this phase: sixth-floor drop and chest in, sixth-floor west door and Moldorm-ledge door out. Full accounting in the phase 31 notes.
- **Room data (bank_09 sprite lists).** Fairies: 0x1C four (B1 fairy room), 0x5C two (cannon-bridge room). Floor 3 "Goriyas" are sprites 0x83/0x84 (one green, five red): red only from arrows (4 dmg, 8 HP) or silver arrows. Floor 4 is 0x5D/0x6D Stalfos and Zazaks; Hammer 8 one-shots each.
- **Swordless.** See phase 31 notes. Moldorm: three Hammer hits on the tail. Agahnim: Hammer reflects. No Ether: the fifth-floor hidden path is written with the Somaria-block probe that S001 suggests for the first-floor dark room.
- **Agahnim hit count.** Not written: S002 says five hits, while data gives 96 HP and 16 per reflected ball (six).
- **Red Mail damage.** ST-127/S003 "one quarter"; DA-003 shows it holds for most contact groups but not all, hence "most enemies".
- **Redux.** MD-024 tunic chest: Ice Palace taken first, so this chest gives red. MD-022 not relevant here.
- **Coverage.** eq-red-mail (red-mail), boarglary + chests-ganons-tower (chests), bringing-a-hammer-to-a-magic-fight + boss-agahnim-ganons-tower (wizard), jack-of-all-trades (new `-swordless`), true-culprit (new `-pyramid`). ferdinand-magellink + mapcompass-all moved to phase 31.
- **Skeleton changes.** New: `-floor-3`, `-floor-4`, `-lanmolas`, `-floor-5`, `-floor-6`, `-swordless`, `-pyramid`. `-climb` is the Moldorm fight; `-chests` is the last chest plus the climb to the top floor.
- **Verify.** `32-ganons-tower-upper-floor-5`: the hidden path's shape and where a fall lands (no Ether swordless; neither walkthrough maps it).
