import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import profile from '../data/profile.json'
import { useInViewPause } from '../hooks/useInViewPause'
import Lightbox from './Lightbox'

export default function Hero() {
  const [showAvatar, setShowAvatar] = useState(false)
  const scope = useRef<HTMLElement>(null)
  // 光斑是无限循环动画：离开首屏后暂停，避免后台逐帧提交合成
  const { ref: decorRef, inView } = useInViewPause<HTMLDivElement>('200px')

  // 首屏入场序列：内容立即可见（首屏由 index.html 静态骨架兜底），仅保留轻微上移入场；
  // 不透明度不做动画，避免与骨架切换时出现"消失再出现"（reduced-motion 时跳过）
  useLayoutEffect(() => {
    const el = scope.current
    if (!el) return
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('[data-hero="fade"]', {
        y: 16,
        duration: 0.36,
        ease: 'power3.out',
        stagger: 0.045,
        delay: 0.04,
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={scope} className="relative overflow-hidden">
      {/* 背景装饰：柔和光斑（微浮动）+ 网格（底部渐隐，与全站 body 背景无缝交接） */}
      <div
        ref={decorRef}
        className={`pointer-events-none absolute inset-0 ${inView ? '' : 'anim-paused'}`}
        aria-hidden="true"
        style={{
          // 缩短淡化区（55%→86%）：与全站 body 网格在视口底部平滑交接。
          // 原为 72%→100%，两层网格各自在 mask 边缘收尾，会在首屏下沿留下一条可见的分界线。
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 86%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 86%)',
        }}
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2">
          <div className="h-96 w-96 rounded-full bg-brand-500/10 blur-3xl animate-hero-float dark:bg-brand-500/15" />
        </div>
        <div className="absolute right-0 top-1/3">
          <div
            className="h-72 w-72 rounded-full bg-brand-300/10 blur-3xl animate-hero-float dark:bg-brand-400/10"
            style={{ animationDelay: '-5.5s' }}
          />
        </div>
        {/* 首屏原本有一层"局部网格"（`--grid-line` / `--grid-size`）。
            ⚠️ 2026-09 第十二轮**整层删除**：它与 `body::before` 的全局网格**同尺寸、同对齐**，
               在首屏正好叠成两层（用户反馈"网格依旧存在，并且和首屏已存在的网格还重叠了"）。
               现在全站背景只有两层：**暖画布 + 宣纸纤维**（见 `.paper-layer`），网格彻底退场。 */}
        {/* 底部浅渐变光晕：与下一板块柔和过渡，增强首屏层次 */}
        <div
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-brand-500/10 to-transparent sm:h-44"
          aria-hidden="true"
        />
      </div>

      <div className="hero-viewport relative mx-auto flex max-w-6xl flex-col justify-start px-4 pb-12 pt-10 sm:justify-center sm:px-6 sm:pb-24 sm:pt-14">
        {/* 卷草纹（手机/平板，2026-09 第十二轮）：用户要「手机端也加上 PC 的那两个图案」。
            ⚠️ 它**必须挂在首屏容器内、用 absolute**，不能用 PC 那套 `position: fixed`：
               手机上 fixed 会跟着滚动一直贴在屏幕上，而手机内容占满宽度，
               全站一万多像素的滚动过程中图案会一直压在正文上 —— 这正是当初隐藏它的原因。
               改成"段内绝对定位"后，它只在首屏出现，滚过去就没了，与正文零冲突。
            ⚠️ 桌面端由 CSS 隐藏（见 `.hero-cao-mark`），继续用左下角那株 fixed 的。
            几何依据：390×844 实测首屏容器 64→844（高 780），而正文最低只到 424 ——
            下半部有 356px 全空，这株纹样正好落在那片空白里，不与任何文字相交。 */}
        <span aria-hidden="true" className="hero-cao-mark" />
        <div className="max-w-4xl">
          {/* 求职状态徽标。
              配色：石墨为底 + 琥珀只落在状态圆点上（见 DESIGN.md 的 One Meaning Rule）。
              原为 emerald 绿色徽标，在首屏过于抢眼，与石墨 + 琥珀体系也不同源。
              「可联系」这一状态由圆点的脉动动画承担，不需要再靠一块高饱和底色。 */}
          <span
            data-hero="fade"
            className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50/70 px-3 py-1 text-xs font-medium text-brand-900 dark:border-brand-300/25 dark:bg-brand-300/10 dark:text-brand-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-700 dark:bg-brand-300" />
            </span>
            求职中 · 到岗时间可沟通
          </span>

          {/* 名字 + 头像签名章：编辑式排版（大头像弱化，作为签名元素融入排版） */}
          <div data-hero="fade" className="mt-6 flex items-center gap-5 sm:mt-8 sm:gap-8">
            <h1 className="font-handwrite text-6xl font-normal leading-[1.08] tracking-tight text-ink text-balance sm:text-7xl dark:text-ink-light">
              {profile.name}
            </h1>
            {/* ⚠️ 2026-09 第十二轮：这里原本放过一枚"落款印"（姓名右边）。
                用户否掉了这个位置 ——「印章位置也不对，不应该在首屏我名字的左下方，
                我希望是在背景图的右下角一起常驻」。
                印章现在由 `App.tsx` 的 `.seal-mark-layer` 承担（fixed 右下角，
                与左下那株卷草纹一起常驻）。**不要在这里再加回来**。 */}
            <button
              type="button"
              onClick={() => setShowAvatar(true)}
              className="group relative shrink-0 cursor-zoom-in rounded-full outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60"
              aria-label="放大查看头像"
              title="点击放大查看"
            >
              <img
                src="images/avatar-red.webp"
                alt="王景棠红底证件照"
                width={400}
                height={560}
                className="h-16 w-16 rounded-full object-cover object-[50%_18%] shadow-lg ring-4 ring-brand-100 transition-transform group-hover:scale-105 sm:h-24 sm:w-24 dark:ring-brand-500/25"
              />
            </button>
          </div>

          <p
            data-hero="fade"
            className="font-display mt-3 text-2xl font-normal leading-[1.12] tracking-tight text-brand-700 text-balance sm:mt-4 sm:text-4xl dark:text-brand-200"
          >
            {profile.title}
          </p>
          <p data-hero="fade" className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            {profile.subtitle}
          </p>
          {/* 方向行：移动端每行一项；桌面一行 + 圆点分隔（替代原技术栈标签，通解且不重复） */}
          <p
            data-hero="fade"
            className="mt-1.5 flex flex-col gap-1 text-sm font-medium text-slate-500 sm:mt-2 sm:flex-row sm:items-center sm:gap-2.5 dark:text-slate-400"
          >
            {profile.directions.map((dir, i) => (
              <span key={dir} className="flex items-center gap-2.5">
                {i > 0 && (
                  <span className="hidden h-1 w-1 shrink-0 rounded-full bg-slate-400/70 sm:inline-block" aria-hidden="true" />
                )}
                {dir}
              </span>
            ))}
          </p>

          <p data-hero="fade" className="mt-6 max-w-4xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {/* 移动端：单行短句；桌面：完整两句（避免长句折行截断） */}
            <span className="block font-medium sm:hidden">{profile.heroLineMobile}</span>
            <span className="hidden sm:block">
              {profile.heroLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </p>

          {/* 代码风彩蛋：等宽斜体（Victor Mono italic，低调花体点缀）、单一灰调（淡化存在感，仅内行会意）；
              键 = 全链路能力域，值与方向全英文；按多行字面量书写，无横向滚动；移动端隐藏 */}
          <div data-hero="fade" className="mt-6 hidden sm:block">
            <code className="block max-w-full overflow-x-auto whitespace-pre font-mono italic text-xs leading-relaxed text-slate-400 dark:text-slate-500">
              {`const me = {
  data: ['Spark', 'Hive', 'Kafka'],
  api: ['Java', '.NET', 'Python'],
  fe: ['React', 'TypeScript'],
  native: ['Electron', 'Win32'],
  game: 'Unreal 5 · Blueprint',
  aim: 'AI toolchain',
}`}
            </code>
          </div>

          {/* 首屏不再放行动按钮（2026-09）：简历下载已进常驻顶栏，始终可见；
              「查看项目」也由顶栏之下的第一个区块（项目作品）自然承接 ——
              首屏因此以「名字 / 定位 / 三行简介 / 等宽彩蛋」收尾，不再被按钮截断。
              ⚠️ index.html 的首屏骨架里有对应的 `.cta` 块，已同步移除（第 1 条联动点）。 */}
        </div>
      </div>

      {/* 头像放大查看 */}
      {showAvatar && (
        <Lightbox
          src="images/avatar-red.webp"
          alt="王景棠红底证件照"
          onClose={() => setShowAvatar(false)}
        />
      )}
    </section>
  )
}
