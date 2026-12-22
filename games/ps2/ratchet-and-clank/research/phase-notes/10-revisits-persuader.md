# Phase notes — 10-revisits-persuader

Research pass 2026-12-21. Library: stages.md §A revisits, §2-4, 6-7, 9b, 11, 15; extract-S002 §9, §18, "last of the gold bolts" (raw L1623-1645, L2410-2444, L3140-3200); S001 GB 3, 10, 12, 15, 22 and SP 1, 3, 5, 6, 14, 19, 20; S004 L265-274; S007 F01/F02; decomp idx 0, 2, 4, 5, 13, 18, 19; game data (06 and 08 notes).

## Loop order (decision)
Pokitaru (land at its vendor: sewers → Persuader, Squash the Squish; then Visibomb and other weapons, Alien Invasion, Buried Treasure) → Orxon (GB-2, needs the Visibomb) → Novalis (Take Aim, GB-3) → Aridia (Transported, agent → Sonic Summoner, GB-4) → Batalia (Eat Lead, needs the Summoner) → Kerwan (Blimpy, Qwarktastic) → Nebula G34 (GB-2) → Rilgar (GB-2). Every hop is one flight from the ship map, so the only hard constraints are Persuader before purchases, Visibomb before Orxon/Kerwan, Summoner before Batalia. Orxon added (not in the skeleton) because the Visibomb now waits for the Persuader. est raised 75m → 90m for the extra stops.

## Evidence
- Sewers: pod left of the landing; Hydrodisplacer drain, Trespasser door, refill, swim through; amoeboid crowd on surfacing; red then tilting yellow platforms; Invinco-Lock; scientist trades Raritanium for the Persuader [2,3,4] (S002 L2416-2440; S004 L660-677). Raritanium consumed (S002 L4389).
- Squash the Squish: RA L1624 (4 medium or large hurt by one Thruster-Pack slam). Level data: crowds of 6 and 5 large amoeboids (groups 4 and 2) in the sewers; a hit splits large → 2 medium → 2 small each (decomp water_pool_and_sand_mouse.c:453).
- Persuader prices: T1 (Visibomb 10,000; Walloper, Decoy, Drone 5,000; Taunter 1,250; Mine Glove 5,000).
- Alien Invasion: 3 Visibomb-missile hits on Pokitaru's Blarg ships, cumulative (decomp idx 18); from near the ship, nearest saucers, long flights are lost (S001 L1137-1142; S002 L3907; S007). The same code makes hunter ships hide when you leave the jet → verify the saucers still circle after the jet fight.
- Buried Treasure: island left of the ship, dive, explosive crates on the bottom, touch and swim clear (S001 L1145-1152); O2 + Hydro-Pack (S007); group emptied (decomp idx 19).
- GB-ORX-2: platform above the ship (moving platform once the level is done) to the bomb field; Visibomb the red membrane by the ledge, then steer more missiles down the pipe behind it (S001: about 3 more; S002: 5 layers in all); then second vendor → right path → across the green water → magnetic path → Swingshot over the force field → yellow target → path to the now-open mouth on the left wall (S001 L522-539; S002 L2231-2237; S007).
- Take Aim: one hero hit on either crater craft type (decomp idx 0); Devastator recommended [1,2,7].
- GB-NOV-3: river under the bridge/broken house, swim against the current with the Hydro-Pack (R1) into the hidden cave; stairs/ladder in the big room [1,2,7].
- Transported: 3 flying transports near the ship, any damaging hit (decomp idx 2); Devastator [1,2,7].
- Sonic Summoner: pod/warp near the ship to the agent; scene gives the helmet [2,4,7] (S002 L1626-1634; S004 L270-274).
- GB-ARI-4: magnetic ramps on the agent's left into the big cannon building [1,2,3,7].
- Eat Lead: Sand Mouse must land the killing hit on the tank wreck (decomp idx 13; bomb_and_scoutbot.c 855-875); clear other enemies first, never help (S001 L1059-1078); mouse house behind the building right of the gold bolt 1 building (S001; S007; level data house at 221,165 near landing 151,196); four tanks in level data (two in the walled city). The mouse follows for a set time once called (water_pool_and_sand_mouse.c, follow_timer).
- Blimpy: any accepted hit except generic splash (decomp idx 4); Visibomb (S001, S007: Devastator often out of range).
- Qwarktastic: blast hit only — Devastator, Visibomb, RYNO (T4); statue at the start of the fitness course [1,2,7].
- GB-NEB-2: Trespasser door where Clank went outside; accept the explore prompt as Ratchet with O2, elevator, path left, through the ship, X-marked boxes, platform right, turn to the ship's nose [1,2,7] (S001 L363-371).
- GB-RIL-2: repeat the Hydrodisplacer pool route towards Qwark; in the flooded run dive, pass four platforms, at the up-ramp go right and down into a big pipe (S001 L402-431; S002 L3195-3200; S007 "first basin on right, hidden tunnel").

## Verify items (to-confirm.md)
- 10-revisits-persuader-alien-invasion: saucers present after the jet fight.
- 10-revisits-persuader-eat-lead: tanks left as wrecks come back whole; mouse finishes wrecks; how long it follows.

## Update (coordinator, same day)
Added 10-revisits-persuader-gloves (required): Glove of Doom and Mine Glove at 5,000 each, with weapon-glove-of-doom, weapon-mine-glove, ra-mf-glove, ra-mined-over-matter. Taunter is bought in phase 08.
