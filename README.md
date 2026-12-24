# Free AI Music Maker: the website

**https://freeaimusicmaker.com**

Turn lyrics into full songs with vocals, or make instrumentals and beats, for free. No signup, no credits, no limits. Songs are made on your own device, in the browser, so your lyrics and songs never leave it.

## What is in this repository

The website's interface:

- the pages: `index.html`, `how-it-works/`, `terms/`, `blog/`
- the styles: `src/styles.css`
- the translations into 30 languages (`src/i18n/`) and the script that writes the translated pages (`scripts/i18n.mts`)
- a few self-contained parts of the page: the example songs, the MP3 export and the anonymous usage counter
- icons and other static files: `public/`

## What is not

The page's controller script and the music engine are not part of this repository. The engine is built on open-source projects; they are credited, with their licences, in `public/licenses.txt`.

## Translated pages

```
npm run pages
```

writes one folder per language (`/es/`, `/de/`, ...) from `index.html` and `src/i18n/`, and the sitemap. Needs Node 22 or newer.

Found a wrong translation? Each language is one file in `src/i18n/langs/`, with its lines in the same order as `src/i18n/en.ts`. Open an issue or a pull request.

## Licence

Copyright © 2026 freeaimusicmaker.com. All rights reserved, see `LICENSE`. You are welcome to look around, but please ask before you use any of it: open an issue.

The projects listed in `public/licenses.txt` keep their own licences.
