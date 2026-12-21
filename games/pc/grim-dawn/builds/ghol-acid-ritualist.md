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
      - { stage: levelling, item: "Scorpius Pummeler (scepter) with a Vitriolic Gallstone", via: "step:ghol-acid-ritualist-pummeler", fallback: "Any one-handed weapon or scepter with pet damage" }
      - { stage: final, item: "Awakened Black Hand of Sanar'Siin (mace) with a Vitriolic Gallstone", via: "step:45-ashes-and-awakening-awaken", fallback: "Keep the Scorpius Pummeler until the Black Hand drops" }
  - slot: Off-hand
    tiers:
      - { stage: levelling, item: "Bloodsworn Codex with a Vitriolic Gallstone", via: "Drops from female Chthonic cultists", fallback: "Any off-hand with pet damage" }
      - { stage: final, item: "Mythical Reaper of the Accursed with Silvercore Bolts", via: "step:46-endgame-farm-1-loop", fallback: "Keep the Bloodsworn Codex" }
  - slot: Amulet
    tiers:
      - { stage: levelling, item: "Zaria's Pendant", via: "Drops from one cultist captain", fallback: "Any amulet with pet damage or +Necromancer skills" }
      - { stage: final, item: "Awakened Blightshard Amulet", via: "step:45-ashes-and-awakening-awaken", fallback: "Keep Zaria's Pendant" }
  - slot: Medal
    tiers:
      - { stage: levelling, item: "Wendigo Gaze with Emblem of the Leaping Mantis", via: "Drops from Wendigo bosses and heroes; the Emblem is a Cult of Bysmiel buy at Friendly", fallback: "Any medal with pet bonuses" }
      - { stage: final, item: "Ghol's Mark (Ghol's Malice set)", via: "step:46-endgame-farm-1-loop", fallback: "Keep Wendigo Gaze" }
  - slot: Head
    tiers:
      - { stage: final, item: "Eyes of Mogdrogen's Chosen", via: "step:46-endgame-farm-1-loop", fallback: "Your best helm with pet bonuses or the resistances you're missing" }
  - slot: Chest
    tiers:
      - { stage: final, item: "Ghol's Raiment (Ghol's Malice set)", via: "step:46-endgame-farm-1-loop", fallback: "Your best chest with pet bonuses or the resistances you're missing" }
  - slot: Shoulders
    tiers:
      - { stage: final, item: "Ghol's Mantle (Ghol's Malice set)", via: "step:46-endgame-farm-1-loop", fallback: "Your best shoulders with pet bonuses or the resistances you're missing" }
  - slot: Hands
    tiers:
      - { stage: final, item: "Ghol's Reach (Ghol's Malice set)", via: "step:46-endgame-farm-1-loop", fallback: "Your best gloves with pet bonuses or the resistances you're missing" }
  - slot: Rings
    tiers:
      - { stage: final, item: "Awakened Rotmender's Ring ×2", via: "step:45-ashes-and-awakening-awaken", fallback: "Your best rings with pet bonuses or the resistances you're missing" }
  - slot: Belt
    tiers:
      - { stage: final, item: "Lunal'Valgoth's Waistguard (rare, +1 Necromancer; keep a copy with useful rolled affixes)", via: "step:46-endgame-farm-1-loop", fallback: "Any belt with the resistances you're missing" }
  - slot: Legs
    tiers:
      - { stage: final, item: "Bysmiel-Sect Legguards (rare; keep a copy with useful rolled affixes)", via: "step:46-endgame-farm-1-loop", fallback: "Any legs with the resistances you're missing" }
  - slot: Feet
    tiers:
      - { stage: final, item: "Mythical Deathwalker's Grace", via: "step:46-endgame-farm-1-loop", fallback: "Your best boots with pet bonuses or the resistances you're missing" }
  - slot: Relic
    tiers:
      - { stage: final, item: "Mogdrogen's Ardor (Mythical relic)", via: "Crafted at a blacksmith from its blueprint", fallback: "The best relic whose blueprint you have" }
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
- **Gear check:** Scorpius Pummeler in the main hand once it drops in the Korvan Sands.
::::

::::bracket{#ghol-acid-ritualist-l-19-27 stage=levelling levels="19–27"}
- **Skills:** Necromancer to 25, Undead Legion 12, Will of the Crypt 12, Blight Fiend to 9, Rotting Fumes 1.
- **Devotion:** Crossroads (Chaos), Jackal 3, Bysmiel's Bonds 5.
- **Attributes:** Physique.
- **Gear check:** Bloodsworn Codex and Zaria's Pendant when they drop; Wendigo Gaze with Emblem of the Leaping Mantis once you have both.
::::

::::bracket{#ghol-acid-ritualist-l-28-33 stage=levelling levels="28–33"}
- **Skills:** Blight Fiend to 16. Take Shaman as your second mastery: Shaman 10, Summon Briarthorn 1.
- **Devotion:** Murmur 4, Empty Throne 4.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-34-40 stage=levelling levels="34–40"}
- **Skills:** Shaman to 15, Briarthorn to 12, Mogdrogen's Pact 1, Spectral Wrath to 5.
- **Devotion:** Manticore 6. Bind Acid Spray to Summon Blight Fiend.
- **Attributes:** Physique.
::::

::::bracket{#ghol-acid-ritualist-l-41-50 stage=levelling levels="41–50"}
- **Respec at 50:** at the Spirit Guide in Devil's Crossing, refund Raise Skeletons, Undead Legion and Will of the Crypt (40 points, modifiers first).
- **Skills after the respec:** Necromancer to 40, Blight Burst 12, Rotting Fumes to 12, Spectral Wrath to 10, Ill Omen 10, Shaman to 20, Briarthorn to 16, Heart of the Wild 7, Wendigo Totem 1.
- **Devotion:** Behemoth 3, Mogdrogen the Wolf 6. Bind Howl of Mogdrogen to Ill Omen.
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
