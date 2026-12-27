# Game data: Prepare to Die Again 9.4.2

- **Files:** the owner downloaded 9.4 (sha256 afbf7985...) and hotfix 9.4.2 (sha256 5be194d2...) on 2026-12-26. Unpacked to source-notes/files/ without the two DLLs, models, animations, sound and video. The hotfix (7 event files, 2 maps, the parameter file) is laid over 9.4, as the readme's install does.
- **Decoded:** 38 of 38 parameter tables with the original's column definitions, English text, 17 map layouts, 18 event files (1,540 events), dialogue scripts. Tools and output are private in source-notes/.
- **Vanilla comparison:** the base guide's decoded install.
- **Test chest:** a Firelink treasure at (-38,-55,104) holds every key and ember. It is a developer leftover, not a source.
- **Checked by a second look (2026-12-26):** 16 coin sources, 47 rare weapons, 66 counted spells all with a source and unchanged achievement flags, coloured slabs, the Four Kings event for the Reaver, run counters (event 11812010 tests 0, 11812030 tests 1, 11812050 follows a flag for the fourth run).
- **Not in the files:** how enemies grow from run 3 on; whether paid coffins, dream wins and the contract carry into the next run; anything the two DLLs do.
- **Player text rule:** ids, coordinates and flags stay in research files only.
