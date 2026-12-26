# DLC maps, part 1: Xenologues E001 to E008, E031, E032, E041, E042, and the Anna gifts

x counts right, y counts DOWN (north = low y). Tags: [D] decoded data, [W] wiki, [T] Thonky, [M] mod notes, (inf.) own inference.

## Rules shared by every map here

- **When it opens.** The Dragon's Gate in My Castle, from the route choice (Chapter 6) on, in all three campaigns. No other condition; any order. [W][T]
- **Repeats.** Every battle map can be replayed without limit. Only the rewards called "first clear" are one-time. [D][W]
- **Per file.** The wiki counts one-time DLC rewards per save file, so each of the three campaign files should get its own. [W] The script stores them in "contents flags", whose scope cannot be read from the script. [D]
- **Whose army.** Own army: E001, E002, E003, E006, E031, E032, E041, E042. A unit lost there on Classic is lost for good and Corrin falling is game over, so treat them like chapters: soft reset and restart. Fixed team: E004, E005, E007, E008. Their scripts switch on temporary Casual, so nobody is lost permanently. [D]
- **Items on fixed-team maps stay there.** The convoy is off; drops can only be used during that map. Only the listed end reward goes to the convoy. [D][W]
- **Scaling.** Own-army maps add levels with story progress: Lunatic progress is 6 after Ch 7, then 7, 8, 9 (Ch 10), 11, 12, 14, 15, 17, 18, 20 (Ch 17), then +2 a chapter to 40 at Ch 27. Enemies gain (progress minus the map's reference level) and promote past 20. Fixed-team maps never scale. [D] Early visits are therefore the easy ones.
- **Conquest.** Your army gains no experience on own-army DLC maps, except Boo Camp (E002), which gives it normally. [D] (data.md DAT-29)
- **When reinforcements act.** Unless a map says otherwise, a wave "on turn n" appears at the END of enemy phase n and first acts in enemy phase n+1: you always get one full turn to hit it first. Blocking works only for the groups and tiles in `stages-blocking.md` (placement code, data.md DAT-28).
- **Mod, all maps.** The mod does not edit these files; only its class, skill and item changes apply (reward books keep their level requirement: corrected 2026-12-25, only the item text was shortened, Eternal Seal sells for 1200G instead of 1000G, Ballistician weapon cap 251 instead of 96). [M]

### What the rewards do [D]

| Reward | Effect |
|---|---|
| Dread Scroll | Dread Fighter, either sex: Even Keel (4 less magic damage on even turns), Iron Will (4 less magic damage when attacked), Clarity, Aggressor (+7 damage when starting the fight) |
| Ebon Wing | Dark Falcon, either sex: Speed +2, Relief (heals 20% if nobody is within 2), Rally Movement, Galeforce (act again after a kill on own attack, not in a pair) |
| Exalt's Brand | Great Lord, women only: Dual Striker, Charm, Aether, Awakening |
| Hero's Brand | Lodestar, men only: Dancing Blade, Charm, Dual Guardsman, Speedtaker |
| Fell Brand | Grandmaster, men only: Tactical Advice, Solidarity, Ignis, Rally Spectrum |
| Vanguard Brand | Vanguard, men only: Heavy Blade, Veteran Intuition, Aether, Strengthtaker |
| Sighting Lens | Ballistician, men only: Survey, Opportunity Shot, Rifled Barrel, Surefooted |
| Witch's Mark | Witch, women only: Shadowgift, Witch's Brew, Warp, Toxic Brew |
| First Blood | The user can activate Dragon Veins from then on |
| Arms Scroll | Raises the rank of every weapon type the user can wield |
| Boots | Movement +1, permanent |
| Paragon | Skill: doubles EXP gained |
| Aether | Two-hit skill, Skl x 0.5%: Sol, then Luna. Book needs level 25, or advanced 5 |
| Veteran Intuition | Crit avoid +15. Needs level 10, or advanced |
| Heavy Blade | Str +3, Spd -1. No level needed |
| Warp | Move next to any ally, then act. Needs level 35, or advanced 15 |
| Pebble | Dagger, Mt 1, Hit 80; no crits, follow-ups or attack skills |

## Xenologue: Ghostly Gold (E001)

1. **Goal.** Survive 8 turns; lost if Corrin or the whole army falls. 12 slots: 6 on the west edge (2-3, 8-14), 6 on the east (26-27, 8-14). No joins or leaves. [D]
2. **Items.** No chests or villages. **Gold is the reward**, dropped only by an enemy you kill: [D]
   - 5000G: Aegis Cavalier, Life and Death Samurai, Oni Savage, Kitsune and Wolfskin captains.
   - 3000G: two Cavalier captains, two Pavise Knights, two Outlaw captains, two Wyvern captains.
   - 2000G: two Shrine Maidens.
   - 1000G: Ninjas, Samurai and partners, Archers, Troubadours, Diviners, Dark Mages, Wyverns.
   The income is unlimited because the map repeats.
3. **Dragon Veins.** None.
4. **Talks and captures.** None; no effect on later maps.
5. **Enemies.** Reference level 10. Ten start on random spots, a mix of Lancers and at least four Ninjas. All are active from turn 1, but they run for the map edge and fight only what is in reach. Early stats (HP/Str/Mag/Skl/Spd/Lck/Def/Res): Aegis Cavalier 27/14/0/11/11/8/13/9; Samurai captain 27/10/0/13/17/8/8/9; Knight 28/14/0/10/6/7/14/5; Wolfskin 31/16/0/10/14/2/12/2. After Ch 26 they are promoted level 18: Swordmaster and Master Ninja Spd 35, Sorcerer Mag 33, Wolfssegner Str 35. [D]
6. **Reinforcements.** End of enemy phases 1 to 7, none on turn 8, in random groups of up to five from four pits: north-west ruin (11-12, 4-7), centre-west pool (11-13, 12-14), centre-south (14-17, 15-16), north, east of centre (16-19, 7-8). None arrive while more than 14 enemies stand on Lunatic. More come when more have been beaten. A type that came once is held back 3 to 5 turns. [D][W]
7. **Safe plan.** Go right after Ch 7 (inf.). Bring twelve; pair weak units. Let each half advance to a wall beside its nearest pits and close the exits, two tiles apart, so runners must stop in reach (inf.). Swordmasters and Ninjas are the only fast foes: meet them with a Knight or Corrin in dragon form. Each wave stands still for your next turn: hit it at the pit before it runs. Captains first; ignore 1000G runners past your line. Use bows on Wyverns, and stop chasing on turn 7 (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** None. Open: exact odds per group.

## Xenologue: Boo Camp (E002)

1. **Goal.** Rout. Lost if Corrin or the army falls. 12 slots at the south edge (14-21, 22-25). [D]
2. **Items.** None: the reward is EXP. [D][W]
3. **Dragon Veins.** None.
4. **Talks and captures.** None.
5. **Enemies.** Reference level 10. All are Faceless kinds that walk to the sigil on the mountain at the north centre (13, 2), through mist only they can cross, and leave there. A foe that leaves gives nothing. **Golden ones never start a fight**; the others hit whatever is in reach. Ten start at random spots, west (4-13, 18-25) and east (19-25, 15-21). Range: level 5 at 19/5/2/5/6/0/6/5 up to golden level 11 at 37/14/2/10/15/2/10/10 with Wary Fighter. Dangerous extras: Stoneborn 24/11/0/5/8/0/13/5 with Immobilize, Certain Blow, Lunge and a ranged Rock; golden captains level 12-13 around 44/19 with Sol or Miracle. Others carry Heartseeker, a stat Seal, Pavise or Aegis. After Ch 26 golden ones reach 70/31, Spd 32, Def 20, Res 24. [D]
6. **Reinforcements.** End of the enemy phase, five waves of five, the next one coming only when the field has thinned (held while more than 17 stand on Lunatic). Graves: (15, 18) and (10, 12) centre, (6, 21) south-west, (25, 14) east, (2, 13) west, (20, 7) north-east, (6, 7) north-west. You get a turn against each before it walks. [D] The script splits the last wave in two; the wiki counts 25 in all. [W]
7. **Safe plan.** Use it straight after Ch 7 to raise weak units (inf.). Start both halves toward the start groups. Feed golden ones to the unit that needs levels: they do not strike first, but they do counter, and join as dual-strike partners, so check the forecast. Keep a tough pair on the slope below the sigil so nothing leaves (inf.). Kill Stoneborn with magic: Res 5, Spd 8. Stay off the grave tiles. The waves are held only above 17 foes, so killing one group quickly brings the next: heal every turn and keep both halves linked in the middle (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** Six wave entries [D] against five groups [W]: same total, settled as one double last wave.

## Xenologue: Museum Melee (E003)

1. **Goal.** Defeat the boss; the map also ends when she escapes. 12 slots in the north hall around (10, 9). [D]
2. **Items.** Five locked chests: north-east (22, 3), east (23, 19), west (1, 15), south-west (2, 20), south (15, 28). Contents are random each visit. The boss and Locktouch enemies open them too and flee by the south-east exit (22, 29) with the loot; kill them to get it back. Reinforcement captains also drop a random item. Pools: basic arms (26), named and novelty arms with small items (94), silver, killer and dual arms (46), seals (Master, Heart, Partner, Friendship), brave and spy arms (13), effective and special arms (25), a rare set (Eternal Seal, Great Festal, Fortify) and the eight permanent stat boosters. [D] No gold.
3. **Dragon Veins.** None. Some walls can be broken.
4. **Captures.** Work here, unlike other xenologues, for captains who share a minor boss's face: Lloyd, Llewelyn, Zhara, Funke, Tarba, Gazak, Candace, Nichol, Senno, Daichi. [W]
5. **Enemies.** Guards reference 10, named captains 12, boss and generic captains 15. Boss at the centre (12, 20) with three Sky Knights moves from turn 1: Sky Knight 44/16/0/13/23/18/13/19, steel naginata, **Counter**, Lucky Seven, Locktouch, Divine Shield. From late game she is a Kinshi Knight with a Silver Yumi, up to 60/30, Spd 33. Sixteen staff guards. The Aegis Knights on the west side (5, 8), (5, 16), (5, 18) and the Pavise Oni on the east (19, 7), (19, 16), (19, 18) **never hunt**: they hold their places and hit what they can reach. Lancers (Wary Fighter) and Archers near the centre start hunting on turn 3, Automatons on turn 5, sooner if you are in reach. [D]
6. **Reinforcements.** End of every enemy phase up to turn 8, up to three groups a turn from random gates, eleven groups at most, none while over 20 enemies stand. Captains hold until turn 7 or until you are in reach. [D]
7. **Safe plan.** Bring Locktouch users or keys. Turn 1: two groups, one to the north-east chest, one west; a Knight pair in front of each. Fight in doorways. Pass wide of the holding Knights and Oni, or lure them with a sturdy pair one at a time. Shoot the boss from range 2 (bows, magic): Counter returns close damage. From turn 10 she heads for the exit: have a pair standing in the south-east by turn 8 (inf.). Open every chest before the kill, since her death ends the map.
8. **Mod.** See shared rules.
9. **Conflicts.** None. Open: the odds inside each pool, looked for in the script but not decoded.

## Xenologue: Beach Brawl (E004)

1. **Goal.** Rout. Pick one of eight family teams: a royal with two retainers (Ryoma, Hinoka, Takumi, Sakura, Xander, Camilla, Leo or Elise). The other seven teams are the enemy. Losses are not permanent. [D]
2. **Items and reward.** **Nothing comes home.** The only prize is a different ending scene per team, so eight clears see everything. In-map drops: each royal drops a stat booster, each retainer a small item (Allegro Harp, Azura's Salve, Concoction, Shell Horn); use them on the spot. [D]
3. **Dragon Veins.** Eight, one use each, royal only: every foe loses 8 in its stats, recovering bit by bit. (5, 6), (11, 7), (20, 3) north; (2, 16) west; (28, 13) east; (12, 26), (20, 22), (28, 29) south. [D]
4. **Talks.** Banter only; no supports, no captures.
5. **Enemies.** 21, fixed: royals level 5, retainers level 3, same on every difficulty, joke weapons. Camps: Ryoma (28, 3) north-east, Hinoka (18, 13) centre, Takumi (28, 23) east, Sakura (21, 29) south, Xander (7, 4) and Camilla (1, 4) north-west, Leo (12, 21) centre-south, Elise (3, 27) south-west. Most wait until you are in reach. Leo's team answers only when attacked; Takumi, Sakura, Elise and Azama never leave their tiles. [D]
6. **Reinforcements.** None.
7. **Safe plan.** Fight one camp at a time. Heal between camps, since nothing presses you. Before each camp, step the royal on a vein, then attack that same turn while the penalty is full. Kill the healer or the archer first with the fastest unit. Take the dropped booster at once: it lasts for the rest of the map. Avoid the marsh in the middle, 10 damage a turn. A ballista stands at (27, 23) and a Fire Orb at (4, 27); stay out of their lines or take them over (inf.). Leave Leo for last. Pair two units and keep the third behind them, because three units cannot hold a front (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** None. This map is optional for power; it counts for completion only.

## Xenologue: Royal Royale (E005)

1. **Goal.** Rout, with one of the same eight teams. Losses not permanent, convoy off. [D]
2. **Reward, to the convoy.** First clear **with each team**: a stat booster plus a scroll. Repeats with that team: the scroll only. [D]

   | Team | First clear only | Every clear |
   |---|---|---|
   | Ryoma | Energy Drop | Dread Scroll |
   | Hinoka | Speedwing | Dread Scroll |
   | Takumi | Secret Book | Dread Scroll |
   | Sakura | Seraph Robe | Dread Scroll |
   | Xander | Dracoshield | Ebon Wing |
   | Camilla | Talisman | Ebon Wing |
   | Leo | Spirit Dust | Ebon Wing |
   | Elise | Goddess Icon | Ebon Wing |

   In-map drops work as in Beach Brawl and stay there.
3. **Dragon Veins.** Eight, one use, royal only: a copy of each ally appears, and foes are frozen for a turn. (25, 7), (26, 17), (19, 13), (20, 30), (12, 4), (5, 8), (12, 21), (6, 25). [D]
4. **Talks.** Banter only.
5. **Enemies.** 21, fixed, royals level 10, retainers level 8, real weapons. Ryoma 43/20/2/22/26/22/16/13 Raijinto; Xander 44/27/4/23/16/24/26/13 Siegfried; Takumi 42/24, Skl 35; Saizo Skl 33; Leo Mag 25; Camilla 37/25, Def 22; Elise Mag 33 but Def 8; Effie Str 34, Def 28. [D]
6. **Waves.** Teams move on a clock, or early if in reach: turn 1 Sakura (30, 28) and Elise (2, 2); turn 7 Takumi (10, 12) and Leo (21, 23); turn 13 Hinoka (30, 10) and Camilla (1, 17); turn 19 Ryoma (12, 29) and Xander (19, 2). No reinforcements. [D]
7. **Safe plan.** Stay near your start and let each pair of teams come; do not wander into a sleeping camp. Beat Elise and Sakura's teams first: both royals have low Def. Save veins for turns 7, 13 and 19: use one as the wave steps into reach, then strike frozen foes with the copies. Use dropped boosters at once. Start with Xander or Ryoma: their 1-2 range swords answer everything (inf.). Sturdy retainers such as Effie make Elise's run possible (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** The east vein is at (26, 17) in the script, (17, 22) in the wiki: script kept. Check in play.

## Xenologue: Before Awakening (E006)

1. **Goal.** Rout. **5 slots** from your own army, beside green allies Chrom, Frederick and Lissa at the south-west (4-6, 18). Corrin's fall is game over; your losses are permanent. [D]
2. **Reward.** First clear with **nobody lost, allies included: Exalt's Brand, Hero's Brand and Pebble**. Any other clear gives only a Pebble. The one-time flag is set only by a clean clear, so a spoiled first try can be repeated for the brands. To the convoy. [D] No drops, chests or gold.
3. **Dragon Veins.** None.
4. **Talks.** Chrom with Corrin, Laslow, Selena or Caeldori; Lissa with Corrin, Odin or Ophelia; Frederick with Corrin or Jakob: dialogue only. No captures. [D]
5. **Enemies.** 12 at the start, reference level 1, so they stand well above the listed levels even at the earliest visit. Samurai (6, 15), Oni (11, 14) and Spear Fighter (8, 12) rush on turn 1; the rest wait until you are in reach. Skills: Seal Defense, Seal Speed, Vantage. **Boss**: Oni Savage on the north fort (9, 1), never leaves, HP +5, **Counter**, Hand Axe, about 32/14/7/6/11/4 (HP/Str/Skl/Spd/Def/Res) early [W]; level 20 with 58/34 late. Late Swordmasters reach Spd 34. [D]
6. **Reinforcements.** Ninjas in pairs with Lunge, Poison Strike and Savage Blow, at the end of the enemy phase: turn 1 north forts (8, 6), (11, 6); turn 2 middle forts (8, 12), (11, 12); turn 3 north; turn 4 both pairs. Ten in all. **A unit standing on a fort blocks it.** [D]
7. **Safe plan.** Go right after Ch 7. Corrin, two sturdy units, a healer, a mage. Turn 1: keep Lissa behind you; let the three rushers hit a Knight or dragon Corrin, kill them with Chrom's help. Turn 2: stand on both middle forts to stop four Ninjas. Hold the bridge (9-11, 10) while the north pairs come. Heal Chrom each turn: he attacks on his own. Then climb, and kill the boss with magic from range 2, never adjacent; his Hand Axe answers at range, so use a healthy caster (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** Store text on the Pebble differs from the script; script kept.

## Xenologue: Hidden Truths 1 (E007)

1. **Goal.** Rout with a fixed trio at the centre (9-11, 15-16): Owain, Inigo, Severa. Losses not permanent. [D]
2. **Reward.** **Fell Brand** on every clear, to the convoy. In-map only: Talisman (west Oni Chieftain), Dracoshield (south General), Energy Drop (south-east Sorcerer), Steel Katana (north-east Master Ninja), then from reinforcements Elixir (Great Knight), Seraph Robe (Kinshi Knight), Speedwing (Malig Knight). [D]
3. **Dragon Veins.** None.
4. **Talks.** Inigo with Severa gives an Umbrella (this map only). [D]
5. **Enemies.** Fixed on all difficulties; 37 in all. Your team: Owain 35/14/8/21/25/14/14/10 with Wyrmslayer, Levin Sword, Spirit Dust; Inigo 39/16/4/18/22/19/13/7 with Killing Edge; Severa 35/17/2/22/19/10/16/9 with Silver Sword, Armorslayer. Groups wake: west and south-west turn 1, south and north Oni turn 2, south-east mages and north-east Ninjas turn 3, boss and Great Master turn 10. **Boss**: Swordmaster 41/21/6/20/21/0/21/13, Sunrise Katana, north (12, 2). [D]
6. **Reinforcements.** End of enemy phase: turn 1 three Mercenaries south-west (4-6, 21-23); turn 3 Great Knight and two Cavaliers south (5-7, 26), Kinshi and three Sky Knights north-west (3-5, 4-6); turn 6 Malig and four Wyvern Riders from the south. Beside the boss: Sniper, Master of Arms (turn 8), Onmyoji (turn 9), Swordmaster. [D]
7. **Safe plan.** Turn 1: Inigo talks to Severa, then pair them. Send Severa's Armorslayer at the south General and Owain west with Levin Sword after his Spirit Dust. Hold the centre-south so only one or two can reach you. Use every looted booster at once. Turn 3 on: armour and horses to Severa, mages to Owain. Turn 7-8: Wyrmslayer on the Wyverns. Swap which partner leads to spread damage; drink the Concoctions at half HP. Go for the boss around turns 12 to 14 with the Silver Sword, after his guards have come down. [W], order partly (inf.)
8. **Mod.** See shared rules.
9. **Conflicts.** None.

## Xenologue: Hidden Truths 2 (E008)

1. **Goal.** All three of a fixed trio (Odin, Laslow, Selena; start west, 6-8, 12-13) reach the exit beside the throne in the east (30, 5-7). Losses not permanent. [D]
2. **Reward.** **First Blood** on every clear, to the convoy. In-map only: Vulnerary, Fimbulvetr, Concoction, and an Elixir from a reinforcement Falcon Knight. The trio's own First Blood stays there. [D]
3. **Dragon Veins.** South-west (5, 18), south (12, 20), south-east (19, 19): each heals the user, adds 4 to all stats but HP and lets them act again. When all three are used, a fourth opens at the centre (15, 11): it moves the island north, gives its user a skill trio (Odin Sol, Quixotic, Tomefaire; Laslow Astra, Aegis, Death Blow; Selena Luna, Counter, Warding Blow) and calls ten guardians to the throne. [D]
4. **Talks.** Odin with Laslow gives a boost; Laslow with Selena counts toward the last wave. [D]
5. **Enemies.** Fixed. Odin 28/11/15/17/13/17/13/11 (Mjolnir, Fire), Laslow 33/20/0/21/17/19/15/9, Selena 29/17/4/17/21/14/17/12 (Armorslayer). **Boss**: Arete, Strategist 40/13/21/19/18/0/18/15, Ragnarok and Physic, near (27, 6), with two Maids. Guardians: Wyvern Lord, Malig Knight, two Generals, two Paladins, four Lancers. [D]
6. **Reinforcements.** Tied to veins: after the first, two Ninjas at the west edge (1, 15-16); second, Great Master with two Samurai (1, 15-17) and a Dark Knight with a Sniper (27, 11); a turn after the third, a slow Berserker 52/32 and Onmyoji with Miracle (1, 15-16). More than two turns after the island moves, Falcon and two Sky Knights (1-2, 5-7), and four Kinshi with Lunge (2, 4-8). Stepping into (26-29, 10-15) also calls the guardians, at once: they act in the enemy phase that follows. [D]
7. **Safe plan.** Each unit takes one vein, one at a time, and clears its wave before the next. Heal fully before the third. Then leave the slow pair behind: movement 3. Give the fourth vein to Selena or Laslow (inf.). Armorslayer for Generals. You need not kill Arete: go for the exit once the way is open, inside two or three turns.
8. **Mod.** See shared rules.
9. **Conflicts.** The wiki notes that veins used together skip waves; not needed here.

## Xenologue: Vanguard Dawn (E031)

1. **Goal.** Beat all three bosses, **or** hold out: 15 turns on Lunatic, 12 below. Lost if an enemy takes the north-centre tile (10, 1). Own army, 15 slots inside the north fortress. [D]
2. **Reward.** **Vanguard Brand** on every clear, to the convoy. Books dropped by the bosses **each run, only if killed**: **Aether** (Knight, 9, 21), **Veteran Intuition** (Diviner, 3, 19), **Heavy Blade** (Samurai, 21, 19). Apothecaries carry Gold Bars but do not drop them. [D]
3. **Dragon Veins.** None. Breakable: door (16, 16), 70 HP; wall (12, 9), 40 HP. Healing tiles (12, 2), (9, 4).
4. **Talks and captures.** None.
5. **Enemies.** 44 at the start, reference level 8. About 28 march from turn 1, on your units, the barricades or the inner rooms, by the west and the east. **14 in the centre-south hold their places** (4-12, 14-21), among them three Archers, two Dark Mages, two Samurai and the Knight boss's guards. The bosses never move: Knight 33/16/0/12/7/7/17/6 (Vantage, Divine Shield, Wary Fighter); Diviner 22/0/9/10/11/3/4/8; Samurai 26/9/0/11/15/7/8/9. Late: General 65/37, Def 40; Onmyoji Mag 30; Swordmaster Spd 34. They promote at Ch 15 to 22. [D]
6. **Reinforcements.** End of every enemy phase, turns 1 to 12 (turn 12 on Lunatic only), from the south gates (4, 22) and (12-13, 22), at the far end from you. Two groups on turns 6, 8 and 11. [D]
7. **Safe plan.** Go right after Ch 7 (inf.). Turns 1 to 4: hold the fortress openings with Knights and Corrin, casters behind; never leave the tile (10, 1) uncovered, and keep one spare pair beside it all map. From turn 5, once the first rush is dead, push with your best five while the rest keep the doors. East first: the Samurai (lance or magic) has no holding guards near him. Then the Diviner in the west (Def 4), drawing the Archer, Knight and Dark Mage at (4-5, 14-15) one by one. Last pull the centre group apart from its edge and take the Knight with magic from range 2: Res 6, but Vantage lets him strike first when hurt. Killing the third boss ends the map. If the push stalls, holding to turn 15 still pays the Brand; repeat later for books. (inf.)
8. **Mod.** See shared rules; books keep their levels there too (corrected 2026-12-25).
9. **Conflicts.** The wiki and in-game text say 12 turns; the script sets 15 on Lunatic. Script kept.

## Xenologue: Anna on the Run (E032)

1. **Goal.** Rout with green Anna alive; lost if she or Corrin falls. Own army, 11 slots along the south edge (y 18-20). [D]
2. **Reward.** First clear: **Anna joins**, as long as she is not already in the army: Outlaw level 10, 23/9/11/10/14/15/6/15, Locktouch, Movement +1, and the personal skill Make a Killing. She brings an **Arms Scroll**. Repeats give nothing. She can marry only Corrin. One drop: Door Key from Llamar (12, 17). [D][W]
3. **Dragon Veins.** None. Doors: (12, 18), (14, 13), (3, 11), (9, 10), (14, 5).
4. **Captures.** None noted.
5. **Enemies.** 14 Berserkers, all rushing from turn 1, reference level 10. Leaders Llewelyn and Lloyd as a pair in the north-west house (5, 2): early Lunatic about 47/14/0/11/10/2/10/4; the rest about 35/12/0/9/8/2/8/2, axes and clubs, one Bolt Axe, one Berserker's Axe. Late: 80/33 with Spd 25 and 70/32 with Spd 23. [W]
6. **Reinforcements.** None. **Anna moves**: on turn 1 she warps to the house (14, 3), then after each fight she is in, on to (9, 8), (3, 9), (14, 11), (12, 16), closer to you each time. [D]
7. **Safe plan.** Go right after Ch 7: Spd 8 means anyone with Spd 12 doubles them. Swords, katanas and magic have the advantage over axes and clubs. Turn 1: kill Llamar and take the key, or break the south door. Turns 2 to 4: two pairs north through the middle toward her next house, one pair on the west. Their hit rates are poor, crits are the danger: use high-Def leaders in pairs. Heal Anna with a staff whenever she is in range. Leave the leader pair for last, with magic (Res 4). (inf.)
8. **Mod.** See shared rules.
9. **Conflicts.** The base stats listed in the data are lower than the wiki's Lunatic table; the table includes difficulty bonuses, so it is quoted here. Exact early numbers: check in play.

## Xenologue: Ballistician Blitz (E041)

1. **Goal.** Seize the west fort (4, 12). Own army, 14 slots on the east side in three groups (28-30, y 4-6, 11-13, 18-19). [D]
2. **Reward.** **Sighting Lens** on every clear, to the convoy. Village (20, 9), north of centre: one random item; two enemy Outlaws head for it from turn 1. Hidden drop: Tinted Glasses, an accessory, from a Ballistician of the turn 4 wave. [D]
3. **Dragon Veins.** None.
4. **Talks and captures.** None.
5. **Enemies.** 21, reference level 10. 14 Ballisticians with Spd 4, which almost anyone doubles; they wake on turns 1, 2, 3 and 8. Two Outlaws, a Mercenary and Archer pair, a Shrine Maiden with Physic (Freeze later). **Boss**: Ballistician 38/17/4/12/5/13/14/7, Vantage, Natural Cover, Rifled Barrel, shortbow; late 62/34, Def 31. [D] Cannon shots leave a target at 1 HP and never kill. [W]
6. **Reinforcements.** End of the enemy phase. Turn 4: a pair of Ballisticians on the east fort (30, 12), behind you, with Point Blank and Trample. Turn 5: two on the north forts (13, 8), (15, 8) and two on the south forts (13, 16), (15, 16). A unit on a fort blocks it. [D]
7. **Safe plan.** Turn 1: a fast mounted pair to the village; the Outlaws are nearer than they look. Leave one strong pair near the east fort: let the turn 4 pair appear and kill it on your turn 5, before it fires, for the glasses (inf.). Because cannons cannot kill, the real danger is a second attacker after a shot: heal anyone on 1 HP or pull them back the same turn. Advance down one corridor, not three. Stand on the forts by turn 5 or stay out of their reach. No fliers. Boss: adjacent melee from full HP; Vantage lets him shoot first when hurt, so finish him in one round (inf.).
8. **Mod.** See shared rules.
9. **Conflicts.** None. Open: the village's item list; the script calls a random pool that was not decoded.

## Xenologue: Witches' Trial (E042)

1. **Goal.** Seize the shrine in the north (19, 1). Own army, 13 slots in the south-west (4-13, 13-18). [D]
2. **Reward.** **Witch's Mark** on every clear, to the convoy. Drops: **Warp** book from the leading paired Witch of the turn 10 wave; Rimmed Glasses, a hidden accessory drop, from a Witch of the turn 8 wave. [D]
3. **Dragon Veins.** None.
4. **Talks and captures.** None.
5. **Enemies.** Reference level 10. Witches warp beside an ally of theirs and strike units near it. Knights with Pavise 31/17, Def 17, Res 7. Carriers of Beast Killer, Wyrmslayer, Hunter's Bow and Armorslayer. Groups start from the east: (23, 12) turn 1; (26-27, 11-13) turns 3-4; (29-30, 11-12) turn 5; those by the shrine (15-17, 3-5) turn 6. Entering (10-20, 1-10) wakes the rest. **Boss**: Witch 36/1/19/7/13/11/12/19, Nosferatu, Malefic Aura, Demoiselle, Savage Blow; late 56 HP, Mag 36, Spd 30. [D]
6. **Reinforcements, while the boss lives.** Witches: two at the end of your own turn 1, which act that same enemy phase; then the end of enemy phases 2 (two), 4 (three), 6 (three), 8 (three, one with the glasses), 10 (four, with the Warp pair). You get a turn against each of these. [D][W]
7. **Safe plan.** Do not go north. Fight in the south-west corner, a tight block with casters in the middle, so a warping Witch can reach only the outside. High-Res units on the rim: Felicia or Jakob suit it, and their promoted class learns Tomebreaker later. Witches have the least Def of the foes here: answer them with physical hits. Break the eastern groups as they come. Hit each Witch wave from outside its reach only if safe; otherwise let it warp into your block. Stay until turn 11 for both drops, then climb with the block together. Boss: strong physical hit, no chip damage, since Nosferatu heals her. (inf.)
8. **Mod.** See shared rules.
9. **Conflicts.** Script waves on even turns against wiki sightings on turns 9 and 11: the same waves, seen from the next player phase.

## The two Anna gifts (no battle)

- **A Gift from Anna** (content 51, script E043). Choose **one**: Witch's Mark or Sighting Lens. Once per save file. [D][W] Both also come from repeatable maps (E042, E041), so nothing is lost by the choice. Goes to the convoy.
- **Another Gift from Anna** (content 53, script E044). **Boots and the Paragon book**, both. Once per save file, to the convoy. [D][W] The only Boots and Paragon in the DLC: collect in each campaign at the first Dragon's Gate visit, and give Paragon to whoever levels most (inf.).
- The script tests a flag before giving, so loading the scene again pays nothing. [D]

## Coverage check

- **E001**: no [DROP] items, chests or villages; carried gold of every type listed. Confirmed.
- **E002**: nothing to collect. Confirmed.
- **E003**: 5 chests, captain drops, 8 item pools. Confirmed; odds open.
- **E004**: 8 royal and 16 retainer in-map drops; no ItemGain. Confirmed.
- **E005**: 16 first-clear ItemGains (8 boosters, 8 scrolls) and 8 repeat scrolls. Confirmed.
- **E006**: Exalt's Brand, Hero's Brand, Pebble (clean first clear); Pebble (other). Confirmed.
- **E007**: Fell Brand; 7 in-map drops; Umbrella talk. Confirmed.
- **E008**: First Blood; 4 in-map drops. Confirmed.
- **E031**: Vanguard Brand; Aether, Veteran Intuition, Heavy Blade. Confirmed.
- **E032**: Anna joins; Arms Scroll; Door Key. Confirmed.
- **E041**: Sighting Lens; Tinted Glasses; village (20, 9). Confirmed; village pool open.
- **E042**: Witch's Mark; Warp; Rimmed Glasses. Confirmed.
- **E043, E044**: Witch's Mark or Sighting Lens; Boots and Paragon. Confirmed.
