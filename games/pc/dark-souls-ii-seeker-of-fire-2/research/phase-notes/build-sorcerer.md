# Build note: sorcerer

Player file: `builds/sorcerer.md`. Nothing here is play-tested.

## Sources

- Staff totals (magic part only) from `source-notes/tools/ar2.mjs`; spells as (staff + flat) x multiplier, casts and slots from the spell records.
- Boss resistances: `source-notes/data/sof/bosses.json`.
- Stat order: TrueArchery's sorcerer guide for the unmodded game, adjusted to `level-pace.md`.

## Checked

- Stat totals: all 11 brackets equal the top level (sum of stats minus 53). The reset row equals level 142.
- Great Heavy Soul Arrow before resistance: 573 with the infused Lizard Staff +6 at 40 Int, about 455 with a plain Sorcerer's Staff +6. Staff of Wisdom +3 at 45 Int 617, infused Lizard Staff +6 at 45 Int 581.
- Before Soul Spear the Mace hits harder than spells on bosses that resist half of magic. After it, spells win.

## Changes against the plan

- Faintstone (McDuff, 4,000) for the magic infusion, on the Lizard Staff.
- The class already starts with the Clear Bluestone Ring, so its purchase in phase 11 is skipped.
- Great Soul Arrow isn't bought: a free copy lies in phase 13.
- Soul Greatsword is Carhillion's gift at 30 Intelligence, after phase 18.

## Open

- Exact spot of the Lizard Staff (`verify`; fallback is infusing the Sorcerer's Staff).
- Whether the second playthrough places new copies of Soul Spear and Crystal Soul Spear where the first did. The text says "if".
- The size of the bonus from the Clear Bluestone and Sorcery Clutch rings isn't in the tables we read.
