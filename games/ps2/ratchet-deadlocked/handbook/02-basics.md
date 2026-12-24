---
id: 02-basics
title: "Basics"
summary: "Controls on the Steam Deck, the HUD and menus, the challenge loop, health, saving and retrying, and how difficulty works in this game."
---

## Controls on the Steam Deck

PCSX2 sees the Deck as a PlayStation pad: **A** = Cross, **B** = Circle, **X** = Square, **Y** = Triangle, the bumpers are L1 and R1, the triggers L2 and R2, **☰** = Start and **⧉** = Select. This guide always names the PlayStation buttons. **R4** is never used by the game or by PCSX2: it brings this guide up. **L4** opens PCSX2's own menu (set up in [the controls step](step:00-setup-controls)).

The game lets you choose a **control scheme** in the pause menu's options. The two walkthroughs this guide was built from play on **Lock-Strafe**, where the camera stays behind Ratchet and he strafes while firing, and the button names below are theirs. The game's own controls screen shows the full layout for whichever scheme you pick.

| Action | Buttons |
|---|---|
| Move / camera | left stick / right stick |
| Jump | Cross |
| Charge Boots dash (once you have them) | tap L2 twice |
| Swingshot | R1 near a swing target |
| Throw the wrench | L2 + Square |
| Bot orders | d-pad ([Bot orders](hb:06-bots-and-wrench#bot-orders)) |
| Quick select | Triangle |
| Map | R3 (click the right stick) or Select |
| Pause menu | Start |

Two habits matter more than any button:

- **Keep moving.** Enemies come in large waves and many fire streams of bullets. Jumping sideways over a bullet stream is the standard way through it, and a Charge Boots dash gets you out of a crowd.
- **Use cover.** Laser turrets and heavy gunners are best handled from behind a wall, firing back between their bursts.

## The HUD and menus

- **Health** is your Nanotech: current and maximum health ([Health and Nanotech](#health-and-nanotech)).
- **The mini-map** sits in the bottom-right corner. Red dots are enemies. Flashing blue-white stars mark the current objective.
- **Bolts** are the money. In Challenge Mode a **bolt multiplier** shows with your bolt count ([The bolt multiplier](hb:09-challenge-mode-and-money#the-bolt-multiplier)).
- **Quick select** (Triangle) holds your weapons on two pages. The weapon menu in the pause screen is where you fit mods ([Moving mods between weapons](hb:05-weapons-and-mods#moving-mods-between-weapons)).
- **The pause menu** (Start) holds the options, the controls screen, the load option, the skill point lists, the statistics and your mods.

## The core loop: challenges, bolts and shopping

Ratchet is a prisoner on **DreadZone Station** and fights for the DreadZone TV show. Almost everything you play is a **challenge**: a self-contained run on a planet or in the station's **Battledome**, started from a menu and ended by winning or losing. There is no free exploration between them.

The loop:

1. **At DreadZone Station** you land in the **Containment Suite**. Here are the weapon **vendor**, **Al** with his shop of bot gear ([Al's shop](hb:06-bots-and-wrench#al-s-shop)), and the **shuttle** to the Battledome.
2. **Fly to a planet** from your ship, or take the shuttle to the Battledome, and pick a challenge from the list.
3. **Win it.** You get its bolt prize, and side challenges also pay **Dread Points**, which open new planets ([Challenges and Dread Points](hb:04-challenges-and-dread-points)).
4. **Shop.** Bolts buy weapons, mods, wrench upgrades and bot upgrades. New stock arrives as you reach new planets and ranks, and the vendor and Al stay stocked with it after that.

Enemies also drop bolts, and each skill point pays a small bolt reward when you earn it ([Skill points](hb:08-skill-points)).

## Health and Nanotech

- **Your maximum health grows with experience.** Ratchet earns XP from kills, and the game turns it into extra maximum health, one point at a time. In the story it tops out at about **100**. Challenge Mode lifts the cap to about **1,000** ([What Challenge Mode keeps and changes](hb:09-challenge-mode-and-money#what-challenge-mode-keeps-and-changes)).
- **Health orbs** (Nanotech) refill a share of your maximum health. The share gets smaller on harder settings: about 15% on Hero and 10% on Exterminator, by the most likely reading of the game data ([The five settings](hb:03-difficulty#the-five-settings)).
- **Harder settings drop fewer orbs.** Plan fights so you don't rely on them.
- **The NanoLeech alpha mod** makes enemies drop health orbs; it is sold only in Challenge Mode ([Alpha mods](hb:05-weapons-and-mods#alpha-mods)).
- **Dying ends the challenge.** You go back to the challenge menu with nothing gained from that attempt.

## Saving, retrying and restarting a challenge

This guide uses **the game's own saves only**. PCSX2's save states and its pause-menu state entries are never used ([Setup](step:00-setup-lockdown)).

- **The game saves by itself** when you land at DreadZone Station. Treat each landing as your save point.
- **Saving by hand.** Pause → **Options** → **Save**, and pick your file. The guide asks for one before each new planet, and for a second file you never overwrite before the finale.
- **Retrying a challenge** needs nothing special: lose or quit it, and start it again from the challenge menu. Your bolts and purchases are not touched by a failed attempt.
- **Restarting a run you've already spoiled.** Many skill points and achievements fail silently: one hit, one wrong weapon, one escaped Dropship. When that happens, quit the challenge from the pause menu and start it again rather than finishing a run that can't count.
- **Going back to your last save.** Pause → **Options** → **Load**, and pick the save. Use it if something went wrong outside a challenge, for example a purchase you didn't mean to make. The load screen asks for a difficulty: always pick the one you were playing on ([The lower-difficulty offer](hb:03-difficulty#the-lower-difficulty-offer)).
- **PCSX2's Reset** restarts the whole console, like the power button. Use it only if the game freezes; then load your save from the title screen.

## Difficulty in brief

The game has five settings. This guide plays the story on **Hero**, the hardest one open at the start, then plays **Challenge Mode on Exterminator**, the hardest of all, which opens after the story. On Exterminator you take twice the normal damage and deal 0.4 of normal damage. In Challenge Mode each planet multiplies enemy health and strength again, from 6.0× at the start down to 2.0× at the end.

After a failed challenge the game may ask whether you want to lower the difficulty. **Always answer No.** Everything about the settings is in [Difficulty](hb:03-difficulty).
