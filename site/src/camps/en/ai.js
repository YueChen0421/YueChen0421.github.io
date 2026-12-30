import { belt, frameArt, filmReels } from "../ai.js";

export { mount } from "../ai.js";

// The English page shows the two episodes that have an English cut.
const films = [
  ["EP02", "ep02-en", "Learned Helplessness", "You're Not Lazy. You Just Think Trying Won't Work", 6],
  ["EP01", "ep01-en", "Breakup Withdrawal", "Why Do You Still Miss Your Ex?", 6],
];

const frames = [
  ["Topic and evidence", "Start from what viewers find confusing; check the research sources."],
  ["Bilingual script", "Lock the on-screen text; rewrite the English for its own context."],
  ["Subtitle test cut", "Subtitles and music only, to test the reading pace first."],
  ["Shots and components", "Fix the still frames first, then build visuals from reusable parts."],
  ["Bilingual QA", "Check sampled frames; a person watches both versions in full."],
  ["Data review", "Find problems by where viewers drop off; write the rules back."],
];

export const tabs = [
  ["appeals", "Review appeals"],
  ["science", "Why You Feel"],
];

export const html = `
<header class="cover cover-ai">
  <p class="kicker">My Toolkit</p>
  <h2>Building AI into the process, so experience can be reused.</h2>
  <p class="lede">My focus is breaking tasks down, structuring rules, handing files between steps and checking quality, so that each output can move reliably to the next step.</p>
  <p class="masked">Business figures below have been de-identified.</p>
  ${belt}
</header>

<section id="appeals" class="sec flow-sec">
  <div class="flow-head"><div>
    <p class="kicker">Workflow 01 / Goodme Technology · Operations efficiency</p>
    <h3 class="big">Negative-review appeals: from one by one to batches.</h3></div></div>
  <p>Food-delivery platforms let stores appeal negative reviews that break platform rules. I organized the most common appeal scenarios across 13,000+ stores nationwide into 10 rule types and built a Codex skill to classify reviews and draft the appeal text, cutting repeated reading and rewording.</p>
  <ol class="stations" data-reveal>
    <li><b>Input reviews</b><p>Keep the original wording and organize the input record by record.</p><em>Input: review sheet</em></li>
    <li><b>Classify by rule</b><p>Match each scenario to an appeal type and its wording requirements.</p><em>Built: 10 rule types</em></li>
    <li><b>Draft in batches</b><p>Generate the matching reasons and export a structured sheet.</p><em>Output: drafts for review</em></li>
    <li class="human"><b>Human check</b><p>Decide whether to appeal based on order and store evidence.</p><em>Key gate: fact check</em></li>
  </ol>
  <div class="demo" data-reveal>
    <div class="demo-in"><p class="demo-cap">INPUT · A negative review</p><p class="quote">"They promised a co-branded paper bag, but the store said it was packed and they'd run out. Ridiculous."</p><button class="run">Run the skill <span>▸</span></button></div>
    <div class="demo-out"><p class="demo-cap">OUTPUT · Appeal in the Meituan back end</p><dl>
      <div><dt>Scenario</dt><dd>Big co-branded promotion · paper bags ran out</dd></div>
      <div><dt>Type</dt><dd>Not the merchant's fault: head-office campaign rules set the bag limit</dd></div>
      <div><dt>Appeal text</dt><dd>The co-branded paper bag was a limited gift, and the Mini Program campaign page said in advance that supplies were limited. The number of bags was set by the brand's campaign rules, not by the store's service, so we ask for this review to be removed.</dd></div></dl></div>
  </div>
  <div class="pair"><div><h4>What I contributed</h4><p>I turned business experience into rules and input and output formats, so that AI applies one standard across a whole batch of records.</p></div>
  <div><h4>Quality judgment</h4><p>Generated reasons are only drafts. The facts behind each review are checked and the evidence completed before deciding what to submit.</p></div></div>
  <div class="watch" data-reveal>
    <div class="watch-copy">
      <p class="kicker">Monitoring and feedback</p>
      <h4>Beyond handling negative reviews: turning them into feedback stores can use.</h4>
      <p>Alongside the appeal skill, I set up monitoring of frequent negative reviews and a feedback loop to stores. I regularly pulled recent negative reviews and had AI summarize the most common issues and the categories they clustered in. I then analyzed the summary, added my own channel experience, and wrote it up as a weekly report that stores could read in their store-side system.</p>
      <ol class="loop">
        <li><b>Filter</b>Pull all recent negative reviews</li>
        <li><b>Summarize</b>AI groups frequent issues by category</li>
        <li><b>Analyze</b>Combine the summary with channel experience</li>
        <li><b>Feed back</b>Send a weekly report to stores</li>
      </ol>
    </div>
    <div class="report" aria-hidden="true">
      <p class="report-cap"><b>Weekly store review report</b><span>Illustrative</span></p>
      <div class="rbar" style="--w:92%"><span>Top issue 01</span><i></i></div>
      <div class="rbar" style="--w:64%"><span>Top issue 02</span><i></i></div>
      <div class="rbar" style="--w:41%"><span>Top issue 03</span><i></i></div>
      <p class="report-tip"><b>Notes for stores</b><i></i><i></i><i></i></p>
    </div>
  </div>
</section>

<section id="science" class="sec flow-sec film-sec">
  <div class="flow-head"><div>
    <p class="kicker">Workflow 02 / Personal project · AI science explainers</p>
    <h3 class="big">Why You Feel 人类观察员</h3></div>
    <p class="num">2<small>languages, one set of visuals</small></p></div>
  <p>Each episode starts from an everyday puzzle and runs through research, script, subtitles, visuals and review. I make it with Claude; the Chinese and English versions share the visuals and are adapted for RedNote and YouTube.</p>
${filmReels(films, { kicker: "The Finished Films", lede: "Each episode runs about three minutes with no voiceover; the text moves with the picture. A few frames from the English cuts of two episodes.", prev: "Previous frame", next: "Next frame", strip: ": frames, scroll sideways", frame: ", frame" })}
  <div class="film" data-reveal>
    ${frames.map(([t, p], i) => `<figure style="--i:${i}"><svg viewBox="0 0 160 92" aria-hidden="true">${frameArt[i]}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`).join("")}
  </div>
  <p class="film-loop"><span>Each stage runs in its own chat, with this episode's files carrying the context</span><span>Review → update skills and topic pool → next episode ↺</span></p>
  <div class="branch" data-reveal>
    <p class="b-tag t1"><b>01</b>One script</p><p class="b-tag t2"><b>02</b>One set of visuals</p><p class="b-tag t3"><b>03</b>Two versions</p>
    <ul class="b-card c1"><li>Research basis</li><li>Screen-by-screen script</li></ul>
    <svg class="b-link" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path class="h" d="M0 50H60" vector-effect="non-scaling-stroke"/><path class="v" d="M30 0V100" vector-effect="non-scaling-stroke"/></svg>
    <ul class="b-card c2"><li>Shared visuals</li><li>Timeline</li></ul>
    <svg class="b-fork" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path class="h" d="M0 50C30 50 30 23 60 23M0 50C30 50 30 77 60 77" vector-effect="non-scaling-stroke"/><path class="v" d="M30 0V100" vector-effect="non-scaling-stroke"/></svg>
    <ul class="b-out"><li>Chinese<em>RedNote</em></li><li>English<em>YouTube</em></li></ul>
  </div>
  <div class="share"><p><b>I own</b>Topic choice, evidence checks, editorial calls, review and direction</p><p><b>AI handles</b>First drafts, engineering and components, batch checks and records</p></div>
  <div class="trio"><div><h4>Move rework earlier</h4><p>I watch the subtitle test cut on a phone first, to confirm it reads well and flows, before investing in visuals and the full render.</p></div>
  <div><h4>One source for every version</h4><p>A screen-by-screen script sheet locks the text; both languages share the visuals, with subtitles and titles adapted to each.</p></div>
  <div><h4>Let AI's lessons stay</h4><p>Working methods, mistakes and series settings go into files and skills, so the next episode needs less re-tuning.</p></div></div>
</section>`;
