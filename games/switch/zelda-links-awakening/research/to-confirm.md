# To confirm — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Relay R01 (Game8 = S121, GameFAQs Q&A = S122, via relay, 2026-12-22) settled five items; four stay open below, narrowed.

## Open

### systems: Hero Mode healing (narrowed again)
- **Question**: In Hero Mode, do apples, Boomerang-made fairies and a new Heart Container restore hearts? (Settled: fountains, shop and Trendy hearts by R01; bottled fountain fairies by Stage 5, see Resolved.)
- **Tried**: S003 Hero Mode page; S121 via R01; D02 ItemDrop has no mode field; Stage 5: S140 GameFAQs Hero Mode Q&As, S141, S142 Fairy page, S145 Game Rant Hero Mode tips (lists Pieces of Heart, fairies, shop and Trendy hearts, medicine; silent on apples and Heart Containers).
- **Blocked**: IGN wiki (relay gate); Reddit blocked. To be confirmed while playing.

### systems: Game Over labels and the death count
- **Question**: The remake's exact Game Over options and respawn point, whether a death is written to the save if the player reloads the last save without saving, and whether the death counter (grave icon on the file) then stays at zero.
- **Tried**: S003 and S120 (Game Over options: save and continue, continue without saving, save and quit), confirmed by S142 Zelda Wiki Game Over page (Stage 5, SY-082); S122 via R01 (the grave icon number is the death counter; players reload instead of saving after a death, which implies an unsaved death isn't kept, not stated); D02 Items autosave flags (pickups autosave).
- **Blocked**: none left. To be confirmed in 00-setup: die once on a throwaway file, reload, and check the grave icon count.

### coverage: Post-credits file
- **Question**: Where a file resumes after the credits (before the final boss, at the Egg, at home).
- **Tried**: S001, S002 Loose Ends (play continues), S121 Wind Fish's Egg page via R01 (silent); Stage 5: S144 Nintendo Life (only "reload your completed save"), gamepressure Egg page, web search (a Game8 snippet says the cleared file can be saved after the credits; Game8 is blocked, unverified).
- **Blocked**: none. Keep a save from before the Egg. To be confirmed while playing.

### systems: Chamber Dungeon failures and the death count
- **Question**: If Link's hearts run out inside a Dampé challenge, is it a Game Over that counts towards the death counter (and costs the no-death ending), or only a failed challenge?
- **Tried**: raised at Stage 3 because Heart Shortage and Crafting a Shield run on 3 and 5 hearts under Hero Mode's double damage. Stage 5: S003 Chamber Dungeon page, S002 Dungeon Maker overview, Zelda Dungeon wiki Chamber Dungeon page, web search; none describes running out of hearts in a challenge.
- **Blocked**: Reddit (blocked). Until settled, steps say save before each challenge and reload rather than let the hearts run out. To be confirmed while playing.

### 00-setup-lockdown
- **Question**: Does the Deck's L4, bound to keyboard F1 in Steam Input, open the LAS Recomp menu in Gaming Mode once the View + Menu shortcut is cleared?
- **Tried**: LAS Recomp source and docs (DC-084 to DC-093).
- **Blocked**: none. To be confirmed on the Deck.

### 00-setup-app-switching
- **Question**: Does LAS Recomp survive the guide toggle's freeze and resume (20+ times) and a Deck sleep and wake, with audio and controller intact?
- **Tried**: LAS Recomp source (vi.c frame pacing, DC-061) and issues (#883); no report tests a process freeze (DC-062).
- **Blocked**: none. To be confirmed on the Deck.

### 19-lens-and-boomerang-goriya
- **Question**: Which item button the Goriya takes on Switch (older versions took B). The step has the player decline if he names the wrong item.
- **Tried**: S001 trading page (older-version wording), S001, S002, D01 (Goriya.bfevfl patch shows no button); Stage 5: S163 Zelda Dungeon wiki Secret Goriya (Switch accepts only the Magic Rod, Shovel or Bow and sells the item back for 300; quotes only the Game Boy B-button line), Zelda Wiki Item Trader (DX lines only), web search, RPG Site/iMore/SVG guides (no button named). SY-097.
- **Blocked**: none. To be confirmed while playing.

### 31-dampe-level-4-part-1 (Crafting a Shield)
- **Question**: Does the +Hearts effect panel still make hearts appear on Hero Mode?
- **Tried**: S003 Hero Mode and Chamber Dungeon pages, D02 PanelStone (no mode field). Stage 5 researcher B ran out of budget before a web pass.
- **Blocked**: none. To be confirmed while playing.

### 33-dampe-level-4-part-2 (Need a Hand?)
- **Question**: What Dampé's "helping hand" hint refers to (the step assumes the +Wallmasters effect).
- **Tried**: S003 Chamber Dungeon challenge list, S002 Dungeon Maker overview. Stage 5 researcher B ran out of budget before a web pass.
- **Blocked**: none. To be confirmed while playing.

### controls: Ocarina song choice and the crane game's buttons
- **Question**: On Switch, how the player picks a song after pressing the Ocarina's item button, and which two buttons move the Trendy Game crane (handbook 07, 08).
- **Tried**: S001, S003 (Trendy Game page: A and B, from the Game Boy versions), Zelda Dungeon wiki Trendy Game (same, Game Boy lines), LAS Recomp v0.6.4 notes (the Ocarina asks for its song; DC-095), web search. No Switch-specific source found. Handbook text stays generic (pick the song; the on-screen prompt shows the buttons).
- **Blocked**: Game8, IGN, Reddit. To be confirmed while playing.

## Resolved

- **Rapids Race prize stacking** — a race pays only its own band's first-time prize; slower prizes don't come with it. D01 rapids.py exists to add stacking (vanilla flow lacks the slower-prize checks) and S160 says prizes can't be won together. Route keeps slowest first (phase 23). SY-093. 2026-12-22.
- **Mad Batter's question** (06-bracelet-errands-mad-batter) — he names one upgrade and asks if Link is ready; No switches to another upgrade (S001, S003 Li'l Devil page, D01 mad_batter.py removes the vanilla choose-your-upgrade dialogue). SY-094. 2026-12-22.
- **Heavyweight Lure** (16-manbo-and-the-ghost-fishing) — first Blooper only (S161 with the fisherman's line, S001). Moved from step 16 to 20-koholint-sword-fishing. SY-095. 2026-12-22.
- **Figure Chamber Stone** (40-after-the-credits-figure-stone) — talk to the owner once all ten figures are placed; he gives the stone and charges 5 rupees a play from then on (S162 in-game lines, D01 patches the owner's talk flow GameShopOwner for this prize, S003). SY-096. 2026-12-22.
- **LAS Recomp first-launch screens** (00-setup-game-files) — read from launcher.mm (S164): SET UP GAME FILES, Game files folder, Set up game files, progress screens, "Game files ready." with the version, then the aspect question on first PLAY. DC-094. 2026-12-22.

- **Egg maze wrong turn** (39-wind-fishs-egg-maze) — the maze is identical looping rooms; any wrong side but south loops to another identical room and the sequence starts over; south leads back towards the entrance; a chime marks correct moves (S143 Zelda Universe, S142 Zelda Wiki Egg Maze page, S144 Nintendo Life). SY-092. 2026-12-22.
- **Secret Medicine revive and the no-death ending** (G-03, 39-wind-fishs-egg-ending) — not a death; the scene is still earned (S145 Game Rant, S144 Nintendo Life; S142 gives the condition as never getting a Game Over). Bottled fairies never revive (S141, S142). SY-083. 2026-12-22.
- **Bottled fairies on Hero Mode** — fountain pools hold small fairies on Hero Mode; catch one by facing it with an empty bottle on X/Y and pressing the button; a released fairy heals. The beehive-tree fountain in Ukuku Prairie is the one players name for endless fairies (S140 two GameFAQs Q&As, S141, S142 Fairy and Great Fairy's Fountain pages). SY-091. 2026-12-22.

- **Chamber Stone shop price** — 1,280 rupees each, seven purchases (S003; S121 Town Tool Shop page via R01). Two sources. 2026-12-22.
- **Fishing Chamber Stone threshold** — a first catch of 60 inches or more (S003 "60", S121 via R01), which is D01's `fishing-150` in centimetres (D02 `FishingFish` sizes are cm: Ol' Baron 130–170). Only Ol' Baron reaches it; S121 also lists a separate first-Ol'-Baron stone. 2026-12-22.
- **Figure stand locations** — S121 Trendy Game page via R01 gives the order (Yoshi Doll, then CiaoCiao, Goomba, Spiny, Boo, Cheep Cheep, Blooper, Shy Guy, Piranha Plant, Pokey, BowWow after the ending) and each figure's display spot in Madam MeowMeow's, Marin's, Mamasha's and Ulrira's houses; the order matches D02 `CranePrize` (DA-002). Single source for the display spots; they are where a delivery lands, not a choice. 2026-12-22.
- **Secret Medicine price** — Tracy charges 28 rupees after an even number of enemies defeated, 42 after an odd number, and every 8th purchase 7 (S121 via R01), matching S003's 7/28/42. S001's 68 is wrong for the remake. 2026-12-22.
- **Tunic switching** — talk to the Great Fairy (Fairy Queen) in the Color Dungeon again to swap tunics (S121 via R01, S001). 2026-12-22.
- **Bow after the Shovel trade** — D02 `Conditions`: the shop restocks a Shovel (200) while you have none and shows the Bow only while you own one; the route buys the Shovel, then the Bow (phase 20). 2026-12-22.
