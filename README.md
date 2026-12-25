# The Inaba Companion

Unofficial Persona 4 Golden companion. Phase 1 contains presentation placeholders, not verified walkthroughs or answers. Portraits are original typographic placeholders.

## Run locally

Requires Node.js 22+. Run `npm install`, then `npm run dev -- --host 0.0.0.0`. On a phone connected to the same network, open the network URL printed by Vite. For a production preview, run `npm run build` and `npm run preview -- --host 0.0.0.0`.

PWA installation and service workers require HTTPS or localhost; a plain HTTP LAN preview will not provide offline installation. GitHub Pages provides HTTPS. Enable Pages with **GitHub Actions** as its source after pushing to an authorized GitHub repository. The included workflow builds and deploys the site; relative paths support project repositories.

Run `npx playwright install chromium` once, then `npm test` for responsive browser tests. `npm run build` checks TypeScript and builds production assets. Local progress is stored in the browser; clearing site data removes it. No account or backend is used.
