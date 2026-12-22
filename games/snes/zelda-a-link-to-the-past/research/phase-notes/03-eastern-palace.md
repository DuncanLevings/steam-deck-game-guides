# Phase notes — 03-eastern-palace

Research pass 2026-12-21, from the library.

- Route: S001 Eastern Palace (rooms 1A to 2E) and S002 ch. 2.2 agree room by room; stages.md ST-023 to ST-027.
- Chests (chests.json): 0xB9 100 rupees, 0xAA Map, 0xA8 Compass, 0xB8 Big Key, 0xA9 Bow (big). Five in all (DA-012), so the Bow is the fifth and `all-quiet-on-the-eastern-front` fires there.
- Keys (DA-040): pot in 0xBA (S001 1M "one of the jars", S002 "top-right pot"), Eyegore in 0x99 (S002 says the right one).
- Enemies (sprites.json, US): green Eyegore 16 HP, Fighter's Sword 2 (8 slashes, matches S002), arrow 64 (one arrow); red Eyegore 8 HP, sword none, arrow 4 (two arrows, matches both). Arrow pots: room 0xA9 three × 5 arrows; more in 0xD8, 0xD9, 0xDA (pots.json).
- Boss: Armos Knight 48 HP, arrow 16 (3 arrows), boomerang 1, contact 4/8 heart (sprites.json, DA-005). zelda3 `Sprite_53_ArmosKnight`: when one knight is left, every knight's health is set back to 48 and the last uses the crusher (leap) routine. So the red knight needs 48 boomerang hits; S041 agrees ("a lot of hits"). S002's "16 sword hits each" (C-10) is not used; data says 12 Fighter slashes.
- Achievement split: the stub put five coverage ids on the boss step. The two challenge achievements are earned in the fight and stay on `03-eastern-palace-boss`; the pendant pickup is a new step `03-eastern-palace-pendant` with `pendant-of-courage`, `hc-eastern-palace`, `pend-pendant-of-courage`. `toying-with-the-red-knight` also requires collecting the pendant (S040 text), said in the pendant step.
- New steps: `03-eastern-palace-big-key`, `03-eastern-palace-upper`, `03-eastern-palace-pendant`. Planned ids kept (phase 34 links to them).
- Save before the boss: in a dungeon, a reload starts at the entrance (handbook 01-basics). The walk-back path follows S002's compass-room route to the hall floor.
- Redux: pendant colour swap (MD-060) concerns Wisdom and Power only, not the green Courage pendant, so no variant here. L/R item switching (MD-010) as a variant in the boss prep. Eastern Palace graphic changes (MD-057) need nothing.
- est raised 45m → 50m (sum of step budgets).
- Verify: none.
