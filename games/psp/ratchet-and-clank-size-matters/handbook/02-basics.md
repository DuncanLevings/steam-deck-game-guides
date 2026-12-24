---
id: 02-basics
title: "Basics"
summary: "Controls in PPSSPP on the Steam Deck, the HUD and menus, planets and the ship, health and nanotech, saving and retrying, and how this guide counts 100%."
---

## Controls on the Steam Deck

PPSSPP sees the Deck as a PSP: **A** = Cross, **B** = Circle, **X** = Square, **Y** = Triangle, the bumpers are **L** and **R**, **☰** = Start and **⧉** = Select. The PSP has only one stick, so this guide's setup also puts **L** and **R** on the right stick's left and right, which makes it a camera stick ([the controls step](step:00-setup-controls)). This guide always names the PSP buttons. **R4** is never used by the game or by PPSSPP: it brings this guide up. **L4** opens PPSSPP's pause screen.

| Action | Buttons |
|---|---|
| Move | left stick |
| Turn the camera | right stick left / right (or L / R) |
| Strafe (move sideways while facing forward) | D-pad |
| Jump / hover | Cross / Cross again in the air |
| High jump / long jump | L + R + Cross standing / L + R + Cross while running |
| Fire weapon or gadget | Circle |
| Wrench swing / Hyper-Strike | Square / Cross, then Square in the air |
| Quick select | Triangle |
| First-person view | Select |
| Pause menu | Start |

As Clank, Square punches and **holding Triangle** opens the command ring for Gadgebots (follow, wait, attack and the rest). Clank arena vehicles and Giant Clank have their own controls ([Clank sections](hb:08-clank)).

Moving around:

- **Crouch:** hold L + R. It also ducks under high attacks.
- **Wall jump:** jump at a wall that allows it and press Cross each time Ratchet lands on it, pushing towards the opposite wall. It doesn't work straight after a double jump.
- **Magnetic walls and paths:** Ratchet's boots stick to these metal surfaces, so he can walk up walls and along ceilings. Stay away from the edges: there's no railing.
- **Zip lines:** stand under the yellow circle and jump to grab the line.
- **Turrets** (Medical Outpost Omega): Clank turns the turret with the left stick, Circle fires a freezing beam, and Cross raises it to the ceiling and drops it back.

Two habits matter more than any button:

- **Let the auto-aim work and keep moving.** Ratchet aims at the nearest enemy by himself, so fights are about where you stand, not where you point. The D-pad strafe keeps him facing forward while he sidesteps.
- **Match the weapon to the crowd.** Most fights are packs of small enemies; an area weapon saves health and ammo ([Weapons](hb:04-weapons)).

The pause menu's **CAMERA & CONTROLS** page sets the camera's left/right and up/down direction (Normal or Inverted) and the **Camera Type** (Follow or Passive).

## The HUD and menus

- **Health** shows as a number with a bar that fills from kills; when it fills, maximum health goes up by one ([Health and nanotech](#health-and-nanotech)).
- **The weapon** you hold shows with its ammo and a **level bar**. When the bar fills, the weapon goes up a level ([How weapons level up](hb:04-weapons#how-weapons-level-up)).
- **Bolts**, the money, sit by the top right. In Challenge Mode a **multiplier** ("x2" up to "x12") shows beside them ([The bolt multiplier](hb:10-money-and-farming#the-bolt-multiplier)).
- **Quick select** (Triangle): a ring of weapons and gadgets. Arrange it from the pause menu; anything not on the ring is in the pause menu's weapon list.
- **The pause menu** (Start) holds missions, weapons, gadgets, the map, armour sets, the **Special** page (skins and cheats), **SAVE**, **LOAD**, **CAMERA & CONTROLS**, **AUDIO VISUAL SETTINGS** and **QUIT**.
- **Vendors** (Gadgetron machines) sell weapons, ammo and items. Walk up and press the button the screen shows; **Buy all ammo** refills everything you can afford. **Mod vendors** on three planets sell weapon mods ([Weapon mods](hb:04-weapons#weapon-mods)).

**Crates:** brown crates give bolts, blue crates ammo, clear crates with a blue orb health. Explosive crates blow up when hit: stand back. Breaking every crate on Ryllus is a skill point.

## Planets and the ship

The story moves through ten planets in a fixed order: Pokitaru, Ryllus, Kalidon, Metalis, Dreamtime, Medical Outpost Omega, Challax, Dayni Moon, Inside Clank and Quodrona. A few stops split into side levels (two Skyboard race tracks, two Giant Clank space sections).

- **Flying.** Walk into your ship to pick a planet. Any planet you've visited can be revisited, and returning with a new gadget opens places you couldn't reach before (the Metalis titanium bolt needs the Polarizer, for example).
- **Continue points.** A planet has checkpoints; if Ratchet dies, he starts again from the last one he passed, with bolts and purchases kept.
- **Clank's sections.** On several planets you play as Clank alone: a Gadgebot puzzle on Ryllus, the arena on Metalis and Dayni Moon, and two space shooter sections as Giant Clank ([Clank sections](hb:08-clank)).
- **Side content** sits on top of the story: titanium bolts, skill points, armour pieces, Skyboard races and the Clank arena ([Titanium bolts, skill points and the checklist](hb:07-collectibles)).

## Health and nanotech

- **Ratchet starts with 5 health.** Kills give experience; each level adds 1 maximum health. The story caps it at **50** (229,500 experience in the game's units); Challenge Mode raises the cap to **75** (488,250). Both are on the 100% list.
- **The early points come fast.** 15 health needs 24,750 experience and 30 needs 90,000, so normal play reaches 50 near the end of the story without a dedicated grind.
- **Clear crates with a blue orb** refill health.
- **Armour** is the big defence: up to 96% less damage with a full late set ([Armour](hb:05-armour)).
- **Dying** puts you back at the last continue point. In Challenge Mode it most likely also drops the bolt multiplier back to x1 (a hit certainly does).

## Saving, retrying and restarting

This guide uses **the game's own saves only**. PPSSPP's save states, rewind and speed controls are switched off and never used ([Setup](step:00-setup-lockdown)).

- **Saving by hand.** Pause → **SAVE**, then pick a file. The guide asks for a save before each new planet and before every one-chance section.
- **Auto-save.** The game also saves by itself. If a save ever fails, it turns auto-save off until you save by hand once. When exactly it saves isn't confirmed, and it may save just after a mistake, so the guide never relies on it ([how the game saves](step:00-setup-saves)).
- **Three files.** File 1 holds the story, file 2 Challenge Mode 1 and file 3 Challenge Mode 2. Each new Challenge Mode starts in a fresh file, so a finished run is never written over.
- **Retrying.** Many skill points fail silently: one hit, one wrong weapon, one ram killed. When that happens mid-planet, don't play on and don't die on purpose: pause → **QUIT**, back to the title, **LOAD GAME** and load your hand save. If the game freezes, press **L4** → **Reset** and load from the title screen.
- **Retrying a challenge.** Clank arena challenges and Skyboard races can be quit from their pause menu and started again; nothing is lost.
- **Never quit or reset while the saving icon is showing**: an interrupted write can damage the save.

## How this guide counts 100%

The route plays three times through the game: the **story**, then **Challenge Mode 1** in full, then **Challenge Mode 2** as far as Inside Clank, which is where the last armour piece is ([Challenge Mode twice](hb:03-challenge-mode#challenge-mode-twice-hyperborean-and-chameleon)). The 100% list counts:

| Group | Count |
|---|---|
| Titanium bolts | 20 |
| Skill points | 25 |
| Armour pieces (7 sets of 4) | 28 |
| Weapons, each at V4 | 13 + 13 |
| Titan weapons, each at V8 | 12 + 12 |
| Weapon mods | 23 |
| Gadgets and items | 9 |
| Skins | 4 of 5 |
| Cheats | 13 of 14 |
| Clank arena challenges | 30 |
| Skyboard races | 8 |
| Treehouse secret challenges | 4 |
| Maximum health 50 and 75 | 2 |

Left out: the **Dan** skin (an online multiplayer reward; the servers are gone) and the **Hardcore Mode** cheat (it saves nothing, and this guide never plays it). Online and ad hoc play are out too.

On top of that comes a **105-item achievement checklist** you tick by hand ([The achievement checklist](hb:07-collectibles#the-achievement-checklist)). Nothing pops up for it: each step says what to do in the game, and you tick it when that's done.
