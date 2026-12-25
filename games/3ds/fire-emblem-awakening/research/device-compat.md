# Device compatibility: Awakening on Steam Deck

Azahar itself was researched for Ocarina of Time 3D: [shared findings](../../zelda-ocarina-of-time-3d/research/device-compat.md). They apply here unless noted. Nothing is tested on the owner's Deck yet.

| ID | Finding | Source |
|---|---|---|
| DC-01 | Use the Azahar 2127.1.1 AppImage, pinned. SHA-256 0338235f2391744ec4ce11b624e5d4b1ff59b344175f91d5e7d7c2c65fd59641 | shared DC-001 to DC-003 |
| DC-02 | The owner's `.3ds` runs as it is, once unzipped | DAT-01, shared DC-010 |
| DC-03 | A full playthrough is reported on a Windows PC with the OpenGL renderer. A phone player also finished it on OpenGL with a few crashes. Neither is a Deck | S003 |
| DC-04 | One RetroDeck user reports severe slowdown in this game on a Deck. **Main open risk.** Test Vulkan and OpenGL, at native and 3x resolution, before starting run 1 | S004, survey extract only |
| DC-05 | **Soft reset: L + R + Start (or Select).** Fallback: Azahar's Restart | S008 |
| DC-06 | Turn off EmuDeck's controller template: Select + L1 and Select + R1 are save-state shortcuts, too close to the reset combo | shared DC-041 |
| DC-07 | Leave R4 for the guide. L4 swaps the screens, holding L5 restarts. No save-state, speed or layout shortcuts | shared DC-043 |
| DC-08 | Buttons cover all play. The lower screen shows unit details and battle numbers, so keep it visible: Large Screen, proportion 2 | S008, inferred |
| DC-09 | The mod goes in `load/mods/00040000000A0500/romfs` in Azahar's user folder | shared notes |
| DC-10 | The DLC `.cia` is installed once with File, Install CIA. It must be unencrypted; the owner's is. **Untested on the Deck** | DAT-03, shared DC-010 |

## 00-setup plan

1. Unzip the game and add it to Azahar 2127.1.1.
2. Set the renderer, layout and buttons. Clear every save-state shortcut.
3. Mod setup only: add the mod folder and start a fresh save. Check that Robin has Hit Rate +10, not Veteran. If not, copy the files again.
4. Run a speed test in the first battle. Change the renderer if it is slow.
5. Save, soft reset and load, to prove the retry method.
6. Install the DLC file. It can only be tested after Chapter 4, at the Outrealm Gate.
7. Start run 1 on Lunatic, Classic.
