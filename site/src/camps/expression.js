import { profile } from "../content.js";

// Photo series: [file prefix, name, English name, number of photos].
export const reels = [
  ["uk", "英国", "United Kingdom", 4],
  ["seville", "塞维利亚", "Seville", 5],
  ["cairo", "开罗", "Cairo", 6],
  ["mountain", "山海", "Mountains & Sea", 10],
];
export const two = (n) => String(n).padStart(2, "0");

const note = (id, token) => `https://www.xiaohongshu.com/explore/${id}?xsec_token=${token}&xsec_source=pc_search`;
// The Barbie note has two parts; the count adds both (4,001 + 3,733) and the link opens the second.
export const notes = [
  ["barbie", "《芭比》细节与隐喻大盘点", "把文化内容中的细节，组织成读者愿意继续看的解释线索。", "7,734 赞", note("64be9423000000001700ce97", "ABX8RXCB4UxSMIdkh_5BrSdAij6iDR4yZ_sLGQ0c2KN1k=")],
  ["summer", "“夏天再也不会变成暑假来救我”", "从夏天不再是暑假写起，把毕业后的工作节奏写成同龄人的共鸣。", "6,322 赞", note("689cbd9b000000001c01128f", "ABLOAQPlKIYmnGzPdDydRZgEXnZAAt8YhvqSfLA5eX0hQ=")],
  ["gallery", "被策展人的小巧思可爱到", "从一幅画着这间展厅的油画写起，把同一地点的此刻与彼时连在一起。", "2,624 赞", "https://www.xiaohongshu.com/explore/68606e220000000022033d4c?xsec_token=ABEhThkP-8WcAsAs_z1_zFbD0tftXM8wpqgwleiv3eYzc=&xsec_source=pc_followed"],
  ["edinburgh", "故地重游确实只是刻舟求剑吧", "从个人感受切入，让地点、记忆与情绪形成可感知的叙事。", "660 赞", note("6ab5de1f000000001b01d5ee", "AB5Lx6xnOoauOcWnNRJ3sxjTueJgwfmytV7S-483laDsU=")],
];

// The three covers hung in the header, the same three as the photo cabin on the island.
export const hung = ["barbie", "summer", "edinburgh"];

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
  <h3 class="big">四篇笔记</h3>
  <div class="notes">${notes.map(([img, t, p, like, url]) => `<a class="note" data-reveal href="${url.replace(/&/g, "&amp;")}" target="_blank" rel="noopener noreferrer"><figure><img src="/img/${img}.webp" alt="${t}封面" loading="lazy"><i aria-hidden="true">↗</i></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><span class="open">在小红书阅读 <b>↗</b></span></div></a>`).join("")}</div>
  <a class="more" href="${profile.xhs}" target="_blank" rel="noopener noreferrer">小红书 · 三向箔 <span>↗</span></a>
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
