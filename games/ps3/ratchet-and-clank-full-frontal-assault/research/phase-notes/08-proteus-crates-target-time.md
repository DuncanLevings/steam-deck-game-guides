# Phase note: 08-proteus-crates-target-time (Stage 4, 2026-12-26)

Evidence: `PLASMA_HARVESTER_PRE/flow.txt` (§3 crate target 490 at Hero+, nodes; §4 tanks: T1 at first key node 300 s, T2 at 4th weapon-pod capture 180 s with sappers, T3 at 7th 240 s with two Missile Minions, Swingshot and key nodes not counted, backup calls, Groovitron pauses the countdown; ambient ground invasions end at PDC unlock; MA tank in wave 6; §1e PDC chains); `confirm-code.md` §3 (41:00); `data.md` §15 (tank timers pause correctly in 01.05); Fandom F027 (layout, Pyro Blaster vs tanks, Cryoshot weak), F017 (Harvester landmarks).

## Steps
- `-crate-490-hero-or`: sweep order from F017/F027; pace check at 30:00 is a budget.
- `-killing-blow-timed-tanks`: running count assumes 2 (Balkai) + 4 (Harvester) + 3 (Snow Storm) + 2 (Balkai replay) player kills before this phase; fallback to phase 09. "Turret kills may not count" is caution, not a claim.
- `-turret-kill-counts`: optional, phase 12 fallback.
- `-take-off-under-41`: second quick run as the fallback, as planned in the skeleton.
- `-thresholds-reached`: 70 → Defense Limiter (F016).

## To-confirm
- None.

## Review pass (Stage 4 merge)

- Added `retake-phase-03-misses` (no coverage ids): generators and Savior (9 pods at Legend) in the crate run. Tank pod triggers marked as Hero-and-above counts (flow §4: 2/5 rank 0-1, 3/6 rank 2, 4/7 rank 3+).

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Tank step: Balkai removed from the tank sources (§1). Retake step mentions Dan Johnson (§4).
