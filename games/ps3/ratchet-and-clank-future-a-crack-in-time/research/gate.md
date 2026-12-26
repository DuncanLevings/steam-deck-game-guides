# Research gate — Ratchet & Clank Future: A Crack in Time (PS3, USA BCUS98124, RPCS3)

Status: **passed (2026-12-26)** on the owner's answers: update 01.20 installed, Challenge Mode on Hardcore, no saves from earlier games, no RPCS3 patches. Stage 3 skeleton in `skeleton.md`.

- [x] **Core sources in the manifest** (`source-manifest.md`): D01 disc (decrypted with the owner's key), two complete walkthroughs reviewed area by area (S002 Ratchet12345 v1.09, and the IGN wiki walkthrough, 162 pages), Fandom wikitext (146 pages), Ratchet Galaxy (53 pages, not independent of Fandom for gold bolts and Zoni), GameFAQs skill point, trophy and puzzle guides, three trophy guides. Gaps explicit: optional paste P01, device pastes P-DEV-01 to 03, GameFAQs image maps not captured.
- [x] **data.md:** owner's disc (VERSION 01.01, APP_VER 01.00). Designer CSVs, 605 level scripts (shipped logic checked), 23,385 moby instances and the US text decoded and validated (§11). Corrected after the systems pass: four weapon rows renamed (C6) and the Hardcore setting (C9). **The executable is not decrypted yet**: its open list is in §12 and request (e) below.
- [x] **Stages** (`stages.md`): every Great Clock sector, planet, space sector with moons, Vorselon's three ship visits, the Battleplex cups and the post-game, from game data cross-checked against both walkthroughs. Per-level collectible counts agree exactly in all three (40 gold bolts, 40 Zoni, 10 holo-plans, 21 Constructo mods).
- [x] **Systems** (`systems.md`): 28 systems with unlock, caps and use; handbook outline (13 topics after Links).
- [x] **Recruitables / classes:** not applicable.
- [x] **Coverage** (`../coverage.json`): 37 trophies and 278 collectibles (gold bolts 40, Zoni 40, skill points 46, holo-plans 10, Constructo mods 21, weapons 18, level 5 ×17, Omega level 10 ×17, armour 3, Aphelion upgrades 10, Battleplex challenges 20, space missions 16, skins 8, cheats 7, progress 5), each with a known method and pass (`stages.md`, `missables.md`, `systems.md`). Step ids are filled in Stage 3 onwards. Skin and cheat exclusions wait on (d).
- [x] **Missables** (`missables.md`): nothing permanently missable. Planets stay open, space missions can be retaken, and after the credits the warp-back keeps everything reachable. Watch-points: never lower the difficulty during the story; pick warp-back at the credits; the 40 Zoni → Vorselon → Museum chain is post-game only; four skill points are easiest on the first pass.
- [x] **Builds:** not applicable.
- [x] **Rates** (`rates.md`): no source times a farm, so every rate is a labelled planning budget. Story income (about 1.05–1.1 M bolts) covers story purchases (666,000; 591,000 with a Tools of Destruction save) and gives the 1,000,000-bolt trophy without a grind. Omegas cost 5,105,000; one Challenge Mode run plus Battleplex replays covers most of it. Weapon XP to level 10 needs a farm of about 10 hours on the budget.
- [x] **Post-game** (`endgame.md`): Vorselon's third visit (40 Zoni), the Insomniac Museum, Challenge Mode with Omega weapons to level 10, hero level 19 (199 health), all Aphelion upgrades.
- [x] **Mods:** no game mods. RPCS3 patches only; the owner picks below.
- [x] **Exploit policy** (`rates.md`): every farm is intended play (the bolt multiplier, Battleplex replays, crate sweeps, planet replays). No glitch farm is used. Infinite Ammo is a cheat and excluded.
- [x] **Device** (`device-compat.md`): RPCS3 status Ingame (2026-10-23). The old series freeze is fixed in current builds; one open report of new freezes (Great Clock A/C, Space Sector 3). No Deck frame-rate report found. Settings: Vulkan, LLVM, 60 cap, Read Color Buffers on, Resolution Scale 100%. `00-setup` is planned there. Unverified until run on the Deck.
- [ ] **Relay requests:** none. Paste requests open (all optional except as noted): P-DEV-01 RPCS3 wiki, P-DEV-02 RPCS3 forum, P-DEV-03 Reddit, P01 PlayStationTrophies (`relay/requests.md`).
- [x] **Source registry:** new lines prepared (GameFAQs ID 959038 and curl access, Neoseeker, IGN wiki, Sony update XML, RPCS3 compatibility API).

## Open gaps

- **Executable-only facts** (`data.md` §12), answered once the owner decrypts the EBOOT (e): which difficulty trophies a Hard clear awards (the written sources agree "that setting or higher"), the difficulty columns, bolt multiplier rules, whether Omega is Challenge-only, bolt trophies (written sources: total collected, spending counts), the conditions of 34 of the 46 skill points (written sources cover all 46), skin and cheat costs, hero level cap.
- **Play-only:** whether cups reset in Challenge Mode, whether enemies respawn on re-entry, the exact warp-back point, whether the Tools of Destruction and Quest for Booty saves are detected in RPCS3, measured farm rates.
- **Small conflicts:** the Krell Constructo pickup (Skyburst or Rapid Fire), the Mustachio Furioso skin threshold (8 or 9 gold bolts), the Tools of Destruction discount on Omega prices.
- **Device:** frame rate by area, freezes on the current build, pause and resume, motion sections.

## For the owner

**(a) Game update 01.20.** A 14.6 MB update exists (no patch notes found; about the size of the executable, so it likely changes only the code). Recommendation: **install it** in RPCS3, because it is the newest official version and recent reports are on it. Or stay on the disc's 01.00.

**(b) RPCS3 patches** (pick any or none):

- **Unlock FPS** (both versions): raises the cap above 60. Little use on the Deck.
- **Skip Intro Logos** (01.20 only): skips the boot logos.
- **1280x720 Resolution** (01.20 only): sharper than the native 960x704, more GPU load.
- **Infinite Ammo**: a cheat, excluded by policy.

**(c) Max difficulty.** The story runs on **Hard** (the hardest setting at a new game). A **Hardcore** setting unlocks after the first clear (one source: Ratchet deals ×0.7 damage, takes ×1.5, health crates heal 20%). It is a difficulty level, not a permadeath mode, and has no trophy. Play the Challenge Mode run on **Hardcore** (the max-difficulty rule) or on **Hard**?

**(d) Saves from the earlier games.** A Tools of Destruction save halves four weapon prices, and a Quest for Booty save unlocks a skin. Will both finished saves be in the same RPCS3 install? If yes, the route uses them; if not, the Quest for Booty skin is excluded. Pre-order and code skins: include the pause-menu code skin, exclude the pre-order-only items?

**(e) Decrypt the executable once.** In RPCS3: Utilities → Decrypt PS3 Binaries → pick the game's `EBOOT.BIN`. With update 01.20 installed, pick the installed one (`dev_hdd0/game/BCUS98124/USRDIR/EBOOT.BIN`). Without it, pick the copy staged at `research/source-notes/data/eboot/EBOOT.BIN`. Leave the `EBOOT.elf` beside it (or tell me where it landed).

**(f) Cover art:** please supply the game's cover image.

**(g) Accept the open gaps above**, including the optional pastes.
