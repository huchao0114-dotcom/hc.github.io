# 长期维护指南

本文档是本项目最重要的长期维护总文档。后续重新打开项目、交给同事、交给 Codex 或发布新产品页面时，请先阅读本文档，再阅读 `CONTENT_UPDATE_GUIDE.md`、`DESIGN_SYSTEM.md` 和 `DEPLOYMENT_GUIDE.md`。

## 1. 日常维护原则

- 不要重做整个网站。
- 不要随意改主结构和主配色。
- 不要新增未经技术确认的参数。
- 产品名称、参数、文案必须统一。
- 参数修改必须优先改数据源，不要只改页面展示层。
- 图片替换必须保持尺寸、比例、命名和清晰度。
- 每次修改后必须检查桌面端和移动端显示。
- 页面当前是纯静态项目，不要引入 React/Vite/构建系统，除非项目负责人明确决定重构。
- 修改尽量小步进行，完成后立即刷新 `http://127.0.0.1:8080/` 检查。

## 2. 哪些文件负责页面结构

| 内容 | 文件 | 说明 |
|---|---|---|
| 产品首页结构 | `index.html` | `#product-page` 内部，包括 Hero、产品定义、HarmonicDrive® 关系、参数、应用、页脚 |
| 参数手册页结构 | `index.html` | `#specs-page` 内部，通过 `#/specs` 显示 |
| GitHub Pages 工作流 | `.github/workflows/pages.yml` | 静态文件上传到 GitHub Pages |
| 临时内网服务 | `serve-intranet.sh` | 绑定内网 IP 和端口 |
| GitHub 首次部署脚本 | `deploy-github-pages.sh` | 初始化 git、提交并推送 main 分支 |

## 3. 哪些文件负责文案

主要文案在 `index.html`。

重点位置：

- Hero 标题、副标题、描述：`section#overview` 的 `.hero-copy`
- 产品定义：`section#components` 的 `.definition-copy`
- HarmonicDrive® 说明：`section.relationship` 的 `.relationship-heading`、`.relationship-copy`
- 三张关系卡：`.relationship-equation .equation-card`
- 通信、编码器、制动器说明：后续 `.media-text` 模块
- 应用领域：`section#applications`
- 页脚公司信息：`.footer`
- 参数手册页：`#specs-page`

## 4. 哪些文件负责参数

参数当前没有独立 JSON 数据源，真实数据源分布如下：

| 参数内容 | 数据源位置 | 注意 |
|---|---|---|
| Hero 重点参数 | `index.html` 的 `.hero-param-grid` | 首页顶部展示，和参数表必须一致 |
| V6 参数规格 | `index.html` 的 `section#tech-specs` | 当前页面主要参数源 |
| 速比表 | `index.html` 的 `.ratio-table` | 目前只保留 `25-100`、`25-120` |
| V6 版本参数 | `index.html` 的 `.v6-version-table` | 含制动器/不含制动器以行文案表达 |
| 参数手册型号选项 | `assets/js/main.js` 的 `bindModelConfigurator()` | 影响 `#/specs` 交互选择和当前型号 |
| 参数手册展示文案 | `index.html` 的 `#specs-page` | 与 JS 选项含义必须统一 |

原则：参数修改必须优先改真实数据源。当前项目的数据源就是 `index.html` 参数表和 `assets/js/main.js` 型号配置，不要只通过 CSS 隐藏或覆盖展示文字。

## 5. 哪些文件负责图片资源

图片在 `assets/`。

| 用途 | 当前文件 |
|---|---|
| Logo | `assets/zeroerr-logo.png` |
| Hero 主图 | `assets/hero-view-main.png` |
| Hero 缩略图 | `assets/hero-view-back.png`、`assets/hero-view-top.png` |
| 八大核心部件图 | `assets/definition-components-diagram.png` |
| HarmonicDrive® 减速机图 | `assets/harmonic-drive-reducer-clean.png` |
| 通信模块图 | `assets/communication_module.jpg` |
| 编码器图 | `assets/ecoder35_real.jpg`、`assets/ecoder35h_real.jpg` |
| 制动器图 | `assets/brake_real.jpg` |
| 应用图 | `assets/app_humanoid.jpg`、`assets/app_cobot.jpg`、`assets/app_special.jpg`、`assets/app_automation.jpg` |

替换图片时：保持文件名不变最安全；如果必须改名，同时修改 `index.html` 中对应 `src`；保持透明背景图的透明度；Hero 三张图建议保持同一产品角度体系、同一清晰度。

## 6. 哪些文件负责样式

所有样式集中在 `assets/css/styles.css`。

当前主要样式模块：

- `:root`：颜色、字体、半径、动效曲线变量
- `.site-header`：固定导航
- `.hero`、`.hero-shell`、`.hero-param-card`、`.hero-thumbs`：首屏
- `.definition-shell`：产品定义与八大核心部件
- `.relationship-*`、`.equation-*`：HarmonicDrive® 说明和三张关系卡
- `.specs-table`、`.v6-spec-*`、`.ratio-*`、`.spec-row`：参数表
- `.media-text`：通信、编码器、制动器模块
- `.applications`：应用领域
- `.manual-*`、`.model-*`：`#/specs` 参数手册页
- `@media (max-width: 980px)`、`@media (max-width: 640px)`：响应式规则

## 7. 哪些地方不能随便改

- `index.html` 头部的 CSS/JS 引用：`assets/css/styles.css`、`assets/js/main.js`
- `#product-page` 和 `#specs-page` 的切换结构：由 `assets/js/main.js` 的 `syncRoute()` 控制
- `#/specs` 路由：销售/参数说明入口依赖它
- Hero 缩略图的 `data-hero-thumb`、`data-src`、`data-alt`
- 参数手册的 `data-model-configurator`、`data-model-token`、`data-model-option`、`data-model-meaning`
- `.github/workflows/pages.yml` 的上传路径 `path: .`
- `serve-intranet.sh` 的默认 HOST，需要和当前电脑内网 IP 匹配
- 页面主色 `--blue: #2563eb` 和整体白底简约风格

## 8. 修改前检查清单

- 明确修改类型：文案、参数、图片、链接、样式、部署。
- 先读 `README.md`、本文件、`CONTENT_UPDATE_GUIDE.md`、`DESIGN_SYSTEM.md`。
- 参数修改先确认来源：技术规格书、官网、技术侧确认记录。
- 图片替换先确认尺寸、比例、清晰度、背景是否一致。
- 链接修改先确认是否是正式链接，而不是带临时参数的测试链接。
- 如果交给 Codex，先说明“不要重做网站，只做指定局部修改”。

## 9. 修改后检查清单

运行语法检查：

```bash
node --check assets/js/main.js
```

CSS 括号检查：

```bash
node -e 'const fs=require("fs"); const css=fs.readFileSync("assets/css/styles.css","utf8"); let n=0; for (const ch of css) { if (ch==="{") n++; else if (ch==="}") n--; if (n<0) throw new Error("extra closing brace"); } if (n!==0) throw new Error("unbalanced braces "+n); console.log("css braces ok");'
```

视觉检查：

- 桌面端：宽屏下 Hero、产品定义、关系卡、参数表、应用卡是否正常。
- 移动端：菜单是否能打开，文字是否溢出，卡片是否单列，按钮是否换行合理。
- `#/specs`：型号手册页是否能进入、返回产品页是否正常。
- Hero 缩略图：点击三张缩略图是否能切换主图。
- 外链按钮：下载图纸、获取报价、联系销售是否跳转正确。
- 图片：是否加载、是否变形、是否过大或过模糊。

## 10. 常见问题排查

| 问题 | 优先检查 |
|---|---|
| 页面打不开 | 本地服务是否启动；端口是否被占用；访问地址是否正确 |
| 内网同事打不开 | `serve-intranet.sh` 的 HOST 是否是当前内网 IP；macOS 防火墙是否允许 Python 入站 |
| 图片丢失 | `index.html` 的 `src` 路径是否存在于 `assets/`；文件名大小写是否一致 |
| 样式错乱 | `assets/css/styles.css` 是否有未闭合括号；是否新增了覆盖范围过大的选择器 |
| 点击缩略图无效 | `assets/js/main.js` 是否语法错误；`data-hero-thumb` 和 `data-src` 是否保留 |
| `#/specs` 不显示 | `#specs-page` 是否仍存在；`syncRoute()` 是否被改坏 |
| 参数不一致 | 同时检查 Hero 参数、`#tech-specs` 参数表、`#/specs` 手册文案和 JS 配置 |
| GitHub Pages 不更新 | Actions 是否执行成功；Pages Source 是否选择 GitHub Actions；浏览器是否缓存旧页面 |

## 11. 新窗口继续让 Codex 修改时应该先读哪些文件

建议第一句话：

```text
请先阅读项目根目录下的 README.md、MAINTENANCE_GUIDE.md、CONTENT_UPDATE_GUIDE.md、DESIGN_SYSTEM.md、DEPLOYMENT_GUIDE.md 和 CHANGELOG.md。不要重做整个网站，不要改主结构和主配色，只基于当前 eRob 110I 静态页面做我接下来指定的局部修改。修改后请运行 JS 语法检查和 CSS 括号检查，并提醒我检查桌面端和移动端。
```
