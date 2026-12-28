# Contributing to fQuery

Use Node.js 24.15 or later in the 24.x line, or Node.js 26 or later. From the repository root, install the dependencies and run the checks.

```sh
npm ci
npx playwright install --with-deps
npm run lint
npm test
```

## Testing changes

`npm test` builds the bundles and runs the Playwright suite in Chromium, Firefox and WebKit.

The following commands use the existing bundles. Rebuild with `npm run build` after changing the source.

- `npm run test:browser` runs the browser tests.
- `npm run test:headed` opens the browsers during the tests.
- `npm run test:ui` opens the Playwright UI.
- `npm run test:coverage` writes Chromium coverage reports to `coverage/`.

The test server uses port `3004` by default. Set `PORT` to use another port.
