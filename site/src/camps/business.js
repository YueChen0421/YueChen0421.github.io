import { cup, PEACH, RUBY, LEMON, steps, count, context, outcome, tradeoff } from "./kit.js";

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

// Peach stage: who gets which offer. A purchase-history gate on the left fans out to three rows,
// highest offer first; each row is a state, its coupon and how the coupon is issued. The rail on the
// right carries the two capped coupons down to the fallback row. t holds the labels of either language.
const how = (items) => items.map(([k, text]) => `<li${k ? ` data-k="${k}"` : ""}>${text}</li>`).join("");
export const tiers = (t) => `<div class="tiers">
  <p class="tier-h h1"><b>01</b>${t.heads[0]}</p>
  <div class="gate"><svg viewBox="0 0 40 34" aria-hidden="true"><path d="M3 3h34L24 18v11l-8 3V18Z"/></svg><p>${t.gate[0]}</p><i></i><p class="gate-out">${t.gate[1]}</p></div>
  <svg class="fork" viewBox="0 0 26 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C13 60 13 20 26 20M0 60H26M0 60C13 60 13 100 26 100" pathLength="1" vector-effect="non-scaling-stroke"/></svg>
  <div class="tier-heads"><p class="tier-h h2"><b>02</b>${t.heads[1]}</p><p class="tier-h h3"><b>03</b>${t.heads[2]}</p></div>
  ${t.rows.map(([who, gift, rank, color, items], i) => `<div class="tier" style="--lane:${color};--r:${i + 2};--i:${i}"><p class="t-who">${who}</p><p class="ticket"><span>${gift}<small>${rank}</small></span></p><ul class="t-how">${how(items)}</ul></div>`).join("")}
  <div class="rail" aria-hidden="true"><i></i></div>
</div>`;

export const prices = ["15.9", "14.9", "13.9", "12.9"],
  best = 2;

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
  <div class="counter">
    <button data-goto="peach">${cup(PEACH)}<span><b>桃桃</b>用户分层与权益策略</span></button>
    <button data-goto="pomegranate">${cup(RUBY)}<span><b>石榴</b>新品经营与渠道统筹</span></button>
    <button data-goto="pricing">${cup({ ...LEMON, label: "13.9" })}<span><b>价格实验</b>价格响应与投入判断</span></button>
  </div>
</header>

<section id="think" class="sec sec-think">
  <p class="kicker">How I Think</p>
  <h3 class="big">拆解业务问题，验证策略，沉淀方法。</h3>
  <p class="lede">我会沿着用户转化链路定位问题，用一致的指标比较策略效果，再通过跨商品、跨渠道复验，判断哪些经验值得复用，以及它们在什么条件下有效。</p>
  <div class="thinks">
    <article class="think" data-reveal>
      <div class="vis vis-flip">
        <span class="tag">同轮对照</span><span class="tag">弹窗点击率</span><span class="tag">下单率</span>
        <span>8 折券</span><p class="win"><em>22.43%</em><i style="--w:100%"></i></p><p><em>2.47%</em><i style="--w:80.2%"></i></p>
        <span>10.9 元</span><p><em>19.67%</em><i style="--w:87.7%"></i></p><p class="win"><em>3.08%</em><i style="--w:100%"></i></p>
        <small>下单率 = 指定品下单人数 / 成功触达人数</small>
      </div>
      <h4><b>01</b>沿着转化链路，判断策略是否有效。</h4>
      <p>芭乐项目中，8 折券的点击率更高，但 10.9 元方案在点击后的购买转化更好。我将两种方案统一到“成功触达后，有多少人购买指定新品”来比较，发现 10.9 元方案的下单率更高。因此，策略评价需要同时看触达、点击与购买，判断优势最终能否传递到成交。</p>
      <blockquote>点击帮助定位问题，完整链路支持策略选择。</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-retest">
        <div class="fruit f1">${peachPlum}<b>桃李</b><span>单杯券核销更好<br>约为第二杯半价的<br><strong>4.4 倍</strong></span></div>
        <p class="hop"><i></i><span>换商品<br>换渠道<br>再验证</span></p>
        <div class="fruit f2">${tangerine}<b>泰橘</b><span>企微、订阅渠道<br>均支持单杯方案<br>订阅渠道<br><strong>7.4% vs. 3.2%</strong></span></div>
      </div>
      <h4><b>02</b>跨项目复验，让经验成为策略依据。</h4>
      <p>桃李项目中，单杯 8 折券的核销率约为第二杯半价的 4.4 倍。我由此提出：降低一次购买两杯的门槛，可能更适合新品尝鲜。到泰橘项目，我在企微与订阅渠道再次比较两种权益，结果均支持单杯方案。这让我提高了相似场景下单杯权益的使用优先级，并在商品、人群或优惠条件变化后继续验证。</p>
      <blockquote>相似场景优先复用，条件变化重新验证。</blockquote>
    </article>
    <article class="think" data-reveal>
      <div class="vis vis-leak" data-leak="0">
        <div class="pipe" role="tablist" aria-label="损失环节">
          <button role="tab" data-l="0"><b>曝光</b></button><button role="tab" data-l="1"><b>点击</b></button><button role="tab" data-l="2"><b>下单</b></button>
        </div>
        <div class="leak-out"><p><span>曝光下降</span>查发布量<br>与投放情况</p><p><span>点击率下降</span>查开头、画面<br>与卖点</p><p><span>下单转化率下降</span>查价格、商品<br>与购买路径</p></div>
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
      <p>从葡萄项目发现发布节奏问题，到果蔬项目采用两批达人、两版 Brief，根据前批反馈优化后批内容；再到椰椰冰淇淋拿铁，将两版 Brief 同期投放，减少发布时间差异的干扰，并依据效果择优加推。我将每轮复盘落实为下一轮具体的测试与投放安排。</p>
      <blockquote>从发现问题、分批改进到同期对照，让每轮项目都推进方法升级。</blockquote>
    </article>
  </div>
</section>

<section id="peach" class="sec case case-peach">
  <div class="case-head">
    <p class="kicker">Case 01 / User Growth</p>
    <h3 class="big">桃桃：把合适的权益，交给合适的用户。</h3>
    <p class="role">我的角色：小程序新品活动负责人</p>
    <p>我负责季节性新品的小程序增长。把口味偏好、活跃状态和已有权益结合起来，设计分层发券与游戏化承接，让“看到新品”顺畅地走向“愿意尝鲜”。</p>
  </div>
  ${context([
    ["经营难点", "覆盖要广、参与门槛要低，尝鲜还要有动力，怎么兼顾？", "桃桃是季节性回归的新品，小程序承担品牌老用户的尝鲜和消费承接。往年用手动刮刮乐，要用户主动参与；直接发券覆盖广、好控制，但活动感弱。这次要同时平衡覆盖规模与参与门槛、用户需求与优惠力度、首发出杯与后续经营质量。"],
    ["我的职责", "把人群、券、页面和结果串成一套可执行的规则。", "独立负责小程序侧的活动方案、人群与券型设计、触达与设计提需、配置协同、上线监控和复盘，在既定的权益库存和资源下组织首发转化。"],
  ])}
  <div class="stage stage-peach" data-reveal>
    <p class="stage-cap">两层判断，一套调整机制</p>
    ${tiers({
      heads: ["偏好是否相关", "需要怎样的激励", "上线后怎么调整"],
      gate: ["历史购买记录", "相关口味人群"],
      rows: [
        ["指定桃桃产品未购", "免单券", "最高权益", "#d9466f", [["", "小比例限量"], ["↓", "用完由立减 3 元承接"]]],
        ["较久未下单", "9.9 元券", "中档权益", "#ff7a4d", [["", "小比例起投"], ["↔", "发放偏慢就扩大人群"], ["↓", "用完由立减 3 元承接"]]],
        ["近期下过单", "立减 3 元", "兜底权益", "#f2a03d", [["", "全量覆盖"], ["↑", "承接上两档用完后的用户"]]],
      ],
    })}
    <p class="merge"><span>统一规则</span><span>动效展示</span><span>商品页</span></p>
    <div class="pour">
      ${cup({ ...PEACH, cls: "pour-cup" })}
      <div class="pour-num"><p class="num">${count(35.6, 1)}<small>万杯</small></p><p>活动累计出杯</p></div>
      <div class="ctr"><p>点单页弹窗 CTR</p><div><i style="--w:100%"></i><em>30.15%</em></div><div class="dim"><i style="--w:78.8%"></i><em>23.77%<small>同类活动参考</small></em></div></div>
    </div>
  </div>
  ${steps([
    ["谁该拿什么券", "先用历史购买记录筛出口味相关的人群，再按用户状态配权益：没买过指定桃桃产品的用户，小比例投放免单券；较久未下单的用户给 9.9 元券，小比例起投；近期下过单的用户全量覆盖立减 3 元券。", "先看偏好是否相关，再按用户状态配权益。"],
    ["权益怎么被看见", "首发头几天在首页和点单页用权益动效展示，每位用户活动期间只弹一次；系统按人群规则发券，展示后直达商品详情。企微和订阅消息配合新品通知与权益承接。", "动效展示一次，点击直达商品。"],
    ["上线后怎么调", "跟踪各券的发放速度、库存和每日出杯，按上线前定好的规则调整：发放偏慢就扩大相关偏好人群，高价值券用完由立减 3 元券承接。首发前三天贡献了绝大部分出杯，提醒也集中在这个窗口。", "规则先定好，按发放和库存调整。"],
    ["结果怎么看", "发券、核销、人数、订单、杯数分开统计，首页与点单页分别看 CTR；覆盖、转化和后续购买也分开评价，不让一个指标代表整场活动。", "分开统计，再判断扩不扩。"],
  ])}
  ${tradeoff({
    n: "04",
    title: "关键取舍：覆盖扩大后核销率下降，还要不要扩？",
    steps: [["遇到的差异", "覆盖扩大后，平均核销率可能下降，总出杯仍会增加，两个指标给出相反的信号。"], ["我比较的依据"], ["最终选择及原因", "覆盖、转化和后续购买分开评价，用同期对照的品牌订单与贡献决定下一轮预算。继续优化时，识别哪些人轻券即可转化、哪些人需要更强刺激。"]],
    measures: [["额外购买", "和同期对照比，活动多带来了多少购买。"], ["补贴收益", "多发出的优惠，换来的额外购买是否值得。"]],
    take: "核销率下降不等于活动变差，要看额外购买能否覆盖多出的补贴。",
  })}
  ${outcome("<strong>活动累计出杯约 35.6 万杯，点单页弹窗 CTR 30.15%。</strong>出杯是去年同类活动规模的 5 倍以上，CTR 高于历史同类的 23.77%，规模主要由首发窗口和广覆盖的权益承接。这次项目让我把活动成绩和经营判断分开：出杯与 CTR 说明规模，额外购买与补贴收益决定下一轮扩不扩。")}
</section>

<section id="pomegranate" class="sec case case-ruby">
  <div class="case-head">
    <p class="kicker">Case 02 / New Product GTM</p>
    <h3 class="big">石榴：统筹商品、价盘与渠道，推进新品经营目标达成。</h3>
    <p class="role">我的角色：全渠道新品 PM｜经营策略与上线统筹</p>
    <p>七夕上新叠加预售、平台优惠与节日活动，需要同时考虑主副推产品的推广安排，以及不同渠道的价格和资源配置。我围绕首周店均出杯目标，整合阶段价盘、渠道推广与上线节奏，并在上线后跟踪执行和经营表现。</p>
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
    measures: [["用户实付", "叠加平台券与补贴后，用户实际付了多少，用来判断优惠力度。"], ["门店实收", "核对平台与品牌各自的出资，门店实际收了多少，用来判断经营收益。"]],
    take: "跨渠道经营，需要同时看清用户实际付了多少、门店实际收了多少，以及每笔成交最终在哪里完成履约。",
  })}
  ${outcome("<strong>新品整体目标达成率 124%。</strong>这次项目让我将评估视角从单个渠道扩展到新品整体：既看渠道组合对出杯目标的贡献，也看优惠叠加后的实收表现，并区分成交与核销，避免局部数据掩盖整体经营情况。")}
</section>

<section id="pricing" class="sec case case-price">
  <div class="case-head">
    <p class="kicker">Case 03 / Pricing Experiment</p>
    <h3 class="big">价格实验：多让利一元，值不值？</h3>
    <p class="role">我的角色：实验方案设计与结果沉淀</p>
    <p>我将常见的“两档价格选一个”推进为等步长四价方案，用成熟老品降低新品热度干扰，为促销价盘建立更连续的比较依据。</p>
  </div>
  ${context([
    ["经营难点", "只比两个价格，分不清是降价起了作用，还是跨过了心理门槛。", "新品运营常遇到“9.9 还是 10.9、14.9 还是 15.9”的选择。只比两个价格，即使低价卖得更多，也分不清是普通降价的作用，还是跨过了某个心理门槛；新品热度、城市和用户结构还会干扰结论。"],
    ["我的职责", "为后续促销提供可验证的价格依据。", "负责价格专项的方案设计与结果沉淀，让定价判断同时覆盖成交响应、额外补贴与经营质量。"],
  ])}
  <div class="stage stage-price" data-reveal data-step="0">
    <p class="stage-cap">原价 16 元 · 四档促销价 + 空白对照组 <em>点一级台阶试试</em></p>
    <div class="stairs">
      <div class="stair-cup">${cup({ ...LEMON })}</div>
      ${prices.map((p, i) => `<button class="stair${i === best ? " best" : ""}" style="--i:${i}" data-step="${i}" aria-label="${p} 元">${i ? `<small>−1 元</small>` : ""}<b>${p}</b><span>元</span></button>`).join("")}
      <p class="stamp">核销表现<br>最佳</p>
    </div>
    <p class="control"><b>空白对照组</b>不发券，识别促销带来的额外购买</p>
    <ul class="guards"><li><b>稳定老品</b>减少热度干扰</li><li><b>等步长</b>比较边际响应</li><li><b>到手价可见</b>覆盖选购决策</li></ul>
    <p class="verdict"><b>13.9 元</b>形成该价格带的促销参考。</p>
  </div>
  ${steps([
    ["在哪里测", "选出杯稳定的成熟老品，避开新品、联名和强季节热度；按用户分流并控制交叉领券，尽量在相同门店环境下比较。", "选稳定老品，排除热度干扰。"],
    ["价格怎么设", "原价 16 元的产品，测 15.9、14.9、13.9、12.9 四档促销价，每档相差 1 元，另设不发券的空白对照组。既看价格逐步下降的响应，也比较跨过阈值前后的边际变化。", "四档等步长，加不发券的对照组。"],
    ["结果怎么用", "把目标品核销与出杯、额外优惠成本和同品类替代一起评估，并要求前端展示实际到手价，让实验覆盖完整的选购决策。", "核销之外，还要算让利和替代。"],
  ])}
  ${tradeoff({
    n: "03",
    title: "关键取舍：核销最好的价格，要不要直接放大？",
    steps: [["遇到的差异", "13.9 元核销表现最佳，但多让的一元会落在全部用券订单上，核销最好不等于经营收益最好。"], ["我比较的依据"], ["最终选择及原因", "先区分目标：扩大尝鲜看购买响应，追求经营收益看实际收入、优惠承担与品类替代。是否放大 13.9 元，结合边际补贴和品类净增量再定。"]],
    measures: [["购买响应", "每降 1 元，额外购买是否继续增加，用来判断尝鲜拉动。"], ["经营收益", "实际收入、优惠承担与同品类替代，用来判断让利是否值得。"]],
    take: "多优惠一元，要核算全部用券订单的让利，再判断额外销量是否值得。",
  })}
  ${outcome("<strong>13.9 元的核销表现最佳。</strong>再降到 12.9 元没有更好，为这个价格带的促销提供了参考。这次项目让我把“降价是否有效”拆成两个问题：用户是否多买，以及多让的钱是否值得。")}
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
  const leak = root.querySelector(".vis-leak");
  leak.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => (leak.dataset.leak = b.dataset.l)),
  );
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
