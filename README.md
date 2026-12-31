# Andrew Jerry

Static Astro site for [andrewjerry.github.io](https://andrewjerry.github.io/). The page ships the complete portfolio as HTML. JavaScript adds search and track filters. The four demos live on their own GitHub Pages paths.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Edit [src/tools.ts](src/tools.ts) to update the index, featured layers, and demo links. Counts are a snapshot of passing tests and direct runtime dependencies, excluding peer dependencies. The package totals reflect OIDC releases.

## Verification

```sh
npm run build
npx playwright install --only-shell chromium
npm test
```

The build type-checks the project and writes the static site to `dist/`. Playwright starts a local preview of that directory and saves screenshots under `test-results/`. Run `npm run preview` for a manual review.

## Deployment

The Pages workflow checks pull requests and publishes successful builds from `main`. The repository’s Pages source must be GitHub Actions. Only the deployment job has Pages write and OIDC permissions.

The site uses Archivo and IBM Plex Mono from Fontsource. Their licenses ship in `public/fonts/`.
