# Missables — Grim Dawn 1.3.1.2 + Grimarillion v98

Status: draft (2026-12-21), compiled from stages.md and systems.md; no new research.

Softcore: death loses nothing permanent. The owner never plays Hardcore. Evidence refs are as in stages.md. Achievement ids are given only where achievements.md names them; "ach: ?" means a link is plausible but unmapped.

## Permanent per character

- Hostile faction reputation: Vigil, Kymon, Outcast and Barrowholm cannot regain reputation once negative (D001 noRepGainIfNegativeFactions). A hostile choice cannot be undone on that character. Ach: faction Revered items (base-009..012, aom-025..028). Evidence: systems.md SYS-F.
- Barrowholm friendly vs hostile: friendly gives Barrowholm reputation and quests; hostile fights Scorv at once. Ach: aom-002 / aom-003. Evidence: A5:47-62. Settled from the data (D001 `_mpquestcontrol.lua`, `areaequestwendigovillage.lua`): the branch follows the sign of your Barrowholm reputation, hostile leaves it below zero (and Barrowholm can't regain reputation while negative), and on a higher difficulty a reset option sets it to 0 and offers the other branch. So both achievements fit one character across difficulties.
- Blazeheart (ST-6-08): one per character, Ultimate only. Evidence: A6:66-69.
- Step 2 and 4 items of the Ultimate event (SD): one per character, lost ones can be borrowed via shared stash. Evidence: SD:26-28, 39-40. Step 6 consumes your own Sadina's Token and Dark Heart: SD:58-60.
- Stormheart must be kept; discarding it (e.g. after Act 7 clean-up) blocks restarting the chain. Evidence: SH:107 (comment). Settled from the data: the chain checks the base Legendary Stormheart record (`d010_sword`), so the Mythical (upgraded) version doesn't count. Keep a base one.
- Ancestral Sword is confiscated after Restless Dead; cannot be kept. Evidence: A8:219-226.
- Faction choice reputation lock aside, Allies Among the Ashes: wrong side leaves the other hostile. Ach: "Servant of Empyrion" / "Disciple of Uroboruuk" (one side), "Champion of the Order" / "Chosen of Kymon" (other); ids and side mapping not stated. Evidence: A3:104-111.

## Per difficulty (redo on Elite/Ultimate)

- Allies Among the Ashes: one pick per difficulty (3 total) per A3:104-105. Verify: a 2021 forum comment says the choice holds on every difficulty, a Steam snippet says per difficulty (systems.md; to-confirm `faction-choice-per-difficulty`).
- Act 7 faction (Bismeer, Dreeg's, Soleil): permanent per difficulty, redo on another; only one faction's FG quests per difficulty. Ach: fg-202, fg-224/225/226 (all three cults Revered). Evidence: A7:89-92, 391-393. Verify: systems.md says other cults do not turn hostile (single source), so all three at Revered on one character is unconfirmed.
- Soleil's The Word of Rahn entrance locks on difficulties where another faction was taken. Evidence: A7:431-433.
- Meddling Witch (warn or kill Larria): needed on each difficulty or the faction merchant never appears. Evidence: A5:109-113.
- Mine Pests needs Wendigo Wards on each difficulty. Evidence: A5:107.
- Act 4 final boss kill ends the story; next difficulty then unlocks. Evidence: A4:30-33.
- Skill and attribute points repeat per difficulty: Kasparov's Experiment (SQ:4,9); Temple third-shrine attribute point and Attendant skill point (HP:43, 61; SQ:6-7, 11-12). Since 1.2.0.0, finishing on Elite/Ultimate also grants lower ones (HP:118; discussion HP:115-117). Verify: one comment got no skill point after using a difficulty unlock item (HP:108-109).
- Ultimate-only: Hargate's/Kasparov's Crystal (A1:195, 201, 215); The Other You skill point (A6:90, SQ); Tomb of the Eldritch Sun skill point, The Messenger attribute point, Shattered Realm points, Bonebleach Basin (A7:262, 224, 342, 376-378, 441); Act 8 points for Ritual of Cleansing, Cleanse the Land, Dirge of Night, The Dread (A8:108, 180, 371, 256); Sanctum shrines and Hallowed Hill / Hidden Path shrines (SU:2; S001).
- Normal-only: And Not a Drop to Drink bag (A1:74). Elite and Ultimate only: Worthy of Merit (A7:262).
- Shrine counts: Normal 55; 65 shrines needs Elite/Ultimate shrines on top (achievements.md, S001). Ach: base-055..057 (exploration counters). Shrine costs differ by difficulty (SN:4, SU:4).
- Lost Elder relic changes by difficulty. Evidence: A2:92.
- Act 5 start disables the Spirit Guide on that difficulty. Evidence: A4:42-47.
- Chilling End: steal costs 250 Kurn reputation on every difficulty; the mythical amulet needs the Ultimate quest. Evidence: A8:278-285.
- Hidden Path: worth doing on every difficulty (point quests). Evidence: GQ:5-6, 8-22; A4:37, 151-152.

## Timing-sensitive (talk/act before X)

- Paying Tributes: talk to アリシア before Cronley dies or not; if never spoken to until he is dead, talking after still completes it, gives the achievement and spares the town. Leaving before choosing also yields it (A2:189); abandoned dialogue counts as never talked (A2:190). Evidence: A2:107-124, 189-191.
- A Sacrifice: talk to アイザック before finding his item. Evidence: A1:131.
- Report An Old Threat only after returning to the boss-room rift, else Act 3 navigation confuses. Evidence: A2:47-52.
- The Way North vanishes if Allies Among the Ashes is accepted first. Evidence: A3:96-97.
- Culling the Swarm: killing Ravna before accepting, or accepting after her second form, can leave it unreportable; fix by re-session and re-kill. Evidence: A3:345-353 (comments).
- Pine Barrens: accept Manticore Venom before the kill; Tyrant's Hold exit is one-way. Evidence: A3:164-166, 170.
- Kymon's Secret: take quest before the deepest tomb room. Evidence: A3:293; Honored also needed per comment A3:344.
- Hidden Wealth: read the will before opening the treasure; will may not spawn. Evidence: A3:218, 337.
- Too Late for Rescue: dialogue directions only match in Deadman's Gulch. Evidence: A3:148-149.
- Uroboruuk (Korvan City): talk after Dravis dies and before opening the seal; he leaves and the info is lost. Pick up his item. Evidence: A7:222-227.
- Fate of the Bloodsworn: needs the Act 6 NPC freed first; moving past Vanguard before finishing it can leave the boss unchanged. Evidence: A7:332-335.
- The Bloodsworn Damned (Act 6): helping removes the MI legendary boss on that difficulty (replacement drop reportedly added later). Evidence: A6:70-75.
- Mad Ramblings: giving the item to Ivonda first closes the double reward. Evidence: A6:78-83, 138.
- Act 4 final boss: report to Creed for a legendary only if the game was not closed. Evidence: A4:34-36.
- Heights of the Aurora needs Beronath's horn (not consumed). Evidence: A8:408-410.
- Magma orb consumed per door; Strange Ledger not shown in objectives. Evidence: A8:520-523, 356-358.
- Quest items from another difficulty may block Secrets of the Lost. Evidence: A4:165 (comment).
- Making a Deal needs Honored with Homestead. Evidence: A3:76. Outcast quests need skeleton keys: A4:130, 135, 141.
- Secret quest: crates need the first seal broken first; Chilled Heart in pack at the altar; no way back from Bonebleach except via the sanctuary. Evidence: FGS:30-31, 58-60, 73, 113.
- Maw of Enaht: pot in the hidden path. Evidence: A7:316.

## Choices with exclusive outcomes

- Origin of the Slith: give recipe = Kasparov's Gamble (Act 6); keep = Hargate's Mysteries. Evidence: A1:186-204.
- A Cultist in the Midst: kill ディレニ = Blood of Ch'thon; spare = Strange Key. Evidence: A1:162-164. Verify: unconfirmed comment says picking up "Cultist orders" before Act 2 jails him (A1:226).
- Blacksmith: Angrim or Duncan (hire one). Evidence: A1:144-152.
- Skipping Act 1 main blocks AoM Acts 5-6. Evidence: A1:52-61.
- Vengeance (イザヤ): side with, shake down, or fight; living gives an Act 3 merchant. A Familiar Face (Act 3) only appears if he was spared. Evidence: A2:74-80; A3:153-154.
- A Family Crisis, Lost Elder (truth = reputation, lie = relic), Cronley's Secret (Aether clump). Evidence: A2:67-70, 87-92, 133.
- Paying Tributes outcomes: pay 5 scrap, pay 2500 scrap iron, or kill サイラス (town attacked later; For the Children). Evidence: A2:107-124.
- Burn the Taken: Nathaniel (fire dagger) or Laria (caster off-hand); Laria extends in Act 5 with AoM. Evidence: A3:238-243. Trapped and Alone answers: outcomes unstated (A3:223).
- Precious Resources: Fort Ikon/Black Legion or Homestead, +500 / -250. Evidence: A4:90-91.
- The Aetherial Witch: befriend Anasteria (Outcast quests) or kill (Cult Activity). Evidence: A4:94-98. Verify: both on different difficulties not stated. Hostile Outcast makes her a fixed boss (systems.md).
- Barrowholm hostile also adds a dungeon and Reaper Nemeses; A different Hunger (friendly) vs Spirit of Vengeance (hostile). Evidence: systems.md; A8:229, 238.
- Old friend talk or fight. Ach: aom-005 / aom-006 (achievements.md); not located in stages.md.
- Chillborn Curse (lift/strengthen), Keep it in the Family (shield or fight Vesela), Edge of Sanity, Old Wounds, Thieving Grobles. Evidence: A8:322-326, 347-348, 363-364, 488, 356-358.
- Restless Dead spirits: release or capture (Necromancer classes). Evidence: A8:219-226.
- Opposite-side Nemeses: Kymon hostile unlocks Iron Maiden, Curate Ignus; Vigil hostile unlocks Zantarin, Shriek. Evidence: systems.md SYS-F.
- New Harbor peaceful is a choice. Ach: base-046 (achievements.md; stages.md ref not found).

## Open

- Do faction choices and reputation reset per difficulty (decides both-sides achievements): to-confirm `faction-choice-per-difficulty`.
- All three cults Revered on one character (single source, SYS-F).
- Hostile Barrowholm losing reputation and quests: inferred only (A5:50).
- Achievement-to-side mapping for Allies Among the Ashes (A3:109-111); old friend and New Harbor stages refs.
- Difficulty unlock item suppressing the Temple skill point (HP:108-109, single comment).
- Cultist-orders jail effect (A1:226) and Stormheart variants (SH:94-95, 110): comments only.
- Krieg set drop difficulty: treat as Ultimate only, unconfirmed (A6:155-163).
- Act 5 undocumented effects: Cast Off the Flesh (choice picks which Ravager superboss appears, endgame.md) (A5:118-120), Heart of the Forest split (MAP:233-234).
