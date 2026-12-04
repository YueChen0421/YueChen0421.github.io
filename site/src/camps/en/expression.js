import { profile } from "../../content.js";
import { reels, two, notes, hung } from "../expression.js";

export { mount } from "../expression.js";

// English titles and lines for the four notes, in the same order; like counts and links come from the Chinese page.
const english = [
  ["Barbie: A Close Reading of Its Details and Metaphors", "Turning the details of a film into a trail of explanations readers want to follow.", "7,734 likes"],
  ["“Summer Will Never Turn Into a Holiday to Rescue Me Again”", "Starting from summers that are no longer holidays, it turns the pace of working life after graduation into something peers recognize.", "6,322 likes"],
  ["Charmed by a Curator's Little Touch", "Starting from a painting of the very gallery it hangs in, it joins one place's then and now.", "2,624 likes"],
  ["Going Back Is Like Searching the River for a Sword Long Gone", "Starting from a personal feeling, it lets place, memory and emotion form a story readers can feel.", "660 likes"],
];

export const tabs = [
  ["writing", "Writing"],
  ["photography", "Photography"],
];

export const html = `
<header class="cover cover-photo">
  <p class="kicker">Writing & Photography</p>
  <h2>Writing and photography<br>are how I express myself too.</h2>
  <p class="lede">Notice the details, shape the story, find what resonates.</p>
  <div class="line" aria-hidden="true">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none"><path d="M0 6Q400 74 800 6" fill="none" vector-effect="non-scaling-stroke"/></svg>
    ${hung.map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">Four posts</h3>
  <p class="lede">Published in Chinese on my personal RedNote account.</p>
  <div class="notes">${notes.map(([img, , , , url], i) => { const [t, p, like] = english[i]; return `<a class="note" data-reveal href="${url.replace(/&/g, "&amp;")}" target="_blank" rel="noopener noreferrer"><figure><img src="/img/${img}.webp" alt="Cover of “${t.replace(/[“”]/g, "")}”" loading="lazy"><i aria-hidden="true">↗</i></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><span class="open">Read on RedNote (in Chinese) <b>↗</b></span></div></a>`; }).join("")}</div>
  <a class="more" href="${profile.xhs}" target="_blank" rel="noopener noreferrer">RedNote · 三向箔 <span>↗</span></a>
</section>
<section id="photography" class="sec sec-photo">
  <p class="kicker">Photography</p>
  <h3 class="big">Narrative photography</h3>
  <p class="lede">I love street and documentary photography: the warmth of everyday life in light and shadow, and the way busy people each find their place in a city. Each series follows time, walking and mood as one line to look along.</p>
  <div class="reels">${reels.map(([key, , en, n], r) => `
    <article class="reel" data-reveal>
      <header>
        <b>${two(r + 1)}</b>
        <h4>${en}</h4>
        <p class="reel-nav"><button class="prev" aria-label="${en}: previous photo" disabled>←</button><span><i>01</i> / ${two(n)}</span><button class="next" aria-label="${en}: next photo">→</button></p>
      </header>
      <div class="strip" tabindex="0" aria-label="${en} series, scroll sideways">${Array.from({ length: n }, (_, i) => `<figure><img src="/img/photos/${key}${i + 1}.webp" width="1440" height="960" alt="${en} ${i + 1}" loading="lazy" decoding="async" draggable="false"></figure>`).join("")}</div>
    </article>`).join("")}
  </div>
  <p class="thread"><span>Time</span><span>Walking</span><span>Mood</span></p>
</section>`;
