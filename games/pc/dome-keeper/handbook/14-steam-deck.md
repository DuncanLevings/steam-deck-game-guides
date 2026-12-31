---
id: 14-steam-deck
title: "Playing on Steam Deck"
summary: "Switching to the guide, sleep, saves, and what to do if the game crashes or slows down."
---

## Switching to the guide
Press **R4** to bring the guide up and **R4** again to go back. In Gaming Mode the game pauses while the guide is up. In Desktop Mode it doesn't, unless **Pause Game When Out of Focus** is on.

Good moments: right after a wave ends, or with the game paused by **View**. During a fight, pause first.

## Saves
- The game saves at every wave, and when you quit from the pause menu.
- It stops saving once the relic is home. Finish that fight in one go.
- A run that is won or lost is gone. There is no going back, and this guide doesn't restore old save files.

## If it slows down
Some players see the frame rate fall in long runs since version 5.

1. Turn on **Options → Video → Render at Half Resolution** and **Reduced Particle Effects**.
2. Quit to the title screen from the pause menu, close the game, start it again and choose **Continue**. You lose at most the current cycle.

## If it crashes or doesn't start
1. Don't press anything while the game starts. Early presses can leave the controls dead until you restart.
2. In Steam, open the game's **Properties → Installed Files** and verify the files.
3. Set the launch option `--rendering-driver opengl3`. If that doesn't help, use `--rendering-driver vulkan`.
4. As a last step, choose a Proton version under **Properties → Compatibility**.

After a renderer change, check in a run that you can see the iron in the rock. One player lost it.
