<div align="center">

<a href="https://jardinclos.fr"><img src="docs/screenshots/hero.webp" alt="Home page of jardinclos.fr in French on desktop and in English on a phone" width="100%"></a>

**The website of [Le Jardin Clos](https://jardinclos.fr), Hélène and Christophe's guest house in Caujac, south of Toulouse.**<br>
Two rooms, a walled garden, a salt water pool, and breakfast included.

[Visiter en français](https://jardinclos.fr/) · [Visit in English](https://jardinclos.fr/en/)

[![Deploy](https://github.com/antoinedelia/jardin-clos/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/antoinedelia/jardin-clos/actions/workflows/deploy.yml)

<img src="docs/screenshots/postcards.webp" alt="Three postcards: the garden and pool, the room L'Heure Bleue, and the room L'Air du Temps" width="100%">

</div>

## 🏡 What the site is for

Help someone picture a stay, then get them to call or write. There is no booking engine, no account and no backend: every page is rendered to plain HTML at build time, in French and in English.

| Page | French | English |
| --- | --- | --- |
| Home | [`/`](https://jardinclos.fr/) | [`/en/`](https://jardinclos.fr/en/) |
| The house, garden and pool | [`/maison/`](https://jardinclos.fr/maison/) | [`/en/house/`](https://jardinclos.fr/en/house/) |
| The rooms | [`/chambres/`](https://jardinclos.fr/chambres/) | [`/en/rooms/`](https://jardinclos.fr/en/rooms/) |
| L'Heure Bleue | [`/chambres/heure-bleue/`](https://jardinclos.fr/chambres/heure-bleue/) | [`/en/rooms/heure-bleue/`](https://jardinclos.fr/en/rooms/heure-bleue/) |
| L'Air du Temps | [`/chambres/air-du-temps/`](https://jardinclos.fr/chambres/air-du-temps/) | [`/en/rooms/air-du-temps/`](https://jardinclos.fr/en/rooms/air-du-temps/) |
| Surroundings | [`/alentours/`](https://jardinclos.fr/alentours/) | [`/en/surroundings/`](https://jardinclos.fr/en/surroundings/) |
| Prices and booking conditions | [`/tarifs/`](https://jardinclos.fr/tarifs/) | [`/en/prices/`](https://jardinclos.fr/en/prices/) |
| Contact and access | [`/contact/`](https://jardinclos.fr/contact/) | [`/en/contact/`](https://jardinclos.fr/en/contact/) |

## 🔑 Looking after the house

Where to go when something changes in real life. Paths are relative to [`web/src/`](web/src).

| What changed | Where to edit |
| --- | --- |
| **A room price** | `rooms.js`, then `priceRange` in `pageMeta.js`, and the `meta_*_description` texts in `i18n.js` that quote it |
| Extra bed price, room size | `rooms.js` (sizes are also quoted in `i18n.js`) |
| Phone, email, address | `contactDetails.js` (the map in `Contact/Contact.jsx` has its own coordinates) |
| Closure dates | `closure.js`: the notice disappears by itself on the reopening date, `null` removes it |
| Check-in and check-out times | `check_in` and `check_out` in `i18n.js`, and `pageMeta.js` |
| Any wording | `i18n.js`, **in both languages** |
| Guest reviews | `Home/Home.jsx`, with their texts in `i18n.js` |
| Photos | `images/`, imported by `rooms.js`, `Home/Home.jsx` or `House/House.jsx`, with a `photo_*` description in `i18n.js` |
| A page's address | `pages.js`, and add the old address to [`terraform/redirects.js`](terraform/redirects.js) |

> [!IMPORTANT]
> This is a live business: **merging into `main` publishes to jardinclos.fr**, and merging a change to `terraform/` applies it to AWS. Every change goes through a pull request.

## 🚪 Run it locally

With Node 24:

```shell
cd web
npm ci
npm start          # development server on http://localhost:3000
npm run build      # production build in web/dist
npm run preview    # serve that build
```

## 🌿 From a pull request to the live site

1. **Open a pull request.** The site is built and Terraform is checked. A change to `web/` also gets its own preview on GitHub Pages, linked in a comment.
2. **Look at it** on a phone as well as a computer, in both languages. If `terraform/` changed, read the plan.
3. **Merge.** Only the parts that changed are deployed, infrastructure first, and the workflow then checks that the live site serves the new version.

Behind the address:

```mermaid
flowchart LR
    Visitor([Visitor]) --> DNS[Route 53] --> CDN[CloudFront]
    CDN --> Redirects{"www, old address<br>or missing slash?"}
    Redirects -->|yes| Moved[301 to the official address]
    Redirects -->|no| Bucket[(S3 bucket)]
```

**Built with** React, React Router (pre-rendering), MUI, react-i18next and Vite, hosted on AWS with Terraform, deployed by GitHub Actions.

## 📚 Going further

- [`CLAUDE.md`](CLAUDE.md): architecture and conventions (routing, translations, photos, styling)
- [`.github/workflows/`](.github/workflows): CI, previews and deployment
- [`terraform/`](terraform): the AWS infrastructure
