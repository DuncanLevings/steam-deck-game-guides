# Play-order read, block a (phases 00 to 16, handbook 01, 04, 16)

2026-12-27. Read on paper, not played. No step id, tick or order changed.

## Serious, fixed
| Step | Problem | Fix |
|---|---|---|
| 00-setup-test | Sends the player past the Cheat Room teleport one part before the warning | Warning added |
| 00-setup-test | "Stop at the class list", but the next two steps need a character who can move | Make the character with Part 1's help, then come back; 01-betwixt-house says to tick it if already there |
| 01-betwixt-die | "Path through the bushes" could be mistaken for the teleport's gap | Side given (right after the bridge; INFERRED from the unmodded walkthrough, which has it left just before the bridge coming the other way) and the gap named |
| 03-forest-1-ballista | Needs a Lockstone that no earlier step picked up | 02-majula-loot now takes the one outside the big house |
| 09-heide-boss | Suggested an effigy for an ally whose sign can't be reached before the boss is dead | Fight alone, save effigies |
| 11-town-2-flask, -carhillion, 16-copse-1-beam | Allowed under 8 Intelligence and said not to raise it, against 09, 10 and handbook 08 | All now ask for 8 |

## Small, fixed
- 04-forest-2-locked-wing: title and text now say mist, no key needed. The Soldier Key is for the first door (04) and the roof stairs (07).
- 06-town-1-cat: what to do without 6,700 souls (the pit drop waits too).
- 07-pursuer-eagle: "by another road" was wrong, Part 12 starts at that bonfire. Asks the player not to explore before Lucatiel's first talk.
- 09-heide-licia: works when the optional armour was skipped. 09-heide-miracles: names the free Heal and Lightning Sword. 09-heide-blessing: misplaced missable about medals removed (they are in 22). 09-heide-home: says when Licia is paid.
- 10-wharf-lucatiel: which house the lone hollows stand in.
- 11 intro: no "long road back", every bonfire is a warp.
- 13-bastille-2-straid: a Sorcerer starts with 2 Faith and needs 3.
- 16-copse-1-licia: same words for the round room as 02 and 09.
- 16-copse-1-wood: the random invader is the Forlorn, whose name may read Darkwraith (coordinator's request).
- Handbook 16: teleport place matches 01 (files: it stands where the unmodded Rusted Coin lay); one boss name hidden.

## For the coordinator, not touched
- **builds/lightning-cleric.md, step lightning-cleric-sword:** `after=09-heide-miracles before=09-heide-boss` can't be met since the boss moved forward. Licia is only reachable once the boss is dead. The goal `by: 09-heide-boss`, its `grants` and its line 3 need the same change. pack.ts does not report it.
- 22-cathedral-villard line 1: "the empty platform where the princess stood". She fights in the round hall itself.
- builds/twin-blades.md says "the locked wing" (lines 41, 76, 214): now behind a mist in 04.

## Checked, nothing wrong
- Quest order: Cale, Pate and Melentia talk before the first boss; Lucatiel's Wharf talk before her Bastille talk, and each before its fight. No step in the block closes a later quest.
- Souls: boss souls and level-pace.md cover 8 Intelligence, the 7,500 of trades and the 5,000 for Floating Chaos. Carhillion's 13,500 and Straid's 35,700 may stay open; the steps say so.

## State at the end of 16
- **Level:** about 50. Flask 8 drinks (2 shards), 2 Bone Dust burned.
- **Bonfires:** Dwelling Limbo; The Far Fire; Crestfallen's Retreat, Cardinal Tower, Soldiers' Rest, Fallen Fortress Ruins; Heide Ruins, Lookout Tower; Moonlight Pub; Tower Apart, Exile Holding Cells, McDuff's Workshop, Servants' Quarters, Straid's Cell, Upper Ramparts, Lower Saltfort, the great bonfire behind the Lost Sinner; Undead Refuge, Undead Hunting Grounds, Cliffside Ravine.
- **Keys and quest items:** Lenigrast's, House, Iron, Soldier, Antiquated, Bastille; Ashen Mist Heart; Cale's Helm; Seed of a Tree of Giants.
- **Branches:** 4 found (1 from the optional mimic), 2 spent (Betwixt cave, Straid). Left 2, or 1 without the mimic. The optional chest in 08 costs one more, only with two in hand, so Rosabeth is always paid. Melentia and Shalquoir still sell one each.
- **Lockstones:** 4 found (Majula, Forest, Bastille, Saltfort), 3 spent (Bloodbite, Havel, belfry). Left 1.
- **Soul Vessels:** 3 (Forest, Majula cellar, Bastille). The Betwixt giant's is still there.
- **Ascetics:** 0. **Tokens of Fidelity:** 1, or 2 with the pillar. **Sunlight Medals:** 0.
- **Effigies:** about 14 found, at least 3 used.
- **Materials:** about 8 Twinkling Titanite, 2 Petrified Dragon Bones, main weapon about +4 to +6.
- **Boss souls held:** none. Pursuer, Princess, Sentry, Demon, Gargoyles and Sinner are traded; the Fallen Giant has none.
- **Covenant:** Bell Keepers (Way of Blue left).
- **People:** in Majula: Herald, Saulden, Maughlin, Lenigrast, Shalquoir, Melentia, Licia, Carhillion, perhaps Cale. McDuff and Straid in the Bastille, Felkin in the Copse. Lucatiel 2 talks and 2 wins. Pate 1 win. Gavlan 1 of 3 meetings.
- **May be open:** Betwixt nest, mimic, lone knight, passage chest, corridor under the tower, Carhillion's and Straid's stock, Soul Beam, Felkin's three hexes, Token pillar, moth cave.
