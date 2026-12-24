# Phase note — 10-crusader-tournament

Written 2026-12-23, Stage 4.

## Evidence
- Stock and prices (slot 4): data.md T2/T4; S002 B1050-1089. Prizes, DP, rank: T4 (17-21, 24).
- Routes and bosses: S001 L1216-1279, S002 B1091-1147 (Static Deathtrap mines with refilling ammo; Marathon nodes and hover pads; Reactor's three attacks, Holoshield blocks; Zombie Attack 2 min, barrel targets; Heavy Metal fire-ring posts stopped by EMP; Endzone barrier).
- Skill points: S003 L199-233 and disc text (Dead Again 50 zombies; The Bomb 15 barrels; Reactionary 30 s). Mini-Turret pack tip: S002 B440-443.
- Sixth DreadZone side win: Grist, Big Sleep (01), Perfect Chrome, Close and Personal (06) = 4, so the second Crusader side is the 6th.

## Decisions
- ra-time-for-some-real-action moved from Zombie Attack to Heavy Metal (it is the 6th side win in route order).
- Static Deathtrap and Marathon split into two steps.
- Reactionary: win first for the rank, then replay; later-story retry noted (no lowered difficulty).
- Pointer to 07-shaar-deathbowl-wrench-landstalker added after the Striker purchase (coordinator request).

## Verify
- `10-crusader-tournament-reactor` (ra-high-speed-hero): whether the 30 s win counts as a challenge finished within 30 s. Checked: data.md (no timer code traced), S001/S002/S003, RA page (no comment). Untried: play. Fallback: any challenge won inside 30 s.
- `10-crusader-tournament-heavy-metal` (ra-weapon-roulette): whether nine weapons' ammo lasts on Hero, and whether a wrench swing counts as equipping. Checked: sources and RA page (nothing on either). Untried: play. Fallback: Challenge Mode with the Harbinger and Megas (stages.md S08).
