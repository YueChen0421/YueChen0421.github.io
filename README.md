# Yue Chen

**Website: https://yuechen0421.github.io** · English: https://yuechen0421.github.io/en/

Yue Chen's portfolio: a small 3D island with five camps. Walk around it, or pick a camp from the bar at the bottom.

| Camp | What is inside |
|---|---|
| Business | How I think, three projects, how I work |
| AI workflows | Two AI workflows |
| Writing and images | Selected writing, narrative photography |
| Global perspective | El Bierzo fieldwork, Edinburgh, bilingual content |
| Internships and start-up | What the RedNote and bilibili internships taught, the OneFold stand-up start-up |

## Edit the site

GitHub Pages serves the root of `main`.

- `site/src/camps/`: the text and drawings of each page (Chinese)
- `site/src/camps/en/`: the English text of each page; drawings and behavior come from the Chinese files
- `site/en/index.html`: the English page shell; `site/src/lang.js` tells the scripts which language is loaded
- `site/src/landmarks.js`: the five camps on the island
- `site/public/img/`: photos
- `index.html`, `en/`, `assets/`, `img/`: build output, do not edit by hand

```bash
cd site
npm ci
npm run dev      # local preview
npm test
npm run release  # build and copy the output to the repository root
```

## Credits

Built on [island-portfolio](https://github.com/panggungunvibe/island-portfolio) (MIT, see `site/LICENSE`). Headings use a subset of Noto Serif SC (OFL, see `site/src/fonts/OFL.txt`). Globe data from Natural Earth (public domain).
