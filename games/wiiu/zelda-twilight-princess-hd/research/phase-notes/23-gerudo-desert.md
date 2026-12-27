# Phase notes — 23-gerudo-desert

Research pass 2026-12-26 (batch 23–30), library and game data only. No web lookups.

- Route: S001 `gerudo-desert` (zc/w-gerudo-desert.txt) and S004 `gerudo` (zco/txt/gerudo-desert.txt) agree on order: Telma → Auru (watchtower) → Fyer → south desert Poe and dig cavern → Dayflies → mesa ledge (Peahat, Shadow Beasts, Poe, bridge piece) → stamp R → north basin Bullbos → skull ledge Poe, cavern Poes, Sad Midna → Golden Wolf → path Poe → camp key → roast PoH → King Bulblin → camp and forecourt Poes. S002 thin (gerudo-desert.txt), used only for order.
- All directions flipped from S001/S004 (RC-00). S050 poe-souls confirms the skull ledge is north-west in Hero Mode and poe-35's turn is right in Hero Mode. Data: Sad Midna stamp in D_SB07 room 2 with the two Gerudo Desert Rock Grotto Poes (= skull cavern); stamp R = Gerudo Desert West Canyon Chest (F_SP124, GC west = Hero east).
- Night-only per RC-06: desert east (poe-30), north peahat (poe-31), above Cave of Ordeals (poe-34), outside Bulblin Camp (poe-35), Bulblin Camp (poe-36), outside Arbiter's Grounds (poe-37); cavern Poes any hour. Step text tells the player to come back after dark.
- Howling Stone for Mortal Draw is in phase 21; step gives the fallback if it was skipped.
- King Bulblin: S001 "three full hearts" per hit on Normal → about six in Hero Mode (DF-002). Tactics S001 + S004.
- Roast: MI-012 kept as `missable` + `verify`, taken before the gate (both readings covered).
- Magic Armor suggested only as optional for the duel (drain while worn, RC-15).
- Fyer flight free with the memo (S001). Castle Town Malo Mart prices from zc/guides_shops-and-prices (Red 15, Blue 50).

## Coverage mapping

poe-30 -> 23-gerudo-desert-south-poe-and-cavern
bug-dayfly-male -> 23-gerudo-desert-dayflies
bug-dayfly-female -> 23-gerudo-desert-dayflies
poe-34 -> 23-gerudo-desert-bridge-piece
stamp-letter-r -> 23-gerudo-desert-bridge-piece
poe-31 -> 23-gerudo-desert-north-ledge-poes
poe-32 -> 23-gerudo-desert-north-ledge-poes
poe-33 -> 23-gerudo-desert-north-ledge-poes
stamp-sad-midna -> 23-gerudo-desert-north-ledge-poes
skill-mortal-draw -> 23-gerudo-desert-mortal-draw
poe-35 -> 23-gerudo-desert-mortal-draw
poh-33 -> 23-gerudo-desert-roast-heart
poe-36 -> 23-gerudo-desert-last-two-poes
poe-37 -> 23-gerudo-desert-last-two-poes

## To confirm

- **Question:** Can the roast Bullbo Piece of Heart still be taken after King Bulblin's fight burns the camp? **Tried:** S001 (no deadline stated), S004 (take it first), R02A/R02B (silent); data (event reward, no placed record). **Untried:** decomp event flow for the roast actor. **Blocked:** none; play check. (MI-012)
- **Question:** Where does a load put you after saving in the Bulblin Camp? **Tried:** library (no source states it). **Untried:** play. **Blocked:** none. The step only says walk back to the gate.
