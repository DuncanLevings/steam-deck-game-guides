---
id: lightning-rapier
title: "Lightning rapier"
summary: "Quick stabs, one stat to think about, and lightning from the middle of the first playthrough. Many big enemies here resist stabs or lightning, so a small hammer comes along for them. Planned from the numbers, not yet played."
online: "About level 60, with the Rapier turned to lightning after the Blue Cathedral"
sources:
  - { title: "DrummerBoy: build guide for the unmodded game. Idea of a buffed thrusting sword; numbers rebuilt for this overhaul and not play-tested", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3131766994" }
  - { title: "Seeker of Fire 2, the overhaul this plan is calculated for", url: "https://www.nexusmods.com/darksouls2/mods/978" }
stages:
  - { id: early, title: "Plain steel",     from: "level 3" }
  - { id: mid,   title: "Lightning point", from: "about level 60" }
  - { id: late,  title: "Sunlight Blade",  from: "about level 85" }
goals:
  - id: lightning-rapier-goal-hammer
    kind: item
    target: "Craftsman's Hammer at +3, and +4 by the end of Earthen Peak"
    by: "15-sinners-rise"
    unlocks: "Your answer to bosses that shrug off stabs and lightning"
    steps: [lightning-rapier-hammer]
  - id: lightning-rapier-goal-lightning
    kind: item
    target: "Rapier at +6, turned to lightning"
    by: "24-shaded-ruins"
    unlocks: "About a third more on the status page"
    steps: [lightning-rapier-boltstone, lightning-rapier-infuse]
  - id: lightning-rapier-goal-blade
    kind: item
    target: "[Sunlight Blade](db:spells/spell-sunlight-blade) set (28 Faith)"
    by: "34-amana-1"
    unlocks: "Extra lightning on the Rapier, once for each rest at first"
    steps: [lightning-rapier-blade]
  - id: lightning-rapier-goal-ten
    kind: item
    target: "Rapier at +10"
    by: "39-iron-keep-1"
    unlocks: "Your main weapon is finished"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "Rapier (5 Strength, 12 Dexterity), +3 and then +6", via: "You start with it as a Thief", fallback: "Lenigrast sells one for 1,000" }
      - { stage: mid, item: "Lightning Rapier, +6 and up to +8 or +9", via: "step:lightning-rapier-infuse", fallback: "The plain Rapier with Gold Pine Resin" }
      - { stage: late, item: "Lightning Rapier at +10", via: "The Slab from the [duel in Tseldora](step:27-tseldora-1-duel) and the Chunks of the Brume Tower", fallback: "The same at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Craftsman's Hammer, +2 or +3 (10 Strength in both hands, 10 Dexterity)", via: "step:12-bastille-1-mcduff", fallback: "A Mace from Lenigrast, 1,200, with 12 Strength" }
      - { stage: mid, item: "Craftsman's Hammer at +4", via: "step:lightning-rapier-hammer", fallback: "The hammer at +3" }
      - { stage: late, item: "Craftsman's Hammer at +5. Never infuse it", via: "step:37-brume-1-upper", fallback: "The hammer at +4" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, 5 Dexterity)", via: "Maughlin in Majula, 1,500 souls", fallback: "Your starting gear, and rolls" }
      - { stage: mid, item: "Silver Eagle Kite Shield +4", via: "The first ladder in Harvest Valley", fallback: "The plain one" }
  - slot: Chime
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime. You have no use for it before 12 Faith", via: "step:02-majula-loot", fallback: "The Priest's Chime from the last part of the Forest" }
      - { stage: late, item: "The same chime. Upgrade it only if you throw spears", via: "You have it", fallback: "Any chime you can use" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Covetous Silver Serpent Ring](db:rings/ring-covetous-silver-serpent-ring), [Blue Seal](db:rings/ring-blue-seal), [Ring of Binding](db:rings/ring-ring-of-binding), later [Ring of Blades](db:rings/ring-ring-of-blades) and [Havel's Ring](db:rings/ring-havels-ring)", via: "step:01-betwixt-coffin", fallback: "The [Silvercat Ring](db:rings/ring-silvercat-ring) while you climb" }
      - { stage: mid, item: "Ring of Blades, [Old Leo Ring](db:rings/ring-old-leo-ring), [Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:22-cathedral-knight", fallback: "Havel's Ring in a free place" }
      - { stage: late, item: "[Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) for bosses that don't resist lightning", via: "step:48-memories-favor", fallback: "[Life Ring+1](db:rings/ring-life-ring-plus-1) in a free place" }
---

::::play{#lightning-rapier-play}
- **The idea:** stab once or twice, step out, and let your stamina come back. The Rapier is light and quick.
- **Start:** choose the class **Thief**, who already carries the Rapier, and the gift **Silvercat Ring**. The ring saves you 6,700 souls. The price is very little health at first, so your first levels all go into Vigor.
- **Too fragile for you?** Start as a **Knight** and buy the Rapier from Lenigrast for 1,000. Your level numbers then differ a little from this page.
- **Hotbar:** Rapier in the right hand, Craftsman's Hammer in the next right-hand place, shield in the left hand, chime behind it. **Y** holds a weapon in both hands.
- **Positioning and defence:** keep the shield up while you walk in, and drop it so your stamina fills. Roll big weapons.
- **Which stats matter:** Vigor and Endurance keep you alive. Faith opens lightning. Late Dexterity and Faith add only a little damage. Upgrades and infusions do nearly all the work.
- **Honest warning:** each stab is weak. A lightning Mace does as much for one hit, or more. You win by getting more hits in. The Rapier also wears out fast, with 45 durability: rest often and carry **Repair Powder**. Lenigrast and McDuff sell ten each for 1,500. Nothing here has been tried in play. All damage figures are our own sums.
::::

::::play{#lightning-rapier-play-early stage=early}
- **Hotbar:** Rapier and shield. From the Lost Bastille the hammer sits behind the Rapier.
- **In a fight:** block or roll the last swing, then stab once or twice. Hold the Rapier in both hands only against a boss.
- **Hammer or Rapier?** For one hit the hammer is stronger until the Rapier is lightning. Take it for slow enemies and heavy armour. Take the Rapier for quick ones.
- **Bosses for Gold Pine Resin:** :spoiler[the Pursuer, the Moonlight Princess, the Flexile Sentry and the Executioner's Chariot].
- **Bosses for the hammer:** :spoiler[the Belfry Gargoyles and the Skeleton Lords]. For :spoiler[Ornstein] use it without anything on it. He resists 60% of lightning.
- **Boss for the Rapier:** :spoiler[the Covetous Demon] takes a good deal more from stabs.
- **Either weapon:** :spoiler[Mytha] takes more from both. The hammer does a little more per hit, the Rapier is quicker. No lightning on her.
- **Watch out for:** half your stamina gone means stop. An empty bar at the wrong moment is what kills this build.
::::

::::play{#lightning-rapier-play-mid stage=mid}
- **Hotbar:** the lightning Rapier needs no spell. Your one spell place holds [Heal](db:spells/spell-heal), or [Lightning Spear](db:spells/spell-lightning-spear) once you have it.
- **In a fight:** as before. A spear is for the walk in, or for something on a ledge.
- **Bosses for the Rapier:** :spoiler[Najka, the Old Ruin Keepers, the Crypt Apostle and the Rotten]. :spoiler[The Rotten] is this build's best fight: weak to stabs and to lightning.
- **Boss for the hammer:** :spoiler[Freja]. She resists stabs, lightning, magic and dark. By our sums the hammer does about half as much again as the Rapier.
- **:spoiler[Crystal Stallion]:** Rapier, from the side. **:spoiler[Old Prince]:** he resists lightning, and the two weapons are nearly equal. Take the faster one.
- **Watch out for:** stop buying resin once the Rapier is lightning.
::::

::::play{#lightning-rapier-play-late stage=late}
- **Hotbar:** [Sunlight Blade](db:spells/spell-sunlight-blade). With 13 Attunement also [Great Heal](db:spells/spell-great-heal), with 16 [Great Lightning Spear](db:spells/spell-great-lightning-spear), with 20 [Sacred Oath](db:spells/spell-sacred-oath).
- **In a fight:** cast Sunlight Blade **outside** the fog, switch to both hands, go in. You have one cast for each rest at first, so keep it for the boss.
- **Bosses for the hammer:** :spoiler[the Mirror Knight] (lightning does nearly nothing), :spoiler[Velstadt] and :spoiler[the tougher Dragonrider]. The hammer is a little ahead on :spoiler[the Old Iron King, the Fume Knight and the second fight with the Old Prince].
- **Either weapon:** :spoiler[the Ruin Sentinels] and :spoiler[the Smelter Demon]. Hammer in the long pauses, Rapier when they get quick.
- **Bosses for the Rapier:** :spoiler[Sir Alonne, the Song Demon, the Guardian Drake, Sinh, Elana, Aava, the Burnt Ivory King, Vendrick, the Darklurker and Nashandra].
- **:spoiler[Aldia]:** Rapier only. He shrugs off the hammer.
- **:spoiler[Fume Knight]:** resists almost everything. No setup of this build makes that fight short.
- **Watch out for:** the [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) makes physical hits hurt more. Take it off if you die in two hits.
- **Later playthrough:** the same weapons for the same bosses. Everything lives longer, so breaks for stamina matter even more.
::::

::::bracket{#lightning-rapier-b-03-28 stage=early levels="3–28"}
- **Attributes:** Vigor to **12** before anything else. Then Endurance **12**, Strength **10**, Vigor **18**. Last, Intelligence **8**, which two shops ask for.
- **All together at 28:** Vigor 18, Endurance 12, Vitality 11, Attunement 2, Strength 10, Dexterity 12, Intelligence 8, Faith 4, Adaptability 4.
- **Spells:** none.
- **Gear check:** Rapier at **+1** to **+3**, a shield, [Blue Seal](db:rings/ring-blue-seal).
::::

::::bracket{#lightning-rapier-b-29-44 stage=early levels="29–44"}
- **Attributes:** Vigor **25**, Endurance **17**, Faith **8**. With 8 Intelligence and 8 Faith, Felkin trades with you.
- **Spells:** none.
- **Gear check:** Rapier at **+3** or better, a few **Gold Pine Resin**, 10 Strength for the hammer in the next part.
::::

::::bracket{#lightning-rapier-b-45-55 stage=early levels="45–55"}
- **Attributes:** Vigor **30**, Endurance **20**, then start on Faith.
- **Spells:** none yet. Heal needs 12 Faith.
- **Gear check:** hammer at **+3**, Rapier at **+6** by the end of Earthen Peak, [Ring of Blades](db:rings/ring-ring-of-blades).
::::

::::bracket{#lightning-rapier-b-56-64 stage=mid levels="56–64"}
- **Attributes:** Faith **20**.
- **Spells:** one place: Heal, or [Lightning Sword](db:spells/spell-lightning-sword) at 20 Faith.
- **Gear check:** Rapier at **+6**, turned to **lightning**. [Old Leo Ring](db:rings/ring-old-leo-ring), [Life Ring](db:rings/ring-life-ring).
::::

::::bracket{#lightning-rapier-b-65-79 stage=mid levels="65–79"}
- **Attributes:** Faith **28**, Vigor **35**, Vitality **13**.
- **Spells:** Great Lightning Spear at 28 Faith. You own it since Earthen Peak.
- **Gear check:** Rapier at **+8** after Tseldora, hammer at **+4**.
::::

::::bracket{#lightning-rapier-b-80-90 stage=late levels="80–90"}
- **Attributes:** Attunement **13** for a second place.
- **Spells:** [Sunlight Blade](db:spells/spell-sunlight-blade) and a healing spell or a spear.
- **Gear check:** [Chloranthy Ring](db:rings/ring-chloranthy-ring), Rapier at +8 or +9.
::::

::::bracket{#lightning-rapier-b-91-103 stage=late levels="91–103"}
- **Attributes:** Vigor **40**, Attunement **16**, Vitality **18**.
- **Spells:** Sunlight Blade, [Great Heal](db:spells/spell-great-heal), Great Lightning Spear.
- **Gear check:** Rapier at **+10**, hammer at **+5**, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1).
::::

::::bracket{#lightning-rapier-b-104-119 stage=late levels="104–119"}
- **Attributes:** Adaptability **16** so you drink a little faster, Vitality **22** for heavier armour.
- **All together at 119:** Vigor 40, Endurance 20, Vitality 22, Attunement 16, Strength 10, Dexterity 12, Intelligence 8, Faith 28, Adaptability 16.
- **Spells:** as before.
- **Gear check:** [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor).
::::

::::bracket{#lightning-rapier-b-120-142 stage=late levels="120–142"}
- **Attributes:** Vigor **50**, then Faith **35** and Dexterity **18**.
- **All together at 142:** Vigor 50, Endurance 20, Vitality 22, Attunement 16, Strength 10, Dexterity 18, Intelligence 8, Faith 35, Adaptability 16.
- **Gear check:** [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) in the bag, [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1).
::::

::::bracket{#lightning-rapier-b-143-167 stage=late levels="143–167"}
- **Attributes:** Faith **42**, Endurance **25**, Vitality **29**, Attunement **20**, Dexterity **20**.
- **Spells:** [Sunlight Spear](db:spells/spell-sunlight-spear) at 42 Faith. It takes two places. Sacred Oath fits in the fourth.
- **Gear check:** nothing new. Stay under 70% load.
::::

::::bracket{#lightning-rapier-b-168-187 stage=late levels="168–187"}
- **Attributes:** Faith **50**, Dexterity **30**, Endurance **27**.
- **Gear check:** nothing new. All these points together add only a few per cent of damage.
::::

::::bracket{#lightning-rapier-b-188-208 stage=late levels="188–208"}
- **Attributes:** Endurance **30**, Vitality **32**, Attunement **25**, Dexterity **40**.
- **Gear check:** both weapons at their limit, the heaviest armour that keeps you under 70%.
::::

::::loot{#lightning-rapier-loot-1 from=00-setup to=07-pursuer}
- **Look for:** Titanite Shards, all for the Rapier. Keep every Twinkling Titanite for the hammer.
- **Equip if found:** the rings from Things Betwixt.
- **Swap when:** you have 1,500 souls to spare and 10 Strength. Buy the Silver Eagle Kite Shield.
::::

::::loot{#lightning-rapier-loot-2 from=08-passage to=11-town-2}
- **Look for:** **Gold Pine Resin**. A body near the start of Heide has some. Melentia sells five for 2,000 each.
- **Equip if found:** any armour that keeps you under 70% load.
- **Swap when:** nothing yet. The Rapier goes to +3 and waits for Large Shards.
::::

::::loot{#lightning-rapier-loot-3 from=12-bastille-1 to=21-mytha}
- **Look for:** the **Craftsman's Hammer** in McDuff's chests, five Twinkling Titanite in the prison and its belfry, Large Shards for the Rapier.
- **Equip if found:** [Ring of Blades](db:rings/ring-ring-of-blades), [Havel's Ring](db:rings/ring-havels-ring), Silver Eagle Kite Shield +4 in Harvest Valley.
- **Swap when:** you own the hammer. Use it against armoured prisoners at once.
::::

::::loot{#lightning-rapier-loot-4 from=22-cathedral to=26-pharros}
- **Look for:** a **Boltstone**: from Targray, or free from the lizard in the [Shaded Ruins](step:24-shaded-ruins-pots).
- **Equip if found:** [Old Leo Ring](db:rings/ring-old-leo-ring) for stabs into an attack, [Life Ring](db:rings/ring-life-ring).
- **Swap when:** the Rapier is lightning. It is your first choice from now on, not the hammer.
::::

::::loot{#lightning-rapier-loot-5 from=27-tseldora-1 to=33-exiles}
- **Look for:** Titanite Chunks and the **Titanite Slab** from the duel. All go into the Rapier.
- **Equip if found:** [Lightning Spear](db:spells/spell-lightning-spear) in the Grave of Saints, if you have a place free.
- **Swap when:** a boss card names stabs or lightning under what it resists. Then the hammer comes out.
::::

::::loot{#lightning-rapier-loot-6 from=34-amana-1 to=40-iron-keep-2}
- **Look for:** [Sunlight Blade](db:spells/spell-sunlight-blade) behind the drowned path. In the Brume Tower: Chunks for the Rapier and seven Twinkling Titanite. Five of those finish the hammer.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1).
- **Swap when:** you find the +1 of a ring you wear.
::::

::::loot{#lightning-rapier-loot-7 from=41-castle-1 to=48-memories}
- **Look for:** nothing more for your weapons. Spare Chunks can go into the chime.
- **Equip if found:** [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor).
- **Swap when:** the Ring of Favor arrives. The Old Leo Ring makes room.
::::

::::loot{#lightning-rapier-loot-8 from=49-shulva-1 to=59-borrowed-stats}
- **Look for:** [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) in Shulva, [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1) in Eleum Loyce.
- **Equip if found:** [Flynn's Ring](db:rings/ring-flynns-ring) only if you like very light clothes. It pays off at a low load.
- **Swap when:** you find the [Ice Rapier](step:54-eleum-1-soulmass)? Its plain stabs are weaker than yours. But its strong attack in both hands throws ice of a fixed strength, which on paper beats your own strong attack even without upgrades. It needs 15 Dexterity and has only 40 durability. Untested, so try it on ordinary enemies first.
::::

::::loot{#lightning-rapier-loot-9 from=60-bell-watch to=67-before-ng}
- **Look for:** nothing for your hands. Bring Repair Powder to the last fights.
- **Equip if found:** nothing here beats what you wear.
- **Swap when:** the last bosses come. Rapier for all of them.
::::

::::loot{#lightning-rapier-loot-10 from=68-r2-start to=85-champion-seal}
- **Look for:** nothing. Your gear is finished, so put your souls into levels.
- **Equip if found:** a better version of a ring you already wear.
- **Swap when:** a boss card tells you to, as in the first playthrough. McDuff can't infuse until you bring him the Dull Ember again. You don't need him to.
::::

:::step{#lightning-rapier-hammer kind=prep priority=required est=4m after=12-bastille-1-mcduff before=13-bastille-2 at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#what-to-upgrade-first" grants="A second weapon for bosses that shrug off stabs"}
### Take up the Craftsman's Hammer
1. Put it in the **second right-hand place**, behind the Rapier.
2. Hold it in **both hands** with **Y**. Then 10 Strength is enough. In one hand it needs 20.
3. Give it your **Twinkling Titanite**: 1 for +1, 2 more for +2, 3 more for +3. You should have enough for **+2** now, and for +3 before Sinners' Rise.
4. Go on to **+4** after Earthen Peak and **+5** after the Brume Tower.
5. **Never infuse it.** You want plain blunt damage from it.

Done when: the hammer is at **+2** or better.
:::

:::step{#lightning-rapier-boltstone kind=prep priority=recommended est=2m after=22-cathedral-targray before=22-cathedral-leave at="Targray, Cathedral of Blue" grants="The stone that turns the Rapier to lightning" ifSkipped="You get one for free two parts later, in the Shaded Ruins"}
### Buy Targray's Boltstone
Do this while you are still a Blue Sentinel. He sells only to members.

1. Once you've joined, talk to **Targray** again and open his shop.
2. Buy the **Boltstone** for **4,000 souls**. He has only one.
3. Short of souls? Go on. A lizard in the Shaded Ruins, two parts ahead, always drops one.

Done when: you have the **Boltstone**, or chose to wait for the lizard's.
:::

:::step{#lightning-rapier-infuse kind=prep priority=required est=5m after=22-cathedral-leave before=22-cathedral-spear at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="At 20 Faith about 290 on the status page, from 219"}
### Turn the Rapier to lightning
1. Warp to **McDuff's Workshop** and talk to **McDuff**.
2. Infuse the **Rapier** with the **Boltstone** for **2,000 souls**. It keeps its level.
3. Is it below **+6**? Upgrade it now. **Chloanne** sells both kinds of shard without limit.
4. Raise **Faith to 20** with your next levels.
5. No stone yet? Come back with the one from the [Shaded Ruins](step:24-shaded-ruins-pots).

Did you buy one and find the free one too? Keep the second for your chime.

Done when: the Rapier's name says **Lightning**, or you're waiting for the lizard's stone.
:::

:::step{#lightning-rapier-blade kind=prep priority=recommended est=3m after=34-amana-1-blade before=34-amana-1-king-room at="Crumbled Ruins bonfire" learn="hb:06-magic#slots-and-casts" grants="Extra lightning on the Rapier for a boss" ifSkipped="You fight on with the infusion alone"}
### Try Sunlight Blade on the Rapier
1. Check that you have **28 Faith**.
2. Set [Sunlight Blade](db:spells/spell-sunlight-blade) at the bonfire. You have **one cast** for each rest.
3. Hold the **chime in your left hand** and the Rapier in your right, then cast. The blade glows.
4. Now press **Y** to hold the Rapier in both hands. Count how long the glow lasts.
5. Rest to get the cast back. From now on, cast it just **outside** a boss's fog door.

Never use it for a boss that resists lightning. Take the hammer there.

Done when: you've seen how long the glow lasts.
:::

:::step{#lightning-rapier-reset kind=prep priority=required est=4m after=59-borrowed-stats-check before=59-borrowed-stats-first at="Majula" learn="hb:03-stats#changing-your-stats" grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
One Soul Vessel changes you, a second one changes you back. These are for **level 142**.

**While you borrow:** Vigor **50**, Endurance **20**, Vitality **22**, Attunement **12**, Strength **10**, Dexterity **12**, Intelligence **30**, Faith **35**, Adaptability **4**. Both weapons still work.

**When you change back:**

- Vigor **50**, Endurance **20**, Vitality **22**
- Attunement **16**, Strength **10**, Dexterity **18**
- Intelligence **8**, Faith **35**, Adaptability **16**

**Below 142:** while you borrow, take the missing points off Vigor. When you change back, take them off Dexterity down to 12, then Vigor down to 40, then Faith down to 28.

**Above 142:** add them to Vitality while you borrow, and to Faith when you change back.

Set your spells again after the second change.

Done when: you've noted both sets.
:::
