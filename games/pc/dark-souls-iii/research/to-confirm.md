# To confirm — Dark Souls III

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Final pass: 2026-12-31. "Scripts" means the installed game's own event and talk files, 1.15.2.

## Open

### 00-setup: checks on the Deck without mods
Steps `00-setup-install`, `-picture`, `-app-switching` and `-sleep`.
- **Question**: does each part work on this Deck? In order: the clean game starts, the picture is steady at the suggested settings, R4 switches to the guide, the game wakes from sleep with sound and buttons.
- **Tried**: Valve's rating (Verified), the ProtonDB reports from Decks, forum threads, a fresh search on sleep and crackling sound. Speeds differ from player to player. On sleep there is one report about this game. Valve's answer on crackling after sleep is from 2022 and about the Deck in general.
- **Untried**: only the Deck itself can show it. Every step says what to do if it fails.
- **Blocked**: none.

### 00-setup-pause, 00-setup-intro-skip and 00-setup-aspect-ratio
- **Question**: do these three mods work under the Deck's Windows layer?
- **Tried**: each author's page and instructions; the comments of all three (first page of two for the intro skip); the first page of the screen mod's issue list; two searches for Deck reports. DS3 Pause: four comments, all about a false virus alarm on Windows. Screen mod: one comment, unrelated, and no issue about this game. Intro skip: Windows reports, some working and some not; the author tested Linux, not the Deck.
- **Untried**: only the Deck itself. Each step says how to take the mod out again.
- **Blocked**: none.

### 00-setup-loader
- **Question**: does me3 start this game on the Deck, also with the screen mod beside it?
- **Tried**: me3's documents, source and issue list. A Linux player ran this game through me3 as a non-Steam entry, the way the step does it (issue 672, fixed in 0.11.0). Another Linux player's game doesn't start from an external drive (issue 946, 30 December 2026, no answer yet). The screen mod uses `dinput8.dll`. me3 needs no file of that name, and its Linux start code keeps the launch options' settings (`compat_tool.rs` adds variables and clears none). So nothing in the files stands against the pair, but nobody was found running both.
- **Untried**: only the Deck itself. The step has a check for the picture and a way back.
- **Blocked**: none.

### 00-setup-post-processing and 00-setup-drop-rate
- **Question**: are the folders inside the first download as the step expects, and does the second mod's file work through me3 on the Deck?
- **Tried**: both Nexus pages, the first page of comments of each, and the file previews, which answered "Content could not be loaded at this time". Post-Processing: the author says to install it with ModEngine 2 or 3. Max Drop Rate is one file, `Data0.bdt`. me3 logs from this game on Windows show it reading a `Data0.bdt` from a mod folder (issue 740). Two players asked how to use this mod with a loader and got no tested answer.
- **Untried**: opening the downloads, which the steps do. Nothing was downloaded for this check.
- **Blocked**: Nexus refuses the fetch tool. It was read in the browser without a login.

### 00-setup-online
- **Question**: does an achievement earned while Steam itself is offline arrive later?
- **Tried**: three threads on this game (2016, 2017, 2018), one Deck thread (2022 to 2024), two searches. Players contradict each other. One finished the game twice without internet and got nothing. Others got missing ones later, or only after starting New Game Plus. On the Deck, some games deliver later and some never. No statement by Valve or the developer was found.
- **Untried**: only the Deck itself. The step's way, Steam online whenever one is due, avoids the question.
- **Blocked**: none.

### Build katana-frost-scythe, play block "mid"
- **Question**: can a weapon be buffed with a spell while its own requirement is not met in one hand?
- **Tried**: two searches, the wiki pages found through them, two Steam threads. They cover the caster's needs, the staff and the infusion, never the weapon's own requirement.
- **Untried**: only the running game. The Uchigatana or resin does the job if it fails.
- **Blocked**: none.

## Resolved

### Settled in this pass, 2026-12-31
- **Purging Stone and the statue**: they undo hollowing and curse, never the Dark Sigils. Scripts: the statue gives the same effect (3093) as the stone, and neither touches the sigil item (490). Only the Fire Keeper's cure takes sigils and sets the flag that sends Yuria away (74000124). The stone's own text says "cures hollowing"; Fextralife agrees. Steps 06, 08, 21, 30, 32, 58 and 67 and four handbook topics changed.
- **Orbeck's patience**: he complains after three bosses without a scroll and leaves after the sixth. Scripts: event 9120 counts bosses beaten after he is recruited, first to 3, then on to 6. Guides that say four don't match these files.
- **Yoel's fifth gift**: 15 hollowing. The talk script asks for 0, 2, 6 and 12 for the first four. The fifth has no number there: the choice opens when the character counts as hollow, which guides put at 15 (one wiki page says 16). The number itself rests on those guides.
- **Second covenant reward**: 30 in all, the first ten included. Fextralife, page Warrior of Sunlight, says so outright. The other covenants use the same 10 and 30, so the same is assumed for them.
- **00-setup-controls**: the Xbox button list matches. Gamepressure, page Xbox ONE Controls, button pictures read one by one.
- **Improved Post-Processing and Max Drop Rate**: no clash. The first changes picture settings (its author calls it a drawparam mod and lists the values), the second is the single file `Data0.bdt`. Nexus pages 2160 and 2126.
- **Hodrick's shackle**: the invader at the settlement's bridge gives it when he dies. Scripts: event 13105173 waits for his death (3100190) and gives lot 4530.
- **Build crimson-dancer, crimson-dancer-sword**: two swordsmen with the sword stand close to the bonfire: straight ahead, let the bone ball pass, right towards where it came from, then quickly left. Fextralife, page Carthus Curved Sword; fits the map positions.
- **Build greatshield-guardian, Stone Flesh**: 40% less physical damage and 60% more from lightning, for about 20 seconds, at a slow walk. Effect table (130201500: 0.6, 1.6, 20 s), matched to the skill by its number and its values; Fextralife, page Stone Flesh (23 s, 16 focus).

### Left as they are, no step depends on them
- **Fire Whip**: whether it counts stays unknown. The route buys it.
- **Infusions spread over playthroughs**: one player's report. The route does all of them in the first.
