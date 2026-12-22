# Difficulty — Ratchet & Clank: Up Your Arsenal

Owner decision (intake, 2026-12-22): there is no difficulty menu. "Max difficulty" = **the story run, then Challenge Mode**, where the 100% finishes. No mod adds more.

## No difficulty setting
The text bank has no difficulty-menu string and no code reads a difficulty variable; the only mode is Challenge Mode (data.md T9 C-D-0).

## The story's hidden easing (cannot be turned off)
Measured from the code (data.md T9 C-D-1):
- The game counts deaths per area of each level. A weighted sum of those deaths ("help") feeds two things:
  - **Damage taken.** At high help, damage taken drops by up to half (7% per step of the area's level value above 6, capped at 50%). At very low help, on the first areas, damage is raised slightly (x1.1 or x1.2).
  - **Nanotech crates** give bigger refills as help rises.
- Reaching a new checkpoint takes some deaths off the count.
- It is off in Challenge Mode, and on every level from 30 up (the vid-comics and Museum comic levels).
- There is no menu or flag to disable it, and the guide uses no patches. So the story run is as hard as it gets only while the player isn't dying repeatedly in one area.

**What it means for "max difficulty":** the story run cannot be made harder than its default, and dying repeatedly makes that area easier. The guide's zero-death target is not an owner rule here (permadeath: n/a), but the `ra-a-true-hero` limit (at most 50 deaths in the story) already keeps deaths low. The guide calibrates story strategies for a player who is not dying: it doesn't count on the easing, and says when a fight is easier after a few deaths only as a fallback note. Challenge Mode is the real max: no easing at all.

## Challenge Mode (from the code, data.md T8 and §5)

| Claim | Finding | Evidence |
|---|---|---|
| C-CM-1 | **Enemies are scaled per planet** at level load: their health and three damage-record bytes are multiplied by two factors (A, B) per level, e.g. Veldin x40 / x5, Florana and the Phoenix x30 / x5, Aquatos x15 / x10, Koros x3 / x2.5, Mylon x3 / x2.1, the final boss x4 / x4, vid-comics x1. Early planets get the largest factors, so they stay dangerous against carried-over weapons. | data.md T8 |
| C-CM-1b | Factor B multiplies at least one enemy attack's damage directly, and the health of allied Galactic Rangers; the generic bytes are not confirmed as damage. In play: CM enemies have more health and hit harder. | data.md P2-9 |
| C-CM-2 | **Bolt multiplier** x1 → x20 by kill streaks (190 kills), reset by any damaging hit (Tesla Barrier included) or death; a green crate doubles it for a time (x40). It raises enemy and crate bolt drops. | data.md T8 C-CM-2/3; S001 L7145-7172 |
| C-CM-3 | **No hidden easing**; nanotech crates always give their largest amount. | data.md T8 C-CM-6 |
| C-CM-4 | **Mega weapons** sold for weapons at V5, then Giga and Omega by kills; V5 weapons keep earning XP. **RY3NO** sold at every vendor. Every armour listed. | data.md T1, P2-5, T4 |
| C-CM-5 | Max health cap **200** (story 100). | data.md P2-7 |
| C-CM-6 | Arena first wins pay x10, VR x20, Sewer Crystals x10; their win counts reset with each new Challenge Mode game. | data.md P2-1, P2-2, P2-4 |
| C-CM-7 | New Challenge Mode game: keeps weapons (levels, XP, ammo refilled), bolts, Titanium Bolts and several flag blocks; increments the Challenge Mode counter; sets the OmniWrench to V4. | data.md T8, P2-6 |

## Consequence for the route
- Story strategies assume no easing (a player who isn't dying). Each boss step's fallback can mention that repeated deaths in one area lower damage taken; that is the game's own rule, not a setting.
- Challenge Mode strategies are calibrated for the per-planet factors above. The early planets (Veldin, Florana, the Phoenix, Marcadia) are the most dangerous relative to their story versions; the late planets change least.
- A second Challenge Mode game is only for `ra-beyond-challenged`; pass 1 found nothing that reads the counter's value beyond on/off, so it should be no harder (not checked in play).

## Open
- Which of the generic damage-record bytes are enemy damage (data.md P2-9). Not needed for the route.
