# Missables and deadlines: The Minish Cap (GBA, USA)

Original summary, Stage 2, 2026-12-25, stages agent. Claim IDs `MI-nnn` are permanent. Sources as in `stages.md`; S006 is a Zelda Dungeon forum list, S007 is search-result summaries of pages that refused access (leads only). Grades: **2+ sources**, **1 source**, **lead** (not read in a source, or inferred).

## Summary

One reward is confirmed permanently missable: **the Light Arrows**. The other permanent line is the **library closing** when the Four Sword is restored, where the only things said to be lost are minor. Kinstone fusions, heart pieces, containers, scrolls, bottles and figurines are all reported obtainable afterwards.

## Permanent

| ID | What | Deadline | Sources | Grade |
|---|---|---|---|---|
| MI-001 | **Light Arrows** (Gregal). Fuse with the Stranger, use the warp by Link's house, pull the ghost off Gregal with the Gust Jar (also gives 100 shells). He hands over the Arrows on a later visit. If not rescued he dies | Sources: before the first ride to the Cloud Tops (ST-141). **Data (reconcile.md R02):** the sick Gregal and the ghost stay in Wind Tribe Tower 2F until global flag `WARP_EVENT_END` is set, which happens on entering the tower once all five Mysterious Cloud fusions have made the tornado; after that he is gone unless healed. The Arrows are given only after that point, on the first talk. Route keeps the sources' earlier deadline as a safety margin | S001 palace-of-winds > 5.6; S002 veil-falls, r-kinstone-fusions; S003 gear-upgrades, source-of-the-flow; S005; S006; decomp `src/roomInit.c` WindTribeTower, `data/scripts/cloudTops/script_Gregal*.inc` | 2+ and data |
| MI-002 | **Hyrule Town library closes.** Anything only inside it goes with it | Restoring the Four Sword (ST-170) | S002 r-golden-enemies, completing-the-four-sword; S003 kinstone-fusion | 2+ (the closure) |
| MI-003 | Frozen chest (100 Mysterious Shells, needs the Lantern) | **Not tied to the library (reconcile.md R10):** it is in the Hyrule Town Minish cave network (decomp room `HyruleTownMinishCaves_WestFrozenChest`, flag 21), whose only exits lead to two Minish-size holes in the town itself, not the library. No data reason it closes | chest: S003 royal-crypt, ROM scan; loss claim: S007 only | treated as not missable. Shells are renewable; take it after the Temple of Droplets |
| MI-004 | 50 Rupees from the bookshelf Minish after the books | **Data (reconcile.md R10):** the bookshelf Minish's extra entity list loads only while the Flippers quest is running and before the Flippers are owned, so the gift belongs to that quest, not to the library closing. A separate 50-Rupee pickup lies in the Flippers room of the town Minish caves (flag 19) | reward: S001 4.1, S002 flippers; decomp `src/roomInit.c` LibraryBookshelf | collected on the normal route; not a 100% item |

## Closes there but recoverable

| ID | What | Note | Sources |
|---|---|---|---|
| MI-005 | Librari's fusion (Golden Octorok in the Wind Ruins) | Not offered in the library after the Four Sword, but he can be fused with at Lake Hylia later. Simplest to do it in the library anyway | S002 r-golden-enemies; S003 kinstone-fusion |
| MI-006 | Music House heart piece (PoH 44) | 130 figurines before beating Vaati; sources say all 136 after the credits, but the data (decomp `sittingPerson.c`) checks figurines 1–130 only, before or after. Nothing lost | S002 r-figurines, postgame; S003 carlov-figurines |

## Version trap (not this dump)

| ID | What | Note | Sources |
|---|---|---|---|
| MI-007 | European release: cancelling Eenie's fusion and leaving the area can lock the Goron quest (fourth bottle, Mirror Shield) | The owner's ROM is USA; reported fixed or absent in the US build (S007, lead). A step may still say to finish it in one go | S002 r-goron-quest (Europe only); S007 |

## Checked and not missable

- Figurines: S002 states none is lost for good; ten need a particular fusion or talk first. Six appear only after the post-credits save. [S002 r-figurines; S003 carlov-figurines]
- Mirror Shield: post-game only. [S001, S002, S003]
- Heart Container 6 and the schoolyard piece need the Four Sword, so they open late rather than close. [S001 6.3; S002; S003]
- Bombs vs Remote Bombs: swap back at Belari at any time. [S001 5.1; S002]
- Great Fairy wrong answers cost ammunition only; retry. [S001 2.3; S002]
- Golden enemies exist only after their fusion; no deadline reported. [S002 r-golden-enemies]
- Random-partner fusions can change who offers them; the reward is not reported lost. [S002 r-kinstone-fusions]
- Kinstone pieces stop dropping after the Tingle Trophy: all 100 are done by then. [S002 postgame]

## Open questions for the data check

1. **Resolved (R02):** Gregal's list is two random slots and no fixed fusion. Shared fusions can be drawn by any of 61 fusers, so his death blocks no fusion.
2. Anything besides MI-003 and MI-004 inside the library: no placed item is in the library rooms (ROM scan); still open whether any NPC gift there is lost. Low stakes.
3. **Resolved (R03):** the container object deletes itself only if its own pickup flag is set, and reappears whenever the boss-defeated flag is set, so it waits in the boss room for a later visit (Link must be full size to take it). Decomp `src/object/heartContainer.c`. Still take it before the warp.
4. Whether chests in Dark Hyrule Castle and the pre-Vaati state remain after the post-credits reload (no tracked collectible is inside it).
