# Mods: Screen Mirroring (Twilight Princess HD)

Stage 2, 2026-12-26. Original summary; sources in `source-notes/manifest-device.md` (S200-S249). Nothing is verified on a Deck. Evidence: **[DOC]** pack files, repository or PR; **[DATA]** the owner's dump, including reading the game code; **[INF]** inference.

## What it is

- **MOD-001** [DOC] A Cemu community graphic pack by n0ted (Ori-Jakob), pack version 7: `src/TwilightPrincessHD/Mods/ScreenMirroring/` (`rules.txt`, `patch_mirror.asm`). Added 2025-09-11. Read at repository commit `496df203`. (S200; S201)
- **MOD-002** [DOC] It ships in the normal community pack download (the release build zips `src/` too; latest seen v991, 2026-11-13) and is listed as **The Legend of Zelda: Twilight Princess HD > Graphics > Screen Mirroring**. (S200; S202)
- **MOD-003** [DOC] Title IDs: EUR `000500001019C800`, **USA `000500001019E500`** (rules.txt also lists `...019E600`). Patch `moduleMatches = 0x1A03E108, 0xA3175EEA`. (S200)
- **MOD-004** [DATA] **The owner's v81 `Zelda.rpx` computes to module checksum `0x1A03E108`** (Cemu's own algorithm), so the pack's patch applies to this exact build. (S203; S204) [INF] Confirm in Cemu's log on first use ("Loaded module ... checksum 0x1a03e108").
- **MOD-005** [DOC] Two presets: **Off/Normal (GameCube)**, value 1 (the pack's default), and **On/Mirrored (Wii)**, value 0. "Off" means mirroring off. (S200)

## What it flips

- **MOD-006** [DOC][DATA] It is **not a picture filter**. It overrides the game's own mirror flag, the one Hero Mode uses: one byte (`0x1012667D`; 1 = GameCube layout, 0 = mirrored) that the game reads in about 150 places. The patch sets its starting value and replaces the write done when a file is loaded (`0x029481AC`, which otherwise computes it from the file's Hero flag). (S200; S203)
- **MOD-007** [DOC] The author states controller input follows the flag correctly, and that the pack works on Normal or Hero files and can be changed while playing. (S201)
- **MOD-008** [INF] So with the pack Off/Normal on a Hero file the player sees what an HD Normal Mode file shows: world, TV picture, GamePad and field/dungeon maps, mini-map, and Link's handedness (left-handed, GameCube). Damage, hearts, drops, items, flags, saves and HUD text are unchanged (the pack writes only the mirror byte; the save keeps its Hero flag). No per-reader check of the 150 sites was made.

## Catches (read before writing the toggle's 00-setup step)

- **MOD-010** [INF] Toggle on = pack ticked with preset **Off/Normal (GameCube)**. Ticked with On/Mirrored it changes nothing on a Hero file. Toggle off = pack **unticked** (the owner's setup). Nothing is stored in the save. Tick before starting the game.
- **MOD-011** [DATA][INF] **The pack does not patch every place that sets the flag.** The new-file path writes "mirrored" directly for a new Hero file (`0x02941064`), and a second routine recomputes it from the Hero flag (`0x02ABC85C`; when it runs was not traced). So with the pack on, a brand-new Hero file should stay mirrored until it is saved and loaded again, and the picture could revert mid-play. The older Disable Mirroring pack patches the new-file path; this one does not. (S203) Untested: for the guide, say "if the world is still mirrored after starting a new file, save, quit and load".
- **MOD-012** [DOC] Do not enable **Mods > Disable Mirroring (Hero Mode)** (EitchKeii, v4) with it: both patch the same load instruction. It forces GameCube layout only and is redundant. (S200; S205)

## Effect on guide directions

Baseline: **Hero Mode as shipped = mirrored = the Wii version's layout** (S206; S207). HD Normal Mode = GameCube layout. So **Wii-version directions match the baseline as written; GameCube and HD Normal Mode directions (including Zelda Central's, S208) must be flipped.**

With `mod:screen-mirroring` on [INF, from MOD-006; spot-check on device]:

| Reverses (needs a note) | Stays the same |
|---|---|
| left / right, relative to Link or the camera ("take the left door") | forward / back, ahead / behind |
| east / west, and compass bearings containing them (NE to NW) | north / south |
| which side of the field, dungeon or mini-map something is on; room descriptions by map position east/west | up / down, floor numbers, heights |
| clockwise / anticlockwise (rotating switches, turning mechanisms, circling an enemy) | counts, order of rooms along a path, names of places, rooms and items |
| stick inputs that answer something in the world (move-the-statue puzzles, sliding blocks, steering) : left and right swap | button inputs (A, B, X, Y, R, ZL), Howling Stone tunes (pitch up/down) |
| screen-side cues about enemies and bosses ("attacks from the right"), side of Link's sword and shield | damage, prices, rupees, timing, Heart Piece and Poe totals |

- **MOD-015** [INF] Puzzle solutions written as a fixed input sequence (the Sacred Grove guardian puzzles, the Snowpeak ice blocks) are the highest-risk notes: swap every left/right push, keep up/down. Give both sequences.
- **MOD-016** [INF] Names that contain a direction (East Wing / West Wing, "Eastern Bridge", "Western Faron") are **game names** or map sides: check each in the decoded text and on the mirrored map before flipping. Unsettled: whether the game's own names and dialogue directions change in Hero Mode. The data agent's text decode can show whether there are alternate mirrored messages.
- **MOD-017** [INF] Route writing rule: prefer landmarks over left/right where both work, so fewer notes are needed.

## Device checks

- **MOD-020** Only if the toggle is used: Cemu log shows the pack applied; a new Hero file (MOD-011); after save/load, Link holds the sword in his left hand and the Ordon map matches the GameCube layout; stick left moves Link left on screen; no revert after a game over, a warp and a title return.

## Other packs

Setup-relevant Cemu packs are listed in device-compat.md (graphic packs table): no 60 fps pack; resolution and cosmetic packs optional; cheats, Remove HUD and Disable Mirroring off. No other mod is chosen.
