# The Inaba Companion

An unofficial Persona 4 Golden companion. Phase 2 is **in progress**: the Social Link directory and local progress tools are available, but most walkthrough, schedule and deadline data remain incomplete. Classroom and exam entries cover the documented baseline. See [DATA_COVERAGE.md](DATA_COVERAGE.md) before relying on the guide. Character portraits are original typographic placeholders.

## Run locally

Requires Node.js 22+. Run `npm install`, then `npm run dev -- --host 0.0.0.0`. On a phone connected to the same network, open the network URL printed by Vite. For a production preview, run `npm run build` and `npm run preview -- --host 0.0.0.0`.

PWA installation and service workers require HTTPS or localhost; a plain HTTP LAN preview will not provide offline installation. GitHub Pages provides HTTPS. Enable Pages with **GitHub Actions** as its source after pushing to an authorized GitHub repository. The included workflow builds and deploys the site; relative paths support project repositories.

Run `npx playwright install chromium` once, then `npm test` for responsive browser tests. `npm run build` checks TypeScript and builds production assets. Local progress is stored in the browser; clearing site data removes it. Export a JSON backup from My Progress before clearing site data. No account or backend is used.
