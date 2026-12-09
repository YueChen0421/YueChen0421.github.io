import { fieldMap, dayStrip } from "../global.js";

export { mount } from "../global.js";

export const tabs = [
  ["bierzo", "El Bierzo"],
  ["edinburgh", "Edinburgh"],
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
<section id="edinburgh" class="sec sec-edi">
  <p class="kicker">Learning & Living in Edinburgh</p>
  <h3 class="big">Learning in a different setting, widening how I see a&nbsp;problem.</h3>
  <p class="lede">During my MSc in Ecological Economics at the University of Edinburgh, I completed my courses and research entirely in English and graduated with Distinction. Interdisciplinary training taught me to analyze a problem through economic, social and environmental factors together. Studying and living abroad and working in an international team made me more attentive to how people from different backgrounds express themselves, how they live and what their choices rest on. Together these are my foundation in language, research and collaboration for global&nbsp;business.</p>
  <article class="frow edi" data-reveal>
    <figure class="collage"><img src="/img/photos/edi-graduation.webp" width="960" height="1280" alt="Graduation day outside the hall" loading="lazy" decoding="async"><img src="/img/photos/edi-classroom.webp" width="1440" height="960" alt="A sunlit classroom" loading="lazy" decoding="async"><img src="/img/photos/edi-fieldtrip.webp" width="1440" height="960" alt="A field trip with classmates" loading="lazy" decoding="async"></figure>
    <div class="degree"><p class="school">The University of Edinburgh</p><h4>MSc Ecological Economics</h4><dl><div><dt>Distinction</dt><dd>Degree result</dd></div><div><dt>Top 3%</dt><dd>Programme rank</dd></div></dl></div>
  </article>
  <div class="trio"><div><h4>Academic work in English</h4><p>Coursework, source analysis and research writing were all done in English, and I use English as a working&nbsp;language.</p></div>
  <div><h4>Interdisciplinary analysis</h4><p>Ecological economics studies the economy together with environmental and social questions. It taught me to compare trade-offs under different goals and to ask who gains and who bears the&nbsp;cost.</p></div>
  <div><h4>Cross-cultural adaptation and teamwork</h4><p>I studied and lived independently abroad and completed fieldwork in Spain in a six-person international team, which gave me experience entering unfamiliar settings and working with people from different backgrounds.</p></div></div>
</section>`;
