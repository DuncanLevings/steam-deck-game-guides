---
id: katana-frost-scythe
title: "Long katana, then frost scythe"
summary: "Wide cuts with a katana and a little magic on its edge, later with an oversized one. After the first expansion you change to a great scythe that freezes what it hits. Stylish, and medium strong until the scythe."
online: "About level 57 with the long katana. The scythe comes at about level 90"
sources:
  - { title: "Any decent build around Friede's Great Scythe? TrueArchery and others, Steam discussion, January 2018 (the 40/40 end stats)", url: "https://steamcommunity.com/app/374320/discussions/0/1692659135916018082" }
  - { title: "Level page, Fextralife. The plan up to the scythe is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Level" }
stages:
  - { id: early, title: "The burning katana", from: "level 10" }
  - { id: mid, title: "The magic edge", from: "level 43" }
  - { id: late, title: "The frost scythe", from: "level 88" }
goals:
  - id: katana-frost-scythe-uchigatana
    kind: item
    target: "**Uchigatana**"
    by: "06-settlement-1"
    unlocks: "The build's first real weapon"
  - id: katana-frost-scythe-pole-goal
    kind: item
    target: "**Washing Pole**, Sharp, +7"
    by: "36-aldrich"
    unlocks: "The longest katana, and your weapon until the scythe"
    steps: [katana-frost-scythe-pole]
  - id: katana-frost-scythe-int-30
    kind: other
    target: "Intelligence 30, Faith 11"
    by: "54-friede"
    unlocks: "[Crystal Magic Weapon](db:spells/spell-crystal-magic-weapon), and the stats to hold the scythe"
  - id: katana-frost-scythe-scales
    kind: currency
    target: "15 **Titanite Scales** and 1 **Titanite Slab**, unused"
    by: "54-friede-trade"
    unlocks: "The scythe at +5 on the day you get it"
    steps: [katana-frost-scythe-scythe]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Uchigatana** with the Fire Gem (11 Strength, 16 Dexterity)", via: "step:02-firelink-sword-master", fallback: "The **Estoc** you start with, with the same gem and upgrades" }
      - { stage: mid, item: "**Uchigatana**, Sharp, +6, then the **Washing Pole**, Sharp, in both hands", via: "step:katana-frost-scythe-pole", fallback: "The Uchigatana to +10. It is nearly as strong, only shorter" }
      - { stage: late, item: "[Friede's Great Scythe](db:boss-weapons/boss-friedes-great-scythe) +5 in both hands", via: "step:katana-frost-scythe-scythe", fallback: "The Washing Pole at +10" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Estoc**, for thrusts", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "**Uchigatana** +6, for narrow places", via: "step:katana-frost-scythe-sharpen", fallback: "Nothing" }
      - { stage: late, item: "**Washing Pole** +10, for bosses that resist magic", via: "step:47-peak-2-shop", fallback: "The Uchigatana" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Target Shield**, to parry or stop arrows", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "**Sorcerer's Staff**, then the **Court Sorcerer's Staff** (14 Intelligence)", via: "step:32-capital-staff", fallback: "The Sorcerer's Staff you start with" }
      - { stage: late, item: "**Court Sorcerer's Staff**, +3 or more", via: "step:32-capital-staff", fallback: "Any staff you can hold" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Assassin** clothes you start in", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Nameless Knight Set**", via: "step:18-farron-1-flame3", fallback: "The Assassin clothes" }
      - { stage: late, item: "**Slave Knight Set**", via: "step:52-ariandel-2-talons", fallback: "Nameless Knight Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain), [Life Ring](db:rings/ring-life-ring)", via: "step:34-anor-londo-1-beasts", fallback: "[Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) in any free place" }
      - { stage: late, item: "[Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain), [Havel's Ring+3](db:rings/ring-havels-ring-plus-3)", via: "step:59-ringed-2-havel", fallback: "Without Havel's Ring, carry only the scythe" }
---

::::play{#katana-frost-scythe-play}
- **The idea:** a long blade in both hands. You stand at the edge of its reach, cut twice and step out. A sorcery gives the edge magic, and later the weapon itself brings frost.
- **Start:** choose the class **Assassin** and the burial gift **Fire Gem**. Keep the gem for the **Uchigatana**, which you win [outside the shrine](step:02-firelink-sword-master).
- **He beats you?** Put the gem on your **Estoc** and come back after the next boss. There is a [second Fire Gem](step:08-settlement-3-demon) in the settlement.
- **Both hands:** **tap Y**. The long katana needs 18 Strength in one hand, but only **12** in both.
- **Skill:** with a katana in both hands, hold **LT**: a stance. **RB** from it is a quick lunging cut, **RT** a parry.
- **Load:** stay under 70%. With 10 Vitality that is 35 weight for everything you wear and hold.
- **Your souls:** health first, Dexterity to 40, then Intelligence to 40. Past 40 both add very little.
- **Honest warning:** this plan is calculated, not played. The katanas carry it for more than half of the first playthrough, and until then it is only medium strong. The scythe is not a rescue you can bring forward: it needs the first expansion's last boss.
::::

::::play{#katana-frost-scythe-play-early stage=early}
- **Hotbar:** Uchigatana right, Target Shield left. Estus and **Firebombs** on the item slots. No resins: a fire weapon doesn't take them.
- **In a fight:** let the enemy miss, cut twice with **RB**, step back. The blade also makes enemies bleed after enough hits.
- **Positioning and defence:** fight at the tip of the blade. Roll past a swing, not away from it.
- **Bosses:** fire suits every boss in this stretch, :spoiler[Curse-rotted Greatwood] best of all. :spoiler[The Crystal Sage] bleeds easily.
- **Weakest here:** :spoiler[Vordt] shrugs off a third of a cut and can't bleed, but his health is low. :spoiler[Wolnir] resists cuts and fire: go only for his bracelets.
- **Fire demon in the settlement:** your blade does little there. Let :spoiler[Siegward] do the work, or thrust with the plain Estoc.
- **Watch out for:** wearing the katana out. It breaks sooner than other swords. Rest at a bonfire before it does, which mends it.
::::

::::play{#katana-frost-scythe-play-mid stage=mid}
- **Hotbar:** Uchigatana, later the Washing Pole, on the right. Staff on the left. Spells: [Magic Weapon](db:spells/spell-magic-weapon), later [Great Magic Weapon](db:spells/spell-great-magic-weapon).
- **Before a hard fight:** hold the katana in one hand, cast with **LB**, then **tap Y**. The staff casts, so a red number on the long katana should not matter. If the spell doesn't take, use the Uchigatana or a resin. To be confirmed while playing. Great Magic Weapon costs 35 focus of about 115.
- **In a fight:** the long katana reaches a step farther than you expect. Use that step: cut twice from where the enemy can't answer.
- **Narrow places:** it catches on walls. Switch to the Uchigatana with **D-pad right**.
- **Positioning and defence:** no shield now. Keep stamina for one roll.
- **Bosses:** magic on the edge works on :spoiler[the Old Demon King, Pontiff Sulyvahn, Champion Gundyr and Lorian].
- **Where magic fails, use resin:** Charcoal for :spoiler[Aldrich] and :spoiler[Dragonslayer Armour]. Gold for :spoiler[Oceiros and the King of the Storm]. Human Pine for :spoiler[the Dancer and the Nameless King].
- **Plain cuts:** :spoiler[Lothric] halves magic but is soft to a blade. :spoiler[Yhorm] falls to the sword by his throne.
- **Resin prices:** the Handmaid sells Charcoal for 500 and Gold for 1,000. She has only three Gold until you bring the **Xanthous Ashes**.
- **First half of the painting:** burn the wolves with Charcoal Pine Resin. For :spoiler[Friede] use the pole plain or with **Gold** resin. She resists magic and can't be frozen, but she bleeds.
- **Watch out for:** a resin and a spell don't add up. The newer one replaces the older.
::::

::::play{#katana-frost-scythe-play-late stage=late}
- **Until the trade:** play the Washing Pole as before. [Crystal Magic Weapon](db:spells/spell-crystal-magic-weapon) is its best edge now, or [Frozen Weapon](db:spells/spell-frozen-weapon) against bosses that freeze.
- **Hotbar:** scythe in the first right slot, Washing Pole in the second if your load allows it. Staff on the left. Spells: [Snap Freeze](db:spells/spell-snap-freeze) and one weapon spell for the pole.
- **In a fight:** two wide cuts, out. Each hit adds about 45 to the frost bar, and a boss that can freeze needs 63 to 252: two to six hits. When it bursts, the enemy loses a chunk of health, tires faster and takes a little more damage: press on then.
- **Skill:** hold the scythe in both hands and press **LT**. **RB** leaps forward with two swings, **RT** sends frost along the floor. Both cost focus, so keep a quarter of your flasks as Ashen Estus.
- **Positioning and defence:** the scythe is slower than the katanas. Swing after the boss's **last** hit, never between two.
- **Bosses:** in the second expansion the scythe is right for :spoiler[the Dreg Heap demons, Halflight and the Demon Prince], but none of the demons can freeze. :spoiler[Gael] resists magic, yet he freezes sooner than anything else works on him.
- **The backup, a +10 pole:** :spoiler[Darkeater Midir] takes off 75% of magic and can't freeze. Use the pole with **Gold Pine Resin** and cut only at his head. He is this build's worst fight.
- **Last boss:** :spoiler[the Soul of Cinder] hardly freezes. Scythe or pole with magic, both work.
- **Second and third playthrough:** the scythe opens every fight now. Frost comes quickly on :spoiler[Iudex Gundyr, Dragonslayer Armour and Lorian], then on :spoiler[the Abyss Watchers, the Deacons, Oceiros and Champion Gundyr].
- **Pole instead of scythe there:** :spoiler[the Crystal Sage, Oceiros, Aldrich and Lothric] resist magic. Use it plain, with Gold for Oceiros and Charcoal for Aldrich.
- **Can't freeze at all:** :spoiler[Vordt, the Greatwood, Wolnir, the Old Demon King, Yhorm, the Dancer, Friede, the demons and Midir]. The scythe still cuts them.
- **Watch out for:** weight. Scythe, pole and staff weigh 23.5 together.
::::

::::bracket{#katana-frost-scythe-b-10-21 stage=early levels="10–21" after=05-vordt}
- **Attributes:** Strength **11** and Dexterity **16** for the katana, then Vigor **18**.
- **Gear check:** Fire Uchigatana **+1**, or the Estoc. Assassin clothes, load under 70%.
::::

::::bracket{#katana-frost-scythe-b-22-42 stage=early levels="22–42" after=23-wolnir}
- **Attributes:** Vigor **23**, Dexterity **26**, Intelligence **15**, Endurance **13**. Leave Intelligence for the end of the bracket.
- **Gear check:** Uchigatana **+3** by the Road of Sacrifices, **+5** at the top. [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), Nameless Knight Set.
::::

::::bracket{#katana-frost-scythe-b-43-57 stage=mid levels="43–57" after=33-yhorm}
- **Attributes:** Dexterity **34**, Strength **12**, Vigor **26**, Endurance **16**.
- **Gear check:** **Sharp** Uchigatana **+6** and Great Magic Weapon. 12 Titanite Shards, 12 Large Titanite Shards and the first 2 Titanite Chunks saved for the long katana.
::::

::::bracket{#katana-frost-scythe-b-58-72 stage=mid levels="58–72" after=41-castle-1}
- **Attributes:** Dexterity **40**, Intelligence **20**, Endurance **20**.
- **Gear check:** **Sharp Washing Pole +7**, then every chunk from the garden and the castle. Court Sorcerer's Staff, [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain).
::::

::::bracket{#katana-frost-scythe-b-73-87 stage=mid levels="73–87" after=50-spells-1}
- **Attributes:** Intelligence **30**, Faith **11**, Vigor **27**, Endurance **22**.
- **Gear check:** Washing Pole **+10**. 15 **Titanite Scales** and one **Titanite Slab** in your bag, untouched.
::::

::::bracket{#katana-frost-scythe-b-88-107 stage=late levels="88–107" after=69-before-ng}
- **Attributes:** Intelligence **40**, Vitality **16**, Endurance **26**.
- **Gear check:** frost scythe **+5** from about level 90. Slave Knight Set. Leave the pole in your bag until you have Havel's Ring+3.
::::

::::bracket{#katana-frost-scythe-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Vigor **38**, Endurance **30**. Your damage is done. Everything now goes into staying alive.
- **Gear check:** the same weapons. [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) and [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3) on.
::::

::::bracket{#katana-frost-scythe-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **42**, Endurance **36**, Vitality **21**.
- **Gear check:** scythe and pole both carried, still under 70%.
::::

::::bracket{#katana-frost-scythe-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Endurance **40**, Vitality **24**.
- **Gear check:** nothing left to change. [Life Ring+3](db:rings/ring-life-ring-plus-3) if you leave the pole at home.
::::

::::loot{#katana-frost-scythe-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. Two make +1.
- **Equip if found:** the [Uchigatana](step:02-firelink-sword-master).
- **Swap when:** you own it and have 11 Strength. Until then the Estoc is good enough.
- **Keep:** the 2 **Gold Pine Resin**. Put them on the plain Estoc for the first big boss if your katana burns.
::::

::::loot{#katana-frost-scythe-loot-2 from=06-settlement-1 to=13-sage}
- **Look for:** the [Sharp Gem](step:06-settlement-1-bridge) from the shining lizard. It is meant for the Uchigatana.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** nothing. Leave the [Great Scythe](step:07-settlement-2-scythe) in your bag: it needs 14 Strength and all your titanite, for a few hours' use.
- **Keep:** the [4 Human Pine Resin](step:08-settlement-3-roof) for later bosses.
::::

::::loot{#katana-frost-scythe-loot-3 from=14-cathedral-1 to=21-before-catacombs}
- **Look for:** Large Titanite Shards. The katana goes to +4 now.
- **Equip if found:** [Lloyd's Sword Ring](step:14-cathedral-1-balcony), [Life Ring](step:18-farron-1-shop), [Nameless Knight Set](step:18-farron-1-flame3).
- **Buy first:** [Magic Weapon](step:17-shrine-tower-spells) from Orbeck, before the other spells on that list.
- **Swap when:** the Nameless Knight Set is yours. Take the Estoc off if you pass 70%.
- **Keep:** [Great Magic Weapon](step:19-farron-2-lizard).
::::

::::loot{#katana-frost-scythe-loot-4 from=22-catacombs to=29-pontiff}
- **Look for:** the second [Sharp Gem](step:22-catacombs-tome). It is for the long katana, so don't use it now. Save **12 Titanite Shards** and **12 Large Titanite Shards** once the Uchigatana is +6.
- **Equip if found:** [Carthus Milkring](step:22-catacombs-milkring) until your Dexterity is 40.
- **Swap when:** nothing. The **Murakumo** is a slow, heavy sword for another kind of fighter.
- **Leave:** [Carthus Bloodring](db:rings/ring-carthus-bloodring). 30% more damage taken is too much without a shield.
::::

::::loot{#katana-frost-scythe-loot-5 from=30-dungeon-1 to=38-sirris-duel}
- **Look for:** 2 Titanite Chunks in the dungeon. **Don't** put them into the Uchigatana.
- **Equip if found:** [Court Sorcerer's Staff](step:32-capital-staff), [Ring of Favor](step:34-anor-londo-1-beasts), and the [Washing Pole](step:34-anor-londo-1-ashes).
- **Swap when:** the pole is Sharp and +6 or better. The Uchigatana becomes your second sword.
- **Wear with it:** the [Wood Grain Ring](db:rings/ring-wood-grain-ring) from the same shop on long walks. The pole wears out fast.
::::

::::loot{#katana-frost-scythe-loot-6 from=39-garden to=50-spells-1}
- **Look for:** Titanite Chunks and the first Slab for the pole. **Titanite Scales: keep every one.** Fifteen and a Slab wait for the scythe.
- **Equip if found:** [Prisoner's Chain](step:40-untended-trade) in place of Lloyd's Sword Ring.
- **Buy first:** Crystal Magic Weapon, 10,000 souls, when [Orbeck's shelf](step:50-spells-1-orbeck) opens.
- **Swap when:** nothing. The **Chaos Blade** and **Onikiri and Ubadachi** look tempting, but the pole already has your titanite.
::::

::::loot{#katana-frost-scythe-loot-7 from=51-ariandel-1 to=54-friede}
- **Look for:** [Frozen Weapon](step:51-ariandel-1-frozen-weapon) and [Snap Freeze](step:53-gravetender-snap-freeze).
- **Equip if found:** [Slave Knight Set](step:52-ariandel-2-talons).
- **Swap when:** you've made [the trade](step:54-friede-trade). Then the scythe takes the first slot for good.
- **Keep:** the **Titanite Slab** from that last fight.
::::

::::loot{#katana-frost-scythe-loot-8 from=55-dreg-1 to=69-before-ng}
- **Look for:** nothing you must have. Both weapons are finished.
- **Equip if found:** [Ring of Favor+3](step:56-dreg-2-favor), [Havel's Ring+3](step:59-ringed-2-havel), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you own Havel's Ring+3. It replaces the Life Ring and lets you carry the pole as well.
- **Buy before you leave:** 10 **Charcoal Pine Resin** and a few **Gold Pine Resin**. The Handmaid loses her stock when the next journey starts.
::::

::::loot{#katana-frost-scythe-loot-9 from=70-r2-start to=90-r2-kiln}
- **Look for:** nothing you must have. The +1 rings are weaker than your +3 ones.
- **Equip if found:** nothing new.
- **Swap when:** a boss resists magic: take the pole.
- **Leave:** the next soul of the same boss for [her other weapon](step:83-r2-ariandel-trade), a paired whip and scythe that needs 17 Faith.
::::

::::loot{#katana-frost-scythe-loot-10 from=91-r3-start to=100-r3-kiln}
- **Look for:** only the rings the route collects.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life), if you don't carry the pole.
- **Swap when:** nothing. The build is finished.
::::

::::note{#katana-frost-scythe-note-vordt for=05-vordt-boss}
Your blade loses about a third of its damage here and can't make him bleed. His health is low, so the same two cuts and a step back still do it.
::::

::::note{#katana-frost-scythe-note-sharp-gem for=06-settlement-1-bridge}
Keep the **Sharp Gem** from the shining lizard. It goes on the Uchigatana later.
::::

::::note{#katana-frost-scythe-note-settlement-demon for=08-settlement-3-demon}
Your burning blade does little here. Let your partner do the work, or thrust with a plain **Estoc**.
::::

::::note{#katana-frost-scythe-note-greatwood for=09-greatwood-boss}
Your best fight of this stretch: fire suits it. Bring the Fire Uchigatana, no resin.
::::

::::note{#katana-frost-scythe-note-sage for=13-sage-boss}
Fire works, and the Uchigatana makes this one bleed easily. Stay on it whenever it appears.
::::

::::note{#katana-frost-scythe-note-magic-weapon for=17-shrine-tower-spells}
Buy [Magic Weapon](db:spells/spell-magic-weapon) first, before the other spells on the list.
::::

::::note{#katana-frost-scythe-note-great-magic-weapon for=19-farron-2-lizard}
[Great Magic Weapon](db:spells/spell-great-magic-weapon) is for you. Attune it at 15 Intelligence.
::::

::::note{#katana-frost-scythe-note-second-sharp for=22-catacombs-tome}
The second **Sharp Gem** is for the long katana. Don't use it now.
::::

::::note{#katana-frost-scythe-note-wolnir for=23-wolnir-boss}
He resists both cuts and fire, so your katana is weak against his body.

:::plan
Hit only the bracelets.
:::
::::

::::note{#katana-frost-scythe-note-demon-king for=26-lake-2-boss}
Use the **Sharp** Uchigatana with your weapon spell. Still on fire? Take another weapon.
::::

::::note{#katana-frost-scythe-note-pontiff for=29-pontiff-boss}
Magic on the edge works here. Cast it on the Uchigatana just before the fog door.
::::

::::note{#katana-frost-scythe-note-chunks for=30-dungeon-1-chests}
Save every **Titanite Chunk** you find in the dungeon for the long katana. None go into the Uchigatana.
::::

::::note{#katana-frost-scythe-note-yhorm for=33-yhorm-boss}
Your own weapon doesn't matter here. Use the sword by his throne.
::::

::::note{#katana-frost-scythe-note-aldrich for=36-aldrich-boss}
He resists magic. Leave the weapon spell and put **Charcoal Pine Resin** on the blade.
::::

::::note{#katana-frost-scythe-note-dancer for=37-dancer-boss}
No weapon spell here. Use **Human Pine Resin**.
::::

::::note{#katana-frost-scythe-note-garden for=39-garden-boss}
No weapon spell here. Use **Gold Pine Resin**. The Handmaid has only three until you bring her the **Xanthous Ashes**.
::::

::::note{#katana-frost-scythe-note-champion for=40-untended-boss}
Magic on the edge works here.
::::

::::note{#katana-frost-scythe-note-armour for=42-castle-2-boss}
No weapon spell here. Use **Charcoal Pine Resin**.
::::

::::note{#katana-frost-scythe-note-princes for=45-princes-boss}
Use the weapon spell for the elder brother. The younger halves magic but is soft to a plain blade.
::::

::::note{#katana-frost-scythe-note-nameless for=47-peak-2-boss}
No weapon spell here. **Gold Pine Resin** for the first half, **Human Pine Resin** for the second.
::::

::::note{#katana-frost-scythe-note-orbeck for=50-spells-1-orbeck}
Buy [Crystal Magic Weapon](db:spells/spell-crystal-magic-weapon) first, for 10,000 souls. It needs 30 Intelligence.
::::

::::note{#katana-frost-scythe-note-friede for=54-friede-boss}
She resists magic and can't be frozen, but she bleeds. Use the Washing Pole plain or with **Gold Pine Resin**. Keep the **Titanite Slab** from this fight for the scythe.
::::

::::note{#katana-frost-scythe-note-demon-prince for=57-demon-prince-boss}
The scythe is right here, but demons can't freeze. Don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-midir for=60-midir-boss}
This build's worst fight: he shrugs off three quarters of magic and can't freeze. Leave the scythe and bring the **+10 Washing Pole** with **Gold Pine Resin**.

:::plan
Cut only at his head.
:::
::::

::::note{#katana-frost-scythe-note-halflight for=61-halflight-boss}
The scythe is right here.
::::

::::note{#katana-frost-scythe-note-gael for=62-gael-boss}
Use the scythe. He resists magic, yet frost builds faster than anything else you have.
::::

::::note{#katana-frost-scythe-note-cinder for=68-kiln-boss}
He hardly freezes. Scythe, or the pole with your weapon spell: both work.
::::

::::note{#katana-frost-scythe-note-r2-start for=70-r2-start-boss}
The scythe opens this fight: frost comes quickly on him.
::::

::::note{#katana-frost-scythe-note-r2-gate for=71-r2-high-wall-boss}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-village for=72-r2-settlement-boss}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-caster for=73-r2-road-boss}
Take the **Washing Pole** instead of the scythe and use it plain. Magic does little here.
::::

::::note{#katana-frost-scythe-note-r2-crowd for=74-r2-cathedral-boss}
The scythe opens this fight: frost comes quickly here.
::::

::::note{#katana-frost-scythe-note-r2-keep for=75-r2-farron-boss}
The scythe opens this fight: frost comes quickly here.
::::

::::note{#katana-frost-scythe-note-r2-goblet for=77-r2-catacombs-boss}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-old-king for=77-r2-catacombs-king}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-lord for=80-r2-anor-londo-boss}
Take the **Washing Pole** instead of the scythe, with **Charcoal Pine Resin**. He resists magic.
::::

::::note{#katana-frost-scythe-note-r2-garden-king for=81-r2-castle-king}
Frost comes quickly on him, but he resists magic. Start with the scythe, or take the **Washing Pole** with **Gold Pine Resin**.
::::

::::note{#katana-frost-scythe-note-r2-champion for=81-r2-castle-champion}
The scythe opens this fight: frost comes quickly on him.
::::

::::note{#katana-frost-scythe-note-r2-armour for=81-r2-castle-armour}
The scythe opens this fight: frost comes quickly on him.
::::

::::note{#katana-frost-scythe-note-r2-dancer for=81-r2-castle-dancer}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-princes for=82-r2-archives-boss}
Scythe for the elder brother: frost comes quickly on him. The younger resists magic, so cut him with the plain **Washing Pole**.
::::

::::note{#katana-frost-scythe-note-r2-sister for=83-r2-ariandel-boss}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-demons for=84-r2-dreg-boss}
No frost here. The scythe still cuts, so don't wait for the burst.
::::

::::note{#katana-frost-scythe-note-r2-dragon for=85-r2-ringed-dragon}
Leave the scythe. Bring the **+10 Washing Pole** with **Gold Pine Resin**, as last time.
::::

:::step{#katana-frost-scythe-sharpen kind=prep priority=recommended est=5m after=23-wolnir-hand-in at="Andre and a bonfire" learn="hb:06-infusions#buffs-and-resins,hb:07-magic#slots-and-focus" grants="A katana that takes spells and resins" ifSkipped="Your katana keeps burning and can't carry magic. The boss of the Demon Ruins barely feels fire"}
### Turn the katana from fire to sharp
1. Bring the **Uchigatana** to **+5**.
2. Ask **Andre** to infuse it with **one** Sharp Gem. Keep the second for the long katana.
3. The number falls from about **272 to 240**. The spell gives more than that back.
4. At a bonfire, choose **Attune Spell**: [Great Magic Weapon](db:spells/spell-great-magic-weapon) with 15 Intelligence, or [Magic Weapon](db:spells/spell-magic-weapon) with 10.
5. Put your **Sorcerer's Staff** in the left hand. Ask Andre for one or two **Ashen Estus** flasks.
6. Try it: **LB** to cast, then **tap Y**.

Using the **Estoc** instead? The same gem and spells work on it.

Done when: your sword is Sharp and glows blue. No gem? Keep it on fire and leave the Demon Ruins for later.
:::

:::step{#katana-frost-scythe-pole kind=prep priority=required est=6m after=34-anor-londo-1-ashes at="Andre, Firelink Shrine" learn="hb:05-upgrades#materials,hb:03-stats#equipment-load" grants="Your weapon until the scythe"}
### Make the long katana ready
You need **12 Strength** and **20 Dexterity**.

1. Bring the **Washing Pole** to **+3** with 12 Titanite Shards. The Handmaid sells missing ones for 800.
2. Bring it to **+6** with 12 Large Titanite Shards. She sells those for 4,000 now, so buy only a few.
3. Put the **2 Titanite Chunks** from the dungeon into **+7**.
4. Infuse it with your second **Sharp Gem**.
5. Swap it with the Uchigatana and look at your load. Over 70%? Leave the Uchigatana in your bag.
6. **Tap Y** and try its reach on weak enemies.

Your next Titanite Chunks and the first Slab all go into this sword.

Done when: you swing a Sharp **Washing Pole +7** in both hands. Short of titanite or a gem? Keep the Uchigatana as your main sword, give it the chunks instead, and skip the pole.
:::

:::step{#katana-frost-scythe-scythe kind=prep priority=required est=6m after=54-friede-trade at="Andre and a bonfire" learn="hb:05-upgrades#materials,hb:03-stats#equipment-load" grants="Your weapon for the rest of the game"}
### Take up the frost scythe
You need **12 Strength, 16 Dexterity, 12 Intelligence and 11 Faith**.

1. Bring the scythe to **+5** with **15 Titanite Scales** and **1 Titanite Slab**. The Handmaid sells scales for 20,000.
2. Too few scales? At **+3** it already beats your katana's number. That takes seven.
3. Put the **Washing Pole** in your bag for now. The scythe weighs **13**, so check that you are under **70%**.
4. Attune [Snap Freeze](db:spells/spell-snap-freeze) and one weapon spell for the pole.
5. Ask Andre to turn about a quarter of your flasks into **Ashen Estus**.
6. Try it on the way: two wide cuts with **RB**, then **LT** and **RT** for frost along the floor.

Don't like it? The Washing Pole at +10 with Crystal Magic Weapon carries you to the end as well.

Done when: you hold the scythe in both hands at **+3** or better, or you've decided to stay with the katana.
:::
