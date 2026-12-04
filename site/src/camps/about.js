import { profile } from "../content.js";

export const transfer = [
  { entry: "用户转化与激活", name: "用户转化与激活", line: "分层、权益与路径一起设计", done: "按偏好与活跃状态匹配优惠，打通触达到购买。", use: "面向互联网产品的新用户激活、召回与尝鲜：先定位用户阻力，再设计利益点、触达节奏与承接页面。", from: "桃桃", to: "business:peach", color: "#f07a4b" },
  { entry: "新品与渠道统筹", name: "新品与渠道统筹", line: "把局部动作放到整体目标下", done: "整合预售、节日活动、平台资源与价盘，整体目标达成 124%。", use: "面向消费电子新品上市：梳理主推卖点、预售与首发节奏，协调渠道价格、资源和库存承接。", from: "石榴", to: "business:pomegranate", color: "#b3163f" },
  { entry: "实验与商业判断", name: "实验与商业判断", line: "把策略比较接到成本收益", done: "四价梯度比较，形成特定价格带的促销参考。", use: "面向促销、会员权益或市场试点：明确分组与指标，评估购买响应、让利成本和品牌整体增量。", from: "价格实验", to: "business:pricing", color: "#d99a1c" },
  { entry: "AI 流程设计", name: "AI 流程设计", line: "把重复工作变成可复用流程", done: "规则分类与批量文案、分阶段双语内容生产。", use: "面向运营与内容团队：梳理高频任务，统一输入输出和审核节点，沉淀模板、组件与工作规则。", from: "两个 AI 工作流", to: "ai:appeals", color: "#2fa37c" },
];

export const tabs = [];

export const html = `
<header class="cover cover-about">
  <figure><img src="/img/profile.webp" alt="陈越在爱丁堡街头"><figcaption>观察，也是工作的起点。</figcaption></figure>
  <div><p class="kicker">Who I Am</p>
  <h2>陈越<small>Yue Chen</small></h2>
  <p class="lede">我做过新品增长、全渠道经营和价格实验，也在用 AI 搭建内容与运营工作流。习惯从用户的一个选择出发，追到背后的业务机制。</p></div>
</header>
<section class="sec who-two">
  <div><h4>从用户行为到业务结果</h4><p>古茗科技的增长与新品经营经历，小红书、哔哩哔哩的产品运营实践。</p></div>
  <div><h4>从研究到表达</h4><p>爱丁堡大学生态经济学硕士 · Distinction。持续写作、摄影，也把复杂知识做成可理解的内容。</p></div>
</section>
<section class="sec sec-transfer">
  <p class="kicker">Where I Can Contribute</p>
  <h3 class="big">把已验证的能力，<br>带到新的业务里。</h3>
  <p class="lede">我能从用户问题出发，形成策略与验证方案，推进跨团队落地，再把执行经验沉淀成下一次可用的方法。</p>
  <div class="transfers">${transfer.map((t, i) => `<article class="transfer" style="--c:${t.color}" data-reveal><div class="t-have"><b>0${i + 1}</b><p class="t-tag">可迁移的能力</p><h4>${t.name}</h4><p class="t-line">${t.line}</p><p class="t-tag">已有实践</p><p>${t.done}</p><button class="more" data-camp-goto="${t.to}">看${t.from} <span>→</span></button></div><svg class="bridge" viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q30 -18 60 34" vector-effect="non-scaling-stroke"/></svg><div class="t-use"><p class="t-tag">在新业务中的应用方向</p><p>${t.use}</p></div></article>`).join("")}</div>
</section>
<section class="sec sec-next" data-reveal>
  <p class="kicker">下一段成长</p>
  <h3 class="big fields"><span>出海增长</span><span>策略运营</span><span>消费产品</span></h3>
  <p>我希望把已有的用户、实验与渠道能力放进全球业务，在真实市场中补充行业知识，也持续用 AI 改进工作方式。</p>
  <a class="more" href="${profile.xhs}" target="_blank" rel="noopener noreferrer">小红书主页 <span>↗</span></a>
</section>`;

export function mount() {}
