---
name: 蒋宇龙 · 个人作品集
description: 石墨 · 琥珀 —— 面向招聘方的中文个人求职作品集单页
colors:
  amber-700: "#9d5300"
  amber-600: "#b96200"
  amber-500: "#d97a06"
  amber-300: "#f2a93b"
  amber-200: "#f3d9ac"
  amber-100: "#fbecd3"
  amber-50: "#fdf8ef"
  ink: "#221f1a"
  ink-on-dark: "#ece7df"
  canvas-light: "#fbf8f3"
  canvas-dark: "#15120f"
  surface-light: "#ffffff"
  surface-dark-raised: "#201d18"
  surface-dark-card: "#29251f"
  line-dark: "#363029"
  footer-graphite: "#100e0b"
typography:
  display:
    fontFamily: "Smiley Sans, Noto Sans SC, PingFang SC, Microsoft YaHei, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3125rem + 0.9375vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  signature:
    fontFamily: "Liu Jian Mao Cao, Smiley Sans, Noto Sans SC, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.875rem + 3.125vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  numeric:
    fontFamily: "Fraunces, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 1.3125rem + 0.9375vw, 1.875rem)"
    fontWeight: 500
  body:
    fontFamily: "Noto Sans SC, Inter, PingFang SC, Microsoft YaHei, system-ui, sans-serif"
    fontSize: "clamp(0.9375rem, 0.875rem + 0.3125vw, 1rem)"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Noto Sans SC, Inter, PingFang SC, system-ui, sans-serif"
    fontSize: "clamp(0.6875rem, 0.6563rem + 0.1563vw, 0.75rem)"
    fontWeight: 600
    letterSpacing: "0.1em"
  mono:
    fontFamily: "Victor Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "clamp(0.6875rem, 0.6563rem + 0.1563vw, 0.75rem)"
    fontWeight: 400
rounded:
  chip: "9999px"
  control: "0.5rem"
  panel: "0.75rem"
  card: "1rem"
  hero-card: "1rem"
  well: "1.5rem"
spacing:
  section-tight: "3.5rem"
  section-base: "5.5rem"
  section-loose: "7rem"
  block: "3rem"
  card-pad-mobile: "1.25rem"
  card-pad-desktop: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.amber-700}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0.625rem 1.25rem"
  button-primary-hover:
    backgroundColor: "#804400"
  button-ghost:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.amber-700}"
    rounded: "{rounded.control}"
    padding: "0.625rem 1.25rem"
  pill-filter:
    backgroundColor: "rgb(255 255 255 / 0.16)"
    textColor: "#804400"
    boxShadow: "0 0 0 1px rgb(217 122 6 / 0.75), inset 0 0 22px -14px rgb(217 122 6 / 0.3), 0 0 30px -4px rgb(217 122 6 / 0.3)"
    note: "选中态 = 悬停态固定住（见 Chips 的 State）"
    rounded: "{rounded.chip}"
    padding: "0.375rem 1rem"
  pill-filter-idle:
    backgroundColor: "rgb(255 255 255 / 0.5)"
    textColor: "{colors.slate-500}"
    border: "1px solid rgb(15 23 42 / 0.12)"
    rounded: "{rounded.chip}"
    padding: "0.375rem 1rem"
    backgroundColor: "#eef0f1"
    textColor: "#4a6165"
    rounded: "{rounded.chip}"
    padding: "0.125rem 0.5rem"
  card-panel:
    backgroundColor: "{colors.surface-light}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
    size: "full-width column"
  card-tinted:
    backgroundColor: "rgba(255,255,255,0.74)"
    rounded: "{rounded.hero-card}"
    padding: "1.75rem"
  input-search:
    backgroundColor: "{colors.surface-light}"
    textColor: "#3b5155"
    rounded: "{rounded.panel}"
    padding: "0.625rem 2.5rem"
    height: "2.75rem"
  nav-rail-node:
    backgroundColor: "{colors.surface-light}"
    rounded: "{rounded.chip}"
    size: "0.625rem"
---

# Design System: 蒋宇龙 · 个人作品集

## 1. Overview

**Creative North Star: "石墨档案"（The Graphite Dossier）**

这是一份**档案**，不是一张海报。视觉系统的全部工作是把密集的技术履历组织成可信、可核对的条目：编号、发丝分隔线、对齐的元数据、克制的色彩。琥珀色承担全部意义载荷（可交互、可点击、当前项），其余一律退到**低彩度暖石墨**中性族里去。页面允许自己安静，因为它要证明的是"这个人做事有条理"，而不是"这个页面很漂亮"。

系统的密度是**受控的高密度**。中文正文 15–16px、行高 1.625，段落长度压在 40 字以内；卡片内部边距 20–28px，段与段之间用 56 / 88 / 112px 三档不等距留白分段，而不是每段一个固定值。留白用来划断，不用来表演。任何一段空白如果不能帮助读者理解层级，就是浪费。

明确拒绝的东西，与 PRODUCT.md 的反参考逐条对应：紫色渐变加星芒图标的 hero、"浮动仪表盘叠在渐变上"、三列等大特性卡、统一 bento 盒阵、滚动劫持、回弹缓动、自定义光标、把 `backdrop-filter` 当默认皮肤。这些模式已经被公开的 AI 设计特征数据证实是最高频的"AI 味"信号，本系统一律禁止。

**Key Characteristics:**
- 单色系承载意义：琥珀是唯一的强调色，且只用在"可交互 / 当前 / 关键数字"三处
- 中性色**低彩度、统一取暖**（HSL 饱和度 ≤4%、色相 25–45°）；强调色只由琥珀承担
- 三级卡片，按"是否需要透视"划分，而不是按重要性划分
- 深色模式用**背景色阶**表达层级，不用阴影
- 发丝线优先于盒子：能用 1px 线分开的，不加容器
- 动效只做状态反馈与一次性入场，不做编排；无回弹

## 2. Colors

一套**暖调石墨**体系：底色近乎中性、彩度极低但**色相统一取暖**（赭黄系），唯一带色相的高彩强调是琥珀。浅色模式 50→700 逐步变深，深色模式反向逐步变浅。

### Primary
- **琥珀深** (`amber-700` `#9d5300`): 唯一的主色。主按钮底、选中胶囊底、正文级强调文字、当前导航节点。承载正文级文字，白字 5.72:1、画布 5.40:1。
- **琥珀中** (`amber-600` `#b96200`): 只用于**非文字**场景：图标描边。禁止承载 24px 以下文字（画布 4.12:1）。
- **琥珀亮** (`amber-500` `#d97a06`): 光斑、粒子、进度条渐变暗端。纯装饰层，**禁止承载任何文字**（画布 3.03:1）。
- **琥珀浅** (`amber-100` `#fbecd3`) / **琥珀极浅** (`amber-50` `#fdf8ef`): 卡片内的浅底块、关键词标签底、头像 ring。
- **琥珀淡** (`amber-200` `#f3d9ac`) / **琥珀闪** (`amber-300` `#f2a93b`): 深色模式下的强调替身。深琥珀在深底上会失声，这两档接管"H1 副题、关键数字、当前导航项"（深底 13.62:1 / 9.34:1）。

### Neutral
- **墨** (`ink` `#221f1a`): 浅色模式的标题色。**暖墨黑**（画布 15.50:1）。绝不用纯黑。
  ⚠️ 2026-09 第十二轮修正：原值 `#1a1c1e` 是**冷灰**（B>R），而它是全站 h1/h2/h3 与顶栏站点名的颜色，
  暖调转向时被漏掉 —— 它一冷，整站文字都跟着偏冷。
- **暗场墨** (`ink-on-dark` `#ece7df`): 深色模式的正文与标题（深底 15.16:1，卡片底 12.38:1）。刻意压到 15:1 而不是纯白，避免近黑底上的高亮晕影。
  ⚠️ 2026-09 第十二轮修正：原值 `#e6e8e9` 同为**冷灰**，已改暖。
- **画布** (`canvas-light` `#fbf8f3`) / **深色画布** (`canvas-dark` `#15120f`): 页面基色，两者同一族、只反向。
- **深色三级层级** (`surface-dark-raised` `#201d18` → `surface-dark-card` `#29251f` → `line-dark` `#363029`): 深色模式靠**背景色阶**表达浮起，发丝线只做边界不做深度。
- **中性中间档**（实际取值，组件里以 `slate-*` 引用）：浅色方向 `slate-200 #e2dbd0`（卡边）/ `slate-300 #9e8c72`（控件描边，3.07:1）/ `slate-400 #7c6f5c`（日期、单位等小字，4.63:1）/ `slate-500 #6b5f4e`（次级正文，5.88:1）/ `slate-600 #3d3830`（正文，10.97:1）；深色模式这四档**反向重定值**，保证 `text-slate-400` 这类写法在两套主题下都 ≥4.5:1，不必逐个加 `dark:` 变体。
- **暖墨发丝边** (`panel-edge` / `chip-edge` = `rgb(41 26 12 / …)`): 全部玻璃件的边框色。**必须与中性族同暖** —— 冷暖差会在"暖底 + 冷边"处显出一圈发青的轮廓，这是暖调转向最容易漏掉的一层。

### Named Rules
**The One Meaning Rule.** 琥珀代表"可用 / 当前 / 关键"。装饰、边框、背景一律不得使用主色。一屏之内主色覆盖面积不超过 10%。

**The Low-Chroma Warm-Neutral Rule.**
石墨族的中性色**彩度必须极低（HSL 饱和度 ≤ 4%）、色相统一取暖（hue 约 25–45°，赭黄系）**。禁止 `#000` 与 `#fff`，也禁止把中性色染成冷调或青调。
- **为什么**：低彩度让底色保持安静、把意义留给琥珀；色相取暖则与暖纸、暖墨、琥珀同属一套温润的“档案”语气，避免冷灰让页面显得偏寒、偏硬。早期“完全去色”的冷中性做法不再沿用；暖调转向的落地清单见 `MAINTAINING.md` 第 3 条。
- **边界**：只允许**暖侧**的低彩度。若某个灰看起来"发蓝"或"发青"，它就不在系统里；"发暖"但彩度 ≤4% 是合规的。
- **审计方法**：把任意一个灰放进 HSL，饱和度应 ≤4%；`hue` 应落在 25–45° 区间（或该灰为纯黑纯白附近的极低彩度点）。
- **配套约束**：改中性族时**必须同步**改 `--panel-edge` / `--chip-edge` / `canvas-light` / `canvas-dark` / `useTheme` 的 `CANVAS` / `index.html` 的 `theme-bg-inline` —— 这几处任何一处漏改都会留下"冷边/冷底"。

**The Contrast Floor Rule.** 任何承载正文的色值与它的实际背景组合必须 ≥ 4.5:1；装饰性图形边界 ≥ 3:1。`amber-600` 与 `amber-500` 永远不承载小字。**改中性族后必须重跑 `scripts/` 下的对比度复核**（浅色 5 档 + 深色 5 档 + 两档描边 + 每档琥珀）。

## 3. Typography

**Display Font:** Smiley Sans 得意黑（自托管子集，OFL）；回退 Noto Sans SC
**Body Font:** Noto Sans SC（自托管子集，**400/500/700 三档**；900 档已删除 —— 全站无引用，一个中文字重子集约 146KB）；回退 Inter、PingFang SC、Microsoft YaHei
**Signature Font:** Liu Jian Mao Cao 柳建毛草（OFL，仅 Hero 名字）
**Numeric Font:** Fraunces（latin 子集，统计数字）
**Label/Mono Font:** Victor Mono（latin + italic，行号、代码彩蛋、键名）

**Character:** 五层分工，一层一个职务，互不兼职。得意黑是斜切墨体，笔画带刀口，适合中文大标题的"工程感"；柳建毛草是品牌签名，只在首屏出现一次；Fraunces 给阿拉伯数字一个衬线的重量感，让"800 条/日"这种数字从周围的中文里跳出来；Victor Mono 提供"这是代码/这是编号"的语义信号。正文一律 Noto Sans SC，不做花样。

### Hierarchy
- **Signature** (400, `clamp(2.5rem, 1.875rem + 3.125vw, 4.25rem)`, 1.08): 仅 Hero 名字。草书是本人的品牌资产，不承担信息传递职责（页面其它位置有同名文本）。
- **Display** (400, `clamp(1.5rem, …, 1.875rem)`, 1.15): 区块标题（h2）。使用 `text-wrap: balance` 消除孤字。
- **Headline** (400, `clamp(1.1875rem, …, 1.25rem)`, 1.12): 区块内的定位短语，如"三段经历 · 从数据到应用"。
- **Title** (700, `clamp(1.0625rem, …, 1.125rem)`, 1.3): 卡片与项目名。
- **Body** (400/500, `clamp(0.9375rem, …, 1rem)`, 1.625): 正文。桌面每行 45–65 汉字，移动端 30–40 字。使用 `text-wrap: pretty`。
- **Label** (600, `clamp(0.6875rem, …, 0.75rem)`, 0.1em, 大写): 区块眉题、状态标签、元数据。
- **Mono** (400, `clamp(0.6875rem, …, 0.75rem)`): 项目行号、代码彩蛋、技术键名。

### Named Rules
**The Three-Weight Rule.** 正文字族**只用** 400 / 500 / 700 三个字重，`@font-face` 也只声明这三档（900 档已于 2026-09 删除：全站无引用，一个中文字重子集约 146KB，没有理由让每个访客下载）。禁止使用字重 100–300 或 900（中文子集不含该档，会回退到系统字体并触发合成加粗）。

**The No-Synthesis Rule.** 全站 `font-synthesis: none`。宁可回退到系统字体的真实字重，也不接受浏览器伪造的粗体。

**The Language Tag Rule.** 内嵌的英文技术名词（React、TypeScript、Electron 等）必须标 `lang="en"`，避免读屏按中文读法念。中文页根节点为 `lang="zh-CN"`。

## 4. Elevation

**混合制，但以色调分层为主。** 浅色模式下页面是一张连续画布，浮起的东西靠"更白的底 + 1px 发丝边 + 极轻的环境阴影"表达；深色模式下阴影全部失效，层级完全由**背景色阶**承担（画布 `#15120f` → 抬升面 `#201d18` → 卡片面 `#29251f`，发丝线 `#363029`）。禁止在深色模式用亮边框模拟浮起。

卡片严格分三档，划分依据是**是否需要透视**，不是重要性：

- **玻璃面板（Glass panel，`.glass-panel`）**：每个区块的**主容器**（关于我 ×2、技能、工作经历、教育背景、联系）以及教育背景的证书/奖项卡。这是 2026-09 第四轮新加的一档，替代原来的"实心面板 / 轻色板"二分。
  - 色值全部走变量（`--panel-tint-strong` / `--panel-edge` / `--panel-rim` / `--panel-shadow`），**主题只换变量、不换规则** —— 组件的 class 里因此不再需要写 `dark:border-*` / `dark:bg-*`。这正是用户提这件事的动机："深浅色仅需要调整背景和文本，框体颜色就不需要再一起跟着变了"。
  - 边缘用**暖调发丝边**（`--panel-edge`：浅色暖墨 `rgb(41 26 12 / 0.12)`；深色白 `rgb(255 255 255 / 0.1)`），两套主题只换变量，不再手工配对。
  - 折射：`backdrop-filter: url(#lg-refract-soft) saturate(1.12)`，弱档（`scale=6`）。面板面积大，位移一大就像哈哈镜。
  - **有东西可弯**：`.paper-layer` 是一层 fixed 的宣纸纤维（双频 `feTurbulence`），是当前折射背后的内容；原先的 48px 全局网格已整层删除。
- **色阶卡（Tonal card，`.glass-card` / `.glass-card-strong`）**：区块内的小卡（技能分组、能力链路等）。半透明底 + 发丝边，**不加 `backdrop-filter`**。与玻璃面板同一套变量，所以主题切换同样只换变量。
- **发丝线行（Hairline row）**：项目区。不用盒子，靠行号节奏与交错分段。
- **固定/浮层玻璃**：**常驻顶部栏**、手机底部 Tab Bar、右侧导航玻璃管、灯箱遮罩、主题下拉。它们需要 `backdrop-filter` 透视下方内容；其中顶部栏以透明 + 折射为主路径，不支持 `url()` 的 Safari/Firefox 才退回轻模糊。
  - **顶栏玻璃是"透明 + 边缘折射"而不是模板毛玻璃**（2026-09 第四轮定稿）。用户原话："它们那些玻璃本身就是透明的，底部防止重叠走的类似于水波纹的折射效果，毛玻璃的雾化效果几乎是没有的。" 做法：
    - **底色极薄**：白叠层 12%→5%（深色 34%→18%），**滚动后不再加深** —— 旧版 `.is-scrolled` 会加到 62%/42%，那正是"毛玻璃"观感的来源，已删除。
    - **模糊归零**：顶栏不再有 `backdrop-filter: blur()`，分离感交给折射。
    - **边缘折射**：上下两条带（下沿 20px 为主、上沿 14px 做倒角受光）用 `backdrop-filter: url(#lg-refract)`，即 `feTurbulence` + `feDisplacementMap`（`scale="16"`），把从玻璃下穿过的内容真实弯折。滤镜定义在 `index.html` 的 `.lg-filter-defs`。
    - **上缘 1px 内高光 + 左右侧缘亮线**保留（`inset 0 1.5px 0` 等），这是折射之外唯一解释"这是玻璃"的东西。
    - **小屏例外（2026-12）**：≤1100px 下，顶栏改用与 Safari 回退同口径的整层 `blur(16px)` 并隐藏折射带；文档横栏在该档加轻模糊（底仍 72%/62%）；<768px 的文档目录吸顶条与底部 Tab Bar 也加轻模糊。原因是窄屏的大字号正文会从顶栏/底栏下穿过，只有折射时站点名和按钮会被盖住。**≥1101px 桌面保持原方案**；详见 `MAINTAINING.md` 第 20 条。
  - ⚠️ **三个反直觉的坑，动顶栏前务必读 `src/index.css` 的 `.site-bar` 注释**：① 顶栏元素自身**不能**写 `backdrop-filter`，否则它成为 backdrop root，折射带采不到页面内容，而且**不报错**；② 折射带要挂在**固定定位的兄弟层**（`.site-bar-lens-layer`）里，放进 `.site-bar` 内部不生效（伪元素与真实元素都试过）；③ **不要用 `feImage` 载入位移贴图** —— 实测 data URI 在 `backdrop-filter` 里进不来，位移会退化成恒等，上一轮"折射不可用"的误判就是踩了这个。
  - **文档区横栏**（`.docs-subbar`）沿用顶栏的渐变底、内高光与阴影（`background-image`、`box-shadow` 与 `.site-bar` 逐项相同），但**不设折射层**：2026-10-02 按用户选择的「方案二 + 甲」，横栏折射（`.docs-subbar-lens-*`）因会扭曲右侧滚动条已整体删除，`.docs-subbar` 自身也不挂 `backdrop-filter`。
    `npm run docs:anchors` 的「横栏材质断言」同时盯住：渐变底/内高光与顶栏一致、**没有折射层**、`filter` 为 `none`、可读性底存在。
    ① 它 sticky 在滚动容器内，正文会从它下面穿过，因此多一层**可读性底**。
       ⚠️ 2026-09 第十三轮（用户定向：「不需要光晕，就和顶栏保持一致的效果就行，不需要发光」）：
          这一层是 `background-color` = 画布色 **72%**（深色 **62%**），
          而**不是** filter 光晕。上一版用的是 `filter: drop-shadow(0 1px 3px rgb(255 255 255 / .85))`，
          只写了浅色档、深色档漏了覆盖，于是整条横栏在深画布上被一圈奶白包住
          （实测同一像素开/关亮度差 1.67×，向下溢出约 12px）。现在 `filter` 恒为 `none`，
          断言同时盯三件事：渐变底/内高光与顶栏逐项一致、**`filter` 必须是 `none`**、**这层底必须存在**。
          用 `background-color` 而不是再加一层 `background-image`，是为了让「渐变底」仍能与顶栏**逐字比对**。
          横栏里的**裸文字**（「返回作品集」、未选中的分区 tab）另有一层 `text-shadow: 0 0 1px` 贴字描边，
          它们没有玻璃底可依靠，下行文字穿过时全靠它保读。
    ② 高度 48px 而不是 64px —— 顶栏是全局操作、横栏是文档区局部，高度差本身就是层级信号，**不要拉平**。
  - **顶栏控件组**（`.bar-control`）：**静置材质与 `.glass-chip` 同源**（第九轮用户定向，见下方 The Lit-Glass Rule 第 1 条）——
    底 = `--chip-tint`、边 = `--chip-edge`、内高光 = `--bar-sheen-shadow`；hover / focus-visible 时底升到
    `--bar-control-lit-bg` 并浮出琥珀亮边；另有一层很淡的 `drop-shadow` 浅色晕 —— 玻璃透明之后，
    深色截图从下面滚过时深色文字会掉对比度，**补光晕而不是把玻璃加厚**。
    四个控件共用一个类，**不要给其中任何一个单独加持久底或边框**；整组**共用**的持久底与边框是有的
    （就是上面那三组变量，定义在 `.bar-sheen` 与 `.bar-control` 上）。
    - ⚠️⚠️ **字形与图标必须画在面光之上**（2026-09 第十三轮）：
      `.bar-control > :not(.bar-sheen) { position: relative; z-index: 1 }`。
      原因：`.bar-control` 上的 `backdrop-filter` 让它成了 backdrop root，在这之上
      `position: absolute` 的 `.bar-sheen`（含 `::before` 的双层径向面光）**画到了字形之上** ——
      14px 的中文笔画被三层半透明一叠，落地灰度从 `#29251f`（对底 13:1）掉到 rgb(147,145,142)（2.99:1），
      用户读到的就是"顶栏文字偏淡"。**只改绘制顺序，不动任何材质参数**。
    - **文字色走 `--bar-text`**（第十三轮新增，不再共用 `--chip-text`）：浅色 = `--color-ink` `#221f1a`
      （与站点名、Hero 标题同一档）↔ 深色 = slate-200 `#cdc2b1`。
      ⚠️ 拆 token 的原因：`--chip-text` 还服务 `.glass-chip` 一族（技能/项目筛选胶囊、经历标签、
      文档区控件、手机 Tab Bar），而用户只报了顶栏那四个控件。

**The Boot-Screen Rule.** React 挂载前的空窗由 `index.html` 的 `#boot` **独占**（2026-09 第五轮；2026-12 升级为「线装 · 成册」）。视觉是：暖纸底上一根琥珀装订线（一个内联 SVG，三个回环结）、竖排柳建毛草姓名、竖排职位与「蒋」字方印；顶部「个人档案 · PERSONAL ARCHIVE · 2026」，底部真实百分比与阶段提示。视觉层整体 `aria-hidden`，读屏只读 `#boot-sr` 的稳定阶段文案（加载中 → 较慢/失败 → 已就绪/完成），不逐帧播报百分比。
- 三结 = 三个真实信号：`fonts` 第 1 结、`paint` 第 2 结、`app:ready` 第 3 结；装订线的 `strokeDashoffset` 直接由 `shown%` 计算，不是独立动画。浅色读数 `#804400`、提示 `#6b5f4e`；深色 `#f3d9ac` / `#b3a894`，全部为实色并过 AA，不再用半透明字。
- **100% 且真的 `app:ready` 后**才落印（`data-ready="1"`）：钤印 0.30s → 停 **260ms**（「已装订成册」）→ `is-out` 淡出 0.42s → **460ms** 后移除节点；`prefers-reduced-motion` 下不描线/不呼吸/不逐字/不缩放，coda=0、淡出 1ms。移除时清理 rAF、`app:ready` 监听、8s/20s/coda 定时器。
- 不新增图片/字体/音频/外链；姓名、职位与印字须与 `profile.name` / `profile.title` 同步（当前为蒋宇龙 / 信息技术综合岗位）。
- ⚠️ **静态 Hero 骨架已删除**，不要再加回来。它只覆盖 Hero、且不认识路由，导致「文档区直开」和「主页冷启动」看到的是同一个主站半成品。删掉它之后，"半加载"在物理上不可能出现。
- ⚠️ **只有 `app:ready`（React 挂载并渲染完）才放行**。超时（8s / 20s）**只换提示文案**（"加载较慢，请稍候…" / "加载失败，请刷新页面"），**绝不撤加载页** —— 早期版本 4s 到点无条件放行，在开发服务器上会在 React 挂载前撤走、露出骨架，那正是用户报的"开屏动画走完之后依旧是首屏半加载"。
- 进度来自三个真实信号（字体 / 首帧 / `app:ready`）各占 1/3，数字用 rAF 插值平滑爬升，**不做假进度条**。主站由 `App.tsx` 等两帧后发信号；文档区由 `Docs.tsx` 在加载态落回 `false` 后发（正文是运行时 fetch 的）。
- `.print-blocked` 的屏幕隐藏必须写在 `index.html` 的**内联样式**里：它的规则原本只在外链 CSS，外链到达前那行字会直接显形。

**The First-Screen Pre-Reveal Rule.** `Reveal` 在挂载时把**视口 2 倍高度以内**的区块直接设为可见，且**跳过过渡**（`.reveal-instant`）；更下方的仍保留滚动渐显。
- 为什么：全站 33 个区块从 `opacity: 0` 起步，后果是首屏以下永远是空的 —— 高视口、整页截图、打印、无头截图都只拍到「Hero + 一大片空白」，被读成"没加载完"。
- ⚠️ 预展开过的区块**必须退出 IntersectionObserver 的管理**（`preRevealed` ref）。只 `setVisible(true)` 不够：观察器紧接着就会对折叠线以下的元素回调 `isIntersecting: false`，把它们又按回不可见。实测症状是"5 个区块拿到 `reveal-instant`，却只有 1 个真的可见"。
- ⚠️ `@media print` 下 `.reveal` 一律可见：打印与整页快照都不会滚动，观察器永远不触发。

**The Four-Edge Rule（玻璃件）.** 每一档玻璃都必须给**上缘 + 下缘**两条内高光，外加一道底部厚度阴影（`--panel-rim` / `--panel-rim-b` / `--panel-depth`），边框色在浅色下必须是**深色发丝线**。
- 用户 2026-09 实拍反馈：「项目区每个项目之间、技能区最底部栏、工作经历最底部栏、教育背景的底边，玻璃的样式都没有显示完全」。根因是当时三档玻璃**只写了上缘** `inset 0 1px 0`，而 `--panel-edge` 在浅色下是 `rgb(255 255 255 / 0.62)` —— 白线画在浅底上等于没有，于是面板往下"逐渐消失"。
- 口径：**上缘冷白 = 受光；下缘暖暗 = 玻璃压住地面反光**；两者合起来才读得出厚度。浅色 `--panel-edge: rgb(41 26 12 / 0.12)`（与 `.glass-chip` 的 `--chip-edge: rgb(41 26 12 / 0.14)` 同源），深色 `rgb(255 255 255 / 0.1)`。
**The No-Containment Rule（玻璃件）.** 玻璃元素**或它们的祖先**都不要再加 `content-visibility: auto` / `contain: paint` / `overflow: hidden`。
- `content-visibility: auto` 隐含 `contain: layout paint style`，而 `contain: paint` 有两个致命副作用：
  1. **裁切后代到本元素的盒子**。`.reveal` 未显示时的入场位移是 `transform: translateY(14px)`，被它下移的 wrapper 越过容器底边后**被直接裁掉** —— 实测三个区块的 `scrollHeight` 比盒高正好多 14px，用户看到的就是"玻璃底部缺了一块"。**不要**靠"光源错觉"去解释它。
  2. **制造 backdrop root**。其内所有 `.glass-panel` 的 `backdrop-filter` 只能采样该子树、采不到背后的页面内容 —— **折射等于没开**，而且不报错、从截图上极难看出来。
- 2026-09 第七轮因此从 `.cv-section` 上移除了 `content-visibility: auto`（它只用在技能 / 工作经历 / 教育背景三个区块）。失去的那点渲染跳过，远小于上面两个缺陷。
- 判定方法：把一个玻璃面板的 `backdrop-filter` 临时设成 `none` 再截图，**前后必须不同** —— 相同就说明折射被祖先的 containment 掐死了。
**The One-Theme Rule（玻璃件）.** `.glass-panel` / `.glass-card` / `.glass-chip` 三档共用一套变量（`--panel-*` / `--chip-*` / `--glass-*`），**深浅色只换变量、不换规则**。组件里**禁止**再写 `dark:bg-slate-*` / `dark:border-slate-*` 这类手工配对 —— 那正是用户说的"框纯色"：浅色写一遍、深色再覆盖一遍，而 `dark:bg-slate-800` 会把 `.glass-panel` 的 `--panel-tint-strong` 整个盖掉，玻璃就没了。第五轮已把 Skills / Experience / Projects / Contact 里的这类残留全部删除。

### Corner Ornaments（卷草纹 · 忍冬印章）
左下卷草纹章与右下忍冬印章是这套系统里**唯一的具象装饰**，成对出现、**不承载信息**（`aria-hidden`）。

| 实例 | 位置 | 显示条件 | 浅色档 | 深色档 |
| --- | --- | --- | --- | --- |
| 卷草纹 | 视口左下 `fixed` | ≥1024px | 原图（暖墨）+ `opacity: .42` | `invert(1) sepia(.18) saturate(.9) brightness(1.05)` + `opacity: .38` |
| 卷草纹（手机） | 手机首屏内 `absolute` | <1024px | 同上 + `opacity: .3` | 同一支滤镜 + `opacity: .26` |
| 忍冬印章 | 视口右下 `fixed` | ≥1024px | 原图（琥珀）+ `opacity: .65` | `invert(1) sepia(1) brightness(1.9)` + `opacity: .6` |
| 忍冬印章（手机） | 手机页脚内 `absolute` | <1024px | **不跟主题**（页脚底色两档都是深色） | 同左 |

- ⚠️ **深浅两档靠"明暗方向反过来"，不是靠调不透明度**：浅色下是暖墨/琥珀的**深线压在浅底**上，
  深色下必须用 `invert` 把线稿转成**浅线压在深底**上，再靠 `sepia` 补回暖意。
  只加 `brightness` 是没用的 —— 线性 sRGB 里乘 1.5 只把 `#9c5202` 推到 `#bc6403`，仍是暗琥珀。
- ⚠️ **印章的滤镜必须挂在"整枚章"那一层**（`.seal-mark-layer`），`border-color` 与线稿一起被色彩矩阵处理，
  内外才可能真的同色。只把滤镜挂在内文上，就会出现「里面转了米白、外面还死守琥珀」——
  用户 2026-09 明确指出过这一点：「印章本身的内外统一最重要」。深色档因此**不要单独写 `border-color`**，
  整枚章的浓淡只由 `opacity` 一个数控制。
- ⚠️ **两株的滤镜参数不能互相照抄**：印章内文只有 34×42（源图 133×160 缩到 1/4），降采样磨掉一大截亮度；
  卷草纹是 320×270 显示、几乎不缩。同一支滤镜在两者上的落地差近一倍（实测 1.62:1 vs 2.76:1）。
- ⚠️ 都是 `z-index: 0` 的**背景装饰**：不许盖住可读或可点的东西（右下那枚为让开右侧导轨，
  `right` 是 `120px` 而非 0）；文档区与打印下**一律隐藏**。
- 逐档实测数据与反证记录见 `MAINTAINING.md` 第 13 条。

### Shadow Vocabulary
阴影色由**主色派生**（`rgb(157 83 0)` = brand-700），保持与强调色同族，不用中性黑。
- **ambient-hairline** (`box-shadow: 0 1px 2px rgb(157 83 0 / 0.06)`): 实心面板与轻色板的静置态。几乎不可见，只提供一丝离地感。
- **lift-on-hover** (`box-shadow: 0 4px 12px rgb(157 83 0 / 0.10)`): 卡片 hover 时的抬升。
- **floating** (`box-shadow: 0 6px 20px rgb(157 83 0 / 0.28)`): 固定元素的悬浮感。
- **overlay** (`box-shadow: 0 24px 70px rgb(0 0 0 / 0.5)`): 灯箱与下拉菜单（遮罩层，用中性黑压暗才不吃色）。

### Named Rules
**The Tonal-First Rule.** 先用背景色阶表达层级，阴影只在浅色模式补最后一档。深色模式下盒阴影的 opacity 必须 ≤ 0.10 或直接为 0。

**The Blur-Budget Rule.** 全站 `backdrop-filter` 元素不超过 **26 个**（2026-09 第六轮定稿；实测峰值 **23 个**，出现在首屏）。这条件由 `npm run docs:anchors` 里的一条断言守着，**超了会红**，不要靠肉眼。
- ⚠️ 断言数的是**真实 DOM 元素个数**，不是"元素种类"。早期版本按 className 去重，于是 8 个 `.glass-panel` 只算 1 个，口径偏松、根本守不住规则 —— 改口径后实测才从"11 类"变成"23 个"。
- 允许的范围：**固定 / 浮层元素**（顶部栏折射层、底部 Tab Bar、导航玻璃管、灯箱、主题下拉）、**每个区块的主容器与证书卡**（`.glass-panel`）、**顶栏四个控件**（`.bar-control` 的"玻璃叠玻璃"）。
- **区块内的小卡（`.glass-card`）与项目行仍然禁止加 `backdrop-filter`** —— 它们走色阶 + 泛光。静态小卡数量多、面积碎，合成开销是真的。

**The Lit-Glass Rule.** 悬停 / 键盘聚焦 / 当前项时的反馈是**整面玻璃泛光**，不是描边换色。用户原话：「不是现在这种周围一圈框个颜色的效果，而是整个玻璃泛光的效果，类似于玻璃边缘照到太阳的那种发亮」。实现是工具类 `.glass-lit`：`::after` 铺满整块、`z-index:-1` 让光在文字**下面**亮。
- ⚠️ **光必须四周均匀，且聚在边缘而不是铺满整面**（2026-09 第六轮定稿，这里改错过两次）：
  - 第一版把暖光径向渐变锚在 `at 50% 118%`（面板下沿之外）→ 光从底下"升起来"，整块玻璃读成**底部打了一束聚光灯**，还把下沿洗白，看起来像"玻璃缺了个底"。
  - 第二版改成 `at 50% 50%` 铺满 → 四周是均匀了，但**整面被染成暖黄** —— 那不是"散光"，是"染色"。
  - 现在：`radial-gradient(115% 115% at 50% 50%, transparent 52%, var(--glass-glow-warm) 100%)`，**中间 52% 透空、光只聚在四边**；外发光 `0 0 30px -4px`（**不带垂直偏移**）；再加一条 `inset 0 0 22px -14px` 的内缘暖光与之呼应。
  - 顶部冷白保留**略强**（`at 50% -20%`，用户确认）：玻璃确实先被上方环境光照到，但幅度压小，不形成"上亮下暗"。
- **静置一律不发光**，例外只有两处（2026-09 第九轮修订，原口径是"唯一例外是顶栏右侧那几个图标"）：
  1. **顶栏右侧四个控件**（`.bar-control`）—— 用户明确："主站仅改顶栏右侧图标，其他只改悬停"。
     - **静置材质与未选中的筛选胶囊完全同源**（第九轮用户定向："把顶栏的右侧按钮对齐到现在技能区和项目区的静态"）：
       底 = `--chip-tint`、边 = `--chip-edge`、内高光 = `--bar-sheen-shadow`（与 `.glass-chip` 逐字相同）。
       实测改前两者只差两项（底 0.04 vs 0.5、无边框 vs 1px 发丝边），内高光本来就一致。
     - 静置还带一层**内发光**（用户："和悬停一样，光效显示在按钮内部四周"）：与悬停**同一套**双层径向渐变，
       悬停由 `:hover` 点亮、静置常驻（暖光锚点 `125%` → `135%`、强度 `100%` → `72%`）；
       另有一圈很淡的环境光 `--bar-rest-shadow`（浅色 `0 0 14px -6px` / 深色 `0 0 16px -8px`）。
     - ⚠️ **绘制顺序是这个组件最容易踩的坑**（第九轮返工两次、第十三轮又踩了一次）：
       元素自己的 `background-color` 画在定位伪元素**之下**，所以"底"和"光"必须在**同一个盒子**里
       （现在是元素内第一个 `<span class="bar-sheen">`，底是它的 `background-color`、光是它的 `::before`）。
       把光写成元素的 `::before { z-index: -1 }`（第一版），实拍就是"光散在按钮外侧、底部更重"。
       ⚠️⚠️ 但**"定位子元素画在内容之下"这条一般规律在本元素上不成立**：
       `.bar-control` 的 `backdrop-filter` 让它成了 backdrop root，`.bar-sheen` 于是**画到了字形之上**，
       把 14px 的中文笔画洗淡了一半（落地 rgb(147,145,142)，对底 2.99:1）。
       修法是 `.bar-control > :not(.bar-sheen) { position: relative; z-index: 1 }`，
       **只改绘制顺序、不动材质**；`:not(.bar-sheen)` 不能省（sheen 的 `inset: 0` 依赖原参照系）。
     - ⚠️ 静置材质既然与胶囊同源，**内高光就不要再写到 `.bar-control` 上**：
       两边都写会叠成"双内高光"，按钮边缘发白一圈（第九轮清理过）。
     - **深色档只换 `--bar-rest-shadow`**（那圈环境光），其余三项与浅色走同一组变量。
  2. **筛选胶囊的选中态** —— 见下面 Chips 的 State 一条。口径是**悬停效果固定住**：同一套光、同一组底与文字色，只是常驻。
- 组件里**不要**再写 `hover:border-brand-300` / `hover:border-brand-400` 这类描边变色（已全部删除）；`hover:text-*` 这类文字变色保留。
- 触发条件统一为 `:hover` / `:focus-visible` / `[aria-current="true"]` / `[aria-pressed="true"]` / `[aria-selected="true"]`，深浅色共用一套规则、只换 token。**不抬升**（用户：「不需要大范围的向上跳的逻辑，悬停住有效果就行」）。
- 覆盖面：关于我的 6 张卡片、区块玻璃面板、教育背景四张证书卡、技能区分类按钮与高频标签、项目区筛选按钮与项目行、顶栏四个控件；联系区只照亮外层大面板，内部四颗入口按钮不单独挂 `.glass-lit`。
- ⚠️ 加发光时注意**权重**：`.glass-lit:hover` 与 `.glass-lit[aria-pressed="true"]` 都是 (0,2,0)，
  裸类名 (0,1,0) 的 `box-shadow` 会被它们盖掉；而悬停与选中又要给出**同一个**结果，
  所以固定态统一用 `.glass-lit.glass-lit-on`（(0,2,0)）并把 `:focus-visible` / `[aria-*]` 一起列进选择器，
  避免"选中项一悬停就变样"（第九轮踩过）。⚠️ 第十四轮把 `:hover` 从这一组拆了出去（见下一条），
  拆的时候两处的 `box-shadow` 必须保持一字不差。

**The Hover-Capability Rule（触屏交互层，2026-09 第十四轮定稿）.** 自定义 CSS 里**每一条 `:hover` 都必须包在 `@media (hover: hover) and (pointer: fine)` 里**。
- **为什么**：Tailwind v4 生成的 `hover:` 工具类本来就带这个门，而本站自定义的那几条（`.glass-lit:hover`、`.bar-control:hover`、`.glass-btn:hover`、文档区链接与配图）没有。于是触屏上只有这几处会"粘住"：点一下亮起，**滚动不脱开**，只被后续点击解除。实测（iPhone 模拟 + 真实触摸事件）：点按前 `matches(':hover') = false`，点按后 `true`，再滚开 420px **仍然亮着**。
- W3C Media Queries 4 的原文也说清了这件事：*"authors should be careful not to assume that the `:hover` pseudo class will never match on a device where `hover:none` is true"*。所以判据是**能力**（能不能悬停），不是**猜测**（`hover: none` 并不保证 `:hover` 不匹配）。
- ⚠️ **包门时不能连 `:focus-visible` 与 `[aria-*]` 一起包**：前者是键盘可达性的底线，后者是"当前项"语义，两者在任何设备上都必须成立。做法是把 `:hover` 单独拎出来进门，其余留在原位。

**The Touch Interaction Rule（触屏拿到的不是 `:hover`，是另外三级）.** 没有悬停能力的设备上，反馈由三样构成，**任何时刻只有一个**带 `.glass-lit-scrolled`：
| 级别 | 类 / 状态 | 材质 | 谁加的 |
| --- | --- | --- | --- |
| 当前项 | `.glass-lit-on`（配 `[aria-pressed]` / `[aria-selected]` / `[aria-current]`） | 面光 + 1px 琥珀亮边 + 内缘暖光 | 组件（scroll spy / 筛选状态） |
| **视线所在** | `.glass-lit-scrolled` | 面光 + 弥散内缘光，**不加亮边、不换文字色** | `hooks/useInViewLight.ts` |
| **手指按下** | `.glass-lit-press` | **只出面光**（0.75） | 同上的 `useTouchPress` |
- **滚动照亮**：与视口**中线最近**的那一个 `.glass-lit` 亮起，锚点在视口高度的 **42%** 处。
  - 为什么按"中线最近"而不是"进入视口"：一屏常有 3~4 张卡，后者会同时点亮好几块，读起来是"整页在闪"而不是"视线所在"。
  - 为什么锚点是 0.42 而不是 0.5：手机上底部压着 Tab Bar（约 90px），几何中线落在它后面，按 0.5 算会稳定地"亮下面那张"。
  - 实现：IntersectionObserver 只维护“当前在视口内”的候选集；几何重算由 `scroll`（passive + rAF 合并）触发，另有 `resize` / `visualViewport` 重扫；MutationObserver 只给运行期插入的新节点补 `observe`。
  - 候选集是**活的**（`.glass-lit` 会随筛选重建、文档区正文是运行时 fetch 的）：进出视口由观察器增删，新插入的节点由 MutationObserver 补 `observe`（它不参与几何计算）。
- ⚠️ **以下元素不参与照亮**（用户定向）：带 **`data-scroll-lit="off"`** 的筛选胶囊（项目区方向、技能区岗位模板与高频标签）、文档区目录（左栏分区、左栏页树、顶部分区 tab）以及手机底部 Tab Bar；联系区只亮外层大卡片，内部四颗按钮不挂 `.glass-lit`。钩子用 `.glass-lit:not([data-scroll-lit="off"])` 选候选。
  - 胶囊的理由：照亮材质（琥珀描边 + 淡琥珀底 + 琥珀字）与 `glass-chip-on` 的**选中态几乎一样**，实拍确认会被读成"这个筛选项被选中了"；
  - 文档区目录的理由：它们躺在**自己的滚动容器**里，而照亮按视口中线判定，在那个坐标系里等于"永远亮最上面那一项"；且当前页本来就常驻点亮。
  - 底部 Tab Bar 固定在视口下沿、永远在视口内，不排除就会在页尾抢走唯一的高亮；联系区小按钮不挂 `.glass-lit` 是为了避免整块面板与内部四颗按钮同时亮。
  - ⚠️ 收这类观感问题时**不要改照亮材质**（那会破坏"选中 = 把悬停固定住"），该让路的是"哪些元素参与照亮"。
  - ⚠️ 新增带 `.glass-lit` 的组件时先问：**它有"当前项"语义吗？它躺在自己的滚动容器里吗？** 占一条就加 `data-scroll-lit="off"`。
- ⚠️ **桌面完全不启用**：钩子里与 CSS 里各有一道 `(hover: hover)` 门。桌面鼠标本来就会悬停，再叠一层滚动照亮会出现"卡片追着鼠标亮"的干扰。
- ⚠️ 三级**不能混用材质**：给"视线所在"加亮边、或给"手指按下"整套点亮，都会被读成"选中了"（第八轮"整块淡黄铺满"就是被否掉的那类做法）。

## 5. Components

克制与精确：按钮方而实，芯片圆而轻，卡片平而有序。所有交互元素的半径都不超过 16px，全部使用统一的缓出曲线。

### Buttons
- **Shape:** 轻微圆角（`rounded-lg` 8px）。胶囊形只用于筛选与标签，不用于动作按钮。
- **Primary:** 琥珀深底 + 白字（`bg-amber-700 text-white`），内边距 10px × 20px，字重 600。
- **Hover / Focus:** hover 加深到 `brand-800 #804400`（仅颜色过渡，150ms）**且只包在 `@media (hover: hover) and (pointer: fine)` 里**；键盘焦点用 2px `brand-400/60` 外环，永不隐藏。
- **Ghost / Secondary:** 白底 + 琥珀文字 + 琥珀浅边；hover 时底色转 `amber-50` 并把边框提到 `amber-400`。

### Chips
- **Style:** 胶囊形（`rounded-full`）。技术栈与关键词标签使用 `.glass-chip` / brand 语义 token（暖调半透明底、发丝边、`--chip-text`），不再写死固定冷色值；筛选、分类与联系按钮的选中/悬停见下方 State。
- **Action chip（`.glass-btn`）：** 动作型玻璃件（目前唯一使用者：文档区篇尾的「下一节」）。
  与 `.glass-chip` 共用边、字色与光效，只把**静置底**浓一档（`--glass-btn-bg`：浅色 0.72 白 / 深色 0.10 白）；
  hover 时升到 `--bar-control-lit-bg` + `--bar-control-lit-fg`，于是三档关系是「未选中 → hover → 常驻选中」。
  ⚠️ 与 `.glass-chip-on` 的分工不能混：那个是"当前项"的常驻点亮态，这个是"可点的动作"。
  ⚠️ 第九轮起**文档区不再有琥珀实底按钮**（顶部分区 tab、左栏当前页、篇尾「下一节」全部玻璃化），
  与主站口径一致：琥珀只出现在文字与光上，不做实底块。
- **State:**（2026-09 第九轮重定）筛选芯片**未选中** = `.glass-chip`（半透明底 + 发丝边 + `--chip-text`）。
  ⚠️ 2026-09 第十二轮：`--chip-text` 两档对齐「强调态文字」槽位 —— 浅色 slate-800 `#29251f` / 深色 slate-200 `#cdc2b1`。跨主题统一的是**槽位**而非色值（同值会让深色档掉到 1.23:1）。
  ⚠️ 2026-09 第十三轮：**顶栏那四个控件不再取这个 token**，改用 `--bar-text`（见 Elevation 一节的顶栏控件组）。
  `--chip-text` 现在只服务 `.glass-chip` 一族：技能/项目筛选胶囊、经历标签、文档区控件、手机 Tab Bar ——
  改它只影响这几处，与顶栏无关。
  **选中 = `glass-lit glass-lit-on glass-chip-on`** —— 口径是「**把悬停效果固定住**」（用户原话：「悬停和选中效果可以保持一致，等于就是选中是把悬停效果固定住」）：
  - **光**：`.glass-lit` 的面光（`::after` 双层径向渐变）按 `[aria-pressed]` / `[aria-selected]` 常驻点亮，
    亮边 / 内缘光 / 外发光由 `.glass-lit-on` 给出，**与 `.glass-lit:hover` 一字不差**。
  - **底与文字**：`.glass-chip-on` 取 `--bar-control-lit-bg` / `--bar-control-lit-fg`（浅色 `rgb(255 255 255 / 0.16)` + `brand-800 #804400`；深色 `rgb(255 255 255 / 0.13)` + `brand-200 #f3d9ac`）——
    与 `.bar-control:hover` **共用同一组变量**，所以"顶栏悬停"和"筛选选中"在物理上不可能漂移。
  - ⚠️ 两条禁区（都踩过）：① 不要给选中态另配一套琥珀底色或另一条外发光 —— 第八轮那样做过，实拍是"整块淡黄铺满"，
    与玻璃感对不上；② 不要只写 `.glass-lit[aria-pressed="true"] { box-shadow: … }` ——
    它与 `.glass-lit:hover` 同权重 (0,2,0)，选中项一悬停就会变样。固定态一律走 `.glass-lit.glass-lit-on` 并连带声明 `:hover`。
  - ⚠️ **不要再退回 `amber-700` 实底白字**（第八轮之前的写法）：实底会把胶囊读成"一块实心圆角块"。
  - 覆盖：项目区岗位方向筛选（`aria-pressed`）、技能区岗位模板切换（`aria-selected`）与高频标签（`aria-pressed`）。
  - ⚠️ 这三个胶囊都躺在**滚动容器**里（技能区 tablist 是 `overflow-x-auto`）：面光与外发光会画出盒外，
    滚动容器会把它们裁掉 —— 容器必须给光留余量（`py-1.5` + `scroll-py-1.5`），见 `MAINTAINING.md` 的同类记录。

### Cards / Containers
- **Corner Style:** 项目与技能卡 16px；文献类窄卡 12px；联系方式外框 24px。
- **Background:** 见 Elevation 的三档。
- **Shadow Strategy:** 静置 `ambient-hairline`，hover `lift-on-hover` 并配 `-translate-y-0.5`（2px）。
- **Border:** 1px 发丝线。浅色 `#e2dbd0`，深色 `#363029`。**禁止把边框加粗成色条来强调。**
- **Internal Padding:** 移动端 20–24px，桌面 24–28px。

### Education Block（横条 + 证书 2×2）
学校信息与四张证书/奖项卡的排布。三端**同一套写法**，不做分端适配。

- **学校卡是一条跨满整行的横条**（`sm:col-span-2 lg:col-span-3`，与容器的 `sm:grid-cols-2 lg:grid-cols-3` 对齐），高度由内容决定、不拉伸。
- **证书/奖项 2×2 排在横条下面**，四张等宽。
- ⚠️ **不要把学校卡做成"左一列竖卡"**（2026-09 第十三/十四轮的形态）：那一列只有 3 列中的 1 列（1024 宽下实测 280px），而内容只有 66~86px 高，行高却被右侧证书的 2×2 撑到 214.5px，实测留白上 33 / 下 116、空白占卡片 **69%**。改成横条后同样内容只占 116px 高，上下留白各 25px。
- ⚠️ **横条内容必须左对齐，不要 `justify-center`**：横条状态下它会把图标+文字整体推到卡片中央（预演时实拍过"学校名居中、右侧三分之二全空"）。图标用 `items-start` 对齐到**校名那一行**，不是整块文字的垂直中心。
- ⚠️ **证书列宽不得低于 268px**：实测 268px 时证书名一行（卡高 99.3px），240px 折两行（118.5px），132px 折三行（186.8px）。所以**不要**为"更紧凑"把它改成 4 列并排（1440 宽下每列只剩 240px，名称必折两行）。各档实测列宽：1440 → 496px｜1024 → 432px｜768 → 304px｜390 → 358px（单列）。
- **图标与标题并排**：图标盒 28px + 图标 16px，三端一致。历史坑：竖排时 48px 图标独占一行、再夹 20px 的 flex gap，390 宽下卡片高 180px、光图标那段吃掉 68px（用户：「图标独占一行，这很不美观」）；PC 端曾用 `max-sm:` 只修了手机，桌面端同一个毛病留到第十四轮才收掉。
- 当前使用者：教育背景（`Education.tsx`）。新增同类区块时按这套值走，不要另起一套。

### Inputs / Fields
- **Style:** 白底（深色为抬升面），1px 发丝边，12px 圆角，左侧内嵌放大镜图标，右侧条件性清空按钮。
- **Focus:** 边框转 `amber-400` + 2px `amber-400/30` 光晕。不使用 `outline: none` 而不给替代。
- **Disabled / Empty:** 无结果时给出虚线边框的空状态块，内含一句说明与一个"清空搜索"文字按钮。

### Navigation
- **桌面（≥768px）:** 右侧贯穿式玻璃管（宽 8px，两端各留 56px 给返回顶部与主题切换）。章节节点按各段在页面中的**实际篇幅比例**分布在管上，管内的琥珀液柱表示阅读进度。节点 hover 与选中都放大 110%（`scale`，200ms 缓出）。浅色模式液柱为静态渐变条 + 隐约上浮的淡粒子；深色模式粒子更亮、更密。
- **移动端（<768px）:** 顶部胶囊导航只放品牌与主题切换；底部固定 Tab Bar 承担五个主区块导航。教育并入经历，不单独占 Tab。
- **状态:** 当前项用琥珀 + `ring` 表达；禁用 `aria-current` 之外的花哨动效。

### Signature Component: 项目行（Project Row）
项目区的核心组件。每行由五部分组成：**等宽行号**（`01`–`07`，琥珀，仅桌面显示）、**截图**（220px，左右交错，点击进灯箱）、**标题行**（项目名 + GitHub 图标 + 方向标签 + 时间）、**概要**（两行以内）、**折叠要点与技术栈**。

⚠️ **2026-09 第五轮：从"发丝线行"改成了玻璃卡片行**（`.glass-card .glass-lit`），因为用户反馈"项目区尤其少，基本什么都没有"——发丝线行在悬停时只有一层平涂变色，没有任何玻璃反馈。现在每行是一块圆角玻璃卡，悬停时整面泛光（见下面的 The Lit-Glass Rule）。
这是用户明确选择的实验："可以先走 2，我看看效果，如果不好看，再走 1"。**选项 1（退回发丝线行 + 玻璃边缘高光）仍然有效**，回退方式：把 `<article>` 的 `glass-card glass-lit ... rounded-2xl p-5` 换回 `border-b border-slate-200/70 py-6 hover:bg-slate-50/70`，并把悬停反馈改成上下发丝线点亮。
每行的 `id={'project-' + project.id}` 是**跨区深链的落点**（论文页头的「配套项目」→ `#project-book-recommendation`），不要删。

### Scrollbars（全站滚动条）

**统一口径（2026-09 定稿）**：全站**同一套暖色 + 同一套形状**，只有宽度不同 ——
主站（根滚动条）**10px**，文档区栏内（`.docs-scroll`）**6px**。

| 项 | 值 | 说明 |
| --- | --- | --- |
| 宽度令牌 | `--scrollbar-w: 10px` | **单一来源**：自定义滚动条宽度与折射层右内缩量都用它 |
| 滑块色 | 浅色 `rgb(158 140 114 / .45)` / 深色 `rgb(179 168 148 / .4)` | 暖色系（`--scrollbar-thumb`）。⚠️ 原来是**冷蓝灰** `rgb(148 163 184)` / `rgb(100 116 139)` |
| hover | `… / .7`（浅色）· `… / .68`（深色） | `--scrollbar-thumb-hover` |
| 轨道 | `transparent` | 需要滚时看得见，不需要时几乎不可见 |
| 两端方向按钮 | **必须显式 `display: none`** | 只在 `::-webkit-scrollbar` 里设 width 时，Chromium 仍会画出那对原生箭头（深色档是**冷蓝灰**小方块，抓图确认过）。Firefox 走 `scrollbar-width: thin` 本来就没有 |

⚠️⚠️ **顶栏折射层的右边界必须让开滚动条**：`position: fixed` 的 `right: 0` 算的是**布局视口右缘**
（= 滚动条左缘），而 `100vw` 包含滚动条槽（实测 1440 视口：`innerWidth` = 1440、
`html.clientWidth` = 1430、滚动条 10px）。所以折射层写成
`right: calc(100vw - 100% - var(--scrollbar-w))` —— 实测 `lensInsetPx = vwMinusClient = 10`，
与滚动条左缘**正好齐平**。⚠️ **顶栏本体不用跟着缩**（它是块级元素，宽度天然止于滚动条左缘；
加 `margin-right` 反而多留一条缝）。

## 6. Do's and Don'ts

### Do:
- **Do** 让琥珀只出现在"可交互 / 当前 / 关键数字"三处，一屏覆盖不超过 10%。
- **Do** 用背景色阶（`#15120f` → `#201d18` → `#29251f`）表达深色模式层级，阴影 opacity ≤ 0.10。
- **Do** 用三档不等距留白（56 / 88 / 112px）分段，让空白读起来是"段距"。
- **Do** 用 1px 发丝线分开内容，能用线解决的就不加容器。
- **Do** 把正文色值压到 ≥ 4.5:1 对比度；`amber-600` 与 `amber-500` 只用于非文字元素。
- **Do** 让动效落在 150–400ms、指数缓出、只动 `transform` / `opacity` / `color`；滚动入场一次性触发，总时长约 320ms。
- **Do** 用 `clamp()` 做流体字号，min/max 一律用 `rem` 以尊重浏览器缩放与 200% 文字放大。
- **Do** 默认只读、白名单放行：仅 `[data-copyable]` 的文档正文与联系邮箱可选中/复制，邮箱同时保留「点击复制」；只拦图片长按/拖拽保存与右键。
- **Do** 为每一个动画提供 `prefers-reduced-motion: reduce` 路径，降级为交叉淡入而非删除功能。

### Don't:
- **Don't** 使用紫色渐变、星芒图标、"浮动仪表盘叠在渐变上"的 hero，以及三列等大特性卡。这些是公开数据集里最高频的"AI 生成感"信号。
- **Don't** 把 `backdrop-filter` 当默认皮肤；只允许 The Blur-Budget Rule 列出的固定/浮层元素、区块主容器与证书卡、顶栏控件，全站总数不超过 26 个。
- **Don't** 把中性色染成冷调、青调或高彩度色；石墨族必须保持低彩度的暖中性，琥珀只作为强调出现。
- **Don't** 使用回弹 / 弹性缓动（如 `cubic-bezier(0.34,1.56,0.64,1)`）。缓出曲线只有指数族。
- **Don't** 劫持或改写滚动速度。
- **Don't** 使用自定义光标、十字光标跟随、磁性按钮。
- **Don't** 给每一个元素加入场动画；一次滚动只应触发 2–3 处有意义的动效。
- **Don't** 用 `border-left` 或 `border-right` 大于 1px 的彩色色条做强调。改用整边框、底色块或前置序号。
- **Don't** 用 `background-clip: text` 做渐变文字。强调靠字重与字号。
- **Don't** 在深色模式用亮边框模拟浮起，或用 `slate` 系蓝灰当深色面板。
- **Don't** 输出可打印版式。打印一律拦截，并引导到带水印的 PDF 简历。
- **Don't** 暴露手机号、住址、身份证等敏感字段；邮箱仅在联系区以"点击复制"形式提供。
