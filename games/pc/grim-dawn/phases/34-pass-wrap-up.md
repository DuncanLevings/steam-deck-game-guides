---
id: 34-pass-wrap-up
title: "End of the pass"
spoilerTitle: "End of pass"
summary: "Close this difficulty: quest points, saved-for-later steps, Act 1's last secrets, the Immolation, faction standing before a switch, and resistances for the next difficulty."
est: 2h30m
repeat: [normal, elite, ultimate]
---

Every campaign is done on this difficulty, so this is the sweep: anything you set aside, the Act 1 spots that needed later items, and the faction work that has to happen before you pick differently next time. On Normal and Elite it ends with a resistance check, because the next difficulty lowers them.

::::step{#34-pass-wrap-up-points kind=info priority=recommended est=5m learn="hb:03-character-progression"}
### Check this difficulty's quest skill and attribute points
Some quests give a skill or attribute point once per difficulty. Open the quest log's completed list and check each one.

:::variant{when="pass:normal | pass:elite"}
- **Kasparov's Experiment** (Act 1): 1 skill point.
- **A Merciful End** (Act 2): 1 attribute point.
- **The Hidden Path**: 1 attribute point at the temple's third shrine and 1 skill point from the Attendant.
:::

:::variant{when="pass:ultimate"}
- **Kasparov's Experiment** (Act 1): 1 skill point.
- **A Merciful End** (Act 2): 1 attribute point.
- **The Hidden Path**: 1 attribute point and 1 skill point.
- **The Other You** (Act 6): 1 skill point.
- **The Messenger** and **Tomb of the Eldritch Sun** (the desert): 1 attribute point and 1 skill point.
- **Ritual of Cleansing** and **Cleanse the Land** (the frozen north): 1 attribute point each.
- **Dirge of Night** (the frozen north): 1 skill point.
- The three Shattered Realm quests and **The Dread** come in the endgame.
:::

Any that's missing goes on the Later sweep in the next step: its step in the route shows where it's done.

Done when: you've checked the list and noted any missing quest.
::::

:::step{#34-pass-wrap-up-later kind=collect priority=recommended est=30m learn="hb:09-factions"}
### Clear the steps you saved for later
Many steps in this pass end with "or you've noted it for later": a devotion shrine you lacked the material for, a faction quest that needed a higher standing, a dungeon that was too strong. Now is the time to go back.

1. Open the route list for this difficulty and look for steps saved for later or skipped.
2. For each, check whether you can do it now: you hold the shrine material, your faction standing has reached the tier the quest names, or you're strong enough for the dungeon. Common ones are **The Seamstress** (Friendly with [Devil's Crossing](db:factions/faction-devilscrossing)), the [Kymon's Chosen](db:factions/faction-kymonchosen) or Order quests at Respected and Honored, the Outcast's quests, the [Barrowholm](db:factions/faction-wendigo) quests, and shrines that wanted rare materials.
3. Do each one you can, using its own step's directions. The riftgates take you straight there.
4. Anything still out of reach (most often a faction tier) waits for the faction step below or the endgame reputation phases.

Done when: every saved step is either done or waiting on a faction tier.
:::

::area[Devil's Crossing]{ends="you take the Flooded Passage riftgate"}

:::step{#34-pass-wrap-up-curiosity kind=story priority=recommended est=10m at="Kasparov in Devil's Crossing" learn="hb:09-factions,hb:06-crafting"}
### Bring Kasparov 3 Dynamite for Dangerous Curiosity
A [Devil's Crossing](db:factions/faction-devilscrossing) faction quest. It opens the inventor's **disassembly** service, and it's one of the faction quests Kasparov wants done before he offers The Origin of the Slith at Honored.

**Prep:** **Respected** with Devil's Crossing (5,000), [the inventor rescued](step:03-act-1-cleanup-burrwitch-inventor), and **3 Dynamite**. **Valdrick** in [Homestead](db:factions/faction-homestead) crafts Dynamite three at a time ([his first visit](step:12-act-3-homestead-town)); outlaws and scrap piles also drop it.

1. Take the riftgate to **Devil's Crossing** and talk to **Kasparov**: **Dangerous Curiosity** starts.
2. Hand him the 3 Dynamite: the quest completes and the inventor can now take items apart.
3. If you aren't Respected yet, skip this; [the reputation phase](step:42-reputation-1-devils-crossing) comes back for it.

Done when: Dangerous Curiosity is complete, or you're not yet Respected with Devil's Crossing.
:::

::area[The Flooded Passage]{ends="you leave the Sunken Reliquary"}

:::step{#34-pass-wrap-up-reliquary kind=collect priority=recommended est=25m at="Behind the cave-in at the back of the Flooded Passage" when="pass:normal"}
### Blast open the Sunken Reliquary
Once per character is enough: the achievement **Hidden in the Flooded Passage** and the reliquary's **Exalted Stash**, a one-shot chest that counts toward the chest achievements.

**Prep:** **3 Dynamite** (Valdrick in [Homestead](db:factions/faction-homestead) crafts them three at a time, and they drop from Act 2 onwards; Dangerous Curiosity above takes 3 more, so check your count). The Sunken Reliquary's monsters start at level 25 on Normal. **Cold resistance** helps against its boss.

1. Take the **Flooded Passage** riftgate and walk to the cave-in at the back, the one you passed in Act 1.
2. Use the **Detonation Site** there with the 3 Dynamite in your bags. The rocks clear and the way into the **Sunken Reliquary** opens: the achievement unlocks as you find it.
3. Clear the reliquary and open its **Exalted Stash**.
4. **High Priest Rolderathis** rules the reliquary. He's a [Rovers](db:factions/faction-rovers) bounty target, so killing him helps if that bounty is open.

Done when: the achievement has unlocked and the Exalted Stash is open.
:::

::area[Smuggler's Basin]{ends="you leave Smuggler's Basin"}

::::step{#34-pass-wrap-up-gutworm kind=boss priority=recommended est=15m at="Smuggler's Basin, underground off Burrwitch Outskirts" when="pass:normal | pass:ultimate" verify="The sources place Smuggler's Basin under Burrwitch Outskirts but don't say where its entrance is. To be confirmed while playing."}
### Kill :spoiler[Gutworm, the Maneater]
**Prep:** the basin's monsters start at level 18 on Normal and 24 on Ultimate. **Armour and bleeding resistance** matter most, then stun resistance. He's also a [Homestead](db:factions/faction-homestead) bounty target: take that bounty first if it's on Homestead's table.

1. Take the **Burrwitch Outskirts** riftgate and find the way down into **Smuggler's Basin**. It's an underground area of the Outskirts.
2. The basin's boss is the dranghoul at its heart.

:::variant{when="pass:normal"}
Killing him gives the achievement **:spoiler[Gutting Gutworm]**.
:::

:::variant{when="pass:ultimate"}
Killing him on Ultimate gives the achievement **You've Got Guts**.
:::

:::threats
- **Physical and bleeding** damage on every attack.
- **Roar:** a blast reaching 18 m that takes a share of your health and stuns you for about 3 seconds.
- **Gut slice:** a short cone that makes you bleed and slows you by a third for 6 seconds.
- **Impale:** a heavy hit that makes you bleed and slows your movement.
- **Charge:** he rushes you, and the hit stuns.
- **Hooked net:** a thrown net that holds you in place.
:::

:::plan
1. Fight him with your health high: the roar's stun leaves you open to the follow-up hits.
2. Step sideways out of the gut-slice cone rather than backwards.
3. Clear bleeding with a potion when it stacks up.
4. If he kills you, come back from the Burrwitch Outskirts riftgate.
:::

Done when: :spoiler[Gutworm] is dead.
::::

::area[The Immolation]{ends="you hand in Legion Retribution"}

:::step{#34-pass-wrap-up-immolation kind=story priority=recommended est=25m at="North-east of the Deadman's Gulch riftgate, then Fort Ikon" learn="hb:09-factions"}
### Finish Legion Retribution in the Immolation
The Herald's door in the Immolation opens only while you're **Honored** with the [Black Legion](db:factions/faction-blacklegion) or hold **Legion Retribution**, Spellbreaker Moira's quest from the end of Act 4.

1. If you destroyed the Herald in Act 3 on this difficulty, and Legion Retribution isn't in your log, skip this step.
2. If neither condition holds yet (not Honored, no quest), skip it for now: on Ultimate the endgame reputation phase comes back for it.
3. Otherwise take the **Deadman's Gulch** riftgate and follow [the Immolation step](step:15-act-3-side-areas-immolation) for the route, prep and fight.
4. Take the **Fort Ikon** riftgate and report to **Spellbreaker Moira**, or wherever the quest log points: Legion Retribution completes.

Done when: the Herald is destroyed on this difficulty and Legion Retribution, if you had it, is handed in.
:::

::area[The faction hubs]{ends="you quit to the main menu"}

:::step{#34-pass-wrap-up-kymon kind=grind priority=recommended est=1h30m at="Sorrow's Bastion, then wherever its enemies gather" when="(pass:normal | pass:elite) & pick:kymon" learn="hb:09-factions" grants="Revered with Kymon's Chosen and its achievement Servant of Empyrion, before a switch of sides can wipe the standing" ifSkipped="If you switch sides next difficulty first, Servant of Empyrion needs a later difficulty on this side or another character." verify="Whether switching sides on a later difficulty resets both factions' reputation (two walkthroughs) or the first pick holds everywhere (an older forum comment) is still open, and the sources don't say exactly where the bounty table stands. To be confirmed while playing." affects="42-reputation-1-kymon"}
### Raise Kymon's Chosen to Revered before you switch
Only if you plan to side with the other envoy in [Homestead](db:factions/faction-homestead) on the next difficulty. Two walkthroughs say switching resets both factions' standing; that's not yet confirmed, so finish this side first to be safe. If you'll keep this side, or already have Servant of Empyrion, skip this step.

1. Check the standing on the character screen's faction list. Revered is 25,000.
2. Take every bounty on the faction's bounty table, near its people at **Sorrow's Bastion**, and finish them. Players report that the table offers new bounties after you quit and reload.
3. Kill Chthonians and the Order's people wherever you go: the faction gains from both.
4. At **Honored**, buy the faction's **Writ** from its vendor and use it straight away: it raises the reputation you earn.
5. Finish any of its faction quests still open in your log.

Done when: [Kymon's Chosen](db:factions/faction-kymonchosen) show **Revered**, or you've decided to keep this side next difficulty.
:::

:::step{#34-pass-wrap-up-order kind=grind priority=recommended est=1h30m at="Sorrow's Bastion, then wherever its enemies gather" when="(pass:normal | pass:elite) & pick:order" learn="hb:09-factions" grants="Revered with the Order of Death's Vigil and its achievement Follower of Uroboruuk, before a switch of sides can wipe the standing" ifSkipped="If you switch sides next difficulty first, Follower of Uroboruuk needs a later difficulty on this side or another character." verify="Whether switching sides on a later difficulty resets both factions' reputation (two walkthroughs) or the first pick holds everywhere (an older forum comment) is still open, and the sources don't say exactly where the bounty table stands. To be confirmed while playing." affects="42-reputation-1-order"}
### Raise the Order of Death's Vigil to Revered before you switch
Only if you plan to side with the other envoy in [Homestead](db:factions/faction-homestead) on the next difficulty. Two walkthroughs say switching resets both factions' standing; that's not yet confirmed, so finish this side first to be safe. If you'll keep this side, or already have Follower of Uroboruuk, skip this step.

1. Check the standing on the character screen's faction list. Revered is 25,000.
2. Take every bounty on the faction's bounty table, near its people at **Sorrow's Bastion**, and finish them. Players report that the table offers new bounties after you quit and reload.
3. Kill Aetherials and [Kymon's Chosen](db:factions/faction-kymonchosen) wherever you go: the faction gains from both.
4. At **Honored**, buy the faction's **Writ** from its vendor and use it straight away: it raises the reputation you earn.
5. Finish any of its faction quests still open in your log.

Done when: the [Order of Death's Vigil](db:factions/faction-orderdeathsvigil) shows **Revered**, or you've decided to keep this side next difficulty.
:::

:::step{#34-pass-wrap-up-barrowholm kind=grind priority=optional est=1h30m at="Barrowholm" when="(pass:normal | pass:elite) & pick:barrowholm-friendly" learn="hb:09-factions" grants="Revered with Barrowholm and its achievement, The Jewel in the Mud, before turning hostile wipes the standing" ifSkipped="If you fight Barrowholm on a later difficulty first, reach Revered with it on a difficulty where you befriend it." affects="43-reputation-2-barrowholm"}
### Optional: Raise Barrowholm to Revered before you fight it
Only if you plan to turn [Barrowholm](db:factions/faction-wendigo) hostile on the next difficulty. Turning hostile there resets your standing to zero first, and a faction below zero can't earn reputation again, so this is the last chance on this character unless you befriend it again later.

1. Take every bounty on **Barrowholm**'s bounty table and finish them. Players report that the table offers new bounties after you quit and reload.
2. Kill Chthonians wherever you go: Barrowholm gains from them.
3. At **Honored**, buy Barrowholm's **Writ** and use it.

Done when: Barrowholm shows **Revered**, or you'll befriend it again next difficulty.
:::

:::step{#34-pass-wrap-up-nemesis kind=grind priority=optional est=30m at="Wherever your infamy is highest" when="pass:elite | pass:ultimate" learn="hb:09-factions" grants="Nemesis kills toward the three Nemesis achievements (1, 6 and 10 kills on Elite or Ultimate), and a Nemesis chest with a high chance of epic and legendary items" ifSkipped="The endgame cleanup phase tops up the Nemesis kills." affects="57-cleanup-nemesis"}
### Optional: Hunt a Nemesis
Killing a hostile faction's monsters raises your infamy with it. With enough infamy, more of its heroes appear, and then its **Nemesis** starts roaming the areas where that faction lives.

1. Open the faction list on the character screen and find the hostile faction with the highest infamy.
2. Clear areas thick with that faction's monsters until its Nemesis appears, and kill it. Its chest drops where it dies.
3. Each Nemesis is far tougher than a hero: if it's too strong at this point, leave it, and the endgame cleanup phase comes back for Nemesis kills.

Done when: you've killed one Nemesis on this difficulty, or after about 30 minutes of trying.
:::

::::step{#34-pass-wrap-up-resists kind=prep priority=recommended est=15m at="Devil's Crossing, before you quit" when="pass:normal | pass:elite" learn="hb:07-damage-and-resistances"}
### Check your resistances for the next difficulty
The next difficulty takes resistance away from you, and the character screen only shows it once you're there.

:::variant{when="pass:normal"}
On Elite you lose 25% fire, cold, lightning, pierce and poison and acid resistance.
:::

:::variant{when="pass:elite"}
On Ultimate you lose 50% fire, cold, lightning, pierce and poison and acid resistance, and 25% aether, chaos, vitality and bleeding resistance, compared with Normal.
:::

1. Quit to the main menu, pick the next difficulty and load in. Open the character screen and read your resistances: they already include the new penalty.
2. Each one should reach the 80% cap. Write down the ones that don't.
3. Quit back to this difficulty and fix them: swap gear, add components and augments with the missing resistances, or buy them from faction vendors. Check your build file's gear plan if you follow one.
4. Load the next difficulty again and recheck.

Done when: every resistance reads 80% on the next difficulty's character screen, or you've noted which ones are still short and how you'll fix them early in the next pass.
::::
