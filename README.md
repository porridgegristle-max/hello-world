# Bright Home

An educational website about UK household electrical work, presented by a single guide bot named Sparky. It includes ten lessons, interactive diagrams, narrated videos with captions, regional guidance and quizzes.

The site is for education only. Always use a qualified electrician for electrical installation, alteration and repair.

## Run locally

Requires Node.js 22 or later. No package installation is needed to run the site.

```bash
npm run dev
```

Open http://127.0.0.1:8000.

```bash
npm test
npm run build
```

The `public/` directory can be deployed to any static web host.

## How the bot works

Sparky answers questions by matching them against the site's lessons. The bot runs in the visitor's browser, requires no external AI service and does not send conversations to a server. Lesson completion is stored only in the visitor's browser.

## Editing content

- `public/content.js`: lessons and regional guidance.
- `public/diagrams.js`: interactive SVG diagrams.
- `public/bot.js`: Sparky's responses and navigation commands.

To regenerate videos, install FFmpeg, espeak-ng and Playwright Core, then run:

```bash
CHROME_PATH=/usr/local/bin/google-chrome node scripts/make-videos.mjs
```

Set `PLAYWRIGHT_MODULE` to the path of Playwright Core if it is installed outside this project.
