# Phase notes — 23-cm-grelbin-damosel

Research pass 2026-12-22. Evidence: data.md T5 C-CM-6 (moonstones bought back at 30,000 in CM), P2-3 (Moon Child award); stages.md B19-B20, C (bolts carried, armour); S004 L3330-3390 (mystic, 9 moonstones, rock, Glider course, armour vendor by the translocator, Carbonox 1,000,000, frozen waterfall area, Sea Leviathans ~20 damage), L3390-3540 (Damosel, Hypnomatic 10,000, Grelbin revisit), L4450-4456 (hover vehicle after Angela's house); S007 F01 (Mapper shows moonstones); R-A01 comment L2761 (Protopets give a lot of XP).

## Decisions
- Grelbin revisit is in this phase (the rest of the moonstones need the hover vehicle after Angela's house).
- All three carried-bolts ids on the 2,000,000 step (holding 2M implies 50k and 500k). Spending freeze until 2M is held.
- Carbonox after the 2M check, at the Grelbin armour vendor, fallback on the revisit.

## verify
- `23-cm-grelbin-damosel-moonstones`: whether the 9 moonstones traded for the rock also pay. Unchecked: L19 mystic code beyond the price.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `23-cm-grelbin-damosel-moonstones`: the rock (9) and the Hypnomatic part (16) take moonstones without paying; buy-back opens only after the part (us2 `L19_0042C4E0.c:68-233`, table 0x28E950). 101 − 25 = 76 sold → about 2,280,000. Grants, intro and steps corrected. `verify` removed.
