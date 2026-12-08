import { LAND } from "../land-dots.js";
import { en } from "../lang.js";
import { two, mountReels } from "./expression.js";

// Field-day strip, in walking order: /img/photos/bierzo1.webp … bierzo6.webp.
export const days = 6;

// Story map and social network map from the fieldwork deliverables; t holds the labels of either language.
// The network links local organizations by the SDGs they share (3, 8 and 15); no real names are drawn.
// The viewBox is 4:3 like its figure. Label sizes come from reader.css and grow as the figure narrows,
// so every position here leaves room for the largest size (16.4 units); t.tabW holds the two pill widths,
// which share the 172 units under the map with a gap of 6.
const nodes = [[270, 112, 9], [326, 96, 7], [370, 132, 8], [244, 170, 7], [308, 156, 12], [360, 194, 7], [266, 220, 8], [330, 222, 7]];
const edges = [[0, 4, 0], [1, 4, 1], [2, 4, 2], [3, 4, 0], [4, 5, 2], [4, 6, 1], [6, 7, 2], [5, 7, 0], [0, 1, 1], [3, 6, 2], [1, 2, 0]];
const sdgs = ["#2f6fc4", "#e8873a", "#4e8a3a"];
export const fieldMap = (t) => `<svg class="fmap" viewBox="0 0 400 300" role="img" aria-label="${t.aria}">
  <text x="24" y="54" class="fm-title">${t.story}</text>
  <rect x="24" y="68" width="172" height="152" rx="12" class="fm-land"/>
  <g transform="translate(24 20) scale(1.075 1) translate(-24 0)">
    <path d="M36 92q30-18 56-4t58-10q20-6 30 4M30 136q34-16 62-2t60-12q18-4 30 6M34 178q40-14 70-2t72-8" class="fm-contour"/>
    <path d="M120 112l14-30 12 22 8-14 18 32ZM44 116l10-20 10 20Z" class="fm-rock"/>
    <path d="M56 176C78 150 92 170 104 146S128 118 150 104" class="fm-route" pathLength="1"/>
  </g>
  ${[[58.4, 196, 0], [110, 166, 1], [159.5, 124, 2]].map(([x, y, i]) => `<g class="fm-pin" style="--i:${i}"><path d="M${x} ${y}c-7-9-11-14-11-19a11 11 0 0 1 22 0c0 5-4 10-11 19Z"/><circle cx="${x}" cy="${y - 19}" r="4"/></g>`).join("")}
  <g class="fm-tabs"><rect x="24" y="232" width="${t.tabW[0]}" height="28" rx="14"/><rect x="${196 - t.tabW[1]}" y="232" width="${t.tabW[1]}" height="28" rx="14"/><text x="${24 + t.tabW[0] / 2}" y="246">${t.extract}</text><text x="${196 - t.tabW[1] / 2}" y="246">${t.care}</text></g>
  <text x="230" y="54" class="fm-title">${t.network}</text>
  ${edges.map(([a, b, s], i) => `<path d="M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}" class="fm-edge" stroke="${sdgs[s]}" pathLength="1" style="--i:${i}"/>`).join("")}
  ${nodes.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="fm-node" style="--i:${i}"/>`).join("")}
  <g class="fm-legend"><text x="230" y="246">SDG</text>${[3, 8, 15].map((n, i) => `<circle cx="${278 + i * 38}" cy="246" r="5" fill="${sdgs[i]}"/><text x="${287 + i * 38}" y="246">${n}</text>`).join("")}</g>
</svg>`;

// The same strip markup as the photo reels in the writing camp; alt texts come from the page's language.
export const dayStrip = (t) => `
  <div class="reels">
    <article class="reel days" data-reveal>
      <header>
        <h4>${t.title}<small>${t.sub}</small></h4>
        <p class="reel-nav"><button class="prev" aria-label="${t.prev}" disabled>←</button><span><i>01</i> / ${two(days)}</span><button class="next" aria-label="${t.next}">→</button></p>
      </header>
      <div class="strip" tabindex="0" aria-label="${t.strip}">${t.alts.map((alt, i) => `<figure><img src="/img/photos/bierzo${i + 1}.webp" width="1440" height="960" alt="${alt}" loading="lazy" decoding="async" draggable="false"></figure>`).join("")}</div>
    </article>
  </div>`;

export const tabs = [
  ["bierzo", "El Bierzo 田野"],
  ["beyond", "田野之外"],
];

export const html = `
<header class="cover cover-globe">
  <canvas class="globe" aria-hidden="true"></canvas>
  <p class="kicker">Global Perspective</p>
  <h2>理解当地处境，看见选择背后的原因。</h2>
  <p class="lede">在英国的跨学科学习与西班牙 El Bierzo 的田野调查中，我逐渐形成了理解不同文化与需求的方法。与跨文化团队走访矿业社区时，我通过访谈、观察与影像记录，梳理居民对就业、健康与环境的不同关切。这段经历让我更重视当地的生活条件与利益诉求，也为面向不同市场开展用户研究、沟通与协作积累了经验。</p>
</header>
<section id="bierzo" class="sec sec-ask" data-reveal>
  <p class="kicker">El Bierzo, Spain</p>
  <h3 class="ask"><span>一场产业转型，</span><span>不同的人在意什么？</span></h3>
  <figure class="field-land"><img src="/img/photos/bierzo-land.webp" width="1440" height="960" alt="El Bierzo 的红色山地" loading="lazy" decoding="async"></figure>
</section>
<section class="sec sec-field">
  <p class="kicker">Field Research · El Bierzo, Spain</p>
  <h3 class="big">走进矿业社区，识别转型中的不同诉求。</h3>
  <div class="frows">
    <article class="frow" data-reveal>
      <figure><img src="/img/photos/bierzo-team.webp" width="1440" height="960" alt="田野调查期间在葡萄园里的合影" loading="lazy" decoding="async"></figure>
      <div><b class="num">01</b><h4>跨文化协作<wbr>与研究准备</h4><p>作为六人研究团队中的唯一中国成员，我参与田野调查前置材料整理与撰写，出发前学习基础西班牙语，为进入当地社区、开展交流做准备。</p></div>
    </article>
    <article class="frow" data-reveal>
      <figure class="collage"><img src="/img/photos/bierzo-hall.webp" width="800" height="1200" alt="高大的工业建筑内部" loading="lazy" decoding="async"><img src="/img/photos/bierzo-cellar.webp" width="1200" height="800" alt="当地的酒窖" loading="lazy" decoding="async"><img src="/img/photos/bierzo-sign.webp" width="1200" height="800" alt="村里餐馆的招牌：家常菜与小吃" loading="lazy" decoding="async"></figure>
      <div><b class="num">02</b><h4>从不同群体的叙述中<wbr>理解当地</h4><p>访谈覆盖居民、退休矿工与本地企业家等。我关注他们如何描述产业变化对自身生活的影响，并结合现场观察，理解同一议题背后不同的利益诉求，避免仅凭外部视角解释当地选择。</p></div>
    </article>
    <article class="frow" data-reveal>
      <figure class="fmap-art">${fieldMap({ aria: "故事地图与社会关系图示意", story: "故事地图", extract: "采掘经济", care: "照护经济", tabW: [83, 83], network: "社会关系图" })}</figure>
      <div><b class="num">03</b><h4>从访谈分析<wbr>到社区可用的成果</h4><p>我参与影像记录与访谈材料整理，和团队通过主题编码归纳不同群体的关切，再以故事地图呈现个人经历与当地环境的联系，并以社会关系图梳理组织之间的共同可持续发展议题。</p><p>回应社区需求，团队将地图与西班牙语使用指南一并交付，支持当地成员后续自行制作故事地图，让研究成果能够持续使用。</p></div>
    </article>
  </div>
  ${dayStrip({ title: "田野日常", sub: "Field days", prev: "上一张", next: "下一张", strip: "田野日常组图，可左右滑动", alts: ["去田野的大巴上", "徒步途中休息", "大家围着一棵老树", "窗边的椅子和摄影器材包", "村里的庭院", "傍晚的聚会"] })}
</section>
<section id="beyond" class="sec stops-sec">
  <p class="kicker">Beyond the field</p>
  <h3 class="big">田野之外</h3>
  <p class="lede">还有两段经历，练的是同一种能力：经济学训练让我看清取舍，双语创作让我练习对不同的人换一种说法。</p>
  <div class="stops">
  <article class="stop s-edi" data-reveal>
    <div class="stop-art"><svg viewBox="0 0 240 170" aria-hidden="true"><path d="M120 40V142M92 148h56" class="post"/><g class="beam"><path d="M40 46H200"/><path d="M40 46 22 92H58ZM200 46 182 92h36Z"/><path class="pan" d="M18 92h44q-4 16 -22 16t-22 -16ZM178 92h44q-4 16 -22 16t-22 -16Z"/><circle cx="40" cy="80" r="10" class="w1"/><circle cx="192" cy="82" r="7" class="w2"/><circle cx="208" cy="82" r="7" class="w2"/></g><circle cx="120" cy="40" r="7" class="pin"/></svg></div>
    <div><p class="place"><b>EDINBURGH</b>经济学训练</p><h4>同时看选择、成本与约束</h4><p>生态经济学训练让我习惯比较不同目标下的取舍，也会追问一个漂亮指标背后，谁获得收益、谁承担成本。</p></div>
  </article>
  <article class="stop s-bil" data-reveal>
    <div class="stop-art"><div class="sub"><div class="sub-pic"><i></i><i></i><i></i></div><p><span>换一种说法</span><span>Say it another way</span></p></div></div>
    <div><p class="place"><b>BILINGUAL CONTENT</b>双语创作</p><h4>让表达适应语言与平台</h4><p>科普工作流中，中英文保留一致的事实与主线，标题、句长和措辞分别调整，并检查字幕阅读节奏。</p><button class="more" data-camp-goto="ai:science">看科普工作流 <span>→</span></button></div>
  </article>
  </div>
  <p class="lede close">我希望进入出海增长与全球用户业务，继续学习不同市场中影响购买、理解与信任的因素。</p>
</section>`;

const places = [
  [en ? "Edinburgh" : "爱丁堡", -3.19, 55.95],
  ["El Bierzo", -6.6, 42.55],
  [en ? "China" : "中国", 114.3, 30.6],
];
const rad = Math.PI / 180;

export function mount(root) {
  mountReels(root);
  const cv = root.querySelector(".globe"),
    ctx = cv.getContext("2d"),
    still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0,
    R = 1,
    cx = 0,
    cy = 0;
  function size() {
    const d = Math.min(devicePixelRatio, 2),
      w = cv.clientWidth,
      h = cv.clientHeight;
    cv.width = w * d;
    cv.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const narrow = getComputedStyle(cv.parentElement).getPropertyValue("--narrow").trim() === "1";
    R = narrow ? Math.min(w * 0.38, 165) : Math.min(h * 0.4, w * 0.21);
    cx = narrow ? w * 0.58 : w * 0.785;
    cy = narrow ? h - R * 0.82 : h * 0.6;
  }
  const project = (lon, lat, rot, tilt) => {
    const l = lon * rad + rot,
      p = lat * rad;
    const x = Math.cos(p) * Math.sin(l),
      y0 = Math.sin(p),
      z0 = Math.cos(p) * Math.cos(l);
    const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt),
      z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
    return [cx + x * R, cy - y * R, z, x, y];
  };
  const vec = (lon, lat) => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];
  function arc(a, b, k, rot, tilt) {
    const A = vec(a[1], a[2]),
      B = vec(b[1], b[2]),
      om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
    const s0 = Math.sin((1 - k) * om) / Math.sin(om),
      s1 = Math.sin(k * om) / Math.sin(om),
      P = [0, 1, 2].map((i) => A[i] * s0 + B[i] * s1),
      lift = 1 + 0.16 * Math.sin(Math.PI * k);
    const q = project(Math.atan2(P[0], P[2]) / rad, Math.asin(P[1]) / rad, rot, tilt);
    return [cx + (q[0] - cx) * lift, cy + (q[1] - cy) * lift, q[2]];
  }
  function draw(now) {
    const t = now / 1000,
      rot = (-52 + 46 * Math.sin(t * 0.16)) * rad,
      tilt = 30 * rad;
    ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
    const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    g.addColorStop(0, "#4f93e6");
    g.addColorStop(1, "#1d4ea6");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#ffffff2e";
    ctx.lineWidth = 1;
    for (let k = 1; k < 4; k++) {
      ctx.beginPath();
      ctx.arc(cx, cy, R + k * 16, 0, 7);
      ctx.stroke();
    }
    for (let i = 0; i < LAND.length; i += 2) {
      const p = project(LAND[i], LAND[i + 1], rot, tilt);
      if (p[2] < 0.02) continue;
      ctx.fillStyle = `rgba(235,247,255,${(0.25 + p[2] * 0.7).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p[0], p[1], R * 0.0105 * (0.6 + p[2] * 0.6), 0, 7);
      ctx.fill();
    }
    const legs = [[places[2], places[0]], [places[0], places[1]]];
    legs.forEach(([a, b], n) => {
      ctx.strokeStyle = "#ffd25e";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([2, 6]);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const p = arc(a, b, i / 40, rot, tilt);
        if (i) ctx.lineTo(p[0], p[1]);
        else ctx.moveTo(p[0], p[1]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const cyc = (t * 0.22) % 2;
      if (Math.floor(cyc) === n) {
        const p = arc(a, b, cyc - n, rot, tilt);
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(p[0], p[1], 4.6, 0, 7);
        ctx.fill();
      }
    });
    ctx.font = '600 13px "PingFang SC","Microsoft YaHei",sans-serif';
    places.forEach(([name, lon, lat], i) => {
      const p = project(lon, lat, rot, tilt);
      if (p[2] < 0.1) return;
      ctx.fillStyle = "#ffd25e";
      ctx.beginPath();
      ctx.arc(p[0], p[1], 4.5, 0, 7);
      ctx.fill();
      ctx.textAlign = i === 1 ? "right" : i === 2 ? "center" : "left";
      const x = p[0] + [10, -10, 0][i],
        y = p[1] + [-11, 14, 22][i];
      // A dark outline keeps the name readable where the route or the land dots pass behind it.
      ctx.strokeStyle = "#123a7ce6";
      ctx.lineWidth = 4;
      ctx.lineJoin = "round";
      ctx.strokeText(name, x, y);
      ctx.fillStyle = "#fff";
      ctx.fillText(name, x, y);
    });
    if (!still) raf = requestAnimationFrame(draw);
  }
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  raf = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}
