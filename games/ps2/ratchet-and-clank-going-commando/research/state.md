# Research state

- Scope: see ../intake.md (NTSC-U v2.00 SCUS-97268 in OpenRAC native; mods NG++, Steam Deck Pack, Boldan Nanotech at any hour, Ammo at the most; story → Challenge Mode for 100% → NG++ Challenge Mode runs; 100% = in-game + RA set 3072 (199)).
- Current stage: **Stage 2 research in progress** (started 2026-12-22). Last updated 2026-12-22.
- Disc: `source-notes/data/disc/rc2.iso`, SHA-256 eda31b45…e72 = rac2-decomp `us2` = OpenRAC `rac2/ntsc2`. Decomp clone `source-notes/tools/rac2-decomp` (5a72676); `levels.py dump --version us2`: all 28 programs equal the pinned SHA-1s.

## Done
- `source-manifest.md` (D001-D003, S007, blocked sources).
- `device-compat.md`, `mods.md` (subagent, 2026-12-22). Key: Steam Deck Pack's `setup_deck.py` is first-game only (use the launcher's Add to Steam); possible double mouse camera; saves in `memcard/SCUS_972.68/`, 4 slots + autosave; `controls/global.ini` lockdown applies; the game reads the first game's card read-only, so the owner's first-game save makes the Barlow Help Matron weapons free.
- Fandom extractions F01 skill points (30), F02 platinum bolts (40), F03 Nanotech Boosts (10), F04 vendors/prices, F05 Challenge Mode, F06 arena prizes.
- `coverage.json`: 129 collectibles (40 platinum bolts, 30 skill points, 10 Nanotech Boosts, 27 arena challenges, 10 races, 12 space challenges); achievements wait for the RA paste. Weapons/Mega/ship upgrades to add from data.md.
- Owner paste list: `relay/requests.md` (P01-P02 RA, P03-P05 GameFAQs walkthroughs).

## In progress / next
- `data.md` (subagent): weapon table, Challenge Mode rules from code, collectibles, Boldan clock.
- After pastes: `stages.md` (two walkthroughs), `systems.md`, `difficulty.md`, `missables.md`, `endgame.md`, `rates.md`, `gate.md`.

## Owner questions for the gate
1. **NG++ timing** (correction to what intake said): NG++ changes things from the first playthrough when on (Tesla Claw, Zodiac, decoys, off-screen targeting, Clank damage; ship tiers sold for raritanium). Recommendation: keep it off until the vanilla 100% is done, then turn it on; enemies scale from the third run either way.
2. NG++ settings (Gentler Clank, Ice vs Meteor Gun path, defaults) and how many NG++ runs (weapon tiers top out around runs 5-6; enemy health stops rising at run 8).
3. Keep the Steam Deck Pack? Experimental, untested on a Deck; with its camera off it adds button prompts and an options page.
4. First-game save on the card (free Help Matron weapons): keep it visible (default, saves ~30,000 bolts) — the guide covers both cases.
5. Bolt farms: fresh decision for this game.
6. Cover image (outstanding) and starting point (new game assumed).
