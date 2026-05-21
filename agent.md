# agent.md

## 项目定位

本项目是 `ZeroErr eRob 110I 机器人关节` 产品上新静态页面。当前版本是纯静态站点，可直接本地预览、公司内网预览或部署到 GitHub Pages。

后续接手原则：不要重做整个网站，不要随意改主结构和主配色。只根据明确需求做局部修改，并在修改后检查桌面端和移动端。

## 项目根目录

```text
/Users/yixiwangmu/Desktop/codex-erob110-erob110-hd-https-rlrtq5k22n6ie
```

## 目录与主要文件

```text
.
├── index.html                         # 主页面入口，包含产品页和 #/specs 参数手册页
├── assets/
│   ├── css/styles.css                 # 全站样式、响应式规则、关系卡动效
│   ├── js/main.js                     # 导航、路由、Hero 图切换、参数手册交互
│   ├── zeroerr-logo.png               # ZeroErr Logo
│   ├── hero-view-main.png             # Hero 主图
│   ├── hero-view-back.png             # Hero 缩略图/背面视图
│   ├── hero-view-top.png              # Hero 缩略图/顶部视图
│   ├── definition-components-diagram.png
│   ├── harmonic-drive-reducer-clean.png
│   ├── communication_module.jpg
│   ├── ecoder35_real.jpg
│   ├── ecoder35h_real.jpg
│   ├── brake_real.jpg
│   ├── app_humanoid.jpg
│   ├── app_cobot.jpg
│   ├── app_special.jpg
│   ├── app_automation.jpg
│   └── images/                        # 备用 SVG/图形资源
├── package.json                       # 本地静态服务命令
├── serve-intranet.sh                  # 公司内网预览脚本
├── deploy-github-pages.sh             # GitHub Pages 辅助部署脚本
├── .github/workflows/pages.yml        # GitHub Pages Actions 工作流
├── .nojekyll                          # GitHub Pages 静态资源兼容文件
├── README.md                          # 项目入口说明
├── MAINTENANCE_GUIDE.md               # 长期维护总规则
├── CONTENT_UPDATE_GUIDE.md            # 内容更新说明
├── DEPLOYMENT_GUIDE.md                # 部署发布说明
├── DESIGN_SYSTEM.md                   # 当前视觉规范
├── CHANGELOG.md                       # 版本记录
├── PROJECT_HANDOFF.md                 # 早期项目交接记录
└── docs/                              # 早期维护资料和参数核对清单
```

## 主要脚本

### 本机预览

```bash
npm run serve
```

等价于：

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

访问：

```text
http://127.0.0.1:8080/
```

### npx serve 预览

```bash
npm run serve:npx
```

### 公司内网预览

```bash
./serve-intranet.sh
```

默认使用：

```text
http://192.168.2.180:8081/
```

如果内网 IP 变化，先查 IP：

```bash
ifconfig | rg "inet "
```

然后指定端口和 IP：

```bash
./serve-intranet.sh 8081 <当前内网IP>
```

### GitHub Pages 辅助部署

```bash
./deploy-github-pages.sh git@github.com:<github-username>/<repo-name>.git
```

自动部署工作流在：

```text
.github/workflows/pages.yml
```

## 数据与内容路径

当前项目没有独立 JSON 或 CMS 数据源。真实内容源在以下文件中：

| 内容 | 位置 |
|---|---|
| 页面结构和主要文案 | `index.html` |
| Hero 标题、副标题、描述和重点参数 | `index.html` 的 `section#overview` |
| 产品定义 | `index.html` 的 `section#components` |
| HarmonicDrive® 说明 | `index.html` 的 `section.relationship` |
| 三张关系卡文案 | `index.html` 的 `.relationship-equation .equation-card` |
| V6 参数表 | `index.html` 的 `section#tech-specs` |
| 速比表 | `index.html` 的 `.ratio-table` |
| V6 版本参数 | `index.html` 的 `.v6-version-table` |
| 参数手册页 | `index.html` 的 `#specs-page` |
| 参数手册交互选项 | `assets/js/main.js` 的 `bindModelConfigurator()` |
| 样式和动效 | `assets/css/styles.css` |
| 图片资源 | `assets/` |

参数修改时必须同时检查：Hero 重点参数、`section#tech-specs` 参数表、`#/specs` 参数手册页和 `assets/js/main.js` 型号配置。

## 结果文件与发布文件

本项目无构建产物目录。可直接部署的结果文件是项目根目录静态文件：

```text
index.html
assets/
.nojekyll
```

如果使用 GitHub Pages Actions，工作流会上传项目根目录 `path: .`。

## 修改后必须检查

### JS 语法检查

```bash
node --check assets/js/main.js
```

### CSS 括号检查

```bash
node -e 'const fs=require("fs"); const css=fs.readFileSync("assets/css/styles.css","utf8"); let n=0; for (const ch of css) { if (ch==="{") n++; else if (ch==="}") n--; if (n<0) throw new Error("extra closing brace"); } if (n!==0) throw new Error("unbalanced braces "+n); console.log("css braces ok");'
```

### 页面检查

- 产品页：`http://127.0.0.1:8080/`
- 参数手册页：`http://127.0.0.1:8080/#/specs`
- Hero 缩略图是否能切换。
- 移动端导航是否能打开。
- 三张关系卡是否为浅色静态展示，动效是否克制。
- 参数表是否列宽均匀、文字居中、无多余指标卡。
- 图片是否加载且不变形。
- 外链按钮是否正确跳转。

## 后续使用说明

### 继续改文案

先读：

```text
CONTENT_UPDATE_GUIDE.md
MAINTENANCE_GUIDE.md
```

主要改：

```text
index.html
```

### 继续改参数

先读：

```text
MAINTENANCE_GUIDE.md
CONTENT_UPDATE_GUIDE.md
CHANGELOG.md
```

主要检查：

```text
index.html
assets/js/main.js
```

不要新增未经技术确认的参数。

### 继续改视觉

先读：

```text
DESIGN_SYSTEM.md
MAINTENANCE_GUIDE.md
```

主要改：

```text
assets/css/styles.css
```

保持简约、克制、高端工业产品官网风格。不要引入过度发光、粒子、无意义装饰或重做整站。

### 继续部署

先读：

```text
DEPLOYMENT_GUIDE.md
README.md
```

主要用：

```text
npm run serve
./serve-intranet.sh
.github/workflows/pages.yml
./deploy-github-pages.sh
```

## 给后续 Codex 的第一句话

```text
请先阅读项目根目录下的 agent.md、README.md、MAINTENANCE_GUIDE.md、CONTENT_UPDATE_GUIDE.md、DESIGN_SYSTEM.md、DEPLOYMENT_GUIDE.md 和 CHANGELOG.md。不要重做整个网站，不要改主结构和主配色，只基于当前 eRob 110I 静态页面做我接下来指定的局部修改。修改后请运行 JS 语法检查和 CSS 括号检查，并提醒我检查桌面端和移动端。
```
