# Research gate — Ratchet & Clank: Full Frontal Assault (PS3, USA BCUS98380, RPCS3)

Status: **passed (2026-12-26)**. Owner answers in: online play excluded (Hero Academy, Custom Job, Fear Does Not Exist, The Collector and eight online or PvP skill points), updates installed, executable decrypted and read, cover supplied, pastes done. No RPCS3 patches.

- [x] **Core sources in the manifest** (`source-manifest.md`): D01 disc (owner's image and key), Fandom wiki and its level walkthroughs (64 captures), IGN (17, competitive mode only), Ratchet Galaxy (3), trophy guides (3), RPCS3 API, config DB, patch file and GitHub issues. No second written walkthrough exists (no GameFAQs guide); the decoded level scripts stand in as the second route source.
- [x] **data.md and confirm-code.md:** disc v01.00 plus updates 01.04 and 01.05 (data.md §15: weapon V4/V5 XP, cheaper Plasma Mine, Transmorpher and Groovitron Mine, tougher barriers and turrets, calmer Markazia, Ebaro and Snow Storm waves, Zurgo HP 3,500, end-of-game skill point fix) and the decrypted 01.05 executable (medals, rank thresholds, Target Time = bronze Speed Run time, weapon cap 5).
- [x] **Stages** (`stages.md`): hub plus five levels, unlocked in turn; all replayable after the credits. Bolts reset per level; weapon XP, rank, gold bolts and skill points carry over.
- [x] **Systems** (`systems.md`): bases, generators, defences, weapon nodes, levelling, ranks, medals, skins, unlockables, PvP and custom matches.
- [x] **Coverage** (`../coverage.json`, built by `source-notes/tools/ffa_coverage.cjs`): 23 trophies (4 excluded: online play) and 224 items: skill points 140 (8 excluded as online or PvP; the two text-only Plasma Versa-Barrier names are not in the code), gold bolts 20, medals 13, ranks 5 (Cadet 1, Officer 3, Hero 5, Legend 9, Master 13 medals), weapons at V5 11, skins 12 (paid DLC skins out of scope), Unlockables menu 23.
- [x] **Missables** (`missables.md`): nothing permanently missable. Traps: only one level's mid-mission progress is kept; Saved All Generators fails after any full base loss; Savior and crate targets rise with rank; the dance trophies need a replay with the Groovitron.
- [x] **Rates** (`rates.md`): no source times anything, so all are labelled budgets; about 14–17 h total. Ironmadman (112 mi hoverboots) about 75–120 min.
- [x] **Post-game** (`endgame.md`): no Challenge Mode or New Game+. Replays for medals, Insomniac Challenge times (3 of 5), weapons to V5, rank Master, skill points, 7 consecutive play days.
- [x] **Difficulty** (`difficulty.md`, `confirm-code.md`): the 01.05 lobby offers Normal and Hard only; Hard is the maximum and no trophy depends on it. Which enemy or hero values Hard changes is not fully traced.
- [x] **Mods:** none (Q-Mod dropped at intake).
- [x] **Device** (`device-compat.md`): RPCS3 Ingame; series freeze fixed 2026-10-02, use a current build. Read Color Buffers on, Strict Rendering on, SPU XFloat Approximate, resolution 100%. Unverified until run on the Deck.
- [x] **Pastes** (2026-12-26): P-DEV-01 RPCS3 wiki (settings confirmed), P-DEV-02 forum (historical only), P01 PSNProfiles (trophy text matches the disc), P02 PlayStationTrophies (404, no guide). No second written walkthrough exists; the decoded level scripts stay the second route source.
- [x] **Source registry:** lines added.

## Open gaps

Each is retried in the phase's own research pass; anything still open becomes a `verify` step.

- **Executable, not fully traced** (`confirm-code.md` §10): which values Hard scales; weapon XP per kill; the hacker-puzzle bonus rule (Rack 'em and Hack 'em); whether elite enemies count for Intergalactic Dance Party; which weapons count for Variety is the Spice of Life and Ready for Armageddon; skin and Unlockables costs; turret upgrade and repair costs.
- **Conflict:** generators restored after a base loss (scripts: Normal 3, Hard 0; one code reader: Normal 4, Hard 3). Hard is never better than Normal either way.
- **Play-only:** the Speed Run name order; whether the Casual label appears anywhere; difficulty changes mid-run; the hoverboot speed unit (Ironmadman budget).
- **Device:** frame rate, freezes on the current build, split screen with two controllers on the Deck.
