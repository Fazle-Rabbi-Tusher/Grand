# Grand Construction Group · React edition

The homepage slider, service panels, gallery and construction stages use fourteen AI-generated concept images. The original site images are excluded from the build.

## Preview the site

Run `npm ci` and `npm run build`, then open `dist/index.html` in a browser. It works offline.

## Develop and build

Use a current supported Node.js installation with npm. Development was tested on Node.js 24. Extract the source archive and run these commands from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open [the local preview](http://127.0.0.1:4173). The development script rebuilds when files in src change. Refresh your browser to view edits.

- `npm run build` writes a portable, self-contained page to `dist/index.html`.
- `npm run build:web` writes `web/index.html` and a separate `web/assets/` folder. Serve the whole web folder over HTTP or HTTPS so the browser can load individual assets as needed. The web output uses relative paths.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`. The workflow builds `npm run build:web` and publishes the `web/` folder to the `gh-pages` branch. GitHub Pages serves that branch at https://fazle-rabbi-tusher.github.io/Grand/.

Vercel reads `vercel.json`: it runs `npm ci` and `npm run build:web`, then serves the `web/` folder. Import the repository with the framework preset set to **Other**, and leave the build and output settings empty so `vercel.json` applies.

## Where to edit

- `src/main.jsx` contains the company information, work types, photo captions, project enquiries, the original double-roof logo and the gallery filters.
- **Watch the build** opens a choice of **House & pool** (`assets/build.mp4`) and **Dining terrace** (`assets/terrace.mp4`). Each film runs for 10 seconds at 20 fps. The web version loads the selected video on demand. The offline version embeds both. Keep the frame rate, frame count and stage boundaries in `src/Motion.jsx` in sync when replacing a film.
- `src/Motion.jsx` controls section reveals and the interactive five-stage build sequence (edit `stages` to change its photos and text).
- `src/Frame.jsx` is the photo frame used by the project gallery. Its hover is pure CSS (a slow zoom and a rising label) in `src/layout.css`.
- `src/layout.css` defines typography, responsive layouts, colours, motion easing (`--ease`) and reduced-motion rules.
- `Image-credits.txt` includes the image provenance. Typeface licences are in assets. The built page includes these credits and dependency licences.

## Before public use

To add images, save WebP files in `assets/concepts/` and add entries to `photos` in `src/main.jsx` using the filename without extension, title and category. The first three entries appear in the homepage slider. Keep concept images clearly distinguished from verified project photography. Confirm attribution, usage rights, client marks, membership, and the 1972, staffing and quality figures with the business before launch.

The enquiry form prepares an email for the visitor to review and send, with a copy option for webmail. There is no server-side submission or enquiry storage. The website does not send analytics.
