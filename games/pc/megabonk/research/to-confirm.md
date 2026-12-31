# To confirm — Megabonk

Final pass done 2026-12-30. What is left needs the Deck itself, or a player who has won the challenge.

## Open

- **00-setup-install-fresh**: does turning Steam Cloud off before the first launch give an empty save on the Deck? Tried: save code, Steam app info, forum threads (DEV-26 to 33), a new search. Untried: none short of doing it on the Deck.
- **00-setup-install-mods**: do the loader and the four mods run together under Proton on the Deck? Tried: mod pages, a GitHub issue about Proton on a Linux PC (DEV-34 to 37), and a Deck installer for another mod whose author ran BepInEx 6 on a physical Deck, with the same launch option (S11). That supports the loader, not these four mods. Untried: none short of doing it on the Deck.
- **00-setup-app-switching**: R4, sleep and wake with this game. Tried: two searches, no report exists (DEV-24). Untried: none short of doing it on the Deck.
- **28-forest-2-harder-fragile**: no published method for Tier 2. Tried: the game code, 7 searches (challenge names, tier, video, Reddit, Steam), Fextralife, megabonk.org, ScreenRant, Pro Game Guides (S7). All list the rules or Tier 1 methods only. Untried: none short of playing it.
- **36-graveyard-rules-loot-goblin**: no published win. Lamp blasts skipping armour is settled in code (STG-45b); the plan as a whole is untested. Tried: the game code, 7 searches (challenge names, tier, video, Reddit, Steam), Fextralife, megabonk.org, ScreenRant, Pro Game Guides (S7). All list the rules or Tier 1 methods only. Untried: none short of playing it.
- **36-graveyard-rules-minimalist**: as Loot Goblin. Tried: the game code, 7 searches (challenge names, tier, video, Reddit, Steam), Fextralife, megabonk.org, ScreenRant, Pro Game Guides (S7). All list the rules or Tier 1 methods only. Untried: none short of playing it.
- **58-hardest-forest**, **58-hardest-desert**: no published method. Tried: the game code, 7 searches (challenge names, tier, video, Reddit, Steam), Fextralife, megabonk.org, ScreenRant, Pro Game Guides (S7). All list the rules or Tier 1 methods only. Untried: none short of playing it.
- **59-finish-fragile**: no published method for Tier 3. Tried: the game code, 7 searches (challenge names, tier, video, Reddit, Steam), Fextralife, megabonk.org, ScreenRant, Pro Game Guides (S7). All list the rules or Tier 1 methods only. Untried: none short of playing it.

## Resolved

- **Do blades taken by the final boss count for the Iron helm?** Yes. `FinalFightController::TakeWeapon` calls `WeaponInventory::ToggleWeapon`, which only disables them, and the quest checks `GetWeaponLevel` for weapons 27, 28 and 30.
- **Does the run clock stop in the arena?** No. Only the difficulty clock does (`MyTime::Update`).
- **Do lamp blasts and Bob's Light ignore the boss's armour?** Yes. Their damage carries BypassAll (`KillEnemyTrigger`, `Enemy::Damage`).
- **Is rank XP saved when leaving by the final portal?** Yes, like dying (`GameManager::OnTeleportAway`).
