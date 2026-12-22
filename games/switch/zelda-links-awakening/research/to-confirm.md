# To confirm — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Relay R01 (Game8 = S121, GameFAQs Q&A = S122, via relay, 2026-12-22) settled five items; four stay open below, narrowed.

## Open

### systems: Hero Mode healing (narrowed)
- **Question**: In Hero Mode, do apples, bottled or Boomerang-caught fairies and Heart Containers still restore hearts? (Settled by R01: Great Fairy fountains, shop hearts and Trendy Game hearts heal; S121 Hero Mode page.)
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

## Resolved

- **Chamber Stone shop price** — 1,280 rupees each, seven purchases (S003; S121 Town Tool Shop page via R01). Two sources. 2026-12-22.
- **Fishing Chamber Stone threshold** — a first catch of 60 inches or more (S003 "60", S121 via R01), which is D01's `fishing-150` in centimetres (D02 `FishingFish` sizes are cm: Ol' Baron 130–170). Only Ol' Baron reaches it; S121 also lists a separate first-Ol'-Baron stone. 2026-12-22.
- **Figure stand locations** — S121 Trendy Game page via R01 gives the order (Yoshi Doll, then CiaoCiao, Goomba, Spiny, Boo, Cheep Cheep, Blooper, Shy Guy, Piranha Plant, Pokey, BowWow after the ending) and each figure's display spot in Madam MeowMeow's, Marin's, Mamasha's and Ulrira's houses; the order matches D02 `CranePrize` (DA-002). Single source for the display spots; they are where a delivery lands, not a choice. 2026-12-22.
- **Secret Medicine price** — Tracy charges 28 rupees after an even number of enemies defeated, 42 after an odd number, and every 8th purchase 7 (S121 via R01), matching S003's 7/28/42. S001's 68 is wrong for the remake. 2026-12-22.
- **Tunic switching** — talk to the Great Fairy (Fairy Queen) in the Color Dungeon again to swap tunics (S121 via R01, S001). 2026-12-22.
