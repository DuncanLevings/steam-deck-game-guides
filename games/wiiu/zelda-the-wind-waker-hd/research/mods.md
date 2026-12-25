# Mods: Minimap HD (The Wind Waker HD)

Stage 2, 2026-12-24. Original summary; sources in `source-notes/manifest-device.md` (S100-S149, plus runtime sources S200+). Nothing is verified on a Deck. Evidence: **[DOC]** readme, changelog, release or source; **[REPORT]** user report; **[DATA]** the owner's image; **[INF]** inference.

## Version, builds, compatibility (Cemu pack)

- **MOD-001** [DOC] Chironeyes' Minimap HD is a **Cemu graphic pack**, MIT. Newest **1.4** (2026-11-25); earlier 1.3 (10-26), 1.2.1 (10-13). Release file `WindWakerHD_MinimapHD-1.4.zip` (233,711 bytes). (S100; S102)
- **MOD-002** [DOC] It draws the game's own island, dungeon and treasure-chart art on the TV (and in GamePad view) with a few added frame and icon graphics. It patches PowerPC code in memory; game files and saves are unchanged. (S100; S103)
- **MOD-003** [DOC] Supports **US v0** (`0005000010143500`, module hash `475BD29F`) and EU v0 only; tested on **Cemu 2.6** at 16:9, 21:9, 32:9. (S100; S104) [DATA] The owner's `.wua` holds US `_v0`, so it matches by title and version. [INF] The module hash is not checked here: confirm in Cemu's log or by the pack taking effect.
- **MOD-004** [DOC] Fixed history that matters: 1.2.0 fixed a **crash after the last dialogue in the ending** (verified by replay on EU, and on US in the 1.3 campaign); 1.4 fixed an empty frame in GamePad view and ultrawide. Use 1.4, nothing older. (S101; S105)
- **MOD-005** [DOC] Limits the author states: validation does not claim every room or event; other mods replacing the same HUD layouts may conflict. (S100; S105) The repository has three issues, all closed. (S106)

## Install and toggle

- **MOD-020** [DOC] Cemu closed. Download the 1.4 zip (owner task), copy the folder `WindWakerHD_MinimapHD` into Cemu's `graphicPacks` folder, **not** into `downloadedGraphicPacks`, so that `graphicPacks/WindWakerHD_MinimapHD/rules.txt` exists. Keep one copy only. (S107) With EmuDeck: `~/.local/share/Cemu/graphicPacks/` (S202); File > Open Cemu folder should lead there [INF].
- **MOD-021** [DOC] Options > Graphic packs > The Legend of Zelda: The Wind Waker HD > **Mods > Minimap HD**, tick it. Setting changes need a game restart. (S107)
- **MOD-022** [INF] Toggle off: untick and relaunch. Nothing is left in the save. Matches the guide's `mod:minimap-hd` switch.
- **MOD-023** [DOC] Settings and defaults: overall opacity 100 %, faded 70 %, fade on movement on, black background on at 40 %, wind arrow on. (S108) [INF] Keep defaults.

## Behaviour (what the route and handbook may rely on)

| ID | Context | Behaviour [DOC] (S100) |
|---|---|---|
| MOD-030 | Islands | Island map on the TV only for **discovered** islands and within its coverage; a faded "?" icon otherwise. Compact or expanded |
| MOD-031 | Open sea | Away from islands only the game's compasses; no sea-wide chart replacement |
| MOD-032 | Sailing with a chart | Cycle compasses, minimap, minimap plus an owned **treasure chart**; L3 cycles charts, synced with the GamePad. Triforce charts only once deciphered. No Link or boat marker on the chart, and it does **not** pick the chart matching the current island |
| MOD-033 | Dungeons | Needs the **Dungeon Map**; Compass-dependent markers need the Compass; opened chests follow native rules. Floor follows Link, Medli or Makar, also in flight |
| MOD-034 | Tower of the Gods, Forsaken Fortress | Follow the game's own map type, also aboard or swimming |
| MOD-035 | Menus, first person, cutscenes, loading | Hidden |

## Controls (Wii U buttons)

- **MOD-045** [DOC] On foot: **D-pad left** show/hide; **D-pad right** compact/expanded; **D-pad down** dungeon zoom and camera-relative rotation. (S100)
- **MOD-046** [DOC] Aboard: with a sea chart, D-pad down cycles the sailing views; L3 cycles treasure charts. With a dungeon map aboard (Tower of the Gods), D-pad down cycles size/hidden, L3 zooms, and D-pad left/right keep the cannon and crane (salvage arm). (S100; S101)
- **MOD-047** [INF] D-pad Up stays the Wind Waker (S211). The guide must say the D-pad map buttons exist only with the mod.

## Effects on systems and phases

- [INF] No change to items, progress, drops or difficulty. Affects only reading maps.
- [INF] Most useful: every dungeon phase (floor, chests once Map and Compass are held) and the sunken-treasure sweeps (chart beside the minimap while sailing).
- [INF] It does not replace the GamePad: the whole sea chart, Fishman notes, item assignment and saving stay there. Route text works without the mod; mod notes only add "watch the corner map".

## Native-port adaptation (only if the runtime changes)

- **MOD-040** [DOC] "HD minimap" 0.2.7 in ZeldaWWHDRecomp/ZeldaWWHDMods, built in-game from Settings > Mods; needs mod manager 1.13.0. Its own C code, not the Cemu patch; MPL-2.0 with the original art. Catalogue newest release 2026-12-20. (S110; S111; S112)
- **MOD-041** [DOC] Its own limits: companion flight and some chart transitions not played through; one unexplained missing Tower room; not claimed equal to the Cemu pack over a full game. (S110; S113)
- **MOD-042** [DOC] The Cemu pack cannot load in the port as is (maintainer's answer: S106 #3), although the port can import some Cemu graphic packs (S212). Use the port's own package there. The slate names both mod repository addresses; only ZeldaWWHDRecomp/ZeldaWWHDMods was read. A "GameCube minimap" also exists; not the owner's choice.

## Other mods and packs

Cemu packs relevant to setup are in device-compat.md (graphic packs table; DC-030: no 60 fps pack). No other mod is chosen.
