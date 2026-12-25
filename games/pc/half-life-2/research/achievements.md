# Achievements: app 220, all 69

33 Half-Life 2, 13 Episode One, 23 Episode Two. Steam's public list for app 220 returns the same 69 keys.

## Sources and codes

- **GD**: installed game data (entity links, `chapterN.cfg`, `skill*.cfg`, text files), build 19307283
- **SDK**: Valve's Source SDK 2013 on github.com/ValveSoftware, commit 20709ee, read online. Files under `src/game/`. It may differ from the installed build. `hl2` = shared/hl2/achievements_hl2.cpp, `hlx` = shared/achievements_hlx.cpp, `ep1`, `ep2`, `epx` = shared/episodic/achievements_*.cpp, `base` = shared/baseachievement.cpp, `mgr` = shared/achievementmgr.cpp
- **S011, S012, S013, S022**: Steam guides. S012 stops after Sandtraps. **S027**: StrategyWiki lists (conditions only, no methods)
- **A1** steamcommunity.com guide 423124097. **A2** guide 3366422413. **A3** app/220 discussion 6955341348098543003. **A4** discussion 4629233756625965116. **A5** combineoverwiki.net Garden gnome. **A6** discussion 597387988019771442

**Kind** (how progress is kept, SDK base:486-541, 638-663):

- **M**: one map event. No progress to carry. Loading a save from before it lets you repeat it
- **C n**: count to n, stored inside each save. Loading an old save restores the old count. New Game or a chapter start sets it to 0 (server/gameinterface.cpp:862, mgr:1439)
- **G n**: collected parts, stored outside saves in `gamestate.txt`. Survives loads, deaths and chapter starts
- **F**: starts at one event, judged at another. Active and failed states are stored in saves, so a save made after failing stays failed

**Redo** = chapter to restart from the menu. "Only if" means the start must lie before all progress. Story rows break only if you load a chapter past the event.

## Half-Life 2 (prefix `HL2_`)

| Key | Name | Condition | Map | Method on Hard; what breaks it | Kind | Redo | Sources |
|---|---|---|---|---|---|---|---|
| HIT_CANCOP_WITHCAN | Defiant | Hit the officer with the can | d1_trainstation_02 | Save first, throw the can at him. Cancels Submissive in that load | M | 1 | GD S013 |
| PUT_CANINTRASH | Submissive | Bin the can | d1_trainstation_02 | Reload the save, drop it in the bin. Fails if you hit him, wait too long or walk off | M | 1 | GD S013 |
| ESCAPE_APARTMENTRAID | Malcontent | Escape the raid | d1_trainstation_04 | Story | M | 1 | GD S011 |
| BREAK_MINITELEPORTER | What cat? | Break the small teleporter | d1_trainstation_05; again d3_c17_01 | Keep pressing its button. Counter is 10, unlock comes 4 s later. Leaving the lab too soon | M | 2 or 9a | GD S011 S013 |
| GET_CROWBAR | Trusty Hardware | Take the crowbar | d1_trainstation_06 | Story | M | 2 | GD |
| KILL_BARNACLESWITHBARREL | Barnacle Bowling | 5 barnacles, one blast | Route Kanal slope | Let a middle barnacle lift a barrel, shoot it near the top. A second barrel starts its own count | C 1 | 3 | hl2:17-55 S013 S022 |
| GET_AIRBOAT | Anchor's Aweigh! | Get the airboat | d1_canals_05 | Story | M | 3 | GD |
| GET_AIRBOATGUN | Heavy Weapons | Get the boat gun | d1_canals_11 | Story, wait for the fitting | M | 4 | GD |
| FIND_VORTIGAUNTCAVE | Vorticough | Find the singing vortigaunt | d1_canals_13 | After the chopper, enter the open drain pipe left of the ramp. Toxic water: go in with high health. Stand and look at him | M | 4 | GD S013 |
| KILL_CHOPPER | Revenge! | Destroy the chopper | d1_canals_13 | Story, boat gun | M | 4 | GD |
| FIND_HEVFACEPLATE | Blast from the Past | Find the charger faceplate | d1_eli_02 | Pick it up on the scrapyard ledge. Missed once the attack moves you on | M | 5 | GD S013 |
| GET_GRAVITYGUN | Zero-Point Energy | Get the Gravity Gun | d1_eli_02 | Story | M | 5 | GD |
| MAKEABASKET | Two Points | Score with DOG's ball | d1_eli_02 | Ball must fall through the hoop from above. Stack crates and drop it in. Missed after the attack | M | 5 | GD S013 |
| BEAT_RAVENHOLM_NOWEAPONS | Zombie Chopper | Ravenholm, Gravity Gun only | d1_town_01 to d1_town_05 | See notes. One swing, shot or throw | F | 6 | hl2:59-118 |
| BEAT_CEMETERY | Hallowed Ground | Cross the cemetery with Grigori | d1_town_02a | Story | M | 6 | GD |
| KILL_ENEMIES_WITHCRANE | OSHA Violation | 3 kills with the crane | d2_coast_04 | See notes | M | 7 | GD |
| PIN_SOLDIER_TOBILLBOARD | Targetted Advertising | Pin the billboard soldier | d2_coast_05 | See notes | M | 7 | GD |
| KILL_ODESSAGUNSHIP | Where Cubbage Fears to Tread | Down the Odessa gunship | d2_coast_03 | 7 rockets on Hard. Unlock 7 s later | M | 7 | GD SDK |
| KILL_THREEGUNSHIPS | One Man Army | 6 gunships | d2_coast_03 to d2_prison_01 | See notes | C 6 | Only if 7 | hl2:121-130 |
| BEAT_DONTTOUCHSAND | Keep Off the Sand! | Cross the beach off the sand | d2_coast_11 | See notes | M | 8 | GD |
| KILL_ENEMIES_WITHANTLIONS | Bug Hunt | 50 antlion kills | d2_coast_11 on | See notes | C 50 | 8 | hl2:132-154 |
| KILL_ENEMY_WITHTOILET | Flushed | Toilet kill | d1_eli_02; best d2_prison_02 | See notes | C 1 | 9 | hl2:156-178 |
| HLX_KILL_ENEMIES_WITHMANHACK (no HL2_) | Hack Attack! | 5 manhack kills | Nova Prospekt on; best Entanglement | Grab a manhack, push it into soldiers. Smashing the manhack itself does not count. Half-Life 2 only | C 5 | 9, 9a or 10 | hlx:77-103 S013 |
| BEAT_TURRETSTANDOFF2 | Warden Freeman | Second turret stand | d2_prison_07 | Story. Turrets back to a wall; all attackers must die | M | 9a | GD |
| FOLLOWFREEMAN | Follow Freeman | Lead a rebel squad | d3_c17_03 | Four named rebels must join: the first one you meet and the three pulling the screen down. Keep the first alive | M | 10 | GD |
| BEAT_TOXICTUNNEL | Radiation Levels Detected | Cross the toxic tunnel | d3_c17_06a | Story, props as stepping stones | M | 10 | GD |
| BEAT_PLAZASTANDOFF | Plaza Defender | Hold the plaza | d3_c17_07 | Story, walk through the gate with Alyx | M | 10 | GD |
| KILL_ALLC1709SNIPERS | Counter-Sniper | 5 snipers | d3_c17_09 | See notes | M | 11 | GD |
| BEAT_SUPRESSIONDEVICE | Fight the Power | Stop 3 generators | d3_c17_10b | Story, pull each energy ball | M | 11 | GD |
| BEAT_C1713STRIDERSTANDOFF | Giant Killer | Rooftop striders | d3_c17_13 | Story, 7 rockets per strider | M | 11 | GD SDK |
| DISINTEGRATE_SOLDIERSINFIELD | Atomizer | 15 soldiers into ball fields | d3_citadel_03 area on | With the blue Gravity Gun, throw soldiers or bodies into the beam. The dissolve counts, not the kill | C 15 | 12 | hl2:180-214 S013 |
| BEAT_GAME | Singularity Collapse | Destroy the reactor | d3_breen_01 | Story, 3 hits with energy balls | M | 13 | GD |
| FIND_ALLLAMBDAS | Lambda Locator | 45 caches | d1_trainstation_05 to d3_c17_12b | See notes | G 45 | Any | hl2:216-242 |

## Episode One (prefix `EP1_`)

| Key | Name | Condition | Map | Method on Hard; what breaks it | Kind | Redo | Sources |
|---|---|---|---|---|---|---|---|
| BEAT_MAINELEVATOR | Watch Your Head! | Survive the lift | ep1_citadel_02b | Knock falling debris away | M | 1 | GD S013 |
| BEAT_CITADELCORE | Containment | Contain the core | ep1_citadel_03 | Story | M | 2 | GD |
| BEAT_CITADELCORE_NOSTALKERKILLS | Pacifist | No stalker deaths at the core | ep1_citadel_03 | See notes | M | 2 | GD |
| KILL_ANTLIONS_WITHCARS | Car Crusher | 15 antlions with cars | Lowlife on | Punt a car into antlions at an open burrow before plugging it. Only vehicle models count | C 15 | 3 | ep1:15-38 S013 |
| BEAT_GARAGEELEVATORSTANDOFF | Elevator Action | Reach the garage lift | ep1_c17_00a | Story. Hold out until the lift comes, get in | M | 3 | GD S013 |
| KILL_ENEMIES_WITHSNIPERALYX | Live Bait | 30 kills by Alyx's rifle | Urban Flight street | Lure enemies into her view. Leave the burrow open for more. Your own kills do not count | C 30 | 4 | ep1:40-52 S013 |
| BEAT_HOSPITALATTICGUNSHIP | Attica! | Attic gunship | ep1_c17_02a | Rockets, use cover | M | 4 | GD |
| BEAT_CITIZENESCORT_NOCITIZENDEATHS | Citizen Escort | No citizen deaths | ep1_c17_05 | See notes | F | 5 | ep1:54-77 |
| BEAT_GAME | Escape From City 17 | Finish | ep1_c17_06 | Story | M | 5 | GD |
| BEAT_GAME_ONEBULLET | The One Free Bullet | Whole episode, one bullet | ep1_citadel_00 to ep1_c17_06 | See notes | F | 1 only | ep1:81-119 |
| EPX_KILL_ZOMBIES_WITHFLARES (no EP1_) | Zombie-que | Ignite 15 zombies | ep1_c17_00, ep1_c17_00a | Grab a flare, touch zombies with it. One flare can light many. Zombines, fast and poison zombies count | C 15 | 3 | epx:64-99 S013 |
| HLX_KILL_ENEMIES_WITHONEENERGYBALL | Conservationist | 5 kills, one ball | ep1_citadel_03, upper hall | Fire one ball into the group in the hallway. A kill with another ball restarts the count | C 1 | 2 | hlx:140-181 S011 S013 |
| HLX_KILL_ELITESOLDIER_WITHHISENERGYBALL | Think Fast! | Return an elite's ball | ep1_citadel_03 start; hospital | Catch the ball, fire at the elite who shot it. Another elite does not count | C 1 | 2 or 4 | hlx:183-215 S011 S013 |

## Episode Two (prefix `EP2_`)

| Key | Name | Condition | Map | Method on Hard; what breaks it | Kind | Redo | Sources |
|---|---|---|---|---|---|---|---|
| KILL_POISONANTLION | Acid Reflex | Kill an acid worker | ep2_outland_01a | You must land the kill | C 1 | 1 | ep2:19-40 |
| KILL_ALLGRUBS | Get Some Grub | 333 grubs | ep2_outland_01a to _04 | See notes | C 333 | 1 only | ep2:42-54 |
| BREAK_ALLWEBS | Piñata Party | 9 web caches | 01a (1), 03 (4), 04 (4) | Break every layer. No pop-up on progress | G 9 | 1, 2 | ep2:95-115 GD |
| BEAT_ANTLIONINVASION | Into the Breach | Hold the mine | ep2_outland_02 | Story. Turrets plus planted hoppers | M | 2 | GD |
| BEAT_ANTLIONGUARDS | Twofer | Kill both guards | ep2_outland_05 | Fight near thumpers, use barrels and grenades | M | 3 | GD S013 |
| KILL_ENEMIES_WITHCAR | Hit and Run | 20 car kills | From Riding Shotgun; best ep2_outland_09, _12 | You must be driving. Zombies outside the garage, then Hunters in the valley | C 20 | Only if 4 or 5 | ep2:56-79 S013 |
| BEAT_HUNTERAMBUSH | Meet the Hunters | Beat the ambush | ep2_outland_06a | Story. Punt heavy props | M | 4 | GD |
| KILL_CHOPPER_NOMISSES | Puttin' On a Clinic | No missed bombs | ep2_outland_08 | See notes | F | 4 | ep2:117-146 |
| KILL_COMBINECANNON | Gunishment! | Destroy the autogun | ep2_outland_09 | Story, grenade into its housing | M | 5 | GD |
| FIND_ALLRADARCACHES | Cache Checker | 5 radar caches | 09 (3), 10 (2) | Follow the car radar | G 5 | 5 | ep2:148-164 GD |
| BEAT_ROCKETCACHEPUZZLE | Gordon Propelled Rocket | Open the rocket cache | ep2_outland_09 | Drop the plate, grenade under it, ride up, pull the lever. The lever unlocks it. Save: blast hurts double | M | 5 | GD S013 |
| BEAT_RACEWITHDOG | Pedal to the Metal | Beat DOG | ep2_outland_10a | See notes | M | 5 | GD |
| BEAT_WHITEFORESTINN | Quiet Mountain Getaway | Inn ambush | ep2_outland_10 | Story, ends with the garage soldiers, turret and Hunters | M | 5 | GD |
| PUT_ITEMINROCKET | Little Rocket Man | Gnome in the rocket | ep2_outland_11 | See notes | M | 1 only (gnome) | GD |
| BEAT_MISSILESILO2 | Secondary Silo Secured | Close silo 2 | ep2_outland_11a | Story | M | 6 | GD |
| BEAT_OUTLAND12_NOBUILDINGSDESTROYED | Neighborhood Watch | Keep 3 buildings | ep2_outland_12 | See notes | M | 6 | GD |
| BEAT_GAME | Defense of the Armament | Save the silo | ep2_outland_12 | Last 5 striders dead. One reaching the base loses | M | 6 | GD |
| KILL_HUNTER_WITHFLECHETTES | Payback | Kill a Hunter with flechettes | ep2_outland_06a, _10 | See notes | C 1 | 4, 5 or 6 | ep2:81-93 |
| EPX_GET_ZOMBINEGRENADE (no EP2_) | Grave Robber | Take a zombine's grenade | ep2_outland_01 on | Gravity Gun, as soon as he pulls it. No kill needed | G 1 | Any | epx:19-62 S013 |
| HLX_KILL_ENEMIES_WITHPHYSICS | Bone Breaker | 30 kills with thrown props | From the mine on | Impact kills only; explosions do not count | C 30 | Only if start of line | hlx:22-48 S013 |
| HLX_KILL_ENEMY_WITHHOPPERMINE | Deadly Harvest | Kill with your hopper | ep2_outland_02 | Place hoppers in the tunnels. The mine must be one you placed | C 1 | 2 | hlx:50-75 S011 |
| HLX_KILL_SOLDIER_WITHHISGRENADE | Hot Potat0wned | Return a grenade | Advisor barn on | Grab it and fire at the same soldier who threw it, or hold it beside him | C 1 | 4 | hlx:105-138 S013 |
| GLOBAL_GNOME_ALONE | Gnome Alone | Launch event | None | See notes | - | - | GD S011 S013 A3 |

## Detailed notes

### Zombie Chopper
- Starts when d1_town_01 loads fresh. Ends at a trigger just outside the mine exit, d1_town_05 (GD)
- The game adds up your weapon uses at the start and end. Any rise fails (hl2:88-99)
- It never looks at how enemies die. Props, saws, barrels, gas, fire, car traps, turning blades and Grigori are all safe
- A crowbar swing counts even if it misses (server/basebludgeonweapon.cpp:346-353). So do grenades, all shots and both shotgun modes
- Holding another weapon is safe; pressing fire is not (S022 agrees). Safest: never leave the Gravity Gun
- Failure is only judged at the end, with no warning. Save before each fight. Wait for the unlock before you shoot. The two snipers outside are after the line

### Keep Off the Sand!
- Armed after the two rebels' scene by Laszlo ends. Sand before that is harmless
- A sensor checks what surface you stand on. One touch of sand removes the achievement from that load, even if no antlion appears (S022 agrees). Reload an earlier save
- Unlocks at the ledge before the guard arena, not in the arena
- Props may touch sand. Nothing links the thumper to the achievement, though S012 repeats a player claim that it does. Starting it is not needed

### Bug Hunt
- Only counts once you own the bugbait. Any ordinary antlion kill of an enemy counts, ordered or not. Guards do not
- Hold your own fire on the beach, in the yard and in Nova Prospekt

### Flushed
- Two toilet models count. The thrown toilet must land the kill
- Eli's scrapyard has 1, d2_prison_02 has 1, d2_prison_03 has 15. Best: take the loose toilet from the first cell block to the hole where a headcrab jumps out (S013, S022). Save first, toilets break

### Targetted Advertising
- A crossbow bolt passing the billboard arms the relay for half a second. The soldier must die in that window
- Use the crossbow from the hill where you find it. Any other kill wastes him

### OSHA Violation
- The counter runs only while you sit in the crane. Six named soldiers can count, you need three (S013 speaks of three)
- The game counts deaths while you are seated, not what killed them. Killing any soldier before you sit leaves fewer
- Lift the container and sweep it low through them. Save on the ladder

### Counter-Sniper
- Exactly five, all in d3_c17_09. The two outside Ravenholm do not count. Grenades through the window. Missed if you leave the map with one alive

### One Man Army and Uninvited Guest
- Goal is six, despite the key saying three. Your rocket must land the kill. Dropships do not count
- Gunships: Odessa (d2_coast_03), after the docks (d2_coast_04), the long bridge (d2_coast_07/08), the lighthouse (d2_coast_10), two at Nova Prospekt (d2_prison_01), and a seventh on the Nexus roof in Follow Freeman as a spare (S011)
- **Uninvited Guest is not an achievement.** Only its text is left. It is not on Steam's list, not in the SDK, and the yard fires an event nothing listens to. Kill both for One Man Army

### Lambda Locator
- 45 parts. Each counts when you take or break an item of the cache, not when you see the symbol. Kept across playthroughs
- **44/45 has two causes.** (1) Reading the file wrongly: the game's own list ends with ENDOFC1712B then EXITCATWALK. EXITCATWALK is guide cache 44 (d3_c17_08) and ENDOFC1712B is guide cache 45 (d3_c17_12b). So the last bit is cache 44. This explains S019 and a comment on S015. (2) A stale `gamestate.txt` in the old `hl2` folder can overwrite the new one in `hl2_complete` at each start (A1, S015 comment). The fix is to rename the old file. This install has neither file yet, so a fresh run should not meet it
- Other players stay at 29/45 without a known cause (A6). Check the count in the menu after each cache

### The One Free Bullet
- Starts only at ep1_citadel_00. Starting any later chapter makes it impossible
- Judged at the end: more than one bullet shot fails (ep1:93-103). By the code, zero would pass too
- Counts per trigger pull or automatic round, hit or miss: pistol, 357, SMG, pulse rifle, and the crossbow, whose bolt is typed as a bullet
- Safe by the game's own text: grenades, crowbar, rockets, Gravity Gun. By code alone, SMG grenades and pulse rifle orbs also do not count. Shotgun shells carry a second type and appear not to count (shared/hl2/hl2_gamerules.cpp:1801-1813), but nobody confirms it: **treat the shotgun as unsafe**
- Alyx's shots never count
- Use: the padlock in ep1_c17_00, one pistol shot (S011, S013, S027). It has 1 health. Save, shoot once, save again. If you miss, reload
- Fits with all other Episode One achievements in one run. Live Bait, Car Crusher and Zombie-que even replace guns
- Do not hold a gun while rushing. Keep a manual save per map

### Pacifist
- Two stalkers in ep1_citadel_03 are watched. Any death of either, by anyone, fails it for that load
- Watching stops once the upper bridge is powered. Stalkers elsewhere do not matter

### Citizen Escort
- Starts at a trigger near the start of ep1_c17_05, ends when Barney's last group is in place
- Any citizen death on the map in between fails. Barney and Alyx are not citizens
- Clear mines, soldiers and the sniper before each trip, then walk ahead. Save at the station after each group
- Some players report no unlock after a clean run (A4, Dec 2024 to Jan 2025). Others got it on the same build. No cause known. One got it after a clean replay from an early save

### Get Some Grub
- Goal 333. The maps hold 340: 93, 8, 143, 96. Seven are the same grubs placed twice where maps join (DATA-05), so **none is spare**
- Any death counts: yours, an antlion's, a minecart's
- Chapter 2 alone holds only 247. **It needs one unbroken line of saves from chapter 1.** A restart of chapter 2 sets the count to 0
- Progress shows in the achievement menu. Check it before every drop. S027 warns that losing the connection can interfere

### Little Rocket Man
- The gnome is in the radio building of ep2_outland_01, so only a line of saves from there works
- In ep2_outland_11, Lamarr must settle first; then the hatch can be shut. Shutting it with the gnome inside unlocks it about 1 s later
- The hatch locks after one closing. Closed without the gnome means reload. Leave him inside until the unlock
- No launch is needed (A5 agrees; some forum posts say otherwise)
- Carry: throw him past the shutter before fetching the car, leave him by the tracks during the chopper chase and walk back, never leave him on furniture in the garage (S013)

### Neighborhood Watch
- Only three buildings count: the sawmill (strider 2, north), the lodge (strider 7, west), the cabin (strider 8, east). Only those striders can destroy them
- The loss is fixed for that load. Save after striders 2, 7 and 8
- Kill the Hunters first; they shoot the devices down. Smaller sheds are free to lose

### Puttin' On a Clinic
- Hard takes 5 bomb hits, same as Normal; Easy takes 3 (server/hl2/npc_attackchopper.cpp:139-141, 3514-3524)
- A miss is a bomb you launched that hits anything but the chopper, or runs out without hurting it. Dropping a bomb gently is not a miss
- Quicksave after each hit, reload after each miss. Never save after a miss

### Pedal to the Metal
- You must cross the line at the base before DOG. Leave the gnome behind first, start on "step on it", take the stream then the right-hand climb. Save before Alyx starts it

### Payback
- Hunters ignore flechettes unless you threw them back (server/hl2/npc_hunter.cpp:5645-5653)
- Weaken one Hunter, hold a battery, barrel or tyre to catch flechettes, punt it at him so the blast finishes him. The flechette, not the prop, must deal the killing blow. The code does not check who gets the credit

### Gnome Alone
- Nothing to do with carrying the gnome. It marked a real launch in November 2020
- S013 and two posters in A3 got it by opening Episode Two from the menu. S011 says starting any chapter works. One A3 poster did not get it
- In the installed server file its key sits beside the "new map" event name, which fits a map-load unlock. That is a hint, not proof. The public SDK does not contain it
- **Unsettled**: whether Half-Life 2 or Episode One alone triggers it. Plan: expect it on first entering Episode Two

## General answers

- **Commentary**: no achievements while it is on (mgr:1044-1049, and the game's own text). A1 says to start a new game without it afterwards
- **Cheats**: `sv_cheats 1` blocks them; the SDK clears this at each map load (mgr:481-483), A1 says the whole session. Start fresh to be safe
- **Steam**: the game must see you logged in. A1 reports Steam Offline Mode blocks unlocks and progress. Matters on Deck: the counts stop too (base:202, 422)
- **Difficulty**: no achievement checks it (SDK, S013)
- **Progress display**: yes. The Achievements menu shows counts once a game is loaded, and "Show on HUD" pins one. Five Half-Life 2 ones stay hidden until earned (A1). Failed runs are not shown anywhere
- **Cloud**: A1 says `gamestate.txt` is not in Steam Cloud. Collect lambdas, webs and radar caches on one device

## Hard skill values

| Thing | Hard | Source |
|---|---|---|
| Damage you deal | x0.75 (Normal x1) | hl2_gamerules.cpp:77-79, no override in the installed cfg |
| Damage you take | x1.5 in Half-Life 2, x2 in both episodes | installed `skill.cfg`, `skill_episodic.cfg` |
| Not scaled | Crush, fall, drowning, poison, sniper damage | hl2_gamerules.cpp:1601-1607 |
| Ammo pickups | x0.6, at least 1 | hl2_gamerules.cpp:98-100, item_ammo.cpp:30 |
| Medkit, vial, battery | 25, 10, 15, not scaled | installed `skill.cfg`, item_healthkit.cpp:70, 123 |
| Autoaim | Off | server/player.cpp:7114 |
| Gunship | 7 rockets (Normal 5) | npc_combinegunship.cpp:2947-2957 |
| Strider | 7 rockets, same as Normal | installed `skill.cfg` |

## Open

1. Gnome Alone: exact trigger
2. Citizen Escort: why it fails for some
3. Shotgun and The One Free Bullet: code only
4. Whether the installed build matches the SDK. Its default numbers for damage and ammo do appear in the installed file
