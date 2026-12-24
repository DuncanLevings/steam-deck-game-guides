# To confirm while playing — Secret Agent Clank

Started 2026-12-24 in Stage 2, before any step IDs exist. Items are keyed to research IDs (`stages.md` §F, `missables.md` M-numbers). Once the route is written, each item moves to the step that carries its `verify`. Sources checked for every item: D01 (disc data), S001, S003, S004, S005, Q01, W01, W02, R-A01 comments. No source was blocked.

## Open

### F1 Lucky Sevens score (High Stakes poker)
- **Question**: The game's text asks for 77,700 points, RA#118 says exactly 77,700, and S003 warns against going over. Whether going over 77,700 fails the skill point is unknown, so the route aims for exactly 77,700. To be confirmed while playing
- **Tried**: D§8 text, RA#118, S003 K422-430, S005 (no mention). The scoring code was not traced.

### F10 First Boltaire titanium bolt
- **Question**: S001 puts it on a high path to the left before the guard area, W01 on a balcony above red grating on the dirt slope. Both need a jump-glide and probably mean the same ledge. To be confirmed while playing
- **Tried**: S001 L546-549, W01 W40, S005 L712-713 (only says a bolt waits back in the large chamber, which is the second bolt). Placements are in compressed level files that were not decoded.

### F11 Go Long and Mission: Possible (Gadgebot challenges)
- **Question**: Neither challenge is described by any source. Names and prizes come from the game data (Go Long 9,000 on Lv20, Mission: Possible 12,000 on Lv28) and RA#30-31 need all challenges, but the objective and any time limit are unknown. To be confirmed while playing
- **Tried**: S001 L493-536, S003, S005 C.1 (L1889-1925, Gadgebot controls only), W02, RA comments. StrategyWiki has no walkthrough (S002).

### M-replay Skill points on a Case Files replay
- **Question**: Every source replays levels for skill points (S003 K451-453 replays the lab with the Blowtorch), so replays are taken to count like the first run and to keep gear found later in the story. No source says so directly for each kind of level. To be confirmed while playing
- **Tried**: S003, S004 C296-297, S005 L2265-2267 (nothing missable), W02 L104 (arena challenges replayable at any time), missables.md evidence table.

## Resolved

- **Starting Challenge Mode and the save slot (missables M4)**: Replay overwrites the active save immediately. Save by hand to a second slot first. Source: S005 L243-248.
- **Dallas Chalice timing and keycards (missables M1)**: not time-limited; keycards in Asyanica, Vaultbreakers and Saint Qwark; Chalice in the Challenge Mode Treehouse. Sources: S005 L961-1071, Q01 L22-34.
- **Blowtorch and Umbrella Proto price**: 50,000 each (the V4-row price). Sources: S005 L539, L604; D§4.
- **Multiplier reset on damage**: resets to ×1 on any damage. Source: S005 L269-273, L1102-1105.
- **Case Files in Challenge Mode**: cleared at the replay start. Source: S005 L2216-2218.
- **Therm-Optic Shades spot**: drop box on Boltaire's slope before the first stealth section. Source: S005 L833-835.

## Stage 4, phases 09-17 (added 2026-12-24)

### 11-high-stakes-poker — F1 Lucky Sevens score
- **Question**: Whether finishing the poker above 77,700 fails Lucky Sevens, and how the score can be steered to land on exactly 77,700 (the route stops pressing once it reads 77,700). To be confirmed while playing
- **Tried**: game text 4136, RA#118, S003 #S09, S005; scoring code not traced.

### 16-vaultbreakers-helmets — El Día de los Muertos helmets
- **Question**: How a Gadgebot puts on a Static Midge helmet (bite, walk over, or something else). S003 only says helmets fall off on attacks or handle use and stay where they fall. To be confirmed while playing
- **Tried**: S003 #S13, S001 L360-388 and L522-536, S005 C.1, game text 4149 and 4614.

### 16-vaultbreakers-go-long — F11 Go Long
- **Question**: The layout, objective details and any time limit of Go Long. The game's briefing (text 4615) says only that a pillar must be lifted after finding the power station to charge it. To be confirmed while playing
- **Tried**: S001, S003, S005 C.1, W02, RA comments; StrategyWiki has no walkthrough (S002).

## Phases 00-08 (Stage 4 steps)

Generated from each step's `verify` attribute; F10 and M-replay above now sit on `01-boltaire-titanium-bolts` and `01-boltaire-pyrrhic-victory`.

### 00-setup-picture
- **Question**: No one has reported this game on a Steam Deck or on Linux. Whether it holds full speed at 1x with Vulkan, including the Rionosis gondola ride (an old desktop report had 85 to 95% speed there), and how the bloom glow looks at 1x on the Deck (PPSSPP issue 19370, still open; a fix is planned for version 2.1), were not checked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-controls
- **Question**: Which way the camera turns from the right stick, what the in-game Camera Left/Right setting changes with this mapping, and what the game's Strafe Controls option does to the L and R buttons were not checked on the device. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-steam-shortcut
- **Question**: The launch options were not tried on a Deck. If the game doesn't start straight away, the Flatpak version's access to the image folder or the quoted path may need adjusting. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-saves
- **Question**: The game's text shows it saves automatically at certain points and that a save error turns auto-save off until you save by hand, but no source says when it auto-saves or how many save files the save screen offers. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-lockdown
- **Question**: PPSSPP's documentation names the System settings used here, but not every hotkey entry name in Control Mapping; check the list on the Deck and clear any save-state, rewind or speed entry with a slightly different name. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-app-switching
- **Question**: R4 switching was checked on the Deck with another game, not with PPSSPP: whether sleep and wake work with PPSSPP running and the guide up is unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-latency
- **Question**: No report of input lag in this game on PPSSPP was found, and the two latency settings' exact names in the Deck's PPSSPP version were not checked. Whether the takedown prompts and the Gem Wing presses land on time at default settings is unknown. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 01-boltaire-titanium-bolts
- **Question**: The two sources for bolt 1 describe its ledge differently: one walkthrough puts it on a high path to the left just before the first stealth hall, reached by jump-gliding from the guards' platform; the titanium bolt page puts it on a hidden balcony above red grating on the dirt slope just before the museum proper. Both need a glide and probably mean the same ledge. One source says bolt 2 can be reached by walking back in the same mission, and neither says whether you can walk all the way back to the slope. Placements are in compressed level files that were not decoded. To be confirmed while playing
- **Tried**: see `phase-notes/01-boltaire.md`.

### 01-boltaire-pyrrhic-victory
- **Question**: No source says outright that skill points count on a Case Files replay or that replays keep gear found later; every source that mentions replays uses them for skill points, and this is the first one in the route. To be confirmed while playing
- **Tried**: see `phase-notes/01-boltaire.md`.

## Phases 27-41 (Challenge Mode)

### 31-cm-venantonio-spawner — which room holds the endless drone spawner
- **Question**: The weapon guide says one Blowtorch room in the Venantonio lab spawns robots without end (with a Wrist Mortar ammo drop) as long as its conveyor stands, but not which room. The step takes it to be the room behind the left Blowtorch door, whose conveyor produces trash drones. To be confirmed while playing
- **Tried**: S005 L331-335, S001 L316-327, W01 W60, S003.

### 40-cm-titan-levels-grind — arena XP on won challenges and restarts
- **Question**: One RetroAchievements player says a challenge already won pays Ratchet only 20% weapon XP, and that restarting an unwon challenge before it ends keeps full XP. Unchecked: the rule itself, whether Challenge Mode resets the story's challenge wins, and whether XP earned before Restart Challenge is kept. To be confirmed while playing
- **Tried**: R-A01 L2574-2578, S005 B (arena levelling), data.md §9 (arena records; XP code not traced).

## Phases 18-26 (Stage 4, 2026-12-24)

### 18-spaceship-graveyard-revenant: which area is the salvage yard
- **Question**: No source names the salvage yard. The step takes it to be the last area of the level, whose hangar door opens once every enemy is dead. To be confirmed while playing
- **Tried**: S001 L397-415, S003 K616-622, S004 C252-271, W01, RA#136 text.

### 20-prison-breakout-iron-man, -triple-threat, -battle-royale: challenge rules
- **Question**: No source describes these three challenges beyond their in-game blurbs (names and prizes are game data). The steps send the player to read the goal on the challenge screen. To be confirmed while playing
- **Tried**: S001 L431-433, S003, S005 L1085-1110 and L1877-1882, text bank 1057-1066, RA comments.

### 23-underwater-bunker-mission-possible: objective (F11)
- **Question**: Mission: Possible's objective is undescribed (see F11 above). To be confirmed while playing
- **Tried**: as F11; text bank 4617-4619.

### 25-story-cleanup-skins: Towel and Cowboy skins before the credits
- **Question**: The game data lists Towel, Clank Cowboy and Qwark Cowboy after an unnamed story flag or once the game is beaten. Whether they show in the Skins menu before the credits is unchecked; the fallback is buying them at the start of Challenge Mode. To be confirmed while playing
- **Tried**: data.md §9 (listing switch 0x8D39C), S005 L2188-2190, W01, W02.

### 26-finale-klunk: Klunk's attacks and takedown prompts
- **Question**: Sources give only the three suits, takedown prompts on a faster timer, Cufflink Bombs with Agency PDA ammo, and dodging the Robo-Ratchet suit until he switches. His attacks and when takedown prompts appear are undescribed. To be confirmed while playing
- **Tried**: S001 L481-489, S003 K823-835, S005 L2288-2290, text bank 4167-4168 and 7393-7394, RA comments.
