# Chosen mods

Owner's choice, 2026-12-23: FA: REDUX, the three small fixes and the three extras. Survey: [mods-survey.md](mods-survey.md). The files were read and compared on 2026-12-23. **Nothing has been run in the game yet.**

## REDUX in the Heroic slot (M1)

- REDUX 2.2 `game.bin` has 15,333 records: vanilla's 15,328 in the same order, plus five new shot records. It differs from Chicken in 1,327 records and from Heroic in 1,247.
- **It is already built on Heroic's values.** Of the 187 records Heroic changes, 80 equal Heroic, 107 have REDUX's own value and none equal Chicken. Renaming the file to `gamehard.bin` therefore keeps Heroic's changes or replaces them with REDUX's.
- Weapon values, Chicken / Heroic / REDUX: Hobbe axe 7 / 10 / 13; Undead sword 8 / 12 / 14; Whisper's staff 12 / 14 / 20.5; Thunder's sword 20 / 30 / 36.5; Minion 12 / 14 / 26.5; first balverine 5 / 15 / 15.
- `script.bin`: one record differs from Chicken. It keeps Chicken's version of the two things Heroic's script changes (the Will test's top prize, and one item field set to none). So the renamed script hands out Chicken's prize there. Minor.
- Renaming is suggested by the author but untested by them. Structure gives no reason for it to fail; only a launch settles it.

## REDUX level changes (M2)

61 levels change. Private lists: `source-notes/diff-redux.txt`, `levels-redux.txt`, `keys-redux.txt`. Highlights: silver keys moved, many new silver key chests, Hero Dolls placed in the world, most Resurrection Phials in chests replaced.

## How the set combines (M3)

| Mod | Finding |
|---|---|
| Freeroam | Its 397 level files equal the Steam install's loose files. It empties `FinalAlbion.wad`, so the game reads the loose files |
| Post-Game Encounters | Four level files, additions only. Graveyard Circle and Lost Bay overlap with REDUX. The additions can be merged into REDUX's versions, keeping both |
| Camera Wobble Fix | Its author ships a `game.bin` for REDUX that differs from REDUX 2.2 in one record (movement). Rename that one to `gamehard.bin` |
| Knothole Glade fix | Changes only the chief's hut (record 9645), which REDUX leaves alone. Combines |
| Albion Deeds 0.3.0 | Its list of supported programs includes the owner's exe hash. Patch code was written by an AI tool, per its readme |
| FA Configurator 1.0 | `d3d9.dll` loader; Deck launch option given. No file overlap |
| 60 FPS Menus 2 | **Requires Modded Game mode** (its readme) and so the Modding DLC. REDUX's author reports that mode sometimes fails to load and can freeze the Lost Bay (S4). FA Configurator smooths the HUD, cursor and lists without it. Recommend dropping it: owner decision at the gate |

Skip REDUX's two optional map files for the same reason: they need Modded Game mode.

## Merged build (M4)

- Made 2026-12-23 by `source-notes/tools/build.cjs` into `source-notes/build/Fable Anniversary/` (827 files, about 348 MB, git-ignored). It contains only replacement files, laid out to be copied over an install.
- Combined: Freeroam, FA: REDUX in the Heroic slot, its Camera Wobble edition, the Knothole Glade record, Post-Game Encounters, and FA Configurator's files. Albion Deeds stays separate, because it is an installer that patches the program.
- Re-read after writing: apart from the player movement record (camera) and the buyable house record (Knothole Glade), the Heroic file equals REDUX.
- Post-Game Encounters adds one block to each of Arena, FrescoDome, GraveyardCircle and LostBay on top of REDUX's versions. REDUX already shipped an older FrescoDome block, which was replaced. No object ids clash.
- No mod program was run and the installed game wasn't changed. The build has never been started.
