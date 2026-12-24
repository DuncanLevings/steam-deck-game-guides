# To confirm while playing — Size Matters

Generated 2026-12-24 from every step’s `verify` attribute. Each phase note records what was checked.

## Open

### 00-setup-picture
- **Question**: No one has reported this game on a Steam Deck or on Linux, so whether it holds full speed with Vulkan at native resolution is unknown, and the bloom issue (PPSSPP issue 19370) was not checked at 1x on the Deck's hardware renderer. The per-game settings path (Create game config, then Game settings) follows current PPSSPP builds and was not checked on the Deck. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-stick
- **Question**: The fix is from PPSSPP issue 15491 (Settings → Controls); the exact place of the Circular stick input switch in the Deck's PPSSPP version, and whether the Deck's stick shows the problem at all, were not checked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-controls
- **Question**: Which buttons PPSSPP maps by default on the Deck's gamepad, and which way the camera turns from L and R, were not checked on the device. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-lockdown
- **Question**: PPSSPP's online documentation names the System settings used here, but not the hotkey entry names in Control Mapping; check the list on the Deck and clear any save-state, rewind or speed entry with a slightly different name. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-balance-cheats
- **Question**: The cheat file was written from the disc's data without running the game. Whether its codes take effect depends on where PPSSPP loads each planet's code: five likely places are coded, each with safety checks, and none is proven yet. The first test is the Concussion Gun check on Ryllus (item 7). If nothing changes there, the codes found no match and wrote nothing, which can't harm the game or a save: note the address where PPSSPP loaded the planet's module (LEVEL_02.PRX on Ryllus) from its log or developer tools, so the file can be rebuilt for that address. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-steam-shortcut
- **Question**: The launch options were not tried on a Deck. If the game doesn't start straight away, the Flatpak version's access to the image folder or the quoted path may need adjusting. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-app-switching
- **Question**: R4 switching hasn't been tried with PPSSPP in Gaming Mode: whether buttons pass to the game behind the guide, and whether sleep and wake work with PPSSPP running, are unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-saves
- **Question**: The game's text shows it auto-saves and that a save error turns auto-save off until you save by hand, but no source says when it auto-saves, to which file, how many save files the save screen offers, or whether starting Challenge Mode writes over the current file. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 01-pokitaru-train-faster
- **Question**: The two sources that describe the rerun disagree on its order: one walkthrough crossed the bridge, watched the cutscene and then ran the loop again; a skill point guide ran the loop again before the cutscene. Both report the skill point. Read both sources and stages.md; the timer's start and end triggers are not in the decoded data. To be confirmed while playing
- **Tried**: see `phase-notes/01-pokitaru.md`.

### 01-pokitaru-raft
- **Question**: No source says where loading an in-game save puts you (at the save point or back at the ship). The sources only say a save before one-try sections lets you retry. To be confirmed while playing
- **Tried**: see `phase-notes/01-pokitaru.md`.

### 02-ryllus-ship-it
- **Question**: Whether the Clank temple can be played again on a later visit, for a missed crate, is not described by any source (one walkthrough only says to run the planet again). Read all four sources and stages.md. If the skill point doesn't come here, the story cleanup's Ryllus revisit with the Box Breaker is the fallback. To be confirmed while playing
- **Tried**: see `phase-notes/02-ryllus.md`.

### 03-kalidon-grind-boots
- **Question**: The Grind Boots are a story item in the game's data (price 0), but no source says when they're given. One walkthrough says Ratchet grinds the lock's rails on his Grind Boots at this first lock. Read all four sources and data.md. To be confirmed while playing
- **Tried**: see `phase-notes/03-kalidon.md`.

### 05-giant-clank-dreamtime-space-1
- **Question**: No source says how to replay this space section in the same playthrough, or whether finishing it saves the game by itself. Read all four sources and stages.md. The retry here is to quit without saving and load the save from the last step. To be confirmed while playing
- **Tried**: see `phase-notes/05-giant-clank-dreamtime.md`.

### 05-giant-clank-dreamtime-night-terrors
- **Question**: Sources disagree on which island counts: two say the chain of islands through the black portals after the vendor, one says the island of Clank heads before it. Read all four sources and stages.md. This guide does both fast. To be confirmed while playing
- **Tried**: see `phase-notes/05-giant-clank-dreamtime.md`.

### 05-giant-clank-dreamtime-friends
- **Question**: Whether the game can be saved between the last portal and this fight is not stated; one source just says to save beforehand. To be confirmed while playing
- **Tried**: see `phase-notes/05-giant-clank-dreamtime.md`.

### 06-moo-metalis-return-awesome-skyboarder
- **Question**: The game files this skill point under this planet, and the skill point text calls the race the master challenge, but no source says which of the four races that is. The tips describe a track that winds round itself, then a field of floating rocks before the finish. Read all four sources, data.md and stages.md; the race data isn't decoded. This guide tries Vertigo first. To be confirmed while playing
- **Tried**: see `phase-notes/06-moo-metalis-return.md`.

### 07-challax-orbit-space-2
- **Question**: No source says how to replay this space section in the same playthrough, or whether finishing it saves by itself; the retry here is to quit without saving and load the save from the last step. One skill point guide got the skill point as soon as the counter passed its target, without finishing. To be confirmed while playing
- **Tried**: see `phase-notes/07-challax-orbit.md`.

### 10-dayni-moon-crabs
- **Question**: Whether a story return has 26 crabs in one visit, and whether the count carries over between visits, isn't settled; one walkthrough left and came back until the point appeared. To be confirmed while playing
- **Tried**: see `phase-notes/10-dayni-moon.md`.

### 12-quodrona-storm-the-front
- **Question**: One player of the PS2 port reported the skill point only appeared after restarting the section; whether the PSP version has the same problem is unknown. To be confirmed while playing
- **Tried**: see `phase-notes/12-quodrona.md`.

### 13-story-cleanup-skins
- **Question**: The game's skin table lists Super Incognito for 4 titanium bolts, but the PSP walkthroughs show only three skins for sale and 4 bolts left over; whether it appears in the Skins menu is unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/13-story-cleanup.md`.

### 14-quodrona-finale-challenge-mode
- **Question**: No source says whether starting Challenge Mode writes over the current save file or asks for one. To be confirmed while playing
- **Tried**: see `phase-notes/14-quodrona-finale.md`.

### 15-cm1-pokitaru-carry-over
- **Question**: No source says whether the gadgets and bought items (Hypershot, Sprout-O-Matic, Shrink Ray, Polarizer, Grind Boots, PDA, Bolt Grabber, Box Breaker, Map-O-Matic) carry into Challenge Mode; the end-of-game prompt names only weapons, armour, bolts and skill points, and the carry-over code reads variables that weren't named one by one. To be confirmed while playing
- **Tried**: see `phase-notes/15-cm1-pokitaru.md`.

### 15-cm1-pokitaru-titan-lacerator
- **Question**: Where the vendor lists Titan upgrades, and whether it names them after the V4 weapon (Titan Dual Lacerators) or the first one (Titan Lacerator), wasn't traced in the game's code; the guides only say any vendor sells them in Challenge Mode. To be confirmed while playing
- **Tried**: see `phase-notes/15-cm1-pokitaru.md`.

### 16-treehouse-1-enter
- **Question**: How you leave the Treehouse (a teleporter, the ship or switching the cheat off) isn't described by any source. To be confirmed while playing
- **Tried**: see `phase-notes/16-treehouse-1.md`.

### 16-treehouse-1-challenge-1
- **Question**: No source has a solution for this challenge; the plan is a method built from the PS2 walkthrough's sketch of the course and the normal Gadgebot Survival rules, not a tested answer. Which slot on the TV is the checklist's first challenge isn't checked either: this guide takes the first one listed. To be confirmed while playing
- **Tried**: see `phase-notes/16-treehouse-1.md`.

### 16-treehouse-1-challenge-2
- **Question**: No source has a solution for this challenge; the plan is a method built from the PS2 walkthrough's sketch of the course and the normal Gadgebot Survival rules, not a tested answer. Which slot on the TV is the checklist's second challenge isn't checked either: this guide takes the second one listed. To be confirmed while playing
- **Tried**: see `phase-notes/16-treehouse-1.md`.

### 18-treehouse-2-challenge-3
- **Question**: No source has a solution for this challenge, and the one sketch of it (from the PS2 version) isn't sure how many bots must reach the house; the plan is a method, not a tested answer. Which TV slot is the checklist's third challenge isn't checked: this guide takes the third one listed. To be confirmed while playing
- **Tried**: see `phase-notes/18-treehouse-2.md`.

### 18-treehouse-2-challenge-4
- **Question**: The only solution comes from a walkthrough written on the PS2 version; its author wasn't sure whether there are 10 or 11 bots, and a few of its bot numbers don't add up, so the order below is its outline rather than a bot-by-bot script. To be confirmed while playing
- **Tried**: see `phase-notes/18-treehouse-2.md`.

### 18-treehouse-2-fifth-check
- **Question**: The disc's text holds five secret challenge names, but every source describes four; whether a fifth is playable is unknown. To be confirmed while playing
- **Tried**: see `phase-notes/18-treehouse-2.md`.

### 19-cm1-metalis-dreamtime-arena
- **Question**: No source says what arena challenges pay when won again in Challenge Mode, or whether the bolt multiplier applies to prizes; one walkthrough says repeat wins pay less than the first, which was 1,000 bolts for Buzzsaw Blitz. To be confirmed while playing
- **Tried**: see `phase-notes/19-cm1-metalis-dreamtime.md`.

### 19-cm1-metalis-dreamtime-hyperborean-body
- **Question**: Two walkthroughs put the Hyperborean Body Armor on the flight pad the saws cut up; a third says it's in front of the pad before it disappears, which may be the same spot seen from the other side. The pickups' positions are in compressed level files that weren't decoded. To be confirmed while playing
- **Tried**: see `phase-notes/19-cm1-metalis-dreamtime.md`.

### 20-cm1-moo-challax-hyperborean-helmet
- **Question**: Two walkthroughs put the Hyperborean Helmet on top of the toppled statue, at its head; a third says it's behind a grind-locked door near the statue's head. The pickups' positions are in compressed level files that weren't decoded. To be confirmed while playing
- **Tried**: see `phase-notes/20-cm1-moo-challax.md`.

### 21-cm1-dayni-bolt-juggler
- **Question**: Whether a hit that lands on the Static Barrier (or the Titan Repulser Field) resets the multiplier isn't settled: the reset runs from the game's damage code, and a skill point guide says barrier hits don't cost health. To be confirmed while playing
- **Tried**: see `phase-notes/21-cm1-dayni.md`.

### 21-cm1-dayni-measure
- **Question**: Two things the loop depends on aren't settled. (1) Whether the multiplier applies to crate bolts: the game's code that multiplies each bolt source wasn't read, though both farm write-ups assume it. (2) Whether the multiplier survives flying to another planet: the code resets it on two paths besides damage (probably death and loading a level), while one walkthrough's loop flies away and back and keeps it. To be confirmed while playing
- **Tried**: see `phase-notes/21-cm1-dayni.md`.

### 26-cm1-farm-5-ryno
- **Question**: Whether the bolt counter stops below what the guide asks you to hold: no cap was found in the game's data, and the RYNO's price only shows it holds 9,999,000, so the guide never asks for more than that before you buy. Also whether the RYNO is listed at every vendor once you've been to Pokitaru in this run (one walkthrough says any vendor; the game's data adds it on Pokitaru). To be confirmed while playing
- **Tried**: see `phase-notes/26-cm1-farm-5.md`.

### 28-cm2-pokitaru-ryllus-boots
- **Question**: Guides disagree on where the Chameleon Boots appear: two place them on a metal platform after the last raft, one on the bridge that rises at the end of Luna's training. The step checks both spots in play order. To be confirmed while playing
- **Tried**: see `phase-notes/28-cm2-pokitaru-ryllus.md`.
