# Phase notes — 06-batalia

Research pass 2026-12-21. Library only (stages.md §9, extract-S002 §11, extract-S003 §9, extract-S004 §9, S001 GB 18-19 and SP 12-14, S007 F01/F02, R-A01 L1637) plus new game-data reads below.

## Evidence used
- Devastator 10,000 (data.md T1); needed to progress [2,3,7]. Deserter infobot 2,000 (Gaspar) [2,3,4]; teleporter back from the rail end (S003 L933-951).
- GB-BAT-1: wall jump to the roof of the Trespasser-door building, left of the two facing buildings near the start [1,2,3,7] (S002 L1764-1766, S001 L467-469).
- GB-BAT-2: right at the end of the first tank bridge, ledges right of the building, long jump to the tree platform, platforms [1,2,3,7] (S002 L1813-1816, S001 L474-481).
- Jumper: rail collisions only (decomp commando_deserter_and_effects.c:1791); mines can be wrenched (S001 L1045-1049); mines don't respawn unless you die (S007 F01). Rail line: S002 L1768-1790 (rail switches, bomb slide, walls kill).
- Commando gives the Orxon infobot after two screws and a bridge (S002 L1817-1830; S003 L980-981; S004 L510-519).

## New game-data findings (owner's disc, level 8 gameplay file, moby placements; decomp bomb_and_scoutbot.c, cannon_gunship_bolt_thief.c)
- **Weapon stock is unlocked per level visited**: `level_item_ids` (US level overlay 0x1C3E98, 20 ints): Novalis Pyrocitor, Kerwan Blaster, Eudora Glove of Doom, Rilgar Mine Glove, Nebula G34 Taunter, Batalia Devastator, Gaspar Walloper, **Orxon Visibomb Gun, Pokitaru Decoy Glove**, Hoven Drone Device, Oltanis Tesla Claw. `add_level_item_to_stock` runs on every level load, so the Visibomb is on sale from the Clank visit to Orxon on, i.e. at Pokitaru's vendor on the first visit (explains S002 L2041). Matches S007 F04's "first sold at" column 13/13.
- **Tanks (Eat Lead)**: four bomber tanks (class 253) on Batalia. First lethal damage blows the turret off and leaves a wreck (6 health, no death bits). Destroying the wreck sets death bits, but all four tanks have spawn flags 0x13 and are re-placed whole on every planet load (**corrected 2026-12-21**, tc-logic.md, 10-revisits-persuader-eat-lead: earlier notes said a finished wreck was gone for the playthrough; it isn't). Eat Lead needs the wreck's killing hit to come from the sand mouse (class 1633) on the tanks tagged 1 and 2, the walled-city pair (uids 148/149). So the route fights tanks freely.
- **Bolt thieves**: three class-452 mobys on Batalia (one beside the GB-1 building, one near the first tank bridge, one further in, near the walled-city tanks). A thief starts when you are within ~24 units of its path start, collects the bolts on its path, then either leaves its path and is deleted (escaped, no death bits, so it returns on the next visit) or loops a side path keeping its distance. One hit kills it (death bits set). RA says two thieves drop bolts: save ids 61 (by gold bolt 1, near the landing) and 62 (past the first tank on the straight route), flags 3, back every visit. Uid 64 in the walled city has no bolts and loops, never escaping (tc-placements.md, tc-web.md 06-batalia-bolt-thieves). Settled.

## Decisions
- Gold bolt 1 and the first thief together at the start; right route (rail) before the straight route, as S002/S003.
- Taunter/Mine Glove purchases are not in any skeleton; not added here.
- est stays 55m.

## Verify items (to-confirm.md)
- none (bolt thieves resolved 2026-12-21).
