---
id: slime-slayer
title: "Slime Slayer"
summary: "Light-damage party that clears the caves before the tower. Demonstrates builds."
sources:
  - { title: "Demo build guide (fictional)", url: "https://example.com/demo/slime-slayer", patch: "1.0" }
order:
  - 01-first-steps
  - 03-trial-caves@normal
  - 02-the-tower
picks:
  cave-path: { normal: left-path, hard: right-path }
  patron: patron-mage
skip:
  - { step: 03-trial-caves-chest@normal, why: "The build doesn't use potions until Hard mode." }
masteries: [Light magic, Swords]
online: "Level 12, with the light charm equipped"
stages:
  - { id: levelling, title: "Levelling", from: "level 1" }
  - { id: final, title: "Dawn Blade", from: "goal:slime-slayer-dawn-blade" }
goals:
  - id: slime-slayer-mage-trust
    kind: rep
    target: "Mage's trust: Friendly"
    by: "02-the-tower"
    unlocks: "The light spell upgrade"
  - id: slime-slayer-dawn-blade
    kind: item
    target: "[Dawn Blade](db:items/dawn-blade) equipped"
    by: "03-trial-caves@hard"
gear:
  - slot: Weapon
    tiers:
      - { stage: levelling, item: "Light charm", via: "step:slime-slayer-charm", fallback: "Any wand from the village shop" }
      - { stage: final, item: "db:items/dawn-blade", via: "step:02-the-tower-sword" }
---

::::play{#slime-slayer-play}
- **Skill bar:** Light Bolt first, then Ward.
- **Watch out for:** slimes split when they die; keep moving so the small ones don't surround you.
::::

::::play{#slime-slayer-play-levelling stage=levelling}
- **In a fight:** cast Ward before a pack reaches you, then Light Bolt the nearest slime.
- **Bosses:** the cave warden hits hard up close; stay at range and recast Ward each time it fades.
::::

::::play{#slime-slayer-play-final stage=final}
- **In a fight:** Dawn Strike opens every fight; Light Bolt finishes what's left.
- **Bosses:** cast Ward first, then open with Dawn Strike.
::::

::::bracket{#slime-slayer-l-01-06 stage=levelling levels="1–6" after=01-first-steps}
- **Skills:** put every point into Light Bolt.
- **Attributes:** Spirit only.
- **Gear check:** a staff or wand in the main hand.
::::

::::bracket{#slime-slayer-l-07-12 stage=levelling levels="7–12" after=03-trial-caves@normal}
- **Skills:** Light Bolt to 5, then Ward.
- **Gear check:** the light charm equipped.
::::

::::bracket{#slime-slayer-f-12 stage=final levels="12+" after=03-trial-caves@hard}
- **Skills:** respec into Dawn Strike once the Dawn Blade is equipped.
- **Gear check:** the Dawn Blade and light-resistance armour.
::::

::::loot{#slime-slayer-loot-early from=00-setup to=03-trial-caves@normal}
- **Look for:** wands and staffs with +Spirit; any ring with light damage.
- **Equip if found:** the [Potion](db:items/potion) belt slot upgrade from the cave chests.
- **Swap when:** a wand beats your current one on Spirit, even with a lower attack.
::::

::::loot{#slime-slayer-loot-tower from=02-the-tower to=03-trial-caves@hard}
- **Look for:** the :spoiler[Dawn Blade] on the tower floors; light-resistance armour for the warden.
- **Equip if found:** nothing else here beats the blade.
- **Swap when:** the blade drops; switch the build to its final stage.
::::

::::note{#slime-slayer-note-sword for=02-the-tower-sword}
This is the build's final weapon. Equip it at once and switch to Dawn Strike.
::::

:::step{#slime-slayer-gel kind=grind priority=recommended est=15m after=01-first-steps-slime-grind grants="Slime Gel for the light charm"}
### Farm Slime Gel
Keep fighting slimes in the den's outer ring until one drops Slime Gel.

Done when: you have one Slime Gel, or 15 minutes have passed and you take the fallback charm from the shop.
:::

:::step{#slime-slayer-charm kind=prep priority=recommended est=5m before=03-trial-caves@normal}
### Craft the light charm
Take the Slime Gel to the shop and craft the light charm, then equip it on your strongest attacker.

Done when: the light charm is equipped.
:::
