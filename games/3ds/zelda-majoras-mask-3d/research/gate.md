# Research gate — The Legend of Zelda: Majora's Mask 3D (3DS, USA v1.0; as shipped; Project Restoration toggle)

Stage 2, 2026-12-24. **Approved by the owner 2026-12-24** with both recommended options (decisions recorded at the end). Each line is ticked, or open with its reason.

- [x] **Source manifest.** `source-manifest.md` lists S001–S006, S050–S060, S100–S112, S200–S207, S300 and D01–D06, with capture status, reviewed sections, missing material and blocked URLs. Duplicate IDs for the same source are named under Independence (S052 = S001 = S206; S207 is part of S051; S200 = S050).
  - Walkthroughs: S001 (Gamer Guides) and S002 (Link's Hideaway) are two complete, independent 3DS walkthroughs. S003–S006 (IGN, Thonky, Zelda Xtreme, Zelda Dungeon) cross-check; they're mostly N64 text with 3DS notes.
  - Systems: S051 (Prima eGuide, 3DS) and S052 (Gamer Guides) are independent; the Nintendo e-manual (S050) is official.
- [x] **Game data** (`data.md` DATA-001 to DATA-009). The owner's decrypted USA cartridge image was extracted and decoded with the agent's own tools (all private).
  - **Revision:** v1.0 (remaster version 0), exactly the build Project Restoration is made from (`v100`) (DATA-002).
  - Gold Skulltulas 30 + 30, Stray Fairies 15 per temple + the Clock Town fairy: counts match the MM3D randomizer's vanilla table (DATA-004, DATA-005).
  - Chests: 86 item chests + 31 fairy chests; 84 of the randomizer's 98 chest entries match on item, none disagree (the other 14 are grotto and Treasure Chest Shop chests, set at run time).
  - Pieces of Heart placed in scenes: 26 (the rest come from NPCs, minigames and events). Shop prices: 43 records, all equal the price the game's own text states.
  - The game's US message file (S060) was decoded privately: item effects, reward thresholds, notebook events and results. It settled most conflicts. No text is copied.
  - Not decoded (DATA-009): grotto contents, NPC/minigame reward code, notebook data, per-shop stock, fishing data, damage tables.
- [x] **Stages.** `stages.md` (ST-001 to ST-187) covers every area and dungeon in order, with day/time windows, every Piece of Heart, Stray Fairy and token with its requirement, and reference lists (52 pieces + 4 containers, 24 masks, 7 bottles, songs, fishing holes). Conflicts C-01 to C-13 are all **resolved**, most from the game text (3DS Great Fairy swap: Woodfall doubles magic, Snowhead the spin attack; swamp gallery 2,180+; 12 fish per hole; Giant's Wallet Day 1 only; Song of Time doesn't save). Gaps: G-01, G-04, G-05, G-07 resolved; G-02, G-03 narrowed by the data; G-08 open (low priority). The game has no enemy levels.
- [x] **Systems.** `systems.md` (SY-001 to SY-223): three-day cycle (what resets and persists), 3DS saving (owl and quill statues only, permanent; Game Over restarts at the area entrance), Song of Inverted/Double Time, transformation masks, all 24 masks, items, magic, Bombers' Notebook (63 events), bank (200: Adult Wallet; 5,000: Piece of Heart), Stray Fairies and Great Fairies, tokens, minigames and thresholds, fishing (24 fish), Sheikah Stones, Fierce Deity rules. Open: the Grand Swordfish catch method (to-confirm).
- [x] **Unlocks.** No recruits or classes. Every item, mask, song and upgrade has its timing in `stages.md` and `coverage.md`.
- [x] **Coverage.** `../coverage.json`: 356 tracked, 9 excluded (`coverage.md` CV-001 to CV-061). Groups: masks 24, Pieces of Heart 52, Heart Containers 4, Boss Remains 4, songs 12, Stray Fairies 61, Great Fairy gifts 5, Gold Skulltulas 60, inventory 13, equipment and quest items 3, upgrades 7, bottles 7, notebook events 63, fish 24, Tingle maps 6, owl statues 10, Majora defeated 1. No achievements on 3DS. Nothing changes with Project Restoration, so no item needs a mod condition. Token-by-token matching of guide descriptions to decoded positions is a Stage 4 task (counts are certain).
- [x] **Missables** (`missables.md` MI-001 to MI-043). Nothing tracked is permanently missable; the risks are cycle deadlines (deliver Stray Fairies before a reset; Oceanside Spider House on Day 1 for the Giant's Wallet; Gilded Sword chain, Anju and Kafei in one cycle; old lady and Kafei chain in separate cycles). Losses outside the reset: Takkuri thefts (buy back before resetting) and the **v1.0 Honey & Darling sword bug** (MI-040; the owner's card has it and Restoration keeps it: save at a statue first, soft-reset if the sword stops working). The game saves after the credits and keeps everything.
- [x] **Rates** (`rates.md` RT-001 to RT-026). Fastest sourced money: the Takkuri at 200 rupees a kill (an intended enemy drop), about 25–40 minutes to bank 5,000. Every other grind (minigame retries, fishing, notebook events) has a labelled budget.
- [x] **Post-game** (`endgame.md` EG-001 to EG-027). Strongest state: 20 hearts (3 + 4 containers + 13 from pieces; 4 pieces are on the moon), Gilded Sword, Mirror Shield, Great Fairy's Sword, double magic, max quiver, bomb bag and wallet, all masks including Fierce Deity, all songs.
- [x] **Difficulty** (`difficulty.md` DF-001 to DF-027). As shipped: no difficulty lever. The 3DS boss redesigns are recorded; the Majora fight's 3DS changes are unsourced (to confirm while playing). The enemy damage table is single-source (Prima).
- [x] **Mods** (`mods.md` MOD-001 to MOD-081). Project Restoration 1.5.9 (2022-01, latest), base patch `v100` on the owner's v1.0 image; **don't install the 1.1 update** (MOD-005).
  - Changes: magic-free fast Zora swim, D-pad transforms and ocarina, buttons for items and menus, Inverted Song of Time at 1/3 speed (vanilla 3DS 1/2), optional save after the Song of Time, all four bosses changed, faster Captain Keeta.
  - It re-adds Infinite Sword Glitch, Mask Storage and Ocarina Dive. These are glitches: the route never uses them.
  - **Open risk (MOD-020):** user reports of Restoration crashing on Azahar, no cause or fix found. **Gate decision 2.**
  - **HD HUD build** (same author, hearts and D-pad on the top screen) is optional (MOD-060). **Gate decision 1.**
  - Other one-screen mods don't fit USA v1.0 on stock Azahar (MOD-080, MOD-081).
- [x] **Exploit policy.** Every routed grind is an intended system (Takkuri drops, bank, minigames, shops). Restoration's restored glitches are excluded. The lottery needs no save reloads: a losing ticket records that day's winning numbers in the notebook, and the N64 code draws them once per file, so they're bought in a later cycle (CV-041).
- [x] **Device** (`device-compat.md` DC-001 to DC-074, all `verified: false`).
  - Recommended runtime: **Azahar 2127.1.1** AppImage (as for OoT3D). It runs the decrypted `.3ds` unzipped; no keys.
  - Layout: Large Screen proportion 2 plus swap in both modes, because hearts are on the lower screen with the base patch. Single Screen only makes sense with the HD HUD build.
  - Save lockdown: clear Azahar's save/load state, speed, frame-advance and layout hotkeys and drop EmuDeck's Select+L1/R1 template. L4 swaps screens, L5 long press restarts, R4 brings up the guide. A boot-time erase-all combo is assumed to be A+B+X+Y (manual picture didn't extract; on-device check 10).
  - The owner's on-device checks are listed in DC "On-device checks"; check 2 is the Restoration crash test.
- [x] **Relay requests.** None needed: Zelda Dungeon read in the built-in browser, and the game text replaced the blocked wikis. No paste files.
- [x] **To confirm** (`to-confirm.md`): Grand Swordfish method and Fierce Deity in the fishing holes; whether the 3DS keeps the per-file lottery numbers; Honey & Darling bug trigger; Pirates' Fortress barrel fairy.
- [x] **Source registry** updated (`docs/research/source-registry.md`, Zelda section: MM3D walkthroughs, game data and Restoration, blocked list).

## Owner decisions

1. **Base Restoration or the HD HUD build.**
   - **Recommended:** the base patch, with Large Screen layout and swap. It's the documented main build and keeps the manual's screen layout.
   - **Option b:** the HD HUD build (hearts and D-pad on the top screen), which allows a top-screen-only layout with swap for menus. More files to install (a layout archive and custom textures).
2. **If Restoration crashes on Azahar** (on-device check 2).
   - **Recommended:** keep the guide as planned (both modes are written anyway) and play vanilla until a fix is found; the toggle off covers every step. Send the Azahar log.
   - **Option b:** try an older Azahar or Citra build for Restoration; the agent would research and pin one.

**Owner, 2026-12-24:** approved as recommended. (1) Base Restoration patch, Large Screen layout with swap. (2) If Restoration crashes on Azahar, play with the toggle off until a fix is found and keep the Azahar log.
