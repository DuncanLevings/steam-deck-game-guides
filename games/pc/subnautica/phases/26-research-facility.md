---
id: 26-research-facility
title: "Disease Research Facility"
spoilerTitle: "A flooded lab"
summary: "Read the facility's terminals and scan yourself before it is too late."
est: 45m
---

This ruined alien laboratory hangs over the river, 811 m deep. It holds one databank entry that you can only get **before the cure**.

::area[The laboratory]{ends="you have scanned yourself"}

::::step{#26-research-facility-enter kind=story priority=required est=10m at="-264, 281, 811 m deep" learn="hb:17-alien-technology" achievement="lost-river-lab"}
### Reach the laboratory
1. Drive east along the river to **-264, 281**. Broken anchor cables hang around it. Scan one at **-225, 308**.
2. Leave the Cyclops outside and go in with the Prawn Suit or on foot. Getting close earns **Follow the Lost River**.
3. The rooms are flooded, so watch your oxygen.

:::variant{when="mod:bloop-and-blaza"}
A :spoiler[Blaza] hunts at **-523, 144**, 782 m deep, south of your way. It notices vehicles within 25 m. Follow the river's northern side.
:::

Done when: you are inside.
::::

:::step{#26-research-facility-exhibits kind=collect priority=required est=12m at="All rooms"}
### Scan the exhibits
| What | Where |
|---|---|
| Sea dragon egg | -237, 259 at 798 m |
| Rays in their tanks | -244, 251 at 796 m |
| Bones on display | -227, 258 at 797 m |
| Alien flora case | -253, 305 at 815 m |
| Research equipment | -262, 309 at 818 m |
| :spoiler[Warper] and its parts | -262, 300 at 815 m |

Use the terminal at **-268, 250** for the **Damage report**.

Done when: everything in the table is scanned.
:::

:::step{#26-research-facility-data kind=story priority=required est=8m at="-279, 293"}
### Open the data room
1. Put a **purple tablet** in the door at **-276, 297**, 803 m deep.
2. Use the terminal at **-280, 305** for the **Specimen Research Data**.
3. Take the ion cubes at **-261, 310**, **-265, 273** and **-253, 257**.
4. Use the last terminal at **-286, 298**, 816 m deep.

Done when: you have used all three terminals.
:::

:::step{#26-research-facility-self-scan kind=story priority=required est=2m at="Right after the last terminal" learn="hb:18-infection" missable="Scan yourself after the last terminal and before the cure. It is the only source of the Bacterial Infection Report entry."}
### Scan yourself
1. Hold the Scanner and use its **self-scan** button. The Scanner shows the button when nothing is in front of it.
2. Check your databank for **Bacterial Infection Report**.

If it isn't there, use the last terminal again and repeat the scan.

Done when: the Bacterial Infection Report is in your databank.
:::

:::step{#26-research-facility-leave kind=prep priority=required est=5m at="At the deep base or Cyclops"}
### Tick and save
1. Tick your new databank entries.
2. Check that you also have **Alien Facility Locations**, from the control terminal on Mountain Island. If not, go back there before the cure.
3. Save.

Done when: both entries are ticked and the game is saved.
:::
