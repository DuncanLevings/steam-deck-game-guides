# Phase notes: 36-cm-treehouse

Stage 4, 2026-12-24, from the pack's source library only.

## Evidence used
- Access: S004 C294-297; S005 L1031-1036. Chalice and wall: S005 L1029-1046; Q01 L22; code use S005 L1056-1071, Q01 L30-34.
- Concept art bug: R-A01 L2583 (owner: bug, avoid). "View Concept Art" prompt and "SKILL POINTS" menu: text bank records 502, 466.
- Proto XP per level: data.md §4.

## Decisions
- Proto V.4 step moved into its own area (Case Files replays) since it's played after leaving. Fallback for a missing keycard links the three keycard steps.

## Gaps
- Where the concept art prompts sit isn't sourced; the step says to avoid any such prompt until the check.
- Confirm pass (D01 code, `confirm-code.md` §5): no skill point var writes in the Treehouse module (L31); the skill list reads only the earned bits plus an unwritten debug byte. The RA report is probably RA-side. Order kept as a precaution; wording changed from "bug" to precaution; resolved in to-confirm.md.
