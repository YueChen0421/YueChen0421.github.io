import { two, mountReels } from "./expression.js";

// Two finished episodes of the Chinese cut, newest first: [episode, frame file prefix, concept, title, frames].
const films = [
  ["EP04", "ep04", "邻近效应", "我想离你近一点，我们一起扛过飓风吧", 6],
  ["EP03", "ep03", "间歇强化", "只是没挨骂，你为什么像中了奖", 6],
];

// Frame strips for either language: the English page passes its own episodes and words.
export const filmReels = (films, t) => `
  <div class="films">
    <p class="kicker">${t.kicker}</p>
    <p class="films-lede">${t.lede}</p>
    <div class="reels">${films.map(([ep, file, concept, title, n]) => `
      <article class="reel film-reel" data-reveal>
        <header>
          <p class="ep"><b>${ep}</b>${concept}</p>
          <p class="reel-nav"><button class="prev" aria-label="${t.prev}" disabled>←</button><span><i>01</i> / ${two(n)}</span><button class="next" aria-label="${t.next}">→</button></p>
          <h4>${title}</h4>
        </header>
        <div class="strip" tabindex="0" aria-label="${title}${t.strip}">${Array.from({ length: n }, (_, i) => `<figure><img src="/img/films/${file}-${i + 1}.webp" width="1440" height="810" alt="${title}${t.frame} ${i + 1}" loading="lazy" decoding="async" draggable="false"></figure>`).join("")}</div>
      </article>`).join("")}
    </div>
  </div>`;

const gear = (cx, cy, r, n, cls) => {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n,
      b = ((i + 0.72) * Math.PI) / n,
      q = i % 2 ? r : r * 1.24;
    d += `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}L${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`;
  }
  return `<g transform="translate(${cx} ${cy})"><g class="${cls}"><path d="${d}Z"/><circle r="${(r * 0.42).toFixed(1)}" class="hole"/></g></g>`;
};

const bubble = (i) =>
  `<g class="bubble"><path d="M-25 -17h50q7 0 7 7v16q0 7 -7 7H-8l-10 9v-9h-7q-7 0 -7 -7v-16q0 -7 7 -7Z"/><path class="ln" d="M-21 -7h${32 - (i % 3) * 6}M-21 2h${20 + (i % 2) * 10}"/><animateMotion dur="9s" begin="${(-i * 2.25).toFixed(2)}s" repeatCount="indefinite" path="M-60 150H318" keyPoints="0;1;1" keyTimes="0;.55;1" calcMode="linear"/><animate attributeName="opacity" dur="9s" begin="${(-i * 2.25).toFixed(2)}s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;.5;.55;1"/></g>`;
const doc = (i) =>
  `<g class="doc"><rect x="-24" y="-32" width="48" height="58" rx="6"/><path class="ln" d="M-15 -18h30M-15 -8h30M-15 2h20"/><circle cx="13" cy="14" r="7" class="ok"/><path class="tick" d="m9.5 14 2.6 2.8 4.4 -5.4"/><animateMotion dur="9s" begin="${(-i * 2.25).toFixed(2)}s" repeatCount="indefinite" path="M482 146H860" keyPoints="0;0;1" keyTimes="0;.45;1" calcMode="linear"/><animate attributeName="opacity" dur="9s" begin="${(-i * 2.25).toFixed(2)}s" repeatCount="indefinite" values="0;0;1;1" keyTimes="0;.45;.5;1"/></g>`;

const frames = [
  ["选题与证据", "从观众困惑出发，核查研究出处。", `<circle cx="66" cy="44" r="23"/><path d="m83 61 19 19"/><text x="66" y="53" text-anchor="middle">?</text>`],
  ["中英文脚本", "锁定逐屏文字，英文按语境重写。", `<path d="M20 24h46M20 38h38M20 52h46M20 66h28"/><path class="alt" d="M86 24h54M86 38h44M86 52h54M86 66h36"/>`],
  ["字幕样片", "只用字幕＋音乐，先验阅读节奏。", `<rect x="24" y="16" width="112" height="60" rx="6"/><path class="alt cap1" d="M46 62h68"/><path d="M50 34v12m10 -18v24m10 -16v8m10 -20v30m10 -18v10m10 -14v18"/>`],
  ["镜头与组件", "先定静帧，再复用组件制作画面。", `<rect x="18" y="20" width="36" height="26" rx="4"/><rect x="62" y="20" width="36" height="26" rx="4" class="alt"/><rect x="106" y="20" width="36" height="26" rx="4"/><path d="M24 64h112"/><circle cx="36" cy="64" r="5"/><circle cx="80" cy="64" r="5" class="alt play"/><circle cx="124" cy="64" r="5"/>`],
  ["双语质检", "抽帧检查，人完整审看两版。", `<rect x="16" y="22" width="56" height="42" rx="5"/><rect x="88" y="22" width="56" height="42" rx="5" class="alt"/><text x="44" y="50" text-anchor="middle">中</text><text x="116" y="50" text-anchor="middle" class="alt-t">EN</text>`],
  ["数据复盘", "按流失位置找问题，回写规则。", `<path d="M22 14v62h118"/><path class="alt draw" d="M24 22q22 4 34 16t26 8 22 18 30 6"/><circle cx="84" cy="46" r="6"/>`],
];

// Drawings shared with the English page (en/ai.js).
export const belt = `<svg class="belt" viewBox="0 0 800 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${[0, 1, 2, 3].map(bubble).join("")}${[0, 1, 2, 3].map(doc).join("")}
    <rect x="-40" y="176" width="880" height="12" rx="6" class="band"/><path class="band-dash" d="M-40 182H840"/>
    ${Array.from({ length: 15 }, (_, i) => `<circle cx="${20 + i * 56}" cy="200" r="9" class="roller"/>`).join("")}
    <rect x="318" y="46" width="164" height="132" rx="26" class="box"/><rect x="342" y="68" width="116" height="54" rx="12" class="screen"/>
    <path class="face" d="M376 92v8M424 92v8M388 106q12 9 24 0"/>
    <path d="M400 46V22" class="wire"/><circle cx="400" cy="16" r="8" class="lamp"/>
    ${gear(370, 150, 13, 8, "gear")}${gear(402, 152, 10, 7, "gear rev")}${gear(432, 149, 13, 8, "gear")}
  </svg>`;
export const frameArt = frames.map((f) => f[2]);

export const tabs = [
  ["appeals", "差评申诉"],
  ["science", "人类观察员"],
];

export const html = `
<header class="cover cover-ai">
  <p class="kicker">My Toolkit</p>
  <h2>把 AI 放进流程，让经验变得可复用。</h2>
  <p class="lede">我的重点是任务拆解、规则结构化、文件交接与质量检查，让产出能够稳定进入下一步。</p>
  <p class="masked">以下经营数据均经过脱敏处理</p>
  ${belt}
</header>

<section id="appeals" class="sec flow-sec">
  <div class="flow-head"><div>
    <p class="kicker">Workflow 01 / 古茗科技 · 运营提效</p>
    <h3 class="big">差评申诉：从逐条写，走向批量处理。</h3></div></div>
  <p>我把全国 13000+ 家门店的高频申诉场景整理成 10 类规则，用 Codex skill 处理评价归类与文案草拟，减少重复阅读和反复组织措辞。</p>
  <ol class="stations" data-reveal>
    <li><b>输入评价</b><p>保留原始描述<i>，</i><br>按记录整理输入<i>。</i></p><em>输入：评价表</em></li>
    <li><b>规则归类</b><p>按场景匹配申诉类型<br>与表达要求<i>。</i></p><em>沉淀：10 类规则</em></li>
    <li><b>批量草拟</b><p>生成对应理由<i>，</i><br>导出结构化文案表<i>。</i></p><em>输出：待审核草稿</em></li>
    <li class="human"><b>人工确认</b><p>依据订单与门店证据<i>，</i><br>决定是否申诉<i>。</i></p><em>关键关口：事实核验</em></li>
  </ol>
  <div class="demo" data-reveal>
    <div class="demo-in"><p class="demo-cap">INPUT · 一条差评</p><p class="quote">“明明说有联名纸袋，到店却说人太多、已经发完了，这家店太离谱<span class="sq">。</span>”</p><button class="run">让 skill 跑一遍 <span>▸</span></button></div>
    <div class="demo-out"><p class="demo-cap">OUTPUT · 美团后台申诉</p><dl>
      <div><dt>场景</dt><dd>大促联名活动 · 纸袋已发完</dd></div>
      <div><dt>申诉类型</dt><dd>与商户无关：纸袋限量由总部活动规则决定</dd></div>
      <div><dt>申诉文案</dt><dd>联名纸袋为限量赠品，小程序活动页已提前提示数量有限、送完即止。纸袋数量由品牌活动规则统一设定，并非门店服务问题，申请驳回该评价。</dd></div></dl></div>
  </div>
  <div class="pair"><div><h4>我贡献的部分</h4><p>把业务经验转成规则和输入输出格式，让 AI 面对一批记录也能按一致标准处理。</p></div>
  <div><h4>质量判断</h4><p>生成理由只是草拟环节。核验评价涉及的事实、补齐证据，再决定哪些内容可以提交。</p></div></div>
  <div class="watch" data-reveal>
    <div class="watch-copy">
      <p class="kicker">监控与反馈</p>
      <h4>不只处理差评，还把它变成门店能用的反馈。</h4>
      <p>在申诉 skill 之外，我建立了高频差评的监控与门店反馈机制：定期筛出近期差评，让 AI 归纳出现最多的问题、集中在哪些门类；我再汇总分析，结合自己的渠道经验，整理成门店端能看到的周报，统一反馈给门店。</p>
      <ol class="loop">
        <li><b>筛选</b>筛出近期的全部差评</li>
        <li><b>归纳</b>AI 总结高频问题和集中的门类</li>
        <li><b>分析</b>汇总分析，结合渠道经验给出判断</li>
        <li><b>反馈</b>以周报形式发到门店端</li>
      </ol>
    </div>
    <div class="report" aria-hidden="true">
      <p class="report-cap"><b>门店差评周报</b><span>示意</span></p>
      <div class="rbar" style="--w:92%"><span>高频问题 01</span><i></i></div>
      <div class="rbar" style="--w:64%"><span>高频问题 02</span><i></i></div>
      <div class="rbar" style="--w:41%"><span>高频问题 03</span><i></i></div>
      <p class="report-tip"><b>给门店的提醒</b><i></i><i></i><i></i></p>
    </div>
  </div>
</section>

<section id="science" class="sec flow-sec film-sec">
  <div class="flow-head"><div>
    <p class="kicker">Workflow 02 / 个人项目 · AI 科普创作</p>
    <h3 class="big">人类观察员 Why You Feel</h3></div>
    <p class="num">2<small>个语言版本，一套画面</small></p></div>
  <p>围绕一个日常困惑，组织研究、脚本、字幕、画面与复盘。用 Claude 协作生产，中英文版本共用画面，分别适配小红书与 YouTube。</p>
${filmReels(films, { kicker: "成片一览", lede: "每期约 3 分钟，没有旁白，文字随画面推进。以下是两期成片里的几个画面。", prev: "上一帧", next: "下一帧", strip: "，截帧可左右滑动", frame: "，画面" })}
  <div class="film" data-reveal>
    ${frames.map(([t, p, art], i) => `<figure style="--i:${i}"><svg viewBox="0 0 160 92" aria-hidden="true">${art}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`).join("")}
  </div>
  <p class="film-loop"><span>每阶段单独对话，以本期文件交接上下文</span><span>复盘 → 更新 skill 与选题池 → 下一期 ↺</span></p>
  <div class="branch" data-reveal>
    <p class="b-tag t1"><b>01</b>一份文稿</p><p class="b-tag t2"><b>02</b>一套画面</p><p class="b-tag t3"><b>03</b>两个版本</p>
    <ul class="b-card c1"><li>研究依据</li><li>逐屏文稿</li></ul>
    <svg class="b-link" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path class="h" d="M0 50H60" vector-effect="non-scaling-stroke"/><path class="v" d="M30 0V100" vector-effect="non-scaling-stroke"/></svg>
    <ul class="b-card c2"><li>共用画面</li><li>时间轴</li></ul>
    <svg class="b-fork" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path class="h" d="M0 50C30 50 30 23 60 23M0 50C30 50 30 77 60 77" vector-effect="non-scaling-stroke"/><path class="v" d="M30 0V100" vector-effect="non-scaling-stroke"/></svg>
    <ul class="b-out"><li>中文<em>小红书</em></li><li>English<em>YouTube</em></li></ul>
  </div>
  <div class="share"><p><b>我负责</b>选题判断、证据核验、表达取舍、审片与迭代方向</p><p><b>AI 承接</b>初稿、工程与组件、批量检查和记录</p></div>
  <div class="trio"><div><h4>把返工前移</h4><p>先在手机上看完字幕样片，确认读得完、节奏顺，再投入画面与整片渲染。</p></div>
  <div><h4>让版本有唯一来源</h4><p>逐屏文稿表锁定文字；两种语言共用画面，字幕与标题按语境适配。</p></div>
  <div><h4>让 AI 的经验能留下来</h4><p>把有效做法、错误与系列设定写进文件和 skill，减少下一期重新磨合。</p></div></div>
</section>`;

export function mount(root) {
  mountReels(root);
  const demo = root.querySelector(".demo");
  const run = () => {
    demo.classList.remove("ran");
    void demo.offsetWidth;
    demo.classList.add("ran");
  };
  demo.addEventListener("revealed", () => setTimeout(run, 500));
  demo.querySelector(".run").addEventListener("click", run);
}
