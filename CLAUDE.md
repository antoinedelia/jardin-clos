# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Showcase website for the *Jardin Clos* guest house (https://jardinclos.fr): a pre-rendered React site in `web/`, hosted on AWS (S3 + CloudFront) through the Terraform in `terraform/`. There is no backend.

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

`.github/workflows/preview.yml` publishes pull requests that touch `web/**` to GitHub Pages at `https://antoinedelia.github.io/jardin-clos/pr-preview/pr-<number>/`, and comments the link on the PR. Forks are skipped. `preview-cleanup.yml` removes the previews of closed PRs after each push to `main`, once a day, and on demand from the Actions tab.

- Previews are served from a subfolder: the workflow sets `BASE_PATH`, which `web/basePath.js` gives to Vite and the router. Don't hardcode root-absolute URLs (`/something`) in JSX outside of router links.
- Previews live on the `gh-pages` branch. Its root `404.html` makes deep links work and exists only on that branch, so don't delete or force-push over it.

## Architecture

**Pages and routing.** The site uses React Router's framework mode without a server (`ssr: false`): `npm run build` renders every page to its own HTML file. `web/src/pages.js` lists the pages and their address in each language; the routes, menus, language links, canonical URLs and sitemap come from it. `root.jsx` is the HTML document and `MainLayout` renders the header, the page, the "contact us to book" band (hidden on the contact page) and the footer. Adding a page means adding it to `pages.js`, its name to `LINKS` in `Header.jsx`, and its `meta_<name>_title` and `meta_<name>_description` in both languages.
- Addresses end with a slash, because each page is a folder with an `index.html`. Link to pages with `linkTo('rooms')` from `usePageLinks`, which keeps the current language.
- Components also run at build time: don't use `window` or `document` outside of effects and event handlers.
- `scripts/finishBuild.js` runs after the build. It moves the site to the root of `dist/`, and writes the sitemap and `404.html`.
- Head tags and structured data are in `src/pageMeta.js`. Previews are `noindex`.

**Redirects and 404s in production** are in `terraform/`: `redirects.js` is a CloudFront Function that sends `www`, old addresses and missing trailing slashes to the official address with a 301, and `cloudfront.tf` answers unknown URLs with `/404.html` and a 404. When a page's address changes, add the old one to `redirects.js`. Previews don't have these redirects.

**Translations.** All French and English text lives inline in `web/src/i18n.js`; keep both languages in sync. The language comes from the address: French at `/`, English under `/en/`.
- `\n\n` in a string only renders as paragraphs if the element has the `allow-breaklines` class.
- Strings used with `<Trans>` (see `Prices.jsx`) contain indexed tags such as `<1>…</1>`, which refer to the position of the child node in the JSX. Changing the JSX structure means updating the indexes in both languages.
- Photo descriptions are the `photo_*` keys, used as `alt` text and as captions in the lightbox.

**Closure.** `src/closure.js` holds the dates when the house is closed, used by the notice under the header, the booking band and the structured data. Its texts are the `closure_*` keys.

**Rooms.** `src/rooms.js` holds the prices, sizes, key facts and photos used by Home, Rooms, Room and Prices. A room's `id` is also the name of its page in `pages.js`, and both rooms share the `Room` component. `/chambres/` only shows cards (`RoomCards`), so that the texts aren't on two pages. Phone, email and address are in `src/contactDetails.js`.

**Photos.** Import them with `?photo` (`import photo from './photo.jpg?photo'`) and show them with `<Photo img={photo} sizes="...">`. The build then makes WebP files in several widths, as set in `vite.config.js`.

**Gallery.** `Gallery` takes `images` as `[{ img, title }]`, where `title` is a translation key. Its grid shows one large photo, two beside it and the rest in one row, so it needs 6 or 7 images (the size of that last row must divide 12). `PhotoSection` combines a title, a gallery and a text; House and Room are built from it.

**Styling.** MUI components plus one plain CSS file per component. Colours are defined once in `src/theme.js` and used in CSS as `var(--mui-palette-*)`; fonts, spacing variables and shared classes (`container`, `section`, `page-title`, `prose`, `allow-breaklines`) are in `src/index.css`.
- The CSS is global, not scoped.
- MUI's styles are in a CSS layer (see `src/emotionCache.js`), so any rule in the CSS files overrides them. Rules on bare elements (`a`, `h1`…) belong in `@layer base`, otherwise they would also restyle MUI components.

**AWS regions.** Everything is in `eu-west-1` except the ACM certificate, which uses the `aws.us_east_1` provider alias because CloudFront requires it.
