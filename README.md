# Yue Chen

**Website: https://yuechen0421.github.io**

Yue Chen's portfolio: a small 3D island with four camps. Walk around it, or pick a camp from the bar at the bottom.

| Camp | What is inside |
|---|---|
| Business | How I think, three projects, how I work |
| AI workflows | Two AI workflows |
| Writing and images | Selected writing, narrative photography |
| Global perspective | Edinburgh, El Bierzo, bilingual content |

## Edit the site

GitHub Pages serves the root of `main`.

- `site/src/camps/`: the text and drawings of each page
- `site/src/landmarks.js`: the four camps on the island
- `site/public/img/`: photos
- `index.html`, `assets/`, `img/`: build output, do not edit by hand

```bash
cd site
npm ci
npm run dev      # local preview
npm test
npm run release  # build and copy the output to the repository root
```

## Credits

Built on [island-portfolio](https://github.com/panggungunvibe/island-portfolio) (MIT, see `site/LICENSE`). Headings use a subset of Noto Serif SC (OFL, see `site/src/fonts/OFL.txt`). Globe data from Natural Earth (public domain).
