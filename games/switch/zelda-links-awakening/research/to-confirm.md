# To confirm — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Relay R01 (Game8 = S121, GameFAQs Q&A = S122, via relay, 2026-12-22) settled five items; four stay open below, narrowed.

## Open

### systems: Hero Mode healing (narrowed)
- **Question**: Does the fairy at the fountain by the Ukuku Prairie east cave go into a bottle (phases 11, 15, 16 refill bottles there)? In Hero Mode, do apples, bottled or Boomerang-caught fairies and Heart Containers still restore hearts? (Settled by R01: Great Fairy fountains, shop hearts and Trendy Game hearts heal; S121 Hero Mode page.)
- **Tried**: S003 Hero Mode page; S121 via R01 (lists only fountain, shop, Trendy and Pieces of Heart, without ruling the rest out); D02 ItemDrop has no mode field.
- **Blocked**: IGN wiki (relay assistant's browser gate). To be confirmed while playing.

### systems: Game Over labels and the death count
- **Question**: The remake's exact Game Over options and respawn point, whether a death is written to the save if the player reloads the last save without saving, and whether the death counter (grave icon on the file) then stays at zero.
- **Tried**: S003 and S120 (Game Over options: save and continue, continue without saving, save and quit); S122 via R01 (the grave icon number is the death counter; players reload instead of saving after a death, which implies an unsaved death isn't kept, not stated); D02 Items autosave flags (pickups autosave).
- **Blocked**: none left. To be confirmed in 00-setup: die once on a throwaway file, reload, and check the grave icon count.

### coverage: Rapids Race prize stacking
- **Question**: Does one sub-30-second race give all three prizes, or only the fastest tier?
- **Tried**: S001, S002, S003; S121 via R01 (tiers 40–36 s Piece of Heart, 35–31 s Seashell, under 30 s Chamber Stone, each "for the first time"; silent on stacking); D01 rapids.py patches stacking in, implying vanilla does not stack.
- **Blocked**: none. Route races slowest tier first. To be confirmed while playing.

### coverage: Post-credits file
- **Question**: Where a file resumes after the credits (before the final boss, at the Egg, at home).
- **Tried**: S001, S002 Loose Ends (play continues), S121 Wind Fish's Egg page via R01 (silent).
- **Blocked**: none. Keep a save from before the Egg. To be confirmed while playing.

### systems: Chamber Dungeon failures and the death count
- **Question**: If Link's hearts run out inside a Dampé challenge, is it a Game Over that counts towards the death counter (and costs the no-death ending), or only a failed challenge?
- **Tried**: nothing yet; raised at Stage 3 (2026-12-22) because Heart Shortage and Crafting a Shield run on 3 and 5 hearts under Hero Mode's double damage.
- **Blocked**: not researched. Until settled, steps say save before each challenge and reload rather than let the hearts run out. To be confirmed while playing.

### 00-setup-game-files
- **Question**: The exact first-launch screens of LAS Recomp v0.6.4 when it takes the game files and recompiles.
- **Tried**: README, docs/linux.md, PR #323 (DC-014 to DC-016); no screenshots or step-by-step text.
- **Blocked**: none. To be confirmed while playing.

### 00-setup-lockdown
- **Question**: Does the Deck's L4, bound to keyboard F1 in Steam Input, open the LAS Recomp menu in Gaming Mode once the View + Menu shortcut is cleared?
- **Tried**: LAS Recomp source and docs (DC-084 to DC-093).
- **Blocked**: none. To be confirmed on the Deck.

### 00-setup-app-switching
- **Question**: Does LAS Recomp survive the guide toggle's freeze and resume (20+ times) and a Deck sleep and wake, with audio and controller intact?
- **Tried**: LAS Recomp source (vi.c frame pacing, DC-061) and issues (#883); no report tests a process freeze (DC-062).
- **Blocked**: none. To be confirmed on the Deck.

### 06-bracelet-errands-mad-batter
- **Question**: What the Mad Batter asks and whether declining lets you choose a different upgrade (G-08).
- **Tried**: S001 (only source describing the choice), S002, S003, D01.
- **Blocked**: none. To be confirmed while playing.

### 16-manbo-and-the-ghost-fishing
- **Question**: Does a Cheep Cheep (S003) or only a Blooper (S001) give the Heavyweight Lure?
- **Tried**: S001, S003, D02 FishingFish (no lure field).
- **Blocked**: none. To be confirmed while playing.

### 19-lens-and-boomerang-goriya
- **Question**: Which item button the Goriya takes on Switch (older versions took B). The step has the player decline if he names the wrong item.
- **Tried**: S001 trading page (older-version wording), S001, S002, D01.
- **Blocked**: none. To be confirmed while playing.

### 31-dampe-level-4-part-1 (Crafting a Shield)
- **Question**: Does the +Hearts effect panel still make hearts appear on Hero Mode?
- **Tried**: S003 Hero Mode and Chamber Dungeon pages, D02 PanelStone (no mode field).
- **Blocked**: none. To be confirmed while playing.

### 33-dampe-level-4-part-2 (Need a Hand?)
- **Question**: What Dampé's "helping hand" hint refers to (the step assumes the +Wallmasters effect).
- **Tried**: S003 Chamber Dungeon challenge list, S002 Dungeon Maker overview.
- **Blocked**: none. To be confirmed while playing.

### 39-wind-fishs-egg-maze
- **Question**: What a wrong turn in the Egg's maze does (back to the start, a loop, or nothing).
- **Tried**: S001, S002 (both only say follow the path from the library book).
- **Blocked**: none. To be confirmed while playing.

### 40-after-the-credits-figure-stone
- **Question**: What makes the Trendy Game owner hand over the all-figures Chamber Stone (talk after placing BowWow, re-entering, or another play).
- **Tried**: S003 Trendy Game and Chamber Stone pages, D01 trendy-prize-final, D02 CranePrize.
- **Blocked**: none. To be confirmed while playing.

## Resolved

- **Chamber Stone shop price** — 1,280 rupees each, seven purchases (S003; S121 Town Tool Shop page via R01). Two sources. 2026-12-22.
- **Fishing Chamber Stone threshold** — a first catch of 60 inches or more (S003 "60", S121 via R01), which is D01's `fishing-150` in centimetres (D02 `FishingFish` sizes are cm: Ol' Baron 130–170). Only Ol' Baron reaches it; S121 also lists a separate first-Ol'-Baron stone. 2026-12-22.
- **Figure stand locations** — S121 Trendy Game page via R01 gives the order (Yoshi Doll, then CiaoCiao, Goomba, Spiny, Boo, Cheep Cheep, Blooper, Shy Guy, Piranha Plant, Pokey, BowWow after the ending) and each figure's display spot in Madam MeowMeow's, Marin's, Mamasha's and Ulrira's houses; the order matches D02 `CranePrize` (DA-002). Single source for the display spots; they are where a delivery lands, not a choice. 2026-12-22.
- **Secret Medicine price** — Tracy charges 28 rupees after an even number of enemies defeated, 42 after an odd number, and every 8th purchase 7 (S121 via R01), matching S003's 7/28/42. S001's 68 is wrong for the remake. 2026-12-22.
- **Tunic switching** — talk to the Great Fairy (Fairy Queen) in the Color Dungeon again to swap tunics (S121 via R01, S001). 2026-12-22.
- **Bow after the Shovel trade** — D02 `Conditions`: the shop restocks a Shovel (200) while you have none and shows the Bow only while you own one; the route buys the Shovel, then the Bow (phase 20). 2026-12-22.
