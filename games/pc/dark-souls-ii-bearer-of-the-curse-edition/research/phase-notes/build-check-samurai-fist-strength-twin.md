# Build check: black-blade-samurai, fist-fighter, strength, twin-blades

Checked 30 December 2026 against decoded tables, `data/*.json` and the phases. Nothing was played.

## Held up
- All 48 brackets, both of the samurai's side roads and every stat reset add up (sum minus 53).
- Attack totals, requirements, prices and smithing costs. +7 and +8 on the black blade 3,520; axe +4 to +8 7,330; axe +9, infusions and +10 8,220.
- 70% load at 4 Vitality is 31.1. Black blade 12 and Falconer without helm 16.7.
- Stones by phase: shards 1 (02) and 3 (03), one more on the roof; large shards 2 (05), 1 (07 lizard), 5 (10), 1 (15), 3 (18), 3 (19); chunks 1 (15), 2 (18), 2 (21), 1 (25), 1 (27), 5 (28, 29).
- McDuff: samurai 8,170 for +5 to +9, 1,980, 4,000 = 14,150. Axe 11,430 plus 4,000.
- **Pairing is settled by `DualWieldingPermissionParam`.** Row and column are the pair class (`WeaponTypeParam` 0x38): 20 caestus, 50 katana and curved sword, 70 mace, 100 great curved sword, 110 greataxe, 120 great club. Column = class / 10; the last two columns are 85 and 55. Allowed: 100+100, 110+120 both ways, 70+70, 50+50, 20+20. Not allowed: 100+50.

## Fixed
| Build | Finding | Evidence | Fix |
|---|---|---|---|
| samurai, fist | First step sat before Cale's step but called the upgrade "the next step" | `04-mansion` | Anchored after `04-mansion-cale` |
| samurai | "Sweeps from side to side" was stated as fact | First two-handed cut borrows an axe's second heavy; the tables give no direction | Softened, marked to be confirmed |
| samurai | First step over 70% with Scimitar and Strength Ring still on (31.9) | Weights | Take all three off |
| samurai | Gold Pine Resin advised for bosses met before it can be bought | One in 10; Vengarl opens in 24 | One for the Old Iron King, more later |
| samurai | Pair marked as unsure | Pairing table | `verify` removed |
| samurai | +6 "a fifth" more; collection swords "a third less"; Boltstone "a seventh"; armour "three or four levels" | 293 to 364; 313 and 362 to 471; 224 to 252; 74,400 at 25,000 to 27,000 a level | A quarter; a quarter to a third; an eighth; three |
| samurai | "Longest fights" left out the Ancient Dragon (21.5 pairs) | Rounds | Named |
| samurai | Mirror Knight called thick armour (556); Velstadt has 697 | Defence | Swapped |
| samurai | Only Vendrick (20) bleeds easily | Aava 23 | Added |
| samurai | Uchigatana carried at 8 Vitality: 36.6 with bow and rings against 35.3 | Weights | Needs the Royal Soldier's Ring |
| samurai | A later boss's name in the armour row and a sword's name | | Reworded, spoiler |
| fist | Second run "up to ten" rounds more | At most 8 | Eight |
| strength | Club's second swing "the stronger one" | x1.166 against x1.2 | Nearly as strong |
| strength, twin | Early boss names outside spoilers | Phases hide them | Spoiler |
| twin | Pairing step raised levels at the smith | Only the Herald levels | Majula first, then back to Exile Holding Cells |
| twin | Maces +6 for Varg | 288 against 305 | Moved to "nearly equal" |
| twin | One Mace +3 "as much as" the pair on armoured bosses | 267 against 302 | Nearly |
| strength, twin | McDuff's Slab not used | 14,000 of work | One line each |

## Open
- **Stamina:** the heavy cut's "more than twice" is the class factor only (3.87 against 1.54). Which column is which swing is INFERRED. Text says "by our numbers".
- Width of the first black cut; feel of any pair; size of the Strength Ring, dragon rings and Royal Soldier's Ring. Loads leave these bonuses out.
- Skeleton Lords: the "half as much again" from blunt hits is in the data for one of the three; the other two have no damage table.
- Whether Vengarl still sells after his story ends.

## Shared files
- `01-betwixt` doesn't mention five Gold Pine Resin on a body near the ogres' beach. An optional line would help four builds.
- `build-candidates.md` 5 says only that the two black blades can't pair: right (100 and 50).
- `find.mjs` labels McDuff's Slab "Lenigrast".
