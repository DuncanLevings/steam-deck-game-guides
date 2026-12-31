# Device compatibility: Disgaea 6 Complete (Steam 1749750) on the Steam Deck

Researched 2026-12-30. Web research only; nothing is checked on the owner's Deck, so `device.verified` stays `false`. Scope: Deck compatibility, PC version specifics, mods. Source IDs are at the end of this file.

## Runtime

- **SD-01 Valve rating: Playable, not Verified** [C01, C02]. Caveats: the default controller layout is not fully functional; glyphs don't match the Deck; some interface text is not legible. Passes the performance check. A further note says external controllers are not supported for the primary player.
- **SD-02 ProtonDB: Gold** (best Platinum, trending Gold, confidence low, 7 reports) [C02, C03]. Deck reports by Proton version:
  - Proton 10.0-3 (about 1 year old): works out of the box; battery report mentions a 60 fps maximum.
  - Proton 9.0-4 (about 1 year old): works perfectly.
  - Proton 8.0-5 (about 3 years old): flawless.
  - Proton 7.0-6 (about 4 years old): crashed every turn; fixed by running through Lutris with vc2019 added by winetricks.
  - GE-Proton7-5 (about 4 years old): frequent crash on the enemy turn.
  - Proton 7.0-3 (about 5 years old): works well; one report of flicker when going back to windowed mode, cleared by a restart.
- **SD-03 Recommended Proton:** Steam's default tool, nothing forced, no launch options (inference from SD-02; the review [C04] also changed nothing). The crash reports are all on Proton 7 era builds. Do not start with GE-Proton.
- **SD-04 Performance** [C04, 2022-12-23]: 60 fps about 95% of the time with brief drops in a few areas. A 50 fps limit with the Deck at 50 Hz removed them, at roughly 9-11 W and 4-4.5 h. 60/60 was estimated at 10-13 W and 3-3.5 h. Other settings used: TDP limit off, manual GPU clock off, linear filter, half-rate shading off. No in-game graphics changes were needed. Deck model is the 2022 LCD by date (50 Hz works on LCD and OLED, but OLED figures differ).
- **SD-05 In-game video options** [C05]: frame limit 30 / 60 / Display / Off, a separate **Background Frame Rate Limit**, VSync, FXAA, supersampling and texture and shadow quality (shadow quality goes above 100% [C06]). On 16:10 gameplay is letterboxed to 16:9. No source ties the Deck drops to shadows; disabling shadows is an untested fallback.
- **SD-06 VSync bug** [C05, C07]: the in-game VSync toggle can halve the frame rate on some Windows PCs. The listed workaround is VSync off in game. Not reported on Deck; with the Deck limiter, leave in-game VSync off if the rate looks halved.
- **SD-07 Intro movie and audio:** no report found of a black intro movie or audio fault on Proton for this game. (The Disgaea 5 `SkipMovie` fix is not evidence for Disgaea 6.)

## Controls

- **SD-08 Glyphs.** The "Display Guide" option can be Auto or set explicitly to Xbox, PlayStation or Switch prompts [C05]. It can show keyboard icons until a pad is used; a colored A/B/X/Y setting shows pad prompts only [C04]. On Deck, Auto may show Steam Controller prompts [C05]. **Recommendation:** set Display Guide to the Xbox-style A/B/X/Y set, which matches the Deck.
- **SD-09 Pad handling.** XInput; Steam Input layouts work; an official preset exists [C05]. Rebinding is limited (bindings are listed by button, not action) [C05]. Valve's "not fully functional" caveat is unexplained; name entry or a keyboard prompt is a guess, not sourced.
- **SD-10 Back buttons / R4.** No source binds anything to L4/L5/R4/R5. The game reads an XInput pad, which has no such buttons, so R4 should be free for the guide unless a chosen Steam Input layout maps it.

## Focus, sleep and unattended play

- **SD-11 Focus loss.** The game has no mute-on-focus-lost option [C05] and has a background frame limit [C05], which implies it keeps running unfocused. On Windows, alt-tabbing restored the frame rate under the VSync bug, so it does run unfocused [C05].
- **SD-12 Auto-battle unattended.** Auto-battle with auto-repeat restarts the same map over and over (series feature, described in reviews) [C08]. A Deck owner reports grinding for hours on an OLED [C09]; a ProtonDB report praises the built-in auto grinding [C02]. No source confirms it runs with the window unfocused, with the guide up (the Gaming Mode plugin freezes the game, which pauses grinding) or through sleep.
- **SD-13 Suspend/resume:** no report found either way.

## Saves

- **SD-14 Location.** Windows: `%APPDATA%\Nippon Ichi Software, Inc\Disgaea 6 Complete\<user-id>\`, with `Setting.ini` in the same folder [C05]. Deck: `<SteamLibrary>/steamapps/compatdata/1749750/pfx/drive_c/users/steamuser/AppData/Roaming/Nippon Ichi Software, Inc/Disgaea 6 Complete/<user-id>/` (path below `pfx` is Proton's standard layout, not observed).
- **SD-15 Steam Cloud:** supported [C05, C10].
- **SD-16 Save loss risk.** There is an autosave and manual saves, indexed by `save.lst`. After a power cut in July 2022 a player lost local and cloud saves; `save.lst` had been wiped and the autosave read as corrupt. Restoring: back up the ID folder, make a new save, copy the old save over it. Others reported the same loss in September 2022 and October 2023 [C11]. An aggregator lists save deletion and autosave corruption as complaints (weak, undated) [C12]. **Advice for 00-setup:** keep a manual save as well as the autosave, don't run the battery flat, quit from the game's menu, back up the folder now and then.
- **SD-17 Number of save slots:** not found.

## Version, language, patches, bugs

- **SD-18 Japanese voice:** yes; full audio in English and Japanese [C05, C10].
- **SD-19 Patches** (PC release 2022-06-28) [C13]:
  - 2022-07-05: prefers the Steam-connected controller over other devices; fixes saving for Windows user names with some non-ASCII characters; adds `CrashDumpLevel = 2` in `Setting.ini` for crash dumps (first shipped on the `preview` beta branch, 2022-07-01 [C07]).
  - 2022-07-26: keyboard players can reach the Innocent Warehouse from the Item World; name entry fixed on some Windows 8.1 systems.
  - Later patches: none in the announcement feed returned. Not checked against SteamDB.
- **SD-20 Other bug reports:** startup failure cured for one user by deleting the game's AppData folder (back it up first) [C07]; Windows 11 freezes and black screens cured by disabling fullscreen optimisations and running as administrator (Windows only, January 2025) [C14]; "frequent crashes" is the top complaint in [C12]; some SteamDeckHQ readers reported frequent crashes, the reviewer had none [C04].

## Mods

- **SD-21** No established gameplay mod or PC fix found. The Nexus game page tried (`/games/disgaea6complete`) returned 404 (a guessed address, so not proof of absence). Found only cheat tables and trainers (FearLess forum, GamePressure) [C15], which are cheats, not mods for the route. Modding tools exist (`HybridEidolon/makaikit`, `Sean13128/Disgaea-Modding-Knowledge` on GitHub) [C15]; contents not reviewed. Reddit titles were not searchable. **Recommendation:** vanilla.

## Blocked

- SteamDB patch notes page: HTTP 403 (not retried in browser; Steam's news feed covered patches).
- Reddit: search tool refuses the domain.
- themakoreactor review (the suggested start page): HTTP 500 "database connection" error in fetch and browser. Site fault; retry later.
- PCGamingWiki and Niche Gamer refused the fetch tool (403) but loaded normally in the built-in browser.

## Open: check on device

1. Which part of the default controller layout fails (SD-01, SD-09), and whether the on-screen keyboard is needed and appears.
2. Smallest text legibility at 1280x800, with the black bars (SD-05).
3. 60 fps on the hub and in large battles; whether 50/50 helps; shadows as a fallback.
4. Intro movie and audio on current Proton.
5. Sleep/resume and R4 guide switching: picture, sound, pad.
6. Auto-repeat grinding: keeps running unfocused in Desktop Mode, pauses and resumes under the plugin, survives a long unattended run on charger.
7. Count of save slots and autosave timing and on/off option.
8. Display Guide choice that shows Deck-matching prompts.

## Sources (all accessed 2026-12-30)

- C01 Valve Deck report: https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=1749750
- C02 https://www.protondb.com/app/1749750?device=any
- C03 https://www.protondb.com/api/v1/reports/summaries/1749750.json
- C04 https://steamdeckhq.com/game-reviews/disgaea-6/ (2022-12-23)
- C05 https://www.pcgamingwiki.com/wiki/Disgaea_6_Complete (edited 2025-08-26; checks dated 2022-2023)
- C06 https://nichegamer.com/disgaea-6-complete-pc-port-report/ (2022-07-10)
- C07 https://steamcommunity.com/app/1749750/discussions/0/3408677599651957366/ (2022-07-01)
- C08 https://rpgamer.com/review/disgaea-6-defiance-of-destiny-review/ (Switch release; search summary only)
- C09 https://steamcommunity.com/app/1749750/discussions/0/4634860616374298345/ (2024-11)
- C10 https://store.steampowered.com/app/1749750
- C11 https://steamcommunity.com/app/1749750/discussions/0/3408677599655854838/ (2022-07 to 2023-10)
- C12 https://vaporlens.app/app/1749750/disgaea_6_complete (AI review summary, updated 2026-06-03; lead only)
- C13 Steam news feed: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1749750
- C14 https://steamcommunity.com/app/1749750/discussions/0/507318096807104345/ (2025-01)
- C15 Search results only: fearlessrevolution.com/viewtopic.php?t=20646, github.com/HybridEidolon/makaikit, github.com/Sean13128/Disgaea-Modding-Knowledge
