import { fieldMap, dayStrip } from "../global.js";

export { mount } from "../global.js";

export const tabs = [
  ["bierzo", "El Bierzo"],
  ["beyond", "Beyond the field"],
];

export const html = `
<header class="cover cover-globe">
  <canvas class="globe" aria-hidden="true"></canvas>
  <p class="kicker">Global Perspective</p>
  <h2>Understand local conditions, see the reasons behind&nbsp;choices.</h2>
  <p class="lede">Through interdisciplinary study in the UK and fieldwork in El Bierzo, Spain, I developed a way of understanding different cultures and needs. Visiting mining communities with a cross-cultural team, I used interviews, observation and filming to map residents' different concerns about jobs, health and the environment. The experience made me pay closer attention to local living conditions and interests, and gave me experience in user research, communication and collaboration for different&nbsp;markets.</p>
</header>
<section id="bierzo" class="sec sec-ask" data-reveal>
  <p class="kicker">El Bierzo, Spain</p>
  <h3 class="ask"><span>One industrial transition:</span><span>what matters to different people?</span></h3>
  <figure class="field-land"><img src="/img/photos/bierzo-land.webp" width="1440" height="960" alt="Red hills of El Bierzo" loading="lazy" decoding="async"></figure>
</section>
<section class="sec sec-field">
  <p class="kicker">Field Research · El Bierzo, Spain</p>
  <h3 class="big">Into mining communities, finding the different stakes in the&nbsp;transition.</h3>
  <div class="frows">
    <article class="frow" data-reveal>
      <figure><img src="/img/photos/bierzo-team.webp" width="1440" height="960" alt="A group photo in a vineyard during the fieldwork" loading="lazy" decoding="async"></figure>
      <div><b class="num">01</b><h4>Cross-cultural collaboration and research preparation</h4><p>As the only Chinese member of a six-person research team, I helped organize and write the materials prepared before the fieldwork, and learned basic Spanish before we left, so I could enter the local community and talk with people&nbsp;there.</p></div>
    </article>
    <article class="frow" data-reveal>
      <figure class="collage"><img src="/img/photos/bierzo-hall.webp" width="800" height="1200" alt="Inside a tall industrial building" loading="lazy" decoding="async"><img src="/img/photos/bierzo-cellar.webp" width="1200" height="800" alt="A local wine cellar" loading="lazy" decoding="async"><img src="/img/photos/bierzo-sign.webp" width="1200" height="800" alt="A village restaurant sign: home cooking and tapas" loading="lazy" decoding="async"></figure>
      <div><b class="num">02</b><h4>Understanding a place through different groups'&nbsp;accounts</h4><p>Our interviews covered residents, retired miners, local entrepreneurs and others. I paid attention to how they described the effect of the industry's changes on their own lives and, together with what we observed on site, worked out the different interests behind the same issue, rather than explaining local choices from an outsider's view&nbsp;alone.</p></div>
    </article>
    <article class="frow" data-reveal>
      <figure class="fmap-art">${fieldMap({ aria: "Sketch of the story map and the social network map", story: "Story map", extract: "Extractive", care: "Care", tabW: [102, 64], network: "Social network" })}</figure>
      <div><b class="num">03</b><h4>From interview analysis to results the community can&nbsp;use</h4><p>I took part in filming and in organizing the interview material. With the team, I used thematic coding to sum up each group's concerns, then a story map to show how personal experiences connect to the local environment, and a social network map to trace the sustainable development issues that local organizations&nbsp;share.</p><p>In response to the community's request, the team handed over the maps together with a Spanish user guide, so local members can go on to make their own story maps and the research stays in&nbsp;use.</p></div>
    </article>
  </div>
  ${dayStrip({ title: "Field days", sub: "El Bierzo", prev: "Previous photo", next: "Next photo", strip: "Field days, scroll sideways", alts: ["On the bus to the field", "A rest on a walk", "Gathered around an old tree", "A chair by the window and camera bags", "A village courtyard", "An evening gathering"] })}
</section>
<section id="beyond" class="sec stops-sec">
  <p class="kicker">Training and expression</p>
  <h3 class="big">Beyond the field</h3>
  <p class="lede">Two other experiences train the same skill: economics taught me to see trade-offs, and bilingual content has me practice saying one thing another way for different people.</p>
  <div class="stops">
  <article class="stop s-edi" data-reveal>
    <div class="stop-art"><svg viewBox="0 0 240 170" aria-hidden="true"><path d="M120 40V142M92 148h56" class="post"/><g class="beam"><path d="M40 46H200"/><path d="M40 46 22 92H58ZM200 46 182 92h36Z"/><path class="pan" d="M18 92h44q-4 16 -22 16t-22 -16ZM178 92h44q-4 16 -22 16t-22 -16Z"/><circle cx="40" cy="80" r="10" class="w1"/><circle cx="192" cy="82" r="7" class="w2"/><circle cx="208" cy="82" r="7" class="w2"/></g><circle cx="120" cy="40" r="7" class="pin"/></svg></div>
    <div><p class="place"><b>EDINBURGH</b>Economics training</p><h4>Weighing choices, costs and constraints together</h4><p>Training in ecological economics taught me to compare trade-offs under different goals, and to ask, behind a good-looking metric, who gains and who bears the&nbsp;cost.</p></div>
  </article>
  <article class="stop s-bil" data-reveal>
    <div class="stop-art"><div class="sub"><div class="sub-pic"><i></i><i></i><i></i></div><p><span>换一种说法</span><span>Say it another way</span></p></div></div>
    <div><p class="place"><b>BILINGUAL CONTENT</b>Chinese and&nbsp;English</p><h4>Fitting the message to language and&nbsp;platform</h4><p>In my science-explainer workflow, the Chinese and English versions keep the same facts and storyline, while titles, sentence length and wording are adjusted for each and the subtitle reading pace is&nbsp;checked.</p><button class="more" data-camp-goto="ai:science">See the explainer workflow <span>→</span></button></div>
  </article>
  </div>
  <p class="lede close">I want to move into international growth and global user businesses, and keep learning what shapes purchase, understanding and trust in different markets.</p>
</section>`;
