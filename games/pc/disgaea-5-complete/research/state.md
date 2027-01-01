# Research state — Disgaea 5 Complete

Updated 2026-12-08. Bootstrapped from existing research notes and sources.md because this pack had no state/manifest files. Existing route approval is recorded in research/README.md and route-skeleton.md (2026-12-06); this follow-up does not reopen route design.

## Status

Complete as of 2026-12-09 after the Stage 5 review (research/review.md). 26 verify flags stay open for play-time confirmation (to-confirm.md; 2026-12-17 count after the data retrofit).

## Latest batch: full Evility sets (2027-01-01)

Phase 056 now has complete Unique and 17-slot Common sets for all five attackers, Android and the five supports, plus final 20-slot sets for the attackers and Android, per setup. Steps 063, 064, 068, 078, 082 and 174 point to them; handbook 07 and 24 updated (bonus kinds and caps). Majin has his own step (056-support-build-majin); the owner uses him in place of Metallia/Pram. One new verify: five Unique slots on two-native characters. Details in phase-notes/056-support-build.md.

## Earlier batch: first Lv9999 training progression (2026-12-28)

Owner play test corrected the Carnage training jump: normal Final Trial at 20 stars was faster than Carnage First Trial at 1 star around Lv6000, and Carnage Final Trial's first-clear enemies were not feasible. Phase 046 now starts with normal Final Trial and switches only for faster reliable EXP/min; phase 047 and handbook 23 follow the same progression. Details and limits in phase-notes/046-first-9999.md.

## Earlier batch: Lv 99 trick and class ranks (2026-12-22)

Owner ruling 2026-12-22: the Lv 99 trick is **allowed and routed** (supersedes the 2026-12-06 exclusion). Growth blocks 1–3, 026, 031, 034 and handbook 05/13/29 rewritten; star-level formula in difficulty.md. Class targets moved later: Rank 2 in block 1, Rank 3 in block 2, Rank 4 in block 3 or the post-game. New steps 008-growth-1-lv99, 015-growth-2-knights, 015-growth-2-first-seats; 008-growth-1-seats deprecated. team-plan.md's draft tables predate this; handbook 29 is current. Relay R23 answered [S96]: 4-3 merge step 008-growth-1-merge added. No relay open.

## Earlier batch: team by stage (2026-12-21)

Owner asked for a named main ten at every stage. Research only: team-plan.md (TP-01 to TP-07: generics as reincarnating seats, availability table, forced lineups, mods, community picks, draft table). Relay R21 answered and folded in (TP-06): revised draft swaps Magic Knight for Pram. Owner approved the Pram version (2026-12-21) and it is written: hb 29-main-team; new steps 001-episode-1-main-ten, 002-episode-2-christo-in, 003-dlc-scenarios-1-pram-in, 009-episode-5-usalia-in, 008-growth-1-seats, 015-growth-2-seats, 024-growth-3-seats; 008-growth-1-reincarnate deprecated; 028 team step, 020 Celestial Host, hb 05/24 updated. Validator clean. TP-G1 handled in step text (subclass only if listed), no verify.

## Earlier batch: base install decoded (2026-12-17)

Owner installed the Steam base game (data.md D03). Its database decodes with nispack.cjs; gen.cjs now reads base values from it: 129 resolved fields corrected in data/, 0 provisional left, no step text affected. data-01 and data-02 resolved (Professional = critical damage). Next: none for data; enemy/stage/item tables still have no documented layout.

## Earlier batch: game data retrofit (2026-12-17)

See data.md and audit.md. Steam install not on the research PC; both mods' database tables decode (D01 Overlord loose tables, D02 CD5E NISPACK). Five databases generated (classes 50, characters 55, evilities 579, innocents 97, bills 178), base values partly provisional (to-confirm data-01). 60 steps and 4 handbook topics linked. Audit: 0 contradictions; fixed Love Therapist name, settled CD5E Chara World tiers in 055/057 (055 verify removed). For the owner: Professional crit wording (data-02). No enemy, item or quest database (no documented layouts). Next: rerun gen.cjs on the base install when available.

## Earlier batch: device change to the Steam Deck (2026-12-13)

See device-compat.md (SD-01 to SD-12; the Odin research moved to odin-compat.md). Deck Verified [S88], ProtonDB Gold [S89], stock Proton, SkipMovie=1 kept [S90][S91]. 000-setup rewritten for the Deck: install, switching (bring the guide up at the base or on your turn; verify), intro movie via Desktop Mode and Dolphin, options, cloud, Overlord via launch option [S92] (verify), CD5E via Browse local files (verify). 000-setup-container deprecated (GameNative-only). Handbook 01, 21 and 004 button note no longer mention the Odin or Android. game.json `device` filled (compat great, unverified); `odin`/`thor` kept as deprecated. Blocked: ProtonDB report text, PCGamingWiki, SteamDB depot (no relay needed; device tests settle the open items). Next: owner tests on the Deck.

## Earlier batch: device change to the Odin 3 Portal (2026-12-08)

See device-compat.md. Odin 3 GameNative reports [S84] and GameNative v1.4.2 source [S85] retargeted 000-setup: proton-9.0-x86_64 + Turnip Gen8 V30 container (verify: no Portal or 1.3+ reports), new step 000-setup-switching (Suspend and auto-resume; verify: no report of resuming this game), intro movie still skipped, button notes moved to the Odin (Nintendo-style ABXY [S86]). Handbook 01/21 and 004 button note updated. game.json gained `device`; `thor` kept as deprecated. No blocked sources, no relay needed. Next: owner tests on device; resolve the two new to-confirm entries.

## Earlier batch: records questions

See records-follow-up-2026-12-08.md for claim-level evidence and limits.

- 095-records-2-index: finite denominator and terminal Data Shop display unresolved. Active capacity, lifetime discoveries and individual-world research % must be distinguished. Conflicting RenamonFOX trophy wording logged. Changed no-growth completion into a session checkpoint.
- 099-records-3-gaps: vanilla and mod ceilings unresolved. CD5E retains enemy Overloads; removed Evilities do not count missing watched animations. Changed stalled-counter completion into a pause with missing-entry notes.
- 159-records-9-carnage-joke: recovered 45 named Carnage quest reward sources from existing library. Route now lists all 45 named rewards plus the TV lead (bottom-screen list, no table). Single-source rows, TV version, Meat Shank label disagreement, full inventory and mod comparisons remain open. Removed unsourced random drop/shop search as a claimed method.

## Carnage Baal (T2 pasted 2026-12-08)

- 170-carnage-baal-fight rewritten from [S83] (Reddit 20-star clear write-up) and [S80] p02 (Steam replies 16–20): Elixir/Thimble curry recipe, two squad leaders with 20 members and 225+ prisoners, Rage/Impact Charge by base trips, single-colour floor keeping ATK+50/DEF-50 symbols and destroying Enemy Boost, Christo's Overload, Wind Baal/Bit, 20-hit Archer combo, two Squad Attacks in one turn. Verify removed: method sourced by a full clear write-up plus corroborating posts.

## Resume without repeating research

Read source-manifest.md, then the follow-up and to-confirm.md. Use the private captures at the listed sections. Next useful evidence is unmodified quest/reward data and actual Data Shop counters, including denominator/reachability comparison per setup; additional broad searches are unlikely to improve the existing negative findings. No live game/save inspected. No blocked sources this batch and no relay needed.

## Validation

npm run validate passed: 0 errors, 0 warnings (497 game steps). git diff --check passed. All three factual verify flags remain. Other previously parked questions stay parked.
