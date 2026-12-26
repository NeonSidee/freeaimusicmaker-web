# Free AI Music Maker: the website

**https://freeaimusicmaker.com**

Turn lyrics into full songs with vocals, or make instrumentals and beats, for free. No signup, no credits, no limits. Songs are made on your own device, in the browser, so your lyrics and songs never leave it.

## What is in this repository

The website's interface:

- the pages: `index.html`, `how-it-works/`, `press/`, `terms/`, `blog/`, `free-ai-music-generators/`
- the pages for one kind of song: their words are in `src/landing/pages.ts`, and `scripts/landing.mts` writes them
- the styles: `src/styles.css`
- the translations into 30 languages (`src/i18n/`) and the script that writes the translated pages (`scripts/i18n.mts`)
- a few self-contained parts of the page: the example songs, the MP3 export and the anonymous usage counter
- icons and other static files: `public/`
- a skill for AI assistants: `skills/free-ai-music-maker/`

## What is not

The page's controller script and the music engine are not part of this repository. The engine is built on open-source projects; they are credited, with their licences, in `public/licenses.txt`.

## Writing the pages

```
npm run pages
```

writes one folder per language (`/es/`, `/de/`, ...) from `index.html` and `src/i18n/`, the pages for one kind of song, and the sitemap. Needs Node 22 or newer.

Found a wrong translation? Each language is one file in `src/i18n/langs/`, with its lines in the same order as `src/i18n/en.ts`. Open an issue or a pull request.

## A song from somewhere else

A link can open the maker with a song filled in, written by a friend or by an AI assistant:

```
https://freeaimusicmaker.com/#title=TITLE&sound=SOUND&lyrics=LYRICS
```

What stands after the `#` stays in the browser. All of it is explained in [llms.txt](https://freeaimusicmaker.com/llms.txt) and on [this page](https://freeaimusicmaker.com/make-a-song-with-chatgpt/).

## The skill for AI assistants

`skills/free-ai-music-maker/SKILL.md` teaches an assistant (Claude, Codex, Gemini CLI, OpenClaw and others that read agent skills) to make songs with the site. The assistant writes the lyrics and one line about the sound, then gives a link that opens the maker with both filled in. An assistant that works in the person's own browser can press the button itself. The site is free and has no account, so the skill needs no API key.

```
npx skills add NeonSidee/freeaimusicmaker-web
```

installs it. Or copy the folder `skills/free-ai-music-maker/` into your assistant's skills folder. The same file is served at https://freeaimusicmaker.com/.well-known/agent-skills/free-ai-music-maker/SKILL.md.

## Licence

MIT, see `LICENSE`. The projects listed in `public/licenses.txt` keep their own licences.
