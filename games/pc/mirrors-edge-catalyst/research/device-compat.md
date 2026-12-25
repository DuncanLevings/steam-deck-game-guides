# How it runs on the Steam Deck

Intake survey, 2026-12-24. Nothing here has been tested by the owner.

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
- **DC-07** **Conflict to settle in Stage 2:** whether BeatLink works together with the hosts-file fix. The fix blocks the address the game uses to find its server
- **DC-08** Saves sync through the EA app, not Steam Cloud (S004)

Not looked at yet: frame rate, graphics settings, sleep and wake, R4 switching.
