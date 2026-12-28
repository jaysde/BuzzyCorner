# BuzzyCorner

Landing page for the [BuzzyCorner YouTube channel](https://www.youtube.com/@BuzzyCorner).

Plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to see it.

## Files

- `index.html`: the page
- `css/style.css`: styles (brand yellow `#FFD400`, black `#111111`, Anton + Inter fonts)
- `js/main.js`: topics, the "how it's made" steps, and the latest-videos list
- `assets/favicon.svg`: tab icon

## Showing your latest videos

Edit the `VIDEOS` list at the top of `js/main.js`, newest first:

```js
const VIDEOS = [
  { id: "VIDEO_ID", title: "Video title" },
];
```

The `id` is the part after `watch?v=` in the YouTube link. Until the list has videos, the page shows a link to the channel's videos tab.

## Hosting

Not set up yet. Any static host works (GitHub Pages, Netlify, Cloudflare Pages).
