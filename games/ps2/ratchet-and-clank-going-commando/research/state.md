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

- `data.md` pass 1: weapon table (18/23 prices agree with Fandom; 5 conflicts on Lancer Mega and first-game weapons, see data.md), XP→health (4+66+10 = 80), mod shops, Boldan clock (even hours, local time), Challenge Mode rules from code (bolt multiplier to x20, ammo pickups x2, bolt drops x2, nanotech orbs x4, Feltzin prizes x10, moonstones 30,000; enemies not tougher).

## In progress / next
- **Research gate passed 2026-12-22** (gate.md, owner decisions recorded there).
- **Stage 3 skeleton approved by the owner 2026-12-22:** 33 phase stubs (run 1 story 00–16, run 2 Challenge Mode 17–24, NG++ setup 25, NG++ run 26–32 repeated as passes run-3…run-6 under `mod:ng-plus-plus`), 8 handbook stubs, 4 mods and `characters.passes` in game.json. Estimates: run 1 ≈ 19 h, run 2 ≈ 10.7 h, each NG++ run ≈ 9.5 h.
- **Stage 4 started 2026-12-22:** `00-setup` written (phase-notes/00-setup.md; autosave and Save Game settled from the decomp), handbook `02-basics` written. game.json status in-progress, writtenThrough 00-setup. Next: handbook 03–07 basics needed early, then phase 01 (phase research pass first).
- **Stage 4 done 2026-12-22:** all 33 phases and 8 handbook topics written (writer agents per batch, phase notes for each). Every coverage item (199 RA + 129 collectibles) mapped by step attributes, no duplicates. 30 `verify` steps listed in to-confirm.md. NG++ passes extended to run-8 (scaling caps there). Stage 5 review running.
- **Stage 5 review done 2026-12-22:** two review passes (00–16, 17–32 + handbook) fixed boss/retry/spoiler/area/affects gaps; weapons DB (24 entries, 0 mismatches vs decoded table) and `audit.md` written; coverage 328/328 synced into coverage.json; previewed at 1280×712, no horizontal scroll. Status stays `in-progress` (owner verifies while playing, as for the first game). Open: the `verify` items in to-confirm.md; arena/race/space prize values still undecoded (data.md P2-5).
- **App follow-up (not a pack change):** a game with `characters` only for passes (no builds) still shows the Build tab and a "Character 1" chip, which mean nothing here. Fix belongs in the app (`Chrome.tsx` shows both whenever `m.characters` exists).
- Data pass 3 with the phase passes: arena, race and space prize values; Feltzin bolt challenge; remaining 21 skill-point award conditions (incl. Nice Ride, Weapon Envy, Nano to the max); death and wrench-swing counter addresses.
- 2026-12-22: pastes received (RA 199, Gbness walkthrough, comments p1). Written: stages.md, missables.md, systems.md, difficulty.md, endgame.md, rates.md, gate.md. coverage.json achievements filled (199).

## Owner questions for the gate (answered 2026-12-22, see gate.md)
1. **NG++ timing** (correction to what intake said): NG++ changes things from the first playthrough when on (Tesla Claw, Zodiac, decoys, off-screen targeting, Clank damage; ship tiers sold for raritanium). Recommendation: keep it off until the vanilla 100% is done, then turn it on; enemies scale from the third run either way.
2. NG++ settings (Gentler Clank, Ice vs Meteor Gun path, defaults) and how many NG++ runs (weapon tiers top out around runs 5-6; enemy health stops rising at run 8).
3. Keep the Steam Deck Pack? Experimental, untested on a Deck; with its camera off it adds button prompts and an options page.
4. First-game save on the card (free Help Matron weapons): keep it visible (default, saves ~30,000 bolts) — the guide covers both cases.
5. Bolt farms: fresh decision for this game.
6. Cover image (outstanding) and starting point (new game assumed).
- 2026-12-22: `data.md` written (Stage 2 data pass 1). Weapon table, XP→health table, mod-shop table, Boldan clock and Challenge Mode rules decoded from the v2.00 dumps. Correction: Challenge Mode nanotech orbs heal ×4 (not ×2); enemies confirmed not tougher. Gaps (platinum bolts, boosts, skill points, ship upgrades, arena prizes) listed in data.md §4.
- 2026-12-22: `data.md` §5 (data pass 2). Gameplay files decoded (`wad.py`, `mobys.py`). Settled: vendor prices (all vendors charge the weapon table; the 5 Fandom conflicts resolve to the game's values; first-game save makes owned first-game weapons free at the Help Matron); mod costs are platinum bolts, 40 in all; platinum bolts 37 placed + 3 space = 40 and Nanotech Boosts 10, both matching Fandom per planet; the game's 30-row skill list; Ship Shack prices (all upgrades 290 raritanium; parts 5 each, gated by skill-point count); what a new Challenge Mode game keeps and resets (arena progress resets). Open: arena/race/space prizes.
- 2026-12-22: `data.md` §5 P2-5 (data pass 3, to-confirm sweep). Settled from code: race, space and arena prizes (all ×10 in Challenge Mode), arena unlock chains, Biker Helmet (Barlow Desert Riders NPC), Charge Boots (Joba Amateur first win), Thermanator 1,000, Clank Zapper at every Megacorp vendor in CM, crystals/moonstones pay only on hand-over and the trades pay nothing (CM totals ~900,000 and ~2,280,000), Sheep Blasters and Space-ish Wars are Challenge-Mode-only pause-menu minigames (Special → Random Stuff). 9 to-confirm items resolved, 3 narrowed. Owner decision pending: relocate the two minigame steps (01, 03) to Challenge Mode phases.
- **Marked `complete` 2026-12-22** after the to-confirm data pass (9 settled from game code, incl. all prize values) and the final review (review.md → Final pass). The 19 open to-confirm items need play on the Deck. Minigame steps moved to 17-cm-start-space-ish-wars and 22-cm-aranos-smolg-sheep-blasters (unpublished ids, so moved, not deprecated).
