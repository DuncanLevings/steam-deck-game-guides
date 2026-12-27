# Stages — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

**Status: Stage 2, 2026-12-27.** Built from the decoded disc and update (`data.md`, primary for every fact it holds: level order, gates, placed collectibles, arena prizes and prerequisites, vendor stock, trophy scripts) plus **one complete walkthrough reviewed area by area** (S001, Warhawk v3.0, digest FW) and the Fandom mission and planet pages (W-MIS, W-LOC, digest FF). The research gate allows "validated game data plus one walkthrough"; the second walkthrough (P01, GameFAQs MasterVG782) is pasted and cross-checked: it agrees on area order and NV count, covers no gold bolts, and names only two holo-plans (Nebulox, Yerek) plus Silox's first (P01:133-819). Paste tags `P01:n`–`P03:n` = lines of `source-notes/raw/` (digest `source-notes/facts-pastes.md`). Trophy-time context only: P02 says 20 h, P03 10–15 h, against our 25–26 h budget with all 40 skill points. IGN and RG settle a few conflicts. Original wording throughout.

**No enemy levels exist.** `enemy.csv` gives each enemy class per-variant HP, damage, XP, bolts and a raritanium drop chance; difficulty scales them (`difficulty.md`). Each area lists its enemy types (for Your Worst Nightmare), bosses and gates instead.

**Tags.**

| Tag | Source |
|---|---|
| `D§n` | D01 disc + 01.01 data, `data.md` section n |
| `Lua <level>/<file>:<line>` | D01 level script (private, `source-notes/data/lv/`) |
| `CT` | `source-notes/data/tables/collectibles.txt` (placed objects per level, deduped by TUID) |
| `AR` | `source-notes/data/tables/arena.txt` (cups, prerequisites, prizes, timers per difficulty) |
| `EN` | `enemy.csv` in `source-notes/data/tables/ffa_tables.txt` (class, variants, HP, XP, bolts) |
| `NS:L` | S001 line (`captures/neoseeker/1653786-faq-walkthrough-v3.md`) |
| `Wnnn:L` | Fandom capture and line |
| `IGN/nnn`, `RG/nnn` | IGN and Ratchet Galaxy captures |

Abbreviations: GB gold bolt, RP RYNO VII holo-plan, Rar raritanium crystal (placed), SP skill point, NV Netherverse segment, CM Challenge Mode. "First visit" = obtainable the first time; "Return" = needs a later gadget or story point.

## A. Play order (story spine plus optional areas)

The spine is the data order (D§3: `economy.csv` level order, objectives, `switch_level` calls). Optional stops are slotted where they first open. Counts are D§10 / CT and agree with S001 and W in every row (§C, C-ST16).

| # | ID | Area | Kind | Opens when | GB | RP | Rar | NV | Story trophy |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ST-01 | Nebulox Seven (prison ship) | story | new game | – | 1 | – | – | Leap for Your Life |
| 2 | ST-02 | Yerek: Meero Ruins, outpost, Azeril Caverns, orphanage | story | after ST-01 (`switch_level`, Lua prison_transport/zone_gp_gameplay_phase03.lua:567) | 3 (1 is a Return) | 1 | 11 | 3 (VH1–VH3) | – |
| 3 | ST-03 | Kragg: Destructapalooza Bronze Cup | story | Infobot at the Yerek outpost (W069:23; NS:362) | – | – | – | – | Thug Life |
| 4 | ST-04 | Kragg: Silver Cup | optional | Bronze won (AR: `PREREQ_CAT easy_cat`) | 1 (prize) | – | – | – | Thug Rookie |
| 5 | ST-05 | Silox: Weeblesnog City | story | after Yerek; Jetpack (Bronze) needed at the pumps (W040:27; NS:639) | 3 | 2 | 11 | 1 (HC1) | Sweet Justice |
| 6 | ST-06 | Thram: Hagrow Swampland (story part) | story | after Silox (W061:36-38) | – | – | – | – | Shaky Truce |
| 7 | ST-07 | Thram: horns, fuel station, satellites, vault, parrot, Plumber | optional | Hoverboots (10 horns); jetpack fuel (40 horns in all) | 2 | 2 | 7 | – | Vault Cracker |
| 8 | ST-08 | Kragg: Gold Cup | optional | Thram progress and Silver won (AR: `PREREQ_PROGRESS LEVEL_SWAMP_WASTELAND`, `medium_cat`) | 1 (prize) | 1 (prize) | – | – | Thug Champion |
| 9 | ST-09 | Yerek return (orphanage ramp gold bolt) | optional | Hoverboots (NS:701; W026:41) | (1 of ST-02) | – | – | – | – |
| 10 | ST-10 | Igliak: museum, city, freeway | story | Neftin gives the coordinates at ST-06 (W062:8-26) | 2 | 2 | 6 | – | – |
| 11 | ST-11 | Igliak: Mr. Eye (final) | story (final) | after the freeway | – | – | – | 2 (MC1 parts 1–2) | Cross the Streams, Into the Nether Region, A Walk in the Park, The Adventurer, The Legend |
| 12 | ST-12 | Post-credits: back to before the final mission | post-game | credits (W067:47) | – | – | – | – | – |
| 13 | ST-13 | Challenge Mode (new campaign) | post-game | credits; title screen (W007:153; TX `CHALLENGE MODE`) | – | – | – | – | The Show Off |
| 14 | ST-14 | Kragg: Platinum Cup | CM only | CM and Gold won (AR: `hard_cat`, `PREREQ_REPLAY`) | – | – | – | – | – |
| 15 | ST-15 | Netherverse replays (`CLANK_PUZZLES`) | optional | CM galactic map (W014:239); story-save access not shown | – | – | – | 6 | – |

Totals: GB 12 (10 placed + 2 arena), RP 9 (8 placed + 1 arena), Rar 35 placed, NV 6, vault keys 6 (5 placed + Smuggler), fossils 40 (D§10, D§11).

**Order notes.**
- After Yerek, Kragg Bronze and the first part of Silox can be done in either order; `zone_gp_hc_seg1_4.lua:154` uses Kragg's completion flag as the point where the paths rejoin (D§3). S001 advises Kragg first for the Jetpack (NS:409, NS:451); W agrees the Jetpack is needed to progress on Silox (W059:45, W040:27).
- RYNO VII needs all nine plans, including the Gold Cup's (ST-08) and both Igliak plans. W says the Rendezvous with Neftin is the last chance to shop and build the RYNO before Mr. Eye (W066:30-32), and S001 notes a swingshot path back to the ship just before the Igliak sky taxi (NS:764). So the RYNO can be built mid-Igliak: collect both Igliak plans, fly to Thram, hand the plans to the Plumber, return.

## B. Per-area detail

### ST-01 Nebulox Seven (`PRISON_TRANSPORT`)

- **Missions** (W068, W055; NS:264-304): wake Cronk and Zephyr → Monitoring Station (grav-leap taught) → Containment Wing (comet-strike, Omniblaster) → reactivate Vendra's proton field (two battery bots) → restore power (wrench crank) → stop the Thugs (Fusion Grenade given) → Nebulox bridge → escape the debris field by grav-leaping onto the Thug ship. Ends with `switch_level("vendra_homeworld")`.
- **Collectibles:** RP 1 (`ryno_blueprint`, CT). S001 warns not to skip it (NS:295); W places it on the main path before the airlock, unmissable (W075:16, W068:29-30). No GB, no Rar (`economy.csv` raritanium 0–0).
- **Vendor:** S001 and W name none; CT has two vendor-type objects (`ClueHeroSpawn_cp_vendor`, `p2_crates_vendor_room`), probably a crate room and a checkpoint marker. To see in play.
- **Enemies:** Thug brawlers and shooters, Blade Balls; battery bots are carried objects (NS:292, NS:301; W051:14).
- **Bosses:** none.
- **Trophy:** Leap for Your Life (Lua prison_transport/zone_gp_gameplay_phase03.lua:555).
- **Data:** crate 45 bolts, Challenge damage multiplier 7 (highest of any level, D§3).

### ST-02 Yerek (`VENDRA_HOMEWORLD`)

- **Missions** (W056–W059, W069; NS:318-409): Explore the Meero Ruins (double-jump glide over quake gaps; first raritanium in a pipe; rescue a Terachnoid → Grav Tether) → Meero City Center vendor → the path splits:
  - **Thugs-4-Less outpost:** gold bolts 1 and 2, dropship and turret, Infobot with Kragg's coordinates (NS:360-362; W069:8-23).
  - **Azeril Caverns:** bolt crank (W057:22-23) → Find Pollyx (holo-plan at the top of the platform climb, serathoid flower pods, turret) → Test the Rift Cracker (Rift Cracker; **NV VH1**) → path to the orphanage (**NV VH2**, movable block) → Head to the Meero Orphanage (swingshot targets; **boss Voltanoid**) → Find Vendra and Neftin (audio logs; **NV VH3**) → Escape the Nethers (Aphelion arrives; Silox and Kragg open).
  - W: both branches must be done before leaving Yerek (W069:23).
- **Collectibles:**
  - GB 3 (CT `goldbolt_4`, `goldbolt_6`, `goldbolt_NGPlus_3`). Two on the outpost path, first visit (NS:360-361; W026:36-38). The third is on a playground ramp by the orphanage and needs Hoverboots from Thram, so it is a Return, ST-09 (NS:395, NS:701; W026:41).
  - The 01.01 update takes `goldbolt_NGPlus_3` out of the script group that hides the orphanage path; on the disc version it could stay hidden (D§13). By that pairing it is the orphanage gold bolt (inference). Play on 01.01.
  - RP 1 (`vh_rynopart_1`): Azeril Caverns, main path, timed grav stream (NS:372; W075:19; W023:674).
  - Rar 11 crystals (D§10). S001 names two caches (NS:352, NS:361).
- **Vendor:** Temporal Repulsor 10,000, Nightmare Box 15,000 (D§4; NS:320; IGN/019).
- **Skill points available:** Party Crasher (first area before Meero City Center; CSV 47), Droppin' Dropships (outpost dropship; see `missables.md` M1), Assassin of Leisure (25 kills from a grav stream; CSV 25) and Drop Zone, both on the road with serathoid nests (W014:162-165; NS:942-948), Voltanoid Ninja (Voltanoid with the wrench only; repeatable on the Blazebot, W014:157), the Alpha, Beta and Gamma Netherverse sets (9 SP; replayable, ST-15). Keep on Moving can be worked on from here; its hoverboot ramp jump waits for Thram (W014:154).
- **Enemies:** Thug brawler, shooter, grenadier; Blade Balls; dropship (not a scare type, W015:122); turret Thugs; Serathoids and their nests; Voltanoid; Nethers and Netherbeasts in the escape (NS:352-409; W059:43).
- **Boss:** Voltanoid (NS:395; W059:28-35). EN: 60 HP (arena Blazebot variant 200).
- **Data:** crate 60 bolts; `economy.csv` 60–480 XP, 8,000–51,000 bolts, 0–33 raritanium.

### ST-03 Kragg: Destructapalooza, Bronze Cup (`BATTLE_ARENA`)

- **Opens:** Infobot from the Yerek outpost (W069:23; NS:362). Either before or after the first part of Silox (D§3).
- **Challenges** (AR; each needs the previous ones; prizes before any multiplier):

| Challenge | Goal | Legend detail (data) | First prize | Repeat |
|---|---|---|---|---|
| Introductory Beating | 3 rounds | – | 3,000 | 1,000 |
| Mangled | 3 rounds, Mangler hazards | 60 s variable | 4,000 + 2 Rar | 1,000 |
| Pest Control | all Serathoids and nests | **30 s** on Legend (Easy 60, Normal 40) | 5,000 + 2 Rar | 1,000 |
| Blazebot Battle | boss, 2 rounds | – | **Jetpack** + 6,000 + 4 Rar | 1,500 |

- **Vendors:** weapons Winterizer 30,000, Mr. Zurkon 20,000; armour Thug 10,000; Nether armour shown as a teaser (D§4, D§5; NS:425, NS:451; W060:28).
- **Trophies:** Thug Life (Lua battle_arena/arena.lua:1765); Exterminator = Pest Control with only the Omniwrench (`TROP.SFM` 021; the engine fails it on any hero damage not from the wrench, `confirm-code.md` §5). Repeatable, not missable.
- **Enemies:** Thugs (incl. jetpack shooters), Blade Balls, bomb balls, Serathoids and regenerating nests, Blazebot (Voltanoid class, EN `ARENA_BRONZE_BOSS_NAME`).
- **Data:** arena crates 90 bolts.

### ST-04 Kragg: Silver Cup

- **Opens:** Bronze won (AR `easy_cat`). Optional for the story (W060:39-40).

| Challenge | Goal | Legend detail (data) | First prize | Repeat |
|---|---|---|---|---|
| To the Skies | 12 rings by Jetpack | **65 s** (Easy 90, Normal 80, Ultra 60) | 5,000 | 1,000 |
| Put through the Grinder | 3 rounds, Mangler | 120 s variable | 7,000 | 1,000 |
| Like a Flying Lombax | 12 airborne Thugs | 95 s | 9,000 | 1,000 |
| Zero Hour Blitz | 5 rounds | **110 s** (Easy 150, Normal 120, Ultra 95) | 11,000 | 1,000 |
| Gargathon Hunter | boss (rabid gargathon), 2 rounds | – | **gold bolt** + 12,000 + 5 Rar | 2,000 |

- **Trophy:** Thug Rookie (arena.lua:1779). **SP:** Snowman City (Zero Hour Blitz with the Winterizer only; NS:998-1000; W014:236).
- **Enemies:** as Bronze plus the rabid gargathon (Winged Demon class, EN `ARENA_SILVER_BOSS_NAME`).

### ST-05 Silox (`HAUNTED_CITY`)

- **Missions** (W070–W073, W061; NS:597-657):
  - Find Vendra and Neftin: train station; vendors; holo-plan 1 behind the vendors (NS:625; W075:22).
  - Make your way to the relay station: battery bot, swingshots, **GB 1** above the big white door before the waterworks (two screens break to reveal grav targets); gunship miniboss; a Voltanoid; relay hack with Thug waves (NS:630-636; W071:14-24; W026:52).
  - Power up the water pumps: Jetpack needed; pumps Alpha, Beta, Gamma in any order; **GB 2** in the north-east of the open pump area (NS:639-640; W072; W026:54).
  - Travel to the sky train station: pipeline and fans. **GB 3** is behind armoured crates that only the turret breaks (NS:645; W026:56). Sewer escape with flooding. **Holo-plan 2** on a catwalk between two ceiling pipes, by jetpack (NS:646; W075:24). Then **NV HC1** at the train (NS:646-650).
  - **Boss Neftin Prog:** at half health he leaves and trains bring Thug waves (NS:652-654; W061:17-33).
  - Return to your ship: Nethers and a Netherbrute; opens Thram (W061:36-38).
- **Collectibles:** GB 3 (CT `goldbolt1–3`), RP 2 (`hc_ryno_part_1`, `gp_ryno_collectible1`), Rar 11.
- **Vendors:** Plasma Striker 45,000, Nether Blades 16,000 (D§4; NS:599). CT has armour vendors here too.
- **Skill points:**
  - Vandal: every breakable window, 41 by the CSV (Lua haunted_city/global.lua:407-410). Windows in areas that close after Neftin stop counting (W014:192); deadline in `missables.md`.
  - Vote Gumblebrick: two gold statues at the start of the jetpack area after the relay station (Lua zone_gp_hc_seg2_1.lua:372, zone_gp_hc_seg5_1.lua:145; W014:201).
  - Running on Empty: the sewer escape with no refuel (NS:958-960; W014:204-206).
  - For Cronk and Zephyr: Neftin with no damage; repeatable later on the Prog Bot in the Gold Cup (W014:168).
  - Death Defying: hover low over water for 10 s; Silox or Thram (W014:171).
  - Delta Netherverse set (3 SP).
- **Enemies:** Thug brawler, shooter, grenadier, jetpack shooter; turrets; gunships (not a scare type, W015:122); Serathoids; Nethers; Netherbrute on the way out; Voltanoid; Neftin.
- **Boss:** Neftin Prog (EN 400 HP, 125 XP, 5,000 bolts, 2 raritanium; arena variant 450 HP). Trophy Sweet Justice (Lua zone_gp_hc_seg4_1.lua:727).
- **Data:** jetpack fuel 45 on Legend (65 on Easy); the flooding section eases after 6 deaths on Hard (12 on Ultra) (D§7). Areas close after Neftin, but an air taxi still reaches the jetpack area, the first gold bolt and the pipeline (W026:50). An early-Silox taxi goes from the jetpack-area stop to the ship and back (P01:541-545).

### ST-06 Thram, story part (`SWAMP_WASTELAND`)

- **Missions** (W063, W062; NS:671-723): meet the Smuggler; find 10 Gargathon horns (fossil 1 horn, live gargathon 3) → Hoverboots → Find Neftin's hideout (hoverboot ramps; a crank starts a 45 s battery-bot run, NS:706) → **Shaky Truce** (Lua zone_sw_gp_02.lua:1847). Neftin gives Igliak's coordinates and the Gold Cup invitation arrives (W062:8-26; NS:707). The tourbot Docent 427 is handed over (W053:35).
- **Vendor:** Vortex Grenade 75,000, Warmonger 70,000; no new armour (D§4; NS:673; W063:23).
- **Data:** jetpack fuel does not refill here until the fuel station is fixed (W063:34). Crates 140 bolts.

### ST-07 Thram, optional chain

- **Smuggler trades** (Lua zone_sw_gp_02.lua, D§10): horn thresholds are **10** (Hoverboots), **40** in all (jetpack fuel station, plus 1,000 bolts), **100** in all (the Smuggler's vault key). Surplus horns sell for 500 each.
  - 100 horns = 20 gargathons × 3 + 40 fossils (D§10, D§11).
  - W and IGN describe the same chain as "30 more" and "all remaining" (W063:14, W064:37; IGN/008). S001's "40" for the sixth key is wrong (C-ST4).
- **Vault keys:** 6 (`NUM_VAULT_KEYS`, line 1123). Five are placed (CT `vault_key_1–5`): two lie in the open, three come from satellites. Each satellite is a crank that raises it, a timed battery-bot delivery and 4,000 bolts (D§10; IGN/007; W064:25-35). The sixth is the Smuggler's, for all 100 horns. One of the three generator keys comes during story progress (P02:155, P02:268; check against Lua).
- **Vault:** opening it pays 20,000 bolts and frees the Plumber; trophy **Vault Cracker** (Lua zone_sw_gp_02.lua:1167; W064:40-48).
- **Plumber:** builds RYNO VII from the nine plans (W075:8-10; NS:858). RYNO only after the vault (W008:26).
- **Smuggler's parrot:** find-the-bird pays 5,000 bolts (D§10). W074 gives the location; S001 the route (NS:714). Not a gold bolt (C-ST7).
- **Collectibles:**
  - GB 2 (CT `goldbolt1–2`): top of the tower by the Smuggler's ship, and the top of a giant root or arched tree near the start. Both need jetpack fuel (NS:715; W026:60-62).
  - RP 2 (`rynoPlan_swamp_1`, `gp_ryno_collectible1`): north-east island crevice and a far-south island under roots, both by jetpack (NS:717; W075:29-31).
  - Rar 7.
- **Skill points:** Ramping up (every hoverboot ramp, CSV 41), Jetpack Maverick (under 15 root arches; needs the fuel station), Death Defying, Galactic Marksman (3 enemies with one Plasma Slayer shot; Thram Serathoids, or the Iron Lombax first wave) (W014:171-176, W014:210-213; NS:966-972).
- **Enemies:** gargathons (Winged Demon class; some half-submerged at the edges), Serathoids, bursting blekkos (exploding pack, W090; NS:706 describes one) (W053:13; NS:701).
- **Return trip unlocked:** Yerek orphanage gold bolt (ST-09).

### ST-08 Kragg: Gold Cup

- **Opens:** AR requires Thram progress (`PREREQ_PROGRESS LEVEL_SWAMP_WASTELAND`) and the Silver category (`medium_cat`). S001 and W put the invitation at Neftin's hideout (NS:443, NS:707; W017:145, W062:26). IGN says after Igliak (IGN/017), an outlier (C-ST1).

| Challenge | Goal | Legend detail (data) | First prize | Repeat |
|---|---|---|---|---|
| Doom Canyon | hoverboot course with a crank midway | **60 s** (Easy 90, Normal 75, Ultra 45) | **gold bolt** + 5,000 + 2 Rar | 1 Rar |
| Precision Shooter | knock enemies into the Mangler with a loaned Repulsor (infinite ammo) | 105 s on Normal; Easy and Hard values set by script | 7,000 + 2 Rar | 1 Rar |
| Revenge of the Thugs | 2 rounds over lava, jetpack | – | 9,000 + 2 Rar | 1 Rar |
| Wrench-o-Rama | wrench only, 20 s plus time per kill | per-difficulty branches | 11,000 + 2 Rar | 1 Rar |
| Return of the Mangler | 3 rounds | – | **RYNO plan** + 13,000 + 2 Rar | 1 Rar |
| The Bigger They Are | boss (Prog Bot), 2 rounds | – | **Treasure Mapper** + 20,000 + 7 Rar | 2 Rar |

- **Trophy:** Thug Champion (arena.lua:1782).
- **Skill points:**
  - The Champion of Doom Canyon: under 60 s (CSV 60). On Legend the limit is already 60 s, so a win earns it (W014:233 agrees).
  - Knock 'Em Back: wrench 5 Blade Balls into the Mangler in Precision Shooter; cumulative over tries (W014:230; CSV 5).
  - For Cronk and Zephyr, repeatable: the Prog Bot with no damage (W014:168).
- **Enemies:** Thugs, Blade Balls, Prog Bot (Neftin class, EN `ARENA_GOLD_BOSS_NAME`).
- **Treasure Mapper** shows horns, keys and holo-plans (W033:24). W advises winning it before the Thram key hunt (W064:21).

### ST-09 Yerek return

The orphanage playground ramp gold bolt with Hoverboots (NS:701; W026:41). Keep on Moving's ramp jump also counts from here on (W014:154).

### ST-10 Igliak (`MERIDIAN_CITY`), before the final fight

- **Missions** (W065–W066; NS:731-775): At the last checkpoint before Mr. Eye a teleporter beside Pollyx goes to the ship (P02:168).
  - Head to the museum (vendors: Netherbeast 85,000, Terachnoid armour 70,000).
  - Find the Dimensionator (carry Docent 427). Route: Natural History Wing with the troglosaur and **holo-plan 1** from its head to a balcony; Solana Galactorium (zero-g); **Biobliterator replica** boss; Hall of Villainy; **Groovitron Experience** room; Lombax wing, where the Dimensionator is on the Tachyon statue (NS:757-759; W065:23-32; W075:37).
  - Fight off the Nether Invasion: gift-shop wave and a Netherbrute; 2 raritanium behind the counter (W065:35-37). Before the sky taxi, a swingshot path on the left leads to the ship (NS:764).
  - Defeat the Netherbrutes: four; the armoured ones only spawn warp points (W066:21-27). **Holo-plan 2** in an ovoid building right of a hoverboot ramp (NS:769; W075:39). **GB 1** on a walkway reached by Swingshot (NS:769; W026:65). **GB 2** on the circular walkway of the far north-east tower, by hoverboot ramps and a glide (NS:770; W026:67).
  - Rendezvous with Neftin: hoverboot freeway with traffic; **the last shop before Mr. Eye** (NS:775; W066:30-32).
- **Collectibles:** GB 2 (CT `goldbolt_city_2`, `goldbolt_city_3`), RP 2 (`ryno_blueprint`, `ryno_blueprint_city`), Rar 6.
- **Skill points:** Dead like Disco (Groovitron room under 45 s; Lua meridian_city/zone_gp_p1_gameplay_6.lua:273), Glass Ball Buster (all glass bulbs on trees; W advises after the Netherbrutes, W014:220), Don't Try This at Home (no car hits on the freeway, W014:223).
- **Enemies:** Blade Balls, Nethers, elite netherbeasts, Netherbrutes (normal and armoured), warp points and Nether spawners (not scare types, W015:122), Thugs, Serathoids, the Biobliterator replica (EN DeathTurret class variant; no scare state in its script, D§10).

### ST-11 Mr. Eye (final)

- Three phases (NS:777-788; W067):
  - Each third of his health destroys the platform and starts a Netherverse segment: **NV MC1 part 1** (Saving Vendra Part I) and **part 2** (Part II).
  - Phase 2 adds Nethers and spawners; phase 3 also flips the platform.
  - On a death: continue, or return to the vendor (W023:2100-2104).
- EN: 2,200 HP, 400 XP, 12,500 bolts, 10 raritanium. Ammo crates sit on the boss platform (P01:779-780).
- **Trophies** (Lua meridian_city/zone_gp_p5_gameplay_mr_eye.lua; zone_gp_p5_clankpuzzles.lua:623):
  - Into the Nether Region, at the end of the last segment.
  - Cross the Streams (line 354).
  - The difficulty trophies from `get_lowest_difficulty()` (360–375): Legend gives all three.
  - The Show Off only in a replay (378–379).
- **Skill point:** Eye for an Eye: Mr. Eye with only the Netherbeast and Nether Blades (W014:226).
- **01.01:** the Mr. Eye script adds a teleport and a hoverboot reset; the trophy branch is unchanged (D§13).

### ST-12 Post-credits

W: after the credits the game offers a return to just before the final mission, or Challenge Mode (W067:47). The return keeps the story save for clean-up.

### ST-13 / ST-14 Challenge Mode and the Platinum Cup

- **CM:** a new story campaign that keeps weapons, upgrades, items and progression; gadgets and planet coordinates are lost (TX row 2741; W025:29). Adds the Omega weapons, Nether armour and the Platinum Cup (D§7; W007:153). The Show Off on beating it (any difficulty, D§8).
- **Platinum Cup** (AR): any order, Iron Lombax after the other four (NS:445; W017:212).

| Challenge | Goal | Detail (data) | First prize (data) | Repeat |
|---|---|---|---|---|
| Lightning Rounds | 5 rounds | 120 s on Hard (Easy 180, Normal 140) | 15,000 + 3 Rar | 4,000 |
| Stay Frosty | Winterizer loadout, infinite ammo | 60 s | 15,000 + 3 Rar | 4,000 |
| Cracking Time | 20 s plus time per kill | per-difficulty branches | 20,000 + 3 Rar | 4,000 |
| Kill Shot | Plasma Striker loadout, weak points | 60 s | 20,000 + 3 Rar | 4,000 |
| Iron Lombax | 5 rounds, own weapons | – | 40,000 + 10 Rar | 7,500 |

S001 and W list these prizes ×4 (60,000 / 60,000 / 80,000 / 80,000 / 160,000), which matches a ×4 bolt-reward size in CM (C-ST2; `difficulty.md` DF03). P02:115-119: Iron Lombax is 4 waves plus the Blazebot (the data's 5 rounds, inference).

### ST-15 Netherverse

| Seg | Name (W023:2247-2273) | Where | Max gravity changes | Time | Untouchable |
|---|---|---|---|---|---|
| 1 Alpha | Introduction | Yerek, Rift Cracker | 5 | 0:33 | no damage |
| 2 Beta | Path to the Orphanage | Yerek | 10 | 0:42 | no damage |
| 3 Gamma | The Caves to Vendra | Yerek | 6 | 0:37 | no damage |
| 4 Delta | SkyTrain Station | Silox | 25 | 1:25 | no damage |
| 5 Epsilon | Saving Vendra Part I | Igliak, Mr. Eye | 10 | 1:18 | no damage |
| 6 Zeta | Saving Vendra Part II | Igliak, Mr. Eye | 20 | 1:13 | no damage |

- Limits and times are `skillpoint.csv` (D§9). They agree with NS:1010-1054 and RG/037; W014 gives 0:43 for Beta (C-ST6).
- Each segment pays 1,000 bolts × the reward size. Replays are in `CLANK_PUZZLES`, from the CM galactic map (W014:239). The text has only "segment 7" placeholders (D§10).
- Controls: the right stick shifts gravity, Square attacks, Circle drags blocks, L1 slows a fall (NS:130-146; W020:116-130).

## C. Cross-check and conflicts

| Id | Item | Data (D01) | S001 | W / other | Verdict |
|---|---|---|---|---|---|
| C-ST1 | Gold Cup unlock | Thram progress + Silver (AR) | after meeting Neftin on Thram (NS:443, NS:707) | after Neftin's hideout (W017:145, W062:26); IGN/017: after Silver and Igliak | **Thram, at the hideout**; Silver also required (data, IGN). IGN's Igliak claim is wrong. P02:255 (Thram mission) and P03:182 (Igliak location found, same moment) agree |
| C-ST2 | Silver and Gold first prizes | Silver 5,000/7,000/9,000/11,000/12,000; Gold 5,000/7,000/9,000/11,000/13,000/20,000 + 2/2/2/2/2/7 Rar (cup sums 44,000; 65,000 + 17) | Silver 8,000/7,000/10,000/9,000/11,000; Gold 13,000/14,000/15,000/17,000/13,000/18,000, Rar only on Mangler (NS:472-544) | W017 table = S001; **W060 cup totals = data** (Gold 65,000 + 17 Rar); Bronze agrees everywhere; Platinum in S001/W = data ×4 | **Use data for planning.** Open: whether the screen shows other numbers. Settle by reading To the Skies' prize on screen (5,000 vs 8,000) and the Gold Rar on Doom Canyon (2 vs 0) |
| C-ST3 | Pest Control limit | Easy 60, Normal 40, **Hard 30** | 0:40 (NS:463) | 30 (W017:65), 40 (W060:35) | Settled: **30 s on Legend**; S001 played that one on Hero |
| C-ST4 | Horn thresholds | 10 / 40 / 100 cumulative | 10 / 30 / "40" (NS:701-714) | 10 / +30 / all remaining, 60 surplus (W063, W064; IGN/008) | Settled by data: 10, 40, 100. S001's 40 for the key is wrong. P01:651 confirms 10, then 30 more |
| C-ST5 | Netherbeast price | 85,000 | 80,000 (NS:733) | 85,000 (IGN/003; RG/017) | Settled: 85,000 |
| C-ST6 | Clock Blockers Beta | 0:42 (CSV and text) | 0:42 | 0:43 (W014:108), 0:42 (W023:2254; RG/037) | Settled: 0:42 |
| C-ST7 | Parrot reward | find-the-bird 5,000 bolts | not stated | 5,000 (W074:7) vs gold bolt (W053:37) | Settled: 5,000 bolts; Thram's two gold bolts are elsewhere |
| C-ST8 | Mr. Zurkon first sale | Kragg (`vendor.csv`) | Kragg (NS:425) | Silox (W079:182) | Settled: Kragg |
| C-ST9 | Infobot | – | Yerek (NS:362) | Yerek (W069:8) vs Silox (W030:44) | Yerek (two sources agree) |
| C-ST10 | Thug armour | Kragg (`vendor.csv` unlock BATTLE_ARENA) | Kragg (NS:914) | "Silox or arena" (W019) | Settled: on sale from Kragg; Silox has armour vendors too (CT) |
| C-ST11 | Terachnoid armour | Igliak (unlock MERIDIAN_CITY) | Igliak (NS:916) | also "after the hideout" (W053:14) | Settled: Igliak |
| C-ST12 | Kill Shot target | not extracted (60 s limit) | 15 (NS:571) | 15 vs 25 (W017:239, W017:262) | 15 likely (two of three); see on screen |
| C-ST13 | Precision Shooter 24 vs 30, Wrench-o-Rama 50 vs 55, Cracking Time 30 vs 40, Stay Frosty 20 vs 22 | scripts have Easy/Hard branches for each | S001 numbers | W017 numbers | Probably difficulty-dependent; read the target on screen. P02:259 gives a third figure, Wrench-o-Rama 35 |
| C-ST14 | Zero Hour Blitz limit | Normal 120, **Hard 110**, Ultra 95 | 1:50 (NS:495-501) | 1:50 (W017) | Settled: 110 s on Legend |
| C-ST15 | Doom Canyon limit | Normal 75, **Hard 60**, Ultra 45 | 1:15 (NS:511) | Legend timer is 1:00 (W014:233) | Settled: 60 s on Legend, so a win also earns the skill point |
| C-ST16 | Per-planet counts | GB 0/3/2/3/2/2; RP 1/1/1/2/2/2 | same (Kragg header says 0 GB but the body gives 2, NS:425, NS:505, NS:514) | same (W026, W075; IGN/004–006) | Agree |
| C-ST17 | Trophy grades | `TROP.SFM`: 1 P, 8 B, **7 S, 7 G** | no grades | Vault Cracker bronze (W015) vs gold; Cross the Streams silver vs bronze (W067) | Settled by `TROP.SFM` (Vault Cracker gold, Cross the Streams bronze). `data.md` §1 and the intake say 8 S / 6 G: correct them in the next data pass |
| C-ST18 | Return of the Mangler rounds | 3 | – | 2 vs 3 (W017:175, W017:202) | Settled: 3 |
| C-ST19 | Silox holo-plan 2 deadline | – | take it before leaving (NS:646) | the pipeline can be re-entered after re-powering the pumps (W075:24); nothing on Silox is lost (W026:50) | Take it on the first pass; low risk either way (`missables.md` M6). P03:277 also confirms pipeline re-entry, for the gold bolt |
| C-ST20 | Exterminator location | Pest Control is Bronze slot 3 on Kragg (AR) | listed under Thram (NS:1144) | Kragg (W015:57) | Settled: Kragg |
| C-ST21 | Netherverse count | 6 (VH1–3, HC1, MC1 ×2) | 6 | 4 named in W054:39; 6 in W023 and W011 | Settled: 6 |
| C-ST22 | Yerek `goldbolt_NGPlus_3` | 01.01 removes it from the orphanage-path hide group | normal hoverboot return | normal hoverboot return | Play on 01.01 (owner's plan). Its name hints at a Challenge Mode tie; confirm it appears on the story save's Yerek return |
| C-ST23 | Order Kragg / Silox | either, paths rejoin on Kragg's flag | Kragg first (NS:409) | Jetpack needed on Silox (W040:27) | Agree: Kragg Bronze before the Silox pumps |

P01–P03 were cross-checked against this table (2026-12-27): no route, price or count changes (`source-notes/paste-crosscheck.md`).
