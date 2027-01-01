---
id: moonlight-knight
title: "Moonlight knight"
summary: "A light greatsword that throws waves of moonlight, backed by sorcery. A frail spell caster with a mace until about hour 24, then strong at every distance."
sources:
  - { title: "Author's video on the Moonlight Greatsword: where it lies and how it moves (mod 2.1.5)", url: "https://youtu.be/BzdlkAf6NpA" }
  - { title: "Seeker of Fire mod page. The plan itself is ours, calculated from the mod's 2.1.6 data and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/978" }
online: "About level 53, when you jump for the Moonlight Greatsword after Harvest Valley"
stages:
  - { id: early, title: "Arrows and a mace",  from: "level 1" }
  - { id: mid,   title: "The moonlight sword", from: "level 51" }
  - { id: late,  title: "Full moon",          from: "level 101" }
goals:
  - id: moonlight-knight-ready
    kind: other
    target: "Strength 9, Dexterity 18, Intelligence 24"
    by: "19-harvest-valley"
    unlocks: "Using the Moonlight Greatsword in both hands on the day you find it"
    steps: [moonlight-knight-pack]
  - id: moonlight-knight-sword
    kind: item
    target: "**Moonlight Greatsword** at +3 or +4, infused with magic"
    by: "28-tseldora-2"
    unlocks: "The build itself: every heavy swing also throws a wave"
    steps: [moonlight-knight-door, moonlight-knight-horse, moonlight-knight-road, moonlight-knight-jump, moonlight-knight-infuse]
  - id: moonlight-knight-int-40
    kind: other
    target: "Intelligence 40"
    by: "29-freja"
    unlocks: "[Soul Spear](db:spells/spell-soul-spear), and about 15% more damage from the sword"
  - id: moonlight-knight-one-hand
    kind: other
    target: "Strength 18"
    by: "33-exiles"
    unlocks: "Waves with one hand, so your staff stays ready in the other"
  - id: moonlight-knight-plus-5
    kind: item
    target: "**Moonlight Greatsword** at +5"
    by: "40-iron-keep-2"
    unlocks: "Its last upgrade"
    steps: [moonlight-knight-last-upgrade]
  - id: moonlight-knight-int-45
    kind: other
    target: "Intelligence 45"
    by: "42-castle-2"
    unlocks: "[Guiding Moonlight](db:spells/spell-guiding-moonlight) and the Staff of Wisdom"
    steps: [moonlight-knight-wisdom]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "Mace in both hands (6 Strength, 5 Dexterity), +3 and then +6", via: "step:moonlight-knight-mace", fallback: "The Uchigatana from the [Forest](step:04-forest-2-locked-wing), in both hands (5 Strength, 12 Dexterity)" }
      - { stage: mid, item: "Moonlight Greatsword, magic, +3 or +4", via: "step:moonlight-knight-jump", fallback: "Mace at +6 until the [shared jump](step:28-tseldora-2-jump)" }
      - { stage: late, item: "Moonlight Greatsword, magic, +5", via: "step:moonlight-knight-last-upgrade", fallback: "The same sword at +4" }
  - slot: Backup weapon
    tiers:
      - { stage: early, item: "The Dagger you start with", via: "You start with it", fallback: "Your spells" }
      - { stage: mid, item: "Mace at +6", via: "step:moonlight-knight-mace", fallback: "The free Mace in [Huntsman's Copse](step:16-copse-1-wood)" }
      - { stage: late, item: "Mace at +6. More is not needed", via: "step:moonlight-knight-mace", fallback: "Any mace or club you can hold" }
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff at +3", via: "You start with it", fallback: "The second one from the [Forest](step:04-forest-2-roof)" }
      - { stage: mid, item: "Lizard Staff (18 Intelligence), +3 and then +6", via: "step:moonlight-knight-lizard", fallback: "Sorcerer's Staff at +3 or better" }
      - { stage: late, item: "Staff of Wisdom (45 Intelligence)", via: "step:moonlight-knight-wisdom", fallback: "Lizard Staff at +6" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in", via: "You wear them", fallback: "Anything that keeps you under 70% load" }
      - { stage: mid, item: "Lion Mage robe, cuffs and skirt", via: "step:24-shaded-ruins-mage", fallback: "Your first robes" }
      - { stage: late, item: "The heaviest set that keeps you under 70% load. Upgrade the chest piece first", via: "Whatever you have found", fallback: "Lion Mage set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Ring of Binding](db:rings/ring-ring-of-binding), [Ring of Blades](db:rings/ring-ring-of-blades), [Havel's Ring](db:rings/ring-havels-ring)", via: "You start with the first one", fallback: "[Blue Seal](db:rings/ring-blue-seal) in any empty place" }
      - { stage: mid, item: "[Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Life Ring](db:rings/ring-life-ring), [Havel's Ring](db:rings/ring-havels-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:23-shaded-woods-life-ring", fallback: "[Ring of Blades](db:rings/ring-ring-of-blades)" }
      - { stage: late, item: "[Life Ring+1](db:rings/ring-life-ring-plus-1), [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor), [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring)", via: "step:42-castle-2-passage", fallback: "[Chloranthy Ring](db:rings/ring-chloranthy-ring) for the Clutch ring if you get hit often" }
---

::::play{#moonlight-knight-play}
- **The idea:** one stat, Intelligence, feeds your sword, its waves and your spells. You never choose between a melee and a ranged character.
- **What makes it different:** a rapier asks one question: am I close enough to stab? Here **each swing is a choice of distance.** Light attacks cut. Heavy attacks cut **and** throw a wave. So you can open from across the room, step in for two cuts, and leave behind a wave while the boss is still turning.
- **Why it needs this version of the game:** the sword lies free on a body instead of behind a second playthrough. Its waves are stronger and faster, and it gains more from a magic infusion.
- **Start:** choose the class **Sorcerer** and the gift **Silvercat Ring**. You need that ring for the jump, and it saves you 6,700 souls. You also start with a staff, [Soul Dart](db:spells/spell-soul-dart) and the [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
- **Both hands:** your Strength is too low for one hand at first. **Tap Y** to grip the weapon in both. Tap it again before you cast.
- **Load:** 4 Vitality carries about 44. Keep everything you wear under **31**, weapons in all places included.
- **Honest warning:** nobody has played this plan. Its numbers are calculated. You die in two or three hits until about level 60.
::::

::::play{#moonlight-knight-play-early stage=early}
- **Hotbar:** staff in the left hand, Mace in the right. [Soul Dart](db:spells/spell-soul-dart) (35 casts), [Soul Arrow](db:spells/spell-soul-arrow) (30) at 13 Attunement and one more at 16. Swap in [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) (10) and [Great Soul Arrow](db:spells/spell-great-soul-arrow) (15) when you own them.
- **In a fight:** pull one enemy with a dart. Shoot again as it runs. Then tap **Y** and finish it with the Mace. Keep the strong arrows for armoured enemies and bosses.
- **Positioning and defence:** you have no real shield. Stay at range, cast **after** an attack and never during one.
- **Bosses:** be human and call help where a step names it. The ally holds the boss, you shoot. Magic is excellent against :spoiler[the Covetous Demon, the Belfry Gargoyles and the Lost Sinner].
- **Mace bosses:** hit :spoiler[the Pursuer and the Gargoyles] with it too. Use it with [Fireball](db:spells/spell-fireball) on :spoiler[the Skeleton Lords], who shrug off half of all magic.
- **Watch out for:** spending on everything. Until the sword, buy levels, shards for one staff and one Mace, and the arrows. Save Twinkling Titanite.
::::

::::play{#moonlight-knight-play-mid stage=mid}
- **Hotbar:** the sword in the right hand, staff in the left. [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Great Soul Arrow](db:spells/spell-great-soul-arrow) and [Soul Greatsword](db:spells/spell-soul-greatsword). From 40 Intelligence, [Soul Spear](db:spells/spell-soul-spear) for bosses.
- **Your four swings, in both hands:** **RB** is a plain cut with no wave. **RT** is a weaker cut with a strong wave that flies a short way. **In one hand** (18 Strength): **RB** is a quicker cut, and **RT** a full cut with a faster wave that flies much further.
- **In a fight:** open with **RT** from a distance. When the enemy arrives, two **RB**. Step back and end with **RT**, so the wave covers your retreat. A light cut in both hands costs the least time per hit.
- **Positioning and defence:** you fight at the edge of the enemy's reach, one step further out than other swordsmen. Never start RT while something is already swinging at you: it is slow.
- **Bosses:** wave, wave, close in after its attack, two cuts, wave out. Cast **Soul Greatsword** when a boss is stuck for long. Whether cut and wave both hit at touching distance isn't proven, so don't count on it.
- **Half damage only:** :spoiler[Mytha, the casters of the Old Ruin Keepers, Freja]. By our numbers the sword at +4 still equals the Mace at +6 on the first and beats it on the second. On :spoiler[Freja] the Mace is a little better below 40 Intelligence, so carry it there.
- **Watch out for:** the sword has 85 durability, and players report that waves wear it down faster. Carry **2 Repair Powder**, or set [Repair](db:spells/spell-repair). A rest mends it unless it breaks.
::::

::::play{#moonlight-knight-play-late stage=late}
- **Hotbar:** sword and staff, one in each hand. [Soul Spear](db:spells/spell-soul-spear), [Soul Greatsword](db:spells/spell-soul-greatsword), [Guiding Moonlight](db:spells/spell-guiding-moonlight) (two slots), [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow). Later [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) (48).
- **In a fight:** one hand on the sword for long waves. Tap **Y** when the enemy is big and slow: cuts and close waves both hit harder in two hands.
- **Bosses:** Guiding Moonlight is a slow cast with a huge wave and a burst. Use it at the start, or after a missed leap. Then swing. Keep spears for the second half.
- **Best targets:** :spoiler[the Song Demon, Elana and the lighter Dragonrider].
- **Resisted, by almost half:** :spoiler[the Aged Smelter Demon, Velstadt, the Fume Knight, the Burnt Ivory King, Nashandra and Aldia]. **Keep the sword anyway.** At +5 it still beats a Mace at +10 on all six by our numbers. These fights are simply longer. Leave the spells that take two slots out and bring more arrows.
- **The knight with the mirror shield:** :spoiler[the Mirror Knight] can throw magic back in the base game. Cast and wave from his side, or use plain cuts.
- **Later playthrough:** bosses have more health, but your casts stay the same. The sword does most of the work. In the :spoiler[Company of Champions] you deal a fifth less and can call nobody; this build can do its seal hunt, but gains nothing from it.
::::

::::bracket{#moonlight-knight-b-01-20 stage=early levels="1–20" after=04-forest-2}
- **Attributes:** Attunement **16** first (three slots), then Strength **6**, Intelligence **14**, Vigor **12**, Faith **3**. Leave the rest: Endurance 7, Vitality 4, Dexterity 8, Adaptability 3.
- **Spells:** [Soul Dart](db:spells/spell-soul-dart), [Soul Arrow](db:spells/spell-soul-arrow), and [Fireball](db:spells/spell-fireball) with the flame from [Things Betwixt](step:01-betwixt-cave-2).
- **Gear check:** a Mace, the Sorcerer's Staff, Clear Bluestone Ring on.
::::

::::bracket{#moonlight-knight-b-21-35 stage=early levels="21–35" after=08-passage}
- **Attributes:** Intelligence **20**, Vigor **18**, Endurance **10**.
- **Spells:** at 16 Intelligence you're ready for [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), sold at the Wharf.
- **Gear check:** Mace at +3, then the staff at +3.
::::

::::bracket{#moonlight-knight-b-36-50 stage=early levels="36–50" after=15-sinners-rise}
- **Attributes:** Strength **9**, Dexterity **18**, Intelligence **22**. These are for the sword. Dexterity does nothing for you before it, so level Intelligence first if a boss blocks you.
- **Spells:** Great Heavy Soul Arrow, [Great Soul Arrow](db:spells/spell-great-soul-arrow), Fireball.
- **Gear check:** Mace at +3 or better, every Twinkling Titanite still in your bag, one Pharros' Lockstone.
::::

::::bracket{#moonlight-knight-b-51-60 stage=mid levels="51–60" after=22-cathedral}
- **Attributes:** Intelligence **30**, Vigor **20**.
- **Spells:** [Soul Greatsword](db:spells/spell-soul-greatsword) as a gift at 30 Intelligence.
- **Gear check:** Moonlight Greatsword at +3 with a magic infusion, Mace at +6. No sword yet? The Mace alone is fine until the crystal cave.
::::

::::bracket{#moonlight-knight-b-61-72 stage=mid levels="61–72" after=28-tseldora-2}
- **Attributes:** Intelligence **40**, Vigor **22**.
- **Spells:** [Soul Spear](db:spells/spell-soul-spear), 3 casts.
- **Gear check:** sword at +4, Lizard Staff at +3, [Life Ring](db:rings/ring-life-ring), Lion Mage set.
::::

::::bracket{#moonlight-knight-b-73-84 stage=mid levels="73–84" after=32-black-gulch}
- **Attributes:** Strength **18**, Vigor **25**. From here you throw waves with one hand.
- **Gear check:** Lizard Staff at +6, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), a poison cure for the depths.
::::

::::bracket{#moonlight-knight-b-85-100 stage=mid levels="85–100" after=40-iron-keep-2}
- **Attributes:** Intelligence **45**, Attunement **20** for a fourth slot, Vigor **30**, Endurance **12**.
- **Gear check:** sword at +5 after the Tower in Ash.
::::

::::bracket{#moonlight-knight-b-101-120 stage=late levels="101–120" after=49-shulva-1}
- **Attributes:** Intelligence **50**, Attunement **25** for a fifth slot, Vigor **37**, Endurance **15**.
- **Spells:** [Guiding Moonlight](db:spells/spell-guiding-moonlight), Soul Spear, Soul Greatsword, Great Heavy Soul Arrow.
- **Gear check:** Staff of Wisdom, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
::::

::::bracket{#moonlight-knight-b-121-142 stage=late levels="121–142" after=59-borrowed-stats}
- **Attributes:** Vigor **45**, Endurance **20**, Vitality **8**, Attunement **30** for a sixth slot. Then everything else into Vigor.
- **The stat reset:** at level 142, change back to exactly this: Vigor **45**, Endurance **20**, Vitality **8**, Attunement **30**, Strength **18**, Dexterity **18**, Adaptability 3, Intelligence **50**, Faith **3**. A level more or less comes from Vigor.
- **Gear check:** Staff of Wisdom at +3 or better, [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring).
::::

::::bracket{#moonlight-knight-b-143-167 stage=late levels="143–167" after=67-before-ng}
- **Attributes:** Vigor **50**, Intelligence **54**, Vitality **20**, Endurance **24**.
- **Spells:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) beside Soul Spear.
- **Gear check:** heavier armour under 70% load. 20 Vitality carries about 68, so stay under **47**.
::::

::::bracket{#moonlight-knight-b-168-185 stage=late levels="168–185" after=77-r2-keep}
- **Attributes:** Vitality **29**, Adaptability **12**.
- **Gear check:** the same sword and staff, both at +5. Armour upgraded with spare shards and chunks.
::::

::::bracket{#moonlight-knight-b-186-208 stage=late levels="186–208" after=84-r2-throne}
- **Attributes:** Adaptability **20** for faster drinking, Attunement **40** for a seventh slot, Endurance **29**.
- **Gear check:** nothing new. Every slot filled, Repair Powder in the bag.
::::

::::loot{#moonlight-knight-loot-1 from=00-setup to=05-forest-3}
- **Look for:** Titanite Shards and Amber Herbs. Both **Twinkling Titanites** in the Forest are for the sword.
- **Equip if found:** [Soul Arrow](step:03-forest-1-ballista), and the [Ring of Binding](step:01-betwixt-coffin) while you're hollow.
- **Swap when:** you own the Mace. It replaces the Dagger for good.
::::

::::loot{#moonlight-knight-loot-2 from=06-town-1 to=11-town-2}
- **Look for:** souls for [Carhillion](step:10-wharf-carhillion). You can already talk to him. Buy Great Heavy Soul Arrow (4,500) before the ship if you can.
- **Equip if found:** [Repair](step:10-wharf-ship) at the Wharf. Set it when you hold the sword.
- **Swap when:** Great Heavy Soul Arrow is yours. It takes the place of Soul Dart in boss fights.
- **Already yours:** the Silvercat Ring and the Clear Bluestone Ring. Tick those purchases without paying.
::::

::::loot{#moonlight-knight-loot-3 from=12-bastille-1 to=18-skeleton-lords}
- **Look for:** Twinkling Titanite from the knights in the prison. **McDuff** sells one **Faintstone** for 4,000. Leave it on his shelf until you hold the sword.
- **Equip if found:** [Ring of Blades](step:12-bastille-1-yard) for the Mace, [Havel's Ring](step:12-bastille-1-well), and [Great Soul Arrow](step:13-bastille-2-straid) in the tower.
- **Swap when:** you hold two strong arrows. Soul Dart then stays for the road only.
::::

::::loot{#moonlight-knight-loot-4 from=19-harvest-valley to=22-cathedral}
- **Look for:** Large Titanite Shards for the Mace, a Pharros' Lockstone, and the sword itself.
- **Equip if found:** the **Moonlight Greatsword**. Take the [Great Heavy arrows](db:spells/spell-great-heavy-soul-arrow) and the Mace with you as well.
- **Swap when:** you have it at +1 or better. It passes the Mace at once. Take the Ring of Blades off then: the sword's damage is nearly all magic.
::::

::::loot{#moonlight-knight-loot-5 from=23-shaded-woods to=29-freja}
- **Look for:** the **Lizard Staff**, which you can only get **during** the scorpion fight, and [Soul Spear](step:24-shaded-ruins-fog). One more Twinkling lies in the ruins and one in Tseldora.
- **Equip if found:** [Life Ring](step:23-shaded-woods-life-ring), [Soul Spear](step:24-shaded-ruins-fog) (40 Intelligence), Lion Mage set, [Clear Bluestone Ring+1](step:29-freja-duke).
- **Swap when:** your Intelligence is 40. Soul Spear replaces Great Soul Arrow for bosses. [Crystal Magic Weapon](db:spells/spell-crystal-magic-weapon) coats the blade before a long fight, but has only one cast.
::::

::::loot{#moonlight-knight-loot-6 from=30-grave-of-saints to=36-iron-passage}
- **Look for:** [Great Magic Weapon](db:spells/spell-great-magic-weapon) in the Gutter, with 3 casts. We don't know whether the waves gain from it too.
- **Equip if found:** [Chloranthy Ring](step:34-amana-1-first-hut).
- **Swap when:** nothing. The **Sword of Moonlight** in the Pit is lighter but clearly weaker (about 405 against 616 at the end). Keep it for the checklist, or as a spare when your sword wears out.
::::

::::loot{#moonlight-knight-loot-7 from=37-brume-1 to=45-aldias-keep}
- **Look for:** Twinkling Titanite in the Tower in Ash: seven or more. First the sword to +5, then the Staff of Wisdom.
- **Equip if found:** [Guiding Moonlight](step:42-castle-2-moonlight), [Southern Ritual Band+1](step:42-castle-2-passage), [Life Ring+1](step:42-castle-2-giant).
- **Swap when:** you own the band. Put it on at a bonfire, then fill the new slots.
::::

::::loot{#moonlight-knight-loot-8 from=46-aerie to=59-borrowed-stats}
- **Look for:** the last Twinkling for the staff.
- **Equip if found:** [Ring of Favor](step:48-memories-favor), [Crystal Soul Spear](step:54-eleum-1-spear), [Sorcery Clutch Ring](step:54-eleum-1-ladder).
- **Swap when:** a boss kills you in two hits. The Clutch ring lowers your physical defence, so take it off first.
::::

::::loot{#moonlight-knight-loot-9 from=60-bell-watch to=67-before-ng}
- **Look for:** spare shards and chunks for armour. Your weapons are done.
- **Equip if found:** nothing here beats what you wear.
- **Swap when:** never. The [upgrade step](step:65-smithing-limit) accepts your sword at **+5**, so the Mace needs no more stones.
::::

::::loot{#moonlight-knight-loot-10 from=68-r2-start to=85-champion-seal}
- **Look for:** nothing new for this build. The second playthrough is for the collection.
- **Equip if found:** a second **Moonlight Greatsword** lies in the same place, if you like to hold two. Players report strong results from an older version, but our data gives paired swings no waves and less damage.
- **Swap when:** the sword breaks in a long fight. The Sword of Moonlight or the Mace takes over.
::::

::::note{#moonlight-knight-note-betwixt-character for=01-betwixt-character}
Take the class **Sorcerer** and the gift **Silvercat Ring**. You need the ring for the jump to your sword.
::::

::::note{#moonlight-knight-note-forest-1-melentia for=03-forest-1-melentia}
**Fireball** is worth buying early. It needs no stats, and two early bosses that resist magic take it well.
::::

::::note{#moonlight-knight-note-forest-2-boss for=04-forest-2-boss}
**Soul Darts** and Soul Arrows from behind his legs. Keep the Mace for when they're gone.
::::

::::note{#moonlight-knight-note-town-1-smith for=06-town-1-smith}
**Mace to +3** first, then your **staff**. Both your Twinkling Titanites stay in the bag for the sword.
::::

::::note{#moonlight-knight-note-town-1-cat for=06-town-1-cat}
You own this ring already. Tick the purchase and keep the **6,700** souls for arrows and levels.
::::

::::note{#moonlight-knight-note-pursuer-boss for=07-pursuer-boss}
Shoot until your casts are gone, then the **Mace** in both hands: strikes hurt him more than usual.
::::

::::note{#moonlight-knight-note-heide-boss for=09-heide-boss}
Arrows first. When they run out, put the resin on the **Mace** and finish in both hands.
::::

::::note{#moonlight-knight-note-wharf-carhillion for=10-wharf-carhillion}
Buy **Great Heavy Soul Arrow** (4,500, 16 Intelligence) now if you can. It is your best hit for the boss on the ship.
::::

::::note{#moonlight-knight-note-wharf-chests for=10-wharf-chests}
**Twinkling Titanite** for the sword. The Dragon Bone is for boss weapons, so it's no use to you.
::::

::::note{#moonlight-knight-note-wharf-boss for=10-wharf-boss}
**Great Heavy Soul Arrow** after its long strings, darts in between. Magic takes no more than the usual third off, so you need no resin.
::::

::::note{#moonlight-knight-note-town-2-carhillion for=11-town-2-carhillion}
You start with the **Clear Bluestone Ring**, so buy no second one unless your checklist still shows it open. **Great Heavy Soul Arrow** first, Soul Orb Mass when souls are spare.
::::

::::note{#moonlight-knight-note-town-2-upgrade for=11-town-2-upgrade}
**Mace** and **staff** both to +3. Not more on either: your real weapon needs none of these shards.
::::

::::note{#moonlight-knight-note-bastille-1-mcduff for=12-bastille-1-mcduff}
He sells one **Faintstone** for 4,000. Leave it there until you hold the sword. **Twinkling** in the bag.
::::

::::note{#moonlight-knight-note-bastille-2-demon for=13-bastille-2-demon}
**Magic only.** It resists very little of that and shrugs off the Mace.
::::

::::note{#moonlight-knight-note-belfry-luna-gargoyles for=14-belfry-luna-gargoyles}
Weak to both your weapons. **Great Heavy Soul Arrow** at the one far off, the **Mace** in both hands at the near one.
::::

::::note{#moonlight-knight-note-sinners-rise-boss for=15-sinners-rise-boss}
**Magic** is her weakness. Put both strong arrows in your slots and let Lucatiel hold her.
::::

::::note{#moonlight-knight-note-copse-1-felkin for=16-copse-1-felkin}
You have 3 Faith, so he sends you away. Light the bonfire and leave the rest open: the stat reset much later settles him.
::::

::::note{#moonlight-knight-note-purgatory-chariot for=17-purgatory-chariot}
**Strong arrows** at the horse. The Mace loses some of its force on it, so step back rather than trade.
::::

::::note{#moonlight-knight-note-skeleton-lords-boss for=18-skeleton-lords-boss}
The one early boss for your **Mace**: bones take half as much again from it and lose half of all magic. Set [Fireball](db:spells/spell-fireball) in place of an arrow.
::::

::::note{#moonlight-knight-note-earthen-peak-gilligan for=20-earthen-peak-gilligan}
**Twinkling Titanite** for the sword. The bone is no use to you.
::::

::::note{#moonlight-knight-note-mytha-boss for=21-mytha-boss}
Magic loses half. Sword and **Mace** come out about even, so use the Mace in both hands and **Fireball** in her pauses.
::::

::::note{#moonlight-knight-note-mytha-spend for=21-mytha-spend}
Large Shards take the **Mace to +6**. Then Intelligence **30**: Carhillion has a gift for you at that number.
::::

::::note{#moonlight-knight-note-cathedral-knight for=22-cathedral-knight}
**Magic**: great arrows, and the moonlight sword if you made the early jump. It does about half as much again as the Mace here. No lightning, no resin.
::::

::::note{#moonlight-knight-note-shaded-ruins-ornifex for=24-shaded-ruins-ornifex}
This **Twinkling Titanite** goes into the sword: ten make +4.
::::

::::note{#moonlight-knight-note-shaded-ruins-najka for=24-shaded-ruins-najka}
No sword yet? Arrows from afar and the Mace. With it, wave in with **RT**, then **RB** cuts after a tail strike. She takes a third off magic, no more.
::::

::::note{#moonlight-knight-note-pharros-stallion for=26-pharros-stallion}
Tick it if you beat it on the early trip. If not, **moonlight and magic** lose over a third here, and Fireball less than a quarter. Mix them.
::::

::::note{#moonlight-knight-note-tseldora-1-crystals for=27-tseldora-1-crystals}
**Twinkling** for the sword. The Slab and Chunks of this area are nothing your sword can use.
::::

::::note{#moonlight-knight-note-tseldora-1-keepers for=27-tseldora-1-keepers}
Waves and arrows at the knight. The two casters take half off magic, but the sword still beats your Mace on them. No sword yet? Mace.
::::

::::note{#moonlight-knight-note-tseldora-2-ring for=28-tseldora-2-ring}
You own the **Silvercat Ring** and need only the **boots**. Made the jump already? Tick this.
::::

::::note{#moonlight-knight-note-tseldora-2-jump for=28-tseldora-2-jump}
This is your weapon. Got it now? Go to [Wake the moonlight](step:moonlight-knight-infuse) straight after. Got it early? Tick this.
::::

::::note{#moonlight-knight-note-freja-boss for=29-freja-boss}
This boss takes more than half off magic. Bring the **Mace at +6**: below 40 Intelligence it beats the sword, and from there they're even.
::::

::::note{#moonlight-knight-note-grave-of-saints-apostle for=30-grave-of-saints-apostle}
Half of all magic is lost, but the **sword** still beats your Mace. Cuts with **RB** rather than spells.
::::

::::note{#moonlight-knight-note-black-gulch-rotten for=32-black-gulch-rotten}
**Sword** in both hands. It dislikes cuts, and magic loses only the usual third.

:::plan
Throw a wave with **RT** over the fire patches and let it come to you.
:::
::::

::::note{#moonlight-knight-note-exiles-pit for=33-exiles-pit}
The **Sword of Moonlight** is for your checklist. Yours hits much harder.
::::

::::note{#moonlight-knight-note-exiles-restock for=33-exiles-restock}
You need no bow. **Waves** and Great Heavy Soul Arrow answer the casters. Carry Amber Herbs instead of arrows.
::::

::::note{#moonlight-knight-note-amana-2-demon for=35-amana-2-demon}
One of your best targets: it hardly resists magic. **Soul Spear** three times, then waves.
::::

::::note{#moonlight-knight-note-iron-passage-demon for=36-iron-passage-demon}
It takes almost half off magic, yet the **sword** still beats the Mace. Its glow burns close by, so send waves from outside it.
::::

::::note{#moonlight-knight-note-brume-1-dance for=37-brume-1-dance}
Three **Twinkling Titanite** here, and more in the next rooms. Five of them take the sword from +4 to **+5**.
::::

::::note{#moonlight-knight-note-alonne-knight for=38-alonne-knight}
**Soul Spears** while he walks up, then single cuts with **RB** in both hands. RT is slow, so keep it for when he walks off.
::::

::::note{#moonlight-knight-note-iron-keep-1-upstairs for=39-iron-keep-1-upstairs}
**Twinkling Titanite**. Is the sword +5? Then this one goes to the Staff of Wisdom.
::::

::::note{#moonlight-knight-note-iron-keep-1-prince for=39-iron-keep-1-prince}
**Magic** is right for him: lightning and fire aren't. Soul Spears, waves, cuts.
::::

::::note{#moonlight-knight-note-iron-keep-2-king for=40-iron-keep-2-king}
**Soul Spears** and waves from the middle of the platform. The sword reaches his fists too.
::::

::::note{#moonlight-knight-note-castle-1-riders for=41-castle-1-riders}
**Soul Spears** at the archer, who hardly resists magic. Then sword and waves for the other.
::::

::::note{#moonlight-knight-note-castle-2-moonlight for=42-castle-2-moonlight}
**Guiding Moonlight** needs 45 Intelligence and two slots. The Slab is nothing your sword can use.
::::

::::note{#moonlight-knight-note-castle-2-passage for=42-castle-2-passage}
Put the **Southern Ritual Band+1** on at a bonfire and fill the new slots. The Twinkling is for the staff.
::::

::::note{#moonlight-knight-note-castle-2-mirror for=42-castle-2-mirror}
**Moonlight** works, but the front shield may send it back.

:::plan
Cut and wave from his side, never into the mirror.
:::
::::

::::note{#moonlight-knight-note-crypt-knight for=43-crypt-knight}
He takes almost half off magic. The **sword** still does half as much again as your Mace, so stay with it and expect a long fight.
::::

::::note{#moonlight-knight-note-aldias-keep-boss for=45-aldias-keep-boss}
**Guiding Moonlight** or Soul Spears while it hangs on the cage, waves at its feet.
::::

::::note{#moonlight-knight-note-memories-boss for=48-memories-boss}
**Sword** at his ankles, Soul Spears when he steps away.
::::

::::note{#moonlight-knight-note-shulva-2-sentinels for=50-shulva-2-sentinels}
The step names strikes and lightning, but your **sword** beats your Mace here too. Waves at the first one before it reaches you.
::::

::::note{#moonlight-knight-note-shulva-3-elana for=51-shulva-3-elana}
She is weakest to **magic**: the fight you're built for. Guiding Moonlight at once, then Soul Spears.
::::

::::note{#moonlight-knight-note-shulva-3-sinh for=51-shulva-3-sinh}
Waves wear the sword faster, and this one eats durability. **Spells first**, then plain **RB** cuts. Repair Powder in the bag, Mace as a spare.
::::

::::note{#moonlight-knight-note-fume-2-boss for=53-fume-2-boss}
The step asks for plain damage. Yours is moonlight, and even with almost half lost it beats your Mace clearly. Take single-slot spells, more of them.
::::

::::note{#moonlight-knight-note-eleum-1-roof for=54-eleum-1-roof}
You own **Soul Greatsword** already, from Carhillion. A second copy in a second slot doubles its casts.
::::

::::note{#moonlight-knight-note-eleum-1-aava for=54-eleum-1-aava}
**Waves** from the side, Soul Spears when she runs off. She takes a little over a third off magic.
::::

::::note{#moonlight-knight-note-eleum-3-king for=56-eleum-3-king}
He takes almost half off magic. The **sword** is still your best weapon. Keep the spears for him, not for the knights.
::::

::::note{#moonlight-knight-note-frigid-boss for=57-frigid-boss}
**Sword** and Soul Spears on both. Magic loses a third on them, which is normal for you.
::::

::::note{#moonlight-knight-note-dark-chasm-prep for=58-dark-chasm-prep}
You don't need lightning in here. The last boss takes no more than the usual third off **magic**.
::::

::::note{#moonlight-knight-note-dark-chasm-boss for=58-dark-chasm-boss}
**Soul Spears** when it appears far off, sword when it comes close. It resists dark, not magic.
::::

::::note{#moonlight-knight-note-borrowed-stats-first for=59-borrowed-stats-first}
You have the Intelligence, you lack only Faith. At **level 142** set Intelligence **30**, Faith **35** and Attunement **18**, and leave everything else as it is. The sword still works.

Below 142, take the missing points off Vigor. Note your present numbers first.
::::

::::note{#moonlight-knight-note-borrowed-stats-second for=59-borrowed-stats-second}
Back to these at **level 142**: Vigor **45**, Endurance **20**, Vitality **8**, Attunement **30**, Strength **18**, Dexterity **18**, Adaptability **3**, Intelligence **50**, Faith **3**. Then set your spells again.
::::

::::note{#moonlight-knight-note-old-souls-1-first for=61-old-souls-1-first}
**Magic** is still her weakness. Guiding Moonlight or a Soul Spear for her, waves for the two casters.
::::

::::note{#moonlight-knight-note-old-souls-2-first for=62-old-souls-2-first}
**Soul Spears** first, then waves and cuts at his fists.
::::

::::note{#moonlight-knight-note-old-souls-3-darklurker for=63-old-souls-3-darklurker}
**Magic** again. Leave any dark or resin at home.
::::

::::note{#moonlight-knight-note-old-souls-3-freja for=63-old-souls-3-freja}
This time the **sword** beats the Mace, though half its magic is lost. Cuts at a head, no long spells.
::::

::::note{#moonlight-knight-note-dragon-and-king-vendrick for=64-dragon-and-king-vendrick}
**Soul Spears** from range, **RT** waves as he turns. Never trade hits with him.
::::

::::note{#moonlight-knight-note-dragon-and-king-dragon for=64-dragon-and-king-dragon}
**Waves** at his feet and Soul Spears when he lands. A third is lost, as usual.
::::

::::note{#moonlight-knight-note-smithing-limit for=65-smithing-limit}
The **Moonlight Greatsword at +5** counts as a weapon at its limit. Then this is done already.
::::

::::note{#moonlight-knight-note-smithing-mcduff for=65-smithing-mcduff}
Your weapons want no more stones, and the Staff of Wisdom gains nothing from one. Infuse **spares**.
::::

::::note{#moonlight-knight-note-throne-ready for=66-throne-ready}
Magic is strongest in the first fight and loses almost half in the other two. Bring **single-slot spells**, and don't empty them early.
::::

::::note{#moonlight-knight-note-throne-smelter for=66-throne-smelter}
**Sword** and waves. Save the Soul Spears.
::::

::::note{#moonlight-knight-note-throne-nashandra for=66-throne-nashandra}
The step prefers lightning or strikes. Your **sword** still beats your Mace here by a good bit.
::::

::::note{#moonlight-knight-note-throne-aldia for=66-throne-aldia}
**Sword**: it cuts, which works, and strikes don't. Soul Spears in the long opening.
::::

::::note{#moonlight-knight-note-r2-start-giant for=68-r2-start-giant}
**Soul Spears** and waves from outside his stamps.
::::

::::note{#moonlight-knight-note-r2-start-pursuer for=68-r2-start-pursuer}
**Sword** in both hands. You don't need the Mace for him any more.
::::

::::note{#moonlight-knight-note-r2-wharf-sentry for=69-r2-wharf-sentry}
**Magic**, not resin. Spears first, then cuts.
::::

::::note{#moonlight-knight-note-r2-bastille-demon for=70-r2-bastille-demon}
**Magic** and cuts: he resists little of either.
::::

::::note{#moonlight-knight-note-r2-bastille-sinner for=70-r2-bastille-sinner}
**Guiding Moonlight** at the start, spears for the casters.
::::

::::note{#moonlight-knight-note-r2-copse-chariot for=71-r2-copse-chariot}
**Soul Spears** at the horse.
::::

::::note{#moonlight-knight-note-r2-copse-lords for=71-r2-copse-lords}
**Mace** in both hands: it still beats the sword on bones.
::::

::::note{#moonlight-knight-note-r2-peak-mytha for=72-r2-peak-mytha}
Half of all magic is lost, but the **sword** passes the Mace now.
::::

::::note{#moonlight-knight-note-r2-tseldora-stallion for=73-r2-tseldora-stallion}
**Sword** and waves. Over a third is lost, so save the spears.
::::

::::note{#moonlight-knight-note-r2-tseldora-keepers for=73-r2-tseldora-keepers}
**Sword** for all three. Spears only at the knight.
::::

::::note{#moonlight-knight-note-r2-tseldora-freja for=73-r2-tseldora-freja}
**Sword**. More than half is lost, and it still beats the Mace.
::::

::::note{#moonlight-knight-note-r2-gutter-rotten for=74-r2-gutter-rotten}
**Cuts** with **RB**, waves over the fire.
::::

::::note{#moonlight-knight-note-r2-passage-demon for=75-r2-passage-demon}
**Waves** from outside its glow. Almost half is lost.
::::

::::note{#moonlight-knight-note-r2-fume-knight for=76-r2-fume-knight}
**Sword**, not the Mace. A long fight again.
::::

::::note{#moonlight-knight-note-r2-keep-prince for=77-r2-keep-prince}
**Magic**, all of it.
::::

::::note{#moonlight-knight-note-r2-keep-king for=77-r2-keep-king}
**Soul Spears** and waves.
::::

::::note{#moonlight-knight-note-r2-castle-riders for=78-r2-castle-riders}
**Soul Spears** at the archer.
::::

::::note{#moonlight-knight-note-r2-castle-mirror for=78-r2-castle-mirror}
Cut and wave from his **side**.
::::

::::note{#moonlight-knight-note-r2-crypt-velstadt for=79-r2-crypt-velstadt}
**Sword**. Almost half is lost, as before.
::::

::::note{#moonlight-knight-note-r2-crypt-vendrick for=79-r2-crypt-vendrick}
**Magic** is on his list. Spears from range, then waves.
::::

::::note{#moonlight-knight-note-r2-aldia-drake for=80-r2-aldia-drake}
**Soul Spears** while it hangs on the cage.
::::

::::note{#moonlight-knight-note-r2-shulva-first for=81-r2-shulva-first}
**Sword** and waves, no Mace needed.
::::

::::note{#moonlight-knight-note-r2-eleum-1-aava for=82-r2-eleum-1-aava}
**Waves** from the side.
::::

::::note{#moonlight-knight-note-r2-eleum-2-king for=83-r2-eleum-2-king}
Keep the **spears** for the king.
::::

::::note{#moonlight-knight-note-r2-throne-check for=84-r2-throne-check}
Bring **single-slot spells** and two Repair Powder. The last two fights take almost half off magic.
::::

::::note{#moonlight-knight-note-r2-throne-smelter for=84-r2-throne-smelter}
**Sword** and waves. Save spells.
::::

::::note{#moonlight-knight-note-r2-throne-nashandra for=84-r2-throne-nashandra}
**Sword**, then your spears.
::::

::::note{#moonlight-knight-note-r2-throne-aldia for=84-r2-throne-aldia}
**Cuts** when his fire is out.
::::

:::step{#moonlight-knight-mace kind=prep priority=recommended est=4m after=03-forest-1-flask before=04-forest-2 grants="A weapon that doesn't run out of casts" ifSkipped="You go on with the Dagger, which does very little"}
### Buy a Mace from Lenigrast
1. Raise Strength to **6**. In both hands that's enough.
2. Buy a **Mace** from **Lenigrast** in Majula for **1,200 souls**. No key yet? Finish [his key](step:02-majula-key) first.
3. Put it in your right hand and keep the staff in the left. **Tap Y** to swing it with both hands.

This Mace stays with you all game. Your first shards go into it, and the next into the staff.

Done when: you hold the **Mace**, or you're saving for it and will buy it on your next visit.
:::

:::step{#moonlight-knight-pack kind=prep priority=recommended est=10m at="Majula" after=19-harvest-valley-rest before=20-earthen-peak grants="The best odds on an early trip for your main weapon, about nine hours sooner" ifSkipped="You take the same sword later, on the shared route"}
### Pack for the moonlight trip
From Harvest Valley you can reach your sword now, long before the shared route does. The trip has one hard boss and one risky jump.

1. **Stats:** 9 Strength, 18 Dexterity, 18 Intelligence or more, and about **1,000 health**, which is 18 Vigor.
2. **[Silvercat Ring](db:rings/ring-silvercat-ring):** without it the jump kills you. You also need **Flying Feline Boots** (6,000 souls, [Shalquoir](step:28-tseldora-2-ring)). The boss on the way pays for them, so buy them just before the jump.
3. **1 Pharros' Lockstone** as a reserve, **2 Homeward Bones**, some **Poison Moss**.
4. **Spells:** Great Heavy Soul Arrow, Great Soul Arrow, Fireball. Bring your **Amber Herbs**.
5. **Staff at +3**, better +6. Chloanne sells Large Titanite Shards.
6. **Armour:** compare the **magic defence** number and wear the highest that stays under 70% load.
7. Keep your **Twinkling Titanite**, and leave **6,000 souls** for the infusion if you can.

Done when: you have the ring, the stats and a Lockstone, or you choose the later way. Then skip these steps and go on to the windmill.
:::

::::step{#moonlight-knight-door kind=story priority=recommended est=14m at="The Sun Altar bonfire, Harvest Valley" after=moonlight-knight-pack before=20-earthen-peak ifSkipped="You enter the Doors of Pharros later, from the other side"}
### Slip into the Doors of Pharros
1. Rest at **The Sun Altar**. Walk back over the wooden bridge to the boarded caves by the gate. Go up to the tunnel on the **upper level**. Walk about 10 metres straight on past the corpse where you found [Dark Hail](step:19-harvest-valley-hail), to the dead end. Press **A** there. It works in both directions and needs no key.
2. You come out at the low end of a big flooded hall. Find the **ladder** in this cave and climb it.
3. Take the narrow ledge on the **left** to two wooden chests: a ring and **5 Pharros' Lockstones**. [The shared step](step:26-pharros-gower) describes them. Tick it.
4. Follow the small steps up to **Ordeal's End** and [Gavlan](step:26-pharros-gavlan). Light it and rest. Tick Gavlan's step once you've talked to him.

:::threats
- Rats build up poison, and small hammer guards block the way.
- One huge guard has about **4,600** health.
- Floor plates fire axes. Every stone face down here is a trap for you now.
:::

:::plan
1. Run past the huge guard to the ladder. Beating him gains you nothing.
2. Shoot the small guards one by one from the top of the ladder.
3. Run along the ledge: a guard at the end pushes spikes out of the wall.
:::

Done when: **Ordeal's End** is lit. In trouble? Use a Homeward Bone. Nothing is lost.
::::

::::step{#moonlight-knight-horse kind=boss priority=recommended est=18m at="Fog door beside Ordeal's End" after=moonlight-knight-door before=20-earthen-peak ifSkipped="You meet it in the Doors of Pharros part, with about 15 more levels"}
### Beat the :spoiler[Crystal Stallion] early
[Boss card](db:bosses/boss-fight-crystal-stallion). It has **4,570** health and you fight alone. Read [the shared step](step:26-pharros-stallion) for its attacks.

1. Spend your souls first, but keep the 6,000 at home in your head: a death here costs you what you carry.
2. It takes about a third less from magic, and less than a quarter off fire. **Great Heavy Soul Arrow still hits hardest.** Use Fireball when you need a quick throw.
3. By our numbers, two hits out of three from your three spells are enough.

:::threats
- Its magic can take most of your health at once.
- It crosses the room faster than you can cast a second spell.
:::

:::plan
1. Let it charge past, turn, and send **one** heavy arrow while it brakes. Then get ready to roll again.
2. If it stays close, walk round its shoulder and hit it with the Mace in both hands.
3. When it gathers light, run away sideways. Don't trade.
4. Out of casts? Eat an Amber Herb right after a charge.
:::

Done when: it is dead and the shared step is ticked. You have a **Twinkling Titanite**, a Palestone and 23,000 souls. **After about six tries, stop**, and come back on the shared route with a stronger character.
::::

::::step{#moonlight-knight-road kind=story priority=recommended est=12m at="Ordeal's End bonfire" after=moonlight-knight-horse before=20-earthen-peak ifSkipped="You walk this road later"}
### Climb to Mercenary Campsite
1. Rest, then cross the empty arena to the room behind it. The **Rat King** sits there. **Never hit him.**
2. Go on into the first hall. Is the door from his room shut? Put **1 Lockstone** in the stone face there.
3. Find the **spiral stairs** beside the hall and climb them. Follow the corridor past a broken fountain.
4. Light **Mercenary Campsite** on the left. Tick [the shared step](step:26-pharros-out).

:::threats
- A crystal horse (1,550 health), a hammer guard and an axe thrower wait in the corridor.
- About five bird-masked soldiers and archers hold the camp.
:::

:::plan
1. Shoot from the top of the stairs, and drop back round the corner when the horse comes.
2. You need only the bonfire. Run for it if the way is clear.
:::

**Still a wall of mist?** Then this road isn't open to you yet. Warp to Majula and go on with the windmill. The horse stays dead, and you jump in the crystal cave part.

Done when: **Mercenary Campsite** is lit, or you've found the road shut and turned back.
::::

:::step{#moonlight-knight-jump kind=collect priority=recommended est=16m at="Mercenary Campsite" after=moonlight-knight-road before=20-earthen-peak learn="hb:13-hazards#falling" grants="The Moonlight Greatsword" ifSkipped="You take it on the shared route" verify="The health the landing costs is our estimate. To be confirmed while playing."}
### Jump for the Moonlight Greatsword
1. Warp to Majula. Buy **Flying Feline Boots** from **Shalquoir** for **6,000** souls. Then spend the rest, down to the 6,000 for the infusion. A miss kills you, and those would lie at the bottom. Rather safe? Spend them too, and infuse later.
2. Wear the **Silvercat Ring and the boots**, and take off other heavy gear. We estimate that the landing costs about 800 health with both. With the ring alone it can kill you. Go back to **Mercenary Campsite** and **heal to full**.
3. Do the shared steps now: [find the edge](step:28-tseldora-2-line), then [jump and grab the sword](step:28-tseldora-2-jump). They tell you what you must see below you before you step off.
4. The crystal horse beside the sword has 1,860 health. Don't fight it. Grab the sword and use a **Homeward Bone**.
5. Tick those steps and [the ring](step:28-tseldora-2-ring) as well.

**Go no further into Tseldora today.** Stay out of the house across the zip line: two men you know fight there later, and you want that to happen on the shared route.

Done when: you own the **Moonlight Greatsword**, or you've decided to try again on the shared route.
:::

:::step{#moonlight-knight-infuse kind=prep priority=recommended est=8m at="Lenigrast in Majula, then McDuff's Workshop" after=moonlight-knight-jump before=20-earthen-peak learn="hb:05-upgrades#infusions" grants="About 60% more damage than the bare sword" ifSkipped="The sword stays weaker than your Mace in some fights"}
### Wake the moonlight
No sword yet? Leave this open and do it right after the jump.

1. Warp out from the camp's bonfire, or use a Homeward Bone.
2. Let **Lenigrast** raise the sword: **1**, **2** and **3 Twinkling Titanite** for +3, about 4,400 souls in all. The fourth step takes 4 more. With the horse's you may own nine or ten. Ten is exactly +4.
3. Go to **McDuff's Workshop**. Buy his **Faintstone** for **4,000** and infuse the sword with magic for **2,000**.
4. Take the Faintstone, not a **Magic Stone**. Despite its name, that one makes this sword **weaker** than no stone at all.
5. Short of souls? Infuse first, upgrade after.
6. Go back to **The Sun Altar** and carry on with the windmill.

**What stays open for later:** in the Doors of Pharros, every step before the chests. That's phase 26. Then all of phase 27. In phase 28 you start at [Cromwell's hall](step:28-tseldora-2-cromwell).

Done when: the sword is **+3** or better and infused with magic, or you've noted what is missing.
:::

:::step{#moonlight-knight-gift kind=collect priority=recommended est=3m at="Carhillion in Majula" after=21-mytha-spend before=22-cathedral grants="Soul Greatsword, 20 parts before you'd buy it" ifSkipped="You get the same gift when you change your stats much later"}
### Show Carhillion your 30 Intelligence
1. Raise your own Intelligence to **30**, without rings.
2. Talk to **Carhillion** until he repeats himself. He gives you [Soul Greatsword](db:spells/spell-soul-greatsword), a wide sweep with 5 casts.
3. Set it at a bonfire. Use it like a sword stroke, close to the enemy.

Done when: you own **Soul Greatsword**, or you're below 30 and will come back.
:::

:::step{#moonlight-knight-lizard kind=collect priority=recommended est=5m at="The scorpion's arena" after=24-shaded-ruins-tark before=24-shaded-ruins-najka grants="About a tenth more spell damage than your first staff, and the gap grows" ifSkipped="You keep the Sorcerer's Staff"}
### Get the Lizard Staff during the fight
Read this before you enter the fog, then play [the boss step](step:24-shaded-ruins-najka).

1. A body with the **Lizard Staff** (18 Intelligence) hangs in the pale leaning tree in the **back left** corner. Only the boss can break that tree.
2. Stand behind it when she dives or strikes, then step aside. Pick the staff up once she is dead. If the tree still stands then, you go without.
3. Give it your next Titanite Shards: **+3**, then **+6** with Large ones.
4. Leave the first staff in your bag.

Done when: the **Lizard Staff** is in your left hand, or she died with the tree standing and you go on without it.
:::

:::step{#moonlight-knight-last-upgrade kind=prep priority=recommended est=5m at="Lenigrast in Majula" after=38-alonne-trade before=39-iron-keep-1 grants="The sword's last level" ifSkipped="You do about 7% less damage"}
### Bring the sword to +5
1. The Tower in Ash gave you at least seven **Twinkling Titanite**. The step to +4 takes four and the step to +5 takes **five**.
2. Let **Lenigrast** do it: about 2,600 souls for the last one.
3. Still short? Iron Keep has two more, close to its entrance.

Done when: the sword is **+5**, or you've counted what is missing.
:::

:::step{#moonlight-knight-wisdom kind=prep priority=recommended est=5m at="Straid's Cell bonfire" after=41-castle-1-trade before=42-castle-2 grants="The best staff for sorceries" ifSkipped="You keep the Lizard Staff, which stays good"}
### Buy the Staff of Wisdom
1. **Straid** sells the **Staff of Wisdom** for **10,000 souls** now that the Shrine of Winter is open.
2. It needs **45 Intelligence**. Below that, keep the Lizard Staff in your hand.
3. Upgrade it with Twinkling Titanite. Even at +0 it casts a little harder than your Lizard Staff at +6.
4. Don't infuse it. By our numbers a magic infusion changes nothing on this staff.
5. Buy it after your levels, not before: the sword does most of your damage.

Done when: you own the staff, or you've decided to save the souls.
:::
