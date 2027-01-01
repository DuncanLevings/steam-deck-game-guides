---
id: strength
title: "Strength"
summary: "One heavy blunt weapon, one slow hit at a time. Simple to learn. You open with an axe, take a club in the Lost Bastille, and swap it for a slightly better one in the Gutter."
online: "About level 55, with the Large Club at +6"
sources:
  - { title: "Seeker of Fire 2: the mod page. No published build was found for it, so this plan is worked out from the game's files", url: "https://www.nexusmods.com/darksouls2/mods/978" }
  - { title: "Power Stance: the rule for two weapons. Unmodded game", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "Axe and shield",   from: "level 6" }
  - { id: mid,   title: "The Large Club",   from: "level 45" }
  - { id: late,  title: "The Bone Crusher", from: "level 80" }
goals:
  - id: strength-dex-10
    kind: other
    target: "Dexterity 10"
    by: "12-bastille-1"
    steps: [strength-bastille]
    unlocks: "The **Craftsman's Hammer** in both hands"
  - id: strength-large-club
    kind: item
    target: "**Large Club +6**"
    by: "20-earthen-peak"
    steps: [strength-bastille, strength-club-six]
    unlocks: "A weapon that carries you to the Gutter"
  - id: strength-str-28
    kind: other
    target: "Strength 28"
    by: "31-gutter"
    unlocks: "The **Bone Crusher** in one hand. In both hands, 14 is enough"
  - id: strength-bone-crusher
    kind: item
    target: "**Bone Crusher +10**"
    by: "39-iron-keep-1"
    steps: [strength-crusher, strength-crusher-ten]
    unlocks: "Your finished main weapon"
  - id: strength-str-42
    kind: other
    target: "Strength 42 and Dexterity 15"
    by: "52-fume-1"
    unlocks: "Swinging the Bone Crusher and a **Greatsword** together"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Battle Axe +3** (15 Strength, 5 Dexterity)", via: "You start with it. [Lenigrast](step:06-town-1-smith) raises it", fallback: "The axe at +2" }
      - { stage: mid, item: "**Large Club**, +3 to +6 (26 Strength, or 13 in both hands)", via: "step:12-bastille-1-well", fallback: "Craftsman's Hammer +3" }
      - { stage: late, item: "**Bone Crusher**, +8 to +10 (28 Strength, or 14 in both hands)", via: "step:31-gutter-crusher", fallback: "Large Club, raised the same way. It loses only about 5% on paper, weighs 3 less and moves the same" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "None. Save the stones", via: "No trip needed", fallback: "A Mace from Lenigrast, 1,200 souls" }
      - { stage: mid, item: "**Craftsman's Hammer +3** (20 Strength, or 10 in both hands; 10 Dexterity). Keep the **Battle Axe +3** in the bag", via: "step:12-bastille-1-mcduff", fallback: "The axe alone" }
      - { stage: late, item: "**Greatsword +7**, later +10 (28 Strength, 10 Dexterity)", via: "step:51-shulva-3-bridge", fallback: "One from [Vengarl's head](step:25-rosabeth-vengarl), 5,000 souls, or the Battle Axe" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "Firebombs", via: "step:03-forest-1-river", fallback: "Nothing. Pull enemies by walking close" }
      - { stage: mid, item: "**Light Crossbow** (13 Strength, 4 Dexterity)", via: "[McDuff](step:12-bastille-1-mcduff) sells one for 1,500 souls", fallback: "Firebombs" }
  - slot: Shield
    tiers:
      - { stage: early, item: "**Silver Eagle Kite Shield** (10 Strength, 5 Dexterity, 3 weight)", via: "Maughlin in [Majula](step:02-majula-loot) sells it for 1,500", fallback: "The small shield by the river in the Forest" }
      - { stage: mid, item: "None. The club needs both hands", via: "No trip needed", fallback: "The kite shield with the axe" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Faraam** armour you start in, without the helm", via: "You start in it", fallback: "Take off the gloves too if you're over 70% load" }
      - { stage: mid, item: "Faraam body and boots (19.3 weight), more pieces as your load allows", via: "You start in it", fallback: "Body armour only" }
      - { stage: late, item: "The whole **Faraam** set (30.2 weight)", via: "You start in it", fallback: "The set without the helm (24)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of Binding](db:rings/ring-ring-of-binding) and [Covetous Silver Serpent Ring](db:rings/ring-covetous-silver-serpent-ring)", via: "step:01-betwixt-coffin", fallback: "Any ring you find" }
      - { stage: mid, item: "[Havel's Ring](db:rings/ring-havels-ring), [Ring of Blades](db:rings/ring-ring-of-blades), [Life Ring](db:rings/ring-life-ring), and the silver serpent for more souls", via: "[Bastille](step:12-bastille-1-well) and [Majula](step:23-shaded-woods-life-ring)", fallback: "Ring of Binding" }
      - { stage: late, item: "[Ring of Favor](db:rings/ring-ring-of-favor), [Havel's Ring+1](db:rings/ring-havels-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1)", via: "The route collects all four", fallback: "[Life Ring+1](db:rings/ring-life-ring-plus-1) and the plain versions" }
---

::::play{#strength-play}
- **The idea:** wait, hit once very hard, step away. Start as a **Warrior** and take the **Silvercat Ring** as your gift. It saves you 6,700 souls.
- **Hotbar:** big weapon in the right hand, crossbow or shield in the left. Estus first in the items. **Y** puts both hands on the weapon.
- **Both hands:** this halves the Strength a weapon asks for. It doesn't halve what two weapons together ask for.
- **Positioning and defence:** you roll, you don't block. Stay **under 70%** load, or the roll turns slow and short.
- **Watch out for:** an empty green bar. Swing once, and keep enough for a roll.
- **Honest warning:** up to the Lost Bastille you hit less hard than this kind of plan usually does, because the big sword that normally comes early isn't there. Nobody has played this exact plan. Damage figures are our estimates.
- **Later playthroughs:** the same weapons. Bosses have more health, but few of them resist a blunt hit.
::::

::::play{#strength-play-early stage=early}
- **Hotbar:** Battle Axe right, kite shield left. Firebombs in the items.
- **In a fight:** let the enemy finish. One or two light attacks (**RB**), then guard or roll. Hold the axe in both hands when you're sure of an opening: it hits about a fifth harder.
- **Bosses:** the axe is fine for all four up to No-man's Wharf. [The first one](db:bosses/boss-fight-fallen-giant), [the Pursuer](db:bosses/boss-fight-the-pursuer), [the princess](db:bosses/boss-fight-moonlight-princess) and [the captain](db:bosses/boss-fight-flexile-sentry) don't resist it much. Put it at **+3** before the second.
- **Watch out for:** spreading your shards. The axe gets the first six.
::::

::::play{#strength-play-mid stage=mid}
- **Hotbar:** Large Club in both hands. Hammer in the second place. Crossbow left. Axe in the bag, for one boss and for smashing statues.
- **In a fight:** one light attack, then away. Use the strong attack (**RT**) only on something that is down or has its back to you.
- **Bosses, use the axe:** [the big one in the Bastille](db:bosses/boss-fight-covetous-demon) shrugs off blunt weapons.
- **Bosses, blunt is best:** [the Gargoyles](db:bosses/boss-fight-belfry-gargoyles) and :spoiler[[the Skeleton Lords](db:bosses/boss-fight-skeleton-lords)] take a third to a half more. The hammer's lighter swing suits them, as there are several. :spoiler[Mytha and Freja] take a little more from a club.
- **Bosses with no preference:** :spoiler[the Lost Sinner, Ornstein, Najka, the Crystal Stallion and the Old Ruin Keepers]. Swing the club. :spoiler[The Executioner's Chariot] resists it slightly, but the club still beats the axe there.
- **Watch out for:** narrow corridors. A wide swing bounces off the wall. Use the hammer.
::::

::::play{#strength-play-late stage=late}
- **Hotbar:** Bone Crusher in both hands, hammer second, crossbow left. From Shulva on, the Greatsword takes the hammer's place.
- **In a fight:** the same single hit. The moves are the Large Club's, so nothing changes for your hands.
- **Bosses, blunt is best:** :spoiler[the Dragonriders, the Mirror Knight, the Old Iron King and above all the Ruin Sentinels]. :spoiler[Velstadt, the Smelter Demon and Nashandra] take a little more.
- **Bosses, use the Greatsword:** :spoiler[Aldia] takes 30% less from a club and a little more from a blade. Even at +7 the Greatsword hits him harder than your finished crusher. :spoiler[The Rotten] resists it slightly: the crusher at +6 or more is still good enough.
- **Heavy armour:** :spoiler[the Fume Knight and the Burnt Ivory King] resist most elements. Your plain damage is just what you want there.
- **Two weapons:** with 42 Strength and 15 Dexterity, **hold Y** to swing the crusher and the Greatsword together. Use it after a long miss only: it drains your stamina.
- **Watch out for:** fast bosses such as :spoiler[Sir Alonne]. Count the whole string first, and answer once.
- **Later playthroughs:** the finished Greatsword for :spoiler[the Covetous Demon, the Executioner's Chariot, the Rotten, Aava and Aldia], who all resist blunt hits. The crusher for the rest.
::::

::::bracket{#strength-b-06-20 stage=early levels="6–20" after=03-forest-1}
- **Attributes:** Vigor **14**, Dexterity **10**, Intelligence **8**.
- **Why:** 10 Dexterity for the hammer later. Every character needs 8 Intelligence at the Wharf.
- **Gear check:** Battle Axe +2, Faraam without the helm, load under 70%.
::::

::::bracket{#strength-b-21-34 stage=early levels="21–34" after=07-pursuer}
- **Attributes:** Vigor **18**, Strength 18, Endurance 12, Vitality 11.
- **Gear check:** Battle Axe +3 and the kite shield.
::::

::::bracket{#strength-b-35-44 stage=early levels="35–44" after=10-wharf}
- **Attributes:** Vigor **22**, Strength **20**, Endurance 14, Vitality 13.
- **Gear check:** Battle Axe +3 and six spare Titanite Shards for the club.
::::

::::bracket{#strength-b-45-54 stage=mid levels="45–54" after=20-earthen-peak}
- **Attributes:** Vigor **28**, Vitality **17**.
- **Gear check:** Large Club +3, Craftsman's Hammer +2 or +3, Havel's Ring. Wear only the armour that keeps you under 70%.
::::

::::bracket{#strength-b-55-65 stage=mid levels="55–65" after=24-shaded-ruins}
- **Attributes:** Strength 25, Vigor 30, Endurance 17, Vitality 18.
- **Gear check:** Large Club **+6**.
::::

::::bracket{#strength-b-66-79 stage=mid levels="66–79" after=30-grave-of-saints}
- **Attributes:** Strength **28**, Vigor 33, Vitality 23, Endurance 20.
- **Gear check:** Large Club +6, Life Ring. Keep your Titanite Chunks and the Slab for the next weapon.
::::

::::bracket{#strength-b-80-103 stage=late levels="80–103" after=40-iron-keep-2}
- **Attributes:** Strength **40**, Vigor 38, Vitality 27, Endurance 23.
- **Gear check:** Bone Crusher +8 at once, **+10** by Brume Tower. Chloranthy Ring on.
::::

::::bracket{#strength-b-104-119 stage=late levels="104–119" after=48-memories}
- **Attributes:** Strength **42** and Dexterity **15** for two weapons together. Vigor 40, Vitality 31, Endurance 26.
- **Gear check:** Bone Crusher +10, the whole Faraam set, Havel's Ring+1.
- **Borrowed stats:** if you are level 119 there, change back to Vigor 40, Endurance 26, Vitality 31, Attunement 6, Strength 42, Dexterity 15, Adaptability 2, Intelligence 8, Faith 3.
::::

::::bracket{#strength-b-120-142 stage=late levels="120–142" after=59-borrowed-stats-check}
- **Attributes:** Vigor **48**, Strength 48, Vitality 36, Endurance 30.
- **Gear check:** Greatsword +10 and Ring of Favor. With both weapons on, wear only the body armour and boots.
- **Borrowed stats:** at level 142, change back to Vigor 48, Endurance 30, Vitality 36, Attunement 6, Strength 48, Dexterity 15, Adaptability 2, Intelligence 8, Faith 3. In between, take the missing points from Vigor first and never go below 42 Strength. During the trip, the Bone Crusher still works in both hands at your starting 15 Strength.
::::

::::bracket{#strength-b-143-167 stage=late levels="143–167" after=67-before-ng}
- **Attributes:** Adaptability **20**, only to drink faster. Strength 50, Vigor 50, Endurance 33.
- **Gear check:** all four late rings.
::::

::::bracket{#strength-b-168-187 stage=late levels="168–187" after=77-r2-keep}
- **Attributes:** Strength 55, Vigor 54, Vitality 42, Endurance 38.
- **Gear check:** nothing new. Both weapons at +10.
::::

::::bracket{#strength-b-188-208 stage=late levels="188 and up" after=84-r2-throne}
- **Attributes:** Strength 60, Vigor 60, Vitality 46, Endurance 40, Adaptability 24.
- **Gear check:** nothing new. You are finished.
::::

::::loot{#strength-loot-1 from=00-setup to=06-town-1}
- **Look for:** Titanite Shards. The axe takes **six** for +3. Lenigrast sells more for 1,000 each.
- **Equip if found:** the Ring of Binding and the silver serpent. The **Drangleic Sword** needs 20 Dexterity: leave it in the bag.
- **Swap when:** nothing yet. You already hold your weapon.
::::

::::loot{#strength-loot-2 from=07-pursuer to=11-town-2}
- **Look for:** six more Titanite Shards. Don't spend Twinkling Titanite.
- **Equip if found:** nothing new. The **Drangleic** armour weighs more than yours, so keep it for looks.
- **Swap when:** your load goes over 70%. Take off a piece of armour, not the shield.
::::

::::loot{#strength-loot-3 from=12-bastille-1 to=18-skeleton-lords}
- **Look for:** Twinkling Titanite for the hammer (1, 2, 3) and Large Titanite Shards for the club.
- **Equip if found:** [Craftsman's Hammer](step:12-bastille-1-mcduff), [Large Club](step:12-bastille-1-well), [Havel's Ring](step:12-bastille-1-well), [Ring of Blades](step:12-bastille-1-yard).
- **Swap when:** the Large Club is +3. The axe then goes into the bag, not to a shop.
::::

::::loot{#strength-loot-4 from=19-harvest-valley to=30-grave-of-saints}
- **Look for:** Large Titanite Shards: six for the club, six to keep. **Save every Chunk and the Slab.**
- **Equip if found:** [Life Ring](step:23-shaded-woods-life-ring). The [Stone Ring](db:rings/ring-stone-ring) isn't needed: big clubs stagger well by themselves.
- **Swap when:** nothing. Keep the **Boltstone** too. On paper, lightning adds almost nothing to your weapons against most bosses.
::::

::::loot{#strength-loot-5 from=31-gutter to=38-alonne}
- **Look for:** Titanite Chunks. The crusher takes six in all.
- **Equip if found:** [Bone Crusher](step:31-gutter-crusher), [Chloranthy Ring](step:34-amana-1-first-hut), [Ring of Blades+1](step:38-alonne-memory).
- **Swap when:** the crusher is **+6**. Before that, the Large Club +6 is better or equal. The **Smelter Hammer+5** in Brume Tower needs 35 Strength in both hands and weighs **35**. Finished, it hits 15 to 20% harder than the crusher. Take it only if you like it and can carry it.
::::

::::loot{#strength-loot-6 from=39-iron-keep-1 to=51-shulva-3}
- **Look for:** five Chunks and one Slab for the Greatsword.
- **Equip if found:** [Havel's Ring+1](step:41-castle-1-right-doors), [Life Ring+1](step:42-castle-2-giant), [Ring of Favor](step:48-memories-favor), then the [Greatsword +7](step:51-shulva-3-bridge).
- **Swap when:** each ring replaces its older version at once.
::::

::::loot{#strength-loot-7 from=52-fume-1 to=67-before-ng}
- **Look for:** nothing you must have.
- **Equip if found:** [Chloranthy Ring+1](step:55-eleum-2-snowball). **Havel's** armour weighs 50 and doesn't fit.
- **Swap when:** nothing. The boss weapons you trade for are for the checklist. None needs your stones.
::::

::::loot{#strength-loot-8 from=68-r2-start to=85-champion-seal}
- **Look for:** boss souls for the route, not gear.
- **Equip if found:** nothing new. The **Ruin Knight Mace** needs 15 stones of its own and doesn't beat your crusher.
- **Swap when:** the boss card lists heavy strike weapons under what it resists: Greatsword.
::::

::::note{#strength-note-start for=01-betwixt-character}
Choose **Warrior** and the gift **Silvercat Ring**. The ring saves you 6,700 souls.
::::

::::note{#strength-note-first-shards for=06-town-1-smith}
Your first **six Titanite Shards** go into the **Battle Axe**, for +3. Stop there.
::::

::::note{#strength-note-hunter for=07-pursuer-boss}
The **Battle Axe +3** is enough. Don't buy and upgrade a mace just for him.
::::

::::note{#strength-note-spare-shards for=11-town-2-upgrade}
The axe stays at **+3**. Keep six more shards for a big club in the Lost Bastille, and every **Twinkling Titanite** and **Large Titanite Shard** too.
::::

::::note{#strength-note-hall-demon for=13-bastille-2-demon}
Take the **Battle Axe +3**. It does more here than your new club, which this boss shrugs off.
::::

::::note{#strength-note-belfry for=14-belfry-luna-gargoyles}
Take a blunt weapon in both hands. The **Craftsman's Hammer** suits several enemies better, and the **Large Club** hits harder.
::::

::::note{#strength-note-prisoner for=15-sinners-rise-boss}
**Large Club** in both hands. You have no magic, and you don't need it.

:::plan
Swing once after a whole string, then keep your stamina for the roll.
:::
::::

::::note{#strength-note-track for=17-purgatory-chariot}
Stay with the **Large Club**. The boss resists blunt hits slightly, but the club still does more than your axe.
::::

::::note{#strength-note-lords for=18-skeleton-lords-boss}
Take the **Craftsman's Hammer** in both hands. Its lighter swing is better against a crowd. The club is for the lords themselves, if you have room.
::::

::::note{#strength-note-mill-queen for=21-mytha-boss}
**Large Club +6** in both hands. Blunt hits do a little more to her.
::::

::::note{#strength-note-cathedral-knight for=22-cathedral-knight}
You have no magic or fire. The **Large Club** does normal damage, and that is enough.
::::

::::note{#strength-note-no-boltstone for=22-cathedral-targray}
Don't buy his **Boltstone**. Lightning adds almost nothing to your weapons.
::::

::::note{#strength-note-lizard-stone for=24-shaded-ruins-pots}
Keep the **Boltstone** and don't use it. Your weapons stay plain.
::::

::::note{#strength-note-scorpion for=24-shaded-ruins-najka}
Stay with the **Large Club**. You need no thrusting weapon.

:::plan
One strong hit while the tail is stuck, instead of two or three.
:::
::::

::::note{#strength-note-no-greatsword for=25-rosabeth-vengarl}
Don't buy his **Greatsword** for 5,000 souls. A better one lies free on the route later.
::::

::::note{#strength-note-horse for=26-pharros-stallion}
You have no fire or dark. The **Large Club** does normal damage here.
::::

::::note{#strength-note-slab for=27-tseldora-1-duel}
Save the **Titanite Slab** for the weapon you find in the Gutter. The Large Club stays at +6.
::::

::::note{#strength-note-chunks for=27-tseldora-1-shard}
Save this **Titanite Chunk**, and all the others, for the next big weapon.
::::

::::note{#strength-note-spider for=29-freja-boss}
**Large Club** in both hands: blunt hits are right here.

:::plan
You can't hold a torch and swing with both hands. Drive the small spiders off first, then put the torch away.
:::
::::

::::note{#strength-note-robed-one for=30-grave-of-saints-apostle}
Forget lightning. The wide swing of the **Large Club** catches several rats at once.
::::

::::note{#strength-note-gulch for=32-black-gulch-rotten}
He resists blunt hits a little. The **Bone Crusher** at +6 or more still beats your axe by far.
::::

::::note{#strength-note-swordsman for=38-alonne-knight}
**Bone Crusher**, plain. You need no element.

:::plan
He is fast. Count the whole string first, and answer with one swing.
:::
::::

::::note{#strength-note-lava-lord for=40-iron-keep-2-king}
**Bone Crusher**: blunt hits do about a fifth more here.

:::plan
One swing at the resting hand is worth two from anyone else. Don't wait for a second.
:::
::::

::::note{#strength-note-riders for=41-castle-1-riders}
**Bone Crusher** on both of them. You have no strong ranged attack, so don't try to shoot the archer.

:::plan
Wear down the one with the halberd until the archer jumps to the floor.
:::
::::

::::note{#strength-note-no-chunks for=41-castle-1-trade}
Don't buy **Titanite Chunks**. The next weapon needs five, and the route gives you more than that.
::::

::::note{#strength-note-second-slab for=42-castle-2-moonlight}
Keep this **Titanite Slab** for the Greatsword you find in the Sunken City.
::::

::::note{#strength-note-mirror for=42-castle-2-mirror}
**Bone Crusher**. Blunt hits do about a fifth more, and the planted shield gives you time for the strong attack (**RT**).
::::

::::note{#strength-note-crypt-knight for=43-crypt-knight}
**Bone Crusher**: blunt is one of the two best answers here.
::::

::::note{#strength-note-three-guards for=50-shulva-2-sentinels}
Your best fight of all. The **Bone Crusher** does about a third more to these three.
::::

::::note{#strength-note-sleeping-dragon for=51-shulva-3-sinh}
The **Bone Crusher** lasts longer than most weapons, so the acid hide is less of a problem. The **Greatsword** is your second weapon.
::::

::::note{#strength-note-ash-knight for=53-fume-2-boss}
Plain damage is just what this fight wants. **Bone Crusher**, or the **Greatsword** if it is +10. No resin.
::::

::::note{#strength-note-beast for=54-eleum-1-aava}
Blunt hits are slightly weak here. Take the **Greatsword** if you finished it. At +7 it is about level with the crusher.
::::

::::note{#strength-note-burnt-king for=56-eleum-3-king}
Skip the lightning. Plain hits from the **Bone Crusher** or the finished **Greatsword** do the job.
::::

::::note{#strength-note-snow-pair for=57-frigid-boss}
Don't look for a fire weapon. Your plain weapon does full damage to both.
::::

::::note{#strength-note-chasm for=58-dark-chasm-boss}
You need no lightning weapon. Bring the finished **Greatsword** or the **Bone Crusher**.
::::

::::note{#strength-note-borrow for=59-borrowed-stats-first}
Keep the **Bone Crusher** with you. It still works in both hands at your starting 15 Strength.
::::

::::note{#strength-note-change-back for=59-borrowed-stats-second}
At level 142: Vigor **48**, Endurance **30**, Vitality **36**, Attunement 6, Strength **48**, Dexterity **15**, Adaptability 2, Intelligence 8, Faith 3. Lower than that? Take the points off Vigor, and never go below 42 Strength.
::::

::::note{#strength-note-lava-again for=62-old-souls-2-first}
**Bone Crusher** again, one swing for each slam.
::::

::::note{#strength-note-spider-again for=63-old-souls-3-freja}
**Bone Crusher** on the heads. Blunt is still right.
::::

::::note{#strength-note-old-king for=64-dragon-and-king-vendrick}
One hit and move on: that is how you fight anyway. The **Greatsword +10** does a little more here than the crusher.
::::

::::note{#strength-note-old-dragon for=64-dragon-and-king-dragon}
The **Greatsword +10** is your strongest hit here, a little ahead of the crusher.
::::

::::note{#strength-note-throne-ready for=66-throne-ready}
Carry both weapons. The **Bone Crusher** is for the first two fights and the **Greatsword** for the last, which follows without a break.
::::

::::note{#strength-note-burning-one for=66-throne-smelter}
**Bone Crusher**. Blunt hits do a little more.
::::

::::note{#strength-note-throne-queen for=66-throne-nashandra}
**Bone Crusher**, with the **Greatsword** ready for what comes next.
::::

::::note{#strength-note-last-one for=66-throne-aldia}
Change to the **Greatsword** now. Blunt hits lose almost a third here, and blades do a little more.
::::

::::note{#strength-note-r2-hunter for=68-r2-start-pursuer}
**Bone Crusher**. This time you have the blunt weapon he is weak to.
::::

::::note{#strength-note-r2-hall-demon for=70-r2-bastille-demon}
**Greatsword**, not the crusher.
::::

::::note{#strength-note-r2-track for=71-r2-copse-chariot}
**Greatsword** for the horse. It resists blunt hits slightly.
::::

::::note{#strength-note-r2-lords for=71-r2-copse-lords}
**Bone Crusher**: blunt hits are the right ones here.
::::

::::note{#strength-note-r2-mill-queen for=72-r2-peak-mytha}
**Bone Crusher** for both wins.
::::

::::note{#strength-note-r2-spider for=73-r2-tseldora-freja}
**Bone Crusher** on the heads.
::::

::::note{#strength-note-r2-gulch for=74-r2-gutter-rotten}
Take the **Greatsword** this time. Blades do more to him and blunt hits less.
::::

::::note{#strength-note-r2-ash-knight for=76-r2-fume-knight}
Plain damage again: **Greatsword +10** or **Bone Crusher**, whichever you time better.
::::

::::note{#strength-note-r2-lava for=77-r2-keep-king}
**Bone Crusher**.
::::

::::note{#strength-note-r2-riders for=78-r2-castle-riders}
**Bone Crusher** on both.
::::

::::note{#strength-note-r2-mirror for=78-r2-castle-mirror}
**Bone Crusher**, hard from behind while the shield is planted.
::::

::::note{#strength-note-r2-crypt-knight for=79-r2-crypt-velstadt}
**Bone Crusher**.
::::

::::note{#strength-note-r2-guards for=81-r2-shulva-first}
**Bone Crusher**, for both fights with them.
::::

::::note{#strength-note-r2-beast for=82-r2-eleum-1-aava}
**Greatsword**. Blunt hits are slightly weak.
::::

::::note{#strength-note-r2-throne for=84-r2-throne-check}
Carry both: the **Bone Crusher** for the first two fights, the **Greatsword** for the last.
::::

::::note{#strength-note-r2-last-one for=84-r2-throne-aldia}
**Greatsword**, not the crusher.
::::

:::step{#strength-bastille kind=prep priority=required est=8m after=12-bastille-1-shard before=13-bastille-2 at="McDuff's Workshop" learn="hb:05-upgrades#materials"}
### Ready the club and the hammer
1. Raise **Dexterity to 10** if you haven't yet.
2. Give the **Large Club** from the well **6 Titanite Shards**: +3. The route has given you about sixteen, and the axe took six. McDuff sells ten more.
3. Give the **Craftsman's Hammer** your **Twinkling Titanite**: 1, then 2, then 3. The route has five certain ones and more from the armoured hunters, so +2 now and +3 soon.
4. Buy the **Light Crossbow** (1,500) and some bolts. It pulls single enemies.
5. Hold the club with **Y** and learn its swing on the soldiers outside. Take off armour until your load is **under 70%**.

**Keep the axe at hand.** The boss of the next part shrugs off blunt weapons.

Done when: the **Large Club** is +3 and your load is under 70%.
:::

:::step{#strength-club-six kind=prep priority=recommended est=5m after=19-harvest-valley-rest before=20-earthen-peak at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" ifSkipped="Fights take longer until the Gutter"}
### Bring the Large Club to +6
1. The step from +3 to +6 takes **6 Large Titanite Shards**. The route has given you up to twelve.
2. Short of some? **Chloanne** sells them for 2,500 each.
3. Stop at **+6**. Chunks and the Slab wait for a better weapon in the Gutter.

Done when: the **Large Club** is **+6**.
:::

:::step{#strength-crusher kind=prep priority=required est=8m after=31-gutter-bottom before=32-black-gulch at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" grants="A main weapon that lasts: about 5% more damage than the club and almost twice the durability"}
### Raise the Bone Crusher
You took it from the [side building](step:31-gutter-crusher). It swings just like the Large Club and lasts almost twice as long before it needs repair.

1. Bring **6 Titanite Shards**, **6 Large Titanite Shards** and your Chunks. Chloanne sells the first two for 1,000 and 2,500 each.
2. Raise it to **+6** first. That costs about 7,800 souls. It now hits about 6% harder than the club at +6.
3. Use up to **3 Chunks** for **+8**, about 4,700 souls more. The route has given you about four.
4. **Don't infuse it.** Very few bosses resist plain blunt damage.
5. **Couldn't reach the chest, or don't want to pay twice?** Put the Chunks into the **Large Club** instead. On paper it ends only about 5% weaker. It wears out sooner.

Done when: the **Bone Crusher** is **+6** or better, or you've raised the Large Club instead.
:::

:::step{#strength-crusher-ten kind=prep priority=required est=5m after=37-brume-1-vessel before=38-alonne at="McDuff's Workshop, Lost Bastille" learn="hb:05-upgrades#materials"}
### Finish the Bone Crusher
1. The step to **+9** takes **3 Chunks**. The Iron Passage and Brume Tower have given you up to three.
2. The step to **+10** takes the **Titanite Slab** from Tseldora.
3. A Chunk short? Search the other ash rooms, or wait: Iron Keep has two more.

Done when: the **Bone Crusher** is **+10**, or as high as your Chunks allow.
:::

:::step{#strength-greatsword kind=prep priority=recommended est=8m after=51-shulva-3-trade before=52-fume-1 at="Lenigrast, in Majula" learn="hb:02-combat#two-weapons-at-once" grants="A blade for bosses that resist blunt hits, and a second weapon to swing" ifSkipped="One of the last bosses takes 30% less from your crusher"}
### Finish the Greatsword and try both
1. You found a **Greatsword+7** on the way to the [Dragon Stone bridge](step:51-shulva-3-bridge). Missed it? Go back, or buy a plain one from **Vengarl's head** for 5,000 souls.
2. From +7 to +10 it takes **5 Chunks** and a **Slab**. The captive in the castle gave you one. Leave the sword plain. At **+10** it hits about as hard as the crusher on bosses without a weakness. The crusher stays ahead wherever blunt is best, and it is 7 lighter. Short of stones? **+7** is enough for its real job.
3. With real **Strength 42** and **Dexterity 15**, put the crusher in one hand and the Greatsword in the other. **Hold Y** until your stance changes, then press **LB**.
4. The two weigh **37** together. If your load goes over 70%, keep the Greatsword in the bag until a boss calls for it.
5. If holding Y does nothing, look at both numbers again.

Done when: the **Greatsword** is better than +7, and you've tried both weapons or chosen to stay with one.
:::
