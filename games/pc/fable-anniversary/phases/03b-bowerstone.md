---
id: 03b-bowerstone
title: "Bowerstone"
spoilerTitle: "The first town"
summary: "Meet Maze, buy a spade, and earn three easy achievements in town."
est: 75m
---

The largest town in Albion. Shops, taverns and errands here give keys, books and cheap achievements.

::area[Bowerstone]{ends="you go back to the Guild for the next card"}

:::step{#03b-bowerstone-maze kind=story priority=required est=5m at="On arrival"}
### Meet Maze outside the tavern
1. Hand in your weapons at the gate and go to the tavern in **Bowerstone South**.
2. Talk to **Maze**.

Done when: he has told you his news.
:::

::::step{#03b-bowerstone-shops kind=collect priority=required est=15m at="Around Bowerstone South" collects="key-bowerstone-south-balcony"}
### Search Bowerstone South and buy a spade
1. Buy a **spade** for about 200 gold.
2. Search every open house, shop floor and barrel. Nobody minds if you aren't seen.
3. Upstairs in the **tailor's shop**, take **The Repentant Alchemist** and look on the **balcony**.
4. Take every book and style card you see. Books here: The Guild of Zeroes, You Are Not a Bad Person, Eyes of a Killer, Windbreaker Rule Book, The Sock Method.

:::variant{when="mod:redux"}
The Windbreaker Rule Book isn't on its shelf in this setup.
:::

If one book isn't where you expect it, go on. You need any 25.

Done when: you have a spade, and you have looked on the tailor's balcony.
::::

:::step{#03b-bowerstone-quay-key kind=collect priority=required est=5m at="Bowerstone Quay" collects="key-bowerstone-quay-barrel" when="mod:redux" verify="The place comes from the mod's level files. To be confirmed while playing"}
### Break the barrels at the Quay barns
1. Go through the gate from Bowerstone South to **Bowerstone Quay**.
2. Enter the **barns** and break every barrel. One holds a **silver key**.
3. The big chest here wants **30 keys**. Leave it for phase 25.

Done when: you have the key.
:::

:::step{#03b-bowerstone-looks kind=prep priority=required est=5m at="Barber in Bowerstone South"}
### Buy a haircut and a beard
1. Buy any **beard**, then any **haircut**. A tattoo follows in phase 11, and the three together unlock an achievement.
2. Any normal style is fine.

Done when: you have paid for a beard and a haircut.
:::

:::step{#03b-bowerstone-beardy kind=collect priority=recommended est=10m at="Bowerstone Quay and the barber" collects="quest-beardy-baldy"}
### Humour Beardy Baldy
1. Talk to **Beardy Baldy** at Bowerstone Quay and take his style card.
2. Have the barber apply it, then return. Do this for all three cards.

Done when: he gives you a tattoo card.
:::

:::step{#03b-bowerstone-sacks kind=achievement priority=required est=5m at="Before leaving" achievement="ach-what-are-ya-sellin"}
### Buy grain sacks to sell at a profit
1. Buy a few **grain sacks** from a shop in Bowerstone South.
2. Return to the Guild and sell them to **Dylan**, the shopkeeper in the hall.

If the price is no better, check again later or buy more at once to push his stock.

Done when: **What Are Ya Sellin'?** unlocks.
:::

:::step{#03b-bowerstone-drink kind=achievement priority=required est=5m at="Bowerstone tavern" achievement="ach-the-drinking-game"}
### Drink until you are sick
1. Buy about **12 beers** in the tavern.
2. Drink them one after another without a pause.

Done when: **The Drinking Game** unlocks.
:::

:::step{#03b-bowerstone-card-pairs kind=collect priority=required est=10m at="Bowerstone tavern" learn="hb:13-side-games#tavern-games"}
### Win Card Pairs
1. Play **Card Pairs** in the tavern. Clear the board in under **25 seconds**.
2. Look at one row at a time and remember faces, not places.

Too hard now? Return once you have **Slow Time**.

Done when: you have the prize.
:::

:::step{#03b-bowerstone-doll-vanilla kind=collect priority=required est=1m at="After Card Pairs" collects="doll-briar-rose" when="!mod:redux"}
### Keep the Briar Rose doll
1. The Card Pairs prize is a **Hero Doll**. Don't sell it.

Done when: the doll is in your items.
:::

:::step{#03b-bowerstone-rename-test kind=info priority=required est=1m at="After Card Pairs" when="mod:redux" verify="This is the first real proof that the Heroic files load. To be confirmed while playing"}
### Check that the overhaul is really running
1. If Card Pairs gave you an **augmentation**, everything works.
2. If it gave you a **doll**, the game is reading its original files. Stop, repeat the copy step in [setup](step:00-setup-build-folder) and load your last world save.

Done when: the prize was an augmentation.
:::

:::step{#03b-bowerstone-errands kind=unlock priority=recommended est=5m at="Bowerstone South" affects="06-oakvale-sick-child" ifSkipped="The sick child quest never starts"}
### Start the school and the sick child errands
1. Talk to **Headmaster Gout** at the school. He wants books. Don't give him any until phase 15.
2. Talk to the **mother** in the house beside the tavern about her sick son, then to the **witch** at Bowerstone Quay. She wants four blue mushrooms.

Done when: both quests are in your log.
:::

::area[The statue at Lookout Point]{ends="you take the Orchard Farm card"}

:::step{#03b-bowerstone-statue kind=collect priority=required est=10m at="Evening, then midday" collects="key-bowerstone-tavern-cellar,key-greatwood-entrance-statue-chest" verify="Guides disagree on the hour: 21:00 or midnight, and 12:00 or 13:00. To be confirmed while playing"}
### Use the turning statue
The statue at Lookout Point turns during the day. Use it when it **points at a place**, not at an exact hour.

1. In the evening, from about **21:00**, wait until it points at **Bowerstone** and examine it. The **cellar** of Bowerstone's tavern is open for that night. Take the chest there.
2. Around **midday**, examine it as it points at **Greatwood**. Go at once to **Greatwood Entrance** and open the chest that has appeared.

Sleeping in a tavern bed passes the time.

Done when: you have emptied both chests.
:::
