# Phase notes: 22-cm1-farm-1

## Evidence used
- Titan Shock Rocket 1,250,000; Titan XP 60,000 / 145,000 / 250,000; Electro Rocket round 1,000 bolts: data.md §4. Titan name "Titan Electro Rocket": RA title (gate G-9, V4 names); coverage `titan-shock-rocket`.
- Titans bought at any vendor in CM: S001 L240-245 (S001 L216); data.md §11 (vendor UI not traced).
- Multiplier x12 after 50 kills, reset by any hit: data.md CM-1, CM-2. Two other reset paths (probably death / level load) are unread, so the step tells the player to rebuild after a flight if it shows x1.
- Loops: S002 L5963-6005 (Dayni ship crates + Metalis teleporter crates; Dayni path to the flower beds + Metalis + full Technomite City; Dayni-only fly-away-and-back). Metalis teleporter: stages.md §B4 (L1993-1997). Crates x2 in CM: data.md CM-3.
- XP to the killing weapon, catch-up, cap 1/3 of the level: data.md §4, systems.md.
- Planning rate 1,250,000/h: skeleton.md farm arithmetic; rates.md §4 (1.0-1.5 M/h, a budget).

## Decisions
- Session quota: 1,650,000 banked per session (about 80 min of loops at the planning rate), so every farm phase stays near its 90m est. Done condition = Titan bought and bolts at least start + 400,000 (1,650,000 − 1,250,000).
- 250,000 ammo reserve kept from here on (Titan ammo costs, RYNO later).
- Leftover earlier Titans (e.g. the 500,000 Deadeye from phase 21 if not yet affordable) are bought first, cheapest first.
- Rate rule: the bolts end a session, not the clock. Faster = shorter sessions (and an early RYNO, see 24-26); slower = more sittings per phase, with the RYNO decision in 25.
- Phase 21's measured loop is referenced by text, not by a step link (its ids were not written yet).

## Verify
- None new. G-1/G-2/G-7 (rate, multiplier on crates, Static Barrier hit) stay with phase 21.

## Arithmetic for the coordinator
- Block 22-26 must bank about 13.0 M (1.25 M + 1.5 M + 9.999 M + reserves). Five quotas give 8.25 M at the planning rate, so the RYNO fits in 26 only if about 4.75 M is on hand at the start of 22 or the measured rate is about 1.95 M/h or more. Phase 25 has the decision rule; see 25's note.
