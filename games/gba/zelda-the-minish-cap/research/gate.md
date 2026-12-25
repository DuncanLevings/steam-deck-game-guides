# Research gate — The Minish Cap (GBA, USA)

Stage 2 ended 2026-12-25. Each line is ticked or listed as an open gap with its reason. **Approved by the owner 2026-12-25**: RetroArch on Steam with the mGBA core; open gaps accepted; R01 replaced by an owner paste of the two Reddit threads (source-notes/raw/S220, S221); patch files pending (Reborn: agent download on approval; Definitive Edition: owner download, romhacking.net blocks agents).

- [x] **Core sources in the manifest.** `source-manifest.md` (38 entries): D00 owner's dump, D01 zeldaret/tmc, D02 Minish Cap Randomizer logic; S001 Zelda Dungeon (6 chapters) and S002 Zelda Central (19 chapters) are the two complete walkthroughs, reviewed end to end; S003 Thonky (31 pages, partly reviewed: post-game, missables, lists); S004–S007 spot checks and leads; S050–S057 collectible and system sources; S100–S1xx device; S2xx Reborn and Definitive Edition docs. Missing: the Definitive Edition release threads on Reddit (relay R01).
- [x] **Game data read.** `data.md` DATA-001 to DATA-011: the decomp's `tmc.sha1` equals the owner's dump (USA rev 0), so decomp symbols are file offsets. Decoded and validated: 2,442 room entity lists (3,198 records byte-checked), 533 randomizer locations (396 exact, 72 explained, 65 code-only), 44 Pieces of Heart, 6 Heart Containers, all 100 fusions with rewards, 136 figurines and the draw formula, 11 sword techniques, capacities, shop prices, enemy base health (211/211), drop tables. Not decoded: a complete NPC gift list (the randomizer list stands in), dig and underwater spots, boss health, per-sword damage inputs; contact damage is provisional.
- [x] **Every story segment and map in `stages.md`** (21 segments, ST claims) from S001 and S002, which agree on order. Conflicts C-01 to C-09: all settled except the Palace of Winds room order (contents confirmed from the ROM; order taken from S001 when writing).
- [x] **Every system in `systems.md`** (SY) with unlock point, caps and efficient use; `difficulty.md` (DF), `endgame.md` (EG). Open questions from the batches are settled in `reconcile.md` (R01–R12), all from the decomp.
- [x] **Recruitable characters / classes:** not applicable.
- [x] **Every coverage item has a method and a phase.** `coverage.md` and `../coverage.json`: 364 items — 44 Pieces of Heart, 6 Heart Containers, 100 fusions, 136 figurines, 11 sword techniques, 4 bottles, 9 capacity upgrades, 29 equipment items, 3 Joy Butterflies, 8 Wind Crests, 3 Great Fairies, 9 golden enemies, Tingle Trophy and Carlov Medal. Seven Pieces of Heart are named by map position until the route places them.
- [x] **Every missable has a deadline** (`missables.md` MI). Permanent: the Light Arrows (Gregal; the game allows him until the Wind Tribe tower after all five cloud fusions, the route keeps the walkthroughs' earlier deadline as a margin) and the library, which closes at the Four Sword. The frozen 100-shell chest is not missable (reconcile R10).
- [x] **Build guides:** not applicable.
- [x] **Grinds in `rates.md`** (RT). Figurines: about 500 shells for 1–130 drawn late, plus about 100 for the last six (from the decoded draw formula); 700–900 if drawn in batches. Shell and Rupee supply is mostly covered by fusion chests and the Cucco game. Kinstone grinding and time-at-the-machine figures are labelled budgets.
- [x] **Post-game mapped.** Save after the credits and reload: figurines 131–136 (Carlov Medal, last Piece of Heart), Biggoron's Mirror Shield, 52 phonograph tracks. No superboss or harder mode.
- [x] **Mod changes from the mods' own files.** `mods.md` MOD-001..: Reborn 1.1 (BPS via Admentus's Patcher64+ Tool, built for the Europe ROM, the tool converts the owner's USA dump first); Definitive Edition 1.4 (IPS for the owner's exact USA dump; Normal/Hard/Hero). Both read from author docs only; patch files not yet in hand.
- [x] **Exploit classification.** Excluded as exploits: Cucco reward storage and shell duplication, RNG manipulation. Intended and allowed: fickle-fuser re-rolls by re-entering a room (100/60/50/30% offer chance per fuser, from data), White Picolyte for kinstone drops, Stockwell shell purchases, buying figurines late for better odds.
- [x] **Device research done; `00-setup` planned.** `device-compat.md` (DC): RetroArch on Steam with the mGBA core, as in the other GBA packs; save/load states, rewind and replay unbound and hidden, auto state off; Menu on L3, Reset Content on R3, R4 unbound; soft reset A+B+Select+Start; 8 KB EEPROM save; quit with Close Content. On-device checklist at the end; `verified: false`.
- [x] **Relay requests.** Replaced by owner paste files (owner, 2026-12-25). R01 (Definitive Edition release and feedback threads on Reddit) is open: run `research/relay/R01-definitive-edition.prompt.md`. The author readme already covers the changes; R01 adds version history and player reports.
- [x] **Source registry updated** (Zelda section: walkthroughs, game data keys, patch docs, blocked list).

## Open gaps (owner to accept)

Settled at each phase's research pass in Stage 4, or flagged `verify` with a fallback; none blocks the route skeleton.

| Gap | Why open | Effect |
| --- | --- | --- |
| Palace of Winds room order | Not in the data; S001 and S002 differ | Phase written from S001's order; contents fixed by the ROM |
| Red-Rupee dig spot by Link's house (RT-011) | Single source; dig spots not decoded | Only a Rupee-farming tip; in to-confirm.md |
| Reported glitched figurine blocking the Carlov Medal | One forum report, not found in the decomp | In to-confirm.md; the medal step gets a fallback note if it stays open |
| Dark Hyrule Castle re-entry after the credits | Not settled | Nothing in the 100% list needs it |
| Other library gifts, boss health, per-sword damage | Not decoded (code-driven) | Boss strategies come from walkthroughs; no route change |
| Patch files | Owner to supply | Patch-specific steps stay unwritten until each patch is read |

## Owner decisions needed

1. Approve the runtime: RetroArch on Steam with the mGBA core (same setup as the other GBA packs).
2. Patch files: supply `MinishCapDefinitiveEdition_1.4_IPS.7z` and the Patcher64+ Tool (or the Reborn ROM it builds) in `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\`, or say "later" and the patch variants are written from the author docs and checked when the files arrive.
3. Run relay R01, or accept the gap.
4. Accept the open gaps above.
