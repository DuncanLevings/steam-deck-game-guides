---
id: 04-fg-conclave
title: "Forgotten Gods: the Conclave of the Three to the Temple of Osyr"
spoilerTitle: "Desert, part 1"
summary: "Take the Emissary's portal to the desert, pass the trials at the Conclave of the Three, pledge to a cult and clear the Korvan Plateau and the Temple of Osyr."
est: 95m
recommendedLevel: "15-20"
repeat: [normal, elite, ultimate]
opensAfter: 03-act-1-warden-report
---

The desert's enemies start around level 15, so it fits straight after Act 1 and levels you before Act 2. The cult you pledge to here is fixed for this difficulty.

::area[Devil's Crossing]{ends="you step through the Emissary's portal"}

:::step{#04-fg-conclave-emissary kind=story priority=required est=3m at="In town, after the Warden"}
### Follow the Emissary through his portal
The **Emissary** only appears once you've reported the Warden's death to Captain John Bourbon on this difficulty.

1. In **Devil's Crossing**, find the Emissary in the south-west corner of town, near the scarecrow. Talk to him: **A Stranger Beckons** completes and **The Emissary** starts.
2. Step through the portal he opens.

Done when: you've arrived in the desert.
:::

::area[Arrival in the Korvan Basin]{ends="you reach the Conclave of the Three"}

:::step{#04-fg-conclave-urn kind=collect priority=optional est=5m at="Between the portal and the first riftgate" verify="The sources say a hidden side path leaves the road before the first riftgate, but not exactly where it starts. To be confirmed while playing."}
### Search the hidden side path for the bonus urn
A hidden side path branches off the road between where the portal drops you and the first riftgate. An urn at its end holds a piece of bonus gear whose level requirement depends on the difficulty.

1. Walk slowly along the road from the portal, watching the edges for an opening that the map doesn't show.
2. Follow it and break the **urn** at the end. Keep the gear if you can't wear it yet.
3. If you don't find the path after a short look, carry on. To be confirmed while playing: where the path starts.

Done when: you've opened the urn, or you've reached the riftgate without finding the path.
:::

:::step{#04-fg-conclave-arrive kind=story priority=required est=3m at="The first riftgate"}
### Reach the Conclave of the Three
1. Walk on to the **Conclave of the Three** riftgate and touch it.
2. Talk to the **Emissary**, who waits just past it. The Emissary completes (it doesn't show in the quest log) and **The Eldritch Trials** starts.

Done when: The Eldritch Trials is in your quest log.
:::

::area[Conclave of the Three]{ends="you head north to the Korvan Plateau"}

::::step{#04-fg-conclave-trials kind=story priority=required est=8m at="The centre of the camp"}
### Survive the Eldritch Trials
Several waves of enemies, heroes among them, appear around you in the camp. Have your potions full and your skill and devotion points spent before you start.

1. Talk to **Kanatha** in the centre of the camp to start the trials.
2. Kill every wave. Fight near the camp's edge so you have room to back off.
3. Talk to the **Emissary** again: The Eldritch Trials completes and **Loyalty to the Three** starts.

:::variant{when="pass:elite"}
On Elite the trial enemies start around level 25: expect a harder fight than the rest of the plateau.
:::

:::variant{when="pass:ultimate"}
On Ultimate the trial enemies start around level 30, and your resistances are at their lowest: check them before you start.
:::

Done when: Loyalty to the Three is in your quest log.
::::

:::step{#04-fg-conclave-pledge kind=choice choice=cult priority=required est=5m at="The three cult leaders' tents" learn="hb:09-factions"}
### Pledge to one of the three cults
Talk to the leader of the cult you choose: **Byscilla, Matron of Rifts** ([Cult of Bysmiel](db:factions/faction-bysmiel)), **Draellus, Oracle of Dreeg** ([Cult of Dreeg](db:factions/faction-dreeg)) or **Sagon, Vicar of Solael** ([Cult of Solael](db:factions/faction-solael)). You only need to speak to the one you pick. The choice is permanent for this difficulty; on the next difficulty you choose again.

- **Bysmiel:** gather blood from animated watchers in the Temple of Osyr, kill a beast in the Eldritch Realm through a portal in camp, then perform a summoning in the Temple of Ateph. The shortest and easiest of the three branches.
- **Dreeg:** hunt three groups of eldritch creatures spread over the Temple of Osyr, the Korvan Sands and the Cairan Docks, kill a rebel seer in the Sunbane Oasis, then a creature inside a vision rift at the forward camp. The slowest branch, because the targets are spread out.
- **Solael:** take a relic from a strong boss under the Temple of Osyr, sacrifice three cultists in camp, then kill a beast through a rift on the Burning Spire. Short, but its first boss is unusually strong for this point.

What you lock out on this difficulty: the other two branches, and the faction quest of the other two cults. Each branch has its own achievement, and one hidden achievement needs the Solael faction quest, so picking a different cult on each difficulty earns all of them. One source says reputation with all three cults keeps building whichever you pick; that isn't confirmed (see [the cult reputation step](step:43-reputation-2-cults)).

Done when: you've pledged to a cult and Loyalty to the Three is complete.
:::

::::step{#04-fg-conclave-cult-orders kind=story priority=required est=3m at="Your cult's tent"}
### Take your first orders from your cult

:::variant{when="pick:bysmiel"}
1. Talk to **Alain** in the Bysmiel camp: **Blood of the Korvan Guardians** starts. You need blood from star-marked watchers in the Temple of Osyr dungeon.
:::

:::variant{when="pick:dreeg"}
1. Talk to **Kira** in the Dreeg camp: **Eldritch Corruption** starts. You need to kill three groups of eldritch creatures: one inside the Temple of Osyr dungeon, one west of the Korvan Sands riftgate and one around the Cairan Docks riftgate.
:::

:::variant{when="pick:solael"}
1. Talk to **Raiken** in the Solael camp: **The Eye of Ekur** starts. The relic lies at the bottom of the Temple of Osyr dungeon.
:::

Done when: your cult's first quest is in your log.
::::

:::step{#04-fg-conclave-side-quests kind=story priority=recommended est=5m at="Around the camp"}
### Pick up the camp's side quests
1. Talk to **Riggs**: **Now You Owe Me** completes on the spot and gives you a piece of gear for free. The debt comes due after the campaign.
2. Talk to **Anorak**: **Tomb Brothers** asks you to find his two brothers near the Cairan Docks.
3. Talk to **Keisen**: **Good Aspirants are Difficult to Find** asks you to find missing Solael aspirants near the Temple of Osyr.
4. Talk to **Carmac**. He mentions a creature in the desert; you'll find it in the Korvan Sands.

Done when: Tomb Brothers and Good Aspirants are Difficult to Find are in your log.
:::

:::step{#04-fg-conclave-merit kind=collect priority=optional est=3m at="Marr's spot in camp" when="pass:elite | pass:ultimate"}
### Buy a Merit for this difficulty
1. Talk to **Marr**: **Worthy of Merit** starts.
2. Buy a **Merit** from the merchant next to him (**Asgra**), on her jewellery tab. The quest completes when you buy it.
3. Keep it in the shared stash. A Merit lets a new character start on this difficulty.

Done when: Worthy of Merit is complete.
:::

::area[Korvan Plateau]{ends="you reach the Temple of Osyr riftgate"}

:::step{#04-fg-conclave-plateau kind=story priority=required est=10m at="North of the Conclave"}
### Cross the Korvan Plateau
1. Leave the Conclave heading north into the **Korvan Plateau** and touch its riftgate.

Done when: the Korvan Plateau riftgate is active.
:::

:::step{#04-fg-conclave-plateau-stash kind=collect priority=recommended est=5m at="On the plateau" verify="The sources list an Exalted Stash on the Korvan Plateau but don't say where on the plateau it is. To be confirmed while playing."}
### Open the Korvan Plateau's Exalted Stash
One-shot chests like this always hold an epic item and open once per character per difficulty, and they count toward the chest achievements.

1. Explore the plateau's side paths and open the **Exalted Stash**.
2. To be confirmed while playing: its exact spot. If it isn't on your way after a short search, move on.

Done when: the stash is open, or you've moved on after a short search.
:::

::area[Temple of Osyr]{ends="you take the riftgate back to the Conclave"}

:::step{#04-fg-conclave-osyr-rift kind=story priority=required est=8m at="The Temple of Osyr riftgate and just past it"}
### Touch the Osyr riftgate and send the aspirants home
1. Touch the **Temple of Osyr** riftgate.
2. A little further on, in the ruined temple city, find the missing **Solael aspirants**. Talk to them and send them back to the Conclave.

Done when: the riftgate is active and the aspirants have gone home.
:::

::::step{#04-fg-conclave-hidden-refuge kind=collect priority=recommended est=8m at="North of the Osyr riftgate" learn="hb:04-devotion" verify="The sources say the Hidden Refuge is a hidden area north of the Osyr riftgate that looks unreachable on the map, but not how you get in. To be confirmed while playing."}
### Restore the shrine in the Hidden Refuge
1. Go north from the **Temple of Osyr** riftgate and look for the way into the **Hidden Refuge**, a hidden area marked by a devotion shrine icon on the map.
2. Restore its **devotion shrine**.
3. Break the **urn** in the same area: it holds a ring.

:::variant{when="pass:normal"}
On Normal the shrine asks for a **Battered Shell**.
:::

:::variant{when="pass:elite | pass:ultimate"}
On this difficulty the shrine asks for a **Rigid Shell**.
:::

To be confirmed while playing: where the way in starts. If you don't have the material yet, come back later.

Done when: the shrine shows as restored.
::::

::::step{#04-fg-conclave-osyr-temple kind=story priority=required est=20m at="The Temple of Osyr dungeon"}
### Clear the Temple of Osyr dungeon
The dungeon is just past the riftgate.

1. Go down into the **Temple of Osyr** dungeon.
2. Restore the **Temple of Osyr** shrine by killing the monsters that appear when you use it.

:::variant{when="pick:bysmiel"}
3. Kill the **Infused Animated Watchers**, which show as stars on the map when you're close, and pick up their **Blood of the Watchers**. This dungeon alone holds enough.
:::

:::variant{when="pick:dreeg"}
3. Kill the group of eldritch creatures for **Eldritch Corruption** inside the dungeon; they show as stars on the map when you're close.
:::

:::variant{when="pick:solael"}
3. Fight down to the boss room at the bottom: the next step covers it.
:::

Done when: the shrine is restored and your cult's task in the dungeon is done.
::::

::::step{#04-fg-conclave-eye-of-ekur kind=boss priority=required est=15m at="The bottom of the dungeon" when="pick:solael" learn="hb:07-damage-and-resistances"}
### Defeat :spoiler[Ramzul, High Priest of Osyr] and take the Eye
**Prep:** cold resistance first, then lightning; anything that resists freeze helps. Health potions full and the dungeon's shrine restored. This boss is far stronger than anything else this early and can kill some characters in a few hits, especially on higher difficulties.

:::threats
- The doors lock when the fight starts, and four turrets in the room fire at you until he dies.
- **Freezing swipe:** a cold melee hit that freezes you for about a second and takes a slice of your current health.
- **Frost breath:** cold damage in a cone that takes a slice of your current health, slows you and leaves frostburn.
- **Lightning rain:** a circle of lightning about 7 m across that lasts several seconds and lowers your defence.
- If you drag him out of the room, he teleports back to his spot.
:::

:::plan
1. Never stand in front of him: circle to his side so the swipe and breath miss.
2. Step out of each lightning circle as soon as it appears.
3. Kill him rather than the turrets; they all die with him.
4. Drink a potion before your health drops low, since his hits take a share of your current health.
5. If he kills you, come back from the riftgate and try again. If he still wins easily, leave him, play the Korvan Sands and Cairan Docks first, and return a few levels higher.
:::

After the kill, open the fixed chest in his room and take the **Eye of Ekur**.

Done when: you hold the Eye of Ekur.
::::

:::step{#04-fg-conclave-osyr-return kind=story priority=required est=3m at="Back at the riftgate"}
### Head back to the Conclave
1. Take the **Temple of Osyr** riftgate to the **Conclave of the Three**.
2. Talk to **Keisen**: Good Aspirants are Difficult to Find completes, and he offers **Worthy of Solael**.

Done when: you're back at the Conclave.
:::

::area[Back at the Conclave]{ends="you take the riftgate back to the Temple of Osyr"}

::::step{#04-fg-conclave-galfang kind=boss priority=required est=20m at="Through Alain's portal" when="pick:bysmiel"}
### Defeat :spoiler[Galfang] in the Eldritch Realm
**Prep:** give Alain the blood: **Blood of the Korvan Guardians** completes and **The Power of Galfang** starts, and a fixed portal opens in camp. The dungeon behind it is a few levels above the plateau (Normal 20 and up). Cold resistance matters most. Spend your points first.

:::threats
- **Starfall:** stars fall in a wide area (about 12 m) for several seconds; each hit is cold and physical and stuns.
- **Celestial breath:** a cone of cold that leaves frostburn and slows you.
- **Orbiting stars:** circle him and hit with cold and physical, lowering your defence.
- He spawns pods that release more creatures.
:::

:::plan
1. Clear the dungeon to the end, touching any riftgate on the way.
2. When stars start falling, keep moving out of the marked area rather than standing to fight.
3. Fight from his side, away from the breath, and kill the creatures from the pods if they pile up.
4. If he kills you, come back through the portal and try again.
:::

After the kill, take **Galfang's Core** back to **Alain**. The Power of Galfang completes, and she tells you to meet Byscilla at the Vanguard of the Three.

Done when: The Power of Galfang is complete.
::::

:::step{#04-fg-conclave-sacrifices kind=story priority=required est=8m at="The Solael camp" when="pick:solael"}
### Choose three sacrifices for Solael
1. Give **Raiken** the Eye of Ekur: **The Eye of Ekur** completes and **No Room for Weakness** starts.
2. Talk to the weak aspirants in the Solael camp and choose three of them. Each choice starts a fight with that aspirant; kill all three.
3. Which three you pick changes nothing except the others' later dialogue.
4. Report to **Raiken**: he sends you to Sagon at the Vanguard of the Three.

Done when: No Room for Weakness is complete.
:::

:::step{#04-fg-conclave-recruits kind=story priority=optional est=5m at="The Solael camp"}
### Test the Solael recruits
1. With **Worthy of Solael** from Keisen, talk to the recruits in the Solael camp and beat **Atrin**, **Rikket** and **Niran** in turn.
2. Talk to them again and decide: let them stay or send them away. Neither choice has any later effect.
3. Report to **Keisen**.

Done when: Worthy of Solael is complete.
:::
