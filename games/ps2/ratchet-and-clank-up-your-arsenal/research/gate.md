# Research gate — Ratchet & Clank: Up Your Arsenal (PS2 NTSC-U v1.00, PCSX2)

Status: **passed (owner, 2026-12-22)**. Skeleton deferred until the owner is closer to playing.

- [x] **Core sources in the manifest:** S001 (RSmit v2.00) and S002 (Evan Falon v1.05) pasted and fully read; R-A01 (200 achievements) parsed; F01 intake findings; D01 disc and D02 decomp. No relay requests open (P01-P03 received).
- [x] **data.md:** owner's disc (NTSC-U v1.00, executable SHA-1 matched to the decomp's config), 34 single-player level programs. Decoded and validated: weapon table, vendor availability, earlier-save effects, armour, max health, skill points, Titanium Bolts, Challenge Mode rules (pass 1); arena challenges and prize rule, Sewer Crystal pay and count, VR prizes, RY3NO, OmniWrench, nanotech cap, armour unlocks, skins (pass 2, §5). Not decodable in budget: Ranger mission logic, planet-unlock order, ship upgrade prices, story-boss replays (each recorded with what was tried).
- [~] **Stages:** stages.md merges S001 and S002: 36 visits with unlocks, vendors, collectibles and achievements; every one of the 200 achievements and 155 collectibles placed once (script check). §D: 17 of 23 rows settled by game data or owner decisions; **open:** visit order after Daxx (S001's chart used), Holo Shield timing, Obani Gemini bolt 1, Nano-pak source (guides agree), Ranger prizes (S001 only), story-boss replays.
- [x] **Systems:** systems.md, updated with pass 2 (VR x20, RY3NO, OmniWrench, old saves, Museum).
- [x] **Recruitables / classes:** none.
- [~] **Coverage:** coverage.json has 200 achievements and 155 collectibles; `ra-all-of-you-thieves` excluded (owner). Steps get mapped in Stage 3. **Open:** where some RA-only tasks are (missables Open 2), settled in the phase passes.
- [~] **Missables:** missables.md. Real risks: one-time story fights, the 50-death story limit, and the two one-playthrough achievements, now planned for the Challenge Mode run. **Open:** whether story bosses replay before Challenge Mode (play).
- [x] **Builds:** not a build-driven game.
- [~] **Rates:** rates.md. Prices and prizes from game data; times are planning budgets. **Open:** Ranger pay in Challenge Mode; whether Sewer Crystals respawn in Challenge Mode (the plan works either way).
- [x] **Post-game:** endgame.md. Challenge Mode closes the 100%; a second Challenge Mode start for `ra-beyond-challenged`; the Museum through the Trophy Room.
- [x] **Difficulty:** difficulty.md. Challenge Mode's per-planet factors, and the story's death-based easing, which cannot be turned off.
- [x] **Mods:** none chosen (intake); none exist for this game on OpenRAC.
- [x] **Exploit policy:** no exploits in the route. The Heat Street Shield Charger loop and challenge-quit ammo refills are intended (they use normal menus). Excluded: PCSX2 save states and rewind, the OpenRAC launcher save editor, the 3 AM clock change (owner).
- [~] **Device:** intake-findings.md: PCSX2 GameIndex fixes apply automatically, 16:9 patch for the owner's CRC; no Steam Deck report found. `00-setup` planned as for the first two games' PCSX2 setup. **Owner: re-check OpenRAC when play starts.**
- [x] **Paste requests:** P01-P03 received; none open.
- [x] **Source registry:** no new sites in this pass.

## Owner questions
1. **Old School Ratchet skin.** It comes only from a Ratchet & Clank (2002) save on the same memory card, and you chose no earlier saves. If RetroAchievements counts it for `ra-huge-wardrobe` and `ra-legendary-lombax`, both become impossible. Proposal: mark both `verify` and check the skin list in Challenge Mode; if they need it, exclude them with that reason. OK?
2. **Accept the open gaps above** as play-time checks (visit order after Daxx, story-boss replays, Ranger pay in Challenge Mode, crystal respawn, RA-only task locations)? Each becomes a `verify` step with what was tried, listed in to-confirm.md.

Already decided, no question needed: bolt farms allowed (intended only), Story then Challenge Mode, no earlier saves, Sly 2 demo excluded, Museum in Challenge Mode through the Trophy Room, new game, no cover image yet.

## Lead decisions before the owner checkpoint (2026-12-22)
- Old School Ratchet: RA's Huge Wardrobe says "purchase every skin" and Old School is never sold (save-unlock only), so Huge Wardrobe and Legendary Lombax stay in scope; both carry a `verify` to confirm in play that Old School isn't counted.
- Open gaps (post-Daxx order, Ranger mission pay in Challenge Mode, story boss replays, ship upgrade prices, other CM damage bytes, crystal respawn, small locations) become play-time `verify` items per the standard rule; no owner decision needed.
