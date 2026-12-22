# To confirm — Ratchet & Clank: Going Commando (PS2)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

Generated from every step's `verify` attribute, 2026-12-22. Each phase note records what was checked and what remains.

### 00-setup-install-launcher
- **Question**: OpenRAC lists SteamOS as supported, but no one has reported running Going Commando on a Steam Deck, and its speed at 1280×800 is unknown. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-build-game
- **Question**: The launcher's notes call all three Going Commando discs playable, but one line says the NTSC-U disc's Enhanced graphics need developer tools. If Play is missing, see step 5. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-steam-shortcut
- **Question**: The launcher's Add to Steam entry was read in its code, not tried on a Deck, and whether it starts with your mods is unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-app-switching
- **Question**: R4 switching was checked on the Deck with a Proton game, not with OpenRAC. Whether Gaming Mode still passes button presses to the game behind the guide, and sleep and wake with it running, are unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-saves
- **Question**: The pause menu's Save Game is in the game's text, but its exact place in the menu wasn't read. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 01-aranos-oozla-pterodactyls
- **Question**: Where the group of four first flies is not pinned down: one source says over the Megacorp store, another on the swamp-ruins route. To be confirmed while playing
- **Tried**: see `phase-notes/01-aranos-oozla.md`.

### 17-cm-start-space-ish-wars
- **Question**: Where it's started is read from the game's code; its controls, and whether the achievements check anything beyond being on Oozla, aren't recorded. To be confirmed while playing
- **Tried**: see `phase-notes/01-aranos-oozla.md`. Narrowed 2026-12-22 (data pass 3): Pause → Special → Random Stuff, Challenge Mode only, spawns at Ratchet's position (data.md P2-5 Minigames). Controls not traced in `pair_game_update` (pad bit 0x10, Triangle, is read; the rest wasn't decoded). The RA set's conditions aren't in local evidence. Relocating the step to phase 17 is an owner decision.

### 22-cm-aranos-smolg-sheep-blasters
- **Question**: Where it's started and what unlocks it are read from the game's code; its controls, and whether the achievements check anything beyond being in Clank's apartment, aren't recorded. To be confirmed while playing
- **Tried**: see `phase-notes/03-endako.md`. Narrowed 2026-12-22 (data pass 3): Pause → Special → Random Stuff, Challenge Mode only, and only once every weapon except the Clank Zapper is owned (data.md P2-5 Minigames). Controls not decoded (class 4917 handler not read). RA conditions not in local evidence. Relocating the step after phase 22 is an owner decision.

### 05-feltzin-notak-thug-ships
- **Question**: The guides don't say at which Feltzin fight Notak's coordinates arrive; the walkthrough flies there after all four. To be confirmed while playing
- **Tried**: see `phase-notes/05-feltzin-notak.md`. Also checked 2026-12-22: the main mission's first win pays 0 bolts (table 0x1B1398), but no planet-unlock call was found in the L05 sources (searched for planet/unlock/coordinate calls). Next: trace the main mission's completion script in the gameplay file.

### 06-siberius-tabora-glider
- **Question**: The on-foot route to the boost (long jump from the ramp before the first short tunnel) comes from one guide and is unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/06-siberius-tabora.md`.

### 08-joba-track-path
- **Question**: The game's race list has the Amateur Circuit open from the start, but no source or code read says the track itself can be reached before the arena: the walkthrough only races after it. If the track's bridges won't lower, skip this area and do it after the arena. To be confirmed while playing
- **Tried**: see `phase-notes/08-joba.md`. Narrowed 2026-12-22: the race table's flag 0x10000000 opens Amateur with no other condition (`L04_00402D90-select-g8.c:75`); the bridges' and race controller's own gating wasn't traced.

### 10-revisits-box-breaker-dobbo-bolt-2
- **Question**: One guide puts the Spiderbot chute in a small room left of the four swings before Lunar City (its two descriptions agree); the wiki puts it in a side room near the start of the testing facility. To be confirmed while playing
- **Tried**: see `phase-notes/10-revisits-box-breaker.md`.

### 11-hrugis-todano-rockets
- **Question**: The set's wording says 'during the tour'; whether rockets destroyed after the tour has ended still count isn't stated. To be confirmed while playing
- **Tried**: see `phase-notes/11-hrugis-todano.md`.

### 12-boldan-museum
- **Question**: Whether the game gets the Deck's local time from OpenRAC (so 3 on the Deck's clock is 3 in the game) isn't recorded; the town clock settles it. How many message stations the museum has and how you leave it aren't recorded either. To be confirmed while playing
- **Tried**: see `phase-notes/12-boldan.md`.

### 13-aranos-todano-gorn-unsafe-travels
- **Question**: How often new tour groups arrive (waiting at the bus, or only after you fly away and back), and whether the count is kept when you leave Todano, aren't recorded. To be confirmed while playing
- **Tried**: see `phase-notes/13-aranos-todano-gorn.md`.

### 13-aranos-todano-gorn-boldan-bolt-3
- **Question**: How to get back to the mall fastest isn't recorded: whether the gates and lifts stay open, or the whole route has to be walked again. To be confirmed while playing
- **Tried**: see `phase-notes/13-aranos-todano-gorn.md`.

### 16-grelbin-yeedil-cautious
- **Question**: Whether the achievement can still be earned on a Challenge Mode finish (the fallback below) isn't stated by any source, nor whether ship losses in space fights count as deaths. To be confirmed while playing
- **Tried**: see `phase-notes/16-grelbin-yeedil.md`. Also checked 2026-12-22: the RA conditions aren't in local evidence; of the four player fields a new Challenge Mode game zeroes, two are the crystal and moonstone counts, leaving v1.01 0x1A7A10 and 0x1A7A14 as death-counter candidates (not confirmed).

### 25-ngpp-setup-saves
- **Question**: NG++'s notes say the launcher's save export takes the tiers along, but the export control's exact name in the Saves panel wasn't read. To be confirmed while playing
- **Tried**: see `phase-notes/25-ngpp-setup.md`.

### 26-ngpp-aranos-endako-oozla-vendor
- **Question**: Whether the five first-game weapons' tiers show in a Megacorp vendor's list, or only at Barlow's shop, isn't stated in NG++'s notes. To be confirmed while playing
- **Tried**: see `phase-notes/26-ngpp-aranos-endako.md`.

## Resolved

### 20-cm-dobbo-joba-impossible (prize only)
- **Was**: the 2,000,000 Challenge Mode prize came from one walkthrough (S004 L4805-4810).
- **Settled** (Stage 5 review, 2026-12-22): the NG++ details capture (`source-notes/captures/openrac-mods-ng-plus-plus-details.md` L830-835) lists the game's own first-Challenge-Mode Joba prizes as 50,000 to 125,000 plus one at 2,000,000. Two independent sources agree, and 2,000,000 is ten times the Impossible Challenge's story prize. The list-gating half stays open above.

### 28-ngpp-dobbo-joba-arena
- **Was**: NG++'s table names no challenge for the 2,000,000 prize.
- **Settled** (Stage 5 review, 2026-12-22): the walkthrough (S004 L4805-4810) gives the Impossible Challenge 2,000,000 in Challenge Mode, the only Joba prize that size. The step now names it; `verify` removed.

### 29-ngpp-hrugis-boldan-ship-tiers
- **Was**: how many runs the ship tiers take, since raritanium per run isn't recorded.
- **Removed** (Stage 5 review, 2026-12-22): a time question, not a fact the step depends on (hard rule 4). The step's `Done when` (every tier your raritanium covers) works whatever the rate, and the tier check in phase 32 carries any shortfall to the next run.

### 04-barlow-biker-helmet
- **Was**: no source said where the Biker Helmet comes from.
- **Settled** (data pass 3, 2026-12-22): the Desert Riders' man gives it (item 48) in the cutscene after his bike is fixed, before the first race (us2 `L04_00424978-sw-g8.c:95-117`). Step rewritten as a check; `verify` removed.

### 04-barlow-thermanator
- **Was**: 1,500 or 1,000.
- **Settled**: **1,000**, weapon record 39 +0x80, charged by us2 `L04_004362F0-sw-g8.c:161-211` (v2.00 table 0x27B4F0).

### 08-joba-races
- **Was**: what the Joba races pay; Charge Boots source.
- **Settled**: the first Amateur Circuit win gives the Charge Boots (`L04_00419918-g8.c:247-248`); first wins of the others pay 4,000 / 5,000 / 6,000 / 8,000 (Joba race table, data.md P2-5). Course order corrected to Amateur, Intermediate, Joba Circuit, Assault, Expert.

### 17-cm-start-arena-list
- **Was**: whether the two Challenge Mode challenges need the earlier list won again.
- **Settled**: Dodge Chainblade needs only Battle for the Electrolyzer; Wrench Expert needs Dodge Chainblade (per-challenge prerequisite, `L02_003FD8B8-g8.c:53`, records at v2.00 0x1B1150). Step made optional (prizes only).

### 19-cm-feltzin-tabora-feltzin-prizes
- **Was**: whether all three Feltzin challenges pay ten times.
- **Settled**: all space prizes are ×10 (`L05_00420788-g8.c:56-66`): wasps 55,000, aces 65,000, race 80,000 (table 0x1B1398).

### 19-cm-feltzin-tabora-crystals
- **Was**: 10,000 per crystal from one walkthrough; paid on pickup or hand-over.
- **Settled**: paid on hand-over, 1,000 ×10 in Challenge Mode (us2 `L08_004370E0.c:229-242`); the 10 for the repair pay nothing, so about 900,000.

### 20-cm-dobbo-joba-impossible (list gating)
- **Settled**: the Impossible Challenge needs Use Only The Wrench ← Kill 90 in 90 ← Infiltrator; the two Challenge Mode challenges need only the Infiltrator cage match, then each other (Joba records v2.00 0x1B14D8, `L11_00443498-g8.c:53-54`).

### 22-cm-aranos-smolg-clank-zapper
- **Was**: which vendors list it.
- **Settled**: every Megacorp weapon vendor in Challenge Mode (`002F5220-menu.c:77-83`, every vendor calls the builder with mode 0); not Barlow's first-game shop.

### 23-cm-grelbin-damosel-moonstones
- **Was**: whether the 9 for the rock pay.
- **Settled**: no. The rock's 9 and the Hypnomatic part's 16 pay nothing, and buy-back opens only after the part (us2 `L19_0042C4E0.c:68-233`, table 0x28E950). 76 sold → about 2,280,000; handbook and NG++ totals corrected.
