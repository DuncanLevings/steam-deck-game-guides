# Stages — Ratchet: Deadlocked (PS2 NTSC-U v1.00, PCSX2)

Stage 2, written 2026-12-23. Story on **Hero**, then Challenge Mode (CM) on **Exterminator**. Generated from one placement map (`source-notes/tools/stagegen/`, private: `node gen.cjs <pack>`; edit `placements.cjs` and regenerate rather than hand-editing section C).

Sources: game data (`data.md`, tables T1-T7) wins wherever it holds the fact; S001 Jigganis walkthrough (L = line), S002 Darin Dye walkthrough (B = line), S003 RSmit skill-point FAQ, R-A01 RetroAchievements set and comments. Skill-point conditions are paraphrased from the disc's own descriptions (`skill_points_us.json`, private); challenges and prizes from T4.

## A. Shape of the game

- Everything is a Dreadzone **challenge**: 119 slots, 104 named, **89 counted** (59 main, 30 side). Each planet's main challenges run in a fixed chain (prerequisite field in T4); its side ("Dread") challenges open with the planet. Tournament sides open after the tournament boss.
- **Planets open by Dread Points** (T4 planet records), which only side challenges pay (first win full, then half, quarter, nothing). Running total if every counted side is won once, in story order: Marauder 4,000 → Catacrom 10,000 → Sarathos 17,000 → Kronos 29,000 → Avenger 45,000 → Shaar 81,000 → Orxon 97,000 → Crusader 135,000 → Valix 163,000 → Torval 183,000 → Vindicator 228,000 → Stygia 228,000 → Maraxus 284,000 → Liberator 354,000. Gates: Sarathos 5,000, Kronos 10,000, Shaar and Orxon 25,000, Valix and Torval 75,000, Stygia and Maraxus 125,000, Ghost Station 250,000. Ghost Station needs nearly every side won, so **sides are on the critical path**.
- Weapons, Omega mods, bot gear and wrench tiers go on sale through arrival grants (T4); the tournaments (grant slots 3-6) carry the wrench and Al's upgrades. S002's vendor lists at each tournament match the grants exactly.
- Story order (both walkthroughs agree, and the Dread Point gates allow nothing else): DreadZone Station (Marauder) → Catacrom Four → Sarathos → Kronos → Avenger → Shaar → Orxon → Crusader → Valix → Torval → Vindicator → Stygia → Maraxus → Liberator → Ghost Station → Interior. Shaar/Orxon, Valix/Torval and Stygia/Maraxus open in pairs; the walkthroughs play the first-listed first and so does this file.
- Challenge Mode repeats the whole order with carried weapons and bolts, per-planet enemy and prize factors (T3), and its own grants (Mega flags, wrench tiers 5-7, three bot upgrades).

Ids in section C: `challenge-*` = the counted challenge **won on Exterminator** (Slugga needs all 89; the story wins on Hero are listed in each story table but are not the coverage item). `skill-point-*` = the 165 (DreadZone Station Interior's 10 extra rows are outside them, T6).

## C. Stages

### S01 — DreadZone Station: Boot Camp and the Marauder rank

Boot Camp (9) is the training course: not counted, but it is RA's first achievement. Then the bots from Al, Clank in Mission Control, and the Battledome shuttle.
Vendor from the first grant (ch 1): B6-Obliterator 15,000, Acid 5,000. Al: Shield Link 15,000, The Commando paint 1,000 (S002 B483-505; data T4 ch 1).
Sides 11 and 12 open after the Advanced Qualifier (prerequisite field). Winning it opens Catacrom Four (S001 L623).
Medal: both walkthroughs call the Advanced Qualifier medal green; data.md T4 labelled it Red by an unproven id order. **Settled: the walkthroughs** (see §D).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 9 | Boot Camp | side, not counted | 1,000 |  | training |
| 38 | Advanced Qualifier | main | 1,500 |  | medal |
| 11 | Grist for the Mill | side | 1,000 | 1,500 |  |
| 12 | The Big Sleep | side | 1,500 | 2,500 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-dreadzone-station-skillful` | Grist for the Mill: 10 kills in a row with one weapon (S003 L148). |
| `skill-point-dreadzone-station-fiver` | Grist for the Mill: 5 kills without being hit. |
| `skill-point-dreadzone-station-get-some-balls` | First Battledome challenge: 5 Blade Balls in 15 s. |
| `skill-point-dreadzone-station-ankle-biters` | 10 Swarmers in 10 s; Grist for the Mill. |
| `skill-point-dreadzone-station-the-protector` | Magma Cannon, 5 Tremors in 20 s, second area of the first challenge. |
| `skill-point-dreadzone-station-eagle-eye` | Any challenge above 75% accuracy; first challenge. |
| `skill-point-dreadzone-station-cant-touch-this` | Any challenge without damage; first challenge. |
| `weapon-b6-obliterator` | Vendor 15,000 from ch 1. |
| `omega-mod-acid` | Vendor 5,000 from ch 1. |
| `bot-weapon-shield-link` | Al 15,000 from ch 1. |
| `ra-ah-how-many-fingers-am-i-holding-up` | Ah, How Many Fingers Am I Holding Up?: Boot Camp. |
| `ra-advanced-qualifier` | Advanced Qualifier: story main. |
| `ra-excellent-work-team-darkstar` | Excellent Work, Team Darkstar!: first DreadZone side win (Grist for the Mill). |
| `ra-downright-nasty` | Downright Nasty: same run as Can't Touch This. |
| `ra-juice-em-up` | Juice 'Em Up!: buy Shield Link. |
| `ra-stylish-bot` | Stylish Bot: buy and equip The Commando (1,000). |

### S02 — Catacrom Four

Arrival (46): Holoshield Launcher 20,000 and Napalm 15,000 go on sale. Rise Up gives the Hacker Ray. Sides open with the planet (prerequisite -1); both guides play them after Rise Up.
S001 has Acid appear at On the Prowl; data puts Acid at ch 1 and S002 lists it at the first vendor. **Settled: data.**
Tough As Nails needs Exterminator: moved to C02.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 46 | Valley of Heroes | main | 1,000 |  |  |
| 47 | On the Prowl | main | 1,500 |  |  |
| 48 | All Aboard the Landstalker | main | 2,000 |  |  |
| 49 | Rise Up | main | 2,500 |  | medal, Hacker Ray |
| 50 | Hoverbike Madness | side | 1,000 | 1,500 |  |
| 51 | Destruction Derby | side | 1,500 | 2,000 |  |
| 52 | Monuments of Death | side | 2,000 | 2,500 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-catacrom-four-piece-meal` | B6, 20 kills in a row; Rise Up or Monuments of Death; bot kills do not break the chain (S003 L263). |
| `skill-point-catacrom-four-nap-time` | Bots get 15 kills in one challenge; On the Prowl. |
| `skill-point-catacrom-four-crank-it-up` | On the Prowl: turn 2 bolt cranks yourself. |
| `skill-point-catacrom-four-the-perfect-mod` | Kills with two different Omega mods within 30 s (Acid plus Napalm); Rise Up. |
| `skill-point-catacrom-four-all-scattered` | Magma Cannon only for a whole challenge; Rise Up. |
| `skill-point-catacrom-four-lights-out` | Bots EMP 3 turrets; Destruction Derby. |
| `skill-point-catacrom-four-i-dare-ya` | No healing for a whole challenge; Rise Up. |
| `skill-point-catacrom-four-cha-ching` | 5 Jackpot crates, counted across replays; On the Prowl. |
| `skill-point-catacrom-four-vandalism` | 10 breakables; On the Prowl. |
| `skill-point-catacrom-four-camera-shy` | 5 hovering cameras; On the Prowl. |
| `skill-point-catacrom-four-chase-the-goose` | Hoverbike Madness with more than 5 s left. |
| `skill-point-catacrom-four-derby-death` | Destruction Derby: 5 kills in one Landstalker mortar volley. |
| `skill-point-catacrom-four-unstoppable` | 25 kills without a hit; bot kills do not count. |
| `skill-point-catacrom-four-holey-warriors` | Dual Vipers, 10 zombies. |
| `weapon-holoshield-launcher` | Vendor 20,000 from ch 46. |
| `omega-mod-napalm` | Vendor 15,000 from ch 46. |
| `ra-rise-up` | Rise Up!: story main. |
| `ra-blazing-a-trail` | Blazing a Trail: first Catacrom side. |
| `ra-bigger-and-deadlier-than-ever` | Bigger and Deadlier Than Ever: all 3 Catacrom sides. |
| `ra-that-lombax-is-terminating-with-extreme-prejudice` | That Lombax Is Terminating With Extreme Prejudice!: same run as All Scattered. |
| `ra-i-ve-seen-war` | I've Seen War...: same run as Nap Time. |
| `ra-let-s-get-some-real-enemies-in-here` | Let's Get Some Real Enemies in Here: same run as Unstoppable. |

### S03 — Sarathos (needs 5,000 Dread Points)

Arrival (53): Hunter Mine Launcher 35,000 and Shock 30,000. King of the Leviathans gives the Cable Launcher. Search and Destroy (57) is a flagged, uncounted row that neither walkthrough lists: treat as cut (verify it is absent from the menu).
S001 says the Holoshield and a mine weapon are bought at Alien Soil and Fusion with Shock after the planet; data puts Holoshield at 46, Hunter Mine and Shock at 53, Fusion at 60. **Settled: data.**
Deferred to S10 (weapon or mod arrives later): Long Shot (Fusion), Mix and Match (5 mods), Beat Em Up (Flail), No Fly Zone (Arbiter).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 53 | Alien Soil | main | 1,500 |  |  |
| 54 | Sarathos Sprint | main | 2,000 |  |  |
| 55 | Where the Leviathans Roam | main | 2,500 |  |  |
| 56 | King of the Leviathans | main | 3,000 |  | medal, Cable Launcher |
| 57 | Search and Destroy | side, not counted | 1,000 | 2,000 | cut? |
| 58 | Check Me Out | side | 1,000 | 2,000 |  |
| 59 | Swamp Fever | side | 2,500 | 5,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-sarathos-shocking` | Shock mod, 25 kills in 45 s; Alien Soil. |
| `skill-point-sarathos-mystic-warrior` | Any challenge without damage; Alien Soil. |
| `skill-point-sarathos-the-big-bang` | 4 DZ Strikers in one shot; Where the Leviathans Roam; luck-dependent (S003 L436-447). |
| `skill-point-sarathos-thatll-fix-em` | Wrench, 15 kills in a row; Alien Soil. |
| `skill-point-sarathos-camera-shy` | 15 hovering cameras; Where the Leviathans Roam (16 exist). |
| `skill-point-sarathos-no-peas-allowed` | Any challenge without the Dual Vipers; Check Me Out (Puma). |
| `skill-point-sarathos-death-from-above` | Swamp Fever: 2 Leviathans in one mortar volley. |
| `skill-point-sarathos-denied` | Any challenge without B6 or Magma Cannon; Check Me Out. |
| `skill-point-sarathos-dont-come-back` | B6, 5 Leviathans on foot. |
| `skill-point-sarathos-time-to-kill` | King of the Leviathans under 2:00. |
| `skill-point-sarathos-gone-in-30-seconds` | Puma, run over 10 in 30 s; Where the Leviathans Roam. |
| `weapon-hunter-mine-launcher` | Vendor 35,000 from ch 53. |
| `omega-mod-shock` | Vendor 30,000 from ch 53. |
| `ra-king-of-the-leviathans` | King of The Leviathans: story main. |
| `ra-muy-bueno` | Muy Bueno!: first Sarathos side. |
| `ra-we-are-loving-this-carnage-folks` | We Are Loving This Carnage, Folks!: both counted Sarathos sides. |
| `ra-this-is-what-they-mean-by-gratuitous-violence` | This Is What They Mean by Gratuitous Violence: same as The Big Bang. |
| `ra-have-we-got-a-show-for-you` | Have We Got a Show for You!: same run as Time To Kill. |

### S04 — Kronos (needs 10,000 Dread Points)

Arrival (60): Fusion Rifle 50,000 and Freeze 60,000 (S001 has Freeze appear at Introducing Shellshock; **settled: data**). Showdown with Shellshock gives the Charge Boots and opens the Avenger Tournament.
Shellshock is fought three times (61, 64, 66).
Deferred to S10: Big Changes (Morph), Jet Assist (Arbiter), Who Am I? (Brainwash), Don't Flail Me Now (Flail).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 60 | Infiltrate the Cathedral | main | 1,500 |  |  |
| 61 | Introducing Shellshock | main | 2,000 |  | boss |
| 62 | Enemies are Such a Grind | main | 2,500 |  |  |
| 63 | Infiltrate the Cathedral, Part 2 | main | 3,000 |  |  |
| 64 | Shellshock Returns! | main | 2,000 |  | boss |
| 65 | Fight to the Cathedral | main | 3,500 |  |  |
| 66 | Showdown with Shellshock | main | 6,000 |  | boss, medal, Charge Boots |
| 68 | Night Flight | side | 1,500 | 4,000 |  |
| 69 | Inverted Action | side | 2,500 | 6,000 |  |
| 70 | Dark City Arenas | side | 1,000 | 2,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-kronos-cow-patties` | Hunter Mine Launcher, 20 in a row; Infiltrate the Cathedral. |
| `skill-point-kronos-raining-shells` | Introducing Shellshock with the Dual Vipers only. |
| `skill-point-kronos-slip-and-slide` | Enemies are Such a Grind under 3:00. |
| `skill-point-kronos-punishment` | 250 damage with the Dual Vipers in one challenge. |
| `skill-point-kronos-too-nimble` | 20 kills without a hit. |
| `skill-point-kronos-cant-hit-me` | Shellshock Returns: beat him without damage. |
| `skill-point-kronos-lucky-shot` | Fusion Rifle (Shock helps), 3 DZ Strikers in one shot. |
| `skill-point-kronos-dizzy` | Showdown with Shellshock: turn 3 bolt cranks yourself. |
| `skill-point-kronos-flying-high` | Night Flight: 7 kills in one Hovership missile volley. |
| `skill-point-kronos-now-its-personal` | Wrench kill on an Executioner; a later wrench tier helps (fallback S10). |
| `skill-point-kronos-just-passing-through` | Any challenge without damage. |
| `weapon-fusion-rifle` | Vendor 50,000 from ch 60. |
| `omega-mod-freeze` | Vendor 60,000 from ch 60. |
| `ra-showdown-with-shellshock` | Showdown With Shellshock: story main. |
| `ra-straight-to-the-action` | Straight to the Action!: first Kronos side. |
| `ra-seems-we-ve-underestimated-our-lombax-friend` | Seems We've Underestimated Our Lombax Friend: all 3 Kronos sides. |
| `ra-initiate-annihilation-program` | Initiate Annihilation Program!: same run as Can't Hit Me. |
| `ra-oh-man-even-i-felt-that-one` | Oh Man, Even I Felt That One!: same as Lucky Shot. |
| `ra-nice-shot-hairball` | Nice Shot, Hairball!: same as Flying High. |
| `ra-it-s-time-for-death-from-above` | It's Time for Death From Above: Night Flight in 40 s or less (RA only). |

### S05 — Avenger Tournament (Battledome)

Grant slot 3: Arbiter 60,000; Al: Bogo 20,000, Go-Comet A 25,000; wrench tier 1 (Multicore 16,000). Matches S002 B793-833.
Order from prerequisites: Manic Speed Demon, The Tower of Power, Climb the Tower of Power (Avenger rank and armour); the two sides open after Climb.
Climb opens Shaar and Orxon (S001 L977); both need 25,000 Dread Points.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 14 | Manic Speed Demon | main | 5,000 |  |  |
| 10 | The Tower of Power | main | 6,000 |  |  |
| 16 | Climb the Tower of Power | main | 7,000 |  | rank 1, Avenger armour |
| 13 | Perfect Chrome Finish | side | 2,000 | 6,000 |  |
| 15 | Close and Personal | side | 5,000 | 10,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-dreadzone-station-speedy` | Manic Speed Demon under 60 s. |
| `skill-point-dreadzone-station-five-in-one` | 5 Swarmers in one shot: Shock or an explosive mod; Grist for the Mill replay. |
| `skill-point-dreadzone-station-two-in-one` | Fusion Rifle (Shock helps), 2 kills in one shot. |
| `weapon-the-arbiter` | Vendor 60,000 from slot 3. |
| `wrench-multicore` | Vendor 16,000. |
| `bot-weapon-bogo` | Al 20,000. |
| `bot-upgrade-go-comet-a` | Al 25,000. |
| `ra-we-now-have-a-new-avenger` | We Now Have a New Avenger!: win Climb the Tower of Power. |
| `ra-versa-wrench-multicore` | Versa-Wrench Multicore: buy Multicore. |
| `ra-go-comet-a` | Go-Comet A: buy Go-Comet A. |

### S06 — Shaar (needs 25,000 Dread Points)

Arrival (71): Scorpion Flail 75,000 and Mini-Bomb 75,000. As the Wrench Turns gives a medal (blue per both walkthroughs).
Drunk For Joy trap: let the first Dropship finish its rocket attack before destroying it, or some Laser Backs never spawn (S003 L637-643).
The Shaar rows' challenge field points at 61 and 65, which are not Shaar challenges; S003 places them on Landstalker Stalkin' and Whack-A-Swarmer, matching their text.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 71 | Return to the Deathbowl | main | 6,000 |  |  |
| 72 | Landstalker Stalkin' | main | 7,000 |  |  |
| 73 | As the Wrench Turns | main | 8,000 |  | medal |
| 74 | Assault on the Frozen Tundra | side | 7,000 | 18,000 |  |
| 75 | Shoot to Kill | side | 1,500 | 6,000 |  |
| 76 | Whack-A-Swarmer | side | 1,000 | 4,000 |  |
| 77 | Robots in a Barrel | side | 2,000 | 8,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-shaar-drunk-for-joy` | 5 Laser Backs; Landstalker Stalkin' on foot (see trap). |
| `skill-point-shaar-catch-me-if-you-can` | Any challenge without damage; Return to the Deathbowl. |
| `skill-point-shaar-hot-stuff` | Napalm, 40 kills in a row; As the Wrench Turns. |
| `skill-point-shaar-thats-gotta-hurt` | Landstalker Stalkin': wrench a Landstalker (bots EMP it). |
| `skill-point-shaar-the-smashing-machine` | Flail, 30 in a row; As the Wrench Turns. |
| `skill-point-shaar-boom-stick` | Magma Cannon, 15 in a row; Whack-A-Swarmer. |
| `skill-point-shaar-all-balls` | 30 kills without a hit; not Shoot to Kill. |
| `skill-point-shaar-the-run-away` | Landstalker Stalkin' without damage to your Landstalker. |
| `skill-point-shaar-far-far-away` | Fusion Rifle kill on a Landstalker. |
| `skill-point-shaar-tea-cups` | Fusion Rifle, 5 Executioners; Landstalker Stalkin' on foot. |
| `skill-point-shaar-shocking` | Shock, 10 DZ Berserkers; As the Wrench Turns. |
| `skill-point-shaar-look-out-below` | Whack-A-Swarmer under 90 s. |
| `skill-point-shaar-blow-ships-up` | Arbiter, 4 Dropships before they leave. |
| `skill-point-shaar-locked-and-loaded` | Magma Cannon only; Return to the Deathbowl. |
| `skill-point-shaar-lights-out` | Bots EMP 5 turrets; Landstalker Stalkin'. |
| `weapon-scorpion-flail` | Vendor 75,000 from ch 71. |
| `omega-mod-mini-bomb` | Vendor 75,000 from ch 71. |
| `ra-as-the-wrench-turns` | As the Wrench Turns: story main. |
| `ra-ready-for-some-more-carnage` | Ready for Some More Carnage!: first Shaar side. |
| `ra-our-contestant-is-really-kicking-some-proverbial-butt` | Our Contestant Is Really Kicking Some Proverbial Butt: all 4 Shaar sides. |
| `ra-death-mechanic` | Death Mechanic: same as That's Gotta Hurt. |
| `ra-for-a-little-guy-this-lombax-can-really-put-the-smack-down` | For a Little Guy This Lombax Can Really Put the Smack Down!: same as Tea Cups. |
| `ra-and-now-for-my-finishing-move` | And Now, for My Finishing Move!: same as Far Far Away. |
| `ra-what-he-survived-he-must-have-cheated` | What, He Survived? He Must Have Cheated!: As the Wrench Turns without firing a shot (RA only): wrench and bots. |
| `ra-shaar-ace` | Shaar Ace: last Shaar skill point. |

### S07 — Orxon (needs 25,000 Dread Points)

Arrival (85): Morph 100,000. Chains of Villainy gives a medal (blue per both walkthroughs) and opens the Crusader Tournament. Raritanium Race (91) is a flagged placeholder (111 bolts) absent from both walkthroughs.
Light Speed: S003 L855-862 describes progress surviving a Landstalker-death restart. That relies on the game restarting the vehicle with progress kept; it is an intended restart, but if it looks like a bug when played, do it the straight way.
Don't Be A Wimp needs Exterminator: moved to C07, which closes Orxon Ace.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 85 | Labyrinth of Death | main | 4,000 |  |  |
| 86 | Node Overload | main | 5,000 |  |  |
| 87 | Refinery Ambush | main | 6,000 |  |  |
| 88 | Chains of Villainy | main | 7,000 |  | medal |
| 89 | Swarming the Gauntlet | side | 2,000 | 6,000 |  |
| 90 | Scoring with the Blarg | side | 3,000 | 10,000 |  |
| 91 | Raritanium Race | side, not counted | 111 | 111 | placeholder |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-orxon-hard-to-hit` | 30 kills without a hit; Swarming the Gauntlet. |
| `skill-point-orxon-the-frying-pan` | Labyrinth of Death: Napalm, 10 DZ Berserkers. |
| `skill-point-orxon-running-in-circles` | Node Overload: capture all six bolt cranks yourself. |
| `skill-point-orxon-the-electrical-socket` | Shock, 10 DZ Berserkers; Refinery Ambush. |
| `skill-point-orxon-snooker` | B6, 10 Blade Balls; Swarming the Gauntlet. |
| `skill-point-orxon-counter-sniper` | Fusion Rifle, 5 Executioners; Node Overload. |
| `skill-point-orxon-batter-up` | Wrench, 15 Blade Balls; Swarming the Gauntlet. |
| `skill-point-orxon-toughen-up` | No health crates; Refinery Ambush. |
| `skill-point-orxon-iron-skin` | No damage; Refinery Ambush (same run as Toughen Up). |
| `skill-point-orxon-light-them-up` | Shock, 10 Executioners; Node Overload. |
| `skill-point-orxon-light-speed` | Chains of Villainy under 1:30. |
| `skill-point-orxon-special-delivery` | 5 Dropships; Labyrinth of Death. |
| `skill-point-orxon-half-and-half` | 10 DZ Berserkers with two weapons in 45 s. |
| `skill-point-orxon-chilly-proposition` | Magma Cannon with Freeze only; Refinery Ambush. |
| `omega-mod-morph` | Vendor 100,000 from ch 85. |
| `ra-chains-of-villainy` | Chains of Villainy: story main. |
| `ra-that-little-lombax-never-ceases-to-amaze-me` | That Little Lombax Never Ceases to Amaze Me!: first Orxon side. |
| `ra-hold-on-to-your-seats-folks` | Hold On to Your Seats, Folks!: both counted Orxon sides. |
| `ra-totally-blown-away` | Totally Blown Away: same as Special Delivery. |
| `ra-is-it-cold-in-here-or-is-it-just-me` | Is It Cold in Here or Is It Just Me?: same run as Chilly Proposition. |
| `ra-let-s-crank-it` | Let's Crank It!: same run as Running in Circles. |

### S08 — Crusader Tournament (Battledome)

Grant slot 4: Mini-Turret Launcher 100,000; Al: Range Warrior 30,000, Go-Comet X 50,000; wrench tier 2 (Striker 24,000). S002 B1047-1090 agrees.
Order: Static Deathtrap, Marathon, Reactor Battle (Crusader rank); sides open after Reactor. Reactor opens Valix and Torval (75,000 Dread Points each).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 18 | Static Deathtrap | main | 6,000 |  |  |
| 19 | Marathon | main | 7,500 |  |  |
| 24 | Reactor Battle | main | 10,000 |  | boss, rank 2, Crusader armour |
| 17 | Zombie Attack | side | 5,000 | 12,000 |  |
| 20 | Heavy Metal | side | 2,000 | 16,000 |  |
| 21 | Endzone | side | 5,000 | 10,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-dreadzone-station-reactionary` | Reactor Battle: beat Reactor in 30 s (mini-turret pack plus best weapon). |
| `skill-point-dreadzone-station-dead-again` | Zombie Attack: 50 Robot Zombies. |
| `skill-point-dreadzone-station-the-bomb` | 15 barrels; Zombie Attack. |
| `weapon-mini-turret-launcher` | Vendor 100,000 from slot 4. |
| `wrench-striker` | Vendor 24,000. |
| `bot-weapon-range-warrior` | Al 30,000. |
| `bot-upgrade-go-comet-x` | Al 50,000. |
| `ra-please-welcome-our-new-crusader` | Please Welcome Our New Crusader!: win Reactor Battle. |
| `ra-time-for-some-real-action` | Time for Some Real Action: 6th DreadZone side win (here, with Zombie Attack, Heavy Metal or Endzone). |
| `ra-high-speed-hero` | High-Speed Hero: any challenge within 30 s: the Reactionary run qualifies if the clock stops at the kill (verify; fallback any short CM run with Megas). |
| `ra-the-swapper` | The Swapper: Endzone without holding one gun more than 5 s. |
| `ra-weapon-roulette` | Weapon Roulette: Heavy Metal without equipping any weapon twice: 9 weapons plus wrench by now (verify that is enough; fallback C17 with Harbinger and Megas). |

### S09 — The Valix Belt (needs 75,000 Dread Points)

Arrival (78): Brainwash 150,000. Let the Light Shine Through gives the Gravity Boots and a medal (gold per both walkthroughs). Fire in the Sky (84) is a flagged placeholder.
S002 notes In A Row registered only with the Omega mod removed (B390): fit no Omega mod on the Fusion Rifle for it.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 78 | Lost and Found | main | 7,000 |  |  |
| 79 | Space Ace | main | 8,000 |  |  |
| 80 | Power Up! | main | 9,000 |  |  |
| 81 | Let the Light Shine Through | main | 10,000 |  | medal, Gravity Boots |
| 82 | Time Extension! | side | 3,000 | 12,000 |  |
| 83 | Your Land is my Land | side | 5,000 | 16,000 |  |
| 84 | Fire in the Sky | side, not counted | 111 | 111 | placeholder |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-valix-belt-the-disease` | Brainwash, keep 5 enemies brainwashed at once; Magma or Mini-Turrets. |
| `skill-point-valix-belt-medieval-power` | Flail, 50 kills. |
| `skill-point-valix-belt-touchy-feely` | Wrench, 3 Range Strikers; Lost and Found start. |
| `skill-point-valix-belt-invulnerable` | No damage; Power Up! |
| `skill-point-valix-belt-fuselage` | Fusion Rifle, 5 Dropships; Lost and Found. |
| `skill-point-valix-belt-schooled` | Hovership, 30 Pincer Rays; Space Ace. |
| `skill-point-valix-belt-healthy` | No health crates. |
| `skill-point-valix-belt-mix-and-match` | 9 kills with three mods in 30 s. |
| `skill-point-valix-belt-turret-syndrome` | Mini-Turret Launcher, 20 kills. |
| `skill-point-valix-belt-chill-out` | Freeze, 20 in a row (Flail with Freeze). |
| `skill-point-valix-belt-a-bakers-dozen` | 13 Cycloids with one weapon; Let the Light Shine Through, final building. |
| `skill-point-valix-belt-ring-my-bell` | Time Extension! with 30 s or more left. |
| `skill-point-valix-belt-the-big-bang` | Arbiter (Mini-Bomb helps), 5 kills in one shot. |
| `skill-point-valix-belt-in-a-row` | Fusion Rifle, 2 kills in one shot, no Omega mod fitted (S002). |
| `skill-point-valix-belt-bombs-away` | Mini-Bomb, 20 kills. |
| `omega-mod-brainwash` | Vendor 150,000 from ch 78. |
| `ra-let-the-light-shine-through` | Let the Light Shine Through: story main. |
| `ra-tough-cookie` | Tough Cookie: first Valix side. |
| `ra-we-adapt-and-survive` | We Adapt and Survive!: both counted Valix sides. |
| `ra-oh-they-really-did-some-damage` | Oh, They Really Did Some Damage: same as Turret Syndrome. |
| `ra-cult-following` | Cult Following: same as The Disease. |
| `ra-your-skill-is-improving` | Your Skill Is Improving: same as Schooled. |
| `ra-the-valix-belt-ace` | The Valix Belt Ace: last Valix skill point. |

### S10 — Return to Sarathos and Kronos (deferred skill points)

Every weapon and mod these need is now owned (Fusion, Arbiter, Flail, five or more Omega mods, Morph, Brainwash). Replays pay reduced bolts (half, quarter, then nothing).

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-sarathos-long-shot` | Fusion Rifle, 10 kills in 60 s; Alien Soil. |
| `skill-point-sarathos-mix-and-match` | 10 kills using five different Omega mods; Alien Soil. |
| `skill-point-sarathos-beat-em-up` | Flail, 15 kills in 30 s; Alien Soil. |
| `skill-point-sarathos-no-fly-zone` | Arbiter, 4 Dropships; Sarathos Sprint (the 4th is behind a force field). |
| `skill-point-kronos-big-changes` | Morph 40 enemies; Infiltrate the Cathedral (Vipers or Mini-Turrets with Morph). RA players report Morph can break enemy spawns: restart if a wave stalls. |
| `skill-point-kronos-jet-assist` | Arbiter, 25 kills in 40 s; Infiltrate the Cathedral. |
| `skill-point-kronos-who-am-i` | Brainwash, 3 at once; Infiltrate the Cathedral. |
| `skill-point-kronos-dont-flail-me-now` | Flail, 25 in a row; Infiltrate the Cathedral. |
| `ra-bring-it` | Bring it!: same run as Long Shot. |
| `ra-sarathos-ace` | Sarathos Ace: last Sarathos skill point. |
| `ra-kronos-ace` | Kronos Ace: last Kronos skill point. |

### S11 — Planet Torval (needs 75,000 Dread Points)

No arrival vendor grant in the story (CM: Harbinger flag). Blast of Fresh Air gives a medal (gold) and opens the Vindicator Tournament.
Hard Luck needs Exterminator: moved to C10, which closes Torval Ace.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 92 | Hoverbike or Bust | main | 7,000 |  |  |
| 93 | Seek and Destroy | main | 8,000 |  |  |
| 94 | The Turn On | main | 9,000 |  |  |
| 95 | Blast of Fresh Air | main | 10,000 |  | medal |
| 96 | Turret Trouble | side | 6,000 | 20,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-torval-frenzied` | Morph 5 Laser Backs; The Turn On. |
| `skill-point-torval-bits-and-pieces` | B6, 20 DZ Strikers; The Turn On. |
| `skill-point-torval-hard-to-hit` | Seek and Destroy within 2:45. |
| `skill-point-torval-unfair-game` | 15 kills with three mods in 40 s. |
| `skill-point-torval-mined-out` | Hunter Mine Launcher, 30 kills. |
| `skill-point-torval-no-help` | No health crates; Seek and Destroy. |
| `skill-point-torval-dead-on` | Napalm, 10 Robot Zombies. |
| `skill-point-torval-not-a-scratch` | No damage; Seek and Destroy. |
| `skill-point-torval-in-the-open` | 10 barrels; Seek and Destroy (Hoverbike gun). |
| `skill-point-torval-muniez` | 3 Jackpot crates, counted across replays; The Turn On. |
| `skill-point-torval-stripped` | No Omega mods; Seek and Destroy. |
| `skill-point-torval-im-melting` | Acid, 25 kills. |
| `skill-point-torval-far-away-from-it-all` | Fusion Rifle, 10 Executioners; The Turn On (11 exist, S001 L1440-1454). |
| `skill-point-torval-quick-fix` | Wrench, 5 Robot Zombies in 30 s. |
| `ra-blast-of-fresh-air` | Blast of Fresh Air: story main. |
| `ra-that-s-enough-fun-for-one-day` | That's Enough Fun for One Day: Turret Trouble. |
| `ra-is-that-even-safe` | Is That Even Safe?!: same run as Stripped. |
| `ra-zookeeper` | Zookeeper: same as Frenzied. |
| `ra-those-guys-are-toast` | Those Guys Are Toast: same as Dead On. |

### S12 — Vindicator Tournament (Battledome)

Grant slot 5: Harbinger 2,000,000, Time Bomb 250,000; Al: Beta Ravager 100,000, Go-Comet XR 75,000; wrench tier 3 (Fission Lance 32,000). S002 B1306-1361 agrees and advises leaving the Harbinger for Challenge Mode.
Order: Murphy's Law, Air Drop, Eviscerator Battle (Vindicator rank); sides after. Eviscerator opens Stygia and Maraxus (125,000 Dread Points).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 22 | Murphy's Law | main | 8,000 |  |  |
| 26 | Air Drop | main | 10,000 |  |  |
| 39 | Eviscerator Battle | main | 15,000 |  | boss, rank 3, Vindicator armour |
| 23 | Higher Ground | side | 5,000 | 20,000 |  |
| 25 | The Corkscrew | side | 7,000 | 25,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-dreadzone-station-eviscerator-raider` | Eviscerator Battle with the Flail only. |
| `omega-mod-time-bomb` | Vendor 250,000 (needed for Modified on Maraxus). |
| `wrench-fission-lance` | Vendor 32,000. |
| `bot-weapon-beta-ravager` | Al 100,000. |
| `bot-upgrade-go-comet-xr` | Al 75,000. |
| `ra-make-way-for-our-new-vindicator` | Make Way for Our New Vindicator!: win Eviscerator Battle. |
| `ra-nobody-saw-that-one-coming` | Nobody Saw That One Coming: same run as Eviscerator Raider. |
| `ra-i-always-dreamed-of-being-a-combat-bot` | I Always Dreamed Of Being a Combat Bot: own all four bot weapons. |

### S13 — Stygia (Tempus Control Station, needs 125,000 Dread Points)

Four main challenges and no counted sides; Shield Survival gives a medal (black). Rows 101-103 (Land Stalking, Hovership Acrobatics, Hovership Carnage) are flagged and appear in neither walkthrough: treat as cut (verify). Land Stalking carries 32,000 Dread Points in data, but nothing reaches it.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 97 | Junking the Jammers | main | 9,000 |  |  |
| 98 | Energy Collector | main | 10,000 |  |  |
| 99 | Shields Up! | main | 11,000 |  |  |
| 100 | Shield Survival | main | 12,000 |  | medal |
| 101 | Land Stalking | side, not counted | 8,000 | 32,000 | cut? |
| 102 | Hovership Acrobatics | side, not counted | 111 | 111 | placeholder |
| 103 | Hovership Carnage | side, not counted | 111 | 111 | placeholder |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-stygia-skilled-warrior` | 20 kills in 40 s. |
| `skill-point-stygia-clean-sweep` | Magma Cannon, 20 in a row. |
| `skill-point-stygia-shocking-conclusions` | Shock, 15 in a row. |
| `skill-point-stygia-all-mixed-up` | Brainwash, 5 at once; Shield Survival. |
| `skill-point-stygia-electrical-storm` | Shock, 10 Cycloids; Energy Collector. |
| `skill-point-stygia-well-protected` | Holoshield blocks 10 attacks. |
| `skill-point-stygia-low-blow` | Wrench, 5 Executioners. |
| `skill-point-stygia-dont-come-back` | Any challenge without dying; Shields Up! (Hovership). |
| `skill-point-stygia-drop-dead` | 5 Dropships; Junking the Jammers. |
| `skill-point-stygia-strange-changes` | Morph 20. |
| `skill-point-stygia-payback` | Fusion Rifle, 10 kills in 60 s. |
| `skill-point-stygia-super-hero` | No damage; Shields Up! |
| `skill-point-stygia-ravaged` | 40 kills with six different mods; Energy Collector. |
| `skill-point-stygia-bash-em` | Flail, 25 kills in 45 s. |
| `skill-point-stygia-hot-seat` | Napalm ignites 3 Executioners. |
| `ra-shield-survival` | Shield Survival: story main. |
| `ra-bingo-bango-the-shields-are-up` | Bingo Bango the Shields Are Up!: same as Well Protected. |
| `ra-wow-i-wouldn-t-wanna-be-the-cleaning-crew-tonight` | Wow! I Wouldn't Wanna Be the Cleaning Crew Tonight!: same as Hot Seat. |
| `ra-this-guy-is-a-walking-highlight-reel` | This Guy Is a Walking Highlight Reel!: same as Skilled Warrior. |
| `ra-stygia-ace` | Stygia Ace: last Stygia skill point. |

### S14 — Maraxus (prison, needs 125,000 Dread Points)

Jail Break and Showdown in Delta Block recover the two bots one at a time (S001 L1631, L1669). Delta Block gives a medal (black). Project Desert Swarm (108) is flagged and in neither walkthrough.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 104 | Jail Break | main | 8,000 |  |  |
| 105 | Total Control | main | 9,000 |  |  |
| 106 | Leave No Man Behind | main | 10,000 |  |  |
| 107 | Showdown in Delta Block | main | 12,000 |  | medal |
| 108 | Project Desert Swarm | side, not counted | 6,000 | 16,000 | cut? |
| 109 | Speed Trap | side | 10,000 | 32,000 |  |
| 110 | Spider on a Wire | side | 8,000 | 24,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-maraxus-kill-em-all` | 35 kills without a hit; Leave No Man Behind. |
| `skill-point-maraxus-frenzy` | 15 Swarmers in 30 s; Showdown in Delta Block. |
| `skill-point-maraxus-watch-your-step` | Hunter Mine Launcher, 5 in a row. |
| `skill-point-maraxus-true-shot` | Above 75% accuracy. |
| `skill-point-maraxus-aa-assault` | 3 Reapers in a row without damage; Jail Break. |
| `skill-point-maraxus-speed-bumps` | Total Control: run over 10 with the Puma. |
| `skill-point-maraxus-rapid-fire` | 30 kills in 30 s; Leave No Man Behind, near the end. |
| `skill-point-maraxus-modified` | 30 kills using all 8 mods (needs Time Bomb); Leave No Man Behind. |
| `skill-point-maraxus-chill-out` | Freeze 10 in a row. |
| `skill-point-maraxus-heatwave` | Napalm, 5 in a row. |
| `skill-point-maraxus-heavy-metal` | Total Control: Mini-Bomb, 5 Executioners. |
| `skill-point-maraxus-dead-last` | 5 Reapers in a row; Jail Break start. |
| `skill-point-maraxus-pocket-rocket` | Arbiter, 15 in a row. |
| `skill-point-maraxus-fatal-frenzy` | Wrench, 10 Swarmers in 20 s; Showdown in Delta Block. |
| `skill-point-maraxus-time-will-tell` | Speed Trap with more than 10 s left. |
| `ra-showdown-in-delta-block` | Showdown in Delta Block: story main. |
| `ra-we-just-might-have-a-competitor` | We Just Might Have a Competitor!: first Maraxus side. |
| `ra-spectacular-success` | Spectacular Success: both counted Maraxus sides. |
| `ra-a-grueling-test-of-reflexes-and-nerve` | A Grueling Test of Reflexes and Nerve!: same run as True Shot. |
| `ra-holy-mackerel` | Holy Mackerel!: same run as Time Will Tell. |
| `ra-blast-everything-in-sight` | Blast Everything in Sight!: same as Watch Your Step. |
| `ra-maraxus-ace` | Maraxus Ace: last Maraxus skill point. |

### S15 — Liberator Tournament (Battledome)

Grant slot 6: wrench tier 4 (Obsidian Blade 40,000); Al: Hyper-Tron 100,000 (S002 B1565-1576 also lists The Assassin paint 20,000 and Cyclone head 10,000).
Order: Swarmer Surprise, Accelerator, Ace Hardlight Battle (Liberator rank); sides after.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 29 | Swarmer Surprise | main | 10,000 |  |  |
| 35 | Accelerator | main | 14,000 |  |  |
| 40 | Ace Hardlight Battle | main | 20,000 |  | boss, rank 4, Liberator armour |
| 27 | Dynamite Baseball | side | 4,000 | 20,000 |  |
| 37 | Less is More | side | 12,000 | 50,000 |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-dreadzone-station-ace-in-the-hole` | Ace Hardlight Battle without damage. |
| `wrench-obsidian-blade` | Vendor 40,000. |
| `bot-upgrade-hyper-tron` | Al 100,000. |
| `ra-watch-out-for-the-new-liberator` | Watch Out for the New Liberator!: win Ace Hardlight Battle. |
| `ra-stay-down-ace` | Stay Down, Ace: same run as Ace In The Hole. |
| `ra-let-s-hear-it-for-ratchet-and-team-darkstar` | Let's Hear It for Ratchet and Team Darkstar!: 11th DreadZone side win (Less is More or Dynamite Baseball). |
| `ra-dreadzone-station-ace` | DreadZone Station Ace: last DreadZone skill point. |
| `ra-obsidian-blade` | Obsidian Blade: buy Obsidian Blade. |
| `ra-hyper-tron` | Hyper-Tron: buy Hyper-Tron. |

### S16 — Ghost Station (needs 250,000 Dread Points)

Needs 250,000 Dread Points: first wins of every counted side up to Maraxus total 284,000, so most sides are effectively required (see §D and rates.md). The Grinding Chase re-grants wrench cap 3 (no effect by now). Escape is the last challenge before the interior. Four main challenges, no sides.

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 111 | The Grinding Chase | main | 10,000 |  |  |
| 112 | Running the Gauntlet | main | 12,000 |  |  |
| 113 | Prison Break | main | 14,000 |  |  |
| 114 | Escape | main | 16,000 |  |  |

| Coverage id | Method and prerequisites |
|---|---|
| `skill-point-ghost-station-mine-forever` | Hunter Mine Launcher, 3 Ghost Executioners in one run; not Escape. |
| `skill-point-ghost-station-meltdown` | Acid, 10 Ghost DZ Strikers in one run. |
| `skill-point-ghost-station-friendly-fire` | Bots get 10 kills in one run. |
| `skill-point-ghost-station-no-landing` | 10 Dropships (13 exist); Running the Gauntlet. |
| `skill-point-ghost-station-death-is-near` | 15 kills with five mods in 60 s. |
| `skill-point-ghost-station-double-trouble` | Dual Vipers only; Prison Break. |
| `skill-point-ghost-station-warming-up` | Napalm, 10 Ghost DZ Strikers. |
| `skill-point-ghost-station-sharpshooter` | Fusion Rifle, 20 kills in one run. |
| `skill-point-ghost-station-the-great-escape` | No damage; Prison Break. |
| `skill-point-ghost-station-too-hot-to-handle` | Napalm, 25 in a row. |
| `skill-point-ghost-station-fodder-follies` | 15 Ghost DZ Strikers in a row with one weapon; Running the Gauntlet. |
| `skill-point-ghost-station-no-medic-here` | No health crates; Escape. |
| `skill-point-ghost-station-skill-kill` | Fusion Rifle (Shock helps), 3 in one shot; Prison Break. |
| `skill-point-ghost-station-show-me-the-money` | 5 bolt (Jackpot) crates, counted across replays; Running the Gauntlet. |
| `skill-point-ghost-station-put-em-on-ice` | Freeze 15 in a row. |
| `ra-escape` | Escape: story main. |
| `ra-impervious-to-pain` | Impervious to Pain: same run as No Medic Here. |
| `ra-double-the-fun` | Double the Fun: same run as Double Trouble. |
| `ra-you-got-a-prize-time-to-collect` | You Got a Prize, Time to Collect!: same as Show me the Money (one run; S003 says the skill point counts across replays, RA says in one challenge). |
| `ra-ghost-station-ace` | Ghost Station Ace: last Ghost Station skill point. |

### S17 — Story wrap-up before the Control Level

S002 B1670-1684 calls the Control Level a one-way trip and lists preparation: all bot upgrades and weapons, a V10 weapon or more, the last story wrench, Freeze and Shock. Save to a separate slot first.
Dread Points: first wins give exactly 354,000 (data T4). The Ace Hardlight card needs more than 399,999, and the card checker reads the running total. Second wins pay half: Less is More (+25,000), Speed Trap (+16,000), Spider on a Wire (+12,000) give 407,000. Whether Dread Points and win counts carry into Challenge Mode is not decoded, so top up here (verify).
Alpha mod counts: the story vendor sells no alpha mods (data T2). RA unlock rates (61% own 10, 46% put 10 on one weapon, against 30% for the first Mega) say owners get them before Challenge Mode, most likely one per weapon level-up. Not decoded: verify at the first level-up, and if they do not come from level-ups, these three move to C17.

| Coverage id | Method and prerequisites |
|---|---|
| `ra-a-good-start` | A Good Start: own 10 Alpha mods (verify source). |
| `ra-the-ultimate-weapon` | The Ultimate Weapon: equip 10 Alpha mods on one weapon (verify). |
| `ra-stocking-up` | Stocking Up!: own 50 Alpha mods (verify). |

### S18 — DreadZone Station Interior: Gleeman Vox

Four main challenges in a row (116-119); Vox has two phases (S001 L1793, S002 B1730-1747). The 10 skill rows of this level (No Disassemble to Master The Problem) are not in any skill list and not in the 165 (data T6); not tracked.
After the credits the game offers Challenge Mode. Exterminator becomes selectable after this clear (S003 L107; the code flag was not traced).

| # | Challenge | Type | First-win bolts | Dread Points | Note |
|---|---|---|---|---|---|
| 116 | Destroy the East Generator | main | 20,000 |  |  |
| 117 | Destroy the West Generator | main | 30,000 |  |  |
| 118 | Destroy the Central Core | main | 50,000 |  |  |
| 119 | Defeat Gleeman Vox | main | 100,000 |  | final boss |

| Coverage id | Method and prerequisites |
|---|---|
| `ra-one-of-the-greatest-performances-in-the-history-of-dreadzone` | One of the Greatest Performances in the History of Dreadzone!: beat Vox. |

### C01 — Challenge Mode start: Battledome Marauder on Exterminator

Start Challenge Mode from the end-of-story prompt, pick Exterminator, keep weapons and bolts (text 559). Megas, alpha mods and every Omega mod are on sale; weapons level past V10.
Per-level factors (data T3): DreadZone Station enemies take 6.0× health and pay 6.0× challenge bolts, the hardest level in the game. Later planets fall to 2.0×.
CM grant ch 1 sets the Magma Cannon flag; the flags appear to open each Mega in turn (probable, verify): Vulcan here, Dual Raptors C02, B11 C03, Omni-shield C04, Stalker C05, Anti-Matter C06, Silencer C07, Leviathan C08, Quasar C09, SuperNova C10. A Mega also needs the weapon at V10.
Battledome challenges unlock tournament by tournament as in the story; each is listed in the CM stage that opens it.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-station-advanced-qualifier` | Win on Exterminator (CM pays 9,000 bolts per win) |
| `challenge-dreadzone-station-grist-for-the-mill` | Win on Exterminator (CM pays 6,000 bolts per win) |
| `challenge-dreadzone-station-the-big-sleep` | Win on Exterminator (CM pays 9,000 bolts per win) |
| `weapon-the-harbinger` | 2,000,000; first purchase in CM. |
| `mega-vulcan-cannon` | 1,750,000; Magma Cannon at V10. |
| `ra-up-your-arsenal` | Up Your Arsenal: own all weapons (Harbinger last). |
| `ra-here-comes-the-big-guns` | Here Comes the Big Guns!: first Mega. |
| `ra-it-is-an-acceptable-risk` | It Is an Acceptable Risk: first Exterminator challenge with no NanoLeech fitted on fired weapons. |
| `ra-parental-supervision-recommended` | Parental Supervision Recommended: a non-vehicle DreadZone challenge on Exterminator firing only Acid-mod weapons. |

### C02 — CM: Catacrom Four on Exterminator

Factor 5.3. The first CM arrival from a planet is when cards whose condition is already met are awarded (S003 L1705-1713).

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-catacrom-four-valley-of-heroes` | Win on Exterminator (CM pays 5,000 bolts per win) |
| `challenge-catacrom-four-on-the-prowl` | Win on Exterminator (CM pays 7,000 bolts per win) |
| `challenge-catacrom-four-all-aboard-the-landstalker` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `challenge-catacrom-four-rise-up` | Win on Exterminator (CM pays 13,000 bolts per win) |
| `challenge-catacrom-four-hoverbike-madness` | Win on Exterminator (CM pays 5,000 bolts per win) |
| `challenge-catacrom-four-destruction-derby` | Win on Exterminator (CM pays 7,000 bolts per win) |
| `challenge-catacrom-four-monuments-of-death` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `skill-point-catacrom-four-tough-as-nails` | Any Catacrom challenge on Exterminator (any win here). |
| `mega-dual-raptors` | 2,250,000. |
| `exterminator-card-shellshock` | All weapons plus all 8 Omega mods; awarded on this arrival. |
| `exterminator-card-ace-hardlight` | Dread Points above 399,999 (S17 top-up). |
| `exterminator-card-eviscerator` | Stored max health 101 or more: CM nanotech step 91 (story caps near 100, data T7). |
| `ra-catacrom-four-ace` | Catacrom Four Ace: with Tough As Nails. |
| `ra-under-my-spell` | Under My Spell: a non-vehicle Catacrom challenge firing only Brainwash weapons. |
| `ra-shellshock` | Shellshock: card. |
| `ra-ace-hardlight` | Ace Hardlight: card. |
| `ra-eviscerator` | Eviscerator: card. |
| `ra-maniac-contestant` | Maniac Contestant: 10th Exterminator win (here). |

### C03 — CM: Sarathos on Exterminator

Factor 5.2 health, 4.7 other stats and bolts.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-sarathos-alien-soil` | Win on Exterminator (CM pays 7,000 bolts per win) |
| `challenge-sarathos-sarathos-sprint` | Win on Exterminator (CM pays 9,000 bolts per win) |
| `challenge-sarathos-where-the-leviathans-roam` | Win on Exterminator (CM pays 11,000 bolts per win) |
| `challenge-sarathos-king-of-the-leviathans` | Win on Exterminator (CM pays 14,000 bolts per win) |
| `challenge-sarathos-check-me-out` | Win on Exterminator (CM pays 4,000 bolts per win) |
| `challenge-sarathos-swamp-fever` | Win on Exterminator (CM pays 11,000 bolts per win) |
| `mega-b11-vaporizer` | 2,500,000. |
| `ra-eight-gigavolts` | Eight Gigavolts: a non-vehicle Sarathos challenge firing only Shock weapons. |

### C04 — CM: Kronos on Exterminator

Factor 4.5 health, 4.0 other.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-kronos-infiltrate-the-cathedral` | Win on Exterminator (CM pays 6,000 bolts per win) |
| `challenge-kronos-introducing-shellshock` | Win on Exterminator (CM pays 8,000 bolts per win) |
| `challenge-kronos-enemies-are-such-a-grind` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `challenge-kronos-infiltrate-the-cathedral-part-2` | Win on Exterminator (CM pays 12,000 bolts per win) |
| `challenge-kronos-shellshock-returns` | Win on Exterminator (CM pays 8,000 bolts per win) |
| `challenge-kronos-fight-to-the-cathedral` | Win on Exterminator (CM pays 14,000 bolts per win) |
| `challenge-kronos-showdown-with-shellshock` | Win on Exterminator (CM pays 24,000 bolts per win) |
| `challenge-kronos-night-flight` | Win on Exterminator (CM pays 6,000 bolts per win) |
| `challenge-kronos-inverted-action` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `challenge-kronos-dark-city-arenas` | Win on Exterminator (CM pays 4,000 bolts per win) |
| `mega-omni-shield-launcher` | 750,000. |
| `ra-transmuted` | Transmuted: a non-vehicle Kronos challenge firing only Morph weapons (watch for stalled spawns). |
| `ra-the-butcher-of-bogon` | The "Butcher of Bogon": 25th Exterminator win (here). |

### C05 — CM: Avenger Tournament on Exterminator

CM slot 3 opens wrench tier 5 (V2 60,000) and the Dreadinator (150,000).

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-station-manic-speed-demon` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `challenge-dreadzone-station-the-tower-of-power` | Win on Exterminator (CM pays 36,000 bolts per win) |
| `challenge-dreadzone-station-climb-the-tower-of-power` | Win on Exterminator (CM pays 42,000 bolts per win) |
| `challenge-dreadzone-station-perfect-chrome-finish` | Win on Exterminator (CM pays 12,000 bolts per win) |
| `challenge-dreadzone-station-close-and-personal` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `mega-stalker-mine-launcher` | 1,250,000. |
| `wrench-obsidian-blade-v2` | Vendor 60,000. |
| `bot-upgrade-dreadinator` | Al 150,000. |

### C06 — CM: Shaar on Exterminator

Factor 3.4.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-shaar-return-to-the-deathbowl` | Win on Exterminator (CM pays 20,000 bolts per win) |
| `challenge-shaar-landstalker-stalkin` | Win on Exterminator (CM pays 23,000 bolts per win) |
| `challenge-shaar-as-the-wrench-turns` | Win on Exterminator (CM pays 27,000 bolts per win) |
| `challenge-shaar-assault-on-the-frozen-tundra` | Win on Exterminator (CM pays 23,000 bolts per win) |
| `challenge-shaar-shoot-to-kill` | Win on Exterminator (CM pays 5,000 bolts per win) |
| `challenge-shaar-whack-a-swarmer` | Win on Exterminator (CM pays 3,000 bolts per win) |
| `challenge-shaar-robots-in-a-barrel` | Win on Exterminator (CM pays 6,000 bolts per win) |
| `mega-anti-matter-rifle` | 1,500,000. |
| `ra-boom-boom-boom` | Boom Boom Boom: a non-vehicle Shaar challenge firing only Mini-Bomb weapons. |

### C07 — CM: Orxon on Exterminator

Factor 2.7.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-orxon-labyrinth-of-death` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `challenge-orxon-node-overload` | Win on Exterminator (CM pays 13,000 bolts per win) |
| `challenge-orxon-refinery-ambush` | Win on Exterminator (CM pays 16,000 bolts per win) |
| `challenge-orxon-chains-of-villainy` | Win on Exterminator (CM pays 18,000 bolts per win) |
| `challenge-orxon-swarming-the-gauntlet` | Win on Exterminator (CM pays 5,000 bolts per win) |
| `challenge-orxon-scoring-with-the-blarg` | Win on Exterminator (CM pays 8,000 bolts per win) |
| `skill-point-orxon-dont-be-a-wimp` | Any Orxon challenge on Exterminator. |
| `mega-silencer` | 2,750,000. |
| `ra-orxon-ace` | Orxon Ace: with Don't Be A Wimp. |
| `ra-feel-the-chill` | Feel the Chill: a non-vehicle Orxon challenge firing only Freeze weapons. |

### C08 — CM: Crusader Tournament on Exterminator, and the Endzone farm

Endzone (21) opens here. Both S002 (B417-430) and an RA player describe it as the Challenge Mode bolt and XP farm: Shock on wide-blast weapons, XP and Jackpot mods, keep the bolt multiplier unbroken (it resets on a hit). See rates.md.
CM slot 4 opens nothing new for the wrench.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-station-static-deathtrap` | Win on Exterminator (CM pays 36,000 bolts per win) |
| `challenge-dreadzone-station-marathon` | Win on Exterminator (CM pays 45,000 bolts per win) |
| `challenge-dreadzone-station-reactor-battle` | Win on Exterminator (CM pays 60,000 bolts per win) |
| `challenge-dreadzone-station-zombie-attack` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `challenge-dreadzone-station-heavy-metal` | Win on Exterminator (CM pays 12,000 bolts per win) |
| `challenge-dreadzone-station-endzone` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `mega-leviathan-flail` | 1,000,000. |
| `ra-trigger-fingers-don-t-fail-me-now` | Trigger Fingers Don't Fail Me Now!: bolt multiplier x20 (Endzone). |

### C09 — CM: The Valix Belt on Exterminator

Factor 3.4 (data has Valix after Shaar at the same factor).

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-valix-belt-lost-and-found` | Win on Exterminator (CM pays 23,000 bolts per win) |
| `challenge-valix-belt-space-ace` | Win on Exterminator (CM pays 27,000 bolts per win) |
| `challenge-valix-belt-power-up` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `challenge-valix-belt-let-the-light-shine-through` | Win on Exterminator (CM pays 34,000 bolts per win) |
| `challenge-valix-belt-time-extension` | Win on Exterminator (CM pays 10,000 bolts per win) |
| `challenge-valix-belt-your-land-is-my-land` | Win on Exterminator (CM pays 17,000 bolts per win) |
| `mega-quasar-turret-launcher` | 2,000,000. |
| `ra-tick-tock` | Tick Tock: a non-vehicle Valix challenge firing only Time Bomb weapons (Time Bomb fits only three weapons, RA comment). |

### C10 — CM: Planet Torval on Exterminator

Factor 2.7.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-torval-hoverbike-or-bust` | Win on Exterminator (CM pays 18,000 bolts per win) |
| `challenge-torval-seek-and-destroy` | Win on Exterminator (CM pays 21,000 bolts per win) |
| `challenge-torval-the-turn-on` | Win on Exterminator (CM pays 24,000 bolts per win) |
| `challenge-torval-blast-of-fresh-air` | Win on Exterminator (CM pays 27,000 bolts per win) |
| `challenge-torval-turret-trouble` | Win on Exterminator (CM pays 16,000 bolts per win) |
| `skill-point-torval-hard-luck` | Any Torval challenge on Exterminator. |
| `mega-supernova` | 3,000,000. |
| `ra-planet-torval-ace` | Planet Torval Ace: with Hard Luck. |
| `ra-the-action-is-hot` | The Action Is Hot: a non-vehicle Torval challenge firing only Napalm weapons. |

### C11 — CM: Vindicator Tournament on Exterminator

CM slot 5 opens wrench V3 (75,000) and DZ Ultra (200,000). The Vox card is awarded on the first planet arrival after the last skill point (Hard Luck, C10).

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-station-murphys-law` | Win on Exterminator (CM pays 48,000 bolts per win) |
| `challenge-dreadzone-station-air-drop` | Win on Exterminator (CM pays 60,000 bolts per win) |
| `challenge-dreadzone-station-eviscerator-battle` | Win on Exterminator (CM pays 90,000 bolts per win) |
| `challenge-dreadzone-station-higher-ground` | Win on Exterminator (CM pays 30,000 bolts per win) |
| `challenge-dreadzone-station-the-corkscrew` | Win on Exterminator (CM pays 42,000 bolts per win) |
| `wrench-obsidian-blade-v3` | Vendor 75,000. |
| `bot-upgrade-dz-ultra` | Al 200,000. |
| `exterminator-card-vox` | All 165 skill points. |
| `ra-gleeman-vox` | Gleeman Vox: card. |

### C12 — CM: Stygia on Exterminator

Factor 2.3.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-stygia-junking-the-jammers` | Win on Exterminator (CM pays 20,000 bolts per win) |
| `challenge-stygia-energy-collector` | Win on Exterminator (CM pays 22,000 bolts per win) |
| `challenge-stygia-shields-up` | Win on Exterminator (CM pays 25,000 bolts per win) |
| `challenge-stygia-shield-survival` | Win on Exterminator (CM pays 27,000 bolts per win) |
| `ra-the-impossible-has-been-achieved` | The Impossible Has Been Achieved!: a non-vehicle Stygia, Maraxus or Ghost Station challenge with no Omega mod on fired weapons. |
| `ra-you-re-the-hero-now` | You're the Hero, Now: 50th Exterminator win (here or C13). |

### C13 — CM: Maraxus on Exterminator

Factor 2.3.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-maraxus-jail-break` | Win on Exterminator (CM pays 18,000 bolts per win) |
| `challenge-maraxus-total-control` | Win on Exterminator (CM pays 20,000 bolts per win) |
| `challenge-maraxus-leave-no-man-behind` | Win on Exterminator (CM pays 22,000 bolts per win) |
| `challenge-maraxus-showdown-in-delta-block` | Win on Exterminator (CM pays 27,000 bolts per win) |
| `challenge-maraxus-speed-trap` | Win on Exterminator (CM pays 22,000 bolts per win) |
| `challenge-maraxus-spider-on-a-wire` | Win on Exterminator (CM pays 18,000 bolts per win) |

### C14 — CM: Liberator Tournament on Exterminator

CM slot 6 opens Obsidian Blade X (100,000) and the Ultranator (250,000). Pure Madness is on Accelerator here.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-station-swarmer-surprise` | Win on Exterminator (CM pays 60,000 bolts per win) |
| `challenge-dreadzone-station-accelerator` | Win on Exterminator (CM pays 84,000 bolts per win) |
| `challenge-dreadzone-station-ace-hardlight-battle` | Win on Exterminator (CM pays 120,000 bolts per win) |
| `challenge-dreadzone-station-dynamite-baseball` | Win on Exterminator (CM pays 24,000 bolts per win) |
| `challenge-dreadzone-station-less-is-more` | Win on Exterminator (CM pays 72,000 bolts per win) |
| `wrench-obsidian-blade-x` | Vendor 100,000. |
| `bot-upgrade-ultranator` | Al 250,000. |
| `ra-obsidian-blade-x` | Obsidian Blade X: buy it. |
| `ra-ultranator` | Ultranator: buy it. |
| `ra-pure-madness` | Pure Madness: Accelerator on Exterminator, no NanoLeech on fired weapons. |
| `ra-you-re-exterminated` | You're Exterminated!: 75th Exterminator win (here). |

### C15 — CM: Ghost Station on Exterminator

Factor 2.1.

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-ghost-station-the-grinding-chase` | Win on Exterminator (CM pays 20,000 bolts per win) |
| `challenge-ghost-station-running-the-gauntlet` | Win on Exterminator (CM pays 25,000 bolts per win) |
| `challenge-ghost-station-prison-break` | Win on Exterminator (CM pays 29,000 bolts per win) |
| `challenge-ghost-station-escape` | Win on Exterminator (CM pays 33,000 bolts per win) |

### C16 — CM: Interior and Vox on Exterminator

Factor 2.0. After the credits, **return to DreadZone Station; do not start another Challenge Mode** (RA comment by a set completer: the Slugga card is awarded in the hub). Text 13615 calls it beating every mission in Challenge Mode; the code checks every counted challenge at best difficulty Exterminator (data T5).

| Coverage id | Method and prerequisites |
|---|---|
| `challenge-dreadzone-interior-destroy-the-east-generator` | Win on Exterminator (CM pays 40,000 bolts per win) |
| `challenge-dreadzone-interior-destroy-the-west-generator` | Win on Exterminator (CM pays 60,000 bolts per win) |
| `challenge-dreadzone-interior-destroy-the-central-core` | Win on Exterminator (CM pays 100,000 bolts per win) |
| `challenge-dreadzone-interior-defeat-gleeman-vox` | Win on Exterminator (CM pays 200,000 bolts per win) |
| `exterminator-card-slugga` | All 89 counted challenges won on Exterminator. |
| `ra-live-the-legend` | Live the Legend: finish Challenge Mode. |
| `ra-slugga` | Slugga: card. |

### C17 — Post-Challenge-Mode completion

Endzone farm until every remaining purchase is paid for (rates.md).
Skins: bought with stars earned per challenge by best difficulty (S002 B396-410); the game counts "Stars Earned" (text 12902). With all 89 on Exterminator every skin should be affordable. Prices and the exact skin list (14 names in text 12510-12523) are not decoded; check none is multiplayer-only (verify).
Kill counters are read from the stats menu; farm any shortfall (zombies: Zombie Attack; Swarmers: Whack-A-Swarmer; Blade Balls: Swarming the Gauntlet). Whether the counters carry across Challenge Mode is not decoded (verify).

| Coverage id | Method and prerequisites |
|---|---|
| `exterminator-card-reactor` | Mega on all 10 weapons; awarded on the next planet arrival. |
| `ra-reactor` | Reactor: card. |
| `ra-rainbow-power` | Rainbow Power: any weapon at V99 (Endzone with XP mods). |
| `ra-one-for-every-occasion` | One For Every Occasion: own 100 Alpha mods. |
| `ra-lightning-storm` | Lightning Storm: Dual Vipers (Raptors) with 10 Speed mods and Shock, Rise Up using only them and the wrench. |
| `ra-mini-turret-mayhem` | Mini Turret Mayhem: 15 mini turrets out within 30 s of a DreadZone challenge, then no gun fire to the end: needs Ammo mods on the Mini-Turret Launcher (base capacity 8, data T1). |
| `ra-hey-nice-digs` | Hey, Nice Digs!: buy every skin. |
| `ra-loaded` | Loaded: 1,000,000 bolts on hand. |
| `ra-turret-demolisher` | Turret Demolisher: 250 turrets (stats). |
| `ra-brains` | Brains!: 500 zombies. |
| `ra-ball-breaker` | Ball Breaker: 1,000 Blade Balls. |
| `ra-dz-more-like-ez` | DZ? More Like EZ!: 2,000 DZ-class enemies. |
| `ra-like-shooting-fish-in-a-barrel` | Like Shooting Fish in a Barrel: 3,000 Swarmers. |
| `ra-psychotic-killing-machine` | Psychotic Killing Machine: 10,000 enemies. |

## D. Where sources disagree

| Topic | S001 | S002 / S003 | Settled |
|---|---|---|---|
| Acid timing | at On the Prowl (L675) | first vendor (B488) | **Data: ch 1 grant.** |
| Holoshield, Hunter Mine, Shock, Fusion, Freeze timing | Holoshield and a mine weapon at Alien Soil (L742), Shock and Fusion after Sarathos (L801), Freeze at Introducing Shellshock (L841) | Avenger vendor list has all of them (B800) | **Data:** Holoshield 46, Hunter Mine and Shock 53, Fusion and Freeze 60. |
| Medal colours | Green for the first four (L623, L696, L777, L902) | Green ×3, Blue ×2, Gold ×2, Black ×2 (B597-B1548) | **Walkthroughs.** data.md T4 mapped types to colours by text-id order, unproven; both guides disagree with it. Cosmetic only. |
| Exterminator unlock | "enough Green Medals" from the manual (L630) | after one story clear (S003 L107) | **S003 and intake findings:** after the story; the code flag was not traced (data §4.1). Plan works either way: Exterminator is first needed at CM start. |
| Slugga card | – | "all levels on 5-star" (B376); game text says every mission in CM (13615); RA "game and all challenges on Exterminator" | **Data:** sum of best difficulty over the 89 counted ≥ 445, so every counted challenge on Exterminator. |
| Eviscerator card | – | Nanotech 100 (B373) | **Data:** stored max health ≥ 101, which story XP cannot reach (cap near 100); CM nanotech. |
| Card count | – | 6 (B366) | **Data: 6.** |
| Skins | – | bought with stars from difficulty; all need every challenge on 5 stars (B404-410) | Consistent with "Stars Earned" (text 12902) and 89 × 5 = 445; prices not decoded (verify). |
| Bolt multiplier | not covered | CM only, rises with kills, resets when hit, max x20 (B1756-1765) | Single source plus RA wording ("in challenge mode"); not found in code (T8). Accept S002. |
| Planet order Shaar/Orxon | Shaar then Orxon | same | Both open at 25,000; either order works. |
| No Peas Allowed vs Denied | – | S003 gives both the same Check Me Out method | Disc text differs: Vipers banned vs B6 and Magma banned. Both done with the Puma in Check Me Out. |
| Uncounted rows 57, 84, 91, 101-103, 108 | absent | absent | **Data:** flagged not counted; several are 111-bolt placeholders. Treat as cut; verify they are not in the menus. |
| Jackpot-crate points | – | S003: crate progress counts across replays | RA's Ghost Station version says "in any challenge": do the five in one run there. |

**No walkthrough covers (RA-only):** `ra-it-s-time-for-death-from-above` (Night Flight ≤ 40 s), `ra-what-he-survived-he-must-have-cheated`, `ra-the-swapper`, `ra-weapon-roulette`, `ra-mini-turret-mayhem`, `ra-lightning-storm`, `ra-pure-madness`, the eight per-planet Omega-only Exterminator achievements, `ra-the-impossible-has-been-achieved`, `ra-it-is-an-acceptable-risk`, `ra-high-speed-hero` and the kill counters. Each has its method from the RA wording in section C.

## E. Check

Placement is checked by the generator: it fails if any of the 133 RA ids or the 304 collectible ids is unplaced or placed twice. Counts: skill points 165, counted challenges 89, Exterminator cards 6, weapons bought 8, Omega mods 8, Mega weapons 10, wrench upgrades 7, bot upgrades 7, bot weapons 4.
