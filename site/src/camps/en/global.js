import { qsort } from "../global.js";

export { mount } from "../global.js";

export const tabs = [];

export const html = `
<header class="cover cover-globe">
  <canvas class="globe" aria-hidden="true"></canvas>
  <p class="kicker">Global Perspective</p>
  <h2>In a new market,<br>first understand a different choice.</h2>
  <p class="lede">From study in the UK and fieldwork in Spain to bilingual content, I practice putting familiar judgments back into a specific context.</p>
</header>
<section class="sec sec-ask" data-reveal>
  <p class="kicker">A habit of asking why</p>
  <h3 class="ask"><span>The same product,</span><span>the same message,</span><span>a new audience: does it still hold?</span></h3>
  <p class="lede">I want to move into international growth and global user businesses, and keep learning what shapes purchase, understanding and trust in different markets.</p>
</section>
<section class="sec stops">
  <article class="stop s-edi" data-reveal>
    <div class="stop-art"><svg viewBox="0 0 240 170" aria-hidden="true"><path d="M120 40V142M92 148h56" class="post"/><g class="beam"><path d="M40 46H200"/><path d="M40 46 22 92H58ZM200 46 182 92h36Z"/><path class="pan" d="M18 92h44q-4 16 -22 16t-22 -16ZM178 92h44q-4 16 -22 16t-22 -16Z"/><circle cx="40" cy="80" r="10" class="w1"/><circle cx="192" cy="82" r="7" class="w2"/><circle cx="208" cy="82" r="7" class="w2"/></g><circle cx="120" cy="40" r="7" class="pin"/></svg></div>
    <div><p class="place"><b>EDINBURGH</b>Economics training</p><h4>Weighing choices, costs and constraints together</h4><p>Training in ecological economics taught me to compare trade-offs under different goals, and to ask, behind a good-looking metric, who gains and who bears the cost.</p></div>
  </article>
  <article class="stop s-bie" data-reveal>
    <div class="stop-art"><div class="qsort">${qsort}</div></div>
    <div><p class="place"><b>EL BIERZO</b>Field research</p><h4>First listen to how people explain the problem</h4><p>In Spain, I took part in walking interviews and a Q-methodology study, using interviews, coding and network analysis to understand where different groups stand.</p></div>
  </article>
  <article class="stop s-bil" data-reveal>
    <div class="stop-art"><div class="sub"><div class="sub-pic"><i></i><i></i><i></i></div><p><span>换一种说法</span><span>Say it another way</span></p></div></div>
    <div><p class="place"><b>BILINGUAL CONTENT</b>Chinese and English</p><h4>Fitting the message to language and platform</h4><p>In my science-explainer workflow, the Chinese and English versions keep the same facts and storyline, while titles, sentence length and wording are adjusted for each and the subtitle reading pace is checked.</p><button class="more" data-camp-goto="ai:science">See the explainer workflow <span>→</span></button></div>
  </article>
</section>`;
