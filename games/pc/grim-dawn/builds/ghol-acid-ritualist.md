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
      - { stage: levelling, item: "Warden's Judgment (mace, +3 Raise Skeletons, needs level 12)", via: ":spoiler[Warden Krieg] always drops it: [the Warden](step:03-act-1-warden-boss@normal)", fallback: "Any one-handed weapon with +Raise Skeletons or pet damage" }
      - { stage: levelling, item: "Scorpius Pummeler (scepter, needs level 20) with a Vitriolic Gallstone", via: "Scorpions in the Korvan Sands ([the farm step](step:ghol-acid-ritualist-pummeler)); :spoiler[the Duskreaper] drops it 42% of the time ([his fight](step:06-fg-cult-duskreaper@normal)). The Gallstone is a blacksmith recipe everyone knows: 4 Mutagenic Ichor, 4 Aether Crystals and 2,000 Iron Bits", fallback: "Keep Warden's Judgment, then any scepter with pet damage" }
      - { stage: final, item: "Awakened Black Hand of Sanar'Siin (mace) with a Vitriolic Gallstone", via: "A random Epic with no fixed source ([the loot farm](step:46-endgame-farm-1-loop)); awaken it at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Keep the Scorpius Pummeler until the Black Hand drops" }
  - slot: Off-hand
    tiers:
      - { stage: levelling, item: "Bloodsworn Codex (+3 Briarthorn) with a Vitriolic Gallstone", via: "Zaria, the Carver drops it almost every time: [the Village of Darkvale](step:14-act-3-darkvale-village@normal), levels 34-37 on Normal", fallback: "Any off-hand with pet damage" }
      - { stage: final, item: "Mythical Reaper of the Accursed with Silvercore Bolts", via: "A random legendary ([the loot farm](step:46-endgame-farm-1-loop)); Larria and Janaxia in Ugdenbog have the best odds, under 0.1% a kill", fallback: "Keep the Bloodsworn Codex" }
  - slot: Amulet
    tiers:
      - { stage: levelling, item: "Zaria's Pendant (+1 Shaman, +8% pet health, needs level 32)", via: "Zaria, the Carver always drops it, and nothing else does: [the Village of Darkvale](step:14-act-3-darkvale-village@normal)", fallback: "Any amulet with pet damage or +Necromancer skills" }
      - { stage: final, item: "Awakened Blightshard Amulet", via: "A random Epic; Grul'Thunn has the best odds ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate)). Awaken it at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Keep Zaria's Pendant" }
  - slot: Medal
    tiers:
      - { stage: levelling, item: "Wendigo Gaze (+3 Undead Legion, +6% pet speed, needs level 40) with Emblem of the Leaping Mantis", via: "Wendigo heroes around Barrowholm and Ugdenbog (10-15%); on Elite and Ultimate the three ancient wendigos of [The Feast](step:23-aom-ugdenbog-feast@elite) drop it a third of the time each. The Emblem is a Cult of Bysmiel buy at Friendly", fallback: "Any medal with pet bonuses" }
      - { stage: final, item: "Ghol's Mark (Ghol's Malice set)", via: "A random legendary. The frozen north's bosses roll the set's table: :spoiler[Yurra Voideye] ([her fight](step:29-foa-ulo-yurra@ultimate)), :spoiler[Naddo the Anointed] and Rinn'Valgoth, under 0.25% a kill each; also [the loot farm](step:46-endgame-farm-1-loop)", fallback: "Keep Wendigo Gaze" }
  - slot: Head
    tiers:
      - { stage: final, item: "Eyes of Mogdrogen's Chosen", via: "Mogdrogen the Wolf always drops it on Ultimate: [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes)", fallback: "Your best helm with pet bonuses or the resistances you're missing" }
  - slot: Chest
    tiers:
      - { stage: final, item: "Ghol's Raiment (Ghol's Malice set)", via: "Same bosses as Ghol's Mark; it also has a blueprint in the legendary blueprint table (boss chests, monster totems)", fallback: "Your best chest with pet bonuses or the resistances you're missing" }
  - slot: Shoulders
    tiers:
      - { stage: final, item: "Ghol's Mantle (Ghol's Malice set)", via: "Same bosses as Ghol's Mark ([the loot farm](step:46-endgame-farm-1-loop))", fallback: "Your best shoulders with pet bonuses or the resistances you're missing" }
  - slot: Hands
    tiers:
      - { stage: final, item: "Ghol's Reach (Ghol's Malice set)", via: "Same bosses as Ghol's Mark ([the loot farm](step:46-endgame-farm-1-loop))", fallback: "Your best gloves with pet bonuses or the resistances you're missing" }
  - slot: Rings
    tiers:
      - { stage: final, item: "Awakened Rotmender's Ring ×2", via: "A random Epic; the seven Magi of the Tomb of the Heretic roll a ring table that holds it, about 0.4% a kill ([the Magi](step:49-endgame-farm-2-magi)). Awaken both at [the Runed Orb](step:45-ashes-and-awakening-awaken)", fallback: "Your best rings with pet bonuses or the resistances you're missing" }
  - slot: Belt
    tiers:
      - { stage: final, item: "Lunal'Valgoth's Waistguard (rare, +1 Necromancer; keep a copy with useful rolled affixes)", via: ":spoiler[Lunal'Valgoth] drops it half the time ([the fight](step:24-aom-malmouth-outskirts-bloodsworn@ultimate)). The level-94 version needs him killed at 94 or higher; whether he can be fought again isn't known", fallback: "Any belt with the resistances you're missing" }
  - slot: Legs
    tiers:
      - { stage: final, item: "Bysmiel-Sect Legguards (rare; keep a copy with useful rolled affixes)", via: "The Guardian of Bysmiel always drops them, and nothing else does ([the Guardian](step:17-act-4-fort-ikon-bysmiel@ultimate)). The level-94 version needs him killed at 94 or higher; whether he can be fought again isn't known", fallback: "Any legs with the resistances you're missing" }
  - slot: Feet
    tiers:
      - { stage: final, item: "Mythical Deathwalker's Grace", via: "A random legendary; Grul'Thunn has the best odds, about 0.4% a kill ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate))", fallback: "Your best boots with pet bonuses or the resistances you're missing" }
  - slot: Relic
    tiers:
      - { stage: final, item: "Mogdrogen's Ardor (Mythical relic)", via: "Crafted from its blueprint, which can come from the reward of [The Origin of the Slith](step:42-reputation-1-slith) or Black Heart of the Void, or from boss chests and monster totems", fallback: "The best relic whose blueprint you have" }
---

::::bracket{#ghol-acid-ritualist-l-01-10 stage=levelling levels="1–10"}
- **Skills:** Necromancer 9, Raise Skeletons to 16 first, then Bone Harvest 1 and Spectral Binding 1.
- **Quest skill points:** put each into the next bracket's first item.
- **Devotion:** Crossroads (Eldritch), Raven 4, Crossroads (Ascendant), Shepherd's Crook 5. Bind Shepherd's Call to Bone Harvest.
- **Devotion pace:** shrines, not levels, give the points. If you're behind, carry the rest of a bracket's order into the next one.
- **Attributes:** Physique. Spirit only when an item you want to wear needs it.
::::

::::bracket{#ghol-acid-ritualist-l-11-18 stage=levelling levels="11–18"}
- **Skills:** Necromancer to 20, Undead Legion 11, then Summon Blight Fiend 1 and Spectral Wrath 1.
- **Devotion:** Crossroads (Primordial), Eel 3, Toad 4.
- **Attributes:** Physique.
- **Gear check:** Warden's Judgment in the main hand from level 12. Pick up the Scorpius Pummeler in the Korvan Sands even before you can wear it.
::::

::::bracket{#ghol-acid-ritualist-l-19-27 stage=levelling levels="19–27"}
- **Skills:** Necromancer to 25, Undead Legion 12, Will of the Crypt 12, Blight Fiend to 9, Rotting Fumes 1.
- **Devotion:** Crossroads (Chaos), Jackal 3, Bysmiel's Bonds 5.
- **Attributes:** Physique.
- **Gear check:** at 20, the Scorpius Pummeler in the main hand with a Vitriolic Gallstone. Buy the Emblem of the Leaping Mantis at Friendly with the Cult of Bysmiel and hold it for the medal.
::::

::::bracket{#ghol-acid-ritualist-l-28-33 stage=levelling levels="28–33"}
- **Skills:** Blight Fiend to 16. Take Shaman as your second mastery: Shaman 10, Summon Briarthorn 1.
- **Devotion:** Murmur 4, Empty Throne 4.
- **Attributes:** Physique.
- **Gear check:** nothing fixed drops for this build in Act 2; take any helm or off-hand with +Blight Fiend or pet damage.
::::

::::bracket{#ghol-acid-ritualist-l-34-40 stage=levelling levels="34–40"}
- **Skills:** Shaman to 15, Briarthorn to 12, Mogdrogen's Pact 1, Spectral Wrath to 5.
- **Devotion:** Manticore 6. Bind Acid Spray to Summon Blight Fiend.
- **Attributes:** Physique.
- **Gear check:** Bloodsworn Codex and Zaria's Pendant from Zaria, the Carver in the Village of Darkvale; Spectral Crown from the Wraith of Sorrows.
::::

::::bracket{#ghol-acid-ritualist-l-41-50 stage=levelling levels="41–50"}
- **Respec at 50:** at the Spirit Guide in Devil's Crossing, refund Raise Skeletons, Undead Legion and Will of the Crypt (40 points, modifiers first).
- **Skills after the respec:** Necromancer to 40, Blight Burst 12, Rotting Fumes to 12, Spectral Wrath to 10, Ill Omen 10, Shaman to 20, Briarthorn to 16, Heart of the Wild 7, Wendigo Totem 1.
- **Devotion:** Behemoth 3, Mogdrogen the Wolf 6. Bind Howl of Mogdrogen to Ill Omen.
- **Gear check:** Wendigo Gaze with the Emblem of the Leaping Mantis from level 40; :spoiler[Lunal'Valgoth's] Waistguard if it drops in the Malmouth Outskirts.
- **Murmur's power:** no settled binding while levelling; the source binds it to a skill this plan doesn't take. To be confirmed while playing.
- **Attributes:** Physique.

:::variant{when="!mod:grimarillion"}
- **Respec cost:** each refunded skill point costs Iron Bits, and the price rises as you refund more. The exact price for 40 points isn't known: bring all your Iron Bits. To be confirmed while playing.
:::

:::variant{when="mod:grimarillion"}
- **Respec cost:** Grimarillion makes skill and devotion refunds free.
:::
::::

::::bracket{#ghol-acid-ritualist-l-51-60 stage=levelling levels="51–60"}
- **Skills:** Shaman to 25, Oak Skin 10, Heart of the Wild to 10, Mogdrogen's Pact to 3.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-61-70 stage=levelling levels="61–70"}
- **Skills:** Necromancer to 50, Master of Death 10.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-71-80 stage=levelling levels="71–80"}
- **Skills:** Master of Death to 12, Mogdrogen's Pact to 12, Spectral Binding to 10.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-81-91 stage=levelling levels="81–91"}
- **Skills:** Shaman to 40, Emboldening Presence 6.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-92-100 stage=levelling levels="92–100"}
- **Skills:** Emboldening Presence to 12, Wendigo Totem to 4.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-f-100 stage=final levels="100"}
- **Final respec:** Rotting Fumes 12 → 7 and Briarthorn 16 → 7 (gear skill bonuses cover them). This uses the 13 quest skill points, most of them from Ultimate and the Shattered Realm.
- **Skills added:** Spectral Binding to 12, Soul Harvest 9, Wendigo Totem to 12, Ground Slam 4, Dread 1, Call of the Grave 1, Mark of Torment 1, Blood Pact 1.
- **Devotion:** rebuild into the final set ([the devotion rebuild](step:ghol-acid-ritualist-final-devotion)).
- **Attributes:** 74 points in Physique and 35 in Spirit in total (642 and 330 on the character sheet). A Tonic of Reshaping resets them if you're off.
- **Quickbar:** Bone Harvest (only to fire Shepherd's Call), Call of the Grave, Ill Omen, Mark of Torment, Wendigo Totem and the medal augment's skill.
- **Components:** Vitriolic Gallstone (main hand), Silvercore Bolts (off-hand), Black Tallow, Eldritch Mirror ×2, Aether Soul, Scaled Hide, Mark of Mogdrogen, Enchanted Earth ×2, Bloodied Crystal ×2, Sacred Plating.
- **Augments:** Ravager's Eye ×2, Rune of the Dark Progenitor, Kurn Roc Eye ×5, Ateph's Will ×2, Dreeg's Veilward ×2, Sylvarria's Essence.
- **Potions:** a Perfected Tincture with Menhirus and Sansochromatis; a Perfected Vial with Amplicorum and Ventorus.

:::variant{when="mod:grimarillion"}
- **Belt upgrade:** Medusa's Sash (level 94) beats Lunal'Valgoth's Waistguard on pet damage: pets get +70% all damage and a 10% chance of +1,300% acid. You lose the rare belt's +1 Necromancer and rolled affixes; recheck your resistances after the swap. It's a random legendary with no fixed farm; its level-25, 50 and 75 versions also help while levelling. Whether your resistances stay capped after the swap is to be confirmed while playing.
- **Relic option:** Apples of Idunn (level 90) swaps Mogdrogen's Ardor's speed toggle for a cast buff: pets get +225% all damage and +15% speed for 8 s every 24 s, plus +20% pet health, +15% total speed and +40% vitality resistance. It needs one more quickbar button. Pelanis crafts it in the Personal Hideout from Hunger of Limos, Kilrian's Soul, Vicious Jawbone, 15 Electrum Coins and 400,000 Iron Bits.
- **Silvercore Bolts:** Grimarillion turns its passive damage buff into an active throw. Your pets do the damage, so the loss is small; whether another off-hand component is better is to be confirmed while playing.
:::
::::

::::loot{#ghol-acid-ritualist-loot-n-act-1 from=00-setup to=03-act-1-cleanup-burrwitch@normal}
- **Look for:** +Raise Skeletons, +Undead Legion and +Necromancer skills first; then pet damage and pet health (Bonus to All Pets); then Physique and health. Resistances don't matter much yet: only fix one that's very low.
- **Equip if found:** Warden's Judgment (mace, +3 Raise Skeletons, needs level 12): :spoiler[Warden Krieg] always drops it ([the Warden](step:03-act-1-warden-boss@normal)). Marrow Band (ring, needs 14) and Acolyte's Cord (belt, needs 17) are random Epics with +2 Raise Skeletons and pet health: wear them if they drop.
- **Swap when:** a piece gives more +Raise Skeletons or pet damage than what you wear; skill bonuses beat armour and raw damage at this stage.
::::

::::loot{#ghol-acid-ritualist-loot-n-desert from=04-fg-conclave@normal to=07-fg-eldritch-sun@normal}
- **Look for:** +Summon Blight Fiend and the skeleton skills above; pet damage, pet acid and poison damage, pet attack speed and pet health.
- **Equip if found:** Scorpius Pummeler (scepter, +3 Blight Fiend, +3 Briarthorn, needs level 20): scorpions all over the Korvan Sands, the Korvan Plateau and the oases ([the farm step](step:ghol-acid-ritualist-pummeler)), and :spoiler[the Duskreaper] 42% of the time ([his fight](step:06-fg-cult-duskreaper@normal)). Vitriolic Gallstone: craft it at any blacksmith at level 20 from 4 Mutagenic Ichor (insects, scorpions included), 4 Aether Crystals and 2,000 Iron Bits. Korvaak's Burning-Blade (dagger, +3 Raise Skeletons, needs 20): the desert's "Ascended" Korvaak heroes, 15%.
- **Buy:** Emblem of the Leaping Mantis from the Cult of Bysmiel at Friendly, for the medal later.
- **Swap when:** you reach level 20: the Pummeler replaces Warden's Judgment, with the Gallstone socketed at once.

:::variant{when="mod:grimarillion"}
- **Grimarillion:** the Darkest Dawn smith also stocks Warden's Judgment, the Scorpius Pummeler, the Bloodsworn Codex and Zaria's Pendant. Medusa's Sash (belt) is a random Epic from level 25 with big pet damage: wear any version that drops.
:::
::::

::::loot{#ghol-acid-ritualist-loot-n-act-2 from=09-act-2-arkovia@normal to=11-act-2-broken-hills@normal}
- **Look for:** +Summon Blight Fiend until it reaches 16, then +Shaman and +Summon Briarthorn once Shaman opens; pet damage and pet health. Start filling resistances toward the cap: Act 3 and 4 hit harder.
- **Equip if found:** Ascended Casque (helm, +3 Spectral Binding, needs 18): the "aether-touched" outlaw heroes from the Arkovian Foothills to the Rotting Croplands, 15%.
- **Reputation:** Rovers standing starts at [the Rover camp](step:09-act-2-arkovia-rover-camp@normal). At Respected and level 35 they sell the Rhowari Void Codex (off-hand, pets +36% damage), Rhowari Shoulderguard (+2 Briarthorn) and Rhowari Cuirass (+2 Undead Legion).
- **Swap when:** a helm or chest with +skills turns up; take it over a plain one with more armour.
::::

::::loot{#ghol-acid-ritualist-loot-n-act-3 from=12-act-3-homestead@normal to=15-act-3-side-areas@normal}
- **Look for:** +Blight Fiend, +Briarthorn and +Shaman; pet damage, pet acid and poison damage, pet health; resistances toward the cap.
- **Equip if found:** Zaria, the Carver, the optional boss of [the Village of Darkvale](step:14-act-3-darkvale-village@normal), always drops **Zaria's Pendant** (amulet, +1 Shaman, +8% pet health; the level-32 version here) and almost always the **Bloodsworn Codex** (off-hand, +3 Briarthorn). Kill her. **Spectral Crown** (helm, +3 Raise Skeletons, pets +40% damage, needs 30): the Wraith of Sorrows always drops it ([A Stranger in Need](step:14-act-3-darkvale-myla@normal)). **Death-Watcher Pendant** (+1 Necromancer, needs 30): Master Ravok always drops it ([Fort Haron](step:14-act-3-darkvale-ravok@normal)); keep Zaria's Pendant on unless you prefer the Necromancer point.
- **Swap when:** the Codex takes the off-hand from anything without +Briarthorn; the Crown takes the head from the Casque.
::::

::::loot{#ghol-acid-ritualist-loot-n-act-4 from=16-hidden-path@normal to=20-port-valbury@normal}
- **Look for:** +Blight Fiend, +Briarthorn, +Shaman; pet acid, poison and total damage; pet health; resistances to the cap.
- **Equip if found:** **Bysmiel-Sect Legguards** (rolled affixes): the Guardian of Bysmiel always drops them, and nothing else does ([the Guardian](step:17-act-4-fort-ikon-bysmiel@normal)); keep a copy whose affixes fill your resistances. **Rhowari Lifecaller** (amulet, +2 Briarthorn, pets +18% damage, needs 40): the Rovers at Honored, the same tier [Rhowari Legacy](step:18-act-4-plains-rhowari-take@normal) needs. Weigh it against Zaria's Pendant.
- **Swap when:** legguards with resistances you lack beat any plain legs; the Lifecaller replaces Zaria's Pendant only if the pendant's Shaman point matters less to you than pet damage.
::::

::::loot{#ghol-acid-ritualist-loot-n-malmouth from=22-aom-gloomwald@normal to=26-aom-crown-hill@normal}
- **Look for:** +Blight Fiend, +Briarthorn, +Necromancer, +Shaman; pet acid, poison and total damage; pet health. From the respec at 50, +Raise Skeletons and +Undead Legion stop counting.
- **Equip if found:** **Wendigo Gaze** (medal, +3 Undead Legion, +6% pet speed, needs 40): wendigo heroes around Barrowholm and Ugdenbog, 10-15%; socket the Emblem. **Bound Wraith** (off-hand, +3 Raise Skeletons, pets +44% damage, needs 40): Ugdall half the time, if you banish him ([the Tomb of Ugdall](step:23-aom-ugdenbog-ugdall@normal)). **Ascendant Cowl** (helm, +3 Undead Legion, +3 Briarthorn, pets +40% damage, needs 40): Malmouth's "Ascendant" heroes, about 7%. **:spoiler[Lunal'Valgoth's] Waistguard** (belt, +1 Necromancer, needs 40): half his kills ([the fight](step:24-aom-malmouth-outskirts-bloodsworn@normal)). **Bargoll's Core** (scepter, +3 Blight Fiend, pets +35% damage, needs 40): Bargoll a third of the time, in a hidden area south-east of the Ugdenbog riftgate; the route sends you there later ([the essence errand](step:31-foa-dread-wastes-ugdenbog@normal)), but he's there now.
- **Swap when:** after the respec at 50, swap skeleton-skill pieces (Spectral Crown, Bound Wraith) for pet damage or Fiend and Briarthorn ones. Keep Wendigo Gaze for its pet speed and the Emblem.
::::

::::loot{#ghol-acid-ritualist-loot-n-north from=28-foa-frostveil@normal to=34-pass-wrap-up@normal}
- **Look for:** pet acid, poison and total damage, pet health, +Blight Fiend, +Briarthorn, +Necromancer, +Shaman. Before Elite: fire, cold, lightning, pierce and poison at 105% on the character sheet, so they sit at 80% after Elite's penalty ([the resistance check](step:34-pass-wrap-up-resists@normal)).
- **Equip if found:** **Blightshard Amulet** (Epic, the level-24 version and up): Grul'Thunn has the best odds, still rare ([the Chthonic tears](step:30-foa-utak-kunar-tears@normal)). **Legion Hand Cannon** or **Legion Voidcutter** (pets +36% damage, needs 50): the Black Legion at Respected. **Legion Conjuration Seal** (ring, +2 Blight Fiend, pets +35% damage, needs 55) and **Legion Mark of the Void** (medal, +2 Raise Skeletons): the Black Legion at Honored.
- **Swap when:** you're short of the Elite targets: resistances come before pet damage for this swap.
::::

::::loot{#ghol-acid-ritualist-loot-e-campaign from=01-act-1-devils-crossing@elite to=20-port-valbury@elite}
- **Look for:** pet acid, poison and total damage, pet health, +Master of Death, +Spectral Binding, +all skills; Physique-heavy gear. Keep the five Elite resistances at 80% after the penalty.
- **Equip if found:** higher versions of the levelling pieces as you reach their level: Warden's Judgment (52, 70) from [the Warden](step:03-act-1-warden-boss@elite); Zaria's Pendant (52, 70) and the Bloodsworn Codex (50, 70) from Zaria in [the Village of Darkvale](step:14-act-3-darkvale-village@elite); Bysmiel-Sect Legguards (60) from [the Guardian of Bysmiel](step:17-act-4-fort-ikon-bysmiel@elite). **Chains of Brandis** (belt, +1 Shaman, needs 50): Watcher Brandis always drops it, in [High Town](step:20-port-valbury-high-town@elite).
- **Swap when:** each new version is the same item with bigger numbers: swap the moment you meet its level.
::::

::::loot{#ghol-acid-ritualist-loot-e-malmouth-desert from=22-aom-gloomwald@elite to=07-fg-eldritch-sun@elite}
- **Look for:** the same pet stats; +Master of Death and +Spectral Binding; resistances you're short of.
- **Equip if found:** **Wendigo Gaze** (55, 70): with Barrowholm friendly, [The Feast](step:23-aom-ugdenbog-feast@elite) brings out Handarroth, Ollivioth and Yuvolloth, a third of the time each. **:spoiler[Lunal'Valgoth's] Waistguard** (55, 70): [the fight](step:24-aom-malmouth-outskirts-bloodsworn@elite). **Scorpius Pummeler** (55, 70): :spoiler[the Duskreaper] ([his fight](step:06-fg-cult-duskreaper@elite)) and scorpion heroes. At Respected (level 65): **Coven Lifebinder Mantle** (+2 Blight Fiend, +2 Raise Skeletons) from the Coven, **Wendigo Spellweaver Spaulders** (+2 Briarthorn, pets +60% damage) from Barrowholm, and **Solael Vile Headguard** (+2 Master of Death, pets +60% damage) from the Elite cult.
- **Swap when:** a faction piece at 65 beats a levelling rare that has no +skills.
::::

::::loot{#ghol-acid-ritualist-loot-e-north from=28-foa-frostveil@elite to=34-pass-wrap-up@elite}
- **Look for:** the same pet stats. Before Ultimate: fire, cold, lightning, pierce and poison at 130% on the sheet, aether, chaos, vitality and bleeding at 105%, so all nine sit at 80% after the penalty ([the resistance check](step:34-pass-wrap-up-resists@elite)).
- **Equip if found:** **Kurn Bloodsoaked Mantle** (+2 Master of Death, pets +60% damage) or **Kurn Void Helm** (pets +60% damage), level 65: the Kurn at Respected. **Blightshard Amulet** (level 65): Grul'Thunn ([the Chthonic tears](step:30-foa-utak-kunar-tears@elite)).
- **Swap when:** you're short of the Ultimate targets: trade pet damage for resistances until they're met.
::::

::::loot{#ghol-acid-ritualist-loot-u-act-1-desert from=01-act-1-devils-crossing@ultimate to=07-fg-eldritch-sun@ultimate}
- **Look for:** pet damage, pet health, +all skills, +Master of Death, +Spectral Binding; all nine resistances at 80% with Ultimate's penalty.
- **Equip if found:** Warden's Judgment (70) from [the Warden](step:03-act-1-warden-boss@ultimate); Scorpius Pummeler (70, 84) from :spoiler[the Duskreaper] ([his fight](step:06-fg-cult-duskreaper@ultimate)) and scorpion heroes. Legendaries drop far more often on Ultimate: pick up every one, for this build or the keep list.
- **Swap when:** a higher version reaches your level, or a legendary with pet damage beats a rare.
::::

::::loot{#ghol-acid-ritualist-loot-u-acts-2-4 from=09-act-2-arkovia@ultimate to=20-port-valbury@ultimate}
- **Look for:** the same; Physique-heavy pieces for health.
- **Equip if found:** Zaria's Pendant and the Bloodsworn Codex (70, 84) from Zaria in [the Village of Darkvale](step:14-act-3-darkvale-village@ultimate). Bysmiel-Sect Legguards (75, 84) from [the Guardian of Bysmiel](step:17-act-4-fort-ikon-bysmiel@ultimate): keep the best-rolled copy. **Ignus' Shoulderguards** (+3 Briarthorn): with the Order on Ultimate, Kymon's Chosen can turn hostile; their Nemesis, Curate Ignus, always drops them if he comes for you.
- **Swap when:** a copy rolls resistances you're missing; legs and belt are where rolled rares fill the gaps.
::::

::::loot{#ghol-acid-ritualist-loot-u-malmouth-north from=22-aom-gloomwald@ultimate to=34-pass-wrap-up@ultimate}
- **Look for:** pet damage, pet health, +Necromancer, +Shaman; the nine resistances at 80%.
- **Equip if found:** Wendigo Gaze (84) and **Soulless Gaze** (helm, +1 Necromancer, needs 75): Handarroth, Ollivioth and Yuvolloth in [The Feast](step:23-aom-ugdenbog-feast@ultimate). **:spoiler[Lunal'Valgoth's] Waistguard** (84): [the fight](step:24-aom-malmouth-outskirts-bloodsworn@ultimate). **Deathwalker's Grace** (boots, level 75) and the Blightshard Amulet: Grul'Thunn has the best odds ([the Chthonic tears](step:30-foa-utak-kunar-tears@ultimate)). Mogdrogen the Wolf turns hostile on Ultimate and drops the final helm, but he's a level 90-100 fight: leave him for [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes) in the endgame.
- **Swap when:** a legendary from the final list drops: wear it from its level, even before the set is complete.
::::

::::loot{#ghol-acid-ritualist-loot-end-awakening from=40-level-100 to=45-ashes-and-awakening}
- **Look for:** the final pieces (the gear plan). On rolled rares in the legs and belt: the resistances you're missing, +Necromancer, pet damage. The final sheet holds 80-83% on nine resistances and 13% physical.
- **Buy:** the Revered augments as each faction gets there ([reputation](step:42-reputation-1-plan), [part 2](step:43-reputation-2-coven)): Ravager's Eye (Barrowholm), Kurn Roc Eye (Kurn), Ateph's Will (Bysmiel), Dreeg's Veilward (Dreeg), Sylvarria's Essence (Coven). The Silvercore Bolts and Mark of Mogdrogen blueprints at Respected with Devil's Crossing and the Rovers.
- **Equip if found:** the Mogdrogen's Ardor blueprint can be the reward of [The Origin of the Slith](step:42-reputation-1-slith). Awaken the Black Hand, the Blightshard Amulet and each Rotmender's Ring at [the Runed Orb](step:45-ashes-and-awakening-awaken) as soon as you hold the Epic and 8 Ashes of Awakening.
- **Swap when:** an Awakened piece is made: it replaces its Epic at once.
::::

::::loot{#ghol-acid-ritualist-loot-end-farm from=21-stormheart-secret to=49-endgame-farm-2}
- **Look for:** Ghol's Mark, Raiment, Mantle and Reach; Reaper of the Accursed; Deathwalker's Grace; Black Hand of Sanar'Siin; Rotmender's Rings; level-94 rolled copies of the belt and legs.
- **Equip if found:** **Eyes of Mogdrogen's Chosen** from [the wolf fight](step:ghol-acid-ritualist-mogdrogen-eyes), every win. Ghol's set pieces: :spoiler[Yurra Voideye] (best in Ascendant), :spoiler[Naddo the Anointed] and Rinn'Valgoth roll the set's table, under 0.25% a piece a kill; the rest comes from [the loot farm](step:46-endgame-farm-1-loop). **Rotmender's Ring**: the seven Magi, about 0.4% a kill ([the Magi](step:49-endgame-farm-2-magi)).
- **Swap when:** a set piece drops: wear it even before the set is complete, and fix resistances on the rares after.

:::variant{when="mod:grimarillion"}
- **Grimarillion:** Medusa's Sash (level 94) can replace the Waistguard (see the final bracket); it's a random legendary, so keep it from any farm.
:::
::::

::::loot{#ghol-acid-ritualist-loot-end-ascension from=50-ascension-1 to=58-final-state}
- **Look for:** better-rolled copies of the final pieces, and the materials for Ascended affixes: Ashes of Awakening, Soul Fragments, Celestial Lotus, Aspect of Beronath and Aetherial Mutagen.
- **Equip if found:** nothing new: the gear plan is complete. Re-roll Ascended affixes toward the final sheet's resistances.
- **Swap when:** a copy rolls better affixes and your nine resistances stay at 80% or more after the swap.
::::

:::step{#ghol-acid-ritualist-pummeler kind=grind priority=optional est=30m after=05-fg-korvan-sands-arrive@normal at="The Korvan Sands" grants="Scorpius Pummeler, the levelling scepter for your pets" ifSkipped="Keep your current one-handed weapon; the Bloodsworn Codex and Wendigo Gaze still carry the pets until the respec at 50."}
### Optional: Farm the Scorpius Pummeler from scorpions
It's the build's levelling scepter and drops from scorpions of every rank.

1. As you cross the Korvan Sands, kill every scorpion pack you see, champions and heroes included.
2. If it hasn't dropped by the time you've crossed the area, go back over the scorpion spots once.
3. Equip it, and socket a Vitriolic Gallstone if you have one.

Done when: the Scorpius Pummeler drops, or after about 30 minutes you keep your current weapon.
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
7. Bind the powers: Shepherd's Call → Bone Harvest, Giant's Blood → Mogdrogen's Pact, Cleansing Waters → Ill Omen, Tree of Life → Spectral Binding, Nature's Guardians → Master of Death, Murmur → Summon Blight Fiend.

Done when: you have 55 stars (Tree of Life 6, Behemoth 6, Ishtak 6, Shepherd's Crook 5, Ulo 5, Panther 4, Stag 4, Murmur 4, Scarab 4, Lotus 4, Hound 3, Lizard 3, the Chaos Crossroads) and all six powers bound.
:::

:::step{#ghol-acid-ritualist-bloodsworn-free kind=prep priority=recommended est=1m before=24-aom-malmouth-outskirts-bloodsworn@elite}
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
2. Talk to him and accept his challenge. On Ultimate he always drops **Eyes of Mogdrogen's Chosen**, with Ascendant mode on or off.
3. He stays hostile only for the session. If he wins, exit to the main menu, load in again and challenge him once more.

Done when: Eyes of Mogdrogen's Chosen is in your inventory, or you keep your current helm for now and come back once your gear is stronger.
:::
