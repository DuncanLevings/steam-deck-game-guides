# Rates and budgets — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0, Hero Mode)

Original summary, Stage 2, 2026-12-22. No levels or experience: the grinds are **rupees** (shop, Chamber Stones, minigame fees) and **minigame prizes** (Trendy Game, fishing, Rapids, Chamber Dungeon). Numbers marked **D02** come from the game’s datasheets (`coverage.md` header); prices come from the walkthroughs. Times are **budgets** (planning figures, never `verify`): no source measures them. Claim IDs are permanent.

## 1. What 100% costs

- **RT-001 Fixed spending: 10,640 rupees.** (Stage 4 change: 10,540, since the Shovel comes back from the shop for 200 instead of the Goriya for 300; skeleton-coverage.md → Change during Stage 4.)

  | Purchase | Rupees | Source |
  |---|---|---|
  | Shovel | 200 | S001, S002 |
  | Bow | 980 | S001 |
  | Piece of Heart (shop) | 200 | S001, S002 |
  | Chamber Stones, 7 × 1,280 | 8,960 | S003 only (to confirm) |
  | Frog’s Song of Soul (Mamu) | 300 | S001, S002 |
  | **Total** | **10,640** | |

  Optional: buying back the item traded for the Boomerang, 300 (S002, S003); Secret Medicine refills (42 per S002, 68 per S001 for later buys; RT-020).
- **RT-002 Fee budgets (planning).** Trendy Game: 16 featured prizes (doll, 2 pieces, 2 shells, 1 stone, 10 figures) × 3 plays budget × 10 = **about 500**. Fishing: 7 prize events × 2 sessions × 10 = **about 150**, and fish pay rupees back (RT-011). Rapids: 2 Raid rides + 6 race attempts × 100 = **about 800**. Medicine: 3 purchases, **about 200**. Fees ≈ **1,650**; total outlay ≈ **12,300**.
- **RT-003 Fixed income: about 6,850.** D01 rupee pickups and chests across the island and dungeons: 2 × 300, 5 × 100, 19 × 50, 38 × 20, 28 × 5 = 2,950. Dampé Level 4: 12 × 300 = 3,600 (D02 `MapPieceClearReward` rows 13–24; S002; S003). 50-shell reward: 300 (S003). Not counted: enemy drops, bushes, fish, Chamber Dungeon pickups.
- **RT-004 Shortfall ≈ 5,400 rupees, almost all of it after Turtle Rock**, when four stones (5,120) and the Level 4 challenges both open (D02). Before D6 the only large costs are the Shovel, Bow, shop piece and Mamu (1,680), which normal play covers (S001 says to have about 200 by the Shovel and buys the Bow before Catfish’s Maw). The wallet holds 9,999 (S003), so saving up is never capped in practice.

## 2. Rupee methods

- **RT-010 Dampé Level 4 challenges (one-time, 3,600).** Done condition: all 12 cleared. Unlock: all 12 Level 1–3 challenges, the last after Turtle Rock (S003). Budget: 10–20 minutes each including arranging, so **2–4 hours for 3,600** (budget; Hero Mode double damage applies inside, restricted-heart and timed ones take retries). Do these first in the post-D8 money phase.
- **RT-011 Fishing for size (repeatable).** Fee 10 per session. Payout by species and size (**D02** `FishingFish`, `mMoreRupeeTbl` by size tier): runt 9–15, lunker 17–26, Cheep Cheep 25–40 (after Surf Harp), Blooper 45–60 (after Wind Marimba), **Ol’ Baron 90–120** (after Coral Triangle; 160+ pays 120, 150+ 110, 140+ 100, smaller 90). Ol’ Baron only shows when a glowing ring appears on the pond (S003). Setup: Heavyweight Lure (from the first Blooper, SY-095) to reach deep fish (S003). Done condition: the wallet target. **Budget: one Ol’ Baron per 4 minutes including waits and lost lines = about 25 rupees a minute net; mixed Blooper/Ol’ Baron fishing about 15–25 a minute.** The appearance rate is unsourced; measure on first play.
- **RT-012 Chamber Dungeon pickups.** Rupees collected inside a Chamber Dungeon are kept (S002). A +Rupees effect panel makes rupees drop in a chamber (S001 items page). How the panel is obtained and its yield are unsourced (possibly amiibo-only, excluded): **gap**. If the panel is available, a short layout with +Rupees chambers may beat fishing; test once.
- **RT-013 Trendy Game rupees.** The belt carries 20-, 50- and 100-rupee prizes (**D02** `CranePrize` RupeeRed/Purple/Silver, message labels `UFORupee20/50/100`) at 10 per play. If the 100 can be grabbed reliably this is the best rate in the game; odds of a clean grab are unsourced. **Budget test:** 10 plays aimed at the 100; keep doing it only if it returns more than about 25 per minute.
- **RT-014 Background income.** Enemy drops are small: the normal tables give hearts or 1- and 5-value rupees (**D02** `ItemDrop`: e.g. NormalMid 15% heart, 15% value-1, 5% value-5, 65% nothing). In Hero Mode the heart share is removed (difficulty.md DF-002). Not worth farming.

## 3. Prize grinds the route uses

- **RT-020 Secret Medicine upkeep.** Buy at Tracy’s from Key Cavern on; after any revive, refill from Tracy or a D6/D7/D8 chest (systems.md SY-023). Budget 2 minutes per Tracy trip via Manbo’s Pond (her house is north of the Witch’s Hut, S001; the pond is a warp point, D02).
- **RT-030 Trendy Game prizes.** Setup: 10 rupees per play; position the crane over the prize (one press per direction), watch for slips (S001). Done condition per visit: every featured prize currently on offer is won and each figure is placed on its stand (the next figure appears only after placing, S001). Visit after every instrument (figure chain, coverage.md CV-031). Budget: **3 plays (30 rupees, 2 minutes) per prize**; skilled grabs often take one.
- **RT-031 Rapids Race tiers.** Setup: 100 per ride, Hookshot to pull the raft (S001). Done condition: the 40 s, 35 s and 30 s prizes (Piece of Heart, seashell, Chamber Stone). Do one Raid first for the island piece and the island dig, then race slowest tier first, since prizes may not stack (coverage.md CV-036). Reference: the world-record glitchless race is 21.4 s (S003 records), so 30 s leaves margin. Budget: **6 race attempts, 600 rupees, 15 minutes**.
- **RT-032 Fishing prizes.** Done condition: first fish, first lunker (also Middleweight Lure), bottle hooked off the floor (clear nearby fish first: a fish touching the line knocks it off, S001, S003), first Cheep Cheep (D4+), first 100+ fish (D5+), first Ol’ Baron and a 150+ fish (D6+). Budget: **5 minutes per prize, 2 sessions each**; the two Ol’ Baron prizes may take longer (size 150+ is roughly the upper half of the 130–170 range, D02).
- **RT-033 Chamber Dungeon Levels 1–3.** Done condition: all 12 cleared (two seashell/heart rewards, bottle, effect panels, Heart Container). Unlocks follow the dungeons (coverage.md CV-021). Budget: **8–15 minutes each** (arrange + play); Heart Shortage (3 hearts) and Ticking Clock (5 minutes) budget 3 attempts.
- **RT-034 Seashell sweep.** Done condition: 50 shells; mansion visits at 5, 15, 30, 40, 50. After 15 the Seashell Sensor chimes near uncollected shells (S001). Most shells are on the walking route of each phase (coverage.md table, “earliest gate”). Budget: **1–2 minutes per off-route shell**.
- **RT-035 Ol’ Baron as a dual grind.** After Face Shrine, fishing serves both the two stones and the money: do the 150+ and Ol’ Baron prizes during the RT-011 money session.

## 4. Classification

All of the above are intended systems (shops, minigames, Dampé). Shop stealing is excluded by route choice (systems.md SY-041), not as an exploit. No exploits are needed: nothing in the scope requires one.
