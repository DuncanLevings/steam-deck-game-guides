# Stages — Ratchet & Clank: Up Your Arsenal

**Status: Stage 2, pass 2, 2026-12-22.** Game-data facts from `data.md` §5 (Pass 2) override the guides below; §D marks each disagreement settled or open. Owner decisions (intake.md): Sly 2 demo excluded, no clock change for the Museum (Challenge Mode, Trophy Room), no earlier saves. Merged from two complete walkthroughs: S001 (RSmit v2.00) and S002 (Evan Falon v1.05). Achievement wording comes from the RetroAchievements set (`source-notes/data/ra-set.json`). Skill point conditions are checked against the game's own table (`source-notes/data/tables/skill_points_us.json`, **D-SP**) and disc text (`text_en.json`, **D-TX**). `data.md` (game data decode) did not exist when this was written; prices and counts here are the guides' until it lands.

**Reading the tags.** `[1,2]` = both walkthroughs agree. **SS1** / **SS2** = one source only. `L` = line in S001 (`raw/S001-walkthrough-a-p01.md`), `B` = line in S002 (`raw/S002-walkthrough-b-p01.md`). `M01`…`M62` = S001's mission numbers (its chart, L814-965), used as the story clock. Titanium Bolt ids are numbered per planet in S001's order (its list L6756-6818).

Each id below is written exactly once in sections B and C. Section D lists the disagreements.

## A. Visit order

Kind: **M** = forced by the story. **Opt** = optional content on a story visit. **Rev** = a return visit the player chooses.

| # | Visit | S001 missions | Unlocked by | Kind |
|---|---|---|---|---|
| 1 | Veldin (Kyzil Plateau) | M01-02 | start | M |
| 2 | Florana (Nabla Forest) | M03-05 | Veldin | M |
| 3 | Starship Phoenix (1) | M06-07 | Qwark beaten | M |
| 4 | Marcadia (Capital City) | M08-11 | Sasha's briefing | M |
| 5 | Phoenix (2): vid-comic 1 | M12 | laser shield repaired | M |
| 6 | Annihilation Nation (1) | M13 | vid-comic 1 (Tyhrra-Guise prize) | M |
| 7 | Phoenix (3): vid-comic 2 | M14-15 | Tyhrra-Guise won | M |
| 8 | Aquatos (Deep Sea Hideout) | M16-17 | vid-comic 2 | M |
| 9 | Phoenix (4) | M18 | Nefarious' office | M |
| 10 | Tyhrranosis (Korgon Base) | M19-23 (M23 Opt) | briefing | M |
| 11 | Phoenix (5): VR Gadget Training | M24-25 | Momma Tyhrranoid | M |
| 12 | Tyhrranosis revisit | — | Hypershot | Rev |
| 13 | Daxx (Research Facility) | M26-27 | training done | M |
| 14 | Annihilation Nation (2) | M28-29 | Daxx docks video | M |
| 15 | Phoenix (6): vid-comic 3 | M30 | Scorpio beaten | M |
| 16 | Obani Gemini (Castor, then Pollux) | M31-32 | vid-comic 3 | M |
| 17 | Blackwater City (Rilgar) | M33-34 | Ranger call | M |
| 18 | Marcadia revisit | — | Gravity Boots | Rev |
| 19 | Holostar Studios (Lot 42) | M35-37 | Blackwater City | M |
| 20 | Obani Draco | M38-39 | Holostar ambush | M |
| 21 | Zeldrin Starport | M40-43 | Courtney beaten | M |
| 22 | Phoenix (7): vid-comic 4 | M44-45 | starship escape | M |
| 23 | Metropolis (Kerwan) | M46-49 (M49 Opt) | vid-comic 4 | M |
| 24 | Insomniac Museum | — | Challenge Mode only: Trophy Room door with all 15 trophies (owner: no clock change, so the 3 AM teleporter is not used) | CM |
| 25 | Phoenix (8) | M50 | Klunk | M |
| 26 | Zeldrin crash site | M51-52 | M50 | M |
| 27 | Phoenix (9): vid-comic 5 | M53-54 | Datadisk | M |
| 28 | Aridia (Outpost X12) | M55 | vid-comic 5 | M |
| 29 | Daxx revisit | — | Qwack-O-Ray | Rev |
| 30 | Qwark's Hideout (Thran Asteroid Belt) | M56 | Warp Pad (Aridia) | M |
| 31 | Aquatos revisit (Hacker room and sewers) | — | Hacker, Gravity Boots; Map-O-Matic helps | Rev |
| 32 | Phoenix (10): attack | M57 | Qwark found | M |
| 33 | Koros | M58-59 | bridge reached | M |
| 34 | Command Center (Mylon) | M60-62 | Koros | M (final) |
| 35 | Story cleanup | — | before or after the final fight (post-credits warp back, L6156) | Rev |
| 36 | Challenge Mode | — | credits | — |

S002 plays visits 14 to 20 in a different order (see D). Slim Cognito's shop is reached by teleporter from the Aquatos landing pad; he adds one Going Commando weapon after each of Qwark's Hideout, Koros and Command Center (L4816, L5456, L5717).

## B. Per visit

### 1. Veldin
- Gear: Shock Blaster and Nitro Launcher, both free in the story [1,2] (L997-998, B1870-1874). Heli-Pack, Thruster-Pack, Hydro-Pack from the start [1,2].
- Missions: Save Veldin, Eliminate the Enemy Forces [1].
- No vendor, bolts or skill points. Arriving on Florana with all Veldin bolts leaves a little over 11,000 (SS1, L1098).
- Title screen: holding all four shoulder buttons opens the Sly 2 demo (SS2, B3415; D-TX "You have accessed the Sly 2 demo").
- RA:
  - `ra-home-city` every Veldin mission.
  - `ra-all-of-you-thieves` finish the Sly 2 demo. Neither walkthrough describes the demo or what "complete" means.

### 2. Florana
- Vendor: N60 Storm 15,000, Plasma Whip 7,500 [1,2]. The R&C1 discount is not active yet (L1099-1102).
- Missions: Find the Mysterious Man, Path of Death, Defeat Captain Qwark [1,2].
- Boss: Qwark (with Skrunch): keep distance, jump the boomerang, Nitro works (B1968-1975).
- Collectibles:
  - `titanium-bolt-florana-1` ladders behind the first building after a platform jump (S001 L1156); S002 describes gliding under a crate platform over water to a ladder (B3550). Same area, different wording.
  - `titanium-bolt-florana-2` Path of Death: a small room across a chasm on the right, double jump [1,2].
  - `skill-point-stay-squeaky-clean` Path of Death without a hit; repeatable, fewer enemies on return [1,2,D-SP] (L1285).
  - `trophy-ratchet` (character trophy) during M03 [1,2] (L6624, B3795).
- RA:
  - `ra-to-extinction` kill 5 Skreeducks on Florana. No walkthrough mentions Skreeducks on Florana.
  - `ra-path-of-death` Path of Death within 42 s.
  - `ra-stay-squeaky-clean` same, no damage.
  - `ra-a-fallen-hero` Qwark with only the Plasma Whip, no damage.
  - `ra-the-forest` every Florana mission.
  - `ra-hey-that-s-me` Ratchet trophy.
  - `ra-the-titanium-bolts-sleep-tonight` both Florana bolts.
  - `ra-storm-s-coming` buy N60 Storm.
  - `ra-watch-me-whip` get Plasma Whip.
  - `ra-lifestyle-changing` carry 10,000 bolts (reached here per L1098).

### 3. Starship Phoenix (1)
- Vendor: Suck Cannon 8,000, Infector 18,000 [1,2]. Only this vendor lets you test weapons in VR (L402-404).
- Armour: Magnaplate 10,000 (data.md T4; L1384; B1987). S002's 20,000 (B1775) is wrong.
- Earlier saves: **none assumed (owner)**. Full prices everywhere, no Old School Ratchet skin, no free Going Commando weapons. What the saves would change is in data.md T3.
- VR Deck (by your room; full health and ammo each challenge) [1,2] (L1398-1430, B1993-2038). Prizes below are the game's base prizes (data.md P2-4): a repeat win pays 33%, later wins 10%; Challenge Mode pays **20x** (not 10x). Order: Warm Up → Don't Look Down → Speed Round and Shocker → Hot Stepper / Wrench Beatdown → 90 Seconds Slayer → Nerves of Titanium (last).
  - `vr-warm-up` 300
  - `vr-don-t-look-down` 500
  - `vr-speed-round` 400
  - `vr-shocker` 500 (Shock Blaster only)
  - `vr-hot-stepper` 700
  - `vr-wrench-beatdown` 600
  - `vr-90-seconds-slayer` 1,000
  - `vr-nerves-of-titanium` 2,000
  - `titanium-bolt-phoenix-1` appears in the VR arena after Nerves of Titanium [1,2].
- Ship vendor (left of the hangar entrance): wings 2,000 x2, noses 4,000 x2, 32 paints, most locked by skill point count, 16th point unlocks none (SS1, L6943-7016). Cosmetic only.
- RA:
  - `ra-they-came-out-of-nowhere` Marcadia coordinates (M07 briefing).
  - `ra-nice-outfit` buy an armour.
  - `ra-plague-inc` buy Infector.
  - `ra-air-cleaner` get Suck Cannon.

### 4. Marcadia
- Vendor: Spitting Hydra 40,000 [1,2].
- Gear: Refractor (M11) [1,2].
- Ranger battle "Iron Shield" (dropship; in order the first time, then any order at lower pay; full health and ammo each part) [1,2] (L1510-1560, B2061-2094):
  - `ranger-mission-marcadia-secure-the-area` 3,000
  - `ranger-mission-marcadia-air-assault` 4,500 (keep at least one of four Rangers alive)
  - `ranger-mission-marcadia-turret-command` 6,000
  - `ranger-mission-marcadia-under-the-gun` 7,500 (timed; one engineer must live)
  - `ranger-mission-marcadia-hit-n-run` 9,000 (wrench-crank the turret bolts in order)
- Collectibles:
  - `titanium-bolt-marcadia-1` stair pool area: right-hand wall to a narrow corridor, wall jump up; easiest after M11 [1,2] (L1700).
  - `skill-point-reflect-on-how-to-score` 25 Refractor kills, repeatable on return (L1577, D-SP 25; S002 says 20, B3458).
- RA:
  - `ra-keeping-the-peace` Hit n' Run with no weapon, gadget or wrench use. The part requires wrench-cranking bolts (L1552-1556); whether cranking counts is not stated anywhere.
  - `ra-reflect-on-how-to-score` 25 Refractor kills.
  - `ra-the-cutting-room-floor` explore the cut secret area on Marcadia. Neither walkthrough covers it.
  - `ra-a-gamer` every Marcadia mission.
  - `ra-lock-on-frenzy` buy Spitting Hydra.

### 5. Phoenix (2): vid-comic 1
- VG-9000 in your quarters. Each comic has 100 tokens (all = a Titanium Bolt) and one health upgrade [1,2] (L726-740).
- Collectibles:
  - `vid-comic-1` finish it with all tokens and the health upgrade.
  - `titanium-bolt-phoenix-2` all 100 tokens in comic 1 [1,2].
  - `skill-point-set-a-new-record-for-qwark-1` under 2:40; tokens not needed [1,2,D-SP].
- RA:
  - `ra-that-was-cool` finish comic 1.
  - `ra-pirate-booty` within 2:40.
  - `ra-ballerina` Qwark in a tutu: a code entered in a vid-comic (SS2, B3417).

### 6. Annihilation Nation (1)
- Mission: "Deathcourse" (gauntlet then 10-round arena) wins the Tyhrra-Guise; S002 picks up vid-comic 2 at the end of the course (B2185) [1,2].
- 13 challenges open now; unlock tree in L6286-6292. Single-weapon ones need that weapon owned. Prizes, unlock tree and repeat pay: data.md P2-1 (game data; it replaces S002's figures). First win in Challenge Mode pays 10x; win counts reset with Challenge Mode.
  - `arena-heat-street` gauntlet (first half of M13)
  - `arena-practice-challenge` 10 rounds (second half of M13)
  - `arena-the-terrible-two` boss, the Twins; 4,000 (B2230)
  - `arena-crispy-critter` gauntlet; 2,000
  - `arena-robot-rampage` 12 rounds; 6,000
  - `arena-two-minute-warning` Twins, timed
  - `arena-pyro-playground` gauntlet; 3,000
  - `arena-90-seconds-of-carnage` 6 rounds, timed; 3,000
  - `arena-whip-it-good` 6 rounds, Plasma Whip only; 3,000
  - `arena-suicide-run` gauntlet; 4,000
  - `arena-hydra-n-seek` 4 rounds, Spitting Hydra only
  - `arena-onslaught` 9 rounds, timed; 4,000
  - `arena-championship-bout` 23 restricted rounds, then the Twins
- Collectibles:
  - `titanium-bolt-annihilation-nation-1` M13 gauntlet: high ledge after the green-laser platforms [1,2].
  - `skill-point-flee-flawlessly` any gauntlet without a hit [1,2,D-SP].
  - `skill-point-lights-camera-action` shoot 5 floating cameras in a gauntlet [1,2,D-SP].
- RA:
  - `ra-i-am-one-of-them` win the Tyhrra-Guise.
  - `ra-lights-camera-action` 5 cameras.
  - `ra-flee-flawlessly` gauntlet, no damage.

### 7. Phoenix (3): vid-comic 2
- Vendor: Agents of Doom 60,000 here per S001 (L1867); S002 lists it under Annihilation Nation (B861-864).
- Skrunch runs about the bridge.
- Collectibles:
  - `vid-comic-2`
  - `titanium-bolt-phoenix-3` all tokens [1,2].
  - `skill-point-set-a-new-record-for-qwark-2` under 2:10 [1,2,D-SP].
  - `skill-point-monkeying-around` wrench Skrunch on the bridge (S001: one comet strike, L1847; S002: twice, B3448; D-SP: hit him). Turn the laser-sword cheat off first (L1853-1856).
- RA:
  - `ra-monkeying-around` wrench Skrunch.
  - `ra-the-adventures-of-qwark-continue` finish comic 2.
  - `ra-arriba-amoeba` within 2:10.
  - `ra-minions-that-s-cool` buy Agents of Doom.
  - `ra-jedi-master` laser-sword wrench: pause-menu code (L6919-6921, B3421). Placed after Monkeying Around because the cheat may block that skill point.

### 8. Aquatos (first visit)
- Vendor: Flux Rifle 75,000 [1,2].
- Slim Cognito (inside a box after the second underwater ride): Lava Gun 40,000, Miniturret Glove 25,000; can be bought later (full price: no earlier saves) [1,2] (L2004-2017).
- Missions: Infiltrate the hideout with Skidd (M16), Find Nefarious' office (M17): Clank with Skrunch and the banana gun, then Ratchet in Tyhrra-Guise talking past guards (L2027-2240).
- After M17 the Waterworker ("Plumber") buys Sewer Crystals at 2,000 each; 58 are reachable now (2 from King Amoeboids in M16, 56 in the lower sewers), 43 need Gravity Boots (L757-764). S002 names the buyer as Al (B2384); the disc text names the Waterworker (D-TX 2923).
- Collectibles:
  - `titanium-bolt-aquatos-1` pit below the bridge before a door [1,2].
  - `titanium-bolt-aquatos-2` straight down from the second swim's entry, side alcove [1,2].
  - `skill-point-search-for-sunken-treasure` blow up 40 underwater crates; the count spans two swim sections, finishing in the second (L1928-1935, L1984; D-SP 40).
- RA:
  - `ra-search-for-sunken-treasure` 40 crates.
  - `ra-betrayal-of-the-false` in the Tyhrra-Guise section, kill a Tyhrranoid and escape down the pipe without dying. Not covered by either walkthrough.
  - `ra-laboratory-underwater` find Nefarious' office.
  - `ra-novice-sniper-work` get Flux Rifle.
  - `ra-this-better-not-become-the-meteor-gun-again` get Lava Gun.
  - `ra-oh-this-brings-back-memories` get Miniturret Glove.

### 9. Phoenix (4)
- Armour: Adamantine 60,000 [1,2] (L2285, B1782).
- No collectibles or RA.

### 10. Tyhrranosis
- Vendor: Annihilator 150,000 [1,2]; Holo Shield Glove 30,000 (S001 lists it at M23, L2495; S002 at this planet).
- Missions: freefall rendezvous, power generators (Turbo-Slider), plasma cannon turrets, Momma Tyhrranoid, optional Encampment (Ranger battle) [1,2].
- Boss: Momma Tyhrranoid: jump the arm slams, shoot while she hangs from the ceiling, keep moving under missiles; her back weapon is a second target (B2447-2487).
- Ranger battle "Island Strike" (M23, optional; parts 2-3 are hovership) [1,2] (L2505-2555):
  - `ranger-mission-tyhrranosis-assault-on-kavu-island` 8,000
  - `ranger-mission-tyhrranosis-dogfight-over-kavu-island` 12,000
  - `ranger-mission-tyhrranosis-operation-thunderbolt` 16,000
  - `ranger-mission-tyhrranosis-the-final-battle` 20,000
- Collectibles:
  - `titanium-bolt-tyhrranosis-1` behind the building after the turret area (L2379); S002: behind the far-right building after the vehicle bridge jump (B3638).
  - `skill-point-be-a-sharpshooter` Flux Rifle 10 Tyhrranoids on top of the towers; revisit if the rifle is not yet owned [1,2,D-SP].
  - `trophy-al` during M21 [1,2] (L6625; B3804-3813: rock by the water on the way to a turret power source).
- RA:
  - `ra-be-a-sharpshooter` 10 tower snipes.
  - `ra-returning-to-a-better-home` fire a Tyhrranoid at Momma with the Suck Cannon.
  - `ra-chance` defeat Momma.
  - `ra-encampment-destroyed` destroy the encampment (Island Strike).
  - `ra-al-s-roboshack-it-s-qwark-tastic` Al trophy.
  - `ra-jrpg-means-junior-rocket-propelled-grenade` buy Annihilator.
  - `ra-iron-man` buy Holo Shield Glove.

### 11. Phoenix (5): VR Gadget Training
- Helga's course teaches and awards the Hypershot and the Hacker [1,2] (L2574-2583).
- Collectibles:
  - `vr-gadget-training` finish the course.
  - `titanium-bolt-phoenix-4` course reward [1,2].
  - `skill-point-beat-helga-s-best-time` under 0:50; not possible on the first run because of the Hacker step; no timer shown (L2600-2609; D-SP).
- RA:
  - `ra-pathetic-display` finish the training.
  - `ra-beat-helga-s-best-time` within 0:50.

### 12. Tyhrranosis revisit (Hypershot)
- Collectibles:
  - `titanium-bolt-tyhrranosis-2` Turbo-Slider over the broken bridge, top-left entrance, Refractor lift, Hypershot across a chasm past a sharp right bend [1,2] (L6473-6481, B3642).
- RA:
  - `ra-an-island-with-gifts` both Tyhrranosis bolts.

### 13. Daxx
- Three routes from the vendor: Charge Boots house (left), Hypershot run with a gunship fight (right), weapons facility with Hacker locks (lake elevator) [1,2] (B2586-2702). S001 advises having Holo Shield and Flux Rifle first (L2635).
- Boss: gunship on the docks route: jump the lasers, strafe the missiles (B2632-2662).
- Collectibles:
  - `titanium-bolt-daxx-1` step on the button where the robot stood; a door opens briefly in the previous room; Charge Boots (or stretch jump) [1,2].
  - `titanium-bolt-daxx-2` docks: Hypershot target plus two activated platforms in sequence [1,2].
  - `trophy-the-plumber` in the Charge Boots room, small platform [1,2] (L6626, B3818).
- RA:
  - `ra-report` infiltrate the weapons facility.
  - `ra-nice-pop-song` explore the docks and see the video.
  - `ra-the-flash` get Charge Boots.
  - `ra-look-plumber-s-crack` Plumber trophy.
  - `ra-the-ocean-s-bolts` both Daxx bolts.

### 14. Annihilation Nation (2)
- Mission: "Meet Courtney" gauntlet then Scorpio; prize vid-comic 3 [1,2]. After M29 all 31 challenges are open (L6302-6370).
- Boss: Scorpio: semi-homing saw blades, then closes in with twin flamethrowers (L6229-6232).
- Challenges opened by M29 (prizes S002 where stated):
  - `arena-bbq-boulevard` gauntlet (first half of M29)
  - `arena-scorpio` boss (second half of M29)
  - `arena-cycling-weapons` 16 rounds, random weapons; 8,000
  - `arena-ninja-challenge` 12 rounds, Ninjas
  - `arena-maze-of-blaze` gauntlet; 8,000
  - `arena-time-to-suck` 6 rounds, Suck Cannon only
  - `arena-one-hit-wonder` 8 rounds, no hit; 15,000
  - `arena-more-cycling-weapons` Scorpio, random weapons; 10,000
  - `arena-counting-ducks` 6 rounds, sleep gas; 9,000
  - `arena-cremation-station` gauntlet; 10,000
  - `arena-dodge-the-twins` Twins, no hit
  - `arena-naptime` Scorpio, sleep gas; 10,000
  - `arena-the-annihilator` gauntlet; 12,000
  - `arena-championship-bout-ii` 23 restricted rounds, then Scorpio
- Collectibles:
  - `titanium-bolt-annihilation-nation-2` Maze of Blaze: after the second switch room, left raised platform, double jump to the bolt [1,2] (L3003).
  - `skill-point-bash-the-bug` Scorpio with only the wrench, in challenge "Scorpio"; no Shield Charger; wrench damage grows with max health (L6373-6383).
  - `skill-point-be-an-eight-time-champ` all 8 gauntlets [1,2,D-SP].
- RA:
  - `ra-it-s-you` meet Courtney.
  - `ra-bash-the-bug` Scorpio, wrench only.
  - `ra-be-an-eight-time-champ` every gauntlet.
  - `ra-the-terrible-two-challenge` the Twins with only the wrench; resets on death. Placed here (not visit 6) because wrench damage scales with max health.
  - `ra-the-arena-s-treasury` both Nation bolts.

### 15. Phoenix (6): vid-comic 3
- Vendor: Disc Blade Gun 175,000 here per S001 (L3027); S002 lists it under Obani Gemini (B980-983).
- Collectibles:
  - `vid-comic-3`
  - `titanium-bolt-phoenix-5` all tokens [1,2].
  - `skill-point-set-a-new-record-for-qwark-3` under 1:50 [1,2,D-SP].
- RA:
  - `ra-the-memories-of-being-an-actual-hero` finish comic 3.
  - `ra-shadow-of-the-robot` within 1:50.
  - `ra-spinning-discs` buy Disc Blade Gun.

### 16. Obani Gemini (Castor and Pollux)
- Missions: Refractor beams relayed via satellites and jump pads (Castor), then Pollux, which ends with the Ranger call [1,2].
- Pausing shows a rotatable globe instead of a map (L3105-3107).
- Collectibles:
  - `titanium-bolt-obani-gemini-1` Castor lava cave: Hypershot target drops a force field, rock bridge in the lava, cave (L3171-3200). S002 says Charge Boots plus Hypershot (B3680). S001 says easier on a return visit.
  - `titanium-bolt-obani-gemini-2` Pollux: jump pad, steer onto the lower platform [1,2].
  - `skill-point-get-to-the-belt` time a jump pad launch onto the four outlined asteroids of the ring; best after the mission (L3103-3125; D-SP).
- RA:
  - `ra-get-to-the-belt` reach the asteroid belt.
  - `ra-yo-dude` every Obani Gemini mission.
  - `ra-what-an-adventure` both bolts.

### 17. Blackwater City (Rilgar)
- Ranger battle "Black Tide"; part 3 awards the Gravity Boots [1,2] (L3291-3335, B2896-2922):
  - `ranger-mission-blackwater-city-the-battle-of-blackwater-city` 15,000
  - `ranger-mission-blackwater-city-the-bridge` 20,000
  - `ranger-mission-blackwater-city-counterattack` 25,000
- No Titanium Bolts [1,2].
- Collectibles:
  - `skill-point-bash-the-party` 20 Tyhrranoids with the wrench in one go; part 2 is best (L3337-3344; D-SP 20).
- RA:
  - `ra-bash-the-party` 20 wrench kills on Rilgar.
  - `ra-the-night-deserves-peacefulness` every Rilgar mission.

### 18. Marcadia revisit (Gravity Boots)
- Replay M11 (laser facility).
- Collectibles:
  - `titanium-bolt-marcadia-2` ceiling above the blue tiles near the end; walk the curved wall [1,2] (L6495).
  - `titanium-bolt-marcadia-3` Refractor beam through a wall hole, then onto a high receptor, opens a secret room [1,2] (L6504-6517).
- RA:
  - `ra-red-sky` all three Marcadia bolts.

### 19. Holostar Studios
- Vendor: Rift Inducer 180,000 [1,2].
- Missions: meet Courtney (M35); Clank films Secret Agent Clank (M36: ninja bots, Skrunch, Giant Clank boss); Ratchet escapes the ambush alone (M37) [1,2].
- Collectibles:
  - `titanium-bolt-holostar-studios-1` on the stands left of the elevator [1,2].
  - `titanium-bolt-holostar-studios-2` Gravity Boots ramp and funnel, the lower walkway of the double helix (L3575-3590).
  - `titanium-bolt-holostar-studios-3` glide from one helix walkway onto the other, alcove at the end (L3615-3626).
  - `skill-point-feeling-lucky` slot-machine jackpot (10 bolts a pull); M36 or M37 (L3379, L3491; D-SP).
  - `trophy-clank` during M37 [1,2] (L6627; B3825: top of the hacked elevator, then a high jump).
- RA:
  - `ra-feeling-lucky` jackpot.
  - `ra-what-were-you-intended-for` destroy the switch that does nothing. Not covered by either walkthrough.
  - `ra-clank-secret-agent-clank` film the episode (M36).
  - `ra-that-s-got-a-much-better-tone` make it snow indoors: the green button in a corner room of M37 turns blue (L3562-3564).
  - `ra-ambush` escape the ambush (M37).
  - `ra-clank-trophy` Clank trophy.
  - `ra-the-studio-s-mysteries` all three bolts.
  - `ra-the-inducer` buy Rift Inducer.

### 20. Obani Draco
- Gravity Boots tunnels with water, fire and electric timing (B2928-2943).
- Boss: Courtney Gears: turrets for the dancers, heavy fire on her, jump the shockwaves [1,2].
- No Titanium Bolts [1,2].
- RA:
  - `ra-partying-only-allowed` Courtney's obstacle course without damage; resets on entering the ship. Neither walkthrough marks where the "course" starts.
  - `ra-dance-of-the-ages` every Obani Draco mission.

### 21. Zeldrin Starport
- Gear: Bolt Grabber V2 (M41; wider bolt pickup and Hyper Strike crate breaking) [1,2] (L691-702, L3786).
- Mission end: Nefarious' starship self-destructs; escape in 60 s [1,2].
- Collectibles:
  - `titanium-bolt-zeldrin-starport-1` destroy the ship in the last alcove on the right before the first Hypershot (L3810; S002 B3687 "turn around, double jump").
  - `titanium-bolt-zeldrin-starport-2` unbreakable block, double jump and glide to an alcove across the room [1,2].
- RA:
  - `ra-death-of-a-friend` escape the starship.
  - `ra-they-all-come-to-me-now` get Bolt Grabber V2.
  - `ra-the-hidden-palace-s-stash` both bolts.

### 22. Phoenix (7): vid-comic 4
- Armour: Aegis Mark V 250,000 [1,2] (L4011).
- M45 requires all comics to be played (B2982-2985).
- Collectibles:
  - `vid-comic-4`
  - `titanium-bolt-phoenix-6` all tokens [1,2].
  - `skill-point-set-a-new-record-for-qwark-4` under 4:45 [1,2,D-SP].
- RA:
  - `ra-it-is-i-dr-nefarious` finish comic 4.
  - `ra-deja-q-all-over-again` within 4:45.

### 23. Metropolis (Kerwan)
- Boss: Giant Klunk on the train: jump the beam shockwave, circle the rockets; ammo and health on the second train at half health (B3032-3055).
- Ranger battle "Urban Storm" (M49, optional; parts 1, 3, 4 hovership; S001 suggests Aegis armour for part 2); all five give the Map-O-Matic [1,2] (L4307-4400):
  - `ranger-mission-metropolis-countdown` 10,000
  - `ranger-mission-metropolis-urban-combat` 35,000
  - `ranger-mission-metropolis-tower-attack` 20,000
  - `ranger-mission-metropolis-air-superiority` 15,000
  - `ranger-mission-metropolis-turret-command` 20,000
  S002 gives no prizes.
- Insomniac Museum teleporter: outside the right window of an early room, active only in the console clock's 3 AM hour (L4112-4120). **Not used** (owner: no clock change); the Museum is done in Challenge Mode (visit 24).
- Collectibles:
  - `titanium-bolt-metropolis-1` break the window from the ledge, cross the gap; giant Tyhrranoids guard it [1,2].
  - `titanium-bolt-metropolis-2` grass area: ledges up the building side, around the corner [1,2].
  - `titanium-bolt-metropolis-3` Tower Attack: fly the hovership in from the bridge behind the brown-cornered tower [1,2] (L4373-4382).
  - `skill-point-2002-was-a-good-year-in-the-city` one Flux Rifle shot on the grey blimp [1,2,D-SP].
  - `trophy-skrunch` during M47 [1,2] (B3836: first building after the first bridge, break the glass).
- RA:
  - `ra-2002-was-a-good-year-in-the-city` blimp.
  - `ra-klunk` defeat Giant Klunk.
  - `ra-a-respected-soldier` every Ranger mission on Kerwan.
  - `ra-the-monkey` Skrunch trophy.
  - `ra-the-city-s-treasures` three bolts.

### 24. Insomniac Museum (Challenge Mode, through the Trophy Room)
- Entry (owner decision): the Trophy Room door on the Phoenix, once **all** 15 trophies are held. Two floor trophies (Nano Finder, Omega Arsenal) exist only in Challenge Mode, so this is late in the Challenge Mode run (L6669-6673, L7082-7084). The Metropolis 3 AM teleporter is not used. S002 never mentions the Museum.
- Contents: cut material, Hacker puzzles, a tank, a Turbo-Slider course on Florana with no rivals, an uncut vid-comic 1 with an end boss, and an unused vid-comic; once both are played, the unused one is also on the VG-9000 (Up on comic 1), after all five normal comics (L6675-6689). Two passwords for vid-comic minigames (L6691-6713).
- Collectibles:
  - `vid-comic-museum-special` the uncut comic 1 in the Museum.
  - `vid-comic-museum-unused` the unused comic.
- RA (timings and token counts are RA's; no walkthrough gives routes):
  - `ra-3-a-m-in-metropolis` visit the Museum.
  - `ra-racer` unused Turbo-Slider race under 1:30; shortcuts may void it.
  - `ra-pirate-wish` finish the special comic.
  - `ra-go-go-go` special comic under 4:30.
  - `ra-quest-for-booty` all 100 tokens in the special comic.
  - `ra-that-felt-different` finish the unused comic.
  - `ra-time-to-move` unused comic within 4:00.
  - `ra-galactic-hero` every token in the unused comic.

### 25. Phoenix (8)
- Cutscene stop (M50); Aegis listed for "seventh visit" by S002 (B1790). No collectibles.

### 26. Zeldrin crash site
- Missions: explore the wreck, retrieve the Datadisk [1,2].
- Gear: Nano-pak: Hypershot up beside the right hut, swing-and-platform gap inside the wreck, higher platform (L4508-4527; B3131). Disc text also has an unused-looking line offering it as a Turbo-Slider race prize (D-TX 3459).
- Collectibles:
  - `titanium-bolt-crash-site-1` down the metal walkway beside the landing platform [1,2].
  - `skill-point-suck-it-up` 40 Suck Cannon kills; S001 advises reaching Vortex Cannon (V5) first (L4435-4443; D-SP 40).
  - `skill-point-aim-high` 10 Skreeducks; S001 uses the Flux Rifle from the landing pad (L4456-4461; D-SP 10).
  - `trophy-dr-nefarious` during M52 [1,2] (B3843: platform near the first curve).
- RA:
  - `ra-aim-high` 10 Skreeducks.
  - `ra-suck-it-up` 40 Suck Cannon kills.
  - `ra-there-s-too-many-of-them-we-re-all-gonna-die` from the Phoenix to the crash site with no damage; entering the ship resets it.
  - `ra-i-wonder-what-s-on-this` Datadisk.
  - `ra-this-is-some-cool-new-technology` Nano-pak.
  - `ra-dr-nefarious-trophy` Nefarious trophy.
  - `ra-forgotten-valuables` the bolt.

### 27. Phoenix (9): vid-comic 5
- Collectibles:
  - `vid-comic-5`
  - `titanium-bolt-phoenix-7` all tokens [1,2].
  - `skill-point-set-a-new-record-for-qwark-5` under 2:00 [1,2,D-SP].
  - `skill-point-strive-for-arcade-perfection` all tokens and the health upgrade in all five comics [1,2,D-SP].
- RA:
  - `ra-the-unreleased-vid-comic` finish comic 5.
  - `ra-the-shaming-of-the-q` within 2:00.
  - `ra-strive-for-arcade-perfection` all collectibles in all five.
  - `ra-starbolter` all seven Phoenix bolts.

### 28. Aridia
- Vendor: Qwack-O-Ray 200,000 [1,2].
- Ranger battle "Death Valley" (part 2 hovership); part 5 gives the Warp Pad [1,2] (L4658-4760):
  - `ranger-mission-aridia-the-tunnels-of-outpost-x12` 10,000
  - `ranger-mission-aridia-ambush-in-red-rock-valley` 15,000
  - `ranger-mission-aridia-assassination` 20,000
  - `ranger-mission-aridia-reclaim-the-valley` 25,000
  - `ranger-mission-aridia-x12-endgame` 30,000
- Collectibles:
  - `titanium-bolt-aridia-1` under the big middle bridge by metal walkway, parts 3-5 (L4674-4678, B3717).
  - `titanium-bolt-aridia-2` part 5: before the last two turrets, right up a walkway, behind the bunker (L4722-4731).
  - `skill-point-zap-back-at-ya` 10 Refractor kills (D-SP); S001 says 10 Mechs, part 4 (L4738-4741).
  - `skill-point-go-for-hang-time` 2 s of Turbo-Slider air; part 4, the gap on the top of the map (L4744-4753).
- RA:
  - `ra-i-m-one-of-you-guys-i-swear` the whole first Aridia mission as a Tyhrranoid. Not covered by either walkthrough; meaning unclear.
  - `ra-go-for-hang-time` 2 s of air.
  - `ra-zap-back-at-ya` **20** Refractor kills on Aridia (RA is stricter than the skill point's 10).
  - `ra-your-service-is-appreciated` every Aridia mission.
  - `ra-lost-resources` both bolts.
  - `ra-your-ducks-are-really-trying-my-patience` buy Qwack-O-Ray.
  - `ra-galactic-friend` "Friend of the Rangers" floor trophy (all 22 parts; the last are here).

### 29. Daxx revisit (Qwack-O-Ray)
- Replay the Charge Boots section; one big robot near the three-island field (L4775-4787).
- Collectibles:
  - `skill-point-bugs-to-birds` 15 Blood Flies into ducks; do it before Qwack-O-Ray reaches V5 (L4777-4778; D-SP 15).
- RA:
  - `ra-bugs-to-birds` 15 ducks.

### 30. Qwark's Hideout
- Vendor: PDA 250,000 (ammo anywhere at 10x; not for Slim's weapons) [1,2,D-TX 5039].
- Slim adds the Bouncer, 150,000 (L4801).
- Needs the Warp Pad (L4811-4813). Clank section with Skrunch (B3198-3239).
- Collectibles:
  - `titanium-bolt-qwarks-hideout-1` seen from the laser path; drop and glide from the metal cylinder's edge onto a platform in the water (L4851-4860).
  - `skill-point-break-the-dan` wall jump the gap right of a building, wrench the snowman (L5062-5092; D-SP).
  - `trophy-captain-qwark` [1,2] (B3850).
- RA:
  - `ra-break-the-dan` break the Dan.
  - `ra-it-s-steve` find Qwark.
  - `ra-the-fallen-s-trophy` Qwark trophy.
  - `ra-public-display-of-affection` buy the PDA.
  - `ra-don-t-fall-into-the-ice` the bolt.
  - `ra-an-old-favourite` get Bouncer.

### 31. Aquatos revisit (Hacker room and sewers)
- Earliest: Hacker room after visit 11; upper sewers after Gravity Boots (visit 17); S001 waits for the Map-O-Matic (visit 23) and the Qwack-O-Ray for King Amoeboids (L6531-6538). Some crystals hide under vendor icons on the map (L6548).
- Collectibles:
  - `titanium-bolt-aquatos-3` replay M16: Hacker lock left of the left door in the first room after the first bridge [1,2] (L6453).
  - `titanium-bolt-aquatos-4` sewers: middle of the long corridor at the top of the map (L6559; S002 "down a long path").
  - `titanium-bolt-aquatos-5` sewers: walkway to a teleporter, then a row of Hypershot targets over the canal [1,2] (L6565-6581).
  - `sewer-crystals` all 101, sold to the Waterworker.
  - `skill-point-hit-the-motherload` sell all 101 [1,2,D-SP].
- RA:
  - `ra-hit-the-motherload` all 101 crystals.
  - `ra-there-s-too-many-of-them` all five Aquatos bolts.

### 32. Phoenix (10): attack
- Ninja bots, Hypershot and Refractor sections, a giant robot (B3245-3255).
- RA:
  - `ra-red-alert` reach the bridge during the attack.

### 33. Koros
- Slim adds the Plasma Coil, 250,000 (L5443).
- High bolt yield from breakables with Hyper Strikes; S001 reports about 70,000 a full run (L5722-5725).
- Collectibles:
  - `titanium-bolt-koros-1` area behind gates, seen on leaving a building; climb the boxes [1,2] (L5569).
  - `titanium-bolt-koros-2` ladder behind the last building on the left [1,2] (L5598).
  - `skill-point-you-break-it-you-win-it` break almost everything in the robot base [1,2,D-SP].
  - `trophy-courtney-gears` [1,2] (B3857).
- RA:
  - `ra-going-commando` enter the Command Center on Koros.
  - `ra-you-break-it-you-win-it` smash the Robot Base.
  - `ra-al-will-probably-like-this` Courtney trophy.
  - `ra-gate-closure` both bolts.
  - `ra-memory-lane` get Plasma Coil.

### 34. Command Center (Mylon), final
- Slim adds the Shield Charger, 250,000 (L5708). Infernox 1,000,000 at the Phoenix armour vendor once Koros is done per S001 (L5697-5698); S002 says after the game is finished (B1799-1802).
- Route: Flux snipes, Gravity Boots, Tyhrra-Guise, 4-stage Hacker, Refractor, freefall (B3294-3332).
- Bosses: Dr. Nefarious (turrets and Agents; then a chase with a laser and missile rain), then the Biobliterator from a hovership (straight missiles: strafe; homing: move up and down; spare hovership across the arena) [1,2] (L6121-6150).
- After credits: start Challenge Mode, or warp back to before Nefarious [1,2] (L6155-6157, B3374).
- Collectibles:
  - `titanium-bolt-command-center-1` before going on, look over the left edge, drop down (L5860-5867; B3741 after the Tyhrra-Guise elevator).
  - `skill-point-spread-your-germs` infect 30 different enemies with the Infecto-Bomb (V5) (L5766-5796; D-SP).
  - `skill-point-turn-up-the-heat` buy Infernox [1,2,D-SP].
  - `trophy-lawrence` [1,2] (B3865: before the first Hacker, ladder past a barrier).
- RA:
  - `ra-spread-your-germs` 30 infections.
  - `ra-i-am-defeated` defeat Nefarious.
  - `ra-limited-arsenal` Nefarious with only the OmniWrench, Shock Blaster, Nitro Launcher, N60 Storm and Plasma Whip (or upgrades).
  - `ra-i-don-t-suppose-you-play-drums` Biobliterator, game beaten.
  - `ra-a-true-hero` beat the game with 50 deaths or fewer.
  - `ra-lawrence-trophy` Lawrence trophy.
  - `ra-someone-dropped-this` the bolt.
  - `ra-charging-up` get Shield Charger.
  - `ra-turn-up-the-heat` buy Infernox.

### 35. Story cleanup (before the final fight, or after the warp back)
- Challenges that need later weapons: Chop Chop (Disc Blade), Sleep Inducer (Rift Inducer), The Other White Meat (Qwack-O-Ray); Qwarktastic needs both Championship Bouts (L6365-6370).
  - `arena-chop-chop` 4 rounds, Disc Blade only; 8,000
  - `arena-sleep-inducer` 6 rounds, Rift Inducer only, sleep gas
  - `arena-the-other-white-meat` 6 rounds, Qwack-O-Ray only
  - `arena-qwarktastic-battle` 100 rounds: Twins at 50, Scorpio at 100
- Floor trophies possible in the story:
  - `trophy-annihilation-nation-champion` all 31 challenges.
  - `trophy-friend-of-the-rangers` all Ranger parts.
  - `trophy-titanium-collector` 40 bolts.
  - `trophy-skill-master` 30 skill points.
- RA:
  - `ra-the-real-champion` Annihilation Nation Champion.
  - `ra-titanium-plated` all 40 bolts.
  - `ra-well-rounded` all 30 skill points.
  - `ra-professional` nanotech 100 (story cap).
  - `ra-shipped-out` everything from the ship vendor (paints unlock by skill point count, so after 30).
  - Skins (Titanium Bolts; costs from S001 L6829-6838, total 40):
    - `ra-if-you-wanna-build-a-snowman` Snowman 6
    - `ra-fancy-ratchet` Tuxedo 6
    - `ra-arch-insect` Buginoid 6
    - `ra-great-strategerist` Brainius 6
    - `ra-bugger-noid` "Bugged Robot" = Robo Rooster (6): the game's own skin text describes it as a bug-eyed robot (data.md P2-10)
    - `ra-i-remember-these-guys` Trooper 5
    - `ra-i-am-the-robot` Robo 5
    - `ra-huge-wardrobe` every skin. The skin table has 9 skins: 7 bought (40 Titanium Bolts in all), Old School Ratchet (earlier-game save only) and Constructobot (free once the 100% flag is set) (data.md P2-10). With no earlier saves Old School Ratchet cannot be had, so whether RA needs it is an open question (gate.md)

## C. Not tied to one planet

"Story" = first playthrough. "CM" = needs Challenge Mode.

### Weapons: V5 by use (Story)
Weapons level V1-V5 from kills; V5 renames the weapon (L332-367). Placement = earliest the weapon is owned.

| Id | Weapon → V5 |
|---|---|
| `ra-gun-goes-boom` | Shock Blaster → Shock Cannon |
| `ra-nuclear-launcher` | Nitro Launcher → Nitro Eruptor |
| `ra-life-is-like-a-hurricane` | N60 Storm → N90 Hurricane |
| `ra-quantum-of-solace` | Plasma Whip → Quantum Whip |
| `ra-suckin-machine` | Suck Cannon → Vortex Cannon |
| `ra-change-of-heart` | Infector → Infecto-Bomb |
| `ra-shocking` | Spitting Hydra → Tempest |
| `ra-enter-the-dreadzone` | Agents of Doom → Agents of Dread |
| `ra-sniper-specialist` | Flux Rifle → Splitter Rifle |
| `ra-randc2-could-never` | Lava Gun → Liquid Nitrogen Gun |
| `ra-these-fire-rockets-now` | Miniturret → Megaturret Glove |
| `ra-rpg-means-rocket-propelled-grenade` | Annihilator → Decimator |
| `ra-finally` | Holo Shield → Ultrashield Launcher |
| `ra-you-could-call-this-a-slice-of-life` | Disc Blade → Multi-Disc Gun |
| `ra-sucked-into-a-vortex` | Rift Inducer → Rift Ripper |
| `ra-one-of-nature-s-mysteries` | Qwack-O-Ray → Qwack-O-Blitzer (after Bugs to Birds) |
| `ra-bouncy-bouncy` | Bouncer → Heavy Bouncer |
| `ra-hot-plasma` | Plasma Coil → Plasma Storm |
| `ra-protector-of-the-future` | Shield Charger → Tesla Barrier (S001's Heat Street loop, L5735-5746) |

### Nanotech (Story)
- `ra-growing-lombax` 25.

### Challenge Mode (CM)
- Entering: new game from the credits; weapons, armour, bolts, Titanium Bolts, skill points, trophies, ship upgrades and skins are kept; Charge Boots, PDA, Bolt Grabber V2, Map-O-Matic and Nano-pak are kept (L7029-7051). Stronger enemies, Mega purchases at V5, RY3NO, bolt multiplier (L7053-7064, L7145-7172). Game data (data.md §5): arena first wins x10, VR first wins x20, Sewer Crystals 20,000 each (x10); arena and VR win counts, and probably the Sewer Crystals, reset with Challenge Mode, so they pay again. The OmniWrench is set to V4. Infernox is listed from the start.
- Mega prices (S001 L7101-7120, S002 agrees except Agents, see D). Mega → Giga → Omega by use.
- Omega upgrades:

| Id | Omega weapon |
|---|---|
| `ra-doctor-octagonapus` | Shock Cannon |
| `ra-vault-boy-special` | Nitro Eruptor |
| `ra-rock-you-like-a-hurricane` | N90 Hurricane |
| `ra-whipped` | Quantum Whip |
| `ra-fireball` | Vortex Cannon |
| `ra-manipulation` | Infecto-Bomb |
| `ra-electric-shock` | Tempest |
| `ra-dreadful` | Agents of Dread |
| `ra-360-no-scope` | Splitter Rifle |
| `ra-absolute-zero` | Liquid Nitrogen Gun |
| `ra-hands-free` | Megaturret Glove |
| `ra-bfg-means-big-fu` | Decimator |
| `ra-that-was-painful` | Ultrashield Launcher |
| `ra-cut-that-s-a-wrap` | Multi-Disc Gun |
| `ra-rift-apart` | Rift Ripper |
| `ra-that-s-ducked-up` | Qwack-O-Blitzer |
| `ra-weapon-goes-bouncy-bouncy` | Heavy Bouncer |
| `ra-supercell` | Plasma Storm |
| `ra-last-line-of-defense` | Tesla Barrier |

- RY3NO (3,000,000; five levels, V5 = RYNOCIRATOR): sold at **any** weapons vendor, Challenge Mode only (data.md P2-5); S002's Florana vendor is one of them (B1259):
  - `ra-ryno-for-your-robot` buy RY3NO.
  - `ra-a-weapon-so-deadly` RYNOCIRATOR.
- Bolts and multiplier: multiplier +1 per kill streak step to x20; any hit or death resets; green multiplier crate doubles for a short time, so x40 (L7145-7163).
  - `ra-bolt-crazy` x20.
  - `ra-bolt-maniac` x40.
  - `ra-rags-to-riches` carry 5,000,000 (also covers the RY3NO plus Megas at about 11.7 M total, L7129-7130).
- Nanotech: cap 200 in CM (L6648, L7078-7080).
  - `ra-nanotech-nology` 200.
- Floor trophies (CM):
  - `trophy-nano-finder` health 200.
  - `trophy-omega-arsenal` every weapon Omega and RY3NO V5.
- RA:
  - `ra-professional-weapon-master` Omega Arsenal trophy.
  - `ra-all-rounder` Constructobot skin for 100% (the in-game 100% includes the CM-only trophies).
  - `ra-vg9000-master` all 7 comics (5 + the Museum's 2) in one playthrough. Starting Challenge Mode resets the count, so all 7 go in the same Challenge Mode run: replay comics 1-5 as they are picked up again in that run, then the Museum's two once the Trophy Room opens.
  - `ra-legendary-lombax` every trophy, every non-mission gadget or item, every skin and ship upgrade, every vid-comic, in one playthrough. Only a CM run can hold the CM-only floor trophies, so this is a CM goal: replay all 7 comics in that run.
  - `ra-beyond-challenged` start Challenge Mode a second time (finish the first CM run).

## D. Disagreements and gaps

Status after data pass 2 (2026-12-22). **Settled** = the game data or an owner decision decides it; **open** = left for play.

| Topic | S001 | S002 / other | Status |
|---|---|---|---|
| Visit order after Daxx | Nation 2 → Phoenix (comic 3) → Obani Gemini → Blackwater → Holostar → Obani Draco (L883-909) | Nation 2 → Holostar → Obani Gemini → Blackwater → Obani Draco (B2704-2922; order inferred from headings, B2724) | **Open.** The planet-unlock code was not found (data.md P2-11). Route follows S001's numbered chart; confirm in play which planets the map offers. |
| Magnaplate price | 10,000 (L655, L1384) | 10,000 (B1987) and 20,000 (B1775) | **Settled: 10,000** (data.md T4). |
| Infernox availability | after Koros (L5697) | after the game is finished (B1799-1802) | **Settled:** listed once the Phoenix-under-attack visit (M57) has happened, so before Koros; in Challenge Mode from the start (data.md P2-8). |
| Agents of Doom vendor | Phoenix at M15 (L1867) | Annihilation Nation (B861-864) | **Settled: both.** Vendors share one list; Agents of Doom joins it once Annihilation Nation has been visited (data.md T2). |
| Disc Blade Gun vendor | Phoenix at M30 (L3027) | Obani Gemini (B980-983) | **Settled: S002.** It joins the list once the Obani Moons have been visited (data.md T2); a Phoenix purchase at M30 would need that visit first. |
| Holo Shield Glove | at M23 (L2495) | Tyhrranosis (B953) | Open (timing only): its listing needs a separate flag (data.md T2). |
| Agents of Dread Mega price | 660,000 (L7108) | 66,000 (B1406) | **Settled: 660,000** (data.md T1). |
| Reflect on How to Score | 25 (L1579, D-SP, RA) | 20 (B3458) | **Settled: 25** (D-SP). |
| Zap Back at Ya | 10 Mechs (L4740) | 10 Refractor kills (B3514); D-SP 10 enemies; RA 20 enemies | **Settled for the route:** do 20 to cover RA. |
| Monkeying Around | one wrench hit (L1849) | twice (B3448) | **Settled:** D-SP says hit him; route hits until the point pops. |
| Sewer crystal buyer | Waterworker/Plumber (L2246, L6587) | Al (B2384) | **Settled: the Waterworker** in the sewers, 2,000 each, 20,000 in Challenge Mode (data.md P2-2). |
| Sewer crystal count | 101 (L6528-6595) | — | **Mostly settled:** the sewers hold 99 crystal sources, and the Hit the Motherload check counts only those; 2 more objects of a crystal-holding class sit on Aquatos, making 101 (medium confidence; data.md P2-2). |
| Skins | Constructobot = 100% (L6838); costs total 40 | Constructobot 6 bolts; costs total 46 (B3750-3757) | **Settled: S001** (data.md P2-10). |
| Arena prizes and Challenge Mode pay | 10x in CM (L7061) | per-challenge figures | **Settled:** data.md P2-1 (base prizes, 33% and 10% repeats, x10 in CM). |
| VR prizes in Challenge Mode | 10x (L7061) | — | **Settled: 20x** (data.md P2-4). |
| RY3NO vendor | CM only (L7101) | Florana (B1259) | **Settled:** any weapons vendor, Challenge Mode only (data.md P2-5). |
| Nanotech cap in the story | 100 (L6648) | — | **Settled: 100**; pass 1's 99 was an off-by-one; the 10 boost flags are never set (data.md P2-7). |
| Nano-pak | secret Hypershot area (L4508) | same (B3131) | Open: the crash-site text also calls it a Turbo-Slider race prize (D-TX 3459). Both guides agree, so the route follows them. |
| Obani Gemini bolt 1 | Hypershot target + lava rock bridge (L3171) | Charge Boots + Hypershot (B3680) | Open (play). |
| First gauntlet name | Heat Street (L6263) | S002 calls Crispy Critter a repeat of the first course (B2207) | **Settled:** Heat Street is the first gauntlet; Crispy Critter is a separate one that needs it (data.md P2-1). |
| Museum | Metropolis 3 AM teleporter, Trophy Room (L6663-6713) | not mentioned | **Settled (owner):** Trophy Room, Challenge Mode. |
| Ranger prizes, Metropolis | listed (L4325-4360) | none stated | Open: mission logic is scripted per level and was not decoded (data.md P2-3); S001's figures stand. |
| Story replays before CM | — | — | Open (data.md P2-12). |

**No walkthrough covers:** `ra-the-cutting-room-floor`, `ra-to-extinction` (Florana Skreeducks), `ra-betrayal-of-the-false`, `ra-what-were-you-intended-for`, `ra-partying-only-allowed` (course start), `ra-i-m-one-of-you-guys-i-swear`, `ra-there-s-too-many-of-them-we-re-all-gonna-die` (route), the Museum race and comics, the Sly 2 demo's end, and `ra-bugger-noid`'s skin name.

## Check

Collectible ids: `titanium-bolt` 40, `skill-point` 30, `vid-comic` 7, `sewer-crystals` 1, `arena` 31, `ranger-mission` 22, `vr` 9, `trophy` 15 = 155. RA ids: 200. Each id appears once in sections B and C (script check in the Stage 2 report).
