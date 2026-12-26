# Device compatibility: Echoes: Shadows of Valentia on Steam Deck

US game `00040000001B4000`, update 1.1 `0004000E001B4000`, DLC `0004008C001B4000`, in Azahar. Researched 2026-12-25. Azahar itself was researched for Ocarina of Time 3D ([shared findings](../../zelda-ocarina-of-time-3d/research/device-compat.md)) and Fates ([device file](../../fire-emblem-fates-special-edition/research/device-compat.md)). **Nothing is tested on the owner's Deck.**

Marks: [DOC] manual or source code, [REPORT] a user report (none below is an Azahar report from a Deck unless said), [DATA] checked in the owner's files or the mod's files, [INF] our inference.

## Settled

| ID | Finding | Source |
|---|---|---|
| DC-01 | **Leave "Disable Right Eye Rendering" off.** With it on, this game's title screen froze while sound went on (2120 to 2123). [REPORT] | S01 |
| DC-02 | **Dungeon dash fault:** running can fill the view with a random texture. Still reported on 2126.0. One user says it stops with right-eye rendering on (DC-01) and stereoscopic depth above 0, in OpenGL and Vulkan. Not fixed. [REPORT] | S02 |
| DC-03 | Fates and Echoes can crash in the first fights. Turning battle animations off avoids it for some. Reported on Android, 2125. [REPORT] | S03 |
| DC-04 | The newest report found (US-EU compatibility list, European game, 2126.2, Vulkan, Windows) rates it Great; small models on some menus look stretched. [REPORT] | S04 |
| DC-05 | Leave async shader compilation off, as for Fates (flicker, missing sprites). A Deck user on RetroDECK had heavy stutter in Echoes battle zoom-ins with it off; it is a trade-off. [REPORT] | Fates DC-04, S05 |
| DC-06 | The US game reads an installed update from Azahar's virtual SD card. Updates and DLC go in with **File, Install CIA** (`.cia`, `.zcia`); the files must be decrypted, and the owner's are. [DOC] [DATA] | S06, S07, `../intake.md` |
| DC-07 | Mod path for the Deck AppImage: `/home/deck/.local/share/azahar-emu/load/mods/00040000001B4000/romfs`. Right-click the game, **Open**, **Mods Location** opens the title folder. [DOC] [REPORT] | S07, S08, S09 |
| DC-08 | Copy the archive's `v1.5.1/romfs` folder into that title folder, so that `romfs/Data` sits directly inside. No program code, no `exheader`. [DATA] | S10 |
| DC-09 | Azahar applies one mod folder to both the game and its update (the update's ID is mapped back to the game's). The DLC has its own ID and is not touched. [DOC] | S11 |
| DC-10 | **The mod and update 1.1 share no file path** (173 and 28 files), so neither overwrites the other's files. The author has not tested 1.1 but expects no issue. [DATA] | S10 |
| DC-11 | The author tested the NA version on Citra and on a 3DS; built for Hard; incompatible with other mods except perhaps cosmetic ones. Added mid-game, the current act's world-map enemies don't change at once. [DOC] | S10, S12 |
| DC-12 | **Version: keep the pinned Azahar 2126.1**, the Fates shortcut. A mod-folder startup stall is open against 2127.1.1 (Windows, shown with Fates). No Echoes report of it was found, and no newer fix that Echoes needs. [REPORT] | S13, S14, Fates DC-06 |
| DC-13 | **Soft reset: hold L + R, press Start.** [DOC] | S15 p.12 |
| DC-14 | Saving: **Save** from the menu in settlements, dungeons and on the world map, and after a battle or chapter. **Bookmark**, on the battle map, is a temporary save that returns to the title and is deleted when resumed. No ordinary save inside a battle. [DOC] | S15 p.15 |
| DC-15 | **Start** skips an event or cutscene. With animations on, holding **L** as you start a fight skips it; with them off, holding L shows it. [DOC] | S15 p.12 |
| DC-16 | Buttons cover moving, fighting and exploring. Battle map: A, L next unit, X danger area, Y fast cursor, R zoom. Dungeon: Circle Pad move, + B or Y dash, A attack, X menu, D-pad camera, L face forward, R zoom. Town: B move, R examine, X menu. World map: L swaps Alm and Celica. [DOC] | S15 p.12-13, 17-18 |
| DC-17 | Touch is offered on the lower screen: icons, and in towns a tap on the map to move (B does the same). The battle lower screen has a touch menu (view combat, army-wide orders, unit counts and turn, message log) and tap-for-description on stats. [DOC] | S15 p.13, 17, 19-20 |
| DC-18 | Screens. Battle: top is the map and terrain, bottom the highlighted unit's full status. Town: top is the view and search cursor, bottom the map and icons. Dungeon: top is the 3D view, bottom the area map, party and fatigue. [DOC] | S15 p.17, 19, 22 |
| DC-19 | amiibo: Azahar has **Emulation, Load Amiibo** for a `.bin` file, usable only while the game is waiting for a scan. Alm's and Celica's also open extra dungeons in this game. Fact only. [DOC] | S16, S15 p.30 |

## Unsettled

| ID | Open point | What is known |
|---|---|---|
| DC-30 | Speed on the Deck, dungeons above all | No measured Azahar report. Old Citra-on-Deck entries are mixed: one says stutter and very high-pitched voices, a later one says it runs very well and the voices were fixed (S17). [INF] Test before the guide's first fight |
| DC-31 | DLC in Azahar | One user on 2123.4.1 (Linux) had update working but **DLC not showing**, US and EU; closed without a fix (S18). An older report of a DLC map without textures was not seen again on 2123.2 (S19). **Test "Connect, Manage DLC, Play DLC" in setup** |
| DC-32 | Mod and DLC together | No report. Separate titles and files (DC-09), so no overlap expected [INF] |
| DC-33 | Mod folder on 2126.1 with this game | No report either way. Test the title screen |
| DC-34 | Text corruption and a boot crash | One reporter, European base game on 2125.1.3; a maintainer could not reproduce it; closed for inactivity (S20) |
| DC-35 | Whether any action is touch-only | The manual names none for battles, but does not say the army-wide orders are also in the button menu. Check on device |
| DC-36 | True 60 FPS Patch with the Lunatic hack | See below |

Nothing was found about Azahar softlocks or faulty cutscene playback in this game.

## True 60 FPS Patch

- It needs update 1.1 and covers all regions. Version 1.1 fixed half-speed world-map movement and dungeon dash and attack momentum, so frame-rate side effects have existed. No open issue or comment is listed. (S21)
- The page does not list the zip's contents or install steps, and nothing was downloaded. [INF] A "patch" of this kind is normally program code (`exefs/code.ips`, which Azahar loads from the same title folder, S11). The Lunatic hack is game files only (DC-08), so they should not collide. **Check the zip has no `romfs` file that the hack also has** before combining them.
- [INF] **Leave it out.** The game is turn-based, speed on the Deck is unmeasured, and 60 frames doubles the drawing work. It can be added later without touching the save (not verified).

## Layout and controls

- [INF] **Large Screen, proportion 2, small screen bottom right** (top 914x549, bottom 366x274, Ocarina of Time 3D DC-30 sizes), with a swap button. The lower screen is read often in battle, so it stays visible; swap (bottom 788x591) to read it closely. Same as Awakening and Fates. Readability unchecked.
- As Fates `00-setup`: R4 brings up the guide, L4 = F9 (swap screens), L5 long press = F6 (Restart Emulation), R5 = Ctrl+Q. Clear every save-state, speed, frame-advance and layout hotkey, and use the plain Gamepad template instead of EmuDeck's (Select + L1 / R1 are state shortcuts).
- Permanent deletion risk: **Extras, Erase Data** wipes all saves (S15 p.15).

## Setup plan for `00-setup`

1. Azahar 2126.1 shortcut; OpenGL; right-eye rendering and async shaders off; 3x.
2. Add the game, then install the update and the DLC with File, Install CIA.
3. Lunatic mode only: add the `romfs` folder before a new Hard/Classic file. Check the title screen.
4. Speed and stability test: opening fights, a dungeon with dashing (if the DC-02 fault shows, raise stereoscopic depth above 0), a save, a soft reset and a reload.
5. At the world map, check that Play DLC lists the content.

## Sources

Read 2026-12-25.

| ID | Source | Reviewed |
|---|---|---|
| S01 | https://github.com/azahar-emu/azahar/issues/1311 | whole |
| S02 | https://github.com/azahar-emu/azahar/issues/77 | extraction |
| S03 | https://github.com/azahar-emu/azahar/issues/1955 | extraction |
| S04 | https://github.com/azahar-emu/compatibility-list/issues/187 | whole |
| S05 | https://github.com/RetroDECK/RetroDECK/issues/1416 | extraction |
| S06 | https://github.com/azahar-emu/azahar/blob/2126.1/src/core/loader/ncch.cpp and `src/citra_qt/citra_qt.cpp` (OnMenuInstallCIA) | relevant functions |
| S07 | https://manual.emudeck.com/tricks/azahar/ | extraction |
| S08 | https://citra.azahar-emu.org/help/feature/game-modding/ | search extract |
| S09 | https://github.com/azahar-emu/azahar/blob/master/src/citra_qt/citra_qt.cpp (mods location) | extraction |
| S10 | The mod's archive and `important!readme.txt`, and the extracted update (private `source-notes/`) | file lists, readme |
| S11 | https://github.com/azahar-emu/azahar/blob/2126.1/src/core/file_sys/ncch_container.cpp (GetModId, ReadRomFS, ApplyCodePatch) | relevant functions |
| S12 | https://gamebanana.com/mods/534372 | page text |
| S13 | https://github.com/azahar-emu/azahar/issues/3030 | extraction |
| S14 | https://github.com/azahar-emu/azahar/releases | first page only |
| S15 | https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_3ds_2/fire_emblem_echoes__shadows_of_valentia/ElectronicManual_Nintendo3DS_Fire_EmblemEchoesShadowsOfValentia_EN.pdf (European English manual; page numbers are the PDF's) | whole |
| S16 | `citra_qt.cpp` at tag 2126.1, OnLoadAmiibo (as S06) | function |
| S17 | https://brantje.github.io/emudeck-compatibility-list/ | the Echoes rows |
| S18 | https://github.com/azahar-emu/azahar/issues/1625 | extraction |
| S19 | https://github.com/azahar-emu/azahar/issues/457 | extraction |
| S20 | https://github.com/azahar-emu/azahar/issues/2276 | extraction |
| S21 | https://gamebanana.com/mods/720762 | page text |

Not read: https://community.citra-emu.org/t/issue-with-fire-emblem-echoes-shadows-of-valentias-dlc/90715 (no response), https://www.emuready.com/listings/3899ba36-a6df-4adb-9b2b-2ad7fb1813f1 (no content in the fetch). Reddit and video reports were not reached.
