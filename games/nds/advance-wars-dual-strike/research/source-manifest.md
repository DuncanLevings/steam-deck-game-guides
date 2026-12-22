# Source manifest

Private captures live in `research/source-notes/` (git-ignored). To restore the web captures, rerun `source-notes/tools/capture.mjs`. To restore game data, put the owner's ROM at `source-notes/rom/`.

Accessed 2026-12-22. "Reviewed" means read for this pack, not only saved.

| Id | Source | Capture | Reviewed | Missing or blocked |
|---|---|---|---|---|
| D01 | The game's own data, US release | decoded in part | Units, damage, maps, deployments, scoring, EXP, COs, shop, medals: [data.md](data.md), [maps-data.md](maps-data.md) | Terrain tables, Power counter, Combat maps |
| S001 | Nintendo, [official US manual](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/DS_Advance_Wars_Dual_Strike) | PDF and text | Controls, saving, menus, modes, Combat, Survival |  |
| S002 | [AWRev](https://awrev.com/awdssecrets.php): Normal Campaign, Hard Campaign, Survival, COs, units, terrain, secrets | raw, 8 pages | Secrets, COs, terrain, tips and Survival; campaign pages compared with S008 on one mission | Hard Campaign appears to cover only missions 2 to 6; Survival only Money |
| S003 | EgalLau37, [Dual Strike w/ Sturm](https://github.com/EgalLau37/AWDS-w-Sturm) | README, update notes, patch 1.11.91 | Update notes for scope, saves, scoring, Combat and shop; patch compared with the ROM | What each new unlock needs, for the Sturm phase |
| S004 | [Wars World News](https://www.warsworldnews.com/wp/aw3/) Dual Strike section | raw, 142 pages | Mission, War Room, Survival, CO and unlock pages used by the notes | Guides for 10 Normal and 2 Hard missions, 28 War Room maps. No Combat page found |
| S005 | LP Archive, [Dual Strike playthrough](https://lparchive.org/Advance-Wars-Dual-Strike/) by Alkydere | raw, 33 pages | Updates 2001 to 2030, campaign play | Updates 31 and 32 not used |
| S006 | GameFAQs, [Hard Campaign, Jags1880](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/39006) | pasted by the owner | All missions |  |
| S007 | GameFAQs, [brian_sulpher](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/48980) | pasted by the owner | Missions, COs, installations (from line 2085); unit chapters before it not used |  |
| S008 | GameFAQs, [YoyoYoshi v1.2](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/82496) | pasted by the owner | Missions, scoring, shop, first three Money Survival maps |  |
| S009 | GameFAQs, [History, Pikachu025](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/38502) | pasted by the owner | All, compared with the ROM |  |
| S010 | GameFAQs, [Money Survival, Heffenfeffer](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/49105) | pasted by the owner | Maps, rules and setup |  |
| S011 | GameFAQs, [Turn Survival scores, dalawman](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/41714) | pasted by the owner | Maps, rules and setup |  |
| S012 | GameFAQs, [Turn Survival, Gameandwatch423](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/38901) | pasted by the owner | Maps, rules and setup |  |
| S013 | GameFAQs, [Time Survival, Gameandwatch423](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/38925) | pasted by the owner | Maps, rules and setup |  |
| S014 | GameFAQs, [Combat, CyberSach](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/39839) | pasted by the owner | Maps, rules and setup |  |
| S015 | GameFAQs, [Hard and Brutal Combat, spyke252](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/44799) | pasted by the owner | Maps, rules and setup |  |
| S016 | GameFAQs, [CO gauge, Xendrick](https://gamefaqs.gamespot.com/ds/924889-advance-wars-dual-strike/faqs/63706) | pasted by the owner | Maps, rules and setup |  |

Reader notes with line references are in `source-notes/notes/`: three campaign files, `war-room`, `survival`, `combat` and `systems`. Each phase rechecks the lines it uses against the source page.
