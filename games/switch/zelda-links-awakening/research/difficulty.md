# Difficulty — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0)

Original summary, Stage 2, 2026-12-22. “Max difficulty” is a fixed project rule; the owner chose Hero Mode at intake. Sources as in `coverage.md` (S001, S002, S003, D01, D02). Claim IDs are permanent.

## What Hero Mode is

- **DF-001 The setting.** Hero Mode is the game’s only difficulty option. It is offered from the start and picked when a new save file is created; a monster icon then shows on the file and in the bottom-left of the screen (S003 Hero Mode page and game page). No source says it can be switched off later (S003 notes that The Wind Waker HD can toggle it, and says nothing similar for this game), so treat it as fixed per file. The owner must pick it on file creation: `00-setup` step.
- **DF-002 Effects, as sourced.** (S003 Hero Mode page)
  1. **Enemies deal double damage.**
  2. **Hearts do not appear** (no recovery-heart drops).
  3. **Mini-bosses do not drop a fairy** when beaten.
  Nothing else is listed. Not covered by any source: whether apples, the shop’s heart pack, the Trendy Game heart prize, fairy fountains, fairies made with the Boomerang, the Chamber Dungeon +Hearts effect, or the refill when a Heart Container is collected are affected. D02 has no mode switch in its drop tables (`ItemDrop`), so the rule lives in code. **To confirm while playing**: first apple shake, first shop visit, first Trendy heart, first fairy fountain.
- **DF-003 Speedrun evidence.** Hero Mode any% is about 7 minutes slower than Normal any% (1h02 vs 55m, S003 records table): the mode slows play through caution and healing, it does not change the route.

## What survives Hero Mode (healing and protection)

- **DF-010 Secret Medicine is the only automatic revive.** It fires when hearts reach zero and refills them all; one can be carried (S003, S001). Bottled fairies do **not** auto-revive in this game (S001, twice). So: **always carry a medicine** into dungeons and boss fights from Key Cavern on (Tracy is reachable then: S001, S002). The Face Shrine, Eagle’s Tower and Turtle Rock chests hold a medicine and keep it if you already have one (S003), so they double as refills later.
- **DF-011 Bottled fairies are manual potions.** Three bottles (Fishing Pond, Ghost after D4, Dampé’s Heart Shortage after D6). Fill all three before every boss. Fairy heal amount: unsourced.
- **DF-012 Apples** (dash into trees: red 1 heart, green 3; S001 items page) are a different item from recovery hearts in the game’s item table (D02 `Items`: `Apple`, `GreenApple` vs `Heart`), so they may still appear in Hero Mode. To confirm.
- **DF-013 Blue Tunic halves damage taken** (S001, S002), which cancels Hero Mode’s doubling against most hits. Red Tunic doubles sword damage instead. The Color Dungeon is open after the Pegasus Boots (S002) and the Chamber Stone shop unlock needs it cleared (D02). See `endgame.md` EN-003 for the choice.
- **DF-014 Guardian Acorn and Piece of Power** still drop at random (S001; D02 drop tables replace a normal drop with a buff). They are not hearts; whether Hero Mode blocks them: not sourced.

## Route consequences

- **DF-020 Hearts early.** Every heart container and piece gained before a dungeon halves the relative cost of a mistake. The route should take the early, cheap pieces as soon as they open: Mabe well (start), Trendy Game piece and fishing pieces (10 rupees each), shop piece (200), Seashell Mansion at 5 shells, Koholint Prairie and Wasteland pieces with the Feather (coverage.md hearts 1–6, 8, 10). By Key Cavern that is up to 3 + 2 containers + 2 hearts from pieces.
- **DF-021 Medicine before Key Cavern’s boss**, then always restock after a revive (DF-010). Cost: rates.md RT-020.
- **DF-022 Bottles as soon as they open.** Fishing-pond bottle at the start of the game (10 rupees, careful reel), Ghost bottle right after Angler’s Tunnel, Dampé bottle after Face Shrine.
- **DF-023 Tunic before Angler’s Tunnel.** The Color Dungeon (needs Boots) sits between Key Cavern and Angler’s Tunnel in S001’s order. Taking Blue there makes D4 onward play like Normal Mode damage; taking Red is the aggressive choice. Owner decision (endgame.md EN-003).
- **DF-024 Koholint Sword when 40 shells are reachable** (S001 has 32/50 by the end of the Angler’s Tunnel and ghost section): plan the shell sweep so the sword lands before Face Shrine.
- **DF-025 Dampé challenges with restricted hearts** (Heart Shortage 3 hearts, Crafting a Shield 5 hearts) are calibrated by the challenge, not by your max hearts; under Hero Mode double damage these are the hardest content in the 100% scope. Arrange those layouts with few monster chambers (S003’s own hint in the challenge text) and use the +Hearts panel once Sheathed Sword gives it.
- **DF-026 No stealing** (systems.md SY-041): stealing guarantees a death.

## Zero-loss policy and the zero-death ending

- **DF-030 Policy.** The project default is zero-loss: on any death, soft reset to the last in-game save. Autosave on nearly every permanent pickup (systems.md SY-080) keeps the loss small.
- **DF-031 Zero-death ending.** The credits show an extra scene if Link never died (S001). Whether a death that is reset away before the game-over screen saves is still counted is **not sourced**. The safe rule for the route: treat any death as costing the ending, so the Secret Medicine (DF-010) is mandatory equipment, not a convenience, and a reset must happen before the game writes anything after the death. **To confirm** on the chosen runtime (manual-save and game-over behaviour, systems.md SY-081).

## Recommendation

- **DF-040** Play Hero Mode as chosen (it is the game’s max). Route calibrations assume double damage and no heart drops; healing comes from medicine, fairies, apples (if they drop) and the Blue Tunic. No other self-imposed restriction is added.
