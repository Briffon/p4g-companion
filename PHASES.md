# Project phases

## Phase 1 — Foundation and UI (complete)
- Responsive React, TypeScript and Vite application shell, local settings, offline support, browser tests, screenshots, and GitHub Pages workflow.

## Phase 2 — Functional Beta (complete)
- Searchable Social Link directory and rank guides, school and exam answers, a local progress editor and portable JSON backups.
- Adaptive planner, checklist and calendar with date-specific observations and conditional suggestions. Recommendations and the full-year baseline are explicitly unverified; a max Social Link run is not proven.
- Known gaps and source conflicts are documented in [DATA_COVERAGE.md](DATA_COVERAGE.md). Comprehensive route validation and scheduler accuracy are deferred to Phase 4 under the revised milestone approved by the user.

## Phase 3 — Production Release (in progress)
- Polish UI and Fold usability; verify image permissions; improve navigation and progress editing.
- Verify PWA/offline behavior, loading performance, import/export across origins, GitHub Pages deployment and public HTTPS access.
- Run the complete regression suite. Phase 3 remains open until its release criteria are met.
- Public HTTPS release: https://briffon.github.io/p4g-companion/ (repository `main` contains the static build and a source archive). Automated tests passed at 344 px and 700 px, with no overflow or browser errors; HTTPS installability checks, offline reload and local-to-HTTPS backup transfer passed.
- Remaining release check: install and exercise the PWA on the actual Galaxy Z Fold 7. No Android device was connected during testing; emulated viewports and browser installability checks do not verify the physical device's installation flow.

## Phase 4 — Advanced Scheduler Accuracy (not started)
- Comprehensive story, weather, exam, quest and character availability rules; verified affinity calculations.
- Constraint-based optimization; Kanji and Fox route verification; max Social Link feasibility analysis and validated recovery routes.
- Do not start Phase 4 without explicit approval.
