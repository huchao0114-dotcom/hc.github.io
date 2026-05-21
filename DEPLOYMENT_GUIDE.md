# 部署与预览指南

本项目是纯静态页面，没有构建产物目录。部署时发布项目根目录下的静态文件即可。

## 1. 本地如何启动

进入项目根目录：

```bash
cd /Users/yixiwangmu/Desktop/codex-erob110-erob110-hd-https-rlrtq5k22n6ie
```

使用项目脚本：

```bash
npm run serve
```

访问：

```text
http://127.0.0.1:8080/
```

也可以直接运行：

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

## 2. 如何构建

当前不需要构建。项目没有 `dist/`、`build/` 或打包流程。发布文件就是 `index.html`、`assets/`、`.nojekyll` 和必要配置文件。

## 3. 如何预览构建结果

因为没有构建步骤，本地预览就是最终静态结果。

```bash
node --check assets/js/main.js
```

```bash
node -e 'const fs=require("fs"); const css=fs.readFileSync("assets/css/styles.css","utf8"); let n=0; for (const ch of css) { if (ch==="{") n++; else if (ch==="}") n--; if (n<0) throw new Error("extra closing brace"); } if (n!==0) throw new Error("unbalanced braces "+n); console.log("css braces ok");'
```

然后访问产品页 `http://127.0.0.1:8080/` 和参数手册页 `http://127.0.0.1:8080/#/specs`。

## 4. 如何部署到当前使用的平台或服务器

### 公司内网临时预览

项目提供脚本：

```bash
./serve-intranet.sh
```

默认端口是 `8081`，默认 HOST 是 `192.168.2.180`。如果当前电脑内网 IP 变化，使用：

```bash
ifconfig | rg "inet "
./serve-intranet.sh 8081 <当前内网IP>
```

### GitHub Pages

工作流文件：`.github/workflows/pages.yml`。确认仓库 `Settings -> Pages -> Build and deployment -> Source` 选择 `GitHub Actions`，然后推送到 `main` 分支。

首次推送可用：

```bash
./deploy-github-pages.sh git@github.com:<github-username>/<repo-name>.git
```

## 5. 发布前检查清单

- `assets/js/main.js` 语法检查通过。
- `assets/css/styles.css` CSS 括号检查通过。
- 桌面端查看：首页、产品定义、HarmonicDrive® 关系卡、参数表、应用领域、页脚。
- 移动端查看：导航菜单、Hero、卡片单列、参数表换行。
- `#/specs` 参数手册可打开并可返回产品页。
- Hero 三张缩略图切换正常。
- 外链按钮正常：下载图纸、获取报价、联系销售。
- 图片没有 404、模糊、变形或裁切错误。
- 参数已由技术侧确认。

## 6. 发布后检查清单

- 正式地址可访问。
- 浏览器无明显缓存旧版。
- 桌面端和移动端主要模块显示一致。
- `#/specs` 深链接可直接访问。
- GitHub Actions 没有失败。
- 内网同事或外部同事可按预期访问。

## 7. 如果页面没有更新，应该检查什么

检查访问地址、端口、本地服务所在目录、浏览器缓存、GitHub Actions 状态、Pages Source 是否为 GitHub Actions、是否推送到 `main` 分支。

## 8. 如果图片丢失，应该检查什么

检查图片是否存在于 `assets/`，`index.html` 中 `src` 拼写是否一致，文件名大小写是否一致，图片是否放在错误目录。

## 9. 如果样式错乱，应该检查什么

检查 `assets/css/styles.css` 是否保存成功，CSS 是否有括号错误，是否新增了覆盖范围过大的选择器，是否改坏 `@media (max-width: 980px)` 或 `@media (max-width: 640px)`。

## 10. 如何回退到上一版

如果项目在 Git 仓库中：

```bash
git log --oneline
git revert <commit-id>
git push
```

如果只是本地文件，恢复上一版的 `index.html`、`assets/css/styles.css`、`assets/js/main.js` 和相关图片后重新检查并部署。不要使用 `git reset --hard` 回退用户未备份的修改，除非项目负责人明确要求。
