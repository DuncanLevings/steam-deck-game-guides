---
id: 02-basics
title: "Basics, controls and saving"
summary: "Controls in RPCS3 on the Steam Deck, moves, hoverboots and gliding, Quick Select, the lobby difficulty, saving, retrying, and how this guide counts 100%."
---

## Controls on the Steam Deck

Full Frontal Assault is a third-person shooter crossed with tower defence. Each level drops your hero (**Ratchet**, **Clank** or **Qwark**, who all play the same) at a Q-Force base with six generators. Grungarian marauders attack the base in waves while you roam a large open map, open weapon pods, capture nodes and push to the level's goal. Bolts from crates and kills buy turrets, mines and barriers for the base ([Bases, generators and defences](hb:03-bases-and-defences)).

RPCS3 sees the Deck as a PS3 controller: **A** = ✕, **B** = ○, **X** = □, **Y** = △, the bumpers are **L1** and **R1**, the triggers **L2** and **R2**, **☰** = Start and **⧉** = Select. This guide always names the PS3 buttons. Two Deck buttons are taken:

- **R4** brings this guide up. Neither the game nor RPCS3 uses it.
- **The PS button is unmapped** in setup, so it can't open RPCS3's own menu by accident ([setup](step:00-setup-pads-sdl-player-1)). **L4** (long press) is RPCS3's Restart.

| Action | Buttons |
|---|---|
| Move / camera | left stick / right stick |
| Jump; again in the air for a double jump; hold in the air to glide | ✕ |
| Fire the selected weapon (it strafes by itself while you fire) | R1 |
| Precise over-the-shoulder aim | hold L1 |
| Wrench swing / throw the wrench / slam | □ / L1 + □ / ✕ then □ |
| Hoverboots | hold R2 with the left stick forward |
| Drop from a ledge | tap R2 |
| Buy a defence on a pad, upgrade a turret, repair a generator | ○ near it |
| Swingshot (on a target) | hold ○ |
| Use a console or switch | △ when prompted |
| Hacker puzzle (opening pods and nodes) | ✕ or R1 |
| Quick Select | hold L2 (game keeps running) or hold △ |
| Combuster / heavy weapon / Cryoshot | D-pad left / up / right |
| Teleport back to base | hold D-pad down |
| Show the HUD | R3 |
| Full map / pause menu | Select / Start |

The pause menu has a **controller** page that shows the layout the game uses; check it there if a button seems not to match. There is no control-scheme or motion setting to change.

## Moves, hoverboots and gliding

- **Double jump:** ✕, then ✕ again in the air.
- **Glide:** hold ✕ in the air after a jump to float down slowly. Gliding distance counts toward the **Hang Time** skill points and **Ironmadman** ([counters](hb:07-skill-points#counters-and-how-to-track-them)).
- **Hoverboots:** hold **R2** and push forward to skate fast. You can't fire while on them. They're the normal way to cross these big maps, and every metre counts toward **Beats Walking** and Ironmadman. A jump off a ramp or ledge on hoverboots carries far, then hold ✕ to glide the rest. Promotions make them faster: **Officer** adds the Fast and Swarmer Hoverboot (you run over weak enemies), **Master** the Super Fast Hoverboot ([Ranks](hb:06-medals-and-ranks#ranks-and-rewards)).
- **Running** on foot counts for **The Dash**, **The Sprint**, **The Marathon** and Ironmadman.
- **Wrench:** □ swings, **L1 + □** throws it like a boomerang (breaks crates from a distance), **✕ then □** slams the ground. The **large, armoured crates** need the slam. Wrench kills count toward **Unarmed and Dangerous**, and 50 brawlers finished with it give **Save Ammo, Smack a Fool**. Cadet rank strengthens the slam.
- **Swingshot:** a gadget you get from a node in the levels that need it. Hold ○ near a versa-target to swing across a gap ([Pods and nodes](hb:04-pods-and-nodes#pods-and-weapon-nodes)).
- **Teleport to base:** hold D-pad down at any time, or use the teleporter at any open weapon pod. This is how you get back for each wave.
- **Bolts** spill from crates and kills and fly to you. They buy defences and repairs **for this level only**: they reset to zero at the next one. Health and ammo come from crates and fully refill at every weapon pod you open.

## Quick Select

- **Hold L2** to bring up the Quick Select ring **without pausing**: the battle keeps going, so pick fast. Push the left stick toward a weapon and let go. (Fandom lists holding △ for it too; the in-game tip names L2.)
- **The D-pad is faster for the three weapons you use most:** left = **Combuster**, up = your **heavy weapon** (Warmonger or Plasmabomb Launcher), right = **Cryoshot**.
- You can only carry what this level's pods have given you. Weapons and their levels come back with you to every level, but each level starts you with only the weapons its pods hand out ([Weapons](hb:05-weapons#the-weapons)).
- **Map (Select):** shows pods, nodes, generators and objectives. Shield generators and other targets are quickest found here.

## Difficulty in the lobby

You choose the difficulty in the **lobby** before each launch, not once per save. The 01.05 lobby lists **Normal** and **Hard** (a Casual label is still in the game's text but no menu offers it). **Hard is the maximum, and this guide uses it for every run.** There's no harder mode, Challenge Mode or New Game+.

What Hard is known to change:

- **A full base loss reloads with no free generators.** When all six fall, the game reloads the last checkpoint. On Normal it then tops the base back up to three generators; on Hard, generators already destroyed stay destroyed.
- The game's code reads the setting in several other places (some hero and enemy values differ between Normal and Hard), but what each one changes wasn't identified, so plan for harder fights rather than exact numbers.
- **Nothing in the 100% list depends on the difficulty.** No trophy, skill point or medal names one, so a level that slips onto Normal still counts.

Where the setting sits in the lobby and whether it keeps Hard between launches is checked during [setup](step:00-setup-new-game-pick-hard). Look at it before every launch.

## Saving and retrying on RPCS3

This guide uses **the game's own saves only**. RPCS3's save states are switched off in setup and never used.

- **There's no save menu.** The game saves by itself: after each key node capture, after each invasion wave at the base, when you press the base button, at a few fixed points, and when a level is completed. A spinning icon shows while it writes: **never close RPCS3 or bring up the guide while it spins.**
- **Opened pods count only once saved.** Restart before the next autosave and they're closed again.
- **No save with the base down.** The game won't save while no generator stands.
- **One level's progress at a time.** Partway through a level, its progress (pods, defences, generators, bolts and the level clock) is kept. Starting a different planet throws it away after a warning. Finish each level before moving on.
- **Pause menu:** **Continue**, **Restart Level** (wipes the level's progress and clock and starts over), **Return to Phoenix**, options, the controller page, and your time against the level's target times.
- **Deaths** cost only time: your hero comes back and the level goes on. **A full base loss** reloads the last checkpoint and is written to the save straight away, which ends that run's chance at Saved All Generators and Protector ([why](hb:03-bases-and-defences#generators-and-repairs)).
- **Retrying** (to redo something from a clean point): RPCS3's **Restart** (hold L4), or Stop and boot the game again, then carry on from your save; the level resumes at the last autosave. No soft-reset button combo exists ([setup](step:00-setup-retry-reset-routine-rpcs3)). For a fresh attempt at a timed run or a one-run condition, use pause → **Restart Level**.
- **Quitting:** finish a wave or a node, wait for the icon to stop, then pause → **Return to Phoenix**, then close the game (Steam's **Exit Game**). Anything since the last autosave is lost.
- **Crashes.** RPCS3 crashes now and then in this game. Autosaves come often, but don't bring the guide up mid-fight with a long stretch since the last one.

**Nothing is permanently missable.** Every level can be replayed from the galactic map, during the story and after it, and gold bolts, skill points, medals, promotions and weapon levels all carry over between runs.

## How this guide counts 100%

The game has **23 trophies** (the disc's own list), and the guide also counts every skill point, gold bolt, medal, rank and unlock the game tracks, plus every weapon at its strongest. Everything is ticked by hand as the route reaches it:

| Group | Count | In scope |
|---|---|---|
| Trophies | 23 | 19 |
| Skill points | 140 | 131 |
| Gold bolts | 20 | 20 |
| Medals / ranks | 13 / 5 | all |
| Skins | 12 | 12 |
| Unlockables menu entries | 23 | 23 |
| Weapons at V5 (strongest state) | 11 | 11, optional |

**Left out:** all online play. That removes three trophies (**Hero Academy**, **Custom Job**, **Fear Does Not Exist…**) and with them the platinum, **The Collector**. Eight skill points are competitive-mode only, and the skill point **The Collector** needs every trophy ([Online rows left out](hb:07-skill-points#online-rows-left-out)). Split-screen co-op with a second pad **is** in scope, for **QForce, Activate!** ([Co-op](hb:10-coop)). The 39 paid DLC skins aren't counted.

**The shape of the run:**
1. **The story on Hard** (five levels), taking on each first run everything that doesn't get easier later: gold bolts, every node without dying, all generators standing.
2. **Medal replays** for Defenseless and the four Target Time medals, which bring the top rank, **Master**.
3. **Counters and levelling:** Ironmadman's distances, every weapon to V3 and the kill tiers. Two optional parts take every weapon to **V5**; skipping them leaves only the V5 entries unticked.
4. **The five Insomniac Challenge times**, hardest last.
5. **A final check** of every list.
