---
id: abyssal-hexblade
title: "Abyssal hexblade"
summary: "A dark blade in the right hand, curses and dark bolts from the left. Every ring, badge and spell feeds the same damage, and a magic sword waits for enemies that shrug off darkness. Strong in most of the game, slow against a handful of late bosses that resist both. Worked out from the mod's own numbers, not yet played."
sources:
  - { title: "Hexer build video for version 1.6.3. The idea of a dark blade with hexes; stats and stages here are ours", url: "https://www.youtube.com/watch?v=slSChqvyVHQ" }
  - { title: "The Convergence Mod Wiki: Warlock. Starting class, written before 2.2.1", url: "https://the-convergence-mod.wikidot.com/warlock" }
online: "Level 43 with the Dark Sword. Full plan at level 105 with both greatswords"
stages:
  - { id: early, title: "Threaded blade", from: "level 13" }
  - { id: dark, title: "Dark Sword", from: "goal:abyssal-hexblade-goal-dark-sword" }
  - { id: morion, title: "Morion Greatsword", from: "goal:abyssal-hexblade-goal-morion" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: abyssal-hexblade-goal-deep-soul
    kind: item
    target: "[Deep Soul](db:spells/spell-deep-soul) and [Saint's Ring](db:rings/ring-saints-ring)"
    by: "09-shrine-1"
    unlocks: "A real dark bolt, and room to keep it beside your curse"
    steps: []
  - id: abyssal-hexblade-goal-magic-sword
    kind: item
    target: "An **Essence Broadsword**, +5 if your shards allow"
    by: "21-farron-2"
    unlocks: "An answer to enemies that resist darkness"
    steps: [abyssal-hexblade-magic-sword]
  - id: abyssal-hexblade-goal-dark-sword
    kind: item
    target: "**Dark Sword** +3, with 16 Strength and 15 Dexterity"
    by: "24-shrine-2"
    unlocks: "About an eighth more attack than your last sword"
    steps: []
  - id: abyssal-hexblade-goal-dark-edge
    kind: item
    target: "[Dark Edge](db:spells/spell-dark-edge) and 28 Intelligence"
    by: "32-irithyll-4"
    unlocks: "Your best close spell, and a cheap one"
    steps: []
  - id: abyssal-hexblade-goal-morion
    kind: item
    target: "[Morion Greatsword](db:weapons/weapon-morion-greatsword) at +4, with 18 Faith"
    by: "47-archdragon-2"
    unlocks: "The hardest-hitting dark sword these stats can hold"
    steps: []
  - id: abyssal-hexblade-goal-moonblade
    kind: other
    target: "40 Intelligence and [Darkmoon Blade](db:spells/spell-darkmoon-blade)"
    by: "65-shrine-5"
    unlocks: "A strong light on your magic sword for the worst bosses"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Threaded Hexed Sword**, then the **Irithyll Straight Sword** at +2 (12 Strength, 14 Dexterity)", via: "step:06-settlement-1-outrider", fallback: "The Threaded Hexed Sword you start with. It does the job until the swamp" }
      - { stage: dark, item: "**Dark Sword** +3 (16 Strength, 15 Dexterity)", via: "step:21-farron-2-dark-sword", fallback: "Your sword from before, at +3" }
      - { stage: morion, item: "[Morion Greatsword](db:weapons/weapon-morion-greatsword) +4, later +10 (15 Strength, 18 Intelligence, 18 Faith)", via: "step:45-untended-roof", fallback: "[White Mist](db:weapons/weapon-white-mist) from the Painted World, or the Dark Sword at +5. All three take the same stones" }
      - { stage: late, item: "Morion Greatsword +10", via: "step:45-untended-roof", fallback: "White Mist +10" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "Plain **Broadsword** +3, kept ready for its magic gem", via: "step:03-high-wall-1-house", fallback: "Empty. A light load helps you more" }
      - { stage: dark, item: "**Essence Broadsword** +5, and from Irithyll on the [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword)", via: "step:32-irithyll-4-moonlight", fallback: "The Essence Broadsword, as high as your shards take it" }
      - { stage: morion, item: "Moonlight Greatsword, upgraded after your main sword", via: "step:32-irithyll-4-moonlight", fallback: "Essence Broadsword +9" }
      - { stage: late, item: "Moonlight Greatsword +10", via: "step:32-irithyll-4-moonlight", fallback: "The same at +5" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Heretic's Staff** +1, then +2", via: "You start with it", fallback: "None needed" }
      - { stage: dark, item: "[Sceptre of Shadows](db:weapons/weapon-sceptre-of-shadows), up to +4", via: "step:23-watchers-sceptre", fallback: "Heretic's Staff +2" }
      - { stage: morion, item: "Sceptre of Shadows +5 and higher. Heretic's Staff in the second place for its skill, if the bonus stays when you swap back. Test that once", via: "step:65-shrine-5-tool", fallback: "The sceptre at +4" }
      - { stage: late, item: "Sceptre of Shadows +10", via: "step:59-dreg-2-pool", fallback: "The same at +5" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The Warlock clothes you start in", via: "You wear them", fallback: "Any light pieces that keep you under 70% weight" }
      - { stage: morion, item: "The heaviest pieces that still keep you under 70% with both swords", via: "What you own by then", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Deep Ring](db:rings/ring-deep-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Saint's Ring](db:rings/ring-saints-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-blind-room", fallback: "The rings you have. None of them is a must" }
      - { stage: dark, item: "[Shell of Graz'zt](db:rings/ring-shell-of-grazzt), [Ring of Manus](db:rings/ring-ring-of-manus), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Saint's Ring](db:rings/ring-saints-ring)", via: "step:30-irithyll-2-manus-ring", fallback: "[Nether Ring](db:rings/ring-nether-ring) until you have the Ring of Manus" }
      - { stage: morion, item: "[Shell of Graz'zt](db:rings/ring-shell-of-grazzt), [Ring of Manus](db:rings/ring-ring-of-manus), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Life Ring](db:rings/ring-life-ring)", via: "step:62-midir-chloranthy", fallback: "[Saint's Ring](db:rings/ring-saints-ring) in place of the Life Ring when you want a fourth spell, [Ring of Favor](db:rings/ring-ring-of-favor) for any other missing one" }
      - { stage: late, item: "The same, with [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:72-r2-start-ring", fallback: "The plain Life Ring" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "[Children of Velka](db:rings/ring-children-of-velka): faster casting, and enemies drop the stones for your staff", via: "step:02-firelink-badges", fallback: "None needed. It costs nothing" }
      - { stage: dark, item: "Children of Velka until your sceptre is at +4, then [Aldrich Faithful](db:rings/ring-aldrich-faithful) for 5% more dark", via: "step:17-cathedral-1-light", fallback: "Children of Velka" }
---

::::play{#abyssal-hexblade-play}
- **The idea:** curse the enemy, cut it with a dark blade, and finish with a dark bolt while it backs off. Your sword and your spells grow from the same stat, Intelligence.
- **Start:** choose the class **Warlock** and the gift **Alchemy Reagents**. You begin with the **Threaded Hexed Sword**, the **Heretic's Staff**, the [Deep Ring](db:rings/ring-deep-ring), [Dreg Dart](db:spells/spell-dreg-dart) and [Dark Affliction](db:spells/spell-dark-affliction).
- **Hotbar:** dark sword in the right hand, staff in the left. **LB** casts. The up button on the D-pad changes the spell, the right button changes the sword.
- **In a fight:** curse first, then two cuts, then step back or cast. Never cast into a swing.
- **The staff's skill:** hold the sword in one hand and press **LT**. The Heretic's Staff then gives 15% more dark spell damage for 60 seconds. Use it before a fog door.
- **Positioning and defence:** you carry no shield. Roll through the swing and come out at the enemy's side.
- **Flasks:** FP comes back by itself, so one Ashen Estus is enough at first. Take a second if you run dry in boss fights.
- **Two swords:** some enemies shrug off darkness. Most of them take magic well, so you carry a magic sword from the swamp on.
- **Load:** stay under **70%**. You have little Vitality, so take off armour before you leave a sword behind.
- **Your stones:** your dark swords eat Twinkling Titanite, which is rare. Ordinary titanite is free for the magic Broadsword.
- **Is it strong?** On paper, yes, until the last expansion. Some bosses there resist both of your elements, and those fights are long.
::::

::::play{#abyssal-hexblade-play-early stage=early}
- **Hotbar:** Dark Affliction and Dreg Dart. [Deep Soul](db:spells/spell-deep-soul) replaces Dreg Dart after the [first shopping visit](step:09-shrine-1-sorcery). With Saint's Ring, add [Black Flame Arc](db:spells/spell-black-flame-arc).
- **In a fight:** [Dark Affliction](db:spells/spell-dark-affliction) hurts for 10 seconds on its own. Cast it, then play safe or cut. Against one strong enemy that is FP well spent.
- **Black Flame Arc:** cast it just before a fog door. It adds 80 dark damage to your sword for 60 seconds, but costs 500 FP, more than half your bar. Test it once on a weak enemy: nobody has confirmed it on a sword that is dark already.
- **Bosses:** most of them take full dark damage here. :spoiler[Vordt] and :spoiler[Archdruid Caimar] are even weak to it. Only :spoiler[the Deacons] take off a fifth.
- **Positioning and defence:** your health is thin until level 33. One hit, one roll away. Don't trade blows.
- **Watch out for:** knights with good shields. Walk round them, or send a bolt from behind.
- **The weak stretch:** the swamp's last guardian and the first Lord. Both resist dark. Make the [magic sword](step:abyssal-hexblade-magic-sword) before them.
::::

::::play{#abyssal-hexblade-play-dark stage=dark}
- **Hotbar:** Dark Affliction, [Great Deep Soul](db:spells/spell-great-deep-soul) and, from 28 Intelligence, [Dark Edge](db:spells/spell-dark-edge).
- **In a fight:** curse, two cuts with the **Dark Sword**, then **Dark Edge** while the enemy reels. It costs only 130 FP and hits much harder than Deep Soul. You must stand close. Great Deep Soul is for everything you can't reach.
- **The new staff:** the [Sceptre of Shadows](db:weapons/weapon-sceptre-of-shadows) makes spells 15% cheaper for 60 seconds with **LT**. At the same level it also hits harder than the Heretic's Staff.
- **Bosses:** the :spoiler[Dancer] and the :spoiler[Beheaded Knight] are weak to dark, and :spoiler[Yhorm] too.
- **Bosses, magic sword:** :spoiler[the Royal Darkwraith, the Abyss Watchers, the Old Demon King, the wyvern on the steps, the Consumed King, and Lilianne with the Vessel].
- **A wall for both:** :spoiler[Aldrich] takes off 40% of dark and of magic. Use the Dark Sword with a fire resin, and be patient.
- **Positioning and defence:** [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) adds 15% dark, but you take 10% more damage. Wear it only in fights you know.
- **Watch out for:** [Shadow Form](db:spells/spell-shadow-form) raises your defences by 20% for 30 seconds. Put it in a slot for bosses that kill you in two hits.
::::

::::play{#abyssal-hexblade-play-morion stage=morion}
- **Hotbar:** Dark Edge, Great Deep Soul and [Curse of the Abyss](db:spells/spell-curse-of-the-abyss). From 37 Intelligence, try [Umbral Edge](db:spells/spell-umbral-edge) in Dark Edge's place: a hit half as strong again, with a burst, for more than twice the FP.
- **In a fight:** Curse of the Abyss lowers the enemy's dark resistance for 20 seconds. Cast it first, then cut twice, then Dark Edge. Cast it again when it runs out.
- **The big sword:** the [Morion Greatsword](db:weapons/weapon-morion-greatsword) also makes enemies bleed. One or two swings per opening, never three.
- **Bosses:** :spoiler[the King of the Storm, Lothric, Pontiff Sulyvahn, Friede, the Demon Prince] and the :spoiler[Soul of Cinder] take full dark damage or more.
- **Bosses, magic sword:** the :spoiler[Dragonslayer Armour], the :spoiler[Master of the Depths], the :spoiler[dragon at the church] and :spoiler[Darkeater Midir]. Hit :spoiler[Midir] on the head only: it takes double damage.
- **The slow ones:** :spoiler[Euclus] and :spoiler[Gael] take off a third of both. Use the sword with the higher attack, keep the curse on them, and save half your flasks.
- **Positioning and defence:** you have real health now. Still no shield: roll late, and past the weapon.
- **Magic sword with a light:** from 40 Intelligence, [Darkmoon Blade](db:spells/spell-darkmoon-blade) adds 160 magic damage for 60 seconds. Put it on the Moonlight Greatsword, and test that once too.
::::

::::play{#abyssal-hexblade-play-late stage=late}
- **Hotbar:** Curse of the Abyss, Dark Edge, [Dreg Bolt](db:spells/spell-dreg-bolt) and Darkmoon Blade. That fills your four slots. Want [Shadow Form](db:spells/spell-shadow-form) for a hard boss? Swap Dreg Bolt out.
- **In a fight:** nothing changes. Enemies have more health, so the curse and your stamina matter more than single big hits.
- **Bosses:** dark for :spoiler[Vordt, Wolnir, the fire giant at the lake, the Dancer, the Beheaded Knight, Pontiff Sulyvahn] and the :spoiler[Soul of Cinder].
- **Bosses, magic sword:** the :spoiler[Royal Darkwraith] and the :spoiler[Abyss Watchers].
- **Positioning and defence:** wear the plain [Ring of Steel Protection](db:rings/ring-ring-of-steel-protection) in place of the Ring of Manus if single hits kill you. It takes a quarter off physical damage. The **+1** ring takes off only an eighth.
- **Later playthroughs:** swords, staffs, spells and rings all come with you. Andre's coals don't, so infuse the Broadsword before you leave the first playthrough.
- **What still grows:** every point of Intelligence adds sword damage. There is no cap. Health first, then Intelligence.
::::

::::bracket{#abyssal-hexblade-b-13-18 stage=early levels="13–18" after=05-vordt-boss}
- **Attributes:** Vigor **14**. Nothing else yet.
- **Spells:** Dark Affliction and Dreg Dart.
- **Gear check:** Threaded Hexed Sword +0, Heretic's Staff, Deep Ring. Save every Twinkling Titanite.
- **At 18:** 14 Vigor, 15 Attunement, 10 Endurance, 8 Vitality, 10 Strength, 11 Dexterity, 17 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-19-24 stage=early levels="19–24" after=09-shrine-1-level}
- **Attributes:** Strength **12** and Dexterity **14** for the Irithyll Straight Sword, then Vigor **15**. Dying a lot? Vigor first.
- **Spells:** Dark Affliction and Deep Soul. With Saint's Ring, Black Flame Arc.
- **Gear check:** Irithyll Straight Sword at **+2**, Heretic's Staff at **+1**, Ring of Favor.
- **At 24:** 15 Vigor, 15 Attunement, 10 Endurance, 8 Vitality, 12 Strength, 14 Dexterity, 17 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-25-33 stage=early levels="25–33" after=15-wolnir-spend}
- **Attributes:** Vigor **20**, then Intelligence **21**.
- **Spells:** Dark Affliction, Deep Soul, Black Flame Arc.
- **Gear check:** Heretic's Staff at **+2**, plain Broadsword at **+3**, Chloranthy Ring, Nether Ring.
- **At 33:** 20 Vigor, 15 Attunement, 10 Endurance, 8 Vitality, 12 Strength, 14 Dexterity, 21 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-34-43 stage=early levels="34–43" after=24-shrine-2-level}
- **Attributes:** Strength **16** and Dexterity **15** for the Dark Sword, then Intelligence **26**.
- **Spells:** Dark Affliction, Great Deep Soul, Black Flame Arc.
- **Gear check:** Dark Sword at **+3**, Essence Broadsword at **+5**, [Shell of Graz'zt](db:rings/ring-shell-of-grazzt).
- **At 43:** 20 Vigor, 15 Attunement, 10 Endurance, 8 Vitality, 16 Strength, 15 Dexterity, 26 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-44-50 stage=dark levels="44–50" after=32-irithyll-4-handin}
- **Attributes:** Intelligence **28** for Dark Edge, then Vigor **23**, Attunement **16**, Endurance **11**.
- **Spells:** Dark Affliction, Great Deep Soul, Dark Edge.
- **Gear check:** Sceptre of Shadows level with your old staff, Ring of Manus, Moonlight Greatsword.
- **At 50:** 23 Vigor, 16 Attunement, 11 Endurance, 8 Vitality, 16 Strength, 15 Dexterity, 28 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-51-57 stage=dark levels="51–57" after=43-castle-1-greirat}
- **Attributes:** Faith **18** for the next sword and the strong curse, Attunement **18** for a slot, Vigor **24**.
- **Spells:** Dark Edge, Great Deep Soul, Curse of the Abyss, Dark Affliction.
- **Gear check:** Sceptre of Shadows at **+4**. At least nine Twinkling Titanite saved.
- **At 57:** 24 Vigor, 18 Attunement, 11 Endurance, 8 Vitality, 16 Strength, 15 Dexterity, 28 Intelligence, 18 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-58-65 stage=dark levels="58–65" after=45-untended-roof}
- **Attributes:** Vigor **27**, Endurance **14**, Intelligence **30**.
- **Spells:** As before.
- **Gear check:** Morion Greatsword at **+3**.
- **At 65:** 27 Vigor, 18 Attunement, 14 Endurance, 8 Vitality, 16 Strength, 15 Dexterity, 30 Intelligence, 18 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-66-78 stage=morion levels="66–78" after=53-pontiff-ready}
- **Attributes:** Vigor **30**, Endurance **17**, Vitality **10** if your weight asks for it, Intelligence **35**.
- **Spells:** Dark Edge, Great Deep Soul, Curse of the Abyss, Dark Affliction.
- **Gear check:** Morion Greatsword at **+5** or higher, Sceptre of Shadows at **+4**, Saint's Ring for the fourth spell.
- **At 78:** 30 Vigor, 18 Attunement, 17 Endurance, 10 Vitality, 16 Strength, 15 Dexterity, 35 Intelligence, 18 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-79-92 stage=morion levels="79–92" after=65-shrine-5-plan}
- **Attributes:** Intelligence **40**, Vigor **36**, Endurance **20**.
- **Spells:** Dark Edge, Dreg Bolt, Curse of the Abyss. Darkmoon Blade in Dreg Bolt's place when you fight with the magic sword.
- **Gear check:** Morion Greatsword at **+8**, Moonlight Greatsword at **+3** or higher, Chloranthy Ring+3.
- **At 92:** 36 Vigor, 18 Attunement, 20 Endurance, 10 Vitality, 16 Strength, 15 Dexterity, 40 Intelligence, 18 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-93-105 stage=morion levels="93–105" after=70-rekindled-ready}
- **Attributes:** Vigor **40**, Endurance **25**, Vitality **12**, Faith **20**.
- **Spells:** Dark Edge, Dreg Bolt, Curse of the Abyss. Darkmoon Blade takes Dreg Bolt's place for the magic sword. Saint's Ring holds all four.
- **Gear check:** Morion Greatsword at **+10**, Sceptre of Shadows as high as your Remains allow.
- **At 105:** 40 Vigor, 18 Attunement, 25 Endurance, 12 Vitality, 16 Strength, 15 Dexterity, 40 Intelligence, 20 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-106-115 stage=late levels="106–115" after=86-r2-kiln-ready}
- **Attributes:** Attunement **24** for a slot, Endurance **28**, Vitality **13**.
- **Spells:** Dark Edge, Dreg Bolt, Curse of the Abyss and Darkmoon Blade, now without Saint's Ring.
- **Gear check:** Moonlight Greatsword at **+10**, Life Ring+1.
- **At 115:** 40 Vigor, 24 Attunement, 28 Endurance, 13 Vitality, 16 Strength, 15 Dexterity, 40 Intelligence, 20 Faith, 8 Luck.
::::

::::bracket{#abyssal-hexblade-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Endurance **32**, Vitality **15**. Want damage instead? Put all six into Intelligence.
- **Spells:** As before.
- **Gear check:** Everything from the last checkpoint. Nothing new to find.
- **At 121:** 40 Vigor, 24 Attunement, 32 Endurance, 15 Vitality, 16 Strength, 15 Dexterity, 40 Intelligence, 20 Faith, 8 Luck.
::::

::::loot{#abyssal-hexblade-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite and Murky Sediment. Both feed your gear for good.
- **Equip if found:** the plain [Broadsword](step:03-high-wall-1-house), in the second place. You have the stats for it.
- **Swap when:** nothing beats your starting sword here. Keep it in your hand.
- **Keep:** all Twinkling Titanite. It goes into the next sword.
::::

::::loot{#abyssal-hexblade-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** the [two dark books](step:08-settlement-3-tomes), worth a real bolt at Karla's.
- **Equip if found:** [Irithyll Straight Sword](step:06-settlement-1-outrider), [Ring of Favor](step:06-settlement-1-blind-room), [Saint's Ring](step:09-shrine-1-ring).
- **Swap when:** you have 12 Strength and 14 Dexterity. The Irithyll sword at **+2** takes the Threaded Hexed Sword's place.
- **Leave:** heavy hammers and axes. Take them for the list, then forget them.
::::

::::loot{#abyssal-hexblade-loot-3 from=10-road to=16-caimar}
- **Look for:** Twinkling Titanite. You need nine for the sword in the swamp, so stop spending it.
- **Equip if found:** [Chloranthy Ring](step:11-woods-flooded), [Nether Ring](step:15-wolnir-nether).
- **Swap when:** you own the Nether Ring. It gives twice what the Deep Ring gives and takes its place.
- **Keep:** the **Soul of a Greater Foe** from the [named swordsman](step:14-catacombs-swordsman). It buys your best ring.
::::

::::loot{#abyssal-hexblade-loot-4 from=17-cathedral-1 to=20-farron-1}
- **Look for:** Large Titanite Shards, for the Broadsword. Nothing else of yours uses them.
- **Equip if found:** the badge [Aldrich Faithful](step:17-cathedral-1-light), but only once your staff has all the sediment it needs.
- **Swap when:** a fight is short and you start it with full health: then [Lloyd's Sword Ring](step:17-cathedral-1-ring) can beat the Chloranthy Ring.
- **Keep:** a second Threaded Hexed Sword and a second Deep Ring. They are only for the lists.
::::

::::loot{#abyssal-hexblade-loot-5 from=21-farron-2 to=25-patches}
- **Look for:** 16 Strength and 15 Dexterity by the time you reach the deep swamp.
- **Equip if found:** [Dark Sword](step:21-farron-2-dark-sword), [Sceptre of Shadows](step:23-watchers-sceptre).
- **Swap when:** the Dark Sword is at **+1**. From there it hits harder than the Irithyll sword at +2.
- **Keep:** every covenant token. You need Dregs, Proofs and Tears later.
- **Leave:** the [Royal Dark Sword](step:21-farron-2-trade). It hits harder, but it weighs more than twice as much and wants 20 Faith.
::::

::::loot{#abyssal-hexblade-loot-6 from=26-lake-1 to=32-irithyll-4}
- **Look for:** ten **Proofs of a Concord Kept** for the moonlight sword. About seven lie on your way, and its step tells you where the rest come from.
- **Equip if found:** [Ring of Manus](step:30-irithyll-2-manus-ring), [Moonlight Greatsword](step:32-irithyll-4-moonlight).
- **Swap when:** the Moonlight Greatsword is yours and you have 26 Intelligence. It beats the Essence Broadsword before you put a single stone into it.
- **Keep:** the eight **Frozen Tears** in Irithyll. They pay for the katana in the Painted World.
- **Leave:** the [Darkmoon Ring](step:30-irithyll-2-darkmoon-ring) until you have the sword. Both cost Proofs.
::::

::::loot{#abyssal-hexblade-loot-7 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** ten **Human Dregs** for Umbral Edge, and sediment for the sceptre.
- **Equip if found:** [Dark Clutch Ring](step:33-dungeon-1-two-chests) for fights you know well. [Shell of Graz'zt](step:40-shrine-3-shells) if you still don't have it.
- **Swap when:** the sceptre is one level below the Heretic's Staff. It's the better tool from there.
- **Keep:** every **Titanite Slab**. The first belongs to your last sword.
::::

::::loot{#abyssal-hexblade-loot-8 from=41-dancer to=47-archdragon-2}
- **Look for:** Twinkling Titanite in the castle. About eleven lie there, and every one is for the sword on the dark roof.
- **Equip if found:** [Morion Greatsword](step:45-untended-roof), with 18 Faith. [Ring of Steel Protection](step:46-archdragon-1-steel) for bosses that kill you in two hits.
- **Swap when:** the Morion Greatsword is in your hand with 15 Strength and 18 Faith. Without any upgrade it already beats the Dark Sword +3.
- **Keep:** the [Champion's Remains](step:45-untended-roof) for its last level.
- **Leave:** the [Moonlight Straight Sword](step:43-castle-1-straight). It wants 16 Dexterity and your greatsword hits harder.
::::

::::loot{#abyssal-hexblade-loot-9 from=48-archives-1 to=57-friede}
- **Look for:** Metallic Titanite for levels +6 and up.
- **Equip if found:** [White Mist](step:54-ariandel-1-white-mist), only if you don't have the Morion Greatsword.
- **Swap when:** you own the [Dissenters' badge](step:54-ariandel-1-badge) and your staff is fed. It gives the same 5% dark as Aldrich Faithful, so wear the one whose tokens you need.
- **Keep:** your **Remains**. Every big one pays for a stone your sword or sceptre needs.
::::

::::loot{#abyssal-hexblade-loot-10 from=58-dreg-1 to=65-shrine-5}
- **Look for:** Twinkling Titanite, now for the Moonlight Greatsword.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy), [Life Ring](step:65-shrine-5-handmaid).
- **Swap when:** Karla sells you Dreg Bolt. It takes Great Deep Soul's place for everything out of reach.
- **Keep:** the [Ebony Titanite Slab](step:59-dreg-2-pool). It saves you 40,000 souls and a Champion's Remains.
- **Leave:** the [Frayed Blade](step:60-ringed-1-frayed-blade) for the list. It needs far more Dexterity than you have.
::::

::::loot{#abyssal-hexblade-loot-11 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains from the rematches. They finish both swords and the sceptre.
- **Equip if found:** nothing new. The [Abyssal Flame](step:66-statues-1-darkwraith) is a tool for frost, not for your hexes.
- **Swap when:** you go back to small enemies for tokens: wear the badge whose token you want, not the one for damage.
- **Keep:** unused Twinkling and Metallic Titanite. Upgrade stones come with you.
::::

::::loot{#abyssal-hexblade-loot-12 from=72-r2-start to=86-r2-kiln}
- **Look for:** Human Dregs on your way. Two more dark spells cost 30.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you own [Nightfall](step:84-r2-farm-2-dregs). Try it in Dreg Bolt's slot against big, slow targets.
- **Keep:** the Shell of Graz'zt on your finger. None of this run's new shells helps dark damage.
- **Leave:** the [Ring of Steel Protection+1](step:81-r2-castle-ring). The plain one protects twice as well.
::::

::::loot{#abyssal-hexblade-loot-13 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. Your gear is complete.
- **Equip if found:** nothing new. [Lion's Fury](step:88-r3-lords-1-fury) is for the list.
- **Swap when:** a boss resists dark: Moonlight Greatsword out, Darkmoon Blade on.
- **Use up:** every ember, resin and elixir you've saved.
::::

:::step{#abyssal-hexblade-magic-sword kind=prep priority=recommended est=8m after=21-farron-2-ashes before=21-farron-2-knight grants="A magic sword for everything that resists dark" ifSkipped="You fight the next guardian and the first Lord with a dark sword that loses a third to a half of its damage"}
### Turn the Broadsword into a magic sword
The next guardian takes off a third of all dark damage, and the Lord after him half. Magic does far better on both, and your plain **Broadsword** can carry it.

1. Travel from **Depths of the Swamp** to **Firelink Shrine**.
2. Give the **Dreamchaser's Ashes** to the **Shrine Handmaid**. She now sells gems.
3. Buy the **Sage's Coal** (1,000 souls), unless Andre has it already, and an **Essence Gem** (2,500 souls). Give the coal to **Andre**.
4. Ask **Andre** to infuse the **Broadsword** with the Essence Gem.
5. Reinforce it with your **Titanite Shards** and **Large Titanite Shards**. Nothing else of yours needs them, so go as far as they last. Aim for **+5**.
6. Put it in the second right-hand place and travel back to **Depths of the Swamp**.

A later shopping step asks for the same ashes. Just tick that line.

Done when: an **Essence Broadsword** sits beside your dark sword.
:::

::::note{#abyssal-hexblade-note-00-setup-controls for=00-setup-controls}
You will fight with sword and staff together, so find **LB** (cast) and **LT** (the staff's skill) here.
::::

::::note{#abyssal-hexblade-note-01-cemetery-character for=01-cemetery-character}
Choose the **Warlock**, and **Alchemy Reagents** as your gift. You start with a dark sword, a staff, a ring for dark damage and two dark spells.
::::

::::note{#abyssal-hexblade-note-01-cemetery-boss for=01-cemetery-boss}
Your dark sword and [Dreg Dart](db:spells/spell-dreg-dart) both do full damage.

:::plan
Cast Dark Affliction as the fight begins. It hurts him for 10 seconds while you only dodge. Stay close at his side and cut after the big slam with both paws.
:::
::::

::::note{#abyssal-hexblade-note-02-firelink-smith for=02-firelink-smith}
Keep **Twinkling Titanite** away from the Threaded Hexed Sword. A better one comes soon.
::::

::::note{#abyssal-hexblade-note-02-firelink-badges for=02-firelink-badges}
Wear the **Children of Velka** badge. You cast faster, and about one enemy in ten drops **Murky Sediment**, the stone your staff needs.
::::

::::note{#abyssal-hexblade-note-02-firelink-level for=02-firelink-level}
All first levels go into **Vigor**.
::::

::::note{#abyssal-hexblade-note-02-firelink-coals for=02-firelink-coals}
You need **one** coal: **Sage's Coal**, and only in Part 21. Save your souls for now.
::::

::::note{#abyssal-hexblade-note-03-high-wall-1-house for=03-high-wall-1-house}
Keep the **Broadsword**. It becomes your magic sword later, so give it every ordinary **Titanite Shard** you find.
::::

::::note{#abyssal-hexblade-note-05-vordt-boss for=05-vordt-boss}
He takes extra damage from dark. This is one of your best fights.

:::plan
Stay at his back legs and cut. Cast Dark Affliction when he backs away to charge. Don't step into the ice he leaves on the floor.
:::
::::

::::note{#abyssal-hexblade-note-05-vordt-statue for=05-vordt-statue}
The same again, and dark still does extra.
::::

::::note{#abyssal-hexblade-note-05-vordt-trade for=05-vordt-trade}
The hammer is useless to you. Put your first souls into levels and come back later for the list.
::::

::::note{#abyssal-hexblade-note-06-settlement-1-outrider for=06-settlement-1-outrider}
This sword is **yours**: dark damage, with frost on top. It needs 12 Strength and 14 Dexterity. Raise it to **+2** with five Twinkling Titanite. Your first sword would be about a tenth weaker at the same level.
::::

::::note{#abyssal-hexblade-note-06-settlement-1-gifts for=06-settlement-1-gifts}
Use the free levels for **Strength** and **Dexterity**. Both swords you want need them.
::::

::::note{#abyssal-hexblade-note-06-settlement-1-blind-room for=06-settlement-1-blind-room}
Wear the **Ring of Favor** at once. You have empty ring places.
::::

::::note{#abyssal-hexblade-note-08-settlement-3-tomes for=08-settlement-3-tomes}
One of these books holds [Deep Soul](db:spells/spell-deep-soul). It goes to **Karla**.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-tomes for=09-shrine-1-tomes}
The **Tome of Darkness** goes to **Karla**, before you buy anything.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
Buy [Deep Soul](db:spells/spell-deep-soul) (2,000) first. It costs the same FP as Dreg Dart and hits far harder. The other spells can wait.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-ring for=09-shrine-1-ring}
Buy this one. [Saint's Ring](db:rings/ring-saints-ring) makes room for a third spell, and that saves levels in Attunement.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
For you, only [Black Flame Arc](db:spells/spell-black-flame-arc) matters at Einar's. It isn't on this list, but he sells it now: 3,000 souls, no stat needs.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-tool for=09-shrine-1-tool}
**Heretic's Staff**: three Murky Sediment for **+1**, five more for **+2**. Every dark spell gets stronger at once.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Irithyll Straight Sword to **+2**, then stop. Ordinary shards go into the plain **Broadsword**.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip this. Your dark swords can't take a gem, and the Broadsword waits for the **Essence Gem** in Part 21.
::::

::::note{#abyssal-hexblade-note-09-shrine-1-level for=09-shrine-1-level}
Level 24 means 12 Strength and 14 Dexterity. Then Vigor.
::::

::::note{#abyssal-hexblade-note-12-sage-ready for=12-sage-ready}
Your sword is right already: dark does full damage here. Magic loses 40%.
::::

::::note{#abyssal-hexblade-note-12-sage-boss for=12-sage-boss}
Full dark damage. Leave the Broadsword alone.

:::plan
Run to it, curse it, cut twice. Save your FP for Deep Soul when it stands far off.
:::
::::

::::note{#abyssal-hexblade-note-12-sage-trade for=12-sage-trade}
Not a spell for you. Keep the soul and trade when 5,000 souls don't hurt.
::::

::::note{#abyssal-hexblade-note-13-yoel-kit for=13-yoel-kit}
Irithyll Straight Sword +2, Heretic's Staff +1 or +2, and Deep Soul. That is enough.
::::

::::note{#abyssal-hexblade-note-14-catacombs-swordsman for=14-catacombs-swordsman}
Keep his **Soul of a Greater Foe**. It pays for your best ring, the [Shell of Graz'zt](db:rings/ring-shell-of-grazzt), as soon as you have 7,500 souls.

:::plan
Curse him, then roll until it runs out. Cut only after his full chain.
:::
::::

::::note{#abyssal-hexblade-note-15-wolnir-nether for=15-wolnir-nether}
Your ring. It adds 10% dark damage. Put it on in place of the Deep Ring.
::::

::::note{#abyssal-hexblade-note-15-wolnir-boss for=15-wolnir-boss}
Dark does full damage to him, and you need no other weapon.

:::plan
He fights on foot like a big knight. Curse him, circle, and cut once or twice after his last swing. Any wind-up longer than a second and a half ends in a dark burst, so back off. Step sideways out of the black snake's line.
:::
::::

::::note{#abyssal-hexblade-note-15-wolnir-spend for=15-wolnir-spend}
Before levels, ask Ludleth for the [Shell of Graz'zt](db:rings/ring-shell-of-grazzt) (7,500 souls and the champion's soul). Then feed your staff. Large shards go into the Broadsword.
::::

::::note{#abyssal-hexblade-note-16-caimar-damage for=16-caimar-damage}
Your dark sword is the answer. He takes extra damage from dark and loses a quarter of magic.
::::

::::note{#abyssal-hexblade-note-16-caimar-boss for=16-caimar-boss}
Weak to dark.

:::plan
Curse him first. Cut in the pauses when he circles you, and don't hit during his stomp at about half health. He often sidesteps bolts, so save Deep Soul for the end of his chains.
:::
::::

::::note{#abyssal-hexblade-note-17-cathedral-1-light for=17-cathedral-1-light}
The **Aldrich Faithful** badge adds 5% dark damage. Stay with Children of Velka until your staff has its stones, then change.
::::

::::note{#abyssal-hexblade-note-17-cathedral-1-sword for=17-cathedral-1-sword}
You started with this sword. Take the second one for the list and leave it unused.
::::

::::note{#abyssal-hexblade-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
A **Soul of a Greater Foe** from a champion is worth a ring to you. Keep them all.
::::

::::note{#abyssal-hexblade-note-19-deacons-walk for=19-deacons-walk}
Put the **Irithyll Straight Sword** in your hand. Its frost matters in this fight.
::::

::::note{#abyssal-hexblade-note-19-deacons-boss for=19-deacons-boss}
The crowd takes off a fifth of dark damage. Stay with dark anyway and let **frost** help.

:::plan
Cut into the crowd around the red glow, then hit the glowing one. Don't waste cuts on wounded ones: they heal. When the leader stands alone, curse him.
:::
::::

::::note{#abyssal-hexblade-note-20-farron-1-elder for=20-farron-1-elder}
Spend no Twinkling Titanite here. The sword for it lies in the next part.
::::

::::note{#abyssal-hexblade-note-21-farron-2-dark-sword for=21-farron-2-dark-sword}
**Your sword.** It needs 16 Strength and 15 Dexterity. Put nine Twinkling Titanite in for **+3**: about an eighth more attack than the Irithyll sword at +2.
::::

::::note{#abyssal-hexblade-note-21-farron-2-knight for=21-farron-2-knight}
He takes off a third of dark, magic only a seventh. Use the **Essence Broadsword**.

:::plan
Roll, don't block: half of each hit is dark. Two cuts after a chain. Keep stamina for two rolls at all times, because his open hand takes half your health. Below half he changes his chains, so go back to one cut.
:::
::::

::::note{#abyssal-hexblade-note-21-farron-2-trade for=21-farron-2-trade}
A strong dark greatsword, but it needs **20 Faith** and weighs 10.5. Trade for the list, once your own spells are paid.
::::

::::note{#abyssal-hexblade-note-22-farron-3-dregs for=22-farron-3-dregs}
The **Tome of Dregs** holds most of your best spells. Bring it to **Karla** on the next visit.
::::

::::note{#abyssal-hexblade-note-22-farron-3-demon for=22-farron-3-demon}
He takes off a quarter of dark and magic, far more of plain damage and fire. Use the Dark Sword.
::::

::::note{#abyssal-hexblade-note-23-watchers-sceptre for=23-watchers-sceptre}
Your second staff. Leave the Heretic's Staff at **+2**: from now on all sediment goes into the [Sceptre of Shadows](db:weapons/weapon-sceptre-of-shadows).
::::

::::note{#abyssal-hexblade-note-23-watchers-boss for=23-watchers-boss}
Dark loses **half** here. Magic does a fifth **more**. Put the **Essence Broadsword** in your hand and leave the hexes alone.

:::plan
Two cuts after each of his chains. In the second part, step away from his lines of fire and hit while he recovers.
:::
::::

::::note{#abyssal-hexblade-note-23-watchers-trade for=23-watchers-trade}
His sword isn't for you. Pay it after your own spells.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-tomes for=24-shrine-2-tomes}
The **Tome of Dregs** to **Karla** before anything else.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-level for=24-shrine-2-level}
Strength 16, Dexterity 15, and then Intelligence **26** is your aim.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-weapon for=24-shrine-2-weapon}
Dark Sword to **+3**. Stop there: the next 14 Twinkling Titanite belong to a better sword. Large shards go into the Essence Broadsword.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-tool for=24-shrine-2-tool}
Sceptre of Shadows first. Once it is one level below the Heretic's Staff, use the sceptre.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Done already, if you made the Essence Broadsword. If not, do it now.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-karla for=24-shrine-2-karla}
Buy [Great Deep Soul](db:spells/spell-great-deep-soul) now, [Shadow Form](db:spells/spell-shadow-form) next. Karla also sells **Dark Edge** from today: set **8,000 souls** aside for when you reach 28 Intelligence.
::::

::::note{#abyssal-hexblade-note-24-shrine-2-orbeck for=24-shrine-2-orbeck}
Nothing here is for your fights. Your magic comes from a sword, not from sorceries.
::::

::::note{#abyssal-hexblade-note-26-lake-1-demon for=26-lake-1-demon}
Full dark damage, and he hardly feels fire. Use the Dark Sword and Great Deep Soul.

:::plan
His swings are fire, so wear the Flame Stoneplate Ring. Cut from behind his legs, and run out at the slow, high wind-up: the ground explodes after it.
:::
::::

::::note{#abyssal-hexblade-note-28-lake-3-boss for=28-lake-3-boss}
He takes off a fifth of dark but takes **more** from magic. Use the **Essence Broadsword**.

:::plan
Cut at his side after a slam. When he slams three times, stay away until the fourth burst is over.
:::
::::

::::note{#abyssal-hexblade-note-28-lake-3-trade for=28-lake-3-trade}
Skip this until you are rich. Your 8,000 for **Dark Edge** come first.
::::

::::note{#abyssal-hexblade-note-30-irithyll-2-manus-ring for=30-irithyll-2-manus-ring}
**Yours.** 15% more dark damage. It takes the Nether Ring's place.
::::

::::note{#abyssal-hexblade-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
**Wait.** Your Proofs pay for the Moonlight Greatsword first. Take the ring later. Until then [Saint's Ring](db:rings/ring-saints-ring) does a similar job.
::::

::::note{#abyssal-hexblade-note-30-irithyll-2-lost-ring for=30-irithyll-2-lost-ring}
Don't pay 75,000 souls for it now. They are worth several levels.
::::

::::note{#abyssal-hexblade-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
Curse him and keep moving. His champion soul goes on the pile.
::::

::::note{#abyssal-hexblade-note-32-irithyll-4-handin for=32-irithyll-4-handin}
At 28 Intelligence, buy [Dark Edge](db:spells/spell-dark-edge) from **Karla** (8,000). It sits in a much later shopping step, but she sells it now.
::::

::::note{#abyssal-hexblade-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
**Your second sword.** At 28 Intelligence it hits harder without any upgrade than the Essence Broadsword at +6. It weighs 10.5, so check that you stay under 70%. Too heavy? Keep the Broadsword.
::::

::::note{#abyssal-hexblade-note-32-irithyll-4-darkmoon-blade for=32-irithyll-4-darkmoon-blade}
Needs **40 Intelligence**. You get there near level 90. Put the Proofs into the sword first.
::::

::::note{#abyssal-hexblade-note-33-dungeon-1-two-chests for=33-dungeon-1-two-chests}
15% more dark damage, but you take 10% more of everything. Wear it for bosses you have already learned.
::::

::::note{#abyssal-hexblade-note-34-dungeon-2-void-flame for=34-dungeon-2-void-flame}
A tool for frost and black flame. For you it's only for the list. Your sediment stays with the sceptre.
::::

::::note{#abyssal-hexblade-note-35-capital-loft for=35-capital-loft}
The gold serpent ring finds more items. Wear it while you walk through old areas for sediment, never against a boss.
::::

::::note{#abyssal-hexblade-note-36-labyrinth-maze for=36-labyrinth-maze}
Keep the **Titanite Slab** from here. It belongs to your last sword, the one from Part 45. Cast no big spells in the maze, as the step says.
::::

::::note{#abyssal-hexblade-note-36-labyrinth-manus for=36-labyrinth-manus}
The **Tome of Manus** is for **Karla**. It brings Dreg Bolt, your long-range spell for the end of the game.
::::

::::note{#abyssal-hexblade-note-37-yhorm-shrine for=37-yhorm-shrine}
Hand the **Tome of Manus** to Karla. Nothing from it is urgent.
::::

::::note{#abyssal-hexblade-note-37-yhorm-boss for=37-yhorm-boss}
He is weak to dark, so your Dark Sword does well here.

:::plan
Curse him, cut his hand, then his head. Use the :spoiler[Storm Ruler] once after he has lost about a quarter: it can bring him down. Then back to your own sword, and leave his head before the fire bursts.
:::
::::

::::note{#abyssal-hexblade-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
It takes off a quarter of dark and nothing of magic. Use the **Moonlight Greatsword**, and hit the head: its legs barely feel you.
::::

::::note{#abyssal-hexblade-note-39-aldrich-ready for=39-aldrich-ready}
He resists dark **and** magic. Bring three or four **Charcoal Pine Resins**: fire hurts him a little more than normal.
::::

::::note{#abyssal-hexblade-note-39-aldrich-boss for=39-aldrich-boss}
Your worst fight of the first half. He takes off 40% of both your elements.

:::plan
Dark Sword with a fire resin. Stay within a few steps of his upper body, so he has no room to cast, and keep away from his tail. When he sinks, keep running: he bursts up where you stand. No spells of your own, except Dark Affliction.
:::
::::

::::note{#abyssal-hexblade-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: Dark Edge, if you lack it, then [Curse of the Abyss](db:spells/spell-curse-of-the-abyss) (7,500, from 18 Intelligence and 18 Faith), then the shell, then everything else.
::::

::::note{#abyssal-hexblade-note-40-shrine-3-dark for=40-shrine-3-dark}
You start the game with Dark Affliction, so that one is done. [Pestilent Mist](db:spells/spell-pestilent-mist) is worth buying early: a cloud does its work while you roll.
::::

::::note{#abyssal-hexblade-note-40-shrine-3-shells for=40-shrine-3-shells}
[Shell of Graz'zt](db:rings/ring-shell-of-grazzt) first. Only one Shell works at a time, so the others are for the list.
::::

::::note{#abyssal-hexblade-note-40-shrine-3-weapon for=40-shrine-3-weapon}
Your Twinkling Titanite stays in the bag. Spend only ordinary stones here, on the Broadsword.
::::

::::note{#abyssal-hexblade-note-40-shrine-3-tool for=40-shrine-3-tool}
Sceptre of Shadows to **+4**. That takes 24 Murky Sediment in all.
::::

::::note{#abyssal-hexblade-note-40-shrine-3-altar-aldrich for=40-shrine-3-altar-aldrich}
[Umbral Edge](db:spells/spell-umbral-edge) is for you, but needs 37 Intelligence. Buy the other things here only if **10 Human Dregs** are left for it.
::::

::::note{#abyssal-hexblade-note-41-dancer-boss for=41-dancer-boss}
Weak to dark. One of your best fights.

:::plan
Dark Clutch Ring on, curse first. Cut after a spin ends, but wait a moment: a string often has one more swing than you think. Then Dark Edge.
:::
::::

::::note{#abyssal-hexblade-note-42-garden-boss for=42-garden-boss}
He takes off 40% of dark but only a fifth of magic. Use the **Moonlight Greatsword**.

:::plan
He fights with a halberd. Stay at his side, roll into the swing, hit after the string. Just above half health, run out: a dark blast follows. From then on roll his dark bolts.
:::
::::

::::note{#abyssal-hexblade-note-42-garden-tome for=42-garden-tome}
This **Titanite Slab** takes a sword from +4 to +5. Keep it.
::::

::::note{#abyssal-hexblade-note-43-castle-1-straight for=43-castle-1-straight}
A pretty sword, but your greatsword hits harder. List only.
::::

::::note{#abyssal-hexblade-note-44-castle-2-boss for=44-castle-2-boss}
Weak to dark. The Dark Sword has one last good evening.
:::plan
Curse, two cuts, Dark Edge after his slam.
:::
::::

::::note{#abyssal-hexblade-note-45-untended-boss for=45-untended-boss}
Both of them take almost **no** dark damage. Put hexes and Dark Sword away. Use the **Moonlight Greatsword**.

:::plan
The first is big and slow: stay behind his legs and leave at the long wind-up. The second rushes you when you cast from afar, so stay close and swing after her two-hit strings.
:::
::::

::::note{#abyssal-hexblade-note-45-untended-roof for=45-untended-roof}
**Your last main sword lies here.** You need 18 Faith. Give it nine Twinkling Titanite for **+3** and five more for **+4**. Save the **Champion's Remains** for its final stone.
::::

::::note{#abyssal-hexblade-note-46-archdragon-1-steel for=46-archdragon-1-steel}
Keep the **ring** in your bag. It takes a quarter off physical damage, so it can stand in for the Ring of Manus against a boss that kills you in two hits. No later version is better.
::::

::::note{#abyssal-hexblade-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does extra damage, dark loses a fifth. **Moonlight Greatsword**.
::::

::::note{#abyssal-hexblade-note-46-archdragon-1-trade for=46-archdragon-1-trade}
The axe is for the list. Ask Andre whether your Morion Greatsword is ready for **+4**.
::::

::::note{#abyssal-hexblade-note-47-archdragon-2-boss for=47-archdragon-2-boss}
Both parts take full dark damage, the second even more.

:::plan
First part: hit only the beast's head, with the sword or Great Deep Soul. Second part: curse him, one swing after each combo, and step well back when lightning gathers round him.
:::
::::

::::note{#abyssal-hexblade-note-49-archives-2-sage for=49-archives-2-sage}
The second sage: dark again, not magic.
::::

::::note{#abyssal-hexblade-note-50-princes-ready for=50-princes-ready}
Take the **Morion Greatsword** for both brothers, and Curse of the Abyss in a slot.
::::

::::note{#abyssal-hexblade-note-50-princes-boss for=50-princes-boss}
The elder takes off a fifth of dark. The younger takes it in full, but loses 40% of magic. So dark for both.

:::plan
Renew the curse when it runs out. In the second part, swing into both when the younger rides on the elder's back.
:::
::::

::::note{#abyssal-hexblade-note-51-shrine-4-ten for=51-shrine-4-ten}
Morion Greatsword: a slab for **+5**, then **Metallic Titanite**. Greirat trades it for souls and Remains. For the achievement, the Essence Broadsword at +10 is quicker: its stones are all for sale.
::::

::::note{#abyssal-hexblade-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Your Essence Broadsword already counts as one kind if you made it. Use the Dagger for the others.
::::

::::note{#abyssal-hexblade-note-51-shrine-4-karla for=51-shrine-4-karla}
Anything here you don't own yet? Your order: Dark Edge, Curse of the Abyss, [Great Soul Dregs](db:spells/spell-great-soul-dregs).
::::

::::note{#abyssal-hexblade-note-53-pontiff-boss for=53-pontiff-boss}
Full dark damage in every part. Frost and bleed do nothing.

:::plan
Burst the copy with Dark Edge while it forms. He later heals to full and takes up a spear: don't hit during the heal. Save half your flasks and a fresh curse for it.
:::
::::

::::note{#abyssal-hexblade-note-54-ariandel-1-ready for=54-ariandel-1-ready}
Your dark sword is fine here. You need no fire resin, but pack frost cures.
::::

::::note{#abyssal-hexblade-note-54-ariandel-1-badge for=54-ariandel-1-badge}
5% dark damage, the same as Aldrich Faithful. Wear it while you still need Frozen Tears.
::::

::::note{#abyssal-hexblade-note-54-ariandel-1-white-mist for=54-ariandel-1-white-mist}
Own the Morion Greatsword? Then this is for the list. If not, this katana is your last main sword: give it the 14 Twinkling Titanite.
::::

::::note{#abyssal-hexblade-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The old man takes off a third of dark and little of magic. Start with the **Moonlight Greatsword**.

:::plan
Go slowly until he has about a quarter left. Then give him everything: the wolf comes near his end. Against the wolf both swords lose a third, so use the one with more attack.
:::
::::

::::note{#abyssal-hexblade-note-57-friede-ready for=57-friede-ready}
Dark Edge, Curse of the Abyss, Shadow Form. Split your flasks three ways.
::::

::::note{#abyssal-hexblade-note-57-friede-boss for=57-friede-boss}
She is weak to dark in the first and last part. The middle part takes it in full.

:::plan
Curse her when she lands. One heavy swing, then Dark Edge. Don't cast from far away in front of her: she dashes in. In the middle part, hit the big one from behind.
:::
::::

::::note{#abyssal-hexblade-note-57-friede-trade for=57-friede-trade}
A dark scythe, but it needs 16 Dexterity and weighs 13. For the list.
::::

::::note{#abyssal-hexblade-note-59-dreg-2-pool for=59-dreg-2-pool}
The **Ebony Titanite Slab** is for your **sceptre**: it takes the last level. Buy the smaller Ebony stones from Karla with your Remains.
::::

::::note{#abyssal-hexblade-note-59-dreg-2-boss for=59-dreg-2-boss}
The pair takes off a fifth of dark and of magic. What follows takes dark in full and no fire at all.

:::plan
Cut the one who isn't burning. Keep the curse for the big one at the end.
:::
::::

::::note{#abyssal-hexblade-note-60-ringed-1-champion for=60-ringed-1-champion}
His **Champion's Remains** go into your sword's or your sceptre's last stone.
::::

::::note{#abyssal-hexblade-note-61-ringed-2-dragon for=61-ringed-2-dragon}
Dark is almost useless. **Moonlight Greatsword**, and nothing else.
::::

::::note{#abyssal-hexblade-note-62-midir-chloranthy for=62-midir-chloranthy}
Swap your plain Chloranthy Ring for this one. Your swords are hungry for stamina.
::::

::::note{#abyssal-hexblade-note-62-midir-ready for=62-midir-ready}
Put the **Moonlight Greatsword** first and give it all the Twinkling Titanite you have. Already at 40 Intelligence? Then get [Darkmoon Blade](db:spells/spell-darkmoon-blade) from the tower in Irithyll: 5 Proofs, 5,000 souls.
::::

::::note{#abyssal-hexblade-note-62-midir-boss for=62-midir-boss}
Dark does a fifth of its damage. Every hit must be magic, and on the **head**.

:::plan
Stand in front, hit the head after a long bite or breath, and step back. Never hit his legs. Put Darkmoon Blade on before the fog if you have it. It will take long, and that is normal.
:::
::::

::::note{#abyssal-hexblade-note-63-euclus-ready for=63-euclus-ready}
He takes off a third of dark and of magic. Look at both swords and take the higher number.
::::

::::note{#abyssal-hexblade-note-63-euclus-boss for=63-euclus-boss}
No good element for you here.

:::plan
Stay in front and a little to one side. Behind him, one swing and out: he grabs. Renew Curse of the Abyss every 20 seconds, and heal during his lightning change instead of hitting.
:::
::::

::::note{#abyssal-hexblade-note-64-gael-boss for=64-gael-boss}
He takes off a third of both elements. Expect a long duel.

:::plan
Curse of the Abyss, two swings, roll. When his sword sticks in the ground, add Dark Edge.
:::
::::

::::note{#abyssal-hexblade-note-65-shrine-5-plan for=65-shrine-5-plan}
First [Dreg Bolt](db:spells/spell-dreg-bolt), then the sceptre, then the swords. The long lists come last.
::::

::::note{#abyssal-hexblade-note-65-shrine-5-orbeck for=65-shrine-5-orbeck}
[Dreg Bolt](db:spells/spell-dreg-bolt) (9,000, 40 Intelligence) becomes your bolt for everything you can't reach.
::::

::::note{#abyssal-hexblade-note-65-shrine-5-tool for=65-shrine-5-tool}
Sceptre of Shadows, to **+10**. You already have its slab from the pool.
::::

::::note{#abyssal-hexblade-note-65-shrine-5-weapon for=65-shrine-5-weapon}
Your sword goes past +5: look at the stone Andre asks for next. Morion Greatsword to **+10** first, then the Moonlight Greatsword.
::::

::::note{#abyssal-hexblade-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
The Moonlight Greatsword again, in both rematches. Dark does half.
::::

::::note{#abyssal-hexblade-note-66-statues-1-vordt for=66-statues-1-vordt}
Morion Greatsword at his back legs. Curse of the Abyss while he charges up.
::::

::::note{#abyssal-hexblade-note-66-statues-1-darkwraith for=66-statues-1-darkwraith}
Moonlight Greatsword. The flame you trade for is no tool of yours.
::::

::::note{#abyssal-hexblade-note-66-statues-1-wolnir for=66-statues-1-wolnir}
Dark works in full, as before.
::::

::::note{#abyssal-hexblade-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Moonlight Greatsword: he still takes extra magic damage.
::::

::::note{#abyssal-hexblade-note-67-statues-2-king for=67-statues-2-king}
Moonlight Greatsword. The **Prisoner's Chain** you get raises three stats, but you take 10% more damage. Leave it off.
::::

::::note{#abyssal-hexblade-note-67-statues-2-armour for=67-statues-2-armour}
Moonlight Greatsword: magic does extra, and dark loses a fifth.
::::

::::note{#abyssal-hexblade-note-67-statues-2-headless for=67-statues-2-headless}
Morion Greatsword, your best sword here too. Curse first, Dark Edge after the slam.
::::

::::note{#abyssal-hexblade-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
Weak to dark. Morion Greatsword on the hand, then the head.
::::

::::note{#abyssal-hexblade-note-67-statues-2-princes for=67-statues-2-princes}
Morion Greatsword for both. Magic is poor against the younger one.
::::

::::note{#abyssal-hexblade-note-67-statues-2-pontiff for=67-statues-2-pontiff}
Dark works in full. Morion Greatsword, and Dark Edge on the copy.
::::

::::note{#abyssal-hexblade-note-67-statues-2-euclus for=67-statues-2-euclus}
He cuts both your elements by a third. Take the sword with the higher attack and keep Curse of the Abyss on him.
::::

::::note{#abyssal-hexblade-note-67-statues-2-gael for=67-statues-2-gael}
Curse of the Abyss, two swings, roll. Nothing of yours does better than that.
::::

::::note{#abyssal-hexblade-note-67-statues-2-midir for=67-statues-2-midir}
The same plan as before: magic, on the head. Now with Darkmoon Blade from the start.
::::

::::note{#abyssal-hexblade-note-67-statues-2-spend for=67-statues-2-spend}
Morion Greatsword +10, Sceptre +10, Moonlight Greatsword +10, in this order.
::::

::::note{#abyssal-hexblade-note-68-farm-1-aldrich for=68-farm-1-aldrich}
[Dark Pact](db:spells/spell-dark-pact) cuts your damage by 85%. It's for the list, not for a fight.
::::

::::note{#abyssal-hexblade-note-69-kiln-supplies for=69-kiln-supplies}
Three spells are enough: Curse of the Abyss, Dark Edge, Dreg Bolt.
::::

::::note{#abyssal-hexblade-note-69-kiln-boss for=69-kiln-boss}
He is **weak to dark**. Everything you built works here.

:::plan
Curse him, then swing once after each combo. If he starts to heal himself, press him at once with Dark Edge. Keep Dreg Bolt for when he casts from far off.
:::
::::

::::note{#abyssal-hexblade-note-70-rekindled-watcher for=70-rekindled-watcher}
Moonlight Greatsword with Darkmoon Blade. Dark loses half.
::::

::::note{#abyssal-hexblade-note-70-rekindled-yhorm for=70-rekindled-yhorm}
Weak to dark. Use the Morion Greatsword at his feet and on the resting hand. Don't count on the giant-killing sword this time.
::::

::::note{#abyssal-hexblade-note-71-ending-1-lists for=71-ending-1-lists}
Last chance for the coals. Andre loses them in the next playthrough, so the Essence Broadsword must be infused by now.
::::

::::note{#abyssal-hexblade-note-71-ending-1-greirat-shop for=71-ending-1-greirat-shop}
Buy the **Twinkling** and **Metallic Titanite** your second sword still needs.
::::

::::note{#abyssal-hexblade-note-71-ending-1-souls for=71-ending-1-souls}
Put the rest into **Vigor** up to 40, then Endurance.
::::

::::note{#abyssal-hexblade-note-72-r2-start-kept for=72-r2-start-kept}
You keep both swords, both staffs and every spell. Only the coals are gone, and you don't need them.
::::

::::note{#abyssal-hexblade-note-72-r2-start-ring for=72-r2-start-ring}
Put **Life Ring+1** on in the plain ring's place.
::::

::::note{#abyssal-hexblade-note-72-r2-start-sword for=72-r2-start-sword}
Not for you. Pay it when souls are easy.
::::

::::note{#abyssal-hexblade-note-72-r2-start-boss for=72-r2-start-boss}
Still weak to dark. Curse, two swings, Dark Edge.
::::

::::note{#abyssal-hexblade-note-73-r2-settlement-demon for=73-r2-settlement-demon}
Dark again. It loses a quarter, and magic does no better.
::::

::::note{#abyssal-hexblade-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Dark in full. Curse him and swing after his last blow.
::::

::::note{#abyssal-hexblade-note-74-r2-catacombs-demon for=74-r2-catacombs-demon}
Dark in full, and he still hardly feels fire.
::::

::::note{#abyssal-hexblade-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
The crowd takes off a fifth of dark. Wide swings with the Morion Greatsword clear it.
::::

::::note{#abyssal-hexblade-note-76-r2-graves-boss for=76-r2-graves-boss}
Moonlight Greatsword and Darkmoon Blade. Dark does next to nothing here.
::::

::::note{#abyssal-hexblade-note-76-r2-graves-souls for=76-r2-graves-souls}
Keep the champion souls for the shells. You already wear the best one.
::::

::::note{#abyssal-hexblade-note-77-r2-farron-darkwraith for=77-r2-farron-darkwraith}
Moonlight Greatsword again. Dark loses a third.
::::

::::note{#abyssal-hexblade-note-77-r2-farron-boss for=77-r2-farron-boss}
Moonlight Greatsword with Darkmoon Blade. He takes a fifth more magic.
::::

::::note{#abyssal-hexblade-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Moonlight Greatsword: it takes magic in full.
::::

::::note{#abyssal-hexblade-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Still 40% off both elements. Morion Greatsword with a fire resin, close to his upper body.
::::

::::note{#abyssal-hexblade-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Dark does extra. Hand first, then head.
::::

::::note{#abyssal-hexblade-note-81-r2-castle-ready for=81-r2-castle-ready}
The step asks for dark. Your main sword is exactly that.
::::

::::note{#abyssal-hexblade-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Weak to dark. Curse of the Abyss and Dark Edge after each spin.
::::

::::note{#abyssal-hexblade-note-82-r2-archives-princes for=82-r2-archives-princes}
Morion Greatsword for both brothers.
::::

::::note{#abyssal-hexblade-note-82-r2-archives-knight for=82-r2-archives-knight}
Morion Greatsword and Curse of the Abyss. Dark Edge fits in after the lightning slam.
::::

::::note{#abyssal-hexblade-note-83-r2-moonlight-ready for=83-r2-moonlight-ready}
Dark does full damage. Magic loses almost a third, so leave the moonlight sword in the second place.
::::

::::note{#abyssal-hexblade-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Dark only. Burst the copy with Dark Edge, and keep a curse for the spear.
::::

::::note{#abyssal-hexblade-note-84-r2-farm-2-dregs for=84-r2-farm-2-dregs}
[Nightfall](db:spells/spell-nightfall) needs 35 Intelligence and 20 Faith, and you have both. [Umbral Bead](db:spells/spell-umbral-bead) wants 25 Faith, so it's for the list.
::::

::::note{#abyssal-hexblade-note-85-r2-farm-3-darkmoon for=85-r2-farm-3-darkmoon}
You own the sword you want from this tower. These two are for the list.
::::

::::note{#abyssal-hexblade-note-86-r2-kiln-trades for=86-r2-kiln-trades}
None of the five trades helps dark damage. Buy them for the list and put the rest into levels.
::::

::::note{#abyssal-hexblade-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Weak to dark. Curse of the Abyss at the start of each bar, one swing after each string.
::::

::::note{#abyssal-hexblade-note-87-r3-start-shrine for=87-r3-start-shrine}
Nothing to buy or trade for your build. Put all souls into levels as you go.
::::

::::note{#abyssal-hexblade-note-87-r3-start-vordt for=87-r3-start-vordt}
Dark, at the back legs.
::::

::::note{#abyssal-hexblade-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Dark in full. Curse him and circle.
::::

::::note{#abyssal-hexblade-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
Moonlight Greatsword.
::::

::::note{#abyssal-hexblade-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Moonlight Greatsword with Darkmoon Blade.
::::

::::note{#abyssal-hexblade-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
Dark with a fire resin. He still takes off 40% of both your elements.
::::

::::note{#abyssal-hexblade-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Dark does extra. Hand, then head.
::::

::::note{#abyssal-hexblade-note-90-r3-castle-dancer for=90-r3-castle-dancer}
Dark. One of your best fights of this playthrough.
::::

::::note{#abyssal-hexblade-note-90-r3-castle-knight for=90-r3-castle-knight}
Curse of the Abyss first, then one swing after each string.
::::

::::note{#abyssal-hexblade-note-90-r3-castle-princes for=90-r3-castle-princes}
Dark for both brothers.
::::

::::note{#abyssal-hexblade-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Dark does full damage. You don't need the fire the last step asks for.
::::

::::note{#abyssal-hexblade-note-92-r3-kiln-trades for=92-r3-kiln-trades}
Nothing left to buy. All souls into levels.
::::

::::note{#abyssal-hexblade-note-92-r3-kiln-boss for=92-r3-kiln-boss}
Dark does extra to the end. Morion Greatsword, and a fresh Curse of the Abyss when his bar fills again.
::::
