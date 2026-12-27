# To confirm

Steps that carry `verify` are listed by `grep -n verify= phases/*.md`. Open facts that are not flagged in a step:

- 45-kiln-farm: how many of the three sword knights in the Kiln are active (text says two or three).
- 50-dream-gwyn, 65-r2-end: the altar and the smith still trade in a finished world. Inferred from the world staying open; fallback in the next run is in the steps.
- 34, 35: the exact zones of the Chasm's darkness. Steps keep the protection on.
- 29, 61: the Giant Blacksmith stays after the city goes dark. No event removes him.
- Whether paid coffins stay paid in the next run. Runs 2 and 3 work without.
- Enemy growth from run 3.
- What Snuggly trades for in this mod.
- Whether Intelligence and Faith raise the fire damage of the Oil Stick.
- Gaping Dragon statues: how they break.
- How the player gets out of the Stray Demon's cellar on foot. The text uses a Homeward Bone.
- Builds: the size of the dark flask's heal, whether the stronger Onyx Abyss Ring stays strong in run 2, whether the Tin Crystallization Catalyst still halves casts, whether the Weapon Smithbox can raise the Tracers, and whether ten Black Firebombs reliably beat the first demon.

## Steps that carry `verify`: what was tried (final pass 2026-12-26)

- `00-setup-*` (nine): device notes, mod pages and searches hold no Deck report for this mod. Only the Deck can answer.
- `11-ash-lake-serpent-ring`: item and bonfire positions, pasted base walkthrough. The climb depends on the shape of the map, which was not decoded.
- `15-valley-firelink`: his position is confirmed in the map files; the walkable path was not decoded.
- `37-dream-manus-fight`: event script read; no rule protects him. The engine's team rule is only visible in play.
- `53-r2-depths-poisonbite`: positions of nearby objects and the wiki. The walkway is inferred.
- `65-r2-end-forge`: no event removes the smith or tests for a finished world.
- `77-r4-rings-first`: shop rows and stock flags read; how the game resolves the clash is only visible in play.
