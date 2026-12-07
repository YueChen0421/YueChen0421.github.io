// Internships and the OneFold start-up. Drawings take the labels of either language.
import { two, mountReels } from "./expression.js";

const C = "#c8414b",
  D = "#8e2330",
  T = "#fbe5e1",
  P = "#f3b9b3",
  R = "#e88a86",
  L = "#ecc9c3",
  G = "#e9a23b",
  OK = "#2f9e6e",
  INK = "#23302d";

const heart = (x, y, s) =>
  `M${x} ${y}l-${s}-${(s * 0.95).toFixed(1)}a${(s * 0.6).toFixed(1)} ${(s * 0.6).toFixed(1)} 0 0 1 ${s}-${(s * 0.75).toFixed(1)} ${(s * 0.6).toFixed(1)} ${(s * 0.6).toFixed(1)} 0 0 1 ${s} ${(s * 0.75).toFixed(1)}Z`;
const arrow = (x, y) => `<path d="M${x - 7} ${y - 6}l7 6-7 6" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

// RedNote: a feed of note cards; hearts float up from the likes.
export const feed = `<svg class="banner" viewBox="0 0 280 136" aria-hidden="true">
  ${[[18, 26, -6, P], [104, 12, 3, R], [190, 28, 8, "#f6d0a8"]]
    .map(([x, y, r, f]) => `<g transform="rotate(${r} ${x + 36} ${y + 50})"><rect x="${x}" y="${y}" width="72" height="96" rx="9" fill="#fff" stroke="${L}"/><rect x="${x + 6}" y="${y + 6}" width="60" height="52" rx="6" fill="${f}"/><path d="M${x + 9} ${y + 70}h46M${x + 9} ${y + 79}h30" stroke="${L}" stroke-width="4" stroke-linecap="round"/><path d="${heart(x + 58, y + 90, 4)}" fill="${C}"/></g>`)
    .join("")}
  ${[[150, 0], [66, 1], [236, 2], [112, 3]].map(([x, i]) => `<path class="float" style="--i:${i}" d="${heart(x, 132, 7)}" fill="${C}"/>`).join("")}
</svg>`;

// bilibili: a player with comments scrolling across the picture.
export const player = `<svg class="banner" viewBox="0 0 280 136" aria-hidden="true">
  <defs><clipPath id="player-screen"><rect x="18" y="14" width="244" height="86" rx="8"/></clipPath></defs>
  <rect x="10" y="6" width="260" height="124" rx="14" fill="${INK}"/>
  <rect x="18" y="14" width="244" height="86" rx="8" fill="#f6c98e"/>
  <g clip-path="url(#player-screen)"><circle cx="208" cy="40" r="12" fill="#fff3d6"/><path d="M18 84Q70 46 112 72T196 62T262 70V100H18Z" fill="${R}"/><path d="M18 92Q90 66 150 86T262 84V100H18Z" fill="${C}"/></g>
  <circle cx="140" cy="57" r="17" fill="#23302d" opacity=".55"/><path d="M134 48v18l15-9Z" fill="#fff"/>
  <g clip-path="url(#player-screen)">${[[20, 60, "#fff", 196], [34, 44, D, 70], [48, 72, "#fff", 150], [62, 52, D, 40], [78, 40, "#fff", 120], [26, 50, D, 110]]
    .map(([y, w, f, x], i) => `<rect class="comment" style="--i:${i};--x:${x}px" x="262" y="${y}" width="${w}" height="9" rx="4.5" fill="${f}" opacity=".9"/>`)
    .join("")}</g>
  <rect x="18" y="112" width="244" height="5" rx="2.5" fill="#56645f"/>
  <rect class="progress" x="18" y="112" width="244" height="5" rx="2.5" fill="${C}"/>
</svg>`;

// One drawing per lesson.
export const draw = {
  pool: (t) => `<svg viewBox="0 0 320 210">
  <rect x="21" y="58" width="46" height="60" rx="8" fill="${P}" transform="rotate(-9 44 88)"/>
  <rect x="34" y="54" width="46" height="60" rx="8" fill="${R}" transform="rotate(-2 57 84)"/>
  <g transform="rotate(6 72 88)"><rect x="49" y="58" width="46" height="60" rx="8" fill="#fff" stroke="${C}" stroke-width="2"/><rect x="56" y="65" width="32" height="24" rx="4" fill="${T}"/><path d="M60 98h24M60 106h14" stroke="${L}" stroke-width="4" stroke-linecap="round"/><path d="${heart(86, 110, 4)}" fill="${C}"/></g>
  <text x="58" y="150" text-anchor="middle" class="lb">${t.notes}</text>
  <path d="M104 96h18" stroke="${C}" stroke-width="2.5" stroke-dasharray="3 5"/>${arrow(128, 96)}
  <path d="M136 162H304" stroke="${L}" stroke-width="2"/>
  ${[[140, 40, P], [198, 76, R], [256, 120, C]].map(([x, h, f], i) => `<rect class="rise" style="--i:${i}" x="${x}" y="${162 - h}" width="44" height="${h}" rx="6" fill="${f}"/><text x="${x + 22}" y="184" text-anchor="middle" class="la">${t.steps[i]}</text>`).join("")}
  <text x="304" y="30" text-anchor="end" class="ln">${t.ctr}</text>
</svg>`,

  prizes: (t) => {
    const box = (x, done) =>
      `<rect x="${x}" y="105" width="30" height="24" rx="3" fill="${P}"/><rect x="${x + 13}" y="105" width="4" height="24" fill="${C}"/><path d="M${x + 15} 105c-6-7-11-3-6 0M${x + 15} 105c6-7 11-3 6 0" fill="none" stroke="${C}" stroke-width="2"/>` +
      (done ? `<circle cx="${x + 15}" cy="88" r="8" fill="${OK}"/><path d="M${x + 11} 88l3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : "");
    return `<svg viewBox="0 0 320 222">
  ${[[46, 84], [136, 48], [190, 84]].map(([x, w], i) => `<rect x="${x}" y="12" width="${w}" height="26" rx="13" fill="#fff" stroke="${L}" stroke-width="1.5"/><text x="${x + w / 2}" y="29.5" text-anchor="middle" class="la">${t.fields[i]}</text>`).join("")}
  <path d="M88 38L150 68M160 38V68M232 38L170 68" stroke="${L}" stroke-width="1.5"/>
  <path d="M136 129V92a24 24 0 0 1 48 0V129" fill="${T}" stroke="${D}" stroke-width="3"/>
  <path d="M151 100l6 6 12-13" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 130H308" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  ${[24, 56, 88, 120, 200, 232, 264, 296].map((x) => `<circle cx="${x}" cy="138" r="4" fill="${L}"/>`).join("")}
  ${box(24, false)}${box(80, false)}${box(206, true)}${box(256, true)}
  <circle cx="54" cy="104" r="8" fill="${G}"/><path d="M54 100v4.5h3.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <text x="54" y="86" text-anchor="middle" class="la">${t.delay}</text>
  <path d="M39 146Q39 182 112 182M208 182Q271 182 271 150" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="4 5"/>
  <path d="M265 156l6-8 6 8" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="112" y="170" width="96" height="24" rx="12" fill="#fff" stroke="${G}" stroke-width="1.5"/>
  <text x="160" y="186.5" text-anchor="middle" class="lb">${t.plan}</text>
  <text x="160" y="216" text-anchor="middle" class="la">${t.stat}</text>
</svg>`;
  },

  risks: (t) => `<svg viewBox="0 0 320 220">
  <rect x="6" y="20" width="190" height="192" rx="12" fill="#fff" stroke="${L}" stroke-width="2"/>
  <rect x="71" y="11" width="60" height="18" rx="6" fill="${D}"/>
  <text x="101" y="52" text-anchor="middle" class="lb">${t.title}</text>
  ${[...t.done.map((s) => [s, true]), ...t.miss.map((s) => [s, false])]
    .map(([s, done], i) => {
      const y = 80 + i * 28;
      return done
        ? `<rect x="20" y="${y - 13}" width="16" height="16" rx="4" fill="${OK}"/><path d="M24 ${y - 5}l3 3 6-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="46" y="${y}" class="la">${s}</text>`
        : `<rect class="gap" style="--i:${i}" x="14" y="${y - 19}" width="174" height="26" rx="7" fill="${T}"/><rect x="20" y="${y - 13}" width="16" height="16" rx="4" fill="#fff" stroke="${C}" stroke-width="1.5" stroke-dasharray="3 2"/><text x="46" y="${y}" class="lm">${s}</text>`;
    })
    .join("")}
  <path d="M199 118h6v80h-6M205 157h5" fill="none" stroke="${C}" stroke-width="2"/>
  <text x="261.5" y="98" text-anchor="middle" class="la">${t.next}</text>
  ${t.add.map((s, i) => `<rect x="210" y="${110 + i * 34}" width="103" height="26" rx="13" fill="${C}"/><text x="261.5" y="${128 + i * 34}" text-anchor="middle" class="lw">${s}</text>`).join("")}
</svg>`,

  weekly: (t) => `<svg viewBox="0 0 320 220">
  <text x="16" y="24" class="la">${t.title}</text>
  <text x="16" y="54" class="lb">${t.mine}</text>
  <rect x="16" y="62" width="288" height="24" rx="12" fill="${T}"/>
  <rect class="grow" x="16" y="62" width="288" height="24" rx="12" fill="${C}"/>
  <text x="292" y="79" text-anchor="end" class="lv">5.4%</text>
  <text x="16" y="112" class="lb">${t.avg}</text>
  <rect x="16" y="120" width="288" height="24" rx="12" fill="${T}"/>
  <rect class="grow" style="--i:1" x="16" y="120" width="117" height="24" rx="12" fill="${R}"/>
  <text x="143" y="137" class="ld">2.2%</text>
  <rect x="16" y="160" width="126" height="54" rx="10" fill="#fff" stroke="${L}" stroke-width="1.5"/>
  <path d="M28 181l5-8 5 8Z" fill="${OK}"/><text x="44" y="181" class="lb">Top</text>
  <path d="M28 194h86M28 203h60" stroke="${L}" stroke-width="5" stroke-linecap="round"/>
  <rect x="154" y="160" width="150" height="54" rx="10" fill="#fff" stroke="${L}" stroke-width="1.5"/>
  <path d="M166 173l5 8 5-8Z" fill="${C}"/><text x="182" y="181" class="lb">Bottom</text>
  <text x="292" y="181" text-anchor="end" class="la">${t.swap}</text>
  <path d="M166 194h86" stroke="${L}" stroke-width="5" stroke-linecap="round" opacity=".45"/>
  <path d="M166 203h60" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
</svg>`,

  beats: (t) => {
    // Shot blocks along one episode: fast cuts for action, longer takes for character growth.
    const cuts = [
      [[0, 26, P], [26, 16, C], [42, 36, R], [78, 20, D], [98, 50, C], [148, 22, P], [170, 34, R]],
      [[0, 58, P], [58, 46, R], [104, 54, C], [158, 46, P]],
    ];
    return `<svg viewBox="0 0 320 200">
  <text x="16" y="31" class="la">${t.beat}</text>
  ${Array.from({ length: 13 }, (_, i) => `<path d="M${100 + i * 17} ${i % 3 ? 26 : 19}V33" stroke="${i % 3 ? L : C}" stroke-width="2"/>`).join("")}
  ${cuts
    .map(
      (row, r) =>
        `<text x="16" y="${71 + r * 46}" class="lb">${t.types[r]}</text><rect x="100" y="${52 + r * 46}" width="204" height="28" rx="7" fill="#fff" stroke="${L}" stroke-width="1.5"/>` +
        row.map(([x, w, f]) => `<rect x="${102 + x}" y="${55 + r * 46}" width="${w - 3}" height="22" rx="4" fill="${f}"/>`).join(""),
    )
    .join("")}
  <g class="playhead"><path d="M100 40V134" stroke="${G}" stroke-width="2.5"/><path d="M94 39h12l-6 7Z" fill="${G}"/></g>
  <path d="M202 138v14M197 147l5 6 5-6" fill="none" stroke="${D}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="117" y="160" width="170" height="30" rx="15" fill="${D}"/>
  <text x="202" y="179.5" text-anchor="middle" class="lw">${t.ai}</text>
</svg>`;
  },

  path: (t) => {
    const at = (r, deg) => [160 + r * Math.cos((deg * Math.PI) / 180), 84 + r * Math.sin((deg * Math.PI) / 180)];
    const ups = Array.from({ length: 10 }, (_, i) => at(64, 25 + (i * 130) / 9)),
      unis = Array.from({ length: 6 }, (_, i) => at(104, 38 + i * 20.8));
    return `<svg viewBox="0 0 320 222">
  ${t.steps.map((s, i) => `<text x="${56 + i * 104}" y="18" text-anchor="middle" class="lb">${s}</text><circle cx="${56 + i * 104}" cy="54" r="24" fill="${[P, C, D][i]}"/><text x="${56 + i * 104}" y="61" text-anchor="middle" class="lk">${i + 1}</text>`).join("")}
  <path d="M86 54h32M190 54h32" stroke="${C}" stroke-width="2.5" stroke-dasharray="3 5"/>${arrow(124, 54)}${arrow(228, 54)}
  ${[...ups, ...unis].map(([x, y], i) => `<path class="link" style="--i:${i}" d="M160 80L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${L}" stroke-width="1.5" pathLength="1"/>`).join("")}
  ${ups.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${C}"/>`).join("")}
  ${unis.map(([x, y]) => `<rect x="${(x - 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="12" height="12" rx="2" fill="${G}"/>`).join("")}
  <circle cx="${t.key + 5}" cy="210" r="5" fill="${C}"/><text x="${t.key + 15}" y="214.5" class="la">${t.ups}</text>
  <rect x="${t.key + 131}" y="205" width="10" height="10" rx="2" fill="${G}"/><text x="${t.key + 147}" y="214.5" class="la">${t.unis}</text>
</svg>`;
  },
};

export const lesson = (n, art, title, body, take) =>
  `<article class="lesson" data-reveal><figure class="lesson-art" aria-hidden="true">${art}</figure><div><b class="num">${two(n)}</b><h4>${title}</h4><p>${body}</p><blockquote>${take}</blockquote></div></article>`;

// OneFold's 61 members by role, as seats in a small house: each role fills one wedge.
export const roles = [22, 13, 8, 5, 4, 4, 3, 2];
const roleColors = [C, G, "#2f8f8a", "#4a5bb5", "#8a4f8f", "#6a9b4b", "#e27a9a", "#8c7a6b"];
const seatList = [9, 11, 13, 13, 15]
  .flatMap((n, r) =>
    Array.from({ length: n }, (_, k) => {
      const a = ((160 - (k * 140) / (n - 1)) * Math.PI) / 180,
        radius = 70 + r * 24;
      return [200 + radius * Math.cos(a), 26 + radius * Math.sin(a), a];
    }),
  )
  .sort((p, q) => q[2] - p[2]);
const seatColors = roles.flatMap((n, i) => Array(n).fill(roleColors[i]));
export const seats = `<svg class="seats" viewBox="0 0 400 208" aria-hidden="true">
  <path d="M146 4h108l-8 22h-92Z" fill="${D}"/><path d="M200 8v12M195 20h10" stroke="#ffe7b8" stroke-width="2" stroke-linecap="round"/><circle cx="200" cy="8" r="3" fill="#ffe7b8"/>
  ${seatList.map(([x, y], i) => `<circle class="seat" style="--i:${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="${seatColors[i]}"/>`).join("")}
</svg>`;
export const roster = (names) =>
  `<ul class="roster">${names.map((n, i) => `<li style="--rc:${roleColors[i]}"><i></i>${n}<b>${roles[i]}</b></li>`).join("")}</ul>`;

// Shows at the bookstore: /img/photos/onefold1.webp … onefold5.webp.
const sizes = [[1440, 960], [1080, 720], [1014, 676], [1074, 716], [1071, 714]];
export const showStrip = (t) => `
  <div class="reels">
    <article class="reel shows" data-reveal>
      <header>
        <h4>${t.title}<small>${t.sub}</small></h4>
        <p class="reel-nav"><button class="prev" aria-label="${t.prev}" disabled>←</button><span><i>01</i> / ${two(sizes.length)}</span><button class="next" aria-label="${t.next}">→</button></p>
      </header>
      <div class="strip" tabindex="0" aria-label="${t.strip}">${t.alts.map((alt, i) => `<figure><img src="/img/photos/onefold${i + 1}.webp" width="${sizes[i][0]}" height="${sizes[i][1]}" alt="${alt}" loading="lazy" decoding="async" draggable="false"></figure>`).join("")}</div>
    </article>
  </div>`;

export const tabs = [
  ["rednote", "小红书"],
  ["bilibili", "哔哩哔哩"],
  ["onefold", "一折"],
];

export const html = `
<header class="cover cover-stage">
  <div class="valance" aria-hidden="true">${"<i></i>".repeat(12)}</div>
  <p class="kicker">Internships & Start-up</p>
  <h2>两段实习，一次创业，在真实业务里学做判断。</h2>
  <p class="lede">在小红书和哔哩哔哩，我做内容投放和活动运营，学会用数据比较方案，也学会为流程准备应急方案；在一折，我和朋友把“请不同专业的人讲脱口秀”的想法，从高校免费试演做成了一家公司。</p>
  <div class="bill">
    <button data-goto="rednote"><b>01</b><strong>小红书</strong><span>运动户外组<br>产品运营实习</span></button>
    <button data-goto="bilibili"><b>02</b><strong>哔哩哔哩</strong><span>大会员中心<br>产品运营实习</span></button>
    <button data-goto="onefold"><b>03</b><strong>一折</strong><span>知识型脱口秀<br>联合创始人之一</span></button>
  </div>
</header>

<section id="rednote" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / RedNote</p>
    <h3 class="big">小红书：运动户外组</h3>
    <p class="lede">产品运营实习。参与巴黎奥运会「大家运动会」项目，负责奥运笔记的入池与投放协作，并搭建品牌方奖品的发放流程。</p></div>
    <figure class="plat-art">${feed}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, draw.pool({ notes: "核心笔记", steps: ["小范围", "灰度", "全量"], ctr: "CTR +17%" }), "冷启动先集中，再逐步放量。", "奥运期间，我每天评估 3000 多篇相关笔记，结合互动数据与用户画像，挑选进入推荐池的内容。初期先把核心笔记集中投放，让曝光尽快起来，带动更多用户参与二次创作；WowCard 的创意则按小范围试验、灰度测试、全量上线的顺序迭代，CTR 平均环比提升 17%。", "先让少量好内容跑起来，再按数据决定放大什么。")}
    ${lesson(2, draw.prizes({ fields: ["用户信息", "SKU", "物流"], delay: "供应延迟", plan: "备用方案", stat: "每周 10w+ 份 · 准确率 >99%" }), "流程要标准，也要留出应急方案。", "活动用奥运集卡和奖品吸引用户持续参与。奖品种类多、中奖人数大，人工核对又慢又容易出错。我搭建了奖品发放的后台流程，对中奖用户信息、品牌 SKU、物流状态逐项校验并随时更新，每周支持 10 万多份奖品履约，准确率超过 99%。中途一批奖品供应延迟，我联系供应商协调，同时临时调整奖励方案，履约顺利完成。", "标准流程保证日常不出错，应急方案保证出了意外也能兑现承诺。")}
    ${lesson(3, draw.risks({ title: "风险评估", done: ["活动流程", "奖品供应"], miss: ["现场突发", "用户情绪", "圈层敏感度"], next: "下次提前加上", add: ["法务", "公关", "舆情监控"] }), "风险评估不能只看执行环节。", "项目中的一场线下活动，进行中出现了负面舆情。团队及时补救，但活动本身还是受到了影响。复盘时我发现，前期评估只覆盖了活动流程和奖品供应，没有考虑现场突发情况、用户情绪和不同圈层的敏感点。如果再做一次，我会在策划阶段就请法务和公关团队参与，建立舆情监控，并准备几套回应方案。", "数据和执行之外，还要提前判断用户会有什么感受。")}
  </div>
</section>

<section id="bilibili" class="sec">
  <div class="plat-head">
    <div><p class="kicker">Internship / bilibili</p>
    <h3 class="big">哔哩哔哩：大会员中心</h3>
    <p class="lede">产品运营实习。负责 OGV 内容（剧集、动画、综艺等专业制作内容）的首页推荐投放，支持 AI 混剪项目和综艺重点项目的宣传策划。</p></div>
    <figure class="plat-art">${player}</figure>
  </div>
  <div class="lessons">
    ${lesson(1, draw.weekly({ title: "每周平均 CTR", mine: "我负责的物料", avg: "品类均值", swap: "替换" }), "把“哪个素材更好”，变成每周固定的比较。", "我负责《凡人修仙传》等 21 部剧集的首页推荐素材。每个分发周结束后，我按 CTR、主动 ECPM、主动 GMV 汇总各品类表现最好和最差的物料，对比它们的封面、首帧与文案，替换表现落后的素材，再把有效的做法整理成模板。所负责物料的每周平均 CTR 达到 5.4%，品类均值为 2.2%；配合预算管理与人群定向，月度投放 ROI 整体提高 7%。", "素材、人群与算法一起优化，效果才会叠加。")}
    ${lesson(2, draw.beats({ beat: "节拍", types: ["高燃打斗", "人物成长"], ai: "AI 识别与拼接" }), "先把剪辑判断写成结构，AI 才接得住。", "团队希望用 AI 加人工的方式批量生产剧集混剪。我向算法团队提交了可行性方案：按高燃打斗、人物成长等混剪类型，以每周更新的剧集为单位，写出节拍表和结构化脚本，标明每段放什么镜头、节奏如何推进，作为 AI 识别和拼接的依据，让自动成片更可控。", "AI 能接手的，是已经被讲清楚的判断。")}
    ${lesson(3, draw.path({ steps: ["混剪", "陪看", "互动"], ups: "10 位 UP 主", unis: "6 所高校", key: 58 }), "把一场晚会拆成三段，让观众一步步参与。", "在《永远22！2024 bilibili 毕业歌会》中，我跟进五周年混剪策划和陪看活动策划，联系了 10 位 UP 主和 6 所高校。活动按混剪、陪看、互动三段设计参与路径，每段都有自己的目标和指标，如点击率、互动率和直播观看时长；直播也从官方单一入口，扩展为 UP 主和高校直播间同步陪看。", "从被动观看到主动参与，每一步都要有入口，也要能衡量。")}
  </div>
</section>

<section id="onefold" class="sec sec-onefold">
  <p class="kicker">Start-up / OneFold</p>
  <h3 class="big">一折：请不同专业的人，讲自己专业里的事。</h3>
  <p class="lede">我是一折文化工作室的联合创始人之一，负责商业分析，也上台讲经济和管理话题。</p>
  <ol class="steps">
    <li><b>想法</b><span>国内脱口秀越来越偏重娱乐和商业。李诞说过，每个人都可以讲五分钟脱口秀；我们想让大学生的五分钟既好笑、又有内容。观众越来越看重个性化的体验，也愿意为知识付费，于是我们请不同专业的人上台，讲自己专业里的事。</span></li>
    <li><b>免费试演</b><span>高校里各个专业的同学都有，演员不难找。我们先在华中地区的多所高校做免费试演，观众反响热烈。</span></li>
    <li><b>成立公司</b><span>随后成立文化传媒公司，以一折文化工作室的名义专做知识型脱口秀，开始商业演出。</span></li>
  </ol>
  <div class="troupe" data-reveal>
    <figure class="troupe-art">${seats}${roster(["脱口秀演员", "新媒体运营", "市场推广", "摄影", "喜剧讲师", "活动运营", "视觉设计", "会计与财务"])}</figure>
    <div class="troupe-copy">
      <h4>61 位成员，在华中地区巡演</h4>
      <p>除 7 人的核心管理团队外，一折有 61 位成员：有武汉多所 985、211 高校的学生和老师，也有金融、医疗、法律行业的从业者。</p>
      <div class="stubs"><p class="stub"><b>50+</b>场高校巡演</p><p class="stub"><b>20</b>场剧场巡演</p></div>
    </div>
  </div>
  <div class="partners" data-reveal>
    <p>合作机构与场地</p>
    <ul>${["卓尔投资集团", "长江人民艺术剧院", "武汉知音号", "昙华剧场", "倍阅书店"].map((n) => `<li>${n}</li>`).join("")}</ul>
  </div>
  ${showStrip({ title: "演出现场", sub: "倍阅书店", prev: "上一张", next: "下一张", strip: "一折演出现场组图，可左右滑动", alts: ["演出结束后，观众举起手机灯合影", "我和搭档在台上", "演员走到观众中间互动", "观众鼓掌", "一折的标语：愿你每天都如今天一般快乐"] })}
</section>

<section class="sec sec-carry">
  <p class="kicker">Carried Forward</p>
  <h3 class="big">这些做法，后来在古茗科技继续用。</h3>
  <div class="works">
    <button class="workrow" data-camp-goto="business:pricing" data-reveal><b>01</b><span><strong>先小范围验证，再放大</strong>在小红书，笔记和创意按灰度逐步放量；在古茗科技，我用四个价格分组做对照，为同价格带的促销提供参考。<em>价格实验：多让利一元，值不值？</em></span></button>
    <button class="workrow" data-camp-goto="business:peach" data-reveal><b>02</b><span><strong>按人群分层投放</strong>在哔哩哔哩，首页推荐按人群定向配置；在古茗科技的桃桃项目里，我按用户偏好和活跃状态匹配不同权益。<em>桃桃：把合适的权益，交给合适的用户</em></span></button>
    <button class="workrow" data-camp-goto="business:think" data-reveal><b>03</b><span><strong>按固定节奏对比复盘</strong>在哔哩哔哩，我每周比较素材表现；在古茗科技，我把两版达人 Brief 同期投放，比较效果后择优加推。<em>怎么想：逐步完善双 Brief 测试机制</em></span></button>
  </div>
</section>`;

export { mountReels as mount };
