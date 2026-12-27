# Analytical Data Solutions website

The public site and administration tools use Next.js and TypeScript. Use an isolated checkout with no environment files, service credentials or real data. These commands assume Bash and Node 24.

```sh
npm ci --ignore-scripts
npm run lint
npx --no-install tsc --noEmit
npm audit
export ADS_FIXTURES=1 NEXT_TELEMETRY_DISABLED=1
npm run build
node tests/regression.mjs
npm start -- -H 127.0.0.1 -p 3410
```

Open http://127.0.0.1:3410. In fixture mode the server bypasses Redis and Blob and writes to the ignored data/fixtures directory. Use synthetic inputs only. The regression runner starts local servers on ports 3411 and 3412 and seeds a test opening and a test article. The preview starts with administration locked. Administration requires both ADMIN_USER and ADMIN_PASS on the server. Admin writes require a matching Origin. HTTP Basic credentials can persist in a browser session. Use a separate temporary browser profile for administration.

For browser checks, install Python Playwright and npm axe-core in a separate QA environment. Set CHROME_PATH to a Chromium executable and AXE_PATH to the absolute path of axe.min.js. Run `python tests/browser.py` in another terminal. The script uses loopback only and saves screenshots to ../evidence.

For a local rollback, stop the server and use a separate clean checkout of the previous revision with its matching lockfile. Preserve existing data and backups. Never point a local test server at production storage.

The browser runner defaults to Chromium. Set ENGINE=webkit or ENGINE=firefox for a Playwright-installed alternative. It writes each engine's captures into its own subdirectory. Chromium additionally checks the desktop and mobile pages with axe-core. Inspect reported overflow, JavaScript errors and axe findings alongside screenshots.

After regression seeding, run `python tests/admin.py` to open the retained CMS with one-time local credentials, inspect the job editor and blog, and verify an authenticated fixture download on port 3455.

## Overview rendering

The home, careers index, about and services pages use the Next.js Pages Router with `unstable_runtimeJS: false` in production. Home and careers read CMS data at request time. The native details menu and ordinary links stay usable without hydration. The only script on these pages adds Escape handling. Check this behavior on Next upgrades as the runtime flag is experimental. Job applications, contact forms, blog, CMS and API handlers remain on the App Router.

With the built fixture server running, set CHROME_PATH to a Chromium installation and LIGHTHOUSE to a Lighthouse 13.9.1 executable. Run `bash tests/performance.sh` for three sequential mobile measurements per route. Reports go to a new temporary directory. Repeat on an isolated hosted preview before release.
