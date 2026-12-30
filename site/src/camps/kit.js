// Shared drawing helpers for the reading panels.
import { en } from "../lang.js";

const L = en
  ? { a: "Action", r: "Result & takeaway" }
  : { a: "行动", r: "结果与沉淀" };
let uid = 0;

// A fruit-tea cup with moving liquid. `level` is 0..1 of the cup body.
export function cup({ liquid, deep, bits = [], level = 0.86, label = "", cls = "" }) {
  const id = `cup${uid++}`;
  const top = 56 + (1 - level) * 124;
  const pulp = bits
    .map(
      ([x, y, r, c], i) =>
        `<circle class="pulp" style="--i:${i}" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    )
    .join("");
  return `<svg class="cup ${cls}" viewBox="0 0 120 200" aria-hidden="true">
  <defs><clipPath id="${id}"><path d="M18 54H102L93 180Q92 188 84 188H36Q28 188 27 180Z"/></clipPath></defs>
  <path d="M70 50 82 2" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M70 50 82 2" stroke="${deep}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <path d="M18 54H102L93 180Q92 188 84 188H36Q28 188 27 180Z" fill="#ffffff" opacity=".55"/>
  <g clip-path="url(#${id})">
    <g class="liquid">
      <path class="wave" d="M-120 ${top}q15 -7 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V200H-120Z" fill="${liquid}"/>
      <path class="wave slow" d="M-120 ${top + 6}q15 6 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V200H-120Z" fill="${deep}" opacity=".5"/>
      ${pulp}
    </g>
    <path d="M30 60 37 176" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>
  </g>
  <path d="M20 46Q60 2 100 46Z" fill="#fff" opacity=".6"/><path d="M20 46Q60 2 100 46" fill="none" stroke="#fff" stroke-width="2"/>
  <rect x="12" y="44" width="96" height="11" rx="5.5" fill="#fff"/>
  ${label ? `<text x="60" y="132" text-anchor="middle" class="cup-label">${label}</text>` : ""}
</svg>`;
}

export const PEACH = {
  liquid: "#ffb08a",
  deep: "#ff8a6b",
  bits: [[46, 110, 7, "#ffd9b8"], [72, 136, 9, "#ffcaa4"], [52, 160, 8, "#ffe2c9"], [80, 98, 6, "#ffd9b8"]],
};
export const RUBY = {
  liquid: "#d8305a",
  deep: "#a8123f",
  bits: [[44, 112, 4, "#ffc2cb"], [60, 128, 4, "#ffd9dd"], [76, 108, 4, "#ffc2cb"], [52, 156, 4, "#ffd9dd"], [72, 162, 4, "#ffc2cb"], [66, 144, 4, "#ffe6e8"]],
};
export const LEMON = {
  liquid: "#ffe08a",
  deep: "#f5bf4a",
  bits: [[46, 122, 8, "#fff3c4"], [76, 150, 9, "#fff3c4"]],
};

// The parts of a case, in her STAR order (the letters themselves are never shown): context (the challenge and her role, each [heading, lead line, text]),
// steps (A, each [title, text, lead line]), a trade-off chain, outcome (R).
export const context = (cards) =>
  `<div class="ctx">${cards.map(([h, lead, text]) => `<div><h4>${h}</h4><p class="ctx-lead">${lead}</p><p>${text}</p></div>`).join("")}</div>`;

export const steps = (items) =>
  `<p class="acts-cap">${L.a}</p><ol class="steps n${items.length}">${items
    .map(([k, v, lead]) => `<li><b>${k}</b>${lead ? `<em class="step-lead">${lead}</em>` : ""}<span>${v}</span></li>`)
    .join("")}</ol>`;

export const tradeoff = (t) => `<div class="trade" data-reveal>
  <p class="trade-h"><b>${t.n}</b><span>${t.title}</span></p>
  <div class="trade-row">
    <div class="trade-step"><h5>${t.steps[0][0]}</h5><p>${t.steps[0][1]}</p></div>
    <i aria-hidden="true">→</i>
    <div class="trade-step trade-basis"><h5>${t.steps[1][0]}</h5>${t.measures.map(([name, text]) => `<div><b>${name}</b><p>${text}</p></div>`).join("")}</div>
    <i aria-hidden="true">→</i>
    <div class="trade-step"><h5>${t.steps[2][0]}</h5><p>${t.steps[2][1]}</p></div>
  </div>
  <p class="trade-take">${t.take}</p>
</div>`;

export const outcome = (text) =>
  `<div class="outcome"><h4>${L.r}</h4><p>${text}</p></div>`;

// Numbered points after a case's drawing: [title, [paragraph, ...]].
export const points = (items) =>
  `<ol class="steps points n${items.length}">${items.map(([k, paras]) => `<li><b>${k}</b>${paras.map((p) => `<span>${p}</span>`).join("")}</li>`).join("")}</ol>`;

// Numbers count up once when they scroll into view.
export const count = (to, decimals = 0) =>
  `<span class="count" data-to="${to}" data-decimals="${decimals}">${to.toFixed(decimals)}</span>`;

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function runCount(el) {
  const to = Number(el.dataset.to),
    d = Number(el.dataset.decimals);
  if (still()) return;
  const t0 = performance.now();
  const frame = (now) => {
    const k = Math.min(1, (now - t0) / 1300),
      e = 1 - Math.pow(1 - k, 4);
    el.textContent = (to * e).toFixed(d);
    if (k < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// Adds .in to every [data-reveal] block as it enters the reading panel.
export function reveal(root, scroller) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.classList.add("in");
        e.target.querySelectorAll(".count").forEach(runCount);
        e.target.dispatchEvent(new CustomEvent("revealed"));
      }
    },
    { root: scroller, threshold: 0.18, rootMargin: "0px 0px -4% 0px" },
  );
  root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
  return io;
}
