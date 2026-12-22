# Phase notes — 19-cm-feltzin-tabora

Research pass 2026-12-22. Evidence: data.md T5 C-CM-5 (Feltzin prizes x10), C-CM-11 (Tabora wrench event), P2-4 (Ship Shack list and raritanium prices, 290 total); stages.md B6, B9; S004 L2050-2087 (Feltzin), L2096-2220 (Notak), L2226-2245 (Ship Shack), L2264-2327 (Siberius), L2335-2418 (Tabora, crystals 10,000 each in CM), L4329-4335; S007 F01 (Mapper shows the rest of the crystals), F04 (Ship Shack reachable at the start of CM).

## Decisions
- Feltzin extra challenges optional (bolt farm, amounts unknown). Crystals recommended (≈1,000,000).
- Ship Shack step written for Nice Ride but NOT mapped (`ra-nice-ride`, `skill-point-nice-ride` are story-or-either; the lead decides). It is recommended with "skip if done".
- Phase est raised 80m → 90m for the 35m crystal sweep.

## verify
- `19-cm-feltzin-tabora-feltzin-prizes`: prize amounts not decoded; whether all three extra challenges or only the race pay x10 (code refs mention race prizes). Tried data.md P2-5, F06. Unchecked: Feltzin prize records.
- `19-cm-feltzin-tabora-crystals`: 10,000 per crystal is S004 only; pay point (pickup vs mystic) not recorded.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `19-cm-feltzin-tabora-feltzin-prizes`: all three extra challenges pay ×10 (`L05_00420788-g8.c:56-66`); Feltzin table v2.00 0x1B1398: wasps 5,500, aces 6,500, race 8,000 → 55,000 / 65,000 / 80,000. `verify` removed.
- `19-cm-feltzin-tabora-crystals`: crystals pay only when handed to the mystic, 1,000 each ×10 in Challenge Mode (us2 `L08_004370E0.c:229-242`); the 10 for the repair pay nothing (price table 0x295ED0). Grants corrected to about 900,000. `verify` removed.
