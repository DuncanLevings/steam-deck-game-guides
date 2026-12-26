# Phase note: 20-nefarious-station (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-21; IGN 116-120; S002 L1966-2020 (walkthrough), L2788-2791 (Pest Control), L3199 (Zoni 33), L3435 (ricochet mod); Lua `NEFARIOUS_STATION/.../gameplay_0_global.lua` L390-408 (Pest Control: both `dust_creeper_pod` groups emptied while `get_skillpoint_bool()` holds); `acit_tables.txt` (Rift Inducer 91,000; NS segments SATELLITE p1, SOAKER z1); `confirm-code.md` §5 (Preferred Customer = 11 weapons); `difficulty.md` (Hyperflux first; no help pop-ups on this station on Hard); `data.md` §9 (Party Crasher at the fleet).

## Steps
- `20-nefarious-station-approach` (new): IGN 116 (30 fighters drop the guard ship's shield; L2 on satellites, 21 Z); S002 L1970.
- `20-nefarious-station-rift`: IGN 117 (vendors at the T, 91,000); stub's `t-preferred-customer` kept here (the Rift is the 11th GrummelNet weapon, `confirm-code.md` §5). Buy rule 341,000 = 91,000 + Hyperflux 250,000 (`difficulty.md` bolt timing). Gimlick past vendors: IGN 123.
- `20-nefarious-station-arrive`: S002 L2791 (Pest Control route), L3199 (Zoni via oil and green platforms); IGN 117 (mod behind the rocks, ice crystal, red-hot platforms, cyclone). **`sp-pest-control` moved here from the armada step**: the Teratropes it counts are on the outer perimeter (S002), not near the armada. Mr. Zurkon warning follows from the script's "only Hyper-strike kills" flag.
- `20-nefarious-station-qwark` (new): IGN 117 (crawler swarm, ramps, five kick pads, robot wave, Qwark); S002 L1984. **`sp-friend-of-fred` moved here from the rift step**, because the crawler swarm is the first place to try it; fallback Welcoming Party (S002 L2694).
- `20-nefarious-station-armada`: IGN 118-120; S002 L1990-2005. Party Crasher on the laser shot (IGN 119; data.md §9 `BEAT_VALKYRIE` site).

## Gaps
- None needing verify. Whether Friend of Fred reliably fires at the crawler swarm is play-only; the sweep covers the fallback.
