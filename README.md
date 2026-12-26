# C.e1031 · 个人主页

线上地址：**<https://dzy1145.github.io/>**

## 像素工作桌

打开 [index.html](index.html) 即可预览。页面使用 `desk.css`、`desk.js` 和 assets 下的 desk、panel、calendar、pig、dizi 五幅 SVG，沿用头像、Geist 字体及原有深浅色偏好。作品按 Windows 和 Android 筛选，下载入口使用各仓库的 `releases/latest`，无需手动更换版本号。

[桌面预览](preview/desk-desktop.png) · [手机预览](preview/desk-mobile.png) · [夜间预览](preview/desk-night.png)

2026-12-18 发布「像素工作桌」。已在 320、390、768、1024、1280、1440 宽度测试，并核对三个 GitHub 最新发布页。404 和分享图沿用原版。

## 旧版设计与维护记录（以下为历史资料）

一个只用来**展示自己**的个人主页：介绍、作品、原则、联系方式。不是求职页，也不是接项目的落地页，所以没有 CTA 漏斗、没有报价 FAQ、没有客户评价区。

纯 **HTML + CSS + 原生 JavaScript**，无框架、无构建、无第三方请求。双皮肤：默认「墨夜」是原来的深色设计；右上角太阳 / 月亮按钮可切到 **Claude Editorial**（暖米色 `#EFEAE0`、浅卡片 `#E5DFD2`、强调黑 `#1A1A1A`、标志橙 `#CD6F47`、鼠尾草 `#BDCEC0` / 深鼠尾草 `#6B8A6F`；粗体衬线标题 + 无衬线界面小字），切换动效采用 MicroKit ThemeSwitchTrio 的 Circle 模式（View Transition 从按钮中心圆形展开）。两套主题都保留自托管 Geist、8pt 间距、悬浮导航、全高移动菜单和 `prefers-reduced-motion`。

- 手机 / 平板 / 桌面三档布局
- 支持 `prefers-reduced-motion`，动效尊重系统设置
- 右上角皮肤切换：墨夜 ⇄ Claude，`localStorage` 记忆；首次访问跟随系统 `prefers-color-scheme`
- 含 SEO、Open Graph、JSON-LD、favicon、1200×630 分享图和 404 页
- 无统计、无 Cookie，字体也不走外部 CDN

![桌面端预览](preview/home-desktop.png)

![移动端预览](preview/home-mobile.png)

## 本地预览

直接双击 `index.html` 就能看（Geist 字体在 `file://` 下也能正常加载）。

更推荐起一个本地服务器（剪贴板 API 的行为更接近线上）：

```bash
cd personal-site
python -m http.server 8080
```

然后打开 <http://localhost:8080>。不需要 Node，也不需要 `npm install`。

## 文件结构

```text
personal-site/
├── index.html                # 页面结构与全部文案
├── styles.css                # 设计系统（字体、颜色、间距、动效、响应式）
├── claude-skin.css           # Claude Editorial 覆盖层 + 右上角皮肤切换按钮
├── script.js                 # 导航、打字机、滚动显现、复制邮箱、聚光/倾斜、皮肤切换
├── 404.html                  # 自定义 404
├── assets/
│   ├── favicon.svg
│   ├── avatar.webp           # 头像（512×512，顶部 logo 徽记 + 首屏名片共用）
│   ├── og.png                # 社交分享图（1200×630）
│   ├── fonts/                # Geist / Geist Mono + OFL 授权
│   └── projects/
│       ├── deskpanel-settings.png
│       ├── zaoba.png
│       └── jianji.png
├── preview/
│   ├── home-desktop.png      # README 预览图
│   ├── home-mobile.png
│   └── og-template.html      # 分享图模板，改完文字后截图覆盖 og.png
└── README.md
```

## GitHub 项目

账号：[dzy1145](https://github.com/dzy1145)。页面上三个作品都来自这里：

| 项目 | 简介 | 技术 | 链接 |
| --- | --- | --- | --- |
| **DeskPanel** | Windows 桌面右侧常驻侧栏：硬件监控、常用软件、服务开关、开机启动项（含 Store 应用），可视化设置，墨夜 / 纯黑 / Claude 纸感三套皮肤 | C# / WPF / .NET 8 / Windows API | [源码](https://github.com/dzy1145/DeskPanel) · [下载 v1.8.0](https://github.com/dzy1145/DeskPanel/releases) |
| **早八** | 纯本地安卓课表：周课表按周次过滤、多学期、节次表、深浅色主题；教务 .xls / JSON 导入 + 269 校教务抓取、启动自动检查更新 | Vue 3 / uni-app / SQLite | [源码](https://github.com/dzy1145/zaoba) · [下载 v1.3.0](https://github.com/dzy1145/zaoba/releases) |
| **简记** | 本地记账 Android App：按天列账、月度统计、趋势折线，分类占比是可拖动的 3D 转盘饼图；账目不上云 | Vue 3 / uni-app / Canvas 2D | [源码](https://github.com/dzy1145/jianji) · [下载 v1.5.1](https://github.com/dzy1145/jianji/releases) |

首屏统计也是从这三个项目推出来的：**3** 个公开项目、**2** 个平台（Windows / Android）、**0** 个云端依赖。

## 皮肤与设计系统

### 墨夜（默认深色）

原来的深色设计保留在 `styles.css`：`#000` 背景、`#181818` 卡片、`#1F1F1F` 次级表面，品牌紫 `#7350FF` 与青色强调；网格、噪点、静态柔光、聚光、3D 倾斜都在这一套。右上角切换按钮也沿用墨夜的几何。为降低滚动和常驻开销，墨夜已去掉循环背景/渐变/阴影动画，并把导航栏等 `backdrop-filter` 实时模糊换成更稳定的半透明纯色。

### Claude Editorial（浅色）

`claude-skin.css` 以 `html[data-skin="claude"]` 覆盖，不改原深色 CSS：

- **六色**：paper `#EFEAE0` / card `#E5DFD2` / ink `#1A1A1A` / orange `#CD6F47` / sage `#BDCEC0` / deep sage `#6B8A6F`；橙色小字用 `#9E4529`，墨夜和 Claude 的文字都保持对比度。
- **字体分工**：标题 / 大数字用衬线（Noto Serif SC / Source Han Serif SC / Songti SC，拉丁回退 Georgia）；正文、按钮、标签继续用 Geist / UI 无衬线；eyebrow / 元信息 / 路径用 Geist Mono。不下载新字体，衬线走系统回退，无第三方请求。
- **结构**：全站 flat 暖米色，去掉网格、光晕、噪点、聚光、3D 倾斜、阴影堆叠；减少大面积黑块：DeskPanel 封面鼠尾草、早八浅纸、简记浅杏桃（标志橙的浅 tint `#EBD5C4`）；技能图标鼠尾草底、进度条橙色；主按钮改纸色描边 + 橙色圆点，悬停从圆点扩散成橙色底（MicroKit Next Dot Fill 原生版），不再用整块墨黑按钮。名片里的「Windows · Android」「全本地数据」已从绝对定位悬浮标签改成卡片底部正常排版的 inline chips，头像为正圆插图。
- **整页 editorial 版式**：顶部改为通栏纸色导航（细分隔线、当前项橙点，不再用胶囊盒子）；首屏留白放大并隐藏科技跑马灯；每个 section 用通栏细线 + 大号衬线标题分区；关于区改成舒展正文与去边框的结构化事实表；能力区从三张盒卡改为带细竖线的三栏文字；原则区从时间线改为三列衬线大字；联系区去掉圆角卡片，以通栏墨线和超大衬线标题收尾。
- **圆角**：按钮 10、项目卡片 16、小图标 10；只有圆形图标按钮、标签、头像等语义为圆的保留全圆。导航不再使用圆角容器，技能 / 原则 / 联系区为无框版式。
- **皮肤切换**：`aria-pressed` / `aria-label` / `title` 同步；`localStorage["ce1031-skin"]` 记忆选择；首次访问跟随 `prefers-color-scheme`。支持 View Transitions 的浏览器播放 650ms 圆形 reveal（原点为右上角按钮，`cubic-bezier(.4,0,.2,1)`），降级为即时切换；`prefers-reduced-motion` 下不播动画。图标按目标主题在太阳 / 月亮之间旋转淡入淡出，按钮按下 `scale(.94)`，与 MicroKit ThemeSwitchTrio 的 Circle 模式一致。
- **按钮反馈**：`复制邮箱` 采用 MicroKit Copy Confirm 模式——点击后按钮泛橙、复制图标切为对勾、“复制邮箱”向上滚出“已复制”，1.8 秒后恢复；重复点击会重播，`aria-label` 同步。主按钮为 Next Dot Fill（橙色圆点扩散填充）；回顶按钮的箭头 hover 上移；全局保留可见焦点与 `prefers-reduced-motion` 降级。

### 字号与动效

- 墨夜仍使用原 Tailwind 字号阶梯：首屏名字 96、陈述 60（1080 以下缩为 72/48，760 以下 60/36）；区块标题 36；正文 16；次要信息 12–14。Claude 首屏仍为 96/60，但区块标题放大到 `clamp(34px, 3.6vw, 52px)`、简介 lead 22px、联系收尾大标题 `clamp(46px, 5.4vw, 78px)`，正文行高 1.7–1.75。
- 墨夜保留进场 / 菜单 / 按钮过渡（统一曲线 `cubic-bezier(0.22,1,0.36,1)`，进场 700ms，技能条 `scaleX`，移动菜单 60ms 阶梯）。
- Claude 沿用原进场 / 菜单 / 按钮过渡，但隐藏跑马灯后只剩光标闪烁一个常驻 CSS 动画；换肤用 MicroKit Circle：650ms 圆形扩散；减少动效时全部即时。
- **性能**：墨夜去掉 `bg__glow` 的实时 `blur(100px)` 与 drift 动画、`grad-text` 的 `background-position` 循环、box-shadow 脉冲以及导航 / 回顶 / 标签的 `backdrop-filter`；页面常驻 CSS 动画从 10 个降到 2 个（光标闪烁 + 跑马灯）。Claude 下背景层 `display:none`，隐藏跑马灯，并跳过聚光 / 倾斜的指针计算。实测（1440×1000、无减少动效、本机无头 Edge，改版前后）：墨夜空闲 4 秒 TaskDuration 0.664s → 0.038–0.043s、RecalcStyleCount 426 → 12–13；滚动 3 秒从 300 帧（平均 10ms）到 180 帧（60fps 上限，p95 16.7ms，无 >34ms 长帧）；Claude 最终常驻动画 1 个、空闲 TaskDuration 约 0.031s。Claude 与墨夜在 320–1440 宽度均无横向溢出，移动端菜单已验证。

字体授权见 `assets/fonts/OFL.txt` 与 `LICENSE.txt`。要改深色设计，改 `styles.css` 顶部变量；要改 Claude 皮肤，改 `claude-skin.css` 的 `html[data-skin="claude"]` 块。完整 Claude 视觉规范见工作区 skill：`tools/skills/claude-editorial-style/`。

## 内容状态

姓名、邮箱、GitHub、三个作品、技能、统计和原则都已经是真实内容：

| 项目 | 当前值 |
| --- | --- |
| 姓名 | `C.e1031` |
| 邮箱 | `ce_1031@163.com`（全站 10 处，含 `mailto:`） |
| GitHub | `https://github.com/dzy1145`（全站 10 处，含 6 个仓库 / Release 链接） |
| 作品 | DeskPanel、早八、简记 |
| 统计 | 3 / 2 / 0 |

站点已部署到 **<https://dzy1145.github.io/>**：`og:image`、`twitter:image`、`og:url`、`canonical` 和 JSON-LD 都已指向这个域名。

分享图已按当前姓名和邮箱生成。以后要改，打开 `preview/og-template.html`，替换文字后按 1200×630 截图，覆盖 `assets/og.png` 即可；favicon 改 `assets/favicon.svg` 里的字母路径。

头像使用 `assets/avatar.webp`（512×512，正方形 WebP）：同时用于左上角 logo 徽记和首屏名片头像，墨夜 / Claude 两套皮肤共用；换头像时用同尺寸正方形 WebP 覆盖这个文件即可（页面按 `object-fit: cover` 裁切）。

## 自定义

### 修改技能条

```html
<li class="meter" style="--v:.90;--d:.15s">
  <div class="meter__label"><span>C# / .NET 8</span><span>90</span></div>
  <div class="meter__track"><span class="meter__fill"></span></div>
</li>
```

`--v` 是 0–1 的小数（进度条用 `scaleX`），`--d` 是动画延迟，右侧数字只是展示值。

### 增加 / 删除作品

- `project project--featured`：整行大卡，左封面右文字
- `project`：两列普通卡
- `project project--wide`：整行横卡（当前未使用）

封面有三种现成写法：

- 大截图：`<div class="project__cover cover--deskpanel"><img class="cover__shot" ...></div>`
- App 图标：`<div class="project__cover cover--zaoba"><img class="cover__icon" ...></div>`
- 纯 CSS 大字母：`.cover__letter`

复制一个 `<article class="project">` 改内容即可；技术标签用 `.tags` 里的 `<li>`。

### 删除区块

同时删掉 `<section id="...">` 和导航里对应的链接。脚本对区块数量没有硬编码。

### 关闭动效

系统开启「减少动态效果」后，滚动显现、打字机、跑马灯、数字滚动都会自动停用；进度条直接显示最终值。

## 部署（不需要云服务器）

纯静态站点，以下任一方式都够用：

### GitHub Pages

1. 新建仓库，把 `index.html`、`404.html`、`styles.css`、`script.js`、`assets/` 推上去
2. Settings → Pages → Source 选 **Deploy from a branch**
3. 分支 `main`，目录 `/ (root)`，保存
4. 一分钟后访问 `https://<用户名>.github.io/<仓库名>/`

> 用户主页仓库必须命名为 `<用户名>.github.io`；`404.html` 会自动生效。

### Cloudflare Pages（国内访问通常更稳）

连接 Git 仓库，构建命令留空，输出目录填 `/`；或用 **Direct Upload** 直接拖文件夹。

### Vercel / Netlify

Framework Preset 选 **Other**，Build Command 留空，Output Directory 填 `.`。

### 国内对象存储

阿里云 OSS / 腾讯云 COS 开启「静态网站托管」，上传 `index.html`、`404.html`、`styles.css`、`script.js` 和 `assets/`，绑定自定义域名并挂 CDN。大陆节点需要域名完成 ICP 备案。

### 什么时候才需要服务器？

登录、数据库、后台管理、服务端渲染、微信生态对接才需要。纯展示页不必买服务器。

## 已实现

- 悬浮胶囊导航、当前区块高亮、滚动后描边与阴影
- 移动端全屏菜单：链接逐条入场，Esc / 点关闭按钮收起，打开时锁定滚动
- 滚动渐显、数字滚动、角色打字机
- 名片聚光与轻微 3D 倾斜（仅精确指针设备）
- 右上角皮肤切换：墨夜 ⇄ Claude Editorial（MicroKit Circle 圆形揭示、图标日月旋转淡入淡出、localStorage 记忆、首次跟随系统配色）
- 复制邮箱（Clipboard API + `execCommand` 兜底）：按钮内 Copy Confirm 反馈，失败时才显示 Toast
- 回到顶部
- 键盘可访问：skip link、focus ring、语义化标题层级
- 打印样式：可另存为 PDF 简版简历
- 404 页、OG / Twitter / JSON-LD、favicon
- 无第三方请求；字体、样式、脚本、项目截图全部本地

## 浏览器支持

最近两年的 Chrome / Edge / Firefox / Safari。`backdrop-filter`、`mask-image` 在旧浏览器上会优雅降级；不支持 View Transitions 的浏览器里皮肤即时切换（图标、颜色、记忆仍生效）；不支持 IE。

## 可以继续扩展

- 博客 / 文章页（迁移到 Astro 或 Next.js）
- 每个作品一个详情页
- 访问统计（Umami / Plausible）——目前页脚写明「无统计、无 Cookie」，加了统计记得同步改页脚

## 说明

`preview/` 里只上传了 README 预览图和分享图模板；目录里另有 `pelican-*` 图片属于别的项目，与本页面无关，未上传。线上地址：<https://dzy1145.github.io/>。
