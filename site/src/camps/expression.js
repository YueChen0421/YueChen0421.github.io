// Photo series: [file prefix, name, English name, number of photos].
export const reels = [
  ["uk", "英国", "United Kingdom", 4],
  ["seville", "塞维利亚", "Seville", 5],
  ["cairo", "开罗", "Cairo", 6],
  ["mountain", "山海", "Mountains & Sea", 10],
];
export const two = (n) => String(n).padStart(2, "0");

// Cards name the kind of note, not its title, and carry no link: the account stays private.
// [cover, kind, line, likes, what the note does]. The Barbie count adds both parts (4,001 + 3,733).
export const notes = [
  ["barbie", "影视作品解读类", "把文化内容中的细节和隐喻，组织成读者愿意继续看的解释线索。", "7,734 赞", "上下两篇共 10 个要点，从开场致敬《2001 太空漫游》、男性凝视、父权等级，一直讲到服美役与自我和解。每条先指出一个具体镜头或桥段，再解释它对应的现实性别议题。"],
  ["summer", "情绪共鸣类", "着眼于学生时代与走上社会后的“夏天”含义的变化，用形象而细腻的笔触引发人们的共鸣。", "6,322 赞", "用两组并列意象对照两种夏天：学生时代是蝉鸣、没写完的假期作业、徒步与晚霞；工作后是焦虑、项目、会议和 OKR 里的 Q3。结尾留一句反问，把感受交还给读者。"],
  ["gallery", "生活观察类", "从一幅画着这间展厅的油画写起，把同一地点的此刻与彼时连在一起。", "2,624 赞", "在苏格兰国家画廊一个不起眼的角落，发现了一幅画着这间展厅的油画。封面把画作和眼前的展厅并排放在一起，正文只有几句，以“我也是画中人了”收尾。"],
];

// The three covers hung in the header and in the photo cabin on the island.
export const hung = ["barbie", "summer", "gallery"];

export const tabs = [
  ["writing", "写作"],
  ["photography", "摄影"],
];

export const html = `
<header class="cover cover-photo">
  <p class="kicker">Writing & Photography</p>
  <h2>写作与摄影，<br>也是我的表达方式。</h2>
  <p class="lede">观察细节，组织叙事，找到共鸣。</p>
  <div class="line" aria-hidden="true">
    <svg viewBox="0 0 800 60" preserveAspectRatio="none"><path d="M0 6Q400 74 800 6" fill="none" vector-effect="non-scaling-stroke"/></svg>
    ${hung.map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">精选高赞笔记</h3>
  <div class="notes">${notes.map(([img, t, p, like, did]) => `<article class="note" data-reveal><figure><img src="/img/${img}.webp" alt="${t}笔记封面" loading="lazy"></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><p class="did"><b>笔记拆解</b>${did}</p></div></article>`).join("")}</div>
</section>
<section id="photography" class="sec sec-photo">
  <p class="kicker">Narrative Photography</p>
  <h3 class="big">叙事型摄影</h3>
  <p class="lede">我喜欢扫街与人文摄影：看光影里生活的温度，也看各自忙碌的人如何与城市相处。组图会沿着时间、行走与情绪串成一条欣赏线。</p>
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
  <p class="thread"><span>时间</span><span>行走</span><span>情绪</span></p>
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
      at = nearest();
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
