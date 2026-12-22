# Phase notes: 16-challenge-gold-weapons, 17-challenge-weapon-kills-early, 18-challenge-weapon-kills-late

Covers all Challenge Mode phases, 16-challenge-start to 26-challenge-dreks-fleet (split from the original three stubs on 2026-12-21; step IDs renamed to their new phase prefixes).

Research pass 2026-12-21. One file for the three post-game phases: they share one Challenge Mode playthrough.

## Evidence used
- difficulty.md C-CM-1..8 (decomp `pause.c`), data.md T1 (gold prices), stages.md A and B (CM replays every mission), systems.md (approved farms), missables.md.
- R-A01 (raw) L1494 Truly Skilled, L578 Intergalactic, L1715-2326 the 48 weapon-kill entries (exact lockout lists), comments L2418, L2442-2450, L2458, L2460, L2492, L2508.
- S007 F04/F05 extraction: gold rooms (Gemlik: 5 in the story, all 10 in CM; Novalis Tobruk Crater teleporter by the landing pad, CM only), Goodies unlocks.
- S002 L1166-1178 and S003 L322-323 (Kerwan Robo-Pup spawner after Big Al's glide), S002 L4215-4226 (Kerwan underpass cars), S002 L4275-4286, S004 L765-773, S003 L1591-1601 (Gemlik spawner arena), S003 L600-647 (Nebula G34 barriers + Taunter), S001 L836-838, L1127, S002 L3746, L3904 (Taunter into force fields).
- New game-data reads (owner's disc + decomp):
  - **What Challenge Mode keeps** (`preserved_item_available_indices`, US 0x1D5BA0, read from SCUS_971.99 via the address loaded in `load_level_zero_preserving_progress` at US 0x226B08): item ids 9, 10, 11, 13-21, 23, 24, 25, 32, 33, 34, 35 = every weapon (Suck Cannon, Bomb Glove, Devastator, Visibomb, Taunter, Blaster, Pyrocitor, Mine Glove, Walloper, Tesla Claw, Glove of Doom, Morph-o-Ray, RYNO, Drone Device, Decoy Glove), PDA, Map-o-Matic, Bolt Grabber, Persuader. **Every other gadget and item is lost**: Heli-, Thruster-, Hydro-Pack, Sonic Summoner, O2 Mask, Pilot's Helmet, Swingshot, Hydrodisplacer, Trespasser, Metal Detector, Magneboots, Grind Boots, Hoverboard, Hologuise. Special items kept: only Premium/Ultra Nanotech (`pause.c:7235-7260`); Zoomerator and CodeBot (special items 0 and 2) are not.
  - Gold weapons are a per-item flag `gold_weapon_purchased[item]` on the same item id (`mobyutil.c:1191-1203`, `pause.c:989, 4359`), not separate items.
  - Gold Decoy explodes and hurts when it breaks (`trespasser_and_throwing_gloves.c:1435-1440`), so gold Decoy kills come from enemies attacking the decoy.
  - Taunter only pulls enemies and mines toward you (`visibomb_and_pyrocitor.c:1728-1800`); it deals no damage itself.
  - Pooled spawners revive dead children indefinitely while the spawner lives (`helicopter_gunship_and_spawners.c:205-300`, Kerwan's family); each child's bolts are taken from the spawner's own pool, which falls to 1 bolt per child once empty. Kills are endless, bolts are not.

## Decisions
- **Intergalactic forces a Challenge Mode playthrough to Drek's Fleet.** Five gold weapons need CM; CM loses 14 gadgets, the hoverboard, Zoomerator and CodeBot. The CodeBot is the last re-collectable item (Drek's Fleet tanker). R-A01 L2460 (a player) says the same: "play up to at least the start of Drek's fleet". So the three phases follow the CM story from Veldin to Drek's Fleet. The RA check's exact item list is not known; Raritanium is kept unspent in CM (Persuader already owned).
- **V1 / V2 split** = level index (data.md T2 numbering): V1 = Veldin (first), Novalis, Aridia, Kerwan, Eudora, Rilgar, Nebula G34, Umbris, Batalia, Gaspar. V2 = Orxon, Pokitaru, Hoven, Gemlik Base, Oltanis, Quartu, Kalebo III, Drek's Fleet, Veldin (final). Farms used are far from the boundary (Kerwan, Nebula G34 = V1; Orxon, Gemlik = V2). Orxon is index 10 (V2) in the game data.
- **Gold kills and base achievements.** Gold is a flag on the same weapon id (game data) and a player reports gold kills count for the base too (R-A01 L2508). Buying gold replaces the base weapon for good, so where it is free, base sessions come first: all 13 V1 base sessions at Kerwan in phase 16, before any gold purchase. V2 relies on the claim (verify in 18). Safer option for the lead: do V2 base sessions in the story's Gemlik arena (phase 11).
- **Farms for kills**: V1 = Kerwan Robo-Pup spawner (never destroy it; fallback Batalia Electro-Bot spawners or Gaspar robot-dog spawners, both V1). V2 = Gemlik spawner arena (leave the spawner nearest the oval ledge, S002 L4275-4286), in the CM visit, all 15 sessions before you clear the arena.
- **Session rules** written from the exact R-A01 lockout lists: V1 order normal weapons, then Mine Glove, then Glove of Doom (V1 Minions does not list Mine); gold Decoy only after a death. V2: Mine Glove and Glove of Doom lock each other, Decoy locks both: normal, Decoy, die, Mine, die, Glove of Doom. Drone Device never.
- **Wait ~5 s after switching weapons** and don't wrench or Taunt mid-count: player reports (R-A01 L2418, L2442, L2447), consistent with each other.
- **Bolts for gold weapons**: 250,000 (T1). CM income comes from the replay itself (doubled drops, C-CM-2; one player ended a CM run with all gold weapons and ~40,000 spare, L2460). Golds are bought at the Novalis teleporter when affordable; all 10 must be owned before Gemlik (V2 sessions there). Shortfall farm: Kerwan underpass cars (owner-approved, by hand).
- Bosses replayed in CM are written as `story` steps without strategy (taught in phases 04, 05, 11, 13); CM enemies are not tougher (C-CM-3).
- Not routed: cheats (Goodies), Quartu Giant Clank fall-off, any turbo rig.

## Gaps / verify (to-confirm.md)
- 17 Passive Aggressive V1 and 18 V2: no source gives a method; Taunter does no damage, so kills must come from force fields, explosive crates or hazards. Spots chosen from barrier/force-field sources.
- 18 V2 gold-to-base counting (R-A01 L2508 + game-data structure only).
- 16 Kerwan spawner: whether the route past it needs it destroyed (S002 says destroy it; the code keeps it spawning).
- RA session reset by a fall death vs health death (assumed both).
- Whether OpenRAC shows RetroAchievements at all is a device question for the lead (not checked here).
