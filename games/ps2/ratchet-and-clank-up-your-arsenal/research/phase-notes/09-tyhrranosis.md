# Phase notes — 09-tyhrranosis

Research pass 2026-12-23, from the library only. Evidence: stages.md §B 9-10; S001 L2278-2470 (M18-M22); S002 B2394-2490 (planet, boss, back-gun tip); data.md T1 (Annihilator 150,000, Holo Shield 30,000, Flux Rifle 75,000 and 10 max ammo at V1, Suck Cannon 8,000), T2 (vendor rule; Holo Shield needs its own flag), T4 (Adamantine 60,000, x0.50); missables.md (Momma one chance).

## Decisions
- Adamantine step set to `recommended` (stub said required): armour isn't a 100% item and the vendor lets you skip tiers (data.md T4). grants/ifSkipped added.
- Added a required weapon check on the Phoenix (Suck Cannon and Flux Rifle), because both of this phase's skill/RA tasks need them and the Phoenix vendor lists both once Aquatos is visited (T2).
- Turret order follows S001 (right, left, underground, last). S002 has the same four with a different description of the last one's map corner; the Al trophy location is top right in both (S001 L2440-2450, S002 B3804-3813).
- Sharpshooter: S001 says Skrunch shoots tower gunners from the Turbo-Slider; the step tells the player to get out at once so the kills are theirs. Fifth tower in the water counts (S001 L2400). Flux ammo only from vendors (S001 L2404).
- Annihilator and Holo Shield purchase placed at the north-road vendor (S001 says refill there), before the boss so the Annihilator helps.
- Momma: retry by quitting to the save before she dies (pause → Options → Quit Game, 00-setup-saves), so the one-chance Suck Cannon shot can be retried without dying.

## Verify
- `09-tyhrranosis-vendor`: when the Holo Shield Glove is listed. S001 lists it at M23 (after Momma), S002 on Tyhrranosis; T2 shows a separate flag (0x14271D) that wasn't traced. Tried: both guides, data.md T2. Next: watch the vendor list on arrival and after the boss.
- `09-tyhrranosis-momma`: where a Suck-Cannon-sized Tyhrranoid first appears in the fight. Both guides mention small Tyhrranoids only in the missile-chase corridor (S001 L2462, S002 B2477-2481); no source describes the achievement. Tried: S001, S002, R-A01 (no comments). Next: check the first room in play.

## Verify pass 2026-12-24 (game data)
- `09-tyhrranosis-vendor` settled: the Holo Shield Glove's vendor flag 0x14271D is set only in the death routine of Tyhrranosis's single class-6623 object (Momma Tyhrranoid; 09:0x3BAB54), data.md P3-5. Step now buys the Annihilator here and the glove at the first vendor after Momma (Daxx at the latest). `achievement=` unchanged.
- `09-tyhrranosis-momma` still open (needs play).
