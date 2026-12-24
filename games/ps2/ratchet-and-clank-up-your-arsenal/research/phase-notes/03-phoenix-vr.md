# Phase notes: 03-phoenix-vr

Research pass 2026-12-23 (Stage 4).

## Evidence used
- M06-M07 (cage, bridge briefing): S001 L1322-1343. Briefing = Marcadia coordinates (stages.md §3).
- Phoenix features: S002 B1806-1860 (armour vendor east side, Trophy Room viewer on Triangle); ship vendor left of the hangar entrance (S001 L6937-6939); VR Deck from your room, first door on the right (S001 L1397-1400).
- Prices: Suck Cannon 8,000, Infector 18,000 (data.md T1); Magnaplate 10,000, x0.67 damage (data.md T4).
- VR: unlock chain S001 L1413-1428; prizes and repeat pay data.md P2-4; time limits 60 s / 90 s (3,600 / 5,400 frames, data.md P2-4); Shocker = Shock Blaster, Wrench Beatdown = wrench (P2-4). Tactics S002 B1993-2038. Titanium Bolt in the arena middle after Nerves of Titanium (S001 L1431-1436). Free ammo by quitting a challenge (S001 L421-436).
- Path of Death return runs have fewer enemies (S001 L1287-1289).

## Decisions
- VR before shopping (6,000 bolts of prizes help pay for Suck Cannon + Magnaplate). Suck Cannon and Magnaplate required; Infector recommended.
- Ship parts left for the story cleanup (paints need skill points).
- New area: **Florana return for `ra-path-of-death`** (moved from 02, see 02 notes), also the retry for Squeaky Clean and Skreeducks. Never restart by falling (a death).
- est raised 60m → **70m** (steps sum 65m) for the Florana trip.

## verify
- `03-phoenix-vr-tour`: ship part prices from S001 only (data.md P2-10 couldn't read the list). Informational; buying is in the story cleanup.
- `03-phoenix-vr-path-timed`: no on-screen timer is mentioned and the timing points for RA's 42 s aren't stated; how to get back to the start after a run isn't described. Tried S001, S002, R-A01.

## Verify pass 2026-12-24 (game data)
- `03-phoenix-vr-tour` settled: ship upgrade table 01:0x2BD340 (data.md P3-1) gives wings 2,000 each, noses 4,000 each, paints 500-9,000 by skill point count, 88,000 in all. verify removed; prices added to the step.
- `03-phoenix-vr-path-timed` still open: the timing window is RetroAchievements' own logic, not in the local evidence.
