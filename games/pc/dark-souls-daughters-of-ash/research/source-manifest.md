# Source manifest

Private copies are in source-notes/ (git-ignored).

| ID | Source | Version / date | Local copy | Covers | Limits |
|---|---|---|---|---|---|
| D01 | Mod author's event and AI scripts, github.com/Grimrukh/Daughters-of-Ash (src/events, src/ai) | Repository last pushed 2020-02-02; the mod's last PTDE changes are 1.5.3 (2020-08) | source-notes/src/ | Triggers, flags, boss logic, quest states | Older than 1.5.3. Names in comments are the author's; item and enemy ids need the param and text files |
| D02 | Daughters of Ash Wiki, dark-souls-1-daughters-of-ash.fandom.com | Retrieved 2026-12-25; newest page 2026-11-09 | source-notes/wiki/pages.json (read with tools/wiki.mjs) | Areas, bosses, items, quests, bugs, patch notes | Describes the Remastered version unless a page says otherwise; some values are player reports |
| D03 | Nexus Mods page 1524 | Retrieved 2026-12-25; 1.6.0 (2022-12-19) | none (read in browser) | Install steps, changelog from 1.5.0 | Installer needs a Nexus login |
| D04 | Author's game files in the same repository: params, English text, map placements, compiled events, dialogue (56 files) | February 2020; downloaded 2026-12-26 with the owner's permission, hashes checked | source-notes/files/, decoded in source-notes/data/ | Item stats, drops, placements, shops, achievement fields | Before patch 1.5.0 (data.md) |
| V | Base guide's research and decoded vanilla data | see games/pc/dark-souls-prepare-to-die-edition/research/source-manifest.md | base pack | Everything the mod leaves unchanged | "Unchanged" must be shown, not assumed |
