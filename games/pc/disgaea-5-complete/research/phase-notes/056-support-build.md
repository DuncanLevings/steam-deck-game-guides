# Phase research pass — 056 (2026-12-07)

Read GG What'sNext full support setup, MVG p03 corresponding support paragraph, RF innate/passive descriptions and Maid30/Professor50/Sage50 skill rows, D70 Explorer row, bills.md and local CD5E1.2 changelog relevant ability changes. Fullmastery054 supplies access, not automaticlearning/equipping. Slotbill10000Mana once/unit; Overture directkill gives another once/unit. For nonnative doublepassive support, route bothacquired slots without assuming native slot replaceable. Reuse045 bossplan for5supportfinishers; no explosion shortcut. Importedmods may change innate role, inspectexistingnative before duplicatepurchase. UniqueShopcost not separatelydecoded; useactualdisplayedprice, no guessedMana.

Vanilla/Overlord roles: CelestialHostAngelSong, ChimeraEvilEye, ProfessorMagicBoost/Braveheart withMedicalInsertion, MaidTea at30, Christoadjacencyaccuracy withheals. SecondSageMultiAttack at50 optionalwhenalreadyavailable, no invented teaching of unique classSpecials to allsupporters. SofteningAura common3slots+Explorer2slots, latter1000Mana/rank4. UnmovedSage rotation needs remainingmovement forTea and adjacency forChristo, LDaccuracy cap50/75 unaffected. Clear easytestnormally, no reloadmodeltest.

Direct CD5Eauthor read settles newdifferences: AngelSong value25→10; EvilEye becomes2slot, value5→3, CWtier2; ExplorerCWtier2; SofteningAura3→1slot; MedicalInsertion removed/ProfessorChemicalReaction; Tea→StatBarrier, MultiAttack→MagicSyphon. Do not claim substituteextraaction mechanic. Allstatspell authorcalledCelestiaGift, actualdecodednameCelestiaBlessing from existingS30. Learners C.Host,C.Hostess,Flonne,Sicily,Artina,Christo; cannot turn into scroll perauthor; scaling7%base,+2/powerlevel to25%at+9. Cast with actualtrainedCelestialHost/Christo, strengthenonlywithinSPbudget. Tier2meansDemonLord; CWlearningrandom, repeatcompletedruns not reload, scrolllearnedcommonpassives ifsupported. No vanillaUnique-slot assumption forCD5EEvilEye. Fourdisabledsquads explicitlynamed; avoid recommending them.

EliteFour must already beL9 from051; do not regrind. AlchemyL8/90000EXP optionalproduction efficiency, skippedmeansslower supplies notlostcap. Time75m is budget forslots/purchases/testplusoptionalAlchemy; no measuredMana/Overture/CWlearningrate acrossmods. Flagtiming/replacementskill behavior, not missingknownallstatlearnerlist. No sourceblock/relay.

## Attacker presets and Android

- Checked the base, Overlord V3 and CD5E `Skill.dat` records [D01–D03] against the generated Evility entries. The base and Overlord class Uniques used here (Assault Attack, Magic Bundle, Bushido, Acceleration Shot, Mass Blaster and Twin Heads) require rank 6 and cost 10,000 Mana. The first accessible Common pair is Heavy Stance (ID 1224, 4 slots, +30% stats, prevents lifting) and Purgatory (1222, 4 slots, +50% critical damage). Magical Boost (4054) is a Demon Lord Chara World reward. Desperation trades defensive power for attack power, so it is reserved for safe clears. CD5E places Heavy Stance and Purgatory in Overlord Chara World at 2 slots each and removes curry [S18].
- Android's `char.dat` record 20010 has Modular Body (20010). Overlord V3's `Skill.dat` says it grants one extra Unique slot and access to custom Evilities at the Skill Shop. One-Woman Army (20011), Firepower Mode (20012) and Nanite Shell (20013) cost 10,000 Mana each. Firepower Mode gives +50% attack power and −2 Move. Sniping (1122) adds 2 to normal gun range and costs 3 Common slots. Standard guns use HIT and SPD (handbook 06 and the existing weapon references). The suggested loadout needs no new weapon mastery or Magichange, and makes no claim about why the owner's Android does not gain mastery EXP.
- The role presets are recommendations for this progression point, not a tested global damage optimum. The stationary Sage and distant Acceleration Shot roles are supported by [S22] (relay R02, Land Decimator and gatekeeper setups). The 100-Thimble curry and support rotation reuse existing evidence from phases 056 and 065. The step gives an easy-map check for Android's actual reach and damage with Firepower Mode.

## Sage and two-support preset (2026-12-30)

Sage preset changed to match 050; evidence is in phase-notes/050-extracts-10m.md. Flora Beast rank 4 (Relaxation) isn't in 054's support list, so the step links the mastery method. Shaking Excitement equals Heavy Stance at 10 enemies (3% each against 30%).


## Full 17- and 20-slot sets (2027-01-01)

Supersedes the attacker and support presets above. Owner asked for complete sets instead of a list of picks.

- 17 Commons = 5 + 7 levels + 5 Chara World, as rows of 10 and 7; 20 after Miss Evil. Every row was summed by script against data/evilities.json for base, Overlord and CD5E.
- Stacking: stat, attack, damage and critical bonuses multiply each other [S83]. Stat Evilities cap at +100% and attack-power ones at +200% [S20 p03]. This is why To the Death sets on Killia take damage picks instead of more attack power.
- Bases: [S22] 4.3 no-DLC Sage (Purgatory, Mana Scarcity, Ambush / Desperation, Boar Charge, Unstable Power, Bounty Hunter), 4.4 Usalia, 4.5 casters (Elemental Force, Magic Bundle), 4.3 supports (Softening Aura, Relaxation, Explorer / Tension Booster, Charismatic Novice or Licensed Caregiver). Acceleration Shot and Mass Blaster as the usual top Uniques [S83].
- Own adaptations, calculated and not play-tested: Killia's row 2, caster Commons, Christo's Heavy Stance, Chimera's row 2, all Overlord and CD5E sets. Sources for those mods give no full sets.
- Casters leave out Convert Force: it lowers resistances by 50%, which Elemental Force uses. Resistances from char.dat: Metallia 75% all, Pram 99% ice.
- Charismatic Novice (6053): base Skill.dat 3 slots, Overlord 2, 500 Mana, owner class 620 (Emizel). Not in the generated database.
- Uniques: two-native characters have five in [S22]; see to-confirm.

## Majin (2027-01-01)

Owner uses Majin in place of Metallia/Pram, so he has his own step. Overlord `Skill.dat` [D01], owner class 20500: Divine General (20500, permanent Revenge, no Overloads), God-Smashing Blow (20501, 2 slots, +50% power in Revenge), Scar-Writ Saga (20502, 1 slot, -25% damage taken), Crowned with Fury (20503, 2 slots, +30% stats), 1,000 Mana each. The three Commons are not in the generated database. Phase 028 had described them as part of his built-in Unique; corrected.

Stat bonuses total +75% on turn 1, leaving room for squads under the +100% cap. To the Death is left out: it would remove his DEF for the whole battle, and God-Smashing Blow plus Angel Song supports already bring attack power near the +200% cap. Calculated, not play-tested.
