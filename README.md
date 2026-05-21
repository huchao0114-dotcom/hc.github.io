# ZeroErr eRob 110I 产品上新静态页面

## 项目名称

ZeroErr eRob 110I 产品上新静态页面。

## 项目用途

本项目用于维护和发布 ZeroErr eRob 110I 机器人关节产品上新网页。页面面向官网、内网预览、销售资料转发和后续同类产品页面复用。

## 当前页面主题

当前主题为 `eRob 110I 机器人关节`，重点表达：

- eRob 110I 标配 HarmonicDrive® 精密谐波减速机。
- 产品定义、八大核心部件、HarmonicDrive® 与 ZeroErr 关节集成能力关系。
- eRob 110I V6 参数规格。
- 通信、编码器、制动器、应用领域和参数手册页。

## 技术栈

- 纯静态页面：`index.html`
- 样式：`assets/css/styles.css`
- 交互：`assets/js/main.js`
- 静态资源：`assets/`
- 本地服务：Python HTTP Server 或 `npx serve`
- 自动部署入口：`.github/workflows/pages.yml`
- 辅助脚本：`serve-intranet.sh`、`deploy-github-pages.sh`

本项目没有 Vite、React、TypeScript 或打包产物目录。维护时不要按前端工程项目去找 `src/` 或 `dist/`。

## 项目目录结构

```text
.
├── index.html                         # 产品页和 #/specs 参数手册页结构、文案、参数展示
├── assets/
│   ├── css/styles.css                 # 全站视觉样式、响应式、动效
│   ├── js/main.js                     # 导航、锚点、Hero 图切换、参数手册交互
│   ├── zeroerr-logo.png               # Logo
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
│   └── images/                        # 保留的 SVG/备用资源
├── .github/workflows/pages.yml        # GitHub Pages 自动部署工作流
├── deploy-github-pages.sh             # 首次推送/部署到 GitHub Pages 的辅助脚本
├── serve-intranet.sh                  # 公司内网临时预览脚本
├── package.json                       # 静态服务命令
├── PROJECT_HANDOFF.md                 # 项目交接记录
├── README.md                          # 项目入口说明
├── MAINTENANCE_GUIDE.md               # 长期维护总文档
├── CONTENT_UPDATE_GUIDE.md            # 市场/运营内容更新说明
├── DEPLOYMENT_GUIDE.md                # 预览、构建、部署、回退说明
├── DESIGN_SYSTEM.md                   # 当前视觉规范
└── CHANGELOG.md                       # 版本记录
```

## 本地运行方式

方式一，使用项目脚本：

```bash
npm run serve
```

访问：

```text
http://127.0.0.1:8080/
```

方式二，直接用 Python：

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

方式三，使用 `npx serve`：

```bash
npm run serve:npx
```

## 构建方式

当前项目是纯静态页面，没有打包构建步骤。发布内容就是项目根目录中的静态文件。

检查方式：

```bash
node --check assets/js/main.js
```

CSS 基本括号检查：

```bash
node -e 'const fs=require("fs"); const css=fs.readFileSync("assets/css/styles.css","utf8"); let n=0; for (const ch of css) { if (ch==="{") n++; else if (ch==="}") n--; if (n<0) throw new Error("extra closing brace"); } if (n!==0) throw new Error("unbalanced braces "+n); console.log("css braces ok");'
```

## 部署方式入口

- 临时本机预览：`npm run serve`
- 公司内网预览：`./serve-intranet.sh`
- GitHub Pages 自动部署：`.github/workflows/pages.yml`
- GitHub Pages 辅助推送：`./deploy-github-pages.sh <git-remote-url>`

完整说明见 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)。

## 维护文档索引

- [MAINTENANCE_GUIDE.md](MAINTENANCE_GUIDE.md)：长期维护总规则，给同事和 Codex 先读。
- [CONTENT_UPDATE_GUIDE.md](CONTENT_UPDATE_GUIDE.md)：文案、按钮、链接、图片、参数内容怎么改。
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)：本地预览、内网预览、GitHub Pages 发布和回退。
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)：当前视觉风格、颜色、按钮、卡片、响应式规范。
- [CHANGELOG.md](CHANGELOG.md)：版本记录和待确认事项。
