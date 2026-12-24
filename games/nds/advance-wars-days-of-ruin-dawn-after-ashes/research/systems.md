# Systems

Only what differs from or adds to the base pack's [systems.md](../../advance-wars-days-of-ruin/research/systems.md). This is the handbook outline: basics, units, terrain and weather, commanders, scoring, Trial Maps, medals, version differences. All values come from the ROM ([data.md](data.md)) unless marked.

## Commanders

Every unit in the zone gets +10 attack and +10 defence first (base pack, S003 there; code for it unchanged). The columns add to that.

| CO | Zone | Bonus, attack/defence | Power | Opens in Free Battle after |
|---|---|---|---|---|
| No CO | - | None | None | Start |
| Will | 2 | Direct ground +20/0 | Rally Cry: direct ground +2 move | Mission 1 |
| Brenner | 3 | All 0/+20 | Reinforce: all +3 HP | Mission 1 |
| Lin | 1 | Ground +20/+20 | Scout: ground +2 vision | Mission 1 |
| Isabella | 2 | All +10/+10 | Deep Strike: all +1 move, indirect +1 range | Mission 2 |
| The Beast | 2 | Direct ground +80/-30 | Bloodbath: direct ground +160 attack | Mission 10 |
| Tasha | 1 | Air +50/+30 | Sonic Boom: air +2 move, and units that can't capture act again | Mission 17 |
| Gage | 2 | Indirect and naval +30/+20 | Longshot: indirect +2 range | Mission 17 |
| Forsythe | 5 | All +15/+15 | None | Mission 17 |
| Davis | 2 | All 0/+50, luck -30 to 0 | Desperation: luck -20 to +60 | Mission 22 |
| Fanatic | 2 | None, heals 4 HP a day | None | Mission 22 |
| Waylon | 2 | Air +20/+40 | Wingman: air +300 defence | Mission 23 |
| Greyfield | 1 | Units costing 12,000 or more, and naval, +40/+40 | High Command: resupplies and raises all one level | Mission 24 |
| Penny | 2 | All 0/+10, +1 HP a day, ignores weather | Stormfront: random weather, 3 days | Mission 27 |
| Tabitha | 0 | +60/+50 | Firestorm: 8 HP within 2 tiles, allies included | Mission 29 |
| Cyrus | 2 | Capturing, copter, transport and indirect units 0/+30, +4 capture | Safeguard: +9 capture, +1 move | Mission 30 |
| Caulder | 4 | +60/+60, heals 4 HP a day | None | Mission 30 |
| 4 secret COs | - | Effects decoded, names and unlock not settled | - | TC-H03 |

Which mission allows boarding: V01, see [stages.md](stages.md).

## Movement cost

| Terrain | Foot | Mech | Tracks | Wheels | Light wheels |
|---|---|---|---|---|---|
| Road, city, base, HQ | 1 | 1 | 1 | 1 | 1 |
| Plain, ruins | 1 | 1 | 1 | 2 | 1 |
| Woods | 1 | 1 | 2 | 3 | 3 |
| Wasteland | 1 | 1 | 2 | 3 | 3 |
| Mountain, river | 2 | 1 | - | - | - |
| Beach | 1 | 1 | 1 | 2 | 2 |

- Wheels: Recon, Rockets. Light wheels: Bike, Anti-Tank, Missiles. Aircraft pay 1. **Costs are the same in all weather**; snow takes 1 off movement (data.md, N06).
- Ships: sea 1, rough sea and reef 2. Lander and Gunboat pay 1 on beaches, other ships 2.
- Exact values per tile: `tools/board.mjs reach`.

## Trial Maps

- T1 to T14 have no day limit. S there is 150 Power and 150 Technique. T15 to T30 have limit 20, so day 10 or earlier gives 150 Speed.
- Opening order: [endgame.md](endgame.md).

## Saving on a story file

As the original. The file also remembers Hard or Normal.
