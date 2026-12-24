# DSH-ideal studio 市场上架与版本更新记录

**当前版本**：v1.31.0（2026-12-25）  
**源码仓库**：<https://github.com/xiaokuoluo1993/DSH-ideal-studio>  
**技术包名**：`dsh-theme-liquid-glass`  
**市场条目页**：<https://awesome-dsh-plugin.com/p/xiaokuoluo1993/DSH-ideal-studio/>

## 当前状态

- **公开源码已发布**：GitHub 主分支、`v1.31.0` tag 与该 tag 的 GitHub Release 均已更新；Release 附带预构建包 `dsh-theme-liquid-glass-1.31.0.tgz`，可执行 `dsh plugin --profile web add -w <tarball URL>` 安装。Release 打包自同一份白名单，不含运行状态、凭据或本机伴侣插件。v1.30.0 的「生成完成」提示音、v1.31.0 的查看状态感知动效与东方传统色「明黄」第 12 套主题色均在当前公开线中。
- **市场条目已收录**：项目所有者提交的 awesome-dsh-plugin 收录 PR #23525 已合并，DSH 插件市场目录已出现 DSH-ideal studio 条目（目录 `added` 日期为 2026-12-17）；v1.29.0 的条目更新 PR #24134 已合并。
- **v1.31.0 条目版本更新待上游审核**：`submission/dsh-market.yml` 已更新中英文简介（12 套主题色含明黄、七套音色与独立「生成完成」提示音、失焦/最小化暂停动效与外壳轮询），并将 `tarball` 指向 `v1.31.0` 的固定 Release 预构建包 `dsh-theme-liquid-glass-1.31.0.tgz`。维护者合并并重建目录前，市场页仍显示上一公开版本（v1.29.0）；这属于上游审核与重建周期，不应把提交 PR 当作已经显示新版本。市场详情页正文读取公开 `main` 的 `README.md`，其顶部已新增「更新亮点 · v1.31.0」。

## 市场如何读取版本（2026-12-25 核对）

- DSH 插件市场读取 [`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 的 `data/plugins/xiaokuoluo1993__DSH-ideal-studio.yml`；本主题仓库不能直接写入市场目录。
- 对无 npm 包的 GitHub-only 插件，目录的 `version` 为空，除非条目声明固定版本 Release 的 `.tgz` 附件 `tarball`，且构建端能读取该 tag 的 `package.json` 并匹配清单。只创建 GitHub Release 或只写简介不会让市场显示版本号。
- 因而 v1.31.0 的市场更新是：先发布真实 tag、Release 与 `dsh-theme-liquid-glass-1.31.0.tgz` 附件，再向上游只改自己的一个条目 YAML，补上 `tarball` 与准确的中英文描述。合并并重建后，`version` 应从 Release 的 `package.json` 解析为 `1.31.0`；预览图仍由仓库根与 `screenshots.json` 提供（本版未新增截图）。
- 市场详情正文读取公开 `main` 的 `README.md`（上游在构建时缓存），版本更新摘要来自最新 Release 正文（上限 4KB）与近 5 条提交；因此 README 顶部的「更新亮点」与 Release 说明开头的亮点会直接出现在详情/更新内容里。
- 上游规则可能变化，提交前重读 [contributing.md](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)。不要把 .zip 或本机路径写入 `tarball`，不要把 PAT 或本机状态写进 YAML 或日志。

## 发版步骤

1. 在主题根运行 `node tools/check.mjs`，确认版本同步、原创图标、语言包、预览与快照一致性；`node tools/version.mjs list` 确认六槽回档。
2. 在仓库外运行 `pnpm pack --pack-destination <外部目录>` 生成 `dsh-theme-liquid-glass-1.31.0.tgz`，解包后再运行一次 `node tools/check.mjs`；不要把打包临时目录或 Release 附件提交进源码仓库。
3. 按 `package.json` 的 `files` 白名单同步当前可运行副本到公开仓库（保留公开仓库已发布的历史快照），提交并推送主分支，打 `v1.31.0` tag，创建 GitHub Release 并上传同一个 `.tgz` 附件。
4. fork [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，从最新 `main` 建分支，只编辑 `data/plugins/xiaokuoluo1993__DSH-ideal-studio.yml`；PR 的 `tarball` 必须与已上传附件 URL 完全一致。
5. 等待自动检查与维护者审核；合并并重建目录后，再核对市场条目的 `version`、简介、安装命令、预览与页面可达性。

## 提交要点

- 条目 `name`、`url`、`category: theme`、`icon` 与公开仓库保持一致；图标必须是公开可访问的 512 PNG。
- 功能描述只写已交付的主题能力：12 套主题色（含东方明黄）、7 组经母带处理的 Web Audio 提示音（6 组自然音色 + 钢琴 · 重低音）、任务失败音、并行任务专用双声、区别于主任务完成的「生成完成」独立提示音、统一状态玻璃胶囊、本地回档、失焦/最小化暂停动效与外壳轮询、宿主采样 8 秒租约、Windows 实测。不要写成本地伴侣插件的绘图/视频/训练/云协同能力。
- 许可证 MIT；主题可关闭、无遥测、无云端账号接管、无音频素材或外部字体依赖。公开仓库只包含主题界面层。
- 当前本机证据：静态检查 145 项通过（含 6 个本地快照、8 张精选预览），`node --check client.js`、`node --check host.js` 通过，宿主采样器离线测试 3 项通过；明黄已在真实 DSH 窗口验证。历史 v1.29.0 钢琴离线渲染覆盖 7 套 × 8 种 = 56 个提示音，无削波、无异常。未做重载后的真实宿主租约实测、真实最小化窗口资源测量、真人听感验收或真实 GPU 生成触发的实时听测；本版未新增截图，预览仍是 v1.27–v1.29.0 的三张真实窗口图。

**只有获得真实远端仓库、Release、PR 或市场条目回执，才能把对应状态写成已发布或已显示新版本；审核中的更新要如实说明待审核。**
