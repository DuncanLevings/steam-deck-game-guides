# Farm loadouts

Research for `handbook/20-farm-loadouts.md`. Checked 2026-12-31 against Update 45. Lxx ids are in `source-manifest.md`, section L. Older ids (Exx, Gxx, Hxx, Pxx) are in their own sections. "Own pick" means no source gives it.

## Read this first

- **No published loadout here was tested on Update 45.** The newest are Update 44.1 (L11 to L17, L20). The Eidolon and Profit-Taker lists are from 2024 and January 2025 (L21 to L23).
- **WarframeGodBuilds lists seven mods for eight slots.** The eighth in the handbook is an own pick, marked "(our pick)" there, unless another source gives it.
- **warframe.today** shows commonly used mods and says they aren't a complete build.
- Ability rules come from the wiki pages (L01 to L10). Update 45 notes show only fixes for loot abilities.

## Loot rules (wiki, L01 to L06)

| Group | Ability | Value |
|---|---|---|
| Alive | Ivara Prowl | steals once |
| Petrified | Atlas Ore Gaze | 25% base, scales with Strength |
| Death | Khora Pilfering Strangledome | 65%, fixed |
| Death | Hydroid Pilfering Swarm | 100%, fixed |
| Corpse | Nekros Desecrate | 54% |
| Corpse | Chesa Kubrow Retrieve | shares the group |

- One success per group per enemy. Different groups stack.
- Desecrate: only Range and Efficiency matter. 10 energy a corpse, or 10 health with Despoil. A body cut in two counts as two.
- Loyal Retriever 13% (Credits and resources), Resourceful Retriever 18% (resources). They exclude each other. Any beast except Venari. Smeeta's Charm lost its pickup bonus in Update 37.
- Vitus Essence from drones: no loot ability works, Retrievers and boosters do. It lies for 5 minutes officially; the wiki also reports 1 to 3 in practice, which the handbook uses.
- Kuva Survival: the Catalyst carrier can be looted again by Nekros, Khora or Hydroid.
- Void Traces: a Retriever can double them on the tenth Reactant (L10).
- Excavation: Pilfering Strangledome can give extra Power Cells (L02); Loyal Retriever doubles Cryotic (L06).

## Where each list comes from

| Handbook list | Sources | Own pick |
|---|---|---|
| Nekros start | L11 | Equilibrium |
| Nekros finished | L11 and L18, merged | Adaptation |
| Khora start | L12 | Pilfering Strangledome |
| Khora finished | L20 full list, L18 agrees | Steel Charge instead of L20's Brief Respite (L12 uses it) |
| Hydroid finished | L13 | Equilibrium |
| Volt speed start | L15 | Augur Message |
| Volt speed finished | L18, with Rolling Guard from L15 in place of Shock Trooper | none |
| Ivara start | L14 | Augur Message |
| Ivara finished | L14 and L18, merged | none |
| Chroma | L18; aura and Exilus from L17 | none |
| Volt Eidolon start | L15 starter | Augur Message, and using it here |
| Volt Eidolon finished | L21 full list | none |
| Trinity Eidolon | L23 full list | none |
| Sniper | L23, without its Riven | none |
| Frost start / finished | L17 | Steel Fiber / Streamline |
| Rhino for the Index | none | all of it |

## Single-source or judged claims

- **Our judgement:** the order Nekros, Volt, Ivara, Khora; "skip" for Hydroid, Atlas and Chroma; Disruption with the main Warframe when alone; flight being awkward on a controller; nothing special for Ayatan hunts or standing.
- **Our judgement:** the three-weapon element set for the Profit-Taker. It applies the merge order in `hb:05-damage`; no guide lists this exact set.
- **Titania as fastest for fissures:** L20 only, a commercial site.
- **Trinity as the calm solo Eidolon pick:** L23. L19 puts Volt first.
- **Steel Essence from Strangledome:** L20 only. Unconfirmed, so left out.
- **Retriever effect on Kuva:** the wiki's lists disagree. Left out.
- **Index:** Revenant and Rhino ignoring the point penalty, and Wukong, Wisp and Mesa as good picks, are from the wiki page on The Index.

## Found wrong or old elsewhere in the pack

- `research/rates.md` treats a Smeeta as a loot bonus. That ended with Update 37.
- Step `35-orbs-prep` suggests one weapon with Heat and Cold, and one with Toxin and Electricity. Those pairs merge into Blast and Corrosive, so the single elements are lost.

## Open

- Where **Health Conversion** drops: not in the decoded tables. The mod was dropped from the Nekros list for that reason.
- A current (2026) Eidolon loadout with full mods. L19 gives picks only, L24 points to videos.
- The eighth mod in the WarframeGodBuilds lists.
- Whether any list needs changing after Update 45. Retry when the sites update.
- How Volt's and Titania's speed feel on the Deck's sticks.

## Blocked or missing

- overframe.gg and forums.warframe.com refuse agents. Not opened.
- LFCarry has no page for Nekros, Hydroid, Ivara, Volt, Gauss or Chroma (404).
- The first requests to wiki.warframe.com sent a browser-style user agent and got 403. Plain curl with its own name was accepted and used for every saved page.
