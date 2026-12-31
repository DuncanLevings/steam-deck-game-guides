# Game data — Soulstone Survivors

Decoded 2026-12-31 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows depot, build 23712095, version string 1.5d2 (1.5.3.2). IL2CPP, metadata version 31, not encrypted.
- SHA-256: `GameAssembly.dll` 075c000fbbf702dd03a4e4cb1fe37afba44351baecf1613bb7258418b3ca2955; `global-metadata.dat` 50c5d8818a81789754ed276202a592890159f30de9a7818fd2be9dc42f4eec7c; `resources.assets` 5b3ad4073fd58bd7909eea75d4214360db67f016a4f3202b6e9552a8c3e52cd0
- The Deck may run the native Linux build. Check that it shows the same version.

## Readable

| What | Tool | Result |
|---|---|---|
| Classes, fields, code listing | Cpp2IL 2022.1.0-pre.19 (from the Megabonk MelonLoader folder), formats `dll_empty`, `diffable-cs`, `isil` | complete |
| Data objects in every asset file | `tools/unitydump` (exact byte length required) | 104,093 of 106,685; every progression table is exact |
| English text | `tools/text.mjs`, `tools/keys.mjs` | 7,716 strings read to the last byte; keys are MurmurHash3 x86-32, seed 37; 3,398 matched to a key so far |

To regenerate: run Cpp2IL for the three formats, `refs.mjs` (lists managed-reference fields, which the DLL output drops), build and run `unitydump`, then `keys.mjs`.

## Checks

- D-CHK1: the in-game achievement collection holds 483, the number on Steam. 392 ids are identical; the other 91 differ only in spelling (88 weapon crafts, 3 Overlord cycles). Compared with Steam's public percentages list, 2026-12-31.
- D-CHK2: every kept object ends exactly at its stored size.

## Scope counts

- D-01: 483 achievements. One more (Endless cycle 5 or later) is in the files but outside the collection.
- D-02: 23 characters, 111 weapons (5 each for 22 characters, 1 for the Blacksmith), 134 runes.
- D-03: central skill tree 46 nodes, 204 ranks; 22 character trees of 33 nodes, 150 ranks, 0.98 to 1.01 million Minor Soulstones each.
- D-04: 5 Survivors maps, 7 curse tiers. Curse achievements stop at tier VI.
- D-05: prestige 150 is a Steam achievement for 22 characters. The Blacksmith needs only prestige 5.
- D-06: three hidden questlines need a map and the first cycle, with no date condition in the quest data: boss runes on the Frozen Wastelands (Bumble), eggs in the Caves of Dhal Zhog (Ruanok), pylons in the Whispering Grove (Camor's Pylon).
- D-07: Titan Hunt has five sigils; Unholy Cathedral has three rituals.

## Not decoded

- `GamePropertiesSO` (fails at byte 352; mostly colours and icons, also reward-object chances). Read by hand if a rate needs it.
- UI, animation, audio and Twitch objects. Not needed.

## Decoded facts used by other files

- D-10 Curse intensity per full tier: I 5, II 11, III 21, IV 33, V 44, VI 53, VII 62 (cumulative). The total equals the game's own maximum constant, 62.
- D-11 Reward bonuses count per tier, not per curse. Each point of intensity taken in a tier adds a step, up to that tier's minimum: 4, 4, 5, 5, 6, 6, 6 (36 in all). Full steps: tiers I and II +40% prestige / +30% Minor Soulstones each; III and IV +70% / +45% each; V and VI +110% / +65% each; VII +160% / +85%. All seven: +600% / +365%. Mineral unlocks come with the last step: rare III, epic IV, legendary V, void essences VI. Traced in `AffixCollectionSO.FillBonusDataWithTierBonuses` and the `AffixGameplayData` constructor. The files also hold a bonus on each curse, but that code never reads it. (Replaces an earlier, wrong sum of +1510%.) A written guide states the same totals.
- D-12 Prestige needed in total per character: level 5 25,000; 10 50,000; 20 102,500; 30 157,500; 40 217,500; 50 282,500; 60 357,500; 70 452,500; 100 957,500; 150 3,532,500.
- D-13 Base prestige per kill: Lord of the Void or Titan 500, Corrupted Void Hunter 200, Bumble or Ruanok 1,000, elites 15 to 110, ordinary enemies 1 to 8. Pillars 200.
- D-14 A Survivors match has five waves of 400, 450, 500, 550 and 600 kills, each calling a Lord. House of Lords adds its Lords to every wave: `SurvivorsGameManager` passes the added quantity to each `SpawnBosses` call. With all three ranks that is 4 Lords per wave, as S10 reports.
- D-15 On the first map, the Overlord portal opens only if match time is under 14:00 and the Endless portal only under 15:00. Traced in `GameManagerUtil.OpenPortalAndObjective`. After that the run continues in the chosen mode.
- D-16 The +40% prestige rune (RuneIncreaseAmountPrestigeGained) and +50% materials rune (RuneMaterialCollector) are Build runes with no Runic Power cost.
- D-17 Bumble's lair: on the Frozen Wastelands, first cycle, collect one of each special soulstone within range 9 of its matching rune: yellow Wicked, green Hateful, blue Vile, purple Rogue, red Corrupted. All five open the portal.
- D-18 Camor's Pylons: Whispering Grove, first cycle. Destroy the first within 120 seconds, then 8 in total; more appear at 10 fixed points of match progress.
- D-19 Ruanok: Caves of Dhal Zhog, first cycle. Break a cage within 120 seconds, then deliver 50 eggs. At most 8 can be carried, each slowing you by 10% up to 80%.
- D-20 Season dates in the files are used only by the menu and title screen, so the three hidden quests are not seasonal.
- D-21 Crafting all 88 weapons costs 1,440,000 Minor Soulstones plus 168 Vile, 208 Wicked, 128 Hateful, 150 Corrupted and 102 Rogue Soulstones.
- D-22 The rune collection lists 134 entries, but 6 can't be obtained: 3 are group headings (Affinity, Inclination, Mastery) and 3 have no name and no unlock. Of the 128 real runes, 62 come from achievements and 66 from skill tree nodes.
- D-23 A curse tier is complete on a map when the match had at least that tier's minimum intensity. One win credits every tier that qualifies, so a win at intensity 30 (minimums of I to VI) covers all of a map's curse achievements. Traced in `SaveSurvivorsMapProgressToPlayerProfile`; the full achievement recheck walks the tiers in order and stops at the first unmet one, so don't skip a tier.
- D-24 All soulstone costs together (central tree, 22 character trees, 88 crafts): 23,679,170 Minor; 983 Vile, 934 Corrupted, 927 Wicked, 796 Hateful, 748 Rogue (4,388 major).
- D-25 Cathedral bonuses (prestige / Minor): Sin +100% / +70%, Hate +200% / +140%, Heresy +300% / +210%.
- D-26 Each character tree unlocks three runes, on its second, third and fourth tier. The first costs 30,000 Minor Soulstones in the Arcane Weaver's tree.
- D-27 Skill points for a character's tree = prestige level (at most 170) minus 20, minus points spent. A tree has 150 ranks, so finishing it needs prestige 170: 5,412,500 prestige. Traced in `GetAvailableSkillPoints`; the constants are 20 and 170. Tiers two to four open after 20, 40 and 60 points, so their runes can be bought from prestige 41, 61 and 81.
- D-28 Weapons 2 to 5 open at prestige 10, 40, 70 and 100 (checked on the Barbarian; the reward pattern is the same for all 22). Prestige 5, 20 and 50 give skills; 30 and 60 give runes, except for the Demon Hunter; 150 gives a skin.
