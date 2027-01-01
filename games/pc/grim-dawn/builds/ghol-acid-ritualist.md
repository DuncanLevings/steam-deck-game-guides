---
id: ghol-acid-ritualist
title: "Ghol Acid Ritualist"
summary: "Acid pet build: the Blight Fiend and Briarthorn do the damage while you curse and support. Levels on Skeletons, respecs into the Fiend core at 50, peaks with Ghol's set."
masteries: [Necromancer, Shaman]
sources:
  - { title: "The Return of the Ritualist, King Ghol (Duskdeep86)", url: "https://forums.crateentertainment.com/t/1-3-1-1-hc-pet-the-return-of-the-ritualist-king-ghol-all-game-content/161136", patch: "1.3.1.1" }
  - { title: "Final GrimTools sheet for the build above", url: "https://www.grimtools.com/calc/VLJzWyMN", patch: "1.3.1.0" }
  - { title: "Levelling GrimTools sheet for the build above", url: "https://www.grimtools.com/calc/V9nQo1WZ", patch: "1.3.1.0" }
  - { title: "Beginner's Fire Pet Cabalist (Paikis): the Necromancer opening", url: "https://forums.crateentertainment.com/t/1-2-1-0-beginners-fire-pet-cabalist/127901", patch: "1.2.1.0" }
online: "Level 50, after the respec into the Blight Fiend and Briarthorn core"
order:                                     # Elite: the desert after Act 6, so Fate of the Bloodsworn can trigger
  - 09-act-2-arkovia@elite
  - 10-act-2-twin-falls@elite
  - 11-act-2-broken-hills@elite
  - 12-act-3-homestead@elite
  - 13-act-3-factions@elite
  - 14-act-3-darkvale@elite
  - 15-act-3-side-areas@elite
  - 16-hidden-path@elite
  - 17-act-4-fort-ikon@elite
  - 18-act-4-plains@elite
  - 19-act-4-necropolis@elite
  - 20-port-valbury@elite
  - 22-aom-gloomwald@elite
  - 23-aom-ugdenbog@elite
  - 24-aom-malmouth-outskirts@elite
  - 25-aom-steelcap@elite
  - 26-aom-crown-hill@elite
  - 04-fg-conclave@elite
  - 05-fg-korvan-sands@elite
  - 06-fg-cult@elite
  - 07-fg-eldritch-sun@elite
picks:
  witch-gods: { normal: kymon, elite: kymon, ultimate: order }
  cult: { normal: bysmiel, elite: solael, ultimate: dreeg }
  barrowholm: { normal: barrowholm-hostile, elite: barrowholm-friendly, ultimate: barrowholm-friendly }
  ravager: { elite: ravager-minds, ultimate: ravager-souls }
skip:
  - { step: "34-pass-wrap-up-kymon@normal", why: "You stay with Kymon's Chosen on Elite, so reach Revered with them at the end of Elite instead, before switching to the Order on Ultimate." }
  - { step: "34-pass-wrap-up-barrowholm@elite", why: "You befriend Barrowholm again on Ultimate, so there's no switch to beat; reach Revered with it in the endgame reputation phase." }
stages:
  - { id: levelling, title: "Levelling", from: "level 1" }
  - { id: final, title: "Ghol's set, final", from: "level 100" }
goals:
  - id: ghol-acid-ritualist-rovers-honored
    kind: rep
    target: "Rovers: Honored"
    by: "18-act-4-plains-rhowari-take@normal"
    unlocks: "[Rhowari Legacy](step:18-act-4-plains-rhowari-take@normal), which restores Mogdrogen's Shrine: the 55th devotion point both devotion orders need"
  - id: ghol-acid-ritualist-bysmiel-friendly
    kind: rep
    target: "Cult of Bysmiel: Friendly"
    unlocks: "Emblem of the Leaping Mantis, the augment for the levelling medal"
  - id: ghol-acid-ritualist-blueprints
    kind: other
    target: "Blueprints bought: Mark of Mogdrogen (Rovers, Respected) and Silvercore Bolts (Devil's Crossing, Respected)"
    unlocks: "Two of the final gear's components"
  - id: ghol-acid-ritualist-barrowholm-revered
    kind: rep
    target: "Barrowholm: Revered"
    unlocks: "Ravager's Eye ×2 (augments)"
  - id: ghol-acid-ritualist-kurn-revered
    kind: rep
    target: "Kurn: Revered"
    unlocks: "Kurn Roc Eye ×5 (augments)"
  - id: ghol-acid-ritualist-bysmiel-revered
    kind: rep
    target: "Cult of Bysmiel: Revered"
    unlocks: "Ateph's Will ×2 (augments)"
  - id: ghol-acid-ritualist-dreeg-revered
    kind: rep
    target: "Cult of Dreeg: Revered"
    unlocks: "Dreeg's Veilward ×2 (augments)"
  - id: ghol-acid-ritualist-coven-revered
    kind: rep
    target: "Coven of Ugdenbog: Revered"
    unlocks: "Sylvarria's Essence (augment)"
  - id: ghol-acid-ritualist-final-gear
    kind: item
    target: "Every slot in the final gear list filled"
    unlocks: "The full Ghol's Malice set bonus and the build's endgame damage"
  - id: ghol-acid-ritualist-awakened
    kind: item
    target: "Awakened Black Hand of Sanar'Siin, Awakened Blightshard Amulet and two Awakened Rotmender's Rings"
    unlocks: "The final weapon, amulet and rings. Each Awakening at the Runed Orb costs 8 Ashes of Awakening, one component and 200,000 Iron Bits, plus the Epic item itself"
  - id: ghol-acid-ritualist-ascended
    kind: item
    target: "An Ascended affix on every legendary you wear"
    unlocks: "The last layer of the final sheet. Each costs 2 Ashes of Awakening, 5 Soul Fragments, a Celestial Lotus, an Aspect of Beronath, an Aetherial Mutagen and 250,000 Iron Bits at Runekeeper Jornn"
gear:
  - slot: Main hand
    tiers:
      - { stage: levelling, item: "[Warden's Judgment](db:items/item-b001-bluntb) (mace, +3 [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), needs level 12)", via: ":spoiler[Warden Krieg] always drops it: [the Warden](step:03-act-1-warden-boss@normal)", fallback: "Any one-handed weapon with +Raise Skeletons or pet damage" }
      - { stage: levelling, item: "[Scorpius Pummeler](db:items/item-b201a-blunt) (scepter, needs level 20) with a [Vitriolic Gallstone](db:items/item-compa-gallstone)", via: "Scorpions in the Korvan Sands ([the farm step](step:ghol-acid-ritualist-pummeler)); :spoiler[the Duskreaper] drops it 42% of the time ([his fight](step:06-fg-cult-duskreaper@normal)). The Gallstone is a blacksmith recipe everyone knows: 4 Mutagenic Ichor, 4 Aether Crystals and 2,000 Iron Bits", fallback: "Keep Warden's Judgment, then any scepter with pet damage" }
      - { stage: final, item: "Awakened [Black Hand of Sanar'Siin](db:items/item-c013-blunt) (mace) with a [Vitriolic Gallstone](db:items/item-compa-gallstone)", via: "A random Epic with no fixed source ([the loot farm](step:46-endgame-farm-1-loop)); awaken it at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Keep the Scorpius Pummeler until the Black Hand drops" }
  - slot: Off-hand
    tiers:
      - { stage: levelling, item: "[Bloodsworn Codex](db:items/item-b009a-focus) (+3 Briarthorn) with a [Vitriolic Gallstone](db:items/item-compa-gallstone)", via: "Zaria, the Carver drops it almost every time: [the Village of Darkvale](step:14-act-3-darkvale-village@normal), levels 34-37 on Normal", fallback: "Any off-hand with pet damage" }
      - { stage: final, item: "Mythical [Reaper of the Accursed](db:items/item-d101-focus) with [Silvercore Bolts](db:items/item-compb-silvercorebolts)", via: "A random legendary ([the loot farm](step:46-endgame-farm-1-loop)); Larria and Janaxia in Ugdenbog have the best odds, under 0.1% a kill", fallback: "Keep the Bloodsworn Codex" }
  - slot: Amulet
    tiers:
      - { stage: levelling, item: "[Zaria's Pendant](db:items/item-b004a-necklace) (+1 [Shaman](db:skills/skill-playerclass06-classtraining-class06), +8% pet health, needs level 32)", via: "Zaria, the Carver always drops it, and nothing else does: [the Village of Darkvale](step:14-act-3-darkvale-village@normal)", fallback: "Any amulet with pet damage or +Necromancer skills" }
      - { stage: final, item: "Awakened [Blightshard Amulet](db:items/item-c021-necklace)", via: "A random Epic; Grul'Thunn has the best odds ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate)). Awaken it at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Keep Zaria's Pendant" }
  - slot: Medal
    tiers:
      - { stage: levelling, item: "[Wendigo Gaze](db:items/item-b106a-medal) (+3 [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2), +6% pet speed, needs level 40) with [Emblem of the Leaping Mantis](db:items/item-b202-rune)", via: "Wendigo heroes around Barrowholm and [Ugdenbog](step:23-aom-ugdenbog-circles@normal) (10-15%); on Elite and Ultimate the three ancient wendigos of [The Feast](step:23-aom-ugdenbog-feast@elite) drop it a third of the time each. The Emblem is a Cult of Bysmiel buy at Friendly", fallback: "Any medal with pet bonuses" }
      - { stage: final, item: "[Ghol's Mark](db:items/item-d213-medal) (Ghol's Malice set)", via: "A random legendary. The frozen north's bosses roll the set's table: :spoiler[Yurra Voideye] ([her fight](step:29-foa-ulo-yurra@ultimate)), :spoiler[Naddo the Anointed] ([the World Tear](step:31-foa-dread-wastes-naddo@ultimate)) and Rinn'Valgoth, under 0.25% a kill each; also [the loot farm](step:46-endgame-farm-1-loop)", fallback: "Keep Wendigo Gaze" }
  - slot: Head
    tiers:
      - { stage: levelling, item: "[Spectral Crown](db:items/item-b015a-head) (+3 [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), pets +32% damage, needs level 30)", via: "The Wraith of Sorrows always drops it: [A Stranger in Need](step:14-act-3-darkvale-myla@normal)", fallback: "Any helm with +Raise Skeletons, +Blight Fiend or pet damage" }
      - { stage: levelling, item: "[Ascendant Cowl](db:items/item-b102a-head) (+3 Briarthorn, pets +32% damage, needs level 40)", via: "Malmouth's Ascendant heroes, about 7%, from [the outskirts](step:24-aom-malmouth-outskirts-bloodsworn@normal) on", fallback: "Keep the Spectral Crown for its pet damage" }
      - { stage: levelling, item: "[Solael Vile Headguard](db:items/item-f212a-head) (+2 [Master of Death](db:skills/skill-playerclass08-masterofdeath1), pets +60% damage, needs level 65)", via: "The Cult of Solael at Respected; you pledge to it on Elite", fallback: "[Kurn Void Helm](db:items/item-f302a-head) (pets +60% damage, level 65) from the Kurn at Respected" }
      - { stage: final, item: "[Eyes of Mogdrogen's Chosen](db:items/item-d322-head)", via: "Mogdrogen the Wolf always drops it on Ultimate: [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes)", fallback: "Your best helm with pet bonuses or the resistances you're missing" }
  - slot: Chest
    tiers:
      - { stage: levelling, item: "[Rhowari Cuirass](db:items/item-f021a-torso) (pets +20% damage, needs level 35)", via: "The Rovers at Respected", fallback: "Your best chest with pet bonuses or the resistances you're missing" }
      - { stage: final, item: "[Ghol's Raiment](db:items/item-d216-torso) (Ghol's Malice set)", via: "Same bosses as Ghol's Mark ([the loot farm](step:46-endgame-farm-1-loop)); it also has a blueprint in the legendary blueprint table (boss chests, monster totems)", fallback: "Your best chest with pet bonuses or the resistances you're missing" }
  - slot: Shoulders
    tiers:
      - { stage: levelling, item: "[Rhowari Shoulderguard](db:items/item-f014a-shoulder) (+2 Briarthorn, pets +18% damage, needs level 35)", via: "The Rovers at Respected", fallback: "Your best shoulders with pet bonuses or the resistances you're missing" }
      - { stage: levelling, item: "[Kurn Bloodsoaked Mantle](db:items/item-f304a-shoulder) (+2 [Master of Death](db:skills/skill-playerclass08-masterofdeath1), +2 [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1), pets +60% damage, needs level 65)", via: "The Kurn at Respected", fallback: "[Wendigo Spellweaver Spaulders](db:items/item-f115a-shoulder) (+2 Briarthorn, pets +60% damage, level 65) from Barrowholm at Respected" }
      - { stage: final, item: "[Ghol's Mantle](db:items/item-d217-shoulder) (Ghol's Malice set)", via: "Same bosses as Ghol's Mark ([the loot farm](step:46-endgame-farm-1-loop))", fallback: "Your best shoulders with pet bonuses or the resistances you're missing" }
  - slot: Hands
    tiers:
      - { stage: final, item: "[Ghol's Reach](db:items/item-d207-hands) (Ghol's Malice set)", via: "Same bosses as Ghol's Mark ([the loot farm](step:46-endgame-farm-1-loop))", fallback: "Your best gloves with pet bonuses or the resistances you're missing" }
  - slot: Rings
    tiers:
      - { stage: levelling, item: "[Bloodsworn Signet](db:items/item-b005a-ring) (pets +32% damage and +8% health, needs level 35)", via: ":spoiler[Thall'Nosh] drops it 30% of the time: [the last boss of Darkvale Gate](step:14-act-3-darkvale-karroz@normal)", fallback: "[Marrow Band](db:items/item-c001-ring) if one has dropped, then any ring with pet bonuses" }
      - { stage: levelling, item: "[Legion Conjuration Seal](db:items/item-f006b-ring) (+2 Blight Fiend, pets +35% damage, needs level 55)", via: "The Black Legion at Honored", fallback: "Keep the Bloodsworn Signet" }
      - { stage: final, item: "Awakened [Rotmender's Ring](db:items/item-c103-ring) ×2", via: "A random Epic; the seven Magi of the Tomb of the Heretic roll a ring table that holds it, about 0.4% a kill ([the Magi](step:49-endgame-farm-2-magi)). Awaken both at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Your best rings with pet bonuses or the resistances you're missing" }
  - slot: Belt
    tiers:
      - { stage: levelling, item: "[:spoiler[Lunal'Valgoth's] Waistguard](db:items/item-b104a-waist) (+1 Necromancer, needs level 40)", via: ":spoiler[Lunal'Valgoth] drops it half the time: [the fight](step:24-aom-malmouth-outskirts-bloodsworn@normal)", fallback: "[Acolyte's Cord](db:items/item-c007-waist) (pets +15% damage) if one has dropped, then any belt with the resistances you're missing" }
      - { stage: final, item: "[:spoiler[Lunal'Valgoth's] Waistguard](db:items/item-b104a-waist) (rare, +1 [Necromancer](db:skills/skill-playerclass08-classtraining-class08); keep a copy with useful rolled affixes)", via: ":spoiler[Lunal'Valgoth] drops it half the time ([the fight](step:24-aom-malmouth-outskirts-bloodsworn@ultimate)). The level-94 version needs him killed at 94 or higher; whether he can be fought again isn't known", fallback: "Any belt with the resistances you're missing" }
  - slot: Legs
    tiers:
      - { stage: levelling, item: "[Bysmiel-Sect Legguards](db:items/item-b003a-legs) (pets +6% health, rolled affixes, needs level 30)", via: "The Guardian of Bysmiel always drops them: [the Guardian](step:17-act-4-fort-ikon-bysmiel@normal)", fallback: "Any legs with the resistances you're missing" }
      - { stage: final, item: "[Bysmiel-Sect Legguards](db:items/item-b003a-legs) (rare; keep a copy with useful rolled affixes)", via: "The Guardian of Bysmiel always drops them, and nothing else does ([the Guardian](step:17-act-4-fort-ikon-bysmiel@ultimate)). The level-94 version needs him killed at 94 or higher; whether he can be fought again isn't known", fallback: "Any legs with the resistances you're missing" }
  - slot: Feet
    tiers:
      - { stage: final, item: "Mythical [Deathwalker's Grace](db:items/item-d204-feet)", via: "A random legendary; Grul'Thunn has the best odds, about 0.4% a kill ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate))", fallback: "Your best boots with pet bonuses or the resistances you're missing" }
  - slot: Relic
    tiers:
      - { stage: final, item: "[Mogdrogen's Ardor](db:items/item-d113-relic) (Mythical relic)", via: "Crafted from its blueprint, which can come from the reward of [The Origin of the Slith](step:42-reputation-1-slith) or Black Heart of the Void, or from boss chests and monster totems", fallback: "The best relic whose blueprint you have" }
---

::::play{#ghol-acid-ritualist-play}
- **The idea:** your pets do the damage and take the hits. You curse, buff and heal them from behind ([Pets](hb:08-pets)).
- **Always on the bar:** Pet Attack, to send every pet at one target. Turn on **Display Pet Health Bars** in the game's interface options.
- **Toggles:** switch on [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1) and [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1) once you have them ([Master of Death](db:skills/skill-playerclass08-masterofdeath1) too, from the 61–70 bracket). Mogdrogen's Pact is an aura with a 12 m radius: keep your pets close so they're inside it.
- **Pets:** the Blight Fiend and the Briarthorn are one of each. When one dies, recast its summon; each has an 18-second cooldown. Pets follow you between areas.
- **Positioning:** let the pets reach a pack first, and fight from behind them. When a fight turns, step back so the enemies stay on your pets, not you.
- **Watch out for:** places where your pets mustn't hit anything: [the lost soul](step:27-story-of-d-secret-ritual) and [the maggot field](step:08-crate-secret-maggot). Clear them, then dismiss your pets from their portraits.
::::

::::play{#ghol-acid-ritualist-play-levelling stage=levelling}
- **Skill bar, levels 1–49:** Pet Attack, [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) and [Bone Harvest](db:skills/skill-playerclass08-soulscythe1), with [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1) switched on. Add [Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1) from the 11–18 bracket, [Summon Briarthorn](db:skills/skill-playerclass06-summon-briarthorn1) from 28–33, and switch on [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1) from 34–40. Leap joins them at 40 with the medal's [Emblem of the Leaping Mantis](db:items/item-b202-rune).
- **Skill bar from the respec at 50:** Raise Skeletons is gone; take it off. Pet Attack, Summon Blight Fiend, Summon Briarthorn, Bone Harvest, **[Ill Omen](db:skills/skill-playerclass08-illomen1)**, **[Wendigo Totem](db:skills/skill-playerclass06-totem1)** and Leap.
- **Bound powers:** **Shepherd's Call** on Bone Harvest (from 1–10): each cast has a 25% chance to fire a 4-second buff for you and your pets. It's the only reason Bone Harvest is on the bar. **Acid Spray** on Summon Blight Fiend (from 34–40): it fires from the Fiend's attacks on its own and lowers enemy resistances ([Damage and resistances](hb:07-damage-and-resistances)). **Howl of Mogdrogen** on Ill Omen (from 50): a 20% chance per cast to buff you and your pets.
- **In a fight, levels 1–49:** send the pets in with Pet Attack, then cast Bone Harvest as they engage, whenever it's ready (3-second cooldown). Skeletons are your damage: you have 3 at first, 7 with [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) at rank 11 and 8 at rank 12. Each cast raises 3, on an 18-second cooldown that Undead Legion shortens to 10, so refill between packs before you move on.
- **In a fight from 50:** the Blight Fiend and the Briarthorn carry the damage. Cast Ill Omen on each pack as they engage, and Bone Harvest when it's ready. Drop a Wendigo Totem where they're fighting: it drains nearby enemies and heals your side for 15 seconds (4-second cooldown).
- **Positioning and defence:** stay behind the pets. Use Leap (5-second cooldown) to get out when you're caught. If the pets fall and their summons are still on cooldown, back away until you can raise them again.
- **Bosses, levels 1–49:** refill your skeletons before you go in, then put Pet Attack on the boss, and send it again after any smaller enemies are dead. Cast Raise Skeletons each time it's ready and pets are missing. Against the first act's boss you have only 3 skeletons and no Undead Legion yet: when they fall, keep moving for the 18 seconds until the next cast.
- **Bosses from 50:** Ill Omen every time it's ready (5 seconds) for more chances at Howl of Mogdrogen, and a new Wendigo Totem by the pets when the last one runs out. Recast a dead Fiend or Briarthorn at once: each has its own 18-second cooldown, so one can hold the boss while the other comes back.
- **Before a boss:** the resistance named first in its step's **Prep** line is the one to raise for yourself; your pets have their own.
- **Murmur's power:** no settled binding while levelling (the 41–50 bracket). To be confirmed while playing.
::::

::::play{#ghol-acid-ritualist-play-final stage=final}
- **Skill bar:** [Bone Harvest](db:skills/skill-playerclass08-soulscythe1), [Call of the Grave](db:skills/skill-playerclass08-callofthegrave), [Ill Omen](db:skills/skill-playerclass08-illomen1), [Mark of Torment](db:skills/skill-playerclass08-soultransfer), [Wendigo Totem](db:skills/skill-playerclass06-totem1) and the medal's Upon Rylok Wings, plus [Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1) and [Summon Briarthorn](db:skills/skill-playerclass06-summon-briarthorn1) to bring back a dead pet.
- **Bound powers:** Shepherd's Call on Bone Harvest, Cleansing Waters on Ill Omen, Murmur's Rumor on the Blight Fiend, Healing Rain (Tree of Life) on [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1), Nature's Guardians on [Master of Death](db:skills/skill-playerclass08-masterofdeath1), Giant's Blood on [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1). The last four fire on their own; you never press them.
- **In a fight:** Ill Omen on the pack, Bone Harvest for Shepherd's Call, a Wendigo Totem among the pets. **Call of the Grave** sends your pets into a frenzy for 10 seconds on a 24-second cooldown: use it as the pets hit the hardest target.
- **Cleansing Waters** fires every time you cast Ill Omen while it's off cooldown (26 seconds at first, shorter as it ranks up). It strips buffs and auras from enemies and clears ailments, damage over time included, from you and your allies.
- **Defence:** **Mark of Torment** links you to one enemy for 5 seconds and moves part of the damage you take onto it (16-second cooldown): mark the enemy hitting you hardest. Upon Rylok Wings is a leap with a 3.5-second cooldown: use it to get out.
- **Bosses:** open with Ill Omen so Cleansing Waters strips the boss's buffs, then Call of the Grave once the pets are on it. Keep Pet Attack on the boss, and recast a dead pet straight away. Mogdrogen the Wolf's attacks aren't in this guide's research ([the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes)).

:::variant{when="mod:grimarillion"}
- **Apples of Idunn:** if you swap the relic for it, its skill needs a button. Cast it as the pets engage: they get +225% all damage and +15% speed for 8 seconds, and it comes back every 24 seconds.
:::
::::

::::bracket{#ghol-acid-ritualist-l-01-10 stage=levelling levels="1–10" after=02-act-1-burrwitch@normal}
- **Skills:** [Necromancer](db:skills/skill-playerclass08-classtraining-class08) 9, [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) to 16 first, then [Bone Harvest](db:skills/skill-playerclass08-soulscythe1) 1 and [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1) 1.
- **Quest skill points:** put each into the next bracket's first item.
- **Devotion:** [Crossroads (Eldritch)](db:devotions/devotion-constellation82), [Raven](db:devotions/devotion-constellation03) 4, [Crossroads (Ascendant)](db:devotions/devotion-constellation83), [Shepherd's Crook](db:devotions/devotion-constellation06) 5. Bind Shepherd's Call to Bone Harvest.
- **Devotion pace:** shrines, not levels, give the points ([Devotion](hb:04-devotion)). If you're behind, carry the rest of a bracket's order into the next one.
- **Attributes:** Physique. Spirit only when an item you want to wear needs it.
- **Gear check:** nothing fixed drops for this build yet. Wear something in every slot you can, and any one-handed weapon or off-hand with +[Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) or pet damage. For :spoiler[Warden Krieg], at about level 10: aether resistance first, then armour. He drops [Warden's Judgment](db:items/item-b001-bluntb): carry it until you can wear it at 12.
::::

::::bracket{#ghol-acid-ritualist-l-11-18 stage=levelling levels="11–18" after=04-fg-conclave@normal}
- **Skills:** [Necromancer](db:skills/skill-playerclass08-classtraining-class08) to 20, [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) 11, then [Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1) 1 and [Spectral Wrath](db:skills/skill-playerclass08-spectralarmor2) 1.
- **Devotion:** [Crossroads (Primordial)](db:devotions/devotion-constellation15), [Eel](db:devotions/devotion-constellation11) 3, [Toad](db:devotions/devotion-constellation91) 4.
- **Attributes:** Physique.
- **Gear check:** [Warden's Judgment](db:items/item-b001-bluntb) in the main hand from level 12. Pick up the [Scorpius Pummeler](db:items/item-b201a-blunt) in the Korvan Sands even before you can wear it.
::::

::::bracket{#ghol-acid-ritualist-l-19-27 stage=levelling levels="19–27" after=07-fg-eldritch-sun@normal}
- **Skills:** [Necromancer](db:skills/skill-playerclass08-classtraining-class08) to 25, [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) 12, [Will of the Crypt](db:skills/skill-playerclass08-summon-skeleton3-petmodifier) 12, Blight Fiend to 9, [Rotting Fumes](db:skills/skill-playerclass08-summon-blightbeast2-petmodifier) 1.
- **Devotion:** [Crossroads (Chaos)](db:devotions/devotion-constellation80), [Jackal](db:devotions/devotion-constellation86) 3, [Bysmiel's Bonds](db:devotions/devotion-constellation47) 5.
- **Attributes:** Physique.
- **Gear check:** at 20, the [Scorpius Pummeler](db:items/item-b201a-blunt) in the main hand with a [Vitriolic Gallstone](db:items/item-compa-gallstone). Buy the [Emblem of the Leaping Mantis](db:items/item-b202-rune) at Friendly with the [Cult of Bysmiel](db:factions/faction-bysmiel) and hold it for the medal.
::::

::::bracket{#ghol-acid-ritualist-l-28-33 stage=levelling levels="28–33" after=11-act-2-broken-hills@normal}
- **Skills:** Blight Fiend to 16. Take [Shaman](db:skills/skill-playerclass06-classtraining-class06) as your second mastery: Shaman 10, [Summon Briarthorn](db:skills/skill-playerclass06-summon-briarthorn1) 1.
- **Devotion:** [Murmur](db:devotions/devotion-constellation92) 4, [Empty Throne](db:devotions/devotion-constellation16) 4.
- **Attributes:** Physique.
- **Gear check:** nothing fixed drops for this build in Act 2; take any helm or off-hand with +Blight Fiend or pet damage.
::::

::::bracket{#ghol-acid-ritualist-l-34-40 stage=levelling levels="34–40" after=17-act-4-fort-ikon@normal}
- **Skills:** [Shaman](db:skills/skill-playerclass06-classtraining-class06) to 15, Briarthorn to 12, [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1) 1, [Spectral Wrath](db:skills/skill-playerclass08-spectralarmor2) to 5.
- **Devotion:** [Manticore](db:devotions/devotion-constellation53) 6. Bind Acid Spray to [Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1).
- **Attributes:** Physique.
- **Gear check:** [Bloodsworn Codex](db:items/item-b009a-focus) and [Zaria's Pendant](db:items/item-b004a-necklace) from Zaria, the Carver in the Village of Darkvale; [Spectral Crown](db:items/item-b015a-head) from the Wraith of Sorrows.
::::

::::bracket{#ghol-acid-ritualist-l-41-50 stage=levelling levels="41–50" after=26-aom-crown-hill@normal}
- **Respec at 50:** at the Spirit Guide in Devil's Crossing, refund [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) and [Will of the Crypt](db:skills/skill-playerclass08-summon-skeleton3-petmodifier) (40 points, modifiers first; [Respecs](hb:03-character-progression)).
- **Skills after the respec:** [Necromancer](db:skills/skill-playerclass08-classtraining-class08) to 40, [Blight Burst](db:skills/skill-playerclass08-summon-blightbeast3-petmodifier) 12, [Rotting Fumes](db:skills/skill-playerclass08-summon-blightbeast2-petmodifier) to 12, [Spectral Wrath](db:skills/skill-playerclass08-spectralarmor2) to 10, [Ill Omen](db:skills/skill-playerclass08-illomen1) 10, [Shaman](db:skills/skill-playerclass06-classtraining-class06) to 20, Briarthorn to 16, [Heart of the Wild](db:skills/skill-playerclass06-naturesblessing2) 7, [Wendigo Totem](db:skills/skill-playerclass06-totem1) 1.
- **Devotion:** [Behemoth](db:devotions/devotion-constellation63) 3, [Mogdrogen the Wolf](db:devotions/devotion-constellation75) 6. Bind Howl of Mogdrogen to Ill Omen.
- **Gear check:** [Wendigo Gaze](db:items/item-b106a-medal) with the [Emblem of the Leaping Mantis](db:items/item-b202-rune) from level 40; :spoiler[Lunal'Valgoth's] Waistguard if it drops in the Malmouth Outskirts.
- **Murmur's power:** no settled binding while levelling; the source binds it to a skill this plan doesn't take. To be confirmed while playing.
- **Attributes:** Physique.

:::variant{when="!mod:grimarillion"}
- **Respec cost:** 1,500 Iron Bits for the 40 points if you haven't refunded any before: 25 each for the first 20, then 50 each. Earlier refunds push the price up.
:::

:::variant{when="mod:grimarillion"}
- **Respec cost:** Grimarillion makes skill and devotion refunds free.
:::
::::

::::bracket{#ghol-acid-ritualist-l-51-60 stage=levelling levels="51–60" after=32-foa-black-citadel@normal}
- **Skills:** [Shaman](db:skills/skill-playerclass06-classtraining-class06) to 25, [Oak Skin](db:skills/skill-playerclass06-naturesblessing3) 10, [Heart of the Wild](db:skills/skill-playerclass06-naturesblessing2) to 10, [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1) to 3.
- **Attributes:** Physique.
- **Gear check:** nothing left whose only bonus is to skeleton skills. [Scorpius Pummeler](db:items/item-b201a-blunt), [Bloodsworn Codex](db:items/item-b009a-focus) (its level-50 version comes on Elite), [Zaria's Pendant](db:items/item-b004a-necklace), [Wendigo Gaze](db:items/item-b106a-medal) and [Ascendant Cowl](db:items/item-b102a-head). New here: the [Legion Conjuration Seal](db:items/item-f006b-ring) at 55 (Black Legion, Honored). The [Legion Hand Cannon](db:items/item-f004b-gun1h) or [Legion Voidcutter](db:items/item-f003b-dagger) (50, Respected) gives pets +27% damage, but you'd lose the Pummeler's +3 Blight Fiend and +3 Briarthorn.
- **Resistances before Elite:** fire, cold, lightning, pierce and poison at 105% on the character sheet ([the check](step:34-pass-wrap-up-resists@normal)). They come before pet damage.
::::

::::bracket{#ghol-acid-ritualist-l-61-70 stage=levelling levels="61–70" after=26-aom-crown-hill@elite}
- **Skills:** [Necromancer](db:skills/skill-playerclass08-classtraining-class08) to 50, [Master of Death](db:skills/skill-playerclass08-masterofdeath1) 10.
- **Attributes:** Physique.
- **Gear check, at 65:** faction pieces at Respected give pets +60% damage each. Shoulders: [Kurn Bloodsoaked Mantle](db:items/item-f304a-shoulder) (+2 [Master of Death](db:skills/skill-playerclass08-masterofdeath1), just as you take that skill) or [Wendigo Spellweaver Spaulders](db:items/item-f115a-shoulder) (+2 Briarthorn). Helm: [Solael Vile Headguard](db:items/item-f212a-head) (+2 Master of Death) or [Kurn Void Helm](db:items/item-f302a-head).
- **Gear check, at 70:** the level-70 versions of the [Scorpius Pummeler](db:items/item-b201a-blunt), [Bloodsworn Codex](db:items/item-b009a-focus), [Zaria's Pendant](db:items/item-b004a-necklace), [Wendigo Gaze](db:items/item-b106a-medal) and [Bloodsworn Signet](db:items/item-b005a-ring) as you find them. Keep fire, cold, lightning, pierce and poison at 80% on Elite's sheet.
::::

::::bracket{#ghol-acid-ritualist-l-71-80 stage=levelling levels="71–80" after=32-foa-black-citadel@elite}
- **Skills:** [Master of Death](db:skills/skill-playerclass08-masterofdeath1) to 12, [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1) to 12, [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1) to 10.
- **Attributes:** Physique.
- **Gear check:** little is new, so finish the 65 and 70 pieces from the last bracket. At 75, [Bysmiel-Sect Legguards](db:items/item-b003a-legs) on Ultimate and [Deathwalker's Grace](db:items/item-d204-feet) (legendary boots) if they drop.
- **Resistances before Ultimate** (whichever bracket you finish Elite in): fire, cold, lightning, pierce and poison at 130% on the sheet; aether, chaos, vitality and bleeding at 105% ([the check](step:34-pass-wrap-up-resists@elite)).
::::

::::bracket{#ghol-acid-ritualist-l-81-91 stage=levelling levels="81–91" after=26-aom-crown-hill@ultimate}
- **Skills:** [Shaman](db:skills/skill-playerclass06-classtraining-class06) to 40, [Emboldening Presence](db:skills/skill-playerclass06-summon-briarthorn3-petmodifier) 6.
- **Attributes:** Physique.
- **Gear check:** the level-84 versions of the [Scorpius Pummeler](db:items/item-b201a-blunt), [Bloodsworn Codex](db:items/item-b009a-focus), [Zaria's Pendant](db:items/item-b004a-necklace), [Bysmiel-Sect Legguards](db:items/item-b003a-legs) and [Wendigo Gaze](db:items/item-b106a-medal). The Gaze's +3 [Emboldening Presence](db:skills/skill-playerclass06-summon-briarthorn3-petmodifier) starts to count now that you take that skill; so does the [Bloodsworn Signet](db:items/item-b005a-ring)'s. A Mythical [Reaper of the Accursed](db:items/item-d101-focus) (84, pets +200% damage) replaces the Codex if one drops. At 90, the Revered versions of the faction helm and shoulders give pets +80% damage.
- **Resistances:** all nine at 80% on Ultimate's sheet.
::::

::::bracket{#ghol-acid-ritualist-l-92-100 stage=levelling levels="92–100" after=40-level-100-level}
- **Skills:** [Emboldening Presence](db:skills/skill-playerclass06-summon-briarthorn3-petmodifier) to 12, [Wendigo Totem](db:skills/skill-playerclass06-totem1) to 4.
- **Attributes:** Physique.
- **Gear check:** from 94 you can wear every final piece; put each one on as it drops. Until then keep the level-84 and level-90 pieces: nothing here has to be farmed before 100.
- **Save for 100:** [Black Hand of Sanar'Siin](db:items/item-c013-blunt), [Blightshard Amulet](db:items/item-c021-necklace) and two [Rotmender's Ring](db:items/item-c103-ring)s, level-94 Epics, to awaken at the Runed Orb.
::::

::::bracket{#ghol-acid-ritualist-f-100 stage=final levels="100" after=54-ascension-2}
- **Final respec:** [Rotting Fumes](db:skills/skill-playerclass08-summon-blightbeast2-petmodifier) 12 → 7 and Briarthorn 16 → 7 (gear skill bonuses cover them). This uses the 13 quest skill points, most of them from Ultimate and the Shattered Realm.
- **Skills added:** [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1) to 12, [Soul Harvest](db:skills/skill-playerclass08-soulscythe3) 9, [Wendigo Totem](db:skills/skill-playerclass06-totem1) to 12, [Ground Slam](db:skills/skill-playerclass06-summon-briarthorn2-petmodifier) 4, [Dread](db:skills/skill-playerclass08-soulscythe2) 1, [Call of the Grave](db:skills/skill-playerclass08-callofthegrave) 1, [Mark of Torment](db:skills/skill-playerclass08-soultransfer) 1, [Blood Pact](db:skills/skill-playerclass06-totem2-petmodifier) 1.
- **Devotion:** rebuild into the final set ([the devotion rebuild](step:ghol-acid-ritualist-final-devotion)).
- **Attributes:** 74 points in Physique and 35 in Spirit in total (642 and 330 on the character sheet). A Tonic of Reshaping resets them if you're off ([Character progression](hb:03-character-progression)).
- **Quickbar:** [Bone Harvest](db:skills/skill-playerclass08-soulscythe1) (only to fire Shepherd's Call), Call of the Grave, [Ill Omen](db:skills/skill-playerclass08-illomen1), Mark of Torment, Wendigo Totem and the medal augment's skill.
- **Gear check, sure sources first:** [Eyes of Mogdrogen's Chosen](db:items/item-d322-head) (every Ultimate win against Mogdrogen the Wolf); level-94 [Bysmiel-Sect Legguards](db:items/item-b003a-legs) and [Lunal'Valgoth's Waistguard](db:items/item-b104a-waist) with the resistances you're missing. If you can't get a level-94 copy, keep your level-84 one.
- **Gear check, awakened:** Black Hand of Sanar'Siin in the main hand, Blightshard Amulet, two Rotmender's Rings.
- **Gear check, Ghol's Malice:** [Ghol's Mark](db:items/item-d213-medal), [Ghol's Raiment](db:items/item-d216-torso), [Ghol's Mantle](db:items/item-d217-shoulder) and [Ghol's Reach](db:items/item-d207-hands). Three pieces add 2,400 health and pet bonuses; all four add +3 Blight Fiend and +3 Briarthorn.
- **Gear check, the rest:** Mythical [Reaper of the Accursed](db:items/item-d101-focus) in the off-hand, Mythical [Deathwalker's Grace](db:items/item-d204-feet), [Mogdrogen's Ardor](db:items/item-d113-relic). For any slot still open, wear its fallback from the gear plan.
- **Gear check, stats:** nine resistances at 80% or more and about 13% physical. Look again after the respec and every swap.
- **Components:** [Vitriolic Gallstone](db:items/item-compa-gallstone) (main hand), [Silvercore Bolts](db:items/item-compb-silvercorebolts) (off-hand), [Black Tallow](db:items/item-compa-blacktallow) (medal), [Eldritch Mirror](db:items/item-compb-eldritchmirror) (helm and chest), [Aether Soul](db:items/item-compa-aethersoul) (amulet), [Scaled Hide](db:items/item-compa-scalyhide) (legs), [Mark of Mogdrogen](db:items/item-compb-markofmogdrogen) (boots), [Enchanted Earth](db:items/item-compa-enchantedearth) (gloves and belt), [Bloodied Crystal](db:items/item-compa-bloodiedcrystal) (both rings), [Sacred Plating](db:items/item-compb-sacredplating) (shoulders) ([components and augments](hb:05-items)).
- **Augments:** [Ravager's Eye](db:items/item-b133a-enchant) (both hands), [Rune of the Dark Progenitor](db:items/item-d206-rune) (medal), [Kurn Roc Eye](db:items/item-c301a-enchant) (helm, shoulders, gloves, belt, boots), [Ateph's Will](db:items/item-b207a-enchant) (amulet and one ring), [Dreeg's Veilward](db:items/item-c205a-enchant) (chest and legs), [Sylvarria's Essence](db:items/item-b114a-enchant) (the other ring).
- **Potions:** a Perfected Tincture with Menhirus and Sansochromatis; a Perfected Vial with Amplicorum and Ventorus.

:::variant{when="mod:grimarillion"}
- **Belt upgrade:** Medusa's Sash (level 94) beats [Lunal'Valgoth's Waistguard](db:items/item-b104a-waist) on pet damage: pets get +70% all damage and a 10% chance of +1,300% acid. You lose the rare belt's +1 [Necromancer](db:skills/skill-playerclass08-classtraining-class08) and rolled affixes; recheck your resistances after the swap. It's a random legendary with no fixed farm; its level-25, 50 and 75 versions also help while levelling. Whether your resistances stay capped after the swap is to be confirmed while playing.
- **Relic option:** Apples of Idunn (level 90) swaps Mogdrogen's Ardor's speed toggle for a cast buff: pets get +225% all damage and +15% speed for 8 s every 24 s, plus +20% pet health, +15% total speed and +40% vitality resistance. It needs one more quickbar button. Pelanis crafts it in the Personal Hideout from Hunger of Limos, Kilrian's Soul, Vicious Jawbone, 15 Electrum Coins and 400,000 Iron Bits.
- **Silvercore Bolts:** Grimarillion turns its passive damage buff into an active throw. Your pets do the damage, so the loss is small; whether another off-hand component is better is to be confirmed while playing.
:::
::::

::::loot{#ghol-acid-ritualist-loot-n-act-1 from=00-setup to=03-act-1-cleanup-burrwitch@normal}
- **Look for:** +[Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), +[Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) and +[Necromancer](db:skills/skill-playerclass08-classtraining-class08) skills first; then pet damage and pet health (Bonus to All Pets); then Physique and health. Resistances don't matter much yet: only fix one that's very low.
- **Equip if found:** [Warden's Judgment](db:items/item-b001-bluntb) (mace, +3 Raise Skeletons, needs level 12): :spoiler[Warden Krieg] always drops it ([the Warden](step:03-act-1-warden-boss@normal)). [Marrow Band](db:items/item-c001-ring) (ring, needs 14) and [Acolyte's Cord](db:items/item-c007-waist) (belt, needs 17) are random Epics with +2 Raise Skeletons and pet health: wear them if they drop.
- **Swap when:** a piece gives more +Raise Skeletons or pet damage than what you wear; skill bonuses beat armour and raw damage at this stage.
::::

::::loot{#ghol-acid-ritualist-loot-n-desert from=04-fg-conclave@normal to=07-fg-eldritch-sun@normal}
- **Look for:** +[Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1) and the skeleton skills above; pet damage, pet acid and poison damage, pet attack speed and pet health.
- **Equip if found:** [Scorpius Pummeler](db:items/item-b201a-blunt) (scepter, +3 Blight Fiend, +3 Briarthorn, needs level 20): scorpions all over the Korvan Sands, the Korvan Plateau and the oases ([the farm step](step:ghol-acid-ritualist-pummeler)), and :spoiler[the Duskreaper] 42% of the time ([his fight](step:06-fg-cult-duskreaper@normal)). [Vitriolic Gallstone](db:items/item-compa-gallstone): craft it at any blacksmith at level 20 from 4 Mutagenic Ichor (insects, scorpions included), 4 Aether Crystals and 2,000 Iron Bits. [Korvaak's Burning-Blade](db:items/item-b201a-sword) (dagger, +3 [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), needs 20): the desert's "Ascended" Korvaak heroes, 15%.
- **Buy:** [Emblem of the Leaping Mantis](db:items/item-b202-rune) from the [Cult of Bysmiel](db:factions/faction-bysmiel) at Friendly, for the medal later.
- **Swap when:** you reach level 20: the Pummeler replaces [Warden's Judgment](db:items/item-b001-bluntb), with the Gallstone socketed at once.

:::variant{when="mod:grimarillion"}
- **Grimarillion:** the Darkest Dawn smith also stocks Warden's Judgment, the Scorpius Pummeler, the [Bloodsworn Codex](db:items/item-b009a-focus) and [Zaria's Pendant](db:items/item-b004a-necklace). Medusa's Sash (belt) is a random Epic from level 25 with big pet damage: wear any version that drops.
:::
::::

::::loot{#ghol-acid-ritualist-loot-n-act-2 from=09-act-2-arkovia@normal to=11-act-2-broken-hills@normal}
- **Look for:** +[Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1) until it reaches 16, then +[Shaman](db:skills/skill-playerclass06-classtraining-class06) and +[Summon Briarthorn](db:skills/skill-playerclass06-summon-briarthorn1) once Shaman opens; pet damage and pet health. Start filling resistances toward the cap: Act 3 and 4 hit harder.
- **Equip if found:** [Ascended Casque](db:items/item-b000-hhead) (helm, +3 [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1), needs 18): the "aether-touched" outlaw heroes from the Arkovian Foothills to the Rotting Croplands, 15%.
- **Reputation:** Rovers standing starts at [the Rover camp](step:09-act-2-arkovia-rover-camp@normal). At Respected and level 35 they sell the [Rhowari Void Codex](db:items/item-f005a-focus) (off-hand, pets +18% damage), [Rhowari Shoulderguard](db:items/item-f014a-shoulder) (+2 Briarthorn, pets +18%) and [Rhowari Cuirass](db:items/item-f021a-torso) (+2 [Undead Legion](db:skills/skill-playerclass08-summon-skeleton2), pets +20%).
- **Swap when:** a helm or chest with +skills turns up; take it over a plain one with more armour.
::::

::::loot{#ghol-acid-ritualist-loot-n-act-3 from=12-act-3-homestead@normal to=15-act-3-side-areas@normal}
- **Look for:** +Blight Fiend, +Briarthorn and +[Shaman](db:skills/skill-playerclass06-classtraining-class06); pet damage, pet acid and poison damage, pet health; resistances toward the cap.
- **Equip if found:** Zaria, the Carver, the optional boss of [the Village of Darkvale](step:14-act-3-darkvale-village@normal), always drops **[Zaria's Pendant](db:items/item-b004a-necklace)** (amulet, +1 Shaman, +8% pet health; the level-32 version here) and almost always the **[Bloodsworn Codex](db:items/item-b009a-focus)** (off-hand, +3 Briarthorn). Kill her. **[Spectral Crown](db:items/item-b015a-head)** (helm, +3 [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), pets +32% damage, needs 30): the Wraith of Sorrows always drops it ([A Stranger in Need](step:14-act-3-darkvale-myla@normal)). **[Death-Watcher Pendant](db:items/item-b002a-necklace)** (+1 [Necromancer](db:skills/skill-playerclass08-classtraining-class08), +2 [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1), needs 30): Master Ravok always drops it ([Fort Haron](step:14-act-3-darkvale-ravok@normal)); keep Zaria's Pendant on unless you prefer the Necromancer point. **[Bloodsworn Signet](db:items/item-b005a-ring)** (ring, pets +32% damage and +8% health, needs 35): :spoiler[Thall'Nosh] drops it 30% of the time ([the last boss of Darkvale Gate](step:14-act-3-darkvale-karroz@normal)).
- **Swap when:** the Codex takes the off-hand from anything without +Briarthorn; the Crown takes the head from the Casque; the Signet takes a ring slot from anything without pet damage.
::::

::::loot{#ghol-acid-ritualist-loot-n-act-4 from=16-hidden-path@normal to=20-port-valbury@normal}
- **Look for:** +Blight Fiend, +Briarthorn, +[Shaman](db:skills/skill-playerclass06-classtraining-class06); pet acid, poison and total damage; pet health; resistances to the cap.
- **Equip if found:** **[Bysmiel-Sect Legguards](db:items/item-b003a-legs)** (rolled affixes): the Guardian of Bysmiel always drops them, and nothing else does ([the Guardian](step:17-act-4-fort-ikon-bysmiel@normal)); keep a copy whose affixes fill your resistances. **[Rhowari Lifecaller](db:items/item-f003a-necklace)** (amulet, +2 Briarthorn, pets +18% damage, needs 40): the Rovers at Honored ([Rhowari Legacy](step:18-act-4-plains-rhowari-take@normal) needs the same tier). Weigh it against [Zaria's Pendant](db:items/item-b004a-necklace).
- **Swap when:** legguards with resistances you lack beat any plain legs; the Lifecaller replaces Zaria's Pendant only if the pendant's Shaman point matters less to you than pet damage.
::::

::::loot{#ghol-acid-ritualist-loot-n-malmouth from=22-aom-gloomwald@normal to=26-aom-crown-hill@normal}
- **Look for:** +Blight Fiend, +Briarthorn, +[Necromancer](db:skills/skill-playerclass08-classtraining-class08), +[Shaman](db:skills/skill-playerclass06-classtraining-class06); pet acid, poison and total damage; pet health. From the respec at 50, +[Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) and +[Undead Legion](db:skills/skill-playerclass08-summon-skeleton2) stop counting.
- **Equip if found:** **[Wendigo Gaze](db:items/item-b106a-medal)** (medal, +3 Undead Legion, +6% pet speed, needs 40): wendigo heroes around Barrowholm and Ugdenbog, 10-15%; socket the Emblem. **[Bound Wraith](db:items/item-b103a-focus)** (off-hand, +3 Raise Skeletons, pets +32% damage, needs 40): Ugdall half the time, if you banish him ([the Tomb of Ugdall](step:23-aom-ugdenbog-ugdall@normal)). **[Ascendant Cowl](db:items/item-b102a-head)** (helm, +3 Undead Legion, +3 Briarthorn, pets +32% damage, needs 40): Malmouth's "Ascendant" heroes, about 7%. **:spoiler[Lunal'Valgoth's] Waistguard** (belt, +1 Necromancer, needs 40): half his kills ([the fight](step:24-aom-malmouth-outskirts-bloodsworn@normal)). **[Bargoll's Core](db:items/item-b102a-blunt)** (scepter, +3 Blight Fiend, pets +25% damage, needs 40): Bargoll a third of the time, in a hidden area south-east of the Ugdenbog riftgate; the route sends you there later ([the essence errand](step:31-foa-dread-wastes-ugdenbog@normal)), but he's there now.
- **Swap when:** after the respec at 50, swap skeleton-skill pieces ([Spectral Crown](db:items/item-b015a-head), Bound Wraith) for Fiend and Briarthorn ones: the Ascendant Cowl on the head, the [Bloodsworn Codex](db:items/item-b009a-focus) back in the off-hand. Keep Wendigo Gaze for its pet speed and the Emblem.
::::

::::loot{#ghol-acid-ritualist-loot-n-north from=28-foa-frostveil@normal to=34-pass-wrap-up@normal}
- **Look for:** pet acid, poison and total damage, pet health, +Blight Fiend, +Briarthorn, +[Necromancer](db:skills/skill-playerclass08-classtraining-class08), +[Shaman](db:skills/skill-playerclass06-classtraining-class06). Before Elite: fire, cold, lightning, pierce and poison at 105% on the character sheet, so they sit at 80% after Elite's penalty ([the resistance check](step:34-pass-wrap-up-resists@normal)).
- **Equip if found:** **[Blightshard Amulet](db:items/item-c021-necklace)** (Epic): Grul'Thunn has the best odds, still rare ([the Chthonic tears](step:30-foa-utak-kunar-tears@normal)). The level-24 version only gives pets +6% attack speed and a summoned Rift Scourge, so weigh it against [Zaria's Pendant](db:items/item-b004a-necklace); the acid bonus starts with the level-65 version. **[Legion Hand Cannon](db:items/item-f004b-gun1h)** or **[Legion Voidcutter](db:items/item-f003b-dagger)** (pets +27% damage, needs 50): the [Black Legion](db:factions/faction-blacklegion) at Respected. **[Legion Conjuration Seal](db:items/item-f006b-ring)** (ring, +2 Blight Fiend, pets +35% damage, needs 55) and **[Legion Mark of the Void](db:items/item-f005b-medal)** (medal, pets +27% damage, needs 55; it takes the slot from [Wendigo Gaze](db:items/item-b106a-medal) and its +6% speed): the Black Legion at Honored.
- **Swap when:** the Seal replaces your weaker ring at 55. If you're short of the Elite targets, resistances come before pet damage.
::::

::::loot{#ghol-acid-ritualist-loot-e-campaign from=01-act-1-devils-crossing@elite to=20-port-valbury@elite}
- **Look for:** pet acid, poison and total damage, pet health, +[Master of Death](db:skills/skill-playerclass08-masterofdeath1), +[Spectral Binding](db:skills/skill-playerclass08-spectralarmor1), +all skills; Physique-heavy gear. Keep the five Elite resistances at 80% after the penalty.
- **Equip if found:** higher versions of the levelling pieces as you reach their level: [Zaria's Pendant](db:items/item-b004a-necklace) (52, 70) and the [Bloodsworn Codex](db:items/item-b009a-focus) (50, 70): [Zaria's Pendant and the Bloodsworn Codex](step:14-act-3-darkvale-village@elite) both drop from Zaria in the Village of Darkvale; the [Bloodsworn Signet](db:items/item-b005a-ring) (50, 70): [Bloodsworn Signet, a higher version](step:14-act-3-darkvale-karroz@elite) from the last boss of Darkvale Gate, 30% of the time; [Bysmiel-Sect Legguards](db:items/item-b003a-legs) (60): [Bysmiel-Sect Legguards, a higher version](step:17-act-4-fort-ikon-bysmiel@elite) from the Guardian of Bysmiel. **[Chains of Brandis](db:items/item-b009a-waist)** (belt, +1 [Shaman](db:skills/skill-playerclass06-classtraining-class06), needs 50): Watcher Brandis always drops [Chains of Brandis](step:20-port-valbury-high-town@elite) in High Town.
- **Swap when:** each new version is the same item with bigger numbers: swap the moment you meet its level. [Warden's Judgment](db:items/item-b001-bluntb) is no longer for you: its +Raise Skeletons does nothing since the respec.
::::

::::loot{#ghol-acid-ritualist-loot-e-malmouth-desert from=22-aom-gloomwald@elite to=07-fg-eldritch-sun@elite}
- **Look for:** the same pet stats; +[Master of Death](db:skills/skill-playerclass08-masterofdeath1) and +[Spectral Binding](db:skills/skill-playerclass08-spectralarmor1); resistances you're short of.
- **Equip if found:** **[Wendigo Gaze](db:items/item-b106a-medal)** (55, 70): with Barrowholm friendly, Handarroth, Ollivioth and Yuvolloth, the three wendigos of [The Feast](step:23-aom-ugdenbog-feast@elite), drop it a third of the time each. **:spoiler[Lunal'Valgoth's] Waistguard** (55, 70): [:spoiler[Lunal'Valgoth's] Waistguard, a higher version](step:24-aom-malmouth-outskirts-bloodsworn@elite) half the time. **[Scorpius Pummeler](db:items/item-b201a-blunt)** (55, 70): [Scorpius Pummeler, a higher version](step:06-fg-cult-duskreaper@elite) from :spoiler[the Duskreaper] 42% of the time, and from scorpion heroes. At Respected (level 65): **[Coven Lifebinder Mantle](db:items/item-f102a-shoulder)** (+2 Blight Fiend, +6% pet attack speed) from the Coven, **[Wendigo Spellweaver Spaulders](db:items/item-f115a-shoulder)** (+2 Briarthorn, pets +60% damage) from Barrowholm, and **[Solael Vile Headguard](db:items/item-f212a-head)** (+2 Master of Death, pets +60% damage) from the Elite cult.
- **Swap when:** a faction piece at 65 beats a levelling rare that has no +skills.
::::

::::loot{#ghol-acid-ritualist-loot-e-north from=28-foa-frostveil@elite to=34-pass-wrap-up@elite}
- **Look for:** the same pet stats. Before Ultimate: fire, cold, lightning, pierce and poison at 130% on the sheet, aether, chaos, vitality and bleeding at 105%, so all nine sit at 80% after the penalty ([the resistance check](step:34-pass-wrap-up-resists@elite)).
- **Equip if found:** **[Kurn Bloodsoaked Mantle](db:items/item-f304a-shoulder)** (+2 [Master of Death](db:skills/skill-playerclass08-masterofdeath1), pets +60% damage) or **[Kurn Void Helm](db:items/item-f302a-head)** (pets +60% damage), level 65: the Kurn at Respected. **[Blightshard Amulet](db:items/item-c021-necklace)** (level 65): [Blightshard Amulet, level 65](step:30-foa-utak-kunar-tears@elite) from Grul'Thunn, a rare drop.
- **Swap when:** you're short of the Ultimate targets: trade pet damage for resistances until they're met.
::::

::::loot{#ghol-acid-ritualist-loot-u-act-1-desert from=01-act-1-devils-crossing@ultimate to=07-fg-eldritch-sun@ultimate}
- **Look for:** pet damage, pet health, +all skills, +[Master of Death](db:skills/skill-playerclass08-masterofdeath1), +[Spectral Binding](db:skills/skill-playerclass08-spectralarmor1); all nine resistances at 80% with Ultimate's penalty.
- **Equip if found:** [Scorpius Pummeler](db:items/item-b201a-blunt) (70, 84): [Scorpius Pummeler, a higher version](step:06-fg-cult-duskreaper@ultimate) from :spoiler[the Duskreaper] 42% of the time, and from scorpion heroes. Legendaries drop far more often on Ultimate: pick up every one, for this build or the keep list.
- **Swap when:** a higher version reaches your level, or a legendary with pet damage beats a rare.
::::

::::loot{#ghol-acid-ritualist-loot-u-acts-2-4 from=09-act-2-arkovia@ultimate to=20-port-valbury@ultimate}
- **Look for:** the same; Physique-heavy pieces for health.
- **Equip if found:** [Zaria's Pendant](db:items/item-b004a-necklace) and the [Bloodsworn Codex](db:items/item-b009a-focus) (70, 84): [Zaria's Pendant and the Bloodsworn Codex](step:14-act-3-darkvale-village@ultimate) both drop from Zaria in the Village of Darkvale. [Bysmiel-Sect Legguards](db:items/item-b003a-legs) (75, 84) from [the Guardian of Bysmiel](step:17-act-4-fort-ikon-bysmiel@ultimate): keep the best-rolled copy. **Ignus' Shoulderguards** (+3 Briarthorn): with the Order on Ultimate, [Kymon's Chosen](db:factions/faction-kymonchosen) can turn hostile; their Nemesis, Curate Ignus, always drops them if he comes for you.
- **Swap when:** a copy rolls resistances you're missing; legs and belt are where rolled rares fill the gaps.
::::

::::loot{#ghol-acid-ritualist-loot-u-malmouth-north from=22-aom-gloomwald@ultimate to=34-pass-wrap-up@ultimate}
- **Look for:** pet damage, pet health, +[Necromancer](db:skills/skill-playerclass08-classtraining-class08), +[Shaman](db:skills/skill-playerclass06-classtraining-class06); the nine resistances at 80%.
- **Equip if found:** [Wendigo Gaze](db:items/item-b106a-medal) (84) and **[Soulless Gaze](db:items/item-c106-head)** (helm, +1 Necromancer, needs 75): [Wendigo Gaze or Soulless Gaze](step:23-aom-ugdenbog-feast@ultimate) from Handarroth, Ollivioth and Yuvolloth, the wendigos of The Feast. **:spoiler[Lunal'Valgoth's] Waistguard** (84): [the fight](step:24-aom-malmouth-outskirts-bloodsworn@ultimate). **[Deathwalker's Grace](db:items/item-d204-feet)** (boots, level 75) and the [Blightshard Amulet](db:items/item-c021-necklace): Grul'Thunn has the best odds ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate)). Mogdrogen the Wolf turns hostile on Ultimate and drops the final helm, but he's a level 90-100 fight: leave him for [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes) in the endgame.
- **Swap when:** a legendary from the final list drops: wear it from its level, even before the set is complete.
::::

::::loot{#ghol-acid-ritualist-loot-end-awakening from=40-level-100 to=45-ashes-and-awakening}
- **Look for:** the final pieces (the gear plan). On rolled rares in the legs and belt: the resistances you're missing, +[Necromancer](db:skills/skill-playerclass08-classtraining-class08), pet damage. The final sheet holds 80-83% on nine resistances and 13% physical.
- **Buy:** the Revered augments as each faction gets there ([reputation](step:42-reputation-1-plan), [part 2](step:43-reputation-2-coven)): [Ravager's Eye](db:items/item-b133a-enchant) (Barrowholm), [Kurn Roc Eye](db:items/item-c301a-enchant) (Kurn), [Ateph's Will](db:items/item-b207a-enchant) (Bysmiel), [Dreeg's Veilward](db:items/item-c205a-enchant) (Dreeg), [Sylvarria's Essence](db:items/item-b114a-enchant) (Coven). The [Silvercore Bolts](db:items/item-compb-silvercorebolts) and [Mark of Mogdrogen](db:items/item-compb-markofmogdrogen) blueprints at Respected with Devil's Crossing and the Rovers.
- **Equip if found:** the [Mogdrogen's Ardor](db:items/item-d113-relic) blueprint can be the reward of [The Origin of the Slith](step:42-reputation-1-slith). Awaken the Black Hand, the [Blightshard Amulet](db:items/item-c021-necklace) and each [Rotmender's Ring](db:items/item-c103-ring) at [the Runed Orb](step:45-ashes-and-awakening-awaken) as soon as you hold the Epic and 8 [Ashes of Awakening](db:items/item-craft-awakeningashes).
- **Swap when:** an Awakened piece is made: it replaces its Epic at once.
::::

::::loot{#ghol-acid-ritualist-loot-end-farm from=21-stormheart-secret to=49-endgame-farm-2}
- **Look for:** [Ghol's Mark](db:items/item-d213-medal), Raiment, Mantle and Reach; [Reaper of the Accursed](db:items/item-d101-focus); [Deathwalker's Grace](db:items/item-d204-feet); [Black Hand of Sanar'Siin](db:items/item-c013-blunt); [Rotmender's Rings](db:items/item-c103-ring); level-94 rolled copies of the belt and legs.
- **Equip if found:** **[Eyes of Mogdrogen's Chosen](db:items/item-d322-head)** from [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes), every win. Ghol's set pieces: :spoiler[Yurra Voideye] (best in Ascendant), :spoiler[Naddo the Anointed] and Rinn'Valgoth roll the set's table, under 0.25% a piece a kill; the rest comes from [the loot farm](step:46-endgame-farm-1-loop). **Rotmender's Ring**: the seven Magi, about 0.4% a kill ([the Magi](step:49-endgame-farm-2-magi)).
- **Swap when:** a set piece drops: wear it even before the set is complete, and fix resistances on the rares after.

:::variant{when="mod:grimarillion"}
- **Grimarillion:** Medusa's Sash (level 94) can replace the Waistguard (see the final bracket); it's a random legendary, so keep it from any farm.
:::
::::

::::loot{#ghol-acid-ritualist-loot-end-ascension from=50-ascension-1 to=58-final-state}
- **Look for:** better-rolled copies of the final pieces, and the materials for Ascended affixes: [Ashes of Awakening](db:items/item-craft-awakeningashes), [Soul Fragments](db:items/item-craft-soulgreater), [Celestial Lotus](db:items/item-craft-celestiallotus), [Aspect of Beronath](db:items/item-craft-beronathaspect) and [Aetherial Mutagen](db:items/item-craft-aetherialmutagen).
- **Equip if found:** nothing new: the gear plan is complete. Re-roll Ascended affixes toward the final sheet's resistances.
- **Swap when:** a copy rolls better affixes and your nine resistances stay at 80% or more after the swap.
::::

::::note{#ghol-acid-ritualist-note-report-n for=02-act-1-burrwitch-report@normal}
Fill [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) to 16 before anything else gets a point. Put on any **aether resistance** you've found, then armour.
::::

::::note{#ghol-acid-ritualist-note-krieg-n for=03-act-1-warden-boss@normal}
Send your skeletons in and stay out of reach yourself.

:::plan
1. Go in with all 3 skeletons up and Pet Attack on him.
2. When they fall, keep moving until [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) is ready again; the wait is 18 seconds.
3. The second form hurts whatever hits it up close. Let the skeletons take that, not you.
:::
::::

::::note{#ghol-acid-ritualist-note-smith-n for=03-act-1-cleanup-burrwitch-smith@normal}
Start saving for two [Vitriolic Gallstone](db:items/item-compa-gallstone)s, which any blacksmith makes from level 20. Each takes 4 Mutagenic Ichor (insects drop it), 4 Aether Crystals and 2,000 Iron Bits. One goes in your weapon, the other in your off-hand.
::::

::::note{#ghol-acid-ritualist-note-cult-n for=04-fg-conclave-pledge@normal}
Pledge to **Bysmiel** on this difficulty. At Friendly, buy the [Emblem of the Leaping Mantis](db:items/item-b202-rune) and keep it for the medal you wear from level 40.
::::

::::note{#ghol-acid-ritualist-note-galfang-n for=04-fg-conclave-galfang@normal}
**Cold resistance** first. If your skeletons can't hold the boss, come back at level 20 with a better weapon from the Korvan Sands.

:::plan
Send Pet Attack at the boss again after each pod bursts, or the skeletons stay on the small creatures.
:::
::::

::::note{#ghol-acid-ritualist-note-titanovore-n for=05-fg-korvan-sands-titanovore@normal}
:::plan
Stand more than 12 m away, outside the roar, and let the skeletons fight. Refill them whenever the summon is ready.
:::
::::

::::note{#ghol-acid-ritualist-note-grimmaw-n for=06-fg-cult-grimmaw@normal}
It resists poison and acid by 60%. Your skeletons matter more than the Blight Fiend here, so keep them topped up. Wear **cold resistance**.
::::

::::note{#ghol-acid-ritualist-note-ateph-n for=06-fg-cult-ateph@normal}
Check your standing with the cult when you hand this in: at Friendly, buy the [Emblem of the Leaping Mantis](db:items/item-b202-rune) if you haven't yet.
::::

::::note{#ghol-acid-ritualist-note-duskreaper-n for=06-fg-cult-duskreaper@normal}
Reach level 20 before you leave this area so you can wear the scepter. Socket a [Vitriolic Gallstone](db:items/item-compa-gallstone) in it at once.
::::

::::note{#ghol-acid-ritualist-note-messenger-n for=07-fg-eldritch-sun-messenger@normal}
The second form resists poison and acid by 60%.

:::plan
The first form's death burst can kill your skeletons. Hold [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) until the second form stands up, then refill.
:::
::::

::::note{#ghol-acid-ritualist-note-dravis-n for=07-fg-eldritch-sun-dravis@normal}
:::plan
Use Pet Attack to pick targets: the skeletal golem first, then the thrall, then him.
:::
::::

::::note{#ghol-acid-ritualist-note-kymon-n for=07-fg-eldritch-sun-kymon@normal}
**Fire resistance** first.

:::plan
Cast [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) just after his fire nova, not just before it. During his enrage, stay far back and spend the time refilling.
:::
::::

::::note{#ghol-acid-ritualist-note-korvaak-n for=07-fg-eldritch-sun-korvaak@normal}
He resists nearly every damage type by 35%. Expect a long fight.

:::plan
In the second phase, send Pet Attack at each rift first, then the effigies, then him.
:::
::::

::::note{#ghol-acid-ritualist-note-rovers-n for=09-act-2-arkovia-rover-camp@normal}
Build up the Rovers from here. **Respected** sells pet gear for level 35. **Honored**, by Act 4, opens the quest for your 55th devotion point. Killing undead raises it.
::::

::::note{#ghol-acid-ritualist-note-cronley-n for=10-act-2-twin-falls-cronley@normal}
**Aether resistance** first.

:::plan
His shield takes 90% off all damage for 9 seconds. Use that time to refill your skeletons.
:::
::::

::::note{#ghol-acid-ritualist-note-alkamos-n for=11-act-2-broken-hills-alkamos@normal}
**Cold resistance** first. He doesn't resist poison or acid, so your Blight Fiend hits him in full.

:::plan
His blade sweep hits several skeletons at once. Stay out of its arc and cast [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1) every time it's ready.
:::
::::

::::note{#ghol-acid-ritualist-note-voldrak-n for=11-act-2-broken-hills-voldrak@normal}
He resists poison and acid by 50%, so rely on your skeletons.

:::plan
Stay more than 12 m away. His roar takes up to half your current health inside that range, and your pets can hold him without you.
:::
::::

::::note{#ghol-acid-ritualist-note-rovers-shop-n for=11-act-2-broken-hills-rhowari@normal}
At **Respected**, buy two things here for level 35: [Rhowari Shoulderguard](db:items/item-f014a-shoulder) (+2 Briarthorn) and [Rhowari Cuirass](db:items/item-f021a-torso). Also buy the [Mark of Mogdrogen](db:items/item-compb-markofmogdrogen) blueprint; the final boots use it.
::::

::::note{#ghol-acid-ritualist-note-ravna-n for=13-act-3-factions-ravna@normal}
**Poison and acid resistance** first.

:::plan
Keep sending Pet Attack at her. Left alone, your pets go for the insects she keeps calling.
:::
::::

::::note{#ghol-acid-ritualist-note-side-n for=13-act-3-factions-pledge@normal}
Side with **Kymon's Chosen** here. The Order's gear does back pets, but your gear plan uses none of it, and you join the Order on Ultimate.
::::

::::note{#ghol-acid-ritualist-note-burn-n for=14-act-3-darkvale-burn@normal}
**Save her.** The Witch's Effigy has pet bonuses: carry it in your off-hand until a better one drops later in this area.
::::

::::note{#ghol-acid-ritualist-note-ravok-n for=14-act-3-darkvale-ravok@normal}
He always drops the [Death-Watcher Pendant](db:items/item-b002a-necklace) (+1 Necromancer). Wear it until you get [Zaria's Pendant](db:items/item-b004a-necklace) in the next village.
::::

::::note{#ghol-acid-ritualist-note-village-n for=14-act-3-darkvale-village@normal}
Don't skip Zaria: she carries two of your best levelling pieces. Socket your second [Vitriolic Gallstone](db:items/item-compa-gallstone) in the Codex.
::::

::::note{#ghol-acid-ritualist-note-karroz-n for=14-act-3-darkvale-karroz@normal}
**Chaos resistance** first. Neither form resists poison or acid.

:::plan
The second form's 4-second shield strikes back at whatever hits it. Hold your pet summons until it drops.
:::
::::

::::note{#ghol-acid-ritualist-note-manticore-n for=15-act-3-side-areas-jagged@normal}
Keep every [Manticore Eye](db:items/item-craft-manticore). In the endgame it goes in the altar's centre slot to steer drops toward pet gear.
::::

::::note{#ghol-acid-ritualist-note-flame-n for=15-act-3-side-areas-herald-flame@normal}
It doesn't resist poison or acid, so your Blight Fiend suits it.

:::plan
Stand more than 5 m away. The blast it sets off when hit then lands on your pets, not you.
:::
::::

::::note{#ghol-acid-ritualist-note-dreeg-n for=16-hidden-path-dreeg@normal}
He resists poison and acid by 50%. Rely on your skeletons, and wear **poison and acid resistance** yourself.

:::plan
His poison ring hits hardest from 10 to 20 m, so stay closer than that behind your pets.
:::
::::

::::note{#ghol-acid-ritualist-note-bysmiel-n for=17-act-4-fort-ikon-bysmiel@normal}
Read the affixes on the legguards before you swap: they're there to fill the resistances you lack.
::::

::::note{#ghol-acid-ritualist-note-rhowari-n for=18-act-4-plains-rhowari-take@normal}
Worth a detour for a few Rover bounties if you're short of Honored: this gives the 55th devotion point. Honored also sells the [Rhowari Lifecaller](db:items/item-f003a-necklace) (level 40, +2 Briarthorn), a rival for [Zaria's Pendant](db:items/item-b004a-necklace).
::::

::::note{#ghol-acid-ritualist-note-loghorrean-n for=19-act-4-necropolis-loghorrean@normal}
**Chaos resistance** first.

:::plan
He bites what's in front of him, so stay at his side while your pets hold his face. Refill skeletons at the start of each phase.
:::
::::

::::note{#ghol-acid-ritualist-note-aldritch-n for=20-port-valbury-aldritch@normal}
:::plan
Your pets split between the three if you let them. Use Pet Attack to keep them all on one boss until it dies.
:::
::::

::::note{#ghol-acid-ritualist-note-carraxus-n for=22-aom-gloomwald-carraxus@normal}
It attacks with poison and acid but doesn't resist them: your Blight Fiend does full damage. Wear the resistance yourself.
::::

::::note{#ghol-acid-ritualist-note-barrowholm-n for=22-aom-gloomwald-scorv@normal}
**Fight** Barrowholm this time. You lose nothing you need yet: its gear and augment come from befriending it on Elite and Ultimate.
::::

::::note{#ghol-acid-ritualist-note-grove-n for=23-aom-ugdenbog-grove-gate@normal}
Below level 50, set the grove to Later. Come back once you've respecced: its monsters start at 50.
::::

::::note{#ghol-acid-ritualist-note-ugdall-n for=23-aom-ugdenbog-ugdall@normal}
**Banish him**, don't help him: half the time he drops [Bound Wraith](db:items/item-b103a-focus) (+3 Raise Skeletons, pets +32% damage). Use it until your respec at 50, then go back to the Codex.
::::

::::note{#ghol-acid-ritualist-note-sylvarria-n for=23-aom-ugdenbog-sylvarria@normal}
She resists poison and acid by 50%, so your skeletons do most of the work. Wear **poison and acid resistance** yourself.
::::

::::note{#ghol-acid-ritualist-note-kravall-n for=23-aom-ugdenbog-kravall@normal}
Leave this for after your respec at 50. It resists nearly every damage type by 40%, and its den starts at level 50.
::::

::::note{#ghol-acid-ritualist-note-bloodsworn-n for=24-aom-malmouth-outskirts-bloodsworn@normal}
The boss resists poison and acid by 60%. Afterwards, **leave them to die**: the reputation helps you reach Honored with the Black Legion for a ring at level 55.
::::

::::note{#ghol-acid-ritualist-note-krieg2-n for=26-aom-crown-hill-krieg@normal}
He resists poison and acid by 50%. Refill your skeletons before you go in, and wear **aether resistance**.
::::

::::note{#ghol-acid-ritualist-note-respec-n for=26-aom-crown-hill-creed@normal}
**Respec now if you're level 50**, before the frozen north. At the Spirit Guide in Devil's Crossing, refund Will of the Crypt, Undead Legion and [Raise Skeletons](db:skills/skill-playerclass08-summon-skeleton1), and spend as the 41–50 bracket lists.

Then take off skeleton gear: wear the [Ascendant Cowl](db:items/item-b102a-head) for the Spectral Crown and the [Bloodsworn Codex](db:items/item-b009a-focus) for Bound Wraith.
::::

::::note{#ghol-acid-ritualist-note-garmir-n for=28-foa-frostveil-garmir@normal}
**Cold resistance** first. This is your first big fight with the Blight Fiend and Briarthorn in charge.

:::plan
1. Cast [Ill Omen](db:skills/skill-playerclass08-illomen1) every time it's ready, and keep a Wendigo Totem beside the pets.
2. Recast a dead pet at once. Each has its own 18-second cooldown, so one can hold while the other comes back.
:::
::::

::::note{#ghol-acid-ritualist-note-blackheart-n for=29-foa-ulo-blackheart@normal}
:::plan
Save your pet summons for the end of the tether: the damage he sends back can cost you a pet. Break it by running, then put Pet Attack on him again.
:::
::::

::::note{#ghol-acid-ritualist-note-yurra-n for=29-foa-ulo-yurra@normal}
She resists your pets' poison and acid by 50%, so the fight runs longer. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on her. In wolf form she takes half damage, so use that time to recast pets.
::::

::::note{#ghol-acid-ritualist-note-evernight-n for=29-foa-ulo-evernight@normal}
It resists your pets' poison and acid by 50%, so the fight runs longer. Wear **vitality resistance**, and keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on it.
::::

::::note{#ghol-acid-ritualist-note-krakune-n for=30-foa-utak-kunar-krakune@normal}
Paying him is the easy way out for you: he resists poison and acid by 50%.
::::

::::note{#ghol-acid-ritualist-note-tears-n for=30-foa-utak-kunar-tears@normal}
Rinn'Valgoth resists poison and acid by 60%; Grul'Thunn doesn't resist them. If a [Blightshard Amulet](db:items/item-c021-necklace) drops, keep [Zaria's Pendant](db:items/item-b004a-necklace) on: the low version has no acid bonus.
::::

::::note{#ghol-acid-ritualist-note-bargoll-n for=31-foa-dread-wastes-ugdenbog@normal}
Bargoll drops [Bargoll's Core](db:items/item-b102a-blunt) a third of the time. Use it only if you never found a [Scorpius Pummeler](db:items/item-b201a-blunt), which adds to both pets.
::::

::::note{#ghol-acid-ritualist-note-prodromus-n for=32-foa-black-citadel-prodromus@normal}
He resists your pets' poison and acid by 50%, so the fight runs longer. Wear **chaos resistance** and recast [Ill Omen](db:skills/skill-playerclass08-illomen1) each time he teleports away and back.
::::

::::note{#ghol-acid-ritualist-note-beronath-n for=32-foa-black-citadel-beronath@normal}
**Chaos resistance** first, then poison and vitality.

:::plan
When a dark patch lands under the fight, walk to clean ground, place the next Wendigo Totem there and send Pet Attack again.
:::
::::

::::note{#ghol-acid-ritualist-note-later-n for=34-pass-wrap-up-later@normal}
At **Honored** with the Black Legion, buy the [Legion Conjuration Seal](db:items/item-f006b-ring) (level 55, +2 Blight Fiend) and swap out your weaker ring.
::::

::::note{#ghol-acid-ritualist-note-curiosity-n for=34-pass-wrap-up-curiosity@normal}
While you're Respected here, buy the [Silvercore Bolts](db:items/item-compb-silvercorebolts) blueprint from the faction vendor. The final off-hand uses it.
::::

::::note{#ghol-acid-ritualist-note-resists-n for=34-pass-wrap-up-resists@normal}
Aim for **105%** fire, cold, lightning, pierce and poison on this difficulty's sheet. Give up pet damage to get there.
::::

::::note{#ghol-acid-ritualist-note-start-e for=01-act-1-devils-crossing-new-character@elite}
Stash or sell your skeleton gear, [Warden's Judgment](db:items/item-b001-bluntb) included: its skill bonus does nothing since the respec. On this difficulty you play the desert after Malmouth, not after Act 1.
::::

::::note{#ghol-acid-ritualist-note-krieg-e for=03-act-1-warden-boss@elite}
**Aether resistance** first.

:::plan
Open with [Ill Omen](db:skills/skill-playerclass08-illomen1) and a Wendigo Totem beside the pets. His second form hurts melee attackers, so watch pet health and keep both summons ready.
:::
::::

::::note{#ghol-acid-ritualist-note-alkamos-e for=11-act-2-broken-hills-alkamos@elite}
**Cold resistance** first. He doesn't resist poison or acid, so this sealed dungeon suits your pets.
::::

::::note{#ghol-acid-ritualist-note-voldrak-e for=11-act-2-broken-hills-voldrak@elite}
He resists poison and acid by 50%.

:::plan
Stay out of his 12 m roar. Go in only to cast [Ill Omen](db:skills/skill-playerclass08-illomen1) and drop a Wendigo Totem, then step back.
:::
::::

::::note{#ghol-acid-ritualist-note-side-e for=13-act-3-factions-pledge@elite}
Stay with **Kymon's Chosen**. You switch to the Order on Ultimate, so finish Revered with this side before then.
::::

::::note{#ghol-acid-ritualist-note-dreeg-e for=16-hidden-path-dreeg@elite}
He resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him, and wear **poison and acid resistance** yourself.
::::

::::note{#ghol-acid-ritualist-note-loghorrean-e for=19-act-4-necropolis-loghorrean@elite}
**Chaos resistance** first.

:::plan
Stay at his side while the pets hold his front. Keep at least one pet alive through each phase change.
:::
::::

::::note{#ghol-acid-ritualist-note-barrowholm-e for=22-aom-gloomwald-scorv@elite}
**Befriend** Barrowholm. At Respected, Scorv's Feast gives you three chances at a better [Wendigo Gaze](db:items/item-b106a-medal), and the vendor sells the [Wendigo Spellweaver Spaulders](db:items/item-f115a-shoulder) for level 65.
::::

::::note{#ghol-acid-ritualist-note-sylvarria-e for=23-aom-ugdenbog-sylvarria@elite}
She resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on her, and wear **poison and acid resistance**.
::::

::::note{#ghol-acid-ritualist-note-coven-e for=23-aom-ugdenbog-coven-turnins@elite}
At **Respected**, the Coven sells the [Coven Lifebinder Mantle](db:items/item-f102a-shoulder) for level 65: +2 Blight Fiend and faster pets.
::::

::::note{#ghol-acid-ritualist-note-bloodsworn-e for=24-aom-malmouth-outskirts-bloodsworn@elite}
The boss resists poison and acid by 60%. Afterwards, **free them**: that's what opens the extra desert quest on this difficulty.
::::

::::note{#ghol-acid-ritualist-note-krieg2-e for=26-aom-crown-hill-krieg@elite}
He resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him, and wear **aether resistance**.
::::

::::note{#ghol-acid-ritualist-note-theodin-e for=26-aom-crown-hill-theodin@elite}
**Aether resistance** first. He resists nearly every damage type by 35%.

:::plan
When he leaps in the third form, move 8 m away and leave the pets on him. Save potions for the enrage.
:::
::::

::::note{#ghol-acid-ritualist-note-cult-e for=04-fg-conclave-pledge@elite}
Pledge to **Solael** this time. At Respected, the cult sells the [Solael Vile Headguard](db:items/item-f212a-head) for level 65 (+2 Master of Death, pets +60% damage).
::::

::::note{#ghol-acid-ritualist-note-ekur-e for=04-fg-conclave-eye-of-ekur@elite}
**Cold resistance** first. He resists poison and acid by 33%.

:::plan
Stay in his room: he goes back to his spot if he leaves it. Let the pets hold him, and keep out of the breath cone.
:::
::::

::::note{#ghol-acid-ritualist-note-grimmaw-e for=06-fg-cult-grimmaw@elite}
It resists poison and acid by 60%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on it, and wear **cold resistance**.
::::

::::note{#ghol-acid-ritualist-note-onarix-e for=06-fg-cult-onarix@elite}
**Chaos and vitality resistance** first. It resists poison and acid by 33%.

:::plan
When it enrages, stand well back for 40 seconds and spend the time recasting pets.
:::
::::

::::note{#ghol-acid-ritualist-note-messenger-e for=07-fg-eldritch-sun-messenger@elite}
The second form resists poison and acid by 60%, far more than the first. Save potions for it.
::::

::::note{#ghol-acid-ritualist-note-korvaak-e for=07-fg-eldritch-sun-korvaak@elite}
**Fire resistance** first.

:::plan
Use Pet Attack on the rifts, then the effigies, then him. In the third phase stay more than 12 m away, outside his burning aura.
:::
::::

::::note{#ghol-acid-ritualist-note-kurn-e for=28-foa-frostveil-kurnhold@elite}
At **Respected** and level 65, the Kurn sell the [Kurn Bloodsoaked Mantle](db:items/item-f304a-shoulder) (+2 Master of Death) and the [Kurn Void Helm](db:items/item-f302a-head). Take the mantle first if you wear the Solael helm.
::::

::::note{#ghol-acid-ritualist-note-yurra-e for=29-foa-ulo-yurra@elite}
She resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on her, and recast pets while she's in wolf form.
::::

::::note{#ghol-acid-ritualist-note-evernight-e for=29-foa-ulo-evernight@elite}
It resists poison and acid by 50%. Wear **vitality resistance**, and keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on it.
::::

::::note{#ghol-acid-ritualist-note-tears-e for=30-foa-utak-kunar-tears@elite}
Grul'Thunn is the one to hope for: from level 65 the [Blightshard Amulet](db:items/item-c021-necklace) raises your pets' acid damage. Rinn'Valgoth resists poison and acid by 60%.
::::

::::note{#ghol-acid-ritualist-note-prodromus-e for=32-foa-black-citadel-prodromus@elite}
He resists poison and acid by 50%. Wear **chaos resistance** above the cap, and keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him.
::::

::::note{#ghol-acid-ritualist-note-resists-e for=34-pass-wrap-up-resists@elite}
Aim for **130%** fire, cold, lightning, pierce and poison on this difficulty's sheet, and **105%** aether, chaos, vitality and bleeding.
::::

::::note{#ghol-acid-ritualist-note-start-u for=01-act-1-devils-crossing-new-character@ultimate}
Get all nine resistances to 80% before you worry about pet damage. From here on, keep every [Black Hand of Sanar'Siin](db:items/item-c013-blunt), [Blightshard Amulet](db:items/item-c021-necklace) and [Rotmender's Ring](db:items/item-c103-ring): the level-94 versions become your final weapon, amulet and rings.
::::

::::note{#ghol-acid-ritualist-note-krieg-u for=03-act-1-warden-boss@ultimate}
**Aether resistance** at 80% before you go in.

:::plan
Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him, and both summons ready for the second form.
:::
::::

::::note{#ghol-acid-ritualist-note-cult-u for=04-fg-conclave-pledge@ultimate}
Pledge to **Dreeg**. At Revered they sell [Dreeg's Veilward](db:items/item-c205a-enchant), the augment for your final chest and legs.
::::

::::note{#ghol-acid-ritualist-note-grimmaw-u for=06-fg-cult-grimmaw@ultimate}
It resists poison and acid by 60%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on it, and wear **cold resistance**.
::::

::::note{#ghol-acid-ritualist-note-reaper-u for=06-fg-cult-mind-reaper@ultimate}
**Fire resistance** first. The first form doesn't resist poison or acid; the second does, by 25%.
::::

::::note{#ghol-acid-ritualist-note-messenger-u for=07-fg-eldritch-sun-messenger@ultimate}
The second form resists poison and acid by 60%. Save potions for it.
::::

::::note{#ghol-acid-ritualist-note-korvaak-u for=07-fg-eldritch-sun-korvaak@ultimate}
**Fire resistance** first.

:::plan
Rifts, then effigies, then him, with Pet Attack each time. Stay more than 12 m away in the third phase.
:::
::::

::::note{#ghol-acid-ritualist-note-voldrak-u for=11-act-2-broken-hills-voldrak@ultimate}
He resists poison and acid by 50%. Step in only to cast [Ill Omen](db:skills/skill-playerclass08-illomen1), then get back outside his 12 m roar.
::::

::::note{#ghol-acid-ritualist-note-side-u for=13-act-3-factions-pledge@ultimate}
Switch to the **Order** now. If Kymon's Chosen then send their Nemesis, Curate Ignus, after you, kill him: he always drops shoulders with +3 Briarthorn. He resists poison and acid by 50%.
::::

::::note{#ghol-acid-ritualist-note-dreeg-u for=16-hidden-path-dreeg@ultimate}
He resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him, and wear **poison and acid resistance** yourself.
::::

::::note{#ghol-acid-ritualist-note-bysmiel-u for=17-act-4-fort-ikon-bysmiel@ultimate}
The level-94 legguards need you at 94 when you kill him, and it isn't known if he can be fought again. You can set him to Later, but the Temple of the Three stays shut until you return. A level-84 pair with good resistances also does the job.
::::

::::note{#ghol-acid-ritualist-note-loghorrean-u for=19-act-4-necropolis-loghorrean@ultimate}
**Chaos resistance** at 80% first.

:::plan
Stay at his side, and keep at least one pet in front of him through every phase.
:::
::::

::::note{#ghol-acid-ritualist-note-barrowholm-u for=22-aom-gloomwald-scorv@ultimate}
**Befriend** Barrowholm again. At Revered it sells [Ravager's Eye](db:items/item-b133a-enchant), and you need two for your final weapon and off-hand.
::::

::::note{#ghol-acid-ritualist-note-sylvarria-u for=23-aom-ugdenbog-sylvarria@ultimate}
She resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on her, and wear **poison and acid resistance**.
::::

::::note{#ghol-acid-ritualist-note-larria-u for=23-aom-ugdenbog-larria@ultimate}
**Fight her** instead of warning her off. She and Janaxia have the best odds for the [Reaper of the Accursed](db:items/item-d101-focus), your final off-hand, though it's still under 0.1% a kill.
::::

::::note{#ghol-acid-ritualist-note-bloodsworn-u for=24-aom-malmouth-outskirts-bloodsworn@ultimate}
The boss resists poison and acid by 60%. The level-94 belt needs you at 94 for the kill, and it isn't known if there's a second chance, so set this to Later if you can wait.
::::

::::note{#ghol-acid-ritualist-note-krieg2-u for=26-aom-crown-hill-krieg@ultimate}
He resists poison and acid by 50%. Keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him, and wear **aether resistance**.
::::

::::note{#ghol-acid-ritualist-note-kurn-u for=28-foa-frostveil-kurnhold@ultimate}
Do the Kurn's story quests as they come. At Revered they sell the [Kurn Roc Eye](db:items/item-c301a-enchant), and five of your final pieces take one.
::::

::::note{#ghol-acid-ritualist-note-yurra-u for=29-foa-ulo-yurra@ultimate}
She resists poison and acid by 50%. A set piece here is rare, well under 1%, so kill her once and move on.
::::

::::note{#ghol-acid-ritualist-note-evernight-u for=29-foa-ulo-evernight@ultimate}
It resists poison and acid by 50%. Wear **vitality resistance**, and keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on it.
::::

::::note{#ghol-acid-ritualist-note-tears-u for=30-foa-utak-kunar-tears@ultimate}
Kill Grul'Thunn at level 94 or later if you can wait: that's the version of the amulet you awaken. Rinn'Valgoth resists poison and acid by 60%.
::::

::::note{#ghol-acid-ritualist-note-wolf-u for=32-foa-black-citadel-wolf@ultimate}
Turn the fight down for now. He drops your final helm, but you can't wear it before 94, and he's far above the campaign's bosses.
::::

::::note{#ghol-acid-ritualist-note-prodromus-u for=32-foa-black-citadel-prodromus@ultimate}
He resists poison and acid by 50%. Wear **chaos resistance** above the cap, and keep [Ill Omen](db:skills/skill-playerclass08-illomen1) on him.
::::

::::note{#ghol-acid-ritualist-note-level-end for=40-level-100-level}
From 94, put on each final piece as it drops. Until then keep your level-84 and level-90 gear: nothing needs farming before 100.
::::

::::note{#ghol-acid-ritualist-note-rebuild-end for=40-level-100-rebuild}
Do the final respec now. Take Rotting Fumes from 12 to 7 and Briarthorn from 16 to 7, then add the final bracket's new skills. Attributes end at 74 points in Physique and 35 in Spirit.
::::

::::note{#ghol-acid-ritualist-note-plan-end for=42-reputation-1-plan}
You need five factions at **Revered** for augments: Barrowholm, the Kurn, Bysmiel, Dreeg and the Coven. Do those first; the rest are for achievements.
::::

::::note{#ghol-acid-ritualist-note-crossing-end for=42-reputation-1-devils-crossing}
Buy the [Silvercore Bolts](db:items/item-compb-silvercorebolts) blueprint at Respected if you don't know it yet.
::::

::::note{#ghol-acid-ritualist-note-rovers-end for=42-reputation-1-rovers}
Buy the [Mark of Mogdrogen](db:items/item-compb-markofmogdrogen) blueprint at Respected if you don't know it yet. It goes in your boots.
::::

::::note{#ghol-acid-ritualist-note-coven-end for=43-reputation-2-coven}
At Revered, buy one [Sylvarria's Essence](db:items/item-b114a-enchant) for a ring.
::::

::::note{#ghol-acid-ritualist-note-barrowholm-end for=43-reputation-2-barrowholm}
At Revered, buy two [Ravager's Eye](db:items/item-b133a-enchant) augments: one for the weapon, one for the off-hand.
::::

::::note{#ghol-acid-ritualist-note-cults-end for=43-reputation-2-cults}
Raise Bysmiel and Dreeg first. At Revered, buy two [Ateph's Will](db:items/item-b207a-enchant) from Bysmiel (amulet and a ring) and two [Dreeg's Veilward](db:items/item-c205a-enchant) from Dreeg (chest and legs).
::::

::::note{#ghol-acid-ritualist-note-kurn-end for=43-reputation-2-kurn}
At Revered, buy five [Kurn Roc Eye](db:items/item-c301a-enchant) augments: helm, shoulders, gloves, belt and boots.
::::

::::note{#ghol-acid-ritualist-note-nerfatal-end for=33-nerf-secret-nerfatal}
It resists nearly every damage type by 85%, so plan for a long fight.

:::plan
You can't stop your pets during its second wind. Hold Call of the Grave until those 5 seconds are over.
:::
::::

::::note{#ghol-acid-ritualist-note-ashes-end for=45-ashes-and-awakening-farm}
You have four pieces to awaken: the weapon, the amulet and two rings. That's **32 Ashes** and 800,000 Iron Bits, before the 2 Ashes for each legendary you ascend.
::::

::::note{#ghol-acid-ritualist-note-soul-end for=27-story-of-d-secret-ritual}
Clear the area first. Then dismiss the Blight Fiend and Briarthorn, and switch off Spectral Binding, Master of Death and Mogdrogen's Pact. Don't cast a Wendigo Totem: it hurts everything near it.
::::

::::note{#ghol-acid-ritualist-note-altar-end for=46-endgame-farm-1-altar}
Put a [Manticore Eye](db:items/item-craft-manticore) in the centre slot: it steers drops toward pet gear.
::::

::::note{#ghol-acid-ritualist-note-maggot-end for=08-crate-secret-maggot}
Dismiss both pets, and leave the Wendigo Totem alone. Three of your buffs are toggles: Spectral Binding, Master of Death and Mogdrogen's Pact.

:::plan
Your own hits are weak without pets, so expect to need several casts of Bone Harvest on the target. Have the Personal Rift open before you start.
:::
::::

::::note{#ghol-acid-ritualist-note-crate-end for=08-crate-secret-boss}
He resists nearly every damage type by 80%.

:::plan
Your pets will chase the crates he calls, and each kill makes two more. Keep sending Pet Attack at him.
:::
::::

::::note{#ghol-acid-ritualist-note-avatar-end for=48-superbosses-1-avatar}
He resists nearly every damage type by 85%.

:::plan
Hitting him hurts the attacker, so let the pets do it. Back away yourself for 5 seconds after each discharge, and place a new Wendigo Totem outside the storm.
:::
::::

::::note{#ghol-acid-ritualist-note-ravager-end for=48-superbosses-1-ravager}
You called the **Ravager of Souls** on this difficulty. Bring **vitality** resistance first, then **aether** and **cold**. It resists nearly every damage type by 85%.
::::

::::note{#ghol-acid-ritualist-note-materials-end for=50-ascension-1-materials}
Eleven of the pieces you wear are legendary, not counting the relic, so gather for eleven: 22 Ashes, 55 Soul Fragments, 11 of each other material and 2.75 million Iron Bits. The legs and belt are rares.
::::

::::note{#ghol-acid-ritualist-note-ascend-end for=50-ascension-1-ascend}
Ascend only final pieces. If a slot still holds a stand-in, wait for the real item.
::::

::::note{#ghol-acid-ritualist-note-dread-end for=52-superbosses-2-dread}
It resists nearly every damage type by 85%.

:::plan
Poison over time wears off it fast, so your pets' direct hits count most. Use Call of the Grave each time it's ready.
:::
::::

::::note{#ghol-acid-ritualist-note-farm3-end for=53-endgame-farm-3-loop}
Make the offering with a [Manticore Eye](db:items/item-craft-manticore) in the centre slot again. Look for whatever is still missing of Ghol's four set pieces, the Mythical Reaper of the Accursed and the Mythical Deathwalker's Grace.
::::

::::note{#ghol-acid-ritualist-note-reroll-end for=54-ascension-2-reroll}
If any of your nine resistances is under 80%, reroll for that first. After that, look for pet bonuses.
::::

::::note{#ghol-acid-ritualist-note-pets-end for=57-cleanup-pets}
Your final setup keeps only two pets, so this needs a temporary respec. Raise Skeletons with Undead Legion at 12 gives 8, or 10 with the Blight Fiend and Briarthorn. The other 8 have to come from temporary summons, and it isn't confirmed that you can reach 18.
::::

:::step{#ghol-acid-ritualist-pummeler kind=grind priority=optional est=30m after=05-fg-korvan-sands-arrive@normal at="The Korvan Sands" grants="Scorpius Pummeler, the levelling scepter for your pets" ifSkipped="Keep your current one-handed weapon; the Bloodsworn Codex and Wendigo Gaze still carry the pets until the respec at 50."}
### Optional: Farm the Scorpius Pummeler from scorpions
It's the build's levelling scepter and drops from scorpions of every rank.

1. As you cross the Korvan Sands, kill every scorpion pack you see, champions and heroes included.
2. If it hasn't dropped by the time you've crossed the area, go back over the scorpion spots once.
3. Equip it, and socket a [Vitriolic Gallstone](db:items/item-compa-gallstone) if you have one.

Done when: the [Scorpius Pummeler](db:items/item-b201a-blunt) drops, or after about 30 minutes you keep your current weapon.
:::

:::step{#ghol-acid-ritualist-final-devotion kind=prep priority=recommended est=15m after=40-level-100-rebuild at="The Spirit Guide in Devil's Crossing" learn="hb:04-devotion" verify="The final set keeps a single Crossroads, so Shepherd's Crook has to count its own Ascendant affinity once that Crossroads is refunded. The author's planner sheet allows this; the game's rule isn't in its files. If the game refuses the refund, keep that Crossroads and take one star fewer elsewhere. To be confirmed while playing."}
### Rebuild your devotions into the final set
Three constellations are taken only to open others and refunded on the way, so take them in this order.

1. Refund every levelling star (a Tonic of Clarity clears them all at once).
2. Take the Crossroads that gives Primordial, then Hound 3, Lizard 3, Scarab 4, Stag 4, Panther 4, Lotus 4 and the Crossroads that gives Chaos.
3. Take Rat 4, Behemoth 6, Murmur 4 and Ulo 5.
4. Refund Rat, then take Tree of Life 6.
5. Refund the Primordial Crossroads, take the Ascendant Crossroads, then Shepherd's Crook 5.
6. Refund the Ascendant Crossroads, then take Ishtak 6.
7. Bind the powers: Shepherd's Call → [Bone Harvest](db:skills/skill-playerclass08-soulscythe1), Giant's Blood → [Mogdrogen's Pact](db:skills/skill-playerclass06-natureblessing1), Cleansing Waters → [Ill Omen](db:skills/skill-playerclass08-illomen1), Tree of Life → [Spectral Binding](db:skills/skill-playerclass08-spectralarmor1), Nature's Guardians → [Master of Death](db:skills/skill-playerclass08-masterofdeath1), Murmur → [Summon Blight Fiend](db:skills/skill-playerclass08-summon-blightbeast1).

Done when: you have 55 stars (Tree of Life 6, Behemoth 6, Ishtak 6, Shepherd's Crook 5, Ulo 5, Panther 4, Stag 4, Murmur 4, Scarab 4, Lotus 4, Hound 3, Lizard 3, the Chaos Crossroads) and all six powers bound.
:::

:::step{#ghol-acid-ritualist-bloodsworn-free kind=prep priority=recommended est=1m before=24-aom-malmouth-outskirts-bloodsworn@elite missable="Leaving the Bloodsworn to die closes Fate of the Bloodsworn on Elite" affects="ghol-acid-ritualist-bloodsworn-fate" ifSkipped="Fate of the Bloodsworn never appears in the Elite desert."}
### Free the Bloodsworn on this difficulty
On Elite this route plays the desert after Malmouth, so the desert's Bloodsworn quest can only appear if you free the trapped cultist here.

1. In the next step, after the boss, choose **destroy the runed crystal** to free them (not leave them to die).

Done when: you've freed the Bloodsworn, or decided to skip their desert quest.
:::

:::step{#ghol-acid-ritualist-bloodsworn-fate kind=story priority=optional est=20m after=06-fg-cult-abyd@elite verify="The sources describe this quest only from the Temple of Ateph's lowest floor, which the Bysmiel branch uses; whether another cult's character can reach that floor isn't stated. To be confirmed while playing."}
### Find the Bloodsworn's journal in the Temple of Ateph
Only if you freed the Bloodsworn in Malmouth on this difficulty.

1. Go down through the **Temple of Ateph**, the dungeon before the Ruins of Abyd riftgate, to its lowest floor. The boss there is a Chthonic one instead of the usual guardian.
2. Kill it. A Bloodsworn corpse appears on the floor: take the journal from it. **Fate of the Bloodsworn** completes.

Done when: you hold the journal and the quest is complete, or the boss is the usual one (you didn't free them) and you skip it.
:::

:::step{#ghol-acid-ritualist-mothers-gift kind=story priority=recommended est=5m after=07-fg-eldritch-sun-pendant@elite}
### Take the pendant back to Daila
On Elite you pick up the pendant after Malmouth, so it goes back the other way.

1. Take the riftgate to **Mourndale** and give the **Mother's Pendant** to **Daila**: **A Mother's Gift** completes.
2. Return to the desert by riftgate.

Done when: A Mother's Gift is complete.
:::

:::step{#ghol-acid-ritualist-mogdrogen-eyes kind=grind priority=optional est=30m after=48-superbosses-1-avatar at="Due west of the Aurora Pinnacle riftgate, on Ultimate" grants="Eyes of Mogdrogen's Chosen, the final helm" ifSkipped="Wear your best helm with pet bonuses or the resistances you're missing; you can come back for the fight in any later session."}
### Optional: Fight Mogdrogen the Wolf for his helm
**Prep:** level 94 or higher, so you can wear the helm. He's level 90 to 100 and scales up from there, far beyond the campaign's bosses: go in with all nine resistances at 80% and your potions full. His attacks aren't in this guide's research.

1. Take the **Aurora Pinnacle** riftgate and walk due west to **Mogdrogen the Wolf**, where you met him in [The Great White Wolf](step:32-foa-black-citadel-wolf@ultimate).
2. Talk to him and accept his challenge. On Ultimate he always drops **[Eyes of Mogdrogen's Chosen](db:items/item-d322-head)**, with Ascendant mode on or off.
3. He stays hostile only for the session. If he wins, exit to the main menu, load in again and challenge him once more.

Done when: Eyes of Mogdrogen's Chosen is in your inventory, or you keep your current helm for now and come back once your gear is stronger.
:::
