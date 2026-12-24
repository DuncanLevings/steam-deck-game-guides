# Review m2: C16 to C30

Openings replayed with `tmp-missions-c/sim.mjs`, reach with `world.mjs`, scores with `score.mjs`. C22 (both parts), C21 part 2, C26 part 1 and C30 part 2 had no defect.

## Fixed

- **C16**: snow text (1 tile less movement, not dearer ground); two Artillery on the southern islands, not one.
- **C17**: day 1 Mech ended on open ground in reach of a Tank (63%), now in the ruins; third enemy Factory behind two meteors was missing; enemy Factories are 2 tiles from the HQ.
- **C18**: the southern Airport is on an island and needs a Lander.
- **C19**: strike order was impossible. The enemy Fighter is enclosed, so its Anti-Air guards must die first.
- **C20**: Technique 105 and Power 95 (were 104 and 96).
- **C21 part 1**: B Copters do up to 70%, not 60%.
- **C23**: Infantry must leave the captured Factories before Will builds there.
- **C24**: a Medium Tank was sent onto a tile a Bike still held. Bikes move first.
- **C25**: removed "every tile costs 1"; an Infantry on day 1 left too little money for the day 3 Anti-Tank; removed the rank letter from the 238-point result.
- **C26 part 2**: the 105 Technique example needs 80 enemies destroyed.
- **C27**: about six day 1 kills, not nine; path of the Tank north of Lin; the south-western Recon's order is conditional.
- **C28**: "nothing crosses the walls" was wrong. Aircraft pass all three, vehicles go around the southern end of the last one (about 4 days to the centre). Arriving aircraft start inside the Missiles' reach. The western wall has two meteors.
- **C29**: seven northern cities, not six; the second Lander needs until day 4; "three northern Ports" was unclear.
- **C30 part 1**: distances of the enemy groups to the two outer HQs.

## Outside these files, for the coordinator

- **Settled. Snow (TC-H04)**: arm9 routine `20a7b3c` takes 1 off movement when the weather is snow, except for CO 10. The only writer found for the movement table index (`20a23f8`) sets 0, so the clear-weather costs seem to apply in all weather. `handbook/03-terrain-and-weather.md`, `research/systems.md` and `research/delta.md` said otherwise. The coordinator confirmed this in the code and corrected them, along with `world.mjs`.

## Replay of C16, C25 and C27 with the corrected tool

- **C16**: every day 1 order works, all three kills hold. Travel days fit: guns reach the first meteor on day 3 or 4, the Bike needs about 7 clear days from start to Radar.
- **C25**: every day 1 move and landing tile works, only the southern Infantry can hit anything. Fixed: the three southern Infantry can't all die on day 2, since attacks do 43 to 66% in the storm.
- **C27**: every day 1 move and attack works, five sure kills and a sixth with Lin's zone. The map is all road, so costs change nothing. The south-western Recon still can't be placed.
- No text in C16 to C30 says rain or sandstorm makes ground cheaper.

## Still doubtful

- C19: Infantry entries double up on the HQ tile. C24: stacked Submarines and Cruisers. C27: your south-western Recon shares a tile with enemy Rockets. Real start tiles unknown.
- C28: whether the day 3 aircraft can move before the Missiles fire.
- C30: damage to cannons per unit, firing days of lasers and mortars.
