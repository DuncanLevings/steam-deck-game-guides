# Research gate — Ratchet & Clank Future: Tools of Destruction (PS3, USA BCUS98127 v02.00, RPCS3)

Status: **passed (owner, 2026-12-24)**. All pastes P01–P06 in and reviewed; owner decisions recorded at the bottom.

- [x] **Core sources in the manifest** (`source-manifest.md`): D01 disc (decrypted with the owner's key), S001 HellViper69 walkthrough v6.0 (read in full), RG01–RG07 Ratchet Galaxy lists, W01–W17 Fandom pages, F01 device research. S002 (second walkthrough), S003 (skill point FAQ) and S004 (weapon FAQ) pasted by the owner and read in full 2026-12-24.
- [x] **data.md:** owner's disc, VERSION 02.00. Decoded from GLOBAL_CACHED and the level archives: 11 designer CSVs (15 weapons × 10 levels, vendor prices and planet unlocks, Omega prices 3–9.5 M and RYNO 50 M, 189 Raritanium nodes = 164,850, 4 armours, 98-row hero table, level XP/bolt/Raritanium pools incl. Challenge Mode, 22 arena rows, space combat), level Lua (21 script-awarded skill points, 32 gold bolts, 13 holo-plans, Smuggler and Leviathan Soul prices), object placements, 17,825 English strings. Validated 4/4 armour, 58/58 weapon names, gold bolt and holo-plan counts. Not decoded: the EBOOT (signed SELF) holds the full skill point table, skin/cheat costs and the Challenge Mode multiplier rules.
- [x] **Stages** (`stages.md`): 20 planets/levels in story order from game data + S001, **cross-checked planet by planet against S002** (2026-12-24, §G): order, missions, bosses, gold bolts, holo-plans, skill points and vendor stock agree. Fixed: arena story fights pay no bolts on the first win (W06 + S002); three general skill point values (S001/S002/S003 against W07); Giant Hunter count; Kortog gold bolt on the first visit; RYNO built on Sargasso.
- [x] **Systems** (`systems.md`): every system with unlock, caps and use; handbook outline.
- [x] **Recruitables / classes:** none.
- [x] **Coverage** (`../coverage.json`, generated; regenerated 2026-12-24 for S001/S002/S003 skill point values and the arena story-fight prizes): 209 items — 60 skill points (750 points; sources agree on 60, the wiki's intro "55" is wrong), 32 gold bolts, 13 holo-plans, 15 weapons at Omega level 10, 15 Raritanium trees, 9 devices, 18 gadgets/items, 4 armours, 8 skins, 14 cheats, 18 arena challenges (4 arena rows unused), 3 progress items. No trophies or RA set exist.
- [x] **Missables** (`missables.md`): nothing in scope permanently missable (final-boss warp back; Challenge Mode replays everything). Time-only deadlines noted (souls don't respawn, RYNO detour before the final boss, save the finished story in its own slot before CM).
- [x] **Builds:** not a build-driven game.
- [x] **Rates** (`rates.md`): no source times a farm; every rate is a labelled planning budget. CM needs 147.5 M bolts (Omega 137.5 M, Trillium 10 M): enemies ~38 M before multiplier, Leviathan Souls 16 M, arena first wins ×100 12.1 M, the rest from arena repeats / Fastoon-return waves. Weapon XP ~1.2 M in CM (4–5 h budget); XP is paid per hit and stops at level 5 until the Omega (S002, S004). Raritanium comes with play.
- [x] **Post-game** (`endgame.md`): one Challenge Mode run to all Omega weapons at 10, Raritanium complete, Trillium, hero level 98 / 999 HP (cap to confirm). No superboss.
- [x] **Difficulty** (`difficulty.md`): no difficulty menu; hidden adaptive difficulty (`difficulty.csv`); max = story then Challenge Mode (intake).
- [x] **Mods:** none (owner, 2026-12-24); patch list kept in `device-compat.md` for the record.
- [x] **Exploit policy:** every farm is an intended system (enemy waves, arena repeats, soul trades); no glitch used. Instagib/infinite-resource patches are cheats, not offered as route content.
- [x] **Device** (`device-compat.md`): RPCS3 after the Oct 2026 freeze fix, official per-title config, encrypted ISO + .dkey loads directly, no game update; native 60 fps, Deck drops expected; lockdown = clear savestate shortcuts, Home Menu and PS mappings, keep `savestates/` empty; Tornado Launcher tilt steering on the Deck is doubtful (to settle in 00-setup). `00-setup` planned there.
- [x] **Paste requests:** P01–P06 pasted and reviewed 2026-12-24 (P04–P06 folded into `device-compat.md`). No relay requests.
- [x] **Source registry:** updated (Ratchet Galaxy, GameRevolution mirror, Fandom readable in the browser, ToD and RPCS3 blocks).

Open factual gaps for play-time confirmation: `to-confirm.md` (7 items after P01–P03 closed T-WXP, T-OMEGA, T-SP and T-GB; none changes what the player does, except the CM save question, which the route handles by saving the story to its own slot).

## Owner decisions

1. **RPCS3 patches:** none (owner, 2026-12-24). No mods in game.json.
2. **EBOOT:** the owner decrypts it with RPCS3 later, when RPCS3 is set up. Until then the EBOOT-only facts rest on the guides, and what stays open is confirmed while playing.
3. **Pastes:** the owner pastes P01–P05 now; the gate waits for them.
