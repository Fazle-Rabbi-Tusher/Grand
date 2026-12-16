# Grand Construction Group · React edition

This project contains the editable React site, local fonts, all five original architectural illustrations and all nine photos from the company's existing gallery.

## Preview the site

To preview the separate HTML deliverable, double-click **Grand Construction Group - Motion.html** in a modern desktop browser. It works offline. The hero arrives once on load. Scroll slowly through the opening statement, then hover over a service or project photo. In **The build** chapter, keep scrolling: each stage photo rises over the last, from site preparation to handover.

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

- `src/main.jsx` contains the company information, work types, photo captions, project enquiries, the SVG lettering, the ten sections and the scroll reveal.
- `src/Motion.jsx` controls the damped scroll tracking and the page's two scroll moments: the expanding photo in the opening statement and the five-stage build sequence (edit `stages` to change its photos and text).
- `src/Frame.jsx` is the photo frame used by services and projects. On hover the photo zooms to 1.03 inside its frame and the gold rim lights.
- `src/layout.css` defines typography, responsive layouts, colours, easing tokens (`--ease`, `--soft`) and reduced-motion rules.
- `Image-credits.txt` includes the image sources and generation prompts. Typeface licences are in assets. The built page includes these credits and dependency licences.

## Before public use

The service illustrations are concepts. The separate site gallery contains the photos published on the original site. One gallery image is labelled as a construction site in Cologne on the source site. Confirm project attribution, usage rights, client marks, membership, and the 1972, staffing and quality figures with the business before launch.

The enquiry form prepares an email for the visitor to review and send, with a copy option for webmail. There is no server-side submission or enquiry storage. The website does not send analytics.

## Design rules

The site follows the house rules of the [taste-skill](https://github.com/Fazle-Rabbi-Tusher/taste-skill) for a service business:

- Scrolling moves only the two moments (the opening photo and the build stages). Nothing fades in on scroll, and no text moves at a different speed from the page.
- Hover: photos zoom 1.03 inside their frame, buttons step up 1px and press down 1px. Timings are 150ms in, 120ms out and 90ms for a press.
- No captions under images, no carousels and no accordions. Testimonials and FAQ answers are all visible.
- No shader effects. The hero is a still photograph that settles as the page loads.
