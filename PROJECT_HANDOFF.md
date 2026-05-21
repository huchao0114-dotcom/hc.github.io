# 项目交接说明｜eRob 110I 产品上新网页

## 1. 项目概述

项目名称：eRob 110I 产品上新网页

当前网页主题：eRob 110I 机器人关节产品发布 / 上新页面。

当前页面主要目标：展示标配 HarmonicDrive® 精密谐波减速机的直筒 I 型机器人关节，说明产品定义、核心价值、V6 参数规格、配置与型号入口、应用场景和官网关联。

当前项目是一个可本地部署、可维护的纯静态网页项目，用于展示标配 HarmonicDrive® 精密谐波减速机的直筒 I 型机器人关节。

页面修改原则：
- 保留现有网站结构、配色和整体设计风格。
- 在现有基础上根据上级意见修改。
- 不允许重新生成一个完全不同的新页面。
- 不允许新增未经确认的技术参数。
- 所有产品名称、参数、模块文案必须保持一致。

## 2. 当前产品主信息

主标题：
eRob 110I 机器人关节

副标题：
标配 HarmonicDrive® 精密谐波减速机的直筒 I 型机器人关节

核心描述：
eRob 110I 将 HarmonicDrive® 谐波减速机、无框力矩电机、双绝对值编码器、制动器、驱动器与传感系统集成于紧凑关节空间内，为机器人及自动化系统提供稳定、精确、可靠、高效的机器人关节解决方案。

## 3. 页面模块结构

当前主页面模块以 `index.html` 中实际结构为准：

1. Hero 首屏模块：`#overview`
2. 产品定义模块：`#components.product-definition`
3. HarmonicDrive® 与 eRob 110I 关系说明模块：`.relationship`
4. 产品优势卖点模块：`.feature-cards`
5. 技术参数 / V6 参数规格模块：`#tech-specs`
6. 通信接口图文模块：`.media-text`
7. 双绝对值编码器图文模块：`.media-text`
8. 摩擦制动器图文模块：`.media-text`
9. 应用领域模块：`#applications`
10. 页脚官网信息与外链模块：`.footer`
11. 配置与型号 / 参数手册页面：`#/specs`

## 4. 核心文件说明

- `index.html`：页面主入口，包含产品上新页主体、页脚、以及 `#/specs` 参数手册 / 配置与型号页面结构。
- `assets/css/styles.css`：全局样式、响应式布局、浅色工业科技视觉规范、模块线框、动效和移动端适配。
- `assets/js/main.js`：前端交互逻辑，包括路由切换、导航状态、移动端菜单、Hero 图片切换、滚动动效、视差效果和配置型号选择逻辑。
- `assets/zeroerr-logo.png`：页面 Header 与 Footer 使用的 ZeroErr 品牌 logo。
- `assets/hero-view-main.png`、`assets/hero-view-back.png`、`assets/hero-view-top.png`：Hero 首屏主图与缩略图图片资源。
- `assets/definition-components-diagram.png`：产品定义模块中的八大核心部件示意图。
- `assets/harmonic-drive-reducer-clean.png`：HarmonicDrive® 与 eRob 110I 关系说明模块中的减速机图片。
- `assets/communication_module.jpg`：通信接口模块图片。
- `assets/ecoder35_real.jpg`、`assets/ecoder35h_real.jpg`：编码器相关模块图片。
- `assets/brake_real.jpg`：摩擦制动器模块图片。
- `assets/app_humanoid.jpg`、`assets/app_cobot.jpg`、`assets/app_special.jpg`、`assets/app_automation.jpg`：应用领域模块图片。
- `README.md`：项目基础说明与本地运行方式。
- `docs/design-spec.md`：设计规范与视觉维护说明。
- `docs/maintenance-guide.md`：后续文案、参数、图片维护指南。
- `docs/parameter-confirmation-checklist.md`：参数确认与技术侧校对清单。
- `package.json`：静态服务辅助脚本。
- `serve-intranet.sh`：用于绑定本机内网 IP 并向公司内网提供预览访问。
- `deploy-github-pages.sh`：GitHub Pages 部署辅助脚本。

## 5. 当前运行方式

本项目是纯静态项目，不需要构建即可运行。

本机预览：

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

访问：

```text
http://127.0.0.1:8080/index.html
```

如果端口 `8080` 被占用，可使用：

```bash
python3 -m http.server 8081 --bind 127.0.0.1
```

访问：

```text
http://127.0.0.1:8081/index.html
```

公司内网预览可使用：

```bash
./serve-intranet.sh
```

或指定端口与内网 IP：

```bash
./serve-intranet.sh 8081 <本机内网 IP>
```

同事访问格式：

```text
http://<本机内网 IP>:8081/index.html
```

也可以使用 Node 静态服务：

```bash
npx serve . -l 8080
```

## 6. 项目目录结构

```text
.
├── index.html
├── README.md
├── PROJECT_HANDOFF.md
├── package.json
├── serve-intranet.sh
├── deploy-github-pages.sh
├── docs/
│   ├── design-spec.md
│   ├── maintenance-guide.md
│   └── parameter-confirmation-checklist.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    ├── images/
    ├── zeroerr-logo.png
    ├── hero-view-main.png
    ├── hero-view-back.png
    ├── hero-view-top.png
    ├── definition-components-diagram.png
    ├── harmonic-drive-reducer-clean.png
    ├── communication_module.jpg
    ├── ecoder35_real.jpg
    ├── ecoder35h_real.jpg
    ├── brake_real.jpg
    ├── app_humanoid.jpg
    ├── app_cobot.jpg
    ├── app_special.jpg
    └── app_automation.jpg
```

## 7. 目前已经完成的修改

- 页面主体已从早期 HD 系列表述统一调整为 eRob 110I 机器人关节产品上新页。
- Hero 首屏已按当前方向调整为产品发布页结构，包含主标题、副标题、核心描述、重点参数、CTA 按钮和产品图片缩略图切换。
- Header 与 Footer 已替换为 ZeroErr logo 图片，并保留官网关联入口。
- 已增加产品定义模块，用于解释机器人关节是什么，以及标准化关节模组的交付价值。
- 已增加 HarmonicDrive® 与 eRob 110I 关系说明模块，表达高品质减速机与 ZeroErr 关节模组集成能力的关系。
- 参数模块已聚焦 eRob 110I V6 参数规格，并保留 V6 参数展示。
- 减速比相关展示已按当前方向保留 `25-100` 与 `25-120`。
- `#/specs` 页面已存在配置与型号展示和部分可点击选择逻辑。
- 页面已加入滚动出现、Hero 图片切换、轻量视差等克制动效。
- 应用领域、通信接口、编码器、制动器、页脚等模块已保留在当前页面内。

## 8. 仍需继续修改的问题

以下问题来自最近几轮反馈，下一窗口继续接手时优先处理：

1. Hero 主图与缩略图比例仍需继续协调：主图需要稍微小一点，缩略图需要稍微大一点，并保持整体分布稳定。
2. HarmonicDrive® 与 ZeroErr 关系说明模块需要改成浅色视觉，并按照当前网页浅色设计语言重新视觉化，整体分布要更均匀，文字不要偏左。
3. 参数表列宽需要继续调整为居中、均匀分布，避免左侧过重和右侧空白。
4. “输出端编码器分辨率”相关数值已被反馈需要处理。技术侧已确认“20”的数值应删除，下一步修改时应只删除该未确认值，其他内容不变。
5. `#/specs` 配置与型号逻辑需要进一步对齐 ZeroErr 官网 eRob110 页面：不同外径、结构、减速比、制动器、编码器、通孔、通信、扭矩传感器之间的可选 / 置灰 / 锁定关系仍需完善。
6. 官网反馈中提到高精度与带扭矩传感器存在锁定逻辑，下一步应在不新增未经确认参数的前提下完善交互。
7. 移动端和桌面端均需再次检查，尤其是 Hero、参数表、配置选择器的排版。

## 9. 重要注意事项

- 当前用户明确要求：不要重做整个网站，只在现有基础上继续修改。
- 页面风格应继续保持简约、克制、高端工业产品官网气质。
- 当前整体方向为浅色白底、细线框、低装饰、产品图主导。
- 不要新增粒子背景、夸张渐变、过度发光、玻璃拟态或明显 AI 感装饰。
- 不要把 HarmonicDrive® 做成单独品牌宣传页，页面主体必须仍然是 ZeroErr 的 eRob 110I 机器人关节。
- 参数必须来自当前代码、技术确认或可靠来源；不允许凭印象补参数。
- 如果需要对照官网数据，应优先参考用户指定链接：`https://www.zeroerr.cn/eRob/eRob110.html?t=1778838556880`。

## 10. 不允许随意修改的内容

- 不要把产品主名称改成 `eRob HD 系列`、`HD 机器人关节`、`HarmonicDrive 关节` 或 `HarmonicDrive 联名款`。
- 不要把主标题改成只强调 V6 的名称；V6 只能作为参数版本或配置版本出现。
- 不要把按钮“配置与型号”改回“咨询选型”。
- 不要删除当前项目中的图片、脚本、样式和文档文件。
- 不要重构目录结构。
- 不要改动官网链接逻辑，除非用户明确指定新的目标 URL。
- 不要新增未经确认的技术参数、性能承诺或竞品对比话术。

## 11. 下一步建议修改顺序

1. 先处理用户最新明确反馈：Hero 主图 / 缩略图尺寸协调。
2. 再处理 HarmonicDrive® 与 ZeroErr 关系说明模块：改为浅色版视觉，增加克制图标，均匀分布。
3. 调整参数表列宽：三列居中、宽度均匀、内容不偏左。
4. 删除“输出端编码器分辨率”中被确认需要删除的 `20` 数值，其他内容保持不变。
5. 对照 ZeroErr 官网 eRob110 页面完善 `#/specs` 配置与型号选择逻辑，包括可选项置灰和锁定逻辑。
6. 做一次桌面端与移动端浏览器预览检查。
7. 最后同步更新 `docs/maintenance-guide.md` 或 `docs/parameter-confirmation-checklist.md` 中相关说明。

## 12. 当前保存状态

本轮任务仅新增本交接文档，未继续修改网页内容、样式或脚本。

已核对当前项目目录下存在：
- 网页入口：`index.html`
- 样式：`assets/css/styles.css`
- 交互脚本：`assets/js/main.js`
- 图片资源：`assets/`
- 项目说明：`README.md`
- 维护文档：`docs/`
- 本地 / 内网预览脚本：`serve-intranet.sh`

当前项目文件均为普通静态文件，已保存在项目目录中。新窗口接手时，优先阅读本文件，再根据最新用户反馈继续修改。
