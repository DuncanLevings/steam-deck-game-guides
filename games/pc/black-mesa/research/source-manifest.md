# Source manifest

## Private library

- Location: source-notes/ (git-ignored). tools/ holds the readers, data/ the decoded tables
- Backup/restore: not configured. Rebuild with `tools/survey.mjs`, `ach.mjs`, `stages.mjs` and `digest.mjs` from the owner's install

## Sources

| ID | Source | Author | Read | Capture | Used for |
|---|---|---|---|---|---|
| S001 | [Steam store data and Deck rating, app 362890](https://store.steampowered.com/app/362890/) | Valve | 2026-12-25 | none | edition, achievement count, Deck rating |
| S002 | Installed game files, build 26768221 | Crowbar Collective | campaign maps, skill.cfg, captions, 2026-12-25 | data, text | data.md, stages.md, achievements.md |
| S003 | [Steam news for app 362890](https://steamcommunity.com/app/362890/allnews/): 13 and 16 November, 19 December 2026 | Crowbar Collective | partly, 2026-12-25 | none | update, saves, fixes, mods |
| S004 | [ProtonDB, Deck reports](https://www.protondb.com/app/362890?device=steamDeck) | player reports | first 40 of 46, 2026-12-25, built-in browser | none | device-compat.md |
| S005 | [SteamAH, 100% achievement guide](https://steamah.com/black-mesa-100-achievement-guide/) | guide, February 2020 | by a helper, 2026-12-25 | none | short descriptions. Lists 49 |
| S006 | [SteamAH, carrying props past the Xen drop](https://steamah.com/black-mesa-how-to-go-past-the-one-way-abyss-fall-with-multiple-achievement-props/) | guide, March 2020 | by a helper, 2026-12-25 | none | where the hat, pizza and canister are |
| S007 | [Steam discussions, app 362890](https://steamcommunity.com/app/362890/discussions/): 572680972207667757, 694281337975250384, 3392923906941054482 | players, one developer | by a helper, 2026-12-25 | none | problems since the update |
| S008 | [Workshop items for app 362890](https://steamcommunity.com/app/362890/workshop/) | mod authors | 758 listings, selected descriptions, 2026-12-25 | data | mods.md |
| S009 | Steam discussions 2527030866855382453, 1631916406859115862 | players | by a helper, 2026-12-25 | none | mods and achievements |
| S010 | [ModDB](https://www.moddb.com/games/black-mesa/mods) and [Nexus](https://www.nexusmods.com/games/blackmesa/mods) lists | mod authors | first pages, 2026-12-25, built-in browser | none | mods.md |
| S011 | [Screen Rant, The Rarest Specimen](https://screenrant.com/black-mesa-rarest-specimen-achievement/) | Screen Rant, April 2020 | by a helper, 2026-12-25 | none | what carrying the hat involves |
| S012 | [100% achievement guide with full route](https://steamcommunity.com/sharedfiles/filedetails/?id=2974277146) | Steam guide, player | in full, 2026-12-25 | raw | stages, achievements, protozoan and body order |
| S013 | [Achievement guide by chapter](https://steamcommunity.com/sharedfiles/filedetails/?id=2303703792) | Steam guide, player | in full, 2026-12-25 | raw | cross-check |
| S014 | [Full achievement guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2049387337) | Steam guide, player | to Nihilanth, 2026-12-25 | raw | cross-check |
| S015 | [blackmesa.wiki](https://www.blackmesa.wiki/guide/black-mesa-walkthrough), chapter, puzzle and achievement pages | Black Mesa Wiki, November 2026 | about 20 pages, 2026-12-25 | raw | secondary only: partly machine-written |
| S016 | [Hard achievements](https://steamcommunity.com/sharedfiles/filedetails/?id=2361337689) | Steam guide, player | in full, 2026-12-25 | raw | console methods, not used |
| S017 | [Holiday public beta notes](https://www.blackmesagame.com/updates/holiday-public-beta) | Crowbar Collective, 19 December 2026 | in full, 2026-12-25 | raw | device-compat.md |
| S018 | [GamingOnLinux on the November update](https://www.gamingonlinux.com/2026/11/half-life-remake-black-mesa-gets-a-huge-update-and-now-steam-deck-verified/) | GamingOnLinux, 17 November 2026 | article and comments, 2026-12-25 | raw | native or Proton |
| S019 | Single-topic Steam guides: 2018013841 (Xen gap), 1920599249 (map list) | players | 2026-12-25 | raw | route details |
| S020 | [Spanish achievement guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2472513987) | Steam guide, player | **captured, unread** | raw | spare cross-check |
| S022 | [Supercheats walkthrough](https://www.supercheats.com/pc/walkthroughs/blackmesa-walkthrough01.txt) | unknown | **blocked, not needed**: S023 covers the same chapters | none | closed |
| S023 | [Hints and tips](https://gamefaqs.gamespot.com/pc/683833-black-mesa/faqs/65132) | sdunigan, GameFAQs, 2013 | in full, 2026-12-25 | raw, first 60 KB | chapters 3 to 14. Older than the current maps, so map data wins |
| S024 | [On A Rail, stuck here](https://leakfree.org/t/on-a-rail-stuck-here/10487.html) | Leakfree forum | 2026-12-25 | raw | bridge |
| S025 | [Forget About Freeman, stuck here](https://leakfree.org/t/forget-about-freeman-stuck-here/10492.html); [Surface Tension roof](https://steamcommunity.com/app/362890/discussions/0/1484359403778070292/) | players | 2026-12-25 | raw | second tank, roof exits |
| S026 | [On A Rail thread](https://steamcommunity.com/app/362890/discussions/5/2254559285382122821/) | players, 2020 | 2026-12-25 | raw | bridge |
| S027 | [Stealth Technology hint](https://www.chaptercheats.com/cheat/pc/321416/black-mesa/hint/128293) | ChapterCheats, 2024 | 2026-12-25 | raw | hangar |
| S028 | [Canister bug](https://steamcommunity.com/sharedfiles/filedetails/?id=3263557116) | Steam guide, player | 2026-12-25 | raw | portal bug |

Also blocked by a bot check: Valve Developer Wiki pages for On a Rail and Surface Tension. No StrategyWiki page for this game.

Combine OverWiki's achievement page came back empty from a plain fetch.
