# Stages — Secret Agent Clank (PSP, USA UCUS-98697 v1.01)

**Status: Stage 2 route research, 2026-12-24; S005, Q01 and W02 folded in the same day.** Built from the decoded disc data, the pasted guides and the RetroAchievements set. **`data.md` is primary evidence and wins** wherever it holds the fact; §F lists every disagreement and how it was settled. Scope (intake.md): story, then one full Challenge Mode run. Hardcore Mode is out of scope. StrategyWiki (S002) has no walkthrough, so **no second full walkthrough exists**: every stage rests on **validated game data plus one walkthrough** (S001), with S003, S004, W01, the RA set and now the falconesque Weapon Guide (S005) as cross-checks. S005 was written on the **North American PS2 port** (S005 L3-6, L21-23); where it overlaps the PSP data it agrees except where §F says otherwise, and its PS2-only notes are kept apart (§G).

**No enemy levels exist in this game.** There is no level field on enemies and no difficulty menu. Clank and Ratchet each have a hero level that only raises max health (D§6). Challenge Mode makes enemies hit harder and take more damage (C67-69). The enemy notes below list types and threats only.

**Reading the tags.**

| Tag | Source | Notes |
|---|---|---|
| `D§n` | D01, `data.md` section n | Decoded from the owner's disc |
| `TX n` | D01 text bank record n (`source-notes/data/tables/text_en.txt`, private) | Exact in-game mission and menu names |
| `L123` | S001 RyanHennessey walkthrough v1.4 (`raw/S001-walkthrough-a-p01.md`), line | Full story but terse; bolts complete, skill points only to Asyanica, alien codes only to Mountainside Ascent |
| `K123` | S003 n0m4ds0ul Skill Point FAQ v1.08 (`raw/S003-skill-points-p01.md`), line | All 65 skill points, in story order |
| `C123` | S004 beebopbooty Alien Code FAQ v1.2 (`raw/S004-alien-codes-p01.md`), line | All 27 codes, Challenge Mode notes |
| `W123` | W01 wiki titanium bolt page (`raw/W01-wiki-titanium-bolts-p01.md`), line | All 23 bolts |
| `RA#n` | R-A01 RetroAchievements set 2758 (`source-notes/data/ra-psp-set.json`), achievement n (1-189) | Mission names and feats; the set is built on the PAL disc, the USA hash is not supported (relay P02) |
| `S005 L123` | S005 falconesque Weapons, Gadgets and Items Guide v1.0 (`raw/S005-weapon-guide-p01.md`), line | Where every weapon, gadget, mod and keycard comes from; Titan/Proto prices; Challenge Mode changes. Written on the NA PS2 port |
| `Q01 L12` | Q01 GameFAQs Q&A 31178 (`raw/Q01-gamefaqs-dallas-chalice-p01.md`), line | Chalice of Power use |
| `W02 L12` | W02 wiki game page (`raw/W02-wiki-game-page-p01.md`), line | Overview, stealth bonus, PS2 port differences |
| Gate | `D+1` = validated data plus one walkthrough; `2` = two sources agree | per stage |

## A. Mission order (story)

The game's own mission list (TX 5501-5599) has **50 entries**: **39 story objectives** and **11 optional "complete all" entries**, over 30 playable levels plus the Treehouse (D§3). The Case Files menu groups the same levels by hero: Ratchet (5 prison arenas), Clank (10 levels), Qwark (5 chapters), Gadgebots (3), Special Missions (7 rhythm, vehicle and Giant Clank levels plus the HIG Treehouse) (TX 5601-5636). Story order is the TX order; S003's section order (K40-76), S001's mission order (L146-489) and the RA story achievements RA#1-23 all agree with it.

Hero: **C** Clank, **R** Ratchet (prison arena), **G** Gadgebots, **Q** Qwark, **V** Clank vehicle, **Rh** Clank rhythm, **GC** Giant Clank. Opt = optional.

| # | Planet / chapter | Mission (TX) | Lv (D§3) | Hero | RA story feat |
|---|---|---|---|---|---|
| 1 | Boltaire | Escape the Ravine (5501) | 1 Outside, Boltaire | C | |
| 2 | Boltaire | Get Inside the Museum (5503) | 1 | C | |
| 3 | Boltaire | Not The Guided Tour (5505) | 1 | C | |
| 4 | Boltaire | The Night Fox (5507), Gem Wing laser rhythm | 2 Main Halls | Rh | RA#46 (Jet Boots, then Gem Wing) |
| 5 | Prison Planet | Life In Prison (5509) | 3 Max-Security Cells | R | RA#2 |
| — | Prison Planet | Consecutive Life Sentences (5511), all 5 Cells challenges | 3 | R, Opt | RA#24 |
| 6 | Asyanica | Get A Clue (5513) | 4 Skyline Rooftops | G (S005 L1894-1895 names the Gadgebots' first outing "Rooftop Deathtrap: Get A Clue! / Rescue Clank!") | RA#1 (co-ordinates to Asyanica, before it) |
| 7 | Asyanica | Free Agent Clank! (5515) = Rescue Clank! | 4 | G | RA#3 |
| — | Asyanica | The Halls of Asyanica (5517), all 3 Gadgebot challenges | 4 | G, Opt | RA#29 |
| 8 | Asyanica | Number Woo works for…? (5519) | 4 | C | RA#4 (co-ordinates to the Villa, after it) |
| 9 | Asyanica | Qwarkography Ch. 1 (5521) = Larger Than Life | 5 | Q | RA#5 |
| 10 | Glaciara | Tango of 100 Sorrows (5523) | 7 Countess's Villa | Rh | |
| 11 | Glaciara | Black Diamond of Doom! (5525) = Villa Escape | 8 Ski Slopes | V (snowboard) | RA#6 (co-ordinates to Rionosis) |
| 12 | Prison Planet | No Time for Seconds (5527) = Nails For Breakfast | 9 Mess Hall | R | RA#7 |
| — | Prison Planet | The Lunch Menu Forever (5529), all Mess Hall | 9 | R, Opt | RA#25 |
| 13 | Rionosis | The Kingpin (5531) | 10 Azcotal Alley | C (objective header, inferred) | |
| 14 | Rionosis | All The Kingpin's Men (5533) | 10 | C | |
| 15 | Rionosis | Get A Lift (5535) | 11 Mountainside Ascent | C | |
| 16 | Rionosis | Qwarkography, The Gamblin' Years (5537) = Suck and Jive, boss Jack | 11 (chapter 4 has no PRX of its own; D§3 inference) | Q | RA#9; RA#8 (co-ordinates to the Casino) |
| 17 | Casino | Explore Paradise (5539) | 13 Main Floor | C | |
| 18 | Casino | Paradise Exploited (5541) | 13 | C | |
| 19 | Prison Planet | And the password is… (5543) = Last One Picked For Dodgeball | 14 Exercise Yard | R | RA#10 |
| — | Prison Planet | Fight for Slim (5545), all Yard | 14 | R, Opt | RA#26 |
| 20 | Casino | High Risk vs. High Stakes (5547), poker rhythm with two Gadgebot fights | 15 High Stakes Room | Rh + G | RA#11 (co-ordinates to Venantonio) |
| 21 | Venantonio | Crashing the Party (5549) | 16 Secret Laboratory | C | |
| 22 | Venantonio | Out of the Frying Pan… (5551) | 16 | C | |
| 23 | Venantonio | Danger off Starboard (5553) = Great Escape | 17 Canals | V (hydrofoil boat) | |
| 24 | Venantonio | Qwarkography Ch. 3 (5555) = Madam Butterqwark | 18 | Q | RA#13; RA#12 (co-ordinates to the Bolt Foundry) |
| 25 | Fort Sprocket | Hard Currency (5557) | 19 Mine Shafts | C | |
| 26 | Fort Sprocket | The Big Heist (5559) | 19 | C | |
| 27 | Fort Sprocket | Payback's a Punch (5561) = Vaultbreakers | 20 Galactic Bolt Reserve | G | RA#14 |
| — | Fort Sprocket | Mye Mynde Is Going… (5597), all foundry Gadgebot | 20 | G, Opt | RA#30 |
| 28 | Prison Planet | Plumbing Troubles (5563) = No good deed goes unpunished. | 21 Showers | R | RA#15 (with the PDA) |
| — | Prison Planet | Rub-a-dub-death (5565), all Showers (inferred from the pairing; its text does not say "all") | 21 | R, Opt | RA#27 |
| 29 | Spaceship Graveyard | Tracking the Kingpin (5567) | 22 Launch Pad | C | RA#16 |
| 30 | Spaceship Graveyard | Qwarkography Ch. 4 (5569) = Saint Qwark | 23 | Q | RA#17 |
| 31 | Spaceship Graveyard | Escape the Kudzu (5571) | 24 Quasar Fields | GC | RA#18 |
| 32 | Prison Planet | The Great Escape (5573) = Catch-as-Catch-Can | 25 Breakout! | R | RA#19 |
| — | Prison Planet | And Now… Justice For All (5575), all Breakout | 25 | R, Opt | RA#28 |
| 33 | Hydrano | Follow that Car! (5577) = Chasing a Lead | 26 Dam's Edge | V (car) | RA#20 |
| 34 | Hydrano | Ship's signal (5579) | 26 or 27 (objective header, inferred) | — | |
| 35 | Hydrano | Qwarkography Ch. 5 (5581) = A Fictionful of Dollars! | 27 | Q | RA#21 |
| 36 | Underwater Base | Underwater Base (5583) | 28 (objective header, inferred) | — | |
| 37 | Underwater Base | Locked Door (5585) = Knockin' on Klunk's Door | 28 Main Bulkhead Lock | G | RA#22 |
| — | Underwater Base | Insult to Injury (5599) = Mission: Possible | 28 | G, Opt | RA#31 |
| 38 | Underwater Base | Clank under glass (5587) | 29 Super Secret Base | C | |
| 39 | Underwater Base | All The Marbles (5589), final boss Klunk | 30 | C | RA#23 |
| — | Glaciara / Venantonio / Hydrano | Pro Boarding (5591), Power Jet Boating (5593), The Drift King (5595): all vehicle challenges | 8, 17, 26 | V, Opt | RA#32-34 |
| — | Special Missions | The HIG Treehouse | 31 | C | RA#174 |

Mapping a story mission to the first challenge of its arena / course (e.g. "No Time for Seconds" = Nails For Breakfast) comes from S001's chapter text (L240-245, L298-301, L393-394, L431-433, L329-331) and the RA wording; the data shows the first challenge is the only one open at first (D§9 prerequisites).

## B. Per planet (story)

Each entry: gear and vendor stock (D§4-5; the vendor list is cumulative), titanium bolts (count D§9 by level; spot S001 + W01), skill points (D§8 level field; method K / L), challenges, bosses, enemies, RA feats.

### 1. Boltaire Museum (Lv1 Outside; Lv2 Gem Wing) — Gate D+1 (bolts 2)

- Flow (L146-176): ravine with searchlights and guard dogs (avoid or fight), hill, stealth hall with pedestals as cover (stealth bonus), ledge shimmy to an agency drop box (**Tie-A-Rang**), roof guards, window (**Blackout Pen** drop), stealth-takedown tutorial, laser halls, statue climb after cutting two wires, more laser rooms, **Jet Boots**, then the Gem Wing laser rhythm segment (Lv2). S001's unnamed weapon pickup at the foot of the ramps behind two lasers (L168-169) is the **Dual Lacerators** for Ratchet: a display stand on the lower floor of the large chamber (S005 L1279-1281) [2].
- Gear spots (S005): Tie-A-Rang drop box at the top of a narrow catwalk after the ledge shimmy in the stealth section (L358-360); Blackout Pen drop box in the first room after dropping inside, before the fan of lasers (L666-668); Jet Boots on a display stand in the final chamber by a pink breakable panel (L703-705; S005 L712-713 also sends the player back to the large chamber for a titanium bolt before leaving).
- Vendor: Holo-Knuckles 23,000; Clank Fu Kick 7,000 (always listed) (D§5, D§4); the vendor stands just inside the large chamber (S005 L406-408, L870-872). RYNO listed only after the game is beaten / in a replay (D§5).
- Titanium bolts (2) [S001 + W01 agree; both need the Jet Boots, so backtrack in the mission or replay]:
  - high balcony above red grating on the dirt slope before the museum proper, reached by jump-glide (L546-549; W40).
  - statue room ledge behind glass on the statue's balcony side, closer to the entrance (L551-554; W42).
- Skill points (Lv1): Furious Fists Of Fury (melee only; stealth kills count as melee, K121-128; L660-667); Silent Night (every guard that can be stealth-taken; dying and restarting from the checkpoint is allowed, K131-138; L669-676). The two can be done in one run (K123-124). Lv2: Pyrrhic Victory (take damage only on the last laser, K141-147); Triple Platinum Record (no missed presses, K151-156). These two exclude each other in one run (inference from the conditions).
- RA: RA#35 (Tie-A-Rang + save), RA#41 (Blackout Pen + save), RA#46, RA#40 (buy Holo-Knuckles), RA#49 (Kick), RA#90-93, RA#156 (both bolts).
- Enemies: robot security guards, tank bots, guard dogs, floating guards, searchlights, laser traps (TX 6516-6517; L148-174).
- Boss: none.
- Challenge Mode only: Therm-Optic Shades in an Agency drop box on the slope before the first stealth section (S005 L833-835) and 3 alien codes (C44-46, C102-119; L760-770; D§9). At the very start of the replay the Agency PDA (owned since Rionosis) offers the RYNO 2,000,000, Hot Foot 2.1 Beta 200,000 and the three Clank weapon mods (S005 L574-588, L638-644, L911-913, L1781-1783; detail in §D).

### 2. Prison Planet: Max-Security Cells (Lv3) — Gate D+1

- Ratchet picks up the **Walloper** and **Shard Gun** at the start (L180; RA#2; S005 L1334-1336, L1397-1399) [2]. Every later Ratchet weapon is found or bought by Clank and arrives in a bakery box from the warden (S005 L1128-1135). Story challenge Karmic Beatdown, 9 rounds (L180-182) → **Fire-Bomb Wrench Mod** (D§9 arena table; L181).
- Challenges (D§9): 1 Karmic Beatdown (Fire-Bomb Wrench Mod), 2 No Shelter (Charge-Up Mod, Shard Gun), 3 Past Due (Earthquake Mod, Walloper), 4 Speak Softly And… (Shock Crystal Wrench Mod), 5 Mega Challenge (titanium bolt; needs 2, 3, 4).
- Vendor adds Lightning Speed Mod (Walloper) and Icy Halo Mod (Shard Gun) (D§5).
- Skill points: Stainless Steel (no damage in the Mega Challenge; later with better weapons, K166-173); Playing With Fire (5 enemies killed by Lizard Thug fire, K176-182; L699-709 suggests a spinning-pole challenge).
- RA: RA#2, RA#24, RA#76/77 (Shard Gun and Walloper mods, partly here), RA#85 (equip Shock Crystal), RA#94-95, part of RA#162.
- Enemies: Tyhrranoids including pink rollers, Lizard Thugs with molotovs (K170-180).

### 3. Asyanica (Lv4 rooftops; Lv5 Qwark) — Gate D+1

- Order in S001: Gadgebots Rescue Clank! first, then Clank's rooftop level, then Qwark (L186-225). "Get A Clue" (TX 5513) is not described by any source; it is the lead-in objective before Clank is trapped (RA#3 wording).
- Gadgebot challenges (D§9 bolts): **Rescue Clank!** 4,000 (story); Working Down 5,000; Great Divide 5,000 (L189-201, L494-507).
- Clank flow (L204-216): drop bridges by cutting lines with the Tie-A-Rang, ninja ambush, glide gaps, **Omni-Key** pickup and lock puzzles, launch pads, **Cufflink Bomb** pickup, a gun for Ratchet (unnamed, L214).
- Gear spots (S005): Omni-Key drop box after crossing the first set of buses (L725-727); Cufflink Bomb drop box on the platform above the second triangular launch pad, beside the level's second vendor (L445-447); the gun for Ratchet is the **Mine Launcher**, on the platform after the second set of buses and before the third launch pad (L1463-1466; matches S001 L214 and L242) [2].
- **Red keycard** (Dallas Chalice, §C): during "Number Woo works for…?", below and past the back bumper of the third bus in the second set of five buses; slide onto the second bus's engine cover for a clear view, then jump and hover down to it; the game then puts Clank back at the last checkpoint (S005 L961-975). One source.
- Vendor adds Seeker and Hunter Mods (Dual Lacerators), and Lightning Speed and Icy Halo (first offered on Lv3, which has no vendor) (D§5; S005 L1314, L1370, L1438 put all four here) [2].
- Titanium bolt (1): breakable vent in the far-left corner of the skylight rooftop just after the first lasers (L557-561; W45) [2].
- Skill points: Speed Demon (Rescue Clank! under 1:25, K193-197); Perfect Chrome Finish (Rescue Clank! with no Gadgebot damaged, K200-205); Robot Finds Ninja (9 stealth kills: 1 sleeping ninja + 7 more, K209-212); Black Tie Affair (Tie-A-Rang only; excludes Robot Finds Ninja in the same run; the final ninjas don't count, K215-222); Like The Wind (no hits, K225-229). Lv5 Qwark: Inverse Ninja Law (99 ninjas: punch them away from the generators, K233-237; L744-748); Blaster Overload (beat the boss without the regular blaster, K240-243).
- Qwark boss: the 50-foot winged monster: punch ninjas into three red power stations, reflect its beam off the golden globes (L218-225; RA#5).
- RA: RA#1, 3, 4, 5, 29, 36 (Cufflink + save), 47 (Omni-Key), 96-102, 157.
- Challenge Mode only: 3 alien codes (C122-139; L772-784).

### 4. Glaciara (Lv7 Villa; Lv8 Ski Slopes) — Gate D+1

- Tango (rhythm) at the Countess's Villa (L232-233), then the snowboard escape Villa Escape (L235-237).
- Vehicle challenges (D§9 bolts 7,000 each): **Villa Escape** (story), Black Diamond (S001: kill 72 enemies in the time limit, L509-510), Go for the Gold (at least 55 rings, L512-514).
- Skill points: Perfect Tango (Lv7, K253-256); Black Diamond (hit no obstacles; RA#104 ties it to Villa Escape, K259-264); Smooth Moves (15 enemies killed by their friends; brake between two shooters, K267-270); Ringleader (all 62 rings in Go for the Gold, K273-277).
- RA: RA#6, 32, 103-106.
- Enemies: snowmobiles dropping bombs, yetis with snowballs, a dropship, enemy guns (K261-263).

### 5. Prison Planet: Mess Hall (Lv9) — Gate D+1

- Story challenge Nails For Breakfast, 6 waves; Mine Launcher recommended; prize **Slim Cognito's Bolt Extractor** (Ratchet now earns bolts) (L241-245; D§9).
- Challenges (D§9): Nails For Breakfast (Bolt Extractor), Tyhrranoid Recycling 9,000, It's Raining Phlegm! 10,000, Meatloaf Tuesdays 11,000, Mega Challenge (titanium bolt).
- Vendor adds Ordnance Mod (Mine Launcher) (D§5).
- Skill points: Empty The Warrens (over 89 Tyhrranoids in Tyhrranoid Recycling, K287-291); Antaeus (Mega Challenge without jumping, K294-296).
- RA: RA#7, 25, 53 (Mine Launcher), 107-108, part of 162.

### 6. Rionosis (Lv10 Azcotal Alley; Lv11 Gondola Ascent and Qwark ch. 4) — Gate D+1

- Azcotal Alley (L252-263): tail the Kingpin keeping the distance meter at 10-20, use disguise stands, stealth-kill henchmen sent to investigate; **Tanglevine Carnation** after the Kingpin's stop; follow, dodge barrels, door closes.
- Gondola Ascent (L263-272): fight on the gondolas, missile helicopter, jump to the cliff, moving poles, Tanglevine a machine, gondola room, crushing walls, lock.
- Qwark vs **Jack** (L275-277): blaster jams, then use the Suc-Vac on his bombs and cards (TX 2176 help "Qwark Bomb Vacuum"); the hat can't be sucked up, so shelter behind Jack or the pillars (S005 L1955-1960).
- Gear spots (S005): **Tanglevine Carnation** in the plaza at the top of the map where the Kingpin meets Jack (L495-497; matches L252-263); **Bee Mine Mk. II** (Ratchet) behind the fourth costume cart, in a dead-end side street directly across the main street from the alley with the first titanium bolt (L1527-1531; S005 L1520 warns it is easy to miss). One source for the Bee Mine spot; no other source names it.
- Vendor (on the landing pad, S005 L750-752) adds Agency PDA 35,000, Ordnance Mod (first offered on Lv9, no vendor there) and Persistence Mod (Lv10) (D§5; S005 L1501, L1509) [2]; Hypno-Watch 23,000 (Lv11) (D§5; see §F12).
- Titanium bolts (Lv10: 3, Lv11: 1) [S001 + W01 agree]: alley across from the second disguise stand (L255-257, L564-566; W48); a second alley shortly after (L568-569; W50); left of the tunnel door at the end of the chase (L261-262, L571-572; W52); Gondola Ascent, left ledge in a gondola-jumping room (L269-270, L575-577; W54). Both sources advise finishing the chase first and backtracking before entering the tunnel.
- Skill points (Lv10): Master of Disguise (all 8 disguise stations; keep the last henchman alive until it pops, K307-312); Trash Talk (lure every henchman with trashcans, K315-318); Deadly Hands (all guards down before the fourth tourist cart; combinable with Trash Talk, K321-327; Master of Disguise needs the last henchman alive, so it is a separate run: inference). Lv11: Steel Rain (10 Henchbots punched off the gondolas, K330-333); 52 Card Pickup (Jack finished with cards and punches only, K337-343); Dress For Success (Jack hit by 3 of his own hats, K346-349).
- RA: RA#8, 9, 38 (Tanglevine + save), 42, 44, 109-114, 158.
- Challenge Mode only: 3 codes in each level (C142-184; L786-811).

### 7. Le Paradis Des Tricheurs Casino (Lv13); Exercise Yard (Lv14); High Stakes (Lv15) — Gate D+1

- Main Floor (L284-296): **Holo-Monocle** on the right at the start (drop box behind an urn right of the entry, S005 L765-767) [2]; disguise as guard, kitchen worker, then the new guard type; cufflink the pillars; laser and guard rooms. The vendor comes after bombing the security consoles and sells the Pork Bomb Gun, Killer Honey Mod and Hypno-Watch (S005 L809-810, L1572, L1589-1590).
- Yard (L298-301): story challenge Last One Picked For Dodgeball, 8 rounds, 10,000 bolts and the password; side turrets and centre-square cannons.
- High Stakes (L303-306): poker rhythm with two Gadgebot fights against henchmen.
- Vendor adds Pork Bomb Gun 35,000, Killer Honey Mod (Lv13); Explosive Nature Mod (Lv14; §F13) (D§5).
- Yard challenges (D§9): Last One Picked For Dodgeball 10,000; Steel Is Steel (**Wild Burst Wrench Mod**); Pumping Iron. Molten Iron. 10,000; Great Balls Of Fire! 12,000; Mega Challenge (titanium bolt).
- Titanium bolt (Lv13: 1): Omni-Key door to the right after leaving the kitchen/bar, before the computer room (L580-582; W57) [2].
- Skill points: Beat The House (20 stealth kills; respawned guards don't count; K359-384 gives a full order); Indian Burn (10 dodgeball kills; run around the first challenge, K393-399); The Law Can't Touch Me (Yard Mega Challenge never hit by the yard guns, K402-409); Lucky Sevens (poker timing segment, 77,700 points: see §F); A Gadgebot Stands Alone (never revive in the Gadgebot fights, K434-438).
- RA: RA#10, 11, 26, 43 (Holo-Monocle), 55 (Pork Bomb), 86 (equip Wild Burst), 115-119, 159, part of 162.
- Challenge Mode only: 3 codes on the Main Floor (C187-208).

### 8. Venantonio (Lv16 lab; Lv17 canals; Lv18 Qwark opera) — Gate D+1

- Lab (L313-327): tunnel maze, cufflink the drone spawners, Omni-Key door, **Blowtorch Briefcase** (on a pedestal past the maze, in the left-fork dead end with two side rooms, S005 L600-602) [2], two blowtorch doors, conveyor belts, experiment, floating-platform rooms (punch small engine blocks), melted locks. The vendor beside the landing platform sells the Umbrella, Plasma Whip and Hot Foot (S005 L537, L885, L1656). One blowtorch room has a robot spawner that keeps coming, and the Agency drops a Cufflink pack whenever Clank runs dry, if the conveyor is left alone: a levelling spot for Clank's weapons (S005 L331-335; intended spawner and emergency-ammo drop, S005 L234-238).
- Canals: Great Escape (story), then optional races (L329-331).
- Opera: Qwark fights through scenes, butterfly bounces, kisses the sea gods (L333-335; TX 532); boss Giant Mama Butterfly (TX 6005).
- Vendor adds Thunderstorm Umbrella 30,000 and Plasma Whip 35,000 (Lv16) (D§5). Hot Foot (10,000) is listed once Kick is owned and the level counter reaches 16, or after the game is beaten (D§5); S005 first sees it at this lab vendor (L884-886), which confirms the "level ≥ 16" reading [2].
- Vehicle challenges (D§9): **Great Escape** 9,000 (story); Speedboating 10,000 (40 kills in 3 minutes, L516-517); Threading the Needle 13,000 (50 rings needed, L519-520).
- Titanium bolts (Lv16: 2) [2]: the left blowtorch door in the Blowtorch room, cufflink the conveyor / trash-drone spawner (L316-318, L585-588; W60); the small high ledge on the left in the second floating-platform room (L326-327, L590-592; W62).
- Skill points: All Slime Must Burn (amoeboids by melee and Blowtorch only; replay the level to have the Blowtorch from the start, K448-453); Ramming Speed! (10 amoeboids rammed with floating platforms, K456-460); Evasive Maneuvers (dodge 8 torpedoes with the hydrofoil, L+R, K470-477); Deep Six (no red seeking-mine hits, K480-483); Wake Of Destruction (destroy everything in Great Escape; two small red signs are the trap, K486-493); Ringmaster (all 54 rings in Threading the Needle, K496-499); Twinkle Toes (5-chain butterfly bounce, K509-513); Magnum Opus (opera with no hits, K516-522); Sold Out (150,000 box office, K525-532).
- RA: RA#12, 13, 33, 37 (Blowtorch + save), 39 (Umbrella), 50 (Hot Foot), 57 (Plasma Whip), 120-128, 160.
- Challenge Mode only: 3 lab codes (C211-228).

### 9. Fort Sprocket (Lv19 Clank; Lv20 Gadgebots); Showers (Lv21) — Gate D+1

- Clank (L341-357): blow mineral rocks with cufflinks, Tie-A-Rang cords, Tanglevine spinning platforms, lock, launch pad, rising platform fight, vault with disguises, crate tops, lasers.
- Gadgebots Vaultbreakers (story; switch, wheel, swing, charge and overcharge puzzles) (L360-388, L530-536).
- **Blue keycard** (Dallas Chalice, §C): in Vaultbreakers, at the end of the second stage at the upper-right edge of the map, after powering two transformers: face the sled, look back down the track to see it, then ride the sled backwards and walk to the card when it stops (S005 L979-992; S005 L1922 also hints at it). One source.
- Showers (L394): story challenge, 6 rounds ending with the Amoeboid King; prize **PDA** (Ratchet's Gadgetron PDA: ammo at ten times the price, weapon mods and Titan upgrades at normal price, no new weapons, S005 L1825-1832) (D§9; RA#15) [2].
- Vendor (Mine Shafts landing pad, S005 L899, L1719) adds Shock Rocket 55,000 and Bolt Grabber 30,000 (Lv19); War Pigs Mod (Lv21; S005 L1627 buys it with the PDA after the first Showers event) (D§5) [2].
- Gadgebot challenges (D§9): **Vaultbreakers** 0 (story); Dark Helmet 9,000 (L522-528); Go Long 9,000 (no source describes it).
- Showers challenges (D§9): No good deed goes unpunished. (PDA); Cover Your Shame! 11,000; Didn't need to see that! 12,000; It's a Dry Heat 14,000; Mega Challenge (needs only challenge 4; titanium bolt).
- Titanium bolts (Lv19: 3) [S001 + W01 agree]: mineral rock on a pillar right of the first area's top, blow it and the one behind, alcove (L595-599; W65); under the big freight elevator after riding it up (L601-605; W67); missing crate at the top of the vault stack (L351-352, L607-609; W69).
- Skill points: With Interest (5 Static Midges killed by Bolt Thief fire, K543-550); Androids In Disguise (stealth-kill 2 disguised Doppelgangers while disguised, K553-559); Vault Vault (Vaultbreakers under 8:25, K563-567); El Día de los Muertos (Static Midge helmet on all three Gadgebots in Vaultbreakers, K570-575); Ruba-Dub Club (wrench only on the Amoeboid King; guns allowed once he splits, K585-589); Modesty (never lose the towel in the Showers Mega Challenge, K592-598).
- RA: RA#14, 15, 27, 30, 48, 56, 129-134, 161, part of 162.
- Challenge Mode only: 3 codes in the Clank level (C231-249).

### 10. Spaceship Graveyard (Lv22 Clank; Lv23 Qwark; Lv24 Giant Clank); Prison Breakout (Lv25) — Gate D+1

- Clank (L397-415): midge swarm, exploding floating enemies, glide between turret platforms, Omni-Key elevator, fan room (Tanglevine the fans), steam, regrowing organic mines, hangar.
- Qwark Saint Qwark (L418-425): free space nuns, cannons; boss Kudzu Monster, beaten by jumping on giant lemons (blaster useless).
- **Yellow keycard** (Dallas Chalice, §C), invisible until collected: at the start note the pink mound behind Qwark (the hub; the card floats above it). Later, once the green-plasma cannon on the high upslope platform is freed (the one that frees the last bus of nuns), don't use it yet: face the hub (bus at 12 o'clock, hub about 7 o'clock), walk to the platform edge and jump towards it. Qwark's jet pack fires, he is returned to the last checkpoint, and the card is collected on the way. Walk back and use the cannon; retry if the aim was off (S005 L996-1025, crediting a GameFAQs answer). One source.
- Clank's weapons get no XP from the organic enemies here (S005 L316-320).
- Giant Clank Escape the Kudzu (L428-429): shooter with a boss; MegaRock dreadnoughts (K654-659).
- Breakout (L432-433): story challenge Catch-as-Catch-Can, 4 rounds, stop escaping prisoners; prize **Triple Wave Wrench Mod**.
- Vendor (Launch Pad landing platform, S005 L1635, L1700, L1755) adds Tasty Pigs, Fire Snake, Static Charge Mods (Lv22); Flame Trails and Taser Mods (Lv25; S005 L1693, L1762 buys them with Ratchet's PDA during the first Breakout event) (D§5) [2].
- Breakout challenges (D§9): Catch-as-Catch-Can (Triple Wave); Amoeboid on a Pole 12,000; Iron Man 13,000; Triple Threat 15,000; Mega Challenge (titanium bolt).
- Titanium bolts (Lv22: 4) [S001 + W01 agree]: turret platform next to the glass case after the turret-platform area (L613-617; W72); hanging boxes in the fan room, cut with the Tie-A-Rang (L404-405, L619-620; W74); spore pit right of the big elevator exit (L409-410, L622-624; W76); side room off the regrowing-mine corridor, glide down from the last right platform (L626-629; W78).
- Skill points: It's A Delicacy Somewhere (every mature spore; the regrowing field ones don't count, K609-613); Revenant (salvage yard cleared unseen before the final door, K616-622); Punchy (pirates by punches only, K626-630); Sour Victory (Kudzu Monster with lemons only, K633-637); Min Maxing (1,075 points; **1,550 in Challenge Mode**, D§8; K647-651); I Kill the Rock (all 3 MegaRocks; the first leaves after a while, K654-659); Whip It Good (40 Plasma Whip kills in any Breakout challenge, K669-674; RA#141); Hanging Judge (no escapes in Catch-as-Catch-Can, K677-682).
- RA: RA#16-19, 28, 135-142, 163, part of 162.
- Challenge Mode only: 3 codes in the Clank level (C252-271).

### 11. Hydrano (Lv26 car; Lv27 Qwark dam); Underwater Base (Lv28 Gadgebots, Lv29 Clank, Lv30 boss) — Gate D+1 (S001 thin on the car level)

- Car chase Chasing a Lead (story) (L437-438 is one line; RA#20); Qwark dam defence, 20 rounds (L440-441; K729-777 gives a round-by-round plan); Gadgebots Knockin' on Klunk's Door (pole electricity, keyholes, wheels, overcharge) (L443-463); Clank stealth level with fish lights, searchlight mines, electric floors, three Omni-Key puzzles, Holo-Monocle room (L465-479; K800); final boss **Klunk** (Kingpin, Nefarious and Robo-Ratchet suits; takedown button sequences) (L481-489; K823-835). S001 recommends a full bolt bank and the PDA for Cufflink ammo (L483-485); restarting the final fight restocks Clank's ammo automatically (S005 L2288-2290).
- Car (S005 L2114-2131, controls and hazards only): L/R bump, ✕ jump, ○ mines, △ missiles (also at water pipes), □ or stick back to brake (useful in the ring course), □ + L/R to tilt onto two wheels or barrel-roll on drops; hazards are moving obstacles, electric patches, fans, water-pipe jets, oil slicks, shooters, torpedoes and two enemy car types.
- Vehicle challenges (D§9): **Chasing a Lead** 12,000 (story); Rush Hour 12,000 (the timed challenge, RA#144); Driving Test 18,000 (ring course, 66 rings, K715-719).
- Gadgebot challenges (D§9): **Knockin' on Klunk's Door** 12,000 (story); Mission: Possible 12,000 (no source describes it).
- Titanium bolt (Lv29: 1): Omni-Key door beside the last door before Klunk's lair (L477-478, L632-633; W81) [2].
- Skill points: Yeeee Haaaaaw! (roll off a cliff: L or R + square in the air, K693-696); Offensive Driver (Rush Hour with 60 s left, K699-703); Slippery Slope (5 oil slicks on one life, K706-712); Ring Around the Rosie (all 66 Driving Test rings, K715-719); He Cleans Pools, Too! (20 kills with one lawnmower, K723-726); Perfect Mirror (no leaks, K729-777); Cereal Decoder Ring (Knockin' on Klunk's Door under 4:30, K788-794); l33t h4XX0r (no failed Omni-Key puzzle, 3 in the level, K797-800); Rust Proof (never fall in the water; escaping a flooding hallway is fine, K803-808); I'm Not There (never seen; mine rooms can still fail it, K811-820); Turn The Tables (4 takedowns on Klunk, never taken down, K823-827); A Pretty Good Likeness (never damage the Robo-Ratchet suit, K831-835).
- RA: RA#20-23, 31, 34, 143-154, 164.
- Challenge Mode only: 3 codes in the Clank level (C274-291).

### 12. After the credits (story file)

- The game offers **Replay** (Challenge Mode, keeping weapons, bolts and skill points) or **Warp** back to before the final boss (TX 485-487; D§7 CM-1).
- **Choosing Replay overwrites the current save at once, with no slot choice** (S005 L243-248). So before the final sequence, save by hand to a second slot from Start → Options → Save; that slot keeps the finished story file for any story-side leftovers.
- The "beaten or replay" test opens the RYNO (2,000,000), Hot Foot 2.1 Beta (200,000), the bolt multiplier, the Robo-Ratchet and Klunk skin listings and the Therm-Optic counter (D§7 CM-3, D§9). The confirm pass corrected the test: it needs replay count ≥ 1, so these are Challenge Mode only and the Warp file gets none of them (D§13; S005 L2204-2211 agrees).

## C. Not tied to one planet

- **Case Files / replays.** Every level is listed in Case Files by hero (TX 5601-5636), with "Case solved" records (TX 548-549). Sources replay levels for skill points (K451-453), reach the Treehouse from Case Files → Special Missions (C296-297), and S001 refers to a first-playthrough spot from inside a later one (L768-769). So levels and the challenges in them are replayable; see missables.md.
- **Gear acquisition summary.** Pickups/story: Tie-A-Rang, Blackout Pen, Jet Boots, Dual Lacerators (Lv1); Walloper, Shard Gun (Lv3); Omni-Key, Cufflink Bomb, Mine Launcher (Lv4); Tanglevine Carnation, Bee Mine Mk. II (Lv10); Holo-Monocle (Lv13); Blowtorch Briefcase (Lv16); Therm-Optic Shades (Lv1, Challenge Mode) (S001; S005 per-item lines in §B). Arena prizes: Fire-Bomb, Shock Crystal, Wild Burst, Triple Wave wrench mods; Charge-Up, Earthquake mods; Bolt Extractor; PDA (D§9; S005 L1190-1202, L1377-1379, L1445-1447, L1831-1832, L1856-1857) [2]. Vendor: as listed per planet (D§5). **Challenge Mode only, from the Agency PDA at the start of the replay:** Molten Bolt 100,000, Xeno's Capacitor 100,000, Thundercloud 200,000, offered whether or not the weapon is at V4; if they don't show, buying Hot Foot 2.1 Beta makes them appear (S005 L257-263, L574-588, L638-646). **Map-O-Matic and Box Breaker are not in the game as played:** S005 catalogues every inventory item (L2420-2421) and never meets them, and its full inventory map leaves one Clank slot blank that no item fills, Challenge Mode items included (S005 L105-108, L193-195); with no vendor case (D§5) they are Size Matters leftovers. Not counted.
- **Skins** (D§9): 23 titanium bolts buy all 13 paid skins; Size Matters save gives 4 more (RA#176; excluded by owner decision); Zoni by pad code on the Special menu (RA#186; W02 L180; cost 0 in D§9, see §F14). RA#175-189.
- **Cheats** at skill point counts 4-65 (D§9; K846-886).
- **Dallas Chalice** (RA#89 "Who Is Dallas?"): collect the red (Asyanica, §B3), blue (Vaultbreakers, §B9) and yellow (Saint Qwark, §B10) keycards (S005 L961-1025). They never show in the inventory (S005 L952-953). The Chalice itself is in the **HIG Treehouse**, so it needs Challenge Mode and all 27 alien codes: on arrival turn round to the building behind Clank, take the launch pad, walk to the wall with three keycard icons (it sinks only if all three are held), hop across the lava islands and walk into the goblet behind the desk on the far platform (S005 L1029-1046; Q01 L22) [2]. The code Up, Up, Down, Down, Left, Right, Left, Right, entered while walking around in normal play, fully restores health once per planet visit (leave and return to reuse; switching event doesn't count); it works for Clank, Ratchet and Qwark, while for the Gadgebots it only shows the message (S005 L1056-1071; Q01 L30-34; code and message match D§9) [2]. A healing tool, never a route requirement.
- **Bolts and multiplier:** RA#87 (5,000,000 carried), RA#88 (×12 multiplier, 50 kills without damage: D§7 CM-4).

## D. Challenge Mode (post-game)

| Item | Detail | Evidence |
|---|---|---|
| Start | Replay at the credits; keeps all weapons, bolts and skill points; replay count +1. **Overwrites the current save at once** (no slot choice): save to a second slot first | TX 485; D§7 CM-1/2; S005 L243-248 |
| Carries over | everything in the inventory and the Special menu (skins, cheats), the end-game cinematics, titanium bolt counts; cheats and skins may need equipping again | S005 L2201-2202, L2213-2217 |
| Cleared | Map/Missions and **Case Files are cleared**: levels reopen only as the Challenge Mode story reaches them again; the help log is cut down | S005 L2216-2218 |
| Enemies | hit harder, more health | C67-69 |
| Health caps | Ratchet 60 → 90 (level 70), Clank 60 → 85 (level 70) | D§6 |
| Multiplier | ×1 → ×12 over 50 kills; **resets to ×1 on any damage**, for Clank and Ratchet alike; S005 finds it much harder to hold with Ratchet | D§7 CM-4; S005 L269-273, L1102-1105; C73-75 [2] |
| Agency PDA at the replay start (Boltaire) | RYNO 2,000,000 (4 levels to RYNOCERATOR; Clank buys it, Ratchet's own PDA can't), Hot Foot 2.1 Beta 200,000, Molten Bolt, Xeno's Capacitor, Thundercloud | D§4-5; S005 L911-913, L1781-1783, L1826-1829, L574-588, L638-644 |
| Titan / Proto | each upgradable weapon gets a second V1-V.4 track: Titan (Ratchet), Proto (Clank). The upgrade is offered as soon as the base weapon is owned and at V4 (already-V4 weapons at the replay start); Titans can be bought from Ratchet's PDA, an Agency vendor or the Agency PDA. Prices = the V4-row prices: Blowtorch and Umbrella Protos **50,000**, the rest as D§4 | D§4; S005 L250-255, L539, L604, L1093-1098; C68-70; RA#59-72 |
| Therm-Optic Shades | Agency drop box on the slope before Boltaire's first stealth section, Challenge Mode only; 27 codes, 3 in each of the 9 Clank levels (1, 4, 10, 11, 13, 16, 19, 22, 29) | D§9; S005 L833-835; C44-46; L768-769 [2] |
| HIG Treehouse | after all 27 codes: Case Files → Special Missions → bottom of the list → The HIG Treehouse, no need to beat the boss again. Holds the Chalice of Power (keycard door, §C) | C50-53, C294-297; S005 L1031-1036, L2225-2228; TX 2181/2222; RA#174 |
| Progression | only the first challenge of each arena set is required to move on (also true in the story) | C83-85; S005 L1078-1081 |
| Final boss | optional to refight in Challenge Mode (S004 wording) | C89-91 |
| Ratchet XP | a won arena challenge pays ×0.25 of its XP and drop-bolt pools (the RA player's "20%"); Challenge Mode clears every arena, Gadgebot and vehicle win, so CM arenas pay in full until won again | D§13 (code); R-A01 comment |

**Order of revisits (proposal for Stage 3, not settled):** finish all story-side 100% (skill points, especially Min Maxing at the 1,075 threshold; all arena, Gadgebot and vehicle challenges; 23 titanium bolts; skins buyable so far) before the credits, plus the three keycards on their story missions → save by hand to a second slot before the final sequence (Replay overwrites the active one) → Replay → Boltaire first: shades, its 3 codes, and the Agency PDA buys (Hot Foot 2.1 and the three Clank mods early; RYNO later, see endgame.md) → collect codes in each Clank level as the Challenge Mode story reopens it (Case Files are cleared, S005 L2216-2217), and pick up the keycards again on their missions if they are there → Treehouse once 27 are in: Chalice behind the keycard wall; concept art only after all 65 skill points → bolt farming at ×12 for RYNO and all Titan/Proto tracks → RYNOCERATOR and every track to max → final RA bolt and upgrade feats.

## E. Enemy notes (types only; no levels)

| Area | Enemies and threats | Evidence |
|---|---|---|
| Boltaire | security droids, tank bots, guard dogs, floating guards, searchlights, laser grids | TX 6516-6517; L148-174 |
| Asyanica | ninjas (some asleep), machine guns, police drones | K209-229; C133 |
| Prison arenas | Tyhrranoids (pink rollers), Lizard Thugs (molotovs), yard guns (blasters, flames, rockets), dodgeball cannons, Amoeboid King, escaping prisoners | K170-180, K405-407, K585-589, K677-682 |
| Glaciara | snowmobiles, yetis, dropship, gunners | K261-263 |
| Rionosis | Kingpin's henchmen, Henchbots, missile helicopter; boss Jack (hats, cards, bombs) | L252-277; K330-349 |
| Casino | guards of several disguise types, lasers | L284-296; K359-384 |
| Venantonio | amoeboids, trash drones and spawners, hanging enemies; boats with lasers and torpedoes, red seeking mines; opera amoeboids, butterfly dogs; boss Giant Mama Butterfly | L313-335; K448-532; TX 6005 |
| Fort Sprocket | Static Midges, Bolt Thieves, Doppelgangers | K543-559 |
| Graveyard / Quasar | midges, Doppelgangers, turrets, Sargasso spores and regrowing biomines, fungal pirates with cannons; boss Kudzu Monster; MegaRock dreadnoughts | L397-429; K609-659; W72 |
| Hydrano / Underwater | car henchmen, oil slicks; Cactus Pirates (gunners, swordsmen, plasma gunners, bulls); fish searchlights, searchlight mines, spider divers; boss Klunk | K693-835; W81 |

## F. Conflicts and gaps

| # | Topic | Sources | Resolution |
|---|---|---|---|
| F1 | **Lucky Sevens** threshold | D§8 "with 77,700 points"; RA#118 "exactly 77,700"; K422-430 warns against overshooting | **Resolved (D§13):** the code tests score == 77,700 once at the segment end; misses keep the score and reset the multiplier, so the route steers the last 1,000 at ×1 |
| F2 | Go for the Gold ring total | K277 62 rings; L512-514 "about 70", 55 to pass | K's exact count for Ringleader; L's 55 is the pass mark |
| F3 | "Black Diamond" | D§9 is a snowboard challenge name; D§8 skill point = hit no obstacles; RA#104 places the skill point in Villa Escape; L509-510 says the challenge is 72 kills | Two things share the name: the challenge (kills) and the skill point (no obstacles, in Villa Escape) |
| F4 | Saint Qwark boss name | K633 / D§8 Kudzu Monster; RA#17 "All-seeing SpaceEye"; L424 lemons | Same fight (RA order 16-17-18); name follows the game data |
| F5 | Qwark chapter numbers | level names say chapters 2, 4, 6, 8, 9 (D§3); mission names say Ch. 1, Gamblin' Years, Ch. 3, 4, 5 (TX 5521-5581) | Game's own inconsistency; use mission names in steps |
| F6 | Fort Sprocket level names | save name Lv19 "Mine Shafts", Lv20 "Galactic Bolt Reserve" (D§3); Case Files, W01, S004 and RA call the Clank level "Galactic Bolt Reserve" (TX 5617; W32; C231; RA#171) | Use the Case Files names in steps; bolts and codes are on Lv19 (D§9) |
| F7 | Showers placement | S001 files the Showers fight under Mission 8 (L393-394); TX order, K order and RA#14-16 put it after Fort Sprocket's Gadgebots | Mission order follows TX; same position in practice |
| F8 | Minor wording | Turn The Tables: D "at least 4" vs RA#153 "4 in a row"; All Slime Must Burn: D allows melee, RA#120 says Blowtorch/Haversack only; Empty The Warrens: D "over 89" vs RA#107 "89"; Modesty: D towel vs RA#134 no damage | Route to the strictest reading (4 in a row; Blowtorch only; 90+; no damage) so both the game and RA trigger |
| F9 | El Día de los Muertos | K573 "first mission to save Clank"; RA#132 Vaultbreakers; D§8 Lv20 | Agree: Vaultbreakers is the Gadgebot mission that frees Clank |
| F10 | Boltaire bolt 1 spot | L546-549 high path left before the guard area; W40 balcony above red grating on the dirt slope | Probably the same ledge; both say jump-glide. `verify` the wording on device |
| F11 | Gaps | No source describes: Ship's signal, Underwater Base objectives (objective headers only); Go Long; Mission: Possible; Working Down / Great Divide only briefly (L494-507); the car level (L437-438). S005 adds Get A Clue = the Gadgebots' Rescue Clank! outing (L1894-1895) and car controls and hazards (L2114-2131) | No second walkthrough exists (S002: StrategyWiki has none). Go Long and Mission: Possible go to `to-confirm.md`; the headers need no source of their own |
| F12 | Hypno-Watch first sale | D§5: vendor case for Lv11; S005 L808-810: casino vendor (Lv13) | Both hold if Mountainside Ascent has no vendor (S005 gives "earliest approximate" spots, L311-314). Steps say: buy at the first vendor from Lv11, the casino at the latest |
| F13 | Explosive Nature Mod first sale | D§5: vendor case for Lv14; S005 L1565: first vendor after the Bee Mine is delivered (Lv10-11) | D01 wins (direct switch). In practice the lab vendor (Lv16) is the first Clank vendor after Lv14. Also listed by Ratchet's PDA once owned (S005 L1214-1216) |
| F14 | Zoni skin cost | D§9: cost 0, and the 13 paid skins sum to exactly 23 bolts; S005 L2183-2186 "reportedly" 2 bolts on PSP, unverified by its author | D01 wins: free, code on the Special menu (W02 L180) |
| F15 | Shard Gun mod name | D§4 / RA: Icy Halo; S005 L1369: Ice Halo | Use the game data name |
| F16 | S005 platform | S005 is written on the NA PS2 port; W02 L172 says PS2 enemies drop far more bolts | S005 used for places, prices and rules that D01 confirms or that the PSP shares (same story and levels); PS2-only notes in §G; S005 bolt-farm impressions not carried over to PSP rates |

## G. PS2-only notes from S005 (not for this PSP guide)

Kept so nobody routes from them: slow loading on PS2 (S005 L2153-2159); PS2 controls with L2 lock-strafe and the right stick camera (L2161-2163, L2337-2413); Mirrored Levels and Expat Exchange cheats missing and only one 65-skill-point cheat on PS2 (L2165-2167); no "Check Size Matters Save" option and the Zoni code does nothing on PS2 (L2171-2186); two titanium bolts unused on PS2 and fewer buyable skins (5 Clank, 4 Ratchet, 3 Qwark) (L930-931, L2188-2190); PS2 enemy bolts worth far more than PSP (W02 L172). The PSP disc data (D§9) has all 14 cheats, the SM import, the Zoni code and 23 bolts that buy every skin.

## Open questions for the gate

1. ~~Second walkthrough~~ **Closed:** StrategyWiki has none; stages rest on D01 + S001, cross-checked by S005. Go Long and Mission: Possible stay undescribed → `to-confirm.md`.
2. ~~Dual Lacerators, Bee Mine Mk. II, Mine Launcher, Map-O-Matic, Box Breaker~~ **Answered (S005):** Lacerators Boltaire large chamber (L1279-1281), Mine Launcher Asyanica rooftops (L1463-1466), Bee Mine Azcotal Alley (L1527-1531); Map-O-Matic and Box Breaker not in the game.
3. ~~Molten Bolt, Xeno's Capacitor, Thundercloud~~ **Answered (S005 L257-263, L574-588, L638-644):** Agency PDA at the start of Challenge Mode.
4. ~~Dallas Chalice keycards~~ **Answered (S005 L961-1071; Q01 L22-34):** red Asyanica, blue Vaultbreakers, yellow Saint Qwark; Chalice in the Treehouse (Challenge Mode, all 27 codes).
5. ~~Case Files in Challenge Mode~~ **Answered (S005 L2216-2218):** cleared; levels reopen in story order.
6. ~~Warp file and RYNO / multiplier / Hot Foot 2.1~~ **Not needed:** S005 lists them as Challenge Mode gains and the route buys them there.
7. ~~Therm-Optic Shades spot~~ **Answered (S005 L833-835):** drop box on the slope before the first stealth section.
8. ~~Size Matters save skins~~ **Decided by the owner:** excluded with RA Prior Heroics.

No gate question remains open in this file.
