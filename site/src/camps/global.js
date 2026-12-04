import { LAND } from "../land-dots.js";
import { en } from "../lang.js";

// Q-sort grid: the forced quasi-normal layout used in Q methodology.
const qColumns = [2, 3, 4, 5, 4, 3, 2];
// Shared with the English page (en/global.js).
export const qsort = qColumns
  .map((n, c) => `<div>${Array.from({ length: n }, (_, k) => `<i style="--k:${k};--c:${c}"></i>`).join("")}<span>${c - 3 > 0 ? "+" : ""}${c - 3}</span></div>`)
  .join("");

export const tabs = [];

export const html = `
<header class="cover cover-globe">
  <canvas class="globe" aria-hidden="true"></canvas>
  <p class="kicker">Global Perspective</p>
  <h2>换一个市场，<br>先理解另一种选择。</h2>
  <p class="lede">从英国学习、西班牙田野，到双语内容实践，练习把熟悉的判断放回具体语境。</p>
</header>
<section class="sec sec-ask" data-reveal>
  <p class="kicker">A habit of asking why</p>
  <h3 class="ask"><span>同一个产品、</span><span>同一句表达，</span><span>换了人群，还成立吗？</span></h3>
  <p class="lede">我希望进入出海增长与全球用户业务，继续学习不同市场中影响购买、理解与信任的因素。</p>
</section>
<section class="sec stops">
  <article class="stop s-edi" data-reveal>
    <div class="stop-art"><svg viewBox="0 0 240 170" aria-hidden="true"><path d="M120 40V142M92 148h56" class="post"/><g class="beam"><path d="M40 46H200"/><path d="M40 46 22 92H58ZM200 46 182 92h36Z"/><path class="pan" d="M18 92h44q-4 16 -22 16t-22 -16ZM178 92h44q-4 16 -22 16t-22 -16Z"/><circle cx="40" cy="80" r="10" class="w1"/><circle cx="192" cy="82" r="7" class="w2"/><circle cx="208" cy="82" r="7" class="w2"/></g><circle cx="120" cy="40" r="7" class="pin"/></svg></div>
    <div><p class="place"><b>EDINBURGH</b>经济学训练</p><h4>同时看选择、成本与约束</h4><p>生态经济学训练让我习惯比较不同目标下的取舍，也会追问一个漂亮指标背后，谁获得收益、谁承担成本。</p></div>
  </article>
  <article class="stop s-bie" data-reveal>
    <div class="stop-art"><div class="qsort">${qsort}</div></div>
    <div><p class="place"><b>EL BIERZO</b>田野研究</p><h4>先听具体的人如何解释问题</h4><p>在西班牙参与步行访谈与 Q 方法研究，用访谈、编码与网络分析理解不同群体的立场。</p></div>
  </article>
  <article class="stop s-bil" data-reveal>
    <div class="stop-art"><div class="sub"><div class="sub-pic"><i></i><i></i><i></i></div><p><span>换一种说法</span><span>Say it another way</span></p></div></div>
    <div><p class="place"><b>BILINGUAL CONTENT</b>双语创作</p><h4>让表达适应语言与平台</h4><p>科普工作流中，中英文保留一致的事实与主线，标题、句长和措辞分别调整，并检查字幕阅读节奏。</p><button class="more" data-camp-goto="ai:science">看科普工作流 <span>→</span></button></div>
  </article>
</section>`;

const places = [
  [en ? "Edinburgh" : "爱丁堡", -3.19, 55.95],
  ["El Bierzo", -6.6, 42.55],
  [en ? "China" : "中国", 114.3, 30.6],
];
const rad = Math.PI / 180;

export function mount(root) {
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
    const narrow = w < 560;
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
      ctx.fillStyle = "#fff";
      ctx.textAlign = i === 1 ? "right" : i === 2 ? "center" : "left";
      ctx.fillText(name, p[0] + [10, -10, 0][i], p[1] + [-8, 14, 22][i]);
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
