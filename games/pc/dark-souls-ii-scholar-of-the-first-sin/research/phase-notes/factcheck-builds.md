# Fact check: builds

Six build files, 33 detour steps, all brackets, play and loot blocks. Level sums, spell slots, Agility, requirements, prices and shard/chunk/slab counts recomputed: no errors.

## Fixed
- `sorcerer-lightning-mace`, `dark-swordsman-lightning-mace`, `strength-lightning`, `twin-blades-lightning-one`, `-two`: Targray's shop was described as opening in phase 31. m10_31 talk script 7850: he trades with any current Blue Sentinel, and the Token of Fidelity (14-copse-1-token) is enough to join. `lightning-cleric-infuse`, `lightning-rapier-infuse`: "settles a later step" was wrong, the gesture and Heavenly Thunder still need a visit in 31.
- `sorcerer-infuse`, `lightning-cleric-idol`: infusion helps. WeaponReinforce data: matching infusion adds 10% (Staff of Wisdom, column 0xc4) or 15% (Idol's Chime) to base, scaling unchanged. Wikidot and Fextralife: Wisdom 180 to 198 at +0, 270 to 297 at +5; Idol's Chime 150 to 172 and 220 to about 255. With scaling about +6% and +10% in all. `verify` removed. Free Faintstone: Dragon Aerie corpse, object 10276140.
- `sorcerer-soul-spear`: third cast comes at 32 Attunement (cast tiers 15/26/32/38/43/49/58/79/94).
- `strength-two-weapons`: pairing confirmed, `verify` removed. DualWieldingPermissionParam row 100 (WeaponTypeParam 0x38: Greatsword 100, Great Club 120) allows 80, 100, 110, 120, 85. Wikidot agrees.
- `dark-swordsman` staff fallback: the free staff is in 03-forest-1-pate, not at Soldiers' Rest.
- `dark-swordsman-play-late`, `-loot-8`: "most/all resist dark" was wrong. Blue Smelter Demon is weak to dark, throne guards and Sinh are normal, Burnt Ivory King is weak to lightning (data/bosses.json).
- `dark-swordsman-play-late`: Climax takes all souls, full power at 5,000 (SpellSoulConsumeParam flag 1, item text 35050000).
- `sorcerer-play-late`: added that the Looking Glass Knight's shield throws spells back.

## Confirmed without a change
- Both hands halve the Strength need (wikidot, Fextralife, a printed review; one 2015 forum post disagrees). No data column found. Every weapon used has an even need, so rounding never matters.
- Other soul spells have a fixed cost: 100, 500, 2,000, 2,000, 3,000, 5,000.
