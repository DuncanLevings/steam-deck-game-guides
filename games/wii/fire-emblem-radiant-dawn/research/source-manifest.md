# Source manifest

Accessed 2026-12-24. Captures are private in `source-notes/cap/` (git-ignored). To restore: `node grab.cjs <folder> <delay ms> <url list>` with the saved `*-urls.txt`. Captured does not mean reviewed.

| ID | Source | Capture | Reviewed | Use |
| --- | --- | --- | --- | --- |
| S001 | [Nintendo's Fire Emblem series history](https://www.nintendo.com/jp/fe/en/history/index.html) | not captured | no | Edition overview |
| S002 | [Dolphin compatibility](https://wiki.dolphin-emu.org/forum/Fire%20Emblem%3A%20Radiant%20Dawn/embed) | extraction | settings, problems and ratings | Device setup |
| S003 | [Steam Deck gameplay recording](https://www.youtube.com/watch?v=Yz7Z-Xoe86E) | not captured | listing only | Device evidence |
| S004 | [Reverse Recruitment thread](https://feuniverse.us/t/radiant-dawn-reverse-recruitment-complete/8261) | raw, first page of posts | release, base disc, crash reports | Mod decision |
| S005 | [Serenes Forest, Radiant Dawn](https://serenesforest.net/radiant-dawn/) | raw, 50 pages | stat tables by script; difficulty, transfer and bonus pages. Seven pages are image tables with almost no text: bosses, weapon ranks, chapter guide, bargains, forging, hidden treasure, item locations | Reference data |
| S006 | [Fire Emblem Wiki](https://fireemblemwiki.org/wiki/Fire_Emblem:_Radiant_Dawn) | raw, 49 pages plus transfer, difficulty, version differences, biorhythm and sound room pages | enemy tabs by script; transfer, difficulty and second-run notes; every chapter page read for the stage files | Walkthrough 1 |
| S007 | [LP Archive, Fedule](https://lparchive.org/Fire-Emblem-Radiant-Dawn/) | raw, 72 parts (text only) | all chapters read for the stage files. Not a Hard run (uses the range display and Battle Saves); exact difficulty not confirmed | Walkthrough 2 |
| S008 | [Paragon field layouts](https://github.com/thane98/paragon) and exalt decompiler sources by the same author | raw | layouts used. Its chapter record size is wrong for this disc (180 bytes, not 84) | Decoder layouts |
| S009 | Dolphin transfer reports: bug tracker issue 8523 and 2012 forum threads | extraction | yes | Transfer |
| S010 | [Dolphin source](https://github.com/dolphin-emu/dolphin), memory card code | raw, 2 files | GCI folder loading | Transfer |
| S011 | [RetroAchievements set](https://retroachievements.org/game/38), 83 achievements, and its [forum topic](https://retroachievements.org/forums/topic/32433) | blocked (403); pasted by the owner (P01, P02) | all 83 entries and the topic. The set's supported file is US Rev 0, not the owner's Rev 1 | Checklist |
| S012 | EmuDeck's Dolphin configuration files on GitHub | extraction | yes | Device setup |
| S013 | [GameTDB, RFEE01](https://www.gametdb.com/Wii/RFEE01) | extraction | disc hashes | Disc identity |
| S014 | [The Game Reviews, Radiant Dawn walkthrough](https://thegamereviews.com/?p=529) | raw | all of it | Walkthrough 3: compares the Japanese Hard and Maniac modes (US Normal and Hard) for every chapter |
| S015 | Search result text from a supercheats.com transfer guide | snippet only | yes | Weak source: transfer is offered on later new games too |
| S016 | [Dolphin bug tracker, issue 9664](https://bugs.dolphin-emu.org/issues/9664) | read once | all | US disc, crash before the tower team screen; duplicate of 4709 |
| S017 | [Bloomed Wings, final fight write-up](https://bloomedwings.com/2024/08/22/pulling-out-all-the-stops-to-beat-radiant-dawns-godly-final-fight/) | read once | saves | One Battle Save at a time; it survives loading; many save slots |

Not used: tcrf.net (403, not retried). GameRevolution's guide covers Normal only.
