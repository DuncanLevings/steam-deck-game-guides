# Game data

The mod author's own files, 56 of them (10.5 MB), downloaded 2026-12-26 with the owner's permission from github.com/Grimrukh/Daughters-of-Ash and checked against the repository's file hashes. Local only: source-notes/files and source-notes/data. Decoded with the base pack's readers; every parameter table reads cleanly.

## How current

- Repository from February 2020. The PTDE release last changed in August 2020 (1.5.3)
- Patch 1.5.0's Seath change is **not** in these files: they still test only whether you carry the weapon. Eingyi's stock proves nothing, because vanilla sells the same items
- So treat them as the version just before 1.5.0. Item facts that the wiki (read from 1.6.0) also reports are safe; anything only here gets checked against the installed 1.6.0 files

## What the tables settle

| Question | Answer | Evidence |
|---|---|---|
| Remedy, Strong Magic Shield, Acid Surge, Karmic Justice | **Not obtainable.** In no item lot and no shop, only in character loadouts. The wiki also has no location for them in 1.6.0 | tools/where.mjs |
| Dark Orb, Dark Fog | Same. Vanilla does not count them for an achievement | tools/where.mjs |
| Greatsword of Artorias | Two still exist and both count (307000 from a broken sword, 311000 from other swords), each for one Soul of Sif. So does the Greatshield | EquipParamWeapon, EquipMtrlSetParam |
| Soul of Sif | One lot, given by the early-DLC Darkroot fight only | lot 2540; m12_00 script; wiki |
| Achievement fields on weapons, goods, rings, armour | Same groups as vanilla, none removed | comparison of trophy fields |
| Lordvessel | Script award behind Gwynevere's door, plus an unused-looking dialogue gift kept from vanilla | lot 1090 |
| Key to the Seal | Ingward's dialogue gift or his death | lots 1100, 6180 |
| New Game Plus scaling | Effect rows 7400 to 7599 identical to vanilla | SpEffectParam |
| Broken Pendant in New Game Plus | Same item type as ordinary keys, which New Game Plus removes. Likely removed, not proven | EquipParamGoods |
| Master Key | Thief starts with it; also a gift | CharaInitParam 3003, 2406 |

## Farm rates (before item discovery)

| Item | Where | Chance each | Placed |
|---|---|---|---|
| Souvenir of Reprisal | Crow Demons, Cloister of Exiles | 6% | 7 |
| Sunlight Medal | Chaos Bugs, Izalith and the Archives | 3% | 6 and 2 |
| Silver Straight Sword, Silver Knight Spear | Silver Knights, Anor Londo | 2% | 4 and 8 |
| Silver Knight Shield | Silver Knights, Anor Londo | 1% | 12 |
| Black Knight Greatsword, Greataxe, Halberd | Kiln | 20% (some also come from fixed awards) | few |
| Black Knight Shield | Kiln | 5% (also a fixed award in the Asylum) | 3 |
| Stone Greatshield, Stone Greatsword | Stone knights, Darkroot | 2% (Shiva sells the sword) | 11 |
| Dark Hand | Darkwraiths | 1% (also Kaathe's gift) | many in the siege |

Eyes of Death: ten fixed copies, matching the wiki's count.

## Pickups

pickups.md lists 389 fixed pickup spots: 164 share a spot with vanilla. Thirty are on a new spot with no place named on the wiki's item page; most are armour sets, whose wiki pages go by set name.
