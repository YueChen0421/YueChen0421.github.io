import { reels, two, notes, shots } from "../expression.js";

export { mount } from "../expression.js";

// English kind, line, likes and review for the three notes, in the same order as the Chinese page.
const english = [
  ["Film & TV analysis", "Starting from how audiences felt about the film, turning on-screen details into grounded, easy-to-follow readings of its themes.", "7,734 likes", "I chose a roundup of details and metaphors as the angle, answering viewers' wish to understand the film better after seeing it. Working from specific scenes, I broke the issues the film raises into numbered points, each explained under its own heading, so the reading stays clear and the ideas keep their depth. I split it into two parts with matching titles and structure, making a series that is easy to read, save and&nbsp;share."],
  ["Emotional resonance", "Drawing a shared feeling out of personal experience, giving the abstract anxiety of growing up a concrete form.", "6,322 likes", "I built it on how the meaning of \"summer\" changes, condensing the shift in identity that comes with graduating and starting work into a feeling readers recognize at once. The text sets shared memories such as cicadas and unfinished holiday homework against meetings, OKRs and performance reviews, so readers grasp the gap through familiar details of daily life. It closes on a question, turning a personal feeling into one readers can think through&nbsp;too."],
  ["Everyday observation", "Catching a rare find in an everyday scene, and sharing the surprise through picture and text together.", "2,624 likes", "I made the overlap between the gallery in the painting and the gallery in front of me the core hook, and photographed the painting beside the real room so readers could see the curator's idea at a glance. The title carries the surprise of the discovery; the text adds my own feeling in one line, \"now I'm in the painting too\", and stays short to let the picture tell the story. I also added the gallery's location and art and exhibition topics to make the setting and theme&nbsp;clear."],
];

export const tabs = [
  ["writing", "Writing"],
  ["photography", "Photography"],
];

export const html = `
<header class="cover cover-photo">
  <p class="kicker">Writing & Photography</p>
  <h2>The camera keeps the moment; writing keeps what&nbsp;lasts.</h2>
  <p class="lede">From readings of films and other works to personal essays and city observations, I look for the details worth unpacking and use clear structure and careful writing to strike a chord. In street and documentary photography, I pay attention to light, people and everyday moments, and tell the stories between them through photo series.</p>
  <div class="line" aria-hidden="true">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none"><path d="M0 6Q400 74 800 6" fill="none" vector-effect="non-scaling-stroke"/></svg>
    ${shots.map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/photos/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">Selected popular posts</h3>
  <p class="lede">Published in Chinese on my personal RedNote account.</p>
  <div class="notes">${notes.map(([img], i) => { const [t, p, like, did] = english[i]; return `<article class="note" data-reveal><figure><img src="/img/${img}.webp" alt="Cover of a post: ${t}" loading="lazy"></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><p class="did"><b>Retrospective</b>${did}</p></div></article>`; }).join("")}</div>
</section>
<section id="photography" class="sec sec-photo">
  <p class="kicker">Photography</p>
  <h3 class="big">Narrative photography</h3>
  <p class="lede">I love street and documentary photography: catching the warmth that light gives everyday life, and watching how people and places interact. Around a city or an image, I pair shot sizes and colors and arrange the sequence so that each series tells its story between walking and&nbsp;pausing.</p>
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
  <p class="thread"><span>Walking</span><span>Pausing</span><span>Story</span></p>
</section>`;
