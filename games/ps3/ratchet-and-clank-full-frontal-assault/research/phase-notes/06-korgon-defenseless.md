# Phase note: 06-korgon-defenseless (Stage 4, 2026-12-26)

Evidence: `source-notes/data/lv/ACID_REFINERY_PRE/flow.txt` (§1B replay, §3 pool: Groovitron at 3+ levels, §4 replay waves come from pod captures, waves off once the PDC generators die, MA 4 waves with a Missile Minion, §5 crates 210 on replay); `data/lv/PLASMA_HARVESTER_PRE/flow.txt` (Missile Minions at the Harvester PDC, tank 3 escort, MA wave 4: coordinator note); Fandom F015 (Defenseless, Dance Party lists), F025 (anthropods in the centre), F055 (grungoid turrets guard pods, key nodes, PDC path); `missables.md` M4, M6, M8.

## Steps
- `-plan-no-defence-purchases`: rule from the trophy text; Doppelbanger tip F015.
- `-groovitron-anthropods-missile-minion` (moved before the crates in play order): anthropods Korgon-only; Missile Minion and grungoid turret framed as "if not danced yet" since they also appear at the Harvester and elsewhere. Summary refined accordingly.
- `-crate-210-replay-tutorial`: sweep after the PDC, when no waves run (flow §4). Regions from F017/F025.
- `-major-assault-without-defences`: MA table flow §4.
- `-thresholds-reached`: 60 → Teleport to Base (F016; text bank).

## To-confirm
- Whether a generator repair counts as a defence purchase. Tried: trophy text, F015, flow (repair is engine side). Untried: play.

## Review pass (Stage 4 merge)

- Added `retake-phase-01-misses` (no coverage ids; the ids stay in 01): Hoverboot Madness and Savior (8 pods at Legend, `data.md` §4 / handbook Nodes by rank) fit the Defenseless run; Saved All Generators and Protector go to the timed Korgon run in 07.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Plan step: verify removed. Defenseless is broken only by flag bit 4, set by barrier, mine and (unproven) bomber-class code; QForceGenerator never sets it, so repairs are safe (§5). Kept "buy no defences at all"; repairs now encouraged.
- Dance step: grungoid turret removed, brawler added; nine-type list; fallback pointers updated. Retake step mentions Dan Johnson unlocking from a replay medal (§4).
