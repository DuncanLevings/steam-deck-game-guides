# Builds: Prepare to Die Again

Owner (2026-12-26): the five shared builds appear in every Dark Souls 1 version; look for builds only this mod makes possible and offer them. No published build guide for this mod was found, so every row is our own design from DATA and is untested. Stats are Strength/Dexterity/Intelligence/Faith. Attack numbers come from tools/dmg.mjs: base values and scaling from the mod's tables, before enemy defence, good for comparing weapons only.

## Rules that touch every build (DATA)
- **Pyromancies need Intelligence and Faith** (Fireball 6/6, Great Fireball 12/12, Black Flame 18/18, Firestorm 18/0, Fire Tempest 24/0). The three vanilla chaos spells still need nothing. Sorceries need only Intelligence and miracles only Faith; the Steam guide's "every spell needs both" is wrong for 9.4.2.
- **Pyromancy Flame** also scales with Intelligence and Faith now.
- **Only light shields, daggers, curved swords, katanas, thrusting swords, fists and whips parry.** Buckler, Target Shield, Leather Shields, Spider Shield and similar still do; Grass Crest, Balder, Heater, Silver and Black Knight shields don't.
- **Crystal and Lightning start from +5**, not +10 (vanilla +10).
- Requirements of the heaviest weapons are lower: Dragon King Greataxe 35/0, Dragon Tooth 35/0, Smough's Hammer 36/0 or 40/0, Great Lord Greatsword needs 10 Faith.
- WIKI: no medium roll; anything up to half load rolls fast.
- Every starting class picks its weapon up in the Asylum; the class table is in systems.md.

- **Bows, crossbows and 29 ordinary shields can't be infused** (endgame.md).
- **Boss weapons are forged from a +0 base**, not +10, so each one comes much sooner.

## The five shared builds
| Build | Works? | What changes here | Key gear and place (DATA) |
|---|---|---|---|
| Knight of Astora | Yes, better | The holy sword now deals physical and lightning (100/100, 10/10/0/14) instead of magic, about 190 + 150 at +5. Below half health it slowly heals you (effect 9044: 2 health every 3 s) | Sword: Darkroot (175,-10,-30), no longer in the Valley. Claymore: Parish. Lightning Spear from the Sunlight covenant |
| Crystal Sorcerer | Yes, earlier | Soul Spear 30 and Crystal Soul Spear 38 Intelligence (were 36 and 44); White Dragon Breath 36. No enchanted-catalyst trip: Oolacile Ivory Catalyst from Darkroot, Beatrice's in the Valley of Drakes. New Moonlight and crystal spells come in later cycles | Griggs, Logan and shops 2000-2021, 5000-5022. Bellowing Dragoncrest 20,000 |
| Lord's Blade | Yes | Fewer enemies can be backstabbed (GUIDE: Black and Silver Knights). Bandit's Knife is a fixed pickup in the Asylum and Depths. New: Ring of the Untouchable (more attack at full health), Fragile Crystal Ring (+25% attack) | Tracers need 25 Dexterity, from Ciaran. Hornet Ring behind the sealed door in Darkroot |
| Heir of Izalith | Yes, but it now needs stats | Spells ask for up to 24 Intelligence or 18 Faith. Quelaag's Furysword is easier to use (9/13) and burns harder. New fire: Ire of Flames, Slumbering Flame, Bursting Fire, Meltdown. Demon Firesage is immune to fire (WIKI) | Demon's Catalyst casts and burns (16/26) |
| Dragonbreaker | Yes | Lower Strength needs; Dragon Tooth hits hardest of the fixed weapons (about 620 at +5, 40 Strength); Demon's Great Hammer (38 Strength) comes from killing the Asylum Demon at the first meeting with Black Firebombs. **Dragon King Greataxe comes late**: the Gaping Dragon only appears after Ash Lake | Zweihander: Firelink (-11,-40,107). Dragon Tooth: Havel, who now stands at Ash Lake (with his greatshield and armour) |

## Builds only this mod allows
| Build | Idea | Gear (DATA) | Strength | Watch out for |
|---|---|---|---|---|
| **Torchbearer** (suggested) | A burning club and fire spells fed by the same two stats, so no level is wasted | Oil Stick, 12/0/8/8, a fixed pickup in upper New Londo, open from the first hour; scales with Intelligence and Faith. Soulfire Ring (+50 magic and +50 fire on the weapon, half souls), Demon Ruins. Eye of Madness (+50% to magic, fire and lightning weapon damage, +50% damage taken), Valley of Drakes. Later Demon's Catalyst, Quelaag's Fury | Works from the start to the end; only 183 at +5 (126 fire + 57 physical) in tools/dmg-cmp.mjs, about 320 with both rings. **Unproven: whether Intelligence and Faith raise its fire damage**; the game may not apply them. The spells carry this build, not the club | Fire-proof enemies in the Demon Ruins; New Londo ghosts early; halved souls with the ring |
| **Abyss Knight** (suggested) | A thin dark greatsword with dark sorcery, drinking humanity instead of Estus | New Londo Reaver, 14/20/10, about 315 physical + 190 to 210 magic at +5: the Four Kings hand it over for Gwyndolin's death if you visit them wearing the Onyx Abyss Ring (event 11602000 checks the ring, the abyss effect and flag 11510900). Dark Estus Flask and Onyx Abyss Ring in drained New Londo. Weight of the Void and Poverty in the DLC. King's Wrath from run 2 | 523 at +5 with 40 Dexterity and 40 Intelligence, 460 with 25/25; Claymore +15 is 489, Moonlight Greatsword 408. Highest hybrid weapon seen; the damage is split in two, so high defences cut it more than the total suggests; a real questline of its own | Starts mid-game: a normal sword and Magic Weapon carry it until New Londo. Onyx Ring costs health. Gwyndolin must die, which darkens Anor Londo and ends his covenant and Princess's Guard: join both and farm Silver Knights first (missables.md, section 0) |
| Lonely Cleric | Summon helpers with miracles | Congregation (18 Faith, 2 slots, 4 casts), start cell on the Asylum return; summon depends on the area, Black Knight in the Kiln. Time Distortion (35), Soothe (22), Death's Feast (18) | Unproven: how strong or long-lived the helper is isn't known | Weak alone; leave out unless the owner likes it |
| Endless caster | Spells that never run out | Endless Arrow (30 Intelligence, Sen's), Endless Lightning Spear and Endless Fireball, all from run 2 | - | Better as a late option inside Crystal Sorcerer than a build |

## Decision (owner, 2026-12-26)
Six builds: the five shared ones plus **Abyss Knight, the main build**. Torchbearer dropped as too weak; Oil Stick, Soulfire Ring and Eye of Madness are optional extras in Heir of Izalith.
