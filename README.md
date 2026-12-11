# Dalton Eat's

Static website (HTML, CSS, JavaScript, no build step) in French, English and German.
Hosted on Cloudflare Pages, deployed from GitHub on every push to `main`.

## Edit the content
Everything is in `public/js/content.js`:
- `SITE`: address, hours, order link, phone and email (empty phone/email are hidden).
- `MENU`: dishes and prices (descriptions are `[English, Français, Deutsch]`).
- `PHOTOS`: which photos exist.
- `I18N`: all other texts.

## Add photos
- Dish photo: save it as `public/img/menu/<id>.jpg` (the `id` is in `MENU`, e.g. `box-du-peuple`)
  and add that id to `PHOTOS.menu`.
- Gallery: save `public/img/gallery/1.jpg`, `2.jpg`, ... and set `PHOTOS.gallery` to the count.
  The gallery section stays hidden until it is above 0.
Use landscape photos about 1200 px wide, under 300 KB each.

## Deploy
Push to `main`. `.github/workflows/deploy.yml` publishes `public/` to the Pages project `dalton-eats`
(needs the repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`).

## Loyalty points ("My points")

- Customers enter their phone number on the site and see their first name and points (`POST /api/points`).
- Staff manage customers and points on `/staff.html` (PIN protected, not linked from the site).
  Earn rate: 1 point per EUR (`POINTS_PER_EURO` in `functions/_shared.js`). Rewards shown on the site are in `SITE.rewards` in `public/js/content.js`
  (the quick redeem buttons on the staff page are in `public/staff.html`).
- Data lives in a Cloudflare D1 database (`dalton-eats-db`, bound as `DB` in `wrangler.toml`). The API is in `functions/`.
- The PIN is stored only as a salted hash in the database; change it on the staff page.
