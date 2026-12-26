# Device compatibility: Daughters of Ash 1.6.0 on PTDE, Steam Deck

Researched 2026-12-25 (access date for every URL unless a source date is given). Nothing is tested on the owner's Deck: every setup step stays `verify`. Base-game facts (Proton, DSfix ini, online, saves, sleep) are in `../../dark-souls-prepare-to-die-edition/research/device-compat.md` and are not repeated.

## Summary

- **No report was found of the Daughters of Ash installer running on a Deck or under Proton.** No report of "install on Windows, then copy the folder" either.
- Unpacking on a Deck is reported to work. The installer step is the untested one.
- Recommended (inference, untested): unpack and install on the owner's Windows PC, then copy the whole game folder to the Deck. Fallback: run both tools on the Deck through Proton.

## Install (PTDE)

Confirmed by the wiki page (dated 2026-11-04) and the author's release post (2019-01-02):

1. Fresh Steam install of PTDE, updated; Steam offline.
2. Put DSfix and any other DLL mod in **before** unpacking (unpacker README: some users reported crashes the other way round).
3. Run `UnpackDarkSoulsForModding.exe` from `DATA` until it reports completion (10 GB free, 1 GB RAM, Steam copy only).
4. Unzip the installer so its `data` folder sits beside `InstallDSDoA.exe`; run it and point it at `DARKSOULS.exe`. It backs up, edits the exe and copies the files. Do not copy the data folder by hand.
5. If a patch numbered higher than the installer exists, extract its `PTDE` subfolder into the game folder. 1.6.0 changed nothing for PTDE.

Sources: https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Installing_the_mod , https://daughtersofash.wordpress.com/2019/01/02/release-dark-souls-daughters-of-ash/ , https://github.com/HotPocketRemix/UnpackDarkSoulsForModding

- Conflict: the GitHub README says to copy `/shared` then `/ptde` into `DATA` by hand (https://github.com/Grimrukh/Daughters-of-Ash). The repository predates the last PTDE release (manifest D01) and the manual route does no exe edit. Use the installer.
- A Steam verify or reinstall reverts the exe (general Steam behaviour). Redo the steps after one.

## Linux, Proton, Deck

| Claim | Strength | Source |
|---|---|---|
| Unpacker works on Deck when added as a non-Steam game with Proton forced | Single report, 14 Jul 2024 | https://steamcommunity.com/app/211420/discussions/0/3832046520410033257/ |
| Unpacker: copy the game folder into Bottles, run it, copy the result back | Single report, 3 Jun 2023; did not say the game then ran | same thread |
| Unpacker works with GE-Proton in Gaming Mode | Single Nexus comment, seen only as a search excerpt | https://www.nexusmods.com/darksouls/mods/1304?tab=posts |
| `InstallDSDoA.exe` under Proton or Wine | **Nothing found** | searched 2026-12-25 |
| Modded folder copied from Windows to Deck | **Nothing found** | searched 2026-12-25 |

If copying from Windows: copy the whole `Dark Souls Prepare to Die Edition` folder (patched exe, unpacked `DATA`), keep the original Deck install aside, and check that character creation shows the mod's classes and gifts.

## Black areas under Vulkan

- **Confirmed to exist, single report.** ProtonDB user Jimbus, shown as "5 years ago" (about 2021), Proton 6.3-7, desktop Linux, page 2 of the reports: "In the mod Daughters of Ash, Vulkan causes a game-breaking shader issue that makes certain areas pitch black after killing Gwynevere." https://www.protondb.com/app/211420 (read in the browser pane).
- No second report, no fix, and no Deck report either way. Proton on Deck renders through Vulkan (DXVK) by default.
- Untested workaround: launch option `PROTON_USE_WINED3D=1 %command%` (OpenGL instead of Vulkan; a recent desktop report on the same page uses it for a start-up problem, not this one). Performance on Deck unknown.
- Route consequence: this step cannot be skipped. Opening Gwynevere's door is the only source of the Lordvessel (gate.md), so the bug would block finishing the game. Test for it early on the Deck.
- Separate issue: 1.5.3 fixed lighting in dark Anor Londo for PTDE (wiki Patch Notes 1.5.3). Whether that is related is unknown.

## Crashes and bugs that affect PTDE

From https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Known_Issues (2026-11-04; reports from Nexus trackers, none confirmed unless stated):

- Game does not start on Windows 11 (1.6.0, no fix posted).
- Installer finishes but the game is unmodded (1.5.3): check it pointed at the right folder.
- Installer cannot find `data\shared\sound\frpg_sm10.fev` (1.5.3, 1.6.0): extract the whole zip and unpack first; one player put the zip's `data` inside the game's `DATA`.
- All doors already open (1.5.3): probably a broken install. Andre cannot be talked to (1.5.3). No boss music for some fights (1.6.0).
- Random combat crashes are listed for 1.5.2 (edition not limited to PTDE).
- Set the game language to **English**: two boss names exist only in English text (confirmed in the files).

Forum: one player's DoA game stopped launching after about 6 hours with DSfix installed; a full reinstall fixed it and saves survived. Cause never found. Jan 2019, single report. https://steamcommunity.com/app/211420/discussions/0/1744483505482943460/

## Offline

- Play offline. The wiki says co-op is mostly broken and online items are disabled except the Orange and White Sign Soapstones. PTDE servers were retired in 2022 (base file), so nothing is lost.
- The author's post asks for offline play because unmodded players can break the game by invading.

## Open

- Installer under Proton; Windows-to-Deck copy; black areas on a current Proton and Deck.
- Whether modded and vanilla characters share `DRAKS0005.sl2` safely: unknown. Assume they share it. Back up the save folder before the first modded launch and do not load vanilla characters in the mod.
- The mod replaces the install, so the base guide and this one cannot both run from one unmodified folder.

## Not reachable

- https://www.nexusmods.com/darksouls/mods/1524 and /mods/1304: HTTP 403 to the fetch tool. Not retried another way in this pass; the mod page facts come from manifest D03 and `mods.md` of the base pack. Its comments and bug tabs are unread.
