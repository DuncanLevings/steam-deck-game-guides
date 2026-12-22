# Phase notes: 33-golden-sword-and-ganon

Research pass 2026-12-21, from the library.

- **Tempered Sword.** DA-046: collect after any screen change; one-time service. ST-103 location east of Kakariko.
- **Golden Sword.** DA-047 (Pyramid fairy, Tempered → Golden). Crack on the Pyramid's left/west side (S002 13/TR chapter, EN-020). Honest answer: S001 (waterfall fairy), S002 (Pyramid).
- **Potions.** DA-018 Witch's hut Blue Potion 160; ST-015 hut east of the castle. S041: reload doesn't refill hearts/magic, bring a full-heal potion.
- **Copy.** zelda3 select_file.c `CopyFile_TargetSelectionAndBlink` lists both other slots, occupied or not; confirming the first option copies over (0x500 bytes). Copy onto an occupied slot 2 is fine.
- **Ending save.** MI-021/EN-040: the save is written at the staff roll, File 1 then loads on the Pyramid.
- **Ganon.** S001 (tower page and Bosses), S002 13.3, S002 wiki Bosses, S041 Bested Ganon. All agree: sword phases, four stomps, torches, stun then four silver arrows. S002's torch trick (relight bottom-left before bottom-right goes out) included. MD-022 (stronger Redux beams) left out: beams are class 1→2, and DA-009 says Ganon needs class 3 (Tempered slash) or higher, so it changes nothing here.
- **Coverage.** the-swordsmiths-brother + eq-tempered-sword (tempered); golden-wish + eq-golden-sword (golden); link-builds-a-treasure-hoard (new `-hoard`, split so each step holds one achievement); bested-ganon + boss-ganon (boss); the-golden-age (new `-ending`).
- **Skeleton changes.** Prep moved before the Golden Sword (the potion shop is on the Light World leg). New: `-hoard`, `-ending`.
- **Uncertain, not flagged.** The treasure-hoard achievement's exact condition (whether bomb/arrow capacity counts) isn't in S040/S041; the step's checklist lists capacities as something to check.
- **Verify.** None.
