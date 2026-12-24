# Mods: Ocarina ReFramed (single-screen edition)

Stage 2, 2026-12-24. Original summary; sources in `source-manifest.md` (S100-S199). Claims describe version 2.5.1 unless said. Nothing is verified on a Deck.

## Version and builds

- **MOD-001** Current release: **2.5.1** (2026-10-29), in Single Screen and Dual Screen editions, each as an emulator mod, an xdelta ROM patch, or an experimental Luma3DS package. Use **Single Screen > Mods**: `Ocarina-ReFramed-2.5.1-Single-Screen-Mods.zip`, 2,890,001 bytes, SHA-256 `405bb33d3c4c45edfc6f99a6a34cfe38a40b9b92a622f29175a3e32a36c8451c`. (S102, v2.5.1 assets; S101, README)
- **MOD-002** The website still advertises version 1.0 in places. The repository and releases are authoritative. (S100 vs S101, S102)
- **MOD-003** Stated regions: North America **Rev 1**, Europe Rev 1 English, Japan Rev 1, Taiwan, Korea. (S101, README and INSTALL; S100, FAQ)

## The owner's copy and revisions

- **MOD-010** [DATA] The owner's cartridge image is exheader remaster version 0, CRC32 `2ac8aa30`. A user in the mod's tracker lists that CRC as **USA Rev 0** (and `a689a053` as USA Rev 1). The dump's file name also carries no revision tag. So the cart is **Rev 0**, which the current release does not list. (S104, issue 12; `data.md` DATA-002)
- **MOD-011** **The ROM patch will not apply.** It demands the clean input SHA-256 `a12d30e6c2c2e81618ac595ead12d02abe59b0725e1ef788cf74cf02091554cb`; the owner's `.3ds` is `6510135a...`. Never force it. (S101, 2.5.1 checksums)
- **MOD-012** **The mod-folder route should still work** (inference, strong):
  - [DATA] The cart's decompressed `code.bin` has MD5 `20c7ec6288ba0af4feb6db646c6cc6d5` (4,567,040 bytes), exactly the target of the zeldaret decompilation, whose README says either USA revision (v0 or v1) produces a correct repository. That points to identical executables. (S106; S108, README, `data/checksum.md5`)
  - The mod's own implementation notes list USA Rev 0 and Rev 1 as validated configurations. That section predates the single-screen menu, so it doesn't prove 2.5.1 on Rev 0. (S101, `docs/IMPLEMENTATION.md` "Validated configuration")
  - [DATA] The USA Single Screen hook addresses in the linker script fall on coherent instructions in the cart's code (for example the item-assignment constants). A spot check only. (S103, S106)
  - Not checked: whether the two revisions' RomFS differs, and the contents of the release's `exheader.bin`.
- **MOD-013** The owner's `.cia` is title version 16 (v0.1.0), probably the Rev 1 build (inference: it is a later version of the base title). It is encrypted, so it can't be used as it is. If the mod fails on the cart, a decrypted copy of that CIA made on the owner's console is the fallback (owner task).

## Install on Azahar

- **MOD-020** Close the game. In Azahar, right-click the game > Open > **Mods Location** (title folder `load/mods/0004000000033500/`). Copy in the contents of the zip's USA `load` folder: `code.ips`, `exheader.bin`, `romfs`. Back up anything already there. Start normally, never from a save state. (S101, INSTALL "Emulator Mods"; S111, `game_list.cpp`, `ncch_container.cpp`)
- **MOD-021** [DOC] Azahar applies both the `exheader.bin` override and `code.ips` from that folder. (S111, `ncch_container.cpp`)
- **MOD-022** Don't combine it with another `code.ips` mod, the Randomizer, or Henriko Magnifico's bundled `load/mods` (his texture folder alone is compatible). (S101, INSTALL; S105)
- **MOD-023** Conflict: the GameBanana page says to copy a textures folder too and enable Use Custom Textures; the 2.5.1 README says no texture pack is needed. Follow the zip: if it contains `load/textures`, copy it and enable custom textures. (S101, S105)
- **MOD-024** In-app toggle: turning the mod off means moving that title folder out of `load/mods` and returning to the vanilla layout (device-compat DC-031). Saves stay. (S101, INSTALL)

## What it changes

| Change | Detail | Source | Affects |
|---|---|---|---|
| HUD | Hearts, magic, rupees, action prompt, item diamond and D-pad icons on the top screen. L+R+ZR held cycles size 75/100/125%/off | S101, S103 | Layout, readability |
| Items by button | D-pad Left = slot I, Down = slot II, Right = ocarina, Up = Navi/View; Select opens Items | S101, INSTALL "Controls"; S103 `controls.c` | Item use, ocarina, Navi |
| Assigning items | On the Items page: X/Y as normal; D-pad Left/Down assign to I/II | S103 `input_remap.c` | Item use, boots |
| Iron / Hover Boots | They are items already (DC-023). With the mod, all four slots are on physical buttons, so boots can sit on D-pad Left/Down and be toggled without touch | inference from the rows above | Water Temple, Shadow Temple |
| Pause menu | One controller menu: Items, Gear, Map, Save, Options, tabs on L/R | S101, README; S103 | Gear swaps, map, save |
| Ocarina | Notes and song grid drawn on the top screen; playing uses the normal buttons; long songs fixed in 1.0 Rev 2 | S103 `single_screen.c`; S101, 1.0 notes | Songs |
| Map | On the pause menu; ZL hides or shows the minimap (it replays the game's hold-D-pad gesture, so there is a short delay) | S103 `input_remap.c`; S104, issue 17 | Map, compass |
| Visions, file select, name entry, Game Over | Redrawn for one screen; fixes in 2.0.2, 2.5.0, 2.5.1 | S102 | Sheikah Stones, saves menu |
| Free camera | C-stick (right stick); L+R+D-pad sets sensitivity and inversion | S101, S103 | Camera, aiming |
| Options added | HUD size, camera distance and direction, **movement speed, roll speed, roll recovery, manual jump (ZR or X, default Off)** | S101, README; S102, 2.5.0 | Difficulty, routing |

- **MOD-030** **Leave movement speed, roll speed, roll recovery and manual jump at defaults.** They change how Link moves, which the base HUD mod did not. The route should assume vanilla movement. Manual jump on X also moves the X item to ZR. (S101, README, INSTALL) The older implementation note that the patch doesn't alter movement (S101, `IMPLEMENTATION.md`) predates these options.
- **MOD-031** ZL and ZR need New 3DS mode in Azahar (the mod reads them as New 3DS buttons). With EmuDeck's pad profile they are L1 and R1. (S103; S111; S115)

## Touch still needed

- **MOD-040** None is stated for items, ocarina, gear, map or saving: all have button routes. Touch on the lower screen is still translated into the new menus. (S101; S103 `menu_touch` handling in `input_remap.c`)
- **MOD-041** Unchecked: name entry on a new file, Boss Challenge menus, shops and minigames. Keep the screen swap bound (L4) and verify on device.

## Master Quest

- **MOD-050** The project states that both normal and Master Quest are supported. (S100, features and FAQ) No release note reports a Master Quest specific test or bug. Verify the map, mirrored camera direction and HUD on the first Master Quest load.

## Progress and saves

- **MOD-060** Game saves are untouched and separate. The mod's own settings go in sidecar files on the virtual SD card; a new file in a reused slot with the same name may inherit them. (S101, INSTALL)
- **MOD-061** Switching editions or removing the mod keeps saves. Never resume an emulator state across a mod change (states are banned anyway). (S101, INSTALL)

## Known issues

- **MOD-070** Single Screen (issue 17, on 2.0.x, closed without a confirmed Single Screen fix): delay on the minimap toggle, a missing Link preview, a blue ocarina icon as child. (S104)
- **MOD-071** A GameBanana comment reports Select opening the save prompt instead of Items (version unknown). (S105, comments)
- **MOD-072** Open issue 19 (D-pad, ZL/ZR) is about physical 3DS hardware through Luma, not emulators. (S104)
- **MOD-073** Release validation is mostly Azahar on an AYN Odin and local tests; no Steam Deck report was found. Version 2.5.1 fixed a flash after file select. (S101, 2.5.1 notes; S102)

## Owner tasks

1. Download the Single Screen Mods zip (MOD-001) and check the hash. Not downloaded during research.
2. Install it on the unmodified cart image and check: title and file select, D-pad items, ocarina, assigning boots to Left/Down, pause tabs, ZL, save and reload, Sheikah Stone.
3. If it crashes or misbehaves on the cart, report it; try the Rev 1 copy (MOD-013).
