# AI Quality Evaluation Portfolio

个人静态作品集网站：**烨华 · AI Quality Analyst Portfolio**。英文为主、中文为辅，包含首页、About、评估方法页、3 个 AI 回答评估案例页和 3 个 QA 项目页。

## 目录结构

```text
ai-quality-portfolio/
├── index.html                          # 首页（Hero、Featured Work、QA Projects、Core Skills、About Me、Contact）
├── about.html                          # About Me（English / 中文两部分）
├── evaluation/
│   ├── multi-turn-context.html         # Case 001 — Multi-turn Context Evaluation
│   ├── answer-comparison.html          # Case 002 — Comparative Response Evaluation
│   └── factual-verification.html       # Case 003 — Factual Verification
├── projects/
│   ├── game-qa.html                    # Project 01 — Game QA & Community Operations
│   ├── mental-omega-audit.html         # Project 02 — Mental Omega 3.36 — AI Configuration Reconstruction & Quality Validation
│   └── eu4-debugging.html              # Project 03 — EU4 Mod Save-Load Crash Investigation
├── methodology/
│   └── evaluation-method.html          # Evaluation Method
├── assets/
│   ├── css/
│   │   └── style.css                   # 共享样式（设计 token、响应式、无障碍）
│   ├── js/
│   │   └── main.js                     # 少量原生 JS：导航渐进增强
│   └── images/
│       └── favicon.svg                 # 自绘 "Q" monogram favicon
└── README.md
```

共 13 个文件：9 个 HTML 页面 + 1 个样式表 + 1 个脚本 + 1 个 SVG 图标 + 本说明。

## 页面清单与素材来源

| 页面 | 文件 | 素材来源 |
| --- | --- | --- |
| 首页 | `index.html` | `../portfolio-source/首页.txt`（全部）；卡片使用的中文副名、项目编号取自 `测试.txt`、`案例.txt` 的案例名与项目名 |
| About Me | `about.html` | 个人介绍（English 与中文两个 section 的工作经历标题块 + 正文三段）按 Master 2026-12-17 提供的最新版中英文完整文案替换：英文优先、中文使用国内招聘术语，二者结构一一对应（第一段工作职责、第二段独立 QA 项目、第三段 AI 回答评估）；英文工作经历标题为 `WhisperGames (Xiamen, China)` / `Game QA Tester & Community Operations` / `March 2024 – February 2025`（英文公司名统一 `WhisperGames`，G 大写、复数 s），中文对应标题为 `厦门轻语游戏（中国厦门）` / `游戏质量测试与社区运营` / `2024年3月 – 2025年2月`（中文公司名 `厦门轻语游戏`）；标题块均复用现有 `.subheading` 样式，meta description 同步为新英文首段全文；Key Skills / 核心技能 两块保留自 `../portfolio-source/简介.txt` 原提取文本。原始 `简介.txt` 不改，仅作历史对照。 |
| Evaluation Method | `methodology/evaluation-method.html` | `../portfolio-source/评估方法.txt`（原有内容保留）；按 Master 2026-12-17 要求补充 Naturalness / Ease of Use / Enjoyment，Clarity 调整为辅助观察项 |
| Case 001 — Multi-turn Context Evaluation | `evaluation/multi-turn-context.html` | `../portfolio-source/测试.txt` 的 Case 001 全部小节 |
| Case 002 — Comparative Response Evaluation | `evaluation/answer-comparison.html` | `../portfolio-source/测试.txt` 的 Case 002 全部小节；按 Master 要求把原英文称谓改为 separate assessment、原中文称谓改为「另一次评估」，结论（用户记平局、另一次评估更倾向 A、保留分歧）未变 |
| Case 003 — Factual Verification | `evaluation/factual-verification.html` | `../portfolio-source/测试.txt` 的 Case 003 全部小节；按 Master 授权，在 Identified Issues 下新增由现有评测记录整理的对照表（平台支持、PDF 导出权限两条，并显示 Model B 相应问题）。两条记录内容由 Master 2026-12-17 提供，不冒充逐字原文、不补写模型回答原句；表上明确标注 `Reconstructed from existing evaluation notes. Not a verbatim quotation.` / `根据现有评测记录整理，并非原始资料或模型回答的逐字引用。` |
| Project 01 — Game QA & Community Operations | `projects/game-qa.html` | `../portfolio-source/案例.txt` 的 Project 01 全部内容；按 Master 最新要求，`.meta-grid` 新增 Company: `WhisperGames (Xiamen, China)`，Role 更新为 `Game QA Tester & Community Operations`（meta description 同步），Project / Period 与 Work / Results 全部正文、数字、中文列表未变；该页 meta-grid 另用页面级修饰类 `meta-grid--work`：四项在 768px 及以上稳定呈 2×2，767px 及以下单列，≤380px 时 dd 字号微调至 0.92rem 使 Role 保持一行（仅新增修饰类 CSS 规则，既有规则未改；仅影响本页，不影响其它页面） |
| Project 02 — Mental Omega 3.36 — AI Configuration Reconstruction & Quality Validation | `projects/mental-omega-audit.html` | Master 2026-12-17 提供的完整中英文项目说明（独立项目，交付物 aimo2.ini）；保留原文件路径/URL。`../portfolio-source/案例.txt` 的 Project 02 为历史原文，不再用于页面；原文件未改 |
| Project 03 — EU4 Mod Save-Load Crash Investigation | `projects/eu4-debugging.html` | `../portfolio-source/案例.txt` 的 Project 03 全部内容 |
| 样式 / 脚本 / 图标 | `assets/css/style.css`、`assets/js/main.js`、`assets/images/favicon.svg` | 自写界面代码与自绘 SVG，不含素材文案 |

`../portfolio-source/` 是站点目录的上级目录，只作原文对照用，**不随站点目录发布**。

## 技术说明

- **纯静态**：HTML5 + 手写 CSS + 原生 JavaScript；无框架、无构建步骤、无 npm 依赖。
- **无外部请求**：不加载 webfont、CDN、外链图片、统计或任何第三方资源；字体全部为系统字体栈。favicon 为本地自绘 SVG（"Q" monogram）。
- **相对路径**：页面与资源链接的 `href` / `src` 均为相对路径（根页面直接引用，子目录页面用 `../` 或同目录文件名），可部署在 GitHub Pages 的项目子路径下；唯一例外是联系邮箱的 `mailto:` 链接。页面内锚点：`index.html#evaluation`、`#projects`、`#skills`、`#about`、`#contact`。
- **导航渐进增强**：无 JS 时 CSS 默认展开全部导航（桌面下拉子项与移动端分组都直接可见、可用）。`main.js` 以 `defer` 加载，先给 `<html>` 加 `.js`，再启用：
  - 桌面（> 860px）：Evaluation / Projects 为 `button[aria-expanded]` 点击式下拉，同一时间只开一个；点击外部或按 `Escape` 关闭（`Escape` 会把焦点交还触发按钮）。
  - 移动端（≤ 860px）：`Menu` / `Close` 汉堡按钮（`aria-expanded`、`aria-controls="primary-nav"`）切换主导航面板；展开后 Evaluation 与 Projects 的子项平铺直接可见，无需二次点击。
- **无障碍**：语义化 `header / nav / main / footer / section / article / aside`；每页唯一 `h1`；skip link；可见 `:focus-visible` 轮廓；当前页 `aria-current="page"`；装饰性符号 `aria-hidden="true"`；中文片段标注 `lang="zh-CN"`（整页 `lang="en"`）；尊重 `prefers-reduced-motion`（本来也无动画）。
- **响应式**：`viewport` meta；在 360px、390px、768px、1024px、1440px 宽度下无横向溢出；卡片、对比卡、元信息 `dl`、分页导航在窄屏自动堆叠换行。

## 本地预览

任选其一：

1. 直接双击 `index.html`，用浏览器打开（所有链接与锚点均为相对路径，可离线使用）。
2. 或在站点根目录起一个静态服务器：

   ```bash
   cd ai-quality-portfolio
   python -m http.server 8000
   ```

   然后访问 `http://localhost:8000/`。

无需安装依赖或执行构建命令。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `ai-quality-portfolio`）。
2. 把 **本目录（`ai-quality-portfolio/`）里面的文件**推送到仓库 `main` 分支根目录——`index.html` 要在仓库根，而不是放在某个子文件夹里；上级的 `portfolio-source/` 不要推送。

   ```bash
   cd ai-quality-portfolio
   git init
   git add .
   git commit -m "Add AI Quality Evaluation Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages → Build and deployment**，Source 选 **Deploy from a branch**，Branch 选 **main**、目录选 **/(root)**，点击 **Save**。
4. 等待发布完成（通常几分钟；可在 Settings → Pages 或仓库 Actions 看状态）。
5. 访问 `https://<username>.github.io/<repo>/`。
   - 如果仓库名就是 `<username>.github.io`，站点直接在根路径 `https://<username>.github.io/`。
   - 自定义域名是可选项：可在 Settings → Pages 的 Custom domain 里配置；不配置不影响访问上面的默认地址。

## 待 Master 补充的材料

- **联系邮箱（已填，无需补充）**：联系邮箱已填：yehua1cccp@gmail.com。位于 `index.html` 的 Contact 区（`id="contact"`），页面显示为可点击的 `mailto:` 链接；该处的旧联系邮箱注释已删除。其他页面与页脚没有放其他邮箱或联系方式。
- **头像 / 截图 / 项目配图（可选）**：素材未提供，目前全站没有任何头像、截图或装饰插画。如以后需要，可放到 `assets/images/` 并在对应页面引用。
- **可选 LinkedIn 等职业社交链接**：素材未提供账号，目前**一律没有添加、没有编造**任何社交链接。以后若 Master 提供真实地址并确认公开，可在页脚或 About 页补充。
- **可选**：GitHub 用户名/仓库名（仅用于部署地址）。

## 内容忠实声明

- 页面文案**除 Master 授权的修订外，逐字来自原始 `.doc` 提取文本**：`首页.txt`、`简介.txt`、`评估方法.txt`、`测试.txt`、`案例.txt`（其中 Project 02 以 Master 2026-12-17 新提供的完整中英文项目说明为准，见 ⑥）。原始提取件位于上级目录 `portfolio-source/`，不随站点发布。仅做了 HTML 转义（如 `&amp;`）、换行、分节与列表结构处理。本轮 Master 授权的修订为：① Case 002 结论只换称谓——英文由原独立评审称谓改为 `separate assessment`，中文由原称谓改为「另一次评估」，结论（用户记平局、另一次评估更倾向 A、保留分歧）未变；② Evaluation Method 在原有维度上补充 Naturalness / Ease of Use / Enjoyment 三个维度，Clarity 调整为辅助观察项；③ Case 003 的 Identified Issues 下新增由现有评测记录整理的对照表（平台支持、PDF 导出权限两条，并显示 Model B 相应问题）——两条记录内容由 Master 2026-12-17 提供，表上明确标注系据现有评测记录重构、并非逐字引用，不冒充原文、不补写模型回答原句；④ About Me 的个人介绍（English 与中文两个 section）按 Master 2026-12-17 提供的最新版中英文完整文案替换：英文优先、中文使用国内招聘术语，正文三段中英同构、信息量对齐（第一段工作职责、第二段独立 QA 项目、第三段 AI 评估）；英文工作经历标题块为 `WhisperGames (Xiamen, China)` / `Game QA Tester & Community Operations` / `March 2024 – February 2025`（英文公司名统一 `WhisperGames`，G 大写、复数 s），中文对应标题块为 `厦门轻语游戏（中国厦门）` / `游戏质量测试与社区运营` / `2024年3月 – 2025年2月`（中文公司名 `厦门轻语游戏`），均复用现有 `.subheading` 样式；meta description 同步为新英文首段全文；改动范围仅介绍段落与 meta description，Key Skills / 核心技能 两块保留 `简介.txt` 原提取文本；⑤ 公司英文名与英文工作经历标题按 Master 要求统一：Project 01（Game QA）的 `.meta-grid` 新增 Company: `WhisperGames (Xiamen, China)`，Role 更新为 `Game QA Tester & Community Operations`，meta description 同步更新；该页 meta-grid 另用页面级修饰类 `meta-grid--work`（仅新增修饰类 CSS 规则，未改既有规则）：四项在 768px 及以上稳定呈 2×2、767px 及以下单列、≤380px 时 dd 字号微调至 0.92rem 使 Role 保持一行，不影响其它页面；⑥ Project 02 案例页（`projects/mental-omega-audit.html`，保留原文件路径与 URL）按 Master 2026-12-17 提供的完整中英文项目说明重写为独立项目：页面题为 `Mental Omega 3.36 — AI Configuration Reconstruction & Quality Validation`（中文副标题 `心灵终结 3.36 — AI 配置重构与质量验证`），Project Type 为 `Independent Project`（中文「项目类型：独立项目」），Deliverable 为 `aimo2.ini`（基于 AIMO 的附加 INI 配置文件）；英文在前、中文在后分节，项目类型、交付物、项目背景/概述、主要工作/关键贡献四组、项目成果、核心能力与全部数字逐字来自 Master 新文案；原 `../portfolio-source/案例.txt` 的旧版 Project 02 记录为历史原文，不再用于页面，原文件未改；同轮将全站 9 个 HTML 导航中 Project 02 链接标签统一为 `Project 02 — Mental Omega 3.36 — AI Configuration Reconstruction &amp; Quality Validation`（项目 01、03 的 pager 标题同步），首页卡片标题与中文副名同步为新标题（链接仍指原文件），About 页在英文 Key Skills 与中文核心技能之后各新增一个独立项目入口（Independent Project / 独立项目），About 其余文案与结构未改。除上述必要改动外，其余正文、项目数据、日期及其它页面布局与样式均未变；未把 WhisperGames 发行的其他游戏写成本人的测试项目。其余文案未改。
- 页面中新增的只有界面性 / 导航性文字（如 Skip to content、Menu、Close、View case、View project、Previous/Next case、Previous/Next project、All evaluation cases、All QA projects、Read more about me、View evaluation method、About me、面包屑 `Home / Evaluation / Projects / Method / About`、eyebrow、页脚站名与姓名等）；以及 Master 2026-12-17 授权的修订内容（Case 002 称谓调整、Evaluation Method 三个补充维度与 Clarity 辅助观察项、Case 003 据现有评测记录整理并标明非逐字引用的对照表、About Me 个人介绍按 Master 2026-12-17 提供的最新版中英文完整文案替换（含中英文对应的工作经历标题块与三段正文）、Project 02 案例页按 Master 2026-12-17 提供的完整中英文项目说明重写为独立项目中英文分节（含全站统一的新项目 02 链接标签、首页卡片标题与中文副名同步、About 页中英文各新增一个独立项目入口））；公司英文名与英文工作经历标题按 Master 要求更新（见上条 ④⑤⑥）。
- **除 Master 提供的 About Me 更新版中英文文案（含中英文对应的工作经历标题块与三段正文）、Project 02 完整中英文项目说明（含其中全部项目数据、成果与核心能力，见上条 ⑥）及公司英文名 `WhisperGames`、中英文工作经历标题外，未新增**任何经历、工作成果、测试数据、评分数字、结论、客户名、公司名、学校、职位或社交账号；页面的联系邮箱是 Master 提供的真实地址 yehua1cccp@gmail.com（见上文 Contact 区说明）；未把个人项目写成商业经历；未声称有商业 AI 评估经验；未夸大编程能力。新版 About Me（中英文对应的工作经历标题块与正文三段）的全部信息——包括 2024 年 3 月至 2025 年 2 月的工作经历及游戏质量测试与社区运营职责、独立 QA 项目信息、以及事实准确性 / 上下文理解 / 逻辑一致性等 AI 评估关注点——均由 Master 2026-12-17 提供的更新版文案给出，不属于站点自行新增的经历、公司名或项目。英文优先、中文使用国内招聘术语（如游戏质量测试与社区运营、游戏配置审查、人工验证、基于证据的反馈）；公司英文名统一为 `WhisperGames`、中文公司名为「厦门轻语游戏」，不新增经历、职位、日期或项目。Project 02 页面明确为独立项目（Independent Project / 独立项目），交付物 aimo2.ini，不写成商业经历；其内容、数字与成果逐字来自 Master 2026-12-17 提供的完整中英文项目说明，未新增任何未提供的技术细节或数字，也未使用商业 AI 模型评估经验的措辞。其中 Case 003 对照表的两条原始资料记录（Windows 和 macOS 桌面端、无移动端 App；PDF 导出仅 Pro 用户可用）与两条 Model B 问题记录，内容由 Master 提供并明确标为根据现有评测记录整理（重构），不是逐字引文，也未新增虚构的回答句子。
- **评估案例不含数字评分，也没有 rubric 的 7 个维度标签**——原文没有，所以站点没有添加任何分数或「Factual Error / Hallucination」式标签。方法论正文在原有维度上按 Master 要求扩充为七维度（Accuracy, Context, Consistency, Helpfulness, Naturalness, Ease of Use, Enjoyment）+ Clarity 辅助观察项，原有 Issue Identification 四项保留；案例仍无数字评分、无 rubric 标签。
- **Project 02** 为独立项目（Project Type: `Independent Project`；中文「项目类型：独立项目」），Deliverable 为 `aimo2.ini` — An additional INI configuration file based on AIMO（基于 AIMO 的附加 INI 配置文件）；页面中英文全部内容与数字（9 个阵营、214 支 AI 作战编队、324 个 TaskForce、303 个 TeamType、285 条 AITriggerTypes、420+ 条原版 AI 触发器、14,000+ 行 / over 14,000 lines INI 配置、56 处配置结构风险，以及 T1–T4 科技阶段）均来自 Master 2026-12-17 提供的完整中英文项目说明，网页中仅对原数字加粗着色，不新增任何未提供的技术细节或数字；**Project 03** 角色保持 `QA Investigation / AI-Assisted Debugging`，不包装成商业工作。
- **EU4 案例**的 Note 用醒目琥珀色 callout 保留原句：`The investigation identified a likely cause. A confirmed final fix is not claimed.` 及中文 `本案例展示问题定位过程，不宣称已经独立完成最终修复。`
- **Case 002 的分歧结论**保留原结论：`The user recorded a tie, while a separate assessment preferred Model A. The difference was preserved because the evaluators placed different weights on execution cost and task alignment.` 及中文 `用户记录的结论为平局，另一次评估更倾向 A。双方对执行成本和任务适配性的权重不同，因此保留这一分歧。` 按 Master 要求仅更换称谓（英文改为 `separate assessment`，中文改为「另一次评估」），结论（用户记平局、另一次评估更倾向 A、保留分歧）未变，未改成任何一方获胜。
- `测试.txt` 中三个案例的「中文说明：」按素材原样呈现：每个案例只有一条 Model A 概括和一条 Model B 概括（Case 002 的原文写作 `A：` / `B：`），**没有**拆成与英文逐条对应的多条。
- Case 001 的评测结论在素材中是两段英文后跟一段中文，页面按素材顺序呈现，没有拆改中文原句。

## 后续修改指南

- **换联系邮箱**：当前联系邮箱已填：yehua1cccp@gmail.com。它是 `index.html` 的 `#contact` 区里的 `mailto:` 链接，形如 `<a href="mailto:yehua1cccp@gmail.com">yehua1cccp@gmail.com</a>`。以后若要更换，搜索 `id="contact"`，把该链接的 `href` 和链接文字同步改成新地址即可；不要改动其他文案。
- **改文案**：每个页面的正文都是手写的静态 HTML，直接编辑对应文件即可。英文段落与中文段落分开：中文段落带 `lang="zh-CN"`（部分带 `class="zh"` 或 `zh-block`），请保留。改完可对照 `../portfolio-source/` 的原文核对；`EU4 Note`、`Case 002` 分歧结论、各案例的「中文说明：」请特别留意不要改写或合并。其中 `Case 002` 结论的当前措辞（用户记平局、另一次评估更倾向 A、保留分歧）与 Evaluation Method 的七维度 + Clarity 辅助观察项是 Master 授权的修订，请保持、不要按原文回退；其余仍按原文核对。Case 003 对照表上的中英文免责声明（非逐字引用标注）和两条记录请保留，不要去掉非逐字引用标注，也不要给表内文字加引号伪装成原文。About Me 介绍以 Master 2026-12-17 提供的最新版中英文完整文案为准（英文优先、中文使用国内招聘术语，正文三段中英同构），不再以 `简介.txt` 旧版或早前版本为准；英文工作经历标题为 `WhisperGames (Xiamen, China)` / `Game QA Tester & Community Operations` / `March 2024 – February 2025`，中文对应标题为 `厦门轻语游戏（中国厦门）` / `游戏质量测试与社区运营` / `2024年3月 – 2025年2月`；英文公司名统一为 `WhisperGames`，中文公司名仍为 `厦门轻语游戏`。Project 02 案例页以 Master 2026-12-17 提供的完整中英文项目说明为准（独立项目，交付物 aimo2.ini，英文在前、中文在后），不再以 `案例.txt` 的旧版 Project 02 记录为准；`案例.txt` 原文件未改。导航、首页卡片与 About 页入口的项目 02 标签均指向原文件 `projects/mental-omega-audit.html`，改动时保持一致。
- **改样式**：所有页面共用 `assets/css/style.css`。顶部 `:root` 集中定义颜色（`--bg`、`--surface`、`--ink`、`--muted`、`--line`、`--accent`、`--accent-soft`、`--note-bg`、`--note-line` 等）、字体栈与宽度变量；改后刷新浏览器（必要时 Ctrl+F5 清缓存）。
- **新增一个案例或项目**：复制最接近的页面作为模板，修改 `<title>`、`meta description`、面包屑、标题块正文与底部 Previous/Next 导航；同时补上 `index.html` 对应卡片、各页面 header 下拉菜单里的链接，以及相邻页面的前后导航。站点没有模板引擎或构建步骤，header / footer 是每页手写的重复片段，需要一起更新。
- **调整导航交互**：只涉及 `assets/js/main.js` 与 `assets/css/style.css` 中以 `.js` 或 `.nav-` / `.dropdown-` 开头的规则；修改后请回归测试：桌面点击下拉、点击外部、`Escape`、键盘 Tab 焦点、移动端 Menu/Close 平铺导航，以及禁用 JS 时全部链接仍可见可用。
