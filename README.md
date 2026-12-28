# BuzzyCorner website

The website for the [BuzzyCorner YouTube channel](https://www.youtube.com/@BuzzyCorner). Every video gets its own page with the video player and a full written article: chapters you can click to jump the video, the story in text and the sources.

Built with [Astro](https://astro.build). It makes a plain static site, so it can be hosted almost anywhere.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` makes the finished site in `dist/`.

## Add a video

1. Copy `templates/video.md` to `src/content/videos/`, and give it a short name, for example `nvidia-story.md`. That name becomes the address: `/videos/nvidia-story/`.
2. Fill in the top part (title, description, YouTube id, date, topic, format, chapters, sources).
3. Write the article below the `---` line in Markdown. The video's script makes a good first draft.

The YouTube id is the part after `watch?v=` in the video link. Leave it empty and the page shows a "coming soon" picture. Set `draft: true` to hide a video from the live site.

The two videos in `src/content/videos/` are examples with a yellow "Example post" note. Delete them once real videos are in.

## Where things are

| What | Where |
| --- | --- |
| Video articles | `src/content/videos/*.md` |
| Topics, formats, channel links | `src/data/site.ts` |
| Pages (home, videos, topics, about) | `src/pages/` |
| Header and footer | `src/layouts/Base.astro` |
| Colours and styles | `src/styles/global.css` |

## Hosting

The site is hosted on GitHub Pages at https://jaysde.github.io/BuzzyCorner/. Every push to `main` rebuilds and publishes it (see `.github/workflows/deploy.yml`); progress shows in the repo's **Actions** tab.

One-time setup: in the repo, **Settings > Pages > Build and deployment > Source**, choose **GitHub Actions**.

Internal links go through `u()` in `src/data/site.ts`, so they keep working under the `/BuzzyCorner/` path. For a custom domain later, set `site` to the domain in `astro.config.mjs`, remove `base`, and add the domain under Settings > Pages.
