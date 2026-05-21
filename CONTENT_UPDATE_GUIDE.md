# 内容更新指南

本文档面向市场部、产品运营和需要做日常内容维护的同事。只说明“改哪里、怎么检查”，不要求理解完整前端工程。

## 内容修改总原则

- 市场侧可以维护表达方式、标题、按钮文案、应用场景描述。
- 技术参数、精度、扭矩、速比、编码器分辨率、通信能力、制动器能力必须经过技术侧确认。
- 产品名称统一写作 `eRob 110I`。
- HarmonicDrive® 相关名称不要随意改写。
- 改完后必须本地预览，检查桌面端和移动端。

## 内容更新位置表

| 修改内容 | 对应文件 | 修改位置 | 注意事项 |
|---|---|---|---|
| Hero 主标题 | `index.html` | `section#overview` 内 `.hero-copy h1` | 当前为 `eRob 110I 机器人关节`，产品名称要与参数页统一 |
| Hero 副标题 | `index.html` | `.hero-subtitle` | 涉及 HarmonicDrive® 和产品类型，修改前确认技术/品牌表述 |
| Hero 描述正文 | `index.html` | `.hero-desc` | 不要新增未经确认的部件、性能承诺或适用场景 |
| Hero 重点参数 | `index.html` | `.hero-param-grid` | 与 `section#tech-specs` 参数必须一致 |
| Hero 按钮文字 | `index.html` | `.hero-actions a` | 可改文案，但不要删除 `href` |
| 查看完整参数按钮 | `index.html` | `.hero-actions .primary-action` | 当前链接 `#tech-specs`，用于页面内跳转 |
| 配置与型号按钮 | `index.html` | 第二个 `.secondary-action`，`href="#/specs"` | 依赖 JS 路由，不要随意改 `#/specs` |
| 下载图纸按钮 | `index.html` | `下载 2D / 3D 图纸` 链接 | 当前外链为 `https://www.zeroerr.cn/download/77.html?t=1779245619562`，发布前确认是否正式 |
| 获取报价按钮 | `index.html` | `获取报价` 链接 | 当前外链为 `https://www.zeroerr.cn/about/contact-us.html?t=1779245677462` |
| 产品定义文案 | `index.html` | `section#components .definition-copy` | 市场侧可润色，但不能改变产品事实 |
| HarmonicDrive® 模块说明 | `index.html` | `.relationship-heading`、`.relationship-copy` | 涉及品牌历史、技术描述，需品牌/技术确认 |
| 三张关系卡文案 | `index.html` | `.relationship-equation .equation-card` | 当前为纯浅色静态卡，不再是点击交互卡 |
| 三张关系卡标签 | `index.html` | `.equation-tags small` | 标签短词优先，避免换行溢出 |
| 参数表标题 | `index.html` | `section#tech-specs .specs-heading h2` | 当前 `eRob 110I V6 参数规格` |
| 相同点参数表 | `index.html` | `.same-table` | 安装方式、内孔、精度、电气接口等必须技术确认 |
| 速比表 | `index.html` | `.ratio-table` | 当前只保留 `25-100`、`25-120` |
| V6 版本参数 | `index.html` | `.v6-version-table` | 含/不含制动器参数不能混淆 |
| 通信模块文案 | `index.html` | 第一段 `.media-text .copy-block` | 通信协议和接口能力必须技术确认 |
| 编码器模块文案 | `index.html` | 第二段 `.media-text .copy-block` | 精度、20 位等内容必须技术确认 |
| 制动器模块文案 | `index.html` | 第三段 `.media-text .copy-block` | 急停、满负载、无噪音等表述需技术确认 |
| 应用领域文字 | `index.html` | `section#applications article p` | 市场侧可维护，但避免新增未覆盖行业 |
| 应用领域图片 | `assets/` + `index.html` | `assets/app_*.jpg` | 保持同一视觉风格和清晰度 |
| 页脚公司信息 | `index.html` | `.footer` | 电话、邮箱、备案号需行政/官网确认 |
| 型号格式示例 | `index.html` | `.model-format em[data-model-example]` | 尽量保持一行；规格必须技术确认 |
| 型号配置选项 | `assets/js/main.js` | `bindModelConfigurator()` 的 `options`、`meanings` | 与 `#specs-page` 的按钮选项一致 |
| 联系销售按钮 | `index.html` | `.manual-cta a` | 当前外链为 `https://www.zeroerr.cn/about/contact-us.html?t=1779245719825` |

## 图片替换位置

| 图片用途 | 当前文件 | 注意事项 |
|---|---|---|
| Hero 主图 | `assets/hero-view-main.png` | 最好保持同名替换 |
| Hero 缩略图 | `assets/hero-view-back.png`、`assets/hero-view-top.png` | 还要检查缩略图点击切换 |
| 八大核心部件图 | `assets/definition-components-diagram.png` | 保持清晰度和标注可读性 |
| HarmonicDrive® 减速机图 | `assets/harmonic-drive-reducer-clean.png` | 当前右侧无外框，替换后不要带脏底 |
| 通信/编码器/制动器图 | `assets/communication_module.jpg`、`assets/ecoder35_real.jpg`、`assets/ecoder35h_real.jpg`、`assets/brake_real.jpg` | 保持产品真实图风格 |
| 应用图 | `assets/app_humanoid.jpg`、`assets/app_cobot.jpg`、`assets/app_special.jpg`、`assets/app_automation.jpg` | 保持行业场景真实可信 |

## 哪些文案必须经过技术侧确认

所有尺寸、重量、扭矩、速比、转速、电压、精度、编码器分辨率、通信协议、制动器性能、核心部件名称、HarmonicDrive® 减速机能力描述。

## 哪些文案属于市场侧可以维护

标题语气、段落顺序、按钮文字、应用领域名称、非硬参数说明、页面说明中的表达优化。

## 修改完成后自检

- 首页顶部 Hero 是否正常。
- 产品定义与八大核心部件是否对齐。
- HarmonicDrive® 说明模块图片是否无外框、比例自然。
- 三张关系卡是否浅色静态展示，底部标签不拥挤。
- 参数表是否没有多余指标卡，列宽和文字居中正常。
- `#/specs` 参数手册页是否能打开。
- 按钮链接是否正确打开。
- 手机宽度下文字是否溢出。
