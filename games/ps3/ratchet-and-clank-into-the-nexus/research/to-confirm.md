# To confirm: Ratchet & Clank: Into the Nexus (PS3)

Stage 5 final pass, 2026-12-27. Every open item was retried with new approaches: the decrypted 01.01 executable, the level Lua, and the region placement data (`gp_prius.dat` joined to `instances.lua`, with class ids, positions and pod membership decoded). Working notes are in `source-notes/final-pass.md`, and the executable notes are in `source-notes/data/eboot/0101/an/final-pass-agent.md`. What's left can only be seen on the device or on screen. No source is blocked and no relay request is open.

## Open

| Step | Open question | Tried | Untried |
|---|---|---|---|
| `00-setup-set-per-game-config` | Frame rate on the owner's PC at 150% resolution with the patch; whether the memory leak seen at 250% appears | RPCS3 compatibility database, wiki, forum and issue pastes (P-DEV-01..04). The game files can't measure emulator performance | device |
| `00-setup-turn-unlock-fps-patch` | Whether the patch reaches 60 fps in this game | Patch notes, RPCS3 issue search, P-DEV-04 | device |
| `00-setup-install-sunshine-pc-pick` | Sunshine menu labels on the installed release; booting RPCS3 straight into the game from a Sunshine command | Sunshine docs, RPCS3 command-line docs | device |
| `00-setup-install-moonlight-deck-pair` | Whether L4's long press reaches RPCS3 as Ctrl+R through the stream | Moonlight source (combos), Steam Input docs | device |
| `00-setup-app-switching` | Whether the stream survives the plugin pausing Moonlight; reconnecting after the Deck sleeps; the title screen with a save present | R4 test with Disgaea 5 Complete; delivery research; RPCS3 issue tracker | device |
| `00-setup-check-game-timers-run` | Whether timers and physics run at real speed with the frame-rate patch | Patch notes; engine reasoning from A Crack in Time and FFA. The executable's frame timing wasn't traced: only a running game shows the effect | device |
| `06-silox-sewers-and-neftin-finish-windows-before-neftin` | Whether a broken window stays broken after a reload (checkpoint, quit and continue, later return) | Settled now: all 41 windows load in every Silox region and the pause menu shows the count; closed areas don't matter. The windows' per-object save flag sits in `gameplay.dat`, which couldn't be decoded. The executable only shows that the flag decides it (`0x31df50`, `0x4d87dc`). Sources don't say | play (the step tells the player to check the menu count after any reload) |

## Resolved in the final pass (2026-12-27)

| Step | Question | Answer | Source |
|---|---|---|---|
| `02-yerek-ruins-and-outpost-destroy-dropship-outpost-turret` | Do dropships return on a later Yerek visit? | No: every Yerek dropship script is gated on first-visit flags (`finished_seg_3`, `vh_minor_segment`). Silox has more on its first visit | final-pass item 1 |
| `02-yerek-ruins-and-outpost-collect-raritanium-crystals-way` | The 11th Yerek crystal | There isn't one. Yerek has 12 crystal objects in 10 spots, and the pipe holds three. The steps cover all 10 spots | item 2 |
| `03-yerek-caverns-and-orphanage-scare-serathoid-creepy-crawler` | Creepy Crawler = serathoid? | Yes: class 3067 on every `creepy_crawler` instance; nests and dialogue match | item 3 |
| `03-yerek-caverns-and-orphanage-scare-nether-types-escape` | Which escape Nethers count | Only the boomerang Netherbeasts (Shadow Shooter, class 2995, 7 in the escape). Nether Wraith (the Netherbrute) isn't on Yerek: it's on Silox and Igliak. Counts fixed (6, 7, 9 of 12) | item 4 |
| `03-...-kill-25-enemies-grav` → `11-thram-vault-and-yerek-ramp-kill-25-enemies-grav-stream` | Serathoids on the outpost road right after the escape? | No: the nests and the Grenadier appear only on a return visit after the orphanage. The step moved to part 11's Yerek return | item 5 |
| `05-silox-relay-and-pumps-hover-low-over-water` | Which water counts for Death Defying | Any water volume within 5 m below while the Jetpack is on (10 s continuous). Every Silox region has them | item 6 |
| `06-silox-sewers-and-neftin-finish-windows-before-neftin` (part) | Do closed-off windows stop counting? | No: all 41 are loaded everywhere on Silox. Pause-menu progress shows x/41 | item 7 |
| `07-kragg-silver-cup-win-skies-put-through` | To the Skies prize, 5,000 or 8,000 | 5,000 in the story: the code multiplies the data value by the reward size, which is 1 outside Challenge Mode | item 8 |
| `08-thram-hoverboots-and-hideout-ride-hoverboot-ramps-battery` | Open vault key before the fuel station | Shown from the start and never hidden by script; sits at swamp level among the first area's fossils and gargathons | item 9 |
| `10-thram-fuel-station-and-islands-collect-raritanium-crystals-thram` | Thram crystal positions | All 7 placed by landmark from placement data | item 10 |
| `11-thram-vault-and-yerek-ramp-use-hoverboot-ramp-thram` | Ramping up progress | Each ramp counts once and is saved; the pause-menu skill list tracks it | item 11 |
| `11-thram-vault-and-yerek-ramp-fly-yerek-take-orphanage` | Yerek landing and path | The ship lands at the City Center by the vendor; the swingshot route stays raised; the 01.01 bolt is never hidden | item 12 |
| `12-igliak-museum-break-glass-bulbs-museum`, `13-igliak-city-and-ryno-break-glass-bulb-trees` | One set or two, and finishing later | One set of 55: 10 round the museum entrance and gift shop (no bulbs in the inner rooms), 45 in the city. Nothing hides them later. Phase 12's "this pass only" was wrong and is fixed | item 13 |
| `13-igliak-city-and-ryno-ride-freeway-without-car` | Freeway rerun | The count starts on the ramp approach or a load at the post-Netherbrute checkpoint, and is judged at the far end. After a hit, quit and continue to retry; a later run needs a reload | item 14 |
| `15-post-credits-clean-up-beat-mr-eye-only` | Eye for an Eye after a mid-fight death | Kept: the fail mark is set only when Mr. Eye takes damage from another source; your own death doesn't touch it | item 15 |
| `16-cm-nebulox-and-yerek-start-challenge-mode-title` | New save or overwrite | Overwrites: the CM start resets the one save object; there are no slots | item 16 |
| `17-cm-kragg-and-silox-check-whether-bronze-silver` | Do cups reset in CM? | Yes: all Lua save data and the 75 challenge records are wiped | item 17 |
| `18-cm-thram-check-whether-thram-chain` | Does the Thram chain reset? | Yes: horns, keys, satellites, parrot and vault flags are wiped, as are the engine key and horn tallies | item 17 |
| `18-cm-thram-win-gold-cup-again` | Does the Gold Cup reset? | Yes, as above | item 17 |
| `20-cm-igliak-open-deck-halls-catch` | 'Tis the Season counted on forming or breaking | The game counts objects on the field at the same moment, every frame. Freezing 10 together and breaking them together meets either reading | item 18 |
| Handbook 11 | Ranged Nether identity; Nightmare tally in CM | Shadow Shooter = boomerang Netherbeast; the tally survives the CM reset | items 4, 17 |
| `data/enemies.json` | Creepy Crawler, Shadow Shooter, Nether Wraith, Sinister Sapper matches and places | Serathoid; boomerang Netherbeast; Netherbrute (Silox, Igliak museum); bursting blekko (Thram) | items 3, 4 |
