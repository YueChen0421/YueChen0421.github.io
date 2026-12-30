// English text; the drawings and mount come from the Chinese file.
import { feed, player, stage, red, bili, bill, lesson, road, jobs, reach, showPhotos, mount } from "../practice.js";
export { mount };

export const tabs = [
  ["rednote", "RedNote"],
  ["bilibili", "bilibili"],
  ["onefold", "OneFold"],
];

export const html = `
<header class="cover cover-practice">
  <p class="kicker">Content Operations & Entrepreneurship</p>
  <h2>Improving distribution and recommendation on content platforms, and testing the business value of content in a real&nbsp;market.</h2>
  <p class="lede">From RedNote's Olympics campaign and bilibili's premium membership strategy to co-founding a knowledge stand-up brand, I keep exploring what content deserves to be recommended, how to make the right users want to take part, and how content can earn the chance to run as a lasting&nbsp;business.</p>
  <p class="masked">Some business figures have been de-identified.</p>
  ${bill([
    ["rednote", "RedNote", "Sports & Outdoors · Product operations intern", "Getting good content distributed more&nbsp;effectively", "See distribution and campaign work"],
    ["bilibili", "bilibili", "Premium Membership Center · Product operations intern", "Tuning recommendations to what users&nbsp;prefer", "See recommendation strategy and data"],
    ["onefold", "OneFold", "Knowledge stand-up · Co-founder", "From campus trial shows to commercial&nbsp;performances", "See the start-up and its operations"],
  ])}
</header>

<section id="rednote" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / RedNote</p>
    <h3 class="big">RedNote: <span class="nw">Sports & Outdoors</span> <span class="nw">Product Operations</span></h3>
    <p class="lede">On the Paris Olympics campaign <i>Sports Day for Everyone</i>, my operations work covered content selection, recommendation creatives and prize fulfilment: I judged the value of content from engagement data and user profiles, refined how it was presented from campaign feedback, and built the information checks and follow-up process behind prize delivery at&nbsp;scale.</p></div>
    <figure class="plat-art">${feed}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, red.pool({ notes: "Core notes", steps: ["Pilot", "Gradual", "Full"], ctr: "CTR +17%" }), "Start with a few strong notes, then widen step by&nbsp;step.", "During the Games I reviewed more than 3,000 Olympic notes a day and, using engagement data and user profiles, picked the ones that went into the recommendation pool. At the start we concentrated traffic on a few core notes so exposure built quickly and more users joined in with posts of their own. WowCard creatives went through a small test, a gradual rollout and a full launch, and CTR rose 17% on average over the previous&nbsp;period.", "Get a few good pieces moving, then let the data decide what to&nbsp;scale.")}
    ${lesson(2, red.prizes({ fields: ["User info", "SKU", "Shipping"], delay: "Supply delay", plan: "Plan B", stat: "100k+ a week · >99% accurate" }), "A standard process needs a backup&nbsp;plan.", "The campaign used Olympic card collecting and prizes to keep users coming back. With many kinds of prizes and a large number of winners, checking by hand was slow and error-prone. I built the back-office process for sending prizes, checking each winner's details, brand SKU and shipping status and keeping them up to date. It handled more than 100,000 prizes a week at over 99% accuracy. When one batch of prizes was delayed, I worked it out with the supplier and adjusted the rewards for the time being, and the prizes still went&nbsp;out.", "The standard process keeps daily work right; the backup plan keeps the promise when something goes&nbsp;wrong.")}
    ${lesson(3, red.risks({ title: "Risk check", done: ["Event flow", "Prize supply"], miss: ["On-site surprises", "Audience mood", "Fan sensitivity"], next: "Add next time", add: ["Legal", "PR", "Monitoring"] }), "Risk checks must go beyond&nbsp;execution.", "An offline event in the campaign drew negative public reaction while it was running. The team responded quickly, but the event still suffered. Looking back, I saw that our planning had covered only the event flow and prize supply, not on-site surprises, how users would feel, or what different fan communities are sensitive to. Next time I would bring in legal and PR at the planning stage, set up sentiment monitoring and prepare several&nbsp;responses.", "Beyond data and execution, think ahead about how users will&nbsp;feel.")}
  </div>
</section>

<section id="bilibili" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / bilibili</p>
    <h3 class="big">bilibili: Premium Membership Center</h3>
    <p class="lede">Product operations intern. I ran homepage recommendations for OGV content (professionally produced series, animation and variety shows), and supported an AI remix project and the publicity of a major variety&nbsp;show.</p></div>
    <figure class="plat-art">${player}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, bili.weekly({ title: "Weekly average CTR", mine: "My placements", avg: "Category average", times: "about 2.5×", base: "1×", swap: "Swap" }), "Turn picking the better asset into a weekly&nbsp;comparison.", "I handled homepage recommendation assets for 21 series, including <i>A Record of a Mortal's Journey to Immortality</i>. After each distribution week I pulled the best and worst assets in every category by CTR, active eCPM and active GMV, compared their covers, first frames and copy, replaced the laggards and turned what worked into templates. My placements averaged about 2.5 times the category's weekly CTR; with budget management and audience targeting, monthly ROI rose&nbsp;7%.", "Assets, audiences and the algorithm work best when tuned&nbsp;together.")}
    ${lesson(2, bili.beats({ beat: "Beats", types: ["Action", "Growth"], ai: "AI joins the clips" }), "Spell out the editing judgement, and&nbsp;AI can take it&nbsp;over.", "The team wanted to produce series remixes with AI plus human editing. I gave the algorithm team a feasibility plan: for each remix type, such as action or character growth, and for each weekly episode, I wrote a beat sheet and a structured script that set out which shots go where and how the pace builds. These guided the AI in recognising and joining clips, and made the automatic cuts more&nbsp;controllable.", "AI can take over judgement that has been spelled&nbsp;out.")}
    ${lesson(3, bili.path({ steps: ["Remix", "Watch-along", "Interact"], ups: "10 UP creators", unis: "6 universities", key: 41 }), "Turn one show into three steps that draw viewers&nbsp;in.", "For <i>Forever 22! 2024 bilibili Graduation Concert</i> I followed the fifth-anniversary remix and the watch-along plans, and contacted 10 UP creators and 6 universities. The campaign laid out a path of remix, watch-along and interaction, each step with its own goals and metrics such as CTR, interaction rate and live watch time. The single official stream grew into watch-alongs hosted by UP creators and university channels at the same&nbsp;time.", "From watching to taking part: every step needs a way in and a way to measure&nbsp;it.")}
  </div>
</section>

<section id="onefold" class="sec sec-onefold">
  <div class="plat-head">
    <div><p class="kicker">Start-up / OneFold</p>
    <h3 class="big">OneFold: taking knowledge <span class="nw">stand-up</span> from campus trials to paid&nbsp;shows.</h3>
    <p class="role">Co-founder | business analysis and operations</p>
    <p class="lede">We invited people from different fields to talk about what they know, bringing knowledge and comedy together. I worked on audience research, content positioning and ways to earn revenue, and also performed on stage with economics and management&nbsp;topics.</p></div>
    <figure class="plat-art">${stage}</figure>
  </div>
  ${road("How it started", [
    ["Campus trials for a first audience", "The first shows were for students on our own campus. Campus promotion brought people in, and free trial shows gradually built word of&nbsp;mouth."],
    ["Charging for tickets in a real market", "As audiences grew, we began to charge. The first commercial show was held with a campus bookstore, in its event space, and drew its audience through WeChat, RedNote and other social&nbsp;channels."],
    ["Beyond one campus to more stages", "Building on the campus shows, the team went on to perform at other universities and gradually added universities and theatres as partner&nbsp;venues."],
  ])}
  ${jobs("What I did", [
    ["Audience and content", "Who would come, and why?", "Knowledge stand-up has to keep what is distinctive about a field and still make sense to the audience. I researched audiences and market segments, helped position topics and revise scripts, and turned knowledge and experience from different fields into material for the&nbsp;stage."],
    ["Pricing and partnerships", "How does a show start to charge?", "Moving from free trials to paid shows meant settling the price, the venue and where the audience would come from. I took part in pricing and business talks and looked for partners to perform with. With the bookstore's space and social media promotion, the team took its first step into commercial&nbsp;shows."],
    ["Review and growth", "What keeps the project going?", "I took part in the data reviews, looking back at how the shows and operations performed to inform later discussions on content, pricing and promotion. I also looked for possible funding and explored how the project could&nbsp;develop."],
  ])}
  ${reach({ title: "Where it got to", counts: [["50+", "university shows"], ["20", "theatre shows"]], team: "Part-time members, partner performers and crew all took part.", with: "Partners and venues", partners: ["Zhuoer Investment Group", "Changjiang People's Art Theatre", "Wuhan Zhiyin Hao", "Tanhua Theatre", "Best Reading Bookstore"], sep: ", " })}
  ${showPhotos(["Best Reading Bookstore: the audience holding up phone lights after a show", "Best Reading Bookstore: a performer handing the microphone to the audience"])}
</section>

<section class="sec sec-carry">
  <p class="kicker">Carried Forward</p>
  <h3 class="big">Habits I took on to Goodme&nbsp;Technology.</h3>
  <div class="works">
    <button class="workrow" data-camp-goto="business:pricing" data-reveal><b>01</b><span><strong>Test small, then scale</strong>At RedNote, notes and creatives were scaled up step by step. At Goodme Technology I compared four price groups to guide promotions in one price&nbsp;band.<em>Price test: is one more yuan off worth it?</em></span></button>
    <button class="workrow" data-camp-goto="business:peach" data-reveal><b>02</b><span><strong>Target by audience</strong>At bilibili, homepage recommendations were set up by audience. On Goodme Technology's Peach project I matched offers to users by preference and activity.<em>Peach: the right offer for the right user</em></span></button>
    <button class="workrow" data-camp-goto="business:think" data-reveal><b>03</b><span><strong>Compare on a fixed rhythm</strong>At bilibili I compared asset performance every week. At Goodme Technology I ran two creator briefs at the same time and pushed the&nbsp;winner.<em>How I think: building the two-brief test</em></span></button>
  </div>
</section>`;
