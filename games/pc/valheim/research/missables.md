# Missables

**Owner, 2026-12-31: seasonal pieces are out of scope,** so The Carpenter and Kings and Queens are excluded and section 1 no longer affects the route.

Valheim 1.0.32, solo. Facts are from the decoded data and code (A1) unless marked. **(J)** judgment, **(U)** unsettled. Methods are in `achievement-methods.md`.

## The short answer

**No achievement can be lost for good.** Progress is stored on the character, and a character can enter any number of worlds. Anything used up in one world exists again in a new one.

Three things still need planning:

1. **Seven seasonal building pieces** can be placed only on certain calendar dates.
2. **Dyrnwyn's three fragments** exist once per world.
3. **Combat difficulty** is recorded at each kill.

## 1. Tied to the calendar

| What | Window | Blocks | If missed |
|---|---|---|---|
| Maypole | 1 June to 6 July | The Carpenter, Kings and Queens | Wait for next year's window |
| Jack-o-turnip | 1 October to 6 November | same | same |
| Yule Tree, Yule Garland, Yuleklapp, Mistletoe, Yule Wreath | 1 December to 6 January | same | same |

- **Evidence:** the piece list includes hidden seasonal pieces, and the season test reads the device's date (`SeasonalItemGroup.IsInSeason`). Search summaries of two achievement sites give the same windows (A3).
- **Deadline now:** the current Yule window closes on 6 January 2027. Mistletoe and the Yule Wreath need Red Jute from frost caves, so a new character is unlikely to make it. Next: June, October and December 2027.
- **Partial progress:** placed pieces stay counted. The three that need no Red Jute (Yule Tree, Yule Garland, Yuleklapp) can be placed before 6 January with Black Forest materials: Finewood needs a bronze axe.
- **Seasonal hats** are not needed for The Artisan.

## 2. Finite in one world

Nothing here blocks an achievement forever. The fallback is a second world.

| What | How many | Used for | Protect it |
|---|---|---|---|
| Dyrnwyn Hilt, Blade, Tip | 1 each, from three different sites | The Chosen One, The Artisan, The Blacksmith | Straight into a base chest. Do not carry them on boss runs. Do not put them in the Obliterator |
| Lord Reto | 1 | Odin is Pleased, The Hunter | Hit him yourself, on Hard or above |
| Hildir's three sites | 3 of each | Odin is Pleased, three chests, four trophies | Bosses there do not respawn. Pick up the trophies |
| Mysterious Rocks | 16, at one Black Forest site | The Carpenter | Take one, keep it until the piece is placed |
| Curious and Mysterious Axe Head | Chests in two kinds of abandoned Meadows house; many houses | Early Axes | Do not discard. Check every Meadows house |
| Grappling Hook's Hook | Dvergr chests; many | The Artisan | Keep the first |
| Buried chests | Up to 100 Meadows sites, up to 15 Deep North sites | The Treasure Hunter (10) | Not scarce |
| Leviathans | Many; each leaves for good once woken | No Time For Snoozing (1) | Not scarce |
| Captive Fulings, Imprisoned Dvergr | Do not respawn; 40 Mörkhalla sites | The Hunter | Hit one of each on the first visit |
| Moulds in Deep North containers | Containers do not refill | The Artisan | Open every container; some moulds also drop from Krigen and Hexen |
| Forge of Potential | Failure (35% a try) destroys the item | Power only | Never upgrade the only copy of something needed for a list. Craft credit already earned stays |

## 3. Tied to how you play

| What | Lost when | Recover |
|---|---|---|
| The Survivor's streak | Any death | Start again. A finished 30 is stored for good |
| Hard credit on a kill | Combat set below Hard at the moment of the kill | Kill it again on Hard or above. Bosses can be summoned again |
| Skill levels | A death outside the 10-minute window: 5% of each level | Train again |
| The Pathfinder | Edge points reached with No Map off | Go to the four points again with it on |
| Kall's Aspects, Root, Summoned Charred Warrior | Not hit during their boss fight | Fight that boss again with new offerings |
| Achievement progress while the game is flagged as modded | Playing without a working AchievementEnabler, or with its log warning ignored | Counters earned in that time are not added later with the chosen settings. **Check I Have Arrived! first** |
| A clean character | One console command, spawned item or cheat | None that this guide uses. Do not touch the console |

## 4. Raids that close

Some raids stop after a boss, but **no achievement needs a raid**, and every raid creature also lives in the world. Nothing is missable here. The timetable is in `stages.md` section 12.

## 5. After the ending

The world stays playable after the credits. Nothing was found in the data that closes. The Gourmet and The Artisan can only be finished **after** Kall: his fight opens the spice for Northern Morning Fare and gives the Crown Jewel.

## 6. Checked and not missable

- **Bosses:** every altar takes new offerings.
- **Traders:** they do not leave, and stock only grows.
- **Locations not visited yet:** they are created when first approached and stay.
- **Trophies:** every creature with a trophy respawns, can be bred, summoned, or fought again, except the mini-bosses above. After each Hildir quest a raid can bring that mini-boss back. That version has no chest but still drops its trophy (100%).
- **Fish:** all 12 respawn.
- **Dvergr:** turning a camp hostile affects that camp. Other camps are unaffected (J).

## 7. Unsettled

- How many Meadows ship sites hold a chest. Old reports say not all (A4).

## 8. Sources

| Id | Source |
|---|---|
| A1 | Decoded data and code of 1.0.32: `source-notes/data/`, extracts in `data/ach/`. Seasonal groups, location counts, `CreatureSpawner` respawn times, `PlayerProfile`, `Achievements` |
| A2 | `data.md` (D3, D4, D11, D13, D14), `stages.md`, `loadout.md` section 5 |
| A3 | Search summaries of the TrueAchievements and NerdBurglars pages. The pages themselves returned HTTP 403 and were not worked around |
| A4 | Pre-1.0 forum threads and guides on buried treasure, by search summary |
