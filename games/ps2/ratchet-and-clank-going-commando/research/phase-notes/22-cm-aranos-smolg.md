# Phase notes — 22-cm-aranos-smolg

Research pass 2026-12-22. Evidence: data.md T1 (Zodiac 1,500,000; Clank Zapper 1,000,000, XP 2,500 to Clank Shocker), C-CM-11 (Aranos wrench event gives tier 5 in CM); stages.md B15-B18, C (Clank Zapper CM, no planet), D (Weapon Envy dispute); S004 L2966-3098 (Aranos), L3126-3160 (Gorn; Nuke on bandits L3812-3821), L3175-3246 (Snivelak), L3252-3329 (Smolg); S007 F01, F04 (Clank Zapper "Challenge Mode only").

## Decisions
- Zodiac purchase routed here, NOT mapped (`ra-zodiac-thriller` is an Aranos planet id). Reported to the lead.
- Clank Zapper mapped (`ra-an-electric-bond`). A recommended step levels it to the Clank Shocker because sources disagree on whether the in-game Weapon Envy needs it; Weapon Envy itself is not mapped (lead decides).
- Optional Wrench Expert retry after the tier-5 wrench; no achievement on it (mapped on `17-cm-start-wrench-expert`).
- Est raised 80m → 90m.

## verify
- `22-cm-aranos-smolg-clank-zapper`: which vendors list it. Tried data.md (C-CM-9 says some vendor placements are CM-only, not which), F04, F05. Unchecked: CM vendor moby placements.

## Stage 5 review (2026-12-22)
- `22-cm-aranos-smolg-clank-shocker` moved from the Aranos area to the Smolg area (its work runs through Snivelak and Smolg); the Snivelak step now points to it. ID unchanged.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `22-cm-aranos-smolg-clank-zapper`: in Challenge Mode every Megacorp vendor's list gets every active item with a price (`002F5220-menu.c:77-83`; called with mode 0 by every vendor, `002F5220-open-g8.c:182`), Clank Zapper included. Not the Help Matron (locked list). `verify` removed.
- Gorn optional challenges pay 250,000 / 300,000 / 350,000 in Challenge Mode (table 0x1B1588 ×10); added to `22-cm-aranos-smolg-gorn`.
- `22-cm-aranos-smolg-zodiac` now says Sheep Blasters unlocks once the Zodiac and RYNO II are owned.
