# How it runs on the Steam Deck

Intake survey and Stage 2, 2026-12-24. Nothing here has been tested by the owner.

- **DC-01** Valve: **Playable**. Controls, button icons and default performance pass. Two warnings: the launcher needs extra interaction, and some text is small (S002)
- **DC-02** ProtonDB: Gold, 189 reports (S003)
- **DC-03** Needs the EA app, an EA account and online activation (S001). Players report it will not start with Wi-Fi off from the beginning (S007)
- **DC-04** Out of the box, many Linux players get a crash or endless loading, because the game looks for a closed EA server (S003, S004)
- **DC-05** Most repeated fix in 2026 reports (S003), including one from a Deck:
  - Proton Experimental
  - Launch option `PROTON_DISABLE_NVAPI=1 %command%`. Some also add `PROTON_NO_ESYNC=1 PROTON_USE_XALIA=0`
  - In the EA app installer choose Customize Setup and untick the desktop shortcut
  - Some also point `winter15.gosredirector.ea.com` to `127.0.0.1` in the hosts file
- **DC-06** Older fix, December 2024: Proton 8.0-5, and Wi-Fi off once the brightness screen shows (S007)
- **DC-07** Closed: the owner declined BeatLink, so its conflict with the hosts-file fix no longer matters
- **DC-08** Saves sync through the EA app, not Steam Cloud (S004)

- **DC-09** Speed: three Deck reports say 60 FPS. One used automatic medium settings, two a 10 W power limit (S003, 3 to 4 years old). One report from 2 years ago has heavy stutter and crackling sound
- **DC-10** Offline start, one Deck report, about a year old, on Proton 8.0-5 (S003): start once online and sign in, restart the Deck, start again with Steam offline but Wi-Fi on and tick the box to stay signed in. After that, without internet, switch the EA app to Offline Mode, then use the Steam button to reach its second window and confirm
- **DC-11** Offline, the EA app may say save data is missing. In that report the save was there and could be continued. Another report says saves sometimes disappear. Setup should include a copy of the save folder
- **DC-12** Leaving the game sometimes crashed SteamOS (S003, one report)
- **DC-13** Two other loading fixes exist: S016 deletes the save folder and the licence file, and S017 swaps in an unofficial file. Neither has Deck reports. Keep both out of the normal setup, and never delete a save without a copy
- **DC-14** Failures remain: two Deck reports from the last year never got past loading with any Proton version (S003). **The game may not run at all on the owner's Deck**

- **DC-15** Newest evidence: Proton Experimental of 10 June 2026 fixed a freeze on systems without an Nvidia GPU (S022). A Deck bug report that ran all year closed on 2 October 2026: playable again on Proton 11.0-2, SteamOS 3.8.28 (S023). The setup step now starts with Proton 11.0-2

## Setup order

1. Test on the Deck before any play: Proton 11.0-2 or newer, then Proton Experimental, the launch option, the installer choice, then the hosts line only if it still hangs
2. Medium settings, 60 FPS limit
3. Save copy, then one offline start

## No evidence found

Sleep and wake, switching to the guide with R4, and whether Dash stars save offline. The star total is stored in an online statistic (S010), so stars may not survive offline. The first Dash step will check this by restarting the game.
