# Phase notes — 22-faron-poes-and-magic-armor

Research pass 2026-12-26 (batch 16–22), library and game data only.

- Route: S001 poe-soul-collection-and-malo-mart (Faron Poes, Happy Link barn grotto, Wolf Link grotto, first-bridge chest, 200 donation, Malo Mart, armor, stamp, Postman letter on entering Castle Town), S004 stamps, poes and side pages. ST-132, SY-150 to SY-153, RT-002, RT-003, RT-006, RT-022, RT-031, DF-014, DF-024, RC-15.
- **Faron Mist Poe is any hour in the data (RC-06)**; both walkthroughs say night. Step says the data's view and lets the Ghost Lantern confirm; no `verify`.
- Faron Field Poe: night only; flipped to the left-hand ledge.
- Magic Armor: gate budget figures (GameCube code about 2.7 a second, 10 per damage unit; wikis 1–2 a second, 12 per attack). Open gap kept as `verify` with the fallback written in the step (wear only for fights, reserve, bosses only if it drains faster).
- Letter: S001 says the Postman brings the "new Malo Mart is open" letter when you next enter Castle Town after the 200 donation; mapped letter-09 (Malo Mart) to the armor step. Main session: check against the letter list work in phase 44.
- Count after this phase: 29.

## Coverage mapping

poe-26 -> 22-faron-poes-and-magic-armor-mist-poe
stamp-happy-link -> 22-faron-poes-and-magic-armor-happy-link
stamp-wolf-link -> 22-faron-poes-and-magic-armor-wolf-link
poe-21 -> 22-faron-poes-and-magic-armor-field-poe
item-magic-armor -> 22-faron-poes-and-magic-armor-magic-armor
letter-09 -> 22-faron-poes-and-magic-armor-magic-armor
stamp-malo-mart -> 22-faron-poes-and-magic-armor-malo-stamp

## To confirm

- **Magic Armor drain and Hero Mode hit cost** (step 22-faron-poes-and-magic-armor-magic-armor)
  - Question: how many Rupees a second does the armor spend while worn in HD, and how many Rupees does one hit cost in Hero Mode?
  - Tried: GameCube decomp (1 Rupee every 11 frames, 10 per damage unit); Zelda Wiki and Zelda Dungeon wiki pastes (2 a second and 12 per attack; 1 a second); HD code search within the Stage 2 budget.
  - Untried: locating the routine in the HD `Zelda.rpx`; timing it in play.
  - Blocked: none beyond the gate's list.
