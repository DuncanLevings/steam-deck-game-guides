# Phase notes: 07-dobbo

## Evidence used
- Route, Troopers, Hover Tank that can't fire into the room, four swings, Lunar City, facility, Glider course, Electrolyzer, 10,000 computer: S004 L2423-2531.
- Minirocket 50,000 (data T1). Armour vendor on Dobbo (S004 L2433-2437, F04); armour prices not in data (handbook shows "at the vendor"). Armour order risk: missables.md (R-A02 L244).
- Dukes Up / Robo Rampage: S004 L2470-2486, L4345-4356; F01. Combined in one fight.
- Old Skool: S004 L4337-4343; F01 (outside + inside; Lunar City visit resets Dobbo). Decomp (us2 `L09_003E46F8-cc.c`, v1 `L09_002F8BA0-scan.c`, `L09_003FEA48-g8.c`): the skill point fires when no live moby of five classes (Trooper, Hover Tank and three unnamed: 0xD57, 0xD30, 0xD90) is left in the level while a level flag is still set; the flag is cleared when one of those enemies is damaged by something that is not the hero or a "special" source. So: whole planet, one level load; failure resets on reload.
- Glider boost and bolt 1: S004 L2507-2522, L4065-4070, L4520-4531; F02 #18, F03 #5. Electrolyzer sequence: S004 section XIa (Dobbo 1).

## Decisions
- Bouncer bought here (from phase 06). Tetrafiber mapped here (ra-titan-s-training-suit), recommended.
- Added 07-dobbo-old-weapons-check (coordinator request).
- Old Skool done after Lunar City (fewer enemies per S004/F01).
- est 60m → 75m.

## Gaps
- Whether Lunar City can be refought if Dukes Up fails after a win (missables open item); the step tells the player to quit and load instead of finishing a failed attempt.
- Which "special" damage sources keep the Old Skool flag (assumed: the allowed weapons).
