# Dalton Eat's

Static website (HTML, CSS, JavaScript, no build step) in French, English and German.
Hosted on Cloudflare Pages, deployed from GitHub on every push to `main`.

## Edit the content
Everything is in `public/js/content.js`:
- `SITE`: phone, email, address, map query, opening hours. Set `placeholder: false` when done.
- `MENU`: dishes and prices (each description is `[English, Français, Deutsch]`).
- `I18N`: all other texts.

## Add photos
Drop `1.jpg` to `8.jpg` into `public/img/gallery/` (landscape, about 1600 px wide, under 400 KB each).
Tiles without a photo show an illustration instead.

## Deploy
1. Create a GitHub repo and push this folder to `main`.
2. In the repo, add secrets `CLOUDFLARE_API_TOKEN` (Pages: Edit permission) and `CLOUDFLARE_ACCOUNT_ID`.
3. The workflow in `.github/workflows/deploy.yml` publishes `public/` to the Pages project `dalton-eats`.
