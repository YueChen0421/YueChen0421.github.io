import "./style.css";
import "./reader.css";
import { categories, themes } from "./content.js";
import { createIsland } from "./island.js";
import { ForestAudio } from "./audio.js";
import { reveal } from "./camps/kit.js";
import { en } from "./lang.js";
import { fitHeadings, typeset } from "./typeset.js";
import * as business from "./camps/business.js";
import * as ai from "./camps/ai.js";
import * as expression from "./camps/expression.js";
import * as global from "./camps/global.js";
import * as practice from "./camps/practice.js";
import * as about from "./camps/about.js";
import * as businessEn from "./camps/en/business.js";
import * as aiEn from "./camps/en/ai.js";
import * as expressionEn from "./camps/en/expression.js";
import * as globalEn from "./camps/en/global.js";
import * as practiceEn from "./camps/en/practice.js";
import * as aboutEn from "./camps/en/about.js";

const pages = en
  ? { business: businessEn, ai: aiEn, expression: expressionEn, global: globalEn, practice: practiceEn, about: aboutEn }
  : { business, ai, expression, global, practice, about };
const say = en
  ? {
      about: "About Me",
      map: "Map: ",
      roam: "Click to walk · drag to look around · step into a ring to read",
      arrived: "Arrived · ",
      going: "Heading to · ",
      next: "Next",
      explore: "Explore the island",
      soundOn: "Turn on ambient sound",
      soundOff: "Turn off ambient sound",
    }
  : {
      about: "关于我",
      map: "地图：",
      roam: "点击地面行走 · 拖动环顾 · 走进光圈看内容",
      arrived: "已抵达 · ",
      going: "正在走向 · ",
      next: "下一站",
      explore: "逛逛小岛",
      soundOn: "开启环境音",
      soundOff: "关闭环境音",
    };
const $ = (id) => document.getElementById(id),
  visited = new Set(),
  audio = new ForestAudio(),
  work = $("work"),
  scroller = $("reader-scroll"),
  tabs = $("reader-tabs");
let island,
  open = null,
  unmount = null,
  observer = null,
  pendingAnchor = null,
  toastTimer;

$("camp-total").textContent = String(categories.length).padStart(2, "0");
$("category-nav").innerHTML = `<button data-about style="--c:#23302d"><i></i>${say.about}</button>`;
categories.forEach((c, i) => {
  const label = document.createElement("button");
  label.className = "camp-label";
  label.dataset.camp = i;
  label.style.setProperty("--c", c.color);
  label.innerHTML = `<i></i><span><b>${c.short}</b>${c.name}</span>`;
  $("camp-labels").append(label);
  const nav = document.createElement("button");
  nav.dataset.camp = i;
  nav.style.setProperty("--c", c.color);
  nav.innerHTML = `<i></i>${c.name}`;
  $("category-nav").append(nav);
  const dot = document.createElement("button");
  dot.className = "map-site";
  dot.dataset.camp = i;
  dot.style.left = `${50 + (c.arrival[0] / 28) * 100}%`;
  dot.style.top = `${50 + (c.arrival[1] / 28) * 100}%`;
  dot.style.setProperty("--c", c.color);
  dot.setAttribute("aria-label", `${say.map}${c.name}`);
  $("map-sites").append(dot);
});
$("entries").innerHTML = pages.about.transfer
  .map((t) => `<button data-camp-goto="${t.to}" style="--c:${t.color}"><i></i>${t.entry}</button>`)
  .join("");

function toast(text) {
  clearTimeout(toastTimer);
  $("toast").textContent = text;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => ($("toast").hidden = true), 3600);
}
function begin() {
  document.body.classList.add("exploring");
  $("welcome").setAttribute("inert", "");
  $("walk-status").textContent = say.roam;
}
function scrollToAnchor(id, smooth) {
  const top =
    id === "top" ? 0 : $(id).offsetTop - (innerWidth > 700 ? 14 : 8);
  scroller.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
}
function markTab() {
  work.classList.toggle("scrolled", scroller.scrollTop > 40);
  const list = [...tabs.children];
  if (!list.length) return;
  const line = scroller.scrollTop + scroller.clientHeight * 0.35;
  const current = list.filter((b) => $(b.dataset.goto).offsetTop <= line).at(-1);
  list.forEach((b) => b.setAttribute("aria-current", String(b === current)));
  current?.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function closeWork() {
  if (!open) return;
  open = null;
  unmount?.();
  observer.disconnect();
  scroller.replaceChildren();
  history.replaceState(null, "", location.pathname);
  work.hidden = true;
  document.body.classList.remove("panel-open");
  document
    .querySelectorAll("#category-nav button")
    .forEach((b) => b.classList.remove("active"));
  island?.unfocus();
}
function show(id) {
  const page = pages[id],
    index = categories.findIndex((c) => c.id === id),
    next = index < 0 ? categories[0] : categories[(index + 1) % categories.length];
  open = id;
  unmount?.();
  observer?.disconnect();
  work.dataset.camp = id;
  tabs.innerHTML = page.tabs
    .map(([anchor, name]) => `<button data-goto="${anchor}">${name}</button>`)
    .join("");
  // About ends by sending the visitor out to the island; each camp ends at the next camp.
  const tail =
    id === "about"
      ? `<button class="next-camp" style="--nc:#345e50" data-roam><span>${say.next}<b>${say.explore}</b></span><span>→</span></button>`
      : `<button class="next-camp" style="--nc:${next.color}" data-next="${next.id}"><span>${say.next}<b>${next.name}</b></span><span>→</span></button>`;
  scroller.innerHTML = page.html + tail;
  typeset(scroller);
  history.replaceState(null, "", `#${id}`);
  work.hidden = false;
  document.body.classList.add("panel-open");
  unmount = page.mount(scroller);
  fitHeadings(scroller);
  observer = reveal(scroller, scroller);
  scrollToAnchor(pendingAnchor ?? "top", false);
  pendingAnchor = null;
  markTab();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches)
    scroller.querySelectorAll("svg").forEach((s) => s.pauseAnimations());
}
// Headings are fitted to the column, so they are fitted again when it changes width or the heading face arrives.
let fittedWidth = 0;
new ResizeObserver(() => {
  if (!open || scroller.clientWidth === fittedWidth) return;
  fittedWidth = scroller.clientWidth;
  fitHeadings(scroller);
}).observe(scroller);
document.fonts.addEventListener("loadingdone", () => open && fitHeadings(scroller));
function openCamp(i) {
  begin();
  visited.add(i);
  show(categories[i].id);
  island?.focus(i);
  $("visited-count").textContent = String(visited.size).padStart(2, "0");
  document.querySelectorAll("[data-camp]").forEach((b) => {
    const idx = Number(b.dataset.camp);
    b.classList.toggle("visited", visited.has(idx));
    b.classList.toggle("active", idx === i);
  });
  $("walk-status").textContent = say.arrived + categories[i].short;
}
function navigate(i, anchor = null) {
  begin();
  if (open === categories[i].id) {
    scrollToAnchor(anchor ?? "top", true);
    return;
  }
  closeWork();
  pendingAnchor = anchor;
  if (!island) {
    openCamp(i);
    return;
  }
  $("walk-status").textContent = say.going + categories[i].short;
  island.travelTo(i);
}
document.addEventListener("click", (e) => {
  const camp = e.target.closest("button[data-camp]"),
    jump = e.target.closest("[data-camp-goto]"),
    anchor = e.target.closest("[data-goto]"),
    next = e.target.closest("[data-next]");
  if (e.target.closest("[data-about]")) showAbout();
  else if (e.target.closest("[data-roam]")) {
    closeWork();
    island?.overview();
  } else if (camp) navigate(Number(camp.dataset.camp));
  else if (jump) {
    const [id, at] = jump.dataset.campGoto.split(":");
    navigate(categories.findIndex((c) => c.id === id), at);
  } else if (next) navigate(categories.findIndex((c) => c.id === next.dataset.next));
  else if (anchor) scrollToAnchor(anchor.dataset.goto, true);
});
scroller.addEventListener("scroll", markTab, { passive: true });
$("explore").addEventListener("click", begin);
$("featured").addEventListener("click", () => jumpTo(categories.findIndex((c) => c.id === "business")));
$("close-work").addEventListener("click", closeWork);
function showAbout() {
  begin();
  island?.stop();
  closeWork();
  show("about");
  document
    .querySelectorAll("#category-nav [data-about]")
    .forEach((b) => b.classList.add("active"));
}
$("overview").addEventListener("click", () => {
  closeWork();
  island?.overview();
});
$("home").addEventListener("click", () => {
  closeWork();
  island?.stop();
  island?.overview();
  document.body.classList.remove("exploring");
  $("welcome").removeAttribute("inert");
});
const help = $("help-dialog");
$("help").addEventListener("click", () => {
  island?.stop();
  help.showModal();
});
$("close-help").addEventListener("click", () => help.close());
$("help-done").addEventListener("click", () => help.close());
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !help.open) closeWork();
});
document.querySelectorAll(".theme-picker button").forEach((b) =>
  b.addEventListener("click", () => {
    const id = b.dataset.theme;
    document.body.dataset.theme = id;
    document.documentElement.style.setProperty("--accent", themes[id].accent);
    document
      .querySelectorAll(".theme-picker button")
      .forEach((btn) => btn.setAttribute("aria-pressed", String(btn === b)));
    $("theme-english").textContent = themes[id].english;
    $("theme-caption").textContent = themes[id].caption;
    island?.setTheme(id);
    audio.setNight(id === "ocean");
  }),
);
$("sound").addEventListener("click", async () => {
  const enabled = await audio.toggle();
  $("sound").setAttribute("aria-pressed", String(enabled));
  $("sound").setAttribute("aria-label", enabled ? say.soundOff : say.soundOn);
  $("sound-waves").setAttribute(
    "d",
    enabled ? "M15 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14" : "m16 9 5 6m0-6-5 6",
  );
});
document.addEventListener("visibilitychange", () => {
  if (audio.context) {
    if (document.hidden) audio.context.suspend();
    else if (audio.enabled) audio.context.resume();
  }
});
document.querySelectorAll(".touch-pad button").forEach((b) => {
  const [x, z] = b.dataset.dir.split(",").map(Number);
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    begin();
    island?.setTouchDirection(x, z);
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    b.addEventListener(event, () => island?.setTouchDirection(0, 0));
});
try {
  island = createIsland($("world"), {
    onReady: () => {
      $("loading").classList.add("loaded");
      setTimeout(() => ($("loading").hidden = true), 800);
    },
    onArrive: openCamp,
    onLeave: () => {
      if (open && open !== "about") closeWork();
    },
    onMove: () => {
      begin();
      closeWork();
    },
    onBoundary: toast,
  });
} catch (error) {
  console.error(error);
  $("loading").hidden = true;
  $("fallback").hidden = false;
  $("camp-labels").hidden = true;
}

// The language switch keeps the open camp: /#business <-> /en/#business.
// A pick is remembered, and the root page then stops sending non-Chinese browsers to /en/.
document.querySelectorAll(".lang a").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.setItem("lang", a.lang);
    if (a.getAttribute("aria-current") !== "page") location.href = a.getAttribute("href") + location.hash;
  }),
);
// Opening a camp directly puts the walker in its ring, which opens the page.
function jumpTo(i) {
  begin();
  if (island) island.placeAt(i);
  else openCamp(i);
}
const start = location.hash.slice(1);
if (start === "about") showAbout();
else if (categories.some((c) => c.id === start)) jumpTo(categories.findIndex((c) => c.id === start));
