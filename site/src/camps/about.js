export const transfer = [
  { entry: "用户分层与转化策略", name: "用户拉新与促活", line: "分层、权益与路径一起设计", done: "按偏好与活跃状态匹配优惠，打通触达到购买。", use: "面向互联网产品的用户激活、召回与转化：先定位用户阻力，再设计利益点、触达节奏与承接页面。", from: "桃桃", to: "business:peach", color: "#f07a4b" },
  { entry: "新品上市与渠道经营", name: "新品 GTM 全局策略", line: "把局部动作放到整体目标下", done: "整合渠道方案、消费节点、平台资源与价盘，整体目标达成 124%。", use: "面向消费电子新品上市：梳理主推卖点、预售与首发节奏，协调渠道价格、资源和库存承接。", from: "石榴", to: "business:pomegranate", color: "#b3163f" },
  { entry: "增长实验与投入判断", name: "实验与商业判断", line: "把策略比较接到成本收益", done: "四价梯度比较，形成特定价格带的促销参考。", use: "面向促销、会员权益或市场试点：明确分组与指标，评估购买响应、让利成本和品牌整体增量。", from: "价格实验", to: "business:pricing", color: "#d99a1c" },
  { entry: "AI 工作流与内容生产", name: "AI 流程设计", line: "把重复工作变成可复用流程", done: "规则分类与批量文案、分阶段双语内容生产。", use: "面向运营与内容团队：梳理高频任务，统一输入输出和审核节点，沉淀模板、组件与工作规则。", from: "两个 AI 工作流", to: "ai:appeals", color: "#2fa37c" },
];

export const tabs = [];

export const html = `
<header class="cover cover-about">
  <figure><img src="/img/profile.webp" alt="陈越的个人照"></figure>
  <div><p class="kicker">Who I Am</p>
  <h2>陈越<small>Yue Chen</small></h2>
  <p class="who-role">用户视角 / 增长策略 / 产品运营</p>
  <p class="lede">多年经济学与跨学科研究训练，让我习惯拆解目标、识别约束、分配资源；互联网行业的两段产品运营实习，让我理解内容呈现如何影响用户选择；在品牌方独立负责的多个新品 GTM 增长项目，则让我将用户洞察转化为具体策略，推进跨团队协作、活动上线与业务复盘。</p>
  <p class="lede">我擅长把复杂问题整理成清晰的判断和可执行方案，也持续通过写作、摄影与 AI 创作，提升观察与表达能力，并将有效经验沉淀为可复用工作流。</p></div>
</header>
<section class="sec who-two">
  <div><h4>把用户洞察转成增长策略</h4><p>围绕用户分层、权益与价格机制设计、渠道协同，把业务问题转成落地方案，再依据指标表现和经营目标调整策略。</p><button class="more" data-camp-goto="business">看古茗科技增长项目 <span>→</span></button></div>
  <div><h4>理解内容如何影响用户决策</h4><p>结合内容语境与漏斗各环节转化效率，判断什么信息值得突出、如何呈现更容易被理解。</p><button class="more" data-camp-goto="practice">看产品运营实习 <span>→</span></button></div>
  <div><h4>深入相关方理解差异与取舍</h4><p>结合访谈、观点分析与数据方法理解不同利益相关方的立场，形成从证据、约束和多方利益出发判断问题的习惯。</p><button class="more" data-camp-goto="global">看西班牙田野研究 <span>→</span></button></div>
  <div><h4>将重复任务转化为 AI 工作流</h4><p>我会将任务拆成明确的步骤，写清规则、交付物与审核标准，再交由 AI 协助执行。并依据业务反馈不断迭代工作流，让经验能够复用，也让产出更稳定。</p><button class="more" data-camp-goto="ai">看 AI 工作流 <span>→</span></button></div>
</section>
<section class="sec sec-transfer">
  <p class="kicker">Where I Can Contribute</p>
  <h3 class="big">把已验证的能力，带到新的业务里。</h3>
  <div class="transfers">${transfer.map((t, i) => `<article class="transfer" style="--c:${t.color}" data-reveal><div class="t-have"><b>0${i + 1}</b><p class="t-tag">可迁移的能力</p><h4>${t.name}</h4><p class="t-line">${t.line}</p><p class="t-tag">已有实践</p><p>${t.done}</p><button class="more" data-camp-goto="${t.to}">看${t.from} <span>→</span></button></div><svg class="bridge" viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q30 -18 60 34" vector-effect="non-scaling-stroke"/></svg><div class="t-use"><p class="t-tag">在新业务中的应用方向</p><p>${t.use}</p></div></article>`).join("")}</div>
</section>
<section class="sec sec-next" data-reveal>
  <p class="kicker">下一段成长</p>
  <h3 class="big fields"><span>出海增长</span><span>策略运营</span><span>消费产品</span></h3>
  <p>我希望在面向全球用户的互联网与消费产品业务中，持续深耕增长策略与产品运营。将已有的用户洞察、市场判断和策略实验能力应用于新市场、新产品，并不断优化 AI 工作流，提升执行效率。</p>
</section>`;

export function mount() {}
