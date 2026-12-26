---
id: 02-basics
title: "Basics, controls and saving"
summary: "Controls in RPCS3 on the Steam Deck, moves and the wrench, Quick Select and the map, save points and the autosave rule, retrying, and how this guide counts 100%."
---

## Controls on the Steam Deck

A Crack in Time is a third-person action-platformer. You mostly play **Ratchet**, a mechanic with a wrench and a large bag of odd guns, who runs, jumps and shoots in real time and flies his ship, the **Aphelion**, between planets. In some stretches you play his robot friend **Clank** instead, solving time puzzles inside a giant clock ([Clank and the Great Clock](hb:07-clank)).

RPCS3 sees the Deck as a PS3 controller: **A** = ✕, **B** = ○, **X** = □, **Y** = △, the bumpers are **L1** and **R1**, the triggers **L2** and **R2**, **☰** = Start and **⧉** = Select. This guide always names the PS3 buttons. Two Deck buttons are taken:

- **R4** brings this guide up. Neither the game nor RPCS3 uses it.
- **The PS button is unmapped** in setup, so it can't open RPCS3's own menu by accident ([setup](step:00-setup-pads)).

Ratchet's controls on the **Default** scheme:

| Action | Buttons |
|---|---|
| Move / camera | left stick / right stick |
| Jump; again in the air for a double jump; hold after it to glide | ✕ |
| Fire the selected weapon | R1 or ○ |
| Wrench swing; grab an object; turn a bolt crank | □ |
| Throw the wrench (Comet-strike) | R2, then □ |
| Strafe | hold L2 while moving |
| Look around | hold L1, right stick |
| Talk, use a terminal; tap to swap to the last weapon | △ |
| Quick Select | hold △ |
| Gadgets | D-pad |
| Hoverboot boost | R2 while on Hoverboots |
| Drop from a ledge | tap R2 |
| Map, or the planet view on small moons / pause menu | Select / Start |

There's **no crouch** in this game. Clank's and the Aphelion's controls are in their own topics ([Clank](hb:07-clank#time-pads-and-recordings), [The Aphelion](hb:08-aphelion#flying-and-dogfighting)).

**Control schemes.** Options → **CONTROL OPTIONS** offers three: **Classic**, **Default** and **Shooter**. Default is Classic plus an automatic strafe whenever you fire, which is how you'll fight almost everything anyway. Shooter is a permanent strafe with **no auto-aim**, aimed with the right stick. On Hard, auto-aim matters, so this guide uses **Default**.

**Motion controls.** The game reads the PS3 pad's tilt for one weapon, the **Dynamo of Doom**. The options have no motion setting: the game turns tilt on by itself when the pad reports a motion sensor. Whether the Deck's gyro reaches the game through RPCS3 is to be confirmed while playing ([setup](step:00-setup-new-game)).

## Moves and the wrench

- **Double jump:** ✕, then ✕ again in the air. Most gaps need it.
- **Glide:** hold ✕ after the double jump to float down slowly. Early on Ratchet glides with his **Hoverboots** once he has them; after Clank rejoins him, Clank's **Heli-Pack** takes over, and **R2 + ✕** gives a high jump (add the left stick for a long jump).
- **Wall jump:** jump at a wall, then ✕ again as you touch it to bounce off.
- **Hyper-strike:** jump, then □. Ratchet slams the wrench down on whatever is below.
- **Combo:** □ up to three times for a wrench chain.
- **Comet-strike:** hold R2 and press □ to throw the wrench; it comes back by itself. Good for crates out of reach.
- **Kinetic tether:** on a tether point, R2 + □ latches the wrench on; then steer the object with the sticks. Used to pull jump pads and move platforms.
- **Versa-fuses:** glowing plugs on consoles, doors and the armour of some bosses. Latch on with the tether (R2 + □), then pull the left stick away to rip the fuse out. A boss that raises a shield usually shows one or more versa-fuses; pulling them drops the shield. The Aphelion's **Ship Tether** does the same to fuses on ships in space ([The Aphelion](hb:08-aphelion#zoni-upgrades)).
- **Swingshot:** jump near a green or blue target and press ○ to swing or pull across.
- **Gravity Boots and Grind Boots** work by themselves: walk onto a magnetic path, or jump onto a rail. On a rail, ✕ jumps over obstacles.

**The wrench as a weapon.** It never runs out and never levels. Each hit deals **5 damage plus 10% of Ratchet's maximum health**, so it grows as Ratchet gains [hero levels](hb:03-health-and-armour#hero-levels). Use it on crates and the smallest enemies and save ammo for real fights. A kill made with the wrench out levels no weapon, though, so once you have guns, finish enemies with the gun you're levelling ([why](hb:04-weapons#weapon-xp-and-level-5)).

**Bolts** are the money. They spill from crates, enemies and destroyed objects and fly to Ratchet when he's close. **Health** (nanotech) comes from nanotech crates and from levelling up ([Health on Hard](hb:03-health-and-armour#health-on-hard)). **Ammo** comes from ammo crates and vendors.

## Quick Select and the map

- **Hold △** to open the Quick Select ring of weapons. Push the left stick toward one and let go of △ to equip it. **L1** and **R1** switch between rings while it's open. **Tap △** to swap straight back to the weapon you held before: that one tap is your fastest switch in a fight.
- **Weapon vendors** (GrummelNet) sell weapons, ammo and, later, armour. Walk up and press △. Buying ammo at every vendor you pass costs little and saves fights ([Which weapons to use when](hb:04-weapons#which-weapons-to-use-when)).
- **Map (Select):** shows the current area and mission markers. On a small moon it shows the whole planetoid instead. Once you have the Treasure Mapper, collectibles show on it too ([Items and finders](hb:06-gadgets#items-and-finders)).
- **Pause menu (Start):** inventory (weapons with their levels, gadgets, items), the map, options (control scheme, audio, difficulty), **SAVE**, **LOAD** and extras.

## Saving and retrying

This guide uses **the game's own saves only**. RPCS3's save states are switched off in setup and never used.

- **Save points and autosave.** The game saves by itself at save points along each level and at story beats. A warning shows while it writes: **never close RPCS3 or bring up the guide while it's on screen.**
- **Autosave writes over your hand saves.** The game warns about this itself. A second save file therefore isn't a safe older copy; keep one story save and treat it as always current. The only other file is the one **Challenge Mode** creates for itself after the credits: it's a separate playthrough, not a backup ([Challenge Mode](hb:13-difficulty-and-challenge-mode#challenge-mode)).
- **Saving by hand:** Start → **SAVE**, then pick your save. Steps ask for one before risky stretches, so a retry starts there.
- **Checkpoints.** If Ratchet or Clank dies, play resumes at the last checkpoint. Bolts and experience earned are kept.
- **Retrying** (to redo a fight or a timed challenge from a clean point): RPCS3's **Restart** (hold L4), or Stop and boot the game again, then **LOAD** your save from the title screen. No soft-reset button combo exists ([setup](step:00-setup-reset)).
- **Quitting:** save, wait for the warning to go, quit to the main menu, then close the game (Steam's **Exit Game**). Quitting writes no save of its own: anything picked up since your last save or autosave is lost.
- **Crashes.** RPCS3 crashes now and then in this game. Save by hand often, above all before arena fights and bosses.

**Nothing is permanently missable.** Planets stay open for return visits, space missions can be retaken, and after the credits the game offers to send you back to just before the final fight, so every collectible stays reachable ([Warp-back](hb:14-post-game#warp-back)).

## How this guide counts 100%

The game has **37 trophies** (on the disc's own list; RetroAchievements doesn't cover the PS3), and the guide also counts everything the game tracks and the strongest state Ratchet can reach. Everything is ticked by hand as the route reaches it:

| Group | Count |
|---|---|
| Trophies | 37 |
| Gold bolts / Zoni / skill points | 40 / 40 / 46 |
| RYNO V holo-plans / Constructo mods | 10 / 21 |
| Weapons owned (with the wrench) | 18 |
| Weapons at level 5 / Omega weapons at level 10 | 17 / 17 |
| Armour bought / Aphelion upgrades | 3 / 10 |
| Battleplex challenges / space missions | 20 / 16 |
| Skins / cheats | 8 / 7 |
| Milestones (story on Hard, Vorselon, the Museum, Challenge Mode, hero level 19) | 5 |

One skin, **Captain Ratchet**, needs a save from the earlier game Quest for Booty on the same system; this playthrough starts without earlier saves, so it's excluded.

**The shape of the run:**
1. **The story on Hard**, collecting each place's items on the first visit that has the right gadget.
2. **The post-game:** the extra boss and the Museum, then the skill points and the arcade game.
3. **Challenge Mode on Hardcore:** a second playthrough keeping weapons, armour and bolts, which takes every weapon to level 5.
4. **The Omega farm** (optional, in parts): Omega upgrades to level 10 and hero level 19. Skipping a part only leaves those weapons' Omega items and the strongest state unticked.

### Difficulty, in short

A new game offers **Casual, Medium and Hard**; **Hardcore** opens after the first clear. The story is played on **Hard** and Challenge Mode on **Hardcore**, and the difficulty is **never lowered**: the game remembers the lowest setting ever used on a save, and the difficulty trophies follow it. Numbers and rules: [Difficulty](hb:13-difficulty-and-challenge-mode#difficulty).
