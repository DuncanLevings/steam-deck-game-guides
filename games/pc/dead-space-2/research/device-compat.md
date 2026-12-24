# How it runs on the Steam Deck

Researched 2026-12-23. Not tested by the owner.

- **Valve:** Playable. The controller layout, icons, text and speed pass. It flags the launcher, a manual keyboard, the wrong starting resolution, and internet for setup and for single-player (S002)
- **ProtonDB:** Platinum, 87 reports (S006)
- **Steam Deck HQ, 2023:** 1280×800, Very High, 60 FPS, 8 to 10 W, default Proton. V-Sync off, because on it locks the game to 30 FPS. The EA sign-in can be skipped with B. Its author says it plays offline (S007)

So streaming, chosen for the 2023 game because of poor Deck performance, isn't needed.

## Activation limit

- The game allows **five machine activations in total**. Players quote EA support saying it can no longer reset them (S008). One player hit the limit on a Deck after using a PC, and freed a slot by deactivating the PC (S009)
- Each new machine it is started on uses one. BIOS updates and new parts can use another. `activation.exe` in the game folder can give a slot back, from that machine only (S008). A deleted Proton prefix may also use one (our inference)
- So: start it only where it will be played, and don't delete its Proton files

## Open

- Freezing with R4, sleep and wake, and MarkerPatch's launch options on the Deck
