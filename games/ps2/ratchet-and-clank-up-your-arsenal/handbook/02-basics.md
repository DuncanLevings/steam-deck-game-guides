---
id: 02-basics
title: "Basics"
summary: "Controls on the Steam Deck, the HUD and menus, planets and the Phoenix, health and Nanotech, saving and retrying, and difficulty in brief."
---

## Controls on the Steam Deck

PCSX2 sees the Deck as a PlayStation pad: **A** = Cross, **B** = Circle, **X** = Square, **Y** = Triangle, the bumpers are L1 and R1, the triggers L2 and R2, **☰** = Start and **⧉** = Select. This guide always names the PlayStation buttons. **R4** is never used by the game or by PCSX2: it brings this guide up. **L4** opens PCSX2's own menu ([the controls step](step:00-setup-controls)).

The game offers several control schemes (pause → **Options** → **Controls/Camera**). This guide names buttons for the **third-person** scheme, where L2 or R2 held makes Ratchet strafe; both walkthroughs it was built from use it. The pause menu's **Help** → **Controls** shows the layout of whichever scheme is set.

| Action | Buttons |
|---|---|
| Move / camera | left stick / right stick |
| Jump, double jump | Cross, Cross again at the top |
| Glide | hold Cross in the air |
| Fire weapon or gadget | Circle |
| Wrench swing / three-hit combo | Square / Square ×3 |
| Hyper-Strike (slam) | Cross, then Square in the air |
| Wrench throw (Comet-Strike) | hold R1 + Square |
| Crouch / high jump / long jump | hold R1 / R1 + Cross standing / R1 + Cross running |
| Strafe, side flip, back flip | hold L2 or R2 + left stick; Cross while strafing |
| Look around / centre camera | hold L1 / tap L1 |
| Last weapons / quick select | tap Triangle / hold Triangle (+ R1 for the second ring) |
| Show health and bolts | L3 |
| Map / pause | Select or R3 / Start |

Bolt cranks: stand at one, press Square, then turn the left stick. Ledges are grabbed automatically; Cross pulls up, R1 drops.

Two habits matter more than any button:

- **Strafe in every fight.** Holding L2 or R2 keeps Ratchet facing the enemy while he moves, and a side flip (Cross while strafing) clears most shots.
- **Use crowd weapons on crowds.** Many fights are waves of small enemies; one area weapon saves a lot of health and ammo ([Weapons](hb:04-weapons)).

## The HUD and menus

- **Top centre: health** as current / maximum, with a thin **Nanotech bar** under it that fills from kills and raises your maximum ([Health and Nanotech](#health-and-nanotech)).
- **Left: the weapon** you hold, its ammo and maximum ammo, and its **level bar**. When the bar fills, the weapon goes up a level ([How weapons level up](hb:04-weapons#how-weapons-level-up)).
- **Top right: bolts**, the money. In Challenge Mode the **bolt multiplier** shows under them ([The bolt multiplier](hb:11-challenge-mode-and-money#the-bolt-multiplier)). Press L3 to show health and bolts when they're hidden.
- **The map** (Select): an arrow for you, a star for your ship, a question mark for a mission, grey for unexplored parts. The **Map-O-Matic** adds secret areas and Sewer Crystals ([Items](hb:05-gadgets-armour-items#items)).
- **The pause menu** (Start): **Missions**, **Weapons** (level, damage and XP to the next level), **Gadgets** (pick the active one), **Quick Select** (arrange both rings), **Items** (Titanium Bolts found, remaining and spent; Sewer Crystals), **Special** (skins and cheats), **Options** (save, load, controls, quit) and **Help**.

**Crates:**

| Crate | Gives |
|---|---|
| Brown | bolts |
| Blue | ammo |
| Glass | Nanotech (health) |
| Red | bolts, then explodes: keep clear |
| Green | double bolts for a short time |
| Yellow | Inferno: a short spell of invulnerability with a second wrench |

The green and yellow crates are rare. A flickering x2 under your bolts means the green crate's effect is ending.

## Planets, missions and the Phoenix

Ratchet and Clank work from the **Starship Phoenix**, the Galactic Rangers' flagship. Each story stop is a **planet**, and each planet has a list of **missions** (pause → **Missions**).

- **Flying.** Stand by your ship and press Triangle to open the **galactic map**, then pick a planet. New planets appear as the story hands them out. Any planet you've visited can be revisited, and returning with new gadgets opens places you couldn't reach before.
- **The Phoenix** holds the weapons and armour **vendor**, the **VR Deck** ([The VR Deck](hb:08-rangers-and-vr#the-vr-deck)), your quarters with the **VG-9000** for Qwark's vid-comics ([Qwark vid-comics](hb:09-vid-comics)) and the **Trophy Room**, and the ship-parts vendor in the hangar ([Ship upgrades](hb:06-collectibles#ship-upgrades)).
- **Vendors** stand on most planets. They all share one stock: a weapon joins it once you've visited the planet that sells it ([Ammo, vendors and the PDA](hb:04-weapons#ammo-vendors-and-the-pda)).
- **Side content** sits on top of the story: the **Annihilation Nation** arena ([Annihilation Nation](hb:07-annihilation-nation)), **Galactic Ranger battles** on five planets ([Galactic Ranger battles](hb:08-rangers-and-vr#galactic-ranger-battles)), **Titanium Bolts**, **skill points** and **trophies** ([Collectibles](hb:06-collectibles)).

## Health and Nanotech

- **Ratchet starts with 10 health.** Kills fill the Nanotech bar under it; each time it's full, maximum health rises by 1. The story caps it at **100**; Challenge Mode raises the cap to **200**.
- **The early points come fast, the late ones slowly.** 19 health needs 1,360 XP in the game's units, 59 needs 16,510, and 100 needs 97,210. Normal play reaches 100 near the end of the story without a dedicated grind.
- **Glass crates** refill health. In the story they give more after repeated deaths in one area ([The story's hidden easing](hb:03-difficulty#the-story-s-hidden-easing)); in Challenge Mode they always give their largest amount.
- **The Nano-pak** item stores surplus Nanotech and releases it when health is critical ([Items](hb:05-gadgets-armour-items#items)).
- **Armour** cuts damage taken, by up to 80% ([Armour tiers](hb:05-gadgets-armour-items#armour-tiers)).
- **The wrench grows stronger with maximum health**, so wrench-only tasks get easier later in the game.
- **Dying** puts you back at the last checkpoint with your bolts and purchases kept. In the story each death also counts toward the 50-death limit of one achievement ([The 50-death limit](hb:03-difficulty#the-50-death-limit)).

## Saving, retrying and restarting

This guide uses **the game's own saves only**. PCSX2's save states and its pause-menu state entries are never used ([Setup](step:00-setup-lockdown)).

- **Saving by hand.** Pause → **Options** → **Save**, then pick one of the **4 files**. The guide asks for a save before each new planet and before each big fight.
- **Auto-save.** The game also saves on its own. If a save ever fails, it turns auto-save off until you save by hand once. When exactly it saves isn't confirmed, so don't rely on it ([how the game saves](step:00-setup-saves)).
- **Loading.** Pause → **Options** → **Load**, or **Load** on the title screen.
- **Retrying a challenge.** Arena, VR and Ranger challenges can be ended from the pause menu and started again; a failed or ended attempt loses nothing.
- **Restarting a spoiled attempt.** Many skill points and achievements fail silently: one hit, one wrong weapon. When that happens mid-planet, don't finish the run: pause → **Options** → **Quit Game**, then load your last save. If the game won't quit, press **L4** → **Reset System** and load from the title screen.
- **Quitting beats dying.** In the story, a quit-and-load never counts as a death; a death does ([The 50-death limit](hb:03-difficulty#the-50-death-limit)).
- **Never quit while the game is writing to the memory card** (its "Saving Data" message is up): an interrupted write can damage the save.

## Difficulty in brief

There is **no difficulty setting**. The guide plays the story first, then **Challenge Mode**, a second playthrough on the same file where each planet multiplies enemy health and attack strength (by up to 40 times on the first planets) and the 100% is finished ([Challenge Mode enemy factors](hb:03-difficulty#challenge-mode-enemy-factors)).

The story quietly gets easier where you die repeatedly, and nothing turns that off. The guide never counts on it: its strategies assume you aren't dying. Full detail in [Difficulty and deaths](hb:03-difficulty).
