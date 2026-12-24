# Stages — Ratchet & Clank: Size Matters (PSP, USA UCUS-98633 v1.01)

**Status: Stage 2 route research, 2026-12-24.** Merged from four pasted guides and the decoded disc data. **`data.md` is primary evidence and wins** wherever it holds the fact; §F lists every disagreement and how it was settled. Scope (intake.md): story, then Challenge Mode 1 (CM1), then Challenge Mode 2 (CM2) only as far as Chameleon armour and leftovers need. Hardcore Mode and multiplayer are out of scope.

**Reading the tags.**

| Tag | Source | Notes |
|---|---|---|
| `L123` | S001 snkupo v1.1 (`raw/S001-walkthrough-a-p01.md`), line | PSP-based walkthrough with full lists |
| `B123` | S002 mdawgig v1.00 (`raw/S002-walkthrough-b-p01.md`), line | Covers both versions, but the author says he does not own the PSP version (B4720-4721): treat its numbers as **PS2-port numbers** unless data agrees |
| `C123` | S003 Ratchet12345 v2.18 (`raw/S003-bolts-skills-armour-p01.md`), line | PSP + PS2; flags PS2-only items |
| `K123` | S004 cadman13 (`raw/S004-skill-points-p01.md`), line | Skill points only |
| `D§n` | `data.md` section n | Decoded from the owner's disc |
| `TX n` | disc text bank record n (`source-notes/data/tables/text_en.txt`, private) | Exact in-game names |
| `[n]` | number of guides that agree | |

Ids in **bold monospace** (`tb-…`, `sp-…`, `armour-…`) are the coverage.json collectible ids.

## A. Visit order (story)

Kind: **M** = forced by the story; **Opt** = optional on a story visit; **Rev** = return visit the player chooses. The ship can fly back to any visited planet (L390-392).

| # | Visit | Module | Unlocked by | Kind |
|---|---|---|---|---|
| 1 | Pokitaru (Jowai Resort) | LEVEL_01 | start | M |
| 2 | Ryllus (Vetega Jungle) | LEVEL_02 | Pokitaru done | M |
| 3 | Kalidon (Mechanoid Factory) + Skyboard races | LEVEL_03, LEVEL_22 | Ryllus map room | M (races 2-4 Opt) |
| 4 | Metalis (Junkyard LXIV) as Clank: arena, then Giant Clank space section 1 | LEVEL_04, LEVEL_15 | Mungo beaten | M (arena beyond the first challenge Opt) |
| 5 | Dreamtime (Ratchet's dream) | LEVEL_05 | Metalis space section | M |
| 6 | Medical Outpost Omega (Surgical Facility) + Skyboard races | LEVEL_06, LEVEL_23 | Dreamtime | M (Interior Decorating M, races 2-4 Opt; B4880-4883) |
| 7 | Rev: Metalis secret area (Polarizer) | LEVEL_04 | Polarizer | Rev |
| 8 | Challax: Giant Clank space section 2, then Technomite City | LEVEL_21, LEVEL_07 | MOO escape | M |
| 9 | Dayni Moon (Farming Cooperative) + Clank arena | LEVEL_08 | Challax | M (arena Opt) |
| 10 | Rev: Pokitaru for Do Cows Get Crabby? (Mootator) | LEVEL_01 | Dayni arena all won | Rev (B3404-3409) |
| 11 | Inside Clank | LEVEL_09 | Luna beaten | M |
| 12 | Quodrona (Clone Factory), final boss Otto Destruct | LEVEL_10 | Inside Clank | M (final) |
| 13 | High Impact Treehouse | LEVEL_24 | 25 skill points (cheat "Climb the Treehouse"), or the PSP clock at 2:42-2:47 AM at the Metalis secret area (L3056-3064; B5805-5809) | Rev |
| 14 | Challenge Mode 1, then Challenge Mode 2 | all | credits | §D, §E |

Planet numbers in D§3 match this order (Metalis 4, Dreamtime 5, MOO 6, Challax 7). The planet-unlock code was not decoded; the order is the same in both walkthroughs [2].

## B. Per planet (story)

Each planet lists: gear (D§6 vendor stock), titanium bolts, armour, skill points (D§9 conditions), side content, bosses, what needs a later gadget or return. Prices are D§4-6.

### 1. Pokitaru (Jowai Resort)

- Gear: Lacerator, Acid Bomb Glove, Hypershot from the start (L1537, L1546, L1820). Vendor: Concussion Gun 10,000 (D§6); S001 buys it on Ryllus (L393), which is only when it becomes affordable.
- Flow: training with Luna (high jump, long jump, strafing tutorials), bolt-crank bridge ends training, beach-house attack, Find the Girl, magnetic wall, zip slide, strafing cave, yellow raft ride between islets, roof scene (L268-380; B1413-1606).
- Titanium bolts (2) [3]:
  - **`tb-pokitaru-1`** top of the first magnetic wall: long jump to a ledge on the cliff left of the yellow zip circle (L350-353, L1898-1901; C132-135; B1553).
  - **`tb-pokitaru-2`** raft section: after the crab islet, the second islet with two huts, behind the left hut (L371-373, L1907-1909; C137-139; B1590).
- Armour: **`armour-wildfire-body`** on the bolt-crank bridge at the end of training [3] (L319-321; C723-726; B1067-1070). **`armour-wildfire-gloves`** outside the strafing cave by the vendor before the raft [3] (L363; C728-731; B1072-1074).
- Skill points:
  - **`sp-train-faster`** training section under 1:32 (D§9). Ends when Luna is taken (K109-118). Clear the enemies once, then rerun the course without them [3] (B1532-1536; K112-118; C365-369).
  - **`sp-dont-rock-the-boat`** raft section with no hits, from boarding the raft to the ship (K124-132; B3995-4006). Guides advise strong weapons or CM (C371-375).
  - **`sp-do-cows-get-crabby`** 26 crabs turned into cows with the Mootator/Armoogeddon (D§9). Needs the Mootator (Dayni arena). Story return works: crabs come back after leaving the planet (B3404-3409); CM's first visit has many crabs (C377-384; K136-140). Armoogeddon's exploding bull can kill crabs without counting (C382-384).
- Boss: none.
- Later returns: Do Cows (Mootator). CM1: Hyperborean Gloves. CM2: Chameleon Boots (§D, §E).

### 2. Ryllus (Vetega Jungle)

- Gear: vendor adds Agents of Doom 25,000 (D§6; S001 buys them on Kalidon, L581). Sprout-O-Matic from the professor (story; L414-416; B1690).
- Flow: drop from the landing pad, pygmy and cat fights, professor, bomb plant through a wall, ladder plant, launch plant, Hypershot gap, temple; Clank section (Gadgebots, BotFlinger, rolling stones, map room) (L386-482; B1612-1840).
- Titanium bolts (2) [3]:
  - **`tb-ryllus-1`** behind the ship: drop onto a stone ledge below (look first in first person) (L393-396, L1915-1917; C145-146; B1666).
  - **`tb-ryllus-2`** inside the temple, behind you when the launch plant lands you there (L435, L1923-1925; B1755); S003 places it by the grey wall you were launched through (C148-150): same spot.
- Armour: **`armour-sludge-boots`** after the first bomb plant opens the wall, turn back and bomb the cliff behind/opposite: small cave [3] (L1208-1209; C754-758; B1100-1105). **`armour-wildfire-helmet`** in the temple at the start of the Clank section [3] (L436; C718-721; B1062-1065).
- Skill points:
  - **`sp-bury-the-pygmies`** Bury Blossoms eat 4 Pygmy Tribesmen (D§9; B4033; K146). S003 says 5 in CM (C390-391; one source). S004: dying resets the count (K160-161). Spot: the last area before the Clank section, holding the Hypershot node (B1735-1740; K162-166).
  - **`sp-lights-camera-action`** destroy 10 floating cameras (D§9; [3] B1674-1678, C403-406, K168-172). They respawn.
  - **`sp-ship-it`** break every crate on the planet, including the crates in the Clank temple section (D§9; C408-412; K177-182; B4059-4065). S002 earned it on the first pass without the Box Breaker (B1817-1820).
- Boss: none.
- Later returns: CM1 Hyperborean Boots (§D).

### 3. Kalidon (Mechanoid Factory)

- Gear: vendor adds Scorcher 20,000. Mod vendor: Lock-On (Lacerator) 5,000, Wide Barrel 15,000 (D§6; L496-500, L1653-1665). CM adds Bounce, Explosive, Reflection, Sunflare, Hive Bomb (D§6).
- Skyboard races (LEVEL_22), all available on the first visit (L509-516; B1951-1991). Prizes from S001 and S002; the race prize data was not decoded (D§9):
  - **`skyboard-kalidon-learners-permit`** Learner's Permit: **Shrink Ray** (story-required) [2] (L2744-2747; B1951-1953).
  - **`skyboard-kalidon-speeding-ticket`** Speeding Ticket: bolts; 2,500 (B1959-1961; L2752 "Bolts").
  - **`skyboard-kalidon-tricky-air`** Tricky Air (TX 355): bolts; 3,500 (B1967-1969).
  - **`skyboard-kalidon-masters-challenge`** Master's Challenge: **`armour-sludge-gloves`** [3] (L1199-1202, L2759-2762; C750-752; B1975-1977).
- Flow: crater below the pad, road, Hypershot gap, factory entrance (Shrink Ray lock), assembly rooms, round elevator descent under attack, acid rise, Hypershot swing room over acid, magnetic-path room ("Gravity Boot sphere"), assembly line, boss (L488-606; B1847-2154).
- Titanium bolts (3) [3]:
  - **`tb-kalidon-1`** drop off the landing pad, follow the ledge round behind it: crater/rock (L492-494, L1931-1932; C156-158).
  - **`tb-kalidon-2`** left of the factory entrance behind a corner (L519-521, L1938-1939; C160-163; B2007).
  - **`tb-kalidon-3`** magnetic-path room ceiling. S001: from the entrance take LEFT-RIGHT-LEFT-RIGHT-LEFT-LEFT (L574-576, L1945-1948); S003: climb the right wall, then right at the intersection (C165-172); S002 B2082. Same bolt, two path descriptions.
- Armour: **`armour-wildfire-boots`** top of the round elevator after the acid climb [3] (L544-546; C733-736; B1076-1080). **`armour-sludge-body`** on the bridge after Mungo [3] (L604; C746-748; B1092-1094).
- Skill points:
  - **`sp-explosive-ordnance-disposal`** clear every remote bomb in the magnetic-path room; walk the paths, then pick off leftovers from the entrance (Sniper Mine helps but is a Challax weapon) (D§9; K187-196; B2084-2088; C418-423).
  - **`sp-super-lombax`** 25 kills in a row without a hit; S002 got it on the elevator descent (B2025-2030); dying resets (K199-206).
  - **`sp-be-a-cool-skyboarder`** win any race without boost; the red floor pads are allowed; use Learner's Permit [3] (K209-218; B4100-4109; C431-434).
- Boss: **Mungo** (L584-602; B BSMN). Agents of Doom recommended.
- Later returns: CM2 Chameleon Body Armour (after Mungo; §E).

### 4. Metalis (Junkyard LXIV), as Clank; Giant Clank space section 1

- Clank arena (story starts with Buzzsaw Blitz, then optional; L612-633; B2162-2446). 15 challenges, 3 categories × 5. Prizes 1,000 / 2,000 / 3,000 / 4,000 / 5,000 bolts by position; the 5th in a category also gives armour where listed; an armour prize already owned turns into bolts (D§9). S001 adds that repeat wins pay less (L2089-2090).
  - Destruction Derby: **`clank-metalis-buzzsaw-blitz`**, **`clank-metalis-charge`** (CHARGE!), **`clank-metalis-electric-boogaloo`**, **`clank-metalis-showdown`** (Showdown!), **`clank-metalis-smasherbots-revenge`** → **`armour-crystallix-helmet`** (TX 1013-1017; D§9; L1215-1216; C764-766; B2241-2246).
  - Gadgebot Toss: **`clank-metalis-little-league`**, **`clank-metalis-varsity-bracket`**, **`clank-metalis-collegiate-division`**, **`clank-metalis-professional-level`**, **`clank-metalis-the-uber-finals`** → **`armour-crystallix-gloves`** (TX 1025-1029; D§9; L1229-1230; C772-774; B2325-2330).
  - Gadgebot Survival: **`clank-metalis-take-two-for-the-team`**, **`clank-metalis-bridge-the-gap`**, **`clank-metalis-of-trapeze-and-teleporters`**, **`clank-metalis-brain-trip`**, **`clank-metalis-nigh-impossible`** → **`armour-sludge-helmet`** (TX 1038-1042, 1047; D§9; L1186-1188; C742-744; B1088-1090).
- Skill points:
  - **`sp-shutout`** win a Gadgebot Toss with no opponent goals; Little League (5 goals) [3] (K221-229; B4119-4124; C440-442).
  - **`sp-ultimate-gladiator-metalis`** all 15 Metalis challenges [3] (K248-254; B2434-2438).
  - **`sp-terror-of-the-skies`** over 600 points in the Giant Clank section (D§9; [3]); CM: over 950 (C444-445; K232-245; B4134-4141). Use missiles on crowded screens; the boss is worth 100 (K238-241).
- Giant Clank space section 1 (LEVEL_15): rapid fire unlimited, missiles earned by kills; mini-boss Technomite Dreadnaught (L644-681; B2454-2493). Prize **`armour-electroshock-gloves`**, collected automatically [3] (L681, L1255-1262; C793-796; B1146-1149).
- Titanium bolt (1): **`tb-metalis-1`** needs the Polarizer (MOO). Polarize the round grate behind/near the ship, ride the conveyor course (spike walls, fire walls, hover bots, Hypershot gaps, a vendor on the way), bolt on an isolated platform; a teleporter there returns to the ship and stays usable (L1993-1997; C178-196; B2889-2906). This secret area is also the Treehouse clock-teleporter site and a crate bolt farm (B5973-5980).
- Later returns: Polarizer bolt (§B7); arena prizes are winnable later in any playthrough (B4640-4642).

### 5. Dreamtime

- Gear: vendor adds Suck Cannon 30,000 (D§6; L694).
- Flow: stepping stones, sky-hole birds, mimic plants and nodes, three moving parasols, saw-cut flight pad, Clank-head waves, mirrors, wall jump by the waterfall, portal chain over giant bolts, Giant Clank (L688-741; B WLRD 2575-2672).
- Re-entry: the bed on MOO, by the Skyboard racer, re-opens Dreamtime (L196-199; B2876-2877).
- Titanium bolts (3) [3]:
  - **`tb-dreamtime-1`** on the first of the three moving parasols, Hypershot the node straight above (first person) onto the hat top; act fast, the parasol falls (L703-707, L1954-1958; C202-205; B2580).
  - **`tb-dreamtime-2`** left of the building with the first mirror, past the checkpoint (L717-718, L1964-1965; C207-208; B2606).
  - **`tb-dreamtime-3`** the floating bolt behind the first black portal by the vendor: shoot it (or the blue crab that floats in front of it) in first person, then cross the collapsing path; one try per attempt, reload the in-game save on a miss (L729-733, L1971-1975; C210-223; B2639).
- Armour: **`armour-crystallix-body`** after the Giant Clank fight [3] (L740-741; C768-770; B1117-1120).
- Skill points:
  - **`sp-night-terrors`** last-island waves (giant bolts and portals, Dr. Qwarks and birds) under 0:45 (D§9; K269-286; C466-471; B2623-2628). Portal spawn spots must be learned.
  - **`sp-friends-dont-hurt-friends`** Giant Clank fight with no hits (D§9). S002: only once per playthrough; save before (B4162-4168).
- Boss: Giant Clank (dodge only; L739-741; B2655-2665).
- Later returns: CM1 Hyperborean Body Armour on the saw-cut flight pad (§D).

### 6. Medical Outpost Omega (Surgical Facility); Skyboard races

- Weapons confiscated: recover Lacerator, Concussion Gun, Acid Bomb Glove, then the rest from a box (L747-755).
- Vendor adds Bee Mine Glove 50,000, **Bolt Grabber** 5,000, **Box Breaker** 20,000 (D§5, D§6; L758-763).
- Flow: Clank turret sections, wall jumps, then a 4:00 escape timer, wall-jump room, final lock, ship (L747-777; B2691-2827).
- Armour: **`armour-crystallix-boots`** outside the door Ratchet opens after the first turret section, as the timer starts [3] (L768; C776-778; B1126-1129).
- Titanium bolt (1): **`tb-moo-1`** escape wall-jump room: at the top turn around (L771-773, L1981-1987; C232-234). If missed, after the station blows up it sits behind the debris by the Dreamtime bed near the ship (L1983-1987; C229-230; B2876-2880). Not missable.
- Skyboard races (LEVEL_23) outside after the escape (L779-786; B4963+):
  - **`skyboard-moo-interior-decorating`** Interior Decorating: **Polarizer** (story-required) [2] (L2764-2767; B4880-4883).
  - **`skyboard-moo-danger-high-voltage`** Danger, High Voltage: bolts; 5,500 (B list; L2772).
  - **`skyboard-moo-the-vortex`** The Vortex: bolts; 7,000 (B list; L2777).
  - **`skyboard-moo-vertigo`** Vertigo: **`armour-electroshock-boots`** [3] (L1268-1269, L2779-2782; C798-800; B1151-1153).
- Skill point: **`sp-be-an-awesome-skyboarder`** "master challenge" under 3:25. The game files it under MOO (D§9, skill point table group 6), as do S001, S003, S004 and the RA text. S002 alone says Kalidon's Master's Challenge after MOO (B2882-2887). Which MOO race counts is not decoded; the tips describe a DNA-like twisting track ending in floating asteroids, which fits a space track (C484-498; K288-302). A boost-and-fall shortcut at the end respawns you at the finish (C489-498; K296-301); exploit status in §G.
- Later returns: CM2 Chameleon Gloves at the top of the escape wall jump (§E).

### 7. Metalis return (Polarizer)

- **`tb-metalis-1`** (see §B4). Do it right after MOO [2] (L784-786; B2889-2906).

### 8. Challax: Giant Clank space section 2, then Technomite City

- Arrival offers two paths: "Smash the Technomite Orbital Facilities" (Giant Clank) and "Go to Technomite City" (L793-796, L830-834).
- Giant Clank space section 2 (LEVEL_21): Dreadnaught mini-boss with launched fighters; prize **`armour-electroshock-body`**, collected automatically [3] (L799-827; C788-791; B1141-1144).
  - **`sp-no-more-varmints`** over 1,535 points (D§9; [3] K330-341, B4241, C527-528); CM: over 2,000 (C527-528; K330; B4243). S004 got it once the counter passed the target, without finishing (K338-341).
- Technomite City (LEVEL_07). Vendor adds **Sniper Mine** 50,000 and **PDA** 50,000 (D§5-6; L838). Mod vendor (behind the polarizer laser gate): Lock-On (Concussion) 5,000, Charge Up 50,000, Epoxy 50,000, Acid Burn 30,000, Double Barrel 30,000, Worker 5,000; CM adds Multi Launcher 2,000,000, Smart Reflector 750,000, Pierce 1,250,000 (D§4, D§6; L845-847).
- Flow: hovercar, lock, polarizer suitcase magnet, chair room with baggage belt, trucks, Otto statue, mimic ladder and bomb plant, statue toppled, elevator ride under attack (the "enemy segment"), zip-line, power plants, burning path chase, Dropship boss (L836-896; B2911-3110).
- Titanium bolts (3) [3]:
  - **`tb-challax-1`** drop to the ledge round the landing pad, follow it down a ramp (L2003-2004; C240-241; B2934).
  - **`tb-challax-2`** chair room after the suitcase magnet: baggage belt on the left; wait for the bolt to ride out (L843-844, L2010-2012; C243-247; B3023).
  - **`tb-challax-3`** atop the ladder plant, punch a bomb into the dark wall behind you (back toward where the plant came from), not at the statue (L857-859, L2018-2021; C249-252; B3044).
- Armour: **`armour-electroshock-helmet`** on the bridge that appears after the Dropship [3] (L893, L1243-1245; C784-786; B1137-1139).
- Skill points:
  - **`sp-take-them-down-a-shock`** 23 Shock Troopers without dying; first visits have more troopers; the Dropship's sweeping laser can kill troopers for you (C504-516; K304-316; B3056-3058).
  - **`sp-high-tech-weapons-master`** the elevator-ride enemy segment without Lacerator, Acid Bomb Glove, Concussion Gun, Shock Rocket, Laser Tracer, Sniper Mine or RYNO (D§9); awarded at the zip-line (K318-328; B3051-3066; B4219-4233).
- Boss: **Dropship** (respawning ammo crates on two pads; L878-896).
- Later returns: CM1 Hyperborean Helmet by the toppled Otto statue (§D, §F).

### 9. Dayni Moon (Farming Cooperative)

- Vendor adds **Shock Rocket** 55,000 and **Map-O-Matic** 50,000 (D§5-6). S001 lists the Shock Rocket "since Dayni Moon" (L1610). Mootator 0 bolts: not sold; prize for winning every Dayni arena challenge [2] (L905-907, L1622-1623; B3394-3402; D§4 price 0, absent from D§6).
- Clank arena (portal by the ship; L904-907; B3132-3402). Same prize ladder as Metalis (D§9):
  - Destruction Derby: **`clank-dayni-welcome-to-dayni`**, **`clank-dayni-round-up`**, **`clank-dayni-variety-is-shocking`**, **`clank-dayni-tom-sawyer`**, **`clank-dayni-smasherbot-returns`** (5,000 bolts; no armour) (TX 1048-1052; D§9; L list).
  - Gadgebot Toss: **`clank-dayni-hay-re-we-are`**, **`clank-dayni-tri-bomb-tournament`**, **`clank-dayni-around-the-bend`** (TX "A-rooouund the Bend"), **`clank-dayni-the-thin-bouncy-line`**, **`clank-dayni-the-ultimate-showdown`** → **`armour-megabomb-gloves`** (TX 1068-1072; D§9; L1289-1290; C814-816; B1169-1171).
  - Gadgebot Survival: **`clank-dayni-twos-a-crowd`**, **`clank-dayni-reverse-into-victory`**, **`clank-dayni-emergency-bridge`**, **`clank-dayni-leap-of-faith`**, **`clank-dayni-infinite-improbability`** → **`armour-megabomb-boots`** (TX 1058-1062; D§9; L1296-1297; C818-820; B1173-1175).
  - **`sp-ultimate-gladiator-dayni`** all 15 Dayni challenges [3] (K343-350; B3394-3396).
- Day/night cycle: sheep become Angry Rams at night; plants do not grow at night (L911-914).
- Flow: building with two plant beds, silo (lock + bounce plant), ledge, cutter barn, Luna boss (L909-966; B3129-3543).
- Titanium bolts (2) [3]:
  - **`tb-dayni-1`** first building: dark-blue plant in the bed nearest the building, light-blue in the other; climb the flowers to the ledge above the doorway / roof (L916-921, L2027-2032; C258-264; B3457-3460).
  - **`tb-dayni-2`** silo past the long glide: unlock it, grow the light-blue plant inside, bounce high (3-4 bounces) to a platform over the door (L929-931, L2038-2040; C266-273; B3489).
- Armour: **`armour-megabomb-helmet`** atop the ledge by the silo, before the cutter barn [3] (L935-936; C806-808; B1161-1163).
- Skill points:
  - **`sp-wool-protest`** finish the planet without killing an Angry Ram; sheep by day may be killed; Mootator does not count as a kill (C542-549; K352-359; B4269-4276). Awarded at the end of the planet (B3538-3540).
  - **`sp-bouncy-bouncy-bouncy`** 10 high jumps in a row on a bounce plant, pressing jump on each landing (K361-369; B3451-3455; C551-554).
- Boss: **Luna** (chase, harvester, flashing sparks, acid bombs; L940-966).
- After the arena: return to Pokitaru for **`sp-do-cows-get-crabby`** (§B1).

### 10. Inside Clank

- Vendor adds **Static Barrier** 65,000 (D§6; L976). Not refillable from the PDA (L1630-1631).
- Flow: security guard, zip-wire, wall-jump corridor, fan rooms, chip room, heart (repair with the Polarizer), then Clank's head (escape: magnet sticks, nodes, laser rooms), exit through the mouth (L972-1038; B3566-3751).
- Titanium bolts (2) [3]:
  - **`tb-inside-clank-1`** at the bottom of the zip-wire, behind the ladder that leads back up (L978-979, L2046-2048; C279-282; B3606).
  - **`tb-inside-clank-2`** dark corridor past the zap bots: wall jump between the darker wall strips to a high platform, or climb the wall lights (L982-984, L2054-2057; C284-315; B3617).
- Armour: **`armour-megabomb-body`** at the end, reached by steering a polarized magnet platform past laser pillars, approaching from the right (L1029-1035; C810-812; B1165-1167).
- Skill points:
  - **`sp-ratchet-just-ratchet`** wrench only from the ship to the heart repair (K383-393; B4312-4318; B3660-3665).
  - **`sp-not-the-shock-of-me-now`** no health lost in Clank's head, from the security bot reboot scene to the exit chute (K371-381; B4300-4304; B3743-3746). Shield damage is fine; damage in the one lock mini-game does not count (C565-571).
- Boss: none.
- Later returns: CM2 Chameleon Helmet at the start (§E).

### 11. Quodrona (Clone Factory); final boss

- Vendor adds **Laser Tracer** 85,000. Mod vendor: Lock-On (Shock Rocket) 5,000, Spitfire 15,000, Launcher 20,000, Split Beam 25,000, After Shock 25,000; CM adds Mirage 1,250,000, Ricochet 500,000 (D§4, D§6; L1045-1047).
- Flow: turrets, clone rooms, lava room, rising pillars, training dolls, box room, red button, Otto encounter 1 (3-minute clone arena), chase, Giant Clank vs Otto, Otto Destruct (L1044-1125; B3758-3967).
- Titanium bolt (1): **`tb-quodrona-1`** box room with clones in boxes: lower-left corner, up the boxes (L1066-1068, L2063-2064; C321-324; B3854).
- Skill points:
  - **`sp-elite-annihilation`** over 70 Elite clones in the 3-minute arena; both clone types count (K396-404; C588-592). Repeatable: jump off the arena edge before the timer ends to retry (B3871-3882).
  - **`sp-storm-the-front`** enemy portion under 1:45: clear it, return to the start, rerun empty [3] (K408-415; C594-603; B3910-3914). S003: from the blue room (clones vs dummies) to the big red button room (C597-599).
- Bosses: Otto (survive), chase, Giant Clank vs Otto, **Otto Destruct** (L1073-1125; B3901-3967).
- After the credits: Challenge Mode is offered (L1127-1137). A warp back to before Otto Destruct is reported (intake-findings §4, Fandom; not in S001/S002).

### 12. High Impact Treehouse (LEVEL_24)

- Entry: cheat "Climb the Treehouse" at 25 skill points, or the teleporter that appears in the Metalis secret area when the system clock reads 2:42-2:47 AM [2] (L3056-3064; B5805-5809; D§9 cheat table).
- Contents: dev signs, concept art, a shelved turret glove (S001 "CUT", S002 "Turret Launcher"; data: gadget 14 Mini-Turret Glove row named "CUT", class `TreehouseTurretPickup`), a cut wrench clone, Otto bulldozer test, a grind lock, and a TV with **secret Clank Challenges** (L3066-3071; B5799-5838; LEVEL_24 strings).
- Secret Clank Challenges: S002 (PS2-based) describes four Gadgebot Survival puzzles, 10,000 bolts each, with emoticon names (B5836-5958). The PSP disc has the arena, challenge menu and Gadgebot Survival classes in LEVEL_24 and **five** emoticon names in the text bank, `^_________^`, `(>'.')>`, `("\(.:...:.)/")`, `\m/>_<\m/`, `<'U(:;;:::::::;;)~`, each with a placeholder description (TX 1078-1087). Coverage carries the first four: **`treehouse-challenge-1`**…**`-4`**. S002 gives a step solution only for the fourth (B5923-5954).
- Warning: S001 says using the Sprout-O-Matic in the Treehouse freezes the game (L3069-3071).

## C. Not tied to one planet

- **Weapons and V4** (D§4): XP is per level, and kill XP is multiplied by the planet gap between the current planet (+10 in CM) and where the weapon was got, capped at a third of the level's requirement (reading in systems.md; data.md's summary line reads it the other way). Every weapon should reach V4 in the story, because Titan versions can only be bought for weapons at V4 [3] (L214-217, L240-242; B4647-4652). RYNO has 4 levels only (RYNO → RYNOCERATOR).
- **Nanotech**: from hero XP; story cap 50 (229,500 XP), CM cap 75 (488,250 XP) (D§8). **`health-50`**, **`health-75`**.
- **Gadgets and items** (D§5): Hypershot (start), Sprout-O-Matic (Ryllus), Shrink Ray (Kalidon race), Polarizer (MOO race), Grind Boots (story; price 0, the acquisition point is not described by the guides; gap), Bolt Grabber 5,000 and Box Breaker 20,000 (MOO), PDA 50,000 (Challax), Map-O-Matic 50,000 (Dayni).
- **Skins** (D§9): bought with titanium bolts in Special → Skins. Data: Tropical Vacation 4, Super Incognito 4, Plundering Pirate Captain 6, Ratchetzilla 6 (= 20). S001 and S003 list only three PSP skins (16 bolts, 4 spare) (L1890-1892, L2071-2080; C330-345). See §F.
- **Cheats** (D§9): 13 in scope by skill point count; Hardcore Mode excluded.

## D. Challenge Mode 1 (second playthrough)

Starts from the end-of-game prompt; the story replays with tougher enemies (D§8 CM-4). Carried over: weapons, armour, bolts, skill points (TX 1583 via D§8 CM-8); S002 adds titanium bolts and health (B4629-4632). Gadget carry-over is not stated by any source (gap).

- **Vendor**: RYNO **9,999,000** at Pokitaru's vendor list (CM only) (D§4, D§6); S001: buy Titans and RYNO from any vendor in CM (L240-245). 10 CM mods (D§6, list in §B3, §B8, §B11). Titan upgrades for each V4 weapon (prices D§4): 250,000 ×6 (Lacerator, Concussion, Acid Bomb, Agents, Bee Mine, Scorcher), Static Barrier 2,500,000, Shock Rocket 1,250,000, Sniper Mine 500,000, Laser Tracer 3,000,000, Suck Cannon 300,000, Mootator 1,500,000 (= 10,550,000). Where the Titan option appears in the vendor UI was not traced (D§11).
- **Bolt multiplier** to ×12 by kills without a hit; any hit resets it (D§8 CM-1/2; L254-259; B4634-4638). Crates pay ×2 in CM (D§8 CM-3).
- **Hyperborean armour** (playthrough ≥ 1; D§7 `playthroughReq`) [3]:
  - **`armour-hyperborean-gloves`** Pokitaru: past the top of the first magnetic wall, at/by the zip wire right of tb-pokitaru-1 (L1315-1318; C837-839; B1195-1197).
  - **`armour-hyperborean-boots`** Ryllus: at the temple before the Clank section (S001 platform outside the temple L1322-1325; S002 floating in front of the temple where Clank enters B1199-1202; S003 just before the Clank part C841-843).
  - **`armour-hyperborean-body`** Dreamtime: on the saw-cut flight pad (C833-835; B1190-1193; S001 "in front of the airpad … before it disappears", L1308-1311, matches the same pad, cf. L710-712).
  - **`armour-hyperborean-helmet`** Challax: at the toppled Otto statue's head (S001 L1301-1304 top of the statue; S002 B1186-1188 on his head; S003 C828-831 behind a grind-locked door near Otto's head). Open on the exact spot (§F).
- **Skill points best left to CM1** (sources' advice): Do Cows Get Crabby? (more crabs; C379-381; K138-140; B4016-4018), Terror of the Skies (>950 in CM) and No More Varmints! (>2,000 in CM) are possible in the story at lower thresholds; take them in the story where the lower target applies (§G).
- **Health**: CM cap 75 (D§8). **`health-75`** needs 488,250 hero XP total.
- **Titan levels**: each Titan levels T1→T4 (V5→V8) by XP (D§4 thresholds). RYNO levels to V4 (RYNOCERATOR) with 85,000 / 350,000 / 999,000 XP.

## E. Challenge Mode 2 (third playthrough, partial)

Start a new Challenge Mode from the CM1 ending (playthrough counter 2; D§8). Enemy factors and the health cap are the same as CM1 (D§8 CM-9). Needed for Chameleon (playthrough ≥ 2; D§7) [3]:

- **`armour-chameleon-helmet`** Inside Clank: just ahead at the start (L1329-1331; C851-853; B1214-1216).
- **`armour-chameleon-body`** Kalidon: after Mungo (L1335-1337; C855-857; B1218-1220).
- **`armour-chameleon-gloves`** MOO: top of the escape wall jump between two blue walls, before the last room/grind lock (L1341-1345; C859-862; B1222-1225).
- **`armour-chameleon-boots`** Pokitaru: on a metal platform after the last raft, near the end of the level (S001 L1349-1352, S003 C864-867) vs on the training bridge (S002 B1227-1230). Open (§F).

Route implication: CM2 must replay Pokitaru (start), Kalidon (Mungo), MOO (escape) and Inside Clank at least. Kalidon and MOO and Inside Clank are story-gated, so CM2 runs from the start through Inside Clank; Quodrona only if something is still missing (Titan levelling can finish anywhere).

## F. Disagreements and gaps

**Settled** = data or majority with no data against; **open** = to confirm while playing.

| Topic | Sources | Status |
|---|---|---|
| Concussion Gun vendor | S001 buys on Ryllus (L393); S001 list "beginning" (L1556) | **Settled:** on the vendor from Pokitaru, 10,000 (D§6). |
| Agents of Doom vendor | S001 buys on Kalidon (L581); list "Ryllus" (L1565) | **Settled:** from Ryllus (D§6). |
| More Cowbell threshold | 8 (L3004); 9 (C637) | **Settled: 8** (D§9). |
| Bolt multiplier kills to ×12 | 36 (Fandom, intake-findings §4) | **Settled: 50 kills** (D§8 CM-1: 1+1+2+3+3+5+5+6+6+8+10). |
| Kalidon race 3 name | data.md §9 said "Sticky Air" | **Settled: Tricky Air** (TX 355; L2754; B1967); data.md typo fixed 2026-12-24. |
| Be An Awesome Skyboarder | MOO "master challenge" (D§9 group, L2903, C479, K288, RA) vs Kalidon Master's Challenge (B2882-2887) | **Settled: MOO.** Which MOO race (likely Vertigo, the last) is **open**. |
| Skins | 3 PSP skins, 16 bolts, 4 spare (L1890-1892, L2077-2079; C332-345) | **Open:** data has a 4th, Super Incognito, 4 bolts (D§9, TX 4021), total 20. Check Special → Skins on the disc. |
| Dan skin | online 10 wins (L2080, B4716-4718); all 20 bolts (PS2, B4724; Fandom) | Out of scope (multiplayer); the PSP text is in multiplayer context (TX 2583). |
| Bury the Pygmies count | 4 (D§9, B4033, K146); 5 in CM (C390-391) | **Settled for story: 4.** CM count open (one source). |
| Lights, Camera, Action! | 10 (D§9, all guides) | **Settled: 10.** The PS2 RA text says 11. |
| No More Varmints! | 1,535 story, 2,000 CM (D§9 story; C527, K330, B4241-4243) | **Settled for story** (data). CM 2,000 is guides only. RA (PS2) says 1,900. |
| Terror of the Skies | 600 story, 950 CM (D§9; C444, K232, B4132-4134) | **Settled for story.** CM 950 guides only. |
| Hyperborean Helmet | top of statue (L1303, B1188) vs behind a grind-locked door near Otto's head (C830) | **Open:** search both. |
| Chameleon Boots | after the last raft (L1351, C866) vs training bridge (B1229) | **Open:** majority after the last raft. |
| Hyperborean Boots / Body | wording differs | **Settled:** same spots (temple front; saw-cut pad). |
| Dayni arena prizes | S002 marker "Sludge Mk. 9 Helmet" (B3400) | **Settled:** Infinite Improbability gives Mega-Bomb Boots (D§9; L1296; C820); B3400 is a typo. |
| Mootator source | all-Dayni-challenges prize (L1622, B3394-3402) | **Settled** (consistent with D§4 price 0 and no vendor entry); the award code was not traced. |
| Treehouse Clank Challenges | absent from S001 (PSP); 4 in S002 (PS2) | **Settled: exist on PSP** (LEVEL_24 classes, TX 1078-1082). **Open:** 4 or 5 playable (5 names on disc). |
| Grind Boots | data item 22, price 0 | **Gap:** no guide says where it is given (presumably story; no step depends on it). |
| CM carry-over of gadgets | not stated | **Gap:** check on CM1 start. |
| Bolt cap | not found | **Gap:** CM purchases total about 28.1M bolts (§systems); confirm no cap below that. |
| Giant Clank section replay | S004 implies retrying (K232-245) | **Open:** how to re-enter the space sections in the same playthrough (Metalis pad, Challax path menu) is not described. |
| Clank temple crates on a Ryllus revisit | S002 "run through the level again" (B4064-4065) | **Open:** whether the Clank temple section can be replayed for missed crates. |
| Friends Don't Hurt Friends | once per playthrough (B4166-4168) | Accepted (one source); save before the fight. |

## G. Notes for route design

- Story run can earn 23-25 skill points (S002 did all 25 in the story, B1536-3914), but Do Cows needs a Pokitaru return after Dayni, and Awesome Skyboarder needs MOO's races mastered.
- Thresholds are lower in the story for the two Giant Clank skill points (600, 1,535) than in CM (950, 2,000): attempt them in the story.
- Do the RA-higher counts where cheap (5 pygmies, 11 cameras, over 1,900 points) if the owner counts the PS2 set.
- The Awesome Skyboarder fall-respawn shortcut (C489-498; K296-301) is called a "glitch" by S004. Under the exploit policy it looks like an unintended shortcut (respawn placing you past the course), so the route assumes a clean run; owner decides at the gate.
- Train Faster and Storm the Front: clearing enemies, then rerunning is intended play (respawn rules), not an exploit.

## Open questions for the gate

1. **PS2 RetroAchievements set**: count it (102 of 105 exist on PSP in the same form, 3 have higher PS2 numbers, see coverage.json) or not? It cannot be unlocked on the PSP disc, so it would be ticked by hand only.
2. **Super Incognito skin**: the disc table lists it (4 titanium bolts); two PSP guides do not. Accept "check in the Skins menu while playing" as a `verify`?
3. **Treehouse secret challenges**: four are documented (PS2 guide), five names are on the disc. Accept 4 in coverage plus a `verify` for a fifth?
4. **Awesome Skyboarder shortcut**: route only a clean sub-3:25 run (assumed), or allow the respawn-at-finish fall?
5. **Hardcore Mode cheat**: confirm it stays excluded from cheats coverage (listed with an exclusion reason).
6. **Dan skin**: confirm excluded as multiplayer-only.
7. **CM2 extent**: route CM2 only through Inside Clank (Chameleon) and stop, finishing Titan V8 and health 75 wherever convenient?
8. **Treehouse via clock**: not needed if 25 skill points come first; confirm no PPSSPP clock change is routed.
