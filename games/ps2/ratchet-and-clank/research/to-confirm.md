# To confirm — Ratchet & Clank (2002, PS2)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Batches folded in 2026-12-21: `phase-notes/tc-logic.md` (decomp game logic), `phase-notes/tc-placements.md` (disc placements), `phase-notes/tc-web.md` (OpenRAC, PCSX2 and web), relay R01 (`relay/R01-ra-challenges.response.md`).

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-install-launcher
- **Question**: Does OpenRAC (launcher 1.2.0 AppImage) run on SteamOS on a Deck, and how well at 1280x800?
- **Tried**: openrac.dev/install; OpenRAC repo docs and release notes (0.9.0/0.10.0 Linux AppImage and Steam Deck launcher fixes; 1.2.0 asset name); pcport/PlayPorted pages; web searches for Deck reports (one search summary cited a rac1-decomp issue that is 404, not used) (tc-web.md § 00-setup-install-launcher). Packaging settled; no hardware report exists anywhere checked.
- **Blocked**: Reddit, YouTube, OpenRAC Discord not read. Every offline avenue is exhausted: it needs the device. To be confirmed while playing.

### 00-setup-steam-shortcut
- **Question**: Does the launcher's own Add to Steam entry (`--play rac1-ntsc`, no launcher window) work on a Deck in Gaming Mode? The manual AppImage shortcut is the step's fallback.
- **Tried**: launcher-v1.2.0 code (`steam.rs`, `shortcut.rs`, `modsText.ts`, `lib.rs` `steam_add`/`start_from_shortcut`) shows the feature; a later "make Add to Steam safe" commit is not in 1.2.0, so the step quits Steam first (tc-web.md § 00-setup-steam-shortcut).
- **Blocked**: none; code read, not run. To be confirmed while playing.

### 00-setup-app-switching
- **Question**: With OpenRAC (native Linux, not Proton): does Gaming Mode still pass button presses to it behind the guide, does sleep and wake work with it running, and does its sound come back after a pause?
- **Tried**: OpenRAC `port/platform/window.cpp:269-277` (keeps running and reading the controller when unfocused, so the step now pauses with Start first); SETTINGS.md `mute_unfocused`; Deck pack README (overlay and suspend untested) (tc-web.md § 00-setup-app-switching).
- **Blocked**: none; needs the device. To be confirmed while playing.

### 00-setup-pcsx2-fallback
- **Question**: Does PCSX2 show a black screen on New Game for this disc on a Deck (one forum report)? The lockdown itself is now settled and written.
- **Tried**: PCSX2 source (hotkey defaults, Save State On Shutdown, exit dialogs, GameIndex EETimingHack); PCSX2 GitHub issues searched by serial and by name: nothing matching (tc-web.md § 00-setup-pcsx2-fallback).
- **Blocked**: forums.pcsx2.net and wiki.pcsx2.net (403). Fallback only; to be confirmed while playing if it's ever needed.

### 01-veldin-novalis-abridged
- **Question**: The exact spot on the rock wall below the chairman's ledge where the climb works (route shape is now settled).
- **Tried**: R01 relay (RA comments: right part of the rock wall, push diagonally left into the vine crevice, small rocks give a jump, counts only after the chairman cutscene); disc placements and decomp: bombing trigger cuboid 22 at the west bridge approach, chairman ship cuboid 42, Birdbots, lily pads by the raised drawbridge (tc-placements.md § 01-veldin-novalis-abridged); earlier S002-S004, 6 web searches.
- **Blocked**: level collision geometry isn't decoded; speedrun.com and SDA threads refused automated access (R01 found no bridge-skip thread). To be confirmed while playing.

### 16-challenge-start-abridged
- **Question**: Same as 01-veldin-novalis-abridged (exact climb spot), for the Challenge Mode retry.
- **Tried**: see 01-veldin-novalis-abridged.
- **Blocked**: see 01-veldin-novalis-abridged. To be confirmed while playing.

## Resolved

### 02-kerwan-hidden-swing
- **Answer**: Approach from RA comments (owner paste R-A02, 2026-12-21): from the gold bolt 3 train station, skip the train, step onto the health-crate platform on the right, jump left away from the train and Heli-Pack straight ahead to the rooftop target; latch from above. Several players confirm. Target position from level data (tc-placements.md).

### 11-gemlik-oltanis-tang
- **Answer**: Method from RA comments (R-A02): Taunter and Swingshot allowed; prep by destroying towers/turrets/bombers on a normal run, keep TNT and spare crates, return to the base, let flame-throwers kill lured enemies, health crates via the Thruster-Pack, finish before the spawner arena. Several players confirm. Step moved after the base run.

### 23-challenge-batalia-hoven-tang
- **Answer**: Same as 11-gemlik-oltanis-tang (R-A02).

### 12-quartu-kalebo-kaboomy-vacuumy
- **Answer**: Method from RA comments (R-A02): testers patrol between two fixed points and bomb toward you when they stop; place yourself so bombs land in another tester path, leftmost first; no shots needed; in-game counter 6/6 opens the doors. Glove of Doom ruled out by the set author. Several players confirm.

### 25-challenge-oltanis-to-kalebo-kaboomy
- **Answer**: Same as 12-quartu-kalebo-kaboomy-vacuumy (R-A02); the set author says the gold Suck Cannon counts.

<!-- Move entries here when settled: answer, source, date. -->

All resolved 2026-12-21 unless dated otherwise.

### pre-route: Shattered Glass
- **Answer**: Yes, one life: all 22 lamps come back on any death or revisit. Evidence: tc-logic.md § Shattered Glass. Step: 11-gemlik-oltanis-shattered-glass.

### pre-route: manual save
- **Answer**: Manual Save and Load exist in the pause menu's Options page, 5 slots. Evidence: tc-logic.md § manual save; tc-web.md § 00-setup-saves.

### pre-route: post-story access
- **Answer**: Circle opens the Challenge Mode save list; Cross keeps the current game (kept copy at the start of the last level, game-beaten flag set, autosave) with every unlocked planet on the map. Evidence: tc-logic.md § post-story access (the copy's exact point is the decomp's strong reading). Step: 15-veldin-final-save-for-challenge.

### pre-route: GB-NEB-1 exact cage
- **Answer**: Superseded by 04-eudora-nebula-g34-gold-bolt-1 below.

### pre-route: GB-UMB-2 pool
- **Answer**: The first pool (with its pad beside the checkpoint): the yard is right below its outer rim. Evidence: tc-placements.md § 05-rilgar-umbris-umbris-gold-bolt-2.

### pre-route: skill point hit counters
- **Answer**: Running skill point counters survive deaths, planet changes and loads, and reset only when the game is closed; the Girl Trouble flag resets with the Queen. Evidence: tc-logic.md § skill point hit counters. Written in handbook 05 (skill points) and the Any Ten and Alien Invasion steps.

### 00-setup-deck-pack
- **Answer**: `--version ntsc`, `--data /home/deck/OpenRAC/active/rac1/data`, `--package .../data/plugins/steam-deck-pack`, `--game` = `openrac-rac1-ntsc` in the unpacked AppImage; `start.sh` needs `%command% --window` in the launch options. Evidence: tc-web.md § 00-setup-deck-pack (setup_deck.py v0.3.1; OpenRAC options.cpp). The device run itself is covered by 00-setup-install-launcher.

### 00-setup-lockdown
- **Answer**: One controls folder (`~/.local/share/openrac/controls/global.ini`) whatever starts the game; the Deck folder has only its own settings profiles; Developer rows show only with developer tools on. Evidence: tc-web.md § 00-setup-lockdown.

### 00-setup-saves
- **Answer**: Manual Save/Load in Options, 5 slots; New Game writes to the chosen slot at once; autosaves go to the slot last started, saved or loaded. Evidence: tc-logic.md § manual save; tc-web.md § 00-setup-saves.

### 00-setup-reset-and-exit
- **Answer**: Options → Quit Game (Circle = yes) to the title; title Exit row or Start+Select → Program → Quit game to close. Evidence: tc-web.md § 00-setup-reset-and-exit.

### 02-kerwan-flippy
- **Answer**: The Blarg soldiers are the class-574 gun robots (19 placed; 6 on the way to Al's, 6 around the gold bolt 3 station). Firing while crouched is execution only (8.6% of players have it). Evidence: tc-placements.md § 02-kerwan-flippy.

### 02-kerwan-course-time
- **Answer**: The game runs no timer on the course; with hand tracking (owner decision) the guide times it by stopwatch from the first platform to the bottom of the slide by the trainer. Evidence: tc-placements.md § 02-kerwan-course-time.

### 02-kerwan-every-crate
- **Answer**: 363 crates; the game records every break across visits, so the guide counts across visits (hand tracking) and lists the stacks and loners. Evidence: tc-placements.md § 02-kerwan-every-crate.

### 04-eudora-nebula-g34-mills
- **Answer**: A death brings all five lumberjacks back while Eudora flag 2 is open, so the retry is clean. Evidence: tc-logic.md § 04-eudora-nebula-g34-mills.

### 04-eudora-nebula-g34-gold-bolt-1
- **Answer**: From the vendor room's centre facing the vendor, the frog cave with the bolt and a 13-crate stack is a quarter turn left in the upper ring (step adds the opposite side as fallback). Evidence: tc-placements.md § 04-eudora-nebula-g34-gold-bolt-1.

### 04-eudora-nebula-g34-queen
- **Answer**: She is removed at load only if beaten and the Grind Boots aren't owned, so she's back on every visit after you buy them. Route: Girl Trouble retry step 10-revisits-persuader-girl-trouble (new), missable notes removed. Evidence: tc-logic.md § 04-eudora-nebula-g34-queen.

### 05-rilgar-umbris-box-breakquist
- **Answer**: 157 track bolt crates; within a visit they reappear, but 127 never return once you leave Rilgar, so the step moved to the first races before the win, with a missable note. Evidence: tc-placements.md § 05-rilgar-umbris-box-breakquist.

### 05-rilgar-umbris-umbris-gold-bolt-2
- **Answer**: The first pool. Evidence: tc-placements.md § 05-rilgar-umbris-umbris-gold-bolt-2.

### 05-rilgar-umbris-ring-of-heroes
- **Answer**: Every pad door on the main path stays open after its checkpoint; pools reset; no in-game clock, so the guide times from landing (hand tracking). Evidence: tc-placements.md § 05-rilgar-umbris-ring-of-heroes.

### 11-gemlik-oltanis-shattered-glass
- **Answer**: All lamps return on any death or revisit; a non-blast hit only counts on the lamp's tip, so the step uses blast weapons. Evidence: tc-logic.md § Shattered Glass.

### 12-quartu-kalebo-heavy-traffic
- **Answer**: Nothing blocks the rail after the Map-o-Matic; the skill point can also come on the first ride. Evidence: tc-logic.md § 12-quartu-kalebo-heavy-traffic.

### 14-cleanup-and-bolts-damn-morpheus
- **Answer**: She's back on every visit after the Grind Boots; the Morph-o-Ray has dedicated handling (chicken, counts as beaten, no Girl Trouble), and a death resets her. Evidence: tc-logic.md § 04-eudora-nebula-g34-queen.

### 14-cleanup-and-bolts-metal-detector
- **Answer**: Deposits are class 605, about 20 per planet (358 in all), and refill on every landing; the step tops up on Oltanis (two tight groups of ten). Evidence: tc-placements.md § 14-cleanup-and-bolts-metal-detector; start-to-deposit distances from level placements (this pass).

### 15-veldin-final-smd
- **Answer**: The Suck Cannon ammo is Drek's mines (from form 2); only a swallowed-and-fired mine hurts him. Evidence: tc-logic.md § 15-veldin-final-smd.

### 06-batalia-bolt-thieves
- **Answer**: The two that count are save ids 61 (by gold bolt 1, near the landing) and 62 (past the first tank); both return every visit; the walled-city thief (64) has no bolts and never escapes. Evidence: tc-placements.md, tc-web.md § 06-batalia-bolt-thieves.

### 08-pokitaru-orxon-sniper
- **Answer**: The Screamer never leaves: it flies a path and hovers at the end; a death or revisit puts it back asleep. You must be in the sniping box at the killing hit. Evidence: tc-logic.md § 08-pokitaru-orxon-sniper.

### 10-revisits-persuader-alien-invasion
- **Answer**: The escort saucers loop forever, before and after the jet fight, and a downed one reappears about 1 s later; any Visibomb hit counts, no jet needed. Evidence: tc-logic.md § 10-revisits-persuader-alien-invasion.

### 10-revisits-persuader-eat-lead
- **Answer**: The award checks the walled-city pair (tags 1 and 2, uids 148/149); all four tanks are whole on every load; only the wreck's killing hit must be the mouse's; the mouse follows 90 s or 100 shots. Corrects phases 06, 09, 20 and phase-notes 06/09. Evidence: tc-logic.md § 10-revisits-persuader-eat-lead.

### 19-challenge-nebula-rilgar-taunter
- **Answer**: Nebula G34's 5 beam barriers kill any moby crossing them; 46 placed enemies within reach. Whether barrier kills count is RA-side; with hand tracking the guide counts them. Evidence: tc-placements.md § 19/22 taunter.

### 22-challenge-orxon-pokitaru-taunter
- **Answer**: Orxon's 6 force fields have 45 enemies within reach (mostly Toxic Crabs); two walkthroughs and the Hey, Over Here skill point show the fields kill. Hand tracking counts them. Evidence: tc-placements.md § 19/22 taunter.

### 16-challenge-start-kerwan-heli
- **Answer**: Leaving the spawner standing blocks nothing, but both Kerwan spawners exist only while Kerwan mission slot 1 is open, and the checkpoint at the gold bolt 3 train station (uid 162, mission 1) closes it (`gold_bolts_and_teleporters.c` checkpoint → `jet_clear_persistent`). Route change: all Kerwan counts before the station; phase 21's gold counts moved to Batalia's roof spawner (uid 31, spawn flags 0x10, placed on every load). Evidence: tc-logic.md § 16-challenge-start-kerwan-heli; level 3 and 8 placements and the checkpoint code (this pass).

### 16-challenge-start-kill-rules
- **Answer**: A death and a fall are one event; planet changes keep in-game counters. With hand tracking the guide's rule is: death or quit ends a session, a planet change doesn't. Evidence: tc-logic.md § 16-challenge-start-kill-rules; tc-web.md (forum snippets).

### 26-challenge-dreks-fleet-everything
- **Answer**: Moot with hand tracking: the step keeps every gadget, item, weapon and gold weapon in hand. Challenge Mode keeps only weapons, PDA, Map-o-Matic, Bolt Grabber, Persuader and Nanotech. Evidence: tc-logic.md § 26-challenge-dreks-fleet-everything.

### 19-challenge-nebula-rilgar-morpheus
- **Answer**: The Morph-o-Ray works on her (see 14-cleanup-and-bolts-damn-morpheus); this step is now a backup. Evidence: tc-logic.md § 04-eudora-nebula-g34-queen.

### 23-challenge-batalia-hoven-eat-lead
- **Answer**: As 10-revisits-persuader-eat-lead. Evidence: tc-logic.md § 10-revisits-persuader-eat-lead.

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
