# DSH-ideal studio 上架提交单

**版本**：v1.24.0  
**源码仓库**：<https://github.com/xiaokuoluo1993/DSH-ideal-studio>  
**状态**：v1.24.0 已发布到公开 GitHub 仓库与 Release；插件市场收录申请须通过上游自动检查和维护者审核，合并后才算收录。

> 2026-12-16 对照了收录仓库当前的 [contributing.md](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)。市场没有直接上传文件的“发布按钮”：先把插件公开到 GitHub，再向收录仓库提交一个新增 YAML 的 PR。规则可能更新，提交前再看一眼上游贡献指南。

## 1. 发布身份与目标

- GitHub 所有者：`xiaokuoluo1993`。
- 公开仓库：`https://github.com/xiaokuoluo1993/DSH-ideal-studio`。
- 发布使用项目所有者授权的 GitHub CLI 登录；不要把 PAT、密码或 OAuth token 写进 YAML、命令输出或仓库。

## 2. 开源仓库

1. 在 GitHub 创建公开仓库 **DSH-ideal-studio**，不要用旧包名作为市场品牌；本地技术包名保持 `dsh-theme-liquid-glass`。仓库根目录应直接是 `package.json` 所在目录：解压发布归档后，把 `dsh-theme-liquid-glass/` 里的内容作为仓库根内容上传，不要多套一层目录。
2. 只提交发布白名单里的文件（归档内已经按白名单筛好）：运行文件、LICENSE、README/CHANGELOG/MARKET/docs、locale、assets 新图标、六槽 versions、tools、submission、screenshots.json、三张干净 preview。不要提交本地运行状态 `hotkey.json`、`accent.json`、`summon.signal`、日志、探针或 node_modules。
3. 仓库 topics 至少包含 `dsh-plugin`；可加 `deepseek-harness`、`theme`、`designer-workbench`。仓库 About 可用：“DSH-ideal studio — a local-first designer workbench interface layer for DeepSeek Harness.”
4. 打 tag `v1.24.0`，创建 GitHub Release，附件放 `release/DSH-ideal-studio-v1.24.0.zip` 与 `release/DSH-ideal-studio-v1.24.0.zip.sha256`。包内已有 `dsh.bundle` 清单、`cordis.patch.yml` 和 `exports`，可从公开源码安装；npm 是可选加分项，不发布 npm 不影响市场收录。**不要把 `.zip` 填进条目的 `tarball:` 字段**；该字段只接受 GitHub Release 上的 `.tgz`，不发预构建包就省略它。
5. 核对仓库根 `assets/icon-512.png` 可通过 `https://raw.githubusercontent.com/xiaokuoluo1993/DSH-ideal-studio/main/assets/icon-512.png` 访问；README 与 `screenshots.json` 中列出的三张预览位于仓库根，默认分支为 `main`。

## 3. 市场提交

1. `submission/dsh-market.yml` 已填真实仓库 URL 与名称，仅保留数据字段、不带模板注释；`description.en` / `description.zh` 各是一行并描述真实功能，`icon` 用原创 512 PNG 的 raw URL（位图，SVG 不被收录为市场卡片图标）。
2. fork [`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，在其 `main` 新建分支，只新增一个文件：
   `data/plugins/xiaokuoluo1993__DSH-ideal-studio.yml`。
   文件名必须与仓库 URL 推导的 slug 一致，`name` 写 `xiaokuoluo1993/DSH-ideal-studio`，`category` 为 `theme`。PR 只应新增这一个条目，不改 README 或别人的条目。
3. 官方收录要求（本次查阅）：仓库真实可用并声明 `dsh.bundle`、公开仓库创建满 **1 天**、有 `dsh-plugin` topic、描述准确且积极维护；CI 检查格式与仓库门槛，维护者会读源码，合并后才算收录成功。仓库新建不足一天时等满足后再提交，不绕过检查。
4. 提交 PR 时简要附上：Windows DSH 实测说明、v1.24.0 遮挡修复验证、MIT、主题为可关闭的纯界面层且无遥测、公开仓库与 Release 链接、原创图标和三张预览。PR 通过 CI 不等于审核通过或已上架，最终以维护者合并结果为准。

## 4. 验收证据（本地）

- `release/VALIDATION.md`：静态断言、预览文件、真实窗口测试。
- `release/DSH-ideal-studio-v1.24.0.zip`：完整开源发布归档。
- `release/DSH-ideal-studio-v1.24.0.zip.sha256`：压缩包摘要。
- `dsh-theme-liquid-glass/screenshots.json`：由市场价格展示使用的三张公开预览。

**只有获得真实远端仓库 / PR / Release URL 或市场条目回执时，才能把状态改为已上传或已上架。**
