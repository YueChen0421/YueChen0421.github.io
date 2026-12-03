import { profile } from "../content.js";

const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function edinburgh() {
  const r = rnd(7);
  const row = (y, c, n, hMin, hMax) => {
    let d = `M0 520V${y}`, x = 0;
    while (x < 400) {
      const w = 18 + r() * 26, h = hMin + r() * (hMax - hMin);
      d += `L${x.toFixed(0)} ${(y - h).toFixed(0)}l${(w / 2).toFixed(0)} -${(8 + r() * 10).toFixed(0)}l${(w / 2).toFixed(0)} ${(8 + r() * 10).toFixed(0)}`;
      x += w;
    }
    return `<path d="${d}L400 ${y}V520Z" fill="${c}"/>`;
  };
  return `<defs><linearGradient id="edS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f86a3"/><stop offset=".45" stop-color="#f0c489"/><stop offset=".75" stop-color="#f7dca6"/></linearGradient></defs>
  <rect width="400" height="520" fill="url(#edS)"/><circle class="sun" cx="262" cy="250" r="46" fill="#fff0c9" opacity=".9"/>
  <g class="lay" style="--z:.3"><path d="M0 330q60 -50 120 -44t70 -34 60 -12 50 34 100 20V520H0Z" fill="#a9977f"/><path d="M196 244h14v-16h10v12h22v-18h12v16h14v22h-72Z" fill="#97866f"/></g>
  <g class="lay" style="--z:.6">${row(386, "#6d6156", 9, 22, 64)}<path d="M286 390V286l8 -18 6 -44 6 44 8 18V390ZM276 390v-56l8 -14 6 14v56ZM308 390v-56l6 -14 8 14v56Z" fill="#5b5049"/></g>
  <g class="lay" style="--z:1"><path d="M70 520V232h72V520Z" fill="#3c3531"/><path d="M78 232v-46h56v46Z" fill="#463e39"/><path d="M84 186q22 -44 44 0Z" fill="#3c3531"/><path d="M104 148h4v-30h-4Z" fill="#3c3531"/><circle cx="106" cy="208" r="15" fill="#f6e4b8"/><path d="M106 208V198M106 208l7 4" stroke="#3c3531" stroke-width="2.4"/><g fill="#f3c777" opacity=".85">${Array.from({ length: 15 }, (_, i) => `<rect class="win" style="--i:${i}" x="${80 + (i % 3) * 20}" y="${252 + Math.floor(i / 3) * 34}" width="9" height="16" rx="1"/>`).join("")}</g>
  ${row(470, "#2b2624", 9, 10, 60)}<path d="M150 520q50 -54 100 0Z" fill="#8d7a60" opacity=".5"/></g>`;
}
function florence() {
  return `<defs><linearGradient id="flS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5d6"/><stop offset=".6" stop-color="#fbe6c8"/></linearGradient></defs>
  <rect width="400" height="520" fill="url(#flS)"/><circle class="sun" cx="96" cy="118" r="34" fill="#fff6d8"/>
  <g class="lay" style="--z:.3"><path d="M0 300q80 -60 160 -30t140 -20 100 10V520H0Z" fill="#a8b58a"/>${[30, 66, 318, 346, 378].map((x, i) => `<path d="M${x} ${290 - (i % 2) * 8}q-9 -34 0 -60q9 26 0 60Z" fill="#6c8563"/>`).join("")}</g>
  <g class="lay" style="--z:.6"><path d="M128 320q0 -108 78 -122q78 14 78 122Z" fill="#c9613f"/><g stroke="#f6e7d4" stroke-width="3" fill="none"><path d="M206 198V320M206 198q-42 30 -46 122M206 198q42 30 46 122"/></g><path d="M196 198h20v-18h-20ZM206 180v-26" fill="#f6e7d4" stroke="#f6e7d4" stroke-width="3"/><circle cx="206" cy="152" r="5" fill="#f2c24f"/><rect x="118" y="318" width="176" height="60" fill="#f3e2cb"/><g fill="#8a5a48">${[0, 1, 2, 3].map((i) => `<circle cx="${144 + i * 42}" cy="346" r="9"/>`).join("")}</g><path d="M316 378V214h36V378Z" fill="#eed9bd"/><path d="M312 214h44l-22 -26Z" fill="#c9613f"/><g fill="#a3705a">${[0, 1, 2].map((i) => `<rect x="327" y="${232 + i * 42}" width="14" height="22" rx="7"/>`).join("")}</g></g>
  <g class="lay" style="--z:1">${[[0, 366, 70, "#e7a77d"], [64, 386, 58, "#d98b62"], [116, 372, 76, "#efc39a"], [186, 392, 66, "#d8845c"], [246, 374, 60, "#ecb58a"], [300, 390, 100, "#d98f66"]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="150" fill="${c}"/><path d="M${x - 5} ${y}h${w + 10}l-8 -15h${-(w - 6)}Z" fill="#a9492e"/>${[0, 1].map((k) => `<rect x="${x + 12 + k * (w / 2 - 4)}" y="${y + 18}" width="11" height="17" rx="2" fill="#7b4a3a"/>`).join("")}`).join("")}
  <rect y="446" width="400" height="74" fill="#6fa3a0"/><g class="ripples" stroke="#cfe6dc" stroke-width="2" opacity=".7"><path d="M20 464h60M130 474h90M270 462h70M60 494h80M210 500h110"/></g></g>`;
}
function paris() {
  const r = rnd(31);
  const roof = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${520 - y}" fill="#f1e4d3"/><path d="M${x - 2} ${y}l8 -${h}h${w - 12}l8 ${h}Z" fill="#6c7a92"/>${Array.from({ length: Math.floor(w / 26) }, (_, i) => `<rect x="${x + 10 + i * 25}" y="${y - h + 12}" width="11" height="18" rx="5" fill="#ffe1a1" class="win" style="--i:${Math.floor(r() * 15)}"/>${[0, 1, 2].map((k) => `<rect x="${x + 10 + i * 25}" y="${y + 16 + k * 42}" width="11" height="24" fill="${r() > 0.5 ? "#ffd88e" : "#9aa3b5"}" class="win" style="--i:${Math.floor(r() * 15)}"/>`).join("")}`).join("")}<path d="M${x + 14} ${y - h}v-14h8v14M${x + w - 26} ${y - h}v-18h6v18h4v-12h6v12" fill="#b0684f"/>`;
  return `<defs><linearGradient id="paS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6ba8"/><stop offset=".5" stop-color="#d99ab5"/><stop offset=".85" stop-color="#ffd6b0"/></linearGradient></defs>
  <rect width="400" height="520" fill="url(#paS)"/><circle class="sun" cx="300" cy="120" r="24" fill="#fff3e0" opacity=".85"/>
  <g class="lay" style="--z:.3"><path d="M196 360q12 -90 14 -170l4 -60 4 60q2 80 14 170h-9q-3 -26 -9 -26t-9 26Z" fill="#6a5a86"/><path d="M203 262h22M199 306h30" stroke="#6a5a86" stroke-width="6"/><path d="M0 352q60 -20 130 -8t140 -4 130 4V520H0Z" fill="#8d79a0"/></g>
  <g class="lay" style="--z:.65">${roof(-10, 386, 92, 44)}${roof(90, 402, 84, 40)}${roof(296, 388, 120, 46)}</g>
  <g class="lay" style="--z:1">${roof(164, 428, 138, 50)}<path d="M0 520v-34q40 -10 78 0v34ZM318 520v-28q40 -12 82 -2v30Z" fill="#4c4668"/></g>`;
}
function sea() {
  return `<defs><linearGradient id="seS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8dc"/><stop offset=".5" stop-color="#dff0ee"/></linearGradient></defs>
  <rect width="400" height="520" fill="url(#seS)"/><circle class="sun" cx="110" cy="148" r="40" fill="#fffbe6"/>
  <g class="lay" style="--z:.3"><path d="M0 286l70 -66 44 40 62 -92 58 78 40 -34 60 60 66 -26V340H0Z" fill="#9cb6c6"/><path d="m176 168 -22 34 18 -6 12 12 14 -14 14 8Z" fill="#fff"/></g>
  <rect y="296" width="400" height="224" fill="#3f86a6"/><g class="ripples" stroke="#d6eef0" stroke-width="2.4" opacity=".75" stroke-linecap="round"><path d="M84 312h54M70 330h84M92 350h44M60 372h96M100 398h50"/></g>
  <g class="lay" style="--z:.7"><path d="M400 238H282q-34 8 -30 34l10 42 -14 40 18 48 -10 60H400Z" fill="#fbf7ec"/><path d="M400 222H296q-26 2 -38 20 60 -8 142 0Z" fill="#8fb56d"/><path d="M290 262l14 60M324 258l-6 92M356 262l10 130M300 360l20 80" stroke="#d9d2c0" stroke-width="3" fill="none"/></g>
  <g class="lay" style="--z:1"><path d="M0 520v-70q70 -34 150 -4t170 10 80 -8V520Z" fill="#2c6a86"/><path class="foam" d="M0 452q70 -34 150 -4t170 10 80 -8" fill="none" stroke="#e7f6f4" stroke-width="4"/></g>
  <g class="gulls" fill="none" stroke="#33566b" stroke-width="2.4" stroke-linecap="round"><path d="M196 132q8 -10 16 0q8 -10 16 0"/><path d="M244 168q6 -8 12 0q6 -8 12 0"/><path d="M166 190q5 -7 10 0q5 -7 10 0"/></g>`;
}

const cards = [
  ["Edinburgh", "爱丁堡", edinburgh()],
  ["Florence", "佛罗伦萨", florence()],
  ["Paris", "巴黎", paris()],
  ["Mountains & Sea", "山海", sea()],
];

const note = (id, token) => `https://www.xiaohongshu.com/explore/${id}?xsec_token=${token}&xsec_source=pc_search`;
// The Barbie note has two parts; the count adds both (4,001 + 3,733) and the link opens the second.
const notes = [
  ["barbie", "《芭比》细节与隐喻大盘点", "把文化内容中的细节，组织成读者愿意继续看的解释线索。", "7,734 赞", note("64be9423000000001700ce97", "ABX8RXCB4UxSMIdkh_5BrSdAij6iDR4yZ_sLGQ0c2KN1k=")],
  ["summer", "“夏天再也不会变成暑假来救我”", "从夏天不再是暑假写起，把毕业后的工作节奏写成同龄人的共鸣。", "6,322 赞", note("689cbd9b000000001c01128f", "ABLOAQPlKIYmnGzPdDydRZgEXnZAAt8YhvqSfLA5eX0hQ=")],
  ["edinburgh", "故地重游确实只是刻舟求剑吧", "从个人感受切入，让地点、记忆与情绪形成可感知的叙事。", "660 赞", note("6ab5de1f000000001b01d5ee", "AB5Lx6xnOoauOcWnNRJ3sxjTueJgwfmytV7S-483laDsU=")],
];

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
    ${["york", "edinburgh", "barbie"].map((n, i) => `<figure style="--i:${i}"><b></b><img src="/img/${n}.webp" alt=""></figure>`).join("")}
  </div>
</header>
<section id="writing" class="sec">
  <p class="kicker">Selected Writing</p>
  <h3 class="big">三篇文章</h3>
  <div class="notes">${notes.map(([img, t, p, like, url]) => `<a class="note" data-reveal href="${url.replace(/&/g, "&amp;")}" target="_blank" rel="noopener noreferrer"><figure><img src="/img/${img}.webp" alt="${t}封面" loading="lazy"><i aria-hidden="true">↗</i></figure><div><em>${like}</em><h4>${t}</h4><p>${p}</p><span class="open">在小红书阅读 <b>↗</b></span></div></a>`).join("")}</div>
  <a class="more" href="${profile.xhs}" target="_blank" rel="noopener noreferrer">小红书 · 三向箔 <span>↗</span></a>
</section>
<section id="photography" class="sec sec-photo">
  <p class="kicker">Narrative Photography</p>
  <h3 class="big">叙事型摄影</h3>
  <p class="lede">我喜欢扫街与人文摄影：看光影里生活的温度，也看各自忙碌的人如何与城市相处。组图会沿着时间、行走与情绪串成一条欣赏线。</p>
  <div class="postcards" data-reveal>${cards.map(([en, zh, art], i) => `<figure class="postcard" style="--i:${i}" tabindex="0"><svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg><figcaption><b>${en}</b>${zh}</figcaption></figure>`).join("")}</div>
  <p class="thread"><span>时间</span><span>行走</span><span>情绪</span></p>
</section>`;

export function mount(root) {
  root.querySelectorAll(".postcard").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      c.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    c.addEventListener("pointerleave", () => {
      c.style.setProperty("--px", 0);
      c.style.setProperty("--py", 0);
    });
  });
}
