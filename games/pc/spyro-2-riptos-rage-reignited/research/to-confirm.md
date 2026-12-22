# To confirm — Spyro 2: Ripto's Rage! (Reignited)

Facts research couldn't settle. Each becomes a `verify` on its step if it is still open when the step is written.

## Open

### Speedway time skill points
- **Question**: do "Under 1:10" and "Under 1:15" count in the normal run, or only in the second run type offered later?
- **Tried**: game data (the record times sit on the second run; script logic not read), S101, S104, S107, S108, S109.
- **Safe method**: finish all targets once, then beat the time in the run that counts up.

### Superflame on other saves
- **Question**: does permanent superflame carry to other saves in this version?
- **Tried**: S103 (yes, in comments), S105. Changes no step.

### Dragon Shores completion display
- **Question**: what the save shows at full completion.
- **Tried**: all sources. Changes no step.

### Strong chest near Fisher, Breeze Harbor
- **Question**: how does it open? It stands far from every cannon.
- **Tried**: S101, S102, S104; positions in the game data.

### Deck settings and guide switching
- **Question**: do the display settings and the R4 switch work with this game on the owner's Deck?
- **Tried**: the reports listed in device-compat.md. Only a test on the Deck settles it.

## Resolved

- **Bug Control and landing**: S103's comments disagree with its text. The guide says don't land and keep renewing, which satisfies both. 2026-12-22.
- **Trolley route, Breeze Harbor**: decoded track, gears, forks and signs (D001) give a route to all 50 gears. Its counts of 17 and 32 match S104's. Not ridden. 2026-12-22.
