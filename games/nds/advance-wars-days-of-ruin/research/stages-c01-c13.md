# S-rank research: campaign C1 to C13

S = 300 of 450. ROM = [maps-data.md](maps-data.md). "Limit L" below is the ROM value (100 Speed on day L, 150 at half of L).

Sources: S002 = `source-notes/S002-lparchive.md` (all S results, summarised plans); S003, S004, S005 = files in `source-notes/raw/`. S005 has no usable route for C1 to C13 (only requests for C5 to C7, p04:69-81).

Notation: "Tank N1 E5" = move the Tank 1 north, 5 east. "Save" = the in-game save; "reload" = soft reset and load that save. No source explains how a reload affects the dice.

Technique headroom lines are arithmetic on ROM unit counts against the S003 5/8 rule. No source says whether allies, scripted waves or enemy builds count. "Unlocks" uses the ROM link column, whose meaning (clearing opens these) is unverified ([data.md](data.md)).

Day-by-day scores quoted from S003 are its authors' stated maximums, not results we can reproduce.

## C1 Days of Ruin

- Evidence: S003:698-744; S004:1560-1591; S002:17,54.
- Rout. Limit 4. No fog. Will, then Brenner (S004); enemy The Beast.
- Forces (ROM): you 1 Bike, then a wave of Recon + Tank. Enemy Infantry, Bike, Recon; ROM also has an enemy wave (2 Mech, Recon, Tank) that no source mentions.
- Results: S002 S 325 (100/113/112), days not stated. S003 max 362 in 4 days.
- Plan (S004, S002; no AI condition):
  1. Day 1: the scripted Bike move.
  2. Once Brenner arrives, the Bike withdraws. Weaken each enemy with the Recon and finish with the Tank: Recon first, then Infantry and Bike.
  3. Rout by day 4.
- Score-chasing alternative (S003): D1 Bike E2. D2 Recon N1 E1, Tank N1 E5. D3 Tank S2 W2 kills the Recon from the east, Recon N1 E1. D4 Tank kills the Bike from the south; Recon E1 kills the Infantry from the east. Needs the Infantry to attack your Tank and the Recon your Recon on D2, then the Bike your Recon on D3. The author never saw the Infantry attack happen.
- Dangers, triggers: enemies tend to go around you and rarely attack (S004).
- Luck: only the S003 line. Fallback is the plan above.
- Unlocks: C2.
- Conflicts/gaps: day-1 Bike direction is E2 in S003, 2 west in S004. Check in game. The ROM enemy wave is unexplained.

## C2 A Single Life

- Evidence: S003:745-788; S004:1592-1633; S002:18,56.
- Rout. Limit 5. No fog. Brenner vs The Beast.
- Forces (ROM): you Infantry, Tank (no ammo, so machine gun only), Artillery. Enemy Infantry, Bike, 2 Recon (one damaged), Tank.
- Results: S002 S 358 (100/108/150). S003 max 419 (day 5); a 400 line needs no reloads.
- Plan (S003; no save/reload):
  1. D1: Infantry S1 W1, Tank E1, Artillery E1.
  2. D2: Artillery kills a Recon; Infantry S1 W1.
  3. D3: Artillery kills the other Recon; Infantry E1, attacks the enemy Infantry from the south.
  4. D4: Infantry finishes the Infantry from the south if possible; Artillery kills the Tank.
  5. D5: Artillery kills the Bike.
- General shape if the AI deviates (S004, S002): Tank holds the chokepoint road, Artillery behind it (range 2-3, cannot move and fire), Infantry on high or covered ground; Artillery takes the Tank first, Tank cleans up.
- Dangers: a lost unit costs Technique (3 deployed vs 5 enemies gives 150 only with no loss). Skip the optional ruins visit that rescues Isabella (S004 advises against it for Technique).
- Luck: the S003 maximum needs the enemy Infantry to attack your Tank (rare). The plain line does not.
- Unlocks: C3.
- Conflicts/gaps: S002 says the infantry crosses to the ruins; S004 says skip that. Skip it unless wanted for story.

## C3 Freehaven

- Evidence: S003:789-853; S004:1634-1673; S002:19,58.
- Rout. Limit 5. No fog. Brenner vs The Beast.
- Forces (ROM): you 2 Mech, 2 Tank, Artillery. Enemy 2 Infantry, 2 Bike, 3 Recon, Tank, Artillery.
- Results: S002 S 363 (100/113/150). S003 max 400 (day 5).
- Plan (S003):
  1. D1: west Mech N2, attacks Infantry from the west; west Tank N5 kills it from the south; other Mech N2; other Tank N5 W1; Artillery N4 E1. Needs the Infantry to attack your west Mech on the enemy turn.
  2. D2: east Tank W1 N3 attacks a Recon from the west; Artillery kills it; the Tank kills the Infantry from the south; west Mech E2; other Mech N1.
  3. D3: save. South Tank E1 N3 must kill a Recon from the south (93% case in the source; reload if not). Other Tank N2 E2 hits the enemy Tank from the north; Artillery kills it. East Mech N1 E1 hits the enemy Artillery from the south; other Mech E1.
  4. D4: Artillery kills the enemy Artillery; east Mech W2; other Mech N2 and joins the wounded one; south Tank E3 kills a Recon from the west.
  5. D5: Artillery kills the east Bike; the veteran Tank kills the last Bike.
- Sturdy fallback (S002, S004): kill both Infantry day 1 (Tanks hit, Mechs finish); park Artillery in the mountain pocket Recons cannot reach; block the north chokepoint with a Tank; Artillery kills the Recon, then the enemy Tank, then the Artillery; Mechs cross the mountains; pull damaged units back.
- Dangers: enemy Artillery can use the chokepoint against you. Recons rarely attack Tanks (S004).
- Luck: the D3 one-hit reload and the D1 Infantry attack. Both only raise Power.
- Unlocks: C4.
- Conflicts/gaps: none with the ROM.

## C4 Moving On

- Evidence: S003:854-911; S004:1674-1720; S002:20,60.
- Rout. Limit 3. Fog. Lin vs The Beast.
- Forces (ROM): you 2 Infantry, 2 Mech, Bike, Recon, Flare, Tank, Artillery. Enemy 1 Mech, 2 Bike, 2 Recon.
- Results: S002 S 308 (89/113/106), one unit lost. S003 max 378 (day 2).
- Plan, recommended (S002, S004):
  1. Day 1: flare the large northern woods (and near your Artillery); send everything north fast; Recon and foot units on mountains for vision; kill the Bike in the woods near the start.
  2. Keep units in woods: in fog the AI cannot see them there (S002).
  3. Kill each enemy in as few hits as possible (two at most); finish by day 3 with at most one loss.
- Score-chasing alternative (S003): D1 Flare fires 4 north; Artillery N1 E1; both Mechs N2; Recon N5; south Infantry N3; Bike W2 N2; north Infantry S1 attacks the Mech from the north (wants 7 HP); Tank W1 N5 kills that Mech from the south. Needs: the north Infantry survives; enemy Recon attacks your Recon; north Bike attacks your Recon; other Bike attacks your south Mech. D2 save: Tank N3 W1 leaves a Recon on 3 HP from the north; Recon S1 E2; Artillery kills the north Bike; north Mech kills a Recon; Flare kills the other Bike; wounded Mech N2 so the last Recon attacks it and dies.
- Dangers: ambushes stop a moving unit; the far-north Infantry is very exposed. 9 deployed vs 5 enemies, so Technique is low already and losses cost more.
- Luck: S003 is almost entirely AI and damage rolls. Fallback above leaves a thin margin (8 points in S002), so finishing a day earlier is the main lever.
- Unlocks: C5.
- Conflicts/gaps: S004 lists the enemy as Infantry where the ROM has a Mech, and omits your Bike. S004 says day-1 rout is not possible.

## C5 New Allies

- Evidence: S003:912-983; S004:1721-1768; S002:21,62.
- Rout or capture HQ. Limit 12. No fog. Brenner vs The Beast.
- Forces (ROM): you Infantry, Mech, Bike, Recon, Artillery, Tank. Enemy Infantry, Mech, 2 Bike, 2 Recon, 3 Tank, 2 Artillery.
- Results: S002 S 323 (125/102/96), HQ capture day 9. S003 max 426 (day 5 HQ capture, Technique 126). S004 estimates 7 or 8 days.
- Plan, recommended (S002, S004):
  1. D1: Mech starts capturing the factory (north of the starting Recon); Infantry and Bike start on the cities (north and south of HQ).
  2. D2: finish the captures. Tank and Recon east, Artillery behind them; Artillery softens the lead Recon, Recon finishes.
  3. D3 on: Mech off the factory; build 2 or 3 Tanks (with Artillery, S002). Form a line just east of the factory; let the waves arrive.
  4. From about D6 push north/toward HQ: kill enemy Tanks, then foot units; approach the Artillery from outside range, then rush it with two healthy Tanks.
  5. About D8 stop building (Technique); D9 capture HQ.
- Alternative (S003; 5 days): D1 Infantry W2 S1, Mech W1, Bike E5, Recon E2 N3, Tank E4 N2, Artillery E3 N2. Enemy north Recon must end 1 W of the north neutral city, the other 3 S of it; then save. D2 Infantry W2, Bike E5, Recon E3 N2, Tank E2, Artillery N2 E3. Enemy must kill your Artillery with two Tanks, hit your Infantry with the south Recon, hit your Recon with the other, and finish it with the third Tank. D3 Bike E1 N2, Tank S3 E1; three Tanks must kill your Tank and the hurt Recon must head for your foot units. D4 Infantry N3, Bike N4 E1 starts on the HQ. D5 Mech kills the Recon; Bike captures.
- Dangers: enemy Artillery never moves; the HQ Tank waits until approached; foot units grab cities you leave (S004).
- Luck: S003 needs exact AI replies on three turns. The S002 plan is general and proven.
- Unlocks: C6.
- Conflicts/gaps: the recommended plan has no coordinates.

## C6 Fear Experiment

- Evidence: S002:22-23,64,66; S004:1769-1816; S003:984-996 (empty entry, max 425); S005 p04:81.
- Rout. Limit 18. No fog. Will vs Penny.
- Forces (ROM): you 2 Infantry, 2 Mech, Bike, Recon, 2 Tank, Artillery. Enemy 2 Infantry, 2 Mech, Bike, 2 Recon, 2 Tank; then a wave of 2 Medium Tank + 1 War Tank.
- Results: S002 first try A 253 (127/58/68, day 12); replay S 315 (144/64/107). S003 entry has no route.
- **No source gives a day-by-day S route.** Best outline (S002 replay, with S004):
  1. D1-2: capture everything, factory in the north first. Both Tanks north onto the enemy Tank and kill it; Artillery south; Bike north to the neutral city.
  2. Early: kill the enemy Mech and both Recons so she has no city to heal in.
  3. The wave arrives (S004: once the first army is routed; the day after, Anti-Tank becomes buildable, 11000). Fall back toward the factory / left edge.
  4. Build one Anti-Tank (S002; S004 suggests two) and nothing else extra. Let the Medium Tanks walk into its range 1-3; Tanks and Mechs only finish what it has damaged.
  5. End it fast; Speed has to carry a low Power.
- Dangers: the War Tank is only really hurt by the Anti-Tank; 0% attacks wreck Power (S002 first try). Every extra build lowers Technique.
- Luck: not analysed by any source. Sturdier choice: fewer, better attacks; never attack the War Tank with a unit that does nothing.
- Unlocks: C7, Trial T29.
- Conflicts/gaps: S004 gives the 150 par as 7 days and about 13 for 100; ROM says 9 and 18. S002 summary says the replay ended by destroying the factory without killing the War Tank, while S004 says Penny has no factory: settled 2026-12-21 from the game script: the map ends when every unit is destroyed, including three heavy tanks that arrive after the first nine; the factory is only story (phase-notes/c06-c10.md). Enemy positions and the wave trigger day are not sourced beyond the above.

## C7 A Kind of Home

- Evidence: S003:997-1087; S004:1817-1858; S002:24,68.
- Rout or capture HQ (S004). Limit 8. No fog. Brenner with ally Waylon vs Tasha. Losing Waylon's Fighter fails the map (S004); it never moves.
- Forces (ROM): you Infantry, Mech, Bike, Recon, 2 Anti-Air, Tank, Artillery, 2 Missiles, B Copter. Ally 1 Fighter. Enemy Infantry, Mech, Recon, Tank, Rockets, 2 Fighter, 3 Bomber, 3 Duster.
- Results: S002 S 323 (92/131/100), a day over L by its own account. S003 max 399, rout on day 5.
- Plan, recommended (S002, S004):
  1. D1: southern Missiles kill the near Bomber; Anti-Air attacks a Duster. Build Anti-Air (S002: on day 1; S004: 2 to 4 in all).
  2. Bait Bombers into Missile range with cheap units or the Artillery; keep Missiles behind the Anti-Air to block escapes.
  3. Draw the lone Tank with the Recon; kill it with B Copter and Tank; Tank kills the Rockets.
  4. Pin the Fighters in a corner (they flee). Finish by day 8 or 9.
- Alternative (S003; builds nothing):
  1. D1: south Missiles kill the Bomber; Mech E2; Artillery N1 E4; Infantry N1 E2; Bike N4 E1; north Anti-Air N2 E4; north Missiles N3 E1; Recon E5; Tank E2 N4; B Copter E3 N3.
  2. D2: south Missiles kill a Fighter; south Anti-Air N2 kills a Duster; Mech E2; Artillery E3; Infantry N2 E1; Bike E5; B Copter E6; Recon E4; north Anti-Air N1 E1; north Missiles E2 S1; Tank N2 E4. Save. Need: Anti-Air on 4 HP after her Tank's hit, Recon on 9 after her Duster's.
  3. D3: save. South Missiles kill a Bomber; Artillery W4 N1; Mech S1 E1 hits the Recon from the west; south Anti-Air E4 S2 kills it from the east; north Missiles kill a Duster; Recon N1; Bike E4 S1; north Anti-Air S2 E3; B Copter E1 N2 hits the Tank from the east; Tank E2 kills it from the south.
  4. D4: south Anti-Air E5 S1 kills the Mech from the west; south Missiles E4 N1; Artillery N1; Tank E5 S1 kills the Infantry from the east; north Anti-Air E3 S3; Recon E7 N1; north Missiles N1 E4; B Copter E3 S3. Save. Need: B Copter dies to Duster + Fighter, Recon survives, south Anti-Air on 4 after the Bomber.
  5. D5: save. North Missiles kill the Duster, south Missiles the Fighter; Tank E6 must kill the Rockets from the north (reload if not); south Anti-Air leaves the Bomber on 3; north Anti-Air kills it.
- Dangers: enemy aircraft only move at targets in range and retreat late on (S002).
- Luck: S003 needs exact HP after enemy attacks. Fallback above; margin in S002 was 23 points even late.
- Unlocks: C8, Trial T36.
- Conflicts/gaps: **S003 gives the limit as 16 (150 at 8); ROM says 8** (S004's 150 par of 4 agrees with the ROM). Whether building Anti-Air is needed is where S002/S004 and S003 differ.

## C8 A New Threat

- Evidence: S003:1088-1254; S004:1859-1906; S002:25,70.
- Rout or capture HQ. Limit 11. Fog. Lin vs The Beast (who builds).
- Forces (ROM): you 2 Infantry, Mech, 2 Bike, Recon, Tank, B Copter, 2 T Copter. Enemy 3 Infantry, Mech, 2 Recon, Tank, Artillery, Missiles.
- Results: S002 S 301 (97/102/102), day 11. S003 max 429 (7 days) and 420 (6 days, less luck).
- Plan, recommended (S003 6-day route; wins by HQ capture):
  1. D1: west Infantry into a T Copter, fly N5 E1, drop west; east Infantry into the other, fly N4 E2 (stays loaded); B Copter N2 E4; Recon S2 E3; Tank N1 E5; Mech S1 E1.
  2. D2: Recon E5; Tank E1; Mech E2; dropped Infantry E3 starts the neutral factory; loaded copter E5; B Copter E5 N1; empty copter E6.
  3. D3: finish the factory; Recon W3; Mech E2 kills a Recon from the west; loaded copter E6; B Copter E5 S1; empty copter E6.
  4. D4: west Infantry N2 W1; B Copter E2 N1; Mech W2; Tank E1 kills a Recon from the west; Recon E8; loaded copter S4, drops Infantry east; other copter S3 E2.
  5. D5: that Infantry E3 starts on the enemy HQ; Recon E3; north copter S2 E3; other copter E5; B Copter E2 S3.
  6. D6: finish the HQ capture.
- The 7-day line (S003) is in S003:1103-1185; it adds bikes, city captures and requires: day 3 an enemy Recon hits your Bike and takes about 1 HP back, the Mech does 1 HP to your B Copter; day 4 the Flare leaves the B Copter alone; day 5 the Flare hits the B Copter from the east and then walks into an ambush on your Mech. It wants battle animations on.
- Fallback (S002, S004): bikes and foot take cities and the north factories; block the bridge with the Tank, Artillery behind; destroy the Missiles (Anti-Tank + B Copter in S002), stop the enemy capturing the northeast, block his factory, capture HQ by day 10 or 11.
- Dangers: a hidden missile unit sits beyond the bridge; do not cross early (S002). Fire tiles light a 5-tile radius. Longer games mean more enemy builds and more of yours, hurting Speed and Technique.
- Luck: the 6-day route states no AI condition, but the drops can fail if the AI moves differently in fog. The fallback's S002 margin is 1 point, so finish before day 11 and lose nothing.
- Unlocks: C9, Trial T37.
- Conflicts/gaps: S003 treats 10 as the limit; ROM says 11.

## C9 The Beast

- Evidence: S003:1255-1319; S004:1907-1951; S002:26,72.
- Rout or capture HQ. Limit 6. No fog. Brenner vs The Beast.
- Forces (ROM): you 2 Infantry, Anti-Air, Rig, 2 Fighter, 2 Bomber, 3 Duster, T Copter. Enemy Infantry, Mech, Anti-Air, Tank, 2 Medium Tank, 2 War Tank, 2 Anti-Tank, 2 Rockets, Missiles, Rig, Duster, 8 B Copter.
- Results: S002 S 374 (95/129/150), about 6 days. S003 max 416, HQ capture day 5.
- Technique headroom: 12 deployed vs 23, so two builds or losses still allow 150.
- Plan (S003):
  1. D1: north Infantry N1; north Duster W2 N2; next Duster W4 N4; Anti-Air E1 N4; north Fighter E5 attacks the Duster from the west; load an Infantry into the T Copter; north Bomber N1 E4 attacks an Anti-Tank from the west; south Bomber E3 N1 kills the Tank from the west; other Fighter N3 E5 kills a B Copter from the west; south Duster E1; T Copter S3 E3.
  2. D2: T Copter S3 E3; south Duster S3 E3; north Fighter S8 W1 kills a B Copter from the north; other Fighter S1 W1 kills one from the east; fresh Bomber E4 S3 hits the Missiles from the north; veteran Bomber N2 E4 hits the Anti-Air from the north taking no damage. Need: that Bomber on 6 HP after the Missiles fire.
  3. D3: fresh Bomber kills the Missiles from the north; veteran Bomber S4 E1 kills an Anti-Tank from the west; south Duster N1 E6; T Copter E5 N1, drops Infantry north; north Fighter S4 W2 kills a B Copter; other Fighter S1 E1; Anti-Air E2 kills a B Copter from the south.
  4. D4: Anti-Air E1 kills a B Copter from the south; both Bombers kill the War Tank on the HQ from west and north; Infantry E2 starts the capture; T Copter W6.
  5. D5: capture the HQ.
- Fallback (S002, S004): Fighters kill B Copters; Bombers stay out of Missile/Anti-Air range until those die; Rig builds a temporary airport in the south (rearm/repair); Dusters block the path; kill the HQ War Tank (worth it for Power), drop Infantry, capture around day 6.
- Dangers: enemy ground units can block your route to the HQ (S003 calls for a reset). Bombers run out of ammo (S004).
- Luck: S003 hopes for favourable enemy movement and needs the D2 damage roll. The fallback is comfortably S.
- Unlocks: C10, Trial T38.
- Conflicts/gaps: S004 mentions building Bombers at your airport; S002 buys one too; S003 builds nothing.

## C10 Almost Home

- Evidence: S003:1320-1458; S004:1952-2017; S002:27,74.
- Rout or capture HQ. Limit 14. No fog. Will vs The Beast (2 factories, 1 airport per S004).
- Forces (ROM): you 3 Infantry, Mech, Bike, Recon, Anti-Air, Tank, Missiles, Rig, Fighter, 2 Duster, B Copter, T Copter. Enemy Infantry, Mech, Recon, Anti-Air, Tank, War Tank, Artillery, Fighter, Duster, 2 B Copter.
- Results: S002 S 352 (121/117/114), day 11. S003 max 432, HQ capture day 7.
- Plan, recommended (S002, S004):
  1. D1-2: T Copter and Rig carry foot units to the middle; take the neutral airport and factory first. Bring the air units from the far corner.
  2. Bait the enemy Fighter with a Duster (S002) or the B Copter (S004), kill it, keep your Fighter healthy for the B Copters. Missiles cover against air.
  3. Hold the middle and the north choke (Rig builds a temporary airport there). Out-build with Tanks and some B Copters; Bombers target Anti-Air; an Anti-Tank scares off or kills the War Tank.
  4. Take his cities, sit on factories and airport, T Copter drop, capture HQ by day 11.
- Alternative (S003; 7 days, the far-east Infantry is sacrificed):
  1. D1: easternmost Infantry N1 E1 starts the enemy factory; Recon N2 W4; next Infantry W2; Bike E5 starts the neutral airport; Mech by T Copter E5, drop east; Infantry by Rig E5, drop east; Missiles E2 N3; Tank E6; Anti-Air E6; Fighter S1 E8; north Duster S2 E6; other Duster E8; B Copter E4 S2.
  2. D2: finish the airport; start the factory, both cities; Rig E2 N3; Recon W1 S1; Tank E2 N1; Anti-Air E2 N1; Missiles E2; B Copter E4 S2; both Dusters E4 S4; T Copter N3 E1; Fighter S5 E4.
  3. D3: finish captures; Bike E2 S3; Tank N1 E2 hits the Anti-Air from the north; Rig W1; Anti-Air N2 E1 kills it from the west; T Copter S4 E2; B Copter S2 E4; north Duster S2 E6; other S1 E3; Fighter S4 E1; Missiles E2. Save. Need: enemy Fighter attacks a Duster.
  4. D4: Bike W1 captures; Missiles kill the Fighter; Fighter N4 E2; Anti-Air E5 kills Infantry; Mech by Rig E5, drop south; hurt Duster to 2 S of the Anti-Air, other 1 S (the two Dusters box in the War Tank); west Infantry by T Copter S2 E2; other Infantry E2; Recon N1 E3. Save. B Copter S3 E2 hits a Tank from the south; Tank E2 S2 kills it from the north. Need: Recon attacks your B Copter; he builds an Anti-Air in the north factory.
  5. D5: Bike E1 N3; Tank S1 E4 hits that Anti-Air from the west; Anti-Air E3 S1 kills it from the north; north Duster E4 S3; other S3 E3; Fighter W1 N2; B Copter E1 S1 kills the Recon from the south; Recon S1 E2; Rig E2 S2; Mech N1 W1 captures; T Copter N1 E5, drop; Missiles E1 S1. The enemy Infantry may attack the B Copter.
  6. D6: start the HQ; Recon W2 kills Infantry; only if the B Copter was attacked, Tank S2 W1 kills that Infantry; T Copter N1 E1; Anti-Air S2 kills the Mech; B Copter W3; Mech N1 W1; Bike N2 E3 captures; Missiles E2 S2; Rig W2; Fighter E1 N1.
  7. D7: Anti-Air kills Infantry; Fighter kills the B Copter; capture HQ.
- Dangers: the AI goes for air units first, then Tanks (S004). Long stalemates cost Speed and Technique.
- Luck: S003's author says the enemy Anti-Air often moves badly on day 5 (experiment from the day-4 save; 7 days still possible). Fallback has ample margin.
- Unlocks: C11.
- Conflicts/gaps: S003 calls two different Infantry "easternmost" on D1; identify them on the map.

## C11 A Storm Brews

- Evidence: S003:1459-1534; S004:2018-2054; S002:28,76,119.
- Rout or capture HQ. Limit 9. No fog. Lin with ally Davis vs Tasha.
- Forces (ROM): you Infantry, Mech, Tank, Medium Tank, Rockets, Rig, 2 Lander, 3 Gunboat (1 ammo each). Davis Infantry, Tank, Lander. Enemy Infantry, Mech, Recon, Medium Tank, Artillery, Rig, Cruiser, 3 Gunboat.
- Results: S002 S 345 (133/109/103), about day 6, rout, no losses. S003 max 406, HQ capture day 5.
- Plan, recommended (S002, S004):
  1. Lander takes Medium Tank + Rockets south to cover the narrow channel; second Lander takes Mech + Tank; a Gunboat holds the choke; Mech kills the Mech Tasha drops on Davis's island.
  2. Rockets and Gunboats sink the Cruiser; Medium Tank plugs the land choke; Rig resupplies Gunboats from shore.
  3. Rout, or land an Infantry and capture the HQ, around day 6. Lose nothing.
- Alternative (S003; 5 days):
  1. D1: Medium Tank + Rockets in a Lander E3 S2, drop Tank east, Rockets south; Mech by Gunboat S2 E3, drop south; other Lander N2 E2; west Gunboat N2 E3; Infantry into a Gunboat, E2 S2. Need: her Rig starts a temporary port 1 N 1 W of her westmost city.
  2. D2: Mech S1 E1 captures; Rockets hit the Cruiser; westmost Gunboat E4 S1; west Lander E3 S1; Medium Tank by Lander E4 N1, drop north; west Gunboat S2 E3; loaded Gunboat S3 E2. Need: her Mech is dropped 1 W of Davis's Lander.
  3. D3: save; finish the city; Rockets kill the Cruiser; Medium Tank W1; north Lander S5; other S3 E1; Gunboats: westmost S2 E2, northmost S3, loaded E5 S2 and drop Infantry south or east. Need: your east Lander survives.
  4. D4: start the HQ; Medium Tank kills the Mech; south Gunboat N2; east Lander N2; other N2 E1 and joins the hurt one; Rockets kill the Recon.
  5. D5: Rockets kill the Infantry; capture HQ.
- Dangers: enemy Gunboats are awkward to kill (S004). Davis should stay idle: S003 says his attacks lower your Power; S004 expects him not to act.
- Luck: S003 depends on three AI moves. Fallback is well above 300.
- Unlocks: C12, Trial T24.
- Conflicts/gaps: S003 says "APC" for the builder; the ROM has a Rig.

## C12 History of Hate

- Evidence: S003:1535-1611; S004:2055-2090; S002:29,78,119.
- Rout. Limit 6. No fog. Will with ally Waylon vs Tasha.
- Forces (ROM): you 2 Rig, Duster, B Copter, Battleship, 2 Submarine, 2 Cruiser, Lander, 2 Gunboat. Waylon Duster, 2 B Copter. Enemy Fighter, Bomber, B Copter, 3 Battleship, Submarine, 2 Cruiser, 3 Gunboat.
- Results: S002 S 327 (116/103/108), no losses. S003 max 388, 3 days.
- Plan (S003):
  1. D1: B Copter E5 N1 attacks a Gunboat; north Sub N2 E4 hits a Battleship from the north; north Gunboat E3; Duster N1 E7; Lander N1 E5; other Sub dives, N3 W1; other Gunboat N1 E1 hits a Gunboat from the south (ideally leaving 3 HP); south Rig N1 E2 supplies it; west Cruiser N4 E2; other Cruiser N3 E2; Battleship E3 N2 kills a Gunboat. Need: Waylon's B Copters sink her Gunboat and Battleship.
  2. D2: save. West Cruiser E6 kills the Fighter from the north; B Copter E5 S1; north Sub dives, N1 E5; Duster N4 E2; other Cruiser E5 N1 hits the Sub from the south; west Gunboat N1 E4 hits a Cruiser; Battleship E3 N2 kills a Cruiser; other Sub E5 hits a Battleship from the west; Lander E6; other Gunboat N5 E2. Need: her north Battleship fires on your east Cruiser without moving and the Bomber attacks your west Cruiser. Then save.
  3. D3: west Cruiser kills the Bomber from the west; other Cruiser E1 kills the Sub from the north; east Sub E2 S1 kills a Gunboat from the north; other Sub N2 E1 hits a Battleship from the west; Duster E3 S1 kills the B Copter from the east; north Gunboat E2 hits the Cruiser from the south; Battleship kills it. Waylon's B Copters finish both Battleships.
- Fallback (S002, S004): Gunboat + Sub open on the near Battleship; split Cruisers to cover both groups; dive Subs; use Gunboats to find her dived Sub, kill it with a Cruiser; clear the south before the north; build temporary ports for fuel. No income, so no repairs.
- Dangers: her Sub threatens your Battleship (S004); careless early losses make it very hard. Keep damage low, lose nothing.
- Luck: S003 needs the D2 attacks and Waylon killing on schedule. Fallback still S in S002.
- Unlocks: C13, Trial T17; S003 says it unlocks Tasha (S002: a CO, unnamed).
- Conflicts/gaps: S004 gives the 150 par as 4 days; ROM says 3. S004's unit list omits your Lander.

## C13 Greyfield Strikes

- Evidence: S003:1612-1755; S004:2091-2138; S002:30,80,120.
- Rout or capture HQ. Limit 14. No fog. Brenner with ally Greyfield vs Gage.
- Forces (ROM): you 2 Infantry, Rig, Battleship, Carrier, Sub, Cruiser, Lander, 2 Gunboat. Greyfield Rig, 2 Gunboat. Enemy Infantry, Mech, Anti-Air, Tank, Medium Tank, Artillery, 2 Missiles, Battleship, Carrier, Cruiser, Lander, 2 Gunboat.
- Scripted: every few days Greyfield orders all units of one type to hold, announced the day before (S004).
- Results: S002 S 344 (121/105/118), day 10. S003 max 444: HQ capture day 7 (day 6 and a lower score if Gage builds a Tank).
- Plan, recommended (S002, S004):
  1. D1: Carrier builds a Seaplane (stationary, 15000); foot units ride to the islands to take port and factory; Lander fetches the Rig; Battleship leads west.
  2. Sub + Gunboat (S002) or Sub + Battleship kill the enemy Carrier and Battleship.
  3. Medium Tanks wall the land; hold units back the day before a halt; mix unit types.
  4. Ferry to the enemy island, capture HQ around day 10. Build little.
- Alternative (S003; save/reload heavy):
  1. D1: build a Medium Tank at the north factory; north Infantry by Gunboat W4 N2, drop north; other Infantry into the Rig, Rig into Lander, Lander N1 E1; west Gunboat N3 W4; Carrier N1 W4; Cruiser W5; Sub S1 W5; save; Battleship W2 N3 must kill a Gunboat (else reload).
  2. D2: save; Battleship N3 W1 leaves the Medium Tank on 5 HP (else reload); load your Medium Tank, Lander N6; Infantry W2 N1 starts the neutral port; east Gunboat N1; Sub W4 N1, dives; Carrier and Cruiser W2 N3; west Gunboat W4 N2; save. Need: enemy Battleship attacks your Carrier; his Medium Tank does no damage to your Battleship.
  3. D3: Greyfield's halt must fall on Lander, Carrier or Cruiser (else reload), save; Battleship W2 S1 kills the Medium Tank; Lander N3, drop Medium Tank north and loaded Rig east; finish the port; Cruiser W3 S1; west Gunboat hits the Battleship from the south, Sub kills it from west or north; save. Wants Gage to build a Recon, not a Tank.
  4. D4: save; Medium Tank N1 E2 leaves Missiles on 3 HP from the west (else reload); Rig W1 N2, drop Infantry east; other Infantry by Gunboat E5 N1, drop north; Battleship W4 S1 kills the Cruiser if possible; Sub kills a Gunboat from the south; west Gunboat to 1 E of the Sub. Expected enemy replies are listed at S003:1693-1698.
  5. D5: save; Medium Tank kills the Missiles from the west; east Infantry E2 starts the HQ; other Infantry by Gunboat S5 W1, drop west; Rig into Lander; Battleship S1 E2; Cruiser kills the Seaplane from west or south; Sub kills the Carrier from the north; west Gunboat W3 N2; save. Expected: with a Recon, it and the Anti-Air retreat west, Missiles go 2 W, Lander approaches the Sub.
  6. D6: save. Tank branch: Sub kills the Lander, capture HQ. Recon branch: Medium Tank kills Missiles from the west (else reload); Lander W2, drop Rig east; Cruiser to 3 S 3 W of Gage's south port; Sub kills the Lander.
  7. D7: Sub N1; Cruiser W3 N3 kills the Sub; Medium Tank kills the Recon; capture HQ.
- Dangers: the halt can strand units; Gage kills Seaplanes easily (S004) and builds his own; Seaplane fuel is 40.
- Luck: S003 is heavily dice- and AI-dependent. The fallback has 44 points of margin in S002; bring varied unit types so a halt cannot stop the whole attack.
- Unlocks: C14, Trial T10; S003 says it unlocks Gage.
- Conflicts/gaps: S004 gives the 150 par as 6 days; ROM says 7. S004 suspects the halt choice may be random or damage-based (unconfirmed) and advises against many Seaplanes, where S002 builds them. Starting funds are not decoded.
