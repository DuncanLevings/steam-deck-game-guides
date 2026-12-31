# Maps, layers and caves

From the map templates, scenes and scripts [D1]. Maps are random, so there is no fixed walkthrough.

## Relic Hunt maps

| Map | Blocks | Layers | Relic switches | Gadgets | Cores |
|---|---|---|---|---|---|
| Small | 1,400 | 3 | 2 | 2 | 0 |
| Medium | 2,200 | 4 | 3 | 2 | 1 |
| Large | 3,600 | 6 | 4 | 3 | 2 |
| Huge | 6,000 | 8 | 5 | 4 | 3 |

- Gadgets start around depth 15, cores around 25, then about every 20.
- Assignment maps: 4,300 blocks (Barren Lands 8,000), 4 switches, 3 gadgets, 3 cores.

## Layers

First layer grey. Then green, yellow, red and blue in random order, usually blue last, then random colours. One cave per layer after the first.

## Caves

| Colour | Cave | Effect |
|---|---|---|
| Blue | Cobalt, Water | Free resources; water grows back |
| Blue | Bomb | A bomb to carry and use |
| Green | Drone | Give it 1 resource, it collects for you |
| Green | Seed | A tree seed, planted on a resource |
| Yellow | Iron tree | Iron that grows back |
| Yellow | Scanner | Two resources reveal more of the map |
| Red | Mushroom | Speed for 0.6 of a cycle; back after 2 cycles |
| Red | Helmet | Wider view |
| Red | Portal | Sends resources home |
| Lowest quarter | Egg | A pet, medium map or larger |

Seasonal caves: missables.md. The exact resource each cave asks for is not decoded; the game shows it.

## Pets from eggs

Six: Cat and Tiny Bird (any keeper), Kiwi (Engineer), Armadillo (Assessor), Bunny (Infiltrator), Catgoblin (Beastmaster). One per run, won runs only. So **six winning Relic Hunts on medium or larger**, at least one with each keeper.

## Worlds and monsters

Seven worlds, each with its own monster list. World 6 is not in the unlock chain. Monsters appear once wave strength passes a minimum: Mucker 150, Diver and Bolter 250, Shifter 400, Driller 850. The table is in `properties.yaml` and will be generated as a database.
