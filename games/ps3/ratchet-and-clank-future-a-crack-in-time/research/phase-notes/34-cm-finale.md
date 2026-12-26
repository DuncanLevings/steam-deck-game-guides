# Phase note: 34-cm-finale (Stage 4, 2026-12-26)

Evidence: `confirm-code.md` §1 (Glutton awarded by `beat_game_trophy()` in CM, and by the post-credits handler for the first CM), §3 (prize ×5), §11; `stages.md` §D (Raritanium 75,000 → 375,000), ST-20 (Raritanium call conditions, Lua SPACE_SECTOR_4/functions.lua:1236-1295), ST-25, ST-26; S002 L2200-2230 (Nefarious), L2242-2258 (Clank race, rails, Azimuth), L1562 (Overkill rounds 19-20); `device-compat.md` DW-02, DW-03; text bank 00afdd22 (warp back or Challenge Mode after the credits).

## Steps
- `34-cm-finale-raritanium` (added, grind/recommended): the Raritanium Cup was not in the CM plan; its first CM wins pay 375,000. Placed here (after Gimlick) to keep phase 33 under 90 minutes. Phase est raised 60m → 85m.
- `34-cm-finale-nefarious`: boost-pad hazard on the lane chases.
- `34-cm-finale-azimuth`: covers `t-glutton-for-punishment` and `prog-challenge-mode`. Rail hazard: DW-03 says not to jump the first two bombs at the start of the grind; since a rail switch is also a jump, the step says to take the hits. Warp-back chosen so the CM save continues into the farms.

## Gaps
- Whether the post-CM credits play Vorselon's arrival scene before the choice screen (data §3 shows it depends on visit 3's flag); either way the choice screen follows. No route impact.

## To-confirm
- None.

## Restructure (2026-12-26)
- `34-cm-finale-azimuth` now picks **Challenge Mode** at the post-credits choice instead of the warp-back (coordinator decision): a new CM save keeps experience, weapons, armour and bolts (text bank 00ae0760) and resets visit states and cup counters, so the farms in parts 35-40 replay the story's first-visit fights and first cup wins. The choice screen offers both options (00afdd22); fallback is Extras → Start Challenge Mode (00c7f76b, 00ef9598). Done when now ends in Great Clock Sector One of the second CM save. Whether the second CM's credits award anything further was not needed.
