// Photo series: [file prefix, name, English name, number of photos].
export const reels = [
  ["uk", "英国", "United Kingdom", 4],
  ["seville", "塞维利亚", "Seville", 5],
  ["cairo", "开罗", "Cairo", 6],
  ["mountain", "山海", "Mountains & Sea", 10],
];
export const two = (n) => String(n).padStart(2, "0");

// Cards name the kind of note, not its title, and carry no link: the account stays private.
// [cover, kind, line, likes, what the note did right]. The Barbie count adds both parts (4,001 + 3,733).
export const notes = [
  ["barbie", "影视作品解读类", "把文化内容中的细节和隐喻，组织成读者愿意继续看的解释线索。", "7,734 赞", "上映第四天发出，正赶上口碑发酵、看完电影想找解读的人越来越多的时候。封面用片中最有辨识度的踮脚镜头，刷到就认得出；10 个要点编号排开、各配小标题，方便扫读和收藏；每条从一个具体镜头讲到现实里的性别议题，看过的人会有<span class=\"nw\">“原来如此”</span>的发现感。上下两篇赞数接近，第一篇把读者带到了第二篇。"],
  ["summer", "情绪共鸣类", "着眼于学生时代与走上社会后的“夏天”含义的变化，用形象而细腻的笔触引发人们的共鸣。", "6,322 赞", "八月毕业季发出，写的正是留学生毕业、准备上班时的心情。正文两段对照：一段是蝉鸣、没写完的暑假作业、每年八月重温的<span class=\"nw\">《未闻花名》</span>这些同龄人共有的记忆，一段是项目、会议、OKR 里的 Q3 和年底绩效，读者在两段里都认得出自己。全文不到三百字，一屏读完；结尾一句反问，把问题留给读者。"],
  ["gallery", "生活观察类", "从一幅画着这间展厅的油画写起，把同一地点的此刻与彼时连在一起。", "2,624 赞", "标题只说被策展人的巧思打动，不说是什么，让人想点开看。答案放在封面：画里的展厅和眼前的展厅左右并排，不用读字就看得懂，所以正文只写一句话，落在一个轻松的情绪上。地点标签让去过和打算去苏格兰国家画廊的人都搜得到，还能照着去找这幅画。"],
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
  <h2>写作与摄影，也是我的表达方式。</h2>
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
