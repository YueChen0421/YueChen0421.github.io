// Photo series: [file prefix, name, English name, number of photos].
export const reels = [
  ["uk", "英国", "United Kingdom", 10],
  ["spain", "西班牙", "Spain", 10],
  ["egypt", "埃及", "Egypt", 10],
  ["mountain", "山海", "Mountains & Sea", 10],
];
export const two = (n) => String(n).padStart(2, "0");

// Cards name the kind of note, not its title, and carry no link: the account stays private.
// [cover, kind, line, likes, first-person review of what the note got right]. The Barbie count adds both parts (4,001 + 3,733).
export const notes = [
  ["barbie", "影视作品解读类", "从观众的观影感受出发，将镜头细节转化为有依据、易理解的议题解读。", "7,734 赞", "我选择“细节与隐喻盘点”作为切口，回应观众看完电影后进一步理解作品的需求。围绕具体场景，将作品涉及的议题拆成编号要点，并配小标题解释，兼顾阅读清晰度与观点深度。内容拆为上下两篇，保持一致的标题和结构，形成便于阅读、收藏与分享的系列解读。"],
  ["summer", "情绪共鸣类", "从个人经历中提炼共同情绪，让抽象的成长焦虑有具体的表达。", "6,322 赞", "我以“夏天含义的变化”为基底，把毕业与工作带来的身份变化，浓缩成容易被感知的情绪切口。正文选取蝉鸣、暑假作业等共同记忆，与会议、OKR 和绩效形成对照，让读者通过熟悉的生活细节理解这种落差；结尾以反问收束，将个人感受延伸为读者也能参与思考的问题。"],
  ["gallery", "生活观察类", "捕捉日常场景中的独特发现，通过图文配合传达值得分享的惊喜。", "2,624 赞", "我将“画中的展厅与眼前的展厅重合”提炼为核心看点，拍下实景与画作并置的画面，让读者直观看见策展巧思。标题传递发现时的惊喜，正文以“我也是画中人了”补充个人感受，保持简短，让图片承担主要叙事；同时添加画廊地点与艺术、看展话题，明确内容的场景和主题。"],
];

// The three note covers hung in the photo cabin on the island.
export const hung = ["barbie", "summer", "gallery"];
// The three street photos hung on the line in the header.
export const shots = ["venice", "meadow", "bookshop"];

export const tabs = [
  ["writing", "写作"],
  ["photography", "摄影"],
];

export const html = `
<header class="cover cover-photo">
  <p class="kicker">Writing & Photography</p>
  <h2>镜头帮我留住瞬间，文字替我守住长远。</h2>
  <p class="lede">从文艺作品解读、情绪随笔到城市观察，我尝试找到值得展开的细节，用清晰的结构和细腻的表达引发共鸣；在扫街与人文摄影中，我关注光影、人物与日常片刻，并通过组图讲述它们之间的故事。</p>
  <div class="line" aria-hidden="true">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none"><path d="M0 6Q400 74 800 6" fill="none" vector-effect="non-scaling-stroke"/></svg>
    ${shots.map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/photos/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">精选高赞笔记</h3>
  <div class="notes">${notes.map(([img, t, p, like, did]) => `<article class="note" data-reveal><figure><img src="/img/${img}.webp" alt="${t}笔记封面" loading="lazy"></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><p class="did"><b>内容创作复盘</b>${did}</p></div></article>`).join("")}</div>
</section>
<section id="photography" class="sec sec-photo">
  <p class="kicker">Narrative Photography</p>
  <h3 class="big">叙事型摄影</h3>
  <p class="lede">我热衷于扫街与人文摄影，捕捉光影赋予日常的温度，也留意人与景之间的交互。围绕城市或意象，我通过景别与色彩的呼应、影像结构的编排，让组图在行走与停驻之间展开叙事。</p>
  <div class="reels">${reels.map(([key, zh, en, n], r) => `
    <article class="reel" data-reveal>
      <header>
        <b>${two(r + 1)}</b>
        <h4>${zh}<small>${en}</small></h4>
        <p class="reel-nav"><button class="prev" aria-label="${zh}：上一张" disabled>←</button><span><i>01</i> / ${two(n)}</span><button class="next" aria-label="${zh}：下一张">→</button></p>
      </header>
      <div class="strip" tabindex="0" aria-label="${zh}组图，可左右滑动">${Array.from({ length: n }, (_, i) => `<figure><img src="/img/photos/${key}${i + 1}.webp" width="1440" height="960" alt="${zh} ${i + 1}" loading="lazy" decoding="async" draggable="false"></figure>`).join("")}</div>
    </article>`).join("")}
  </div>
  <p class="thread"><span>行走</span><span>停驻</span><span>叙事</span></p>
</section>`;

// Arrows, counter and mouse drag for every .reel strip under root; the AI camp reuses it for film frames.
export function mountReels(root) {
  root.querySelectorAll(".reel").forEach((reel) => {
    const strip = reel.querySelector(".strip"),
      shots = [...strip.children],
      count = reel.querySelector(".reel-nav i"),
      prev = reel.querySelector(".prev"),
      next = reel.querySelector(".next");
    let at = 0;
    const left = (i) => shots[i].offsetLeft - shots[0].offsetLeft;
    const nearest = () => shots.reduce((best, _, i) => (Math.abs(left(i) - strip.scrollLeft) < Math.abs(left(best) - strip.scrollLeft) ? i : best), 0);
    const mark = () => {
      // On a short, wide screen the strip ends before the last photo reaches the left edge.
      const end = strip.scrollWidth - strip.clientWidth;
      at = end > 0 && strip.scrollLeft >= end - 2 ? shots.length - 1 : nearest();
      count.textContent = two(at + 1);
      prev.disabled = at === 0;
      next.disabled = at === shots.length - 1;
    };
    const go = (i) => strip.scrollTo({ left: left(Math.max(0, Math.min(shots.length - 1, i))), behavior: "smooth" });
    strip.addEventListener("scroll", mark, { passive: true });
    prev.addEventListener("click", () => go(at - 1));
    next.addEventListener("click", () => go(at + 1));

    // Drag with the mouse; touch screens scroll the strip natively.
    let from = null;
    strip.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      from = { x: e.clientX, left: strip.scrollLeft, index: at };
      strip.setPointerCapture(e.pointerId);
      strip.classList.add("dragging");
    });
    strip.addEventListener("pointermove", (e) => {
      if (from) strip.scrollLeft = from.left - (e.clientX - from.x);
    });
    const drop = (e) => {
      if (!from) return;
      const moved = from.x - e.clientX;
      const target = Math.abs(moved) > 40 ? from.index + Math.sign(moved) * Math.max(1, Math.abs(nearest() - from.index)) : from.index;
      from = null;
      go(target);
      setTimeout(() => strip.classList.remove("dragging"), 450);
    };
    strip.addEventListener("pointerup", drop);
    strip.addEventListener("pointercancel", drop);
  });
}

export { mountReels as mount };
