# Route skeleton and coverage

Generated in Stage 3 by `source-notes/tools/make-skeleton.mjs`. Every coverage item sits in exactly one phase, or is excluded in `coverage.json`. Times are planning budgets, not measured rates: finishing day × minutes per day by map size and armies, plus 25% to 60% for retries. Medal times are assumptions until the counter test.

| Block | Phases | Budget |
|---|---|---|
| Setup | 1 | 0.8 h |
| Normal Campaign | 34 | 29.5 h |
| Hard Campaign | 42 | 41.8 h |
| War Room | 55 | 52.7 h |
| Survival and Combat | 15 | 20.2 h |
| Shop and preparation | 5 | 1.6 h |
| COs to rank 10 (optional) | 14 | 17.5 h |
| Medals (optional) | 73 | 100.2 h |
| Patch only | 1 | 1.0 h |
| Total | 240 | 265.2 h |

| Phase | Title | Budget | Coverage items |
|---|---|---|---|
| 00-setup | Setup | 45m | 0 |
| n01-jakes-trial | Jake's Trial | 20m | 1 |
| n02-the-new-black | The New Black | 20m | 1 |
| n03-max-attacks | Max Attacks | 25m | 1 |
| n04-reclaim-the-skies | Reclaim the Skies | 15m | 1 |
| n05-neverending-war | Neverending War | 30m | 1 |
| n06-the-ocean-blue | The Ocean Blue | 30m | 1 |
| n07-fog-rolls-in | Fog Rolls In | 25m | 1 |
| n08-tag-battle | Tag Battle | 45m | 1 |
| n09-victory-or-death | Victory or Death! | 50m | 1 |
| n10-black-boats-ahoy | Black Boats Ahoy! | 35m | 1 |
| n11-the-long-march | The Long March | 60m | 1 |
| n12-lightning-strikes | Lightning Strikes | 55m | 1 |
| n13-frozen-fortress | Frozen Fortress | 85m | 1 |
| n14-lashs-test | Lash's Test | 40m | 1 |
| n15-verdant-hills | Verdant Hills | 55m | 1 |
| n16-snow-hunters | Snow Hunters | 30m | 1 |
| n17-spiral-garden | Spiral Garden | 60m | 1 |
| n18-omens-and-signs | Omens and Signs | 60m | 1 |
| n19-into-the-woods | Into the Woods | 75m | 1 |
| n20-muck-amok | Muck Amok! | 50m | 1 |
| n21-healing-touch | Healing Touch | 60m | 1 |
| n22-crystal-calamity-1 | Crystal Calamity (part 1 of 2) | 75m | 0 |
| n22-crystal-calamity-2 | Crystal Calamity (part 2 of 2) | 75m | 1 |
| n23-dark-ambition-1 | Dark Ambition (part 1 of 2) | 55m | 0 |
| n23-dark-ambition-2 | Dark Ambition (part 2 of 2) | 55m | 1 |
| n24-pincer-strike-1 | Pincer Strike (part 1 of 2) | 50m | 0 |
| n24-pincer-strike-2 | Pincer Strike (part 2 of 2) | 50m | 1 |
| n25-ring-of-fire | Ring of Fire | 85m | 1 |
| n26-surrounded-1 | Surrounded! (part 1 of 2) | 50m | 0 |
| n26-surrounded-2 | Surrounded! (part 2 of 2) | 50m | 1 |
| n27-for-the-future-1 | For the Future! (part 1 of 2) | 80m | 0 |
| n27-for-the-future-2 | For the Future! (part 2 of 2) | 80m | 1 |
| n28-means-to-an-end-1 | Means to an End (part 1 of 2) | 70m | 0 |
| n28-means-to-an-end-2 | Means to an End (part 2 of 2) | 70m | 1 |
| p01-shop-one | First shopping trip | 30m | 6 |
| w01-spann-island | Spann Island | 25m | 1 |
| w03-duo-falls | Duo Falls | 40m | 1 |
| w05-pivot-isle | Pivot Isle | 30m | 1 |
| w12-toil-ferry | Toil Ferry | 40m | 1 |
| w15-egg-islands | Egg Islands | 85m | 1 |
| w23-nest-egg | Nest Egg | 30m | 1 |
| w25-banker-hills | Banker Hills | 35m | 1 |
| w26-missile-plains | Missile Plains | 30m | 1 |
| p02-hard-team | Set skills for the Hard Campaign | 10m | 0 |
| h01-jakes-trial | Jake's Trial | 40m | 1 |
| h02-the-new-black | The New Black | 40m | 1 |
| h03-max-attacks | Max Attacks | 35m | 1 |
| h04-reclaim-the-skies | Reclaim the Skies | 30m | 1 |
| h05-neverending-war | Neverending War | 50m | 1 |
| h06-the-ocean-blue | The Ocean Blue | 40m | 1 |
| h07-fog-rolls-in | Fog Rolls In | 40m | 1 |
| h08-tag-battle | Tag Battle | 60m | 1 |
| h09-victory-or-death-1 | Victory or Death! (part 1 of 2) | 50m | 0 |
| h09-victory-or-death-2 | Victory or Death! (part 2 of 2) | 50m | 1 |
| h10-black-boats-ahoy | Black Boats Ahoy! | 45m | 1 |
| h11-the-long-march | The Long March | 65m | 1 |
| h12-lightning-strikes | Lightning Strikes | 80m | 1 |
| h13-frozen-fortress-1 | Frozen Fortress (part 1 of 2) | 60m | 0 |
| h13-frozen-fortress-2 | Frozen Fortress (part 2 of 2) | 60m | 1 |
| h14-lashs-test | Lash's Test | 55m | 1 |
| h15-verdant-hills-1 | Verdant Hills (part 1 of 2) | 55m | 0 |
| h15-verdant-hills-2 | Verdant Hills (part 2 of 2) | 55m | 1 |
| h16-snow-hunters | Snow Hunters | 40m | 1 |
| h17-spiral-garden | Spiral Garden | 85m | 1 |
| h18-omens-and-signs-1 | Omens and Signs (part 1 of 2) | 55m | 0 |
| h18-omens-and-signs-2 | Omens and Signs (part 2 of 2) | 55m | 1 |
| h19-into-the-woods | Into the Woods | 65m | 1 |
| h20-muck-amok | Muck Amok! | 70m | 1 |
| g01-rank-ten | Rank 10: Kanbei, Grit, Sasha, Eagle | 75m | 0 |
| g01-rank-ten-2 | Rank 10: Kanbei, Grit, Sasha, Eagle (finish) | 75m | 5 |
| h21-healing-touch | Healing Touch | 45m | 1 |
| h22-crystal-calamity-1 | Crystal Calamity (part 1 of 3) | 65m | 0 |
| h22-crystal-calamity-2 | Crystal Calamity (part 2 of 3) | 65m | 0 |
| h22-crystal-calamity-3 | Crystal Calamity (part 3 of 3) | 65m | 1 |
| h23-dark-ambition-1 | Dark Ambition (part 1 of 2) | 80m | 0 |
| h23-dark-ambition-2 | Dark Ambition (part 2 of 2) | 80m | 1 |
| h24-pincer-strike-1 | Pincer Strike (part 1 of 2) | 75m | 0 |
| h24-pincer-strike-2 | Pincer Strike (part 2 of 2) | 75m | 1 |
| h25-ring-of-fire-1 | Ring of Fire (part 1 of 2) | 60m | 0 |
| h25-ring-of-fire-2 | Ring of Fire (part 2 of 2) | 60m | 1 |
| h26-surrounded-1 | Surrounded! (part 1 of 2) | 70m | 0 |
| h26-surrounded-2 | Surrounded! (part 2 of 2) | 70m | 1 |
| h27-for-the-future-1 | For the Future! (part 1 of 3) | 80m | 0 |
| h27-for-the-future-2 | For the Future! (part 2 of 3) | 80m | 0 |
| h27-for-the-future-3 | For the Future! (part 3 of 3) | 80m | 1 |
| h28-means-to-an-end-1 | Means to an End (part 1 of 3) | 60m | 0 |
| h28-means-to-an-end-2 | Means to an End (part 2 of 3) | 60m | 0 |
| h28-means-to-an-end-3 | Means to an End (part 3 of 3) | 60m | 1 |
| p03-shop-two | Second shopping trip | 20m | 22 |
| w04-sole-harbor | Sole Harbor | 60m | 1 |
| w07-kita-straight | Kita Straight | 65m | 1 |
| w08-point-stormy | Point Stormy | 55m | 1 |
| w09-ridge-island | Ridge Island | 35m | 1 |
| w13-twin-isle | Twin Isle | 85m | 1 |
| w17-lost-basin | Lost Basin | 80m | 1 |
| w19-ring-islands-1 | Ring Islands (part 1 of 3) | 60m | 0 |
| w19-ring-islands-2 | Ring Islands (part 2 of 3) | 60m | 0 |
| w19-ring-islands-3 | Ring Islands (part 3 of 3) | 60m | 1 |
| g02-rank-ten | Rank 10: Sonja, Jess, Sami, Colin | 75m | 0 |
| g02-rank-ten-2 | Rank 10: Sonja, Jess, Sami, Colin (finish) | 75m | 4 |
| w21-pay-dirt | Pay Dirt | 30m | 1 |
| w24-the-trident | The Trident | 45m | 1 |
| w29-the-ring | The Ring | 75m | 1 |
| w30-strong-land | Strong Land | 65m | 1 |
| w31-little-lion | Little Lion | 45m | 1 |
| w32-megalopolis | Megalopolis | 35m | 1 |
| g03-rank-ten | Rank 10: Hawke, Max, Drake, Javier | 75m | 0 |
| g03-rank-ten-2 | Rank 10: Hawke, Max, Drake, Javier (finish) | 75m | 5 |
| w33-pipeline | Pipeline | 90m | 1 |
| w34-rabbit-island | Rabbit Island | 45m | 1 |
| w35-watery-downs | Watery Downs | 75m | 1 |
| w36-fortress-isle | Fortress Isle | 40m | 1 |
| w39-final-battle | Final Battle | 30m | 1 |
| w40-jelly-island | Jelly Island | 25m | 1 |
| g04-rank-ten | Rank 10: Olaf, Andy, Jake, Rachel | 75m | 0 |
| g04-rank-ten-2 | Rank 10: Olaf, Andy, Jake, Rachel (finish) | 75m | 4 |
| w41-whiplash | Whiplash | 45m | 1 |
| w02-moji-island | Moji Island | 75m | 1 |
| w06-lands-end | Land's End | 85m | 1 |
| w10-mials-hope-1 | Mial's Hope (part 1 of 3) | 60m | 0 |
| w10-mials-hope-2 | Mial's Hope (part 2 of 3) | 60m | 0 |
| w10-mials-hope-3 | Mial's Hope (part 3 of 3) | 60m | 1 |
| w11-bounty-river-1 | Bounty River (part 1 of 2) | 70m | 0 |
| w11-bounty-river-2 | Bounty River (part 2 of 2) | 70m | 1 |
| w14-dire-range-1 | Dire Range (part 1 of 2) | 90m | 0 |
| w14-dire-range-2 | Dire Range (part 2 of 2) | 90m | 1 |
| g05-rank-ten | Rank 10: Sensei, Grimm, Nell, Hachi | 75m | 0 |
| g05-rank-ten-2 | Rank 10: Sensei, Grimm, Nell, Hachi (finish) | 75m | 4 |
| w16-terra-maw-1 | Terra Maw (part 1 of 2) | 85m | 0 |
| w16-terra-maw-2 | Terra Maw (part 2 of 2) | 85m | 1 |
| w18-rivers-four-1 | Rivers Four (part 1 of 2) | 50m | 0 |
| w18-rivers-four-2 | Rivers Four (part 2 of 2) | 50m | 1 |
| w20-last-mission-1 | Last Mission (part 1 of 2) | 60m | 0 |
| w20-last-mission-2 | Last Mission (part 2 of 2) | 60m | 1 |
| w22-long-road | Long Road | 70m | 1 |
| w27-stamp-islands-1 | Stamp Islands (part 1 of 2) | 50m | 0 |
| w27-stamp-islands-2 | Stamp Islands (part 2 of 2) | 50m | 1 |
| w28-risky-vale | Risky Vale | 60m | 1 |
| g06-rank-ten | Rank 10: Flak, Lash, Adder, Jugger | 75m | 0 |
| g06-rank-ten-2 | Rank 10: Flak, Lash, Adder, Jugger (finish) | 75m | 4 |
| w37-treble-ridge | Treble Ridge | 50m | 1 |
| w38-four-acres-1 | Four Acres (part 1 of 2) | 60m | 0 |
| w38-four-acres-2 | Four Acres (part 2 of 2) | 60m | 1 |
| w42-silo-nation | Silo Nation | 55m | 1 |
| w43-risky-duo | Risky Duo | 55m | 1 |
| w44-helix-peninsula | Helix Peninsula | 80m | 1 |
| g07-rank-ten | Rank 10: Koal, Kindle, Von Bolt | 75m | 0 |
| g07-rank-ten-2 | Rank 10: Koal, Kindle, Von Bolt (finish) | 75m | 3 |
| s01-money-basic-1 | Money Survival: Basic Course (part 1 of 2) | 75m | 0 |
| s01-money-basic-2 | Money Survival: Basic Course (part 2 of 2) | 75m | 1 |
| s02-turn-basic-1 | Turn Survival: Basic Course (part 1 of 2) | 80m | 0 |
| s02-turn-basic-2 | Turn Survival: Basic Course (part 2 of 2) | 80m | 1 |
| s03-time-basic | Time Survival: Basic Course | 85m | 1 |
| p04-shop-champion | Buy the Champion Courses | 10m | 3 |
| s04-money-champion-1 | Money Survival: Champion Course (part 1 of 3) | 80m | 0 |
| s04-money-champion-2 | Money Survival: Champion Course (part 2 of 3) | 80m | 0 |
| s04-money-champion-3 | Money Survival: Champion Course (part 3 of 3) | 80m | 1 |
| s05-turn-champion-1 | Turn Survival: Champion Course (part 1 of 3) | 80m | 0 |
| s05-turn-champion-2 | Turn Survival: Champion Course (part 2 of 3) | 80m | 0 |
| s05-turn-champion-3 | Turn Survival: Champion Course (part 3 of 3) | 80m | 1 |
| s06-time-champion | Time Survival: Champion Course | 85m | 1 |
| c01-combat-normal | Normal Combat | 75m | 6 |
| c02-combat-hard | Hard Combat | 85m | 1 |
| c03-combat-brutal | Brutal Combat | 90m | 1 |
| p05-shop-three | Buy out the shop | 25m | 56 |
| x01-patch-unlocks | Patch unlocks | 60m | 0 |
| m01-counter-test | Test the medal counters | 50m | 0 |
| m02-units-01 | Unit medals: Infantry | 85m | 6 |
| m02-units-02 | Unit medals: Mechs | 65m | 6 |
| m02-units-03 | Unit medals: Recon, Anti-air | 85m | 12 |
| m02-units-04 | Unit medals: Tanks, Md tanks | 70m | 12 |
| m02-units-05 | Unit medals: Neotanks, Megatanks, Artillery | 85m | 18 |
| m02-units-06 | Unit medals: Rockets, Missile, Piperunners | 85m | 18 |
| m02-units-07 | Unit medals: APCs, Fighters | 70m | 12 |
| m02-units-08 | Unit medals: Bombers, Stealth, Black bombs | 60m | 18 |
| m02-units-09 | Unit medals: B copters, T copters, Battleships | 85m | 18 |
| m02-units-10 | Unit medals: Carriers, Cruisers, Subs, Landers | 85m | 24 |
| m02-units-11 | Unit medals: Black boats | 30m | 6 |
| m03-black-hole-1 | Black Hole device medals (part 1 of 3) | 85m | 14 |
| m03-black-hole-2 | Black Hole device medals (part 2 of 3) | 85m | 0 |
| m03-black-hole-3 | Black Hole device medals (part 3 of 3) | 85m | 7 |
| m04-field-actions-1 | Field action medals (part 1 of 2) | 85m | 16 |
| m04-field-actions-2 | Field action medals (part 2 of 2) | 85m | 8 |
| m05-powers-attacks-1 | Power and attack medals (part 1 of 4) | 85m | 0 |
| m05-powers-attacks-2 | Power and attack medals (part 2 of 4) | 85m | 16 |
| m05-powers-attacks-3 | Power and attack medals (part 3 of 4) | 85m | 0 |
| m05-powers-attacks-4 | Power and attack medals (part 4 of 4) | 85m | 8 |
| m06-combined-rank-1 | Combined rank 500 (part 1 of 9) | 90m | 0 |
| m06-combined-rank-2 | Combined rank 500 (part 2 of 9) | 90m | 0 |
| m06-combined-rank-3 | Combined rank 500 (part 3 of 9) | 90m | 0 |
| m06-combined-rank-4 | Combined rank 500 (part 4 of 9) | 90m | 0 |
| m06-combined-rank-5 | Combined rank 500 (part 5 of 9) | 90m | 0 |
| m06-combined-rank-6 | Combined rank 500 (part 6 of 9) | 90m | 0 |
| m06-combined-rank-7 | Combined rank 500 (part 7 of 9) | 90m | 0 |
| m06-combined-rank-8 | Combined rank 500 (part 8 of 9) | 90m | 0 |
| m06-combined-rank-9 | Combined rank 500 (part 9 of 9) | 90m | 1 |
| m07-survival-money-1 | Money Survival medals (part 1 of 7) | 90m | 0 |
| m07-survival-money-2 | Money Survival medals (part 2 of 7) | 90m | 0 |
| m07-survival-money-3 | Money Survival medals (part 3 of 7) | 90m | 4 |
| m07-survival-money-4 | Money Survival medals (part 4 of 7) | 90m | 0 |
| m07-survival-money-5 | Money Survival medals (part 5 of 7) | 90m | 0 |
| m07-survival-money-6 | Money Survival medals (part 6 of 7) | 90m | 0 |
| m07-survival-money-7 | Money Survival medals (part 7 of 7) | 90m | 2 |
| m08-survival-turn-1 | Turn Survival medals (part 1 of 9) | 80m | 0 |
| m08-survival-turn-2 | Turn Survival medals (part 2 of 9) | 80m | 0 |
| m08-survival-turn-3 | Turn Survival medals (part 3 of 9) | 80m | 4 |
| m08-survival-turn-4 | Turn Survival medals (part 4 of 9) | 80m | 0 |
| m08-survival-turn-5 | Turn Survival medals (part 5 of 9) | 80m | 0 |
| m08-survival-turn-6 | Turn Survival medals (part 6 of 9) | 80m | 0 |
| m08-survival-turn-7 | Turn Survival medals (part 7 of 9) | 80m | 0 |
| m08-survival-turn-8 | Turn Survival medals (part 8 of 9) | 80m | 0 |
| m08-survival-turn-9 | Turn Survival medals (part 9 of 9) | 80m | 2 |
| m09-survival-time-1 | Time Survival medals (part 1 of 3) | 80m | 4 |
| m09-survival-time-2 | Time Survival medals (part 2 of 3) | 80m | 0 |
| m09-survival-time-3 | Time Survival medals (part 3 of 3) | 80m | 2 |
| m10-combat-1 | Combat medals (part 1 of 7) | 80m | 0 |
| m10-combat-2 | Combat medals (part 2 of 7) | 80m | 0 |
| m10-combat-3 | Combat medals (part 3 of 7) | 80m | 10 |
| m10-combat-4 | Combat medals (part 4 of 7) | 80m | 0 |
| m10-combat-5 | Combat medals (part 5 of 7) | 80m | 0 |
| m10-combat-6 | Combat medals (part 6 of 7) | 80m | 0 |
| m10-combat-7 | Combat medals (part 7 of 7) | 80m | 5 |
| m11-ranks-c-1 | C rank and defeat medals (part 1 of 2) | 70m | 4 |
| m11-ranks-c-2 | C rank and defeat medals (part 2 of 2) | 70m | 2 |
| m12-ranks-b-1 | B rank medals (part 1 of 2) | 75m | 2 |
| m12-ranks-b-2 | B rank medals (part 2 of 2) | 75m | 1 |
| m13-ranks-a-1 | A rank medals (part 1 of 7) | 90m | 0 |
| m13-ranks-a-2 | A rank medals (part 2 of 7) | 90m | 0 |
| m13-ranks-a-3 | A rank medals (part 3 of 7) | 90m | 4 |
| m13-ranks-a-4 | A rank medals (part 4 of 7) | 90m | 0 |
| m13-ranks-a-5 | A rank medals (part 5 of 7) | 90m | 0 |
| m13-ranks-a-6 | A rank medals (part 6 of 7) | 90m | 0 |
| m13-ranks-a-7 | A rank medals (part 7 of 7) | 90m | 2 |
| m14-ranks-s-1 | S rank medals (part 1 of 5) | 90m | 0 |
| m14-ranks-s-2 | S rank medals (part 2 of 5) | 90m | 2 |
| m14-ranks-s-3 | S rank medals (part 3 of 5) | 90m | 0 |
| m14-ranks-s-4 | S rank medals (part 4 of 5) | 90m | 0 |
| m14-ranks-s-5 | S rank medals (part 5 of 5) | 90m | 1 |
| m15-final-check | Final check | 60m | 21 |
