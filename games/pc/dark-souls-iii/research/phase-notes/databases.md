# Databases: spells, rings, boss weapons, bosses

Filled by `source-notes/tools/fill-db.mjs` (safe to rerun; keeps ids, names, order, firstSeen and notes).

## Columns used
- Ring weight: `EquipParamAccessory` 08 (float). Checked: Life Ring 0.3, Chloranthy 0.7, Havel's Ring and Ring of Favor 1.5, Covetous Silver Serpent 1.2.
- Weapon class: `EquipParamWeapon` 1a2 (3 straight sword, 5 greatsword, 7 ultra, 9 curved, 11 curved greatsword, 13 katana, 15 thrusting, 19 greataxe, 23 great hammer, 25 spear, 29 halberd, 31 scythe, 35 fist, 39 whip, 51 bow, 55 crossbow, 69 greatshield; 105, 107, 121 are paired or trick weapons). Checked on two known weapons per class.
- Ring numbers: `SpEffectParam` 10, 18, e4 (health, stamina, load), b8 (stamina recovery), e0 (souls), 1fc (discovery), 27c to 28c (damage taken from enemies), 204 to 214 (resistances), 2c7 (cast speed), 2f8 (spell length), 2cc (skill focus points), 142 (slots), 30a to 30f (attributes).
- Cemetery map layers (map file, part offset 48): -7 = normal shrine and cemetery, -2 = dark Untended Graves version, -1 = both. Checked on Broken Straight Sword, Estus Ring (normal), Eyes of a Fire Keeper, Chaos Blade, Ashen Estus Ring (dark).

## Conflicts, and what the cards say
- **Life Ring+3 and Ring of Steel Protection+1 lie in the dark shrine** (map layer, S002). The outline puts them in 91-r3-start and 70-r2-start; they need Oceiros and Champion Gundyr first.
- **Speckled Stoneplate Ring+1 lies in the Cemetery of Ash** (map layer, S002), not in Untended Graves. The outline has it in 81-r2-castle; it can be taken in 70-r2-start.
- **Wolf Ring+2 lies just outside the first boss arena** (map layer, S002), not in Untended Graves. The outline has it in 96-r3-castle; it can be taken in 91-r3-start.
- systems.md section 12 says the Untrue White Ring hides hollowing. The item data says the Untrue Dark Ring does; White makes you look like a phantom.
- Pestilent Mist: endgame.md lists it without a scroll, S002 says any scroll. It has its own unlock flag beside the four scroll flags, which fits S002. Card: any scroll.
- Dragonslayer Armour: stages.md names frost, fire and strike as best. No damage type works better than normal; fire is held back least.

## Not in the game tables
- Halflight's health (3,350) and weakness, the Gravetender's first bar (2,791) and the last boss's second bar (4,209) are from FX. Their second-run values are estimates from the area multiplier, shown as "About".
- Demon Prince: the last form may start with only part of its 16,012, so the card says "up to".
