# Systems — Ratchet & Clank (2002)

Handbook outline. Sources: S007 (F01-F06, mission pages), D002 decomp. Values marked *data* wait on the disc decode (data.md).

| System | What matters | Unlock / timing | Efficient use, caps | Evidence |
|---|---|---|---|---|
| Movement | jump, double jump, wall jump (Cross on touching a wall), crouch-jump (R1+Cross) and long jump (R1+Cross running) with Clank's packs, glide (hold Cross) | basics from the start; higher/longer jumps and glide with Heli-Pack (Kerwan), Thruster-Pack (Pokitaru) | many gold bolts need wall jumps or Heli-Pack boost jumps | S007 F06, F02 |
| Wrench | melee (Square), Hyper-Strike, Comet-Strike (throw) | start | wrench-only skill points (Girl Trouble, Going Commando): Hyper-Strike, two per elite guard | S007 F01 |
| Weapons and ammo | 15 weapons, limited ammo (Walloper, Taunter unlimited), quick select (Triangle), first-person aim (hold L1) | sold on planets as you reach them; Suck Cannon and Morph-o-Ray found; RYNO from a salesman | prices and ammo caps: S007 F04, *data* | S007 F04, F06; decomp item ids |
| Bolts | the currency; dropped by enemies and crates; Bolt Grabber widens pickup; Metal Detector finds buried bolts | start; Bolt Grabber (Quartu), Metal Detector (Batalia) | Challenge Mode doubles drops (difficulty.md C-CM-2) | decomp; S007 |
| Vendors, Persuader, PDA | Gadgetron vendors per planet; Persuader cuts weapon prices (25-50%); PDA buys ammo anywhere at a markup | Persuader: raritanium from Hoven ("Explore the Icy Wastes") traded to Fred the inventor in the Pokitaru sewers; PDA on Oltanis (1,000 bolts), ammo at 2-10× the vendor price | buy the Persuader before expensive weapons (Devastator, Visibomb, Tesla Claw) | S007 F04 |
| Nanotech (health) | 4 hits; every hit costs exactly 1; no armour | Premium Nanotech (5) and Ultra Nanotech (8) sold on Orxon (mission list) | prices *data* | S007 F06, missions navbox; decomp pause.c |
| Gadgets | Swingshot, Trespasser (laser-lock puzzle), Hydrodisplacer, Metal Detector, PDA, Hologuise; packs Heli/Thruster/Hydro; helmets Sonic Summoner, Pilot's Helmet, O2 Mask; Grind Boots, Magneboots | story order, stages.md | gates for gold bolts listed in coverage notes (S007 F02) | S007 items navbox |
| Clank segments | Clank alone with Gadge-Bots (Follow / Attack / Enter / Wait via Triangle); Giant Clank (missiles, bombs) | Orxon, Nebula G34, Quartu etc. | Gadge-Bots respawn where found | S007 F06 |
| Hoverboard | races on Rilgar and Kalebo III; tricks (L1/L2/R1/R2 + stick) earn boost once the Platinum Zoomerator is owned | Aridia hoverboard; Zoomerator from Rilgar race | skill points Speedy (≤1:35 NTSC), Tricky (Twisty McMarx), Magician (4,500) | S007 F01 |
| Grind rails, turrets, ship fights | rail sections (mines, trains), mounted turrets, Blarg fighter fight vs Qwark | Grind Boots (Nebula G34) | several skill points | S007 F01 |
| Sand mice | Sonic Summoner calls a sand mouse ally at its house | Sonic Summoner: reward for bringing the Rilgar hoverboard prize to Skid's agent on Aridia ("Bring prize to agent"); one sand mouse home per planet (S007 Sonic Summoner page lists them) | Eat Lead, Girl Trouble help | S007 F01, Sonic Summoner page |
| Gold bolts | 40; 4 slots per level in the save | from Novalis | spend on gold weapons (4 each) | S007 F02; decomp |
| Gold weapons | 10 weapons; 4 gold bolts + 10,000-60,000 bolts each (250,000 total) | Gemlik Base room (5) in the story; all 10 only in Challenge Mode (Gemlik and Novalis rooms) | all 10 unlock 'Making Of' + Commercials | S007 F04, F05; decomp C-CM-4 |
| Skill points | 30 hidden tasks | from Novalis | 15 → Sketchbook, 30 → Epilogue | S007 F01, F05 |
| Challenge Mode / post-game | after Drek: go back before the final level, or start Challenge Mode keeping progress | end of game | difficulty.md | decomp, S007 |
| Saving | **Autosave** to the active memory-card slot | from Novalis (first-time save-icon help screen, `HELP_SAVE_ICON`) | `memcard_Save(0, …)` is called from 48 places: level entry, checkpoints, mission completions, gold bolt pickups (3 calls in `gold_bolts_and_teleporters.c`), story events on every planet, the post-win option. Slot 0 = autosave request; it only runs when a card slot is active (`memcard.c:1651-1690`). Separate "save failed" and "auto save failed" messages exist. Whether the pause menu also offers a manual save: **open** (check while playing). Consequence for zero-loss: a death never saves (it returns to the last checkpoint), but **an autosave can fire right after a bad outcome**; the guide treats the autosave as the in-game save and keeps a second slot copy before risky steps if the launcher allows. | decomp `src/game/system/memcard.c`, `src/game/gameplay/freeze.c:683-697`, call sites listed by `grep memcard_Save` |
| Ship travel | the ship's map flies between unlocked planets; any planet can be revisited | from Novalis | revisits for gated gold bolts | S007 F06 |

## Excluded as exploits or debug features
- In-Level Movies freeze bug (walk under acid, stand on rails). S007 F05.
- "Hologuise glitch" / infinite-bolt glitch for RYNO money. S015, S008 snippet (RetroAchievements bans it).
- Hidden pause-menu button codes that grant items and skill points. Decomp datamining §1.
- Cheats from the Goodies menu: cosmetic ones are harmless, but "health gives invincibility at max" is off for max difficulty.

## Added from the walkthroughs

| Fact | Detail | Evidence |
|---|---|---|
| Nanotech prices and gains | Orxon machine, left fork at the second vendor (needs O2 Mask): first buy 4,000 bolts for +1 (to 5), second 30,000 for +3 (to 8); teleporter lets you come back for the second | S002 L2183-2187; S003 L1132-1165; names and totals S004 L614-622. Game-data price still to decode |
| Hoverboard races and prizes | Rilgar: Platinum Zoomerator (trick boost; also the agent's proof for the Sonic Summoner). Kalebo III: Hologuise. Skill points Speedy, Tricky (Rilgar), Magician (Kalebo III) | S002 L1604-1620, L2981-2988; S003 L797-821, L1915-1941; S004 L419-425; S007 F01 |
| Race bolt payout | 1,000 bolts each time you beat your best trick score (unverified reader tip) | S002 L4208-4213 (single source) |
| Sonic Summoner | helmet from Skid McMarx's agent on Aridia in exchange for the Zoomerator; calls a sand mouse from a mouse house; optional | S002 L1628-1634; S004 L270-274; S007 F06 |
| Metal Detector | reward of the Batalia turret mission (Magneboots visit); an on-screen bolt/exclamation icon marks buried bolts | S002 L2267-2270, L876-880; S003 L1019; S004 L539-540 |
| Gadge-Bots | Clank-only helpers (Follow, Wait, Attack, Enter) on Nebula G34 and Orxon; lost bots respawn where freed | S002 L1455-1477, L2002-2028; S003 L565-576, L1030-1096; S004 L375-391, L564-595 |
| Giant Clank | Quartu arena and before Drek on Veldin: stomp, punch, break walls, unlimited missiles | S002 L2837-2844, L3275-3281; S003 L1818-1836; S004 L861-868 |
| Map-o-Matic | Kalebo III Help Desk after the grind rail; marks secret areas | S002 L2869-2898; S003 L1969; S004 L939-946 |

## Exploits and bugs from the walkthroughs (excluded or avoid)

Excluded as exploits:
- Quartu Giant Clank arena: falling off after clearing it to replay with unlimited health (S002 L4193-4204, L4290-4294).
- Rilgar race entered in Hologuise, Taunting crates off-screen so they respawn (S002 L4234-4271).
- Rilgar race rubber-banded stick, looping through crates into the water unattended (S002 L4312-4343).
- Gemlik Base elevator wall that pays bolts on every wrench hit after Qwark (S002 L4302-4307).
- GameShark codes (S002 L4155-4188).
- Hoven gold bolt reached by a Heli-Pack boost jump instead of flooding: noted as unintended (S007 F02 GB-HOV-2).

**Owner approved 2026-12-21** (route may use them where fastest): Gemlik spawner-bird farm with the Suck Cannon (S002 L4275-4286); Kalebo III Magician by repeated deliberate respawns or wrong-way resets (S002 L3961-3982); Kerwan hover-car farm, in-game only (S002 L4215-4226, L4523-4527); turbo or motor rigs on the controller stay excluded (external hardware).

Bugs to avoid: Oltanis Visibomb at the circling carrier (S002 L2779-2780); Orxon magnetic-shaft void (S003 L1187-1191); PAL 60 Hz infobot hang, not on NTSC (S001 L1305-1317); S002 also advises a spare save slot after the ending (L3436-3438).
