import { count } from "../kit.js";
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
  <h2>Building AI into the process,<br>so experience can be reused.</h2>
  <p class="lede">My focus is breaking tasks down, structuring rules, handing files between steps and checking quality, so that each output can move reliably to the next step.</p>
  ${belt}
</header>

<section id="appeals" class="sec flow-sec">
  <div class="flow-head"><div>
    <p class="kicker">Workflow 01 / Goodme Technology · Operations efficiency</p>
    <h3 class="big">Negative-review appeals:<br>from one by one to batches.</h3></div>
    <p class="num" data-reveal>${count(10)}<small>scenario rules</small></p></div>
  <p>Food-delivery platforms let stores appeal negative reviews that break platform rules. I organized the most common appeal scenarios into 10 rule types and built a Codex skill to classify reviews and draft the appeal text, cutting repeated reading and rewording.</p>
  <ol class="stations" data-reveal>
    <li><b>Input reviews</b><p>Keep the original wording and organize the input record by record.</p><em>Input: review sheet</em></li>
    <li><b>Classify by rule</b><p>Match each scenario to an appeal type and its wording requirements.</p><em>Built: 10 rule types</em></li>
    <li><b>Draft in batches</b><p>Generate the matching reasons and export a structured sheet.</p><em>Output: drafts for review</em></li>
    <li class="human"><b>Human check</b><p>Decide whether to appeal, based on order and store evidence.</p><em>Key gate: fact check</em></li>
  </ol>
  <div class="demo" data-reveal>
    <div class="demo-in"><p class="demo-cap">INPUT · Illustrative</p><p class="quote">"Couldn't redeem it at the store and had to order again."</p><button class="run">Run the skill <span>▸</span></button></div>
    <div class="demo-out"><p class="demo-cap">OUTPUT · Illustrative review fields</p><dl>
      <div><dt>Scenario</dt><dd>Coupon use / redemption</dd></div>
      <div><dt>To check</dt><dd>The coupon's eligible stores, validity and actual redemption record</dd></div>
      <div><dt>Action</dt><dd>After checking the evidence, appeal or pass it on for service improvement</dd></div></dl></div>
  </div>
  <p class="src-note">Source material: review sheets, exported appeal drafts and CV records. The example hides store, customer and order details; the human check is the review gate kept at handover.</p>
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
    <h3 class="big">Why You Feel<br>人类观察员</h3></div>
    <p class="num">2<small>languages, one set of visuals</small></p></div>
  <p>Each episode starts from an everyday puzzle and runs through research, script, subtitles, visuals and review. I make it with Claude; the Chinese and English versions share the visuals and are adapted for RedNote and YouTube.</p>
${filmReels(films, { kicker: "The Finished Films", lede: "Each episode runs about three minutes with no voiceover; the text moves with the picture. A few frames from the English cuts of two episodes.", prev: "Previous frame", next: "Next frame", strip: ": frames, scroll sideways", frame: ", frame" })}
  <div class="film" data-reveal>
    ${frames.map(([t, p], i) => `<figure style="--i:${i}"><svg viewBox="0 0 160 92" aria-hidden="true">${frameArt[i]}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`).join("")}
  </div>
  <p class="film-loop"><span>Each stage runs in its own chat, with this episode's files carrying the context</span><span>Review → update skills and topic pool → next episode ↺</span></p>
  <div class="branch" data-reveal>
    <p>Research basis<br>+ screen-by-screen script</p><i></i><p>Shared visuals<br>+ timeline</p>
    <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C34 50 24 22 60 22M0 50C34 50 24 78 60 78" vector-effect="non-scaling-stroke"/></svg>
    <div><p>Chinese<em>RedNote</em></p><p>English<em>YouTube</em></p></div>
  </div>
  <div class="share"><p><b>I own</b>Topic choice, evidence checks, editorial calls, review and direction</p><p><b>AI handles</b>First drafts, engineering and components, batch checks and records</p></div>
  <div class="trio"><div><h4>Move rework earlier</h4><p>I watch the subtitle test cut on a phone first, to confirm it reads well and flows, before investing in visuals and the full render.</p></div>
  <div><h4>One source for every version</h4><p>A screen-by-screen script sheet locks the text; both languages share the visuals, with subtitles and titles adapted to each.</p></div>
  <div><h4>Let AI's lessons stay</h4><p>Working methods, mistakes and series settings go into files and skills, so the next episode needs less re-tuning.</p></div></div>
</section>`;
