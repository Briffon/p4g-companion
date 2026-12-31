# Project phases

## Phase 1 — Foundation and UI (complete)
- Responsive React, TypeScript and Vite application shell, local settings, offline support, browser tests, screenshots, and GitHub Pages workflow.

## Phase 2 — Functional Beta (complete)
- Searchable Social Link directory and rank guides, school and exam answers, a local progress editor and portable JSON backups.
- Adaptive planner, checklist and calendar with date-specific observations and conditional suggestions. Recommendations and the full-year baseline are explicitly unverified; a max Social Link run is not proven.
- Known gaps and source conflicts are documented in [DATA_COVERAGE.md](DATA_COVERAGE.md). Comprehensive route validation and scheduler accuracy are deferred to Phase 4 under the revised milestone approved by the user.

## Phase 3 — Production Release (complete)
- Polish UI and Fold usability; verify image permissions; improve navigation and progress editing.
- Verify PWA/offline behavior, loading performance, import/export across origins, GitHub Pages deployment and public HTTPS access.
- Production build and complete regression suite passed; automated HTTPS PWA installability and offline reload checks passed.
- Public HTTPS release: https://briffon.github.io/p4g-companion/ (repository `main` contains the static build and a source archive). Automated tests passed at 344 px and 700 px, with no overflow or browser errors; HTTPS installability checks, offline reload and local-to-HTTPS backup transfer passed.
- Optional manual verification pending: install and exercise the PWA on the actual Galaxy Z Fold 7. No Android device was connected; automated browser checks do not verify the physical device installation flow.

## Phase 4 — Cross-Device Sync and Adaptive Playthrough Optimization (in progress)
- Paused by the user while Phase 5 is completed; the outstanding work below remains unfinished.
- Comprehensive story, weather, exam, quest and character availability rules; verified affinity calculations.
- Constraint-based optimization; Kanji and Fox route verification; max Social Link feasibility analysis and validated recovery routes.
- Add authenticated, conflict-safe, offline-capable cross-device saves while preserving local data and JSON backups. Provisioning a cloud service requires explicit user authorization.
- Improve the playthrough dashboard and conditional scheduler; test synchronization, conflicts, migration, offline recovery and mobile layouts before completion.
- Current local prototype: Supabase email sign-in and version-checked saves are implemented but have an authorized Free project and schema configured but still require real authentication and cross-device verification. A coordinated local store applies uncontested incoming saves without reload and defers while text drafts are pending; conflicting saves require a choice. Concurrent same-device tabs are not transactionally coordinated.
- The Phase 4 foundation is deployed to https://briffon.github.io/p4g-companion/ from source commit bc2e946. Production RLS, duplicate-create and stale-version checks passed in a rolled-back isolated database transaction. Live browser startup, offline shell and local scheduler recalculation passed; real email sign-in and two-session cloud synchronization remain unverified.
- Keep max-run assessments conditional until complete rules and routes have been verified.

- Phase 4 continuation: the user reports signing in on PC and Fold with the same account. Sign-in alone does not verify transfer of their saved playthrough. Isolated synchronization tests do not read or overwrite the real save. Scheduler estimates now include an optimistic minimum affinity visit for links marked not ready, honor valid locked visits, and expose locations and selectable alternatives. Complete real-device synchronization verification and comprehensive route validation remain outstanding.
- An isolated two-browser UI test covers initial migration, phone-to-PC updates, offline edits, conflict selection and a recovery snapshot against a mocked Supabase service. It does not verify live-account transfer. Production authentication and cross-device synchronization of the user’s existing save need direct confirmation.
- Further Phase 4 work adds conditional rescue reservations, shrine and Marie affinity guidance, job unlock cautions, Fox cat prerequisites, and modeled multi-month replanning checks. Affinity and time-slot calculations remain incomplete; disputed Kanji/Fox events, full-year route validity, reliable max-run feasibility and live-account transfer remain open.
- Further conditional planning uses dated household opportunities and models the possible December story skip. Selected affinity thresholds and arithmetic have sourced support, but hidden totals, other bonuses, the full route and recovery feasibility remain unverified.
- Practical planning: coordinated optimistic, illustrative expected, and conservative what-if scenarios and conditional Kanji/Fox branches use recorded facts. Whole-calendar synthetic software simulations pass under artificial outcomes; full-game max feasibility and real-device cloud transfer remain unverified.
- Usability continuation: year-free in-game date entry and display, Arcana-ordered progress editing, explicit local/cloud save feedback, a default conditional daily itinerary, and optional guide spoiler protection. Existing game dates are normalized to the game calendar without changing other progress. Scheduler and route accuracy remain conditional and Phase 4 remains in progress.

## Phase 5 — Complete UI/UX Overhaul (complete)
- Redesigned dashboard, character portraits and profiles, visual Social Link progress, stat radar, personalized planner and conditional assessment, quick editing, and responsive Fold layouts.
- Phase 4's scheduler and synchronization limitations remain open. A max run is not proven, and live cross-device transfer still needs verification.
- Source commit 6e48698 was deployed to GitHub Pages from static release commit 49fcddf. The production build, data and planner audits, and 291 regression tests passed. Browser layouts were reviewed at 344, 700 and 1440 px; an isolated live HTTPS check verified the dashboard, saved state, portraits and offline reload at 344 px. Physical Fold 7 installation and the Phase 4 live-account sync remain unverified.
