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

`web/dist` is not gitignored (the ignore files still list CRA's `/build`), so don't commit it after a build.

There is no working test or lint setup. `Home.test.js`, `setupTests.js`, the `eslintConfig` block and most of `web/README.md` are leftovers from Create React App; the project has since moved to Vite, and neither a test runner nor ESLint is installed.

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

`.github/workflows/preview.yml` publishes pull requests that touch `web/**` to GitHub Pages at `https://antoinedelia.github.io/jardin-clos/pr-preview/pr-<number>/`, comments the link on the PR and removes the preview when it closes. Forks are skipped.

- Previews are served from a subfolder: the workflow passes `--base` to Vite, and the router reads it through `import.meta.env.BASE_URL`. Don't hardcode root-absolute URLs (`/something`) in JSX outside of router links.
- Previews live on the `gh-pages` branch. Its root `404.html` makes deep links work and exists only on that branch, so don't delete or force-push over it.

## Architecture

**Pages and routing.** Routes are declared in `web/src/index.jsx`. Each page is a component in its own `src/<Name>/` folder and wraps its own content in `MainLayout` (header, footer, background); there is no shared layout route. Adding a page means adding the route and a link in `Header.jsx`, which has two separate link lists (desktop and mobile menu).

**Client-side routing in production** relies on CloudFront: `terraform/cloudfront.tf` rewrites 404s from the S3 website endpoint to `/index.html` with a 200.

**Translations.** All French and English text lives inline in `web/src/i18n.js`; keep both languages in sync. French is the default, and the language choice is not persisted across reloads.
- `\n\n` in a string only renders as paragraphs if the element has the `allow-breaklines` class.
- Strings used with `<Trans>` (see `Prices.jsx`) contain indexed tags such as `<1>…</1>`, which refer to the position of the child node in the JSX. Changing the JSX structure means updating the indexes in both languages.
- Gallery image titles and the error page are hardcoded rather than translated.

**Gallery.** `Gallery` takes `images` as `[{ img, title }]` and is used by Home, House and Rooms. Clicking an image finds its lightbox slide by `title`, so titles must be unique within a gallery.

**Room anchors.** `Prices.jsx` links to `/rooms#room-blue` and `/rooms#room-time`, which are element ids in `Rooms.jsx`.

**Styling.** MUI components plus one plain CSS file per component. The CSS is global, not scoped: shared utility classes such as `left`, `allow-breaklines` and `w100` (`Home.css`) or `center` (`Rooms.css`) are used by other components.

**AWS regions.** Everything is in `eu-west-1` except the ACM certificate, which uses the `aws.us_east_1` provider alias because CloudFront requires it.
