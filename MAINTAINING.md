# 联动维护点

本站有几处「同一个事实写在两个地方」的设计。它们本身是必要的（为了首屏性能、无闪烁、静态部署），
但**改动时必须成对修改**，否则会出现难以定位的症状。这份文档把**现状**与**踩过的坑**集中列出来，
方便接手的人少走弯路。

多数条目的读法：**联动点 → 涉及文件 → 漂移后的症状 → 怎么改 → 怎么验证**；
少数条目（布局、交互这类几何/材质问题）改成了正文小标题，重点是**为什么这么定**和**怎么验证**。

> 面向维护者，不随站点发布。`docs/` 只装文档区要交付的内容源（论文、UE 笔记）。

---

## 1. 首屏内联字体 ↔ 字体子集

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/fonts/*.woff2` | 子集化产物（唯一来源） |
| `scripts/subset-fonts.mjs` | 生成子集 |
| `scripts/inline-firstscreen-fonts.mjs` | 把柳建毛草 + 得意黑 base64 内联进 `index.html` |
| `index.html` → `<style id="font-face-inline">` | 内联产物（勿手改） |
| `vite.config.ts` → `FONT_FILES` | 构建后注入的 `<link rel="preload">` 列表 |

**漂移后的症状**
新增文案的用字不在子集内 → 回退到系统字体，粗细/字形与全站不一致。
或：`index.html` 内联的是旧字体，`src/fonts` 是新的，两者静默不同步。

**历史故障**
内联块原本是**人工粘贴**的、且内联的是子集化之前的旧文件，**没有任何生成器**。
文案变更后重跑子集化，`src/fonts` 更新而 `index.html` 不会。

**怎么改**
改完任何文案后：

```bash
npm run fonts:subset    # = subset-fonts.mjs + inline-firstscreen-fonts.mjs，两步必须成对
```

若新增了**首屏**展示层用字（H1、区块标题），还要看 `vite.config.ts` 的 `FONT_FILES`
是否需要把该字重加入预加载列表。

---

## 2. 主题初始化 ↔ 主题切换组件

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `index.html` → `<head>` 内联脚本 | 首屏前套用主题，避免闪白/闪黑 |
| `src/hooks/useTheme.tsx` | 主题状态**唯一来源**（Context）+ 同步 `theme-color` + 落盘 |
| `src/components/ThemeToggle.tsx` | 三态下拉（自动 / 浅色 / 深色） |
| `src/components/TopBar.tsx` | 常驻顶栏里的那个实例（**全端、两种视图都有**） |
| `src/components/MobileTabBar.tsx` | 手机端底部 Tab Bar 里的实例 |
| `index.html` → `meta[name="theme-color"]` | 移动端状态栏配色（**只放一个**，由 JS 全权覆写） |

**漂移后的症状**
- 内联脚本与组件判定逻辑不一致 → 首屏闪一下再跳到正确主题
- `localStorage` 的键名或取值集合不一致 → 主题"记不住"
- 画布底色改了但 `theme-color` 没改 → 移动端地址栏与页面脱色
- 主题控件只挂在某个视图上 → **该视图没有主题入口**（实际故障：文档区
  `#/docs` 里三个浮层都不渲染，用户完全改不了主题）

**当前约定**
主题控件由 `TopBar` 提供，而 `TopBar` 是**全端常驻**的（不区分视图与断点），
所以任何新视图都会自动获得主题入口。`MobileTabBar` 里那个实例是历史遗留的第二个入口，
保留但不再是必需项 —— 若将来要精简，删它不会造成功能缺失。

**怎么改**
三处的画布色值必须一致：`src/index.css` 的 `body` 背景、`index.html` 的 `theme-bg-inline`、
`useTheme.tsx` 的 `CANVAS`。键名固定为 `localStorage.theme`，取值集合固定为 `auto | light | dark`。

---

## 3. 色板 ↔ 组件里硬编码的颜色

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/index.css` → `@theme` | 色板唯一来源 |
| 各组件里的 `rgb(...)` / `#hex` 内联 | 装饰性渐变、光晕、SVG 描边 |

**漂移后的症状**
改了色板，但某些渐变/光晕仍是旧色，页面出现两种色系。

**当前已知的硬编码位置**（改色板时逐个检查；下表已按当前色板校对）

| 位置 | 当前值 |
| --- | --- |
| `About.tsx` 多定位卡背景 | `radial-gradient(... rgb(217 122 6 / 0.14) ... rgb(247 189 110 / 0.16))`（= brand-500 / brand-400） |
| `SideDotsNav.tsx` 管体与节点 | `rgba(157,83,0,…)` 系列、`bg-brand-300`、`rgba(242,169,59,…)` |
| `index.css` 的 `.site-bar.is-scrolled` | `0 1px 12px rgb(157 83 0 / 0.06)`（= brand-700） |
| `index.css` 的 `.bar-control:focus-visible` | `0 0 0 2px rgb(242 169 59 / 0.6)`（= brand-300） |
| `index.css` 卡片阴影 | `rgb(157 83 0 / 0.06)` |
| `index.css` 的 `--bar-control-lit-bg` / `--bar-control-lit-fg`（顶栏悬停 + 胶囊选中**共用**） | `rgb(255 255 255 / 0.16)` / `#804400`；深色档 `rgb(255 255 255 / 0.13)` / `#f3d9ac`（= brand-200） |
| `index.css` 的 `--bar-rest-shadow`（顶栏控件静置环境光） | 浅色 `0 0 14px -6px rgb(217 122 6 / 0.18)`；深色 `0 0 16px -8px var(--glass-glow-warm)` |
| `Hero.tsx` 头像 ring | 走 `ring-brand-100`，已是 token ✓ |

> 改主色时**这张表就是检查清单**。踩过的坑：改色板时漏掉了几处（如 `About.tsx` 的光斑），
> 结果页面上同时存在新旧两种色系的装饰层 —— 肉眼很难定位，所以新增硬编码就补进这张表。

**⚠️ 暖调转向：中性色也必须走 token**

整族中性色由**冷石墨**改为**暖石墨**（chroma ≤4%、色相 25–45°），
过程中抓到一批"漏改"——它们的共同特征是**硬编码或独立定义，绕过了色板**。
下次再动中性色，按这份清单逐条核（这些地方都曾漏过，列在这里是为了记住"哪里容易漏"）：

| 漏改点 | 原冷值 | 现暖值 | 为什么容易漏 |
| --- | --- | --- | --- |
| `--color-ink`（全站 h1/h2/h3、顶栏站点名） | `#1a1c1e` | `#221f1a` | 它是"墨色"，看起来像有意的黑，不像灰 |
| `--color-ink-light`（深色正文/标题） | `#e6e8e9` | `#ece7df` | 同上 |
| `.bar-control` 的文字色 | `#333a3d` / `#dde0e2` | 改走 `--bar-text` | 注释写着"不走 token"，后人不敢动 |
| `--chip-text` 深色档 | `rgb(203 213 225)`（slate-200 冷蓝） | `#cdc2b1`（slate-200 暖米） | 只在深色档出现，浅色档检查时看不到 |
| `.docs-subbar` 底 | `rgb(250 251 251 / …)`（冷白） | `rgb(251 248 243 / …)` | 文档区专属，首页检查时看不到 |
| `--panel-tint` 深色档 | `rgb(27 30 32)` | `rgb(41 37 31)` | 同理，只在深色档暴露 |
| 顶栏/横栏里十余处 `rgb(18 20 21)` | 冷石墨 | `rgb(21 18 15)` | 散落在多条规则里，不是 token |
| `index.html` 的 SVG 滤镜与内联样式 | `rgba(120,140,143,…)` 等 | `rgba(132,116,96,…)` 等 | **不在 .css 里**，全文件搜色值时最易漏 |

> 自查口径：任何"近灰"的颜色，**R 必须 ≥ B**（暖侧）。`B > R` 就是冷灰，一律视为漏改。
> 这句话可以直接当 grep 规则用。

**顶栏按钮的文字色**

按钮文字**不再硬编码**：改取 **`--bar-text`**（不再是 `--chip-text`）。
两档都对齐到「**正文 / 标题**」这一个语义槽位：
浅色 = `--color-ink` `#221f1a`（与站点名、Hero 标题同一档）↔ 深色 = slate-200 `#cdc2b1`。

⚠️⚠️ **这里真正的问题不在色值，在绘制顺序**（这一条比色值重要得多）：
用户报「浅色模式下文字还是偏淡」时，`.bar-control` 的文字色已经是 `#29251f`，
但**落地像素只有 rgb(147,145,142)**（对按钮底 2.99:1）。变量隔离实测：

| 隔离项（都强制 `color:#000`） | 最暗像素 |
| --- | --- |
| 只改黑字 | rgb(127,127,127) |
| 黑字 + 关 `backdrop-filter` | rgb(127,127,127)（不变） |
| 黑字 + 关 `filter: drop-shadow` | rgb(127,127,127)（不变） |
| 黑字 + 关掉 `.bar-sheen` 的底与 `::before` 面光 | **rgb(0,0,0)** |
| 黑字 + 把字形提到面光之上 | **rgb(0,0,0)** |

说白了：**`.bar-control` 上的 `backdrop-filter` 让控件成了 backdrop root，绝对定位的
`.bar-sheen`（以及它 `::before` 的双层径向面光）于是画到了字形之上**，把 14px 的中文笔画
洗淡了一半。深色档"反而正常"是同一个机制的反面（那里白面光只有 6%）。
修法是 `.bar-control > :not(.bar-sheen) { position: relative; z-index: 1 }` ——
**只改绘制顺序、不动任何材质参数**；`:not(.bar-sheen)` 不能省（sheen 的 `inset: 0` 依赖原参照系）。

⚠️⚠️ **跨主题对齐的是"槽位"，不是十六进制值。** 踩过的坑：
先让两档同取 slate-800 `#29251f`，深色档实测只剩 **1.23:1，几乎看不见**
（深底 `#1a1714` 上压深墨 = 隐形）。深色档的"加深"在观感上等于**提亮**，方向与浅色档相反 ——
这条对任何中性色都成立，不止按钮。

⚠️ 校验手段：`node scripts/check-controls.mjs`（两档 × PC/手机，实测控件与正文对比度，低于阈值报错）。
⚠️ 两个 token 的影响面**不同**，改之前先分清：
`--bar-text` **只服务顶栏四个控件**；`--chip-text` 服务 `.glass-chip` 一族
（技能/项目筛选胶囊、经历标签、文档区控件、手机 Tab Bar）。两者之所以要拆开，
就是因为用户只报了顶栏、没提胶囊 —— 改 `--chip-text` 会把这五处一起带走。
建议做法：把这类装饰色收敛为 `index.css` 里的 `--glow-*` 变量，组件引用变量而非字面量。

---

## 4. 响应式断点：JS 与 CSS 各写一份

**涉及文件**

| 文件 | 断点 |
| --- | --- |
| `src/hooks/useIsMobile.ts` | `(max-width: 639px)` |
| `src/components/Experience.tsx` | `sm:hidden`（640px 起隐藏） |
| `src/components/Hero.tsx` | `sm:hidden` / `hidden sm:block` |
| Tailwind 默认 | `sm = 640px`、`md = 768px`、`lg = 1024px` |
| `src/index.css` 的 `section-*` / `hero-inner` | `@media (min-width: 640px)` |
| `src/index.css` 的 `.rail-gutter` | `@media (min-width: 768px)`（与右侧导轨出现的 `md` 对齐） |
| `src/index.css` 的 `--breakpoint-xl3: 74.25rem` | 自定义断点 1188px，供 `xl3:` 前缀使用（当前仅剩卡片内边距在用） |
| `src/components/SideDotsNav.tsx` 的 `RAIL_QUERY = '(min-width: 768px)'` | 与 `.rail-gutter`、Tailwind `md` 同一个 768px：桌面导轨的出现/隐藏开关，还控制**是否挂载导轨子树** |
| `src/components/Docs.tsx` 的 `md:` 前缀 | 768px 起显示左侧文档树；768 以下改为**顶栏下方吸顶的目录入口 + 浮层抽屉** |
| `src/data/navigation.ts` 的 `isChapter` | 决定一个条目是否参与**章节编号**与移动端 Tab Bar。文档区（`docs`）必须为 `false` —— 漏掉它，`CHAPTERS.length` 会变成 7，全站编号都会显示成 `0x / 07` |

**⚠️ 右侧导轨是「条件挂载」而不是「CSS 隐藏」**
`SideDotsNav` 外层 nav 常驻并带 `hidden md:flex`；内部 `Rail` 只在 `RAIL_QUERY` 命中时挂载
（`useRailVisible`，基于 `useSyncExternalStore`，避免首帧按手机渲染再切桌面）。
改这个断点时**必须同时改 `RAIL_QUERY` 和 className**，否则会出现「CSS 说显示、JS 说没挂载」
或反过来的空白导轨。历史上它是 CSS 隐藏、组件照跑：手机上白背一个 scroll 监听（每帧读
`scrollHeight` 强制布局）+ 两个 ResizeObserver + 一个 MutationObserver，见 README 的性能预算。

**链路卡列数：恒定两列 + 容器上限 1024px（已废除三列方案）**
About 的四张「能力链路卡」每张内部有两组「数字 + 后缀」，可读宽度低于约 320px 时
数字与后缀会被挤成两行、正文每行掉到 16 字以内。历史实测（已计入 md 起的导轨留白与容器 padding）：

| 视口 | 三列时每张宽 | 结论 |
| --- | --- | --- |
| 1024 | 280px | 太小 |
| 1188 | 323px | 刚好够（三卡时代取值） |

三卡时代曾用 `xl3`（1188px）切三列。**加到四张卡后该方案废除**：
四张卡在 3 列网格里必然排成 3+1，第四张独自占一整行；平板与 1024–1188px 视口
更早就已经是 2+1 的孤卡（这正是当初被反馈的问题）。
现方案：`<640` 单列 → `≥640` **恒定两列（2×2）**，容器 `sm:max-w-5xl`（1024px）居中。
每张约 480px，数字与后缀同行、正文每行 30 字以上。

**改动卡片内边距、容器上限或 `.rail-gutter` 后，这三个数字（320 / 480 / 1024）需要一起重新验算。**

**漂移后的症状**
640px 附近出现「JS 认为是手机、CSS 认为是桌面」的错配：折叠按钮与布局状态对不上。

**当前状态**
`useIsMobile` 用 `max-width: 639px`，与 Tailwind 的 `sm:hidden`（`min-width: 640px` 才隐藏）
**恰好互补，无缝隙**。改动任一处时保持这个互补关系。

**建议**
能不靠 JS 判断的就不靠：优先用 `hidden sm:block` 这类纯 CSS 方案。
`Experience` 的「移动端默认折叠要点」因为需要交互状态才用了 JS，属合理例外。

---

## 5. 锚点停靠位 ↔ 滚动侦测线 ↔ 导航点击行为

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/data/scrollTargets.ts` | 偏移量**单一来源**（手机 112px / ≥640px 104px，= TopBar 64 + 间隙） |
| `src/index.css` 的 `.anchor-offset` | 用上面的值生成 `scroll-margin-top`（**普通类 + 显式 @media**，见下方「不要用 @utility」） |
| `src/components/TopBar.tsx` | 常驻顶栏，`h-16`（64px）—— **偏移量的几何来源**，改高度必须同步改上面两处 |
| `src/index.css` 的 `--site-bar-h` / `--rail-top` | 同一高度的变量化来源（导轨起点也用它） |
| 各 `section` 的 `className` | 统一写 `anchor-offset`，不再各写 `scroll-mt-*` |
| `src/hooks/useScrollSpy.ts` | 读取同一组值作为判定线（+2px 容差） |
| `src/hooks/useAnchorScroll.ts` | 导航点击的滚动实现（见下方「为什么不用原生锚点」） |
| `src/data/navigation.ts` | 首屏 `#top` 也登记为节点（`isChapter: false`）；带 `href` 的条目是跨视图跳转 |
| `src/components/SideDotsNav.tsx` | 节点位置 = 「滚到停靠位时的滚动进度」，与液柱同一度量；**只展示页内章节**（带 `href` 的跨视图条目被 `RAIL_SECTIONS` 过滤掉） |
| `src/components/Docs.tsx` | 文档区锚点由 `--docs-anchor-offset` 与桌面 `scroll-padding-top` 统一管理（见第 12 条）；不复用主站的 `scrollTargets` 常量 |

**⚠️ 改版的口径变化**
以前只有手机端有吸顶浮层（80px），桌面/平板"无浮层"所以取 88px；
现在 `TopBar` **全端常驻 64px**，三端都按「64 + 间隙」算（手机 112 / 桌面 104）。

**⚠️ 不要用 `@utility` + 嵌套 `@media` 实现**
实测 Tailwind v4 的 `@utility` 会**丢掉嵌套的 `@media`**，只生成基础声明：

```css
@utility anchor-offset { scroll-margin-top: 104px; @media (width >= 40rem) { scroll-margin-top: 88px } }
/* 构建产物只有：.anchor-offset{scroll-margin-top:104px}  ← 88px 那条从未生成 */
```

后果是**桌面端一直在用手机端的 104px**，且因为 `useAnchorScroll` 的「停稳后纠正」机制会把落点补正，
这个错误被掩盖了很久没被发现。同类问题也发生在 `rail-gutter` 上。
现在两者都写成**普通类 + 显式 `@media`**（放在 `@import "tailwindcss"` 之后即可，优先级够）。
自检方法：`npm run build` 后 grep 构建产物，确认两条 media 查询都在。

**漂移后的症状**
点击导航跳转后右侧高亮停在上一段；或段标题被吸顶导航压住／紧贴浮层下沿。

**历史故障（两轮）**
1. 停靠位 64px（`scroll-mt-16`）而判定线 128px → 跳转后高亮停在上一段，要再滚一下才切。
2. 两者统一 80px，但手机端吸顶导航正好占 `0..80px` → 标题紧贴浮层下沿、零间隙。
   实测手机端浮层高度 = `mt-3` 12px + `h-14` 56px + header 自身高度。

**为什么不用原生 `href="#id"` 的默认行为**
实测（生产构建、多视口、页面静定后）：**首次原生 hash 跳转会少滚一段**，
落点偏差 30–130px；第二次才正确。改用 `scrollIntoView({behavior:'smooth'})` 手动滚同样如此。
但 `behavior:'instant'` 每次都对 —— 属于浏览器在布局收敛期的行为，不是偏移量算错。
因此 `useAnchorScroll` 采用「平滑滚动 + 停稳后校验 + 偏差则 instant 纠正」，
并用 `history.replaceState` 写 URL，避免原生锚点滚动与自己的滚动打架。
深链直接打开（URL 带 `#id`）由 `useDeepLinkCorrection` 做同样的静默纠正。

**首屏也参与侦测**
`#top` 现在排在 `SECTIONS` 第一位但 `isChapter: false`：
它在右侧导轨上有节点（合并了原先独立的「返回顶部」↑，位置由比例算出）、会被高亮，
但不计入 `01/06` 编号、也不进移动端底部 Tab Bar。
`SECTIONS`（含首屏）用于滚动侦测与导轨；`CHAPTERS`（不含首屏）用于编号与 Tab Bar。

**还有一个「页面滚不动」的坑**
`#contact` 是最后一段，下面只有页脚。实测桌面端页面最大滚动量比所需少 45px、平板端少 258px，
导致它**滚不到停靠位**。这不是偏移量的问题，因此 `Contact.tsx` 末尾加了一段不承载内容的
收尾呼吸区（`h-[clamp(6rem,22vh,16rem)] sm:h-[clamp(8rem,30vh,20rem)]`）。
改动 Contact 内容长度或页脚高度后需重测 `#contact` 落点。

**怎么改**
⚠️ **没有"只改一处"的办法**：这两个值在**三个地方**各有一份，必须同时改，否则就是"改一半"：

1. `src/data/scrollTargets.ts` 的 `MOBILE_ANCHOR_OFFSET_PX` / `DESKTOP_ANCHOR_OFFSET_PX`（**JS 判定线**）
2. `src/index.css` 的 `.anchor-offset` 两条 `scroll-margin-top`（**硬编码字面量**，不是变量）
3. `src/index.css` 的 `--site-bar-h: 4rem`（`calc(100svh - 4rem)` 也由它派生）

另外**不要**再在组件里写 `scroll-mt-*`（6 个 section 统一用 `anchor-offset` 类）。

> 别指望把"类名"抽成常量就能一处生效：曾有个 `ANCHOR_OFFSET_CLASS` 常量，
> 注释声称"由 `@utility` 按上面两个值生成，保证不会各改一半" —— **那个保证不存在**
> （`@utility` 方案不可用），常量本身还零 import，已删除。
> 要根治得写个脚本在构建期比对这三处的值。

**怎么验证**

```bash
npm run build && npx vite preview --port 5280
# 逐视口"真实点击"每个导航项，检查 段顶 y == 期望偏移 且高亮对应
```

判定标准：Δ 必须为 0（手机 112px、≥640px 104px）；回到顶部后 `scrollY == 0` 且首屏节点高亮。
注意 `#top` 的段顶在手机端并不等于 0 —— 常驻顶栏占 `0..64px` 布局空间，
所以要验证的是 `scrollY == 0`，不是 `#top` 的 `getBoundingClientRect.top`。

---

## 6. 内容只读白名单

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/hooks/useReadOnlyGuard.ts` | 默认拒绝 + `data-copyable` 白名单；拦截 copy / selectstart / contextmenu / dragstart |
| `src/index.css` | `body { user-select: none }` + `[data-copyable] { user-select: text }` |
| `src/components/Contact.tsx` | 两个邮箱元素标注 `data-copyable` |
| `src/components/Docs.tsx` | **整个 UE 文档区正文容器**标注 `data-copyable`（笔记是给人读的，必须能选中复制） |

**漂移后的症状**
要么全站可被一键全选带走（保护过弱），要么连邮箱都复制不了（阻断核心任务）。
两种极端历史上都出现过。

**怎么改**
要放行新的可复制字段，**给那个元素加 `data-copyable`**，不要放开全局。

**怎么验证**
`body` 的 `user-select` 应为 `none`、邮箱 span 应为 `text`；
在正文上派发 `copy` 事件应被 `preventDefault`，在邮箱上应放行。
剪贴板实测必须用**可信点击**（CDP `Input.dispatchMouseEvent`）：
`element.click` 不是可信手势，`navigator.clipboard.writeText` 会抛 `NotAllowedError`，
不要把它误判成功能坏了。

---

## 7. 数据库 ↔ JSON 数据源

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `database/portfolio.db` | 内容源（README 声明） |
| `src/data/*.json` | 构建数据 |
| `scripts/seed-db.mjs` | JSON → DB |
| `scripts/export-db.mjs` | DB → JSON（`npm run build` 自动执行） |

**漂移后的症状**
直接改了 `src/data/*.json` 但没跑 `db:seed` → 下次 `build` 时 `db:export` 用数据库覆盖你的修改。

**怎么改**
两条路选一条，不要混：

- 改 JSON → `npm run db:seed`
- 改 DB → `npm run db:export`

`npm run build` 含 `db:export`，所以**数据库始终是最终赢家**。

---

## 8. 预览页注入 ↔ 预览产物

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `scripts/polish-previews.mjs` | 注入演示提示条 + iframe 防护（幂等） |
| `public/preview/<id>/index.html` | 注入目标 |

**漂移后的症状**
重新构建复制预览产物进 `public/preview/` 后，注入内容被覆盖，演示提示与 iframe 防护消失。

**注意：横幅位置有两套策略，按页面类型分**

| 模式 | 适用 | 做法 |
| --- | --- | --- |
| `FLOW_MODE` | 普通文档流、**可滚动**的页面（book-recommendation） | 横幅占流插入，内容自然下移 |
| `RESERVE_MODE` | **固定视口**、不可滚动的页面（milu-studio / milu-assistant-web / xiao-lou-ai / sylab-ai） | 横幅仍 `absolute` 浮层，但宿主容器按 CSS 变量 `--demo-note-space` 让出等高的 `padding-top` |

为什么固定视口不能也用占流：那类页面 `文档高 == 视口高`，横幅占流会把应用内容挤出可视区。
而只浮层不让位又会遮挡应用自己的工具栏 —— 实测 milu-studio 1440×900 横条 66–131、
应用线程壳 54–900，顶部 65px 被盖住。所以改为「浮层 + 宿主预留空间」。
预留量的测量要**先把变量归零再量**，否则会把上一次的 padding 算进去逐次累加。

**⚠️ 模式开关必须是布尔值，不能是字符串**
`flowMode` 曾经写成 `'true'/'false'` 字符串，而 `'false'` 是**真值**，
导致 `flowMode ? A : B` 判断整个反向（本文件历史上踩过一次）。

**iframe 防护包含两个元素**
CSP meta + frame-busting script。清理时必须**分别擦除**，
只擦 script 会让 meta 在每次重跑时累积（实测就出现两份 CSP）。

**怎么改**
预览产物更新后重跑：

```bash
npm run previews:polish
```

改完自检：`vite preview` 起服务后访问 `/preview/milu-studio/`，
确认宿主的 `padding-top` 等于横幅高 + 12，且横幅不再压住应用工具栏。

---

## 9. 简历 PDF ↔ 归档原件

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `public/downloads/resume.pdf` | 水印产物（站点下载的文件） |
| `scripts/watermark_resume.py` | 生成器（**输入由 `--in` 传入**） |

**漂移后的症状**
直接编辑 `public/downloads/resume.pdf` → 下次重跑水印脚本会被归档原件覆盖。

**怎么改**
换简历时：把新版原件放进 `materials/resumes/`，再运行

```bash
npm run resume:watermark                      # 默认读 materials/resumes/蒋宇龙简历.pdf
npm run resume:watermark -- --in <原件路径.pdf>   # 换了文件名时才需要显式传
```

⚠️ **原件在 `materials/resumes/`**（该目录整目录不进 git，见第 12 节的「源素材」段）。
脚本会自检文本层可提取性与页数，并打印结果。文本层是 ATS 解析依赖，**必须保留**。

**怎么验证**
`npm run resume:watermark` 末尾会打印五项自检，其中两项是硬的：
- **文本层**：能提取足够字符（否则 ATS 解析不了）
- **可见性**：把原件与水印版逐像素比对，差异过小就报警 —— 这条是用来拦"水印压根没画上"的
  （历史上真出过：覆盖层蒙版恒为 0，自检的"页数 / 文本"两项却都通过）

⚠️ 水印层**必须是矢量文字或带 `/SMask` 的图**。用 Pillow 存带 alpha 的图会走
**JPEG 2000（`/JPXDecode`）**，Chrome 的 PDF 引擎**直接忽略**那一层（水印等于没画），
文件还会明显变大；转 RGB 绕开 JPX 更糟 —— 蒙版丢失、整页不透明、**正文全被盖住**。

---

## 10. 联系方式混淆表

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/data/profile.json` | 联系方式原始字段（唯一内容源） |
| `src/data/contact.ts` | 字符码表（对外暴露的混淆形态） |
| `scripts/encode-contact.mjs` | 生成器 |

**漂移后的症状**
改了 `profile.json` 的邮箱但没重跑 → 页面上仍显示旧邮箱。

**怎么改**

```bash
npm run contact:encode
```

---

## 11. 首屏预展开 / 滚动渐显 ↔ 整页可见性与玻璃裁切

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `src/components/Reveal.tsx` | 挂载预展开两屏 + IntersectionObserver 滚动渐显 |
| `src/index.css` 的 `.reveal` / `.reveal-instant` / `@media print` | 渐显过渡、预展开免过渡、打印强制可见 |
| `src/index.css` 的 `.cv-section` | 空占位类；`content-visibility: auto` 已移除，**不要再加回来** |

**当前行为**：`Reveal` 挂载时量 `getBoundingClientRect().top < innerHeight * 2`：在首屏两屏内的区块直接设为可见、加 `.reveal-instant` 跳过过渡并记 `preRevealed`；之后**退出 IntersectionObserver**，不能再被观察器按回不可见。更下方区块仍由观察器随滚动显示（threshold `0.06`、底部 `rootMargin: 64px`；离开视口会隐藏、回来再显示）；`@media print` 下 `.reveal` 全部可见。

**约束**

1. **预展开两屏 + `preRevealed` 提前返回缺一不可**。只 `setVisible(true)` 的话，观察器随即会把折叠线以下的元素回调为不可见（用户实测“5 个区块拿到 `reveal-instant`，却只有 1 个真的可见”）。
2. **`content-visibility: auto` 不得加回**：它隐含 `contain: layout paint style`，会裁掉 `.reveal` 的 14px 入场位移（玻璃底缺一块），还会制造 backdrop root，使 `.glass-panel` 的折射失效；类名 `.cv-section` 只是空规则占位。详见 `DESIGN.md` 的 No-Containment Rule。
3. 预展开不改变布局；恢复 containment 会让整页高度、导轨比例与锚点测量漂移，属于同一类回归。

**怎么验证**：390 与 1440 各看一次整页：首屏两屏直接可见，继续滚动后后续区块渐显，不应出现「Hero + 大片空白」；再确认 `content-visibility` 计算值不是 `auto`、玻璃面板底边未被裁。

**⚠️ 滚动容器会裁掉玻璃的泛光**

`overflow: auto / hidden / clip` 的盒子会把**视觉溢出**一起剪掉（滚不到的地方就是剪掉），而 `.glass-lit` / `.glass-lit-on` / `.bar-sheen` 的面光与外发光正是画在盒子外面的。已踩的两次：

| 位置 | 症状 | 处理 |
| --- | --- | --- |
| 项目行的玻璃卡 | 悬停时**底部**被切掉一块，看起来像"玻璃缺了个底" | 祖先不要加 `content-visibility: auto`（它隐含 `contain: paint`），见 `DESIGN.md` 的 No-Containment Rule |
| 技能区的岗位模板 tablist（`overflow-x-auto`） | 先切**顶部**；补了上下余量后**左侧**又被切 | 滚动容器四条边都留余量：`px-2` + `py-1.5` + `scroll-py-1.5`（用户选了"不补偿"，代价是胶囊行比搜索框多缩进 8px） |

口径：**凡是滚动容器里放会发光的元素，四条边都要留出光的余量**（上下至少 6px、左右至少 8px；横向靠 `scroll-padding` 让滚动落点也不贴边）。
- ⚠️ 不要用负外边距（`-mx-2` / `-my-1.5`）去抵消这份内边距：负外边距会缩小可滚动区域，两端的元素会重新粘住裁切边。
- ⚠️ 不要改成 `overflow-x: visible`：移动端的横向滑动会直接失效。
- 想把"有没有被切"变成断言，就在 `scripts/check-anchors.mjs` 里量该元素与它所在滚动容器的 `getBoundingClientRect` 之差（左 / 上小于 0 就是被切）。

---

## 12. 文档区：章级合页 → 站点页面

文档区默认 **H2 章 = 一页**，H3/H4/H5 留在页内正文；仅当整章超过 **10 屏**（构建器手机口径）时才按 H3 顺序分组拆页。论文继续走 4 屏 `pack`。旧 UE 页 URL 通过构建期 `aliases` 规范化到“新页 + 标题锚点”。数据仍分两层：`source`（源，如 `ue5-window-base`）与 `page`（页，如「一、菜单栏」），路由用页：`#/docs/<分区>/<页 id>?s=<标题 id>`。

**涉及文件**

| 文件 | 角色 |
| --- | --- |
| `C:\Users\10045\Desktop\ue5-notes\` | UE 笔记原文（Typora 维护，**不在本仓库**） |
| `D:\work\毕业答辩\…docx` | 毕业论文原稿（Word，**不在本仓库**） |
| `docs/theory/source/md/*.md` | UE 理论笔记快照（进 git；构建时按 H2 章级合页） |
| `docs/theory/source/pdf/*.pdf` | 四篇已定稿笔记的**原件**（进 git；由 `scripts/compress_attachments.py` 生成） |
| `docs/combat/source/md/*.md` | UE 实战笔记快照（进 git；FPS 仍是 `pending` 占位） |
| `docs/thesis/source/thesis.html` | 论文的仓库内源（pandoc 产物，**提交**，CI 不依赖 `D:\work`） |
| `scripts/prepare-thesis.mjs` | Word → `thesis.html` 的转换器（只在论文改版时手动跑） |
| `materials/thesis/images/` | 论文插图**原图**归档（站点不引用） |
| `scripts/optimize_images.py` | PNG/JPG → WebP（长边 1600 / 论文 1400、质量 82，幂等） |
| `scripts/build-docs.mjs` | **核心**：`splitByChapter`（UE 章级合页 + 长章例外）/ `pack`（论文 4 屏）/ 生成 `aliases` / 页面 HTML / 页内 TOC / `src/data/docs.json` |
| `scripts/check-docs.mjs` | 产物自检：源↔产物对账（H1–H6）、每页可见首标题、大纲悬空、配图、互链、alias、预算、PDF |
| `scripts/check-anchors.mjs` | 真浏览器断言：页内目录锚点（含 1440）、alias/深链、页尾导航、跨文档互链、侧栏裁切、折叠、横栏材质、导航冒烟（Chrome + CDP，零依赖） |
| `public/docs/pages/<分区>/*.html`、`src/data/docs.json` | 页面/清单产物（**不进 git**） |
| `public/docs/covers/`、`public/docs/ue5/images/`、`public/docs/thesis/images/` | 封面与配图（**进 git**，资产不是产物） |
| `public/docs/<分区>/source/pdf/*.pdf` | 原件 PDF 的构建期副本（**构建产物**；源在 `docs/`） |
| `src/data/docs.ts` | 地址规则唯一来源（`parseDocsHash` / `docsHref`） |
| `src/components/Docs.tsx` | 文档区视图：alias 解析、页内 TOC、左栏/抽屉、页尾导航、固定外壳 |
| `src/index.css` | 文档区标题（`.doc-h1`–`.doc-h6`）、横栏材质、桌面 `scroll-padding-top`、滚动条 |

**⚠️ 产物与资产必须分目录**：页面写在 `public/docs/pages/`，配图在 `public/docs/<分区>/images/`。构建开头会 `rmSync(public/docs/pages)` 整目录重建 —— 页面与图片混放时曾把 41 张论文配图一起删掉（自检报 38 处配图缺失）。

**⚠️ 源素材在 `materials/`，整目录不进 git**

它是**未加工的原料**：简历 / 证书 / 头像 / 项目截图的原件、字体源 TTF、论文插图原图。只服务一次性治理脚本（`optimize_images.py` / `watermark_resume.py` / `subset-fonts.mjs` 等）；站点真正引用的是加工后的产物 —— WebP 在 `public/`、字体子集在 `src/fonts/`，那些正常进 git。

- ⚠️ 两条**否定规则**必须留着：`!materials/icons/`、`!materials/site/` —— 那两样是**源**不是原料（图标源图形、README 展示图）。
- ⚠️ 别把 `materials/` 当"垃圾目录"删掉：删了就再也生成不出对应的 WebP / 水印 / 字体子集。
- 换机器要先从备份恢复 `materials/`；站点本身不依赖它（构建只读 `docs/<区>/source/` 与 `public/docs/**`）。

**⚠️ 笔记配图的"原图"不在本项目内** —— `optimize_images.py` 的输入在这些地方：

| 原图 | 位置 |
| --- | --- |
| UE 笔记配图原图 | `C:\Users\10045\Desktop\ue5-notes\images\`（按分类目录） |
| 论文配图原图 | `D:\work\毕业答辩\`（或 `materials/thesis/images/`） |
| 项目截图 / 证书 / 头像 / 简历原件 | `D:\code\<各项目>` 与本项目 `materials/` |
| **站点实际引用的派生图** | `public/docs/**`、`public/images/`（proj-* / cert-* / brand-* / avatar-*）—— **在 git 里** |

- ⚠️ `docs/thesis/source/thesis.html` 是**源**不是产物；`.gitignore` 里专门留了 `!docs/thesis/source/thesis.html`。
- 源里 markdown 的标题是 `#`/`##`…；构建器现在按 **H1–H6** 解析与装饰（见下「H5」）。

**更新一篇 UE 笔记（顺序不能乱）**

```bash
# 1) 把新原文覆盖到快照目录（原文仍在桌面目录里编辑）
# ⚠️ 源按类型分目录：md 在 docs/theory/source/md/、原件 PDF 在 docs/theory/source/pdf/
copy "C:\Users\10045\Desktop\ue5-notes\theory\<name>.md" docs\theory\source\md\<name>.md
# 2) 转图片（幂等，只处理新增/变更的；中文路径必须用 --only-from-md 传，别用 --only）
python scripts/optimize_images.py "C:\Users\10045\Desktop\ue5-notes\images" public/docs/ue5/images --only-from-md docs/theory/source/md/<name>.md
# 3) 新汉字要进字体子集，否则回退系统字体；fonts:subset 会先跑 docs:build
npm run fonts:subset
# 4) 构建与验证（predev / prebuild 会自动跑 docs:build）
npm run build
npm run docs:check
npm run docs:anchors
```

> 路径规范化：桌面原文用 `..\images\…`，快照里统一成 `images\…`（只改这一处，正文一个字都不动）。三种互链写法混用 —— `./x.md`、`.\theory\x.md`、`./x`（省 `.md`）—— 转换器统一按 basename 对源 id。
> 若改了**旧 UE 页的标题**：旧 URL alias 依赖旧页清单（见下「旧 UE 页 alias」），先跑 `docs:check` 看是否触发 138 条基线 / 标题文字校验，再决定是否保留旧地址。

**论文改版时才跑**（论文是已定稿的外部文档，平时不动）：

```bash
npm run docs:thesis     # pandoc 读 docx → 清洗 → docs/thesis/source/thesis.html
python scripts/optimize_images.py materials/thesis/images public/docs/thesis/images --max-width 1400
npm run build
```

`prepare-thesis.mjs` 会：抽插图 → 把「代码表」转成 `<pre><code>` → 把图注合进 `<figcaption>` → 砍掉封面/独创性声明/目录、只留摘要与 Abstract。**两个坑**：

1. 代码表的识别正则不能从封面那张表一路 `[\s\S]*?` 吃到第五章；必须先按**完整的单张表**切块再在块内匹配（曾把摘要与第 1–4 章整段删掉，93KB→39KB）。
2. **代码里的实体要还原一次再转义**：先剥标签 → 还原实体 → 再统一转义一次；`&amp;` 必须**最后**还原（否则页面原样显示 `&amp;&amp;` / `&gt;=`）。

**新增一篇文档**：在 `build-docs.mjs` 的 `SOURCES` 表里加一条（`section` + `order` + `group`，有前置写 `prereq`）；UE 源给 `split: { mode: 'chapter' }`（其余 UE 源就是这一档），再走上面更新/构建流程。
- `order` 是**页在源内的序号**，不是全局顺序；左栏与页尾都按清单顺序（源顺序 → 源内页序）走。
- `id` **必须等于源文件去掉后缀的文件名** —— 笔记互链只做「反斜杠换正斜杠 → 取最后一段 → 去 `.md`」，id 对不上会全部降级成「待导入」。
- 「只有标题、没有正文」的源判为 `pending`（FPS 就是占位），只显示标题 + 「待导入」、不可点、不参与页尾/计数；它是 48 条 manifest 里的第 48 条（47 ready + 1 pending）。
- 顺序来自依赖图（总览→蓝图基础→界面基础→界面进阶→蓝图编程基础；界面进阶前置界面基础；蓝图编程建立于蓝图基础）。改顺序前先看各篇互链与承接句。

---

### 拆分与编号（章级合页）

| 源 | 模式 | 规则 |
| --- | --- | --- |
| 论文 `thesis` | `pack`（4 屏）+ `mergeSmall` | 保持既有论文分页（18 页）；不要把论文改成 UE 的章级规则 |
| UE 理论 5 源 + UE 实战 2 源（含 FPS 占位） | `split: { mode: 'chapter' }` → `splitByChapter` | **H2 章默认一页**；整章 `screens(ch.chars, ch.imgPx) > 10` 才按 H3 子树顺序贪心分组；单组 ≤10，单个 H3 超 10 就自成一页；H4/H5 不单独成页、留在所属 H3 子树内 |
| 无 H2 子节点 / 整章 ≤10 屏 | `splitByChapter` | 整章一页，H2 是页面主题（正文保留可见 H2） |
| 长章拆页 | `splitByChapter` | 每个拆页以**该组第一个 H3**为页面主题（relevel 后显示为 h2）；H2 只作 `ancestors` → 左栏分组头 / 面包屑，不再出现在正文；未触发的 H2 仍在正文 |

- **预算口径**（构建器/自检共用）：`screens = (字数/19.9 × 29.6 + Σ(图高×318/图宽+20)) ÷ 727`，单位=手机屏；手机一屏 ≈440 汉字。**必须把图按真实像素高折进去**（只数字数会严重低估图页）。10 屏是手机口径，桌面 940px 列宽会把图放大，实际桌面高度可能更高（例：`1. 新增映射上下文` 9.4 屏 ≈ 14,462px 桌面内容高；`5. 编写单向自动门` 9.0 屏 ≈ 10,749px）——这是既有口径，阈值调整需用户确认。
- **现状基线**：manifest **48 条 = 47 ready + 1 pending**（论文 18 / UE 理论 26 / UE 实战 3）；正文清单 44,902 字、图 292 张、平均 3.8 屏/篇、中位 3.2 屏、最长 9.4 屏、超阈值 0；源对账 237 标题 / 283 图名全落位；页内目录 >1 项的 38 页（最多 15 项），仅 `doc-top` 的 9 页。构建报告和 `docs:check` 是这些数字的唯一口径来源。
- **长章例外实际触发 3 章（+4 页）**：蓝图编程「二、实现角色移动」10.6 屏 → `1. 新增映射上下文`（9.4）+ `5. 实现角色移动`（1.2）；蓝图编程「五、实现自动门功能」17.7 屏 → `1. 导入素材`（7.2）+ `5. 编写单向自动门`（9.0）+ `7. 时间轴引脚知识补充`（1.5）；闯关「二、实现基础操作及动画」12.6 屏 → `1. 实现角色移动`（7.6）+ `2. 实现角色跳跃`（5.0）。其余 22 个 H2 章各自整章一页。
- 长章若 H2 自身有正文/图，第一页前挂 `isSelf` 块，只摘 H2 标题、正文留在第一页开头（当前资料未触发，但不要删这个兜底）。
- **当前不改源文件**：标题/编号/slug/id 都来自原文；构建器只决定分页边界与标题层级平移（页面主题统一为 h2，保留相对层级）。H5 不再当正文（见下）。

**⚠️ 编号与标题（用户定稿，别“顺手重排”）**

- 编号写在源标题里：H2 中文数字 `一、`；H3 阿拉伯数字，**每章从 1 重新计数**；H4 用 `父H3号.序号`（如 `1.1`）；H5+ 不带号。不要把 H3 改成 `3.1`，不要按构建顺序重新编号。
- **标题一个字都不能删**：用户明确“标题不能删”。H1–H6 全部进解析与装饰；H5/H6 只是不单独成页。
- **每页必须有可见主题标题**：`check-docs` 硬断言正文第一个 `h1–h6` = 页面标题、且不是祖先；旧版逐标题拆分曾把主题标题摘掉、正文只剩面包屑而自检漏报——现在“无可见首标题”一律失败。页头只显示 `sr-only` 的 h1 + 面包屑；正文保留主题标题，页面主题保持可见层级（主题一律归一为 h2；论文章页的相对层级由整页平移保持）。
- **H5**：`blueprint-base.md` 的 `##### Actor组件类型` 现在解析为 `<h5 class="doc-h5">`，进 `2.6 Actor组件` 页内目录与锚点，不单独成页；源文件未改。`check-docs` 的源/产物标题正则都覆盖 H1–H6（标题对账共 237 条，含该 H5）。
- **标题锚点**：生成器**不输出** hover `#` 的 `<a class="doc-anchor">`；但每个标题的 `id` 必须保留（页内目录、`?s=` 深链、互链、alias 全靠它）。
- 黑历史只留作防回归：空壳页、`fullHtml` 丢子树、H4 树节点丢同级标题，都只能靠“源↔产物对账 + 可见首标题硬断言”发现。`fullHtml` 必须含子孙，不能改用 `ownHtml`；标题不能只存在清单/ancestors 里。

**源 ↔ 产物对账（`check-docs.mjs`）**

- 从 `docs/<区>/source/` 读源，抽**每个 H1–H6 标题**与**每张配图**；产物侧收集页面全部 `h1–h6` + 页面标题 + `ancestors` + `labels`。
- 每页必须：文件存在、非空壳（剥标签后仍有字或有图）、无 `doc-anchor`、TOC 所有 id 都存在于页面、图片可解析、无预算超限、可见首标题=页标题。
- 唯一放行的源标题是每源自己的 H1（文档名，与配置标题重复）——必须先写入 `manifest.docTitles`，由对账显式放行，不能靠猜。
- 当前对账：**237 条标题 / 283 张配图**全部落位；页面总图 **292 张**（含重复引用）。改拆分/改标题后若不通过，优先看是不是 H4/H5 子树丢了或页面首标题不再等于 `title`。

---

### 页内目录、互链、页尾与旧 URL

**页内目录（TOC）**

- `manifest.pages[].toc`：首项恒为 `doc-top`（标签=页标题），之后是**主题之下所有标题（H1–H6 全收，含 H3/H4/H5）**；不再截断到 H3。构建用 `dropCount + 1` 跳过主题本身，避免重复。
- 当前 47 ready 中 **38 页**有 >1 项目录（最多 15 项：`一、菜单栏`、`二、视口工具栏`）；9 页只有 `doc-top`。`toc.length > 1` 才渲染页内目录。
- 展示位置：**桌面左栏当前页节点下内联**；手机在原有吸顶「目录与大纲」抽屉里共用同一段 JSX。**已删 `xl:hidden`**，768/1024/1440 都能看到并点击；**没有右栏**，不要恢复。
- **`doc-top` 不渲染成目录第一条**：目录列表只列 `toc.slice(1)`。回到本页开头是独立动作（`data-docs-top`、`backToTopLink()`）：桌面在 `.docs-subbar` 右端，手机在「目录与大纲」吸顶条上、抽屉头部再放一份。它仍调用 `goToAnchor('doc-top')`（写回 `?s=doc-top`、滚动、清高亮），三层容器宽度内都不溢出。当前项目用 `aria-current="location"`；滚动高亮查询覆盖 h1–h6，页顶/首个主题标题时 `activeAnchor` 为空（页树胶囊仍保持当前页选中）。页内目录的 `id` 必须连同 `?s=` 一起工作（深链、刷新、alias）。
- `check-anchors` 的 `CLICK_ANCHOR` 对 `doc-top` 改点可见的 `[data-docs-top]`，其余标题仍点左栏/抽屉里的目录链接；这样两条入口都被回归覆盖。`doc-top` 仍保留在 `manifest.pages[].toc[0]`（数据契约），只是不再作为列表项渲染。
- 目录现在**只列 H1–H6 标题**（H3/H4/H5 为主）；若之后要再加回顶入口，不要塞回 `<ul>` 里。
- `check-anchors` 动态选**5 个有页内目录的页面**（含 TOC 15 项页、长章拆页、论文表/图页）在 390/1024/1440 点击验证；落点最大偏差 0.5px、遮挡 0；**1440 也实测页内目录**（旧版只测手机、1440 无入口的盲区已关闭）。

**⚠️ 正文互链是路由链接，不是页内锚点**

`onContentClick` 的选择器必须是 `a[href^="#"]:not([href^="/"])`；早先写成 `a[href^="#"]` 会把 `#/docs/<分区>/<页>` 也 `preventDefault`，拿 `/docs/theory/…` 去 `getElementById` 找不到就回落到 `doc-top`：既不换页也不报错。另：`scrollToAnchor` 现在**只在 `id === 'doc-top'` 时**才回落，别的 id 找不到就什么都不做。
- 锚点 = 标题原文 → `slugify`（保留汉字、空格→`-`、去标点）；**构建期查表必须先 `slugify`**，否则永远退回第一页。宽松兜底：主查 slug，不中再查“去序号前缀”表；撞键记 `null`，不瞎猜。
- Typora 源里的带空格锚点写 `%20`（`#5.%20实现角色移动`）；互链路径按 basename 对源 id（`.md` 可省）。
- 互链 `needAnchor` 必须用 **slug 后的标题 id** 判断是否要带 `?s=`（拿标题原文比永远 false，曾让 chapter 化后几乎全部丢锚点）。当前 18 条互链全部通过，其中 12 条带 `?s=`；`check-docs` 验证目标页内锚点存在，`check-anchors` 逐条点击并量落点（≤8px、无遮挡）。

**⚠️ 页尾导航按页面关系算，不按 `order` / `sameDoc`**

- 清单已按「源顺序 → 源内页序」排好；**`order` 只是页在源内的序号**，千万别按它重排跨源页（会把各源第一章排到一起，页尾串页）。
- 页尾两侧都由 `readyPages`（跳过 pending）里的前后项计算：`data-docs-nav="prev|next"`；量词由 `navKind(from, to)` 决定：
  - 跨文档 → **篇**（`上一篇/下一篇`）
  - 同源、任一端是整章页（`ancestors.length === 0`）或不同 H2 → **章**（`上一章/下一章`）
  - 同一长章拆出的两页之间 → **节**（`上一节/下一节`）
- UI 不再用 `manifest.next` / `sameDoc`；`next` 字段仍保留在清单里给旧消费者，计算时不要拿它当量词来源。
- 当前 `check-anchors` 有 6 个页尾用例（`下一节`、`下一章`、`下一篇`、无上一项、无下一项、跨文档）；改 `navKind` 或 `readyPages` 必跑。

**⚠️ 旧 UE 页 alias（138 条；旧链接的硬契约）**

构建期保留旧的逐标题拆分函数 `splitByNumberedHeading` **只用于在内存里重现旧 UE 页清单**（不再用于出页）；用节点身份 `_nid`（旧页主题节点 → 新页；`decorateHeadings` 实际分配的锚点 id）生成 `manifest.aliases`：

- 实测 **138 条 = 旧清单 138 个 UE 页，missing/extra 均 0**；落到 **29 个新页**；其中 **11 条旧页 id 与新页 id 相同**（不是冲突，`target === 新页`）。`check-docs` 要求 ≥138、关键样例齐全、目标页/源正确、锚点存在、**锚点标题文字=旧页标题**、不与新页路由冲突。
- 样例：`theory/1-文件` → `theory/一菜单栏-2?s=1-文件-2`；`theory/3-窗口-2` → `theory/一菜单栏-2?s=3-窗口-2`；`theory/2-设置增强输入` → `theory/三实现视角移动?s=2-设置增强输入`；`combat/11-新增前置操作` → `combat/1-实现角色移动?s=11-新增前置操作`；同 id 的 `theory/1-新增映射上下文` → `theory/1-新增映射上下文?s=1-新增映射上下文`。
- 前端：`pageId` 命中新页时，如该 id 也有 alias 且指向同一页，仍按 alias 规范化 `?s=`；未命中新页则用 `alias.page`。`?s=` 在新页 TOC 里存在（`doc-top`/新标题 id）就保留，否则回落 `alias.anchor`（旧页主题在新页中的实际标题）。规范化使用 `history.replaceState`（不污染后退栈）；直开、刷新、前进/后退、390 直开都有断言。
- ⚠️ **不要删/改坏 `splitByNumberedHeading` 的旧页复现逻辑**：alias 的“旧页清单”依赖它；删掉或改其边界会让旧 URL 契约改变。若未来明确要删除/批量改标题，先决定是否保留旧 URL，并同步更新 `check-docs` 的 138 下限与样例护栏。
- 旧 `?s=` 当年 UE 页正文没有标题 id（`toc` 只有 `doc-top`）；现在任意编造的旧 `?s=` 会回落旧主题，不会死链，但不能承诺旧页中任意手工 slug。

---

### 左栏、布局与固定外壳

**当前布局（桌面 ≥768px）**

| 项 | 值 |
| --- | --- |
| 外层容器 | `max-w-[104rem]`（1664px） |
| 左栏 | `--docs-rail-w: 20rem`（320px）；内层 `-mx-5 ps-11 pe-5 pb-6`（左 44 / 右 20 / 底 24），防选中泛光被滚动盒裁切 |
| 间距 | `gap-6`（24px） |
| 内容列 | **940px**：`md:max-w-[58.75rem]` + `mx-auto`（1440/1920 都是 940） |
| 正文行宽/字号 | 正文吃满内容列，**不给 `.doc-content p` 设 max-width**；**16px 不动**；940−64=876px ≈ **59 字/行**。要调行长改内容列上限，不要动字号；不要恢复旧窄列 / 小字号口径 |
| 右栏 | **无**。旧“本篇大纲”整列已删除；页内目录在左栏/抽屉内联（见上） |

**左栏（两级下钻 + 当前页页内目录）**

| 规则 | 口径 |
| --- | --- |
| **两级** | 一级 = 文档列表（每篇一个条目，显示页数）；二级 = 该篇目录。单篇分区（毕业论文）恒为二级、不建一级。 |
| **`navDepth` 初值** | `pageId ? 2 : 1`；深链/刷新直接进该篇目录。切分区时 effect 把 `navDepth` 设回 `pageId ? 2 : 1` |
| **进哪一篇必须跳路由** | 点一级条目要改 hash 到该篇第一页，**不能只 `setNavDepth(2)`**（否则 current 仍停上一篇）。 |
| **一个标题只有一个节点** | `buildNav` 按 `ancestors` 建树；“既是页又是祖先”的节点要合并成同一个（`attachPage`）；`pageTip` 用 `labels` 提示“还包含…”，不要出现同名两条。 |
| **⚠️ 折叠 key 带 `g:` 前缀** | 祖先 key：`g:${chapter} / ${ancestors.join(' / ')}`；`currentKeys` 漏 `g:` → 自动展开与当前高亮全失效。当前页路径另用 `[revealKey, current?.id]` 触发展开，并有 `forcedOpen` 渲染兜底（只对 `currentKeys`，不要把所有未收起分组都算 active）。 |
| **折叠交互** | 每个有子节点的行前都有独立 `<button aria-expanded>` 三角；按钮可访问名是“展开/收起 + 标题”，自动化按 `aria-label` 找；叶子行保留同宽占位，文字左对齐。折叠状态存 `localStorage['docs.nav.collapsed']`。当前页的小节目录（H3/H4/H5）内联在**当前页节点之下**，不是第三级导航树。 |
| **文字层级** | 层级靠缩进（8px/级）+ 淡引导线；页节点 13.5px medium，有子项的 13.5px semibold；不要用 ├─└ 或图标树，也不要恢复旧栏宽 / 三档字号。 |
| **箭头对齐** | 三角按钮与叶子占位都 `self-start mt-1`，多行标题仍贴首行；`.docs-rail-panel` 左右余量必须够，否则选中外发光被裁。 |
| **层级动效** | 切层级时新面板用 WAAPI 从 ±22px 滑入（240ms）；不要换 CSS transition。 |

**返回入口、横栏与滚动条**

- **返回入口只在横栏左端**（手机在顶部返回行）：一级（分区页/无 current）= `返回作品集 → #top`；二级（某篇）= `返回 UE 理论 / UE 实战 → #/docs/<分区>`。左栏里那条已删。**点击必须 `e.preventDefault()` 后只改一次 hash**：`href` 与 `onClick` 目标不同，否则同一位置随后变成“返回作品集”，一次点击跳两步（实测回主站）。
- **横栏（`.docs-subbar`）不设折射，也不挂 `backdrop-filter`**。2026-10 按「方案二 + 甲」删掉了 `.docs-subbar-lens-*` 与对应 `@supports` 回退块：折射层是满宽 fixed，而 `#docs-scroll` 右侧滚动滑块有 15px 压在它范围内，会把滑块顶部扭曲；且滑块宽度平台相关，不能靠内缩解决。
  - 横栏与顶栏**只共享渐变底、内高光与阴影**（`background-image` / `box-shadow` 逐项一致，材质断言盯着）；`filter: none`；可读性底为 `background-color` 画布色 **72%** / 深色 **62%**；裸文字用 `text-shadow: 0 0 1px var(--subbar-text-halo)`；高度 48px（不由全局 64px 顶栏拉平）。
  - 横栏是 `#docs-scroll` 第一个 grid 行内的 `sticky top:0`（`md:col-span-full`），所以正文从它下面穿过；`docs-subbar-spacer` 同高且 `-mt` 抵消，既给它“位于阈值之下”的流内位置，又保持正文起始位置。**材质断言要求它没有折射、没有 filter、有可读性底**；不要以“和顶栏一致”为由加回折射。
- **滚动条**：全站主站 10px / 文档区栏内 6px；令牌 `--scrollbar-w` / `--scrollbar-thumb` / `--scrollbar-thumb-hover`。顶栏折射层按 `right: calc(100vw - 100% - var(--scrollbar-w))` 让开滚动条（`fixed right:0` 是布局视口右缘；不也让会弯掉滑块）。顶栏本体不要加 margin。

**视图过渡**

- `hashchange` 时 `document.startViewTransition` 包住 setState；必须 `flushSync` 才拍得到新 DOM；路由状态是模块级单例（`App.tsx` 与 `TopBar.tsx` 共用一次监听/setState）；路由指纹对“不在文档区”返回 `'(main)'`，否则回主站没有过渡；不支持的浏览器硬切、不引 polyfill；`prefers-reduced-motion` 下 View Transitions 与左栏平移都不做。

**桌面固定外壳 + 内部滚动**

桌面 ≥768px（`useDocsRoute` 给 `<html>` 加 `docs-shell`）把页面滚动换成容器滚动；手机仍是页面滚动。

| 部件 | 当前做法 | 作用/注意 |
| --- | --- | --- |
| `html.docs-shell`（`useDocsRoute` 的 768 matchMedia） | `index.css` 对 `html` 与 `body` 设 `overflow: clip`；**回退用 `@supports not (overflow: clip) { overflow: hidden }`**，不要并列写在后面 | 页面本身不滚；`hidden` 会建根滚动容器、留下残留 scroll；只给 body 会多出滚动源 |
| `.site-bar.is-fixed` | `TopBar.tsx` 在文档区加类 | 页面不滚后顶栏改 `position: fixed` |
| `#docs-scroll` | `md:mt-[var(--site-bar-h)]`、`md:h-[calc(100dvh-var(--site-bar-h))]`、`md:grid-cols-[var(--docs-rail-w)_minmax(0,1fr)]`、`md:gap-6`、`md:overflow-y-auto`、`md:pr-2` | **唯一滚动容器**；不是页面滚。**不要**再用顶栏占位 + `flex-1`；容器顶边 64，高度随顶栏走 |
| `.docs-subbar` + `.docs-subbar-spacer` | 都在 `#docs-scroll` 里，横栏 `sticky top:0`、跨全栏；spacer 同高且负上外边距 | 横栏吸在顶栏下沿（y=64）；spacer 给它“在阈值之下”的流内位置，正文实际从 112 开始；改结构/顺序会让横栏掉到 136 或不再吸顶 |
| 左栏 `aside` | 自身 `md:sticky md:top-[var(--docs-subbar-h)] md:h-[calc(100dvh-var(--site-bar-h)-var(--docs-subbar-h)-var(--docs-subbar-h))]`；内层 `overflow-y-auto` | 它自然位于横栏这一行之下，所以顶边补 48；高度再扣两次横栏。**sticky 必须加在 aside 自身**（默认 stretch）；不要 `align-self:start`、不要套 div、不要 `md:h-full` |
| 窗口滚动守卫 | `TopBar.tsx` 的 `pin` effect（见下） | 只对 `html.docs-shell` 生效；手机/主站本来在滚，绝不能压 |

**⚠️ 窗口滚动守卫（含 iPad Safari 挂起恢复）**

用户 iPad/Safari 横屏曾报“返回作品集被顶栏吞掉”；除 `overflow: clip` 外，Safari 挂起恢复会先还原旧滚动量再跑 JS，`scroll` 事件不一定补发，`docs-shell` 类也可能尚未打上。现在三/四道一起守：

1. **`@supports not (overflow: clip)` 回退 `hidden`**（`index.css` 的 md 媒体查询；`html` 与 `body` 都写）。现代 Safari/Chrome 命中 `clip`；只有不支持 `clip` 的 Safari 拿回退。
2. **横栏自身 `sticky`**（`.docs-subbar`）＋可读性底，即使窗口真被滚也只停在顶栏下沿。
3. **`TopBar.tsx` 的 `pin`**：只在 `docs-shell` 时，对 `scroll` / `resize` / `visualViewport` 的 `resize`+`scroll`、`pageshow`、`visibilitychange(visible)` 响应，立即 `window.scrollTo({top:0,behavior:'instant'})`；`pageshow` 后补一帧 rAF。仅 `docs-shell` 生效，绝不能在主站/手机端压窗口滚动。
4. **切页/切分区 `useLayoutEffect` 归零**（`Docs.tsx` 的 `pin`）：必须在绘制前，否则会先画一帧旧滚动位置的新页面。
5. **不要用 `history.scrollRestoration='manual'`**：会破坏 iOS 滑动返回/前进语义；靠 `clip` 从根上取消根滚动量才是正解。

`npm run docs:anchors` 里对应断言：平板/桌面两档 × `#/docs/thesis → #/docs/theory → #/docs/thesis`，故意把窗口强滚 220px，断言 `window.scrollY === 0`、返回入口 `top ≥ 顶栏底边` 且可命中、`.docs-subbar` 为 sticky；alias 测试另覆盖刷新、后退/前进与 390 直开。**必须保留这组断言**。

**已知代价**：容器滚动后，浏览器对文档区的滚动位置恢复失效（刷新回到文首；`?s=` 仍会跟着变）；页面高度需 `min-h-[70vh]` 兜底（末尾很短时最后几项也能滚到停靠位，滚动到底会留白）。

**⚠️ 锚点落点：`--docs-anchor-offset` 与桌面 `scroll-padding-top` 一个都不能少**

- `Docs.tsx` 的 `syncAnchorOffset` 用 `ResizeObserver` + resize 量「顶栏高度 + 横栏高度 + 手机吸顶条高度 + 16px」，写进 `--docs-anchor-offset`；三处消费：JS `scrollToAnchor`、`.doc-h* { scroll-margin-top }`（手机）、`anchorLineTop`（手机）。
- **桌面**滚动的是 `#docs-scroll`：`html.docs-shell` 下 `.doc-h*` 的 `scroll-margin-top` 清零；桌面 `#docs-scroll` 必须有 `scroll-padding-top: calc(var(--docs-subbar-h) + 1rem)`（=`64px`）。滚动容器顶边 64 + padding 64 = **128**，与 `--docs-anchor-offset`（64 顶栏 + 48 横栏 + 16）和 `anchorLineTop` 一致。
- ⚠️ 不要再把桌面 `scroll-padding-top` 写回 `16px`（旧 Tailwind `md:scroll-pt-4`）：横栏从 64 占到 112，标题 80 会被直接盖住；`check-anchors` 现在同时量桌面横栏与手机吸顶条遮挡。
- 手机由 `--docs-anchor-offset` 走 `window.scrollTo(top - offset)`，并在 `.doc-h*` 上用同一变量作 `scroll-margin-top`。**不要硬编码 96/133 等数字**；变量量的是实时高度。`check-anchors` 在 390/1024/1440 三档、5 页、15 项目录上实测；最大偏差 0.5px、遮挡 0。
- **文档区滚动一律 `behavior:'instant'`**：`scroll-behavior` 写在 `html` 上且不继承；`behavior:'auto'` 会吃它，导致手机端点目录走平滑动画、450ms 后落点还不稳定。切页/切视图 `scrollTo(top:0)` 同理。

**论文 ↔ book-recommendation 的互链**

| 方向 | 声明处 | 渲染处 |
| --- | --- | --- |
| 论文 → 项目 | `build-docs.mjs` 的 `SECTIONS[].relatedProject='book-recommendation'` | 论文每页页头「配套项目：<项目名> →」，指向 `#projects` |
| 项目 → 论文 | `projects.docs_url`（`projects.json` → `npm run db:seed` 入库） | `Projects.tsx` 的 `buildProjectActions` 里的「毕业设计原文」 |

两边都**不在组件里判断 id**；`projects.docs_url` 是数据库列，改 `projects.json` 后不 `db:seed` 会被 `db:export` 冲掉。18 条正文互链由 `check-docs`（目标/页内锚点存在）和 `check-anchors`（逐条点击、落点）共同把关。

---

### 页头两行制与原件下载

用户触发：「在手机端检查毕业论文…标题或者面包屑比较长的时候，后续的跳转文本会进一步拉长顶部显示的长度」；UE 理论加原件下载也须同样处理。

**页头：恒两行，各管各的溢出**

| 行 | 内容 | 规则 |
| --- | --- | --- |
| 行 1 | 页码 + 面包屑 | `<640px` 恒一行：只留 `序号 › 文档名 › 本页标题`；中间祖先段 `max-sm:hidden`；文档名 `min-w-0 truncate`，标题 `shrink-0`；完整路径在 `title` 和 `sr-only` 里 |
| 行 2 | 动作（每区恒一个） | `<640px` 独占一行；`≥640px` 行内。一区一个 ⇒ 加动作不会让页头长高 |

- **只在 `<640px` 拆行**（全端拆会让桌面从 39→69px）。`leading-none` 不能省（外层正文行高 1.85 会把每行撑大 6–12px）。
- `max-sm:flex-nowrap` + `min-w-0` 是“行 1 恒一行”的全部；`media` 隐藏后仍保留**完整路径 `sr-only sm:hidden`**（`aria-label="面包屑"`）给读屏；`h1` 是 `sr-only`。不要把 `max-sm:hidden` 去掉，也不要删掉 `sr-only` 路径。
- 面包屑显示名是数据：`SOURCES[].displayName`（论文→「借阅大数据图书推荐系统」）与 `pageDisplayTitles`（按标题原文覆盖，如 `摘 要 / Abstract`→「摘要」）；键用标题原文，别用 slug。
- 正文首标题去上边框/上留白用 `#doc-top + h1..h6` 规则（H5/H6 也要覆盖）。

**每个区的动作（恒一个，数据驱动）**

| 区 | 动作 | 来源 |
| --- | --- | --- |
| 毕业论文 | 「配套项目 →」 | `SECTIONS[].relatedProject`（反向入口在 `projects.docs_url`） |
| UE 理论 | 「原件下载 PDF」 | `SOURCES[].download`（**只给已定稿的四篇**） |
| UE 实战 | 「配套项目 →」 | 同上，将来接 Demo 预览 |

- 项目名（`BookRecommendation`）只进 `title`，文案保持「配套项目 →」；体积（约 8.2 MB）也只在 `title`（「原件下载 PDF」本身 111px，再加体积会挤爆 390px 行）。
- **`unreal5-notes` 永远不配 `download`**（后续还要更新）；论文/实战不提供原件 PDF。
- 动作在页头是**带下划线的文本链接**（`py-1`，实测元素高约 26.8px）；`.glass-btn` 36.8px 现在只用于篇尾「下一节/下一篇」。

**目录：md 与 pdf 分家**

```
docs/<区>/source/
├── md/    <源 id>.md      ← UE 笔记快照（进 git；theory + combat）
├── pdf/   <源 id>.pdf     ← UE 理论原件（进 git；仅 theory 的 4 篇）
└── thesis.html            ← 论文 pandoc 产物（仍留在 source/ 原位，属 HTML）
```

- `SOURCES[].file` 写 `theory/source/md/x.md`；`check-docs` 的 `sourceFile` 依次找 `source/md/<id>.md` → `source/<id>.html` → `source/<id>.md`（第三档给论文/未来 HTML 源，不能删）。
- **⚠️ md 里的相对路径要在新位置真实成立**：图片 → `../../../../public/docs/ue5/images/<子目录>/<名>.webp`（仓库无 png 原件）；互链 → `../../../../docs/<区>/source/md/<源 id>.md`（补 `.md`，GitHub/VS Code 也能点）。构建只取 basename 配图/配源。
- **⚠️ 从桌面覆盖 md 后要重跑路径规范化**（桌面是 `..\images\…`）。
- **H5 现在由构建器识别，不用改源**；若将来新增 H5，照常写 `#####` 即可（进 TOC，不单独成页）。

**原件 PDF 管线（只换编码，版式一字不动）**

| 项 | 值 |
| --- | --- |
| 生成器 | `python scripts/compress_attachments.py`（读桌面 `ue5-notes\theory\*.pdf`） |
| 手法 | PyMuPDF `page.replace_image` 原地换内嵌图编码：页数 / 页面尺寸 / 文本层 / 版式 / 图片像素尺寸全不动 |
| 为什么用 JPEG | Typora 把 1680×1050 截图按无损 PNG 嵌进，单张 1.3–1.6MB，占 PDF 92–98%；JPEG q82 后 108–258KB；PyMuPDF 对部分 xref 的 WebP 会 `FzErrorFormat` |
| 复制 | `build-docs.mjs` 每次构建把 `docs/<区>/source/pdf/*.pdf` 复制到 `public/docs/<区>/source/pdf/` |
| 校验 | `check-docs` 第 8 节按清单字节数逐篇核对，并反向禁止清单外 PDF 残留；共 4 个源 |

- `public/docs/<区>/source/` 是产物、在 `.gitignore`（`public/docs/*/source/`）；源在 `docs/` 进 git。`downloadInfo.href` 断言的是复制后的位置，所以复制必须排在 `manifestPages` 之前。
- 字节数在构建期 stat 写进 `download.bytes`/`download.mb`；前端拼地址要 `BASE_URL + DOCS_FETCH_BASE`（`docs`）+ manifest.href，否则下载到 `index.html`。

---

### 怎么验证

```bash
npm run docs:build                  # 源 → public/docs/pages + src/data/docs.json；打印各篇屏数与超阈值
npm run docs:check                  # 产物自检（无需浏览器）
npx vite build                      # 重建 dist，check-anchors 要读真实产物；也可 npm run build（含 db:export）
npm run docs:anchors                # 真浏览器断言（390 / 1024 / 1440）
npm run docs:verify                 # = docs:check + docs:anchors
npm run docs:anchors -- --shots     # 截图到 .dsh-shots/
```

`check-docs` 当前覆盖：**页文件/空壳、TOC id、配图存在与路径（与浏览器同口径，不许 `..` 逃出 public）、figure 结构、预算、路由与互链、旧页 alias（≥138/标题落点/冲突）、源↔产物（H1–H6 标题 + 配图）、可见首标题=页面标题、PDF 字节数**。当前结果必须全绿：`47 ready + 1 pending`，`平均 3.8 屏/篇`，`正文 44,902 字 · 图 292 张 · 互链 18 条 · 旧页 alias 138 条`，超阈值 0，237 标题/283 图落位。

`check-anchors` 当前覆盖（动态选样，不是写死旧页）：
1. **页内目录落点**：5 个有目录的页面（含 15 项目录与长章拆页）× 390/1024/1440；点目录→误差≤6px、无遮挡、`?s=` 写回；**1440 也必须有可点页内目录**。
2. **旧页 alias / 深链**：7 个直开样例、2 个旧 `?s=`、刷新、后退/前进、新旧同 id、390 直开。
3. **跨文档互链 18 条**逐条点击；12 条带 `?s=` 验落点。
4. **页尾导航 6 用例**（上一节/上一章/下一篇/无前后项/跨文档）。
5. **横栏材质**：渐变底/内高光与顶栏一致、无折射、`filter:none`、可读性底存在；深浅各验。
6. **左栏折叠 / 侧栏底部 / 导航冒烟**：每个按钮可开合、跳转自动展开；滚到底不裁切；`#/docs` 与空分区可用。

> `check-anchors` 需要 `dist/` 是最新的（`npx vite build` 或 `npm run build`）；只跑 `docs:build` 不够。`npm run build` 会触发 `db:export`，改数据时按第 7 条处理。
> ⚠️ 改 `scripts/check-anchors.mjs` 时别在注释里写反引号：文件大量使用 `await evaluate(\`…\`)`，反引号会提前闭合模板串导致 `SyntaxError`，报错行常指到别处。

**手机目录抽屉**：<768px 为吸顶入口（`top-16`）+ `fixed top-16 bottom-0` 抽屉；`top-16`/`bottom-0` 与顶栏 64 必须一致；抽屉内共用左栏 JSX（含当前页内目录 H3/H4/H5）；打开锁 body 滚动、ESC/遮罩关闭、焦点移入。`data-copyable` 的光标隔离：`cursor:text` 不能挂 `[data-copyable] *`，用 `:where(:not(a):not(button)…)`，否则链接/图片光标被压；文档正文容器保持 `data-copyable`。
**另：`SectionHeading` 的主键是 `id`**：传 `sectionId`，眉题与编号由 `SECTIONS` 派生；别再按 `label` 反查文案。

---

## 13. 角落纹样（卷草纹 / 印章）↔ 两套主题的落地色

**涉及文件**：`src/index.css`（`.cao-mark-layer` / `.seal-mark-layer` / `.seal-mark-inner`、
`.hero-cao-mark` / `.footer-seal-mark`）、`src/App.tsx`（两层的 DOM 位置）、
`src/components/Hero.tsx`（手机端首屏那株）、`src/components/Footer.tsx`（手机端页脚那枚）、
`public/images/brand-cao-mark.webp` 与 `brand-seal-rendong.webp`。

两株装饰件**各有两套实例**（PC 视口角落 + 手机段内），四处的颜色口径必须一起改：

| 实例 | 位置 | 显示条件 | 浅色档 | 深色档 |
| --- | --- | --- | --- | --- |
| `.cao-mark-layer` | 视口左下，`fixed` | ≥1024px | 原图（暖墨）+ `opacity: .42` | `invert(1) sepia(.18) saturate(.9) brightness(1.05)` + `opacity: .38` |
| `.hero-cao-mark` | 手机首屏容器内，`absolute` | <1024px | 原图 + `opacity: .3` | 同一支滤镜 + `opacity: .26` |
| `.seal-mark-layer` | 视口右下，`fixed` | ≥1024px | 原图（琥珀）+ `opacity: .65` | `invert(1) sepia(1) brightness(1.9)` + `opacity: .6` |
| `.footer-seal-mark` | 手机页脚内，`absolute` | <1024px | **不跟主题**（页脚底色两档都是深色） | 同左 |

**⚠️⚠️ 印章的滤镜必须挂在"整枚章"那一层（`.seal-mark-layer`），不能只挂内文。**
用户原话：「把右下角印章和内部颜色进行统一，现在看起来不管是浅色模式还是深色模式，
印章的外围还是死守着琥珀色，这个没必要，印章本身的内外统一最重要」。
上一版把滤镜挂在 `.seal-mark-inner` 上、边框留在 `border-color` 上，于是**里面转了米白、
外面还是琥珀**。现在滤镜在外层，`border-color` 与线稿一起被色彩矩阵处理，内外不可能再分家 ——
**深色档也就不要再单独写 `border-color`**（那正是"外围死守琥珀"的来源），
整枚章的浓淡只由 `.seal-mark-layer` 的 `opacity` 一个数控制。

**⚠️ 印章与卷草纹的滤镜参数不能互相照抄。** 印章内文只有 34×42（源图 133×160 缩到 1/4），
细线降采样磨掉一大截亮度；卷草纹是 320×270 显示、几乎不缩。同一支滤镜在两者上的落地差近一倍。
实测（深画布 3x 截图，内文峰值对比）：

| 配方 | 落地对比 |
| --- | --- |
| 改前 `brightness(1.5) saturate(1.05)`（且只有内文有色） | 1.54:1 |
| 卷草纹同款 `invert+sepia(.18)+sat(.9)+b(1.05)` | 1.62:1 |
| 同款 + `brightness(1.7)` | 2.23:1，但偏中性偏绿（R−B = −8） |
| **`invert(1) sepia(1) brightness(1.9)`** | **2.32:1，暖调（R−B = +4）** ← 现用 |
| 卷草纹本体在同一页的实测 | 2.76:1（目标量级） |

⚠️ 不要再叠加 `hue-rotate` 去"洗掉绿色"：实测那会把它推成**真正的冷蓝**（`rgb(51,55,58)`）——
这里缺的是**暖**，`sepia` 才是对症的那一味。

**⚠️ 两株纹样都是 `z-index: 0` 的背景装饰**，改位置时注意两件事：
不要盖住任何可读/可点的东西（右下角那 88px 为了让开右侧导轨，`right` 是 `120px` 而不是 0）；
文档区（`html.docs-shell`）与打印下**一律隐藏**（选择器要写后代形式，因为 `.docs-shell` 在 `<html>` 上）。

**怎么验证**：`npm run build` 后按深浅两档截图，量「线稿最亮像素 ÷ 画布」的对比度；
`node scripts/check-deploy.mjs` 里有两条守着深色档印章滤镜与内外同源的配方串。

---

## 14. 教育背景区块的形状：横条 + 证书 2×2

**涉及文件**：`src/components/Education.tsx`（学校卡与证书栅格的跨列写法）。

**走过三段，最后一段才是定稿，前两段都是坑：**

| 形态 | 结果 |
| --- | --- | --- |
| | 竖卡（`flex-col`）+ 大图标 48px | 手机上图标独占一行（用户：「图标独占一行，这很不美观」），390 宽下卡片 180px 高、光图标段吃掉 68px |
| | 横排（图标 28px + 文字），但仍占 3 列中的 1 列 | 手机端好了；PC 端同一毛病（图标底 350.3 → 校名顶 370.3 空掉 20px 的 flex gap）也修掉了。**但左卡仍然空** |
| **** | **学校卡跨满整行成横条，证书 2×2 排在下面** | 定稿。用户第 2 次反馈：「PC 端教育背景左侧卡片，现在里面内容过于空了」 |

**为什么"竖卡"这条路走不通**：
左卡是 3 列中的 1 列（1024 宽下只有 280px、内容宽 214px），而内容只有 66~86px 高；
行高却被右侧证书的 2×2 撑到 214.5px，于是实测**留白 上 33 / 下 116，空白占卡片 69%**。
换句话说：这张卡的**形状**（竖）和它的**内容**（三行短文本）根本不匹配。

**定稿的写法（三端同一套，不做分端适配）**：

```
外层  grid gap-5  sm:grid-cols-2  lg:grid-cols-3
├── Reveal  sm:col-span-2 lg:col-span-3   学校横条（占满当档全部列）
└── Reveal  sm:col-span-2 lg:col-span-3   证书容器
        └── grid gap-3 sm:grid-cols-2 sm:gap-4   ← 证书 2×2
```

**⚠️ 四条硬约束**（每条都踩过或实拍验证过）：

1. **列宽下限 268px。** 实测证书列宽 → 卡片高：268px 名称一行（99.3px）｜240px 两行（118.5px）｜
   132px 三行（186.8px）。所以**不要**为"更紧凑"把证书改成 4 列并排，1440 宽下每列只剩 240px，
 名称必折两行。各档实测列宽：
   1440 → 496｜1024 → 432｜768 → 304｜390 → 358（单列）。
2. **横条内容必须左对齐，不要 `justify-center`。** 横条状态下它会把图标 + 文字整体推到卡片中央
   （预演实拍："学校名居中、右侧三分之二全空"）。图标用 `items-start` 对齐到**校名那一行**。
3. **跨列写在 `Reveal` 上**（它是 grid item），且 `sm:col-span-2` 必须对应 `sm:grid-cols-2`、
   `lg:col-span-3` 对应 `lg:grid-cols-3`，两级各占满自己那一档的全部列，少一级就会在
   768~1023 这一档退回"左一列 + 右二列"的旧形态。
4. **图标与文字并排这条不能回退**（第十三/十四轮的结论）：图标盒 28px + 图标 16px，三端一致。

**怎么验证**（一条命令量完三端）：

```bash
npm run build
# 量 1440 / 1280 / 1024 / 768 / 390 / 320 六档：
#   ① 学校卡宽度 == 容器宽度（说明跨满）；上下留白相等
#   ② 学校名 1 行（320 宽也不换行）
#   ③ 证书列宽 ≥ 268px、名称 1 行、卡片高 99px；390 以下退成单列（4 行）
#   ④ document.scrollWidth <= innerWidth（没有横向溢出）
```

⚠️ 这套是**一次性探针**。它属于"几何"，真要固化就进
`scripts/check-anchors.mjs`（那里已经有六档视口的扫描框架）。

---

## 15. 手机端图标与文字并排时的对齐

⚠️ 编号说明：这一条原本是第 16 条之前的"第 15 条"，把编号让给了上面的教育区块形状；
内容仍然有效（任何"图标 + 标题"同排的卡片都按它来）。

**涉及文件**：其他"图标 + 标题"同排的卡片（教育背景已按上面那条定稿）。

**两个容易漏的细节**：

1. **`max-sm:` 变体是有效的**，但 `sm` 断点必须存在。本仓库的 `@theme` 只覆盖了
   `--breakpoint-xl3`，`sm/md/lg/xl` 仍是 Tailwind v4 默认值，所以 `max-sm:` 会生成
   `@media not all and (width>=40rem)` —— **与 `sm:h-12` 正好互补，不会重叠**。
   写自定 media query 反而容易和 Tailwind 的断点漂移。
 ⚠️ 教育卡**不再需要** `max-sm:`（横排是基准值），但这条规则对将来新增的卡片仍成立。
2. **图标要对齐到"标题那一行"，不是整块文字的垂直中心。** 卡片是 `items-center` 时，
   图标会掉到第二行（"本科 · 数据科学…"）的高度上去。加 `self-start` —— 实测加了之后
   图标 `y` 与 `<h3>` 的 `y` 都是 252，正好同高（图标盒 28px vs 标题行高 27px）。

**怎么验证**：390 宽量 `icon.y` 与 `h3.y` 是否相等、且 `icon.x + 28 < h3.x`（同一行）；320 宽再确认标题不换行。

---

## 16. 触屏交互层：`:hover` 的能力门 ↔ 滚动照亮 ↔ 按压反馈

**涉及文件**：`src/index.css`（能力门 9 处 / 触屏门 2 处 / `.glass-lit-scrolled` / `.glass-lit-press`）、
`src/hooks/useInViewLight.ts`（两个钩子）、`src/App.tsx`（挂在 `.app-root` 上）。

**用户口径**：「现在手机端和平板端采用的也是 PC 端的鼠标悬停逻辑，
就是你点击才会亮，但是和操作直觉不一致，我希望是屏幕划到哪，或者说用户手机焦点在哪，
哪里就有悬停或者选中的效果」。

**先记住三条事实**（都实测过，不要再靠猜）：

1. **触屏的 `:hover` 会粘住，且滚动不脱开。** iPhone 模拟 + 真实触摸事件实测：
   点按前 `matches(':hover') = false`；点按后 `true`、面光 1、`box-shadow` 换成点亮态；
   再滚开 420px **仍然亮着**，只被后续点击解除。
2. **Tailwind 的 `hover:` 工具类自带能力门，本站自定义的那几条没有。**
   `.glass-lit:hover`、`.bar-control:hover`、`.glass-btn:hover`、文档区链接与配图都已统一补进
   `@media (hover: hover) and (pointer: fine)`；以后新增自定义 `:hover` 也要照样包门。
3. **`hover: none` 不等于 `:hover` 不会匹配。** W3C Media Queries 4 原文：
   *"authors should be careful not to assume that the `:hover` pseudo class will never match
   on a device where `hover:none` is true"*。判据只能是**能力查询**，不能靠猜设备。

**修法（三条一起才成立）**

| # | 做法 | 位置 | 改错会怎样 |
| --- | --- | --- | --- |
| 1 | 每一条自定义 `:hover` 包进 `@media (hover: hover) and (pointer: fine)` | `index.css`（9 处门） | 漏一条 → 那一条在触屏上继续粘死 |
| 2 | `:hover` 从 `.glass-lit.glass-lit-on` 那一组里**拆出去**，`:focus-visible` 与 `[aria-*]` 留在原位 | 同上 | ⚠️ 一起包进门 → 键盘用户失去焦点反馈、选中态在触屏上消失 |
| 3 | 触屏补两级：`.glass-lit-scrolled`（滚动照亮）+ `.glass-lit-press`（按压） | 钩子加类 + 触屏门里的规则 | 少了 → 触屏只剩"点一下，什么都不亮" |

**滚动照亮的四个参数（改之前先读，每个都有实测理由）**

| 参数 | 取值 | 为什么 |
| --- | --- | --- |
| 判定 | 与视口**中线最近**的那一个 | 按"进入视口"在一屏 3~4 张卡时会同时点亮好几块，读起来是"整页在闪" |
| 锚点 | 视口高度 **42%** | 手机上底部压着 Tab Bar，几何中线落在它后面，按 0.5 算会稳定地"亮下面那张" |
| 观察方式 | **IntersectionObserver + scroll 监听**：观察器只维护“在视口内”的候选集；`scroll`（`passive` + rAF 合并）驱动几何重算，`resize` / `visualViewport` 重扫 | ⚠️ 只靠观察器会冻结：一屏多张卡都已进入视口后没有进出事件，`scan` 不再运行（用户实测“证书/奖项之间卡住、跳号”）。不要删 scroll 监听 |
| 候选集 | 活的：进出视口由观察器增删 + MutationObserver 补 `observe` | `.glass-lit` 是动态的（筛选重建、文档区正文运行时 fetch） |

**⚠️ 桌面端两道门都要留**：钩子里 `matchMedia('(hover: hover)')` 直接 return（省掉无谓开销），
CSS 里 `.glass-lit-scrolled` 只在 `@media not all and (hover: hover)` 内生效（鼠标环境下加了类也无视觉变化）。
实测 1440 宽滚动时 `.glass-lit-scrolled` 数量恒为 **0**，而 hover 照常亮。

**⚠️ 以下元素被排除在照亮之外**

排除机制是给元素加 **`data-scroll-lit="off"`**，钩子用
`.glass-lit:not([data-scroll-lit="off"])` 选择候选。为什么用属性而不是类名：
语义自解释（"这一块不要滚动照亮"），而且不会被 Tailwind 的工具类排序或 `class` 字符串拼接弄丢。

| 排除族 | 具体元素 | 位置 | 为什么排除 |
| --- | --- | --- | --- |
| 筛选胶囊 | 项目区岗位方向、技能区岗位模板 tab、技能区高频标签 | `Projects.tsx` / `Skills.tsx`（共 12 个元素） | 照亮材质（琥珀描边 + 淡琥珀底 + 琥珀字）与 `glass-chip-on` 的**选中态几乎一样**，实拍确认会被读成"这个筛选项被选中了"；而琥珀在本站代表"可用 / 当前 / 关键" |
| 文档区目录 | 左栏分区列表、左栏页树、顶部分区 tab | `Docs.tsx`（平板触摸下实测 40 个元素） | ① 它们躺在**自己的滚动容器**里（`overflow-y-auto`），而照亮按**视口中线**判定，在那种容器里等于"永远亮最上面那一项"，没有意义；② 当前项的选中态本来就常驻点亮，再叠一层会分不清"我读到这里"与"我停在这一页" |
| 手机底部 Tab Bar | 5 个固定 tab | `MobileTabBar.tsx` | 固定在视口下沿、永远在视口内，不排除就会在页尾抢走唯一的高亮 |

**联系区**：只照亮外层大卡片（`.glass-panel.glass-lit`）；内部四颗入口按钮**不挂 `.glass-lit`**（用户定向「亮外部的大卡片，不亮内部的几个小按钮」），不要为了“统一”把泛光加回小按钮。
其余不排除：卡片、项目行、证书卡、顶栏控件、文档区正文里的动作件。

⚠️ 报告观感问题时**不要**改用"给照亮换一套更淡的材质"来收尾：那会破坏
「选中 = 把悬停效果固定住」这条从就定下的规则（选中与悬停必须逐字相同）。
该让路的是"哪些元素参与照亮"，不是"照亮长什么样"。

⚠️ 新增带 `.glass-lit` 的组件时先问一句：**它有没有"当前项"语义、是不是躺在自己的滚动容器里、是不是固定底栏？**
占一条就加 `data-scroll-lit="off"`；像联系区这种“整卡一个光源”的，内部小件不挂 `.glass-lit`。

**怎么验证**（口径固定下来，别再手测）

```bash
npm run build
# 触屏（iPhone 模拟 + 真实触摸事件）：
#  ① 点一个"当前没被照亮"的 .glass-lit，断言它不会因此亮起（这是本方案的关键前提）
#  ② 滚动若干位置，断言 .glass-lit-scrolled 数量恒为 1，且它跨过视口 42% 那条线
#  ③ 把某个"排除项"滚到正对中线，断言亮的是**它下面那张卡**而不是它自己
#  ④ pointerdown 断言 .glass-lit-press 出现（排除项也要有）、抬起后消失
# 桌面（1440）：
#  ⑤ mouseMoved 到卡片上断言 hover 亮起；滚动后断言 .glass-lit-scrolled 恒为 0
```

⚠️ 上面这套是**一次性探针**（第十四/十五轮用完即删），没有固化成 `scripts/` 下的断言。
它是"交互行为"而不是"几何/材质"，做成断言的成本高于收益。真要固化的入口是
`scripts/check-anchors.mjs`（它已经有 CDP 与触摸模拟所需的一切）。

---

## 17. 文档区配图的三个坑（都很隐蔽，别再踩）

这三轮全在修"文档区配图/图注"，症状看起来无关，根因却是同一类：
**生成 HTML 时标签结构错了，而构建、类型检查、锚点断言全都不会报。**

### 17.1 加载期间画什么：`#201d18` → LQIP → 淡中性底（**别再改回去**）

| 版本 | 做法 | 结果 |
| --- | --- | --- |
| ① 初版 | `img` 上 `background: #201d18` | 预留区是一块**近黑空盒**，用户反馈"图片默认黑屏" |
| ② | LQIP（内联 20px 缩略图拉伸当背景） | 黑框没了，但**引入了主站没有的中间态**（先糊再清晰）；缩略图放大后噪点变成**细密网纹**，PC 端盖到正文观感上 |
| ③ 现在 | `figure` 一层很淡中性底 `rgb(127 127 127 / 0.07)` | 与主站同构：图没到就淡淡空着、到了直接出现，**无中间态** |

**为什么撤掉 LQIP**：用户实测对比后说「换上 LQIP 之后也没有改善，反而还多出了问题」。
先量化排除误判（线上 + 限速，各 3 次取中位）：主站 Hero 头像看图前空等 **2783ms**、
文档页首图 **2889ms** —— **两边空等一样长**，"主站更快"不成立；差别只在"等待期间画什么"。

⚠️ `img` 的 `background` **必须是 transparent**，否则会整块盖住 `figure` 上的淡底。
⚠️ 配套：`Docs.tsx` 有**运行时 preload**（拿到文档 HTML 后立刻给前 3 张配图插
`<link rel=preload as=image>`），让下载与 React 渲染重叠。主站首图本来就有 preload，文档区此前没有。
⚠️ `check-docs.mjs` 有一条**反向断言**：配图不该带 `background-image`，防止有人把 LQIP 塞回来。

### 17.2 「圆角面板套娃」：`figure` 未闭合 + `<p>` 包着 `figure`

- 症状：文档页出现多层圆角面板叠在一起，**纯文本页没有、有图的页才有**，`5.1.1` 最多（4~5 层）。
- 根因两条：
  1. `prepare-thesis.mjs` 生成 figure 时**漏了 `</figure>`** —— 全篇 71 个 `<figure>` 只有 33 个闭合，
     缺的 38 个正好是"没有图注的图"（图注合并要求有 `</figure>` 才生效）。
  2. `<p>` 里出现 `<figure>` 时浏览器**隐式闭合 `<p>`**，于是
     `<p><figure>A</figure></p><p><figure>B</figure>…` 被解析成 figure 层层嵌套。
- 怎么验证：量某张图到 `.doc-content` 之间的 `.doc-figure` 个数（应为 **1**）。
  修复前后：**4 → 1**（半径圆角层 6 → 3，后两层是图片与正文卡片，本该如此）。
- ⚠️ 解包正则要**一次吃掉 `<p>` 里的全部 figure**，且**同时认"已闭合"与"自闭合 img"两种形态**：
  只认 `</figure>` 时对那 38 个未闭合的 figure **一条都匹配不上**；也不能靠"反复跑单次替换"收敛
  （第二次要匹配的形态已变成 `figure B</figure></p>`）。
- ⚠️ 不能用 CSS 修（给 figure 加 `display:block` 之类）—— 嵌套发生在**解析阶段**，树已经错了。

### 17.3 三类说明文字：图 / 公式 / 表，各走各的机制

| 类型 | 机制 | 样式 |
| --- | --- | --- |
| 图 `图x-y`、公式 `公式x-y` | 合并进 `figure` 的 **`<figcaption>`** | 图注样式（图下方居中） |
| 表 `表x-y` | 独立段落 **`<p class="doc-table-caption">`** | 表标题样式（表上方） |

- ⚠️ 图注正则**只认 `图`与`公式`**，不要放宽成"任意紧跟的 `<p>`"：正文里
  「图5-4配置指定了…」「图5-11中注册表格…」这种**以"图"开头的句子**会被误吞（源里实测有 2 条）。
- ⚠️ 表标题后面跟的**不只是 `<table>`**：论文里"表2-1 基于物品的协同过滤算法计算步骤"后面跟的是
  `<figure class="doc-code">`（算法步骤排成代码块）。只认 `<table>` 时这 2 条拿不到样式，
  与另外 4 条观感不一致。

### 17.4 `check-docs.mjs` 为此新增的断言（这类问题只能在这里拦）

- `<p>` 里不许包 `<figure>`
- `<figure>` 与 `</figure>` 数量必须相等
- 同一个 `<img>` 里 `data-doc-image` 只能出现一次（"按页打优先级"那步曾输出 292 处重复属性）
- 配图不该带 `background-image`（LQIP 已撤）

> **为什么必须做成断言**：20.2 那种错，源码看着"只是标签顺序有点怪"，
> `tsc`、`docs:build`、`docs:anchors` 全都通过，只有浏览器解析时才炸成可见的套娃。
> 已做反向验证：注入一处 `<p><figure` → 自检如期报错、退出码 1。

---

## 18. 目录整合

用户口径：「按类型分目录，像 docs/<区>/source/{md,pdf}/ 那样」，范围「整个项目全部扫一遍」。
**不是删减，是归置** —— 同一类东西收进一个子目录，不再有"单份文件自己占一层"。

### 目录为什么长这样

| 原位置 | 现位置 | 说明 |
|---|---|---|
| _archive/{resumes,certs,avatars,project-screenshots}/ | materials/{resumes,certificates,avatars,projects}/ | certs → certificates（与 public 侧同名）；project-screenshots → projects（去连字符，与其他目录一族） |
| scripts/fonts-src/ | materials/fonts/ | 字体源 TTF，与其它素材同族 |
| scripts/assets/shoayuan-emblem.png | materials/icons/ | 图标源图形（**进 git**） |
| docs/assets/screenshots/hero.webp | materials/site/hero.webp | README 展示图（**进 git**） |
| public/resume.pdf | public/downloads/resume.pdf | 不再有单份文件躺在部署根 |
| public/assets/、public/projects/、public/certificates/ | public/images/ 平铺 | 靠**文件名前缀**分辨：`brand-*` / `proj-*` / `cert-*` / `avatar-*` |

仓库根只留"功能族"（另有 README/LICENSE 等说明文件）：
src（应用源码）｜public（部署根）｜docs（文档管线）｜materials（源素材）｜scripts（纯脚本）｜database（数据源）。

### .gitignore 的口径

materials/ **整目录忽略**（原件都是大文件、只服务一次性脚本），只显式放行两条否定规则：

`
materials/
!materials/icons/
!materials/site/
`

⚠️ 这两条**必须留着**：materials/icons/ 与 materials/site/ 是**源**不是原料，整目录忽略会把它们一起吞掉
（历史上 _archive/ 就是这么把原件挡在库外的）。

### 改路径时容易漏的四处

1. **src/data/*.json 是产物**：
nnpm run build 会跑 db:export 用数据库**覆盖**它们。
   改图片/简历路径**必须改 database/portfolio.db**，改 JSON 是白改（实测第一次就白改了）。
2. **index.css 里 url("/assets/…") 是绝对路径**：解析基准是**域名根**，而本站部署在
   /jyl-site/ 子路径下 —— 它此前能用**纯属侥幸**（public/assets/ 恰好与部署根下的 assets/ 同名）。
   而且 --cao-mark 是**自定义属性**，Vite **不重写**其中的 url，必须自己写成相对路径
   （../images/brand-cao-mark.webp，相对 CSS 自身）。
3. **public/sitemap.xml 里其实没有简历条目**（此前以为有）—— 简历链接来自 index.html 与
   src/data/profile.json 的 `resumeUrl`，两处都要改。
4. **scripts/gen-preview-icons.ps1 里是硬编码绝对路径**（D:\code\jyl-site\scripts\assets），
   已改成 $PSScriptRoot 相对定位 —— 换机器/换盘符不再失效。

### 验证方式

tsc + docs:check + docs:anchors + build，再加一次**真浏览器运行时复验**：
首页图片全加载、downloads/resume.pdf 返回 200 application/pdf、
证书灯箱与项目截图灯箱都能取到图、**网络层 404 数为 0**。
"移完路径就提交"是不够的 —— 数据链、CSS 相对路径、SQLite 源这三处都不在类型系统里。

---

## 19. Vite dev 依赖扫描 ↔ `public/preview/` 独立产物

`vite.config.ts` 固定写 `optimizeDeps.entries: ['index.html']`，**不要删**。

- Vite 8 默认会扫根目录下所有 HTML（不是只看 `index.html`）；而 `public/preview/*/index.html`
  是各演示项目独立构建的静态产物，带着自己的 bare import（例如 `@emotion/is-prop-valid`）
  和未安装到本站的依赖。
- 一旦被扫到，冷启动日志会出现
  `[optimizer] Failed to run dependency scan. Skipping dependency pre-bundling`，
  随后 `react-dom` 预构建失配，浏览器报
  `does not provide an export named 't'`，React 无法挂载，`app:ready` 永远不来，
  开屏就停在 67%「仍在装订，请稍候…」。
- 验证：清 `node_modules/.vite` 后 `npm run dev`，日志不再出现 `Failed to run dependency scan`；
  页面开屏应在数秒内完成并挂载 React（浏览器 console 无 pageerror）。
  `public/preview/` 下的页面只作为静态 iframe 资源，不要加进本站依赖图。
- `server.watch.ignored` 必须保留 `**/.dsh-shots/**`：`docs:anchors` 的临时 Chrome profile 写在这里，
  若 dev 同时运行、Vite 监听它，Windows 上被锁住的 Cookies 会让 watcher 抛 `EBUSY` 并终止 dev server。

---

## 20. 小屏/平板固定层可读性（顶栏 / 文档横栏 / 底部 Tab Bar）

规则在 `src/index.css` 文件**末尾**（必须压过前面的 `.glass-panel` / `.site-bar`）：

- `≤1100px`：`.site-bar` 改 `backdrop-filter: blur(16px) saturate(1.3)`，并隐藏
  `.site-bar-lens-layer` 折射带；`.docs-subbar` 加 `backdrop-filter: blur(14px) saturate(1.2)`（底仍 72%/62%）。
- `<768px`：`.docs-mobile-sticky`（文档「目录与大纲」吸顶条）与 `.mobile-tabbar-panel`（底部 Tab Bar）
  加 `backdrop-filter: blur(...)`，保留 62% 玻璃底；静态 `.glass-panel` 卡片不受影响。
- **为什么**：手机/平板主站正文从顶栏下穿过；手机文档还有吸顶目录条与底栏。只有折射、没有模糊时，
  下层大标题会透出来盖住站点名和按钮（390px 实测），而桌面大屏保持原样。
- **不要改**：≥1101px 的桌面顶栏仍走「透明叠层 + SVG 折射」；`check-anchors` 的 1440px
  「横栏材质与顶栏不漂移、横栏无折射」断言仍要绿。改完请在 390/768/1024 滚动后再拍图确认。

---

## 附：新增联动点时的约定

1. **能一处定义就不要两处。** 优先用 CSS 变量、Tailwind token、或从单一数据源派生。
2. **无法避免的重复，必须在两处都写明注释**：指出「与谁联动」「漂移后的症状」「怎么验证」。
3. **加进本文档。** 每条至少写清涉及文件与验证方法。
4. **可验证的联动优先做成脚本。** 例如字体子集→内联已经做成 `npm run fonts:subset` 一步完成；
   联系方式、简历水印、预览注入同理。脚本比注释更可靠。

---
