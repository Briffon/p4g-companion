# Project phases

## Phase 1 — Foundation and UI (complete)
- Responsive React, TypeScript and Vite application shell, local settings and offline support.
- Browser tests, screenshots, and GitHub Pages workflow.

## Phase 2 — Game data and functionality (in progress)
- 23 Arcana and 25 profile cards, with searchable and filterable directory and conditional availability notes.
- Local tracking of date, ranks, stats, favorites, general and profile notes, and JSON import/export.
- Rank navigation and spoiler gate; 220 rank summaries across all 22 manually advanced profile cards and milestones for three automatic links; external walkthrough links; date filtering and a cross-checked classroom and exam answer baseline plus optional August homework.
- Structural data validation, conditional date reminders and an explicit coverage report; profile schedules and reminders remain incomplete.
- Outstanding: a complete accuracy audit of rank recommendations, affinity, route requirements, schedules, deadlines, and appropriately licensed portraits. See [DATA_COVERAGE.md](DATA_COVERAGE.md).
- Expanded Phase 2 completion criteria: deliver an interactive fresh-New-Game max Social Link planner from April 11 through the end of Golden, using a coherent, cross-checked daily schedule. Include classroom answers, timed activities, rank and stat requirements, matching Personas and fusion options, dungeon and boss preparation, items and source links.
- Required: an offline deterministic, state-aware scheduling and constraint engine, separate from the UI. Actual player state must drive future recommendations, with editable dates and time slots, ranks and readiness, stats, level, Personas, dungeons, quests, jobs, clubs, relationships, activities, money and items. It must consider sourced constraints and deadlines, explain alternatives and changes, preserve completed work, support locks and undo, and assess max-run feasibility without guarantees when evidence is incomplete.
- Validate adaptive scheduling with behind-schedule, dungeon timing, missed activity, stat, Persona, availability, deadline, mid-game save, manual edit and regeneration scenarios. This is a Phase 2 completion requirement, not Phase 3.
- Planner currently includes a provisional full-year outline; it is not a verified route, and many daily actions are missing.
- The experimental adaptive draft can cover the remaining playthrough with a month view. It uses a broader conditional activity catalog, selected stat gates, saved ranks and readiness, weather, active rescue deadlines, baseline hints, locks and exclusions. Its checklist entries synchronize with calendar marks; completed adaptive slots are preserved. The shared progress editor records game facts and exports planner backups.
- The planner now recognizes selected time-consuming checklist activities and offers an explicit reservation override for uncertain tasks. Structured rules cover selected character dates, weather, rescue conflicts and unlock prerequisites. It presents conditional weekday counts and hypothetical rank target dates, with story-driven and special-schedule links left unknown.
- Date-specific player availability observations now recalculate the draft and survive JSON backup. Known conflicts remain visible; observations do not prove rank readiness. Completed activities with an unclassified period can be explicitly assigned to a day or evening slot. Recorded rescue deadlines and late-status discrepancies are shown without claiming recovery.
- This remains a heuristic draft, not a complete constraint solver: full weather and story restrictions, all quest dependencies, reliable remaining opportunities and max-run feasibility are not established. The fresh-run route and the previously identified conflicts remain unverified. Non-rank tasks whose time cost is not known require a player-set slot reservation.
- The Fox cat-request instructions now identify the October 13 fish handover and later follow-up, though sources disagree on whether an additional visit is required. Kanji’s January 14 condition and January 24 baseline remain disputed; January 25 is a conditional alternative that replaces another outing. These issues prevent a verified max-run claim.
- Planner must provide individual and whole-day checklists, skipped/rescheduled tasks, persistent notes, current-date resume, next unfinished activity, automatic verified progress updates, a monthly calendar and completion counts, and clear warnings for incomplete or unverified schedule data.
- Recovery must compare actual ranks, stats and owned Personas with verified expectations, identify deviations and supported catch-up opportunities without promising recovery. Optimize Fold layouts, direct character links, and offline use.
- Validate every playable month, schedule constraints and conflicts, checklist persistence, calendar navigation, progress calculations, recovery warnings, all existing regressions, production build and mobile preview. Document sources and unresolved entries. The planner and existing Phase 2 requirements must all pass before marking the active Phase 2 goal complete.
- Do not begin Phase 3 without explicit approval.

## Phase 3 — Planning and progression (not started)
- No Phase 3 work without explicit approval.

