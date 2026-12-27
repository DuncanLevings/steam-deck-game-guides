# Twilight Princess HD: missables and deadlines

Original summary, Stage 2, 2026-12-26, stages agent. Source IDs as in `stages.md` (entries in `source-notes/manifest-stages.md`). Claim IDs MI-nnn are permanent. Where a claim conflicts with decoded game data, the data wins.

Grades: **2+** two or more sources, **1** one source, **lead** not established (`verify`).

## Summary

No collectible or upgrade was found that can be lost for good in a normal HD Hero Mode file. The one permanent choice is made at file creation (Hero Mode). The real risks are temporary lock-outs, one one-way section, wasted Rupees, activities that restart on leaving, and one possible save softlock. For Heart Pieces, Poe Souls, Golden Bugs and stamps, S004 states outright that none is lost for good (hearts, poes, bugs, stamps pages) and S001 agrees by its collect-later text. Possible exceptions: Ooccoo's letters (MI-002) and the camp Heart Piece window (MI-012), both unconfirmed. Settled (owner pastes): Ooccoo's two letters can be missed for good (MI-002, MI-070); the camp window stays unconfirmed. Final pass (2026-12-26): the roast Heart Piece can't be lost (MI-012). Lead for the data pass: check one-time chest and flag behaviour in dungeons.

## Permanent

| ID | What | Deadline | Sources | Grade |
|---|---|---|---|---|
| MI-001 | Hero Mode must be chosen when the file is created; it cannot be changed afterwards | New file | S001 versions-and-differences; S003 s26 | 2+ |
| MI-002 | Ooccoo's two letters (only matters for a full letter list) | S004: first needs Ooccoo taken in the Forest Temple without warping out there, collected from the postman after Diababa; second needs one Ooccoo warp-and-return in Goron Mines before Fyrus. Do both at those visits. Settled: Zelda Wiki names these two as the only missable letters. First: obtain Ooccoo in the Forest Temple and do not warp out with her; it comes after the dungeon. Second: obtain and use Ooccoo in any one dungeon from Goron Mines to Temple of Time, so Goron Mines is the first chance, not the only one [R02A Twilight Princess, Letters]. No `verify`; no HD note on the page. | S004 letters; S001 death-mountain (first letter only) | lead. `verify` Partly settled: the HD letter table has two Ooccoo letters, each with its own trigger flag; the triggers are not decoded [D00]. Relay R03. Settled: conditions now 2+ (S004 and R02A); `verify` dropped. |

## One-way or points of no return

| ID | What | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-010 | Final battle | The last door leads through all Ganondorf phases. Save before it. After the credits the game returns a save from before the fight, so nothing is lost. Whether Hyrule Castle's own chests stay reachable from that save is not stated: take the two castle stamps before the boss door. S004: no free post-game, reload puts you before the final fight. | S001 hyrule-castle-and-ganondorf-battle; S004 castle | 2+ |
| MI-011 | Palace of Twilight | Possibly no way back to the overworld until Zant falls (C-01). Finish STAR game 2, the Double Clawshot pickups and any errands first | S001 palace-of-twilight-walkthrough (against: S002 palace-of-twilight) | lead. `verify` Settled: not one-way; the entrance room has an exit to the Mirror Chamber (stages.md C-01) [D00]. |
| MI-012 | Bulblin Camp roast Heart Piece | S004 says take it before opening the King Bulblin gate because the area changes afterwards (the camp burns). Its own hearts page says no Heart Piece is lost for good. Take it first; data decides if it can be lost. Settled: not listed on the missables or unrevisitable pages [R02A; R02B]; silence only, still `verify`, route unchanged. | S004 gerudo (S001 gerudo-desert shows the piece, states no deadline) | lead. `verify` Data: the roast is an event reward, not a placed record, so the stage files can't show a deadline. Taking it before the gate covers both readings; relay R02 asks. **Settled (final pass):** not losable. It is the `Obj_rw` object in F_SP118 room 1's base actor list (all layers); its code respawns the piece if it was dropped and not taken [D00; D01 `d_a_obj_rw.cpp:370-377`]. |

## Closes for a while, recoverable

| ID | What | Window | Sources | Grade |
|---|---|---|---|---|
| MI-020 | Temple of Time entrance-hall owl statues (Heart Piece #32, Poe #52) | The Rod loses power on leaving. Take them while still in the past after Armogohma, or come back after Shad restores the Rod | S001 hidden-village, heart-pieces (lists #32 among pieces that wait for the restored Rod); S002 temple-of-time; S004 tot, city (take them before leaving, while the Rod works) | 2+ for the action, 1 for "recoverable" |
| MI-021 | Items needing a later tool (Goron Mines high chest, Kakariko Gorge Double Clawshot chest #9, Faron and Eldin Bridge statue pieces, etc.) | Return once you have the tool | S001 goron-mines, heart-pieces, palace-of-twilight-walkthrough; S004 stamps, hearts (hearts page: none is lost for good) | 2+ |
| MI-022 | Cave of Ordeals floor 31 needs a powered Dominion Rod, which it lacks between the Temple of Time and the Sky Book | Attempt after the Sky Book, ideally after City in the Sky (floor 41) | S001 cave-of-ordeals, hidden-village; S003 cave-of-ordeals (rod needed); S004 cave (item gates) | 2+ for the gate, 1 for the window |
| MI-023 | Hidden Skills come in a fixed order whichever stone you use: Ending Blow, Shield Attack, Back Slice, Helm Splitter, Mortal Draw, Jump Strike, Great Spin. A skipped one can be taken later, but blocks the ones after it | No deadline | S001 collectibles/howling-stones; S003 hidden-skills; S004 skills | 2+ |
| MI-024 | Cannot warp out from inside the Hidden Village; the Great Spin howl needs you to leave and return as a wolf | While in the village | S001 hidden-village | 1 |

## Restarts if you leave (nothing lost)

| ID | What | Sources | Grade |
|---|---|---|---|
| MI-030 | Cave of Ordeals: any exit restarts at floor 1; later runs have more enemies on some floors | S001 cave-of-ordeals; S003 cave-of-ordeals; S004 cave | 2+ (harder reruns: 1) |
| MI-031 | Hidden Village Bulblin fight resets if you leave; the cat hunt count resets if you enter Impaz's house. S004 adds: howling at the village Howling Stone also resets the cat hunt. | S001 hidden-village; S004 city, side | 2+ |
| MI-032 | Hidden Village Cucco Leader Heart Piece: pick it up before leaving or repeat the game | S001 heart-pieces; S004 side, city | 2+ |
| MI-033 | Escort wagon restarts if it burns too long; Malo Mart water barrel must be refetched if it breaks or cools | S001 lake-hylia-side-quests, collectibles/malo-mart; S003 s13 | 2+ (wagon), 1 (barrel) |

## Waste and traps

| ID | What | Sources | Grade |
|---|---|---|---|
| MI-040 | **Sky Cannon room save softlock.** S002 warns some versions can trap you if you save and quit during the cannon-room part. Reports outside the captured sources say it was fixed in later original-release prints; nothing found about HD. Rule for the guide until settled: do not save from entering Renado's basement with the completed book until the cannon has left Kakariko. To be confirmed while playing. `verify` | S002 temple-of-time; search summaries only for the fix (not captured); S004 (silent: its city chapter gives no save warning) Settled: the Zelda Wiki Sky Cannon page says nothing about a softlock or any HD change [R02C]; still `verify`, rule unchanged. | lead |
| MI-041 | Rupees that do not fit the wallet are lost in HD (S001). S002 says a chest is put back if the wallet is full (Link's basement chest). Either way, turn in a Golden Bug early and spend before big chests. See C-03 | S001 versions-and-differences; S002 death-mountain; S004 bugs (only says overflow from Agitha is lost) | lead for chest behaviour Settled for chests: HD's message bank has the put-back lines for a chest Rupee that doesn't fit, so the chest stays and can be reopened [D00 zel_00 messages 1605-1608]. Loose Rupees and NPC payouts over the cap are lost (S001, S004). |
| MI-042 | Charlo takes no more donations once 1,000 Rupees are given; nothing to gain beyond the Heart Piece | S001 lake-hylia-side-quests | 1 |
| MI-043 | Bring an empty bottle to Cave of Ordeals floor 50 | S001 cave-of-ordeals; S003 cave-of-ordeals; S004 cave | 2+ |
| MI-044 | Using the Sinking Lure with Hena as guide gets it confiscated and ends the trip; rent the canoe alone. It can be fished up again is not stated | S001 collectibles/fishing-guide; S004 fishing page (Hena takes the lure) | 2+ |
| MI-045 | A wooden shield burns (Goron Mines fire); the Ordon Shield is then gone and a Wooden or Hylian Shield must be bought. Hylian Shield is permanent | S001 death-mountain; S003 s10; S004 dmgm, equip Settled: Ordon Shield loss confirmed; the bought Wooden Shield works the same [R02A Twilight Princess, Ordon Shield]. | 2+ |

## Version traps

- **MI-050** Sera's cat takes the first fish in HD, the second on GC/Wii. [S001, S003; S004 ordon]
- **MI-051** 12 Tears of Light per province in HD, 16 on GC/Wii. [S001, S003; S004 forest]
- **MI-052** Miiverse stamp chests exist only in HD; stamps are still collectable although Miiverse closed. [S001 collectibles/miiverse-stamps; S003 whats-new (50 stamps); S004 stamps]
- **MI-053** HD wallets: 500 / 1,000 / 2,000. Original: 300 / 600 / 1,000. [S001 versions-and-differences; S004 equip]

## Checked and not missable

- **MI-060** Coro's bottle of oil: can be bought later. [S001 twilight-faron-woods; S002 faron-woods-twilight-realm; S004 forest]
- **MI-061** Faron swamp cave Heart Piece #2: can be taken after the Twilight. [S001]
- **MI-062** Golden wolf spots: "you can come back for it later". [S001 collectibles/howling-stones]
- **MI-063** Fado's goat Heart Piece, Charlo, Malo Mart donations (paid in instalments), Agitha's bugs, the Fishing Hole bottle: no deadline stated by any source. [S001]
- **MI-064** STAR game quivers: the second game needs the Double Clawshots; no loss stated for playing the first late. Play it in order anyway. [S001; S004 equip, letters]
- **MI-065** Ilia's memory chain has no timer; only the Stalhounds are night-only and repeatable. [S001 hidden-village; S002 temple-of-time; S003 s22; S004 city] ("repeatable" is inference: `verify` not needed for routing, no step depends on it)
- **MI-066** Shad's postman letter does not arrive until all six statues are done; recheck the map. [S001 hidden-village]
- **MI-067** Golden Bugs, Poe Souls, Heart Pieces and stamps stay collectable after their dungeon or region. [S004 bugs, poes, hearts, stamps; S001 collectibles/heart-pieces]

## Conflicts

- **C-03** Full wallet and chests. S001: a Rupee that does not fit is lost. S002: you put it back in the chest and can return. HD may differ by pickup type (chest or loose Rupee). `verify` from data or play. To be confirmed while playing. Settled: chests put the Rupee back (MI-041) [D00]; no `verify`.

## Added from owner pastes

Zelda Wiki lists (S062, S063); neither marks an HD difference.

| ID | What | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-070 | Ooccoo's two letters are permanently missable | Deadlines as in MI-002: first is lost by warping out with her in the Forest Temple (or not taking her); second needs at least one Ooccoo warp by the end of Temple of Time | R02A Twilight Princess, Letters | 1 (first letter also S004) |
| MI-071 | Castle Sewers, the roof and Princess Zelda's tower room close for good | Visited in the opening and again after Zant wounds Midna; once you leave with Midna healed they cannot be re-entered, even after the castle barrier is broken. No item in `coverage.json` is named for these areas | R02B Twilight Princess | 1 |
| MI-072 | Yeto's earlier soups are replaced | Simple Soup is gone once he makes Good Soup, Good Soup once he makes Superb Soup. Not a 100% item | R02A Twilight Princess, Soups | 1 |
| MI-073 | Temple of Time breakables stay as you leave them | Gates, walls, Pathblades and Beamos not destroyed on the statue's way down cannot be destroyed later; nothing collectible depends on them | R02A Twilight Princess, Temple of Time Destructible Objects | 1 |
