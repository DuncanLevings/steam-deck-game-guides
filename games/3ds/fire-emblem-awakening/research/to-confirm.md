# To confirm

| ID | Question | Tried | Left to try |
|---|---|---|---|
| C-01 | Does the game hold full speed on the Deck? | Compatibility list, web search | Owner test in Setup |
| C-02 | Does Lunatic+ work in the mod? | Program code: any Lunatic clear unlocks it, Classic or Casual, and nothing there depends on data the mod changed. The mod's enemies carry the random-skill marks | Owner test after run 1. No other avenue |
| C-04 | What does the mod's rebuilt support log show? | File comparison, first page of S012 | Owner test |
| C-06 | Is the support log shared between files? | Wiki, Gamer Guides, Let's Play: not stated | Nintendo's manual, other guides |
| C-08 | Can a Chapter 18 chest still be opened on the turn it sinks? | Script gives the turn only | Avoided: the route opens each chest a turn earlier |
| C-10 | In the mod, can Paralogue 14's later villages still be visited? | Script comparison: the opening event is gone. First page of S012: the author deleted most reinforcement events, so this may be a side effect | Owner test |
| C-13 | Paralogue 9: does the map still end if Ruger flees? | Script and wiki read, not explicit | Avoided: kill Ruger |
| C-15 | Mod, Paralogue 2: when does Anna leave? | Script comparison | Owner test |
| C-16 | Do Lost Bloodlines 3 and Rogues & Redeemers 1 to 3 load with the mod in Azahar? | Program code: the three renamed weapons are looked up without a check, then address 0x18 is read. A console would probably crash. The other 21 maps miss nothing. The DLC cannot carry the records | Owner test, saved first. A small repair of the mod files (restore three labels) is possible but neither made nor tested |
| C-17 | Do the DLC maps run in Azahar on the Deck? | The file passes the format checks Azahar needs. No Awakening-specific report found | Owner test in Setup, after Chapter 4 |
| C-24 | Mod, Paralogue 22: how are the 15 copies chosen when fewer than 15 units are deployed, and do they copy stats? | Script calls one built-in function. Wiki: copies have the units' skills and silver weapons. Gamer Guides: you face your own party | Owner test. The guide fills all 15 places |

## Resolved

- **Mod, can Olivia pass on Galeforce?** Yes. The skill table marks only Special Dance and the enemy-only skills as special; Galeforce's record is unmarked and identical in both versions (skill records compared, 2026-12-25).
- **C-20, placement in the last secret battles of Apotheosis:** Gamer Guides' secret-route page (captured 2026-12-25): the fifth battle resets the map with your units near the south, ten turns; the sixth has the Berserkers to your north and the Snipers to your south, seven turns. Whether rewards repeat stays unknown and doesn't matter: each is needed once.
- **Read from the program code, 2026-12-25** (`source-notes/code-findings.md`, static reading; the mod changes no code):
  - **C-03:** Reeking Box is x9.6 on Hard and Lunatic: 4,800, in the mod 480.
  - **C-05:** hiring from the Avatar Logbook gives no renown (likely). Not used by the route.
  - **C-07:** blocking a spawn tile is set per spawn group; the list is in handbook topic 05.
  - **C-09:** a paralogue needs the SpotPass mark only if its type is 2. The mod's type 1 opens 18 to 23 once Chapter 25 is cleared.
  - **C-11:** each group is called once: eight enemies on Lunatic turn 4. In the mod that wave is turn 9.
  - **C-12:** the Endgame gives no renown (likely).
  - **C-14:** only kills after recruiting count.
  - **C-18:** DLC enemies carry no random skills, except five in Roster Rescue and most in The Future Past 3.
  - **C-19:** DLC enemies give full EXP; the 1 EXP cap is a mark on card-team units.
  - **C-21:** support growth has no DLC check (likely yes). The plan doesn't rely on it.
  - **C-22:** in the mod the Dread Scroll gives men Dance Fighter.
  - **C-23:** a soft reset to a world-map save redraws the skills. A mid-map bookmark was not settled and the route doesn't use it for that.
