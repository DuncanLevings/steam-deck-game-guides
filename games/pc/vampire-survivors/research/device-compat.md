# Steam Deck compatibility: Vampire Survivors 1.17

Researched 2026-12-30. **Nothing here has been tested on the owner's Deck.** Status: *confirmed* = stated by the source; *inferred* = follows from it; *unverified* = needs the device.

"Steam metadata" is Valve's public record for app 1794680, read from the Steam client cache on the owner's PC (cached 2026-12-25). "Game files" is the owner's Windows install, build 27500607.

## Summary

| Question | Answer | Status |
|---|---|---|
| Deck rating | Verified | confirmed, but the test is old |
| Native Linux build | Ships in the current public build | confirmed |
| Which one the Deck installs by default | Not settled | unverified |
| Recommended for this guide | Pick one runtime before the first run and never change it | recommendation |
| Do saves carry between them | Steam's rules map both to the same cloud files | inferred |
| Late-run frame rate on 1.17 | No Deck measurement found | gap |
| Freeze and resume with R4 | No report found | unverified |

## Rating and controls

- Verified (category 3). All four checks pass: default controller layout, matching button icons, readable text, performance. Full controller support, gamepad only. [Steam metadata]
- **Valve's recorded test is from 2023-04-19 on build 10515927.** That is before the move to Unity on 2023-08-17, so the performance pass says nothing about today's game. [Steam metadata; GamingOnLinux, 2023-08-17]
- GamingOnLinux still showed Verified on 2026-06-07.
- Only movement and menu buttons matter: weapons fire by themselves.
- **R4:** no source shows the game using the back buttons. Check the active Steam Input layout and leave R4 unbound. Unverified.

## Native Linux or Proton

| Evidence | Points to |
|---|---|
| Current public build has a Linux depot, 1794685, and a launch entry for Linux [Steam metadata] | Native exists |
| GamingOnLinux made the native build official 2023-08-17 and listed it as native on 2026-06-07 | Native |
| The store's system list in the same metadata is Windows and macOS only; a reader noticed Linux missing on 2023-08-26 | Proton |
| Valve's Deck record names `proton-8.0-1` as the recommended runtime | Proton |
| The Linux launch entry names `VampireSurvivors.exe` | Unclear |

- **Conflict, left open.** On the Deck: game page, gear, Properties, Compatibility. Note whether a Proton version is already selected, and what the installed folder holds (`GameAssembly.dll` means the Windows build).
- The native build uses Mono, according to the README of the Vampire Survivors UX mod, whose author tested 1.16.107 under Proton on 2026-09-10. One source.
- For the unmodded game either is acceptable in principle. The owner's chosen plugins need the Windows build, so **forcing Proton from the start avoids a later switch** (recommendation).
- No source compared speed on 1.17. A search summary quoted ProtonDB frame rates for a "Feral Interactive" port; that is a different game and is not used.

## Saves

| Build | Folder | Source |
|---|---|---|
| Windows | `%APPDATA%\Vampire_Survivors_<Steam account number>\` | Steam metadata |
| Proton | `~/.steam/steam/steamapps/compatdata/1794680/pfx/drive_c/users/steamuser/AppData/Roaming/Vampire_Survivors_<number>/` | inferred: the Windows folder inside the game's Proton prefix |
| Native Linux | `~/.config/Vampire_Survivors_<number>/` | Steam metadata (rule: AppData Roaming becomes `~/.config/`) |

- Files are `*.sav`. Steam Cloud also watches three older folders. Quota 4 MB, 40 files. [Steam metadata]
- A microSD install puts `compatdata` in that card's library instead.
- `~/.config/unity3d/poncle/Vampire Survivors/CustomCharacters` is only for custom characters (official Workshop guide, pasted as N04). Don't back up that folder expecting saves.
- **Carrying over:** both builds use the same cloud rule, so a synced save should appear in the other. Not reported by anyone found, so back up first. Unverified.
- Prima Games' `userdata/<id>/1794680/remote` location (search extract) is Steam's own older cloud store, not where the current game writes.

## Starting fresh without losing an old save

- The owner's PC has a Steam Cloud record from **2022-10-16**: one `SaveData.sav` of about 28 KB and two last-run backups. An old save therefore existed and may still be in the cloud. No game save folder exists on the PC now. The record is a local cache, not proof of what the server holds today.
- **1.15 added multiple save slots** [GamingOnLinux, 2026-06-07]. The current game has text for creating, editing and changing slots, local saves and online saves [game files].
- **The poncle Cloud Slot is separate:** one slot on a poncle account, saved and loaded by hand, no automatic sync. Loading overwrites local data [poncle.games/accounts, read 2026-12-30; game files]. Not needed for this guide.

Suggested order for 00-setup:

1. Before the first launch, look at the game's Steam Cloud status. If Steam asks which save to keep, choose the **cloud** one, so the old save comes down.
2. Start the game once. If old progress is there, quit normally and copy the whole save folder somewhere safe.
3. Start again, open Save Slots and create a new slot. Don't use Delete Save.
4. Play one minute, quit, restart, and check both slots are there.

Unverified: where the Save Slots button is, how many slots exist, whether every slot syncs through Steam Cloud. The 1.15 beta had cloud saves switched off for a time [wiki, 1.15.100 notes, 2026-04-01]; no later note confirms their return, though 1.15's fix list mentions a local save being overwritten by cloud data.

- Keep the automatic backup in mind: Options has Data Recovery, Load Last Run and Show Local Backups [game files]. Guide rule: for damaged saves only, never to undo a run.

## Late-run performance

| Claim | Source and date |
|---|---|
| The Unity version runs far better on the Deck than the old engine | GamingOnLinux, 2023-08-17 |
| 1.15: large enemy-spawning optimisation, lower memory use, faster start with many DLCs | wiki, 1.15 fix list, 2026-06-06 |
| 1.17.127: improved late-game performance, new Reduce Huge Projectiles option | wiki, 1.17.127 notes, 2026-12-15 |
| Endgame gold runs slow down, and lag lowers income | wiki, Guide:Gold farming, 2026-12-29 |
| Rare drops to 10 fps with many objects | one ProtonDB user, search extract only, undated: weak |

**No measured frame rate for a late 1.17 run on a Deck was found.** The coordinator expected particle options; there is no setting called "particles" in the game text.

Settings that exist [game files], names as shown in English:

| Setting | Use on the Deck |
|---|---|
| Performance mode | On. The wiki describes the older name as trading physics for speed, on by default |
| Reduce Huge Projectiles | On for hard and long runs. It moves oversized shots behind the action, so mostly a readability gain |
| Damage Numbers | Off late in a run |
| Flashing VFX / Strong Visual Effects | Off for comfort and clarity |
| Weapons ScreenShake | Off |
| Target Frame Rate, V-Sync | 60. Try the Deck's own limiter if it stutters |
| DLC Selector | The game itself says loading fewer DLCs may help performance and prevent crashes. All DLC is needed for 100%, so a last resort |
| Quick Treasures | On for farming, but it only appears after the Edge of the Earth Darkana [wiki, Treasure Chest], so it is not in 00-setup |
| Show menu helpers | On for a first playthrough |

Which of these actually raise the frame rate is untested. In play: seal Orologion and avoid the unevolved Gatti Amari in gold runs (the wiki blames its base form for heavy lag), and keep farming runs short.

## Guide switching, sleep and exit

- Losing focus or being frozen by the Game Guides Switcher: no report found for this game. The program contains pause and focus handlers [game files], which doesn't show what they do. **Pause the run first, then press R4**, until tested.
- Desktop Mode doesn't freeze the game: always pause.
- Sleep: no source found. Pause first. Whether a run survives a full shutdown is unknown; assume it doesn't, and finish or quit a run before powering off.
- Leave through the game's own Quit so the save and cloud sync finish.
- Offline: Valve's record says no internet is needed for setup or solo play [Steam metadata].

Checks for the owner, about ten minutes:

1. Compatibility tab: Proton or native?
2. Save folder found at the path above?
3. Pause, R4, wait a minute, R4 again: sound, controls and timer all right?
4. Pause, sleep, wake: same check.
5. Frame rate overlay at minute 25 or later of a Hyper run.

## Blocked or unreadable (2026-12-30)

- PCGamingWiki, Vampire Survivors: 403.
- ProtonDB app page: opened but came back empty.
- TouchArcade Deck review, 2022-10-21: 403. It covers the old engine anyway.
- Steam Community guide 3221409140: 429. The store page and discussions did open; the store extract had no Deck or Linux section.

## Sources

- https://www.gamingonlinux.com/2023/08/vampire-survivors-co-op-and-new-game-engine-upgrade-is-live/
- https://gamingonlinux.com/2026/06/vampire-survivors-has-a-free-content-expansion-plus-a-legacy-of-the-bloodmoon-dlc-in-summer-2026
- https://poncle.games/accounts
- https://github.com/jaysonsantos/vampire-survivors-ux
- https://vampire.survivors.wiki/w/Options, /w/Updates/Update_1.15_-_list_of_fixes, /w/Updates/1.17.127_Changelog, /w/Updates/Public-Beta_has_been_updated_to_1.15.100_(Steam_Only)
