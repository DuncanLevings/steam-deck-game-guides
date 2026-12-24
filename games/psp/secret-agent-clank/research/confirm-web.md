# Web findings for the open to-confirm items (2026-12-24)

Research input only. "(summary)" = seen only in a search-result summary, page not read. Nothing here was tested on a Deck.

## 1. PPSSPP names (tag v2.0.2, the latest release, 2026-12-22)

Sources are files at `https://github.com/hrydgard/ppsspp/blob/v2.0.2/`: `Core/KeyMap.cpp`, `Core/KeyMapDefaults.cpp`, `Core/Config.cpp`, `assets/lang/en_US.ini`, `UI/ControlMappingScreen.cpp`, `UI/Settings/*.cpp`, `UI/PauseScreen.cpp`. Confidence: high (read from source).

**Controls > Control mapping**, group "Emulator controls", English labels:
- `Save state`, `Load state`, `Previous Slot`, `Next slot`
- `Rewind`
- `Fast-forward`, `Speed toggle`, `Alt speed 1`, `Alt speed 2`, `Analog speed`
- `Pause`, `Pause (no menu)`, `Frame advance`, `Reset`
- Also on the screen: `Clear all`, `Restore defaults`; `RapidFire` ("Rapid-fire") is under "Control modifiers".

**Default gamepad bindings that matter** (`defaultPadMap`, the non-Windows, non-mobile pad default):
- Right trigger = `Analog speed`. It must be cleared in the lockdown.
- Left trigger = `Pause`; the Select-type pad button code (`NKCODE_BUTTON_SELECT`) = `Pause`.
- Right stick = the PSP "right analog" axes (must be rebound to L/R).
- Keyboard extras: Esc = Pause, Tab = Fast-forward. The keyboard default set also has grave = Speed toggle and Delete = Rewind.
- No save or load state is bound in the pad default.
- How Steam Input presents the Deck's triggers to PPSSPP was not checked (medium on what the player sees).

**Settings**
| Where | Label | Values / default |
|---|---|---|
| System tab (general page) | `Rewind Snapshot Interval` (shown with "(mem hog)") | 0-60 seconds, 0 = `Off`, default Off |
| System > "Save states" | `Auto load savestate` | Off (default), Oldest Save, Newest Save, Slot 1-5 |
| System > "Save states" | `Savestate slot backups` | on by default on desktop/Linux |
| System > "Save states" | `Savestate slot count` | 1-30, default 5 |
| System > "Emulation" | `Low-latency CPU timing` (formerly "Force real clock sync") | default off; greyed out with auto frameskip |
| Graphics | `Low latency display` | default off; shown only if the driver offers Mailbox; enabled only with `VSync` on where Immediate mode exists |
| Graphics > "Latency" | `Buffer graphics commands` | `No buffer` / `Up to 1` / `Up to 2` (default Up to 2); changing it needs a restart |
| Graphics | `Lower resolution for effects` | Off (default) / Safe / Balanced / Aggressive |

- The labels "General" and "System" are separate tab definitions in `UI/GameSettingsScreen.cpp`: `Rewind Snapshot Interval` is built in `GeneralPage.cpp` (tab "General"), and the save state and Low-latency CPU settings in `SystemPage.cpp` (tab "System"). Treat the first row of the table as **General tab**.
- Reset: the pause screen's three-dot menu has `Reset`, with a confirmation; `Exit to menu` is the separate exit button.
- There is no dedicated "input latency" setting in these pages.

## 2. Flatpak on the Deck

- The Flathub manifest grants `--filesystem=host:ro` and `--device=all`. Current release tag in the manifest: v2.0.2. https://github.com/flathub/org.ppsspp.PPSSPP/blob/master/org.ppsspp.PPSSPP.yml (high)
- `host` shares `/home`, `/media`, `/opt`, `/run/media` and `/srv` where they exist, so an image on the SD card (`/run/media/...`) should be readable with no extra permission; read-only is enough for a disc image. https://man.archlinux.org/man/flatpak-metadata.5.en.raw (high for the documented behaviour, medium on the Deck)
- Fallback if the card is not visible: Flatseal, or `flatpak override --user --filesystem=/run/media org.ppsspp.PPSSPP`. https://pimylifeup.com/steam-deck-flatseal/ (summary) (medium)
- PPSSPP takes one positional file path as the game to boot; `--fullscreen`, `--pause-menu-exit` (leave the app when the game ends) and `--escape-exit` are real flags. `Core/CmdLine.cpp` at v2.0.2 (high)
- Non-Steam shortcut: install from Discover, then Add a Non-Steam Game. https://gamingpcguru.com/ppsspp-steam-deck-setup-guide/ (summary). No source read gave the exact launch-option string. The safe route is to keep the arguments Steam fills in for the Flatpak and add the quoted image path after `org.ppsspp.PPSSPP`; check on device (low to medium).

## 3. Deck / Linux reports and issues

- No detailed Steam Deck or Linux speed report for this game was found. A search summary mentions a Scribd copy of an EmuDeck compatibility sheet listing it as running well on Deck: single undated user row, not read. https://www.scribd.com/document/873687511/Emudeck-Emulation-Compatibility-Database-Database (summary) (low)
- PPSSPP forum thread: 85-95% speed in the gondola sections on a GT 620 desktop (2015); 1x PSP suggested for weak hardware. A 2014 LMDE (Linux) user reported log spam and a forced kill. Nothing about bloom, autosave or Deck. https://forums.ppsspp.org/showthread.php?tid=3396 (read through a fetch summary) (medium)
- Issue 19370 (bloom above 1x): **still open**, milestone 2.1, so **not fixed in any release**. Its closing PR 23201 (effects detection, names this game's bloom) is **open, unmerged**, milestone 2.1. Latest release is 2.0.2. A 2026-11-25 comment says the software renderer is fixed. An earlier comment says bloom looks right at 1x. https://github.com/hrydgard/ppsspp/issues/19370 , https://github.com/hrydgard/ppsspp/pull/23201 (high)
- Issue 21079 (particles): closed 2026-01-05, so 2.0.2 includes it. https://github.com/hrydgard/ppsspp/issues/21079 (high)
- GitHub search for the title and `UCUS98697` found nothing new beyond items already in `device-compat.md`.

## 4. Game questions

### Go Long and Mission: Possible
From the fan wiki, search summaries only (Fandom blocks fetches), fragmentary (low):
- Go Long: one bot pulls the first lever to swing a three-way bridge so a second bot reaches another lever; that raises a holographic bridge to the generator by another path; then the team goes back to the start, heads left and uses the swings, with timing, to reach the generator. https://ratchetandclank.fandom.com/wiki/Fort_Sprocket_gadgebot_challenges (summary)
- Mission: Possible: charge batteries with the team in a triangle to reach a room with two buttons (platform down / up); later a room of five batteries charged with a bot on each side; finish with the three bots in a sharp triangle and leave by the exit. https://ratchetandclank.fandom.com/wiki/Underwater_base_gadgebot_challenges (summary)
- Videos found but contents not verified: Fort Sprocket Gadgebot challenges, PS5 playthrough https://www.youtube.com/watch?v=9Y4SLsTr6C0 (title read; no description returned).

### Iron Man, Triple Threat, Mega Challenge: Battle Royale
Fan wiki table via search summary only (low). https://ratchetandclank.fandom.com/wiki/Prison_Breakout!_challenges (summary)
- Iron Man: 4 rounds; prizes 13,000 / 3,250. No rule given.
- Triple Threat: 5 rounds, stop escapees (the summary says eight must be prevented from escaping); 15,000 / 3,750.
- Battle Royale: standard rounds with the same stop-the-escapees goal; unlocks after the other challenges of that set, including Iron Man and Triple Threat. A trophy guide summary agrees on the unlock: https://psnprofiles.com/guide/20517-secret-agent-clank-trophy-guide (summary; page 403).
- The summary wording on escapees is ambiguous; do not state it as a fail condition.

### Klunk
- Forum and Q&A summaries (low to medium): several phases; about four successful takedowns needed while avoiding his counter prompts; health orbs refill each phase; the Nefarious suit has an expanding bubble to run from; Robo-Ratchet has a wide-area attack (stay at the arena edge) and an acid attack. Favoured weapons: Cufflink Bombs, PDA for ammo, Tie-a-Rang. https://www.neoseeker.com/forums/39321/t1199501-klunk-final-boss-battle/ (summary; page 403), https://gamefaqs.gamespot.com/psp/943337-secret-agent-clank/answers/42010-how-do-i-beat-klunk-on-challenge-mode (summary), https://secretagentc.fandom.com/wiki/Klunk (summary)
- Sources disagree on whether to hit Robo-Ratchet; the skill point A Pretty Good Likeness is to win without damaging it.
- Ratchet Galaxy skill points (read): Turn the Tables = at least 4 successful takedowns and never be taken down. https://ratchet-galaxy.com/en/games/psp/secret-agent-clank/solutions/skill-points (medium-high)
- A Ratchet Galaxy forum tip (2009): take your time, ammo and health reappear. https://ratchet-galaxy.com/en/forum/393-sac-topic-d-aide/3 (low-medium)

### Venantonio endless spawner
Nothing found. The Ratchet Galaxy guide thread only places a drone generator, holding a titanium bolt, through the first door on the left: https://ratchet-galaxy.com/en/forum/1775-guide-complet-de-secret-agent-clank (low). That fits the "left Blowtorch room" assumption only weakly; it does not say the spawner is endless or which tool the door needs.

### Salvage yard (Revenant)
- Ratchet Galaxy words the skill point as: destroy every enemy in the salvage yard before the final door opens, unseen (same skill-points page). "Before the final door opens" is consistent with the step's reading that it is the last area with the enemy-locked hangar door (medium).
- A fan wiki summary mentions a salvage yard of several ships near the space kudzu. https://ratchetandclank.fandom.com/wiki/Magician and related pages (summary; exact page uncertain) (low)

### Static Midge helmet
No method found. Only the goal is confirmed: El Dia de los Muertos = a Static Midge helmet on all three Gadgebots at once, Fort Sprocket. Ratchet Galaxy skill points page (read). The same site's guide thread mentions taking a disabled robot's head in Fort Pignon to pass security, without saying how.

### Lucky Sevens
- Ratchet Galaxy (read): complete the timing segment with 77,700 points; it does not say "exactly". Skill-points page above.
- TV Tropes (summary; page 403) says exactly 77,700. https://tvtropes.org/pmwiki/pmwiki.php/YMMV/SecretAgentClank
- Confidence that exactness is intended: medium (with RA#118 and the S003 warning already on file). Behaviour above 77,700 still unknown.

### PSP save slots and autosave
Nothing found on slot count or autosave points. Tried web searches, the PPSSPP thread, GameFAQs save listings (summary), apollo-saves, and a manual search (no manual for this game). The decoded disc text remains the only evidence.

## Blocked (not worked around)
HTTP 403: neoseeker.com forum page, psnprofiles.com guide, gamerevolution.com FAQ, cheatcc.com, tvtropes.org YMMV. `reddit.com` and `ign.com` are refused by the search tool. Fandom, GameFAQs, RetroAchievements, StrategyWiki and Supercheats were not fetched. `ratchet-galaxy.com` (French site with English pages) reads normally and is worth adding to the source registry.

## Ratchet Galaxy pass (lead, 2026-12-24)

Source G: BlueLombaX, "Guide complet de Secret Agent Clank" (French forum guide, 5–21 Aug 2010), https://ratchet-galaxy.com/en/forum/1775-guide-complet-de-secret-agent-clank. SP: https://ratchet-galaxy.com/en/games/psp/secret-agent-clank/solutions/skill-points.
- Static Midge helmet: in the Fort Sprocket Gadgebot section, destroy a static robot and pick up its head so the security system lets you through; take another if yours is lost (G). With S003 (helmets drop on attacks or handle use and stay where they fall), this settles the method: destroy a Static Midge, walk a Gadgebot onto the dropped head. Confidence medium-high.
- Venantonio lab: a drone generator through the first door on the left in the Blowtorch room holds a titanium bolt (G); "endless" is not stated. Supports the left-room assumption, still unconfirmed.
- Spaceship Graveyard: the level ends with a last enemy arena after which a large door opens (G); consistent with the step's salvage-yard reading.
- Not covered by G/SP: Go Long, Mission: Possible, Breakout challenges 3–5, Klunk attack phases, Lucky Sevens exactness, save files, skin timing, concept art.
