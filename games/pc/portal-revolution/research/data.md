# Game data

Portal: Revolution, Steam build 16912226, read 2026-12-24 with `source-notes/tools/` (git-ignored). Nothing is encrypted: `revolution/pak01_dir.vpk`, plain text in `resource/`, and entity text in the `.bsp` maps (version 25).

- DATA-01 Map order: `panorama/scripts/common/map-list.js`, 41 maps in 8 chapters, with chamber numbers. Names from `resource/revolution_english.txt`
- DATA-02 Achievements: 21 on Steam. 20 are `logic_achievement` entities in a map (Fingerprinter is five of them, REVO_GLASS_01 to 05). Just in Time comes from a script, `vscripts/revolution/conveyor/conveyor_spawner.nut`
- DATA-03 Commentary: 209 points in all 41 maps, in `maps/*_commentary.txt`. Their full text is in `resource/subtitles_english.txt`; it explains the intended solution of several chambers
- DATA-04 No challenge mode, bonus maps or difficulty setting in the menus or map list
- DATA-05 Controls: `cfg/controller_config/steam_input_manifest.vdf` lists the actions (both portals, zoom, crouch hold and toggle, jump, use, pause, console). It holds **no layout**, so which button does what comes from Steam and isn't known here
- Not decoded: which walls take portals. The tool made for Portal 2 finds nothing in version 25 maps

## Achievement triggers

| Achievement | Map | Fires when |
|---|---|---|
| Volunteer | sp_a1_begin | The red button behind the picture is pressed |
| Hired | sp_a1_final_test | The scan behind the timed run is finished |
| Fingerprinter 1 | sp_a1_cube_fling_intro | Touching the glass, chamber 1-6 |
| Fingerprinter 2 | sp_a1_bts_wind | Touching the glass |
| Just in Time | sp_a1_bts_wind | 16 cubes exist off the belt **at the same time**. A destroyed cube is taken off the count. New cubes come after 4 s, then 8 s, then 16 s each, so it takes at least about 3 minutes |
| Sending a Message | sp_a1_bts_wind_2 | A bomb touches the chamber sign |
| To the Surface and Beyond | sp_a1_end | Entering the lift |
| Refreshing Shower | sp_a2_paint_fizzler | **30 s** without leaving one shower. Guides say one minute. Being painted first is not checked by the trigger |
| Upgrade? | sp_a2_full_portalgun | Taking the upgrade |
| Pacifist | sp_a2_playground | Reaching the end of 4-9 with none of its 10 turrets ever tipped |
| Bullseye | sp_a2_tbeam_flings | The ball flies into the socket and stays 2 s. Picking it up or a miss cancels it |
| Endless Loop | sp_a2_double_fling | 5 passes through the loop **without landing**. Touching the ground sets the count back to 0 |
| Supply Chain Problems | sp_a2_double_fling | 15 presses of the cube button. Guides say 10 or more |
| Fingerprinter 3 | sp_a2_end | Touching the glass |
| Journey Complete | sp_a2_end | Seeing the spire up close |
| Still a Pacifist | sp_a3_vactube_intro | Leaving 5-1 with none of its 9 turrets tipped or destroyed |
| New Friends | sp_a3_vactube_lumber | Two seconds after the map loads, so at the **start** of chapter 6 |
| Two Times the Charm | sp_a3_vactube_lumber | Walking through the exit, going back and walking through it again |
| Captivating Looks | sp_a3_lake | **40 s** next to the mannequins without leaving. Guides say one minute |
| The Fun Solution | sp_a3_vactube_gelbending | Launch, floor, wall, floor, then the exit, in one go. Touching the starting floor sets the count back to 0 |
| The Boring Solution | sp_a3_vactube_gelbending | Reaching the exit without them |
| Fingerprinter 4 | sp_a3_vactube_hanging | Touching the glass |
| Let's Do This One Last Time | sp_a4_intro | Reaching the surface, at the **start** of chapter 7 |
| Fingerprinter 5 | sp_a4_finale | Touching the glass, control room 3 |
| Back to Bed | sp_a4_finale | The ending plays |

## Changed since the guides were written (January 2025 update, S009)

- **6-3** has a second exit door with its own button. Button 1 at the ledge opens door 1 and shuts door 2; taking the cube off does the reverse; the third floor button, behind door 2, opens door 3. The developers say the extra step is pushing the cube once more
- **6-7** cube dropper is easier to find
- **Control room 3** in the finale plays differently; its button platform is bigger
- Places where you could get stuck were fixed in Conveyors and Ventilators, The Spire Core and Spire Climb
