# Phase notes — 17-cm-start

Research pass 2026-12-22 (run 2 writer). Evidence: data.md T1 (Mega prices, XP Mega→Ultra), T5 C-CM-1..12 (multiplier, doubled drops/ammo, orbs x4, Mega sales, arena gating), P2-6 (kept/reset on a new Challenge Mode game); stages.md B3 (Maktar CM challenges, R-A01 ids), C (Mega/Ultra lists); S007 F05 (kept items, multiplier ~x20 at 100 kills), F06 (Maktar CM challenge prizes/rounds); S004 L1598-1678 (arena), L4798-4832 (CM section); R-A01 L2240-2257, comment L2779 (Wrench Expert easier with the Aranos wrench).

## Decisions
- Multiplier rule written from the code: +1 when kills x2 >= current value; summed, x20 needs 100 kills (matches F05). Enemy bolts only.
- Mega buying order: the 15 Ultra-capable Megas cheapest first (levelling time matters more than price), RYNO II as soon as 1,000,000 is spare; total of all big buys ≈ 12.4M (7.6M Megas + 289k first-game Megas + RYNO II, Zodiac, Clank Zapper, Carbonox 1M/1.5M/1M/1M).
- Mega achievements are mapped in three checkpoint steps (18 first-game five, 20 cheapest eight, 24 last seven) rather than per purchase.
- Wrench Expert kept in phase 17 (owner skeleton); CM wrench starts at tier 3 and gains 4 (Tabora) and 5 (Aranos) (C-CM-11), so an optional retry step sits in phase 22.
- Replayed story bosses are `story` steps without strategy (taught in run 1; CM enemies are not tougher, C-CM-3).

## verify
- `17-cm-start-arena-list`: whether the two CM challenges show at once or only after the earlier challenges are won again (arena flags reset, P2-6; unlock order not decoded). Tried: S004, F06, data P2-5. Unchecked: arena list code.

## Stage 5 review (2026-12-22)
- Mega-plan money line aligned with handbook 07's list: Electrosteel 250,000 added; total about 14,600,000 including the 2,000,000 held; the three farms (crystals, Joba arena, moonstones) cover about half, not most.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `17-cm-start-arena-list`: each challenge's record names one prerequisite challenge (`L02_003FD8B8-g8.c:53`). Dodge Chainblade (index 12) needs Battle for the Electrolyzer (0); Wrench Expert (13) needs Dodge Chainblade. So the earlier list isn't needed; the step is now an optional prize run with the ten-times prizes. `verify` removed. Dodge Chainblade 60,000, Wrench Expert 90,000 added.
- `01-aranos-oozla-space-ish-wars` now points here: Space-ish Wars is in Pause → Special → Random Stuff from the start of Challenge Mode (line added to `17-cm-start-oozla`).
