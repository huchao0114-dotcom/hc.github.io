# eRob 110I 机器人关节页面维护指南

## 文件职责

- `index.html`：页面内容、模块顺序、参数表、图片引用、链接入口。
- `assets/css/styles.css`：配色、版式、响应式、卡片和表格样式。
- `assets/js/main.js`：移动端菜单、锚点滚动、`#/specs` 路由、进入视口动效。
- `docs/design-spec.md`：设计规范。
- `docs/parameter-confirmation-checklist.md`：技术参数核对清单。

## 修改文案

在 `index.html` 中搜索以下标题即可定位：

- Hero：`eRob 110I 机器人关节`
- 产品定义：`产品定义`
- HarmonicDrive® 关系说明：`HarmonicDrive`
- 核心价值卡片：`极佳的扭矩与关节模组质量比`
- 技术参数：`eRob 110I V6 参数规格`
- 核心部件：`八大核心部件`
- 应用领域：`应用领域`
- 参数手册：`关节型号表示方式`

修改文案时尽量保持参考页的语气：克制、工程化、资料型，不要加入未经确认的性能承诺。

## 修改参数

技术参数集中在 `index.html` 的 `id="tech-specs"` 区域和 `#/specs` 参数手册区域。

修改前先核对 `docs/parameter-confirmation-checklist.md`。未确认参数不要写成确定结论，可以用“待技术确认”或在页面外部清单中保留。

## 修改图片

替换图片时优先覆盖同名文件，这样无需改 HTML：

```text
assets/product_hero.png
assets/hero-view-main.png
assets/hero-view-back.png
assets/hero-view-top.png
assets/zeroerr-logo.png
assets/harmonic-drive-reducer-clean.png
assets/exploded-transparent.png
assets/communication_module.jpg
assets/ecoder35_real.jpg
assets/ecoder35h_real.jpg
assets/brake_real.jpg
assets/app_humanoid.jpg
assets/app_cobot.jpg
assets/app_special.jpg
assets/app_automation.jpg
```

如果新增图片路径，请同步修改 `index.html` 中对应的 `img src`，并在 `docs/design-spec.md` 的资产规范中记录。

## 修改链接

当前链接入口：

- 顶部与页脚 ZeroErr Logo：跳转到公司官网首页 `https://www.zeroerr.cn/`
- Hero `查看完整参数`：跳转到 `#tech-specs`
- Hero `配置与型号`：跳转到 `#/specs`，正式上线前可改为配置与型号页面路径
- Hero `下载 2D / 3D 图纸`、`获取报价`：当前使用 `mailto:sales@zeroerr.com`
- 页脚产品中心：`https://www.zeroerr.cn/eRob/index.html`
- 页脚机器人关节：`https://www.zeroerr.cn/eRob/index.html`
- 页脚编码器：`https://www.zeroerr.cn/eCoder/index.html`
- 页脚产品配件：`https://www.zeroerr.cn/Tools/index.html`
- 页脚公司信息与公司简介：`https://www.zeroerr.cn/about/about-us.html`
- 页脚联系我们：`https://www.zeroerr.cn/about/contact-us.html`
- 参数手册 CTA：`mailto:sales@zeroerr.com`

上线前可替换为正式官网表单、CRM 表单、PDF 下载地址或企业微信入口。

## 本地检查

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

访问：

```text
http://127.0.0.1:8080/
```

## 公司内网预览

项目根目录提供了内网预览脚本：

```bash
./serve-intranet.sh
```

默认监听 `0.0.0.0:8081`。当前主机局域网地址为：

```text
http://192.168.2.180:8081/
```

如需更换端口，可以运行：

```bash
./serve-intranet.sh 8090
```

若 macOS 防火墙提示 Python 接收入站连接，需要选择允许。此方式适合临时内网预览；长期部署建议放到公司内网 Web 服务、NAS 静态站点或 Nginx。

## GitHub Pages 发布

项目已包含 GitHub Pages 工作流：

```text
.github/workflows/pages.yml
```

推送到 GitHub 仓库 `main` 分支后，在仓库 `Settings -> Pages` 中将 Source 设置为 `GitHub Actions`。之后每次推送 `main` 分支都会自动发布。

首次连接远程仓库：

```bash
git remote add origin git@github.com:<github-username>/<repo-name>.git
git push -u origin main
```

也可以使用项目内脚本：

```bash
./deploy-github-pages.sh git@github.com:<github-username>/<repo-name>.git
```

发布地址通常为：

```text
https://<github-username>.github.io/<repo-name>/
```

检查清单：

- 首屏标题为 `eRob 110I 机器人关节`，V6 仅作为参数规格版本出现；
- 顶部导航固定，四个锚点可跳转；
- Hero、参数表、核心部件、应用领域、页脚均完整；
- `index.html#/specs` 可打开参数手册页；
- 所有活跃图片资源正常显示；
- 移动端不会出现文字溢出或横向布局挤压。
