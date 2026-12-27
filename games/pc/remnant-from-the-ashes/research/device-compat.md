# Steam Deck compatibility

Researched 2026-12-26. Nothing here is checked on the owner's Deck. Evidence: `source-notes/reader-device.md`, sources S150 to S161.

## Runtime

- Steam with Proton. Valve rates it **Verified**, all four checks passed (S150). ProtonDB: Gold, trending Platinum, 159 reports (S151).
- Start with Steam's default Proton. Recent reports work on Proton 9.0-4, 10.0-3 and Experimental (S151). One report says some GE builds stop the character walking, so avoid GE unless the default fails (single).
- **Settings:** medium at a locked 30 fps is reported stable; 40 fps at 40 Hz needs some settings on low (S152). The Deck reports are 3 to 5 years old.
- **Crashes:** 2 of 6 Deck reports had early crashes or freezes; a third stopped after a restart (S152).
- Battery life, sleep and wake: no report found.

## Bringing the guide up

- **The game never pauses**, even solo and offline, and enemies keep attacking with the menu open (S154). In Gaming Mode the switcher plugin freezes the game, which should stop the fight, but that is untested here. In Desktop Mode it isn't frozen.
- When it's safe: sitting at a checkpoint crystal, in Ward 13, or in a cleared area. Never in a siege, in a boss arena, or with the Survival timer running.
- Online services (Epic Online Services since August 2020, S153) may react to a freeze or to being offline. Test the DLC in airplane mode.
- No game action is bound to the rear buttons by default, so R4 should be free; `00-setup` still checks it.

## Controls (default)

LS move, RS camera, L3 sprint, R3 scope, LT aim, RT fire or melee, A dodge and vault, B crouch, X reload and interact, Y change weapon, LB Dragon Heart, RB weapon mod, D-pad items, Start menu (S155). Dragon Heart and weapon mod buttons confirmed in the game's default input settings.

## Saves

- Autosave only: entering an area, resting at a crystal, death, and leaving to the menu (S157, S158). There is no manual save, so there is nothing to reload after a mistake.
- Under Proton: `steamapps/compatdata/617290/pfx/`, then the Windows path `AppData/Local/Remnant/Saved/SaveGames` (derived from S153; verify on device). The `profile.sav` file holds the characters, and each `save_N.sav` holds that character's worlds.
- Lost and corrupted profiles are a repeated complaint (S159, S160). `00-setup` includes a safety copy of the whole folder, made with the game closed. It's for data loss only, never to undo a result.
- **The owner's 2022 character is in the same profile.** Copy the folder before creating the new character, and create the new one in an empty slot.

## Planned 00-setup

Steam install and Proton, graphics and frame cap, controls check, save safety copy, new character in an empty slot, airplane mode test, R4 guide switch (`00-setup-app-switching`).
