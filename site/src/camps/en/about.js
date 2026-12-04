import { profile } from "../../content.js";

export { mount } from "../about.js";

export const transfer = [
  { entry: "User activation", name: "Conversion & activation", line: "Design segments, offers and paths together", done: "Matched offers to taste preferences and activity, linking outreach to purchase.", use: "For new-user activation, win-back and trial in internet products: find where users get stuck first, then design the incentive, outreach rhythm and landing page.", from: "Taotao", to: "business:peach", color: "#f07a4b" },
  { entry: "Product launches", name: "Launches & channels", line: "Fit each local action to one overall goal", done: "Combined pre-sales, festival campaigns, platform resources and prices; the launch reached 124% of target.", use: "For consumer-electronics launches: set the lead selling points, pre-sale and launch timing, and coordinate channel prices, resources and stock.", from: "Pomegranate", to: "business:pomegranate", color: "#b3163f" },
  { entry: "Pricing experiments", name: "Experiments & judgment", line: "Connect strategy comparisons to cost and return", done: "Compared four stepped prices to set a promotion reference for one price band.", use: "For promotions, membership benefits or market pilots: define groups and metrics, and weigh purchase response, discount cost and overall brand uplift.", from: "the price test", to: "business:pricing", color: "#d99a1c" },
  { entry: "AI workflows", name: "AI workflow design", line: "Turn repeated work into reusable processes", done: "Rule-based classification with batch drafting; staged bilingual content production.", use: "For operations and content teams: map high-frequency tasks, standardize inputs, outputs and review points, and build templates, components and working rules.", from: "both AI workflows", to: "ai:appeals", color: "#2fa37c" },
];

export const tabs = [];

export const html = `
<header class="cover cover-about">
  <figure><img src="/img/profile.webp" alt="Yue Chen on a street in Edinburgh"><figcaption>Observation is where the work begins.</figcaption></figure>
  <div><p class="kicker">Who I Am</p>
  <h2>Yue Chen<small>陈越</small></h2>
  <p class="lede">I've worked on new-product growth, omnichannel launches and pricing experiments, and I build AI workflows for content and operations. I like to start from a single user choice and trace it back to the business mechanism behind it.</p></div>
</header>
<section class="sec who-two">
  <div><h4>From user behavior to business results</h4><p>Growth and new-product work at Goodme Technology, a freshly made tea-drink chain in China, and product operations at RedNote and bilibili.</p></div>
  <div><h4>From research to expression</h4><p>MSc in Ecological Economics, University of Edinburgh · Distinction. I keep writing and taking photographs, and turn complex knowledge into content people can follow.</p></div>
</section>
<section class="sec sec-transfer">
  <p class="kicker">Where I Can Contribute</p>
  <h3 class="big">Bringing proven skills<br>to a new business.</h3>
  <p class="lede">I start from a user problem, form a strategy and a way to test it, drive delivery across teams, and turn what I learn into a method for next time.</p>
  <div class="transfers">${transfer.map((t, i) => `<article class="transfer" style="--c:${t.color}" data-reveal><div class="t-have"><b>0${i + 1}</b><p class="t-tag">Transferable skill</p><h4>${t.name}</h4><p class="t-line">${t.line}</p><p class="t-tag">What I've done</p><p>${t.done}</p><button class="more" data-camp-goto="${t.to}">See ${t.from} <span>→</span></button></div><svg class="bridge" viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q30 -18 60 34" vector-effect="non-scaling-stroke"/></svg><div class="t-use"><p class="t-tag">Where it applies in a new business</p><p>${t.use}</p></div></article>`).join("")}</div>
</section>
<section class="sec sec-next" data-reveal>
  <p class="kicker">What's next</p>
  <h3 class="big fields"><span>International growth</span><span>Strategy and operations</span><span>Consumer products</span></h3>
  <p>I want to bring my user, experiment and channel skills into global businesses, build industry knowledge in real markets, and keep improving how I work with AI.</p>
  <a class="more" href="${profile.xhs}" target="_blank" rel="noopener noreferrer">RedNote profile <span>↗</span></a>
</section>`;
