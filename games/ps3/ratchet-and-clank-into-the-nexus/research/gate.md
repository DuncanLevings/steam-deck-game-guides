# Research gate — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01, RPCS3)

Status: **passed (owner accepted all items and the open gaps, 2026-12-27)**.

- [x] **Core sources in the manifest** (`source-manifest.md`):
  - D01: disc and update 01.01, decrypted with the owner's key.
  - S001: Warhawk FAQ v3.0, the only complete walkthrough readable, **fully reviewed** (lines 1–1195).
  - Fandom wikitext, 100 pages: missions, hubs and planets reviewed; the script page by ranges only.
  - IGN (36 pages, no real walkthrough), Ratchet Galaxy (38 pages), trophy lists, VideoGamesBlogger (partial).
  - P01 (second walkthrough, GameFAQs MasterVG782), P02 and P03 (trophy roadmaps): pasted by the owner, **received and reviewed** (`source-notes/facts-pastes.md`).
  - Gaps explicit: no timed farm rates anywhere; no raritanium location list outside D01.
- [x] **data.md:** owner's disc v01.00 and update 01.01. 25 designer CSVs, every level's plain Lua, `instances.lua`, US text and `TROPHY.TRP` decoded and validated (§11); the 01.01 diff read (§13). The owner's decrypted 01.01 executable answered the §12 questions (§14, `confirm-code.md`). Three slips in §1, §4 and §8 were corrected (`systems.md` C-DATA1–3).
- [x] **Stages** (`stages.md`): every level and area in order with its gate, bosses, enemy types, collectibles and story trophies, from **validated game data plus one walkthrough** (the rule's second option), with Fandom as a third check. Per-planet counts agree in all three. 23 conflicts recorded (C-ST1–C-ST23); most are settled by data. Still open, all read on screen: C-ST2 prize display, C-ST12/13 target counts, C-ST19 Silox plan deadline (low risk), C-ST22 the 01.01 gold bolt. No enemy levels exist (`enemy.csv` gives per-class stats).
- [x] **Systems** (`systems.md`): 24 systems with unlock, caps and use; the 100% list; the trophy table; a handbook outline of 12 topics after Links.
- [x] **Recruitables / classes:** not applicable.
- [x] **Coverage** (`../coverage.json`): 23 trophies and 154 collectibles. The collectibles are gold bolts 12, holo-plans 9, skill points 40, weapons 12, Omega 12, level 6 ×12, raritanium grids 12, armour 4 (Volcanox excluded: pre-order code), Destructapalooza 20 challenges + 4 cups, Netherverse 6, Thram 10 (keys 6, trades 3, parrot) and hero level 20. Each has a known method and phase (`stages.md`, `systems.md` trophy table, `missables.md`). Step ids come in Stage 3. Your Worst Nightmare's exact enemy list waits on (a); the method (scare every type met, Mr. Eye last) does not.
- [x] **Missables** (`missables.md`): nothing permanently missable. Challenge Mode replays everything, the arena repeats the boss classes, and the story save returns to before the final mission. Watch-points with confidence levels:
  - Droppin' Dropships on the first Yerek visit; Vandal before Neftin.
  - Never change the difficulty during the story.
  - Install 01.01 before Yerek (gold bolt fix).
  - Collect all 12 gold bolts before any Omega.
  - Story-save clean-up before starting CM; the single autosave.
- [x] **Builds:** not applicable.
- [x] **Rates** (`rates.md`): no source times a farm, so every rate is a labelled planning budget with stated assumptions.
  - Story ≈ 12 h, with no bolt grind (purchases 446,000 against about 0.6–0.75 M of income).
  - CM ≈ 13–14 h, including one combined farm block of 4–5 h: Iron Lombax replays under the multiplier for bolts (shortfall about 1.4–1.9 M of the 4,750,000 for Omegas and Nether armour), weapon XP (about 6,000) and a raritanium contingency.
- [x] **Post-game** (`endgame.md`): no superboss or extra area. Post-game = return to before the final mission, then CM with Omegas to V6, Nether armour, the Platinum Cup, hero level 20, all grids.
- [x] **Mods:** none (owner). The RPCS3 patch choice is (b).
- [x] **Exploit policy** (`rates.md` table): every routed method is intended play (multiplier, arena replays, horn sales, checkpoint continues). Not routed:
  - The Netherverse checkpoint shift-count trick: possibly an oversight in the counter.
  - Lowering the difficulty, and the in-game cheats: both excluded by policy.
  - No glitch farm appears in any source.
- [x] **Device** (`device-compat.md`): RPCS3 status Ingame (2019 entry); the series freeze is fixed in current builds; one tester reports the game fine on a Deck; no measured frame rate. Settings and the `00-setup` plan are there. Unverified until run on the Deck.
- [x] **Relay / paste requests:** done. P01–P03 received and reviewed; P-DEV-01..04 also pasted and folded into `device-compat.md` ("Owner pastes (2026-12-27)") (`relay/requests.md`).
- [x] **Source registry:** the Into the Nexus entry is added to `docs/research/source-registry.md` (2026-12-27).

## Open gaps (to-confirm list)

Each item says what is uncertain, what was tried, and what settles it.

**Executable-only** (`data.md` §12): **answered** from the owner's decrypted 01.01 executable (`confirm-code.md`, `data.md` §14).
1. **What ULTRA is** (DF03): settled. A CM layer on top of the chosen setting, every CM run; CM enemy damage uses ChallengeDamageMultiplier.
2. **Omega purchase:** settled. 1 gold bolt + MegaPrice; V3 → V4 on purchase; XP cumulative.
3. **Raritanium per grid cell:** settled. `mods.csv` Cost (1 per normal cell).
4. **CM multiplier:** settled. ×10 cap, m kills per step, reset on damage, loot bolts only. ChallengeHealth is the Legend health base; how it combines with the per-level table is open (read max health on screen).
5. **Engine-side trophies:** settled (Zombies ids 3–13, no RYNO; Arsenal incl. RYNO; Volcanox not needed; Greed and Precious Metal lifetime collected; 12 Nightmare classes; Exterminator no non-wrench hero damage). Open: whether the Nightmare progress survives the CM reset (W says it does).
6. **Skill-point counters:** award sites found; the conditions checked match the text. 16 not read in full; the text stands.
7. **Cheats and concept art:** settled (13 thresholds as W). Skin unlocks and whether cheats block trophies: open, not used by the route.
8. **Reward size reach:** settled. ×4 on arena first prizes and scripted rewards (horn sales included), not arena repeat prizes; loot bolts take the kill multiplier. Open: the wiki's larger Silver/Gold figures (read on screen).
9. Text-tag hash: skipped (tooling only).

**Play-only** (`verify` in the phases):
- C-ST2: whether the screen shows the data's Silver and Gold prizes (read To the Skies: 5,000 vs 8,000).
- C-ST12/13: the targets of Kill Shot, Precision Shooter, Wrench-o-Rama, Cracking Time and Stay Frosty on Legend.
- Whether CM writes a new save or replaces the single autosave (`missables.md` M4, M8).
- Whether CM resets the cups and the Thram chain (T-CMRESET).
- Whether dropships exist after Yerek, and whether Silox windows in closed areas stop counting (M1, M2).
- Whether the post-credits return reaches the museum and freeway segments (M11).
- Whether `goldbolt_NGPlus_3` shows on the 01.01 story save's Yerek return (C-ST22).
- Measured farm rates (T-FARM).

**Second walkthrough:** closed. P01 is received and cross-checked against `stages.md` §C; no route, price or count changes.

**Data pass corrections:** done (data.md §1, §4, §8 and the intake, 2026-12-27).

**Device:** frame rate by area, freezes on the current build, the main menu with a save present, pause and resume, sleep and wake (`device-compat.md` Open).

## For the owner

**(a) Executable:** done (owner installed 01.01 and decrypted the EBOOT, 2026-12-27); answers in `confirm-code.md`.

**(b) Runtime and patches:** answered 2026-12-27. RPCS3 on the PC streamed to the Deck (Sunshine + Moonlight); **Unlock FPS on** (Vblank 120). Plan and play checks in `device-compat.md` → Chosen runtime.

**(c) Challenge Mode difficulty.** The story runs on **Legend** (the hardest named setting, needed for The Legend). For CM the route uses the hardest setting CM offers: Legend; CM adds the hidden ULTRA layer by itself on any setting (enemy health ×4.4, enemy damage ×1.5 × the level's 3–7 multiplier, ×2 XP, ×4 scripted rewards; `confirm-code.md` §1). No trophy depends on the CM difficulty. Accept, or choose another?

**(d) Cheats.** Skill points unlock in-game cheats (Unlimited Ammo and others). The route leaves them off as against the max-difficulty rule. Accept?

**(e) Pastes:** closed. P01–P03 received and reviewed; P-DEV-01..04 pasted too (`relay/requests.md`).

**(f) Accept the open gaps above.**
