# Steam Deck compatibility

Nothing here has been checked on the owner's Deck. `verified` stays false.

- **Rating:** Valve Verified; ProtonDB Gold, 106 reports (S5, read 2026-12-23).
- **Deck reports (S5):** several full or long playthroughs without crashes on Proton 9.0-4 and 10.0-3. One player held 60 fps with short drops while areas load; another locked 45 fps. One reported a single crash and one case of crackling sound after sleep in 17 hours.
- **Problems reported on other Linux PCs (S5):** very quiet dialogue, fixed by installing `dsound` with protontricks; occasional failure to start; slow area loads with an uncapped frame rate, helped by a 60 fps cap. One Deck player turned ambient occlusion off to stop shadow flicker.
- **Controls:** full controller support with two presets (S6). A Deck player prefers the classic preset for spell access (S5).
- **Skip the intro videos:** launch option `-nostartupmovies` (S6).
- **Saves:** `Documents\My Games\FableHD\saves` inside the Proton prefix, `steamapps/compatdata/288470/pfx` (S6). Steam Cloud's status could not be read from the page text.
- **Mods on the Deck:** FA Configurator needs the launch option `WINEDLLOVERRIDES="d3d9=n,b" %command%`. Combined with the intro skip: `WINEDLLOVERRIDES="d3d9=n,b" %command% -nostartupmovies`. Replacing `d3d9.dll` under Proton is untested here with DXVK, which supplies its own.
- **Install route:** build the modded folder on the PC, then copy the changed files to the Deck. Steam's "verify files" would undo them.
- **App switching:** no report found on freezing and resuming this game. Treat as `verify`; the R4 step tells the player to pause first.
- **Save discipline:** native PC game, so there are no emulator save states. No save-file restores (owner).
