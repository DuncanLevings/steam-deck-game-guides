# Stages — Ratchet & Clank Future: A Crack in Time (PS3, USA BCUS98124 v01.01)

**Status: Stage 2, 2026-12-25.** Built from the decoded disc (`data.md`, primary for every fact it holds: level order, gates, per-level collectible counts, prizes, vendor stock) and **two complete walkthroughs reviewed area by area**: S002 (Ratchet12345 v1.09, written for Hard; walkthrough body L632-2270 and every collectible list L2545-3815 read) and S003 (IGN wiki, all 162 pages read). Every area below rests on validated data plus both walkthroughs; agreement and conflicts are recorded per area and settled in §H. Original wording throughout; nothing is copied.

**No enemy levels exist.** `enemy.csv` gives each enemy class per-variant HP, damage, XP and bolts (D§7); difficulty and Challenge Mode scale them (`difficulty.csv`, D§8). Instead of enemy levels, each area lists its bosses and its gates.

**Tags.**

| Tag | Source |
|---|---|
| `D§n` | D01 disc data, `data.md` section n |
| `Lua <LEVEL>/<file>:<line>` | D01 level script, `source-notes/data/lv/<LEVEL>/levels/<level>/scripts/<file>` (private) |
| `CT` | `source-notes/data/tables/collectibles.txt` (designer counts per segment, named pickups, Battleplex rewards) |
| `S002 Lnnnn` | `source-notes/captures/walkthroughs/S002-neoseeker-faq-200183.md`, line |
| `IGN nnn` | S003, IGN wiki: `source-notes/captures/ign/nnn-*.md` (one page per mission) |
| `WHnnn`, `facts.md` | Fandom hub captures and the private digest |

Abbreviations: GB gold bolt, Z Zoni, HP RYNO V holo-plan, Mod Constructo mod, SP skill point, GC Great Clock, SS space sector. "First visit" = obtainable the first time you are there; "Return" = needs a later gadget, Zoni count or story point.

## A. Play order (story spine plus optional areas)

The story spine is the data order (D§3). Optional areas are slotted where they first open. Counts are D§10 / CT per level and match both walkthroughs exactly (§H, C-ST1).

| # | ID | Area | Kind | Opens when | GB | Z | HP | Mod | Story trophy |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ST-01 | Great Clock, Sector One (Clank) | story | new game | 1 | – | – | – | Rude Awakening |
| 2 | ST-02 | Zolar Forest, Quantos | story | end of GC1 | 4 | 3 | – | 1 | It Belongs in a Museum |
| 3 | ST-03 | Phylax Sector: Vorselon chase and dogfight | story | Aphelion repaired (3 Z) | – | – | – | – | – |
| 4 | ST-04 | Vorselon's warship, visit 1 | story | dogfight won | – | – | 1 | – | – |
| 5 | ST-05 | Phylax Sector: moons, depot, ships | optional | after visit 1 | 2 | 3 | – | 1 | – |
| 6 | ST-06 | Great Clock, Sector Two (Clank) | story | warp from Phylax toward Vela | 2 | – | – | – | Junior Caretaker |
| 7 | ST-07 | Vela Sector (moons, depot, ships) | optional | after GC2; Axiom barrier needs 6 Z | 4 | 5 | – | 1 | – |
| 8 | ST-08 | Molonoth Fields, Torren IV | story | in Vela | 3 | 2 | 1 | 1 | The General's Pupil |
| 9 | ST-09 | Axiom City, Terachnos | story | Thrustmaster (6 Z) breaks barrier | 2 | 3 | 1 | 2 | Savior of Axiom City |
| 10 | ST-10 | Great Clock, Sector Three (Clank) | story | warp toward Korthos | 2 | – | – | – | Senior Caretaker |
| 11 | ST-11 | Korthos Sector: Valkyrie Libra | story | after GC3 | – | – | – | – | – |
| 12 | ST-12 | Krell Canyon, Lumos | story | after Libra | 5 | 4 | 1 | 2 | Apogee Explorer |
| 13 | ST-13 | Agorian Battleplex: Bronze (story), Silver, Gold | story / optional | with Krell (either order) | 2 | 3 | 1 | 3 | (cup trophies) |
| 14 | ST-14 | Tombli Outpost, Zanifar | story | Krell done, Security Card (Bronze), Ship Tether (12 Z) | 1 | 2 | 1 | 1 | Paradox Hero |
| 15 | ST-15 | Vorselon's warship, visit 2 | story | leaving Tombli | – | – | – | – | Leave no Lombax Behind |
| 16 | ST-16 | Korthos Sector: moons, depot, ships | optional | after visit 2 (moons open earlier) | 1 | 4 | – | 3 | – |
| 17 | ST-17 | Great Clock, Sector Four (Clank) | story | warp toward Bernilius | 3 | – | – | – | Time Keeper |
| 18 | ST-18 | Bernilius Sector: Valkyrie Carina | story | after GC4 | – | – | – | – | – |
| 19 | ST-19 | Valkyrie Citadel, Vapedia | story | after Carina | 3 | 2 | 1 | 1 | Just Like Old Times |
| 20 | ST-20 | Agorian Battleplex: Raritanium | optional | after Vapedia (§D) | – | 1 | 1 | 1 | (cup trophy) |
| 21 | ST-21 | Nefarious Space Station, part 1 | story | Quantum Reflector (21 Z) | – | 1 | – | 1 | Party Crasher |
| 22 | ST-22 | Gimlick Valley, Morklon | story | automatic after part 1 | 1 | 1 | 1 | – | Somebody Call For Backup? |
| 23 | ST-23 | Bernilius Sector: moons and ships | optional | moons after Carina; ships after the Valkyries | 2 | 4 | – | 2 | – |
| 24 | ST-24 | Corvus Sector (moons, depot, ships) | optional | after Gimlick | 2 | 2 | – | 1 | – |
| 25 | ST-25 | Nefarious Space Station, part 2 | story | from the station after Gimlick | – | – | 1 | – | Revenge of the Squishy |
| 26 | ST-26 | Great Clock, Sector Five / Orvus Chamber | story (final) | after Nefarious | – | – | – | – | 88 MPH + difficulty trophies |
| 27 | ST-27 | Great Clock bonus returns (Mnemonic Stations) | optional | Clock reachable from the map once the final mission is open | (4 of the GC bolts above) | | | | |
| 28 | ST-28 | Vorselon's warship, visit 3 (Corvus) | post-game | credits rolled + 40 Z | – | – | – | – | Terraklon Assassin |
| 29 | ST-29 | Insomniac Museum (SS5 moon teleporter) | post-game | visit 3 done | – | – | – | – | Insomniac |
| 30 | ST-30 | Challenge Mode (new save) | post-game | after credits; Extras menu | – | – | – | – | Glutton for Punishment |

Totals: GB 40, Z 40, HP 10, Mod 21 (D§10, D§11). Battleplex counts in row 13 are Bronze+Silver+Gold; row 20 is Raritanium.

## B. Per-area detail

Each entry: opens / missions (story; *optional*) / bosses / collectibles with gadget and timing / vendor / unlocks / walkthrough check.

### ST-01 Great Clock, Sector One (Clank)
- Missions: Escape Dr. Nefarious' clutches; Complete the optical calibration test; Follow the Caretaker's instructions (IGN 004-006; S002 L704-741). No boss.
- GB (1): on a raised ledge in the Jasindu planet room. Needs the time-fix minigame Clank learns in GC3, then 3 repair rounds raise the platforms. **Return** (ST-27). CT: GCA01_START GB 1; S002 L2278-2284; IGN 006, 156.
- SP Outta Time: reach the end volume within a time limit from the start volume (Lua GREAT_CLOCK_A/main.lua:1114-1128; limit held in the EBOOT, 5 min per IGN 160 and S002 L2905-2909). **First visit** realistically (§missables M3).
- Unlocks: `set_level(ZOLAR_FOREST)` (D§3).
- Check: both walkthroughs agree on missions and the single return bolt.

### ST-02 Zolar Forest, Quantos
- Missions: Search Zolar Forest; Locate the missing children (3); Escort the Fongoids home; Search the Temple of Zahn (Zoni Vessel); Find the 3 Zoni; Defend the Fongoids from Lord Vorselon (mech); Repair the Aphelion (IGN 008-014; S002 L742-825). Boss: none (mech wave defence).
- GB (4; CT bridge 2, rescue 1, village 1): ledge behind the hover pad near the start, **Return with Hoverboots** (ST-08) (IGN 008, 045; S002 L2363); trail behind the crate ledge near the 2nd child, first visit (IGN 009; S002 L2367); ledge by the elder's stairs, first visit (IGN 010; S002 L2359); past the repaired ship over a log, first visit (IGN 014; S002 L2355, which files it under a return).
- Z (3, all story-path; CT village 3): temple trail, inside the temple, village armoury (IGN 012-013; S002 L3021-3031).
- Mod (1; CT rescue segment): on the moving platforms on the way to the third child, first visit (IGN 009; S002 L768, L3341).
- SP: Cold Killer (100 Zyphoids; farm the spawner flowers before destroying them, IGN 010; S002 L2721); Terrible Tourist = `SKILLPOINT_VANDALISM`, fires when 10 or fewer village breakables remain (Lua ZOLAR_FOREST/global_zolar.lua:144-148). IGN 014 says do it before warping to the ship; S002 L2727 does it on a return. Wrenchmaster is global but IGN 008 suggests the mushroom trio here.
- Vendor: Constructo Bomb 1,000; Sonic Eruptor 4,000 (script give-on-sale); Mr. Zurkon teased (D§4). IGN 008/010 agree; S002's table says Eruptor on Quantos but its body buys it on the ship (L858).
- Unlocks: Phylax Sector; Aphelion flight (3 Z repair, `zoni.csv`).

### ST-03 / ST-04 Phylax chase and Vorselon's warship, visit 1
- Missions: Track down Vorselon's ship; Defeat Vorselon's fighters (25); Infiltrate the ship; Locate the detention wing; Help the prisoners escape; Escape the ship; Fight Lord Vorselon (IGN 016-022; S002 L826-891).
- Boss: Lord Vorselon 1.
- HP1: on the floor of the Central Hub corridor, on the unavoidable path; first visit (CT GALACTON FIRST_TIME R 1; IGN 019; S002 L862, L3461).
- SP: I Think I'm Gonna Be Sick (5 U-turns in 20 s) and Stockpiler (20 fighters without a missile). IGN 017 puts both in this dogfight; S002 L2873-2883 files them under Phylax and they work against any fighters later (space combat recurs in every sector).
- Vendor: Mr. Zurkon 6,000 (D§4 Galacton; IGN 019). S002's table says 4,000 (a ToD-save discount, §H C-ST4).
- Unlocks: the Phylax moons and ships (ST-05).

### ST-05 Phylax Sector (optional; 5 moons, depot, 2 ships)
- Moons (CT SS1; names from walkthroughs): Alpha GB + Z (crank the gear on the round building; GB in the arrow crater) (IGN 024; S002 L2373, L3037); Beta Z (end of the platform chain; Swingshot) (IGN 025; S002 L3043); Gamma Z (lava course) (IGN 026; S002 L3049); Sigma GB (kill 50) (IGN 027; S002 L2383); Tau Mod (kill 50) (IGN 028; S002 L3349). All first visit.
- Space missions (3 of the 16, SS1 flag, D§9): Smuggler — destroy the Nefarious ship (20 fighters drop its shield), 1,000, then he opens the RYNO quest (IGN 030; S002 L894); Depot — shoot the irradiated asteroids, 1,000 (IGN 029; S002 L918); Stranded Terachnoid — tow to the depot, 1,000, **Return with the Ship Tether (12 Z)** (IGN 031; S002 L900-906).
- SP: Ace Pilot (20 fighters unhit) fits the Smuggler fight (IGN 030), but S002 L2673 advises waiting for the Quantum Reflector (21 Z).
- Note: the first 3 Phylax Zoni are what makes the Axiom gate (6 Z) reachable early (§C).

### ST-06 Great Clock, Sector Two (Clank)
- Missions: Travel with Sigmund; Unlock Clank's memory banks; Tour the Great Clock; Destroy the Hypersonic Brainwave Scrambler (IGN 033-036; S002 L930-991). Clank gets the Chronoscepter and Time Bombs here (S002 L956).
- Boss: Hypersonic Brainwave Scrambler.
- GB (2; CT GCB02_CHAMBER both): right of the wall before the hanging steps, first visit (IGN 033; S002 L2294); Mnemonic Station bonus puzzle, **Return** (ST-27) (IGN 157; S002 L2302-2306).
- SP: Temporal Pacifism (Quantum Annex 3 without hurting a Teratrope; Lua GREAT_CLOCK_B/main.lua:2563; S002 L2887 suggests coming back with Bypass Puzzle); What Goes Up... (crate airborne 3 s; time-bomb a crate stack; S002 L2899); Custodian of Time (50 repairs across all Clock sectors; cumulative).
- Unlocks: Vela Sector (`set_level(SPACE_SECTOR_2)`).

### ST-07 Vela Sector (optional; 7 moons, depot, 1 ship)
- Moons (CT SS2): Alpha GB + Z (Hoverboots; right and left forks) (IGN 052; S002 L2421, L3081); Beta GB + Z (glide into a distant hut; Hoverboots) (IGN 053; S002 L2431, L3087); Gamma GB + Z (crater GB; Z chase on Hoverboots) (IGN 056; S002 L2437, L3111); Delta Z (fire course) (IGN 054; S002 L3093); Epsilon Z (Swingshot, battery bots, Hoverboots) (IGN 055; S002 L3101); Sigma Mod (kill 60) (IGN 057; S002 L3371); Tau GB (kill 50) (IGN 058; S002 L2443).
- **Gadget gate:** Alpha, Beta, Gamma (GB and Z) and Epsilon need the **Hoverboots** from Molonoth (ST-08). Delta, Sigma, Tau are open on arrival. Both walkthroughs do Vela after Axiom.
- Space missions (3, SS2 flag): Depot — tow the Vullard ship (20-fighter ambush), 3,000 (IGN 059; S002 L1172); Depot — comet core sample, 3,000, needs Harmonic Plating (9 Z) and Tether (12 Z) (S002 L1186-1192; IGN 059); Orion's ship — tow 3 pieces of junk, 3,000, Tether (IGN 060; S002 L1160).
- SP: Chasing Tail (15 s behind a comet; plating) (IGN 059; S002 L2843); No Respect for the Dead = `SKILLPOINT_GRAVE_ROBBER` (Lua SPACE_SECTOR_2/space.lua:113; ship graveyard between Alpha and Delta, S002 L2849).
- Gate: Terachnos barrier needs Thrustmaster 500 = 6 Z (Lua SPACE_SECTOR_2/functions.lua:229, 342; S002 L1074; IGN 046).

### ST-08 Molonoth Fields, Torren IV
- Missions: Travel to Molonoth Fields; Find directions to Volgram Pass; Travel to the Hollow; Help end Code 11-13 (battery bots); Venture into Volgram Pass; Chase down Alister Azimuth; Master the Hoverboots; Return to the Aphelion (IGN 038-045; S002 L992-1075). No boss.
- Gets: **Hoverboots** (Lua MOLONOTH/gameplay_7_hoverboot_training.lua:560; IGN 044; S002 L1054).
- GB (3; CT junkyard 1, Azimuth 2): crystal area by the ship is a **time anomaly — Return after GC3** (IGN 039, 067; S002 L2397); below the course rails and among the flame-rimmed saucer during the final course, first visit (IGN 045; S002 L2393, L2405).
- Z (2): over the ledge by the guardian head (IGN 040; S002 L3057); the Zoni that flies off at the course finish (CT `zoni_hoverboot`; IGN 045; S002 L3061). First visit.
- HP2: oil the rusty spring by the Hollow entrance and launch. **Return with the OmniSoaker** (Krell, ST-12) (IGN 074; S002 L3469).
- Mod (1; CT junktown): behind the Vullards' machine / past the vendor bridge, first visit (IGN 041; S002 L3355).
- SP: Son of Kaden = `SKILLPOINT_HOVERBOOT_PRO`: touch three volumes and finish under the time limit (Lua MOLONOTH/gameplay_8_hoverboot_chase.lua:282-302); the script handles the trial after it is already done (`bTimeTrialDone`), so it can be retried. Spring Cleaning (all junk piles) (S002 L2829; IGN 160).
- Vendor: Dynamo of Doom 16,000 (D§4 row `ELECTROBALL`; IGN 041). See C-ST3 on the name.
- Trophy The General's Pupil (course finish; S002 L3563 under 60 s).

### ST-09 Axiom City, Terachnos
- Missions: Rendezvous at Neurox Plaza; Bypass the defence system; Infiltrate Pollyx Industries; Destroy the VX-99 (IGN 047-050; S002 L1076-1157).
- Boss: VX-99 (two phases plus a 15 s escape).
- Z (3; CT bus depot 1, spaceport 2): flying Zoni near the start (Swingshot chain); Zoni hiding in a crate among the spaceport shelves; Zoni in a barred cell — carry a battery bot through the transport tube (IGN 047; S002 L3067-3075). First visit.
- HP3: spaceport crate platforms behind the lowered barriers (IGN 047; S002 L3475). First visit.
- Mods (2; CT bus depot 1, tech centre 1): end of the rotating Swingshot route (bomb proximity); side room after the first Pollyx fight (bomb Skyburst) (IGN 047, 049; S002 L3361, L3365).
- GB (2; CT theatre 1, tech centre 1): Pollyx high ledge after the boss (IGN 050 gets it before leaving; S002 L2415 on a return); Neurox Plaza fountain is a **time anomaly — Return after GC3** (IGN 067; S002 L2411).
- SP: Negative, Ghostrider! (5 saucers before they unload, in the Plaza defence; IGN 048; S002 L2717 suggests a replay); Baggage Handler (`SKILLPOINT_BAGGAGE_HANDLER` when every luggage pod is destroyed, Lua AXIOM_CITY/gameplay_0_global.lua:399; S002 L2825 dying respawns them); Terachnoid Rave (12 dancing) **needs the Groovitron (Battleplex) — Return**; Orvus' Son suggested at the first mech (S002 L2637).
- Vendor: Tesla Spikes 19,000 (row `TURRET`); armour LVL2 10,000 = Ectoflux (D§4, D§6; IGN 047). S002's body buys Ectoflux on Lumos (L1318).
- RYNO V is built by the Smuggler at the Axiom spaceport once all 10 plans are held (S002 L578; IGN 147; D§10 `global_ryno.lua`).

### ST-10 Great Clock, Sector Three (Clank)
- Missions: Follow Sigmund to the orientation room; Meet Orvus in Clank's subconscious; Learn how to repair time; Fix time across the universe (Quantos, Torren IV, Terachnos); Return to Sigmund (IGN 062-066; S002 L1198-1269). No boss.
- GB (2; CT GCC02_SUBCON both): repaired object after the second time puzzle, first visit (IGN 065; S002 L2312); Mnemonic Station bonus, **Return** (IGN 158; S002 L2320).
- SP: Master of Time (round 30 of the planet time-fix game; IGN 156 uses the GC1 hologram, S002 L2657 any hologram); Regifter fits here or GC4 (S002 L2689).
- Unlocks: the time-anomaly GBs on Molonoth and Axiom; Korthos Sector.

### ST-11 Korthos Sector arrival
- Boss: Valkyrie Libra (space, 3 phases with escorts), required for Lumos (IGN 067; S002 L1290). D§3: Krell and the Battleplex open together after Libra.

### ST-12 Krell Canyon, Lumos
- Missions: Explore Odin Caves; Destroy the Agorian riders; Hunt down the Hydra Tanks (2); Eliminate Agorian air support; Explore Vogal Caves; Return to the Aphelion (IGN 069-074; S002 L1272-1363). Bosses: two Hydra Tanks.
- Gets: **OmniSoaker** in Vogal Caves (IGN 073; S002 L1352).
- Collectibles (CT: GB mine cave 3, tank 2; Z sniper, tank, fighters, cave 1 each; Mod sniper 1, cave 1; HP fighters 1). IGN 069-074 gets 1 GB, 2 Z and sees 1 Mod before the OmniSoaker, then sweeps **4 GB, 2 Z, the HP and a Mod** after it on the same visit (battery-bot rooms, water the waterfall plant, chases on hover ramps). S002 lists GB24-28, Z17-20, HP4, Mod pistol rapid fire and Mod shotgun slug (L2449-2473, L3117-3129, L3481, L3377-3381) without timing; GB28 needs a watered Hydroplant. **All same-visit**, since the OmniSoaker comes before the exit.
- SP: Bug Bait (be hurt by every Tetramite lair in one life; S002 L2799 needs OmniSoaker and 50+ nanotech; IGN 069, 073); Treasure Hunter (`SKILLPOINT_TREASURE_HUNTER`, all camo crates; Lua KRELL_CANYON/main.lua:1544-1564; S002 L2805 gives only an external map).
- Vendor: Plasma Striker 33,000 (D§4; IGN 069).
- Unlocks: Tombli lead (Azimuth) and Qwark's capture (Battleplex). Molonoth HP2 now reachable.

### ST-13 Agorian Battleplex, Championship I
- Opens with Krell (D§3 presets `go_after_arena_and_krell` / `go_after_krell_and_arena`). Challenges unlock in order (`arena.csv` order 1-5). Full table §D.
- Bronze is story: its final gives the Negotiator and the Nefarious Security Card and sets `arena_complete` (D§3; IGN 076-077; S002 L1412, L630). Silver and Gold are optional and can be done now or later (S002 L1428-1430; IGN 075 does all three now).
- Vendor: Groovitron Glove 22,000; armour LVL3 50,000 = Thermaflux (D§4, D§6; IGN 075). S002's body buys the Groovitron on Zanifar (L1579).
- Arcade cabinets in the lobby: My Blaster Runs Hot (trophy at 10,000 points, SP Master Blaster) (D§10; S002 L2753, L3633).
- SP (6): Interception! (catch a bomb, Return to Sender); Impatient Champion = `SKILLPOINT_NOOBS60SECONDS` (Gone in 60 Seconds under the limit; Lua AGORIAN_ARENA/arena_chal_silv_1.lua:277); Lifted and Gifted (a whole challenge on Hoverboots); Master Blaster; Praetorian Guard (Hydra Tank with the wrench only, Triumvirate); Flawless (Overkill without a hit, Raritanium) (S002 L2735-2787; IGN 160).

### ST-14 Tombli Outpost, Zanifar
- Opens: Krell done, Security Card from Bronze, and the satellites around Zanifar pulled with the Ship Tether (12 Z) (Lua SPACE_SECTOR_3/functions.lua:756-770, 918-929; S002 L1428, L1592). IGN 079 calls it a wrench pull; the data gate is the Tether.
- Missions: Travel to the past; Deactivate the containment grid; Explore the Fongoid village in the past; Oil the crane's winch crank in the past; Plant the vine seeds; Return to the present; Infiltrate the Tombli Outpost (IGN 079-086; S002 L1564-1677). No named boss (grid wave fight).
- Z (2): past the stranded Fongoid (chase); tower base by the door (IGN 081; S002 L3135-3139). First visit.
- GB (1): drilling-rig ledge after the vine grind / kick-pad launch, Hoverboots (IGN 081; S002 L2479). First visit.
- HP5: platform right of the tower doors, long glide (IGN 081; S002 L3487). First visit.
- Mod (1): behind the column by the rusty crank in the present, after oiling the crank (IGN 085; S002 L3387). Same visit.
- SP: You're Fired (keep an oil fire burning 30 s; S002 L2631).
- Vendor: CryoMine Glove 41,000 (D§4; S002 table 41k; IGN 080 says 45,000, C-ST5).
- Unlocks: Vorselon visit 2 (cutscene on leaving).

### ST-15 Vorselon's warship, visit 2
- Missions: Locate and board; Rescue General Azimuth; Fight Lord Vorselon again; Free General Azimuth (three generators); Escape; Defend General Azimuth (turret) (IGN 088-093; S002 L1678-1753).
- Boss: Lord Vorselon 2. No collectibles (CT: Galacton only has the visit-1 plan).
- Vendor: Buzz Blades 48,000 (D§4 script; IGN 089). S002 table 30,000 (ToD discount).
- Unlocks: Korthos side missions; Great Clock Sector Four and Bernilius (D§3).

### ST-16 Korthos Sector (optional; 7 moons, depot, 3 ships)
- Moons (CT SS3): Alpha GB + Z (crater; Z chase on Hoverboots) (IGN 095; S002 L2495, L3163); Beta Z (fuses, jump pads) (IGN 096; S002 L3169); Delta Z (vanishing platforms, Hoverboots) (IGN 097; S002 L3175); Gamma Z (OmniSoaker cools heated platforms) (IGN 098; S002 L3183); Omega, Sigma, Tau Mods (kill 25 each) (IGN 099-101; S002 L3411-3423). Gamma needs the OmniSoaker (ST-12).
- Space missions (6, SS3 flag): Agorian escort to the Battleplex (20 fighters); Vullard junk hauler tow; Depot OmniGasket from Beta; Alpha destroy 3 holo-boards; Depot tow the boards back; Alpha set them up (IGN 094-105; S002 L1754-1837). All 6000 per IGN.
- SP: The Samaritan skill point = `SKILLPOINT_THUG_FOR_LESS`, set with the SS3 mission flag (Lua SPACE_SECTOR_3/functions.lua:305-307). The **trophy** The Samaritan needs all 16 missions in all five sectors (S002 L3760; D§9).

### ST-17 Great Clock, Sector Four (Clank)
- Missions: Meet Sigmund at Mnemonic Station Iota; Test Mnemonic Station Iota; Proceed to the Orvus Chamber (IGN 107-109; S002 L1838-1884). No boss.
- GB (3; CT start 1, middle 2): inside the split wheel near the start, first visit (IGN 107; S002 L2333); Fastoon hologram time game after the last puzzle, first visit (IGN 109; S002 L2337); Mnemonic Station bonus, **Return** (IGN 159; S002 L2345).
- SP: Braniac (`SKILLPOINT_BRANIAC`, last puzzle room fast; Lua GREAT_CLOCK_D/gcd_puzzles_main.lua:198; S002 L2893 unsure whether Bypass Puzzle allows a retry).

### ST-18 / ST-19 Bernilius arrival and Valkyrie Citadel, Vapedia
- Boss in space: Valkyrie Carina (D§3; IGN 110). S002 L1899 names her differently (C-ST6). The Tether pulls her shield.
- Missions: Locate and rescue Clank; Infiltrate the Citadel; Track down Cassiopeia (IGN 112-114; S002 L1885-1974). Boss: Cassiopeia. Ratchet regains Clank (Time Bombs, Heli-pack) (Lua VALKYRIE_FLEET/gameplay.lua:2549-2627).
- Z (2; CT islands 1, towers 1): beside the first rusty hover bolt; on the lift in the round training room (IGN 113-114; S002 L3189-3193). First visit.
- GB (3; CT islands 2, towers 1): two from the oiled crank's kick pads (Swingshot) and one behind a door in the battery-bot room (IGN 113-114; S002 L2501-2509). First visit (OmniSoaker oil).
- HP8 and Mod (1): beside that same room / the gear-lowered wall (IGN 114; S002 L3503, L3429). First visit.
- Vendor: Mag-Net Launcher 74,000 (D§4; IGN 113). S002 table 40,000 (ToD discount).
- Unlocks: Battleplex return (§D), Bernilius ships, the Nefarious barrier (21 Z).

### ST-20 Agorian Battleplex, Raritanium Cup (optional)
- **Unlock (settled, phase 13-19 writer, 2026-12-26):** the Raritanium Cup needs the **Gold Cup done plus the Bernilius Sector entered once**. Entering Korthos after Bernilius has been entered sets `Arena_Visit2` and Mac calls with the optional Return to the Battleplex mission (Lua SPACE_SECTOR_3/functions.lua:2225-2233 `f_arena2_unlock`); the Raritanium challenges are added on landing only with `Arena_Visit2` and the Gold Cup done (AGORIAN_ARENA main.lua:9-15, arena_chal_gold_5.lua:153). Vapedia itself is not a condition. This supersedes the next line where they differ.
- Opens: the optional "return to the Battleplex" mission is added once Vapedia is done and either a Bernilius moon is finished, 15 minutes pass in Bernilius, or another sector is entered (Lua SPACE_SECTOR_4/functions.lua:1236-1295, space.lua:113-119; SPACE_SECTOR_3/functions.lua:2225-2233). IGN 115: fly into Korthos and wait for the call. S002 L1518 also requires Gold first (not visible in the scripts read; C-ST7).
- Prizes in §D (Z, HP7, Mod, Treasure Mapper, Chimp-o-Matic).

### ST-21 Nefarious Space Station, part 1
- Opens: guard ship (30 fighters drop its shield) and the Quantum Reflector (21 Z) to pass the satellites (Lua SPACE_SECTOR_4/functions.lua:768-807; IGN 116; S002 L1973).
- Missions: Rendezvous with Qwark; Scan Dr. Nefarious; Destroy Dr. Nefarious' space armada; Escape (IGN 117-120; S002 L1975-2020). No boss.
- Z (1; CT soaker segment): oil the rusty bolt, chase the Zoni from the cyclone (IGN 117; S002 L3199). First visit.
- Mod (1; CT satellite segment): ledge near the first/armour vendor (pistol ricochet) (IGN 117; S002 L3435). First visit.
- SP: Pest Control (`SKILLPOINT_PEST_CONTROL`: empty both Teratrope pods with only Hyper Strike kills; Lua NEFARIOUS_STATION/gameplay_0_global.lua:390-408).
- Vendor: Rift Inducer 5000, 91,000 (D§4; IGN 117).

### ST-22 Gimlick Valley, Morklon
- Missions: Find a way off Morklon; Enter the time portal; Free Zahn Gribnak; Destroy the Hydra Tanks; Plant the vine seeds; Ride the vine; Defeat Commander Argos; Return to the present; Find a power source for the ship (IGN 122-130; S002 L2053-2163).
- Bosses: two Hydra Tanks; Commander Argos.
- Z, GB, HP10 (CT segment 03_HAPPY, all three): around the dam after Argos changes the present (ledges by the first battery bot; watered Hydroplant; alcove along the stream) (IGN 130; S002 L2527, L3235, L3515). First visit, **before boarding the ship** (both walkthroughs).
- Vendor: armour LVL4 250,000 = Hyperflux, the last shop item (D§6; IGN 123; S002 L2083). Big bolt pool, S002 L2083 suggests weapon-XP farming here.
- Unlocks: station part 2 and Corvus (D§3).

### ST-23 Bernilius Sector (optional; 6 moons, 2 ships)
- Moons (CT SS4): Alpha GB + Z (glide from moving platforms; oil a spring) (IGN 132; S002 L2515, L3207); Gamma GB + Z (IGN 135; S002 L2521, L3227); Beta Z (teleporter chain) (IGN 133; S002 L3213); Delta Z (vanishing blocks) (IGN 134; S002 L3219); Sigma Mod (kill 40), Tau Mod (kill 30) (IGN 136-137; S002 L3441-3447).
- Space missions (2, SS4 flag; prompts only after the Valkyries, Lua SPACE_SECTOR_4/space.lua:76-79): Smuggler spy satellites, 12,000; Terachnoid convoy, 12,000 (IGN 138-139; S002 L2023-2045).
- SP: Hit and Run (10 kills with the Quantum Reflector, 21 Z) (S002 L2857).

### ST-24 Corvus Sector (optional; 4 moons + museum moon, depot, ship)
- Moons (CT SS5): Alpha Z (IGN 141; S002 L3241); Beta GB + Z (long course with water, ice and oil; IGN 142 warns not to take the teleporter after the Zoni before the GB) (S002 L2533, L3247); Sigma GB (kill 35) (IGN 143; S002 L2543); Tau Mod (kill 40) (IGN 144; S002 L3453).
- Space missions (2, SS5 flag): Warlock escort to Snookiebear, 18,000; Depot destroy 50 ships, 18,000 (IGN 145-146; S002 L2166-2188).
- Post-credits: Vorselon's ship arrives here (ST-28); the museum moon teleporter (ST-29).

### ST-25 Nefarious Space Station, part 2
- Mission: Confront and destroy Dr. Nefarious (IGN 147-148; S002 L2194-2231). Boss: Dr. Nefarious (multiple phases).
- HP9: behind the boulder pile by the warp after the last tank and saucer wave (CT BOSS_TRAV R 1; IGN 147; S002 L3509). Then take the warp to the Aphelion and fly to Axiom for the RYNO V (IGN 147).

### ST-26 Great Clock, Sector Five / Orvus Chamber
- Missions: Beat Azimuth to the Orvus Chamber (Clank); Stop General Azimuth at all costs (IGN 150-151; S002 L2232-2270). Boss: Alister Azimuth. No collectibles.
- After the kill: `beat_game_trophy()`, credits, then the warp-back / Challenge Mode screen (D§3, D§9; Lua GREAT_CLOCK_E/end.lua:14). Dying in the fight returns you outside with a time portal back to the station (S002 L2252).

### ST-27 Great Clock bonus returns
- The game itself invites returns to repaired Clock sectors for Sigmund's Mnemonic Station bonus challenges (text bank, `text_all.tsv` tag 001e51c2). The Clock appears on the galactic map once the final mission has started (Lua SPACE_SECTOR_4/space.lua:107-110 shows a map help line when `GCE_CLANK_START` is set). IGN 155/161: reach it from the Nefarious Station time anomaly before the final boss, or after the credits via warp-back.
- Covers 4 GB: GC1 Jasindu room, GC2, GC3 and GC4 Mnemonic Stations (IGN 156-159; S002 L2278, L2302, L2320, L2345). With 36 GB held before this, these finish Bolt Collector (IGN 143).

### ST-28 Vorselon's warship, visit 3 (post-game)
- Opens only after the credits and with all 40 Z (`f_check_vorselon3_unlocked`, D§3; IGN 152-153; S002 L3309-3313; WM093).
- Mission: Vanquish Lord Vorselon (turret waves, battery bots, oil and grapple, boss, timed escape). Boss: Lord Vorselon 3. Trophy Terraklon Assassin (EBOOT, D§9).

### ST-29 Insomniac Museum (post-game)
- `unlock_museum()` after visit 3 with 40 Z; teleporter on a Corvus moon / map position above Phylax (D§3; IGN 154; S002 L3333). Trophy Insomniac on load (Lua INSOMNIAC_MUSEUM/main.lua:26). Two Hoverboot race tracks, no reward found (D§10).

### ST-30 Challenge Mode
- Creates a **new save file**; keeps experience, weapons, armour, bolts (text bank tags 009999a3, 00ae0760, 00afdd22); bolt multiplier unlocked; Omega levels 6-10 (D§8; S002 L408). Startable from the credits screen or later from Extras (S002 L2268; IGN 152). Glutton for Punishment = finish a CM run.

## C. Zoni gates (data) and when they can be met

| Gate | Zoni | Evidence | Earliest way to meet it |
|---|---|---|---|
| Aphelion flight | 3 | `zoni.csv`; Zolar story | automatic (Zolar's 3) |
| Terachnos barrier (Axiom) | 6 | Lua SPACE_SECTOR_2/functions.lua:229, 342 | Zolar 3 + Molonoth 2 = 5: needs **at least 1 more** from Phylax Alpha/Beta/Gamma or Vela Delta (no gadget) |
| Ship Tether: Zanifar satellites, tows | 12 | Lua SPACE_SECTOR_3/functions.lua:759, 924 | story path gives Zolar 3, Molonoth 2, Axiom 3, Krell 4, Bronze 1 = 13 |
| Quantum Reflector: Nefarious barrier | 21 | Lua SPACE_SECTOR_4/functions.lua:772, 807 | story path to Vapedia gives about 17 (13 + Tombli 2 + Vapedia 2); needs moons or Silver/Gold cups |
| Vorselon 3 | 40 | `zoni.csv` note; D§3 | everything, after the credits |

Other upgrades (Harmonic Plating 9, Kinetic Demolishers 15, Plasma Torpedoes 18, Polarity Plating 24, Proton Cutters 27, Swarm Rockets 30, Xulian Overthruster 35) are given on reaching the count (`give_reward()`, D§10).

## D. Agorian Battleplex (data `arena.csv` via CT; names from S002 and IGN)

| Cup | # | Challenge (S002 / IGN name) | First-clear prize | Bolts | Evidence |
|---|---|---|---|---|---|
| Bronze | 1 | Welcoming Party | – | 1,500 | CT BRONZE_1; S002 L1382; IGN 076 |
| | 2 | Armageddon Outta Here | Z | 2,000 | S002 L1390 |
| | 3 | Return to Sender (weapon-restricted) | Mod (bomb shrapnel) | 2,500 | S002 L1396 |
| | 4 | Death From Above | HP6 | 3,000 | S002 L1402 |
| | 5 | Bros Before Foes (War Grok) | Negotiator + Security Card | 3,500 | S002 L1412 |
| Silver | 1 | Gone in 60 Seconds (timed) | GB | 4,000 | S002 L1440; IGN 077 |
| | 2 | Fun With Fusion Turrets | Z | 4,500 | S002 L1446 |
| | 3 | The Art of Negotiation (restricted) | Mod (pistol impactor / explosive) | 5,000 | S002 L1452 |
| | 4 | Name Your Poison (gas) | Box Basher 2000 | 5,500 | S002 L1458 |
| | 5 | Triumvirate of Terror (Elite Hydra Tank) | **Spiral of Death** (row `WPN_FANBOY`) | 6,000 | S002 L1464; IGN 077 |
| Gold | 1 | Untouchable | GB | 6,500 | S002 L1484; IGN 078 |
| | 2 | Endangered Species (timed) | Z | 7,500 | S002 L1492 |
| | 3 | The Quick and the Dead (timed) | Armor Magnetizer (row `BOLT_MAG`) | 8,000 | S002 L1498 |
| | 4 | Agorian Roulette (weapon cycle) | Mod (shotgun) | 8,500 | S002 L1504 |
| | 5 | Double Jeopardy (Grok + Hydra) | Constructo Shotgun | 9,000 | S002 L1510 |
| Raritanium | 1 | Fire Proof (timed, restricted) | Z | 5,000 (IGN 9,000) | S002 L1520; IGN 115 |
| | 2 | Toxic Engagement (gas, boss) | HP7 | 10,000 | S002 L1526 |
| | 3 | The Exterminator (restricted) | Mod (shotgun) | 15,000 | S002 L1532 |
| | 4 | Battery Bots on the Battlefield (timed) | Treasure Mapper | 20,000 | S002 L1540 |
| | 5 | Overkill (20 rounds) | **Chimp-o-Matic** (row `WPN_CHRONOFLUX`) | 25,000 | S002 L1552; IGN 115 |

**Cup fit.** Bronze is required right after Krell (or before it) for the Security Card. Silver and Gold are best right after Bronze: they add 2 Z toward the 12/21 gates, a GB each, the Box Basher, Armor Magnetizer, Spiral of Death and Constructo Shotgun, and both walkthroughs do them then (IGN 075; S002 L1428). Raritanium opens after Vapedia (ST-20); Overkill is easier with the RYNO V (S002 L1556), so it can wait until after the Nefarious part 2 plan, or until post-game.

## E. Space missions (The Samaritan trophy, 16)

| Sector | Missions (data flag names, D§9) | Walkthrough names | Gate |
|---|---|---|---|
| Phylax (3) | Thin the Ranks, radioactive space, tow | Smuggler fighters; Depot asteroids; Stranded Terachnoid | tow needs Tether (12 Z) |
| Vela (3) | comet, lost ship, junk | Depot comet; Depot Vullard tow; Orion's junk | comet Harmonic Plating + Tether; junk Tether |
| Korthos (6) | champion escort, transport, prized junk, 3 ad wars | Agorian escort; Vullard hauler; OmniGasket; 3 holo-board jobs | Tether |
| Bernilius (2) | poke, convoy | Smuggler spy satellites; Terachnoid convoy | Valkyries beaten |
| Corvus (2) | star, clean-up | Warlock escort; Depot 50 ships | after Gimlick |

Declining a mission is not permanent; the NPC offers it again (D§9).

## F. Gadget-gated and story-gated returns (summary)

| Item | Needs | Return when |
|---|---|---|
| Zolar GB (hover pad) | Hoverboots | after Molonoth |
| Molonoth GB (crystal anomaly), Axiom GB (fountain anomaly) | GC3 time repair | after GC3 |
| Molonoth HP2 | OmniSoaker | after Krell |
| Axiom SP Terachnoid Rave | Groovitron | after the Battleplex vendor |
| Vela Alpha/Beta/Gamma/Epsilon GB + Z | Hoverboots | after Molonoth (Vela is usually done after Axiom anyway) |
| Phylax tow, Vela comet and junk, Korthos jobs | Tether 12 Z (+ Harmonic Plating 9) | after about Krell + Bronze |
| Korthos Gamma Z | OmniSoaker | after Krell |
| Ace Pilot, Hit and Run | Quantum Reflector 21 Z | after about Vapedia |
| GC1-GC4 Mnemonic / Jasindu GBs (4) | final mission open | end of game or post-game |
| Vorselon 3, Museum | credits + 40 Z | post-game |

Weapon-gated global SPs: Shock Therapy (Mag-Net + Tesla), Friend of Fred (Rift Inducer), Simple Art of Armageddon (RYNO V), Subzero Hero (CryoMine), Round Trip (Spiral of Death), Party Crasher and Dance, Monkey, Dance (Groovitron).

## G. Recommended order choices

1. **Phylax moons before GC2** (at least one Zoni moon): needed for the 6-Zoni Axiom gate; do Alpha, Beta, Gamma, Sigma, Tau and the Smuggler and Depot jobs while there (both walkthroughs).
2. **Vela after Axiom:** four of its moons need the Hoverboots; Delta, Sigma and Tau can be done first if a Zoni is short.
3. **Korthos: Krell → Battleplex (Bronze, Silver, Gold) → Tombli.** Data allows Krell or the Battleplex first; Krell first gives the OmniSoaker and Plasma Striker, and the Battleplex then adds the Zoni that make the Tether certain before Tombli (IGN 075; S002; WH023 also advises Lumos first). C5 in `facts.md` is settled as free, Krell first recommended.
4. **Korthos side jobs after Vorselon visit 2** (both walkthroughs), with the moons; the Molonoth HP2 return fits right after Krell.
5. **Raritanium after Vapedia**, Overkill once the RYNO V is built if it is too hard earlier.
6. **Bernilius moons and Corvus before Nefarious part 2:** both walkthroughs finish all Zoni, mods and non-Clock GBs there, so the 40th Zoni is held at the credits.
7. **Great Clock bonus bolts** when the final mission opens, before Azimuth, or after warp-back.
8. **After the credits: warp back**, then Vorselon 3 → Museum, then start Challenge Mode from Extras (`missables.md` M1).

## H. Conflicts and how they were settled

| ID | Conflict | Settled |
|---|---|---|
| C-ST1 | Per-area counts | No conflict: S002's numbered lists (GB1-40, Z1-40, HP1-10, 21 mods) and IGN's per-page finds fall exactly into the data's per-level counts for all 17 GB levels, 14 Z levels, 9 HP levels and 13 Mod levels |
| C-ST2 | `data.md` §5 herosetup note (SS2 2 mods, Axiom 1) vs `level.csv` (SS2 1, Axiom 2) | Both walkthroughs: Vela has 1 mod (Sigma), Axiom 2. `level.csv` wins; the debug note is wrong |
| C-ST3 | **Weapon names in `data.md` §4** for four rows | Arena rewards (CT: Silver 5 `WPN_FANBOY`, Raritanium 5 `WPN_CHRONOFLUX`), both walkthroughs (Silver = Spiral of Death, Raritanium = Chimp-o-Matic, Dynamo 16,000 on Molonoth, Tesla 19,000 on Axiom) and WH033's Omega prices (Dynamo 171k, Tesla 205k, Spiral 278k, Chimp 501k) all agree: `ELECTROBALL` = Dynamo of Doom, `TURRET` = Tesla Spikes, `FANBOY` = Spiral of Death, `CHRONOFLUX` = Chimp-o-Matic. `data.md` §4 and §10 have these four names swapped; **data.md needs correcting** (not edited here) |
| C-ST4 | S002 prices for Zurkon 4k, Groovitron 15k, Buzz Blades 30k, Mag-Net 40k | These are the four ToD-save discount weapons (`facts.md` WH033); data and IGN give 6k, 22k, 48k, 74k. Data wins; the discount is a separate note |
| C-ST5 | CryoMine price: IGN 080 45,000 vs data and S002 41,000 | Data wins (41,000) |
| C-ST6 | Bernilius space boss name (S002 L1899 vs data/IGN "Carina") | Data and IGN 110 win: Valkyrie Carina |
| C-ST7 | Raritanium prerequisite: S002 says Gold cup + Vapedia; IGN says after Vapedia | **Settled** from the arena and Korthos scripts: Gold Cup done plus the Bernilius Sector entered once (see ST-20). Vapedia is not itself a condition |
| C-ST8 | Where gear is bought: S002 table vs body (OmniSoaker/Hoverboots swapped in its gadget table; Sonic Eruptor, Ectoflux and Groovitron placed differently) | Data sale-open rows and IGN agree: Hoverboots Molonoth, OmniSoaker Krell, Eruptor Zolar, Ectoflux Axiom, Groovitron Battleplex |
| C-ST9 | Tombli access: IGN 079 wrench vs S002 Ship Tether | Data gate is the Tether (12 Z) |
| C-ST10 | Armour names per row (`data.md` §6 left open) | IGN 047/075/123 and S002 L604-612: LVL2 Ectoflux 10,000 (Axiom), LVL3 Thermaflux 50,000 (Battleplex), LVL4 Hyperflux 250,000 (Gimlick), starting Holoflux. Settled |
| C-ST11 | Timing of some first-visit items (Zolar log GB, Axiom Pollyx GB, Terrible Tourist): IGN gets them on the first visit, S002 on a return | Both are possible: none is gadget-gated. Route takes them on the first visit |
| C-ST12 | Krell mod identities: CT pickup names `CUSTOM_BOMB_PILLAR` and `CUSTOM_PART_SHOTGUN_SLUGS` vs S002/IGN "pistol rapid fire" and "shotgun slug" | Count agrees (2). Which part the first pickup gives is a pvar (not decoded); use the walkthrough names with a note. Low impact (The Gunsmith needs all 21 regardless) |
| C-ST13 | Warp-back point: game text says before the Azimuth kill; S002 L2268 and IGN 152 say back before Nefarious / at the station | Both leave every item reachable. Exact point to be confirmed while playing (no route impact) |
| C-ST14 | Skill point count: S002 lists 45, IGN 160 and data 46 | Data wins (46, D§10) |
| C-ST15 | Battleplex Fire Proof bolts: data 5,000, IGN 9,000 | Data wins |

## I. Gaps

- Arena scripts were walked in Stage 4 for the Gold → Raritanium dependency (C-ST7, settled); repeat-prize amounts come from the executable (`confirm-code.md` §3).
- Whether GC1 can be fully replayed with the Outta Time timer volumes armed on a return is not shown in the scripts read (`missables.md` M3).
- Holo-guise, Heli-pack and Time Bomb handover points come from walkthroughs only (no script mapping attempted).
- EBOOT-only items remain as in `data.md` §12 (difficulty trophies, Challenge Mode rules, GC B-D entry triggers).
