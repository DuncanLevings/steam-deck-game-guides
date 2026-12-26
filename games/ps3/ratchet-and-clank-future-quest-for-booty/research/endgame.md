# Endgame — Ratchet & Clank Future: Quest for Booty (PS3)

Updated 2026-12-25 (Stage 2). What "strongest possible state" means, from the decoded tables (`data.md`; tags as in `stages.md`). There is no Challenge Mode, no superboss and no post-game. After the last Slag fight `complete_game()` only adds 1 to a completion counter and autosaves (`confirm-code.md` #2, high). A save made after the finale replays the ending and credits every time it loads, so **every target below must be met before the final fight ends**, and the route keeps a separate manual save from before the finale.

## Strongest state (targets)

| Target | Value | Cost / requirement | Evidence |
|---|---|---|---|
| Six levelling weapons at level 5 | Magma Combuster, Fusion Bomb, Tempest Launcher, Lightning Ravager, Raptor Rockets, Toxic Swarmers | Level-5 thresholds sum to **10,651 weapon XP** (Combuster 1,575; Grenade 1,838; Tornado 1,800; Ravager 1,725; Predator 1,994; Swarmers 1,719), read as cumulative like Tools of Destruction. A weapon earns the same XP per kill as the hero (`confirm-code.md` #3) | D§4 |
| Alpha Cannon | bought at level 5; never levels | **50,000 bolts** | D§4; S003 L455-458; W07 L62 |
| All 7 weapon mods | Pyrocidic Precipitation, Concussion Detonators, Voltage Multiplier, Gyro-Turbine, Dual Target Detectors, Zero-Kelvin Laser Diode, Anti-Matter Transfluxor | pickups, each with a deadline (`missables.md`) | D§5 |
| Hero level | 11, **20 nanotech** | 15,000 hero XP | D§7; W02 L74. Level 11 is the cap: the filler rows have a 0 threshold, which stops levelling (`confirm-code.md` #3) |
| Talwyn Rescued! | mission log entry | kill the Pythor in Morrow Caverns | `missables.md` M1 |
| All 25 mission log entries | – | story + M1 | `stages.md` §A |

No armour, devices or Raritanium are obtainable (D§5-§9). Skill points (3 are defined but nothing awards them), cheats, gold bolts and gold-bolt skins cannot be got either: leftover tables (`confirm-code.md` #4; gold bolts medium-high; S002 L456-462). Open: whether the leftover Convict button code still grants the Jailbird skin (T-CONVICT).

**Bolts:** 72,500 needed in all (VersaBolt 10,000, map 12,500, Alpha 50,000). Pools 131,500 plus fixed battle payouts (D§7).

## Reachable before the end?

- **Weapons:** yes, in one run on Hard. S001 had all but the Swarmers at level 5 by Slag 3 and the Swarmers at 5 during Slag 4, with no deliberate grinding (S001 L704-706, L722-723). The Swarmers (returned at the Cove, the last pass but one) and the Predator (highest threshold, same pass) are the tight ones; using them as the main weapons from the Cove on is what closes it; the Lythoin farm pays very little (`rates.md` R2).
- **Hero level 11:** probably at or near the end. Designer running XP total is 14,200 at the boss vs 15,000 needed (D§11); the pools hold 31,400 but each pass has an XP limit beyond which rewards depreciate (D§7). The Hoolefar battle's fixed XP payouts sit outside the pools. Check the level before the finale; fallback farm in `rates.md` R3.
- **Mods, Alpha, Talwyn:** yes, each on its pass (`missables.md`).

## Post-game

None (`confirm-code.md` #2). No level select or unlock is used, and loading a finished save goes to the cinematics, the credits and the front end.

**Save handling before the finale.** Autosave writes to the current slot, meaning the slot last saved or loaded (`confirm-code.md` #7, high). So a backup slot must not stay current: save to the backup, then save again to the main slot (inference from that rule). Whether the pause menu allows a manual save to a second slot is open (T-MANUAL-SAVE).

A finished save unlocks the Captain Ratchet skin in A Crack in Time (W38 L111-118; one source), which is outside this guide's scope.
