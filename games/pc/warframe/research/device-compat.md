# Warframe on Steam Deck (SteamOS, LCD and OLED)

Checked 2026-12-31. Game: Update 45 (Tau, 2026-12-09) plus hotfixes. Source ids are in `source-notes/sources-D.md`. Tags: [Deck] = Deck report, [Linux] = desktop Linux or mixed, [All] = any platform, [Inference] = reasoned, not reported. No report found was made on a Deck after Tau.

## Guide switcher: the freeze question (most important)

**When the game really pauses**
- Solo matchmaking: opening the options (pause) screen pauses the game. No other player can join. [All] (D02, undated wiki text)
- Public, Friends Only, Invite Only: opening the menu does not pause. [All] (D02 says Solo pauses "unlike" the others)
- A squad of one in a non-Solo mode: treat as not paused. Friends/clan can still join Friends Only. (D02)
- Hubs (towns, Relays, Dojo): no source says they pause. [Inference] Shared instances cannot. The Orbiter has no combat, so nothing is at risk there.
- Guide rule until tested: set matchmaking to Solo; open the pause menu first, then open the guide.

**What a system-level freeze of one to several minutes does**
- No source, from any platform or date, describes freezing Warframe (SIGSTOP, Decky pause plugin) and resuming it. **Unknown. Must be tested.**
- Nearest evidence is Deck sleep, which also freezes the process but drops Wi-Fi too: a Deck player reports that waking often loses the connection, logs them out and freezes the game, needing a restart. [Deck] (D13, forum thread of about mid-2025; seen only as a search snippet, the forum returns 403)
- [Inference] A freeze is worse than the in-game pause: nothing answers Digital Extremes' servers while frozen, so the session may time out even in Solo. A freeze keeps the radio up, so short freezes may survive. Neither is evidence.
- [Inference] Freezing a squad mission: your machine stops responding. If you host, others get a host migration (D03 lists lost connection and system shutdown as triggers). If you are a client, expect to be dropped.

**What is lost on a disconnect**
- Solo players are their own host, so there is no host migration to rescue the session. [All] (D03)
- Failed host migration returns everyone to the Orbiter. Picked-up resources, mods, Ayatan items and equipment affinity are lost (client-side). Rotation rewards in endless missions, including relic openings, may be sent back by inbox message; the wiki marks that part as uncertain. [All] (D03, last patch note on page 2025-10)
- Reported, not confirmed: disconnects lose unextracted progress, including in Duviri. [All] (D13, D14 2024-07-23)
- So: assume a freeze-induced disconnect loses the whole current mission.

**Required device tests (in this order, on a throwaway low-level mission)**
1. Orbiter: freeze 1, 3, 5, 10 minutes. Check: still logged in, inventory saves after the next mission.
2. Solo mission, paused first, freeze 1/3/5 minutes, resume, extract, check rewards arrived.
3. Same without pausing first.
4. Solo endless mission (Survival) across a rotation.
5. Town (Cetus) and Dojo freeze.
6. Deck sleep (power button) in Orbiter and in a paused Solo mission, to compare.
Until these pass, the guide should say: open it in the Orbiter, or in a paused Solo mission for a few seconds only; never in a squad mission.

## Rating, Proton, anti-cheat
- Valve Steam Deck rating: **Verified** (category 3, store report read 2026-12-31): default controls work, Deck glyphs, legible text, default settings performant. SteamOS rating: Compatible. (D01) [Deck] Several 2026 guide sites still say "Playable"; the store data overrides them (D05).
- ProtonDB (all devices): Gold, trending Platinum, 1680 reports. [Linux] (D04)
- Proton: use Valve's default for a Verified title (exact version not shown in the report). Fallback if it crashes in cutscenes or Duviri: Proton Experimental (D05, 2026-09-29, Update 44). One user report prefers GE-Proton 10.8 [Linux, search snippet] (D06); not needed by default. Record the version on the device.
- Anti-cheat: no launch blocker found; community trackers list Linux as supported (D07). The game has its own server-side anti-cheat (trading page: unrealistic loot can trigger a two-week trade ban, D11). No DE announcement of Easy Anti-Cheat found. One ProtonDB snippet mentions "EAC" after a September 2026 patch and conflicts with everything else; unverified (D07). Test: the game reaches the Orbiter and plays a public mission.

## Launcher, updating, install
- Official PC minimum: 50 GB free (D08, wiki page edited 2026-03). Actual current install size on Deck: not found. Check in Steam after install; an SD card is a choice to test.
- A Windows launcher runs before the game and handles updates. It is built for a mouse; do the first launch in Desktop Mode, and there set DirectX 12 and run Verify/Optimize once (D05, 2026-09-29) [Deck]. After updates (Tau hotfixes are frequent) expect to press Play in the launcher; in Gaming Mode use the right trackpad or touch.
- Changing DirectX 11/12 is the first thing to try for crashes or stutter. Test both.
- Keep both desktop and Gaming Mode using the same Steam install, so login and settings carry over. [Inference]
- Cross Platform Play off and 5 GHz Wi-Fi are suggested to cut host migrations (D05). Cross-play off also shrinks matchmaking and trade partners; do not make it default.

## Graphics, frame rate, battery
- Suggested start (D05, 2026-09-29, U44) [Deck]: 1280x800; Low preset, Texture Memory Medium; FSR 3.1 Balanced (Performance for battery); Depth of Field and Motion Blur off; DirectX 12. Turn on Show FPS (also shows ping to host, D09).
- Frame cap: cap in one place only; two caps stutter (D05).
- 60 FPS profile: around 60 in ordinary missions. Battery profile: 40 FPS, 12 W TDP, about 2.5 h (D05).
- Older measurement, Update 37 era, default settings (D10, 2024-12-21) [Deck]: solid 60 in missions with stutters, near 50 in the Orbiter (lights, reflections), drops in busy hubs; 10-15 W missions, about 18 W ship; 2-2.5 h LCD, 3-3.5 h OLED.
- Heavy areas and Tau: **no Deck data for Tau**. PC players report large drops from Tau sandstorm effects in Perita defence (about 120 to under 50, another 140 to about 30; hardware unknown, late Dec 2026) (D12). Expect well under 40 FPS there on Deck. [Inference] Hotfix 45.0.5/5.1 (2026-12-17) fixed some crashes and a spawn-cap performance fault (D15). Test: Tau open area, Perita defence, Steel Path endless with a full squad, Cetus/Fortuna.

## Controls
- Default controller layout works and maps everything (D01, D05). Gyro on right-trackpad touch is a suggested aim add-on (D05).
- Since Update 38.6 (2025-05-21) DE dropped Steam Input action sets, then announced it would restore them (D09). Current state unconfirmed: test menus, Archwing, Railjack, and whether a custom layout survives these.
- Back buttons: nothing is bound by the game as far as found. Users report they work only after enabling the back grip toggles in Steam Input; some say they still do nothing (D16, forum snippet, controller is the 2026 Steam Controller, not the Deck). **R4 stays reserved for the guide switcher: do not bind it in Warframe's layout.** L4, L5, R5 are free for jump/roll/transference style binds; test.
- If keyboard and mouse input stop while a controller is attached (docked), disable Steam Input for the game (D05). Do not do this on the handheld.

## Text, chat, trading without a keyboard
- Verified rating covers legible interface text (D01).
- Adjustable: Menu Scale (Full / Legacy / Custom), HUD Scale, damage number scale, Chat Scale, Chat Text Size Small/Medium/Large (D09). Suggest Chat Text Size Large; test.
- Typing: Steam + X opens the SteamOS keyboard [general SteamOS behaviour, not from a Warframe source]. DE added "full keyboard and mouse support for Steam Deck" (patch note in D09). Test that text fields focus and accept it; Autofocus Textfields has All / Exclude End Of Match / None (D09).
- Chat commands: /w name message to whisper; typing words such as Riven Mod opens a link picker; per-channel filters help in Trade chat (D17).
- Trading: in practice whisper messages are long; test pasting from a browser (warframe.market copies a ready whisper) into the game in Gaming Mode. [Inference] Clipboard between a browser and the game is easier in Desktop Mode. Trade itself happens in person at a Dojo or Maroo's Bazaar with on-screen menus (D11).

## Sleep, wake, network loss
- Do not sleep the Deck during a mission. Reported: logout and freeze on wake (D13). Extract, return to the Orbiter, then sleep; plan to restart the game if it shows a lost connection.
- Online only: no network, no game. The guide itself stays offline.
- On disconnect see the loss rules above.

## Open (needs the device or later research)
1. Freeze for 1-10 minutes: disconnect or not, progress kept or not (tests above).
2. Whether the pause menu plus freeze is safe in Solo; whether the pause also holds in Duviri, Railjack, open worlds, defence objectives.
3. Proton version Valve ships; current install size; launcher behaviour in Gaming Mode after a patch.
4. Tau and Steel Path frame rate and battery on LCD and OLED.
5. Back-button bindings, on-screen keyboard, clipboard paste, chat text size.
6. Blocked: forums.warframe.com (403) topics 1460288 (logout on wake), 1529436 (back buttons), 1528205 (Tau FPS). ProtonDB per-report text did not load (script page).

## Update 45 additions

From `update-45.md`: the Visual Effects Intensity slider can now go to zero, and lightning and lighting performance were fixed. Portau matches against players forfeit after one minute, so never open the guide during one.

## Guide switcher options (from deck/README.md)

The project's Decky plugin freezes the game while the guide is up. It has a switch, **Pause the game while the guide is up**, that turns this off. For Warframe there are two candidates to test:

1. **Freeze off, Solo mission, Warframe's own pause screen open first.** The connection stays alive because the game keeps running. The catch: the plugin notes say games keep reading the controller in the background, so presses meant for the guide also reach Warframe's menu. Use the touchscreen in the guide.
2. **Freeze on, short look-ups only.** Button presses stay in the guide, but the connection may time out.

Default to propose until the test: option 1, by touch. Turning the switch off affects every game, so it must be turned back on afterwards.
