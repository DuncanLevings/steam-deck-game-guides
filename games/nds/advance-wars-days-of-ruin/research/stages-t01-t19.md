# Trial Maps T1 to T19: S-rank research

Working notes in our own words. Sources: S003 (`raw/S003-gamefaqs-dtaekim-p01.md`, lines 2797-4166), S004 (`raw/S004-gamefaqs-deathborn668-p01.md`, 3042-3666), S005 (`raw/S005-gamefaqs-s-rank-thread-p01..p05.md`), S002 (`S002-lparchive.md`), ROM = `maps-data.md`.

## Reading these notes

- S = 300 of 450. "Half" = half the day limit (Speed 150).
- Notation: `Tcop 2W 2S` = net movement from the unit's current square. Tcop = T Copter, Bcop = B Copter, AA = Anti-Air, AT = Anti-Tank, MdT = Md Tank, Arty = Artillery, Inf = Infantry. "CO-Bike" = a Bike carrying the CO.
- Where a source says to save and reload, it means an in-game save. How the game's quick save behaves on reload is not confirmed (`to-confirm.md` TC-07). Until it is, treat every "reload" as possibly meaning "restart the map". Never emulator states.
- S003 routes are exact scripts. They depend on the AI repeating its choices; none of these has been run by us.
- A source's "maximum score" is its own claim, not a checked result.
- S004 prints half the limit as "Time Limit". That matches ROM halves and is not a conflict. Every S003 100-point limit for T1 to T19 matches the ROM.
- S004 sections are loose strategy advice with no score, unless noted.

## Overview

| Map | Plan strength | Basis |
|---|---|---|
| T1 | Solid (two options) | S003 script; S005 slower S |
| T2 | Solid script, AI dependent | S003 |
| T3 | Very solid | S003, S005 x2, S002 |
| T4 | Solid script, luck | S003 |
| T5 | Script only | S003 |
| T6 | Script only, luck | S003 |
| T7 | Partial: last third not scripted | S003 |
| T8 | Script only | S003 |
| T9 | Script, heavy luck | S003 |
| T10 | Script, one AI condition | S003 |
| T11 | Script (410) | S003; S005 confirms score |
| T12 | Very solid | S003, S005 |
| T13 | Script, heavy luck | S003 |
| T14 | Partial: ends at first HQ | S003 |
| T15 | **None** | S004 general advice only |
| T16 | Script, luck | S003 |
| T17 | Solid (slow S fallback) | S002, S005, S003 |
| T18 | Very solid | S003, S005 |
| T19 | Solid (two options) | S003, S005 |

## T1 Extreme Edge

**Evidence:** S003:2797-2858; S005 p01:7-16; S004:3058-3083.
**Limit 10 (half 5), fog. COs: Lin vs Waylon.** No deployed units.
**Reached:** S003 (ALAKTORN) claims 430, HQ capture on day 7. S005 (delta_angelfire) S 332 (S97/P108/T127), slightly over the limit.

**Plan (follow S003):** two Tcops and one Inf go to Waylon's HQ; CO-Bcop earns Power by killing his Tcop; win by HQ.
1. D1: build Tcop.
2. D2: Tcop A 2W 2S. Build Inf (west factory) and Tcop B.
3. D3: load Inf in A, A moves 6N. B 1W 5N.
4. D4: A 6N, B 6N. Build Bcop.
5. D5: save. Load Lin into Bcop, move 1E 5N. A 2E 4N, drop Inf east. B 1E 2N.
6. D6: wounded Tcop 1N 1W; other Tcop 1S; CO-Bcop 6N; Inf 1W, start capturing the HQ.
7. D7: save. Wounded Tcop 1N 5E. CO-Bcop kills the enemy Tcop. Finish capture.

**AI reliance:** on enemy day 5, Waylon's Inf must attack the southern Tcop from the west and south. One Tcop is spent as bait.
**Luck / fallback:** if the AI deviates, S005's slow plan: D1 two Inf; D2-3 build two Tcops, plus Mech and Inf; D4 land the first Inf on the south edge of the central island; take out his Inf, capture safe cities, build Dusters; Tcops and a Duster block landing spots; later (D9+) Fighter/Bomber if needed, then fly Inf + Mech to the HQ with Tcops screening the capture. S004 adds: if a unit sits on his airport, build a Duster to remove it; build Rockets against an Inf threatening your HQ.
**Gaps:** S005 gives no coordinates or finish day.

## T2 Shade Coast

**Evidence:** S003:2859-2950; S004:3084-3118.
**Limit 25 (half 12), fog. COs: Lin vs Gage.** No deployed units.
**Reached:** S003 (Translucent Air) claims 450, HQ on day 7.

**Plan (follow S003):** two Bikes (one CO-Bike), Recon and AA rush the HQ; AA supplies all the Power; a Bcop draws the Duster.
1. D1: Bike at north factory, Bike at south factory.
2. D2: Lin into south Bike (A), A 4N 1E. Bike B 3N 2E. Build AA (south), Recon (north).
3. D3: Recon 3N 4E; western Bike 5E; other Bike 3E 2N; AA 4N 2E. Build Bcop (east airport).
4. D4: save. Bcop 6N. AA 5E 1N, kill the enemy Tcop from the west. A 1E 4N; B 2E 3N; Recon 6N.
5. D5: Recon 3N 4E. AA 4N 1E, kill Inf from the south. A 1E 4N; B 1E 2N; Bcop 2E 2N.
6. D6 depends on what his Bcop attacked on enemy day 5:
   - **Hit CO-Bike:** Recon attacks Inf from the west; A 2N 1E, kills Inf from the north; AA 2N 1E, kills the Bcop from the south; B 2N 1E, starts the HQ; own Bcop 4S.
   - **Hit Recon:** AA kills the Bcop from the east; Recon 1W 1N; A 1N; B 2N 1E, starts the HQ; own Bcop 4S.
7. D7: AA kills any air unit; finish the HQ.

**AI reliance:** enemy Tcop must come into sight on day 3; Duster must attack the Recon from the east on day 4; Bcop picks CO-Bike or Recon on day 5.
**Fallback (S004):** economy game. Tcops to take the large eastern city group and the centre; Bcops hunt Inf; from about day 7-8 mass Tanks and Bcops with AAs and a rear Flare; push about day 12, block his airports first; HQ or rout around day 15. No score given.
**Gaps:** no branch if the Duster or Tcop behaves differently.

## T3 Feline Basin

**Evidence:** S003:2951-2995; S005 p02:50-56 (ZeraphLordS), p01:18-25 (delta_angelfire, posted as "T 2"), p03:45; S004:3119-3140; S002 U33.
**Limit 10 (half 5), no fog. COs: Will vs Lin.** No deployed units.
**Reached:** 450 in 5 days (S003 GipFace; S005 ZeraphLordS says repeatable; S005 p03 lists 5/450). S005 delta: 440 in 6. S002: S 382, slower.

**Plan (follow S003):** Bike rush with Will aboard one; HQ capture on day 5.
1. D1: Bike at north and middle factories.
2. D2: north Bike 1S 4W; other Bike 5W. Build two more Bikes (north, middle).
3. D3: westernmost Bike 2W 1N; next Bike 3W and starts the HQ; north Bike 1S 4W; load Will into the last Bike, move 5W.
4. D4: keep capturing; join a wounded Bike into the wounded capturer; CO-Bike 3W, kill Inf from the south; last Bike 2W 1S, kill Inf from the east.
5. D5: finish.

**Alternative (ZeraphLordS):** same D1; D2 Will into the north Bike, advance both, buy a Bike at the middle factory; D3 a non-CO Bike starts the capture with the CO-Bike just north of it, buy a Recon; D4 keep capturing, Recon hits the Inf left of the HQ, Bikes hit the Inf; D5 capture.
**Dangers:** enemy Inf and a Recon pressure the capturing Bike. Keep bikes walling it.
**Fallback:** S005 delta: if day 5 will fail, kill an Inf, join the CO-Bike into the capturer, pull the last Bike away from the Recon, capture day 6 (still 440). S002: north cities first, Recon to mid-map, save for Tank/Arty/Tank, use CO Power, capture (382).
**Conflicts:** S005 p01 labels this "T 2"; by name and content it is T3.

## T4 Metro Island

**Evidence:** S003:2996-3079; S004:3141-3171.
**Limit 20 (half 10), no fog. COs: Will vs Isabella.** No deployed units.
**Reached:** S003 (swifty) claims 450, HQ on day 8.

**Plan (follow S003):** three Tanks (one with Will) and an AA escort one Inf; CO Power gets the Inf to the HQ.
1. D1: Tank (SE factory), Inf (SW factory).
2. D2: Will into Tank, 4E. Inf 2E.
3. D3: CO-Tank 3E; Inf 2E; build Tank (SE), AA (SW).
4. D4: CO-Tank kills Inf from the west; Inf 1E; new Tank 4E; AA 4E 1N; build Tank (SE).
5. D5: save. AA 3E 1N kills Inf from the west; east Tank 3E 1N kills Inf from the west (reload if it survives); other Tank 4E; Inf 1E 1N.
6. D6: AA 3E 2S kills Mech from the west; CO-Tank 1S 3E attacks Arty from the south; east Tank 3S 3E; other Tank 4E; Inf 2E 1S.
7. D7: save. AA 2E 2N kills Inf from the north (reload if not). CO-Tank 2E, use CO Power; wounded Tank 2E 1N joins the CO-Tank; last Tank 3E attacks the enemy Tank carrying Isabella from the west; Inf 4E 1N, start the HQ.
8. D8: finish.

**AI reliance:** she builds Inf + Mech on day 4 and Inf + MdT on day 5. Any other build breaks the script.
**Fallback (S004):** hold the central properties with Tanks and Arty, add AT against her heavy tanks, Rockets against recaptures, then push on her four factories. No score given.
**Gaps:** no fallback with a stated S.

## T5 Eerie Lake

**Evidence:** S003:3080-3145; S004:3172-3206.
**Limit 25 (half 12), no fog. No COs.** No deployed units.
**Reached:** S003 (Blackbird) claims 450, HQ on day 7.

**Plan (follow S003):** draw the enemy north while one Bike reaches the HQ; AA supplies Power.
1. D1: Recon (north factory), Bike (south factory).
2. D2: Recon 1E 5N; Bike 2S 3E; build Gunboat.
3. D3: Recon 3N 5E; Bike 4E 1N; Gunboat 1E 6N; build AA (north).
4. D4: save. Recon 1N 3E; AA 1E 5N; Gunboat 4E 3N; Bike 3E 2N.
5. D5: Recon 4W 1S; AA 3E 3N; Bike 2E 3N.
6. D6: AA 3E, kill any Inf on the road; Recon 1N 2E; pull the Gunboat back; Bike 4N, start the HQ.
7. D7: finish.

**AI reliance:** on enemy day 4 their Inf attacks the Recon from the woods or ignores it; on enemy day 5 no MdT may be built near the HQ.
**Fallback (S004):** secure the north: Bike + Recon kill their Bike at the north factory, capture it, plug the chokepoint with the Recon, send MdT and AT up, second Bike east, block factories and port, HQ around day 15 with Battleships helping. Day 15 is past half (12) but well inside 25. No score given.
**Gaps:** no reload branch in the script.

## T6 Clear Island

**Evidence:** S003:3146-3210; S004:3207-3239.
**Limit 20 (half 10), no fog. COs: Gage vs Greyfield.** No deployed units.
**Reached:** S003 (Translucent Air) claims 450, HQ on day 6.

**Plan (follow S003):** three Recons (one with Gage) open the way; Inf lands from a Gunboat; a lost CO-Recon is redeployed as a CO-AA.
1. D1: Gunboat (north port), Inf (a north factory), Recon (an east factory).
2. D2: Recon 6E; load Inf in Gunboat, 1N 6E; build two Recons (NE, SE).
3. D3: Gunboat 5E; easternmost Recon 4E 2S; Gage into the south Recon, 6E; other Recon 2S 5E.
4. D4: save. CO-Recon 3E 1S kills Inf from the south (reload if not). South Recon 1W 2N; other 7E 1N; Gunboat 2E 1S, drop Inf east.
5. D5: after confirming the enemy reaction below, save. CO-Recon 3N 4E; other Recons kill the Rockets from east and south (reload if it lives); Inf 1S, start the HQ; build AA (SE).
6. D6: Gage into the AA, kill the enemy Inf; finish the HQ.

**AI reliance:** on enemy day 4 his War Tank attacks the CO-Recon, his Inf ends 1E of the War Tank, and another Inf attacks the CO-Recon.
**Fallback (S004):** Gunboat HQ rush with Cruiser/Battleship cover (hope his Sub is built in the south port); S004 says it rarely works. Otherwise take southern properties, build up, Subs against his Battleships, Gage in a unit. No score given.
**Gaps:** S004's boat rush is not a reliable fallback.

## T7 Tatter River

**Evidence:** S003:3211-3326; S004:3240-3281.
**Limit 50 (half 25), no fog. COs: Waylon vs Tasha, Gage, Lin.** No deployed units.
**Reached:** S003 (-STL-) claims 450; Tasha HQ day 6, Gage HQ day 9, Lin finished by hand (needs day 25 or earlier for full Speed).

**Plan (follow S003):**
1. D1: Inf at the two easternmost factories; Tcop (east airport).
2. D2: Tcop carries one Inf 5E 1N, drops east; other Inf 3E; build two Inf + Tcop.
3. D3: easternmost Inf 3E; next Inf by Tcop 6E, drop east; another by Tcop 5E 1N, drop east; remaining Inf 3E; build Inf + Tcop.
4. D4: easternmost Inf 1E 2S; Tcop 6E drop north; an Inf 3E; second Tcop 6E drop north; third Tcop 6S drop south.
5. D5: start Tasha's HQ; easternmost Tcop 2N, Inf 3S; Tcop 5E drop north; Tcop 6S drop north; build Duster.
6. D6: finish Tasha's HQ. Duster 6S 2W; southern Inf by Tcop 5W 1N, drop east. Build at least two Inf at home.
7. D7: southern Inf by Tcop 5S, drop west; Duster 4S 2W.
8. D8: start Gage's HQ; Duster 2W 6S. D9: finish.
9. Lin (not scripted): Fighters and Bombers, Waylon in a Fighter or Duster kept out of routine combat, use his CO Power when diving on the HQ; keep one Fighter for her Dusters; bring two loaded Tcops; keep Bombers alive to gain veterancy (the author says a veteran Bomber in the CO zone does 97% to an AA on a factory).

**Dangers:** Lin builds Dusters; computer factories produce many AAs (S004).
**Fallback (S004):** hold the centre airport with AA and Tanks, go for Gage first; S004 expects about 70 days, beyond the limit of 50. No score given.
**Gaps:** the Lin phase has no coordinates or day count. Tcop paths on D2-D7 rely on unit positions a writer must verify in play.

## T8 D-Island

**Evidence:** S003:3327-3386; S004:3282-3311.
**Limit 20 (half 10), no fog. COs: Isabella vs Tasha.** No deployed units.
**Reached:** S003 (x0_000) claims 450, HQ on day 7.

**Plan (follow S003):** Arty breaks the plasma wall; AA, Rig, Bike shield the CO-Inf.
1. D1: Arty (east factory).
2. D2: Arty 3S; Inf (west), Bike (east).
3. D3: Isabella into Inf, 1E 2S; Bike 2S; Arty hits the meteor; build AA (west).
4. D4: Arty destroys the meteor; Bike 2S; CO-Inf 2S 1W; AA 1E 3S; build Rig (west).
5. D5: CO-Inf 1S 1E; Arty 1S 3W; AA 1S; Bike 2W; Rig 1E 3S.
6. D6: CO-Inf 2S, start the HQ; AA 2S 1E kills Inf from the north; Arty 1S 1E; Bike 3S; Rig 5S.
7. D7: finish.

**AI reliance:** not stated by S003. S004 says Tasha periodically leaves the HQ open and that keeping her building at the east factory helps.
**Fallback (S004):** same meteor breach with a loaded Rig and extra Tanks or cheap shields; or hold the middle with Arty/Rockets first. No score given.
**Gaps:** no reload branch.

## T9 Hourglass

**Evidence:** S003:3387-3484; S004:3312-3334; ROM forces.
**Limit 11 (half 5), fog. COs: Gage vs Lin.** ROM: you 2 Tank, 2 Mech, 3 Inf, 1 Arty; enemy 1 MdT, 2 Bike, 4 Inf, 3 Mech, 3 Tank, 1 Arty.
**Reached:** S003 (Translucent Air) claims 445, day 6 (finishing by rout or last kill).

**Plan (follow S003):** Gage-Tank, meet them in the middle, kill on sight.
1. D1: east Tank 2N; Arty 1W 4S; other Tank 4S; westmost Inf 1N; west Mech 1S 1W; west Inf 1E 2S, starts a neutral city; other Inf 1S; other Mech 1W.
2. D2: save. Westmost Inf 3N, fire the silo at the enemy Bike. Gage into a Tank, 1W 5S, kill a Tank from the north (reload if not), save. Other Tank kills Inf from the north (reload if not); Arty kills Inf; west Mech 2S, starts the radar; finish the city; Inf 2S; Mech 1W 1S.
3. D3: save. Gage-Tank kills a Tank from the north (reload if not); Tank kills Inf from the north; Arty kills Inf; finish radar; Mech 2S; north Inf units 3S, 1N, wounded 1N; save.
4. D4: west Mech 1N; Gage-Tank 1S 2W kills Mech from the north (reload), save; Arty kills Tank (reload); Tank attacks Mech from the north; Inf 2E 1S, 2S, 1W; Mech 1N 1E.
5. D5: save. Arty attacks MdT; Tank kills MdT from the west (reload); Gage-Tank 1E 2S kills Bike from the west; Inf 2W 1S; Inf 1W 2S joins the wounded Inf; Mech 2E; Mech 1W joins the wounded Mech; Inf 2S.
6. D6: Inf 2W; Mech 1S kills Bike from the north; Arty kills Mech; Inf 3S; both Tanks kill the Arty.

**AI reliance / luck:** several required kills with reloads. It helps if her western Mech has 7 HP after her day 3 and your Tank has 8 HP after her day 4.
**Fallback (S004):** take the near factory, park Arty on the southern owned city, hide in woods, silo on a clump, kill Tanks and MdT first, then push the HQ. No score given.
**Conflicts:** S004 lists 5 enemy Inf and 2 Mech; ROM has 4 Inf and 3 Mech (keep ROM). S004 says leave the radar alone; S003 captures it.

## T10 Blade Isles

**Evidence:** S003:3485-3539; S004:3335-3366.
**Limit 20 (half 10), no fog. No COs.** No deployed units.
**Reached:** S003 (Translucent Air) claims 450, HQ on day 7.

**Plan (follow S003):** Recon distracts their Bcop, loaded Tcop races to the HQ, Fighter baits and earns Power.
1. D1: Recon (west factory).
2. D2: Recon 8W; build Tcop and an Inf.
3. D3: Recon 4W; load Inf, Tcop 6W.
4. D4: Tcop 6W; build Fighter.
5. D5: Tcop 6W, drop Inf north; Fighter 3N 4W kills the enemy Tcop from the north.
6. D6: start the HQ; move everything else out of enemy reach.
7. D7: finish.

**AI reliance:** on enemy day 5 they must build only a Tcop.
**Fallback (S004):** property economy, Battleship + Bomber with Cruiser and Fighter cover, AT against their heavy ground units, or hold the upper island with blockers and Rockets. No score or day given.
**Conflicts:** the S003 overview places the required enemy build on day 6; its steps place it on enemy day 5.

## T11 Star Islands

**Evidence:** S003:3540-3601; S005 p03:46; S004:3367-3402.
**Limit 10 (half 5). COs: Penny vs Greyfield.** No deployed units.
**Reached:** S003 (GipFace) 410, HQ day 9; S005 p03 lists 9/410 as the best time known to that author.

**Plan (follow S003):** Inf takes the airport, flies to the HQ; Flare and CO-Bcop defend home and score.
1. D1: Inf (south factory). D2: Inf 1W, start the airport. D3: finish.
2. D4: Inf 1N; build Tcop (airport), Flare (north).
3. D5: load Inf, Tcop 6E; Flare 1N; build Bcop.
4. D6: Tcop 6E; Penny into Bcop, 6E.
5. D7: Tcop 2E 3S, drop Inf east; flare 5E of the Flare; CO-Bcop 2E 4N kills their Tcop from the south.
6. D8: start the HQ; CO-Bcop 2W attacks Inf from the south.
7. D9: CO-Bcop kills the Inf; finish.

**Dangers:** Greyfield also goes for your HQ (S004); kill the Tcop before the Inf. S004 says he does not defend seriously until about day 15.
**Fallback:** 9 days still S with ample margin (100 Speed needs day 10 or better). Past that, S004: southern island income, Cruisers, Fighters, Bombers.
**Conflicts:** S003 and S004 say fog (S003 also rain); the ROM fog flag for T11 is off. Possibly weather rather than the flag; check in play. S004 allows a Duster instead of the Bcop.

## T12 Intricate Map

**Evidence:** S003:3602-3663; S005 p05:20-26 (Dragon_Fogel), p03:47; S004:3403-3439.
**Limit 20 (half 10), no fog. COs: Tasha vs Greyfield.** No deployed units.
**Reached:** 450: S003 (Primum Mobile) HQ day 7; S005 Dragon_Fogel day 8.

**Plan A (S003):**
1. D1: Mech. D2: Mech 1E 1S; build Mech and Gunboat (south port).
2. D3: Gunboat 6E 1N; lead Mech 2E; other 1E 1S; build AA.
3. D4: Tasha into AA, 5N 1E; both Mechs 2E; Gunboat 3E 4N.
4. D5: lead Mech starts the HQ; Gunboat 1E; other Mech 2E; CO-AA 3E kills the Bike from the west.
5. D6: keep capturing, join the healthy Mech into the wounded one; Gunboat 6W 1S; CO-AA kills foot units.
6. D7: finish.

**Plan B (S005, simpler):** build a Mech each day for days 1-4 (three suffice) and march over the mountains; D5 start capture and build AA; D6 Tasha boards it and kills a Bike and an Inf; keep joining; win D8.
**AI reliance:** A: he builds Inf on day 4 (Gunboat provokes a Sub). B: author says he must build a Mech on day 5.
**Dangers:** attacks stronger than Inf on the capturing Mech (S004).
**Fallback (S004):** contest the centre, Sub and Battleship + Cruiser, block his ports, one factory to overrun. No score given.

## T13 V for Victory!

**Evidence:** S003:3664-3769; S004:3440-3466; ROM forces.
**Limit 10 (half 5), no fog. COs: Isabella vs Tabitha (blue) and Penny (yellow).** ROM: you 1 Inf, 1 Arty, 2 MdT, 4 Mech, 2 Tank; one enemy 2 Inf, 4 Mech, 1 Tank, 1 Recon; the other 4 Mech, 2 Inf, 1 Tank, 1 Recon.
**Reached:** S003 (Lee Eric Kirwan) claims 450, rout on day 5.

**Plan (follow S003):** selective kills with no losses; CO-Inf.
1. D1: Arty 3N 1E; Inf 1W; west Tank 1W 3N; other Tank 1E 3N; westmost Mech 2N; west MdT 1S; second Mech 1W; third Mech 1E 1N; other MdT 1W; last Mech 1N. Their Tank attacks; your counter must do at least 2.5 HP.
2. D2: Isabella into Inf, 3N; Arty kills blue Tank (reload), save; west Tank 2S 1E; other Tank 2S 2W joins it; west MdT 3N kills yellow Tank from the west (reload); SE Mech 1N 1E. Need: blue Recon hits the east Mech, leaving it 6 HP.
3. D3: save. Arty kills a yellow Mech; SW Mech 1N 1W kills Recon from the south (reload), save; east MdT 3W 2N takes a yellow Mech to 1 HP from the south; easternmost Mech kills blue Recon from the south (reload); east Mech 1E joins the wounded; other MdT 1S 3E kills blue Mech from the south. Need: yellow Mech does not hit your MdT.
4. D4: save. East Mech kills blue Inf from the south; CO Power; Arty kills a 10 HP yellow Mech; east MdT 4W 2N kills a yellow Mech from the south (reload), save; other MdT 4E 1S kills blue Inf from the south; westmost Mech 2N 1W kills yellow Mech from the north; west Mech 4E joins. Need: both Mechs that get attacked keep 7 HP and neither MdT is hit.
5. D5: save. Arty kills a 10 HP blue Mech; Tank 2E 2N kills blue Mech from the west; east MdT 2N 2E attacks blue Mech from the north; east Mech 1N kills it from the west; CO-Inf 2W 1N; other MdT kills a 10 HP yellow Inf from the south; east Mech kills the last yellow Inf from the south.

**Luck:** heavy, with repeated reloads (author says so). The script depends entirely on reloading.
**Fallback (S004):** hold the southern chokepoints, Arty covering both sides, Mechs as bait and shields, keep tanks away from enemy Mechs, finish one side at a time. No score given. Day 10 is the 100-Speed limit.
**Gaps:** S003 D1 wording about the enemy Tank attack is garbled (which unit it hits is unclear).

## T14 Fragment Isles

**Evidence:** S003:3770-3883; S004:3467-3504.
**Limit 30 (half 15), no fog. COs: Penny vs Isabella (blue), Lin (yellow), Brenner (black).** No deployed units.
**Reached:** S003 (swifty) claims 450; script covers only up to Brenner's HQ on day 11.

**Plan (follow S003):**
1. D1: build nothing. D2: Duster (north airport). D3: Duster A 8E; build Duster.
2. D4: A 6E, B 4E; build Tcop at both airports.
3. D5: A 3W 3N, B 5E 3N; north Tcop 6E, south Tcop 4E 2N.
4. D6: west Duster attacks black Inf from the west, east Duster kills it from the east; Tcops 2E 3N and 3E 3N.
5. D7: chip and kill a black Inf with the Dusters, or else kill the black Tcop; Tcops 3E 3N and 2E 3N; build Bomber.
6. D8: kill black Tcop if possible; Tcops 4N; Bomber 5E 2N; Inf at both factories.
7. D9: Bomber 2E 3N kills from the south; west Duster 2W 3N; other Duster out of range; each Inf by Tcop 6S, dropped south; build Bomber.
8. D10: start Brenner's HQ. D11: finish; build Bomber at the southern of the two NE airports and board Penny.
9. Unscripted: CO-Bomber removes Lin's AAs; Isabella HQ by day 13, Lin HQ by day 15 for full Speed.

**AI reliance:** Brenner builds AA at his east factory on day 4; restart if either new Inf is attacked on enemy day 8. Lin and Isabella send air to the middle and can spoil it.
**Fallback:** day 30 still gives 100 Speed, so there is much slack after Brenner's HQ (S003 says his income is enough to overwhelm the rest). S004 (different route): Tcops + Inf to blue's two SE airports first with a Fighter, then three Bombers (Penny in one) target AAs and factory blockers, then capture each HQ; claims easy S, no figures.
**Conflicts:** S004 and S003 disagree on opening and first target.

## T15 Jay Islands

**Evidence:** S003:3884-3894 (header only, no route); S004:3505-3545.
**Limit 60 (half 30), fog. COs: Gage vs Greyfield, Waylon, Tabitha.** No deployed units.
**No usable S-rank plan in any assigned source.** S003 is a stub (author N/A). S004 gives only general advice and reports finishing on day 47 with no rank or Power/Technique figures.

**S004 outline (unverified):** capture fast; Landers carry Tanks to Greyfield's island with Battleship and Cruiser support, shelling what appears on his factories and parking a Cruiser at his port; take his HQ for his properties; then the same against Tabitha (stop her CO Power, which would probably hit you), then Waylon, who has one island and no air force (per S004).
**Gaps:** builds, day targets, score. Needs new research.

## T16 Pentagram

**Evidence:** S003:3895-3990; S004:3546-3573; ROM forces.
**Limit 12 (half 6), no fog. COs: Lin vs Brenner.** ROM: you 1 MdT, 2 Mech, 1 Bcop, 1 Arty, 1 Tank; enemy 1 AT, 1 War Tank, 5 Inf, 1 MdT, 1 Mech, 3 Tank.
**Reached:** S003 (Translucent Air) claims 441, day 7.

**Plan (follow S003):**
1. D1: north Mech 1N, start airport; Tank 2W 1N; Arty attacks the NE Inf; MdT 1N 1E kills Inf from the south; other Mech 1W; Bcop 3W 3S attacks a Tank from the north taking no damage. Need: both his Inf attack the Arty and the Mech. Then save.
2. D2: finish airport; Bcop kills Tank from the north; Lin into a Mech, 1N; Arty 1E 1S; Tank 1E 3S; MdT 2W kills the healthy Inf.
3. D3: MdT kills Inf; Arty 1W 2N; north Mech 1E; CO-Mech 1N; Bcop 1S attacks Tank from the west.
4. D4: save. Bcop kills Tank from the west (reload); Tank 2E 2S attacks a meteor; east Mech 1S; MdT 1N 2E kills Inf from the west; Arty kills Mech; CO-Mech 2E attacks AT from the west.
5. D5: MdT 3E kills AT from the south; CO-Mech 2W; Mech 1W 1N joins it; Arty hits MdT; Bcop 3E 3N; Tank 2N 2W.
6. D6: save. Tank 1N; Bcop 5N; Arty kills MdT; CO-Mech 1S 1W; MdT 4W 1S; build Bomber. Need: War Tank attacks the Bcop. Then save.
7. D7: Arty kills Inf; MdT kills Tank; CO Power; Bomber kills War Tank (reload).

**Luck:** day 1 AI behaviour is the hardest part (per author); Bcop no-damage attack; two reload kills.
**Fallback (S004):** capture the airport, buy Bcops sparingly (Technique), War Tank dies to Arty plus two Bcops, then deal with the AT, trading an MdT, a Mech and a Bcop. No score given; day 12 is the 100-Speed limit.
**Conflicts:** S004 says leave the meteors; S003 attacks one on day 4.

## T17 Coast Assault

**Evidence:** S002 U32 and results table; S005 p02:4-9 (Astrohawke18); S003:3991-4039; S004:3574-3599; ROM forces.
**Limit 5 (half 2), no fog. No COs.** ROM: you 3 MdT, 2 Inf, 2 Lander, 1 Tank, 2 Bomber, 1 Battleship, 1 Duster; enemy 4 Mech, 2 MdT, 3 Arty, 2 Tank, 2 Rockets, 1 AA, 1 War Tank.
**Reached:** S002 S 334 (S100/P126/T108), day 5. S005 S 315 in 6 days. S003 (Kireato) claims 418, day 3.

**Recommended plan (S002 order with S005 detail; safest S):**
1. D1: clear the temp-port coast for the Battleship and damage/kill the only AA; load ground units into Landers out of Rocket range; one Bomber hits an Arty on each side to open the Rockets; Duster chips a Rocket; an MdT is dropped, the light Tank kept out of Rocket range.
2. D2 on: Bombers + Duster finish both Rockets, then War Tank and Arty; Battleship shells from outside Rocket range and away from beaches the enemy Tanks reach.
3. Keep Landers and Inf just outside Rocket range until safe; then land the second Inf.
4. Finish by day 5 (rout, or HQ capture if quicker).

**Fast option (S003):** D1: west Bomber 5E 1S kills Mech from the north; east Bomber kills an Arty from the north (restart if not); east Inf in Lander, 2S 1E, drop west; save; Duster 1S 1W; west MdT into Lander, 2S 2W, drop south; Battleship 3W 1N attacks Rockets; west MdT 4E. Need: you lose nothing and the AA attacks the west Bomber from the south; save. D2: Battleship kills Rockets; healthy Bomber 1W 1S kills Mech from the west; wounded Bomber 3S; Duster 5E 1S; south Inf 3S starts the HQ; wounded MdT into wounded Lander, 2N 1E; wounded Tank 1E. D3: finish.
**Luck:** S003 says it needs a lot and to restart if the AI does not cooperate.
**Dangers:** Rockets against Landers and Battleship; AA against air; losses hurt Technique.
**Gaps:** S002 has no coordinates. S005's 6-day S exceeds the limit, so it is weaker than finishing by 5.

## T18 Cat Island

**Evidence:** S003:4040-4083; S005 p01:71-74, p03:48; S004:3600-3629.
**Limit 20 (half 10), no fog. COs: Tabitha vs Tasha.** No deployed units.
**Reached:** 450: S003 (GipFace) day 6, called the most reliable route in that guide; S005 delta_angelfire (Bike variant); GipFace 6/450 in S005.

**Plan (follow S003):**
1. D1: Rig (SE factory).
2. D2: Rig 2E 1N; build Inf.
3. D3: load Inf, Rig 6E; build Tank.
4. D4: Rig 1E 2N, drop Inf west; Tabitha into Tank, 1N 5E, kill Bike from the south.
5. D5: start the HQ; CO-Tank 5E 1N, kill Tank from the south.
6. D6: finish.

**Backup (S005):** Bike from the south factory, Tabitha aboard, drive to the HQ; AA on day 2 to kill three Inf for Power. No day or coordinates.
**Dangers:** a Tank comes at the capturer; S005 says it cannot stop the capture in time.
**Fallback (S004):** same Rig rush; or capture the many cities and use a Tabitha-Tank zone.
**Gaps:** none major.

## T19 Ground Clash

**Evidence:** S003:4084-4165; S005 p01:60-67; S004:3630-3665; ROM forces.
**Limit 12 (half 6), no fog. COs: Waylon vs Isabella** (per sources; ROM lists four CO ids, 8/4/3/2, for this map). ROM: you 5 Lander, 1 Bomber, 10 Inf; enemy 3 Rockets, 2 Arty, 2 Missiles, 5 Mech, 14 Inf.
**Reached:** S003 (swifty) claims 450, day 6. S005 delta_angelfire S 425 (S125/P150/T150), about day 10.

**Plan A (S003, fast, luck):**
1. D1: Bomber 3N 4W; build Tcop; load all Inf into Landers except the SW one, which boards the Tcop; east Lander 4N, drop north and west; other Landers 5W, 3W, 2W.
2. D2: Bomber 5N; wounded Inf into east Lander, 1E 1N; north Inf 1N; next Lander 1E 4N, drop north and west; Tcop 6N; build Duster.
3. D3: save. Bomber 4N 3E kills a Missiles from the west; Waylon into Duster, 8N, attacks an Inf from the south (must do 7 HP); Tcop 1N; east Lander takes a wounded Inf, 2N; another wounded Inf boards; westmost Lander 4N, drop north.
4. D4: Bomber 1S 1E kills Inf from the south; CO-Duster 4N 1W; Tcop 6N, drop north; Landers: 2S, 1E 2N, 2N, and the south one 5N dropping east.
5. D5: Bomber 1N 2E kills Rockets from the north; CO-Duster 2E; Tcop 3N 3E; 1 HP Inf into a Lander, 2S; NE Lander 3S; south Lander 1S; Inf 1N 1E starts the HQ.
6. D6: finish.

**AI reliance:** enemy day 3: Arty end 2E and 1N 1E of the CO-Duster, and a 3 HP Inf moves 2W 1S, attacks, dies to the counter. Enemy day 4: the south-central Inf survives.

**Plan B (S005, sturdier, days 7-10):** D1-4: one Lander far west as Rocket bait, Bomber to the far east, build Tcop and load an Inf, day 3 buy a second Bomber and board Waylon next turn, all air up the east side picking off Inf. D5-7: keep baiting, swing round the east edge watching Missile ranges, kill the Rockets or loose Inf, never expose the Tcop to more than one Inf. D8-10: spread home Inf to kill landed troops, Bomber guards against Inf/Mech near your HQ and the west Recon, CO-unit kills the last Rocket, capture by day 10 under Tcop cover.
**Dangers:** Missiles; Inf/Mech walls; she buys AA after several days (S004); enemy Gunboats approach your base (S005).
**Conflicts:** S005 Speed 125 corresponds to day 9 on a limit of 12, while its text says the HQ finished by day 10. S005 mentions enemy rockets, Gunboats and a Recon; ROM starting forces have no Gunboat or Recon (they may be built later). S005 says two Rockets remain the objective; ROM has three.
