import { reels, two, notes, hung } from "../expression.js";

export { mount } from "../expression.js";

// English kind, line, likes and breakdown for the three notes, in the same order as the Chinese page.
const english = [
  ["Film & TV analysis", "Turning the details and metaphors of a film into a trail of explanations readers want to follow.", "7,734 likes", "Posted on the film's fourth day in cinemas, as word of mouth spread and more viewers went looking for explanations. The cover uses the film's most recognizable tiptoe shot, so it stands out in the feed; ten numbered points, each with its own heading, are easy to skim and save; each runs from a specific scene to a real-world gender issue, giving viewers an <span class=\"nw\">\"oh, that's why\"</span> moment. The two parts drew similar likes: the first carried readers on to the second."],
  ["Emotional resonance", "Tracing how \"summer\" changes meaning between school years and working life, in vivid, finely observed writing that strikes a chord.", "6,322 likes", "Posted in August, at graduation, it voices how students abroad feel as they finish and start work. Two paragraphs mirror each other: cicadas, unfinished holiday homework and Anohana rewatched every August, memories a generation shares; then projects, meetings, Q3 in the OKRs and the year-end review. Readers find themselves in both. Under three hundred characters, it fits on one screen, and a closing question leaves the reader to answer."],
  ["Everyday observation", "Starting from a painting of the very gallery it hangs in, it joins one place's then and now.", "2,624 likes", "The title says only that a curator's small idea was charming, not what it was, so readers tap to find out. The cover gives the answer: the painted gallery and the real one side by side, clear without a word, so the text needs one line and lands on a light feeling. Location tags let anyone who has been to the Scottish National Gallery, or plans to go, find the post and look for the painting."],
];

export const tabs = [
  ["writing", "Writing"],
  ["photography", "Photography"],
];

export const html = `
<header class="cover cover-photo">
  <p class="kicker">Writing & Photography</p>
  <h2>Writing and photography are how I express myself&nbsp;too.</h2>
  <p class="lede">Notice the details, shape the story, find what resonates.</p>
  <div class="line" aria-hidden="true">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none"><path d="M0 6Q400 74 800 6" fill="none" vector-effect="non-scaling-stroke"/></svg>
    ${hung.map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">Selected popular posts</h3>
  <p class="lede">Published in Chinese on my personal RedNote account.</p>
  <div class="notes">${notes.map(([img], i) => { const [t, p, like, did] = english[i]; return `<article class="note" data-reveal><figure><img src="/img/${img}.webp" alt="Cover of a post: ${t}" loading="lazy"></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><p class="did"><b>Breakdown</b>${did}</p></div></article>`; }).join("")}</div>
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
