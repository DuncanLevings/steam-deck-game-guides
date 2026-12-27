---
id: 03-bases-and-defences
title: "Bases, generators and defences"
summary: "The six generators and what fails a level, waves and the invasion detector, the eleven campaign defences with 01.05 prices, selling and what a purchase counts, tanks, and how to hold a Major Assault on Hard."
---

## Generators and repairs

Every level except Zurgo's Lair starts at a **Q-Force base** with **six generators**, guarded by two Q-Force gunners on base turrets (one in co-op). The marauders' only goal is those generators.

- **Repair:** stand by a damaged generator and press **○**. It costs bolts; the price shows on screen. A few grungoids can wreck a generator in a few hits, so repair between waves, not during one.
- **Losing generators:** each destroyed generator is gone for the run. When **all six** fall, the level fails and the game reloads the last checkpoint. On **Hard**, generators that were already destroyed stay destroyed after that reload (Normal gives some back).
- **No save with the base down:** the game refuses to save while no generator stands.

**Saved All Generators (medal) and Protector (skill point)** both need **all six standing at take-off** and **no full base loss at any point in the run**. A full loss is written to your save at once, so reloading doesn't undo it; only a fresh run of the level does (pause → **Restart Level**, or play the level again later). One level differs: in the **Snow Storm**, the base generators are switched off after its Major Assault, so only the waves before that count.

Losing **one** generator is different: the autosave remembers which generators stand. If one falls and you want it back, RPCS3's Restart and carrying on from your save returns you to the last autosave, generators included, as long as the base was never fully lost ([retry routine](step:00-setup-retry-reset-routine-rpcs3)). Autosaves come after every wave at the base, so you lose little.

## Waves, tanks and the detector

- **What starts a wave:** a timer, and **opening weapon pods** (and some node captures). Opening pods slowly paces the attacks; opening several quickly stacks them up. The **invasion detector** on the HUD shows each incoming group's type, speed, distance and direction.
- **Waves ignore you.** Marauders in a wave head straight for the generators and fight you only if you're in the way, so they're predictable. Roaming enemies on the map (grungoids, brawlers, grungoid turrets guarding places) are separate and respawn over time.
- **Two lanes.** Every base has two approach paths, each fed by a dropship. Each wave has a fixed list of squads, sent at least 4 seconds apart per lane, and the next squad comes early once most of the current one is dead. So a level's waves play out the same way every run and can be learned; only the gaps between the ambient waves vary.
- **Key nodes pause the clock.** While you stand in an uncaptured key node's area, the wave timer stops (in co-op, both players must be there).
- **Grungarian tanks** first appear in the Plasma Harvester (three on their own HUD countdown, one in the assault) and come again in the Snow Storm; Korgon, Balkai and Zurgo's Lair have none. (Balkai's Major Assault ends with two upgraded Missile Minions, not tanks.) They're slow and very tough and roll straight through barriers. **Dancing** is their weakness: the Groovitron or a Groovitron Mine stops a tank, pauses its countdown and stops its brawler backup ([Enemies](hb:09-enemies#marauders-and-elites)). Killing one before it reaches the base gives **No Tank You**.
- **Solo vs co-op:** waves grow with the **number of players**, not with difficulty or rank. Co-op adds more enemies, shorter gaps and extra tanks ([Co-op](hb:10-coop#what-co-op-changes)).

## Defences and prices

Defences are bought on **build pads** around the generators and at the two lane chokepoints; **barriers** fit only at the chokepoints. Walk onto a pad and press **○**; stand by a turret and press ○ again to buy an **upgrade** (price on screen). **Selling (Dismantle)** refunds the full price of a turret or mine, so defences can be moved to where the next wave comes from, and bolts can be pulled out of defences for something else. A **barrier** refunds in proportion to its remaining health. A sold or destroyed turret loses its upgrades.

Prices are the **01.05** campaign values (the updates cut three mine prices and doubled turret health):

| Defence | Bolts | First level | What it does |
|---|---|---|---|
| Pyro Turret | 1,250 | Korgon Refinery | Short-range flame (range 12), steady damage. Good against swarms of grungoids |
| Fusion Turret | 2,000 | Hidden City of Balkai | All-rounder: range 35, 10-shot clip |
| Warmonger Turret | 3,000 | Plasma Harvester | Rockets with splash, range 40. The answer to bombers, Missile Minions, tanks and groups |
| Cryo Turret | 3,500 | Snow Storm | Freezing shots, range 25, slows enemies |
| Chrono-Mine | 300 | Korgon Refinery | Slows everything in the blast to a quarter speed for 6 s |
| Plasma Mine | 300 | Hidden City of Balkai | Explodes for 15, most of it at once |
| Groovitron Mine | 500 | Plasma Harvester | Makes everything nearby dance for 12 s, tanks included |
| Transmorpher Mine | 500 | Snow Storm | Turns ground enemies into harmless bunnies |
| Standard Barrier | 600 | Hidden City of Balkai | Wall that holds ground units (150 health) |
| Heavy Barrier | 1,000 | Plasma Harvester | Tougher wall (250 health) |
| Electro Barrier | 2,000 | Snow Storm | Wall that also shocks whatever touches it (250 health) |

- Every turret has **40 health** and can be destroyed (demolitionists target turrets first).
- **Mines are single use**, and **bombers are immune** to them. **Barriers** stall ground units but break, and tanks drive through them.
- The skill point list calls the barriers **Light, Heavy and Shock Versa-Barrier**, and the Groovitron Mine the **Groove Mine**. A Plasma Barrier exists in the game's data but no campaign level offers it, so it can't be bought.
- **Replays gain later defences.** An earlier level replayed after more of the story offers more:
  - **Korgon:** Fusion Turret and Plasma Mine once Balkai is done; Warmonger Turret and Groovitron Mine once the Plasma Harvester is done.
  - **Balkai:** Warmonger Turret, Heavy Barrier and Groovitron Mine once the Plasma Harvester is done.
  - **Korgon, Balkai and the Harvester:** Cryo Turret, Transmorpher Mine and Electro Barrier once the Snow Storm is done (barriers only where the base has barrier pads).
- **Purchase skill points** need the first buy of each defence and then **25 buys** of each (**They Were on Sale**). A full-price sale takes the purchase back off the count, so a buy-sell loop adds nothing. What counts: defences still standing when you leave the level or destroyed by enemies, mines that go off, and barriers sold while damaged. The skill point pops the moment a type reaches 25, and selling after that doesn't take it back ([Skill points](hb:07-skill-points#skill-point-groups)). **Smorgasbord of Destruction** needs one of each turret type bought in the same level.
- **Defenseless** asks you to finish a level (not the Lair) without buying any defence at all. Repairing generators doesn't break it.

## Holding a Major Assault

Each level with a base ends with a **Major Assault**: a chain of scripted waves after you press the base button (Korgon 4 waves with no tank, Balkai 7 ending with two upgraded Missile Minions, the Plasma Harvester 6, the Snow Storm 6 followed by an escort and a two-minute defence). The game autosaves after each wave, quietly.

1. **Bank first.** Before pressing the base button, refill ammo at a pod or crates, repair every generator, and spend your bolts.
2. **Stack one lane, hold the other yourself.** Put the turrets (and barriers, where allowed) on one lane so it holds alone, and fight the other lane in person. Watch the detector to see which lane the next squad uses and move defences if the pattern changes.
3. **Turrets behind barriers.** A Pyro Turret behind a barrier lives much longer. A Chrono-Mine in front of two Pyro Turrets keeps enemies in the flames.
4. **Kill priorities:** demolitionists (they shoot turrets), then bombers and Missile Minions (shoot them down: mines don't touch bombers, and a Doppelbanger draws a bomber's fire for a while), then grungoids close to a generator.
5. **Tanks:** dance them (Groovitron or a Groovitron Mine), then hit them with your strongest weapon and a Warmonger Turret.
6. **Snow Storm escort:** sell everything just before the escort to bank about 20,000 bolts, then rebuild where the device stops. Full-price sales take those purchases back off the purchase tiers; that only matters on the purchase run ([phase 09](step:09-snow-storm-and-purchases-untimed-replay-buy-sell)).

A generator lost mid-assault can come back with a Restart (see above); a full base loss can't, and ends that run's Saved All Generators.
