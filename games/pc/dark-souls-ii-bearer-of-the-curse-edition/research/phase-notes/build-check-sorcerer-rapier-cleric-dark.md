# Build check: sorcerer, lightning-rapier, lightning-cleric, dark-swordsman

Checked by script against botc data, then the phases. Nothing played. Hits: ((physical - defence/10) x type + elements x (1 - resistance)), compare only.

## Fixed
| Build | Finding | Evidence | Fix |
|---|---|---|---|
| dark-swordsman | Told to save Gold Pine Resin for the Pursuer (09), but the route's first lies in 10 | items.json; 10-bastille-1-barrel | Bare sword there, resin for the Chariot |
| dark-swordsman, lightning-cleric | Cleric's Sacred Chime linked to the cliff path | Same corpse as Guidance, 02-majula-well | Links and text changed |
| lightning-cleric | Full Insolent set + shield + Mace + chime = 36.7, over the 35.3 that is 70% at Vitality 8 | ArmorParam 0x34, load table | Leave the helm (4.8) off |
| lightning-cleric | "Plain Mace +8 beats lightning +10 against both" | Mirror Knight 314/268, Velstadt 269/272 | Clearly better on the first, level on the second |
| sorcerer | Mace advised against Freja, but it is lightning by then and she resists it | lightning +6 195, plain +6 220 | Fire spells for her, plain Mace for Najka (before the infusion) |
| lightning-rapier | Sunlight Blade "one to three casts" | Two casts start at 38 Attunement, the plan stops at 30 | One cast |

Small: sorcerer Black set weight (6.5) and hood effect, warp to Majula before Soul Spear levels, "most" late bosses; rapier hammer claim "almost everywhere"; cleric infusion "a good quarter" (245 to 318), Fume Knight wording, spare source for Great Lightning Spear (34 is `verify`); dark swordsman Sunset Staff +1 already passes the old staff at +3 (247/211 dark). Added: Bosses line in dark-swordsman late, one line on McDuff's Slab in rapier, cleric and dark swordsman.

## Confirmed
- Every bracket total, all four change-back sets (118) and borrowed sets (87, 73, 81, 84). Each borrowed set keeps the weapon usable.
- Cast tiers 15/26/32/38/43/49/58/79/94 taken from the unmodded guide's check; slots 10/13/16/20/25/30/40/50. All slot plans fit.
- Staff of Wisdom: talk award, Straid, after four trades; the route makes five in 11. Needs 50 Intelligence only.
- Boltstone: certain drop of the lizard in 25. Prices of all named spells and stones.
- Twinkling Titanite and Chunks by phase cover the levels named.
- McDuff work: Dark Sting +4 to +9 7,660, hammer +3 3,110, infusion 2,000 = 12,770; a spare to +3 passes 14,000.

## Open
- Things Betwixt has five Gold Pine Resin (obj 10026020, -250/18/-119) that no phase mentions. Whether they are reachable at the start or behind the stone figure is unknown.
- First Dragon Ring's load bonus isn't counted. Soul-spell cost per cast stays inferred.
