# Data audit — The Legend of Zelda: A Link to the Past

2026-12-21. `source-notes/tools/audit.cjs` checks the written phases and handbook against the generated databases (`data.md` → Databases), which come from the US ROM tables. Re-run after edits: `node gen.cjs`, `node link.cjs`, `node audit.cjs`.

## Counts

| Check | Checked | Findings |
|---|---|---|
| Bolded names that are an item, enemy, boss or dungeon exist under that name (plurals and short forms allowed) | 526 matched | 0 real (6 near-name hits: "lever" ×3, "fire bar", "beams", "Poke.") |
| Numbers stated with health, hits, arrows, blows or bombs in boss steps are a health value or hits-to-kill count from the data | 15 numbers | 0 (supplies such as "at least 20 arrows" are skipped) |
| Bosses topic sword table: health and Fighter or Master Sword hits per boss | 8 rows | 0 |
| Combat topic: "X have N" enemy health claims | 10 | 0 |
| Combat topic: touch-damage table, each example enemy in its group | 32 examples | 3 fixed (below) |
| Dungeons topic: chest and small-key counts per dungeon | 13 rows | 0 |
| Magic topic: cost table, normal and half magic | 6 rows | 0 |
| Items bolded in main-route steps (phases 00–33) are obtained by that phase | 367 mentions | 0 |

## Fixes made

`handbook/03-combat.md`, touch-damage table. Each enemy's setup routine overrides its table values for a few sprites (DA-053), so three examples sat in the wrong row:

- **Hardhat Beetles** were under "Weakest" (¼ / ⅛ / ⅛). The data puts them at 2 / 1 / ½ or 1 / ½ / ¼ by colour. Removed from that row.
- **Octoroks** were under "Light, ignores mail" (½ / ½ / ½). In the Light World they do 1 / ½ / ¼. Moved to "Ordinary", marked Light World.
- **Ravens** were under "Ordinary" (1 / ½ / ¼). In the Light World they do ½ / ½ / ½ (3 / 2 / 1 in the Dark World). Moved to "Light, ignores mail", marked Light World.
- Rats and Ropes are marked Light World in their rows: both move to 2 / 1 / ½ in the Dark World.

## Confirmed by the data

- DA-041 sword hits for every boss in the Bosses topic table, and the Armos Knights quirk (Fighter's spin 2, slash 4).
- Boss step numbers: three arrows per Armos Knight; 12 arrows for the three Lanmolas (4 each); 12 bomb hits per small eye of Vitreous and 108 for all nine; about 17 Hammer blows for the Helmasaur King's mask; one Silver Arrow per Lanmola and Armos Knight in Ganon's Tower; the Boomerang's 48 hits on the red knight.
- Combat topic: green soldiers, Moblins, Stalfos and Ropes 4 HP, blue soldiers 6, red spear soldiers 8 (3 from a Master slash, 4 from a Tempered slash), Hinox 20, Gibdos 32; one bomb kills Moblins, Hinox, Zazaks, Tektites and green Stalfos (64); the Hookshot kills Ropes, Keese and Baris (64); Lynels ignore arrows, bombs and rods; red Eyegores take only arrows (two to kill); the final boss touches for 8 / 6 / 3 hearts.
- Every dungeon's chest and small-key count, and every magic cost.

## Links added

80 one-line links: 18 boss steps to their boss cards (the Ganon's Tower rematches and the second file's two boss steps included), 44 item-collect steps to their item cards, the first step inside each of the 13 dungeons to its dungeon card, and one line each in handbook topics 03, 06, 07, 10 and 11 to the database it describes.

## For the owner

Nothing in this pass changes the route, a step order, a missable deadline or a strategy. Open points, none of which a step depends on:

- The Stalfos head (sprite 0x02) isn't placed in any room or overworld list, so its card has no spoiler gate and says it is spawned by other enemies or room events.
- Enemy `firstSeen` is the first route phase of the area type that places them: Light World caves count from phase 02 and the Dark World overworld from the phase 07 mountain trip. A few cards may unlock a phase or two before you meet the enemy.
- Blind's card gives the table's 90 HP; the fight resets its health in its own code (values not decoded), so the card gives no hit count. Ganon's per-phase values (DA-005) are on his card.
- The Medusa fire statue's table lets only medallions damage it. Not checked in play.
- No Pieces of Heart database: the coverage checklist and the steps already locate all 24.
