# YueChen0421.github.io

Yue Chen Homepage

The site is served by GitHub Pages from the root of `main`.

- `site/`: source (Vite + Three.js). All personal content is in `site/src/portfolio.json`.
- `index.html` and `assets/`: build output. Do not edit by hand.

```bash
cd site
npm ci
npm run dev      # local preview
npm test
npm run release  # build and copy the output to the repository root
```

Built on [island-portfolio](https://github.com/panggungunvibe/island-portfolio) (MIT, see `site/LICENSE`).
