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
