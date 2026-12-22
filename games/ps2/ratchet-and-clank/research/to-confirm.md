# To confirm — Ratchet & Clank (2002, PS2)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

Entries are keyed to research items until the route has step IDs; each moves to its step at Stage 4.

### pre-route: Shattered Glass
- **Question**: Must Shattered Glass (Drek's Fleet) be done without dying?
- **Tried**: S007 says one life; decomp award site found but no death check visible (source-notes/data/skill-points-decomp.md).
- **Blocked**: —

### pre-route: manual save
- **Question**: Does the pause menu offer a manual save, or is the game autosave-only?
- **Tried**: Decomp memcard code shows autosave at 48 events (systems.md); no walkthrough describes saving.
- **Blocked**: —

### pre-route: post-story access
- **Question**: Which planets stay reachable after Drek, and does the post-win "go back" return to the ship freely?
- **Tried**: S007, S002 cleanup section, decomp pause.c:4720-4770 (C-CM-7, comment marked assumed).
- **Blocked**: —

### pre-route: GB-NEB-1 exact cage
- **Question**: Which high cage in the Blarg vendor room holds the bolt?
- **Tried**: S001, S002 L1404, S003 L637, S007 disagree on the cell; gear requirement settled (none beyond the Heli-Pack you already have).
- **Blocked**: —

### pre-route: GB-UMB-2 pool
- **Question**: Which pool in Umbris leads to the walled yard with the bolt?
- **Tried**: S001, S002 L1706, S003 L884-891, S007 differ on the pool ordinal.
- **Blocked**: —

### pre-route: skill point hit counters
- **Question**: Do in-fight hit counters (e.g. Girl Trouble flag) reset on death/reload?
- **Tried**: Decomp: counters are never zeroed in the C; reset path not found.
- **Blocked**: —

### 00-setup-install-launcher
- **Question**: Does the OpenRAC launcher (AppImage, extracted) run on SteamOS on the Deck, and does the game run well at 1280x800?
- **Tried**: openrac.dev/install (lists SteamOS), Steam Deck Pack page (untested on real hardware), searches for Deck reports (none).
- **Blocked**: Reddit, YouTube, OpenRAC Discord not read.

### 00-setup-deck-pack
- **Question**: Exact --game, --data, --package paths for a launcher install, and the --version value for an NTSC-U disc, for setup_deck.py.
- **Tried**: steam-deck-pack mod page (gives only the option names and a PAL example).
- **Blocked**: the pack's README in its repo not read.

### 00-setup-steam-shortcut
- **Question**: Does adding the launcher's AppRun to Steam (Proton off) work from Gaming Mode, including the launcher's Play button by touch?
- **Tried**: launcher README; nothing on Steam shortcuts without the pack.
- **Blocked**: —

### 00-setup-lockdown
- **Question**: Does the Deck pack's output folder keep its own controls/global.ini and settings .ini (start.sh uses separate settings)? If so, the developer shortcuts must be emptied there too.
- **Tried**: CONTROLS.md (default path, --controls DIR option), SETTINGS.md (--settings FILE), pack page.
- **Blocked**: —

### 00-setup-app-switching
- **Question**: R4 switching with a native Linux game (not Proton), pause and sound on resume, sleep and wake with OpenRAC running.
- **Tried**: pack page says overlay and suspend unverified; SETTINGS.md has mute_unfocused only.
- **Blocked**: —

### 00-setup-saves
- **Question**: Is the game autosave-only (no manual save in the pause menu), and how is the memory card slot chosen at New Game?
- **Tried**: decomp memcard code (48 autosave sites, systems.md); OpenRAC's optional Save Manager mod advertises manual saving, which suggests the base game has none.
- **Blocked**: —

### 00-setup-reset-and-exit
- **Question**: Does OpenRAC's Start+Select menu have a quit entry? Is closing from the Steam menu safe once the save icon is gone?
- **Tried**: SETTINGS.md, CONTROLS.md, launcher README, llms-full.txt: none documents quitting.
- **Blocked**: —

### 00-setup-pcsx2-fallback
- **Question**: PCSX2 on the Deck for this game (one report of a black screen on New Game) and the exact PCSX2 save-state lockdown (hotkeys, menu entries, save-on-shutdown).
- **Tried**: PCSX2 GameIndex entry (S016).
- **Blocked**: wiki.pcsx2.net and forums.pcsx2.net (403).

### 01-veldin-novalis-abridged
- **Question**: How exactly do you reach the Novalis chairman without crossing the bridge or triggering its bombing cutscene? Does the river-and-rock route exist without the Heli-Pack?
- **Tried**: S002, S003, S004 Novalis sections; R-A01 comments; decomp (`l01_novalis/elevator_and_birdbot.c` `bomber_jet_update`: cutscene starts on entering a trigger cuboid); 6 web searches. A search snippet of a Speed Demos Archive post describes jumping the river to a rock near a raised round platform.
- **Blocked**: forum.speeddemosarchive.com (bot check), speedrun.com/posts/laexe (403), retroachievements.org achievement pages (403). Untried: decoding the level-01 cuboid table to locate the trigger box.

### 02-kerwan-flippy
- **Question**: Which Kerwan enemies count as "Blarg soldiers" for the six-kill Pyrocitor challenge, and can you move (flip) and fire while holding R1?
- **Tried**: R-A01 L1520 (set text only); S002-S004 Kerwan enemy lists (gun robots, robot dogs, helicopters).
- **Blocked**: —

### 02-kerwan-course-time
- **Question**: Where does the set's 1:08 obstacle-course clock start and stop?
- **Tried**: R-A01 L1559; S002, S003, S004 course descriptions (no timer mentioned).
- **Blocked**: —

### 02-kerwan-hidden-swing
- **Question**: Where is the stray green Swingshot target above a building on Kerwan?
- **Tried**: R-A01 L1533; all library sources; web searches (none relevant).
- **Blocked**: RetroAchievements achievement pages (403).

### 02-kerwan-every-crate
- **Question**: How many crates does Kerwan have, and must they all be broken in one visit?
- **Tried**: R-A01 L1507; walkthrough crate mentions.
- **Blocked**: —

### 04-eudora-nebula-g34-mills
- **Question**: If a lumberjack hits you, does dying bring back the ones already killed for a clean retry before the Suck Cannon?
- **Tried**: R-A01 L1546; S002 L1325-1338, S004 L305-321 (five lumberjack positions).
- **Blocked**: —

### 04-eudora-nebula-g34-gold-bolt-1
- **Question**: Which vendor-room alcove holds GB-NEB-1 (supersedes "pre-route: GB-NEB-1 exact cage")?
- **Tried**: S001, S002 L1404, S003 L637, S007 disagree.
- **Blocked**: —

### 04-eudora-nebula-g34-queen
- **Question**: Does the Alien Queen come back after she is beaten (needed to retry Girl Trouble, and for Damn Morpheus in phase 14)?
- **Tried**: S007 F01 says yes (single source). Decomp: her init deletes her when `menu_item_enabled_19[4] != 0 && race_gates_base[8] == 0` (`l06_blarg/hangar_door_and_gas_vents.c` ~2326); the flags were not identified.
- **Blocked**: —

### 05-rilgar-umbris-box-breakquist
- **Question**: How many bolt crates are on the Rilgar race track, and how can the player tell 100 different ones are broken?
- **Tried**: R-A01 L1572; race descriptions in S001-S004.
- **Blocked**: —

### 05-rilgar-umbris-umbris-gold-bolt-2
- **Question**: Which pool do you climb out of before dropping to the walled yard (supersedes "pre-route: GB-UMB-2 pool")?
- **Tried**: S001, S002 L1706, S003 L884-891, S007 differ.
- **Blocked**: —

### 05-rilgar-umbris-ring-of-heroes
- **Question**: Where does the set's 3:10 clock start (landing on Umbris?), and do the three-button doors stay open on a return visit?
- **Tried**: R-A01 L1598; S002-S004 Umbris routes.
- **Blocked**: —

### 11-gemlik-oltanis-tang
- **Question**: How can you kill 30 non-respawning Gemlik Base enemies without weapons, the wrench or dying (Alright Where's My Damn Tang)? How many such enemies does the base have?
- **Tried**: R-A01 L1650 (rule only; "Oltanis Orbit" = Gemlik Base per L883, L1221 and S007 F01); RA comments (one calls it "evil", no method); S002/S003 Gemlik sections (Chemical Tubes and TNT blow up birds, S002 L2520s); decomp not searched for the RA memory condition.
- **Blocked**: —

### 11-gemlik-oltanis-shattered-glass
- **Question**: Do the Oltanis streetlights come back if you die partway (S007's one-life rule)? Replaces "pre-route: Shattered Glass".
- **Tried**: S007 F01 (one life), S001, S002 reader list (22 lights, no life rule); decomp award site (group empty, no life check; lamp respawn code not found).
- **Blocked**: —

### 12-quartu-kalebo-heavy-traffic
- **Question**: Can the Kalebo III grind rail be ridden again after the Map-o-Matic is collected?
- **Tried**: S001, S002, S003, S007 F01 (none says).
- **Blocked**: —

### 12-quartu-kalebo-kaboomy-vacuumy
- **Question**: Can the Suck Cannon swallow a Bomb Glove tester and fire it at the others, and do the testers come back for a retry?
- **Tried**: R-A01 L1611 (rule), S002 L2942-2950 and S004 L917-930 (room contents only).
- **Blocked**: —

### 14-cleanup-and-bolts-damn-morpheus
- **Question**: Is the Alien Queen there again on a revisit after her defeat, and can the Morph-o-Ray turn her into a chicken?
- **Tried**: S007 F01 #11 (respawns, single source), R-A01 L1585 (rule); no walkthrough covers it.
- **Blocked**: —

### 14-cleanup-and-bolts-metal-detector
- **Question**: Where are the Metal Detector deposits, how many does each planet have, and does a dug deposit refill on a revisit? Is 100 in one playthrough reachable without Challenge Mode?
- **Tried**: S002 (icon only), S003 (spots at Gemlik, Quartu, Kalebo, Drek's Fleet), decomp (moby class 871 "bolt crate, possibly for Metal Detector"; per-level moby tables not decoded).
- **Blocked**: —

### 15-veldin-final-smd
- **Question**: What can the Suck Cannon swallow in the Drek fight (mines, drones?) to land 30 straight hits for S.M.D.?
- **Tried**: R-A01 L1689 (rule), S002 L3289-3434, S003, S004 boss sections (no Suck Cannon use described).
- **Blocked**: —

### 06-batalia-bolt-thieves
- **Question**: Where exactly do Batalia's bolt thieves appear, and which two does Pop Ya Some Small Ones Fleeing First count?
- **Tried**: R-A01 L1637 (two thieves); no walkthrough mentions them; S007 PS3 trophy says three. Game data: three class-452 thieves in the level 8 placements (one beside the gold bolt 1 building, one near the first tank bridge, one near the walled-city tanks: landmarks inferred from coordinates); decomp: one hit kills, an escaped thief is deleted without death bits so it returns on the next visit.
- **Blocked**: —

### 08-pokitaru-orxon-sniper
- **Question**: If the Orxon Screamer wakes and flies off, does it come back after leaving and returning to Orxon?
- **Tried**: S001 L1122, S002 L3893 (it leaves); decomp idx 16 (position + kill only); Screamer death-bit handling not traced.
- **Blocked**: —

### 10-revisits-persuader-alien-invasion
- **Question**: Do Pokitaru's Blarg saucers still fly over the resort after the jet fight is won?
- **Tried**: S001 L1137-1142, S002 L3907, S007 F01 (shoot from near the ship, no timing); decomp homing_missile_and_water_sheet.c:1290-1330 (the counted ships are the jet-fight Blarg ships; hunter ships hide when you leave the jet).
- **Blocked**: —

### 10-revisits-persuader-eat-lead
- **Question**: Is a Batalia tank left as a wreck whole again on the next visit, does the sand mouse finish wrecks, which two tanks are checked, and how long does the mouse follow?
- **Tried**: decomp bomb_and_scoutbot.c:780-875 (turret-off wreck with 6 health and no death bits; destroying the wreck sets death bits; award needs the mouse's hit on tanks tagged 1 and 2), level 8 placements (four tanks); S001 L1059-1078 (let only the mouse do damage). Tag-to-tank mapping and the follow timer value not read.
- **Blocked**: —

### 19-challenge-nebula-rilgar-taunter
- **Question**: How to get 25 Taunter-only kills on the first ten planets (Passive Aggressive), and whether Nebula G34's force-field barriers hold enough enemies.
- **Tried**: R-A01 L2014 (rule only); S003 L600-647 (barrier spots on Nebula G34); decomp `visibomb_and_pyrocitor.c:1728-1800` (Taunter only pulls enemies and mines, no damage). No source describes the achievement.
- **Blocked**: —

### 22-challenge-orxon-pokitaru-taunter
- **Question**: Same for the last nine planets (Passive Aggressive [V2]) on Orxon's force fields.
- **Tried**: R-A01 L2326; S001 L1127, S002 L3904 (Taunter into Orxon force fields). No count of usable enemies.
- **Blocked**: —

### 16-challenge-start-kerwan-heli
- **Question**: Can you leave the Kerwan Robo-Pup machine standing and still carry on (and does it still spawn on the revisit in phase 17)? S002 L1175-1177 says to destroy it; nothing says it's required.
- **Tried**: S002, S003 L322-323; decomp pooled spawner revives children while it lives (`helicopter_gunship_and_spawners.c:205-300`). Fallback V1 spawners: Batalia Electro-Bot spawners, Gaspar robot-dog spawners.
- **Blocked**: —

### 16-challenge-start-kill-rules
- **Question**: What ends a "session" for the kill counts: any death (a fall too), and does leaving the planet also reset? R-A01 only says dying resets.
- **Tried**: R-A01 L1715-2326 and comments; no RA logic offline.
- **Blocked**: —

### 26-challenge-dreks-fleet-everything
- **Question**: Which items the Intergalactic check reads (Raritanium, Zoomerator, CodeBot, Premium/Ultra Nanotech?).
- **Tried**: R-A01 L578; decomp: Challenge Mode keeps weapons, PDA, Map-o-Matic, Bolt Grabber, Persuader and Nanotech only (`preserved_item_available_indices`, US 0x1D5BA0). The step keeps everything in hand to be safe.
- **Blocked**: —

### 16-challenge-start-abridged
- **Question**: Same as 01-veldin-novalis-abridged (the route round the bridge), for the Challenge Mode retry.
- **Tried**: see 01-veldin-novalis-abridged.
- **Blocked**: see 01-veldin-novalis-abridged.

### 19-challenge-nebula-rilgar-morpheus
- **Question**: Same as 14-cleanup-and-bolts-damn-morpheus (can the Morph-o-Ray turn the Queen into a chicken), for the Challenge Mode retry.
- **Tried**: see 14-cleanup-and-bolts-damn-morpheus.
- **Blocked**: —

### 23-challenge-batalia-hoven-eat-lead
- **Question**: Same as 10-revisits-persuader-eat-lead (which two tanks count, how long the mouse follows), for the Challenge Mode retry added at review (2026-12-21).
- **Tried**: see 10-revisits-persuader-eat-lead; Challenge Mode reloads each planet from the start (stages.md A and B).
- **Blocked**: —

### 23-challenge-batalia-hoven-tang
- **Question**: Same as 11-gemlik-oltanis-tang (how to get 30 weaponless kills on Gemlik Base), for the Challenge Mode retry added at review (2026-12-21).
- **Tried**: see 11-gemlik-oltanis-tang.
- **Blocked**: —

### 25-challenge-oltanis-to-kalebo-kaboomy
- **Question**: Same as 12-quartu-kalebo-kaboomy-vacuumy, plus: does the gold Suck Cannon satisfy the Suck Cannon-only rule? (Gold is a flag on the same item id, mobyutil.c:1191-1203; the RA logic isn't readable offline.)
- **Tried**: see 12-quartu-kalebo-kaboomy-vacuumy; phase-notes/16-challenge-start.md (gold flag).
- **Blocked**: —

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### route: RetroAchievements on OpenRAC
- **Question**: The 178 RetroAchievements are in 100%, but OpenRAC documents no RetroAchievements support (only community PS3-trophy achievement mods). Which runtime will record them: PCSX2 (has RetroAchievements built in) for the whole run, or only for the achievement sweeps?
- **Tried**: openrac.dev/llms-full.txt (2026-12-21).
- **Blocked**: OpenRAC Discord not read.
- **Answer**: Owner decision 2026-12-21: OpenRAC; the achievements stay in 100% and are tracked by hand.

### 24-challenge-gemlik-arena-arena-kills
- **Question**: Do gold-weapon kills also count for the plain [V2] achievement? Buying gold replaces the plain weapon for good.
- **Tried**: R-A01 L2508 (one player says yes); decomp: gold is a flag on the same item id (`mobyutil.c:1191-1203`). RA logic not readable offline. Safer alternative for the lead: plain [V2] sessions in the story's Gemlik arena (phase 11).
- **Blocked**: —
- **Answer**: Moot with hand tracking (owner decision 2026-12-21): the guide counts gold-weapon kills for the plain challenge too.
