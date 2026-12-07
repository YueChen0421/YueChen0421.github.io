# Yue Chen portfolio site

Bilingual portfolio of Yue Chen, live at https://yuechen0421.github.io (Chinese) and https://yuechen0421.github.io/en/ (English). It is built on the MIT-licensed island-portfolio template (Vite + Three.js). Keep the island look and the current arrangement of camps: no redesigns.

This repository and everything in it is public, and GitHub Pages also serves every file in it. Write nothing here that should stay private.

## Layout

- Source is in `site/`. GitHub Pages serves the root of `main` (`.nojekyll`), so the built site lives at the repository root. `npm run release` builds and copies it there.
- `site/index.html` and `site/en/index.html` are the two Vite inputs. `src/lang.js` reads `<html lang>`.
- `src/content.js`: camp names, colours and positions.
- `src/camps/<camp>.js`: Chinese text and drawings of each camp.
- `src/camps/en/<camp>.js`: English text; imports the drawings and `mount` from the Chinese file.
- `src/reader.css`: the reading panel. `src/style.css`: welcome block and island UI. `src/landmarks.js`: camp buildings. `src/character.js`: the walking character, her own design.
- Headings use a self-hosted Noto Serif SC subset, `src/fonts/yc-serif.woff2`. After any text change in the heading face, run `uv run --with fonttools --with brotli python scripts/subset-font.py <copy of NotoSerifSC-VF.ttf>` from `site/`.

## Workflow

- Change only what is asked. List anything else you notice as a suggestion.
- Every content change goes into both languages. Layout fixes that only English needs are `:lang(en)` rules.
- Check the layout locally, then wait for the maintainer's go-ahead before publishing. For a change to the character, show a before/after turnaround and island shots first.
- Dev server: `npx vite --port 5199 --strictPort` in `site/`.
- Publish: in `site/`, run `npm test` and `npm run release`. Commit the source and the rebuilt root together and push `main`. Then check that the live `assets/main-*.js` name matches the build.

## Content rules

- Write 古茗科技, never 古茗 alone (check with `grep -nP "古茗(?!科技)"`). English: Goodme Technology.
- No phone number or other contact details. Never add the résumé PDFs: they carry personal data.
- Keep `<meta name="robots" content="noindex">` on both pages.
- The writing section stays de-identified: no links to her social accounts and no account names. Each note is shown by its category, with what the note did right to earn its likes (timing, cover, structure, resonance), not a summary of what it says.
- Cases are lightly anonymised. Keep product names, prices and résumé figures. Leave out inventories, day thresholds, dates and repurchase rates, and her working notes (候选, 后续接入, 面试可说).
- No real branded product photos: draw the products. Photos enter the public git history, so check them before committing.
- English names: 小红书 = RedNote, 哔哩哔哩 = bilibili, 人类观察员 = "Why You Feel" (keep the Chinese name). The English copy is a translation of the Chinese; keep the two in step.

## Layout checks

Check both languages before every publish at these sizes:

| Kind | Sizes |
|---|---|
| Desktop | 1274×628 (the maintainer's window), 1280×580, 1366×650, 1440×700, 1536×730, 1920×950 |
| Tablet | 1024×700, 820×1180, 768×700 |
| Phone | 390×844, 375×620, 360×640, 844×390 |

Look for:

- **Welcome block.** It must sit between the top bar and the bottom bar. When it does not fit, `style.css` drops parts in this order: greeting, entries label, story, tags.
- **Clipped text.** Check the fixed-height chart boxes (`.vis`, 206 px) and other `overflow: hidden` containers.
- **Overlap and scrolling.** Text overlapping text, and horizontal page scroll.
- **Lone last lines.** No Chinese block may end on a line holding a single character. `body { text-wrap: pretty }` handles this. Glue a stubborn English last word with `&nbsp;`.

These audit hits are harmless and were already there:

- the lane-track dots, the peach stage drawing and the price stamp;
- the awning stripes on the business cover;
- count/caption overlaps in the business figures;
- the global view's `.sub-pic` hills and `.ask` lines.

## Open items

- Contact details and a résumé download (needs a version without personal data).
- Mainland access: some GitHub Pages IPs do not connect from mainland China. A custom domain pointed at the working IPs would fix it. Check on a phone in WeChat.
