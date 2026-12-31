# Databases: sources, conflicts, open points

Written 2026-12-30. 106 spells, 122 rings, 56 boss weapons, 41 bosses. Rebuild: `fill-db.mjs` and `fill-bosses.mjs` in `source-notes/tools/`; add `-n` to only compare. They check prices, nearest bonfires, containers, sellers, second-playthrough sources, phases and empty fields against the decoded tables.

## Boss words
- Weak: the one or two lowest elements if 7 points or more below the next, weapon types at 1.1 or more, bleeding at 20 or less. Resists: elements at 44 or more ("strongly" from 70), weapon types at 0.85 or less, poison and bleeding from 90 ("almost immune") and 100 ("immune").
- No weapon-type factors in the tables: Royal Rat Authority, Prowling Magus, blue Smelter Demon, the three explorers. Skeleton Lords: known for one of the three, used for all.
- The explorers show other names in this mod: Rhoy (Graverobber), Durgo (Cerah). Matched by name id.

## firstSeen
- Moonlight Greatsword (weapon): 74, not 45. Ancient Dragon (boss): 63, not 43. In both cases the earlier phase covers the achievement of the same name.

## Conflicts
- Ring of Life Protection lies in Harvest Valley (18) and Flash Sweat in Iron Keep (21); the outline collects them in 47 and 26. Both sources are named.
- Forbidden Sun in 41 needs a Fragrant Branch, which the "4 to spend" list leaves out. Navlaan gives it without one.
- The loose chariot horse in Drangleic Castle is gone from the spawn table. Gower's Ring comes from a Drakekeeper there.
- Repair's chest: no petrified lion in front any more. Dispelling Ring+1: the way is open, no wall to blow up.
- Soul costs of hexes are halved: fixed costs written in the effects. Climax still spends everything held.

## Unmodded wording kept
- Ring effects: the only effect-side change in the ring table is one value on the King's Ring, meaning unknown. Everything else there is durability.
- Place words such as "up a ladder" are kept only where the object has not moved. Moved or new pick-ups name the area and nearest bonfire.

## Open
- Which hand each Illusory ring hides is from the unmodded guide; the item text only says "certain equipment".
- Awestones offline (Vanquisher's Seal): no proven source, see `items.md`.
