# Base-game systems (Valheim 1.0.32)

Working outline for the handbook. Solo, Very Hard combat, everything else default. Mods are not covered here.

Labels: **(D)** read from the game's data or code (Y1 to Y3). **(R)** reported by a guide. **(J)** judgement. **(U)** unsettled. A section with no label on a line is (D).
Difficulty maths is in `difficulty.md`; best gear, foods and comfort lists are in `endgame.md`.

> Warning for anyone querying `source-notes/data/*.json`: prefabs appear several times. For `Player`, `Skills` and other prefabs use only rows with `_b` = `c4210710`. The stub copies hold wrong values (for example 75 base stamina and a 10 s death cooldown).

## 1. Food

- Unlock: start of the game. Three different foods at once; feasts and drinks such as Oat Milk use a food slot too. Meads do not.
- Base without food: 25 health, 50 stamina, 0 eitr. Everything above that is food, trinkets and some gear.
- Each food gives health, stamina and sometimes eitr. The value fades: `full value x (time left / burn time)^0.3`. At half time it still gives 81%, at 10% it gives 50%.
- The same food can be eaten again only below **half** its burn time. With three foods active, a new food can replace one that is past half.
- Food also heals: the sum of the foods' regen values every 10 s, times the regen modifiers.
- Early foods (health/stamina): cooked boar 30/10, neck tail 25/8, cooked deer 35/12, Carrot Soup 15/45, Deer Stew 45/15, Queen's Jam 14/40, Boar Jerky 23/23, Sausages 55/18, Turnip Stew 18/55, Onion Soup 20/60, Wolf Skewer 65/21.
- Feasts last 3,000 s and count as one food. They need the Serving Tray (140 coins) and spices from the Bog Witch. Each spice unlocks after a boss or creature (section 26).
- Cooking times: small meats 25 s; lox and serpent 60 s on the iron cooking station; oven 50 s. Leaving food past done turns it to coal.
- Efficient use: two health foods and one stamina food for fights, two stamina and one health for building and sailing (J). Refresh at half time rather than at zero.
- Mistakes: fighting on fading food; eating a bukeperry, which clears all foods; dying, which also clears them.

## 2. Stamina

- Regen 6 per s, rising as the bar empties: `6 x (1 + (1 - current/max))`. It starts 1 s after the last use. x0.8 while the block is held; none while attacking, dodging, swimming, running or encumbered.
- Costs: run 8 per s (falling to half at Run 100), jump 10, dodge 15 (half at Dodge 100), swim 6 falling to 3 per s, sneak 5 per s falling to a quarter, encumbered 5 per s.
- Attack stamina falls by up to a third at skill 100.
- At zero stamina a block fails, and swimming costs 5% of maximum health per second.
- Mistake: holding the block between hits. It slows recovery by a fifth.

## 3. Eitr

- Unlock: Mistlands foods; there is no base eitr. Regen 2 per s with the same "faster when empty" curve and 1 s delay.
- Regen bonuses add up: Eitr-weave +40/+40/+20%, Embla +50/+50/+30%, Caller +60/+60/+40% plus the Caller cape +20%.
- Eitr cost falls by up to a third at skill 100. Blood staves cost health instead or as well.

## 4. Health regeneration

- Only food ticks heal over time (every 10 s). Multipliers: Rested x1.5, Resting x3, Wet x0.75, Cold x0.5. Bonuses above 1 add together; penalties multiply.
- Burst healing: health meads 50 / 75 / 125 over 10 s on a shared 120 s cooldown.

## 5. Rested and comfort

- **Comfort = 1 + 1 if sheltered + the best piece of each comfort group within 10 m.** Furniture counts only when you are sheltered (roof overhead and at least 80% cover).
- **Rested time = 8 min + 1 min per comfort above 1.** Comfort 2 is 9 min, 17 is 24 min, 22 is 29 min.
- Rested: health regen +50%, stamina and eitr regen +100%, **skill gain +50%**.
- Get it by 20 s of Resting: by a fire, or seated, sheltered; not wet, cold, freezing or burning, and not noticed by enemies. Waking from a bed gives it at once.
- Groups: fire, bed, banner, chair, table, carpet, display, decor, garland, lantern, leisure. Two pieces of one group never add up.
- Maximum without seasonal pieces **22**; with the Maypole and Yule Tree **24**. Both are disabled outside their real-calendar season (D). Pieces already built keep counting (J: the code checks only that the piece stands there).
- Efficient use: put a fire, bed, chair, table and rug in every forward base; portal home for the long buff before a boss.
- Mistakes: counting several chairs; a fire or hot tub that has gone out.

## 6. Skills and death penalty

- Every skill caps at 100. There is no shared cap.
- Next level needs `0.5 x (level + 1)^1.5 + 0.5` points.
- Points per use: most weapons, pickaxe, wood cutting and magic 1; bows and spears 1.5; block, jump and sneak 0.5; swim 0.3; fishing, cooking, farming, crafting and dodge 0.25; run and ride 0.2. A parry counts double for Block, hitting a creature counts 1.5x, a perfect dodge counts 1 against 0.1 for a plain roll.
- Weapon skill moves average damage from 40% to 100% of the listed figure, with a random spread of about 15 points either way.
- Cooking and crafting stations give up to a 25% chance of one bonus item at skill 100, and crafting gets faster.
- **Death: every skill loses 5% of its level** and progress to the next level. A second death within 10 minutes costs no skill.
- Efficient use: train while Rested. Skill loss is a share of the level, so deaths hurt most late.

## 7. Tombstones and corpse runs

- On default settings all carried and equipped items go to the tombstone, marked on the map. Foods and effects are cleared.
- Emptying it gives **Corpse Run for 50 s**: run and jump stamina -75%, blunt, slash and pierce halved, +150 carry weight, and healing.
- It empties in one press if everything fits.
- Efficient use: keep a spare set, food and a poison or frost mead at home (J). Clear inventory space before the run.
- Mistake: running naked into the camp that killed you, on empty food.

## 8. Stagger

- Physical and lightning damage fill a stagger bar. A creature's bar is its maximum health x its stagger factor (0.5 for most humanoids, 0.3 for greydwarfs, trolls, fulings and seekers). Factor 0 means damage never staggers it: blobs, leeches, tentacles, serpents and every boss.
- A staggered creature takes **double damage**.
- The player's bar is 40% of maximum health and drains in 5 s. Food health therefore decides how hard a hit you can block.
- Very Hard cuts your damage before it fills the bar, so staggering takes 43% more hits.

## 9. Block and parry

- Only frontal hits. Block power = (base + per-level bonus) x (1 + half the Block skill): +50% at 100. Damage passes through the armour formula with block power in place of armour, then through your real armour.
- **Parry: raise the block within 0.25 s of the hit.** Multiplier on block power: bucklers 2.5, round shields 1.5, most weapons 2, knives 4, fists 6. Tower shields and the Serpent Scale Shield cannot parry.
- A block fails completely if what gets through fills your stagger bar, or if stamina is at zero.
- A parry costs no stamina, and staggers the attacker if its data allows. It does **not** stagger any boss except Eikthyr, nor the Void Troll.
- A normal block costs up to 10 stamina.
- Some attacks ignore blocks, mostly clouds, novas and summons: blob poison, shaman poison, Fader's flame breath. Boss area attacks often cannot be dodged either; move out.
- Mistake: assuming any parry works. Check the table in `difficulty.md`.

## 10. Dodge, sneak and backstab

- Dodge costs 15 stamina. A hit during the roll is a perfect dodge: half the stamina back, +5 adrenaline, ten times the skill. You cannot roll while encumbered.
- Sneak: visibility depends on light and Sneak skill. Skill trains ten times faster close to enemies.
- Backstab: unaware target, once per 300 s per creature. Knives and fists x6, most weapons x3, sledges x2.

## 11. Damage types and resistances

- Types: blunt, slash, pierce, chop, pickaxe, fire, frost, lightning, poison, spirit.
- Scale: slightly resistant 0.75, resistant 0.5, very resistant 0.25, immune 0; slightly weak 1.25, weak 1.5, very weak 2. Several sources of the same type do not add up: the strongest applies.
- Useful weaknesses: skeletons blunt; trolls pierce; blobs blunt, and frost or lightning; greydwarfs fire (very weak); draugr nothing special; surtlings frost; charred and fallen warriors spirit; wraiths and ghosts spirit; Morgen lightning. Jotun warriors resist pierce and are very resistant to frost.
- Poison: only the strongest dose counts, and it lasts longer the stronger it is. Fire stacks, 5 s, and goes out faster when wet. Spirit lasts 3 s. Frost slows for up to 15 s.
- Resistance sources: poison mead (very resistant, 10 min), frost mead (resistant, 10 min), barley wine (fire, 10 min), capes (frost), Root mask (poison), powers.

## 12. Armour formula

- Armour = helmet + chest + legs + cape.
- If armour is less than half the hit: `damage - armour`. Otherwise: `damage² / (4 x armour)`.
- Doubling a hit therefore roughly **quadruples** what gets through once armour is high. Resistances apply before armour, so halving a hit saves far more than half.
- Most armour gains 2 per quality level per piece.

## 13. Weapon types

- Swords slash, maces blunt, axes slash and chop, spears and atgeirs pierce, knives slash and pierce, fists blunt or slash. The last hit of a normal chain deals double damage.
- Quality adds 6 to most weapons, 10 to the Bloodgold tier.
- Carry one blunt and one other type (J). Pierce is resisted by Bonemass, Yagluth, the Queen, Fader, Kall, skeletons and charred, so a pierce-only kit struggles at most bosses.

## 14. Bows and crossbows

- Bow draw takes 2.5 s at skill 0 and **0.5 s at skill 100**. Damage scales with the draw, so always draw fully.
- Draw stamina per second: Crude 4, Finewood 6, Huntsman 8, Draugr Fang 10, later bows 14. Holding at full draw costs half.
- Crossbows take 3.5 s to reload, 1.75 s at skill 100, need no draw and have a much faster bolt.
- Bow damage adds the arrow's damage. Arrow choice is often half the shot.

## 15. Magic

- Unlock: Mistlands (black cores, eitr refinery, galdr table). Two skills: Elemental and Blood.
- Protection staff: shield absorbs 200 plus 5 per Blood Magic level, for 60 s plus 60 s per item level. Cost 60 eitr and 40% of health.
- Summon staves cost 100 to 120 eitr and 40 to 60% of health.
- Efficient use: cast blood magic, then heal; never open a fight below half health.

## 16. Adrenaline and trinkets

- New trinket slot; the first ones are forge items from bronze (Black Forest). The trinket sets the size of the adrenaline bar.
- Gain: attacks 1 on most hits, stagger an enemy 3, perfect dodge 5, plus blocks and parries. It starts to drain after 6 to 10 s. When full it fires the trinket's effect and empties.
- List and effects in `endgame.md`.

## 17. Durability and repair

- Repair is **free** at the station the item was made at, if its level is high enough. The hammer repairs buildings at no material cost.
- Shields lose durability in proportion to how far the hit exceeds block power.
- Mistake: leaving on a long trip without a repair pass. Drop a workbench in the field; it costs 10 wood.

## 18. Crafting stations

- Item level needed = recipe level + (quality - 1). Upgrade cost: Q2 x1, Q3 x2, **Q4 x4** the per-level amount.
- Extensions must stand within 5 m (black forge and artisan 4 m, bellows 2 m).
- Workbench, forge, stonecutter, artisan table, galdr table, black forge and prep table need a roof and 70% cover. Cauldrons need a fire.
- Maximum levels: workbench 5, forge 7, cauldron 7, black forge 6, galdr table 5.
- Build range: workbench 20 m plus 4 m per extension; artisan table 40 m.
- **Forge of Potential** (Mountain): raises gear past its normal maximum with idols. 65% chance; failure destroys the item. See `endgame.md`.

## 19. Structural support

| Material | Max support | Min | Loss up | Loss sideways |
|---|---|---|---|---|
| Wood | 100 | 10 | 12.5% | 20% |
| Core wood | 140 | 10 | 10% | 16.7% |
| Timberwood | 200 | 10 | 7.7% | 20% |
| Stone | 1,000 | 100 | 12.5% | 100% |
| Iron-reinforced | 1,500 | 20 | 7.7% | 7.7% |
| Black marble | 1,500 | 100 | 12.5% | 50% |
| Grausten | 2,000 | 100 | 10% | 33% |
| Ice | 1,000 | 100 | 12.5% | 33% |
| Ancient | 5,000 | 100 | 6.7% | 25% |

- Ground contact gives full support. Below the minimum, the piece breaks. The colour when aiming the hammer shows it: blue grounded, green to red weaker.
- Unroofed wood weathers to 50% health and no further. It does not collapse from rain.
- Iron beams for wide roofs; stone cannot overhang at all.
- **Deep North:** snow builds up on pieces. Loaded pieces with weak support take steady damage. A shield generator's dome (30 m) prevents it, as do short spans.

## 20. Fire and smoke

- Campfire and hearth: 5,000 s per wood, hold 10 and 20. Torches: 20,000 s per resin (wooden 10,000).
- Smoke must escape. Standing in it costs health, and a blocked fire goes out. Leave a chimney gap that rain cannot enter.
- Fire spread to buildings is **off** by default; the exception is Ashlands, where cinders burn wood. Use grausten there and a shield generator.

## 21. Weather, wind, day and night

- One day is 30 min, about 21 of it light. Weather rerolls every 666 s, by biome.
- The Swamp is always wet. The Mountain and Deep North always freeze. The Plains are windy.
- Sleep needs a roof, 80% cover, a fire near, no enemies near, and not being wet. Sleeping moves world time forward, so crops, fermenters and hives gain that time too (J, from their use of world time).
- Windmills and sails depend on wind strength. Cover also slows windmills.

## 22. Wet, cold and other effects

| Effect | What it does | Answer |
|---|---|---|
| Wet (120 s) | Health regen x0.75, stamina and eitr x0.85, weak to frost and lightning, resistant to fire | Fire, shelter |
| Cold | Health regen x0.5, stamina and eitr x0.75 | Fire, or any frost resistance |
| Freezing | -1 health per s, stamina and eitr x0.4 | Any frost resistance |
| Poison | Damage over time, one dose at a time | Poison mead before the hit |
| Tarred | Speed -50%, very weak to fire | Keep away from fire; wait it out |
| Smoke | 2 damage per s | Leave |
| Encumbered | Drains 5 stamina per s, no running or rolling | Drop weight |

Any level of frost resistance removes both cold and freezing entirely.

## 23. Portals

- Wood portal: 10 greydwarf eyes, 20 fine wood, 2 surtling cores. Tags must match in pairs.
- Will **not** pass: tin, copper, bronze, iron, silver, black metal, flametal and Bloodgold, as ore, scrap or bar; Petrified Tissue; ancient metal; dragon eggs; dvergr extractor; mechanical spring; charred cogwheel; iron pits; Hildir's chests.
- **Stone portal** (Ashlands: 10 eyes, 30 grausten, 2 molten cores) carries all of the above. The one exception is the Sacrificial Blood from the last boss.
- Both ends must allow it (J: the check is on the portal you step into).
- Efficient use: finished gear always passes, so smelt and craft at a forward base instead of shipping ore.

## 24. Ships and carts

| Ship | Cost | Sail force |
|---|---|---|
| Raft | 20 wood, 6 leather, 6 resin | 0.05 |
| Karve | 30 fine wood, 10 hide, 20 resin, 80 bronze nails | 0.03 |
| Longship | 100 iron nails, 10 hide, 40 fine wood, 40 ancient bark | 0.05 |
| Drakkar | 100 iron nails, 30 ceramic plate, 50 fine wood, 25 yggdrasil wood | 0.085 |

Sail force alone is not top speed; hull drag differs (U).

- Wind: full force on the beam, 70% from dead astern, **zero** within about 37 degrees of a headwind. Moder's power gives a tailwind.
- Holds: Karve 2x2, Longship 6x3, Drakkar 8x4 slots.
- **Only the Drakkar survives Ashlands water.** Others take 1 to 30 damage every second, rising with depth into the zone.
- Cart: 20 wood, 10 bronze nails, 6x3 slots. The pull is 50 plus a tenth of the cargo weight, so a cart makes heavy ore light. Detach before a fight.

## 25. Farming, bees, mead and processing

- Crops take 4,000 to 5,000 s and need 0.5 m of free space around them (magecap 0.8), open sky and tilled soil.
- Where: carrot, onion, kale, oat, poteitr in Meadows, Black Forest and Plains; turnip there and in Swamp and Mistlands; **barley and flax only in Plains**; magecap and jotun puffs only in Mistlands. Crops in the Mountain, Deep North or Ashlands need a shield generator.
- Trees 3,000 to 8,000 s with 2 m of space (oak 3 m).
- Beehive: 1 honey per 1,200 s, holds 4. Open air; Meadows, Black Forest, Plains.
- Fermenter: 2,400 s for 6 meads. Needs a roof and 70% cover.
- Smelter and blast furnace: 30 s and 2 coal per ore, 10 ore and 20 coal at most. Kiln: 15 s per coal, 25 wood. Spinning wheel 30 s; windmill 10 s at full wind; eitr refinery 40 s; sap extractor 60 s, holds 10.
- Frigid Kiln: 5 ice to 1 frozen fuel. Frost Foundry: 50 s to finish a cast.
- Efficient use: one 2,400 s mead cycle, two bee harvests and a crop fit about one and a half days. Build several of each.

## 26. Traders

- **Haldor** (Black Forest): Megingjord 950 (+150 carry), circlet 620, fishing rod 350, bait 20 for 10, barrel hoops 100. After the Elder: Ymir flesh 120, thunder stone 50. After Moder: **Wider Pockets 1,000, one more inventory row.** After Yagluth: egg 1,500. After the Queen: **Deeper Pockets 2,000, another row.**
- **Bog Witch** (Swamp): Serving Tray 140, mead ingredients, vineberry seeds, scythe handle 200 after Moder. Spices: Elder, a serpent, Moder, Yagluth, the Queen, Fader and the last boss each unlock one.
- **Hildir** (Meadows): clothing, barber kit 600, iron pit 75. Most of her stock opens as you return her three chests.

## 27. Taming and breeding

- 1,800 s in total while fed and calm. Food keeps an animal fed for 600 s. It must stay unalerted, so leave the area but not so far that it unloads. Animal Whispers mead doubles the speed.
- Tameable: boar, wolf, lox, asksvin, moose, and hens from eggs. Bears cannot be tamed.
- Foods: boar carrot, turnip, onion, mushroom, raspberry, blueberry; wolf raw meats and sausages; lox cloudberry, barley, flax; asksvin vineberry, fiddlehead, smoke puff; moose lingonberry; hen seeds, barley, dandelion.
- Breeding: two fed adults within 3 m (lox 8 m). It stops at a crowd limit within 10 m: boar 5, wolf 4, moose 5, hen and asksvin 10, lox 4 within 20 m.
- **Young keep the parent's stars.** One two-star animal makes a two-star herd, worth x4 drops.
- Growth 3,000 s (lox 6,000). Eggs hatch in 1,800 s in warmth.
- Your own hits on tamed animals are reduced by Very Hard too; use the butcher knife.

## 28. Fishing

- 12 fish, each with its own bait and water. Quality 1 to 5. Rod 350 coins.
- Hold block to reel. Reel only when the fish is not pulling; stamina is the limit, so eat stamina food. The Northern Salmon drains hardest. At zero stamina the fish is lost.
- Skill 100 cuts both the holding and the reeling cost to a fifth (code defaults). The Fishing hat gives +20.

## 29. Raids

- **Every 46 min, 20% chance.** Very Hard does not change this. Needs a base value of 3 or more (three base pieces such as a workbench, fire or bed within 20 m) near you, and the right biome. The wolf raid needs no base.
- A raid spans 96 m and its timer stops if you leave. Raiders never have stars, except ticks and the escorts in Hildir's boss raids.
- Which raids can come depends on progress:

| Raid | From | Until |
|---|---|---|
| Eikthyr's army | start | Eikthyr |
| Greydwarfs | Eikthyr | the Elder |
| Swamp raid | the Elder | Bonemass |
| Trolls | first troll kill and the Elder | never stops |
| Skeletons, blobs, wolves, surtlings, bats, ghosts | Bonemass (surtlings and bats also need a kill) | never stops |
| Drakes | Bonemass | Moder |
| Fulings | Moder | Yagluth |
| Seekers and gjall | Yagluth | the Queen |
| Charred | the Queen | Fader |
| Jotuns, elakings | Deep North kills | the last boss |
| Hildir's three minibosses | each one's defeat | never stops |

- "Until" for the never-stop group was read from their key lists; any raid whose achievement matters should be checked against the achievement file.
- Efficient use: bigger walls matter less than a raised or moated floor (J).

## 30. Jotun invasion

- New in 1.0. Breaking a Black Ice orb starts one: 1 to 2 h, 100 to 300 m wide, freezing weather and ice in a normal biome. Up to three at once. Destroying the core orb ends it.
- They sit 1,000 to 12,000 m from the centre. Do not break an orb beside your base.

## 31. Forsaken powers

Active 300 s, cooldown 1,200 s. One at a time; change it at the starting stones.

| Boss | Power |
|---|---|
| Eikthyr | Run, jump and swim stamina -60% |
| The Elder | Chop and pickaxe damage +60%, health regen +30% |
| Bonemass | Blunt, slash and pierce -25%, blocks cost no stamina |
| Moder | Tailwind, frost resistance, +300 carry, +10% speed |
| Yagluth | All damage +10%, lightning resistance, Farming +25 |
| The Queen | Eitr regen x2, free sneaking, poison resistance |
| Fader | Fire resistance, adrenaline +100%, stagger taken -50% |

The last boss gives no power (also in `stages.md`). Older guides give Bonemass 50%; the current data says 25%.

## 32. Map, exploration, night and stars

- The map uncovers 50 m around you, on foot or by ship, so high ground does not help. The world has a radius of about 10,000 m.
- Stars: one star has x2 health and +50% damage, two stars x3 and +100%. Drops x2 and x4.
- Star chance per step is 10%, on Very Hard **14%**: about 12% one-star and 2% two-star.
- Some Meadows and Black Forest patches are special variants (Dark Meadows, Birch Meadows, Bones, Menhir and others). Dark Meadows doubles star chance again.
- Night brings extra spawns in most biomes, more of them after bosses. Sleep through it unless hunting night creatures.

## 33. Mistlands, Ashlands and Deep North

- **Mistlands:** mist blocks sight for you and for most enemies. The Wisplight clears a circle. The Feather Cape removes fall damage but makes you very weak to fire.
- **Ashlands:** lava heat builds quickly and burns at 70% of the bar, 10 then 60 damage every 0.2 s. Flametal chest and legs each add 20% heat resistance. Cinders burn wood. The ocean around it is hot too. Bring the Drakkar.
- **Deep North:** always freezing. Deep snow slows you by up to 50%; the shovel clears it. Snow load breaks weak roofs. Black Metal, Flametal and Bloodgold stay home unless you have the stone portal.

## Unsettled

- Real top speeds of ships (data gives forces, not speed). To be measured while playing.
- Night spawn tables per biome were read for structure, not listed here.
- `Trailership` is a sail-less ship prefab that is not in the hammer's build list; treat it as not buildable.

## Sources

- **Y1** Game data, decoded from 1.0.32: `source-notes/data/*.json` (Player, Skills, ItemDrop, Recipe, SE_*, Piece, RandEventSystem, EnvMan, Tameable, Procreation, Plant, Smelter, Fermenter, Beehive, Fish, Ship, Trader, Humanoid, KeySlider).
- **Y2** `assembly_valheim.dll` 1.0.32, read with `source-notes/tools/decomp.ps1`: Character, Humanoid, Player, Attack, HitData, SE_Rested, Skills, Ship, WearNTear, InventoryGui, RandEventSystem, StoreGui.
- **Y3** Extra classes decoded the same way (WearNTear, Fireplace, EffectArea, Minimap, PersistentEventSystem, AltBiomeList, Vagon, status effects).
- **Y4** Pindrop, comfort guide (cites 1.0.32): https://pindrop.gg/valheim/guides/comfort. Agrees on formula, 10 m, 22 and 24.
- **Y5** Pindrop, world modifiers: https://pindrop.gg/valheim/guides/world-modifiers. Agrees on raid timer, death penalty and the 10-minute cooldown.
- Blocked: valheim.fandom.com returned HTTP 402 to automated access. Not worked around.
