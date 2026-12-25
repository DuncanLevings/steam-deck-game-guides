# To confirm — Black Mesa

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-version
- **Question**: does the native version run cleanly on the owner's Deck, late chapters included?
- **Tried**: S003, S004, S007, S015, S017, S018. Review: ProtonDB's Deck page read in full (newest report about six months old, before the update, still in favour of Proton), a fresh web search, Steam news. Steam's review feed sent no usable data
- **Untried**: none. Only the owner's Deck can answer it

### 00-setup-controls
- **Question**: do the button names in the game's layout file match what the Deck shows?
- **Tried**: the installed layout file
- **Untried**: none. Only the owner's Deck can answer it

### 00-setup-app-switching
- **Question**: does the game come back cleanly after sleep, and after many switches to the guide?
- **Tried**: switching was tested with another game only
- **Untried**: none. Only the owner's Deck can answer it

### Handbook 09: protozoan count after a chapter restart
- **Question**: do popped protozoans stay counted when a chapter is started again?
- **Tried**: map data, S012 (assumes not), S014 (says counts are saved)
- Review: a fresh search found nothing on it. server.dll has no readable counter name, and no GameState file exists on this PC
- **Untried**: none. The guide avoids the question by keeping one line of saves


## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### Pit protozoans in Gonarch's Lair
- The 4 in the deep hole belong to c4a2b, beside the map change, and only fire their event there. Shoot them before dropping. Map data, 2026-12-25
