# Research gate — Secret Agent Clank (PSP, USA UCUS-98697 v1.01, standalone PPSSPP)

Status: **passed (owner, 2026-12-24)**. All pastes in (P01–P10); owner decisions recorded (bottom).

- [x] **Core sources in the manifest** (`source-manifest.md`): D01 disc, R-A01/R-A02, S001 (the only full walkthrough that exists: GameFAQs has one, StrategyWiki none), S003 skill points, S004 alien codes, S005 Weapon Guide, W01 bolts, W02 game page, Q01 Chalice Q&A, F01 device.
- [x] **data.md:** owner's disc v1.01; tables byte-identical in all 30 level PRXs. Decoded: levels, weapons (prices, XP, ammo, Titan/Proto, RYNO 2,000,000), 19 mods, items, vendor stock by level, health (story 60, CM Ratchet 90 / Clank 85), CM multiplier ×12, 65 skill points, 14 cheats, 23 titanium bolts per level, 21 skins (23 bolts to buy all), 25 arena + 8 Gadgebot + 9 vehicle challenges with prizes, 27 alien codes, Zoni and Dallas Chalice codes. Not decoded (compressed WADs): object placements.
- [x] **Stages** (`stages.md`): 50 missions (39 story, 11 optional), order agreed by the text bank, S001, S003 and RA; every stage is validated game data + S001 (no second walkthrough exists), cross-checked by S005 for gear and keycards. Thin spots (Go Long, Mission: Possible objectives) are in `to-confirm.md`.
- [x] **Systems** (`systems.md`): every system with unlock, caps and use; 19-topic handbook outline.
- [x] **Recruitables / classes:** none.
- [x] **Coverage** (`../coverage.json`): 189 achievements + 244 collectibles, every one with a known method and planet (S005 settled weapon, mod, gadget, keycard and shades sources). Excluded (9): Hardcore Mode cheat; 4 Size Matters skins and RA Prior Heroics (owner); Map-O-Matic, Box Breaker, Hypershot (unused records: in no vendor stock, absent from S005).
- [x] **Missables** (`missables.md`): nothing in scope permanently missable (Case Files replays every level; Chalice is in the Treehouse, CM). Starting Challenge Mode overwrites the active save and clears Case Files (S005): every story-only item is done before it. Never quit the emulator mid final boss (RA comment).
- [x] **Builds:** not a build-driven game.
- [x] **Rates** (`rates.md`): prices are game data (Blowtorch/Umbrella Proto 50,000 confirmed by S005). No source gives a farm rate, so times are labelled planning budgets. Farm: replay a Ratchet arena challenge in CM at ×12 (multiplier resets on damage); first runs measured and re-budgeted. Endgame cost **7,863,000 bolts** (story 563,000, CM 7,300,000). Farming budget 4–8 h; whole plan about 26–35 h.
- [x] **Post-game** (`endgame.md`): one Challenge Mode run: RYNO, Titan/Proto weapons, Hot Foot 2.1, alien codes → Treehouse, health caps. No superboss.
- [x] **Difficulty** (`difficulty.md`): no menu; CM is the hardest state; Hardcore excluded.
- [x] **Mods:** none (intake).
- [x] **Exploit policy:** arena/level replays at ×12 are intended. Treehouse concept art crediting unearned skill points (RA player comment) is treated as a bug: earn all 65 first and open the concept art last (owner question 4).
- [x] **Device** (`device-compat.md`): SM setup carries over; compat.ini DeswizzleDepth only; bloom #19370 open → native resolution; latency check for rhythm and button-prompt sections; no Deck report. `00-setup` planned there.
- [x] **Paste requests:** P01–P10 answered; no relay requests.
- [x] **Source registry:** updated (Fandom now Cloudflare-blocked in the built-in browser; SAC sources).

## Owner decisions (2026-12-24)

1. **RetroAchievements:** use set 2758 as the checklist anyway (EU-only hash; ticked by hand). All 189 stay in coverage.
2. **Size Matters save:** **excluded**. The 4 SM skins and RA "Prior Heroics" are excluded in coverage.json; no SM-save step in `00-setup`.
3. **Second walkthrough:** owner chose to wait for P04; it turned out StrategyWiki has none, so stages rest on game data + S001 (allowed by the gate). The Weapon Guide (P10) is asked for the item-source gaps.
4. **Treehouse concept art:** a bug; earn all 65 skill points before opening it.
