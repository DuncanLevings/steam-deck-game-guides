# Research gate — Ratchet: Deadlocked (PS2 NTSC-U v1.00, PCSX2)

Status: **passed (owner, 2026-12-23)**.

- [x] **Core sources in the manifest:** S001 (Jigganis) single-player sections fully read, online section keyword-searched only (no single-player content found); S002 (Darin Dye) and S003 (RSmit skill points, 165 rows) fully read; R-A01 (133 achievements plus comments) parsed; F01 intake findings; D01 disc and D02 decomp. Relay requests P01-P04 all received.
- [x] **data.md:** owner's disc, executable SHA-1 matched to the decomp; weapons, vendor grants, difficulty rows, 104 challenges with prizes and prerequisites, 165 skill points, 6 cards, nanotech. 15 gaps listed in its §4; the ones that matter are below as verify candidates.
- [x] **Stages:** stages.md, 35 stages (18 story, 17 Challenge Mode) from data plus two walkthroughs that agree on order (Dread Point gates allow no other order). Every one of the 133 RA ids and 304 collectible ids placed exactly once (generator check plus an independent count). §D: 13 disagreements, all settled by data or by both walkthroughs; data.md's medal colours are superseded.
- [x] **Systems:** systems.md (challenges and Dread Points, weapons, mods, nanotech, bots, wrench, vehicles, skill points and cheats, cards, skins, Challenge Mode, kill stats).
- [x] **Recruitables / classes:** none.
- [x] **Coverage:** coverage.json: 133 achievements, 304 collectibles (skill points 165, Exterminator challenges 89, cards 6, weapons 8, Omega mods 8, Megas 10, wrench 7, bot upgrades 7, bot weapons 4). Nothing needs online or split-screen play, so **nothing is excluded**. Steps get mapped in Stage 3.
- [x] **Missables:** missables.md. No permanent missables among challenges or skill points. Handled risks: Slugga hub return after the CM credits, the Dread Point top-up before Challenge Mode, the one-way Control Level, run-level traps.
- [x] **Builds:** not a build-driven game.
- [~] **Rates:** rates.md. Prices and prizes from data; story drops and the Endzone farm are planning budgets (S002's 5 M in 2 minutes is unmeasured). Measure on the first CM farming session.
- [x] **Post-game:** endgame.md. One Challenge Mode loop closes everything; no second loop needed.
- [x] **Difficulty:** difficulty.md. Hero has no hidden easing; the lower-difficulty prompt is always declined; 3 skill points and 17 RA items need Exterminator, all in the CM run.
- [x] **Mods:** none chosen; none exist for this game on OpenRAC.
- [x] **Exploit policy:** the Endzone multiplier farm is intended (normal challenge replay and mods). The Light Speed restart trick (S003) uses the game's own vehicle restart; the guide gives the straight method first. Excluded: PCSX2 save states and rewind, lowering the difficulty.
- [~] **Device:** intake-findings.md: GameIndex fixes apply automatically; 16:9 patch for the owner's CRC; no Steam Deck report found. `00-setup` planned as for the earlier PCSX2 Ratchet guides. Re-check OpenRAC when play starts.
- [x] **Paste requests:** P01-P04 received; none open.
- [x] **Source registry:** no new sites in this pass.

## Owner questions
1. **Texture pack.** The intake draft listed a PCSX2 4K texture pack (visual only, not checked). Leave it out (recommended), or research it for `00-setup`?
2. **Accept the play-time gaps below** as `verify` items (each written with what was tried and listed in to-confirm.md when the phases are written)?

Already decided, no question needed: Hero then Exterminator Challenge Mode, intended bolt farms allowed, no earlier saves, new game, cover image later, online and split-screen out of scope.

## Verify candidates (play-only gaps)
1. How Alpha mods are gained in the story (probably one per weapon level-up, inferred from RA unlock rates). Decides whether `ra-a-good-start`, `ra-the-ultimate-weapon` and `ra-stocking-up` are story or Challenge Mode items.
2. Whether Dread Points, challenge win counts, skill points and kill statistics carry into Challenge Mode. The plan tops Dread Points up to 407,000 in the story either way.
3. Whether the CM weapon flags are what open each Mega (planned order in stages.md C01).
4. Skin list and star prices; whether any skin is multiplayer-only (`ra-hey-nice-digs`).
5. The seven flagged rows (57, 84, 91, 101-103, 108) are absent from the planet menus.
6. Whether a 30-second Reactor Battle counts for `ra-high-speed-hero`, and whether 9 weapons plus the wrench last through Heavy Metal for `ra-weapon-roulette` (fallbacks in Challenge Mode).
7. Mini-Turret Launcher capacity for 15 turrets (`ra-mini-turret-mayhem`): how many Ammo mods it needs.
8. Exterminator unlock point (sources: story clear; code not traced).
9. Story money: whether drops cover the 1.57 M story list without a farm.
10. Endzone farm rate (replace the 10 M/hour budget with a measurement).
11. Nanotech off-by-one: that CM step 91 is what reaches 101 for the Eviscerator card.

## Owner decisions at the gate (2026-12-23)
- Gate approved; start the Stage 3 skeleton.
- PCSX2 4K texture pack: left out (vanilla visuals).
- The 11 play-only gaps become `verify` items.
