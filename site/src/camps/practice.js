// Internships and the OneFold start-up. Drawings take the labels of either language.
import { two } from "./expression.js";

// Each stop has its own colours: RedNote red, bilibili pink and blue, OneFold amber.
export const RED = { C: "#ff2442", D: "#c41230", T: "#ffeef0", P: "#ffb8c1", R: "#ff7d8c", L: "#f2d3d7" };
export const BILI = { C: "#f25d8e", D: "#0a78b0", T: "#eaf6fd", P: "#fcc6d5", R: "#7fcbee", L: "#dfe3ea" };
export const FOLD = { C: "#e39a2d", D: "#8a5a12", T: "#fdf3e0", P: "#f6d79f", R: "#efb75e", L: "#eddcbb" };
const G = "#e9a23b",
  OK = "#2f9e6e",
  INK = "#23302d",
  BLUE = "#00aeec";

const heart = (x, y, s) =>
  `M${x} ${y}l-${s}-${(s * 0.95).toFixed(1)}a${(s * 0.6).toFixed(1)} ${(s * 0.6).toFixed(1)} 0 0 1 ${s}-${(s * 0.75).toFixed(1)} ${(s * 0.6).toFixed(1)} ${(s * 0.6).toFixed(1)} 0 0 1 ${s} ${(s * 0.75).toFixed(1)}Z`;

// The two platforms' mascots and OneFold's motif, drawn in the site's flat style on a 120 × 120 grid.
// RedNote's 薯队长: a cream sweet potato with a heart-shaped sprout, a red neckerchief and little arms.
const LINE = "#1d1d1f";
const potato = `<g stroke="${LINE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M0 7C-9 1-10-7-5-9-2-10 0-8 0-6 0-8 2-10 5-9 10-7 9 1 0 7Z" transform="translate(83 13) rotate(32) scale(1.1)" fill="#12b08a"/>
  <path d="M26 74C19 82 17 94 21 104q1.5 3 4.5 2M93.8 74C100.5 82 102.5 94 98.5 104q-1.5 3-4.5 2" fill="none"/>
  <path d="M40 24C48 15 66 13 76 17 83 21 88 36 92 58 96 82 99 102 88 110 78 117 42 117 32 110 21 102 23 82 26 60 29 40 32 30 40 24Z" fill="#fddbc7"/>
  <path d="M25.8 64Q59 72 92.8 63L93.6 69Q76 78 46 83 38 77 25.4 71Z" fill="${RED.C}"/>
  <path d="M45.5 43q2.5-3 5 0M67.5 43q2.5-3 5 0" fill="none" stroke-width="1.6"/>
  <circle cx="41" cy="58" r="5.6" fill="#ffad9e" stroke="none"/><circle cx="77" cy="58" r="5.6" fill="#ffad9e" stroke="none"/>
  <circle cx="48" cy="52" r="3.6" fill="${LINE}" stroke="none"/><circle cx="70" cy="52" r="3.6" fill="${LINE}" stroke="none"/>
  <path d="M55.4 54.4h7.2q-.4 5-3.6 5t-3.6-5Z" fill="#ff8b97" stroke-width="1.6"/>
</g>`;
// bilibili's 小电视, as in its [小电视_笑] sticker: a rounded set with two antennae and two feet, smiling /ω\.
const tv = `<g fill="none" stroke="${BLUE}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M48 32L38 21M72 32L82 21" stroke-width="7"/>
  <circle cx="33" cy="108" r="5.5" fill="${BLUE}" stroke="none"/><circle cx="87" cy="108" r="5.5" fill="${BLUE}" stroke="none"/>
  <rect x="14" y="35" width="92" height="69" rx="15" fill="#fff" stroke-width="7.5"/>
  <path d="M28 66L41 56M92 66L79 56" stroke-width="5"/>
  <path d="M47 64q-1 12 6.5 12 6.5 0 6.5-7 0 7 6.5 7 7.5 0 6.5-12" stroke-width="5"/>
</g>`;
// OneFold: a sheet with one folded corner, and a microphone on its stand.
const fold = `<g>
  <path d="M18 18H76L96 38V104H18Z" fill="#fffaf0" stroke="${FOLD.C}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M76 18V38H96" fill="${FOLD.P}" stroke="${FOLD.C}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M32 46h34M32 58h44M32 70h26" stroke="${FOLD.L}" stroke-width="5" stroke-linecap="round"/>
  <path d="M84 70v34M74 108h20" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <rect x="76" y="48" width="16" height="26" rx="8" fill="${INK}"/><path d="M80 56h8M80 62h8" stroke="#6b7672" stroke-width="2"/>
</g>`;
export const icons = { rednote: potato, bilibili: tv, onefold: fold };
const icon = (art, x, y, size) => `<g transform="translate(${x} ${y}) scale(${size / 120})">${art}</g>`;

// RedNote: Captain Sweet Potato beside a stack of note cards; hearts float up from the likes.
export const feed = `<svg class="banner" viewBox="0 0 280 150" aria-hidden="true">
  ${[[6, 34, -7, RED.P], [72, 22, 4, "#f6d0a8"]]
    .map(([x, y, r, f]) => `<g transform="rotate(${r} ${x + 36} ${y + 50})"><rect x="${x}" y="${y}" width="72" height="96" rx="9" fill="#fff" stroke="${RED.L}"/><rect x="${x + 6}" y="${y + 6}" width="60" height="52" rx="6" fill="${f}"/><path d="M${x + 9} ${y + 70}h46M${x + 9} ${y + 79}h30" stroke="${RED.L}" stroke-width="4" stroke-linecap="round"/><path d="${heart(x + 58, y + 90, 4)}" fill="${RED.C}"/></g>`)
    .join("")}
  ${icon(potato, 150, 12, 130)}
  ${[[110, 0], [52, 1], [252, 2], [142, 3]].map(([x, i]) => `<path class="float" style="--i:${i}" d="${heart(x, 146, 7)}" fill="${RED.C}"/>`).join("")}
</svg>`;

// bilibili: the little TV, with comments scrolling past on the right.
export const player = `<svg class="banner" viewBox="0 0 280 150" aria-hidden="true">
  <defs><clipPath id="comment-lane"><rect x="120" y="10" width="160" height="130"/></clipPath></defs>
  <g clip-path="url(#comment-lane)">${[[26, 60, BILI.C, 196], [48, 44, BLUE, 70], [74, 72, BILI.P, 150], [98, 52, BILI.R, 40], [120, 40, BILI.C, 120]]
    .map(([y, w, f, x], i) => `<rect class="comment" style="--i:${i};--x:${x}px" x="280" y="${y}" width="${w}" height="12" rx="6" fill="${f}"/>`)
    .join("")}</g>
  ${icon(tv, 6, 10, 134)}
</svg>`;

// OneFold: the folded sheet and microphone under a warm spotlight.
export const stage = `<svg class="banner" viewBox="0 0 280 150" aria-hidden="true">
  <path d="M140 0L70 146H210Z" fill="${FOLD.P}" opacity=".45"/>
  <ellipse cx="140" cy="140" rx="86" ry="8" fill="${FOLD.P}"/>
  ${icon(fold, 76, 8, 132)}
</svg>`;

// One drawing per lesson, in the colours of its stop.
export const art = ({ C, D, T, P, R, L }) => {
  const arrow = (x, y) => `<path d="M${x - 7} ${y - 6}l7 6-7 6" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return {
  pool: (t) => `<svg viewBox="0 0 320 210">
  <rect x="21" y="58" width="46" height="60" rx="8" fill="${P}" transform="rotate(-9 44 88)"/>
  <rect x="34" y="54" width="46" height="60" rx="8" fill="${R}" transform="rotate(-2 57 84)"/>
  <g transform="rotate(6 72 88)"><rect x="49" y="58" width="46" height="60" rx="8" fill="#fff" stroke="${C}" stroke-width="2"/><rect x="56" y="65" width="32" height="24" rx="4" fill="${T}"/><path d="M60 98h24M60 106h14" stroke="${L}" stroke-width="4" stroke-linecap="round"/><path d="${heart(86, 110, 4)}" fill="${C}"/></g>
  <text x="58" y="150" text-anchor="middle" class="lb">${t.notes}</text>
  <path d="M104 96h18" stroke="${C}" stroke-width="2.5" stroke-dasharray="3 5"/>${arrow(128, 96)}
  <path d="M136 162H304" stroke="${L}" stroke-width="2"/>
  ${[[140, 40, P], [198, 76, R], [256, 120, C]].map(([x, h, f], i) => `<rect class="rise" style="--i:${i}" x="${x}" y="${162 - h}" width="44" height="${h}" rx="6" fill="${f}"/><text x="${x + 22}" y="184" text-anchor="middle" class="la">${t.steps[i]}</text>`).join("")}
  <text x="304" y="30" text-anchor="end" class="ln">${t.ctr}</text>
</svg>`,

  prizes: (t) => {
    const box = (x, done) =>
      `<rect x="${x}" y="105" width="30" height="24" rx="3" fill="${P}"/><rect x="${x + 13}" y="105" width="4" height="24" fill="${C}"/><path d="M${x + 15} 105c-6-7-11-3-6 0M${x + 15} 105c6-7 11-3 6 0" fill="none" stroke="${C}" stroke-width="2"/>` +
      (done ? `<circle cx="${x + 15}" cy="88" r="8" fill="${OK}"/><path d="M${x + 11} 88l3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : "");
    return `<svg viewBox="0 0 320 222">
  ${[[46, 84], [136, 48], [190, 84]].map(([x, w], i) => `<rect x="${x}" y="12" width="${w}" height="26" rx="13" fill="#fff" stroke="${L}" stroke-width="1.5"/><text x="${x + w / 2}" y="29.5" text-anchor="middle" class="la">${t.fields[i]}</text>`).join("")}
  <path d="M88 38L150 68M160 38V68M232 38L170 68" stroke="${L}" stroke-width="1.5"/>
  <path d="M136 129V92a24 24 0 0 1 48 0V129" fill="${T}" stroke="${D}" stroke-width="3"/>
  <path d="M151 100l6 6 12-13" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 130H308" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  ${[24, 56, 88, 120, 200, 232, 264, 296].map((x) => `<circle cx="${x}" cy="138" r="4" fill="${L}"/>`).join("")}
  ${box(24, false)}${box(80, false)}${box(206, true)}${box(256, true)}
  <circle cx="54" cy="104" r="8" fill="${G}"/><path d="M54 100v4.5h3.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <text x="54" y="86" text-anchor="middle" class="la">${t.delay}</text>
  <path d="M39 146Q39 182 112 182M208 182Q271 182 271 150" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="4 5"/>
  <path d="M265 156l6-8 6 8" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="112" y="170" width="96" height="24" rx="12" fill="#fff" stroke="${G}" stroke-width="1.5"/>
  <text x="160" y="186.5" text-anchor="middle" class="lb">${t.plan}</text>
  <text x="160" y="216" text-anchor="middle" class="la">${t.stat}</text>
</svg>`;
  },

  risks: (t) => `<svg viewBox="0 0 320 220">
  <rect x="6" y="20" width="190" height="192" rx="12" fill="#fff" stroke="${L}" stroke-width="2"/>
  <rect x="71" y="11" width="60" height="18" rx="6" fill="${D}"/>
  <text x="101" y="52" text-anchor="middle" class="lb">${t.title}</text>
  ${[...t.done.map((s) => [s, true]), ...t.miss.map((s) => [s, false])]
    .map(([s, done], i) => {
      const y = 80 + i * 28;
      return done
        ? `<rect x="20" y="${y - 13}" width="16" height="16" rx="4" fill="${OK}"/><path d="M24 ${y - 5}l3 3 6-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="46" y="${y}" class="la">${s}</text>`
        : `<rect class="gap" style="--i:${i}" x="14" y="${y - 19}" width="174" height="26" rx="7" fill="${T}"/><rect x="20" y="${y - 13}" width="16" height="16" rx="4" fill="#fff" stroke="${C}" stroke-width="1.5" stroke-dasharray="3 2"/><text x="46" y="${y}" class="lm">${s}</text>`;
    })
    .join("")}
  <path d="M199 118h6v80h-6M205 157h5" fill="none" stroke="${C}" stroke-width="2"/>
  <text x="261.5" y="98" text-anchor="middle" class="la">${t.next}</text>
  ${t.add.map((s, i) => `<rect x="210" y="${110 + i * 34}" width="103" height="26" rx="13" fill="${C}"/><text x="261.5" y="${128 + i * 34}" text-anchor="middle" class="lw">${s}</text>`).join("")}
</svg>`,

  weekly: (t) => `<svg viewBox="0 0 320 220">
  <text x="16" y="24" class="la">${t.title}</text>
  <text x="16" y="54" class="lb">${t.mine}</text>
  <rect x="16" y="62" width="288" height="24" rx="12" fill="${T}"/>
  <rect class="grow" x="16" y="62" width="288" height="24" rx="12" fill="${C}"/>
  <text x="292" y="79" text-anchor="end" class="lv">${t.times}</text>
  <text x="16" y="112" class="lb">${t.avg}</text>
  <rect x="16" y="120" width="288" height="24" rx="12" fill="${T}"/>
  <rect class="grow" style="--i:1" x="16" y="120" width="117" height="24" rx="12" fill="${R}"/>
  <text x="143" y="137" class="ld">${t.base}</text>
  <rect x="16" y="160" width="126" height="54" rx="10" fill="#fff" stroke="${L}" stroke-width="1.5"/>
  <path d="M28 181l5-8 5 8Z" fill="${OK}"/><text x="44" y="181" class="lb">Top</text>
  <path d="M28 194h86M28 203h60" stroke="${L}" stroke-width="5" stroke-linecap="round"/>
  <rect x="154" y="160" width="150" height="54" rx="10" fill="#fff" stroke="${L}" stroke-width="1.5"/>
  <path d="M166 173l5 8 5-8Z" fill="${C}"/><text x="182" y="181" class="lb">Bottom</text>
  <text x="292" y="181" text-anchor="end" class="la">${t.swap}</text>
  <path d="M166 194h86" stroke="${L}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
  <path d="M166 203h60" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
</svg>`,

  beats: (t) => {
    // Shot blocks along one episode: fast cuts for action, longer takes for character growth.
    const cuts = [
      [[0, 26, P], [26, 16, C], [42, 36, R], [78, 20, D], [98, 50, C], [148, 22, P], [170, 34, R]],
      [[0, 58, P], [58, 46, R], [104, 54, C], [158, 46, P]],
    ];
    return `<svg viewBox="0 0 320 200">
  <text x="16" y="31" class="la">${t.beat}</text>
  ${Array.from({ length: 13 }, (_, i) => `<path d="M${100 + i * 17} ${i % 3 ? 26 : 19}V33" stroke="${i % 3 ? L : C}" stroke-width="2"/>`).join("")}
  ${cuts
    .map(
      (row, r) =>
        `<text x="16" y="${71 + r * 46}" class="lb">${t.types[r]}</text><rect x="100" y="${52 + r * 46}" width="204" height="28" rx="7" fill="#fff" stroke="${L}" stroke-width="1.5"/>` +
        row.map(([x, w, f]) => `<rect x="${102 + x}" y="${55 + r * 46}" width="${w - 3}" height="22" rx="4" fill="${f}"/>`).join(""),
    )
    .join("")}
  <g class="playhead"><path d="M100 40V134" stroke="${G}" stroke-width="2.5"/><path d="M94 39h12l-6 7Z" fill="${G}"/></g>
  <path d="M202 138v14M197 147l5 6 5-6" fill="none" stroke="${D}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="117" y="160" width="170" height="30" rx="15" fill="${D}"/>
  <text x="202" y="179.5" text-anchor="middle" class="lw">${t.ai}</text>
</svg>`;
  },

  path: (t) => {
    const at = (r, deg) => [160 + r * Math.cos((deg * Math.PI) / 180), 84 + r * Math.sin((deg * Math.PI) / 180)];
    const ups = Array.from({ length: 10 }, (_, i) => at(64, 25 + (i * 130) / 9)),
      unis = Array.from({ length: 6 }, (_, i) => at(104, 38 + i * 20.8));
    return `<svg viewBox="0 0 320 222">
  ${t.steps.map((s, i) => `<text x="${56 + i * 104}" y="18" text-anchor="middle" class="lb">${s}</text><circle cx="${56 + i * 104}" cy="54" r="24" fill="${[P, C, D][i]}"/><text x="${56 + i * 104}" y="61" text-anchor="middle" class="lk">${i + 1}</text>`).join("")}
  <path d="M86 54h32M190 54h32" stroke="${C}" stroke-width="2.5" stroke-dasharray="3 5"/>${arrow(124, 54)}${arrow(228, 54)}
  ${[...ups, ...unis].map(([x, y], i) => `<path class="link" style="--i:${i}" d="M160 80L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${L}" stroke-width="1.5" pathLength="1"/>`).join("")}
  ${ups.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${C}"/>`).join("")}
  ${unis.map(([x, y]) => `<rect x="${(x - 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="12" height="12" rx="2" fill="${G}"/>`).join("")}
  <circle cx="${t.key + 5}" cy="210" r="5" fill="${C}"/><text x="${t.key + 15}" y="214.5" class="la">${t.ups}</text>
  <rect x="${t.key + 131}" y="205" width="10" height="10" rx="2" fill="${G}"/><text x="${t.key + 147}" y="214.5" class="la">${t.unis}</text>
</svg>`;
  },
  };
};
export const red = art(RED),
  bili = art(BILI);

export const lesson = (n, art, title, body, take) =>
  `<article class="lesson" data-reveal><figure class="lesson-art" aria-hidden="true">${art}</figure><div><b class="num">${two(n)}</b><h4>${title}</h4><p>${body}</p><blockquote>${take}</blockquote></div></article>`;

// OneFold's three jobs, each with a small drawing: who the audience is, what a seat costs and where, and what the numbers say.
const jobArt = [
  `<g fill="${FOLD.R}"><circle cx="30" cy="66" r="10"/><path d="M12 96a18 18 0 0 1 36 0Z"/><circle cx="90" cy="66" r="10"/><path d="M72 96a18 18 0 0 1 36 0Z"/></g>
  <g fill="${FOLD.C}"><circle cx="60" cy="60" r="12"/><path d="M38 96a22 22 0 0 1 44 0Z"/></g>
  <path d="M36 6h48a9 9 0 0 1 9 9v17a9 9 0 0 1-9 9H67l-7 8-7-8H36a9 9 0 0 1-9-9V15a9 9 0 0 1 9-9Z" fill="#fff" stroke="${FOLD.D}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M55 19a5.5 5.5 0 1 1 7.5 5.1c-1.7.7-2.5 1.7-2.5 3.4" fill="none" stroke="${FOLD.D}" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="33.5" r="2" fill="${FOLD.D}"/>`,
  `<path d="M16 96V38M104 96V38" stroke="${FOLD.D}" stroke-width="4" stroke-linecap="round"/><path d="M8 40 60 12l52 28Z" fill="${FOLD.R}"/><path d="M8 96h104" stroke="${FOLD.D}" stroke-width="4" stroke-linecap="round"/>
  <g transform="rotate(-8 60 66)"><path d="M30 50h60v9a7 7 0 0 0 0 14v9H30v-9a7 7 0 0 0 0-14Z" fill="#fff" stroke="${FOLD.C}" stroke-width="3" stroke-linejoin="round"/><path d="M74 54v24" stroke="${FOLD.R}" stroke-width="2" stroke-dasharray="3 4"/><path d="m47 57 6 8 6-8M53 65v12M47 67h12M47 72h12" fill="none" stroke="${FOLD.D}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  `<path d="M14 96h92" stroke="${FOLD.D}" stroke-width="4" stroke-linecap="round"/><g fill="${FOLD.R}"><rect x="22" y="70" width="16" height="22" rx="4"/><rect x="46" y="58" width="16" height="34" rx="4"/></g><rect x="70" y="42" width="16" height="50" rx="4" fill="${FOLD.C}"/>
  <path d="M24 50 52 34l18-8 26-14" fill="none" stroke="${FOLD.D}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 7"/><path d="m84 10 13 1-5 12" fill="none" stroke="${FOLD.D}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
];
// How the project started: three stages on one line.
export const road = (title, stages) =>
  `<h4 class="fold-cap">${title}</h4><ol class="road" data-reveal>${stages.map(([name, body]) => `<li><b>${name}</b><span>${body}</span></li>`).join("")}</ol>`;
// Her work: each job is a business question and what she did about it.
export const jobs = (title, list) =>
  `<h4 class="fold-cap">${title}</h4><div class="jobs">${list
    .map(([area, question, body], i) => `<article class="job" data-reveal><figure aria-hidden="true"><svg viewBox="0 0 120 102">${jobArt[i]}</svg></figure><div><p class="job-area"><b>${two(i + 1)}</b>${area}</p><h5>${question}</h5><p>${body}</p></div></article>`)
    .join("")}</div>`;
// Where it got to: the team's two show counts, who took part, and the partners in small type.
export const reach = (t) =>
  `<h4 class="fold-cap">${t.title}</h4><div class="reach" data-reveal><ul class="reach-nums">${t.counts.map(([n, label]) => `<li><b>${n}</b>${label}</li>`).join("")}</ul><div><p>${t.team}</p><p class="reach-with"><b>${t.with}</b>${t.partners.map((n) => `<span>${n}</span>`).join(t.sep)}</p></div></div>`;
// Two shows at the bookstore: /img/photos/onefold1.webp and onefold2.webp, both 1440 × 960.
export const showPhotos = (captions) =>
  `<div class="show-photos">${captions.map((c, i) => `<figure><img src="/img/photos/onefold${i + 1}.webp" width="1440" height="960" alt="${c}" loading="lazy" decoding="async"><figcaption>${c}</figcaption></figure>`).join("")}</div>`;

// The three stops on the cover. Each card opens with a small scene in its stop's tint: the mascot
// beside a note and hearts, scrolling comments, or a spotlight. On a phone the mascot stands alone.
const stops = { rednote: RED, bilibili: BILI, onefold: FOLD };
const scenes = {
  rednote: `<g transform="rotate(-8 40 62)"><rect x="20" y="36" width="40" height="52" rx="6" fill="#fff"/><rect x="24" y="40" width="32" height="26" rx="4" fill="${RED.P}"/><path d="M25 73h22M25 80h14" stroke="${RED.L}" stroke-width="3" stroke-linecap="round"/></g><path d="${heart(84, 39, 8)}" fill="${RED.C}"/><path d="${heart(101, 62, 5.5)}" fill="${RED.R}"/><path d="${heart(75, 71, 4.5)}" fill="${RED.P}"/>${icon(potato, 114, 6, 92)}`,
  bilibili: `<rect x="56" y="26" width="44" height="10" rx="5" fill="${BILI.C}"/><rect x="38" y="48" width="58" height="10" rx="5" fill="${BILI.R}"/><rect x="18" y="70" width="36" height="10" rx="5" fill="${BILI.P}"/><rect x="66" y="70" width="28" height="10" rx="5" fill="${BLUE}"/>${icon(tv, 114, 8, 86)}`,
  onefold: `<path d="M150 -6L96 96H204Z" fill="${FOLD.P}" opacity=".55"/><circle cx="40" cy="44" r="3" fill="${FOLD.R}"/><circle cx="62" cy="68" r="2" fill="${FOLD.P}"/><circle cx="28" cy="72" r="2" fill="${FOLD.R}"/>${icon(fold, 114, 8, 86)}`,
};
export const bill = (cards) =>
  `<div class="bill">${cards
    .map(
      ([id, name, role, focus, go], i) =>
        `<button data-goto="${id}" style="--bc:${stops[id].C};--bt:${stops[id].T}"><span class="bill-card"><span class="bill-top"><svg class="bill-scene" viewBox="0 0 216 96" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${scenes[id]}</svg><svg class="bill-solo" viewBox="0 0 120 120" aria-hidden="true">${icons[id]}</svg><b>${two(i + 1)}</b></span><span class="bill-body"><strong>${name}</strong><span class="bill-role">${role.replace(" · ", "<br>")}</span><em>${focus}</em><span class="bill-go">${go}<i>→</i></span></span></span></button>`,
    )
    .join("")}</div>`;

export const tabs = [
  ["rednote", "小红书"],
  ["bilibili", "哔哩哔哩"],
  ["onefold", "一折"],
];

export const html = `
<header class="cover cover-practice">
  <p class="kicker">Content Operations & Entrepreneurship</p>
  <h2>在内容平台优化分发与推荐，在真实市场中探索内容的商业价值。</h2>
  <p class="lede">从小红书的奥运会专项、哔哩哔哩的大会员策略，到参与创办知识型脱口秀品牌，我持续探索：什么内容值得推荐，如何让目标用户愿意参与，以及怎样让内容获得持续经营的机会。</p>
  <p class="masked">部分经营数据已脱敏</p>
  ${bill([
    ["rednote", "小红书", "运动户外组 · 产品运营实习", "<span>让优质内容</span><wbr><span>获得更有效的分发</span>", "查看内容分发<wbr>与活动实践"],
    ["bilibili", "哔哩哔哩", "大会员中心 · 产品运营实习", "<span>结合用户偏好，</span><span>优化内容推荐</span>", "查看推荐策略<wbr>与数据分析"],
    ["onefold", "一折", "知识型脱口秀 · 联合创始人", "<span>从校园试演，</span><span>走向商业演出</span>", "查看内容创业<wbr>与经营实践"],
  ])}
</header>

<section id="rednote" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / RedNote</p>
    <h3 class="big">小红书<span class="sq">：</span>运动户外产品运营</h3>
    <p class="lede">参与巴黎奥运会「大家运动会」项目，围绕内容筛选、推荐素材优化与活动奖励发放展开运营实践：结合互动数据与用户画像判断内容价值，通过投放反馈优化呈现，并搭建支撑大规模发奖的信息核验与跟进流程。</p></div>
    <figure class="plat-art">${feed}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, red.pool({ notes: "核心笔记", steps: ["小范围", "灰度", "全量"], ctr: "CTR +17%" }), "冷启动先集中，再逐步放量。", "奥运期间，我每天评估 3000 多篇相关笔记，结合互动数据与用户画像，挑选进入推荐池的内容。初期先把核心笔记集中投放，让曝光尽快起来，带动更多用户参与二次创作；WowCard 的创意则按小范围试验、灰度测试、全量上线的顺序迭代，CTR 平均环比提升 17%。", "先让少量好内容跑起来，再按数据决定放大什么。")}
    ${lesson(2, red.prizes({ fields: ["用户信息", "SKU", "物流"], delay: "供应延迟", plan: "备用方案", stat: "每周 10w+ 份 · 准确率 >99%" }), "流程要标准，也要留出应急方案。", "活动用奥运集卡和奖品吸引用户持续参与。奖品种类多、中奖人数大，人工核对又慢又容易出错。我搭建了奖品发放的后台流程，对中奖用户信息、品牌 SKU、物流状态逐项校验并随时更新，每周支持 10 万多份奖品履约，准确率超过 99%。中途一批奖品供应延迟，我联系供应商协调，同时临时调整奖励方案，履约顺利完成。", "标准流程保证日常不出错，应急方案保证出了意外也能兑现承诺。")}
    ${lesson(3, red.risks({ title: "风险评估", done: ["活动流程", "奖品供应"], miss: ["现场突发", "用户情绪", "圈层敏感度"], next: "下次提前加上", add: ["法务", "公关", "舆情监控"] }), "风险评估不能只看执行环节。", "项目中的一场线下活动，进行中出现了负面舆情。团队及时补救，但活动本身还是受到了影响。复盘时我发现，前期评估只覆盖了活动流程和奖品供应，没有考虑现场突发情况、用户情绪和不同圈层的敏感点。如果再做一次，我会在策划阶段就请法务和公关团队参与，建立舆情监控，并准备几套回应方案。", "数据和执行之外，还要提前判断用户会有什么感受。")}
  </div>
</section>

<section id="bilibili" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / bilibili</p>
    <h3 class="big">哔哩哔哩：大会员中心</h3>
    <p class="lede">产品运营实习。负责 OGV 内容（剧集、动画、综艺等专业制作内容）的首页推荐投放，支持 AI 混剪项目和综艺重点项目的宣传策划。</p></div>
    <figure class="plat-art">${player}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, bili.weekly({ title: "每周平均 CTR", mine: "我负责的物料", avg: "品类均值", times: "约 2.5 倍", base: "1 倍", swap: "替换" }), "把“哪个素材更好”，变成每周固定的比较。", "我负责《凡人修仙传》等 21 部剧集的首页推荐素材。每个分发周结束后，我按 CTR、主动 ECPM、主动 GMV 汇总各品类表现最好和最差的物料，对比它们的封面、首帧与文案，替换表现落后的素材，再把有效的做法整理成模板。所负责物料的每周平均 CTR 约为品类均值的 2.5 倍；配合预算管理与人群定向，月度投放 ROI 整体提高 7%。", "素材、人群与算法一起优化，效果才会叠加。")}
    ${lesson(2, bili.beats({ beat: "节拍", types: ["高燃打斗", "人物成长"], ai: "AI 识别与拼接" }), "先把剪辑判断写成结构，AI 才接得住。", "团队希望用 AI 加人工的方式批量生产剧集混剪。我向算法团队提交了可行性方案：按高燃打斗、人物成长等混剪类型，以每周更新的剧集为单位，写出节拍表和结构化脚本，标明每段放什么镜头、节奏如何推进，作为 AI 识别和拼接的依据，让自动成片更可控。", "AI 能接手的，是已经被讲清楚的判断。")}
    ${lesson(3, bili.path({ steps: ["混剪", "陪看", "互动"], ups: "10 位 UP 主", unis: "6 所高校", key: 58 }), "把一场晚会拆成三段，让观众一步步参与。", "在《永远22！2024 bilibili 毕业歌会》中，我跟进五周年混剪策划和陪看活动策划，联系了 10 位 UP 主和 6 所高校。活动按混剪、陪看、互动三段设计参与路径，每段都有自己的目标和指标，如点击率、互动率和直播观看时长；直播也从官方单一入口，扩展为 UP 主和高校直播间同步陪看。", "从被动观看到主动参与，每一步都要有入口，也要能衡量。")}
  </div>
</section>

<section id="onefold" class="sec sec-onefold">
  <div class="plat-head">
    <div><p class="kicker">Start-up / OneFold</p>
    <h3 class="big">一折：从校园试演到付费演出，推动知识型脱口秀落地。</h3>
    <p class="role">联合创始人｜商业分析与运营实践</p>
    <p class="lede">我们邀请不同专业的人，讲自己专业里的事，尝试将知识与喜剧结合。我参与受众研究、内容定位与商业化探索，也上台讲经济和管理话题。</p></div>
    <figure class="plat-art">${stage}</figure>
  </div>
  ${road("项目如何起步", [
    ["校内试演，积累第一批观众", "最初面向校内大学生，依靠校内宣传吸引观众，通过免费试演逐步积累口碑。"],
    ["尝试收费，进入真实的商业场景", "随着观众增加，我们开始尝试收费。首场商业演出与校内书店合作，使用书店的演出场地，通过公众号、小红书等自媒体吸引观众。"],
    ["跨校拓展，寻找更多演出机会", "在校园演出的基础上，团队继续尝试跨校演出，逐步拓展高校及剧场等合作场地。"],
  ])}
  ${jobs("我在其中做了什么", [
    ["受众与内容", "谁会来看，为什么愿意看？", "知识型脱口秀需要兼顾专业内容的特色与观众的理解。我开展受众与细分市场研究，参与选题定位并协助改稿，将不同专业的知识与经历转化为面向观众的舞台内容。"],
    ["价格与合作", "演出怎样开始收费？", "从免费试演走向收费，需要解决价格、场地与观众来源。我参与价格策略与商务洽谈，寻找演出合作机会；团队通过书店场地合作与自媒体宣传，迈出商业演出的第一步。"],
    ["复盘与拓展", "怎样支持项目继续做下去？", "我参与项目数据复盘，回看演出与运营表现，为后续内容、价格和推广工作的讨论提供参考；同时寻找潜在融资机会，探索项目后续发展的可能。"],
  ])}
  ${reach({ title: "项目走到了哪里", counts: [["50+", "场高校演出"], ["20", "场剧场演出"]], team: "团队由兼职成员、合作演员与工作人员共同参与。", with: "合作机构与场地", partners: ["卓尔投资集团", "长江人民艺术剧院", "武汉知音号", "昙华剧场", "倍阅书店"], sep: "、" })}
  ${showPhotos(["倍阅书店：演出结束后，观众举起手机灯合影", "倍阅书店：演员把话筒递给观众互动"])}
</section>

<section class="sec sec-carry">
  <p class="kicker">Carried Forward</p>
  <h3 class="big">这些做法，后来在古茗科技继续用。</h3>
  <div class="works">
    <button class="workrow" data-camp-goto="business:pricing" data-reveal><b>01</b><span><strong>先小范围验证，再放大</strong>在小红书，笔记和创意按灰度逐步放量；在古茗科技，我用四个价格分组做对照，为同价格带的促销提供参考。<em>价格实验：多让利一元，值不值？</em></span></button>
    <button class="workrow" data-camp-goto="business:peach" data-reveal><b>02</b><span><strong>按人群分层投放</strong>在哔哩哔哩，首页推荐按人群定向配置；在古茗科技的桃桃项目里，我按用户偏好和活跃状态匹配不同权益。<em>桃桃：把合适的权益，交给合适的用户</em></span></button>
    <button class="workrow" data-camp-goto="business:think" data-reveal><b>03</b><span><strong>按固定节奏对比复盘</strong>在哔哩哔哩，我每周比较素材表现；在古茗科技，我把两版达人 Brief 同期投放，比较效果后择优加推。<em>怎么想：逐步完善双 Brief 测试机制</em></span></button>
  </div>
</section>`;

export function mount() {}
