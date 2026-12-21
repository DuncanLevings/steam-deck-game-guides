# Phase notes — 01-act-1-devils-crossing

Research pass 2026-12-21. Evidence: stages.md Act 1 (W001 claims ST-1-01 … 26, area table, enemy levels), W002 infoboxes (English NPC names), S001 shrines and chests, D001 achievement text.

## Route-changing finding (owner decision needed before writing)
- **base-048 "I Was Not Expecting You, Human"**: the game text (D001 `ach048Desc`) says slay Warden Krieg on Veteran **without your character hitting level 11**. W001's achievement page agrees.
- Krieg's lab areas are Normal 16-30 (S001), so at level 10 the lab's enemies are at least level 16, on Veteran.
- The skeleton (phases 01-03) had Act 1 as a full clear with side quests before Krieg, recommended level 12-18 at phase 03. That would pass level 11 and lose the achievement on this character (it is Veteran-only, so Normal only).
- Options for the owner: (a) Act 1 main path only to Krieg under level 11, with Act 1's side quests, shrines and chests moved after Krieg (a new Normal-only clean-up phase); (b) leave base-048 to a later character played for it; (c) exclude it.

## English names (W002)
Hangman Jarvis (start), Captain John Bourbon (Helping Out, Securing Burrwitch, The Warden), Rook (Welcome to Devil's Crossing), Sahdina (Spirit Guide), Barnabas (And Not a Drop to Drink), Kasparov, Harmond, Faldis (Lower Crossing), Sybil Hart, Torven (Wightmire), Jasper (Cavern), Isaac (Cultist's Lair per W002; W001 says a trapdoor house on the main road before the Foggy Bank rift).

## Phase 01 content (areas in play order)
Devil's Crossing (1-4) → Burial Hill and the Burial Cave (4-7; Kyzogg; shrine, Aether Crystal on Normal) → Devil's Aquifer (7-14; Barnabas's Slith; shrine) → Lower Crossing (2-5; Faldis) → the Old Dump (4-7; Farros) → Wightmire (6-9; rift needs its spawn cleared; Sybil's brother, Torven, Jasper, Isaac; Sodden Hollow 7-10 with Jillius and Neegan). Hargate's Laboratory (30+) is a later Honored faction quest.

## Gaps for the self-sufficiency check
- Where the Devil's Aquifer entrance is and where the 5 scrap for Barnabas come from: not in the library yet (W001 Act 1 raw to read).
- Shrine restore quantities (S001 gives the material only).

## Decisions and fills (2026-12-21)
- Owner: rush Krieg under level 11; side content moves to the clean-up phases.
- Aquifer: trapdoor in the building behind Barnabas → Prison Dungeons → Devil's Aquifer; scrap from breakables in Lower Crossing and the Old Dump (W002 quest page, read in the browser). Viloth is the matriarch. Normal rewards: 350 XP and 300 iron, then 500 XP, +100 Devil's Crossing and the bag.
- Veteran: a check button on the character-creation window (D001 `create_challengebutton.dbr`, text: toggle any time). The 'must complete Normal first' text belongs to the older difficulty window.
- Kyzogg and Viloth are written as story steps: no source for their attacks, and they're quest kills, not act bosses.

---

# Phase notes: 02, 03-act-1-warden, 03-act-1-cleanup-crossing, 03-act-1-cleanup-burrwitch (2026-12-21)

Written after the phases from the evidence their steps already cite; no new browsing. Shared evidence: stages.md "W001 Act 1" (area table lines 95-111, quest table ST-1-01 to ST-1-26 at lines 147-172, choices and gaps at 175-192, enemy levels at 113-140), the raw W001 Act 1 page (`source-notes/raw/W001-wikiwikijp-quests-act1.md`, line refs A1:nn), the W002 infoboxes (`raw/W002-fandom-quest-infoboxes.md`, English NPC and quest names), S001 shrines and chests (`raw/S001-grimtools-shrines-normal.md`, `-ultimate.md`, `-oneshot-chests-normal.md`, `-map-area-levels.md`). Verify flags: none in these four phases. to-confirm.md has no entries for them.

## 02-act-1-burrwitch
- **Route (Foggy Bank, Outskirts, Village):** the main-route sentence A1:87 (Burial Hill, Lower Crossing, Old Dump, Wightmire, Foggy Bank, Outskirts, village rift). The rift list (A1:13-32) puts the Flooded Passage between Foggy Bank and the Outskirts, but A1:87 skips it, so it is treated as optional and left to the clean-up (stages.md gaps, line 192). The Cavern, Cultist's Lair and Flooded Passage are cleanup-only by the owner's rush-Krieg decision (see phase 01 notes).
- **Lost Caravan** starts at the burning cart on Foggy Bank's road (ST-1-16, A1:134-136). Duncan, Angrim and Ulgrim are named in the Outskirts (ST-1-17, ST-1-18; W002 names).
- **Claim the village riftgate:** enemies spawn on approach and must die before the rift activates (ST-1-07, A1:86-88). Securing Burrwitch is an achievement only with Veteran on (achievements.md, base-049; D001 text).
- **Report to Bourbon:** he gives The Warden (ST-1-08). Level 11 limit comes from base-048 (D001 `ach048Desc`; W001 achievement page), the Krieg decision in the phase 01 notes. Normal only, so the check sits in `pass:normal` variants.
- Facts rest on W001 and W002 agreeing; no conflicts. Enemy levels 8-18 (S001 map levels) set the recommended level 6-10.

## 03-act-1-warden
- **Route:** The Warden's Cellar to Hidden Laboratory (area row 11, A1:90-96). The page says the lab has three rifts (ST-1-08); the step tells the player to touch each. Section names (Underground Transit, Abandoned Storerooms, Living Quarters, Ominous Lair, Inner Laboratory, Underground Jail, Hidden Laboratory) come from the same row.
- **Shrine:** the Underground Transit shrine, Aether Crystal on Normal (S001 shrines normal, Act 1 line). **Exalted Stash** in the Abandoned Storerooms or Ominous Lair, one of three spots (S001 chests; stages.md row 11).
- **Boss (Warden Krieg):** two forms, attacks and the sub-12% rally from the Fandom Warden Krieg page (W002 creature page, read in the built-in browser) matched against D001 `warden01.dbr` and `warden02.dbr` skill lists (state.md line 39). Resistances to bring (aether first, then physical) follow those records. Krieg's lab areas are Normal 16-30, The Warden's Cellar 15-25 (S001 map levels), which is why the prep says he out-levels a level-10 character.
- **Achievement base-048:** must die before level 11, deaths cost XP so retries can't push you over (D001 text; the XP-loss-on-death behaviour is general game knowledge recorded in the Death handbook topic, not a Krieg-specific source).
- **Warden's Judgment** drops guaranteed (loot.md, `warden02.dbr`); recorded there, not in the step text.
- **Warden's Chest:** S001 chests list. **Report step:** ST-1-08 (reward: achievement Delivering Justice), Act 2's Murderers and Worse auto-starts (ST-2-01, A2:28-32; the order note is in state.md). The Emissary for Forgotten Gods appears after Krieg dies (stages.md line 829 and its A7:58-66 caveats; the commenters disagree on the exact trigger, unconfirmed, handled in the 04 notes).
- Level limit ends at the report (base-048 is checked at the kill).

## 03-act-1-cleanup-crossing
- **Route order** follows the road out of town (area rows 1-5): town, Burial Hill and Aquifer, Lower Crossing and the Old Dump, Wightmire, back to town.
- **Town quests:** Sybil Hart gives A Sister's Gift (ST-1-12, A1:114-117); Harmond's Something for Nothing (ST-1-09, A1:102-109): prior kills count, taking it adds map stars.
- **Shrines:** Burial Cave and Devil's Aquifer (S001 shrines: Aether Crystal on Normal at Burial Hill; Aquifer entry via the trapdoor behind Barnabas, W002 And Not a Drop to Drink). Elite and Ultimate need other materials, shown on the shrine.
- **Faldis** (ST-1-11, A1:111-113). **Farros, the Rotted** in the Old Dump (ST-1-09; area row 4). **Torven**: 3 Slith necklaces and 100 scrap iron for the Slith Primal Ring (ST-1-13, A1:118-122; necklaces drop without the quest). **Milton Hart** in one of three houses past the road's end, guaranteed amulet (ST-1-12). **Jillius and Neegan** in Sodden Hollow (ST-1-09; levels 7-10). **Jasper** in a Wightmire cave, can't escort (ST-1-14, A1:123-126). **Isaac** in the Cultist's Lair (W002 per phase 01 notes; W001 says a trapdoor house on the main road before the Foggy Bank rift): the missable "talk first, then find the stash" is ST-1-15 (A1:127-131); the stash location ("walk straight west of the riftgate") is not given by either source beyond Isaac's description, noted in stages.md line 187 (which chest ties to which quest is unstated).
- **Hand-in:** Harmond then offers Flesh and Iron (ST-1-10, A1:105-109). The comment that the turn-in NPC changes unless Act 5 is cleared is single-source and unverified (stages.md line 156); no step relies on it.

## 03-act-1-cleanup-burrwitch
- **Route order** follows area rows 6-9: Foggy Bank, Flooded Passage, Outskirts, Village, back to town, then the sanctuary.
- **Lost Caravan:** Luther is caged NNW, NNE or E of the Foggy Bank rift (ST-1-16; A1:136, one comment reports due east). **Shrines:** Foggy Bank Cavern, Flooded Passage and the other kill-to-restore shrines (S001: "Defeat monsters" type for Foggy Bank and the Flooded Passage; Burial Cave in the Outskirts and the Estates by material or monsters). Dynamite rubble in the Flooded Passage is deferred to phase 34 (A1:33-36 warns against detouring early).
- **Ulgrim** (ST-1-17, A1:137-143), **Duncan or Angrim** (ST-1-18, A1:144-152: either/or, the Malleum Menhir), **Balros and Hagra** in Moldering Fields (ST-1-10), **cultist's orders** journal north of the village rift (ST-1-20, A1:158-164), **Darlet** in the Dank Cellar's lower-right corner (ST-1-19, A1:153-157). `affects` and `ifSkipped` on the inventor step link to Dangerous Curiosity (ST-1-23, A1:180-184: needs the apprentice rescued and the Arkovian bridge repaired).
- **Fabric:** The Seamstress (ST-1-22, A1:173-179) is a Friendly+ faction quest, hence the fallback to the phase 34 sweep.
- **Dilenni:** kill gives Blood of Ch'thon, spare gives the Strange Key and a later mini-boss fight in Cronley's Hideout (ST-1-20, A1:164). **Salazar** and the Depraved Sanctuary: the key opens the door (ST-1-21, A1:165-172), achievement The End of Depravity fires on killing Salazar (D001 / W001 achievements); sanctuary enemies start at 18 on Normal (S001 map levels, Depraved Sanctuary 18+).
- The build file's "Bloodsworn-free" and Hargate's quests (ST-1-24 to ST-1-26) are not in these phases: they belong to the faction phases (42-43) and the Hargate notes in 34-45.
