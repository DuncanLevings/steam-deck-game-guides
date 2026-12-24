# Game data

Steam build 434572, read 2026-12-23 from the owner's install (`WellingtonGame/FableData/Build/Data`). Decoders are private, in `source-notes/tools/`; output stays in `source-notes/`.

| File | SHA-256 (first 16) | Role |
|---|---|---|
| CompiledDefs/Development/game.bin | ed0d1a721a225dac | Chicken rules |
| gamehard.bin | cda67e25955ebd8a | Heroic rules |
| script.bin | 8265303e999bc8a9 | Chicken quest data |
| scripthard.bin | e5e4f7f46e149cc9 | Heroic quest data |
| names.bin | 89bc6da8fbd24a28 | Definition names |

## Decoded

- **Definitions (D1).** `fablebin.cjs` reads all 15,328 game and 611 script records. Check: every compressed block inflates, every record has data, and 9,266 of 9,267 name references resolve. Fields are named by `defs.cjs`, using the `def.xml` shipped with Fable Explorer (see D4).
- **Chicken against Heroic (D2).** `diff.cjs`, `owners.cjs`. 187 of 15,328 game records and 2 of 611 script records differ. By owner: enemy and rival-hero weapons, balverine attacks, nymph and scorpion traps, 57 creatures, nearly every shop, health and Will potion stock, the Ages potions, three Hero abilities, Enflame, Physical Shield, fishing rods, one Guild training card.
  - Weapon damage, Chicken to Heroic (field confirmed in D4): Hobbe axe 7 to 10, Bandit grunt 2 to 4, Undead sword 8 to 12, Thunder's sword 20 to 30, first balverine 5 to 15, northern balverine 14 to 28.
- **Level files (D3).** `levels.cjs` parses 22,527 placed things in `Levels/FinalAlbion/*.tng`. It lists chests, dig spots, fishing spots, silver key chests and Demon Doors with their contents and position.
  - Silver keys: 24 in containers (dig spots, fishing spots, a bed, a cupboard, a sarcophagus, a prison guard) plus 3 lying in the open, so 27 of 30. S1 and S2 both list 30. The other three are likely the target pillar in Darkwood, a second Fisher Creek key and a second Bowerstone South key; settle this from the walkthroughs.
  - Silver key chests: 12, needing 5 (two), 10 (two), 15 (five, named OBJECT_SILVERKEY_CHEST_25), 20 (one, named _50) and two named _75 and _100 whose key counts still need a source. **The object names don't match the script names**, so never quote a count from the object name.
  - Demon Doors: 15 faces placed.

- **Named fields (D4).** `defs.cjs` parses records field by field; `tables.cjs` writes Heroic beside REDUX to `source-notes/tables.txt`. In REDUX's file 7,877 of 15,333 records parse to the last byte; the rest are mostly OBJECT, UI and CREATURE containers, whose linked component records do parse. Checks against written guides:
  - Bounty Hunt 5,400 gold and 400 renown, and the Maze fight 16,000 and 1,500: both match S1.
  - Weapon damage shows in game at ten times the stored value. S2 lists Wellow's Pickhammer 120 (stored 12) and The Avenger 180 (18). Solus is listed at 314; stored 28.5 times its Sharpening bonus of 1.1 gives 313.5.
  - The link from object to component is found by matching record numbers, so spot-check a value before publishing it.
- **REDUX numbers (D5), Heroic to REDUX.**
  - Last ability level: roughly 40,000 to 66,000 experience becomes 140,000 to 175,000. Raise Dead is unchanged.
  - Ebony weapon base prices roughly double; Crystal rises by about a third to two thirds.
  - Every augmentation gives 5% damage. Sharpening drops from 10% to 5%, Health heals 2 instead of 1 every 2 seconds, Mana gives 9 every 0.8 seconds instead of 6 every 0.4, Experience goes from 10% to 11%.
  - Thunder's damage 30 to 36.5; the final dragon quest pays 750,000 gold instead of 20,000.

## Not decoded yet

- Shop stock lists, armour response tables, enemy health.
- Object to player-facing name mapping. Text is not in `lang/English`; probably in the Unreal packages.
- Which quest or script gives the silver keys and Hero Dolls that aren't in the level files.

## Correction, 2026-12-23

The earlier guess at a second Fisher Creek and a second Bowerstone South key is wrong. The three keys missing from the level files, besides the Darkwood Lake pillar, come from the fishing contest, Chicken Kicking and the 25-book collection (collectibles.md).
