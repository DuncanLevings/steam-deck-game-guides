# 00-setup and handbook 01-08: notes (2026-12-31)

## One mod setup for the three default mods (documents and source read, nothing tested)
- Any Aspect Ratio 1.2.0: files are dinput8.dll (Ultimate ASI Loader), DS3_ARFix.asi, DS3_ARFix.ini, all in Game (repo's AnyAspectRatioDecky/catalog.json); log DS3_ARFix.log. Launch option from its README.
- me3 v0.14.0 (github.com/garyttierney/me3, docs/ and crates/): starts the game through its own launcher under the game's Proton and prefix, needs no dinput8.dll. So no file-name clash (INFERRED from source). It is added as a non-Steam game with `launch -p`, WINEDLLOVERRIDES in front for the ASI loader (that the variable reaches the game this way: INFERRED; the command inherits its environment).
- me3 skips logos and blocks online by default; both mods do. The intro skip is turned off in the ini to avoid two patches in one place.
- me3's file map: a later package replaces an earlier one with the same path (mapping.rs, scan_directories). So drops goes last.
- Same save file as the normal entry (no `savefile` set).
- Shortcut method: Sekiro co-op guide docs/LINUX.md and jeefy.dev; "can't walk" from long paths: jeefy.dev, me3 issue 660 (reporter says fixed in 0.11).
- DS3 Pause: README at github.com/RetchERez/DS3-Pause. darksouls3-mod: its README and docs/mod_ds3.ini.

## Not settled
- Which files Improved Post-Processing and Max Drop Rate contain. Nexus refuses fetches; search excerpts say "internal post-processing parameters" and "locate the Game folder". Whether both hold Data0.bdt is unknown: the step tells the player to compare, drops wins.
- me3 issue 684 (open, v0.10.1, Windows): crash on the loading screen after the four cinders are placed at Firelink; progress is kept, start again and warp to Firelink. Belongs in 67 or 68 as a me3-only variant.
- Offline setting: "Launch Setting" from the Cinders wiki ("Play Offline") and the DS3 Pause README (Settings > Network > Launch Setting > Start offline). Wording conflict kept in the step.
- Xbox button list converted from the PlayStation one (systems.md 2).

## Conflicts
- Hollowing cures: systems.md 12 says Purging Stone and the statue leave the sigils; the brief says they remove them. Handbook only says not to use them in the first playthrough.
- Orbeck leaves after four area bosses (brief) or six kills (missables.md). Handbook uses four, the safe side.

## Handbook sources
systems.md 2 to 13, endgame.md 5 to 9, data.md boss table, find.mjs for prices. Burial gift list: nine gifts confirmed by a web search excerpt; only two are discussed.
