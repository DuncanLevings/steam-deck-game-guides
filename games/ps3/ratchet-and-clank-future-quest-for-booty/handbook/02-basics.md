---
id: 02-basics
title: "Basics"
summary: "Controls in RPCS3 on the Steam Deck, moves and wrench combos, Quick Select and the map, saving, retrying and the backup save, Hard difficulty, and how this guide counts 100%."
---

## Controls on the Steam Deck

Quest for Booty is a short action-platformer: you play Ratchet, a mechanic with a big wrench and a bag of odd guns, on a pirate island hunt. It plays in third person; you run, jump and shoot in real time.

RPCS3 sees the Deck as a PS3 controller: **A** = Cross, **B** = Circle, **X** = Square, **Y** = Triangle, the bumpers are **L1** and **R1**, the triggers **L2** and **R2**, **☰** = Start and **⧉** = Select. This guide always names the PS3 buttons. Two Deck buttons are taken:

- **R4** brings this guide up. Neither the game nor RPCS3 uses it.
- **The PS button is unmapped** in setup, so it can't open RPCS3's own menu by accident ([setup](step:00-setup-pads)).

The game's default layout:

| Action | Buttons |
|---|---|
| Move / turn the camera | left stick / right stick |
| Jump; press again in the air for a double jump | Cross |
| Fire the selected weapon; Swingshot | R1 or Circle |
| Wrench swing; turn a bolt crank; dive underwater | Square |
| Crouch (hold); drop from a ledge (tap) | R2 |
| Kinetic tether | hold R2, then Square ([tether](hb:03-tether-throws#the-kinetic-tether)) |
| Strafe (move while facing forward) | hold L2 while moving |
| First-person aim | L1 |
| Last weapon; talk to someone | tap Triangle |
| Quick Select | hold Triangle |
| Map / pause menu | Select / Start |

**Motion controls.** One weapon, the **Tornado Launcher**, is steered by tilting the controller. Everything else uses buttons and sticks. Setup tests whether the Deck's gyro works ([setup](step:00-setup-motion)); the weapon topic explains both cases ([Steering the Tornado Launcher](hb:04-weapons#steering-the-tornado-launcher)).

## Moves and the wrench

- **Double jump:** Cross, then Cross again at the top of the jump. Most gaps need it.
- **Hyper Strike:** jump, then Square. Ratchet slams the wrench down; the higher you fall from, the harder it hits.
- **Combo:** Square three times for a three-hit wrench chain.
- **Comet Strike:** hold R2 and press Square to throw the wrench; it flies back to you. Good for crates out of reach.
- **Strafe:** hold L2 and Ratchet keeps facing the same way while he moves, so you can circle an enemy and keep shooting. On Hard, strafing is how you fight almost everything.
- **Wall jumps and ledges** are in [Gadgets and getting around](hb:07-gadgets#wall-jumps-and-ledges).

**The wrench as a weapon.** It never runs out and never levels. Its damage is a share of Ratchet's own maximum health: each swing does 35% of it, the Hyper Strike 50%. It gets stronger as Ratchet gains [hero levels](hb:06-health-ammo-bolts#hero-levels-and-nanotech). Use it on crates, beetles and the tiny robots, and save ammo for real enemies. A kill with the wrench levels no weapon, though, so once you have guns, finish enemies with the gun you're levelling ([why](hb:04-weapons#weapon-xp-and-level-5)).

The wrench also picks things up and throws them, and pulls objects with its tether: see [The kinetic tether and wrench throws](hb:03-tether-throws).

## Quick Select and the map

- **Hold Triangle** to open the Quick Select ring of weapons. Push the left stick toward one and let go of Triangle to equip it. **Tap Triangle** to swap straight back to the weapon you held before; that one tap is your fastest switch in a fight.
- Weapons show their ammo and level on the ring and in the pause menu's weapon page, which is where the guide asks you to check levels.
- **Map (Select):** shows the current area; **L1** and **R1** cycle between maps. Mission markers point to the next story goal.
- **Pause menu (Start):** the mission log (the 25 story entries, including the one optional entry, :spoiler[Talwyn Rescued!]), weapons, options (including **Motion sensor function** under Control Options), difficulty, and Save.

## Saving, retrying and the backup save

This guide uses **the game's own saves only**. RPCS3's save states are switched off in setup and never used.

- **Autosave.** The game saves by itself at story beats, turbine repairs, the start of big fights, most Smuggler purchases and other set points, always into the **current slot**: the one you last saved to or loaded. A new game saves straight after you pick the difficulty, which creates slot 1. A save icon shows while it writes. **Never close RPCS3 while the save icon is on screen.**
- **Saving by hand:** Start → **SAVE**, then pick your save, or **Create a new saved game** to start a second one. The guide asks for one before big fights and at the end of each phase.
- **Checkpoints.** If Ratchet dies, play resumes at the last checkpoint with bolts and XP kept.
- **Retrying** (to redo a fight or a missed pickup from a clean point): RPCS3's **Restart**, or Stop and boot the game again, then **Load** your save from the title screen. No soft-reset button combo is known for this game ([setup](step:00-setup-reset)).
- **Quitting:** wait for the save icon to go, then close the game (Steam's **Exit Game** in Gaming Mode, or Stop in RPCS3).

**The backup save, and why it matters here.** There is **no post-game**. Once the final fight is won, the game counts the story as finished and autosaves. From then on, loading that save only replays the ending and the credits and goes back to the title screen. You can't play on. So the guide has you make a **backup save in a second slot** just before the :spoiler[last ship battle], and then save into slot 1 again so that autosaves keep going to your main file ([the step](step:07-finale-backup-save)). The backup is the only way back if anything was missed.

## Hard difficulty

The game asks for a difficulty when you start a new game: **Easy, Medium or Hard**. All three are open from the start. This guide plays **Hard** and never lowers it. The pause menu can change the setting at any time with no lockout or penalty, which is exactly why the guide asks you not to touch it.

What Hard does, read from the game's code (Medium is the baseline):

| | Easy | Medium | Hard |
|---|---|---|---|
| Damage your weapons deal | ×2 | ×1 | **×0.5** |
| Damage Ratchet takes | ×0.5 | ×1 | **×2** |
| Health from each nanotech orb | ×2 | ×1 | **×0.5** |
| Ammo from each ammo crate | ×0.5 | ×1 | **×2** |
| Pickups spilled by each crate | ×1 | ×1 | **×0.5** |
| Bolts and XP | unchanged | unchanged | **unchanged** |

A few enemies also attack more aggressively on Hard, and :spoiler[Slag's pistol] hits harder in the :spoiler[final fights].

**What that means in play:** every hit on Ratchet costs four times what Easy would, and healing is scarce, so **avoid damage first and deal it second**. Strafe, keep moving, and fight crowds from range with the crowd weapons ([Which weapons to use when](hb:04-weapons#which-weapons-to-use-when)). Enemies take twice as long to kill, but crates give double ammo to make up for it. Bolts and XP are the same as on any difficulty, so the route and its money and level targets don't change.

## How this guide counts 100%

Quest for Booty has **no trophies**, **no RetroAchievements set** (RetroAchievements doesn't cover the PS3), and none of the extras of the bigger games in the series: **no gold bolts, skill points, Raritanium, armour, shops, arena, Challenge Mode or post-game** (the leftover menu labels for some of these do nothing). So 100% here means everything the game itself tracks, and the strongest state Ratchet can reach before the end:

| Group | Count |
|---|---|
| Weapons at level 5 (Combuster, Fusion Grenade, Tornado Launcher, Shock Ravager, Predator Launcher, Nano-Swarmers) | 6 |
| The Alpha Disruptor, bought from the Smuggler | 1 |
| Hidden weapon mods | 7 |
| Hero level 11 (20 health) | 1 |
| The optional mission :spoiler[Talwyn Rescued!] | 1 |
| The six story parts | 6 |

That's **22 items**, all ticked by hand as the route reaches them. Almost every optional item is **permanently missable**, because each part of the story ends with a one-way trip and nothing can be revisited. The list of deadlines is in [100% checklist and deadlines](hb:10-checklist-missables).
