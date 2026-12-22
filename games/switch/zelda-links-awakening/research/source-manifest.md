# Source manifest — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Stage 2, 2026-12-22. Source IDs are permanent.

## Private library

- Location: `research/source-notes/` (git-ignored): `cap/zd/` (S001), `cap/gg/` (S002), `cap/ref/` (S003, S004), `cap/las-randomizer/` (D01 clone), `decoded-checks.json` (D01 parsed), `device-findings.md` (device batch notes), `tools/cap-gg.cjs` (S002 capture script).
- Backup/restore: not configured. To rebuild: `node tools/cap-gg.cjs cap/gg <paths from gg-toc>` re-fetches S002 (plain HTTP works). S001, S003 and S004 return 403 to plain fetches: re-read them in the built-in browser one page at a time (main-content `innerText`). D01: `git clone --depth 1 https://github.com/Owen-Splat/LAS-Randomizer cap/las-randomizer` and re-run the parse in data.md.
- Availability: present on this PC, 2026-12-22.

All web captures are text extractions of the page body (headings, paragraphs, lists, table cells). Images and maps are missing.

## Independence

S001 (Zelda Dungeon) and S002 (Gamer Guides) are different publishers with original text: they are the two independent complete walkthroughs. S003 (Zelda Wiki) is a third, community-edited source. D01 is a community tool built from the game's files, independent of all three in origin.

## Batches

| Batch | IDs | Research files |
|---|---|---|
| Walkthroughs | S001, S002 | stages.md, missables.md |
| Reference and coverage | S001 wiki pages, S002 appendix, S003, D01 | coverage.md, systems.md, difficulty.md, endgame.md, rates.md, ../coverage.json |
| Device | S100+ | device-compat.md |
| Game data | D01 | data.md |

### S001 — Link’s Awakening Walkthrough, Zelda Dungeon

- URL: https://www.zeldadungeon.net/links-awakening-walkthrough/ (chapters tail-cave, bottle-grotto, key-cavern, anglers-tunnel, catfishs-maw, face-shrine, eagles-tower, turtle-rock, the-awakening)
- Author / underlying source: Zelda Dungeon staff, original text. Also its LA wiki pages Heart Pieces, Secret Seashells, Trading Sequence, Items, Bosses.
- Game edition, platform and patch: Nintendo Switch remake (index page says so); no update number named.
- Accessed: 2026-12-22 (built-in browser; curl 403)
- Capture status: extraction
- Capture path: source-notes/cap/zd/S001-zd-*.txt (9 chapters, index, 5 wiki pages)
- Capture completeness / missing material: images and the interactive map missing. Not captured: ZD wiki Characters, Enemies, Photographs pages; interactive map (https://www.zeldadungeon.net/maps/la/).
- Reviewed sections: see stages.md and coverage.md headers.
- Shared origins / independence: independent of S002.
- Original research files and claim IDs: stages.md, missables.md, coverage.md
- Evidence locators: chapter slug plus section heading
- Next action: none.

### S002 — The Legend of Zelda: Link’s Awakening guide, Gamer Guides

- URL: https://www.gamerguides.com/the-legend-of-zelda-links-awakening/guide (25 pages: walkthrough by instrument chapter, including Color Dungeon and Loose Ends; appendix bosses, enemies, Pieces of Heart, Secret Seashells, Dungeon Maker overview; guide version history)
- Author / underlying source: Shane Williams (Gamer Guides), original text.
- Game edition, platform and patch: Nintendo Switch remake; guide version history dated December 2019.
- Accessed: 2026-12-22 (plain HTTP via tools/cap-gg.cjs)
- Capture status: extraction
- Capture path: source-notes/cap/gg/S002-gg-<section>--<page>.txt
- Capture completeness / missing material: images (captions kept as `[img: …]`). The guide has no dedicated Chamber Stone, figurine, Trendy Game or fishing pages beyond the walkthrough text.
- Reviewed sections: see stages.md and coverage.md headers.
- Shared origins / independence: independent of S001.
- Original research files and claim IDs: stages.md, missables.md, coverage.md
- Evidence locators: page slug plus section heading
- Next action: none.

### S003 — Zelda Wiki (zeldawiki.wiki) reference pages

- URL: https://zeldawiki.wiki/wiki/<title>: Secret Seashell, Piece of Heart, Heart Container, Chamber Stone, Chamber Dungeon, Dampé, Figurine (disambiguation only), Trendy Game, Fishing Hole, Fishing, Trading Quest, Hero Mode, Golden Leaf, Magic Powder, Bomb, Bomb Bag, Arrow, Quiver, Secret Medicine, Rapids Ride, Seashell Mansion, Color Dungeon, Raccoon, The Legend of Zelda: Link's Awakening (Nintendo Switch), and the original game's page.
- Author / underlying source: community wiki; cites the games and official guides.
- Game edition, platform and patch: pages cover the 1993, DX and 2019 versions; only 2019 statements are used.
- Accessed: 2026-12-22 (built-in browser; curl 403)
- Capture status: extraction
- Capture path: source-notes/cap/ref/S003-zw-*.txt
- Capture completeness / missing material: no LA figurine list (the Figurine page is a disambiguation).
- Reviewed sections: see coverage.md and systems.md.
- Shared origins / independence: independent of S001 and S002 in text.
- Next action: none.

### S004 — StrategyWiki, The Legend of Zelda: Link's Awakening (Nintendo Switch)

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_Link%27s_Awakening_(Nintendo_Switch)
- Capture status: extraction (hub page only), source-notes/cap/ref/S004-sw-index.txt
- Finding: a stub (completion 0) whose contents point at the original 1993/DX guide. Not used as a Switch walkthrough.
- Accessed: 2026-12-22

### D01 — LAS Randomizer logic

See data.md → D01. https://github.com/Owen-Splat/LAS-Randomizer at 9ca45b8 (2025-07-31). Clone at source-notes/cap/las-randomizer/.

### D02 — la-re-notes datasheets

See data.md → D02. https://github.com/leoetlino/la-re-notes (master, last push 2019-10-31), `data/datasheets/`. Fetched 2026-12-22 with curl from raw.githubusercontent.com: CranePrize, CranePrizeFeaturedPrizeGroup1/2, FishingFish, ItemDrop, Items, MapPieceClearReward, ShopItem, ShopPanelItem, WarpPoint, UiMemoryHearts, UiMemoryShells, Conditions, PanelStone, GlobalFlags. Capture path: source-notes/cap/la-re-notes/ (git-ignored). Restore: re-run the same curl per sheet. Used by coverage.md, systems.md, difficulty.md, endgame.md, rates.md.

### S121 — Game8, The Legend of Zelda: Link’s Awakening (Switch) guide, via relay R01

- URL: https://game8.co/games/LoZ_Links_Awakening (Hero Mode, Rapids Ride, Trendy Game, Fishing Pond, Shops and Mini-Game Locations, Town Tool Shop, List of Figures, Color Dungeon, Wind Fish’s Egg pages)
- Capture status: relay (R01 response, git-ignored); the agent gets 403.
- Accessed: 2026-12-22 by the owner’s relay assistant (Codex)
- Shared origins / independence: independent of S001 to S003.
- Original research files and claim IDs: to-confirm.md Resolved; stages.md C-01, C-08

### S122 — GameFAQs Q&A "Is there a death counter?" (Switch), via relay R01

- URL: https://gamefaqs.gamespot.com/switch/258622-the-legend-of-zelda-links-awakening/answers/628726-is-there-a-death-counter
- Capture status: relay (R01 response). Accessed 2026-12-22.
- Used for: the file’s grave icon is the death counter; to-confirm.md (death count).

### S123 to S131 — Controls and Like Like pass (Stage 4)

- S123 Nintendo gameplay page, S124 gamepressure controls, S125 Zelda Dungeon wiki LA (Switch), S126 Zelda Wiki Spin Attack / Ocarina, S127 Game8 (search summaries), S128 Zelda Wiki Diving, S129 LAS Recomp input and menu source (fe43794), S130 Zelda Wiki Like Like (built-in browser), S131 Zelda Dungeon Like Like.
- Capture status: read once 2026-12-22, not kept (short facts only); URLs and sections in device-compat.md → Sources.
- Claims: device-compat.md DC-084 to DC-093.

### S140 to S145 — Stage 5 non-Deck items (researcher A)

- S140 GameFAQs Q&A (Switch LA), "Where do I find fairies in Hero Mode?" (answers/522656) and "Do you have advice on how to beat the game in Hero Mode?" (answers/572042). Read in the built-in browser 2026-12-22, not kept. Player answers, independent of S001 to S003. Used for: SY-091.
- S141 Zelda Central, Link's Awakening (2019) Fairy Bottle Locations, https://zeldacentral.com/games/links-awakening-remake/collectibles/fairy-bottles/. Read 2026-12-22 (WebFetch), not kept. Used for: SY-091, bottled fairy doesn't revive.
- S142 Zelda Wiki pages Game Over (LA section), Fairy (LA section), Great Fairy's Fountain (LA list), Egg Maze, Wind Fish's Egg. Read in the built-in browser 2026-12-22, not kept. Same origin as S003. Used for: SY-082, SY-083, SY-091, SY-092.
- S143 Zelda Universe walkthrough, Chapter 17: Wind Fish's Egg, https://zeldauniverse.net/guides/links-awakening/walkthrough/chapter-17-wind-fishs-egg/. Version not stated. Read 2026-12-22. Used for: SY-092.
- S144 Nintendo Life guide, Wind Fish's Egg maze and final boss (Switch), https://www.nintendolife.com/guides/zelda-links-awakening-wind-fishrs-egg-maze-defeat-the-final-boss-and-the-color-dungeon. Read 2026-12-22. Used for: SY-083 (medicine revive allowed for the bonus scene), SY-092 (chime). Silent on wrong turns and the post-credits resume point.
- S145 Game Rant, "10 Pro Tips To Surviving Hero Mode In Link's Awakening (2019)", Ben Baker, 2020-08-29, https://gamerant.com/links-awakening-hero-mode-tips/. Read 2026-12-22. Used for: SY-083. Silent on apples, Heart Containers, bottled fairies.
- Also tried, nothing usable: gamepressure Wind Fish's Egg page; Zelda Dungeon wiki Chamber Dungeon page; Prima Games egg guide (403); Reddit (blocked in the built-in browser and to curl).

### S160 to S165 — Stage 5 researcher B (non-Deck checks)

- S160 Magic Game World, "Zelda: Link's Awakening – Rapids Race Prizes" (https://www.magicgameworld.com/zelda-links-awakening-rapids-race-prizes/): tiers and "no multiple prizes at once". SY-093.
- S161 Zelda Wiki, Heavyweight Lure (https://zeldawiki.wiki/wiki/Heavyweight_Lure), built-in browser: first Blooper, with the fisherman's line. SY-095.
- S162 Zelda Dungeon wiki, Trendy Gamester (https://www.zeldadungeon.net/wiki/Trendy_Gamester), built-in browser: all-figures Chamber Stone in his dialogue, 5-rupee plays after. SY-096. Also read: Zelda Dungeon wiki Trendy Game (crane buttons given for the Game Boy versions only).
- S163 Zelda Dungeon wiki, Secret Goriya (https://www.zeldadungeon.net/wiki/Secret_Goriya), built-in browser: Switch accepts Rod, Shovel, Bow; 300-rupee buy-back. SY-097. Also read: Zelda Wiki Item Trader (DX wording only).
- S164 LAS Recomp `runtime/ui/launcher.mm` and README (gh api, default branch, 2026-12-22): first-launch screens. DC-094.
- S165 LAS Recomp v0.6.4 release notes (gh api releases): D-pad Ocarina fix. DC-095.
- Also used: Zelda Wiki Li'l Devil (Mad Batter) page (S003 site) for SY-094.
- Capture status: read once 2026-12-22, not kept (short facts only).
