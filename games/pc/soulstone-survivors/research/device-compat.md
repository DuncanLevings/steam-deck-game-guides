# Steam Deck

Checked 2026-12-31. Not verified on the owner's Deck.

- **Rating:** Valve, Playable. Fails: button icons, on-screen keyboard, small text, cross-platform cloud saves. Passes: default controls and default performance.
- **Runtime:** SteamOS runs the native Linux build by default. Reports favour each side: native is often smooth, but players report unreliable D-pad menus and some crashes; Proton fixes the menus. Choose before starting the save.
- **Saves are separate.** Native: `~/.config/unity3d/Game Smithing/Soulstone Survivors`. Proton: `~/.local/share/Steam/steamapps/compatdata/2066020/pfx/drive_c/users/steamuser/AppData/LocalLow/Game Smithing/Soulstone Survivors`. One player lost a save of over 100 hours when switching, so back up first.
- **Old save:** the PC holds a 2023 early access save in slot 0. Valve says cloud saves don't cross platforms, but one player saw theirs appear on Linux. 00-setup checks the slots before starting.
- **Performance:** no measurement of version 1.x at high curses was found. Older reports (2022 to 2024) show drops late in a run. Plan: cap at 40 fps and lower effects.
- **Text:** no text-size option confirmed. Steam's magnifier (STEAM + L1) is the fallback.
- **Guide toggle:** nothing found on freezing, sleep or focus loss, except an old desktop report of the native build crashing when minimised. R4 use by the default layout not inspected. Pause the match before pressing R4.
- Sources: Valve's compatibility report, ProtonDB 2066020, Steam discussions, PCGamingWiki, developer news of 2025-02-13. Detail in source-notes/readers/mods-and-deck.md.
