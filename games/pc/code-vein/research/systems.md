# Systems and handbook outline

Numbers are from the game data unless a source is named.

| System | What matters | Handbook topic |
|---|---|---|
| Controls, Mistles, Haze | Dying drops all Haze; the Home Base hot spring returns half and the rest is gone (S010, S013). No real pause; Photo Mode freezes play offline (S013) | 01-basics |
| Ichor and drains | Charged drain, parry and backstab raise maximum Ichor by 2, a combo drain by 1, until the next rest (S013) | 02-combat |
| Focus | Fills from dodging and taking hits; allows launching attacks (S013) | 02-combat |
| Blood Codes | 42: 34 base, 8 DLC. Set every stat; swapped freely. Levels hold no stat points | 03-blood-codes |
| Gifts | 179 to learn on base codes, 160 of them masterable; 4 passive and 8 active slots (S010) | 04-gifts |
| Vestiges | 85, 18 of them DLC. Restored by Io or a Successor's Attendant | 05-vestiges |
| Weapons and Blood Veils | 5 weapon types, 4 veil types. Upgrades to +10; +10 doubles the base value | 06-gear |
| Transformations | 10,000 Haze and one Chrome each (S013) | 06-gear |
| Healing | Heals 350, rising to 1,050 after 6 Regen Activation Factors; uses rise from 3 to 10 | 01-basics |
| Companions | Louis, Yakumo and Io from Home Base; Mia later (S011 ties her to the Executioner); Jack and Eva's presents open after the Successor of the Throat | 07-companions |
| Trading and presents | See below | 07-companions |
| Depths | Maps go to Davis. 12 base, 3 towers, 3 DLC | 08-depths |
| Endings and New Game Plus | missables.md, difficulty.md | 09-endings |
| Builds | builds.md | 10-builds |

## Trading

- Each friend's stock opens in ten steps, at friendship 0, 10, 20 and so on up to 90. Chromes and Ichor Blends cost 10 points each, companion weapons 50.
- S013's figures (150 points for 8 Chromes, 550 or 600 for unlimited) don't match these steps directly. They may count points spent rather than friendship. The guide will use the data's steps.
- Friendship and spendable points may be separate counters. S012 says spending lowers the present rate. Unsettled.

## Damage types

Defences are listed in the data as slash, crush, pierce, then blood, fire, ice, lightning. The element order was worked out from the bosses: the fire bosses resist the second value, the ice bosses the third, the Lord of Thunder the fourth.

| Boss | Least resisted element | Most resisted element |
|---|---|---|
| Oliver Collins | Fire, lightning (30) | Ice (70) |
| Butterfly of Delirium | Fire (20) | Blood, ice, lightning (50) |
| Invading Executioner | All equal (30) | none |
| Insatiable Despot | Blood (0) | Fire, ice, lightning (30) |
| Queen's Knight | Fire, ice, lightning (30) | Blood (50) |
| Successor of the Ribcage, first form | Blood, fire, ice (30) | Lightning (70) |
| Successor of the Ribcage, second form | Blood, ice (50) | Fire, lightning (80) |
| Successor of the Breath | Fire (20) | Ice (100) |
| Gilded Hunter | Ice, lightning (50) | Blood, fire (70) |
| Successor of the Claw | Ice (20) | Fire (100) |
| Successor of the Throat | Ice (30) | Lightning (70) |
| Blade Bearer | Blood, lightning (30) | Fire, ice (70) |
| Cannoneer | Blood, lightning (50) | Fire, ice (70) |
| Juzo Mido | Fire, ice, lightning (50) | Blood (100) |
| Queen's Knight Reborn | Ice, lightning (30) | Blood (70) |
| Skull King | Fire, ice, lightning (50) | Blood (100) |
| The Virgin Born | No defences listed | none |

S010 agrees on ice for the Claw, Throat and Queen's Knight Reborn. It disagrees on the Blade Bearer (fire) and Cannoneer (ice), where the data favours lightning or blood. S011 suggests lightning for the Executioner, which the data doesn't support or rule out.

## Parrying

Seconds from the button press, read from the player's four parry animations (`tools/parry.mjs`).

| Blood Veil type | Parry starts | Parry lasts | Locked in place until |
|---|---|---|---|
| Ogre | 0.23 | 0.23 | 0.95 |
| Hounds | 0.27 | 0.25 | 0.95 |
| Stinger | 0.37 | 0.33 | 1.48 |
| Ivy | 0.43 | 0.40 | 1.90 |

- So pressing as the hit lands is always too late. The white flash comes about 0.03 to 0.10 seconds before the window opens. Players on Steam (S020) describe the same order, and the flash as the cue.
- A parry on a boss gives only a stagger, no damage or drain (S013). Bosses need dodging and guarding instead.
- The checklist needs few parries: one in each of the three DLC trials. Drink Deep also accepts a back or launch attack.
- **Guide default:** an Ogre veil for parries on regular enemies, and no fight that depends on parrying.
