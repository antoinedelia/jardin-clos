# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Showcase website for the *Jardin Clos* guest house (https://jardinclos.fr): a static React SPA in `web/`, hosted on AWS (S3 + CloudFront) through the Terraform in `terraform/`. There is no backend.

## Commands

Run from `web/` (CI uses Node 24):

```shell
npm ci
npm start         # Vite dev server on port 3000, opens a browser
npm run build     # outputs to web/dist
npm run preview   # serves the production build
```

There is no test or lint setup.

Terraform, from `terraform/` (CI fails on unformatted files):

```shell
terraform fmt -check
terraform init -backend-config="bucket=..." -backend-config="key=..."   # S3 backend is only partially configured in main.tf
terraform plan    # needs TF_VAR_domain_name and TF_VAR_bucket_name
```

## Deployment

- `.github/workflows/ci.yml` runs on every pull request: web build, Terraform format and validation, and a `terraform plan` when `terraform/` changed (skipped for Dependabot and forks, which can't access the AWS secrets).
- `.github/workflows/deploy.yml` runs on pushes to `main`, or manually from the Actions tab. **Merging a change to `terraform/` applies it automatically**, before the web deploy, so review the plan on the pull request.
- What to deploy is decided by comparing `web/` and `terraform/` with the last successful push deploy, so changes from a failed deploy are included in the next one.
- `main` is protected by a GitHub ruleset with no bypass: every change goes through a pull request, direct and force pushes are rejected.
- Files in `assets/` are cached for a year because Vite puts a content hash in their names; everything else is `no-cache`. Anything in the bucket that is not in `web/dist` is deleted.
- The Terraform version is pinned in both workflows; keep them in sync.

`.github/workflows/preview.yml` publishes pull requests that touch `web/**` to GitHub Pages at `https://antoinedelia.github.io/jardin-clos/pr-preview/pr-<number>/`, and comments the link on the PR. Forks are skipped. `preview-cleanup.yml` removes the preview when the PR closes; it uses `pull_request_target`, so it must never check out or run code from the PR.

- Previews are served from a subfolder: the workflow passes `--base` to Vite, and the router reads it through `import.meta.env.BASE_URL`. Don't hardcode root-absolute URLs (`/something`) in JSX outside of router links.
- Previews live on the `gh-pages` branch. Its root `404.html` makes deep links work and exists only on that branch, so don't delete or force-push over it.

## Architecture

**Pages and routing.** Routes are declared in `web/src/index.jsx`, as children of a layout route: `MainLayout` renders the header, the page (`<Outlet />`), the "contact us to book" band (hidden on `/contact`) and the footer, and handles scrolling to the top or to a `#hash`. Each page is a component in its own `src/<Name>/` folder. Adding a page means adding the route and an entry in `LINKS` in `Header.jsx`, which feeds both the desktop and mobile menus.

**Client-side routing in production** relies on CloudFront: `terraform/cloudfront.tf` rewrites 404s from the S3 website endpoint to `/index.html` with a 200.

**Translations.** All French and English text lives inline in `web/src/i18n.js`; keep both languages in sync. French is the default, and the language choice is not persisted across reloads.
- `\n\n` in a string only renders as paragraphs if the element has the `allow-breaklines` class.
- Strings used with `<Trans>` (see `Prices.jsx`) contain indexed tags such as `<1>…</1>`, which refer to the position of the child node in the JSX. Changing the JSX structure means updating the indexes in both languages.
- Gallery image titles are hardcoded in French rather than translated.

**Rooms.** `src/rooms.js` holds the prices, sizes, key facts and photos used by Home, Rooms and Prices. A room's `id` is also its anchor: `/rooms#room-blue` and `/rooms#room-time`. Phone, email and address are in `src/contactDetails.js`.

**Gallery.** `Gallery` takes `images` as `[{ img, title }]`. Its grid shows one large photo, two beside it and the rest in one row, so it needs 6 or 7 images (the size of that last row must divide 12). `PhotoSection` combines a title, a gallery and a text; House and Rooms are built from it.

**Styling.** MUI components plus one plain CSS file per component. Colours are defined once in `src/theme.js` and used in CSS as `var(--mui-palette-*)`; fonts, spacing variables and shared classes (`container`, `section`, `page-title`, `prose`, `allow-breaklines`) are in `src/index.css`.
- The CSS is global, not scoped.
- MUI's styles are in a CSS layer, so any rule in the CSS files overrides them. Rules on bare elements (`a`, `h1`…) belong in `@layer base`, otherwise they would also restyle MUI components.

**AWS regions.** Everything is in `eu-west-1` except the ACM certificate, which uses the `aws.us_east_1` provider alias because CloudFront requires it.
