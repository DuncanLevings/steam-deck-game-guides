---
id: sorcerer
title: "Sorcerer"
summary: "Kills from a distance with soul arrows and spears. Safe on the road and strong against bosses, but frail, and out of casts if you waste them."
sources:
  - { title: "TrueArchery's sorcerer guide for the unmodded game, used as a base for the stat order", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=926954970" }
  - { title: "Seeker of Fire mod page. The plan itself is ours, calculated from the mod's 2.1.6 data and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/978" }
online: "Level 21, when you set Great Heavy Soul Arrow from the Wharf"
stages:
  - { id: early, title: "Soul arrows", from: "level 1" }
  - { id: mid,   title: "Soul Spear", from: "level 51" }
  - { id: late,  title: "Staff of Wisdom", from: "level 101" }
goals:
  - id: sorcerer-attunement-20
    kind: other
    target: "Attunement 20"
    by: "10-wharf"
    unlocks: "Four spell slots, and a fifth with your gift ring"
  - id: sorcerer-int-30
    kind: other
    target: "Intelligence 30"
    by: "18-skeleton-lords"
    unlocks: "[Soul Greatsword](db:spells/spell-soul-greatsword) as a gift from Carhillion"
    steps: [sorcerer-gift]
  - id: sorcerer-int-40
    kind: other
    target: "Intelligence 40"
    by: "24-shaded-ruins"
    unlocks: "[Soul Spear](db:spells/spell-soul-spear)"
    steps: [sorcerer-spear]
  - id: sorcerer-staff
    kind: item
    target: "**Lizard Staff** at +6, infused with magic"
    by: "29-freja"
    unlocks: "Your staff for the middle of the game"
    steps: [sorcerer-lizard]
  - id: sorcerer-wisdom
    kind: item
    target: "**Staff of Wisdom** at +3"
    by: "44-captive"
    unlocks: "The best staff for sorceries"
    steps: [sorcerer-staff-of-wisdom]
  - id: sorcerer-int-50
    kind: other
    target: "Intelligence 50"
    by: "42-castle-2"
    unlocks: "[Crystal Soul Spear](db:spells/spell-crystal-soul-spear) later, at 48"
gear:
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff, +3 and then +6", via: "You start with it", fallback: "The second one from the [Forest](step:04-forest-2-roof)" }
      - { stage: mid, item: "Lizard Staff, magic, +6", via: "step:sorcerer-lizard", fallback: "Sorcerer's Staff at +6. Infuse that one if you never find the other" }
      - { stage: late, item: "Staff of Wisdom, +3 and then +5", via: "step:sorcerer-staff-of-wisdom", fallback: "Lizard Staff, magic, +6 or better" }
  - slot: Backup weapon
    tiers:
      - { stage: early, item: "Mace in both hands (6 Strength, 5 Dexterity)", via: "step:sorcerer-mace", fallback: "The Dagger you start with" }
      - { stage: mid, item: "Mace at +6", via: "step:sorcerer-mace", fallback: "The free Mace in [Huntsman's Copse](step:16-copse-1-wood)" }
      - { stage: late, item: "Mace at +10, in one hand from 12 Strength", via: "step:65-smithing-limit", fallback: "The same Mace at +6" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in", via: "You wear them", fallback: "Anything that keeps you under 70% load" }
      - { stage: mid, item: "Lion Mage robe, cuffs and skirt", via: "step:24-shaded-ruins-mage", fallback: "Your first robes" }
      - { stage: late, item: "The heaviest set that keeps you under 70% load", via: "Whatever you have found", fallback: "Lion Mage set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Southern Ritual Band, [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Ring of Binding](db:rings/ring-ring-of-binding), [Blue Seal](db:rings/ring-blue-seal)", via: "The first is your gift, the second you start with", fallback: "[Havel's Ring](db:rings/ring-havels-ring) for more load" }
      - { stage: mid, item: "Southern Ritual Band, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Spell Quartz Ring](db:rings/ring-spell-quartz-ring), [Life Ring](db:rings/ring-life-ring)", via: "step:23-shaded-woods-life-ring", fallback: "[Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring)" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:54-eleum-1-ladder", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor) instead of the Clutch ring if you get hit often" }
---

::::play{#sorcerer-play}
- **The idea:** kill things before they reach you. Your damage comes from Intelligence and your staff. Your Mace is only for finishing.
- **Start:** choose the class **Sorcerer** and the gift **Southern Ritual Band**. It gives one more spell slot, and in this version it exists only as a gift.
- **What you can rely on:** the base arrows have many casts here, 35 for [Soul Dart](db:spells/spell-soul-dart) and 30 for [Soul Arrow](db:spells/spell-soul-arrow). **Amber Herbs** give casts back in the field.
- **Slots:** 16 Attunement gives three, 20 four, 25 five, 30 six, 40 seven and 50 eight. The ring adds one more.
- **The same spell twice** is allowed when you own two copies. That is how you get more spears.
- **Resisted damage:** once you own Soul Spear, your strong spells hit harder than the Mace even on bosses that shrug off half of them. What changes is how fast your casts run out. Before that, the Mace wins on such bosses.
- **Honest warning:** you're weak in tight rooms, in ambushes and against bosses who run at you. Nobody has played this plan. The numbers are calculated.
::::

::::play{#sorcerer-play-early stage=early}
- **Hotbar:** staff in one hand, Mace in the other. Soul Dart, Soul Arrow, [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Fireball](db:spells/spell-fireball), later [Great Soul Arrow](db:spells/spell-great-soul-arrow) and [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow).
- **In a fight:** lock on, shoot, step back, shoot. One dart pulls one enemy. When two come, retreat through a door and take them one at a time. Finish a wounded enemy with the Mace: **tap Y** for both hands.
- **Positioning and defence:** keep a clear way behind you. Cast **after** an enemy's swing, never during it. Heavy arrows are slow, so use them from far away.
- **Bosses:** heavy arrows first, small arrows when it moves a lot. Call the ally each step names. They hold the boss while you shoot.
- **Easy for you:** :spoiler[the Covetous Demon, the Belfry Gargoyles and the Lost Sinner] take only 15% off your magic.
- **Hard for you:** :spoiler[the Skeleton Lords and Mytha] take half off. Both are weak to Fireball, and to the Mace.
- **Watch out for:** running dry. If half your casts are gone and the boss isn't at half health, slow down and use the Mace on openings.
::::

::::play{#sorcerer-play-mid stage=mid}
- **Hotbar:** [Soul Spear](db:spells/spell-soul-spear) (3 casts), [Soul Greatsword](db:spells/spell-soul-greatsword) (5), Great Heavy Soul Arrow (10), Great Soul Arrow (15), Soul Arrow (30).
- **In a fight:** the cheap arrow for ordinary enemies, the heavy one for armour. When several run at you, Soul Greatsword sweeps them all at once.
- **Positioning and defence:** a spear passes through enemies in a line. Back down a corridor and let them queue up.
- **Bosses:** open with spears, go on with heavy arrows. Keep one spear for the last part of the fight.
- **Bring fire too:** :spoiler[Freja] takes 55% off magic. Shoot the heads only, use Fireball, and don't waste spears on the spiders.
- **Watch out for:** people you can talk to. Look where you aim: a stray spell can turn a merchant against you.
::::

::::play{#sorcerer-play-late stage=late}
- **Hotbar:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear), two copies of Soul Spear, Soul Greatsword, Great Heavy Soul Arrow, Great Soul Arrow, Soul Arrow. Add [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass) when a slot is free.
- **In a fight:** the same as before. You have enough casts to use strong arrows on ordinary enemies.
- **Positioning and defence:** set the Soulmass before the fog. It flies by itself once an enemy is near, while you roll.
- **Bosses:** soulmass, then the crystal spear, then the others. Eat a herb only after a long swing. [Guiding Moonlight](db:spells/spell-guiding-moonlight) costs two slots for two casts, so it's for fun.
- **Resisted, by almost half:** :spoiler[the Aged Smelter Demon, Velstadt, the Fume Knight, the Burnt Ivory King, Nashandra and Aldia]. Bring **ten Amber Herbs** and fill every slot with casts, not with help spells.
- **The knight with the mirror shield:** :spoiler[the Mirror Knight] can throw spells back in the base game. Cast from his side or right after his swing.
- **Later playthrough:** bosses have more health and your casts don't grow. Buy herbs, use both copies of the spear and let allies fight. **Leave the :spoiler[Company of Champions] to another character if you can:** no help, a fifth less damage and the same number of casts make this the wrong build for it.
::::

::::bracket{#sorcerer-b-01-20 stage=early levels="1–20" after=03-forest-1}
- **Attributes:** Attunement **16**, Intelligence **16**, Vigor **10**, Strength **6**, Faith **3**. Leave the rest: Endurance 7, Vitality 4, Dexterity 8, Adaptability 3.
- **Spells:** [Soul Dart](db:spells/spell-soul-dart), [Soul Arrow](db:spells/spell-soul-arrow), [Fireball](db:spells/spell-fireball) with the flame from [Things Betwixt](step:01-betwixt-cave-2).
- **Gear check:** both rings on, Mace bought, staff at +1 or better.
::::

::::bracket{#sorcerer-b-21-35 stage=early levels="21–35" after=07-pursuer}
- **Attributes:** Attunement **20**, Intelligence **23**, Vigor **14**.
- **Spells:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) once you reach the Wharf, then [Great Soul Arrow](db:spells/spell-great-soul-arrow) in the Bastille.
- **Gear check:** staff at +3 before the Mace gets anything.
::::

::::bracket{#sorcerer-b-36-50 stage=early levels="36–50" after=15-sinners-rise}
- **Attributes:** Intelligence **33**, Vigor **19**.
- **Spells:** [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) from the Copse, the area after this, and [Soul Greatsword](db:spells/spell-soul-greatsword) as a gift at 30.
- **Gear check:** Mace at +3 for the :spoiler[Skeleton Lords], staff at +6 as soon as Large Titanite allows.
::::

::::bracket{#sorcerer-b-51-62 stage=mid levels="51–62" after=22-cathedral}
- **Attributes:** Intelligence **40**, Vigor **22**, Endurance **9**.
- **Spells:** [Soul Spear](db:spells/spell-soul-spear) once you reach the Shaded Ruins.
- **Gear check:** the Faintstone in your bag, Large Titanite saved for the next staff.
::::

::::bracket{#sorcerer-b-63-80 stage=mid levels="63–80" after=30-grave-of-saints}
- **Attributes:** Attunement **25**, Intelligence **45**, Vigor **28**, Endurance **11**.
- **Gear check:** Lizard Staff at +6 with a magic infusion, [Life Ring](db:rings/ring-life-ring), Lion Mage set.
::::

::::bracket{#sorcerer-b-81-100 stage=mid levels="81–100" after=39-iron-keep-1}
- **Attributes:** Intelligence **50**, Attunement **30**, Vigor **38**.
- **Gear check:** Twinkling Titanite from the Tower in Ash saved for the Staff of Wisdom.
::::

::::bracket{#sorcerer-b-101-120 stage=late levels="101–120" after=48-memories}
- **Attributes:** Vigor **45**, Endurance **18**, Vitality **10**.
- **Spells:** a second Soul Spear from Agdayne.
- **Gear check:** Staff of Wisdom at +3, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#sorcerer-b-121-142 stage=late levels="121–142" after=59-borrowed-stats-check}
- **Attributes:** Attunement **40**, Vigor **50**, Endurance **20**, Vitality **15**.
- **Spells:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear), [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass).
- **The stat reset:** at level 142, change back to exactly this: Vigor **50**, Endurance **20**, Vitality **15**, Attunement **40**, Strength **6**, Dexterity **8**, Adaptability 3, Intelligence **50**, Faith **3**. A level more or less comes from Vitality.
- **Gear check:** Staff of Wisdom at +5, [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring).
::::

::::bracket{#sorcerer-b-143-167 stage=late levels="143–167" after=67-before-ng}
- **Attributes:** Attunement **50**, Strength **12**, Intelligence **54**, Vitality **20**.
- **Gear check:** the Mace works in one hand now. 20 Vitality carries about 68, so stay under **47**.
::::

::::bracket{#sorcerer-b-168-185 stage=late levels="168–185" after=77-r2-keep}
- **Attributes:** Intelligence **60**, Vitality **30**, Endurance **22**.
- **Spells:** [Focus Souls](db:spells/spell-focus-souls) at 60, to try out.
- **Gear check:** heavier armour, upgraded, still under 70% load.
::::

::::bracket{#sorcerer-b-186-208 stage=late levels="186–208" after=84-r2-throne}
- **Attributes:** Adaptability **20** for faster drinking, Endurance **28**.
- **Gear check:** every slot full, and a stack of Amber Herbs before each boss.
::::

::::loot{#sorcerer-loot-1 from=00-setup to=05-forest-3}
- **Look for:** Titanite Shards for the staff. Keep every Amber Herb for bosses, and every **Twinkling Titanite** for a staff you buy much later.
- **Equip if found:** [Soul Arrow](step:03-forest-1-ballista), and the [Ring of Binding](step:01-betwixt-coffin) while you're hollow. The [Blue Seal](step:02-majula-saulden) adds a little health.
- **Swap when:** you own Soul Arrow. Soul Dart stays set for weak enemies.
::::

::::loot{#sorcerer-loot-2 from=06-town-1 to=11-town-2}
- **Look for:** 4,500 souls for [Carhillion](step:10-wharf-carhillion).
- **Equip if found:** [Great Heavy Soul Arrow](step:10-wharf-carhillion), from 16 Intelligence.
- **Swap when:** Great Heavy Soul Arrow is yours. It becomes your boss spell.
- **Already yours:** the Clear Bluestone Ring. Tick that purchase in Majula without paying.
::::

::::loot{#sorcerer-loot-3 from=12-bastille-1 to=18-skeleton-lords}
- **Look for:** **McDuff's** one **Faintstone**, 4,000 souls. Buy it and keep it for the Lizard Staff.
- **Equip if found:** [Great Soul Arrow](step:13-bastille-2-straid) from the tower, [Heavy Soul Arrow](step:18-skeleton-lords-ledge), [Havel's Ring](step:12-bastille-1-well).
- **Swap when:** you have more spells than slots. Drop Soul Dart first.
::::

::::loot{#sorcerer-loot-4 from=19-harvest-valley to=22-cathedral}
- **Look for:** Large Titanite Shards. Three bring your staff to +5.
- **Equip if found:** [Soul Vortex](db:spells/spell-soul-vortex) is for the checklist, not for the slots.
- **Swap when:** Soul Greatsword is yours. It takes Fireball's place, except against :spoiler[Mytha].
::::

::::loot{#sorcerer-loot-5 from=23-shaded-woods to=29-freja}
- **Look for:** the **Lizard Staff** in the scorpion's arena. You must get the tree broken **during** the fight.
- **Equip if found:** [Soul Spear](step:24-shaded-ruins-fog), [Life Ring](step:23-shaded-woods-life-ring), [Spell Quartz Ring](step:24-shaded-ruins-pots), Lion Mage set, [Clear Bluestone Ring+1](step:29-freja-duke).
- **Swap when:** the Lizard Staff is **+3**. From there it beats a Sorcerer's Staff at +6. The [Northern Ritual Band](db:rings/ring-northern-ritual-band) gives more casts for less health: only if you never get hit.
::::

::::loot{#sorcerer-loot-6 from=30-grave-of-saints to=36-iron-passage}
- **Look for:** Large Titanite and Titanite Chunks. Amber Herbs for the depths.
- **Equip if found:** [Homing Soulmass](step:35-amana-2-circle), good company in dark rooms.
- **Swap when:** nothing. The Staff of Amana in this part is slightly weaker than your infused Lizard Staff.
- **Skip:** the **Moonlight Greatsword** needs 18 Strength in one hand, or 9 in both, and 18 Dexterity. Want it? Play the moonlight knight.
::::

::::loot{#sorcerer-loot-7 from=37-brume-1 to=45-aldias-keep}
- **Look for:** Twinkling Titanite, all of it for the Staff of Wisdom.
- **Equip if found:** [Southern Ritual Band+1](step:42-castle-2-passage) instead of your first one, [Life Ring+1](step:42-castle-2-giant), [Spell Quartz Ring+1](step:44-captive-ring).
- **Swap when:** the Staff of Wisdom is **+3**. It's a little better than your Lizard Staff by then, and clearly better at +5.
::::

::::loot{#sorcerer-loot-8 from=46-aerie to=59-borrowed-stats}
- **Look for:** the last Twinkling for +5.
- **Equip if found:** [Crystal Soul Spear](step:54-eleum-1-spear), [Homing Crystal Soulmass](step:54-eleum-1-soulmass), [Sorcery Clutch Ring](step:54-eleum-1-ladder).
- **Swap when:** a boss kills you in two hits. The Clutch ring lowers your physical defence, so take it off first.
::::

::::loot{#sorcerer-loot-9 from=60-bell-watch to=67-before-ng}
- **Look for:** Amber Herbs, and stones for armour.
- **Equip if found:** nothing here beats what you wear.
- **Swap when:** your staff is at +5 and you have the achievement for it. Put the spare stones into the Mace.
::::

::::loot{#sorcerer-loot-10 from=68-r2-start to=85-champion-seal}
- **Look for:** second copies of [Soul Spear](step:24-shaded-ruins-fog) and [Crystal Soul Spear](step:54-eleum-1-spear), if they lie where they did.
- **Equip if found:** every extra copy goes into a slot. More casts are the only thing you lack.
- **Swap when:** you own two crystal spears. Take a Soul Spear out for the second.
::::

::::note{#sorcerer-note-start for=01-betwixt-character}
Choose **Sorcerer** and the gift **Southern Ritual Band**. The ring gives one more spell slot, and you can't get the plain one any other way.
::::

::::note{#sorcerer-note-fireball for=03-forest-1-melentia}
Buy [Fireball](db:spells/spell-fireball) first and set it, with your **Pyromancy Flame** in hand to cast it. **Force** is only for the checklist and can wait.
::::

::::note{#sorcerer-note-first-giant for=04-forest-2-boss}
Shoot while Pate holds it. [Soul Arrow](db:spells/spell-soul-arrow) and Fireball both do normal damage.

:::plan
Stand just outside the reach of its arm. Go too far away and it leaps at you.
:::
::::

::::note{#sorcerer-note-first-shards for=06-town-1-smith}
Your shards go into the **staff**, not the Mace. Its level is what makes your spells stronger. The Mace gets shards once the staff is **+3**.
::::

::::note{#sorcerer-note-hunter for=07-pursuer-boss}
Your spells do normal damage. Out of casts? Take the **Mace** in both hands: blunt hits are one of his weak points.

:::plan
Nobody holds him for you. Cast only after a missed swing, one spell at a time.
:::
::::

::::note{#sorcerer-note-hall-lady for=09-heide-boss}
Go in with every cast ready. Nobody can hold her for you here, so use quick [Soul Arrows](db:spells/spell-soul-arrow). Resin does nothing for spells.

:::plan
Cast right after her last swing. Don't stand far away to shoot: her long attacks reach you there.
:::
::::

::::note{#sorcerer-note-captain for=10-wharf-boss}
Open with [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow). You need no resin.

:::plan
Shoot its side while it faces Lucatiel.
:::
::::

::::note{#sorcerer-note-ring-owned for=11-town-2-carhillion}
You start the game with the **Clear Bluestone Ring**, so don't pay for it. **Soul Orb Mass** is only for the checklist: buy levels first.
::::

::::note{#sorcerer-note-second-upgrade for=11-town-2-upgrade}
Staff to **+3** first, then the Mace.
::::

::::note{#sorcerer-note-faintstone for=12-bastille-1-mcduff}
Buy McDuff's one **Faintstone** for **4,000 souls** and keep it for a better staff later. Don't spend **Twinkling Titanite** on the hammer: your last staff needs all of it.
::::

::::note{#sorcerer-note-hall-demon for=13-bastille-2-demon}
One of your easiest fights. Magic works well, and from a distance it can't swallow you. Leave the Mace: blunt hits are poor here.
::::

::::note{#sorcerer-note-straid-shelf for=13-bastille-2-shop}
None of these five is in your plan, so levels come first.
::::

::::note{#sorcerer-note-belfry for=14-belfry-luna-gargoyles}
Magic is a weak point here: [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) on whichever is still waking. Finish hurt ones with the **Mace** in both hands.
::::

::::note{#sorcerer-note-prisoner for=15-sinners-rise-boss}
Magic is her one weakness, so every slot is for soul arrows. Take **Fireball** out.

:::plan
Shoot while she faces Lucatiel. Heavy arrows are slow, so send only small ones when she faces you.
:::
::::

::::note{#sorcerer-note-track for=17-purgatory-chariot}
Bring [Fireball](db:spells/spell-fireball): fire hurts the horse more than magic does. Keep your arrows for the necromancers.
::::

::::note{#sorcerer-note-lords for=18-skeleton-lords-boss}
They take only half from magic. Bring [Fireball](db:spells/spell-fireball) and the **Mace** at +3, in both hands.
::::

::::note{#sorcerer-note-mill-queen for=21-mytha-boss}
Magic is halved again. Use [Fireball](db:spells/spell-fireball), and the **Mace** when it runs out.
::::

::::note{#sorcerer-note-cathedral-knight for=22-cathedral-knight}
Magic is right here. Call Siegbert: you need somebody to hold this one.

:::plan
Use heavy arrows only on his back or as he lands. Send small ones after a missed dash.
:::
::::

::::note{#sorcerer-note-ritual-band for=23-shaded-woods-band}
This ring gives more casts for less health. Leave it off unless you never get hit.
::::

::::note{#sorcerer-note-scorpion for=24-shaded-ruins-najka}
Hold your [Soul Spears](db:spells/spell-soul-spear) until the pale tree is down, or your next staff is lost. After that, spears first. [Fireball](db:spells/spell-fireball) works well too.
::::

::::note{#sorcerer-note-horse for=26-pharros-stallion}
Magic does a little less here, but [Soul Spear](db:spells/spell-soul-spear) is still your hardest hit. Wear the [Spell Quartz Ring](db:rings/ring-spell-quartz-ring).

:::plan
You have no ally. Cast right after a charge has passed you, then close the gap again.
:::
::::

::::note{#sorcerer-note-slab for=27-tseldora-1-duel}
Your best staff doesn't use the **Titanite Slab**. Keep it for the Mace, at the very end.
::::

::::note{#sorcerer-note-keepers for=27-tseldora-1-keepers}
The two casters halve your magic: use [Fireball](db:spells/spell-fireball) or the **Mace** on them. The big knight takes your spells in full.
::::

::::note{#sorcerer-note-spider for=29-freja-boss}
She takes less than half from magic. Bring [Fireball](db:spells/spell-fireball) and **Amber Herbs**, and call both allies.

:::plan
Aim only at the heads, and never waste a spear on small spiders.
:::
::::

::::note{#sorcerer-note-robed-one for=30-grave-of-saints-apostle}
He takes half from magic. Set [Soul Greatsword](db:spells/spell-soul-greatsword) for the rats: it sweeps them all at once. Finish him with spears and Fireball.
::::

::::note{#sorcerer-note-gulch for=32-black-gulch-rotten}
Your spells do normal damage. Leave the Mace: he resists blunt hits.

:::plan
Cast while Lucatiel holds him, from no further than you must. He has attacks that reach far.
:::
::::

::::note{#sorcerer-note-singer for=35-amana-2-demon}
Magic is a weak point. Keep every [Soul Spear](db:spells/spell-soul-spear) for the open face.
::::

::::note{#sorcerer-note-blue-demon for=36-iron-passage-demon}
It resists magic and fire. Fill every slot with casts, bring **ten Amber Herbs**, and call Siegbert.
::::

::::note{#sorcerer-note-wisdom-stones for=37-brume-1-dance}
Save all the **Twinkling Titanite** of this tower. The staff you buy later takes 15 to finish.
::::

::::note{#sorcerer-note-swordsman for=38-alonne-knight}
Magic is good, but he crosses the room faster than you cast. Call both allies.

:::plan
Cast only after a slide or a leap has missed. Heavy arrows need him busy with somebody else.
:::
::::

::::note{#sorcerer-note-prince for=39-iron-keep-1-prince}
Magic is one of the best things here.

:::plan
Hold your spears until he swings and the shield comes down.
:::
::::

::::note{#sorcerer-note-lava-lord for=40-iron-keep-2-king}
Magic works well. Take **Fireball** out of your slots: fire does almost nothing.
::::

::::note{#sorcerer-note-riders for=41-castle-1-riders}
The archer is weak to magic: [Soul Spear](db:spells/spell-soul-spear) and heavy arrows on him first. The other takes normal damage.
::::

::::note{#sorcerer-note-mirror for=42-castle-2-mirror}
Magic works, but the shield can throw it back at you. Benhart has to hold the boss.

:::plan
Cast from the side or right after a swing, never at the front.
:::
::::

::::note{#sorcerer-note-crypt-knight for=43-crypt-knight}
He takes little more than half from magic. Bring **ten Amber Herbs** and fill every slot with casts.

:::plan
Save your spears for the moment he kneels.
:::
::::

::::note{#sorcerer-note-drake for=45-aldias-keep-boss}
Magic is among the best here. Its health is long, so bring **Amber Herbs**.
::::

::::note{#sorcerer-note-giant-lord for=48-memories-boss}
Your spells do normal damage.

:::plan
Don't shoot from far off, where the fireballs land. Cast from near its legs, with Benhart in front.
:::
::::

::::note{#sorcerer-note-focus-souls for=50-shulva-2-focus}
This one needs **60 Intelligence**. You reach that late in the second playthrough, so keep it in your bag.
::::

::::note{#sorcerer-note-three-guards for=50-shulva-2-sentinels}
Your spells do normal damage. Call Magerold to split the three up.

:::plan
Put every spear into one of them. A spear also passes through two in a line.
:::
::::

::::note{#sorcerer-note-sunken-queen for=51-shulva-3-elana}
Magic is her weak point. Open with spears before she calls anyone.
::::

::::note{#sorcerer-note-sleeping-dragon for=51-shulva-3-sinh}
Magic works well, and spells don't wear out a weapon on his hide. You need less Repair Powder than others.
::::

::::note{#sorcerer-note-ash-knight for=53-fume-2-boss}
He takes only about half from magic. Bring **ten Amber Herbs**, fill every slot with casts, and take no Fireball.
::::

::::note{#sorcerer-note-second-greatsword for=54-eleum-1-roof}
This is a second copy of a spell you own. Set both only if a slot is free.
::::

::::note{#sorcerer-note-beast for=54-eleum-1-aava}
Magic does a little less here. Set [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass) before the fog and call Siegbert.
::::

::::note{#sorcerer-note-burnt-king for=56-eleum-3-king}
You can't bring lightning, and he takes little more than half from magic. Pack **ten Amber Herbs** and call help.

:::plan
Use cheap arrows and Soul Greatsword on the knights. Keep the spears for the king.
:::
::::

::::note{#sorcerer-note-snow-pair for=57-frigid-boss}
Set [Fireball](db:spells/spell-fireball): fire is good on the beast. Take two allies.

:::plan
Use your spears on the knight while they hold the beast.
:::
::::

::::note{#sorcerer-note-chasm for=58-dark-chasm-boss}
Your spells do normal damage. You can't call anyone, and the way through each chasm costs casts. So save your spears and **Amber Herbs** for the end.
::::

::::note{#sorcerer-note-borrow for=59-borrowed-stats-first}
Put **Strength to 6** as well, or the Mace won't work. At 30 Intelligence you can't use the Staff of Wisdom or Soul Spear, so carry the **Lizard Staff** and cheap arrows.
::::

::::note{#sorcerer-note-change-back for=59-borrowed-stats-second}
At level 142: Vigor **50**, Endurance **20**, Vitality **15**, Attunement **40**, Strength **6**, Dexterity **8**, Adaptability 3, Intelligence **50**, Faith **3**. Then set your spells again.
::::

::::note{#sorcerer-note-prisoner-again for=61-old-souls-1-first}
Magic is still her one weakness. Use strong spells on her and cheap arrows on the two casters.
::::

::::note{#sorcerer-note-lava-again for=62-old-souls-2-first}
Magic again, and no Fireball.
::::

::::note{#sorcerer-note-chasm-again for=63-old-souls-3-darklurker}
Same plan: save the spears and herbs for the last mist.
::::

::::note{#sorcerer-note-spider-again for=63-old-souls-3-freja}
She still takes less than half from magic. Bring **Amber Herbs**, and use spears on the heads only.
::::

::::note{#sorcerer-note-old-king for=64-dragon-and-king-vendrick}
Magic is one of the right answers here. You have no ally to hold him, so bring **Amber Herbs**.
::::

::::note{#sorcerer-note-old-dragon for=64-dragon-and-king-dragon}
Your spells do close to normal damage. The fight is long: every slot full, and **Amber Herbs**.
::::

::::note{#sorcerer-note-throne-ready for=66-throne-ready}
Bring **ten Amber Herbs**. The first fight is good for magic. The two after it both take only about half.
::::

::::note{#sorcerer-note-burning-one for=66-throne-smelter}
Magic works well here. Save your herbs for the next two, and rest at **Throne Passage** first if the queen hasn't appeared.
::::

::::note{#sorcerer-note-throne-queen for=66-throne-nashandra}
She takes little more than half from magic. Use cheap arrows on the orbs and keep some **Amber Herbs** for the fight after this.
::::

::::note{#sorcerer-note-last-one for=66-throne-aldia}
It takes only about half from magic. Use what is left of your spears and herbs.

:::plan
Cast only when the coat of fire is out.
:::
::::

::::note{#sorcerer-note-company for=67-before-ng-decide}
Leave the Company. No help, a fifth less damage and the same number of casts make it the wrong choice for you.
::::

::::note{#sorcerer-note-r2-prisoner for=70-r2-bastille-sinner}
Your strongest spells: magic is her weakness.
::::

::::note{#sorcerer-note-r2-lords for=71-r2-copse-lords}
They halve magic, but [Soul Greatsword](db:spells/spell-soul-greatsword) now sweeps whole groups. Fireball or the Mace saves casts.
::::

::::note{#sorcerer-note-r2-mill-queen for=72-r2-peak-mytha}
She halves magic. Bring **Amber Herbs**, because you fight her twice.
::::

::::note{#sorcerer-note-r2-keepers for=73-r2-tseldora-keepers}
The casters halve magic, the big knight doesn't.
::::

::::note{#sorcerer-note-r2-spider for=73-r2-tseldora-freja}
Less than half from magic. Fill every slot with casts and bring **Amber Herbs**.
::::

::::note{#sorcerer-note-r2-gulch for=74-r2-gutter-rotten}
Normal damage from your spells. Leave the Mace out.
::::

::::note{#sorcerer-note-r2-blue-demon for=75-r2-passage-demon}
It resists magic and fire. Bring **ten Amber Herbs**.
::::

::::note{#sorcerer-note-r2-ash-knight for=76-r2-fume-knight}
About half from magic again. Bring **ten Amber Herbs** and every spear you own.
::::

::::note{#sorcerer-note-r2-lava for=77-r2-keep-king}
Magic works well. Leave Fireball out.
::::

::::note{#sorcerer-note-r2-riders for=78-r2-castle-riders}
Spears on the archer first.
::::

::::note{#sorcerer-note-r2-mirror for=78-r2-castle-mirror}
Magic works from the side or behind. The shield throws it back.
::::

::::note{#sorcerer-note-r2-crypt-knight for=79-r2-crypt-velstadt}
Little more than half from magic. Save your spears for the moment he kneels.
::::

::::note{#sorcerer-note-r2-guards for=81-r2-shulva-first}
Every spear into one of them, until it falls.
::::

::::note{#sorcerer-note-r2-burnt-king for=83-r2-eleum-2-king}
Little more than half from magic. Keep spears and herbs for the king himself.
::::

::::note{#sorcerer-note-r2-throne-queen for=84-r2-throne-nashandra}
Little more than half from magic, and the next one is no better. Share your **Amber Herbs** between the two.
::::

::::note{#sorcerer-note-r2-seal for=85-champion-seal-join}
The wrong build for this. Leave it to another character if you can.
::::

:::step{#sorcerer-mace kind=prep priority=recommended est=4m after=03-forest-1-flask before=04-forest-2 grants="A weapon for when your casts run out" ifSkipped="You finish enemies with the Dagger"}
### Buy a Mace for the empty moments
1. Raise Strength to **6**. That is enough to swing it in **both hands**.
2. Buy a **Mace** from **Lenigrast** in Majula for **1,200 souls**. No key yet? Finish [his key](step:02-majula-key) first.
3. Put it in your right hand. **Tap Y** to grip it with both hands, and tap again to cast.

Shards go into the staff first, up to +3. The Mace gets the next ones.

Done when: you hold the **Mace**, or you're saving for it and will buy it on your next visit.
:::

:::step{#sorcerer-heavy-arrow kind=prep priority=recommended est=5m at="Carhillion, above Moonlight Pub" after=10-wharf-carhillion before=10-wharf-boss grants="Your best boss spell until the Shaded Ruins" ifSkipped="You fight the next bosses with Soul Arrow"}
### Buy Great Heavy Soul Arrow
1. You need **16 Intelligence** and **4,500 souls**. Short of souls? Clear the docks first.
2. Buy [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) from **Carhillion**. It has 10 casts.
3. Leave **Great Soul Arrow** (3,000) on his shelf. A free one lies in a [tower of the Bastille](step:13-bastille-2-straid).
4. Set it at the next bonfire.

Done when: the spell is set, or you've noted to buy it in Majula, where he moves next.
:::

:::step{#sorcerer-gift kind=collect priority=recommended est=3m at="Carhillion in Majula" after=18-skeleton-lords-boss before=19-harvest-valley grants="Soul Greatsword, more than 20 parts before you'd buy it" ifSkipped="You get the same gift at any later visit"}
### Show Carhillion your 30 Intelligence
1. Raise your own Intelligence to **30**, without rings.
2. Talk to **Carhillion** until he repeats himself. He gives you [Soul Greatsword](db:spells/spell-soul-greatsword).
3. Set it at a bonfire. It sweeps a wide arc close in front of you, 5 times.

Done when: you own **Soul Greatsword**, or you're below 30 and will come back.
:::

:::step{#sorcerer-spear kind=prep priority=recommended est=4m at="Shaded Ruins bonfire" after=24-shaded-ruins-fog before=24-shaded-ruins-najka grants="Your strongest spell until the frozen city" ifSkipped="You go on with heavy arrows"}
### Set Soul Spear
1. Raise Intelligence to **40**. Everything you have goes there first.
2. Set [Soul Spear](db:spells/spell-soul-spear) at the bonfire. It has 3 casts.
3. Try one on an ordinary enemy, so you know its slow start before the boss.
4. Your next staff hangs in a tree **inside** that boss's arena, and only the boss can knock it down. Read line 4 of [the fight](step:24-shaded-ruins-najka) before you go in.

Done when: **Soul Spear** is set, or you're still below 40 and have it in your bag.
:::

:::step{#sorcerer-lizard kind=collect priority=recommended est=12m at="The scorpion's arena, then McDuff's Workshop" after=24-shaded-ruins-najka before=24-shaded-ruins-reward learn="hb:05-upgrades#infusions" grants="About a quarter more damage from your arrows and spears" ifSkipped="You keep the Sorcerer's Staff, and infuse that one instead"}
### Take and infuse the Lizard Staff
1. If the boss broke the pale tree in the **back left** corner, the body from it lies on the sand. Take the **Lizard Staff** (18 Intelligence). Is the tree still standing? Then the staff is out of reach: use the old one below.
2. Raise it to **+3** with Shards at once, and to **+6** with Large ones.
3. Take your **Faintstone** to **McDuff** and infuse the staff with magic for **2,000 souls**. No stone yet? He sells one for **4,000**.
4. Not a **Magic Stone**. That is a different infusion.

Done when: the staff is **+3** or better and infused, or the tree still stands and you infused the old staff.
:::

:::step{#sorcerer-staff-of-wisdom kind=prep priority=recommended est=6m at="Straid's Cell bonfire" after=41-castle-1-trade before=42-castle-2 grants="The best staff for sorceries" ifSkipped="You keep the Lizard Staff, which stays good"}
### Buy the Staff of Wisdom
1. **Straid** sells the **Staff of Wisdom** for **10,000 souls** now that the Shrine of Winter is open. It needs **45 Intelligence**.
2. Take it to **Lenigrast** with your Twinkling Titanite. **1**, **2** and **3** pieces make +3, for about 5,300 souls.
3. +4 and +5 take **4** and **5** more. Do them when you find the stones.
4. Don't infuse it. By our numbers a magic infusion changes nothing on this staff.

Done when: the staff is **+3** and in your hand, or you keep the Lizard Staff until you have the stones.
:::

:::step{#sorcerer-second-spear kind=prep priority=recommended est=4m at="Undead Crypt Entrance bonfire" after=43-crypt-return before=44-captive grants="Three more spears for every boss from here on" ifSkipped="You carry one copy, with 3 casts"}
### Buy a second Soul Spear
1. Put your torch out. Come to **Agdayne** without any light, as before.
2. Buy [Soul Spear](db:spells/spell-soul-spear) from him for **9,000 souls**. He has three.
3. Set both copies at the bonfire. One extra is enough for now, because each takes a slot.

Done when: two copies are set.
:::
