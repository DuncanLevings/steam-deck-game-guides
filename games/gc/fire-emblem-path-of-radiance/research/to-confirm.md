# To confirm

Open items. None blocks a step.

- **Which clears count towards Oliver:** every source says three full playthroughs; none says whether lower difficulties count. The replays use Difficult, which is safe either way.
- **Whether Ch 12 already counts as a shared map for Jill and Mist.** The guide counts from Ch 13 and has two maps to spare.
- **Save slot count (five):** weak sources only (`device-compat.md` DC-09). Seen on the first save.
- **Device checks on the Deck:** R4 switching, sleep and wake, reset, exit (`device-compat.md`). Only the owner's Deck can answer these.

## Resolved 2026-12-24

- **Saving between Chapter 17's four maps:** yes. The RetroAchievements guide says so outright, and the game's save list has labels for "Stg2", "Stg3" and "Stg4" (common.m, FM_PART2 to FM_PART4). No shop or base in between (LP part 30, wiki).
- **Between the two Ch 27 maps:** no save, no base, no preparations. The second map's script has no preparation stage and the save list has no label for it. If Ike dies, the castle map starts again (wiki; a GameFAQs thread agrees).
- **A unit set down after a rescue** can't act until the next turn, unless a heron sings (wiki, "Rescue (command)").
- **Bonus EXP:** every turn limit, amount and penalty is now read from the chapter scripts (`tools/bexp.cjs`). Ch 7 is 11 turns; Ch 17 is 30 turns over all four maps; Ch 22 loses 30 per turn, not 20.
- **Rhys's joining stats:** the disc holds his level 1 values; he gets three random level-ups before he joins at level 4. The wiki gives the ranges.
- **Trial Maps:** units gain no EXP and used weapons come back on each load (LP part 80). Bonus characters need playthroughs from New Game to the end, not repeated final maps (LP part 81).
- **"Tough Love":** Prologue. When Ike has no weapon left in his inventory, Mist walks up, scolds him and hands the practice sword back (script C01 fn7).
- **"Dialogue Route":** only Ike, Zihark and Stefan have their own exchange with Homasa; every other sword user gets the shared line (script C20 fn94 to fn103).
- **Volke's price in Ch 19:** nothing on top. He takes his fee out of the 50,000G the scene already gives him (C20 ending text). The player keeps 70,000G.
- **Ch 16 thief on Difficult:** turn 6 (script C17 fn24: only Normal waits for turn 9).
- **Jill with Lethe:** an A support needs 10 shared maps, which can't be reached by Ch 20 (S004 FAQ and support table). Mist is the only real option.
