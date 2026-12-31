# Missables

Vanilla game, Steam build 83031, Survival. Accessed 2026-12-31. Sources as in `stages.md` and `walkthrough-manifest.md`.

**Result:** no source or decoded trigger shows a missable achievement. The real losses are two databank entries, a few one-time messages and one scene. Launching doesn't delete the save.

## Permanently missable

| ID | What | Deadline | Evidence | Confidence |
|---|---|---|---|---|
| MIS-01 | Databank entry **Alien Facility Locations**. It comes only when the gun terminal refuses an infected player | **Before the cure** | DATA: `PrecursorDisableGunTerminal::OnPlayerCinematicModeEnd` gives the hint only on the uncured branch; that hint is the entry's only source (`Precursor_Gun_DataDownload3`) | High. Code read, not played |
| MIS-02 | Databank entry **Bacterial Infection Report**. It comes from a self-scan at the highest infection stage | After stage 4 (last terminal in the Disease Research Facility, or the Inactive Lava Zone) and **before the cure** | DATA: `PDAScanner` gives `SelfScan4` above 0.8 infection, and that is the entry's only source. WS01 also self-scans at the facility. WS10 warns that the scans change by stage | High. Code read, not played |
| MIS-03 | The earlier self-scan results. Message lines only, no databank entry | Before each next infection stage (STG-159) | DATA `PDAScanner`; WS10 | High, but nothing in the 100% scope depends on them |
| MIS-04 | The **Sunbeam scene** | Be at the landing site when the 40 minutes end. The timer starts only when message 4 is played | DATA, WS01, WS09 | High. No reward is lost |
| MIS-05 | Hearing the Sunbeam's landing messages, **or** the alternative ones | Switching the gun off first changes them. One save can't have both | DATA `StoryGoalCustomEventHandler`; WS09 | High. No reward |

**Safe order:** try the gun terminal once on the first visit. Read the last terminal in the Disease Research Facility, then self-scan on the spot. Both are then done long before the cure.

## Limited, or easy to lose

| ID | What | Rule | Evidence |
|---|---|---|---|
| MIS-10 | Cuddlefish | Only five eggs, and they don't breed. Keep eggs away from the bioreactor, knives and cannons. One released pet is enough for the achievement | WS09; DATA for the five eggs |
| MIS-11 | Databank entries **The Sea Emperor's Eggs** and **Hatching Enzymes** | Scan the eggs and the incubator **before inserting the enzymes**. The enzymes entry comes from scanning the incubator, not the item, which is where WS10's advice differs. The eggs hatch, and nobody states whether they stay scannable | DATA scanner table; WS10 on the timing; gap |
| MIS-12 | Sea Emperor adult | Scan her while in the Aquarium, before inserting the enzymes. WS09 says she dies soon after the hatching. No source says how long she stays scannable | WS09; gap |
| MIS-13 | Sea Emperor juveniles | Scan them when they hatch. DATA has a second spawner that places them outside after they leave, so there should be another chance near the Enforcement Platform | DATA `JuvenileEmperorSpawner`; WS09. Not played |
| MIS-14 | Alien Containment, Reinforced Dive Suit, Repulsion Cannon, Creature Decoy and Water Filtration Suit databank entries | DATA: opening their **data boxes** grants the entries. No scan does: their fragments are never placed. A box that has not loaded yet disappears once its blueprint is known. So open the box before learning the blueprint another way: for Alien Containment, before scanning the one at the Deep Grand Reef base; for the Repulsion Cannon, before using the Aurora laboratory terminal. Boxes are listed in `locations.md` | DATA `BlueprintHandTarget` goals, `DataboxSpawner::Start`; WS10 for Alien Containment |
| MIS-15 | Data boxes for blueprints already known | A box not yet loaded doesn't appear once its blueprint is known. The blueprint isn't lost, only the box and its small titanium payout | DATA `DataboxSpawner::Start`; WS09, WS10 |
| MIS-16 | Laser Cutter databank entry | If the entry is missing, drop the crafted tool and scan it. Its fragments carry no entry | WS10; DATA scanner table |

## Not settled

| ID | Claim | Position |
|---|---|---|
| MIS-20 | The clue messages for Lifepods 4 and 7 can't arrive if their crew logs are taken first | WS10 only, hedged, for an old version. DATA shows time and place triggers with no check on the logs, so it looks wrong for this build. Cheap to avoid: wait for the message before opening those two pods. Lifepod 4's takes up to 6 h of game time, Lifepod 7's comes 30 s after reaching the Prawn Suit Bay |
| MIS-21 | The Vehicle Upgrade Console databank entry can't be obtained | **Settled: true.** DATA attaches the entry only to a fragment that is never placed or spawned, and its data box grants the blueprint without the entry. Excluded from the 100% scope (`databank.md`) |
| MIS-22 | Infected creatures, enzyme Peepers or Warpers can't be scanned after the cure | No source says they disappear. The cure code read here clears only the player's infection. WS09 describes Warpers as passive afterwards, so still present. **Still scan them before the cure** |

## Commonly believed missable, but not

| ID | Belief | Why it isn't |
|---|---|---|
| MIS-30 | Missing the Sunbeam costs an achievement or ends the game | Only a PDA line changes [DATA, WS09] |
| MIS-31 | Tablets can run out | Purple, orange and blue can all be made after a scan: 1 ion cube plus 2 diamonds, 2 nickel or 2 kyanite [DATA] |
| MIS-32 | Ion cubes are limited | Deposits in the containment facility grow back in about 2 minutes [WS09]; the Thermal Plant has one too |
| MIS-33 | The Captain's Quarters must wait for the radio | The code works at once [WS01, WS03, WS05] |
| MIS-34 | The Aurora closes after its reactor is fixed, or fixing it has a deadline | No source or trigger gives a deadline. It can be done any time before launch |
| MIS-35 | Degasi logs, lifepods or wrecks expire | They are placed objects. No removal was found in DATA, and no source reports one |
| MIS-36 | The launch is a point of no return | The credits don't delete the save; it continues from the last save made [WS01, WS09, WS11] |
| MIS-37 | "Some story achievements are missable" (WS05's contents list) | WS05 names none, and no other source supports it |

## Before launch

Achievements that need the world as it is should be done first: time capsule filled, Cuddlefish released, three Degasi bases, Aurora reactor, all three vehicles, habitat, and every alien site [WS11; achievement list in WS09]. Then make a normal save outside the rocket, before going up [WS01].
