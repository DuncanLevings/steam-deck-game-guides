# To confirm — The Legend of Zelda: A Link to the Past

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-achievements (only with mod:redux)
- **Question and what was tried**: RetroArch hashes the patched Redux copy, not the plain ROM, and RetroAchievements appears to list Redux as its own entry with no achievements. retroachievements.org blocks automated reading; relay R07 asks which hashes the set accepts.
- **Blocked**: R07 (retroachievements.org is behind a bot check)

### 00-setup-app-switching
- **Question and what was tried**: R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with RetroArch, and sleep and wake with it running has not been checked.
- **Blocked**: nothing; needs a check in play

### 02-kakariko-and-the-lost-woods-portrait
- **Question and what was tried**: The captured achievement text asks only for rupees from the portrait; an older wording says blue rupees. Checked the achievement list and the game's pull code (red with four kills and no hit, blue with four kills after a hit). If red rupees don't unlock it, defeat four more enemies, take one hit and pull again.
- **Blocked**: nothing; needs a check in play

### 06-flippers-and-the-waterfall-kakariko-rock (only with mod:redux)
- **Question and what was tried**: The rock's exact spot was found in the patch's map data by elimination, not by comparing the map before and after the patch.
- **Blocked**: nothing; needs a check in play

### 08-tower-of-hera-boss
- **Question and what was tried**: Whether a fall off the arena counts as being harmed, and whether the no-damage achievement forgets a hit after you leave the room, is unchecked; the plan only relies on it as a shortcut.
- **Blocked**: nothing; needs a check in play

### 19-dark-death-mountain-east-crossing (only with mod:redux)
- **Question and what was tried**: Where the patched warp point 1 lands (below the Tower of Hera, from the patch's code) and the walk from there to the broken bridge: no source describes it.
- **Blocked**: nothing; needs a check in play

### 23-ice-palace-blue-mail (only with mod:redux)
- **Question and what was tried**: The big-chest room's new block section is known from the patch notes only; the exact block moves are not decoded.
- **Blocked**: nothing; needs a check in play

### 23-ice-palace-boss-save (only with mod:redux)
- **Question and what was tried**: This setup redesigns the pressure-plate room and the big-chest room. The pot no longer hides a switch, so the Cane shortcut is gone, and the patch notes say a pull lever reopens the door. The exact way through is not decoded.
- **Blocked**: nothing; needs a check in play

### 24-rupees-and-the-pond-bombs (only with mod:redux)
- **Question and what was tried**: This setup's bomb capacity runs 20 to 60, so the achievement's 50 is reached at the sixth upgrade; whether the achievement still fires as listed is untested here.
- **Blocked**: nothing; needs a check in play

### 27-arrghus-and-mothula-bees
- **Question and what was tried**: The shop that sells bees is placed from the game's entrance table (a shop door one screen west of the Pyramid's north half); no walkthrough describes its doorway.
- **Blocked**: nothing; needs a check in play

### 27-arrghus-and-mothula-mothula
- **Question and what was tried**: Bee damage on this boss is read from the game's code (2 per sting, a shop bee gives up after 10 stings) and has not been tested.
- **Blocked**: nothing; needs a check in play

### 30-dark-world-completion-digging
- **Question and what was tried**: The game counts as one play the 30 seconds after paying; whether 100 rupees picked up across several plays also counts is not settled, so aim for 100 in one play.
- **Blocked**: nothing; needs a check in play

## Resolved

Settled from game data in Stage 5 (2026-12-21), each recorded in its phase notes under "Settled (Stage 5)": 06-flippers-and-the-waterfall-rupees, 15-swamp-palace-items-enter, 15-swamp-palace-items-big-key, 16-skull-woods-items-holes, 16-skull-woods-items-last-chest, 17-thieves-town-items-mitt, 19-dark-death-mountain-light-caves, 24-rupees-and-the-pond-farm, 27-arrghus-and-mothula-swamp-walk, 28-blind-and-the-captive-cell, 28-blind-and-the-captive-trap, 31-ganons-tower-lower-warp-maze, 32-ganons-tower-upper-floor-5.
