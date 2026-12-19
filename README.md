<h1 align="center">蒋宇龙 · 个人作品集网站</h1>

<p align="center">个人求职作品集单页应用：信息技术综合岗位，覆盖数据工程、业务系统交付与 Windows 原生桌面端工程化。</p>

<p align="center">
  <a href="./README.md">简体中文</a> | <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/White-147/jyl-site/actions/workflows/deploy.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/White-147/jyl-site/deploy.yml?branch=main&style=for-the-badge&label=deploy"></a>
  <img alt="Status" src="https://img.shields.io/badge/status-live-7952B3?style=for-the-badge">
  <img alt="Stack" src="https://img.shields.io/badge/stack-React%2019%20%2B%20TypeScript%20%2B%20Vite%20%2B%20Tailwind-2E7D32?style=for-the-badge">
  <img alt="Deploy" src="https://img.shields.io/badge/deploy-GitHub%20Pages-0078D4?style=for-the-badge">
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue?style=for-the-badge"></a>
</p>

<p align="center">
  <img src="./materials/site/hero.webp" alt="个人作品集网站首屏截图" width="900">
</p>

个人求职作品集单页应用，围绕「信息技术综合岗位」组织内容，覆盖数据工程、业务系统交付、Windows 原生桌面端工程化与游戏开发（虚幻引擎）四条主线，集中展示 MiLuStudio、XiaoLouAI、SyLabAI 等可验证项目，并内置站内 UE 学习笔记与毕业论文。

站点提供项目方向筛选（AI 应用 / 企业系统 / 大数据）、技能模糊搜索、明暗主题切换、项目在线体验入口与简历 PDF 下载；手机端按 60% 流量口径单独适配（底部 Tab Bar + 常驻玻璃顶栏）。

当前站点已部署上线：[https://white-147.github.io/jyl-site/](https://white-147.github.io/jyl-site/)。内容以 SQLite 数据库（`database/portfolio.db`）为唯一内容源，构建时自动导出为 JSON 并打包，推送到 `main` 分支即通过 GitHub Actions 自动构建部署到 GitHub Pages。

> 说明：站点内容与投递简历保持同一口径（真实项目与真实公司名）。部署到 `public/` 的图片只保留压缩后的 WebP；未压缩的原始素材与字体源默认保留在本地 `materials/`（整目录 gitignored，不进仓库、不参与构建），UE 笔记原始截图则在桌面 `ue5-notes` 目录。换机后若需重新压图、重跑水印或字体子集，需先从本地/外部备份恢复这些原料；不要提交 `materials/`。`materials/icons/` 与 `materials/site/` 是两份入库的例外（源图形、README 截图）。

## 项目功能

- 单页滚动式布局，浅色 / 深色 / 跟随系统三种主题模式，状态栏配色同步
- **项目按岗位方向筛选**：AI 应用 / 企业系统 / 大数据，项目行含缩略图、方向标签、GitHub 入口与截图灯箱
- **技能画像**：8 个岗位方向画像分组展示、模糊搜索（大小写 / 符号 / 空格归一）、高频快捷标签
- **关于我**：早期 / 近期 / 日常阶段化叙事 + 四条能力链路数字卡片（数据工程 / 业务交付 / AI 工具链 / UE 游戏开发）
- **区块导航**：全端常驻玻璃顶栏（品牌 +「笔记 / 主题 / 简历 / 顶部」四个控件）+ 桌面与平板右侧贯穿式玻璃管（章节节点 + 阅读进度液柱）+ 手机端底部浮动胶囊 Tab Bar
- **项目在线体验**：各项目静态前端嵌入本站（`public/preview/`），卡片「在线体验」直达；无后端项目显示适配其配色的演示提示条（深浅色双态）
- **文档区**：站内 `#/docs` 收录毕业论文与 UE 学习笔记；H2 章级合页，整章超过 10 屏时按 H3 拆分；页内目录（H3/H4/H5）内联于左栏与手机抽屉，配标题锚点、跨文档互链、配图灯箱、正文复制与上一篇/下一章导航，旧 UE 页地址自动定位到对应标题
- **教育经历与证书**：学校信息横条 + 证书/奖项 2×2 网格，点击放大查看证明原件
- **联系区**：邮箱「点击复制」、GitHub 等入口，一键下载带水印的简历 PDF
- 移动端适配：常驻玻璃顶栏、底部浮动胶囊 Tab Bar、安全区、单列布局
- **触屏交互**：手机与平板上的高亮跟随**滚动位置**（视线所在的那张卡亮起，任何时刻只有一张），点击另有按下反馈；筛选胶囊、文档区目录与手机底部 Tab Bar 不参与（它们的"照亮"会被误读成"已选中"）；联系区只照亮外层大卡片，内部小按钮不单独泛光；桌面端保持鼠标悬停不变
- 内容驱动：SQLite 数据库 → 构建时导出 JSON → 打包部署，改内容不碰组件
- **内容保护**：邮箱混淆渲染 + 诱饵地址、预览页 iframe 防护、`robots.txt` 拒 AI 语料采集、简历 PDF 全页对角水印（保留文本层，ATS 友好）
- **内容只读**：默认禁止选中/复制，仅联系区邮箱与文档区正文标记 `data-copyable` 放行
- **可访问性**：正文对比度满足 WCAG 2.2 AA（浅深两套均以无头浏览器实测复核）、灯箱焦点陷阱与焦点归还、键盘全可达、尊重 `prefers-reduced-motion`、打印拦截并引导至 PDF 简历
- **性能**：首屏只内联名字字体、中文字体保留 400/500/700 三档并按需 preload、首屏两屏预展开（以下区块再滚动渐显）、常驻动画离屏暂停、桌面 CLS 0

## 技术栈

| 模块 | 技术 |
| --- | --- |
| 前端 | React 19、TypeScript、Vite、Tailwind CSS 4 |
| 动效 | GSAP（首屏入场序列）+ IntersectionObserver（滚动渐显），全站尊重 `prefers-reduced-motion` |
| 字体 | 五层字体体系：正文 Noto Sans SC、展示层得意黑（Smiley Sans）、名字柳建毛草、数字 Fraunces、等宽 Victor Mono（`scripts/subset-fonts.mjs` 子集化 + `inline-firstscreen-fonts.mjs` 内联首屏，全部自托管） |
| 图标 | 由柳建毛草字体渲染「蒋」字标（`scripts/gen_icons.py`），输出 favicon 全尺寸 + maskable |
| 数据 | SQLite（`database/portfolio.db`，内容源） |
| 脚本 | Node.js（数据 seed/export、字体与图标管线、联系方式编码、文档构建与断言）+ Python（简历水印、配图压缩、图标生成） |
| 部署 | GitHub Pages + GitHub Actions（`deploy.yml`） |

## 系统架构

```mermaid
flowchart LR
    JSON["src/data/*.json\n构建数据"] -->|db:seed| DB[("SQLite\nportfolio.db 内容源")]
    DB -->|db:export| JSON2["src/data/*.json\n（构建时自动导出）"]
    JSON2 --> Build["Vite Build\nReact 19 + TS"]
    Docs["docs/**/source\n论文 / UE 笔记原稿"] -->|docs:build| Pages["public/docs/pages\n+ src/data/docs.json"]
    Pages --> Build
    Build --> Dist["dist/"]
    Dist -->|upload-pages-artifact| GH["GitHub Pages\n自动部署"]
```

内容与展示完全分离：项目、技能、经历、文案全部来自 `src/data/*.json`，组件只负责渲染与交互；文档区正文由 `scripts/build-docs.mjs` 从 `docs/**/source` 的原始稿件构建成静态页，两者都在构建期完成，运行时没有后端。

## 目录结构

```text
jyl-site/
├── database/
│   └── portfolio.db          # ★ SQLite 内容库（内容源）
├── docs/                     # 文档区内容源（进 git；构建时生成站点页面）
│   ├── thesis/source/thesis.html   # 论文源（pandoc 由 .docx 转出的 HTML）
│   ├── theory/source/md/*.md       # UE 理论笔记快照
│   ├── theory/source/pdf/*.pdf     # 四篇已定稿笔记的原件 PDF
│   └── combat/source/md/*.md       # UE 实战笔记快照（无 pdf/）
├── materials/                # 本地原料库（gitignored；站点运行与构建不依赖）
│   ├── resumes/ certificates/ avatars/ projects/ thesis/images/  # 原件与原图
│   ├── fonts/                # 字体源 TTF（subset-fonts.mjs 的输入）
│   ├── icons/                # 图标源图形（例外：进 git）
│   └── site/hero.webp        # README 首屏截图（例外：进 git）
├── public/                   # 部署根
│   ├── downloads/resume.pdf  # 带水印简历（由 watermark_resume.py 生成）
│   ├── 404.html              # SPA fallback：深链刷新兜底回应用入口
│   ├── robots.txt            # 抓取策略（放行搜索引擎、拒绝 AI 语料采集）
│   ├── sitemap.xml           # 站点结构
│   ├── manifest.webmanifest  # 站点图标清单（含 Android maskable）
│   ├── preview/              # 内嵌项目预览（各项目前端静态产物）
│   ├── docs/
│   │   ├── covers/           # 分区封面图（进 git）
│   │   ├── thesis/images/    # 论文配图 WebP（进 git）
│   │   ├── ue5/images/       # UE 配图 WebP（按类目分目录；进 git）
│   │   ├── pages/            # 文档页面产物（构建生成，gitignored）
│   │   └── theory/source/pdf/ # 原件 PDF 的构建期副本（gitignored；源在 docs/）
│   ├── favicons/             # 站点图标（scripts/gen_icons.py 生成）
│   └── images/               # 站内全部图片（平铺，靠文件名前缀分辨类别）：
│                             #   avatar-* 头像 ｜ brand-* 纹样装饰
│                             #   cert-*   证书奖项 ｜ proj-*  项目截图
├── scripts/                  # 20 个可复现入口（npm 别名见 package.json）
│   ├── seed-db.mjs / export-db.mjs / encode-contact.mjs        # 数据入库/导出、联系方式混淆
│   ├── subset-fonts.mjs / inline-firstscreen-fonts.mjs         # 字体子集与首屏内联（fonts:subset）
│   ├── gen_icons.py / gen-preview-icons.ps1                    # 站点图标、预览页图标
│   ├── optimize_images.py / compress_attachments.py / watermark_resume.py  # 图片、PDF 原件、简历水印
│   ├── build-docs.mjs / check-docs.mjs / check-anchors.mjs / prepare-thesis.mjs  # 文档构建、校验与论文转换
│   ├── check-controls.mjs / check-deploy.mjs                   # 控件对比度、线上部署核验
│   ├── polish-previews.mjs / sync-preview.mjs                  # 预览页注入、预览同步
│   └── start-all.ps1 / start-all.bat                           # 一键启动同级演示项目（不启动本站）
├── src/
│   ├── data/*.json           #   构建数据（由数据库导出生成）
│   ├── data/navigation.ts    #   区块注册表（导航 / 滚动侦测共用）
│   ├── data/scrollTargets.ts #   锚点偏移单一来源
│   ├── data/contact.ts       #   联系方式混淆层
│   ├── fonts/                #   字体子集（subset-fonts.mjs 生成）
│   ├── hooks/                #   useTheme / useScrollSpy / useAnchorScroll 等
│   └── components/           #   页面组件
├── .github/workflows/deploy.yml
├── DESIGN.md                 #   设计系统（token 与组件规范）
├── PRODUCT.md                #   产品口径（用户 / 反参考 / 设计原则）
├── MAINTAINING.md            #   工程维护（改代码前必读）
└── LICENSE
```

> 仓库根只留"功能族"：`src`（应用源码）｜`public`（部署根）｜`docs`（文档区内容源）｜
> `materials`（源素材）｜`scripts`（脚本）｜`database`（数据源）。
> `docs/` 是源；`public/docs/pages/` 与 `public/docs/*/source/` 是构建产物（gitignored）；`public/docs/{covers,*/images}/` 是随仓库分发的静态配图；`materials/` 是本地原料，不是部署资源。
> 分目录口径、`.gitignore` 规则与历史沿革见 [MAINTAINING.md](./MAINTAINING.md)。

## 本地运行

```bash
npm install
npm run dev      # 开发预览 http://localhost:5173
npm run build    # 类型检查 + 生产构建（输出 dist/）
npm run preview  # 预览生产构建
```

> `dev` 与 `build` 都会先自动重建文档区产物（`predev` / `prebuild`），所以不需要手动跑转换脚本。

## 内容维护（数据流）

**内容源头是 `database/portfolio.db`（SQLite）**，构建时自动导出 JSON：

```bash
npm run db:seed    # 用 src/data/*.json 重建/覆盖数据库（改内容时先改 JSON）
npm run db:export  # 从数据库导出 JSON（npm run build 会自动执行）
npm run build      # = db:export + 类型检查 + 构建
```

日常改内容两种方式：编辑 `src/data/*.json` 后 `npm run db:seed` 入库；或直接用 SQLite 工具改库后 `npm run db:export` 出 JSON。

> 其余维护动作（字体子集、简历水印、图标生成、联系方式编码、预览页注入、文档区各类脚本）
> 见 [MAINTAINING.md](./MAINTAINING.md)。`package.json` 的 `scripts` 里也都能看到。

## 文档区（毕业论文 · UE 理论 · UE 实战）

站内文档区位于 `#/docs`（hash 路由，不需要服务端重写），三个分区为：**毕业论文 / UE 理论 / UE 实战**。

- **章级合页**：UE 理论/实战默认以 H2 章为一页，H3/H4/H5 留在页内并保留编号、slug 与锚点；整章超过 **10 屏**（构建器手机口径）时，按 H3 顺序分组拆页。论文继续按 4 屏预算拆页，分页维持原样。
- **页内目录与回顶**：每页正文保留可见主题标题；H3/H4/H5 目录内联在桌面左栏与手机目录抽屉，不设右栏；「回到本页开头」是吸顶栏上的独立动作（手机抽屉头部也有一份），不混在标题列表里，当前小节随滚动高亮。
- **上一项/下一项**：页尾按页面关系统一显示「上一章 / 下一章」「上一节 / 下一节」「上一篇 / 下一篇」。
- **旧链接兼容**：旧版 UE 页地址通过构建期 alias 表规范化到新页面的对应标题锚点；旧 `?s=` 若已不存在，回落到旧主题在新页面中的位置；直开、刷新、前进/后退均可。

入口、跨文档互链（可带标题锚点）、配图点击放大（复用站点灯箱）与正文复制保留。
内容源在 `docs/<分区>/source/`（论文为 pandoc 转出的 `thesis.html`，UE 理论/实战为 markdown；四篇已定稿的 UE 理论原件 PDF 同在 `docs/theory/source/pdf/`；源文件未改）。
`scripts/build-docs.mjs` 把源构建为站内页面与清单，产物写入 `public/docs/pages/` 与 `src/data/docs.json`（均 gitignored）。
改动流程、格式约束与验证方式见 [MAINTAINING.md](./MAINTAINING.md)。

## 反爬与内容保护

客户端方案无法真正阻止抓取，目标是提高无差别采集的成本，同时不影响招聘方的正常使用：
`robots.txt` 放行搜索引擎、拒绝 AI 语料采集与批量抓取；`sitemap.xml` 提供结构；
联系方式不以明文出现；简历 PDF 带全页水印但保留文本层（ATS 可解析）；
内嵌预览页加 iframe 防护。全站默认禁止选中/复制，仅联系区邮箱与文档区正文放行；
打印一律拦截并引导至 PDF 简历。

> 各层的具体手段与位置见 [MAINTAINING.md](./MAINTAINING.md)。

## 项目在线体验

站点内嵌各项目前端（`public/preview/<id>/`，GitHub Pages 子路径直接服务）：

| 项目 | 在线入口 | 数据来源 |
| --- | --- | --- |
| SyLabAI / XiaoLouAI / MiLuAssistantWeb | 静态前端 + 演示提示条 | 无后端（界面演示） |
| MiLuStudio | 嵌入演示模式 | 内置示例项目，本地确定性流程可交互 |
| BookRecommendation | 嵌入演示模式 + 演示自动登录 | 内置示例数据（图书 / 推荐 / 借阅） |
| ShopRecommendation | 独立 Render 部署（另有主页链接） | 完整后端 |

## 部署到 GitHub Pages

仓库已配置 GitHub Actions（`.github/workflows/deploy.yml`），推送到 `main` 分支即自动构建并部署：

1. 构建：`npm ci` → `npm run build`（自动 `db:export` 从数据库导出 JSON，再重建文档区、做类型检查与打包）
2. 部署：`upload-pages-artifact` 上传 `dist/`，`deploy-pages` 发布到 GitHub Pages
3. 访问地址：https://white-147.github.io/jyl-site/

> 如需自定义域名：在仓库 Settings → Pages 中绑定域名。
>
> 访问速度说明：站点资源全部同源托管，`github.io` 在大陆无代理时会明显偏慢（首屏走缓存后正常）。代码侧体积优化已完成，剩下的瓶颈是线路本身，当前不做镜像或代理部署。

## 相关文档

- [DESIGN.md](./DESIGN.md)：设计系统 —— 颜色 / 字体 / 层级 / 组件 / 禁忌
- [PRODUCT.md](./PRODUCT.md)：产品口径 —— 目标用户 / 反参考 / 设计原则 / 可访问性要求
- [MAINTAINING.md](./MAINTAINING.md)：工程维护 —— 联动点清单、目录与构建约定、踩过的坑（**改代码前必读**）
