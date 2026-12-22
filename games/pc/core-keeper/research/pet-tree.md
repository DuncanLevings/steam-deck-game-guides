# Pet Tree: read from the installed files

Read 2026-12-21 from version 1.1.1 (`PetTreeMod.cs`), Workshop item 3852062462. Nothing here was tested in the game.

- `Name.cs` is a file in the mod's `Scripts/` folder. `bundle` is `source-notes/data/mod-pettree.json`.
- (Inf) marks our inference. "3/6/9%" means the value at 1, 2 and 3 points.

## Points

| Rule | Value | Reference |
|---|---|---|
| Points per pet level | 2, but 3 at levels 5 and 10. Level 10 = **22** | `CatTree.cs` (TreeRules) |
| Tree | 3 branches of 5 nodes; 14 points fill a branch | `CatTree.cs` |
| Order | Free. No node needs another | `TreeLayout.cs` |
| Ultimate | Each branch has one, at rank 1, 2, 3 with 8, 12, 14 points in it | `CatTree.cs` |
| Only one ultimate works | The one in the branch with most points; the first branch wins a tie | `TreeLayout.cs` |
| Adding points | Free | `PetTreeServerSystem.cs` |
| Moving points | **200 Ancient Coins** per save that lowers any node | `TreeLayout.cs`, `PetTreeServerSystem.cs` |
| Where | "TREE" tab beside the pet window. Changes count only after Save | `TreeWindow.cs` |

**Tree values start weak.** Percentages are multiplied by how many of eight bosses are beaten: x0.5 with none, x0.6, x0.7, x0.85, and full from four (`CatPower.cs`). Times, counts and chances mostly do not shrink. The eight: Glurch, Ghorm, Malugaz, Azeos, Omoroth, Ra-Akar, Urschleim, Core Commander (`Floor.cs`).

**Helper pets never attack.** Our three are helpers. On top of the tree, every point spent adds a little to your damage (for Earie, to minion damage). With 22 points: Arcane Symbiote about 4.8%, Owlux 2.1%, Earie 1.3%. (`CatPower.cs` BuffBond, `PetKinds.cs` BondScale)

Attacking pets also grow with bosses beaten: x1.05, x1.57 and x2.14 with 6, 7 and 8 (`Floor.cs`).

## Earie (summoner)

Reference: `PetKindsBuff.cs` (object 1261), names from `TreeEn.cs`, behaviour from `MoveBrain.cs`.

| Branch | Node | Points | Effect |
|---|---|---|---|
| Horde | Order | 3 | After a minion kill, all minions +3/6/9% damage for 4 s |
| | Next Prey | 3 | Each further kill adds 0.5/1/1.5 s to Order (8 s at most) |
| | Spread Out | 3 | Minions +2/3/4% while they fight two or more enemies |
| | Lead | 3 | Order lasts 0.7/1.4/2 s longer |
| | Troops | 2 | Order +0.5/1 s and Reinforce +1/2 s |
| | **Ultimate: Reinforce** | - | For 6 s after a minion kill, an extra strike every 1.5 s worth 0.2/0.35/0.5 of a minion |
| Royal | Target | 3 | Minions stack on one target, up to 5 stacks, +0.4/0.6/0.8% each |
| | Loyalty | 3 | Minions +1/1.5/2% against the enemy you hit |
| | Boss Hunter | 3 | Stacks last 1/2/3 s longer on bosses and elites |
| | Keen Fangs | 3 | +1/2/3% more at full stacks |
| | Focus | 2 | Stacks build faster: every 3 or 2 hits instead of 4 |
| | **Ultimate: Favor** | - | Your longest-serving minion +6/9/12% against bosses and elites (40% of that otherwise) |
| Soul | Soul Drain | 3 | Minion kills heal you 0.3/0.6/0.9% of max health, once a second |
| | Substitute | 3 | You take 1/2/3% less damage per soul held. A hit of a fifth of your health or more uses one soul and is cut by 30% |
| | Revive | 3 | Minions +1/2/3% while you hold a soul |
| | Soul Armor | 3 | 10/20/30% less damage for 3 s after a soul covers you |
| | Stay Calm | 2 | A soul every 17 or 14 minion hits instead of 20 |
| | **Ultimate: Pact** | - | Holds 4/5/5 souls instead of 3; a soul covers 40/55/70% |

**Recommended (Inf): Soul 14, Royal 8.** The Royal branch adds only about 9% at best and its ultimate helps one minion of many. Soul gives a solo Hard summoner the cover against single huge hits that the build lacks.

| Order | Node | Points | Total |
|---|---|---|---|
| 1 | Substitute | 3 | 3 |
| 2 | Stay Calm | 2 | 5 |
| 3 | Soul Armor | 3 | 8 (Pact opens) |
| 4 | Revive | 3 | 11 |
| 5 | Soul Drain | 3 | 14 |
| 6 | Royal: Target | 3 | 17 |
| 7 | Royal: Keen Fangs | 3 | 20 |
| 8 | Royal: Focus | 2 | 22 |

- For farming groups, swap Royal for Horde: Order 3, Lead 3, Spread Out 2.
- With **Black Miko** (about 3 minions, `apostles.md`) Favor covers a third of the damage. Royal 14, Soul 8 is then the better boss setup.

## Owlux (Stormbringer drill)

Reference: `PetKindsBuff.cs` (object 1228), `TreeEn.cs`, `MoveBrain.cs`.

| Branch | Node | Points | Effect |
|---|---|---|---|
| Rally | Tailwind | 3 | A wind stack every 0.5 s while you hit (5 at most, fades after 3 s): +1/1.5/2% attack speed each |
| | Victory Cry | 3 | A kill holds the wind for 1/2/3 s |
| | Ride Wind | 3 | +4/8/12% move speed at 3 or more stacks |
| | Uplift | 3 | A critical hit brings the next stack 0.07/0.13/0.2 s sooner |
| | Flap | 2 | Keeps 35/50% of the stacks when the wind drops |
| | **Ultimate: Tempest** | - | At full wind, a 6 s storm: +5/8/11% attack speed |
| Eye | Dive | 3 | Every 6 s marks your last target for 4 s: +3/4.5/6% crit against it |
| | Sharp Beak | 3 | +6/12/18% crit damage against the mark |
| | Boss Hunter | 3 | Mark lasts 0.7/1.4/2 s longer on bosses |
| | Keen Eye | 3 | On a kill the mark jumps, keeping 50/75/100% of its time |
| | Parry | 2 | Each hit on the mark adds 0.1/0.2 s (2 s at most) |
| | **Ultimate: Haunt** | - | Mark lasts 1/2/3 s longer and gives 3/5/7% more crit |
| Watch | Plume Ward | 3 | A feather every 8 s (2 at most); each cuts one hit by 25/35/45% |
| | Alert | 3 | +6/12/18% move speed for 2 s after a feather is used |
| | Heal Song | 3 | Heals 1/2/3% after 5 s unhurt with a feather |
| | Wind Guard | 3 | +1/2/3% attack speed while you hold a feather |
| | Fast Quill | 2 | Feathers every 7 or 6 s |
| | **Ultimate: Guard Wings** | - | Below 40% health, 3 s of 40/50/60% less damage and one feather; rests 30 s |

**Recommended (Inf): Eye 14, Watch 8.** With all of Eye, the mark on a boss never drops: 13% crit and 18% crit damage all the time. Five drill hits a second extend it to its limit at once. It also does not depend on drills following attack speed, which is unknown.

| Order | Node | Points | Total |
|---|---|---|---|
| 1 | Dive | 3 | 3 |
| 2 | Parry | 2 | 5 |
| 3 | Boss Hunter | 3 | 8 (Haunt opens) |
| 4 | Sharp Beak | 3 | 11 |
| 5 | Keen Eye | 3 | 14 |
| 6 | Watch: Plume Ward | 3 | 17 |
| 7 | Watch: Fast Quill | 2 | 19 |
| 8 | Watch: Wind Guard | 3 | 22 |

If a test shows that attack speed quickens the drill, Rally 14 gives up to 21% (five stacks and Tempest) and is worth trying.

## Arcane Symbiote (magic barrier)

Reference: `PetKindsBuff.cs` (object 1253), `TreeEn.cs`, `MoveBrain.cs`.

| Branch | Node | Points | Effect |
|---|---|---|---|
| Amp | Magic Circle | 3 | Spending 60% of your max mana fills it; then 6 s of +6/9/12% damage |
| | Sharp Magic | 3 | +6/12/18% crit damage in the circle |
| | Boss Hunter | 3 | Circle lasts 0.7/1.4/2 s longer against bosses |
| | Boost | 3 | Fills 10/20/30% faster above 80% mana |
| | Clarity | 2 | Next circle starts 10/20% full |
| | **Ultimate: Focus** | - | +6/10/14% crit in the circle |
| Echo | Extra Shot | 3 | 10/15/20% chance that a magic hit also strikes another enemy for 40% |
| | Mana Spill | 3 | Kills drop an orb: +4/8/12% damage for 4 s |
| | Wide Magic | 3 | Extra Shot reaches 1/2/3 tiles further |
| | Stack Up | 3 | A second orb counts for 30/60/100% |
| | Easy Echo | 2 | Extra Shot chance +5/10% |
| | **Ultimate: Resonance** | - | Orbs last 2/3/4 s longer and give 5/9/13% more damage |
| Well | Heal Light | 3 | Heals 0.3/0.6/0.9% of max health a second in combat |
| | Mana Spring | 3 | 0.4/0.8/1.2% of max mana a second |
| | Full Power | 3 | +2/4/6% damage above 80% mana |
| | Moisture | 3 | Returns 4/8/12% of spent mana |
| | Calm Water | 2 | Heal Light 25/50% stronger after 4 s unhurt |
| | **Ultimate: Overflow** | - | Heal Light +0.4/0.6/0.8% a second, half as much again above 80% mana |

**Recommended (Inf): Amp 14, Well 8.** Titan Breath spends mana all the time, so the circle keeps coming back, and Well covers the build's mana problem.

| Order | Node | Points | Total |
|---|---|---|---|
| 1 | Well: Moisture | 3 | 3 |
| 2 | Magic Circle | 3 | 6 |
| 3 | Boss Hunter | 3 | 9 |
| 4 | Clarity | 2 | 11 (Focus opens at 8 in Amp) |
| 5 | Sharp Magic | 3 | 14 |
| 6 | Boost | 3 | 17 |
| 7 | Well: Mana Spring | 3 | 20 |
| 8 | Well: Heal Light | 2 | 22 |

If you die more than you run dry, use Well 14 and Amp 8 for up to about 3% healing a second.

## The special move (EX)

| Rule | Value | Reference |
|---|---|---|
| Unlock | Active pet at level 10 **and all eight bosses above beaten** | `PetEx.cs`, `PetExTable.cs` |
| Rest | 60 s | `PetExTable.cs` |
| Ready sign | Lamp beside the hotbar | `PetExHud.cs` |
| Key | **P** by default. Rebindable in Settings, Controls, Mods, "Pet Tree" | `PetExInput.cs` |
| Controller | The mod adds keyboard and mouse maps only, none for a controller | `PetExInput.cs` |

| Pet | Effect for 10 s (`PetExTable.cs`) |
|---|---|
| Earie | Minions +15%; the cursed target takes 40% more from minions |
| Owlux | +18% damage, +20% attack speed, +15% crit, +20% move speed |
| Arcane Symbiote | +40% damage, +30% crit damage, 20% of max mana a second |

**On the Deck (Inf):** in the Steam Input layout, bind a spare back button to the keyboard key P. Whether the game stays in controller mode when that key arrives must be tested.

Urschleim is on the list, so EX is a late reward: it opens after the Core Commander and Urschleim are both dead.

## Six extra pets

Fish the egg, hatch it in the Egg Incubator (30 minutes, no change from vanilla), then use the cracked egg. Reference: `NewPetEggs.cs`, `NewPetShop.cs`, bundle. Chances are the egg's weight over the vanilla table total; Smart Loot and Apostles change the totals slightly.

| Pet | Kind | Fishing water | Chance per loot catch | Seasonal Merchant |
|---|---|---|---|---|
| Luretail | Otter: fishing and daily life | Dirt | 4.0% | 250 Ancient Coins |
| Orescale | Pangolin: mining | Stone | 4.0% | 250 |
| Picosaucer | Star: bombs and pickup range | Crystal (Shimmering Frontier) | 4.0% | 250 |
| Galefluff | Long-tailed tit: fighter | Forest (Azeos' Wilderness) | 4.0% | **500** |
| Boltfang | Lightning beast: fighter | Desert | 4.0% | **500** |
| Echoshade | Shade: helper that echoes your hits | Passage | 4.0% | **500** |

- Buying is certain and needs no luck. Fishing finds one about every 25 loot catches.
- Orescale is the useful one early: its Mining branch can break a whole vein (40/60/80% chance) and adds 4/8/12% ore (`PetKindsNew.cs`).
- None beats the plan's pet for the three builds (Inf).

## Vanilla talents, removal and safety

- **Vanilla talents are unchanged.** The game's own nine talents still work beside the tree. The tree is saved as extra, zero-point rows behind them. (`BuildStore.cs`)
- **Removing the mod, vanilla pets:** the pet, its level and its talents stay. The extra rows are ignored. (`BuildStore.cs`)
- **Removing the mod, the six new pets and their eggs:** they are mod objects, and the mod page says they are lost for good (`mod-data.md`). Never remove it while owning one.
- **After a game update** the rows can be dropped. The mod reads a file `PetTree/trees.txt` in its config folder with one word: `save`, `restore` or `strip` (`TreeBackup.cs`). Run `save` before updating.
- `PetTree/test-kinds.txt` is only a developer switch. All 25 trees are already on. (`PetKinds.cs`)

## Pet achievements

No achievement code was found in the mod.

| Achievement | Effect of the mod | Reference |
|---|---|---|
| First pet | None found | search of `Scripts/` |
| Pet Prodigy (level 10) | No change to experience found. The tree does not count as talents | `BuildStore.cs` |
| I want 'em all! | The game asks for as many different colours as **that species has**. Vanilla species have 8, the six new ones only **4** each | `InventoryUI.TriggerPetColorsInventoryAchievement` in `Pug.Other.dll`; `PetDataBlock` skins in bundle |

So four colours of one new species in one open chest should unlock it (Inf, untested). Eggs can be bought, so coins replace fishing luck, though each colour is still random. The slime route in `achievement-methods.md` stays the plan that works without the mod.

## Unknown

- Whether a Steam Input button sending P works while the game is in controller mode.
- Whether attack speed quickens drills, which decides Owlux's Rally branch.
- Whether the new pets' four colours count for the achievement in practice.
- How strong the trees feel; the mod's author tuned them by simulation.
