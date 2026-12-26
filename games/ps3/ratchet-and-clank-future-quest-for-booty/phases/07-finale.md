---
id: 07-finale
title: "Recover the Fulcrum Star"
spoilerTitle: "The finale"
summary: "Buy the Alpha Disruptor on the barge if you still need it, keep a backup save, take the Alpha mod on the first ship, check every weapon and hero level, and beat Slag four times."
est: 40m
---

There is no post-game: once the last Slag fight ends, the save only replays the ending. Everything still missing must be done in this part, so the backup save comes first and the level check comes before the last fight.

::area[The Smuggler's barge]{ends="you step onto Slag's ship"}

:::step{#07-finale-barge kind=prep priority=required est=2m at="On the barge, before boarding" missable="Last chance for the Alpha Disruptor: treat stepping onto Slag's ship as the end of the offer. Without the weapon, its mod on the first ship still installs but does nothing." learn="hb:06-health-ammo-bolts#affording-the-alpha-disruptor,hb:10-checklist-missables#before-the-finale"}
### Buy the Alpha Disruptor if you still need it
Already own it? Tick this and move on.

1. Talk to the **Smuggler** on the barge and ask about weaponry.
2. Buy the **Alpha Disruptor** for **50,000**. This purchase does **not** autosave: pause → **SAVE** over your main save straight after.
3. Still short? There's no way to earn bolts before boarding, so the Alpha is lost for this run. Play on: take its mod anyway, and everything else still counts.

Cards: [Alpha Disruptor](db:weapons/wpn-alphanova).

Done when: the Alpha Disruptor is on your Quick Select, or you've confirmed you can't afford it.
:::

:::step{#07-finale-backup-save kind=prep priority=required est=3m at="On the barge, after the Alpha" learn="hb:02-basics#saving-retrying-and-the-backup-save,hb:10-checklist-missables#before-the-finale"}
### Keep a backup save from before the finale
The last fight ends with an autosave, and a save made after it only replays the ending. This backup is the only way back if anything is still missing afterwards. Autosaves go to whichever save you saved or loaded last, so the backup must not stay the current one.

1. Pause → **SAVE** → **Create a new saved game**. This new save is your **backup**.
2. Straight away, pause → **SAVE** again and save over your **main save** (slot 1). Autosaves now go there, not to the backup.
3. Open the save list and note both saves' times; the backup is the one you never touch again unless you need it. If you ever load it, save over the main slot straight after, for the same reason.
4. Extra safety, if you want it: after these saves, close the game cleanly after the save icon goes, and in Desktop Mode copy RPCS3's save folder `dev_hdd0/home/00000001/savedata/` (under `~/.config/rpcs3/`, or EmuDeck's `Emulation/storage/rpcs3/`) to a folder outside RPCS3. Restore it only if both saves turn out to be damaged or missing something.

Done when: a backup save from the barge exists in a second slot, and the main slot was saved last.
:::

::area[The first ship]{ends="you take the catapult"}

::::step{#07-finale-slag-1 kind=boss priority=required est=5m at="Boarding Slag's ship" learn="hb:03-tether-throws#green-pirate-skulls,hb:09-bosses#the-finale-and-the-skulls,hb:04-weapons#weapon-xp-and-level-5"}
### Fight Slag, then free Talwyn with a green skull
**Prep:** every weapon full. From here, give the kills to any weapon not yet renamed at level 5; use the Alpha Disruptor on Slag himself. Nano-Swarmers for support.

:::threats
- Slag fires his pistol; the shots stay burning on the deck for a while. Up close he swings his sword.
- He flies off after losing a small share of his health, and pirates pour in.
:::

:::plan
1. Keep moving and out of sword reach. Drop a Swarmer hive and shoot him whenever you're clear of the burning shots.
2. When he leaves, kill the pirates. Some drop **green glowing skulls**.
3. Go in through the door the pirates came from to find **Talwyn** in a green cage.
4. Back outside, pick up a green skull with **■**, carry it to the cage and throw it (**R1** or **●**). If you lose every skull, more pirates come with new ones.
5. If you die you restart at a checkpoint; for a full retry, RPCS3 Restart, then load your main save.
:::

Done when: the cage is broken and Talwyn is free.
::::

:::step{#07-finale-alpha-mod kind=collect priority=required est=4m at="The first ship's roof, before the catapult" collects="mod-anti-matter-transfluxor" missable="Lost once you take the catapult to the next ship." learn="hb:05-weapon-mods#deadlines"}
### Ride the roof zipline to the Anti-Matter Transfluxor
1. Follow Talwyn through the door and climb the **ladder** at the back of the building. Smash the crates beside it.
2. On the roof, kill the two pirates.
3. **Don't take the catapult yet.** Jump onto the **boxes at the front** of the roof, then jump up to grab the **zipline** and ride it.
4. The **Anti-Matter Transfluxor** for the Alpha Disruptor is to the right where you land; the game says it's installed. Smash the crates there too. Take it even if you couldn't buy the Alpha: the game records the mod on its weapon whether or not you own it.
5. Go back over the boxes to the ladder, then tether the **catapult** down and ride it.

Cards: [Anti-Matter Transfluxor](db:weapon-mods/mod-alphanova).

Done when: "Anti-Matter Transfluxor installed" has shown and you've taken the catapult.
:::

::area[Darkwater's ship and the transport]{ends="Slag flees the top deck"}

::::step{#07-finale-slag-2-3 kind=boss priority=required est=12m at="From the catapult to the crank lift's top deck" learn="hb:09-bosses#the-finale-and-the-skulls,hb:03-tether-throws#green-pirate-skulls"}
### Strip Darkwater's form, then fight Slag on the top deck
**Prep:** pause → **SAVE** before the catapult (the last step ends there). Same weapons: Alpha on Slag, everything else to the weapons still below level 5.

:::threats
- **Second fight:** Darkwater rises as a giant ghost around Slag, and nothing hurts them. His sword slams send **green waves** along the deck; when he stabs the deck, a **red ring** spreads outwards.
- After a while he summons ghost pirates. Once their skull has knocked the ghost away, Slag fights with his pistol, sword and a shockwave until he flees.
- On the transport ship, a pirate charged with electricity jumps out of a crate: the Shock Ravager does little to him.
- **Third fight** (top deck, no ghost): pistol, shockwave, and now he flies in close to swing his sword.
:::

:::plan
1. Second fight: strafe and jump each green wave and the red ring. Kill the ghost pirates until one drops a **green skull**, pick it up and throw it at him. Then hit Slag with the Alpha and Swarmers until he flies off.
2. Walk the plank onto the transport. Kill the electric pirate with anything but the Ravager, smash the crates, and kill the two pirates behind steel boxes in the next room.
3. Pause → **SAVE**, then turn the **bolt crank** to lift to the top deck.
4. Third fight: jump his shockwaves, sidestep the sword rush and hit him while he's recovering. He flees after a short while.
5. A death puts you back at a checkpoint; for a full retry, RPCS3 Restart, then load your main save.
:::

Done when: Slag flees the top deck after the third fight.
::::

::area[The last ships]{ends="the credits roll"}

:::step{#07-finale-level-check kind=prep priority=required est=4m at="From the top deck to Rusty Pete's ship" collects="wpn-combuster,wpn-fusion-grenade,wpn-tornado-launcher,wpn-shock-ravager,wpn-predator-launcher,wpn-nano-swarmers,hero-level-11" missable="Weapon levels and hero level 11 only count if reached before the last fight ends; there is no play after it." learn="hb:04-weapons#weapon-xp-and-level-5,hb:06-health-ammo-bolts#hero-levels-and-nanotech,hb:10-checklist-missables#before-the-finale"}
### Check every weapon at level 5 and hero level 11
1. Kill the pirates that come from the left (the **Shock Ravager** gets round the shielded one) and the ones in the room beyond, each with a weapon still short of level 5.
2. Hold **△** and read the six names. At level 5 each is renamed: **Magma Combuster**, **Fusion Bomb**, **Tempest Launcher**, **Lightning Ravager**, **Raptor Rockets**, **Toxic Swarmers**.
3. Check your **health bar**: hero level 11 shows **20** nanotech.
4. Throw a green skull at the force field holding the electric pirate and the exit; kill him and anything else with a short weapon.
5. Tether the **catapult** and ride it. Cross the barges, killing every pirate with a short weapon; the Nano-Swarmers and Predator are the usual stragglers.
6. Before you grab the **Swingshot** target on **Rusty Pete's** ship, pause → **SAVE** (main slot).
7. Anything still short goes into the last fight: Slag summons ghost pirates there, and they are the XP. Kill them with the short weapon, and use it on Slag too.

Cards: [Combuster](db:weapons/wpn-combuster), [Fusion Grenade](db:weapons/wpn-grenade), [Tornado Launcher](db:weapons/wpn-tornado), [Shock Ravager](db:weapons/wpn-ravager), [Predator Launcher](db:weapons/wpn-predator), [Nano-Swarmers](db:weapons/wpn-robohive), [Level 11](db:hero-levels/hero-level-11).

Done when: all six weapons show their level-5 names and health reads 20, or you know which weapon (or hero XP) the last fight's pirates must finish.
:::

::::step{#07-finale-slag-4 kind=boss priority=required est=10m at="Rusty Pete's ride to the last fight" collects="story-finale" missable="Everything in the guide must be done before this fight ends: the game autosaves after it, and that save only replays the ending. The barge backup is the only way back." learn="hb:09-bosses#the-finale-and-the-skulls,hb:10-checklist-missables#before-the-finale"}
### Defeat Slag and Darkwater for the last time
**Prep:** the save from the last step. Alpha Disruptor full for Slag; the weapon (if any) still short of level 5 for the ghost pirates. Swarmers for support.

:::threats
- Darkwater's giant ghost again: sword slams, green waves, the red ring.
- This time **two skulls** are needed to knock the ghost away. When Darkwater recovers partway through, it takes **three**.
- Slag himself: pistol, shockwaves and the sword rush.
:::

:::plan
1. Swing from Pete's ship to the last deck. While the ghost is up, stand right next to **Darkwater's throne**: most of the waves miss you there. Wait for the ghost pirates.
2. Kill the pirates (with any weapon still short), throw **two skulls** at him, then pour the Alpha and everything else into Slag.
3. When the ghost returns, repeat with **three skulls**.
4. Keep going until he falls. If you die, you restart at a checkpoint; for a full retry, RPCS3 Restart, then load your main save from before Pete's ship.
:::

Done when: Slag is beaten and the ending plays. Let the credits finish; the game returns to the title screen.
::::
