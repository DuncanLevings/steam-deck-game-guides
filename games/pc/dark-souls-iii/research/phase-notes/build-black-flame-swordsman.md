# Build notes: black-flame-swordsman

Sources: build-candidates.md S1, B5 to B7 (credits in the build file); level-pace.md; phase texts; data/bosses.json; `build-ar.mjs`; `find.mjs`. Calculated, not play-tested.

**Stats** (Vig/Att/End/Vit/Str/Dex/Int/Fth/Lck, each sum minus 89 checked by script): 8 11/12/10/8/12/9/14/14/7; 20 16/14/14/8/12/10/14/14/7; 32 20/14/16/8/12/10/17/17/7; 43 21/18/16/8/12/10/20/20/7; 54 22/18/16/8/12/10/25/25/7; 70 26/18/18/8/12/10/30/30/7; 87 30/18/18/8/14/12/35/34/7; 106 30/24/20/8/14/12/40/40/7; 122 40/24/26/8/14/12/40/40/7; 138 40/30/30/14/14/12/40/40/7; 152 44/30/30/14/14/12/45/45/7.

**Attack ratings at these stats:** Broadsword +0 130, Fire +0 196, Fire Hand Axe +0 190. Fire +7 350, Dark or Chaos +7 387 (25/25), +10 488 (30/30), 505 (40/40); Fire +10 426. Onyx Blade +5 500 (35/34), 521 (40/40). Raw Broadsword +10 322. Demon's Scar +5 349.

**Spell base damage (DATA, AtkParam_Pc through Bullet; fire at offset 84, dark at 392, stagger-like value at 88):** Fireball 170 fire, Fire Orb 225, Great Combustion 195 (200), Black Flame 240 dark (380), Black Fire Orb 240 dark, Black Serpent 165 dark, Chaos Bed Vestiges 340, Great Chaos Fire Orb 330, Seething Chaos 200 then 392. Column names INFERRED from which spells fill them.

**Changes against the plan**
- Astora Greatsword dropped: 18 Dexterity for one weapon. Onyx Blade (no boss soul, 14/12/15/15) is the dark blade from phase 52.
- Sword goes Fire (03) to Chaos (35), not Dark (31): of the bosses in 35 to 47, dark is held back by Aldrich, Dragonslayer Armour and the Princes, and Black Flame already gives the dark side. The Dark Gems stay for phase 49.
- No raw backup for Midir: by the body absorptions, Chaos +10 passes about 155 of 505 and Raw +10 about 151 of 322 (before defence). For Gael 299 against 200. His head's values aren't decoded.
- Parting Flame left out: 15 Strength and a second full set of titanite.

**Gems:** burial Fire Gem used in 03; Chaos Gems in 25, 26 and 43, one used in 35, one left for 49. Both infusions count for the achievement.

**Open:** spell buff per flame level isn't decoded. Settled 2026-12-31 (build-check note): Onyx Blade's skill adds 145 **fire**, not dark; Demon's Scar casts pyromancies but needs 16 Dexterity, which the plan lacks; Pestilent Mist takes 0.1% of maximum health plus 10 every 0.2 s and works on Midir.
