---
id: 03-challenge-mode
title: "Challenge Mode and difficulty"
summary: "Why there is no difficulty menu, what Challenge Mode keeps and changes, how much tougher each planet gets, why the guide plays Challenge Mode twice, and why Hardcore Mode stays off."
---

## No difficulty menu

Size Matters has **no difficulty setting**. Every new game plays the story at one fixed strength. The harder state is **Challenge Mode**, a replay of the whole game that the game offers after the credits. This guide's "maximum difficulty" is therefore: the story first, then Challenge Mode, played twice (the second time only as far as it's needed).

Don't confuse Challenge Mode with the **Clank Challenges**, the arena games Clank plays on Metalis and Dayni Moon ([Clank sections](hb:08-clank)).

## What Challenge Mode keeps and changes

After the final boss the game asks whether to replay in **Challenge Mode**, or time-warp back to just before the final fight. Choosing Challenge Mode starts the story again from Pokitaru.

**Kept** (the game's own prompt lists the first four): every weapon at its level, your armour, your bolts, your skill points, plus titanium bolts and maximum health. Whether every gadget carries over isn't stated anywhere; the first Challenge Mode phase checks.

**Changed** (read from the game's code):

- **Enemies are far tougher**, by a factor per planet for health and another for attack ([Enemy strength per planet](#enemy-strength-per-planet)).
- **Maximum health can rise to 75** instead of 50.
- **The bolt multiplier** climbs with kills up to x12 and resets on any hit, and every crate pays double ([The bolt multiplier](hb:10-money-and-farming#the-bolt-multiplier)).
- **The vendors add Titan weapons and the RYNO.** Any weapon at V4 can be bought again as its **Titan** version, which levels from V5 to V8; the RYNO costs 9,999,000 bolts ([Titan weapons](hb:04-weapons#titan-weapons)).
- **Ten more weapon mods** go on sale, at 200,000 to 2,000,000 bolts each ([Weapon mods](hb:04-weapons#weapon-mods)).
- **Weapons level faster** in Challenge Mode: the game's catch-up bonus treats every planet as ten planets later ([How weapons level up](hb:04-weapons#how-weapons-level-up)).
- **New armour appears**: Hyperborean pieces in the first Challenge Mode, Chameleon pieces only in the second ([Challenge Mode twice](#challenge-mode-twice-hyperborean-and-chameleon)).
- **Three skill point targets rise**, according to the guides: the Giant Clank scores go from over 600 to over 950 (Metalis) and from over 1,535 to over 2,000 (Challax), and Bury the Pygmies from 4 to 5. The story is the time to take them.

## Enemy strength per planet

The game stores two values per planet, one for the story and one for Challenge Mode, for enemy health and for enemy attacks. The early planets get the biggest jump, because your carried-over weapons would otherwise make them trivial:

| Planet | Enemy health, about | Enemy attack, about |
|---|---|---|
| Pokitaru | ×48 to ×64 | ×32 to ×40 |
| Ryllus | ×28 to ×36 | ×16 to ×44 |
| Kalidon | ×13 to ×17 | ×27 to ×66 |
| Metalis | ×4 | ×30 |
| Dreamtime | ×12 to ×14 | ×20 to ×25 |
| Medical Outpost Omega | ×9 to ×12 | ×11 to ×14 |
| Challax | ×7 to ×8 | ×20 to ×27 |
| Dayni Moon | ×6 to ×7 | ×14 to ×17 |
| Inside Clank | ×5 to ×6 | ×10 to ×14 |
| Quodrona | ×5 to ×6 | ×8 to ×14 |

What this means in play:

- **The first three planets are the shock.** Pokitaru's crabs take dozens of times the punishment and hit 30 to 40 times harder. With 50 health and no Challenge Mode armour yet, a few hits matter. Fight from range and wear your best full set.
- **Late planets have the highest raw numbers.** Their factor is smaller, but they started higher: a Quodrona enemy's strongest attack is worth up to 500 in the game's units against your 75 health before armour. Armour is what makes that survivable ([Armour](hb:05-armour)).
- **Titans are the answer to the health jump.** A Titan weapon hits far harder than its V4; the guide buys the cheap ones first.

The game itself doesn't label which value is health and which is attack; the split above is read from where the code stores each value, so treat the table as a strong guide rather than exact.

## Challenge Mode twice: Hyperborean and Chameleon

The game counts playthroughs. Each armour pickup has a minimum count, and the pickup stays hidden until you reach it:

- **Story (count 0):** Wildfire, Sludge Mk. 9, Crystallix, Electroshock and Mega-Bomb pieces.
- **First Challenge Mode (count 1):** the four **Hyperborean** pieces, on Pokitaru, Ryllus, Dreamtime and Challax.
- **Second Challenge Mode (count 2):** the four **Chameleon** pieces, on Pokitaru, Kalidon, Medical Outpost Omega and Inside Clank.

So the full armour collection takes three playthroughs. Nothing else in the game reads the count: the second Challenge Mode has exactly the same enemies and the same 75 health cap as the first. That's why the guide plays the second one only through the start of Inside Clank (the last Chameleon piece) and finishes the money and levelling in that save, where every farm planet is open. A third Challenge Mode would add nothing.

Each Challenge Mode starts in a **new save file**, so the finished story and the finished first Challenge Mode stay safe ([Saving, retrying and restarting](hb:02-basics#saving-retrying-and-restarting)).

## Hardcore Mode stays off

**Hardcore Mode** is a cheat that unlocks at 24 skill points. It starts a game in which **nothing is ever saved**, and the game's own code doesn't even treat it as Challenge Mode: its enemies use the story values. It adds no difficulty that matters for the 100%, no item needs it, and it breaks this guide's rule of in-game saves and safe retries. Never switch it on; it's left off the 100% list on purpose.
