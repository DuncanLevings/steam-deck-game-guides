# To confirm while playing — Deadlocked

Generated 2026-12-23 from every step's `verify` attribute. Each phase note records what was checked.

## Open

### 00-setup-picture
- **Question**: No one has reported this game on a Steam Deck, so whether it holds full speed with the Vulkan renderer, and at what internal resolution, is unknown. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-steam-shortcut
- **Question**: The launch options were not tried on a Deck. If the game doesn't start straight away, the quoted path or the Discover version's file access may need adjusting. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-app-switching
- **Question**: R4 switching hasn't been tried with PCSX2 in Gaming Mode: whether buttons pass to the game behind the guide, and whether sleep and wake work with PCSX2 running, are unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-saves
- **Question** (narrowed in Stage 5 review): The game's own menu text puts SAVE (Save your progress.) next to LOAD in the Options menu, so the guide uses pause → Options → Save; no source shows that screen in play, or how many save files it offers. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 05-kronos-showdown-night-flight
- **Question**: The 40-second achievement has no walkthrough: the route below (straight from turret to turret) is this guide's own plan, and whether the results screen shows your time is unconfirmed. To be confirmed while playing
- **Tried**: see `phase-notes/05-kronos-showdown.md`.

### 10-crusader-tournament-reactor
- **Question**: Whether winning the 30-second fight also counts as finishing a challenge within 30 seconds (High-Speed Hero), since the run may end a few seconds after the kill. Not tried: it depends on where the game stops the clock, which wasn't found in its code. If it doesn't count, any challenge won inside 30 seconds will do it later. To be confirmed while playing
- **Tried**: see `phase-notes/10-crusader-tournament.md`.

### 10-crusader-tournament-heavy-metal
- **Question**: Whether nine weapons' ammo is enough to finish Heavy Metal on Hero without equipping any of them twice, and whether swinging the wrench counts as equipping it. Not tried: neither the ammo totals per weapon in this fight nor the achievement's exact check were found in the sources. If it can't be done now, Challenge Mode brings the Harbinger and Mega weapons with much more ammo. To be confirmed while playing
- **Tried**: see `phase-notes/10-crusader-tournament.md`.

### 15-stygia-arrive
- **Question**: Three more rows (Land Stalking, Hovership Acrobatics, Hovership Carnage) sit in the game data for Stygia but are flagged as not counted, and neither walkthrough mentions them; they are expected to be missing from the challenge list. To be confirmed while playing
- **Tried**: see `phase-notes/15-stygia.md`.

### 16-maraxus-jail-break
- **Question**: Project Desert Swarm sits in the game data for Maraxus but is flagged as not counted and appears in neither walkthrough; it is expected to be missing from the challenge list. To be confirmed while playing
- **Tried**: see `phase-notes/16-maraxus.md`.

### 19-story-wrap-up-dread-points
- **Question**: Whether Dread Points and challenge win counts carry into Challenge Mode is not decoded from the game code. If they carry, the card can still be finished later from the remaining second and third wins; if they reset, the story total may not matter. To be confirmed while playing
- **Tried**: see `phase-notes/19-story-wrap-up.md`.

### 19-story-wrap-up-alpha-mods
- **Question**: How the story hands out alpha mods is not decoded. Player unlock rates suggest one comes with each weapon level-up, which would put 50 within reach by now; the vendor only sells them in Challenge Mode. To be confirmed while playing
- **Tried**: see `phase-notes/19-story-wrap-up.md`.

### 20-vox-challenge-mode
- **Question**: Sources say Exterminator becomes selectable once the story is beaten, but the game code that unlocks it was not traced. To be confirmed while playing
- **Tried**: see `phase-notes/20-vox.md`.

### 21-cm-start-begin
- **Question**: Two things aren't settled by the game's code or the walkthroughs. 1) Where the difficulty is set if the Challenge Mode prompt doesn't ask: the game text has a DIFFICULTY line beside the sound settings, and a forum report says loading a save asks for a difficulty. 2) Whether Dread Points, challenge records, skill points and kill statistics carry over; the game's own prompt says experience and items are kept, the rest is not traced. To be confirmed while playing
- **Tried**: see `phase-notes/21-cm-start.md`.

### 22-cm-catacrom-cards
- **Question**: The Eviscerator card needs at least 101 stored max health, which only Challenge Mode experience can reach (the story stops near 100); whether the kills since the start of this run are enough by now isn't known. The exact start value is off by one in the decoded table. To be confirmed while playing
- **Tried**: see `phase-notes/22-cm-catacrom.md`.

### 29-cm-farm-1-megas
- **Question**: The game sets a Challenge Mode flag for one weapon at each planet's first challenge (for the Scorpion Flail, at the Crusader Tournament); that these flags are what let each Mega go on sale is a reading of the code, not confirmed. The V10 rule is confirmed by data and a walkthrough. To be confirmed while playing
- **Tried**: see `phase-notes/29-cm-farm-1.md`.

### 41-cm-alpha-and-speed-mini-turrets
- **Question**: The Mini-Turret Launcher holds 8 with no mods, and how much each Ammo mod adds isn't decoded, so the number of Ammo mods for 15 turrets is unknown. If ten Ammo mods leave it short of 15, ammo pickups inside the first 30 seconds would be the only way to make up the rest. To be confirmed while playing
- **Tried**: see `phase-notes/41-cm-alpha-and-speed.md`.

### 42-cm-final-skins
- **Question**: The skin list comes from the game's text (14 names); the star price of each, the exact menu path, and whether any skin is multiplayer-only aren't decoded. To be confirmed while playing
- **Tried**: see `phase-notes/42-cm-final.md`.

### 42-cm-final-kill-counts
- **Question**: Whether the kill totals carried from the story into Challenge Mode isn't decoded, and which turret and DZ types the Stats screen counts isn't recorded; the Stats screen settles both. To be confirmed while playing
- **Tried**: see `phase-notes/42-cm-final.md`.

### 29-cm-farm-1-harbinger
- **Question**: Whether the Harbinger is listed from the start of Challenge Mode or only after the Vindicator grant fires again.
- **Tried**: data.md vendor grants; S002. Step falls back to buying it in phase 33.

## Resolved

### 14-vindicator-tournament-bolt-check
- **Was**: whether enemy drops cover the story shopping list (about 1.57 million bolts) by the Vindicator Tournament.
- **Resolved (Stage 5 review, 2026-12-23)**: not a `verify` item. It asks whether the player has enough bolts, which is readiness, and the optional step already adapts: skip it if the shop step is complete, otherwise replay for half and quarter prizes until the four items are owned. Drop amounts stay a planning budget in rates.md. See `phase-notes/14-vindicator-tournament.md`.

### 29-cm-farm-1-farm
- **Was**: the Endzone farm rate (10,000,000 an hour planning budget against one unmeasured walkthrough claim).
- **Resolved (Stage 5 review, 2026-12-23)**: not a `verify` item. A farm rate is a time budget, which the rules keep out of `verify`. The step now states the 10,000,000-an-hour budget in its text and has the player time their own rate; phases 32, 36 and 40 point back to that measurement. See `phase-notes/29-cm-farm-1.md`.
