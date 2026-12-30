import { cup, PEACH, RUBY, LEMON, steps, count, context, outcome, tradeoff, points } from "./kit.js";

// Drawings shared with the English page (en/business.js).
export const seeds = () => {
  let out = "";
  for (let c = 0; c < 6; c++) {
    const a0 = (c * Math.PI) / 3 + 0.12;
    for (let r = 0; r < 3; r++)
      for (let k = 0; k <= r + 1; k++) {
        const a = a0 + ((k + 0.6) / (r + 2.2)) * 0.84,
          d = 26 + r * 16;
        out += `<ellipse class="seed" style="--i:${(c * 7 + r * 3 + k) % 13}" cx="${(100 + Math.cos(a) * d).toFixed(1)}" cy="${(100 + Math.sin(a) * d).toFixed(1)}" rx="6.4" ry="5" transform="rotate(${((a * 180) / Math.PI).toFixed(0)} ${(100 + Math.cos(a) * d).toFixed(1)} ${(100 + Math.sin(a) * d).toFixed(1)})"/>`;
      }
  }
  return out;
};
export const ringLength = 2 * Math.PI * 90,
  outerLength = 2 * Math.PI * 104;

// Peach stage: who gets which offer. Two purchase-history groups on the left point into three rows,
// highest offer first: the first group into the first row, the second into the other two.
// Each row is a purchase-activity state, its coupon and how the coupon is issued.
// t holds the labels of either language.
const how = (items) => items.map(([k, text]) => `<li${k ? ` data-k="${k}"` : ""}>${text}</li>`).join("");
export const tiers = (t) => `<div class="tiers">
  <p class="tier-h h1"><b>01</b>${t.heads[0]}</p>
  ${t.groups.map(([name, rules], i) => `<div class="gate g${i + 1}"><p class="gate-out">${name}</p>${rules.map((r) => `<p>${r}</p>`).join("")}</div>`).join("")}
  <div class="fork" aria-hidden="true"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></div>
  <div class="tier-heads"><p class="tier-h h2"><b>02</b>${t.heads[1]}</p><p class="tier-h h3"><b>03</b>${t.heads[2]}</p></div>
  ${t.rows.map(([who, gift, rank, color, items], i) => `<div class="tier" style="--lane:${color};--r:${i + 2};--i:${i}"><p class="t-who">${who}</p><p class="ticket"><span>${gift}<small>${rank}</small></span></p><ul class="t-how">${how(items)}</ul></div>`).join("")}
</div>`;

// Prices are written against the list price of a price band (X, Y), never as amounts.
export const prices = ["Y−0.1", "Y−1.1", "Y−2.1", "Y−3.1"],
  usual = 1,
  best = 2;
// The usual promotional price of each band: [band, price], in either language.
export const bands = (t) => `<div class="bands" data-reveal><p>${t.cap}</p><ul>${t.list.map(([name, price]) => `<li><span>${name}</span><b>${price}</b><small>${t.unit}</small></li>`).join("")}</ul></div>`;

// A whole pomegranate with an opened half in front of it.
export const pomegranate = `<svg class="pom" viewBox="0 0 230 180" aria-hidden="true">
  <path d="M96 30q-18 -22 -44 -12q10 22 44 12Z" fill="#6fae6a"/><path d="M52 18q22 2 44 12" fill="none" stroke="#4f8d52" stroke-width="2" stroke-linecap="round"/>
  <path d="M78 34 74 12 86 22 94 8 102 22 114 12 110 34Z" fill="#a8123f" stroke="#a8123f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M94 28c-40 0 -66 28 -66 66s28 68 66 68s66 -30 66 -68s-26 -66 -66 -66Z" fill="#cf2452"/>
  <path d="M146 60c12 26 10 66 -16 88c-12 10 -26 14 -36 14c38 0 66 -30 66 -68c0 -13 -5 -25 -14 -34Z" fill="#a8123f" opacity=".55"/>
  <path d="M50 70q10 -24 34 -30" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><circle cx="44" cy="88" r="5" fill="#fff" opacity=".45"/>
  <g transform="rotate(-10 168 122)">
    <circle cx="168" cy="122" r="50" fill="#cf2452"/><circle cx="168" cy="122" r="43" fill="#ffeee6"/>
    <path d="M168 79V165M125 122H211" stroke="#ffd2c4" stroke-width="5" stroke-linecap="round"/>
    ${[[148, 100], [160, 96], [152, 112], [141, 110], [178, 97], [190, 104], [182, 110], [194, 115], [146, 134], [157, 132], [150, 146], [162, 146], [180, 134], [192, 133], [184, 146], [173, 150]].map(([x, y], i) => `<path d="M${x} ${y - 7}q7 7 0 14q-7 -7 0 -14Z" transform="rotate(${(i * 47) % 360} ${x} ${y})" fill="${i % 3 ? "#d8305a" : "#b3163f"}"/><circle cx="${x - 1.5}" cy="${y - 2}" r="1.3" fill="#fff" opacity=".7"/>`).join("")}
    <circle cx="168" cy="122" r="6" fill="#ffd2c4"/>
  </g>
</svg>`;

export const peachPlum = `<svg viewBox="0 0 80 64" aria-hidden="true"><circle cx="30" cy="36" r="22" fill="#ff9f7d"/><path d="M30 15q-8 18 0 43" stroke="#e8744f" stroke-width="2" fill="none"/><circle cx="56" cy="42" r="15" fill="#8c3b6b"/><path d="M30 15q6-12 18-9-4 10-18 9Z" fill="#7fae6a"/></svg>`;
export const tangerine = `<svg viewBox="0 0 80 64" aria-hidden="true"><circle cx="40" cy="38" r="23" fill="#ffa63d"/><circle cx="40" cy="38" r="17" fill="#ffd08a"/><g stroke="#fff" stroke-width="2">${[0, 60, 120].map((a) => `<path d="M23 38H57" transform="rotate(${a} 40 38)"/>`).join("")}</g><path d="M40 15q4-11 16-9-2 10-16 9Z" fill="#6f9e54"/></svg>`;
// Card 04: three launches in a row (grape, fruit and vegetable, coconut ice-cream latte), joined by dashed arrows.
const bunch = (cx, fill, i0) =>
  [[-16, 13], [0, 13], [16, 13], [-8, 27], [8, 27], [0, 41]]
    .map(([dx, y], i) => `<circle class="grape" style="--i:${i0 + i}" cx="${cx + dx}" cy="${y}" r="8.5"/>`)
    .join("");
const heap = (cx, i0) =>
  [[-16, 20], [0, 20], [16, 20], [-8, 35], [8, 35], [24, 35]]
    .map(([dx, y], i) => `<circle class="grape" style="--i:${i0 + i}" cx="${cx - 4 + dx}" cy="${y}" r="8.5" fill="${i % 2 ? "#6aa66b" : "#e7a23c"}"/>`)
    .join("");
export const rounds = `<svg viewBox="0 0 300 56" aria-hidden="true">
          <path class="flow" d="M82 28H114M186 28H218" fill="none" stroke="#f07a4b" stroke-width="2.5" stroke-dasharray="4 7"/>
          <path d="M112 23l7 5-7 5M216 23l7 5-7 5" fill="none" stroke="#f07a4b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <g fill="#8d5bb0">${bunch(50, "#8d5bb0", 0)}</g>
          ${heap(150, 6)}
          <g class="grape" style="--i:12"><path d="M238 22h24l-3 31h-18Z" fill="#c99b6d"/><path d="M238 22h24l-1 9h-22Z" fill="#f4e6d2"/><circle cx="250" cy="17" r="10" fill="#fffaf0" stroke="#ead9c2"/></g>
        </svg>`;

export const tabs = [
  ["think", "怎么想"],
  ["peach", "桃桃"],
  ["pomegranate", "石榴"],
  ["pricing", "价格实验"],
  ["collab", "怎么协作"],
];

export const html = `
<header class="cover cover-tea">
  <div class="awning" aria-hidden="true">${"<i></i>".repeat(11)}</div>
  <p class="kicker">What I've Delivered</p>
  <h2>从单渠道增长到全渠道经营，用实验迭代业务决策。</h2>
  <p class="lede">在古茗科技，我独立负责新品小程序用户增长，并担任全渠道新品 PM，围绕用户分层、权益定价与渠道资源制定策略，推进跨团队落地，再通过实验与经营复盘优化决策。</p>
  <p class="masked">以下经营数据均经过脱敏处理</p>
  <div class="counter">
    <button data-goto="peach">${cup(PEACH)}<span><b>桃桃</b>用户分层<wbr>与权益策略</span></button>
    <button data-goto="pomegranate">${cup(RUBY)}<span><b>石榴</b>新品经营<wbr>与渠道统筹</span></button>
    <button data-goto="pricing">${cup({ ...LEMON, label: "Y−2.1" })}<span><b>价格实验</b>价格响应<wbr>与投入判断</span></button>
  </div>
</header>

<section id="think" class="sec sec-think">
  <p class="kicker">How I Think</p>
  <h3 class="big">拆解业务问题，验证策略，沉淀方法。</h3>
  <p class="lede">我会沿着用户转化链路定位问题，用一致的指标比较策略效果，再通过跨商品、跨渠道复验，判断哪些经验值得复用，以及它们在什么条件下有效。</p>
  <div class="thinks">
    <article class="think" data-reveal>
      <div class="vis vis-flip">
        <span class="tag">同轮对照</span><span class="tag">弹窗<wbr>点击率</span><span class="tag">点击后<wbr>下单率</span>
        <span>折扣券</span><p class="win"><em>100</em><i style="--w:100%"></i></p><p><em>70</em><i style="--w:70%"></i></p>
        <span>一口价券</span><p><em>88</em><i style="--w:88%"></i></p><p class="win"><em>100</em><i style="--w:100%"></i></p>
        <small>各项最高值记为&nbsp;100。两者相乘得曝光下单率：<span class="nw">折扣券&nbsp;80，</span><span class="nw">一口价券&nbsp;<strong>100</strong></span></small>
      </div>
      <h4><b>01</b>沿着转化链路，判断策略是否有效。</h4>
      <p>芭乐项目中，折扣券的弹窗点击率更高，但一口价券点击后的下单率更高。单看任何一个都不完整，我把两者相乘，得到曝光下单率，即看到弹窗的用户中最终购买指定新品的比例：把一口价券记为 100，折扣券为 80。因此，策略评价要沿着触达、点击与购买整条链路看，判断优势最终能否传递到成交。</p>
      <blockquote>点击帮助定位问题，完整链路支持策略选择。</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-retest">
        <div class="fruit f1">${peachPlum}<b>桃李</b><span>单杯券核销更好<br>约为第二杯半价的<br><strong>4.4 倍</strong></span></div>
        <p class="hop"><i></i><span>换商品<br>换渠道<br>再验证</span></p>
        <div class="fruit f2">${tangerine}<b>泰橘</b><span>企微、订阅渠道<br>均支持单杯方案<br>订阅渠道<br><strong>约 2.3 倍</strong></span></div>
      </div>
      <h4><b>02</b>跨项目复验，让经验成为策略依据。</h4>
      <p>桃李项目中，单杯折扣券的核销率约为第二杯半价的 4.4 倍。我由此提出：降低一次购买两杯的门槛，可能更适合新品尝鲜。到泰橘项目，我在企微与订阅渠道再次比较两种权益，结果均支持单杯方案。这让我提高了相似场景下单杯权益的使用优先级，并在商品、人群或优惠条件变化后继续验证。</p>
      <blockquote>相似场景优先复用，条件变化重新验证。</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-leak">
        <div class="pipe">
          <span><b>曝光</b></span><span><b>点击</b></span><span><b>下单</b></span>
        </div>
        <div class="leak-out"><p><span class="lk">曝光下降</span>查发布量<br>与投放情况</p><p><span class="lk">点击率下降</span>查开头、画面<br>与卖点</p><p><span class="lk">下单转化率下降</span>查价格、商品<br>与购买路径</p></div>
      </div>
      <h4><b>03</b>先查清销量下降的原因，再决定调整什么。</h4>
      <p>葡萄项目销量回落后，我沿“曝光—点击—下单”逐层排查，判断问题出在触达规模、内容吸引力，还是购买转化。复盘发现，内容集中发布后缺少持续补充，因此将发布节奏与后续内容供给列为下一轮的改进重点。</p>
      <blockquote>先确定问题发生在哪一步，再选择对应的调整动作。</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-wave">
        ${rounds}
        <div class="rounds-cap"><p><small>葡萄</small><b>发现问题</b>内容集中发布<br>后续补充不足</p><p><small>果蔬</small><b>分批迭代</b>前批收集反馈<br>后批优化 Brief</p><p><small>椰椰冰淇淋拿铁</small><b>同期验证</b>两版同期投放<br>比较效果后<br>择优加推</p></div>
      </div>
      <h4><b>04</b>跨三轮上新，逐步完善双&nbsp;Brief 测试机制。</h4>
      <p>果蔬项目采用两批达人、两版 Brief，根据前批反馈优化后批内容；椰椰冰淇淋拿铁将两版 Brief 同期投放，减少发布时间差异的干扰，并依据效果择优加推。我将每轮复盘落实为下一轮具体的测试与投放安排。</p>
      <blockquote>从发现问题、分批改进到同期对照，让每轮项目都推进方法升级。</blockquote>
    </article>
  </div>
</section>

<section id="peach" class="sec case case-peach">
  <div class="case-head">
    <p class="kicker">Case 01 / User Growth</p>
    <h3 class="big">桃桃：把合适的权益，交给合适的用户。</h3>
    <p class="role">我的角色：小程序新品项目负责人</p>
  </div>
  ${context([
    ["经营难点", "覆盖要广、参与门槛要低，补贴效率要高，怎么兼顾？", "桃桃是季节性回归的新品，小程序承担品牌新老用户的尝鲜和消费承接。往年用手动刮刮乐，要用户主动参与；直接发券覆盖广、好控制，但活动感弱。这次要同时平衡覆盖规模与参与门槛、用户需求与优惠力度、首发出杯与后续经营质量。"],
    ["我的职责", "把人群、券、页面和结果串成一套可执行的规则。", "独立负责小程序侧的活动方案、用户分层与券型设计、触达策略与设计提需、配置协同、上线监控和复盘，在既定的权益库存和资源下组织首发转化。"],
  ])}
  <div class="stage stage-peach" data-reveal>
    ${tiers({
      heads: ["按历史购买圈人", "购买活跃度", "上线后怎么调整"],
      groups: [["跨品尝新人群", ["买过指定相邻桃味", "未买过本次目标新品"]], ["常规相似品人群", ["买过指定相似饮品", "未买过上述相邻桃味"]]],
      rows: [
        ["不按近期活跃度细分", "免单券", "最高权益", "#d9466f", [["", "小比例限量"], ["↓", "用完由立减券承接"]]],
        ["较久未下单", "低价券", "中档权益", "#ff7a4d", [["", "小比例起投"], ["↔", "发放偏慢就扩大人群"], ["↓", "用完由立减券承接"]]],
        ["近期有下单", "立减券", "兜底权益", "#f2a03d", [["", "全量覆盖"], ["↑", "承接上两档<wbr>用完后的用户"]]],
      ],
    })}
    <p class="merge"><span>统一规则</span><span>用互动型动效展示分层投放的权益</span><span>商品页</span></p>
    <div class="pour">
      ${cup({ ...PEACH, cls: "pour-cup" })}
      <div class="pour-num"><p class="num">${count(5)}<small>倍</small></p><p>活动累计出杯规模，对比去年</p></div>
      <div class="ctr"><p>点单页弹窗 CTR</p><div><i style="--w:100%"></i><em>1.27 倍</em></div><div class="dim"><i style="--w:78.8%"></i><em>1 倍<small>同类活动参考</small></em></div></div>
    </div>
  </div>
  ${points([
    ["除了匹配权益，也要让用户看见并方便使用。", ["我将权益展示安排在首页与点单场景，通过动效突出优惠信息，并让用户点击后直达商品详情，减少领取权益后重新寻找商品的步骤。同时限制活动期间的弹窗频次，兼顾新品触达与正常点单体验。"]],
    ["项目复盘：规模扩大之后，如何判断是否值得继续投入？", ["活动取得了较大的出杯规模，弹窗点击率也高于历史同类参考。但这些结果分别反映活动规模与入口吸引力，还不足以说明补贴效率。", "这次项目让我进一步明确：扩大覆盖时，要同时关注新增购买与优惠成本。后续评估应在可比条件下判断活动带来的额外购买，再决定覆盖范围与激励力度，避免仅凭总杯数或平均核销率做选择。"]],
  ])}
</section>

<section id="pomegranate" class="sec case case-ruby">
  <div class="case-head">
    <p class="kicker">Case 02 / New Product GTM</p>
    <h3 class="big">石榴：统筹商品、价盘与渠道，推进新品经营目标达成。</h3>
    <p class="role">我的角色：全渠道新品 PM｜经营策略与上线统筹</p>
  </div>
  ${context([
    ["经营难点", "多渠道的局部表现，如何共同支撑新品目标？", "石榴系列包含主推与副推两款产品，同时承接预售、团购、外卖及节日资源。不同平台的价格、补贴与流量机制各异，需要结合商品推广重点与上线阶段安排策略，评价效果也要回到新品整体表现。"],
    ["我的职责", "将经营目标拆成可执行的商品与渠道计划。", "围绕首周店均出杯目标，梳理主副推产品的推广安排，协调各阶段价盘、渠道资源与上线节点；上线后跟踪执行和经营表现，为后续调整提供依据。"],
  ])}
  <div class="stage stage-ruby" data-reveal>
    <figure class="ruby-art" role="img" aria-label="石榴系列产品示意图">
      <em>产品示意</em>
      ${pomegranate}
      ${[[18, 46, 0], [80, 40, 1], [10, 62, 2], [88, 58, 3], [48, 50, 4]].map(([x, y, i]) => `<i style="left:${x}%;top:${y}%;--i:${i}"></i>`).join("")}
      <div class="ruby-cups">${cup({ ...RUBY, cls: "tall" })}${cup({ ...RUBY, level: 0.8, cls: "short" })}</div>
    </figure>
    <div class="ruby-goal">
      <svg viewBox="-14 -14 228 228" role="img" aria-label="新品整体目标达成率 124%">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff2e" stroke-width="9"/>
        <circle class="ring lap1" cx="100" cy="100" r="90" style="--len:${ringLength.toFixed(1)};--to:0" />
        <circle class="ring lap2" cx="100" cy="100" r="104" style="--len:${outerLength.toFixed(1)};--to:${(outerLength * 0.76).toFixed(1)}" />
        <circle cx="100" cy="100" r="78" fill="#f7d9c8"/><circle cx="100" cy="100" r="73" fill="#b3163f"/>
        ${[0, 60, 120].map((a) => `<path d="M27 100H173" transform="rotate(${a} 100 100)" stroke="#f7d9c8" stroke-width="6"/>`).join("")}
        ${seeds()}
        <circle cx="100" cy="100" r="13" fill="#f7d9c8"/>
      </svg>
      <p class="num">${count(124)}<small>%</small></p><p class="num-cap">新品整体目标达成率</p>
    </div>
    <ul class="channels">
      <li><b>抖音 · 团购</b><span>预售蓄水、套餐与核销承接</span></li>
      <li><b>小程序</b><span>七夕互动、用户触达与新品券</span></li>
      <li><b>外卖平台</b><span>平台资源、补贴与门店承接</span></li>
    </ul>
    <ol class="beats"><li>预售</li><li>七夕活动</li><li>正式期</li></ol>
  </div>
  ${steps([
    ["商品怎么推", "制定方案前，我结合往年石榴与七夕期间的表现、竞品价格带和社媒反馈，梳理主副推产品的推广安排。判断时同时考虑价格、成本与出杯目标，让商品推广重点成为渠道方案的共同依据。", "先明确依据，再安排主副推。"],
    ["价格怎么比", "各平台的标价、优惠券和补贴机制不同，直接比较标价，无法判断实际优惠力度与经营收益。我将用户实付和门店实收分开核对，再结合预售、正式销售阶段的资源安排，协调各渠道价盘与推广方案。", "同时看用户实付与门店实收。"],
    ["结果怎么看", "上线后，我跟踪门店出杯、实收、预售核销与渠道执行情况，判断问题发生在曝光、购买承接还是核销环节，并推动相应调整。统计时<strong>区分成交来源与履约渠道</strong>，避免跨平台购买、到店核销的同一笔消费被重复计算。", "区分成交与履约，再定位问题。"],
  ])}
  ${tradeoff({
    n: "02",
    title: "关键取舍：不同标价，如何服务整体目标？",
    steps: [["遇到的差异", "各平台的标价、券和补贴机制不同，同一款新品在不同渠道的到手价不一样，单看标价无法比较。"], ["我比较的依据"], ["最终选择及原因", "保留各渠道适配的活动方式，同时统一商品卖点、视觉与阶段安排。价差来自平台机制，所以连同机制一起比较；各渠道的打法可以不同，新品的表达和节奏保持一致。"]],
    measures: [["用户实付", "叠加平台券与补贴后，用户实际付了多少，用来判断优惠力度。"], ["门店实收", "核对平台与品牌的出资，门店实际收了多少，用来判断经营收益。"]],
    take: "跨渠道经营，需要同时看清用户实际付了多少、门店实际收了多少，以及每笔成交最终在哪里完成履约。",
  })}
  ${outcome("<strong>新品整体目标达成率 124%。</strong>这次项目让我将评估视角从单个渠道扩展到新品整体：既看渠道组合对出杯目标的贡献，也看优惠叠加后的实收表现，并区分成交与核销，避免局部数据掩盖整体经营情况。")}
</section>

<section id="pricing" class="sec case case-price">
  <div class="case-head">
    <p class="kicker">Case 03 / Pricing Experiment</p>
    <h3 class="big">价格实验：多让利一元，值不值？</h3>
    <p class="role">我的角色：实验方案设计与结果沉淀</p>
  </div>
  ${bands({ cap: "两个价格带的常用促销价，X、Y 为原价", unit: "元", list: [["X 元价格带", "X−2.1"], ["Y 元价格带", "Y−1.1"]] })}
  ${context([
    ["经营难点", "只比两个价格，分不清是降价起了作用，还是跨过了心理门槛。", "新品运营常遇到“X−2.1 还是 X−1.1、Y−1.1 还是 Y−0.1”的选择。只比两个价格，即使低价卖得更多，也分不清是普通降价的作用，还是跨过了某个心理门槛；新品热度、城市和用户结构还会干扰结论。"],
    ["我的职责", "为后续促销提供可验证的价格依据。", "负责价格专项的方案设计与结果沉淀，让定价判断同时覆盖成交响应、额外补贴与经营质量。"],
  ])}
  <div class="stage stage-price" data-reveal data-step="0">
    <p class="stage-cap">Y 元价格带 · 四档促销价 + 空白对照组 <em>点一级台阶试试</em></p>
    <div class="stairs">
      <div class="stair-cup">${cup({ ...LEMON })}</div>
      ${prices.map((p, i) => `<button class="stair${i === best ? " best" : ""}" style="--i:${i}" data-step="${i}" aria-label="${p} 元">${i ? `<small>−1 元</small>` : ""}<b>${p}</b><span>元</span>${i === usual ? `<em>常用价</em>` : ""}</button>`).join("")}
      <p class="stamp">核销表现<br>最佳</p>
    </div>
    <p class="control"><b>空白对照组</b>不发券，识别促销带来的额外购买</p>
    <ul class="guards"><li><b>稳定老品</b>减少热度干扰</li><li><b>等步长</b>比较边际响应</li><li><b>到手价可见</b>覆盖选购决策</li></ul>
    <p class="verdict"><b>Y−2.1 元</b>形成该价格带的促销参考。</p>
  </div>
  ${steps([
    ["在哪里测", "选出杯稳定的成熟老品，避开新品、联名和强季节热度；按用户分流并控制交叉领券，尽量在相同门店环境下比较。", "选稳定老品，排除热度干扰。"],
    ["价格怎么设", "在 Y 元价格带，以常用价 Y−1.1 元为参照，测 Y−0.1、Y−1.1、Y−2.1、Y−3.1 四档促销价，每档相差 1 元，另设不发券的空白对照组。既看价格逐步下降的响应，也比较跨过阈值前后的边际变化。", "四档等步长，加不发券的对照组。"],
    ["结果怎么用", "把目标品核销与出杯、额外优惠成本和同品类替代一起评估，并要求前端展示实际到手价，让实验覆盖完整的选购决策。", "核销之外，还要算让利和替代。"],
  ])}
  ${tradeoff({
    n: "03",
    title: "关键取舍：核销最好的价格，要不要直接放大？",
    steps: [["遇到的差异", "Y−2.1 元核销表现最佳，但多让的一元会落在全部用券订单上，核销最好不等于经营收益最好。"], ["我比较的依据"], ["最终选择及原因", "先区分目标：扩大尝鲜看购买响应，追求经营收益看实际收入、优惠承担与品类替代。要不要放大 Y−2.1 元，结合边际补贴和品类净增量再定。"]],
    measures: [["购买响应", "每降 1 元，额外购买是否继续增加，用来判断尝鲜拉动。"], ["经营收益", "实际收入、优惠承担与同品类替代，用来判断让利是否值得。"]],
    take: "多优惠一元，要核算全部用券订单的让利，再判断额外销量是否值得。",
  })}
  ${outcome("<strong>Y−2.1 元的核销表现最佳。</strong>再降到 Y−3.1 元没有更好，为这个价格带的促销提供了参考。这次项目让我把“降价是否有效”拆成两个问题：用户是否多买，以及多让的钱是否值得。")}
</section>

<section id="collab" class="sec sec-work">
  <p class="kicker">How I Work</p>
  <h3 class="big">把判断写清楚，把协作往前推。</h3>
  <p class="lede">让策略成为可执行的规则，让反馈能够转化为下一步动作。</p>
  <div class="works">
    <button class="workrow" data-goto="peach" data-reveal><b>01</b><span><strong>先让方案可执行</strong>写清楚人群条件、权益优先级、页面去向与库存兜底，让设计、配置与数据围绕同一套规则工作。<em>桃桃：从分层策略到上线承接</em></span></button>
    <button class="workrow" data-goto="pomegranate" data-reveal><b>02</b><span><strong>围绕共同目标协调</strong>遇到价盘与资源分歧时，把阶段目标、用户实付和各方出资放到一起讨论，明确取舍与负责人。<em>石榴：整合渠道方案与上线节奏</em></span></button>
    <button class="workrow" data-camp-goto="ai:science" data-reveal><b>03</b><span><strong>让每轮工作留下资产</strong>保留方案、判断条件和复盘记录。能重复使用的内容，进一步整理成模板、组件或 skill。<em>AI 创作：文件交接与规则回写</em></span></button>
  </div>
</section>`;

export function mount(root) {
  const price = root.querySelector(".stage-price");
  const go = (i) => (price.dataset.step = i);
  let timers = [];
  price.addEventListener("revealed", () => {
    timers = [1, 2].map((i) => setTimeout(() => go(i), 500 + i * 650));
  });
  price.querySelectorAll(".stair").forEach((b) =>
    b.addEventListener("click", () => {
      timers.forEach(clearTimeout);
      go(b.dataset.step);
    }),
  );
}
