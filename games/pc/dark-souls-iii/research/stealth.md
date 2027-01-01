# Stealth and backstabs, unmodded game

Written 2027-01-01 for the build `silent-blade`. DATA = decoded from this install (stats tables, 1.15.2). WEB = a page, read as a search summary. INFERRED = our reading.

## What lowers detection
There is no crouch in this game, and no bonus damage for an unaware enemy was found in the tables: stealth only gets you behind them.

| Thing | Effect | Where |
|---|---|---|
| Spook | DATA: steps silent for 20 s, no fall damage. 15 FP, 1 slot, Int 10 | Assassin class starts with it. Orbeck, 2,000 |
| Hidden Body | DATA: enemy sight cut by 90% for 15 s. 25 FP, 1 slot, Int 15 | Orbeck after the Golden Scroll (18-farron-1-scroll), 3,000 |
| Slumbering Dragoncrest Ring | DATA: steps always silent. Weight 0.7 | Orbeck's gift after Farron Flashsword 3,000, Spook 2,000, Aural Decoy 2,000, Pestilent Mist 1,000 (needs one scroll) |
| Lingering Dragoncrest Ring | DATA: spells last 30% longer | 18-farron-1-crab |
| Aural Decoy, Alluring Skull | A sound or smell that pulls enemies away. Decoy: 15 FP, Int 18 | Orbeck. Skulls: 06, 08, 28 |
| Chameleon, Young White Branch | Disguise. Chameleon: 20 FP, Int 12 | 35-wedding-after |
| Obscuring Ring | DATA: **no sight value here.** It hides you from other players only | 76-r2-tongues-offer |
| Assassin, Shadow, Black Leather sets | DATA: no stealth effect, only the flavour text | - |
| Skull Ring, Redeye Ring | Make you easier to notice | - |

Columns (SpEffectParam): 0x0fc int = % cut of enemy sight, 0x100 float = loudness of your steps (0 silent, 0.5 half), 0x008 float = seconds. The Convergence's own row names confirm the first ("Reduce Sight by 90%" holds 90).

## What a backstab does
- DATA (AtkParam_Pc 0x3e, motion value): dagger class backstab **300%**, riposte 360%. Straight sword, thrusting sword, katana, curved sword 200% and 245 to 250%. Great weapons 200% and 250%.
- DATA (EquipParamWeapon 0xdc): extra critical %. Dagger 30 (shown as 130). Estoc 0.
- So a Dagger stab is 3.9 times one hit's attack, before the enemy's defence.
- **Hornet Ring:** the table swaps in other critical rows for ripostes (dagger 60 + 350 instead of 360). Its extra is not visible as a number. WEB: players measure about 30%, differing by weapon.
- Lloyd's Sword Ring: +10% attack at full health, which a stab from hiding nearly always has.
- Aldrich's Ruby and Sapphire give back health and focus on a critical hit.

| Attack, then backstab before defence | +0 | +3 | +5 | +7 | +10 |
|---|---|---|---|---|---|
| Fire Dagger, any stats | 136, 530 | 180, 702 | 208, 811 | 244, 952 | 296, 1,154 |
| Sharp Dagger, Dex 40 | 114, 445 | 163, 636 | 194, 757 | 222, 866 | 267, 1,041 |
| Sharp Estoc, Dex 18 | 122, 244 | 164, 328 | 191, 382 | 217, 434 | 257, 514 |
| Sharp Estoc, Dex 40 | 164, 328 | 230, 460 | 273, 546 | 312, 624 | 373, 746 |
| Fire Estoc, any stats | 168, 336 | 222, 444 | 258, 516 | 300, 600 | 366, 732 |

The Fire Dagger beats every other dagger infusion to the end of the plan (Dex 60). Only the Dancer's Enchanted Swords +5 come near it (1,181 at Dex 60).

## Who can be backstabbed
DATA: ThrowParam lists each pair of attacker and target. Animation 30400 = backstab, 30201 = riposte, 30410 = critical on a big enemy that was parried or broke down.
- **Backstab and riposte:** hollow soldiers, skeletons, Carthus swordsmen, Cathedral Knights, thralls, ghrus, corpse-grubs, evangelists, peasant hollows, grave wardens, Lothric Knights, Winged Knights, Black Knights, Silver Knights, scholars, Irithyll slaves, lycanthrope hunters, serpent-men, clerics, devouts, Pontiff Knights, corvians, jailers, Darkwraiths, deacons, Farron Followers, Millwood Knights, murkmen, Ringed Knights. Bosses: **Abyss Watchers, Deacons, Sister Friede**, and all human opponents (player body: invaders, Hawkwood, Halflight).
- **Riposte only:** the big hollow with saw or pot, Boreal Outrider Knight, Lycanthrope, giant serpent-man, Slave Knight Gael.
- **Only a critical after a parry or a break:** Gundyr twice, Crystal Sage, Vordt, Sulyvahn's Beast, crabs, giants, Old Demon King, demons, Deep Accursed, Elder Ghru, Oceiros, Pontiff Sulyvahn, Lorian, Yhorm, Dancer, Nameless King and his mount, the two demons before the Demon Prince, Ariandel, the great wolf, Soul of Cinder. Midir and the Ancient Wyvern have their own on the head.
- **None at all:** Curse-rotted Greatwood, Wolnir, Aldrich, Dragonslayer Armour, the Demon Prince himself, the younger prince, Pus of Man, dogs, slimes, mimics.

## Health of ordinary enemies, first playthrough (DATA)
High Wall hollows 68 to 357, Lothric Knights there 327 to 469. Settlement 78 to 657. Road and Farron 91 to 804. Cathedral 141 to 830. Catacombs 250 to 894. Irithyll 341 to 685, Silver Knights 998 to 1,100. Jailers 727. Castle knights 1,079. Winged Knights 508 (High Wall), 1,679 (castle), 2,420 (Archives). Archives 387 to 1,289. Ringed Knights 2,010 to 3,299.

## Limits
- Calculated. Enemy defence is not in the numbers, so a stab lands lower than the table. Resistances are known: Lothric, Silver, Black, Winged and Ringed Knights take off 15 to 28% of most physical and fire damage. That makes two stabs for castle knights and three to four for Ringed Knights.
- Sources: [Hornet Ring](https://darksouls3.wiki.fextralife.com/Hornet+Ring), [parry](https://darksouls3.wiki.fextralife.com/parry), [Hidden Body in practice](https://steamcommunity.com/app/374320/discussions/0/361787186426231347), [Assassin](https://darksouls3.wiki.fextralife.com/Assassin).
