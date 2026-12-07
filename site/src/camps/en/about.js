export { mount } from "../about.js";

export const transfer = [
  { entry: "Segments & conversion", name: "Acquisition & activation", line: "Design segments, offers and paths together", done: "Matched offers to taste preferences and activity, linking outreach to purchase.", use: "For user activation, win-back and conversion in internet products: find where users get stuck first, then design the incentive, outreach rhythm and landing page.", from: "Taotao", to: "business:peach", color: "#f07a4b" },
  { entry: "Launches & channels", name: "New-product GTM strategy", line: "Fit each local action to one overall goal", done: "Combined channel plans, key shopping dates, platform resources and prices; the launch reached 124% of target.", use: "For consumer-electronics launches: set the lead selling points, pre-sale and launch timing, and coordinate channel prices, resources and stock.", from: "Pomegranate", to: "business:pomegranate", color: "#b3163f" },
  { entry: "Growth tests & ROI", name: "Experiments & judgment", line: "Connect strategy comparisons to cost and return", done: "Compared four stepped prices to set a promotion reference for one price band.", use: "For promotions, membership benefits or market pilots: define groups and metrics, and weigh purchase response, discount cost and overall brand uplift.", from: "the price test", to: "business:pricing", color: "#d99a1c" },
  { entry: "AI content workflows", name: "AI workflow design", line: "Turn repeated work into reusable processes", done: "Rule-based classification with batch drafting; staged bilingual content production.", use: "For operations and content teams: map high-frequency tasks, standardize inputs, outputs and review points, and build templates, components and working rules.", from: "both AI workflows", to: "ai:appeals", color: "#2fa37c" },
];

export const tabs = [];

export const html = `
<header class="cover cover-about">
  <figure><img src="/img/profile.webp" alt="Portrait of Yue Chen"><figcaption>Data analysis to drive decisions; words and a lens to see the world.</figcaption></figure>
  <div><p class="kicker">Who I Am</p>
  <h2>Yue Chen<small>陈越</small></h2>
  <p class="who-role">User perspective / Growth strategy / Product operations</p>
  <p class="lede">Training in economics and interdisciplinary research taught me to break down goals, identify constraints and allocate resources. Product operations internships at RedNote and bilibili showed me how the way content is presented shapes what users choose. Leading several new-product go-to-market growth projects on my own at Goodme Technology, a freshly made tea-drink chain in China, taught me to turn user insight into concrete strategy and drive cross-team work, campaign launches and business reviews.</p>
  <p class="lede">I'm good at turning complex problems into clear judgments and workable plans. Through writing, photography and AI-assisted creation I keep sharpening how I observe and express things, and I turn what works into reusable workflows.</p></div>
</header>
<section class="sec who-two">
  <div><h4>Turning user problems into growth strategy</h4><p>At Goodme Technology, I independently ran new-product projects on the Mini Program. Working across user segmentation, offer and pricing design and channel coordination, I turned business problems into plans that shipped, then adjusted the strategy against the metrics and business targets.</p></div>
  <div><h4>Understanding how content shapes user choices</h4><p>In the sports and outdoors team at RedNote and the premium membership business at bilibili, I weighed content context against funnel conversion to decide which information deserved emphasis and how to present it so people understood it.</p></div>
  <div><h4>Using research to understand differences and trade-offs</h4><p>In fieldwork in Spain for the University of Edinburgh, I combined interviews, viewpoint analysis (Q methodology) and data methods to understand where different groups stood, and built the habit of judging a problem from evidence, constraints and the interests of everyone involved.</p></div>
  <div><h4>Turning repeated tasks into AI workflows</h4><p>I break a task into clear steps and write down the rules, deliverables and review standards before handing it to AI. At Goodme Technology, I turned the rules for appealing negative reviews into a batch copywriting process; for my own science videos, I built a workflow from research and bilingual scripts to visuals and review, so the experience can be reused and the output stays consistent.</p></div>
</section>
<section class="sec sec-transfer">
  <p class="kicker">Where I Can Contribute</p>
  <h3 class="big">Bringing proven skills<br>to a new business.</h3>
  <div class="transfers">${transfer.map((t, i) => `<article class="transfer" style="--c:${t.color}" data-reveal><div class="t-have"><b>0${i + 1}</b><p class="t-tag">Transferable skill</p><h4>${t.name}</h4><p class="t-line">${t.line}</p><p class="t-tag">What I've done</p><p>${t.done}</p><button class="more" data-camp-goto="${t.to}">See ${t.from} <span>→</span></button></div><svg class="bridge" viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q30 -18 60 34" vector-effect="non-scaling-stroke"/></svg><div class="t-use"><p class="t-tag">Where it applies in a new business</p><p>${t.use}</p></div></article>`).join("")}</div>
</section>
<section class="sec sec-next" data-reveal>
  <p class="kicker">What's next</p>
  <h3 class="big fields"><span>International growth</span><span>Strategy and operations</span><span>Consumer products</span></h3>
  <p>I want to keep deepening my work in growth strategy and product operations in internet and consumer-product businesses that serve users worldwide, applying my user insight, market judgment and strategy experiments to new markets and new products, and continually refining AI workflows to work more efficiently.</p>
</section>`;
