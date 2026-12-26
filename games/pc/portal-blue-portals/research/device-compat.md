# How it runs on the Steam Deck

Researched 2026-12-25. Not tested by the owner. **No report of this mod on a Steam Deck was found.**

- **Still works after Portal's engine change:** Portal moved to a newer engine base in May 2025. A full playthrough of the main campaign and Extended Play was published on 2025-09-20 and one bonus map on 2025-10-16 (S-V1, S-V7, S-V11), so the mod most likely runs on current Portal. Recording dates aren't stated
- **Files it needs:** the mod mounts seven archives from the Portal folder. Five exist under the same name in Portal build 19017868. `portal_english` is now called `portal_sound_vo_english` and `portal_lv` is absent, so some of Portal's own voice lines may be silent. The mod's own voices are in its own folder (DATA-01)
- **Installing on SteamOS:** Steam reads mods from the `steamapps/sourcemods` folder. Reports from 2022 conflict: one player says the folder works once a Proton version is forced, another says it doesn't work at all (S-D1)
- **Fallback:** start Portal itself with the launch option `-game` and the mod folder's path written with Proton's drive letter, `Z:`. One player got another Source mod running that way (S-D1)
- **Portal itself:** Verified by Valve, ProtonDB Platinum from 271 reports (../../portal/research/device-compat.md)
- **Controls:** the mod sets its own Xbox controller layout at start: triggers fire, A jump, X use, left stick click crouch (toggle), right stick click zoom, D-pad down hint, D-pad up and right bumper switch devices. No button for quicksave (F6) or quickload (F9) (DATA-02)

## Open

- Whether it starts on the Deck at all, and which of the two ways works
- Whether the hint button works: it uses a console command that is marked as a cheat in the engine
- R4 switching, sleep and wake
