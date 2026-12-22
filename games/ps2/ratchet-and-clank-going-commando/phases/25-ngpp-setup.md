---
id: 25-ngpp-setup
title: "Turn on NG++"
spoilerTitle: "After 100%"
summary: "Install NG++, set it up, and start the first tougher run."
est: 30m
when: mod:ng-plus-plus
---

With the 100% finished in run 2, step back before the last fight, add NG++, and start the next Challenge Mode, the first of the tougher runs. From here the goal is every NG++ tier bought and maxed.

<!-- Launcher and menu work with no in-game place, so no ::area bands. Evidence: research/mods.md → NG++, research/phase-notes/25-ngpp-setup.md. -->

::::step{#25-ngpp-setup-go-back kind=prep priority=required est=3m}
### Go back before the final fight and save
Mods load only when the game starts, so the run-2 file must be saved at a point you can return to with NG++ on.

1. At the choice after the credits, press **Cross** to go back in time to before the last fight. You stay in run 2, with everything kept.
2. Pause → **Save Game**.
3. Quit the game (**Start** → **Quit Game**, then **Exit** on the title screen).

Done when: your slot is saved on Yeedil before the final fight and the game is closed.
::::

:::step{#25-ngpp-setup-install kind=prep priority=required est=8m learn="hb:08-ng-plus-plus#what-changes-each-run"}
### Install NG++ and keep its version
NG++ changes combat and prices the moment it loads, so it goes on only now, after run 2's 100% is ticked.

1. With the game closed, in Desktop Mode open the OpenRAC launcher → **Going Commando** → **Mods**.
2. Choose **Add from a link** and enter `openrac.dev/mods/ng-plus-plus`. The launcher shows the mod by **Keros**, made in OpenRAC's own repository; install it.
3. Switch NG++ on. Check that the **Mods** switch under **Play** is still on.
4. Read the version on its row. This guide's numbers are for **0.6.23** (0.6.24 is the same balance).
5. On the same row choose **Keep this version**. NG++ changes its balance often, and an update in the middle of a run could change the prices and enemy numbers this guide gives.
6. From now on, never start the game with NG++ off. It keeps your tiers in its own file, matched to each save. A session saved with it off counts as a save it has never seen, and that save loses its tiers.

Done when: NG++ is switched on, pinned with **Keep this version**, and the Mods switch is on.
:::

:::step{#25-ngpp-setup-settings kind=prep priority=required est=5m learn="hb:08-ng-plus-plus#what-changes-each-run"}
### Set NG++'s options for max difficulty
Open NG++'s settings on its row in the launcher's **Mods** tab. Changes apply from the game's next start.

1. Leave these **on**: **Tougher enemies each new game**, **Extra enemies**, **Elite enemies**, **Challenge mode modifiers**, **Space missions**, **Weapon perks**, **Steady Tesla Claw**, **Tier names on screen**.
2. **How much tougher**: **1**. **Bolt scaling**: **Normal**.
3. **Gentler Clank sections**: **off**. When on, Clank never loses more than 1 of his 4 health to a hit. Off is the max difficulty choice. The mod's author warns that crowds of copied enemies may be close to unwinnable as Clank with it off: if a Clank stretch (Endako, the Aranos revisit) still beats you after five tries, quit, turn it on for that stretch only, and turn it off again afterwards.
4. **Zodiac and Plasma Coil hit off screen**: leave **on**. It lets those weapons reach enemies behind the camera, which the PS2 version missed.
5. **Lava Gun's tiers**: your choice. **Ice Gun** freezes and slows enemies; **Meteor Gun** burns a fire path instead.
6. **Ship look**: your choice; **Ship tier's colour** is the default.

Done when: the settings match the list above.
:::

:::step{#25-ngpp-setup-saves kind=prep priority=required est=3m learn="hb:02-basics#saving-and-retries" verify="NG++'s notes say the launcher's save export takes the tiers along, but the export control's exact name in the Saves panel wasn't read. To be confirmed while playing"}
### Learn how NG++ saves your tiers
1. A tier is kept only when the game saves after you get it. Quit or load before that and the tier is gone, together with the bolts it cost.
2. So after every tier you buy or level up, pause and choose **Save Game**.
3. The `memcard` copy from setup doesn't hold the tiers. Back up with the launcher's **Saves** panel export instead: it takes each save's tiers with it.
4. Never touch the tier pickers in the launcher's save editor. They would undo max difficulty.

Done when: you've exported your saves once from the launcher.
:::

:::step{#25-ngpp-setup-start-run-3 kind=story priority=required est=12m learn="hb:08-ng-plus-plus#weapon-armour-and-ship-tiers"}
### Start the next Challenge Mode with NG++ on
The game counts Challenge Mode runs and NG++ reads that count, so the run you start here is its second Challenge Mode: the first with tougher enemies.

1. Start the game from the Steam entry and load your slot: you're on Yeedil, before the final fight.
2. At the vendor before the fight, weapons at their last version now list their **Alpha** tier in colour. That confirms NG++ is on. Enemies here are still run 2's, so buy the Alpha tiers you can afford now ([the price list](step:26-ngpp-aranos-endako-tier-plan@run-3)), then **Save Game**.
3. Beat the final boss again, any way you like: it has run 2's health. The **RYNO II** is quickest.
4. At the choice after the credits, press **Circle** for **Challenge Mode**.
5. When Aranos loads, **Challenge: Swarm** shows at the top of the screen: NG++'s modifier for this run.
6. Pause → **Save Game**.

Done when: you're on Aranos in the new Challenge Mode, you've seen **Challenge: Swarm**, and the game has saved.
:::
