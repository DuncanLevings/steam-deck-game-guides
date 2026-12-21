# Phase notes — 46 to 58 (endgame blocks)

Written 2026-12-21. Evidence: endgame.md, rates.md, systems.md, achievements.md, stages.md (ST-7-18/19, ST-7-30, ST-8-21/22, ST-8-41), source-notes/systems/endgame-bosses.md, endgame-modes.md, progression-crafting.md, nerfatal-secret.md, W001 achievements page comments (raw), and the game data via gd.py (D001).

## Settled from the data this pass
- Shattered Realm quests: Entering / Exploring / Conquering / Mastering the Shattered Realm complete on conquering shards 2, 6, 10, 20 (`sq_endlessdungeon_01-04.qst`).
- Waystones (`craft_endlessdungeon_keystone_01-07`, text tags): Shattered 2-6, Resonating 8-12, Haunted 14-18, Desecrated 20-24, Celestial 26-30, Eternal 32-36, Death's 38+. Cost: Eldritch Essence + Polished Emerald + 25k/45k/60k/75k/100k/150k Iron Bits, plus Ectoplasm / Corpse Dust / Roiling Blood / Soul Shard / Consecrated Wrappings for tiers 2-6; Death's = Eternal Waystone + Frozen Heart + 150k. Blueprints drop from Realm chests (`chestloot_special_*`).
- Essence stack caps by rule set: shards 1-3 cap 5, 4-8 cap 8, 9-24 cap 10, 25+ cap 12. Celestial Shattered Soul adds 8 stacks at once.
- Splendors of the Shattered Realm = the reward area and a devotion shrine (tagGDX2DevotionShrineG09); Ultimate cost Celestial Lotus (stages.md).
- Ascension (`craft_ascended_*`, `randomroll_ascended_*`): 2 Ashes, 5 Soul Fragments (game name of `craft_soulgreater`), Celestial Lotus, Aspect of Beronath, Aetherial Mutagen, 250,000 Iron Bits. Material recipes: Soul Fragment = 6 Soul Echoes + 25k (S9's "8" is wrong); Aspect = 10 Frozen Aster + 25k or 5 Eldritch Essence + 35k; Lotus = 4 Eldritch Essence + 25k or 25 Ugdenbloom + Polished Emerald + 35k; Mutagen = Wendigo Spirit + 10k or 6 Tainted Brain Matter + Polished Emerald + 35k. Smiths: Galla (Kurn) for Fragment/Aspect; Kaylon and Gaius Ember (AoM) for Lotus/Mutagen.
- Ascended reroll (`craft_ascendantreroll`): Soul Fragments 1,1,1,2,2,2,2,3,... up to 10; Iron Bits 50k, 55k, 60k, 65k, 70k, 80k, 90k, 100k ... past 600k.
- Paying Debts (`sq_13_riggsquest_01.qst`, item tags, creature records): First Seal from Gurblix the Digested (Maw of Enaht), Second from Jarinthor the Sandstorm (Forlorn Bastion), Third from Hallanx the Forgotten (Howling Depths); deliver at the Path of the Damned (Valley of the Chosen); Tomb needs a Skeleton Key; Iris in Morgoneth's Collection; return to Riggs. Morgoneth phase 2 wraiths (up to 7) from `areagtombofhereticbosses.lua`.
- Korvan Secrets chest (`d01_chestsandsacrifice_01`) holds Celestial Essence (`craft_sacrifice`); some desert urn tables too.
- Ulderthorm Tempestborn: Glacial Grotto beyond the Dread Wastes (Kurn bounty `bq_ku14.qst`). Igron Worldbreaker: one world proxy (`p_areah_giant_fire`), position unknown.
- Nyarlathon = Bloodbound (faction User18, `factiongdx3_chthonickurn`) Nemesis; Uber N'erfatal record `beaver_01x` (tagGDX3Boss_Special01D).
- Achievement texts: fg-234 is 60 shrines; the 65/40/100 tops are foa-332/333/334. fg-208 names Vire's Might as its example rush skill.
- Boss skills for Avatar (Ultimate), Ravager x3, Callagadra, Kaisan, Dread, giants, Nyarlathon, Morgoneth, Gurblix, Jarinthor, Uber N'erfatal read from their skill records.

## W001 achievement-page comments used (single sources)
- SR shard achievements: a higher-difficulty clear unlocks the lower one too.
- A Done Deal: since v1.2, each shrine once (not simultaneously); Death shrine rarest.
- Seven Magi: 2 of 7 per session. Bargain Help: provoke Riggs after the debt (or refuse at the start); groups spawn at random desert spots; 5 in one session.
- Crucible: 5M needs Challenger+; 10M needs Gladiator or Challenger with extra spawns; defences 5 Tributes + 10k each, no upgrade needed; blessings 12 Tributes.
- Kubacabra's split pieces counted as several Nemesis kills; SR kills count for kill counters.
