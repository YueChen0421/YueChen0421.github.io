# Yue Chen portfolio site

Bilingual portfolio of Yue Chen, live at https://yuechen0421.github.io (Chinese) and https://yuechen0421.github.io/en/ (English). It is built on the MIT-licensed island-portfolio template (Vite + Three.js). Keep the island look and the current arrangement of camps: no redesigns.

This repository and everything in it is public, and GitHub Pages also serves every file in it. Write nothing here that should stay private.

## Layout

- Source is in `site/`. GitHub Pages serves the root of `main` (`.nojekyll`), so the built site lives at the repository root. `npm run release` builds and copies it there.
- `site/index.html` and `site/en/index.html` are the two Vite inputs. `src/lang.js` reads `<html lang>`.
- The root page sends a browser whose `navigator.languages` holds no `zh` entry to `/en/` (hash kept), from an inline script in `site/index.html`. A click on 中 or EN stores `localStorage.lang`, and the redirect then stops for that visitor. `/en/` never redirects. Her LinkedIn links point at the root and rely on this.
- `src/content.js`: camp names, colours and positions. The start point and the camps are spaced evenly on one ring, in nav order (now a regular hexagon of radius 7.9). A new camp re-spaces the ring; it never sits outside it.
- `src/camps/<camp>.js`: Chinese text and drawings of each camp.
- `src/camps/en/<camp>.js`: English text; imports the drawings and `mount` from the Chinese file.
- `src/reader.css`: the reading panel. `src/style.css`: welcome block and island UI. `src/landmarks.js`: camp buildings. `src/character.js`: the walking character, her own design.
- Headings use a self-hosted Noto Serif SC subset, `src/fonts/yc-serif.woff2`. After any text change in the heading face, run `uv run --with fonttools --with brotli python scripts/subset-font.py <copy of NotoSerifSC-VF.ttf>` from `site/`.

## Workflow

- Change only what is asked. List anything else you notice as a suggestion.
- Every content change goes into both languages. Layout fixes that only English needs are `:lang(en)` rules.
- Check the layout locally, then wait for the maintainer's go-ahead before publishing. For a change to the character, show a before/after turnaround and island shots first.
- Dev server: `npx vite --port 5199 --strictPort` in `site/`.
- Before deleting an image, search the source for its bare name, not only its file name: note covers and the island's hung prints are loaded as `/img/${name}.webp`.
- Publish: in `site/`, run `npm test` and `npm run release`. Commit the source and the rebuilt root together and push `main`. Then check that the live `assets/main-*.js` name matches the build.

## Content rules

- Write 古茗科技, never 古茗 alone (check with `grep -nP "古茗(?!科技)"`). English: Goodme Technology.
- No phone number or other contact details. Never add the résumé PDFs: they carry personal data.
- Keep `<meta name="robots" content="noindex">` on both pages.
- The writing section stays de-identified: no links to her social accounts and no account names. Each note is shown by its category, its likes and a first-person review (内容创作复盘 / Retrospective) of what she got right in topic choice, content structure and expression, not a summary of what it says.
- The internship camp shows what each internship taught, not a task list. Facts and figures come from the résumé; the lessons come from her own reflection notes. The RedNote event that drew a public backlash is told without names or event details.
- The OneFold section runs: how the project started (three stages), what she did (three jobs, each a business question and her part in it), where it got to (two show counts, one line on the team, partners in small type), then two captioned photos. Show no member count and no breakdown by role, give founding the company no stage of its own, and do not call the show counts commercial.
- The business cases are built from the helpers in `src/camps/kit.js`. Every case opens with 经营难点 / 我的职责 cards, each with a bold lead line. The pomegranate and price-test cases go on with action items titled as the decision they answer, each with a lead line; an open trade-off chain (the difference met, the two measures compared, the choice and why, one takeaway); and a result whose first sentence is the headline figure. No case has an intro paragraph under the role line. The peach drawing is followed only by two numbered points (`points()`): how the offer is seen and used, and the review. Show no STAR letters (S, T, A, R), no skills tags and no folded sections.
- Company data are de-identified, and this repository is public: never write an original price or rate in the source, a commit message or this file. Prices appear only against the list price of a band (X, Y), and X and Y are never given a value. Coupons are named by type (折扣券, 一口价券, 低价券, 立减券), not by amount. Rates appear as ratios or with the highest value set at 100. The covers of the business and AI camps carry one line, 以下经营数据均经过脱敏处理; the practice camp says 部分经营数据已脱敏, because some of its internship figures are original. Keep product names. Leave out inventories, day thresholds, dates and repurchase rates, and her working notes (候选, 后续接入, 面试可说).
- No defensive text: no line that says where a figure comes from, what a number was recorded as, or what the page does not claim (the maintainer calls these AI traces). Drawings and their labels are fine.
- No real branded product photos: draw the products. The internship camp may show the two platforms' mascots (bilibili's 小电视, RedNote's 红薯队长), drawn by hand in the site's own style rather than copied from official image files. Follow the official look: 红薯队长 is a cream sweet potato with black outlines, a green heart-shaped sprout, pink cheeks and a red neckerchief (her official account's avatar); 小电视 is the rounded set with two antennae and two feet smiling /ω\ (bilibili's [小电视_笑] sticker), drawn in bilibili blue. Company logos are still not drawn. Photos enter the public git history, so check them before committing.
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
- **Breathing room.** Keep type modest and spacing relaxed. When space runs short, shrink the headline or drop parts; never close up line height or gaps.
- **Clipped text.** Check the fixed-height chart boxes (`.vis`, 206 px) and other `overflow: hidden` containers.
- **Overlap and scrolling.** Text overlapping text, and horizontal page scroll.
- **Lone last lines.** No Chinese block may end on a line holding a single character. `src/typeset.js` glues the last two characters; the reading panel wraps greedily (`text-wrap-style: auto`), since pretty wrapping pulls justified lines apart. In a ragged English block, glue a stubborn last word with `&nbsp;`.
- **Justified text.** All running text is justified in both languages. Chinese running text is justified, narrow columns included (step rows, trade-off steps, three-point rows, the about-page cards, the welcome story); the maintainer wants no ragged Chinese paragraph anywhere. Check the audit's `justify-gap` hits after a change. English running text is justified too, with `hyphens: auto`; `typeset.js` leaves a justified English block without a glued tail (it also undoes a hand-authored `&nbsp;` before the last word), because the glue empties the line above into wide word gaps. English one-phrase lines that wrap (kickers, role lines, captions) are excluded from the justify rule in `reader.css`. The justify rule covers `p` and `li`; running text in other elements is listed by name (the appeal draft's `dd`, the film-frame captions), so new running text in a `dd`, `figcaption` or `span` needs adding there. English film-frame captions stay ragged on phones, where they are about 170px wide. The three-column blocks on desktop (action steps, trade-off steps) still show word gaps of one to three ems in English. Chinese headings and all quotes use `text-wrap: balance` with start alignment; Chinese headings break at punctuation (`word-break: keep-all`), so write no `<br>` inside a heading. English headings (`h2`–`h4` in the reading panel) are justified at the maintainer's request: `fitHeadings()` in `typeset.js` tries a few size steps and a trace of tracking, never hyphenates, and keeps the setting with the smallest word gaps; headings of one size in one section share a step. A heading no setting closes (two or three words a line, such as "bilibili: Premium Membership Center" beside its drawing) stays start-aligned. Safari and WeChat on iPhone do not break after punctuation under `keep-all`, so `typeset.js` adds a zero-width space there; Chrome alone does not show the fault. Never split a Chinese clause (the text between two punctuation marks) over two lines in a heading: where it does not fit, step the type down. Only the narrow cup captions and tier-table cells break inside a phrase, at their `<wbr>`. Labels, numbers and centred blocks keep their own alignment, and so do one-phrase captions such as the AI loop's step cards and the lead lines of cards and steps: justified, a short line is pulled apart. The audit measures each character's advance as well as the gaps, because `text-justify: inter-character` widens the glyph boxes instead of leaving gaps; a centred block's paragraphs need an explicit `text-align: center`.
- **Line ends.** `src/typeset.js` runs on every opened page: it glues a number to its unit and keeps the last few characters of each text block on one line. Text inside a drawing is authored line by line with `<br>`.

These audit hits are harmless and were already there:

- the peach stage drawing and the price stamp;
- the awning stripes on the business cover;
- count/caption overlaps in the business figures;
- the bold 「区分成交来源与履约渠道」 in the pomegranate steps, which breaks across lines;
- the global view's `.ask` lines.

## Open items

- Contact details and a résumé download (needs a version without personal data).
- Mainland access: some GitHub Pages IPs do not connect from mainland China. A custom domain pointed at the working IPs would fix it. Check on a phone in WeChat.
