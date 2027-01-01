# Boss fights in The Convergence 2.2.1

Research of 2026-12-31. No written strategy for these fights was found. Nearly all evidence here is the mod's own files.

## How to read this

- **FILES**: read from the installed 2.2.1 files: attack, bullet, effect and NPC tables, animation timing, AI scripts, map events.
- **SEEN**: reported by a player or wiki page. The version is named.
- **Unmodded only**: the files match the original game here, so original advice applies. Not seen in the mod.
- Damage numbers are raw table values before level scaling and defence. Use them for type and relative size only.
- `@1.2 s` is the time from the start of the move to the hit.
- "AI same" means the script compares equal to the original game's.
- **Limits**: names of attacks are the authors' notes. Model shape was not viewed: "body" means which character's animations it uses. Several changed AI scripts (Watchdog aside: Old Demon King, Yhorm, Dancer, Deacons, Faraam, Friede's later parts) also exist as an original copy in a map bundle. Which copy wins is not proven. The Consumed King and the Beheaded Knight are not affected: their maps hold no copy of Gundyr's script, only the mod's shared one exists. Pontiff's map copy is an empty file. Points that hang on it are marked **(AI copy)**.
- `research/source-notes/tools/evread.mjs` now prints health checks with comparison and percentage (it used to show 0).

## Fights with no write-up before

### Watchdog of Firelink (01-cemetery-boss)
- FILES: a Sulyvahn's Beast body. Almost every hit is about one quarter physical and **three quarters fire**. The heavy two-paw slams are pure physical and the hardest hits (350).
- Strings usually end in the big two-paw slam (@1.0 s). From about 7 to 14 m it picks a lunge three times in four (@1.07 s).
- Fire breath has a long tell, 2.0 s.
- No health-based second phase in AI or events. Fire taken is cut 15%. Frost limit is low (112).
- SEEN (wiki, 2.0): can't be staggered, can be poise-broken for a critical.
- **Plan**: wear fire protection. Stay at its side and close. Don't stand 7 to 14 m away. Hit after the two-paw slam. During the breath, go round to the side and hit.

### Archdruid Caimar (16-caimar-boss)
- FILES: sword-like staff blows, about 40% physical and 60% **magic**. A kick is pure physical. Lights drain 4 health every 0.1 s for 7.5 s, about 300 in all.
- At 60% health, once: a stomp (@1.83 s). He takes 65% less damage while it runs. The stomp also starts the events that break the floor (13105811, 13105814); falling does no damage (13105813). Afterwards he adds Essence Storm, a burst round him (1.2 to 2.1 s tell).
- After a string he circles for 2 to 3 s in the first part, only 0.5 to 1.5 s in the second.
- From 25 m he dashes in with a chain. Drinking is answered with a dashing slash 3 times in 10. Shots are sidestepped 3 times in 10. In the second part, being knocked down at 8 m or more always brings a dash chain.
- Wolves come for one leap and leave. A grab and a flood attack exist in the tables, but nothing seems to call them.
- SEEN (Steam thread, May 2023): never tires, big green spells. SEEN only as a search snippet (Reddit, 1.8.1): moves taken from Sekiro's Owl.
- **Plan**: magic protection. Hit and heal in the circling pause, not when he jumps back. Save flasks for after 60%. Don't hit during the stomp.

### Royal Darkwraith (21-farron-2-knight)
- FILES: **not** a stronger bony knight. He uses the **Soul of Cinder's** animations and sword-stance AI.
- Every sword hit is about half physical, half **dark** (286 to 534).
- At 50% health he changes into a second set of chains (events 13305831, animation 20010) and gains 10% attack and defence.
- Grab with the dark hand (@about 1.1 s): takes about half your maximum health over 3 s and heals him about 10%.
- Has a dark projectile (445) and fumes that linger on the ground. Can't be staggered.
- **Plan**: dark protection. Roll, don't block: half of each hit is dark. Keep two rolls of stamina for the hand. Use short openings in part one, fight more carefully below half.

### Orcus the Fire Demon (26-lake-1-demon)
- FILES: Stray Demon body and AI. Its swings are **pure fire** (282 to 445), not physical. Only some follow-up and contact hits are physical (251 to 345).
- Slam @2.57 s ends in an added **massive fire explosion** round it (463).
- Spits fire from range (345). Normal swings take 1.2 to 2.3 s.
- **Plan**: fire protection counts for nearly everything. Stay behind the legs for swings, but run out at the slow, high wind-up. Hit after the blast.

### Stray Demon (22-farron-3-demon)
- FILES: all hits and boulders are **physical** (251 to 445). Battle scripts same as unmodded; only the switch between its two states was edited.
- Named effects for a crumbled state and for magic, dark, fire, lightning, blood, frost and air versions exist. No such extra hits were found on this one.
- Swings take 1.2 to 2.6 s.
- **Plan**: physical protection. The unmodded plan holds: behind the legs, run out when it jumps, don't stand at the edge.

### Frigid Wyvern (38-anor-londo-wyvern)
- FILES: breath and ice bursts are **dark** damage (243) with a burst (400) that adds **frost 200**. One burst can fill the bar. Bites, feet and tail are physical (161 to 257).
- Breath @1.5 s standing, @1.8 to 2.4 s in the air, followed by a body landing 3 s later. Bites @1.1 to 1.9 s. Ice is left on the ground and bursts after a moment.
- AI same as an unmodded wyvern.
- SEEN (wiki, 2.0): legs take 70% less, immune to every ailment.
- The two earlier meetings in the city end when it drops to 50% health or you leave the area. They are not this fight.
- **Plan**: dark and frost protection. Run beside the breath to the head. Leave any ice on the ground. After a breath in the air, move on at once: it lands on you.

### Beheaded Knight (44-castle-2-boss)
- FILES: **Gundyr's** body and halberd moves. First part is pure physical, apart from a few phys and lightning swings (310).
- At 65% health, once: a slam with lightning round it (@1.5 s). From then on he repeats it, and has 15% more attack.
- Takes about 35% less physical and lightning, 25% less fire. Magic and dark are not cut by this effect.
- In the second part he answers **drinking**: a thrust or chain if you stand at about 7 to 15 m, a shoulder attack at close range.
- Grab @1.3 s. Kick @0.87 s. Halberd swings mostly 1.3 to 1.9 s.
- At 50% the event switches on two more characters (3010801, 3010802). No such enemies are placed in the map data read. Unresolved.
- **Plan**: physical and some lightning protection, dark or magic weapon. Parts of the Gundyr plan fit: roll into the halberd, hit after the slam. Below 65% drink only straight after a missed swing, or from very far away.

### Lilianne and the Vessel of Kaathe (45-untended-boss)
- FILES: the first one is a **Fire Demon** body with that demon's AI, not a knight. Each hit is half physical, half **dark**.
- His moves are slow: 1.2 to 2.6 s. Dark breath @2.6 s, shockwave @1.7 s, a charged slam @5.9 s with a dark blast on the ground.
- She wakes 2 s after he falls (event 14005840). She has a Friede-type body: scythe physical (150 to 276), then **dark** clouds, blood serpent and blasts (160 to 463). Her throw adds **bleed 200**.
- She dashes at you when you shoot from the front (6 times in 10 from 16 m), and can vanish and strike. Her healing move is switched off.
- Not resolved: which of two scripts she uses.
- **Plan**: dark protection for both. First: stay behind the legs, leave at the long wind-up. Second: fight close, hit after her two-hit strings, carry something against bleed. Don't cast from far away in front of her.

### King of the Storm and Faraam (47-archdragon-2-boss)
- FILES: the King's AI is the same. Neck and spear hits are physical and lightning (262 to 444), feet and wind physical, breath **fire** (350 to 398).
- Faraam: every weapon hit is physical and **lightning** (205 to 391), plus wind blades (physical) and lightning stakes. His table of moves is the unmodded one, his AI is edited **(AI copy)**.
- At 60% health, once, Faraam does a lightning burst round him, followed by the lightning storm (@4.1 s). After that he uses lightning more.
- SEEN (wiki, 2.0): rider and drake share one bar. The drake takes 80% less except on the head (+30%). Faraam takes 10% more on the head and can be poise-broken.
- **Plan**: unmodded plan, lightning protection all the way. At 60% step well back from Faraam and keep moving through the storm.

### Pontiff Sulyvahn (53-pontiff-boss)
- FILES: three parts.
  - **One**: unmodded body, but the twin-sword hits are **pure physical** (129 to 321). Flame (fire 301), thrown purple spear (magic 301), purple wave (magic 326) are the exceptions. Grab drains health.
  - **Two**, at 60% (from his AI, not an event) (@2.3 and 3.1 s a blast): the spirit copy comes. It deals physical with a little fire or magic.
  - **Three**, when the bar is down to **1%** in part two (event 13706944, which also kills the copy): he **heals to full** (animation 1600, effect of -100%) with a blast and "no stagger and shield" (65% less damage for a moment). Only now does he hold **sword and spear**: double slashes, thrusts, spear swing, low sweep at the feet (with a wave), jump slam, double spear. All physical (170 to 225), many @0.6 to 1.2 s. A Moonlight Blast is magic.
- SEEN (wiki, 2.0): heals to full at the start of part three, immune to ailments. A Nexus search snippet also names a third part.
- **Plan**: physical protection first, magic second. Parts one and two are the unmodded fight, so use that plan. Don't hit during the heal. Learn the spear as a new fight and keep half the flasks for it.

### Master of the Depths and Greatwolf (56-ariandel-3-boss)
- FILES: the Master uses the human-size body and the Corvian Knight AI, unchanged. Claws are physical with **bleed** (30 to 40 a hit, 90 on two heavy ones). New frost orbs deal **dark** (160).
- The wolf arrives when the Master falls **below 20% health** (event 14505871; the unmodded value is 45%). When one is near its end or dead, the other gains 10% attack.
- Greatwolf: AI same. Bites physical (208 to 314), breath magic (314).
- SEEN (wiki, 2.0): the wolf loses 1,125 health on landing, its head takes 20% more.
- **Plan**: slow and safe down to about a quarter of his bar. Then use your strongest burst: he can die seconds after the wolf lands. After that it is the wolf alone, as in the unmodded game.

### Demon Prince (59-dreg-2-boss)
- FILES: AI same for both demons and the Prince. Claws physical and fire, added fire bursts and patches, poison spit physical plus poison, exploding spit (301).
- **Plan**: unmodded only. The step's plan stands.

### Euclus (63-euclus-boss)
- FILES: scythe swings are physical (170 to 202). Everything else is **lightning**: blade 200, ritual spears 250 (@2.4 s, leave ground that hurts for about 8 s), fan of spears (@1.43 s, 125 each), homing orbs. A close blast is physical and **fire** (282, @0.3 s).
- The **grab** (@1.7 s, 425) is his answer to someone at his **side or back** within 7 m.
- At 60% health: 5.7 s change with a lightning blast. He takes 95% less damage meanwhile. Then longer chains.
- He closes in by himself from 10 m. He can teleport to you (event 15105900).
- "Angel Rain" is in the table. No move that calls it was found.
- **Plan**: lightning protection. Stay in front and a little to one side, not at his flank. When you slip behind him, hit once and leave before 1.7 s. Don't attack during the change: heal then.

### Rekindled Abyss Watcher (70-rekindled-watcher)
- FILES: part-two body: physical and **fire**. 1.2 times damage and a strong defence bonus. Can't be staggered.
- New named moves on top of the old ones: bigger stab, **huge slam**, **double spin**, **backhand**, wide slash that launches you, knockback slash, a slow slash in a combo, a quick slash. Longer lines of fire run along the ground (116 each).
- **Plan**: fire protection. Unmodded part-two plan, but don't treat the old end of a string as safe: wait a moment for the backhand or spin. Leave the line of his slams sideways.

### Rekindled Yhorm (70-rekindled-yhorm)
- FILES: machete hits physical (154 to 468), roar blast and flames **fire** (263 to 300). Homing wisps deal **dark** and burst. Same 1.2 times damage and defence bonus.
- His own AI script, and the version in use **never rests at range**: from 15 m he always picks a long two- or three-part chain (jump punch, cleave). From 8 to 15 m likewise. Close in (2 to 8 m) he adds a roar blast, then a jump.
- At 40% health, once: a fire storm round him with three blasts (@about 3 s).
- The one-time Storm Ruler collapse is written for the first Yhorm only. Nothing of the kind was found for this one.
- **Plan**: stay at his feet, hit the resting hand. Run at the roar. At 40% run far out for about 4 s. Don't count on time to charge the Storm Ruler.

## Changed story bosses

### Crystal Sage (12-sage-boss)
- FILES: AI same. Nearly all damage is **magic** (77 to 375), rapier physical and magic. The room's shots change at 40% and again at 20% health. Magic protection. Unmodded plan.

### Deacons of the Deep (19-deacons-boss)
- FILES: **part two starts at 65%** of the bar, not half. Then the archdeacon stands as the target with helpers. He teleports, and his own hits are dark (180 to 375) with curse. His AI is edited: one big cast about every 60 s, another every 30 s **(AI copy)**.
- SEEN (wiki, 2.0): ordinary deacons heal 0.8% four times a second. SEEN (Steam, 2023): mainly more health.
- Plan: unmodded, with dark protection. Don't waste hits on wounded deacons: they heal.

### High Lord Wolnir (15-wolnir-boss): a different fight
- FILES: he is **no longer the crawling giant**. The fight uses a new character ("Gravelord Wolnir", c6101) on the **Millwood Knight's** skeleton of moves and that knight's axe AI. He fights on foot in the hall. No bracelets, no fog breath and no cup belong to this fight's events.
- Checked again: NPC, think and behaviour rows are 610100/61010. The think row uses AI 610000 (the same script as the Millwood Knight), which falls through to the axe stance. Hit height is 2.5 m, the same as the Royal Darkwraith: human-sized, not a giant.
- **At 50% health, once**, the event plays animation 20000 (13805801). It holds no attack, lasts 3 to 4 seconds and changes nothing: no script reads its flag 13800801, and his AI ignores his health.
- Weapon hits are **physical** (282 to 398), mostly @0.7 to 1.5 s, in strings of two to four.
- New specials: slam with a **dark** burst (300, @2.1 s), a shock round him (400, @2.4 s), a "gravelord dance" attack on the ground (360, @2.4 s), a **black serpent** that runs forward in a row (dark, @2.3 s), a shock on a heavy swing (@1.7 s). A hit that heals him 2% is in the table, but no animation uses it.
- Behind him, he turns with a swing. Lying on the ground invites the ground attack. He doesn't react to poison, toxic or bleed.
- SEEN (Steam, 2023): one player calls him the standout change, and not very hard.
- **Plan**: fight him like a big knight. Physical protection. Circle, roll into swings, hit once or twice after the last one. Back off at any wind-up longer than about 1.5 s: a burst follows. Step sideways out of the serpent's line. Strike or magic.

### Abyss Watchers (23-watchers-boss)
- FILES: AI same for all three. Part one physical, part two physical and fire. Helpers rise when the main one reaches **80%** and **60%**, or after a time. Fire lines are in the table. Unmodded plan.

### Old Demon King (28-lake-3-boss)
- FILES: physical and **fire** hammer, all specials fire (251 to 463). At **70%**, once, he powers up. Then three-blast slams (@2.0, 3.3, 4.7 s with fire rain) and single slams that send fire out.
- At **15%** he makes the last explosion (@5.9 s, 463) and is weak after it: only two slow moves remain.
- SEEN (wiki, 2.0): the last explosion is 888 fire before defence.
- Plan: unmodded. For the triple slam, leave and don't come back before the fourth burst.

### Yhorm (37-yhorm-boss)
- FILES: machete as unmodded. New: **falling fire rocks** with the roar (fire 491) and an explosion on the jump punch (physical 276), a fire burst when he is brought down. Burning half starts at **40%** (@2.9 s blast). AI edited **(AI copy)**.
- **Storm Ruler**: its hit still marks him, and the event still makes him collapse once: with a Storm Ruler hit below 79%, or without one below 60%. An effect named for it doubles all damage he takes for 30 s, but what triggers it was not traced. The sword's own damage was not worked out either.
- SEEN (Steam, 2023): the Storm Ruler was moved and felt useless. Hit the right hand four or five times, then the head.
- Plan: hand, then head. Use the Storm Ruler once below 79% for the collapse, then go back to your own weapon. After bringing him down, hit the head and leave: fire bursts there.

### Aldrich (39-aldrich-boss)
- FILES: **he still casts.** His own new AI picks homing purple orbs, arrow rain and the big purple orb whenever you are about 10 m away or more, and sometimes from 6 m. Above 60% he also has a spread of arrows, then sinks.
- He sinks and rises **at your position** (event 13705819) with a burst.
- Staff and body: physical and **magic** (308 to 416). Behind him he nearly always uses the tail sweep: magic 314 and 9% of your health (@3.3 s).
- At 60%: powers up, leaves burning ground.
- SEEN (Steam, 2023): one player says the casting is gone. The 2.2.1 files disagree.
- Plan: magic protection. Stay within 6 m in front of the upper body, so he doesn't cast. Don't stand at the tail. When he sinks, keep running: the burst comes where you stand.

### Dancer (41-dancer-boss)
- FILES: right sword **fire**, second sword **magic**, all with physical. Second part at 60%. 1.25 times attack. AI edited, strings regrouped: most end in a follow-up at close range **(AI copy)**. Plan: unmodded. Don't trust the old end of a string.

### The Consumed King (42-garden-boss): a different fight
- FILES: **Gundyr's** body, moves and AI in place of Oceiros. Halberd, kick, punch, shoulder, jump attack, grab (@1.3 s). Part one is pure physical (68 to 314). His soul and armour set belong with a halberd, too. Checked again: NPC and think rows 511000, behaviour 51100, Gundyr's AI, and the mod ships no model of its own for c5110.
- No claws, no dragon staff, no crystal mist, and no **curse** hit in his tables.
- At **55%**: a transition (@3.8 s) with a dark blast (433). Then an arm of darkness as in the original: long swipes and a slam (@2.7 s), plus **dark** bolts, orbs and waves (433 each).
- In the transition he takes 40% less damage.
- **Plan**: the unmodded Gundyr plan. Physical protection, then dark. Stay close to his side, roll into the halberd, hit after strings. At 55% run out. Bleed is still the best status by his numbers. Purging Stones aren't needed.

### Dragonslayer Armour (46-archdragon-1-boss)
- FILES: AI same. Axe physical and **lightning** (220 to 538), shield physical. New: **lightning bursts beside it** during many normal swings, and a roar blast (physical 314) on some others. At 70% it powers up with lightning round it **and on you** (@1.0 s).
- **Plan**: lightning protection. Unmodded plan, but keep moving after each swing: standing still beside it gets you struck.

### Twin Princes (50-princes-boss)
- FILES: AI and attacks same. Elder physical and fire, younger magic. Unmodded only.

### Sister Friede (57-friede-boss)
- FILES: part one and the Father: AI same. Parts two and three edited **(AI copy)**: she dashes at you when you shoot from the front. Scythe physical with frost 30 to 50 a hit, some frost hits and bursts **magic** (110 to 314), but the black flame itself is **fire** (77 to 463; corrected on a second reading of the bullet table, same as unmodded).
- SEEN (wiki, 2.0): frost works on her only in part two. Plan: unmodded, frost and fire protection.

### Darkeater Midir (62-midir-boss), Slave Knight Gael (64-gael-boss)
- FILES: AI and attacks same. Midir physical and dark, fire, dark. Gael physical, then dark, then lightning; part two starts at 65%.
- SEEN (wiki, 2.0): Midir's head takes double. Gael takes half bleed, in part three a fifth. Unmodded only.

### Soul of Cinder (69-kiln-boss)
- FILES: all stance scripts edited. Nearly all weapon hits physical and **fire**. New: fire cone, air blade (physical), lightning arrow, lightning slam, explosions, ice breath (magic). He can use a **heal**: 0.5% every 0.5 s for 15 s.
- Which stance comes next depends on health: different ones are favoured above 70% and below 30%.
- SEEN (wiki, 2.0): heals to full at the start of part two.
- Plan: fire protection. Unmodded plan. Press him when he starts the heal.

### Vordt (05-vordt-boss)
- FILES: AI same. Hits physical with frost 90. New: dark blast and **ice trails** on the ground (dark, frost 200).
- Plan: unmodded. Don't step into the ice he leaves.

## What was tried

- **Web**: searches on most of the bosses in the first list, several names per query, not one by one in every wording. No strategy text for this mod came up. The one useful player account: Steam thread 3843305519470064347 (May 2023 to Aug 2025, version not stated).
- **Wiki** (the-convergence-mod.wikidot.com/bosses): modifiers only, written for 2.0. No page per boss.
- **YouTube**: the "All Bosses Showcase" page (3Y1DeFM3oUc) and a search page gave only the title and menu. No description, comments or captions could be read. Nobody has watched the videos.
- **Blocked**: Nexus mod 672 and articles 174 and 194 (403), the fandom wiki (402). Not worked around. Article 174 seems to hold boss changes.
- **Still open**: which AI copy loads, Lilianne's script, the two extra characters at the Beheaded Knight, the Storm Ruler's real damage, all looks and tells.
