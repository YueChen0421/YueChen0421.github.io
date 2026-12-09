import { cup, PEACH, RUBY, LEMON, steps, count, context, outcome, tradeoff } from "../kit.js";
import { seeds, ringLength, outerLength, tiers, prices, best, pomegranate, peachPlum, tangerine, rounds } from "../business.js";

export { mount } from "../business.js";

export const tabs = [
  ["think", "Method"],
  ["peach", "Taotao"],
  ["pomegranate", "Pomegranate"],
  ["pricing", "Pricing"],
  ["collab", "Team"],
];

export const html = `
<header class="cover cover-tea">
  <div class="awning" aria-hidden="true">${"<i></i>".repeat(11)}</div>
  <p class="kicker">What I've Delivered</p>
  <h2>From single-channel growth to omnichannel operations, with experiments steering business decisions.</h2>
  <p class="lede">At Goodme Technology, a freshly made tea-drink chain in China, I independently owned Mini Program user growth for new products and served as omnichannel new-product PM. I set strategy around user segmentation, offer pricing and channel resources, drove delivery across teams, and refined decisions through experiments and business reviews.</p>
  <div class="counter">
    <button data-goto="peach">${cup(PEACH)}<span><b>Taotao</b>Segmentation &amp;<br>offer strategy</span></button>
    <button data-goto="pomegranate">${cup(RUBY)}<span><b>Pomegranate</b>Launch &amp;<br>channel planning</span></button>
    <button data-goto="pricing">${cup({ ...LEMON, label: "13.9" })}<span><b>Price test</b>Price response &amp;<br>spend decisions</span></button>
  </div>
</header>

<section id="think" class="sec sec-think">
  <p class="kicker">How I Think</p>
  <h3 class="big">Break down the business problem, test the strategy, keep the method.</h3>
  <p class="lede">I follow the user's conversion path to locate the problem, compare strategies on consistent metrics, then re-test across products and channels to judge which lessons are worth reusing and under what conditions they hold.</p>
  <div class="thinks">
    <article class="think" data-reveal>
      <div class="vis vis-flip">
        <span class="tag">Same round</span><span class="tag">Pop-up click rate</span><span class="tag">Order rate</span>
        <span>20% off</span><p class="win"><em>22.43%</em><i style="--w:100%"></i></p><p><em>2.47%</em><i style="--w:80.2%"></i></p>
        <span>¥10.9</span><p><em>19.67%</em><i style="--w:87.7%"></i></p><p class="win"><em>3.08%</em><i style="--w:100%"></i></p>
        <small>Order rate = <span class="nw">featured-drink buyers / users reached</span></small>
      </div>
      <h4><b>01</b>Follow the conversion path to judge whether a strategy works.</h4>
      <p>In the Guava project, the 20%-off coupon had the higher click rate, but the ¥10.9 offer converted better after the click. I compared both on one measure, how many users successfully reached went on to buy the featured drink, and the ¥10.9 offer had the higher order rate. Judging a strategy means looking at reach, clicks and purchases together, to see whether an early lead carries through to the sale.</p>
      <blockquote>Clicks help locate the problem; the full path decides the strategy.</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-retest">
        <div class="fruit f1">${peachPlum}<b>Peach &amp; Plum</b><span>Single cup<br>redeemed <strong>4.4×</strong><br>the half-price<br>2nd cup</span></div>
        <p class="hop"><i></i><span>New drink<br>&amp; channel<br>re-test</span></p>
        <div class="fruit f2">${tangerine}<b>Thai Tangerine</b><span>Both channels<br>back single cup<br>Subscription<br><strong>7.4% vs. 3.2%</strong></span></div>
      </div>
      <h4><b>02</b>Re-test across projects so experience becomes a basis for strategy.</h4>
      <p>In the Peach &amp; Plum project, the single-cup 20%-off coupon was redeemed at about 4.4 times the rate of the half-price second cup. From this I proposed that lowering the bar of buying two cups at once may suit new-drink trials better. For Thai Tangerine, I compared the two offers again on WeCom and subscription messages, and both backed the single cup. This raised the priority of single-cup offers in similar settings, and I keep testing when the drink, audience or offer terms change.</p>
      <blockquote>Reuse first in similar settings; <span class="nw">re-test</span> when conditions change.</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-leak" data-leak="0">
        <div class="pipe" role="tablist" aria-label="Where sales are lost">
          <button role="tab" data-l="0"><b>Views</b></button><button role="tab" data-l="1"><b>Clicks</b></button><button role="tab" data-l="2"><b>Orders</b></button>
        </div>
        <div class="leak-out"><p><span>Views<br>down</span>Check volume<br>and placement</p><p><span>Click rate<br>down</span>Check hook<br>visuals and<br>selling points</p><p><span>Conversion<br>down</span>Check price<br>product and<br>purchase path</p></div>
      </div>
      <h4><b>03</b>Find out why sales fell before deciding what to change.</h4>
      <p>When Grape sales dropped, I checked step by step along views, clicks and orders to see whether the problem was reach, how appealing the content was, or purchase conversion. The review found that content went out in one burst with little follow-up, so publishing rhythm and ongoing content supply became the focus for the next round.</p>
      <blockquote>First find the step where the problem happens, then choose the matching fix.</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-wave">
        ${rounds}
        <div class="rounds-cap"><p><small>Grape</small><b>Diagnose</b>One burst<br>thin follow-up</p><p><small>Fruit &amp; Veg</small><b>Iterate</b>Feedback refines<br>each brief</p><p><small>Coconut latte</small><b>Compare</b>Run both<br>boost the winner</p></div>
      </div>
      <h4><b>04</b>Over three&nbsp;launches, building a&nbsp;<span class="nw">two-brief</span> testing&nbsp;method.</h4>
      <p>Grape revealed a publishing-rhythm problem. For the fruit-and-vegetable drink, I used two waves of creators and two versions of the brief, refining the second from the first wave's feedback. For the Coconut Ice Cream Latte, I ran both briefs at the same time to remove timing differences, then boosted whichever performed better. Each review became a concrete testing and placement plan for the next round.</p>
      <blockquote>From finding the problem to waves to side-by-side tests, each launch moved the method forward.</blockquote>
    </article>
  </div>
</section>

<section id="peach" class="sec case case-peach">
  <div class="case-head">
    <p class="kicker">Case 01 / User Growth</p>
    <h3 class="big">Taotao: the right offer for the right user.</h3>
    <p class="role">My role: Mini Program launch campaign lead</p>
    <p>I led growth for a seasonal new drink on the brand's WeChat Mini Program, its in-app ordering channel. Combining taste preferences, recent activity and the offers users already held, I designed segmented coupons and a gamified pop-up, so that seeing the new drink led smoothly to trying it.</p>
  </div>
  ${context([
    ["The challenge", "Wide reach, a low bar to take part, and a reason to try: how to have all&nbsp;three?", "Taotao (Peach) is a seasonal drink that returns each year, and the Mini Program carries trial and purchase for existing customers. Earlier years used a manual scratch card that users had to join themselves; sending coupons directly reaches more people and is easier to control, but feels less like an event. This launch had to balance reach against effort to take part, user needs against discount depth, and first-week cups against the quality of later&nbsp;sales."],
    ["My responsibilities", "Tying audiences, coupons, pages and results into one workable set of&nbsp;rules.", "I owned the Mini Program side end to end: campaign plan, audience and coupon design, outreach and design requests, configuration, launch monitoring and review, driving first-week conversion within the set coupon stock and&nbsp;resources."],
  ])}
  <div class="stage stage-peach" data-reveal>
    <p class="stage-cap">Two checks, and rules for adjusting after launch</p>
    ${tiers({
      heads: ["Relevant taste?", "Which incentive?", "After launch"],
      gate: ["Purchase history", "Related-taste users"],
      rows: [
        ["Hasn't had the featured&nbsp;drink", "Free cup", "Top offer", "#d9466f", [["", "Small share, limited stock"], ["↓", "Runs out: ¥3 off takes over"]]],
        ["No order for a while", "¥9.9", "Mid offer", "#ff7a4d", [["", "Starts with a small share"], ["↔", "Slow issuing: widen the audience"], ["↓", "Runs out: ¥3 off takes over"]]],
        ["Ordered recently", "¥3 off", "Fallback offer", "#f2a03d", [["", "The whole group"], ["↑", "Takes over from the two above"]]],
      ],
    })}
    <p class="merge"><span>One rule set</span><span>Animated reveal</span><span>Product page</span></p>
    <div class="pour">
      ${cup({ ...PEACH, cls: "pour-cup" })}
      <div class="pour-num"><p class="num">${count(356)}<small>K cups</small></p><p>Sold during the campaign</p></div>
      <div class="ctr"><p>Ordering-page pop-up CTR</p><div><i style="--w:100%"></i><em>30.15%</em></div><div class="dim"><i style="--w:78.8%"></i><em>23.77%<small>Similar campaigns</small></em></div></div>
    </div>
  </div>
  ${steps([
    ["Who gets which coupon", "I first used purchase history to pick out users with a related taste, then matched offers to their status: a free-cup coupon for a small share of users who hadn't bought the featured Taotao drink; a ¥9.9 coupon, starting with a small share, for users who hadn't ordered for a while; and ¥3 off for everyone who had ordered&nbsp;recently.", "Relevant taste first, then an offer by user&nbsp;status."],
    ["How the offer is seen", "In the first days, the home page and ordering page revealed the offer with an animation, shown to each user once during the campaign. The system issued coupons by audience rule, and the reveal led straight to the product page. WeCom and subscription messages carried the launch notice and the&nbsp;offer.", "One animated reveal, one tap to the&nbsp;drink."],
    ["How to adjust after launch", "I tracked each coupon's issuing pace, stock and daily cups, and adjusted by rules set before launch: widen the related-taste audience if issuing was slow, and let ¥3 off take over once the high-value coupons ran out. The first three days produced most of the cups, so reminders were concentrated in that&nbsp;window.", "Rules set first, then adjust to issuing and&nbsp;stock."],
    ["How to read the results", "Coupons issued and redeemed, users, orders and cups were counted separately, with CTR tracked separately for the home page and the ordering page; reach, conversion and repeat purchase were judged separately too, so no single metric stood for the whole&nbsp;campaign.", "Count separately, then decide whether to&nbsp;widen."],
  ])}
  ${tradeoff({
    n: "04",
    title: "Key trade-off: redemption falls as reach grows. Widen&nbsp;anyway?",
    steps: [["The difference", "As reach grows, the average redemption rate can fall while total cups still rise: the two metrics point opposite&nbsp;ways."], ["What I compared"], ["The choice and why", "Reach, conversion and repeat purchase are judged separately, and the next round's budget follows brand orders and contribution against a same-period control. Next, tell who converts with a light coupon from who needs a stronger&nbsp;push."]],
    measures: [["Extra purchases", "How many more purchases the campaign brought than a same-period&nbsp;control."], ["Subsidy return", "Whether the extra purchases were worth the extra&nbsp;discount."]],
    take: "A lower redemption rate does not mean a worse campaign; what matters is whether extra purchases cover the extra&nbsp;subsidy.",
  })}
  ${outcome("<strong>About 356K cups sold, and a 30.15% CTR on the ordering-page pop-up.</strong> Cups were more than 5× the comparable campaign the year before, and the CTR beat the 23.77% of similar past campaigns; the scale came mainly from the launch window and broad offer coverage. The project taught me to keep campaign results apart from business judgment: cups and CTR show scale, while extra purchases and subsidy return decide whether the next round&nbsp;widens.")}
</section>

<section id="pomegranate" class="sec case case-ruby">
  <div class="case-head">
    <p class="kicker">Case 02 / New Product GTM</p>
    <h3 class="big">Pomegranate: coordinating product, pricing and channels to reach the launch's business&nbsp;goal.</h3>
    <p class="role">My role: omnichannel launch PM | business strategy and launch coordination</p>
    <p>The launch at Qixi, the Chinese Valentine's Day, came with pre-sales, platform offers and festival campaigns, so the promotion of a lead drink and a supporting drink had to be planned together with pricing and resources on each channel. Working toward the first-week target for average cups per store, I combined phased pricing, channel promotion and launch timing, and tracked execution and results after&nbsp;launch.</p>
  </div>
  ${context([
    ["The challenge", "How do results on separate channels add up to one launch&nbsp;goal?", "The Pomegranate range had a lead drink and a supporting drink, and drew on pre-sales, group-buying, food delivery and festival resources. Each platform has its own pricing, subsidy and traffic rules, so the plan had to follow the product's promotion priorities and the launch phases, and results had to be judged on the launch as a&nbsp;whole."],
    ["My responsibilities", "Turning the business goal into a workable product and channel&nbsp;plan.", "Working toward the first-week target for average cups per store, I set out how the lead and supporting drinks would be promoted, and coordinated prices, channel resources and launch milestones for each phase; after launch I tracked execution and results to guide later&nbsp;adjustments."],
  ])}
  <div class="stage stage-ruby" data-reveal>
    <figure class="ruby-art" role="img" aria-label="Illustration of the Pomegranate drinks">
      <em>Illustration</em>
      ${pomegranate}
      ${[[18, 46, 0], [80, 40, 1], [10, 62, 2], [88, 58, 3], [48, 50, 4]].map(([x, y, i]) => `<i style="left:${x}%;top:${y}%;--i:${i}"></i>`).join("")}
      <div class="ruby-cups">${cup({ ...RUBY, cls: "tall" })}${cup({ ...RUBY, level: 0.8, cls: "short" })}</div>
    </figure>
    <div class="ruby-goal">
      <svg viewBox="-14 -14 228 228" role="img" aria-label="124% of the overall launch target">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff2e" stroke-width="9"/>
        <circle class="ring lap1" cx="100" cy="100" r="90" style="--len:${ringLength.toFixed(1)};--to:0" />
        <circle class="ring lap2" cx="100" cy="100" r="104" style="--len:${outerLength.toFixed(1)};--to:${(outerLength * 0.76).toFixed(1)}" />
        <circle cx="100" cy="100" r="78" fill="#f7d9c8"/><circle cx="100" cy="100" r="73" fill="#b3163f"/>
        ${[0, 60, 120].map((a) => `<path d="M27 100H173" transform="rotate(${a} 100 100)" stroke="#f7d9c8" stroke-width="6"/>`).join("")}
        ${seeds()}
        <circle cx="100" cy="100" r="13" fill="#f7d9c8"/>
      </svg>
      <p class="num">${count(124)}<small>%</small></p><p class="num-cap">of the overall launch target</p>
    </div>
    <ul class="channels">
      <li><b>Douyin group-buying</b><span>Pre-sale build-up, bundles and redemption</span></li>
      <li><b>Mini Program</b><span>Qixi activity, user outreach and launch coupons</span></li>
      <li><b>Food delivery</b><span>Platform resources, subsidies and store fulfilment</span></li>
    </ul>
    <ol class="beats"><li>Pre-sale</li><li>Qixi campaign</li><li>Main run</li></ol>
  </div>
  ${steps([
    ["How to push the drinks", "Before drafting the plan, I set out how the lead and supporting drinks would be promoted, drawing on past pomegranate and Qixi results, competitor price bands and social-media feedback. Price, cost and the cup target were weighed together, so the product priorities became the shared basis of every channel's&nbsp;plan.", "Evidence first, then lead and supporting&nbsp;drinks."],
    ["How to compare prices", "Each platform has its own list prices, coupons and subsidies, so list prices alone say nothing about the real discount or the business return. I checked what customers paid and what stores received separately, then coordinated each channel's prices and promotion with the resources planned for pre-sale and the main&nbsp;run.", "What customers paid and what stores&nbsp;received."],
    ["How to read the results", "After launch, I tracked store cups, net revenue, pre-sale redemption and channel execution, found whether a problem sat in exposure, purchase or redemption, and pushed the matching fix. The count <strong>separated where a sale was made from where it was fulfilled</strong>, so a purchase made on one platform and redeemed in store was not counted&nbsp;twice.", "Sale versus fulfilment, then find the&nbsp;problem."],
  ])}
  ${tradeoff({
    n: "02",
    title: "Key trade-off: how can different list prices serve one goal?",
    steps: [["The difference", "List prices, coupons and subsidies differ by platform, so the same drink cost a different amount on each channel and list prices could not be compared&nbsp;directly."], ["What I compared"], ["The choice and why", "Each channel kept the campaign format that suited it, while selling points, visuals and phase timing were shared. The gaps came from platform rules, so prices were compared with those rules in view: tactics could differ, the launch kept one message and one&nbsp;rhythm."]],
    measures: [["Customer paid", "After platform coupons and subsidies: the real&nbsp;discount."], ["Store received", "After platform and brand funding are sorted out: the business&nbsp;return."]],
    take: "Selling across channels means seeing clearly what the customer paid, what the store received, and where each sale was finally&nbsp;fulfilled.",
  })}
  ${outcome("<strong>The launch reached 124% of its overall target.</strong> The project widened how I judge results, from a single channel to the launch as a whole: how the channel mix added to the cup target, what stores actually received after stacked offers, and the gap between sales and redemptions, so no local number hides the overall&nbsp;picture.")}
</section>

<section id="pricing" class="sec case case-price">
  <div class="case-head">
    <p class="kicker">Case 03 / Pricing Experiment</p>
    <h3 class="big">Price test: is one more yuan off worth it?</h3>
    <p class="role">My role: experiment design and write-up</p>
    <p>I turned the usual "pick one of two prices" choice into four equally spaced prices, and used a mature, steady product to keep launch hype out of the result, giving promotional pricing a more continuous basis for comparison.</p>
  </div>
  ${context([
    ["The challenge", "With only two prices, a discount effect and a psychological threshold look the&nbsp;same.", "Launch teams often choose between prices like ¥9.9 or ¥10.9, ¥14.9 or ¥15.9. With only two prices, even if the lower one sells more, you cannot tell whether that is an ordinary discount effect or a psychological threshold being crossed; launch hype, city and user mix also skew the&nbsp;result."],
    ["My responsibilities", "A testable price basis for future&nbsp;promotions.", "I designed the price study and wrote up its results, so that pricing decisions cover purchase response, extra subsidy and business quality&nbsp;together."],
  ])}
  <div class="stage stage-price" data-reveal data-step="0">
    <p class="stage-cap">List price ¥16 · four promotional prices + a <span class="nw">no-coupon control</span> <em>Tap a step</em></p>
    <div class="stairs">
      <div class="stair-cup">${cup({ ...LEMON })}</div>
      ${prices.map((p, i) => `<button class="stair${i === best ? " best" : ""}" style="--i:${i}" data-step="${i}" aria-label="¥${p}">${i ? `<small>−¥1</small>` : ""}<b>${p}</b><span>CNY</span></button>`).join("")}
      <p class="stamp">Best<br>redemption</p>
    </div>
    <p class="control"><b>No-coupon control</b>No coupon, to separate the extra purchases a promotion brings</p>
    <ul class="guards"><li><b>Steady product</b>Less launch hype</li><li><b>Equal steps</b>Compare marginal response</li><li><b>Final price shown</b>Covers the whole decision</li></ul>
    <p class="verdict"><b>¥13.9</b> became the reference promotional price for this price band.</p>
  </div>
  ${steps([
    ["Where to test", "I chose a mature product with steady cup sales, away from new launches, co-brands and strong seasonal demand; split users, limited cross-claiming of coupons, and compared within the same store conditions where&nbsp;possible.", "A steady product, free of launch&nbsp;hype."],
    ["How to set the prices", "For a product listed at ¥16, I tested four promotional prices, ¥15.9, ¥14.9, ¥13.9 and ¥12.9, each ¥1 apart, plus a no-coupon control. This shows both the response as the price steps down and the marginal change either side of a&nbsp;threshold.", "Four equal steps, plus a no-coupon&nbsp;control."],
    ["How to use the result", "Redemption and cups for the product were weighed together with the extra discount cost and substitution within the category, and the ordering page had to show the final price, so the test covered the full purchase&nbsp;decision.", "Beyond redemption: discount cost and&nbsp;substitution."],
  ])}
  ${tradeoff({
    n: "03",
    title: "Key trade-off: scale up the price with the best&nbsp;redemption?",
    steps: [["The difference", "¥13.9 had the best redemption, but the extra yuan off applies to every coupon order, so the best redemption is not automatically the best&nbsp;return."], ["What I compared"], ["The choice and why", "Separate the goals first: wider trial looks at purchase response, business return at revenue, discount cost and substitution. Whether to scale ¥13.9 up waits on marginal subsidy and the category's net&nbsp;growth."]],
    measures: [["Purchase response", "Whether each ¥1 cut still adds purchases: the pull on&nbsp;trial."], ["Business return", "Revenue, who bears the discount, and substitution within the category: whether the discount pays&nbsp;off."]],
    take: "One more yuan off means pricing that discount across every coupon order, then judging whether the extra sales are worth&nbsp;it.",
  })}
  ${outcome("<strong>¥13.9 had the best redemption.</strong> Going down to ¥12.9 did no better, which gives a reference for promotions in this price band. The project taught me to split \"does the discount work?\" into two questions: do customers buy more, and is the money given away worth&nbsp;it.")}
</section>

<section id="collab" class="sec sec-work">
  <p class="kicker">How I Work</p>
  <h3 class="big">Write the reasoning down, keep the work moving.</h3>
  <p class="lede">Turn strategy into rules people can carry out, and feedback into the next action.</p>
  <div class="works">
    <button class="workrow" data-goto="peach" data-reveal><b>01</b><span><strong>Make the plan executable first</strong>I spell out audience conditions, offer priority, page destinations and stock fallbacks, so design, configuration and data work from one rule set.<em>Taotao: from segmentation to launch</em></span></button>
    <button class="workrow" data-goto="pomegranate" data-reveal><b>02</b><span><strong>Coordinate around a shared goal</strong>When prices or resources are disputed, I put phase targets, what customers pay and who funds what on the table together, and settle the trade-offs and owners.<em>Pomegranate: one channel plan and launch timeline</em></span></button>
    <button class="workrow" data-camp-goto="ai:science" data-reveal><b>03</b><span><strong>Leave assets after every round</strong>I keep plans, decision criteria and review notes, and turn what can be reused into templates, components or skills.<em>AI content: file handoffs and rules written back</em></span></button>
  </div>
</section>`;
