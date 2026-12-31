# Steam Deck compatibility

Status: researched 2026-12-30, **not tested on the owner's Deck.**

## Findings

- Valve: Deck Verified [S9]. ProtonDB: Platinum, 768 reports, 82 from Decks [S10]
- Windows build through Proton only. Recent reports use Proton 10.0-3 with no launch options [S10]
- Steam asks for DirectX 11 or Vulkan at launch [S11]
- OLED holds 90 fps; 5 to 9 W reported, about 5 hours of battery [S10]. LCD holds 60 fps at about 4 W [S12]
- The picture is 16:9, so there are thin bars above and below [S8]
- Some text is small [S10]. One report of crackling sound after sleep, about three years old [S10]
- The game doesn't use the back buttons, so R4 is free

## Planned 00-setup

1. Copy the old PC save folder before the Deck first syncs.
2. Install, no Proton override, start with **Vulkan** as SteamDeckHQ advises [S12].
3. Bring the guide up with R4 and go back ten times. If the game crashes, pick DirectX: a desktop Linux player had Vulkan crash each time they switched windows, and DirectX didn't [S10].
4. Frame limit 90 on OLED, 60 on LCD; power limit 8 W.

## Quitting

- Quit in a cleared chamber: it resumes there. Settled from the scripts (data.md).

## Unknown, needs the owner's Deck

- Whether R4 freezing and resuming the game is stable on either renderer
- What Steam Cloud does with the 2021 save
