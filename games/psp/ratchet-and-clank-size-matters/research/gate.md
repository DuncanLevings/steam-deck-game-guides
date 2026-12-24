# Research gate — Ratchet & Clank: Size Matters (PSP, USA UCUS-98633 v1.01, standalone PPSSPP)

Status: **passed (owner, 2026-12-24)**.

- [x] **Core sources in the manifest:** D01 (owner's disc), S001 (snkupo v1.1) and S002 (mdawgig v1.00) walkthroughs pasted complete; S003 (Ratchet12345 v2.18, bolts/skill points/armour) and S004 (cadman13 skill points) complete; R-A01/R-A02 (RetroAchievements: no PSP set, PS2-port set of 105 parsed); F01 intake findings; W01 wiki pages. P07 (HD textures) not needed (no mods).
- [x] **data.md:** owner's disc v1.01, BOOT.BIN = plain EBOOT, all tables in the level PRXs and byte-identical across them. Decoded: planets, weapons (prices, XP, ammo, Titan prices, RYNO), mods, gadgets, vendor stock with CM extras, armour reduction and playthrough gate, health caps, CM multiplier and enemy factors, crate bolts, skill points, cheats, skins, Clank Challenge prizes. Not decoded (compressed WADs): titanium bolt and armour placements, race and Giant Clank prizes; covered by S001–S003.
- [~] **Stages:** two complete walkthroughs plus game data are in hand; stages.md is in progress (other agent).
- [~] **Systems:** systems.md in progress (other agent). This pass settled the CM rules (difficulty.md) and the economy (rates.md).
- [x] **Recruitables / classes:** none.
- [~] **Coverage:** coverage.json in progress (other agent). Inputs settled here: 25 skill points, 14 cheats, 20 titanium bolts, 28 armour pieces, 13 weapons + Titans + RYNO, 23 mods, 9 gadgets/items, 4 skins, 30 + 4 Clank Challenges, 8 races, optional 105-entry checklist (question 1).
- [~] **Missables:** missables.md in progress (other agent). Inputs from this pass: one-visit skill point sections on Dreamtime and Quodrona (R-A01 player comment; S001; S004), Do Cows Get Crabby? best on a first Pokitaru visit with the Mootator (CM1), Wool Protest (whole Dayni visit), Hyperborean only from CM1 and Chameleon only from CM2 (data.md §7; S001–S003).
- [x] **Builds:** not a build-driven game.
- [~] **Rates:** rates.md. Prices, XP and prizes are game data; all times and the bolt rate are planning budgets. Open: real bolts per loop (G-1), multiplier on crates (G-2).
- [x] **Post-game:** endgame.md. CM1 for Titans, RYNO, Hyperborean, Treehouse; CM2 through the start of Inside Clank for Chameleon and leftovers. No superboss.
- [x] **Difficulty:** difficulty.md. No menu; CM is the hardest enemy state (Hardcore uses story values per the code); CM2 = CM1.
- [x] **Mods:** none (intake).
- [~] **Exploit policy:** classified below (lead decisions); one owner question.
- [ ] **Device:** PPSSPP findings are in intake-findings.md §2 (compat.ini fixes, bloom issue #19370, diagonal-walk fix, no Deck report), but `device-compat.md` and the `00-setup` plan (save-state/rewind lockdown, hotkeys, soft reset, R4 free, right stick → L/R) are not written yet.
- [x] **Paste requests:** P01–P06 received; P07 dropped (no mods). No relay requests.
- [x] **Source registry:** no new sites this pass.

## Settled (with sources)

| Fact | Source |
|---|---|
| Titan upgrade needs the weapon at V4; bought in CM; four Titan levels (V5–V8) | S001 L214-217, L240-245; S002 L4644-4650; data.md §4 |
| RYNO 9,999,000, Pokitaru vendor, CM only; 4 levels, 1,434,000 XP | data.md §4, §6; S002 L904-915 |
| CM fixed costs 28.1 M (Titans 10.55 M, RYNO 10.0 M, CM mods 7.55 M); story 0.8 M | data.md §4–§6; rates.md §2 |
| Multiplier x12 after 50 kills, reset by damage | data.md CM-1, CM-2; S001 L254-259; S002 L4634-4638 |
| Intended bolt farms: Dayni Moon ship crates (+ Metalis teleporter crates), Dayni → Metalis → Challax loop | S002 L5963-6005 |
| Hyperborean = CM1, Chameleon = CM2; all 8 pieces on planets 1, 2, 3, 5, 6, 7, 9 | data.md §7; S001 L1299-1354; S002; S003 L826-866 |
| CM2 can stop after the Chameleon Helmet at the start of Inside Clank | endgame.md §2 |
| 25 skill points, 14 cheats (Treehouse at 25), 20 titanium bolts, skins total 20 | data.md §9; S003; S004 |
| Higher CM thresholds: Terror of the Skies 950, No More Varmints! 2,000 | S003 L444, L527; S004 SKIL11, SKIL18 |
| Treehouse: 4 extra Gadgebot Survival challenges, 10,000 bolts each | S002 L5789-5950 |
| Health cap 50 story, 75 CM | data.md §8 |

## Open gaps (become to-confirm checks unless noted)

| Id | Gap | What was tried | Plan |
|---|---|---|---|
| G-1 | Bolts per farm loop and loop time | No source measures it; enemy bolt values not decoded | Budget in rates.md; measure on the first CM1 loop, re-budget (a time budget, not `verify`) |
| G-2 | Whether the multiplier applies to crate bolts and challenge prizes | Getter has 4 callers; multiplication not read (data.md §11) | S002's farms assume yes; confirm on the first loop |
| G-3 | Location conflicts: **Hyperborean Helmet** (S001: top of the Otto statue; S002: on Otto's head after knocking it down; S003: behind a grind-locked door near Otto's head), **Hyperborean Body** (S001: in front of the ship pad on Dreamtime; S002/S003: the platform the saws cut up), **Chameleon Boots** (S001/S003: platforms after the last raft; S002: on the bridge at the end of the training) | Three guides read; placements are in compressed WADs | Steps name both spots, `verify` the exact one |
| G-4 | **Super Incognito skin** (4 bolts) is in the game's skin table but in no guide; all three guides say only 16 of 20 bolts can be spent | data.md §9 table; S001 L1890-1892; S002; S003 L330-345 | `verify` on the skin menu after 20 bolts |
| G-5 | Do Clank Challenges, races and Treehouse challenges pay again in CM | Prize code turns owned armour into bolts; repeat pay not read | Check on the first CM Metalis visit; money plan doesn't depend on it |
| G-6 | Treehouse challenges 1–3 have no solution in S002 (only the 4th is solved) | S002 L5850-5950; no other pasted source covers them | Needs another source (a video or a second guide) before those steps are written; owner may accept as a play-time gap |
| G-7 | Does a Static Barrier / Repulser Field hit reset the multiplier | S003 L565-568 (shield hit doesn't cost health for a skill point); reset is called from the hero-damage function | to-confirm in CM1 |
| G-8 | Warp back to before Otto after the credits | Wikipedia/wiki (F01 §4); neither walkthrough mentions it | Route does cleanup before Otto; check the post-credits menu |
| G-9 | Titan display names (`Titan %s`: V1 or V4 name) | Not traced in code; the PS2 RA titles use V4 names (Titan Dual Lacerator) | Use V4 names, low risk |
| G-10 | Storm the Front sometimes not awarded (R-A01 player comment, PS2 port: worked only after a restart) | One comment, other platform | Fallback note in the step |
| G-11 | Device compatibility file and 00-setup | Intake research only | Write device-compat.md before the skeleton |

Minor conflicts settled by game data (no check needed): More Cowbell at 8 skill points (data) vs 9 (S003); armour set percentages 20–96% (data) vs S003's larger numbers (extra bonus term, data.md §7).

## Exploit policy (lead decisions)
- **Intended, routed:** crate-respawn and full-planet loops (S002), x12 multiplier play, clearing a timed section of enemies and then rerunning it for Train Faster and Storm the Front (S001, S002 L4347-4354, S004: the timer restarts with the section; no glitch involved), Static Barrier for no-hit skill points.
- **Excluded:** the Be An Awesome Skyboarder fall-off shortcut that respawns the board near the finish (S003 and S004 both call it a glitch or deliberate mistake); route the clean run. The Treehouse system-clock trick (PSP clock 2:42–2:47 AM, S001 L3055-3062; S002 L5803-5805) is a clock change, not needed: 25 skill points open the Treehouse from the cheat menu. Save states and rewind (owner rule).

## Owner questions
1. **Achievement checklist.** No PSP RetroAchievements set exists; the PS2 port's set has 105 entries. Every one maps to PSP content: 10 story and 10 CM planet completions, 10 titanium-bolt sets, the 25 skill points, 7 gadget/item unlocks, 5 health milestones (to 75), 7 armour sets plus "unlock a secret armour set" (any combination set), "buy all weapon upgrades", 10 weapon unlocks + RYNO, 12 Titans + RYNOCERATOR, Bolt Juggler (x12), and the 4 Treehouse Clank Challenges. Three thresholds are worded higher than the PSP's skill point text (Pygmies 5 vs 4, cameras 11 vs 10, No More Varmints! 1,900 vs 1,535); the guide would aim for the higher number. **Recommend: include as a hand-ticked checklist** (it costs nothing beyond the 100% plan, and it gives per-planet ticks). Include?
2. **Hardcore and saves.** No skill point or checklist entry needs Hardcore Mode: it is only a cheat that unlocks at 24 skill points and is never switched on. No entry needs a save state or a clock change. Nothing to exclude. Agree?
3. **Weapon mods in the 100%.** All 23 mods cost 7.83 M (the 10 CM-only ones 7.55 M, about a quarter of all CM spending). The checklist's "buy all weapon upgrades" most likely means them. **Recommend: include**, bought last in CM. Include?
4. **Treehouse challenges 1–3** have no worked solution in the pasted sources (G-6). Accept them as play-time steps with the layouts and goals only, or should a relay/paste request for a solution be made first?
5. **Accept the other open gaps** (G-1 to G-5, G-7 to G-11) as play-time checks, each a `verify` step listed in to-confirm.md (times stay budgets)?

Already decided, no question needed: story → CM1 → CM2 only as far as needed; Hardcore excluded; intended farms allowed, glitches not; in-game saves only; no mods; new game; multiplayer (incl. the Dan skin) out of scope.

## Owner decisions at the gate (2026-12-24)
- **PS2 port's 105 RetroAchievements:** included in the 100% as a hand-ticked list. Where the PS2 wording asks for a higher number (Bury the Pygmies 5, Lights, Camera, Action! 11, No More Varmints! 1,900), the guide aims for the higher number.
- **Weapon mods:** all 23 included.
- **Treehouse secret Clank challenges:** written as play-time steps (goal plus a method to check), with a check for a possible fifth challenge.
- **Settled by standing rules:** Hardcore Mode and the multiplayer-only Dan skin excluded; no clock trick (25 skill points open the Treehouse); no Skyboard fall-off shortcut; Challenge Mode 2 stops after Inside Clank.
- **Gaps** become to-confirm checks in play.
- **Gate passed.** Stage 3 skeleton next.
