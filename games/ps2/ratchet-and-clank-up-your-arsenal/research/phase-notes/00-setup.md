# Phase note: 00-setup (and handbook 02-11)

Written 2026-12-23 (Stage 4). Modelled on `games/ps2/ratchet-deadlocked/phases/00-setup.md` (same PCSX2 setup).

## Evidence
- Disc, serial, CRC 45FE0CC4, 16:9-only patch file, GameIndex fixes (blending, partial invalidation for Aquatos, EE timing hack): `research/intake-findings.md` §3.
- EE Cycle Rate 130% and CPU-heavy slowdown: PCSX2 wiki **search summary only** (page 403), intake-findings §3. Offered as an optional try, inside the picture step's verify.
- Freezes at Daxx and Blackwater City: PCSX2 forum thread title/snippet only (intake-findings §3); fix not read. Named in the picture step's verify and linked in `handbook/01-links.md`.
- Earlier-game saves change prices and unlocks (data.md T3; GameIndex memory-card filters include the RAC1 and Going Commando serials): hence the fresh card and the "never copy RC1/GC saves" line.
- OpenRAC: re-checked 2026-12-24, still in progress (state.md). OpenRAC launcher save editor locked out (intake-findings §5).
- Saving: 4 save files (S002 B500-501). Auto-save exists: disc text bank (`source-notes/data/tables/text_en.json`, private) has "Auto-save has been disabled ... Use the save game option to manually save your game and re-enable auto-save", "Auto-save failed", an "AUTOSAVE" label and "requires 600 KB to save". When it fires is not in any source.
- No difficulty setting: data.md T9 C-D-0 (settled, no verify). Story easing and 50-death limit: data.md C-D-1, difficulty.md, missables.md.
- Control scheme: S002 B180-235 lists third-person and first-person/lock-strafe controls; S001's walkthrough wording (R1 + X boost jump, R2 strafe, L1 first-person) is third-person. The guide names buttons for third-person.

## Decisions
- Button names follow the third-person scheme (matches both walkthroughs, so phase writers can transcribe safely). Recorded in `_handbook-anchors.md`.
- New-game step carries the easing and 50-death rules (skeleton: intro in 00 and the handbook).
- Retry = quit (Options → Quit Game) and load, or L4 → Reset System; never die on purpose.

## verify
1. `00-setup-picture`: Deck performance, internal resolution, slowdown, Daxx/Blackwater freezes. Tried: intake search (no Deck report; wiki and forum pages blocked or unread).
2. `00-setup-steam-shortcut`: launch options untested on a Deck.
3. `00-setup-app-switching`: R4 switching with PCSX2 in Gaming Mode untested.
4. `00-setup-saves`: when auto-save fires and whether AUTOSAVE is a switch. Tried: both walkthroughs (silent), disc text (messages only, no trigger).

## Handbook claims resting on one walkthrough (not game data)
- Ranger prizes (S001), ship-part and paint prices (S001), free-refill methods (S001 C03E), weapons level faster on first planet visits (S001 C02C), Twins/Scorpio attack patterns (S001), vid-comic and Giant Clank and Turbo-Slider controls (S002), laser-sword and tutu codes (S001/S002), Museum passwords (S001).

## Verify pass 2026-12-24 (game data)
- `00-setup-saves` still open: text 1052 AUTOSAVE is filed among help-message titles; no code or table reference to it or to an auto-save trigger was found (data.md P3-7).
