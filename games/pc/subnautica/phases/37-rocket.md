---
id: 37-rocket
title: "The rocket"
spoilerTitle: "The way home"
summary: "Switch the gun off and build the Neptune."
est: 90m
---

You are cured, so the gun will obey you. Then you build the rocket in five parts.

::area[The gun]{ends="the sky is safe"}

:::step{#37-rocket-gun kind=story priority=required est=10m at="402, 1097, then 362, 1082"}
### Switch off the gun
1. Go to the control terminal in the gun building, at **362, 1082**.
2. Use it. This time it accepts you, and the gun shuts down.

The rocket refuses to launch until this is done.

Done when: your PDA says the gun is off.
:::

::area[Building the Neptune]{ends="the rocket stands ready"}

::::step{#37-rocket-materials kind=collect priority=required est=30m at="Your stores" learn="hb:06-materials"}
### Gather everything first
| Part | Materials |
|---|---|
| Platform | 2 titanium ingots, 1 computer chip, 4 lead |
| Gantry | 1 plasteel ingot, 1 copper wire, 1 lubricant |
| Boosters | 1 plasteel ingot, 3 nickel, 2 aerogel, 1 wiring kit |
| Fuel | 1 plasteel ingot, 4 crystalline sulfur, 4 kyanite, 2 ion power cells |
| Cockpit | 1 plasteel ingot, 1 enameled glass, 1 computer chip and the part below |

:::variant{when="!mod:the-prototype"}
The cockpit also takes 1 **Cyclops shield generator** (1 advanced wiring kit, 1 polyaniline, 1 power cell). Make a new one, or take the one out of your Cyclops.
:::

:::variant{when="mod:the-prototype"}
The cockpit also takes 2 **reactor rods** in place of the shield generator the normal game asks for. Each rod is 3 uraninite, 1 lead, 1 titanium and 1 glass. You learn them with the nuclear reactor blueprint.
:::

Ion power cells come from ion batteries, which need ion cubes.

Done when: all five rows are in your lockers.
::::

:::step{#37-rocket-platform kind=story priority=required est=10m at="Deep, open, flat water near home"}
### Build the platform and gantry
1. Drop the Mobile Vehicle Bay in open water, well away from your base.
2. Build the **launch platform**.
3. Climb up, and build the **gantry** at the console on the platform.

Done when: the gantry stands on the platform.
:::

:::step{#37-rocket-stages kind=story priority=required est=15m at="Console on the platform"}
### Build the three stages
1. Build the **boosters**, then the **fuel reserve**, then the **cockpit**, at the same console.
2. Each part takes a while. Fetch the next materials meanwhile.

Done when: you can ride the lift up to the cockpit.
:::

:::step{#37-rocket-pet kind=story priority=optional est=5m at="Beside the platform" ifSkipped="Nothing changes"}
### Say goodbye to your pet
What you get: a short scene, no item.

1. If you released a :spoiler[Cuddlefish], visit it now that the cockpit is built.

Done when: you have said goodbye.
:::
