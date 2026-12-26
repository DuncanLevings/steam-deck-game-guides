# Difficulty

`code` and `data` = the cartridge (`data.md`). S010 wiki, S015 mod notes, S016 Conquest Lunatic Classic playthrough. (inf.) = our inference.

## Lunatic against Hard and Normal

| ID | Finding | Source |
|---|---|---|
| DIF-01 | Three difficulties: Normal, Hard, Lunatic. All open from the start, no hidden fourth. Three modes: Classic (the fallen die), Casual (they return next chapter), Phoenix (they return next turn) | game text |
| DIF-02 | Difficulty can be lowered from the world map, never raised, and there is no undo | game text, S010 |
| DIF-03 | **The same formulas** on all three. The hit, avoid, critical and damage functions hold no difficulty check | code (hit, avoid, damage: `systems.md` SYS-01 to 05) |
| DIF-04 | **Prices, shop stock, forging, supports, castle rules and Dragon Vein Points are the same** | data |
| DIF-05 | Scouting costs more: 1,000 + 80 x level on Hard and Lunatic, 200 + 30 x level on Normal | code 53a780 |
| DIF-06 | Experience: equal-level fights pay the same 30. Enemies **below** you pay much less: four levels under gives 8 on Lunatic, 12 on Hard, 16 on Normal, and six under gives 1. The damage part does not rise for stronger enemies | code, `rates.md` RAT-20 to 23 |
| DIF-07 | Staves pay 10 less than Normal per use and 5 less than Hard | code 5342f4 |
| DIF-08 | Repeated attacks on one enemy fade to no experience, on Lunatic only | code 36bf98 |
| DIF-09 | Lunatic enemies have the highest weapon rank, so they always get the rank bonus **and** the full triangle bonus: 2 damage and 20 hit at S. Hard gives at least C | S010, data |
| DIF-10 | Reinforcements still give a free turn on Lunatic: they come at the end of the enemy phase | DAT-25 |
| DIF-11 | Level-ups are fixed, so a reset never helps a bad level | code, S010 |

## By campaign

| ID | Route | Finding | Source |
|---|---|---|---|
| DIF-20 | Birthright | Lunatic is mainly **more enemies**, often paired, with a little more HP. Skills stay simple. Some drops seen on Normal (Master Seals, Arms Scrolls) are gone | S010, data |
| DIF-21 | Conquest | Enemy stats equal Hard. The difference is **skills, placement and numbers**: Counter, Lunge, Inevitable End, Staff Savant, extra triggers for reinforcements and fewer or worse Dragon Veins. Also no challenges, so experience and gold are finite | S010, S016 |
| DIF-22 | Revelation | Nearly the same enemy count as Normal, but higher stats, and advanced enemies keep their base class skills. The army is large and arrives under-levelled, and story gold is the lowest | S010, data |

### Enemy numbers in the placement data

Normal / Hard / Lunatic. Counts include reinforcements and alternative groups, so they are for comparison, not what stands on the map.

| Chapter | Birthright | Conquest | Revelation |
|---|---|---|---|
| 7 | 18 / 26 / 34 | 13 / 16 / 18 | 29 / 29 / 29 |
| 10 | 23 / 37 / 42 | 55 / 65 / 75 | almost level |
| 13 | 37 / 49 / 51 | 28 / 34 / 46 | 69 / 71 / 75 |
| 17 | 28 / 42 / 56 | 50 / 63 / 69 | almost level |
| 20 | 37 / 48 / 48 | 35 / 50 / 66 | almost level |
| 24 | 58 / 71 / 86 | 42 / 52 / 74 | 48 / 55 / 62 |
| 26 | 38 / 44 / 57 | 38 / 59 / 80 | 44 / 52 / 61 |
| Endgame | 37 / 41 / 61 | 57 / 119 / 130 | 52 / 52 / 52 |

- **DIF-30** Paralogues 2 to 14 hardly change with difficulty. 15 to 22, the Conquest side, grow: Paralogue 15 has 41 / 55 / 70.
- **DIF-31** Invasions: Birthright 15, 32 and 37 on Lunatic; Conquest 14, 35 and 43; Revelation 11, 28 and 32.
- **DIF-32** Paralogue and DLC enemies follow story progress (DAT-21). Clearing Chapters 13, 17, 21 and 26 are the steps to beat.

## Rules for zero losses

| ID | Rule | Why |
|---|---|---|
| DIF-40 | Any unit lost: soft reset or leave to the title, load the last in-game save, start the map again. Same if a recruit or a wanted village is lost | Classic. No save during the fight |
| DIF-41 | Save on the preparation screen after buying, drinking tonics and pairing | One restart then costs only the map |
| DIF-42 | Keep a second file a chapter or two behind, in a different slot | Nine slots. A bad purchase or a lost child can be undone by an ordinary save |
| DIF-43 | Before ending a turn, count every enemy that can reach each unit, **plus** a Dual Strike from each neighbour. Assume every shown hit over 50 lands more often than it says | SYS-03, SYS-15 |
| DIF-44 | Weak units end the turn as the back half of a pair, or out of reach | The back unit can't be hit, and Guard Stance stops Dual Strikes |
| DIF-45 | Need enemy Speed minus 4, after weapon penalties, to avoid being doubled. Javelins and Hand Axes cost 5 of it on enemy phase | SYS-06, SYS-12e |
| DIF-46 | Check skills before attacking: Counter, Countermagic, Vantage, Wary Fighter, Lunge, a Seal skill, Inevitable End. | Conquest above all |
| DIF-47 | Freeze, Rescue, Entrap and Enfeeble solve more late maps than raw stats. Buy them when the shop rises | `stages.md` |
| DIF-48 | DLC maps with your own army and castle invasions count: a death there is permanent | SYS-103, SYS-137 |
| DIF-49 | Finish everything before the last save of each route, and before Revelation Chapter 16 what Chapter 17 needs: paralogues, marriages, shopping, invasion 3 | SYS-119, DAT-26 |
| DIF-50 | Child paralogues early, after Chapter 7 or a little later, not in one block at the end | DIF-32 |
| DIF-51 | Capture is a safe kill too: Niles or Orochi must land it, so have a second unit ready if they miss | SYS-75 |

## Catching up when the army is behind

1. Birthright and Revelation: the free challenges on the map, then a scouted one.
2. Every route with DLC: Boo Camp, which stays easy until the next step of story progress.
3. Child paralogues, which add a unit as well as experience.
4. Captives and Einherjar as fillers. Money instead of experience.

Each step has a fallback, so no story map needs a fixed level.

## The mod

- **DIF-60** Lunatic on Birthright and Revelation is rebuilt to feel like Conquest: better enemy skills, weapons and stats. Conquest changes less, and still gets harder (S015).
- **DIF-61** The author assumes the player knows Conquest Lunatic and planned without challenges, path bonuses, online or DLC. They are allowed as help (S015).
- **DIF-62** Program code is untouched, so formulas, experience, reinforcement timing and scouting cost stay as above (DAT-02).
- **DIF-63** Cheaper Silver and Steel weapons, Eternal Seals at 5,000 and castle weapons in shops give the player more tools. Dearer tonics take a little back.
- **DIF-64** Several maps gain turn limits and conditions for recruits. Those are in the stage notes, not here.

## OPEN

- Whether a neighbour's Dual Strike odds or enemy use of stances differ by difficulty in the code. Only the wiki says enemies do it more on Hard and Lunatic. Tried: the wiki and the battle formulas. The placement data confirms more paired enemies.
