# To confirm while playing — Secret Agent Clank

One list, keyed by the step that carries each `verify` (and the handbook sections that say "To be confirmed while playing"). Research IDs from Stage 2 (`stages.md` §F, `missables.md` M-numbers) are kept in brackets. Sources checked for every item unless noted: D01 (disc data), S001, S003, S004, S005, Q01, W01, W02, R-A01 comments. No source was blocked. Tidied in the Stage 5 review (2026-12-24), then again after the confirm pass (2026-12-24: D01 code pass `confirm-code.md`, W03 PPSSPP/Flathub source files and the web pass `confirm-web.md`, G/SP Ratchet Galaxy): **19 step `verify` flags**, all listed below, plus the handbook lines that say "To be confirmed while playing".

## Open

### Device and setup

#### 00-setup-picture — speed and bloom at 1x
- **Question**: No one has reported this game on a Steam Deck or on Linux (an EmuDeck sheet row was seen only in a search summary). Whether it holds full speed at 1x with Vulkan, including the Rionosis gondola ride (an old desktop report had 85 to 95% speed there), and how the bloom glow looks at 1x on the Deck (PPSSPP issue 19370, still open) were not checked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`, `device-compat.md`; `confirm-web.md` §3 (issue 19370 still open, PR 23201 unmerged, milestone 2.1).

#### 00-setup-controls — camera on the right stick
- **Question**: Which way the camera turns from the right stick, what the in-game Camera Left/Right setting changes with this mapping, and what the game's Strafe Controls option does to the L and R buttons. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

#### 00-setup-steam-shortcut — launch options
- **Question**: Only the exact launch-option string is left: Steam's own Flatpak arguments plus `--fullscreen` and the quoted image path were not tried on a Deck. The Flatpak's read access to the SD card (`--filesystem=host:ro`) and the command-line flags are settled from source; Flatseal is the fallback. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`; W03 (Flathub manifest, PPSSPP v2.0.2 `Core/CmdLine.cpp`, `confirm-web.md` §2).

#### 00-setup-saves — when auto-save fires
- **Question**: When the game auto-saves (mission end, checkpoints, cutscenes). The number of files is settled (five). To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`; S005 L243-248; D01 code (`confirm-code.md` §4: the save-icon routine and memcard thread found, the caller that requests an auto-save not found); web searches (`confirm-web.md` §4, nothing).

#### 00-setup-app-switching — sleep and wake with PPSSPP
- **Question**: R4 switching was checked on the Deck with another game, not with PPSSPP; whether sleep and wake work with PPSSPP running and the guide up is unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

#### 00-setup-latency — rhythm and takedown timing
- **Question**: Only the timing feel is left: whether the takedown prompts and the Gem Wing presses land on time at default settings. Setting names are settled from PPSSPP 2.0.2's source. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`; W03 (`confirm-web.md` §1); PPSSPP forum thread (`confirm-web.md` §3).

### Story

#### 01-boltaire-titanium-bolts — first Boltaire bolt (F10)
- **Question**: S001 puts bolt 1 on a high path to the left just before the first stealth hall, reached by jump-gliding from the guards' platform; W01 puts it on a hidden balcony above red grating on the dirt slope just before the museum. Both need a glide and probably mean the same ledge. Whether you can walk back to the slope in the same mission is unstated. To be confirmed while playing
- **Tried**: S001 L546-549, W01 W40, S005 L712-713. Placements are in compressed level files that were not decoded.

#### 01-boltaire-pyrrhic-victory — skill points on a Case Files replay (M-replay)
- **Question**: Every source replays levels for skill points (S003 K451-453 replays the lab with the Blowtorch), so replays are taken to count like the first run and to keep gear found later. No source says so directly for each kind of level. Applies to every replay step in the route; handbook `02-basics#case-files-and-replays` and `16-skill-points-cheats#run-long-conditions-and-replays` say the same. To be confirmed while playing
- **Tried**: S003, S004 C296-297, S005 L2265-2267, W02 L104, missables.md evidence table.

#### 12-venantonio-lab-spawner and 31-cm-venantonio-spawner — which room holds the endless spawner
- **Question**: S005 says one Blowtorch room in the Venantonio lab spawns robots without end (with Cufflink Bomb / Wrist Mortar packs dropped as needed) as long as its conveyor stands, but not which room. Both steps take it to be the left Blowtorch room, where W01 puts a trash-drone spawner; 12 falls back to the next room. The farm steps 33-cm-farm-1-measure and 41-final-levels-health point back to 31's room. Code support (2026-12-24): the lab's conveyor spawner has no total-spawn setting, only a limit on enemies alive at once (`confirm-code.md` §8.6). To be confirmed while playing
- **Tried**: S005 L331-335, S001 L316-327, W01 W60, S003; G (Ratchet Galaxy guide: a drone generator holding a titanium bolt through the first door on the left in the Blowtorch room; "endless" not stated, so weak support for the left-room reading).

#### 16-vaultbreakers-helmets — which input picks up the head
- **Question**: The method is settled (destroy a Static Midge, pick up its dropped head; G with S003). Left: which input makes a Gadgebot pick the head up (walk over it, bite or the action button). To be confirmed while playing
- **Tried**: S003 #S13, S001 L360-388 and L522-536, S005 C.1, game text 4149 and 4614; G (Fort Sprocket Gadgebot section).

#### 16-vaultbreakers-go-long and 23-underwater-bunker-mission-possible — undescribed Gadgebot challenges (F11)
- **Question**: Neither challenge is described by any source. Names and prizes come from the game data (Go Long 9,000, Mission: Possible 12,000). Go Long's briefing (text 4615) says a pillar must be lifted after finding the power station to charge it; Mission: Possible's (text 4617-4619) only hints at all three bots working together. The game's code holds no objective or timer in the Gadgebot records; Go Long's level has bot levers and a generator that unlocks something for a limited time, and the Underwater Base level has a pillar raised by a wheel or switch that can drop when left (reading it as Mission: Possible is inference). Layout, exact objective and any time limit are in the compressed level files. Handbook `11-gadgebots#the-eight-challenges` says the same. To be confirmed while playing
- **Tried**: S001 L493-536, S003, S005 C.1 (L1889-1925), W02, RA comments. StrategyWiki has no walkthrough (S002). D01 code (`confirm-code.md` §6). Fan-wiki search summaries only (`confirm-web.md` §4, low: levers, a swinging bridge, a holographic bridge and swings for Go Long; batteries charged in a triangle for Mission: Possible); Fandom blocks fetches. G and SP don't cover them.

#### 18-spaceship-graveyard-revenant — which area is the salvage yard
- **Question**: No source names the salvage yard. The step takes it to be the last area of the level, whose hangar door opens once every enemy is dead. To be confirmed while playing
- **Tried**: S001 L397-415, S003 K616-622, S004 C252-271, W01, RA#136 text; G (the level ends in a last enemy arena after which a large door opens) and SP (every enemy in the salvage yard before the final door opens, unseen). Both fit the step's reading; neither names the area.

#### 20-prison-breakout-iron-man, -triple-threat, -battle-royale — challenge rules
- **Question**: No source describes these three challenges beyond their in-game blurbs (names and prizes are game data; the arena records hold only XP and bolt pools, no rules). The steps send the player to read the goal on the challenge screen. To be confirmed while playing
- **Tried**: S001 L431-433, S003, S005 L1085-1110 and L1877-1882, text bank 1057-1066, RA comments; D01 code (`confirm-code.md` §6); fan-wiki and trophy-guide search summaries (`confirm-web.md` §4, low: Iron Man 4 rounds, Triple Threat 5 rounds with escapees, wording ambiguous, not used). PSNProfiles guide blocked (403).

#### 26-finale-klunk — Klunk's attacks and takedown prompts
- **Question**: Settled and now in the step: taunts at 90/75/60/50/40/25% health, a one-off cutscene at 50%, robots used to attack and shield, Klunk's own takedowns end Turn The Tables. Left: his attack patterns, when takedown prompts appear and when he changes suit. To be confirmed while playing
- **Tried**: S001 L481-489, S003 K823-835, S005 L2288-2290, text bank 4167-4168 and 7393-7394, RA comments; D01 code (`confirm-code.md` §7: health thresholds and clip 10C found, state tables not read); G; SP; forum and Q&A search summaries (`confirm-web.md` §4, low; Neoseeker blocked).

#### Handbook 19-final-boss#never-quit-mid-fight — final boss softlock (M3)
- **Question**: One RA player says closing the emulator during All The Marbles left the save unable to refight Klunk. Cause unknown. The guide says never close PPSSPP, reset or quit mid-fight, and keeps the file-2 backup. To be confirmed while playing
- **Tried**: R-A01 comments (one report), S001 L481-489, S005 D.4 (restart refills ammo); no code traced.

### Challenge Mode

#### 40-cm-titan-levels-grind — XP kept across Restart Challenge
- **Question**: Settled: a won challenge pays 25% of its XP and drop bolts; Challenge Mode clears every arena, Gadgebot and vehicle win. Left: whether XP earned before **Restart Challenge** is kept (XP is added at each kill and no rollback was seen, but the restart path was not traced). Handbook `10-prison-arenas#replays-and-weapon-xp` says the same. To be confirmed while playing
- **Tried**: R-A01 L2574-2578, S005 B (arena levelling), D01 code (`confirm-code.md` §3, §8). Farm rework 2026-12-24: the step now opens with a restart test, and the restart loop moved to Battle Royale (41-final-levels-titans), whose step 7 gives the fallback (won challenges at a quarter, about four times as long).

### Planning budgets measured while playing (not `verify`)

Times and rates are budgets (AGENTS.md rule 4), so these carry no flag; the steps named re-budget from the player's own numbers.

- **Farm rate (33-cm-farm-1-measure)**: 900,000 bolts an hour assumed for a rich Clank replay at x12 (rates.md §5: 30,000 × 2 × 7.5 per 30 minutes). The levels' real bolt totals and the drone spawner's per-drone value sit in the compressed level files and were not read. Re-budget: minutes per session = 1,350,000 × 60 ÷ rate.
- **Ratchet's restart rate (41-final-levels-titans)**: 4,500 XP per 7-minute Battle Royale run assumed (pool 5,000 from code). 135,100 XP needed after the 19 wins.
- **Clank 85 (41-final-levels-health)**: full-rate sources estimated at about 375,000 of 469,200; the rest (about 95,000) at a quarter rate, value unknown. The step re-budgets from a 10-minute reading.

## Resolved

- **Starting Challenge Mode and the save file (missables M4)**: Replay overwrites the active save immediately. Save by hand to file 2 first. Source: S005 L243-248.
- **Dallas Chalice timing and keycards (missables M1)**: not time-limited; keycards in Asyanica, Vaultbreakers and Saint Qwark; Chalice in the Challenge Mode Treehouse. Sources: S005 L961-1071, Q01 L22-34.
- **Blowtorch and Umbrella Proto price**: 50,000 each (the V4-row price). Sources: S005 L539, L604; D§4.
- **Multiplier reset on damage**: resets to ×1 on any damage. Source: S005 L269-273, L1102-1105.
- **Case Files in Challenge Mode**: cleared at the replay start. Source: S005 L2216-2218.
- **Therm-Optic Shades spot**: drop box on Boltaire's slope before the first stealth section. Source: S005 L833-835.
- **Casino guard tally (09-casino-consoles)**: not a `verify`. The 16 after the console room is worked out from S003's total of 20 and the guards it names; the step now says so and falls back to checking for the message (Stage 5 review).
- **Lucky Sevens (11-high-stakes-poker, F1, M5)**: exactly 77,700, tested once about 4 s into the end-of-segment state; each hit adds 100 × min(streak/4 + 1, 20); a miss resets the multiplier and keeps the score. The plan now steers the last 1,000 at ×1; verify removed. Source: D01 L15 0xC9344, 0x118C74, 0x118DA0 (`confirm-code.md` §1).
- **Towel and Cowboy skins before the credits (25-story-cleanup-skins)**: Towel after winning the first Showers challenge; Clank Cowboy after clip 05D (High Stakes Room); Qwark Cowboy after clip 09E (Qwark Dam chapter). All buyable before the credits (Cowboys medium-high: which story moment each clip is was not seen). A short fallback stays for a skipped clip (untested whether a skip records it). The "beaten or replay" test needs replay count ≥ 1, so Robo-Ratchet, Klunk, RYNO, Hot Foot 2.1, the multiplier and the code counter are Challenge Mode only, never on the Warp file (CM-3 corrected). Source: D01 (`confirm-code.md` §2, data.md §13).
- **Bolt and XP economy (farm rework, 33 and 37-41)**: multiplier applies only to Clank-level enemy drops and scenery (×2 in CM); full enemy bolts on a level's first three visits per run, full XP on two; arena kill pool and every repeat prize unmultiplied; arena prizes ×0.25 then ×0.0625 on repeats, Gadgebot ×0.25, vehicle ×0.25 then 0; Titans earn ×1 kill XP in CM, the RYNO ×16/×9/×4; Bolt Grabber is range only. Source: D01 (`confirm-code.md` §8).
- **Arena XP rule (40-cm-titan-levels-grind, partly)**: ×0.25 of the XP and 1,000 drop-bolt pools once a challenge is won (not 20%); Challenge Mode clears every arena, Gadgebot and vehicle win. Arena record numbers are story XP pool / CM XP pool / drop-bolt pool, not time limits. Restart retention stays open above. Source: D01 L21 0x28D0C–0x28E2C, L32 0x19C48 (`confirm-code.md` §3, §6).
- **Number of save files (00-setup-saves, partly)**: five (DATA0–DATA4). Source: D01 BOOT 0xF004 (`confirm-code.md` §4).
- **PPSSPP hotkey and setting names (00-setup-lockdown, 00-setup-latency names)**: exact v2.0.2 labels and default pad bindings (Analog speed on the right trigger, Pause on Select and the left trigger) read from source; the lead rewrote the lockdown step and removed its verify. Source: W03 (`confirm-web.md` §1).
- **Static Midge helmet method (16-vaultbreakers-helmets, partly)**: destroy a Static Midge and take its head. Source: G with S003 #S13. Input left open above.
- **Treehouse concept art (M2; handbook 18 and 16, step 36)**: nothing in the Treehouse module writes skill point vars, and the skill point list reads only the earned bits (plus an unwritten debug byte). The RA player's report was probably RA-side. The guide keeps the safe order (concept art after all 65) as a precaution, reworded from "bug". Caveat: the RA report itself was not reproduced. Source: D01 L31 scan, L01 0x8ECB4 (`confirm-code.md` §5).
