# Game data

Portal Stories: Mel, Steam build 6522712 (`steam.inf` 2.0.0.1), read 2026-12-24 with `source-notes/tools/` (git-ignored). Entity text in the `.bsp` maps and the text in `resource/` and `scripts/` read without a key.

- DATA-01 Map order: `maplist.txt`. Advanced = `sp_` maps, Story = `st_` maps, 22 each with the same names; the credits map exists only as `sp_`
- DATA-02 Achievements: 28, all `logic_achievement` entities. Every one sits in the same map in both modes except the two endings
- DATA-03 Chapter menu: `scripts/extras.txt` lists all 5 chapters for Story mode and all 5 for Advanced mode. Chapter 5 starts at Core Access in both. Whether they are open before the first playthrough isn't in the file
- DATA-04 Chapter names: 1 "1952", 2 Extended Relaxation, 3 The Ascent, 4 Organic Complications, 5 Intrusion (`resource/basemodui_english.txt`)
- DATA-05 Oxygen timer in the finale: starts at the 4-minute call in Advanced, 6-minute call in Story
- DATA-06 No commentary points and no challenge mode in any map
- DATA-07 Controls: `cfg/joy_preset_1_sc.cfg` is a 2015 Steam Controller preset. It puts jump on the **right grip** and crouch on the left grip. Whether the Deck's default layout does the same isn't known
- Which walls take portals can be read from the map surfaces. Done for chapters 2 to 4 during the fact-check

## Achievement triggers (Advanced maps)

| Achievement | Map | Fires when |
|---|---|---|
| Welcome to Aperture | sp_a1_mel_intro | Story trigger after the train |
| Persistent | sp_a1_mel_intro | 11 locked doors pressed, each counts once |
| Testing the Waters | sp_a1_garden | Touching the lake. **Only in chapter 1**: the chapter 2 map has no trigger, although S001 and S002 pass on reports that it does |
| Long-Term Relaxation | sp_a2_garden_de | Waking up |
| Curious | sp_a2_past_power | 5 intercoms pressed, each counts once |
| You Shouldn't be Here | sp_a2_past_power | The wheel on the unsealed door has turned fully |
| Voices from Above | sp_a2_ramp | AEGIS speaks for the first time |
| Firefighting 101 | sp_a2_firestorm | The first fire is out |
| Beyond your Range of Hearing | sp_a3_junkyard | The line after the **10th** press on Virgil ends. Turning on the power cancels it |
| Electrocution | sp_a3_junkyard, sp_a4_finale | Touching live water. In the junkyard only after the lever |
| Back on Track | sp_a3_concepts | Virgil's line after the lift |
| Under the Stairs | sp_a3_concepts | Entering the hidden room |
| Deja-Vu | sp_a3_transition | A line after the third run |
| Ignorant | sp_a3_transition | The trap lift hurts you |
| Organic Complications | sp_a4_overgrown | The admin button, or 7 s after Virgil gets in by himself |
| Forever Alone | sp_a4_tb_over_goo | Picking up the companion cube |
| Single rainbow | sp_a4_two_of_a_kind | Reaching the spot on the hidden walkway. The talk doesn't have to finish, although S001 says so |
| Determined | sp_a4_factory | Walking through the exit door of the broken test |
| Burned in Goo | sp_a4_factory | Touching the laser anywhere along its line over the goo in the broken test |
| Back off Track | sp_a4_factory | The first door button behind the hole, or the one on the way to the office vent |
| Crushed | sp_a4_factory | The cube-button test door closes on you |
| In the Vents | sp_a4_factory | Passing through the office vent |
| Into Darkness | sp_a4_factory | The fall into the pit kills you |
| 2056 | sp_a4_core_access | **Looking** at the mural from inside the room |
| Shot | sp_a4_core_access | A save made on the turret range is **loaded**. Entering the range autosaves, so dying there does it |
| Welcome to my Domain | sp_a4_finale | Entering the AEGIS chamber |
| System Shutdown | sp_a4_finale | All server phases done, **before** the last climb |
| Story Shutdown | st_a4_finale | Pressing the final valve |
