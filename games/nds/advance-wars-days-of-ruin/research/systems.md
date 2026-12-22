# Systems

Evidence: ROM tables in [data.md](data.md), the official manual (S009), S001 to S004. "Settled" means the data or two independent sources agree.

## SY-01 Ranks and score

See [difficulty.md](difficulty.md). S needs 300 of a possible 450.

## SY-02 Commanders (COs)

- The CO boards a unit standing on the HQ or a property that builds that unit type. It costs half the unit's price and makes the unit a Veteran (S003, S004, S009).
- In Campaign, COs can take the field after chapter 16 (S003). Chapters pick the CO for you; Trial Maps do too.
- **CO Zone:** every unit inside gets +10% attack and defence, plus the CO's own bonus if it fits (S003, S004).
- **Meter:** each 5 HP of damage dealt from inside the zone fills one of 12 parts. Six parts widen the zone by 1; twelve widen it again and unlock the power (S003, S004). Using the power takes the CO unit's turn, covers the whole map until your next turn, then resets the meter.
- S003 reports that counterattacks charge the meter only when the enemy stands inside the zone.
- If the CO's unit is destroyed, the meter empties. The CO can board again from the next turn (S004, S009).

| CO | Id | Zone | Zone bonus on top of 10/10 | Power | Free Battle unlock |
|---|---|---|---|---|---|
| Will | 1 | 2 | Direct ground +20 attack | Rally Cry: direct ground +2 move | Start |
| Brenner | 2 | 3 | All +20 defence | Reinforce: all +3 HP | Start |
| Lin | 3 | 1 | Ground +20/+20 | Scout: ground +2 vision, sees into hiding places | Start |
| Isabella | 4 | 2 | All +10/+10 | Deep Strike: +2 move, indirect +2 range | Start |
| Tasha | 5 | 1 | Air +40/+20 | Sonic Boom: air +2 move | Clear C12 |
| Gage | 6 | 2 | Indirect ground and naval +20/+10 | Longshot: indirect +2 range | Clear C13 |
| Forsythe | 7 | 5 | All +10/+10 | None | Clear C14 |
| Waylon | 8 | 2 | Air: conflict, see below | Wingman: large air defence boost | Clear C20 |
| Greyfield | 9 | 3 | Naval, Seaplanes, copters +10/+40 | Supply Chain: refills fuel, ammo and materials | Clear C21 |
| Penny | 10 | 3 | None; her units ignore weather | Stormfront: random weather for 3 days | Clear C24 |
| Tabitha | 11 | 0 | +50/+50 | Firestorm: 8 HP missile strike | Clear C25 |
| Caulder | 12 | 3 | +50/+50, heals 5 HP a turn for funds | None | Clear C26 |

Ids come from matching the ROM's CO bytes to S003's matchups on every ranked map. Id 13 appears only in chapter 11, where the walkthroughs name Lin's ally as Davis. Id 14 is The Beast, who is not playable. Unlocks: S003 and S004 agree on all eight; S001 confirms the first four; S002 confirms C12 and C21.

**Waylon conflict:** S003 gives air +20 attack and +40 defence, S004 gives +20 and +30. The game text has no numbers. Low impact: say "mostly defence".

## SY-03 Veterancy

Each kill raises a unit one level, up to three. Level 1: +5% attack. Level 2: +10% attack. Veteran: +20% attack and defence (S003). Joined units keep the higher level (S009).

## SY-04 Damage

Base damage × (attack ÷ defence) × (attacker HP ÷ 10), rounded down, plus 0 to 10 luck (S003). Terrain stars add 1% defence each per HP, but not for air units. Base damage comes from the ROM chart (D02).

## SY-05 Terrain

| Terrain | Stars | Note |
|---|---|---|
| Road, bridge, river, sea, beach | 0 | Ships pass under bridges. Landers and Gunboats load and drop on beaches and ports |
| Plain, ruins, mist, temporary airport or port | 1 | Ruins hide ground units and mist hides ships in fog |
| Wasteland, city, silo, reef, rough sea | 2 | Reefs hide ships in fog |
| Woods, Factory, Airport, Port, Com Tower, Radar | 3 | Woods hide ground units in fog |
| Mountain, HQ | 4 | Foot units on a mountain see 3 further in fog |

- Com Tower: +5% attack and defence for your army, plus income. Radar: lights nearby tiles in fog, plus income. Both can be captured.
- Silo: any Infantry, Mech or Bike fires it once for 3 HP to everything in the blast.
- Plasma and meteors block movement. Destroying a meteor clears the plasma next to it.
- Property positions for all ranked maps: [properties.md](properties.md). Movement costs: S003 lines 330 to 400.

## SY-06 Weather and fog

Snow: move −1. Rain: fog, and vision drops to 1. Sandstorm: attack −30% (S003 and the game's own rules text). A unit that runs into a hidden enemy stops and loses its turn (S009).

## SY-07 Economy and capture

- Capture removes the unit's HP from 20 points, so a full-health unit needs two turns. Properties repair 2 HP a day for funds, and refill ammo and fuel (S009).
- Only the Battleship can move and fire indirectly in one turn (S009).
- Rigs resupply neighbours at the start of a turn and build temporary airports on plains and temporary ports on beaches.
- Carriers build Seaplanes and launch them the turn after (S009).
- An army holds at most 50 units.

## SY-08 Saving and reset

- The game saves by itself when you clear a map. On the world map you can save from the menu (S009).
- **Save** in the battle menu writes a Quick Save. It overwrites the previous one, and Free Battle has a single slot (S009).
- Reset is L + R + Start + Select, back to the title screen (S009). The battle menu's Load returns to the Quick Save without a reset.
- S003 uses mid-battle saves and reloads to retry luck. After a reload, damage rolls change but enemy moves mostly stay the same (S003). This is an in-game save, so it fits the save rules.

## SY-09 Trial Maps

A cleared map opens every map it links to in the ROM table (D03). S003 confirms C17 opens T4 and C18 opens T3; S004 confirms T20 opens from T13, T19, T21 or T27. Following the links from C1 reaches all 64 maps, so nothing can be locked out. Full links: [maps-data.md](maps-data.md).

## SY-10 Free Battle and Design Room

Rules are adjustable: fog, weather, funds, starting funds, day limit, level-ups, CO, and player or CPU for each army (game text, S009). Design maps run from 5×5 to 30×30 with up to 50 units per army and 99 properties, in 50 save slots (S001, S004). Surrendering does not count as finishing a map (S004).
