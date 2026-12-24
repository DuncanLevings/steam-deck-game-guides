# Phase notes — 51-cm-ryno-riches

Research pass 2026-12-23, from the library only. Evidence: data.md T8 (multiplier cap x20, reset on a damaging hit, green crate doubles), P2-5 (RY3NO 3,000,000 at any vendor, CM only, no Mega); data.md T1 (RY3NO 140,000 XP to V5, 1,000 bolts a round, 25 max ammo at V1); S001 L7139-7172 (multiplier, 190 kills, x40), L206-225 (green crates double, short time), L5517 and L5647 (Koros green crates), L421-436 (free ammo by starting and ending a challenge, or a Ranger Dropship); rates.md (5,000,000 held before the RY3NO).

## Decisions
- Play order: x40 on the first Koros run, then the 5,000,000 farm, then the RY3NO, then the missing Megas. The multiplier persists between planets until a hit (T8 C-CM-3), so x20 can be built anywhere before the crate.
- RY3NO goes on quick select at once, since its 140,000 XP is the longest single levelling job (phase 54).
- Est: 10+40+3+17+5 = 75m. Farm rate unknown in CM; 40m is a budget.

## Verify
- `51-cm-ryno-riches-x40`: green crate spots on Koros in Challenge Mode. Tried: S001 story route (two crates on Koros, one on the Phoenix attack, one in Qwark's Hideout); S002 has no locations; RA comments none. Next: confirm on the first CM Koros run; the Phoenix and hideout crates are noted in phase 48 as alternatives.

## Verify pass 2026-12-24 (game data)
- `51-cm-ryno-riches-x40` settled: Koros's gameplay file places 2 green bolt-multiplier crates (class 0x1F7, uids 1096 and 160); per-level save data resets in each new Challenge Mode, so both are there on every run's first visit (data.md P3-6). Whether they return on a second visit in one run is not traced; the step doesn't rely on it.
