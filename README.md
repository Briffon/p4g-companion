# The Inaba Companion

An unofficial Persona 4 Golden companion. Phases 2 and 3 are complete, Phase 4 is paused and unfinished, and Phase 5 redesigns the experience around the player's journey. The adaptive planner is conditional and its max Social Link route is not verified; some schedule and deadline data remain incomplete. Classroom and exam entries cover the documented baseline. See [DATA_COVERAGE.md](DATA_COVERAGE.md) before relying on the guide. Character portraits were supplied by the player with permission to publish.

Public release: [The Inaba Companion](https://briffon.github.io/p4g-companion/).

## Run locally

Requires Node.js 22+. Run `npm install`, then `npm run dev -- --host 0.0.0.0`. On a phone connected to the same network, open the network URL printed by Vite. For a production preview, run `npm run build` and `npm run preview -- --host 0.0.0.0`.

PWA installation and service workers require HTTPS or localhost; a plain HTTP LAN preview will not provide offline installation. GitHub Pages provides HTTPS. Enable Pages with **GitHub Actions** as its source after pushing to an authorized GitHub repository. The included workflow builds and deploys the site; relative paths support project repositories.

The first release at `Briffon/p4g-companion` uses Pages' branch publishing: its `main` branch contains the built site, with a `source-code.zip` archive; `SOURCE.txt` records the local source commit used for that build. The local `master` branch has separate history and is not the deployed branch. Future source-based deployment requires authenticated Git access, pushing the source to a separate branch, and selecting GitHub Actions as the Pages source; do not force-push over the published branch.

Run `npx playwright install chromium` once, then `npm test` for responsive browser tests. `npm run build` checks TypeScript and builds production assets. Local progress is stored in the browser; clearing site data removes it. Export a JSON backup from My Progress before clearing site data. Cloud synchronization is optional and under verification; see [CLOUD_SYNC.md](CLOUD_SYNC.md).

## Move progress to a deployed site

On the local preview, open **My Progress** and choose **Export JSON**. Transfer that file to your phone if needed. On the HTTPS deployment, open **My Progress** and choose **Import JSON**, then select the file. Browser storage is separate for each origin, so importing is required. The backup includes saved progress and the planner checklist and preferences.
