# Game data

Intake pass, 2026-12-25. Read only, from the owner's install, build 26768221 (Windows files). **The data is readable without a key.**

- **DATA-1 Archives:** `.vpk` version read by `source-notes/tools/lib.mjs`, adapted from the Half-Life 2 reader. Maps are inside `bms_maps`, not loose
- **DATA-2 Maps:** 110 `.bsp` files, version 20, entity text uncompressed. Every campaign map parsed. `tools/survey.mjs` lists them with their entity, achievement and autosave counts
- **DATA-3 Achievements:** 50 in Steam's local schema (`tools/ach.mjs`), the same number as the store. Many are placed in maps as `logic_achievement` entities, so their triggers can be traced. Kill and weapon counters are not placed there and probably sit in code
- **DATA-4 Partial counters in maps:** Prolific Popper events numbered 0 to 63, Post-Mortem Interval events 1 to 7, Questionable Ethics experiments 5 events
- **DATA-5 Difficulty (`cfg/skill.cfg`):** damage taken x0.5 / x1.0 / x1.5 and damage dealt x1.25 / x1.0 / x0.75 on the three combat settings. Menu names are Normal, Black Mesa, Hard (`crowbarcollective_english.txt`)
- **DATA-6 Puzzle difficulty:** Easy, Normal, Hard (`skill_puzzle`). **Does nothing in the campaign:** no map holds `logic_skill_puzzle`, the class that reads it
- **DATA-7 Saves:** autosave points in almost every campaign map after the opening ride. Quicksave is one slot in the menu text; manual saves exist too
- **DATA-8 Achievement blocks:** `server.dll` holds three reasons: Steam not running, commentary mode, cheats turned on in the session. None mentions mods. A lead, not proof
- **DATA-9 Button layout:** `steam_input/controller_neptune.vdf`, see device-compat.md
- **DATA-10 Triggers traced:** Proverbial Tinkerer, Resonance Procrastinator, Our Brains And Your Brawn, Permeable Infrastructure, Ethically Questionable, Stealth Technology, xen when, Orbital Trajectory, The Plan, Unquestionably Ethical, Post-Mortem Interval, PhD in Pacifism, Decathlon, Laser Immunization, Contest Propellant, Late for Work, Specimen GG, both endings. `tools/trace.mjs` repeats it
- **DATA-11 Per map:** items, weapons, enemies and next maps in `data/stages.txt`; buttons and what they drive in `data/digest.txt`
- **DATA-12 Protozoans:** 5, 12, 10, 8, 2 in Xen, 14 and 8 in Gonarch's Lair, 5 in Interloper
- **DATA-13 Reactor portals (c3a2g):** 02, 04 and 07 lead up, from the teleport targets

The Windows files were read. The Linux version should hold the same maps, unchecked.

