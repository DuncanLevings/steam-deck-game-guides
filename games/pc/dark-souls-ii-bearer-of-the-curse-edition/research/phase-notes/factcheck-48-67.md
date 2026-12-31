# Fact check, phases 48 to 67

All 20 phases read against the mod data (item, enemy, lot, shop, boss and object tables, talk and map scripts) and the unmodded pack.

## Fixed

- `48-shulva-1-peace`: "three poison clusters" in the cave. Spawn table: no such creature within 25 m of the two corpses; the nearest is outside. Now "watch for poison creatures", no number.
- `49-shulva-sanctum-shard`: `verify` removed. Lizards 213013 at (-67,-14,-64), knight at (-50,-14,-70) and the shard chest 50355200 at (-43,-18,-76) lie together on the other side. The unmodded guide's sources give the right switch to the lizards.
- `49-shulva-sanctum-shaft`: `verify` removed. Ladders in the map files, and alpha-14 captions 57:00 to 1:00:08 show the player using them and finding a bonfire he calls new.
- `50-shulva-2-drop`: "healing stones" was wrong. Corpses: 3+3 Twinkling Titanite, 5 Small Smooth & Silky Stones, 3 Vine Balms.
- `52-brume-1-spear`: order of tries. capt-3 50:03 to 50:24 (1.0.x): the player jumps through the wall by accident, then has Sunlight Spear. Jump is now first. `verify` kept.
- `53-brume-idols-wedges`: text said the ring's alcove stands open and needs no explosion. Wrong reading: the door that sank (50360440, about -150,122,413) is another one, on the floor below. Wall part o36_9040_0002 still stands at (-158.9,127.4,418.2), in front of the corpse (-158,127,422), same model as the two walls in 52, and has lost its object number as they have. Rewritten: jump, roll, hit, then a barrel. Added what to do if it never opens. `verify` kept.
- `61-frigid-bonfire`: `verify` and the "if you find no bonfire" line removed. Bonfire object 50370675 moved from (-139,-24,-217) to (-303,-57,164), 3 m from the Human Effigies and 12 m from Vengarl's sign. A Nexus post of 6 June 2026 confirms it no longer stands by the coffin.
- `62-bell-watch-hunt`: `verify` removed. Script of m10_19: with covenant 6 (Bell Keepers) it draws 0 to 99 and sets the Mad Warrior's flag at 19 or less, so 20%. "Or less" follows from the same call in m50_35 (limits 0, 69, 99 tested in that order). When it is drawn again (each rest) is INFERRED. Players' guesses run from 10% to a third.
- `63-dragon-and-king-vendrick`: "nothing hurts him more than usual" contradicted his card (weak: Bleed).
- `63-dragon-and-king-scale`: the next playthrough brings back both fixed scales in Aldia's Keep, not one.
- `67-before-ng-fume`: "can't be made to bleed". Bleed resistance is 95, not 100.

## Counts confirmed

- Brume: 11 idols, wedges 6+4+1 = 11, 12 soul pieces (the twelfth from the Fume Knight). All running totals in 52 to 56 agree.
- Loyce knights: 4. Loyce Souls x5; Alsanna's talk script asks for 5, 15, 35 and 50, in that order. Rewards per lot 1788000 to 1788030.
- 67 kept and lost lists agree with `items.md` and `gates.md`.
- Mill sorceresses, nest odds, shop prices, trades, summon signs and boss cards: agree.

## Still open (`verify` kept)

- `52-brume-1-spear`, `53-brume-idols-wedges`: how the walls open in the current version. Tried: object and part tables, captions of two videos, Nexus posts, web search.
- `54-brume-2-fume`, `60-eleum-3-king`, `66-throne-nashandra`, `67-before-ng-fume`: look and timing of the new attacks. Captions don't describe them.
- `56-old-memory-enter`: no time limit. The one video's longest visit was about 11.5 minutes, short of the original 18.
