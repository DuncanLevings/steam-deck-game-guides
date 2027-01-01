# Stealth and backstabs, The Convergence 2.2.1

Written 2027-01-01 for the build `silent-blade`. DATA = decoded from the installed mod's tables. INFERRED = our reading. Column meanings and the unmodded numbers: `../../dark-souls-iii/research/stealth.md`.

## What lowers detection
No crouch here either, and no bonus damage for an unaware enemy found.

| Thing | Effect (DATA) | Where |
|---|---|---|
| Stealth Potion | Sight -50%, steps half as loud, 30 s. 50 souls and 2 Alchemy Reagents | Alchemy at any bonfire, from the start |
| Assassin's Insignia | Steps silent, softer falls, 10% more stamina, lighter load | The Assassin's Dead Drop (07-settlement-2-dead-drop): 10 Bloody Coins, 10,000 souls |
| Slumbering Dragoncrest Ring | Steps silent | Orbeck, after 42-garden-orbeck |
| Obscuring Ring | Sight -50%. **Different from the unmodded game** | 42-garden-rings, or Rosaria |
| Shadow set | Sight -10 mask, -20 garb, -10 gloves, -10 legs. Weapon damage +2, +4, +2, +2%. Mask: stronger criticals by its text | Dead Drop: 10, 15, 5, 5 coins and 3,500, 5,000, 3,500, 3,500 souls |
| Thief Mask | Sight -20 (the text says 10) | Assassin class, Greirat |
| Spook | 60 s, steps half as loud, no fall damage | Orbeck, 40-shrine-3-sorcery |
| Hidden Body | Sight -50%, 60 s. Int 20 | Halflight, 8,000, after the Oolacile Scroll |
| Priscilla's Dagger | Its effect row: sight -100%, silent, 10 s | 57-friede-dagger |
| Redeye Ring | Enemies notice you sooner | 21-farron-2-redeye |

- INFERRED, not tested: several sight cuts may add up (-50 for the whole Shadow set) or multiply.
- Not decoded: what the Smoke Bomb does to enemies.
- Assassin's Brotherhood badge: +3% weapon damage, stamina, and the 10% token chance per kill.

## Criticals
- Motion values are the same as unmodded: dagger class 300% from behind, 360% after a parry. Spears like the Iklwa 215% and 265%.
- Extra critical % differs (EquipParamWeapon 0xdc): **Dragon's Blood Blades 150**, Crow Quills and Bloodoath Rapier 140, Dagger, Rapier and Arched Ebony Blade 130, Mail Breaker and Brigand Twindaggers 125, Bandit's Knife 110, Iklwa 100.
- Hornet Ring: 46-archdragon-1-hornet. Size not visible in the tables.

| Attack, then backstab before defence | +0 | +3 | +5 | +7 | +10 |
|---|---|---|---|---|---|
| Sharp Bandit's Knife, Dex 25 | 127, 419 | 148, 488 | 162, 535 | 177, 584 | 199, 657 |
| Sharp Iklwa, Dex 25 | 221, 475 | 258, 555 | 284, 611 | 310, 667 | 350, 753 |
| Sharp Iklwa, Dex 40 | 268, 576 | 315, 677 | 347, 746 | 380, 817 | 431, 927 |
| Raw Mail Breaker, any | 103, 386 | 147, 551 | 176, 660 | 204, 765 | 243, 911 |
| Dragon's Blood Blades, Dex 32 | 146, 657 | 171, 770 | 188, 846 | 206, 927 | 233, 1,049 |
| Dragon's Blood Blades, Dex 40 | 161, 725 | 189, 851 | 208, 936 | 227, 1,022 | 257, 1,157 |
| Dragon's Blood Blades, Dex 50 | 179, 806 | 210, 945 | 232, 1,044 | 254, 1,143 | 288, 1,296 |

So the Iklwa (ordinary titanite) leads in both jobs until the Blades (8 Strength, 32 Dexterity, Twinkling Titanite) arrive and reach about +3 (at Dex 32: Blades +1 698, +4 810; Sharp Iklwa +5 669, +6 705), and stays the boss weapon. Other weapons stab as hard (Bronze Axe, Wolf Knight's Sword) but are slow or ask for other stats.

## Who can be backstabbed (ThrowParam)
As unmodded, plus: Pus of Man, Forossan Soldier, Londor Pilgrim, Capra Demon, Londor Knight, and the boss **Lilianne**. Bosses with a back: **Abyss Watchers, Deacons, Sister Friede, Lilianne**, and human opponents.
- Only a critical after a parry or a break: Watchdog, Vordt, Crystal Sage, Caimar, demons, Old Demon King, Yhorm, Dancer, Consumed King, Lothric Knight Captain, Lorian, Pontiff, Euclus, Soul of Cinder, Demon Prince, Ariandel, great wolf.
- None: Wolnir, Aldrich, Dragonslayer Armour, the younger prince, the Master of the Depths, dogs, slimes, mimics, fire witches (c5240).
- **Champions and the rekindled Watcher have bodies of their own with no row**, unlike the ordinary enemies they look like: Evangelist (c1231), Carthus Swordsman (c1181), Pontiff Knight (c2031), Silver Knight (c1411), the Black Knights (c1302, c1301), Dragonslayer Armour in the Ringed City (c3160), Rekindled Watcher (c3041). The Outrider (c1310) allows a riposte; the gargoyle (c2190) a critical after a break. The Elder Ghru champion (c3121) has no row either. Models read from the map files. No row = no stab is INFERRED, as for dogs.
- Thrust cut of champions (NpcParam): Carthus Swordsman 45% (magic 5, fire 22, lightning 45, dark 47), Evangelist -18%, gargoyle 20% (magic, lightning, dark 0), Ringed City armour 20% (fire 0, magic 10, lightning 20, dark 20).

## Limits
Calculated, enemy defence not included, nothing played. Parry advice is limited to enemies the route already calls parryable and the Abyss Watchers.
