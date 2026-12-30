import { cup, PEACH, RUBY, LEMON, steps, count, context, outcome, tradeoff, points } from "../kit.js";
import { seeds, ringLength, outerLength, tiers, prices, usual, best, bands, pomegranate, peachPlum, tangerine, rounds } from "../business.js";

export { mount } from "../business.js";

export const tabs = [
  ["think", "Method"],
  ["peach", "Peach"],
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
  <p class="masked">Business figures below have been de-identified.</p>
  <div class="counter">
    <button data-goto="peach">${cup(PEACH)}<span><b>Peach</b>Segmentation &amp;<br>offer strategy</span></button>
    <button data-goto="pomegranate">${cup(RUBY)}<span><b>Pomegranate</b>Launch &amp;<br>channel planning</span></button>
    <button data-goto="pricing">${cup({ ...LEMON, label: "Y−2.1" })}<span><b>Price test</b>Price response &amp;<br>spend decisions</span></button>
  </div>
</header>

<section id="think" class="sec sec-think">
  <p class="kicker">How I Think</p>
  <h3 class="big">Break down the business problem, test the strategy, keep the method.</h3>
  <p class="lede">I follow the user's conversion path to locate the problem, compare strategies on consistent metrics, then re-test across products and channels to judge which lessons are worth reusing and under what conditions they hold.</p>
  <div class="thinks">
    <article class="think" data-reveal>
      <div class="vis vis-flip">
        <span class="tag">Same round</span><span class="tag">Pop-up click rate</span><span class="tag">Order rate after click</span>
        <span>Discount</span><p class="win"><em>100</em><i style="--w:100%"></i></p><p><em>70</em><i style="--w:70%"></i></p>
        <span>Fixed price</span><p><em>88</em><i style="--w:88%"></i></p><p class="win"><em>100</em><i style="--w:100%"></i></p>
        <small>Highest = 100. Multiplied, order rate per view: <span class="nw">discount 80,</span> <span class="nw">fixed price <strong>100</strong></span></small>
      </div>
      <h4><b>01</b>Follow the conversion path to judge whether a strategy works.</h4>
      <p>In the Guava project, the discount coupon had the higher pop-up click rate, but the fixed-price coupon had the higher order rate after the click. Neither tells the whole story, so I multiplied the two to get the order rate per view: the share of users who saw the pop-up and went on to buy the featured drink. With the fixed-price coupon set at 100, the discount coupon came to 80. Judging a strategy means following reach, clicks and purchases along the whole path, to see whether an early lead carries through to the sale.</p>
      <blockquote>Clicks help locate the problem; the full path decides the strategy.</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-retest">
        <div class="fruit f1">${peachPlum}<b>Peach &amp; Plum</b><span>Single cup<br>redeemed <strong>4.4×</strong><br>the half-price<br>2nd cup</span></div>
        <p class="hop"><i></i><span>New drink<br>&amp; channel<br>re-test</span></p>
        <div class="fruit f2">${tangerine}<b>Thai Tangerine</b><span>Both channels<br>back single cup<br>Subscription<br><strong>about 2.3×</strong></span></div>
      </div>
      <h4><b>02</b>Re-test across projects so experience becomes a basis for strategy.</h4>
      <p>In the Peach &amp; Plum project, the single-cup discount coupon was redeemed at about 4.4 times the rate of the half-price second cup. From this I proposed that lowering the bar of buying two cups at once may suit new-drink trials better. For Thai Tangerine, I compared the two offers again on WeCom and subscription messages, and both backed the single cup. This raised the priority of single-cup offers in similar settings, and I keep testing when the drink, audience or offer terms change.</p>
      <blockquote>Reuse first in similar settings; <span class="nw">re-test</span> when conditions change.</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-leak">
        <div class="pipe">
          <span><b>Views</b></span><span><b>Clicks</b></span><span><b>Orders</b></span>
        </div>
        <div class="leak-out"><p><span class="lk">Views<br>down</span>Check volume<br>and placement</p><p><span class="lk">Click rate<br>down</span>Check hook<br>visuals and<br>selling points</p><p><span class="lk">Conversion<br>down</span>Check price<br>product and<br>purchase path</p></div>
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
      <p>For the fruit-and-vegetable drink, I used two waves of creators and two versions of the brief, refining the second from the first wave's feedback. For the Coconut Ice Cream Latte, I ran both briefs at the same time to remove timing differences, then boosted whichever performed better. Each review became a concrete testing and placement plan for the next round.</p>
      <blockquote>From finding the problem to waves to side-by-side tests, each launch moved the method forward.</blockquote>
    </article>
  </div>
</section>

<section id="peach" class="sec case case-peach">
  <div class="case-head">
    <p class="kicker">Case 01 / User Growth</p>
    <h3 class="big">Peach: the right offer for the right user.</h3>
    <p class="role">My role: Mini Program launch project lead</p>
  </div>
  ${context([
    ["The challenge", "Wide reach, a low bar to take part, and an efficient subsidy: how to have all&nbsp;three?", "Peach is a seasonal drink that returns each year, and the brand's WeChat Mini Program, its in-app ordering channel, carries trial and purchase for new and existing customers. Earlier years used a manual scratch card that users had to join themselves; sending coupons directly reaches more people and is easier to control, but feels less like an event. This launch had to balance reach against effort to take part, user needs against discount depth, and first-week cups against the quality of later&nbsp;sales."],
    ["My responsibilities", "Tying audiences, coupons, pages and results into one workable set of&nbsp;rules.", "I owned the Mini Program side end to end: campaign plan, user segmentation and coupon design, outreach strategy and design requests, configuration, launch monitoring and review, driving first-week conversion within the set coupon stock and&nbsp;resources."],
  ])}
  <div class="stage stage-peach" data-reveal>
    ${tiers({
      heads: ["By purchase history", "Purchase activity", "After launch"],
      groups: [["Cross-product triers", ["Bought a listed peach drink", "Not yet bought the new drink"]], ["Regular similar-drink buyers", ["Bought a listed similar drink", "Never bought those peach drinks"]]],
      rows: [
        ["Not split by recent activity", "Free cup", "Top offer", "#d9466f", [["", "Small share, limited stock"], ["↓", "Runs out: fallback takes over"]]],
        ["No order for a while", "Low price", "Mid offer", "#ff7a4d", [["", "Starts with a small share"], ["↔", "Slow issuing: widen the audience"], ["↓", "Runs out: fallback takes over"]]],
        ["Ordered recently", "Money off", "Fallback offer", "#f2a03d", [["", "The whole group"], ["↑", "Takes over from the two above"]]],
      ],
    })}
    <p class="merge"><span>One rule set</span><span>Interactive animation of the tiered offers</span><span>Product page</span></p>
    <div class="pour">
      ${cup({ ...PEACH, cls: "pour-cup" })}
      <div class="pour-num"><p class="num">${count(5)}<small>×</small></p><p>Campaign cups sold vs. last year</p></div>
      <div class="ctr"><p>Ordering-page pop-up CTR</p><div><i style="--w:100%"></i><em>1.27×</em></div><div class="dim"><i style="--w:78.8%"></i><em>1×<small>Similar campaigns</small></em></div></div>
    </div>
  </div>
  ${points([
    ["Matching the offer is not enough: users have to see it and use it&nbsp;easily.", ["I placed the offer on the home page and in the ordering flow, used an animation to make the discount stand out, and had a tap lead straight to the product page, so users did not have to look for the drink again after claiming the offer. The pop-up was also capped for the campaign, balancing reach for the new drink with normal&nbsp;ordering."]],
    ["Review: once the campaign scaled up, was it worth investing&nbsp;further?", ["The campaign reached a large cup volume, and the pop-up click rate beat similar past campaigns. But these results reflect the campaign's scale and the pull of the entry point; they do not yet show how efficient the subsidy&nbsp;was.", "The project made one thing clearer to me: when widening reach, look at added purchases and offer cost together. Later evaluations should measure the extra purchases a campaign brings under comparable conditions, then set reach and incentive depth, rather than choosing on total cups or the average redemption rate&nbsp;alone."]],
  ])}
</section>

<section id="pomegranate" class="sec case case-ruby">
  <div class="case-head">
    <p class="kicker">Case 02 / New Product GTM</p>
    <h3 class="big">Pomegranate: coordinating product, pricing and channels to reach the launch's business&nbsp;goal.</h3>
    <p class="role">My role: omnichannel launch PM | business strategy and launch coordination</p>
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
    ["How to push the drinks", "Before drafting the plan, I set out how the lead and supporting drinks would be promoted, drawing on past pomegranate and Qixi (Chinese Valentine's Day) results, competitor price bands and social-media feedback. Price, cost and the cup target were weighed together, so the product priorities became the shared basis of every channel's&nbsp;plan.", "Evidence first, then lead and supporting&nbsp;drinks."],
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
  </div>
  ${bands({ cap: "Usual promotional price in two price bands; X and Y are the list prices", unit: "yuan", list: [["X-yuan band", "X−2.1"], ["Y-yuan band", "Y−1.1"]] })}
  ${context([
    ["The challenge", "With only two prices, a discount effect and a psychological threshold look the&nbsp;same.", "Launch teams often choose between prices like X−2.1 or X−1.1, Y−1.1 or Y−0.1. With only two prices, even if the lower one sells more, you cannot tell whether that is an ordinary discount effect or a psychological threshold being crossed; launch hype, city and user mix also skew the&nbsp;result."],
    ["My responsibilities", "A testable price basis for future&nbsp;promotions.", "I designed the price study and wrote up its results, so that pricing decisions cover purchase response, extra subsidy and business quality&nbsp;together."],
  ])}
  <div class="stage stage-price" data-reveal data-step="0">
    <p class="stage-cap">Y-yuan band · four promotional prices + a <span class="nw">no-coupon control</span> <em>Tap a step</em></p>
    <div class="stairs">
      <div class="stair-cup">${cup({ ...LEMON })}</div>
      ${prices.map((p, i) => `<button class="stair${i === best ? " best" : ""}" style="--i:${i}" data-step="${i}" aria-label="${p} yuan">${i ? `<small>−¥1</small>` : ""}<b>${p}</b><span>yuan</span>${i === usual ? `<em>Usual</em>` : ""}</button>`).join("")}
      <p class="stamp">Best<br>redemption</p>
    </div>
    <p class="control"><b>No-coupon control</b>No coupon, to separate the extra purchases a promotion brings</p>
    <ul class="guards"><li><b>Steady product</b>Less launch hype</li><li><b>Equal steps</b>Compare marginal response</li><li><b>Final price shown</b>Covers the whole decision</li></ul>
    <p class="verdict"><b>Y−2.1 yuan</b> became the reference promotional price for this price band.</p>
  </div>
  ${steps([
    ["Where to test", "I chose a mature product with steady cup sales, away from new launches, co-brands and strong seasonal demand; split users, limited cross-claiming of coupons, and compared within the same store conditions where&nbsp;possible.", "A steady product, free of launch&nbsp;hype."],
    ["How to set the prices", "In the Y-yuan band, with the usual price of Y−1.1 as the reference, I tested four promotional prices, Y−0.1, Y−1.1, Y−2.1 and Y−3.1, each ¥1 apart, plus a no-coupon control. This shows both the response as the price steps down and the marginal change either side of a&nbsp;threshold.", "Four equal steps, plus a no-coupon&nbsp;control."],
    ["How to use the result", "Redemption and cups for the product were weighed together with the extra discount cost and substitution within the category, and the ordering page had to show the final price, so the test covered the full purchase&nbsp;decision.", "Beyond redemption: discount cost and&nbsp;substitution."],
  ])}
  ${tradeoff({
    n: "03",
    title: "Key trade-off: scale up the price with the best&nbsp;redemption?",
    steps: [["The difference", "Y−2.1 had the best redemption, but the extra yuan off applies to every coupon order, so the best redemption is not automatically the best&nbsp;return."], ["What I compared"], ["The choice and why", "Separate the goals first: wider trial looks at purchase response, business return at revenue, discount cost and substitution. Whether to scale Y−2.1 up waits on marginal subsidy and the category's net&nbsp;growth."]],
    measures: [["Purchase response", "Whether each ¥1 cut still adds purchases: the pull on&nbsp;trial."], ["Business return", "Revenue, who bears the discount, and substitution within the category: whether the discount pays&nbsp;off."]],
    take: "One more yuan off means pricing that discount across every coupon order, then judging whether the extra sales are worth&nbsp;it.",
  })}
  ${outcome("<strong>Y−2.1 had the best redemption.</strong> Going down to Y−3.1 did no better, which gives a reference for promotions in this price band. The project taught me to split \"does the discount work?\" into two questions: do customers buy more, and is the money given away worth&nbsp;it.")}
</section>

<section id="collab" class="sec sec-work">
  <p class="kicker">How I Work</p>
  <h3 class="big">Write the reasoning down, keep the work moving.</h3>
  <p class="lede">Turn strategy into rules people can carry out, and feedback into the next action.</p>
  <div class="works">
    <button class="workrow" data-goto="peach" data-reveal><b>01</b><span><strong>Make the plan executable first</strong>I spell out audience conditions, offer priority, page destinations and stock fallbacks, so design, configuration and data work from one rule set.<em>Peach: from segmentation to launch</em></span></button>
    <button class="workrow" data-goto="pomegranate" data-reveal><b>02</b><span><strong>Coordinate around a shared goal</strong>When prices or resources are disputed, I put phase targets, what customers pay and who funds what on the table together, and settle the trade-offs and owners.<em>Pomegranate: one channel plan and launch timeline</em></span></button>
    <button class="workrow" data-camp-goto="ai:science" data-reveal><b>03</b><span><strong>Leave assets after every round</strong>I keep plans, decision criteria and review notes, and turn what can be reused into templates, components or skills.<em>AI content: file handoffs and rules written back</em></span></button>
  </div>
</section>`;
