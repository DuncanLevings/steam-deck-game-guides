# Phase notes: 32-temple-of-time

## Evidence
- Route and rooms: ST-190–ST-194; S001 temple-of-time-walkthrough (zc-all.txt 1394–1487); S004 tot (both walkthrough sections read in full). Two sources throughout.
- Chest contents from data D_MN06 (collectibles.json chestsAll): key, map, arrows, red Rupee, Purple Rupees, L in room 3, T in room 5, Big Key room 6. Heart Pieces: data room 4 "Moving Wall Dinalfos Room" = S001 #39 (barrier room, coverage poh-39); room 3 "Armos Antechamber Statue" = S001 #40 (two statues, poh-40).
- Poes: data "Poe Above Scales" = poe-52 (Spinner-track Poe, with T); "Poe Behind Gate" = poe-53; owl statue Poe = poe-54 (any hour, RC-06).
- Owl statues: MI-020; S001 hidden-village, S004 tot. S001 corners (HD Normal SE = Heart Piece, SW = Poe) flipped to Hero Mode (SW Heart Piece, SE Poe) with a variant.
- Ooccoo letter: MI-002/MI-070 (R02A: any Ooccoo warp Goron Mines to ToT).
- Breakables: MI-073 (R02A), info line only, nothing collectible depends on them.
- Boss: DF-035; S001 and S004 boss sections agree (arrow to eye, Rod statue punch x3, eye remnant).

## Decisions
- Central platform wedge: rotation direction flips in Hero Mode, so the text says "one way sinks, the other raises" instead of a direction (no variant needed).
- Ooccoo fallback is a `missable=` step (deadline wording) placed right after Ooccoo appears.

## Coverage mapping
letter-03 -> 32-temple-of-time-ooccoo-letter (fallback only; the primary step is phase 09's Goron Mines warp)
item-dominion-rod -> 32-temple-of-time-darknut
stamp-letter-l -> 32-temple-of-time-stamp-l
poe-52 -> 32-temple-of-time-poe-and-stamp-t
stamp-letter-t -> 32-temple-of-time-poe-and-stamp-t
poh-39 -> 32-temple-of-time-heart-pieces
poh-40 -> 32-temple-of-time-heart-pieces
poe-53 -> 32-temple-of-time-gate-poe
hc-armogohma -> 32-temple-of-time-boss
poh-32 -> 32-temple-of-time-owl-statues
poe-54 -> 32-temple-of-time-owl-statues

## Cross-phase
- Assumes phase 09 routes one Ooccoo warp (letter-03 primary there).
- Assumes phase 31 filled bottles in Castle Town.
