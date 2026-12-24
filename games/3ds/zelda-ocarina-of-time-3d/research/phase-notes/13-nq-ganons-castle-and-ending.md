# Phase notes — 13-nq-ganons-castle-and-ending

Research pass 2026-12-24 (batch nq2), from the library.

- Route: ST-190 to ST-193, ST-269, ST-284; S002 `ganons-castle.txt` and S001 `Ganons_Castle.txt`, `Ganon_Ganondorf.txt`. Missables MI-002, MI-030, MI-031, MI-034; EG-032; SY-142.
- Unlock messages: the owner's cartridge message file (S220, `romfs/message/us/us.qm`, searched by keyword 2026-12-24) has an "unlocking Master Quest, saving" message and a "Master Quest can now be played" message. The step paraphrases them as the done condition. Title-screen choice and separate slots: S002 (ending), MI-001.
- Decisions:
  - Shadow trial first (Golden Gauntlets for Fire and Light). Fire Arrows come from phase 08.
  - Double Defense skipped: optional on this file, which counts for nothing.
  - Trial door colours: S001 says the beams match the medallions; the colour names are the medallions' own.
  - Ganon: Hammer on the tail before the Master Sword is back (S002, ST-192), Light Arrow to the face (S001).
  - Ending step: `missable` plus a list of what not to do (reset, Restart, close, sleep, switch away). The Q-M1 question (what an early reset does) stays open; the route avoids it.
- Verify:
  - `13-nq-ganons-castle-and-ending-save`: where a save made inside Ganon's Castle reloads on 3DS. N64 code (S200) says the Ganon's Tower entrance; unchecked on 3DS (MI-030, Q-M2). To be confirmed while playing.
- est 90m to 115m.
