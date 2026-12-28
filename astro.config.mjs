import { defineConfig } from 'astro/config';

// Hosted on GitHub Pages at https://jaysde.github.io/BuzzyCorner/
// With a custom domain later: set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://jaysde.github.io',
  base: '/BuzzyCorner',
  // GitHub Pages serves the built site straight from the docs/ folder on main.
  outDir: './docs',
});
