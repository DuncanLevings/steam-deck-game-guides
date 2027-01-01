# To confirm — Palworld

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-mods
- **Question**: do the Workshop mods run on the Deck with this game version?
- **Tried**: device-compat.md (reports for other versions only)
- **Untried**: none here; only a run on the owner's Deck can answer it
- **Blocked**: nothing

### 00-setup-graphics, 00-setup-guide-r4
- **Question**: frame rate with the suggested settings; does the guide switch work cleanly with this game, and do its menus stop time there?
- **Tried**: device-compat.md, player reports. The step assumes that time keeps running
- **Untried**: none here; only a run on the owner's Deck can answer it
- **Blocked**: nothing

### (no step) Capture bonus and the EXP rate
- **Question**: does the world's EXP rate change the bonus for the first five catches of a kind?
- **Tried**: game settings and EXP tables (no flag either way); every readable blueprint script (the payout is in the program's own code, which the decoder can't read); KeenGamer, Game8 and AllThingsHow say the bonus is fixed, none shows a test; a server host says the rate covers captures; PalMods, asked directly, doesn't say
- **Untried**: none. The route doesn't depend on it: every part opens with a level check that says when to change the rate
- **Blocked**: nothing

## Resolved

All settled 2027-01-01. "Files" means the owner's installed game, version 1.1.1, decoded.

| Item | Answer | Source |
|---|---|---|
| Trust in the party | 500 points per 5 minutes for every party Pal, sanity 50 or more; 200,000 points are about 33 hours | Files (PalGameSetting); palworld.tools gives the same for 1.1. The wiki's 100 per hour and a 10-minute tick on PalSphere have no basis in the files |
| Base level after removing a Palbox | Stays: the level is stored with the guild, not with the Palbox | Files (PalGroupGuildBase); older guides agree |
| 02-first-base-palbox | Slope 13 degrees over the Palbox, limit 15; spare spot 72, -400 at 5 degrees with all nine rocks inside | Files: terrain collision (`terrain.mjs`) |
| 11-second-base-build | Flat across the whole circle (26 m measured) | Same; terrain and ore heights agree to the centimetre |
| 37-third-base-place | Flat across 26 m; backup flat within 10 m, 1.3 m drop at 26 m | Same |
| 56-oil-extractor | The ground north of the Palbox is flat | Same |
| 79-fourth-base-place | Flat within 10 m, about 2 m lower at 26 m | Same |
| 23-fisherman-heat | Volcano zone: heat 3 by day, 1 by night. The armour resists 2. Health loss starts at 2 levels too much | Files (heat zones, slip damage table); two player reports agree, including the extra level from a Fire Pal |
| 66-terraria-sigil | Eye 20 to 30 bars, its chest 20 to 40, ordinary chests 4 to 10, monsters 1 to 4 (Rainbow 5 to 10) | Files (chest and drop tables); ProGameTalk agrees on the eye. Chests per run weren't counted: the room files aren't readable |
| 68-ryu-boss, 135-ultra-2-libero | Change below 10%. 10% of full health per second for 3 seconds, can't be hurt meanwhile | Files (raid boss scripts) |
| 75-oil-rigs-platform | Laser towers fire only at flyers, 200 to 500 m away (large rig from 100 m). They can be switched off by hand and stay off until the rig resets, 30 minutes after it is cleared | Files (tower scripts, rig save data) |
| 95-hartalis-boss | Barriers at 50% and 25%, 15 seconds. First form: needs Electric or Fire, at random. Second form: Dark | Files (action scripts) |
| 106-alphas-last-dualith | Level 75 | Files (boss location table for the map, and a level 75 spawn row for that area) and a 2026 guide. The placed spawner reuses the level 55 row of another island |
| 111-awakening-boss | Energy draw: 12 seconds, at most once a minute. Second form and laser ring at 60%. Last burst at 10%, 30 seconds. Only weak point: the rider on the chest | Files (action scripts, body parts) |
| 137-astralym-hard-boss | Same marks; health 6,237,000 | Files. The health formula reproduces numbers that guides report for other bosses; the one guide with 5.03 million is the outlier |
| 144-panthalus-extreme-boss | Marks 80, 65, 50, 35 and 15% | Files (combat scripts) and one guide. Whether the crew lasts is readiness, covered by the step's fallback |
| 148-astralym-extreme-boss | Barriers at 80% and 40%; breaking the second starts a third. 30 seconds each. Last burst at 5%. Health 64,330,000. The screen names the element to attack with | Files (action scripts); one guide gives the same marks |
