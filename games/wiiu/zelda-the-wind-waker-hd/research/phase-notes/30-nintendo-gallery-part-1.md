# Phase notes — 30-nintendo-gallery-part-1

Research pass 2026-12-24 (batch f), library only, no web lookups.

- **Room letters settled by game data (new).** Decoded the `Figure` actors' parameter byte in `figureA`–`figureG_Room0` (scratch script beside `tools/figures.mjs`): A ids 41–64, B 14–40, C 0–13, D 116–133, E 97–115, F 65–82, G 83–96. The figurine description messages run in id order from `message4.msbt#14301` (id n = message 14301+n): so **A = Great Sea** (Tetra … King of Hyrule, then id 64 = "Link & the King of Red Lions", i.e. the final statue is a pedestal in room A), **B = Windfall** (Tott … Candy), **C = Outset** (Aryll … Crab), **D = bosses/fortress** (Moblin … Ganondorf), **E = monsters** (Bokoblin … Gyorg), **F = Dragon Roost** (Medli … Laruto), **G = Forest Haven** (Makar … Fado). 133 photo figurines + the statue = 134 (DATA-009). Lead should add this to data.md (DATA-010 suggested).
- Game names used from the message file: Doc Bandam, Bomb-Master Cannon, Rito Chieftain, Quill, Kargaroc, Traveling Merchants, Queen of Fairies, Old Man Ho Ho, Loot the Sailor, Gummy/Kane/Dampa/Candy the Sailor.
- Subjects per room: S001 legendary-checklist__nintendo-gallery (Prima) and S002 figurine-collection (ZC), CV-041; locations from both, plus S001 enemies page. Pair rules (one photo, two figures): S001. Grandma gives Aryll; Chieftain gives Quill; Tetra gives six crew (S001, S002).
- Closed windows listed in the check step: MI-010 to MI-015, MI-011. Legendary Pictograph subjects: SY-045 and messages 14202–14208 (seven offers).
- Batch mechanics: SY-042 (gold mark), SY-043 (12 per visit, overnight), SY-025 (Song of Passing outdoors). Warp points from messages 00066–00075.
- Old Man Ho Ho on Outset by the old Forest of Fairies bridge: S001 triforce-shard-2 page.
- Decisions: island order Gallery → Dragon Roost → Windfall → Outset → Gallery (all warp points). Korok islands and sea people moved to phase 31 with the monster sweep.
- Killer Bees: S001 says any one boy; S002 says all four in one shot. Written adaptively (try one, then a group); not flagged.
- Coverage: gallery-room-b, -c, -f, -g (partial; completed in 31).

## Verify

- `30-nintendo-gallery-part-1-forest-haven`: whether Makar can still be photographed at the Wind Temple after becoming the sage. Tried: S001, S002, messages. Untried: Zelda Wiki (browser), play.
- `30-nintendo-gallery-part-1-dragon-roost`: same for Medli at the Earth Temple.
