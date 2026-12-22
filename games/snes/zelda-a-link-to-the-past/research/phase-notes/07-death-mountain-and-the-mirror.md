# Phase notes — 07-death-mountain-and-the-mirror

Research pass 2026-12-21, from the library.

- Hoarder (Spider Bonus): zelda3 `Sprite_17_Hoarder` / `Sprite_Hoarder_Frantic`. Once uncovered it drops a rupee every 32 frames; the seventh is red (sprite 0xDB when the drop count reaches 6), twelve in all, then it leaves. 2 HP, so one Fighter's Sword slash kills it; contact damage 0. Placement: screen 0x0A (Death Mountain foot, where the old man's cave entrance is) has a covered hoarder (sprite 0x17) at x 0x0E0, y 0x160 in both phase lists (usdasm bank_09). S041 names the rock in front of the mountain cave. Fallback: two rock hoarders (sprite 0x3E, Glove) on screen 0x3A by the silent man.
- Cave and escort: S002 ch.4 4.1 directions (east, south fork, north path, old man; right; down and out); S001 agrees in brief. Pits return you to the start (ST-051). Free heal on revisits (ST-051). Mountain restart point once reached (SY-091).
- Ledge-cave heart: room 0xEA (heart-pieces.json, entrance "Spectacle rock" on screen 0x03). Directions S002 ch.4 and S002 wiki #10; Glove rocks inside ST-052.
- Spectacle Rock heart: warp tile among three boulders, west to the two diamond outlines, right one, mirror (S002; S001 agrees). Bunny without the pearl (ST-056). Mirror leaves a return portal (SY-037).
- Coverage: spider-bonus (spider); mirror-world + item-magic-mirror (old-man); poh-04-dm-ledge-cave (ledge-heart); poh-03-spectacle-rock (spectacle-heart).
- Redux: the stub's MD-054 note doesn't apply here. The swapped caves are entrances $1E/$1F with rooms 0xEF and 0xFF, which entrances.json places on screen 0x05 (east Death Mountain, the Paradox cave), not on the west side this phase walks; the patch's own comment says "West" but the decoded rooms say east. No variant written. The phase that first enters the Paradox cave needs it.
- Nothing marked verify.
