# Phase note: 07-terachnos (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-09; S002 L1076-1157 (walkthrough), L2411-2415 (GB), L3067-3075 (Z), L3361-3365 (mods), L3475 (HP), L2717, L2819-2825 (SP); IGN 046-050; CT `AXIOM_CITY` segments (bus depot z1 p1, spaceport z2 r1, theatre gb1, tech centre gb1 p1); vendor D§4/D§6 (Tesla Spikes 19,000, Ectoflux 10,000); `acit_tables.txt` skill points (DROPSHIP_DOWN X 5, MAGIC_BULLET X 2, BAGGAGE_HANDLER); Lua AXIOM_CITY/gameplay_0_global.lua:399 (Baggage Handler on pod group zero); text bank skill point descriptions; `difficulty.md` (no extra seconds on Hard timed rounds).

## Steps
- `07-terachnos-bus-depot` (new): S002 L3067 (Zoni chain), L3361 (proximity mod route); IGN 047 (rotating blocks, Zoni loop route, landing by the ship). Zoni 9 → Harmonic Plating (`zoni.csv`, D§10).
- `07-terachnos-buy`: IGN 047 (vendors on the first platform, prices); D§4, D§6; `difficulty.md` armour-first rule. Placed after the bus depot because the mod route lands beside the vendors and Harmonic Plating is then held.
- `07-terachnos-spaceport`: S002 L1094-1102, L3069-3075, L3475, L2825; IGN 047 (versa-fuse barrier, crate Zoni, battery-bot cell, holo-plan platforms).
- `07-terachnos-plaza`: S002 L1104-1114 (waves, switch order), IGN 048 (dropship skill point during the plaza fight, six timed switches, magnetic walkway).
- `07-terachnos-pollyx`: S002 L1118-1128, L3365; IGN 049. Magic Bullet method S002 skill list.
- `07-terachnos-vx99`: S002 L1132-1150, IGN 050 (phases, cranks, terminals, electric walls, Pollyx teleport and ledge bolt). Escape timer given as "the timer" (S002 15 s, IGN 20 s disagree).
- `07-terachnos-bolts`: R2 in `rates.md`; confirm-code §4 (collected, never lowered).

## Changes from the skeleton
- `zoni-axiom-1` and `mod-bomb-proximity-trigger` moved from `07-terachnos-plaza` to a new step `07-terachnos-bus-depot`: both are in the bus depot before the spaceport, while the plaza fight comes after it (CT segments, both walkthroughs).
- `sp-negative-ghostrider` stays with the plaza fight. Steps reordered to play order: bus depot, buy, spaceport, plaza, Pollyx, VX-99.

## Gaps
- None needing `verify`. Negative, Ghostrider! has a fallback (sweep in 27) because whether the plaza battle replays is unknown (`missables.md` M13).
