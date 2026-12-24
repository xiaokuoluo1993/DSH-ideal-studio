# DSH-ideal studio 同步与发布

本文件给维护者使用。产品名只写成 **DSH-ideal studio**；`dsh-theme-liquid-glass` 是不得随意改名的包 / profile / 快照兼容标识。

## 单一事实来源

1. **实际运行的主题目录**是唯一开发源：`dsh-theme-liquid-glass/`。不要另建一份无法运行的文档样例当作源码。
2. 运行界面在 `client.js` 的 `STYLE` 中注入样式；`host.js` 提供版本、主题色、听感偏好和回档/路由控制。
3. 界面版本动态来自 `versions/manifest.json` 的 `current`。`client.js` 的版本兜底与 `// build` 标记仍应与 `package.json` 同步，避免 host 版本信息尚未加载时出现旧版本号或源码难以辨识。
4. 开源包是工作目录的可运行副本。密钥、`hotkey.json`、`summon.signal`、聊天/缓存、`.dsh-design/` 探针和临时截图绝不进入发布包。

## 每次界面改动的步骤

1. **看现状**：读取当前 `versions/manifest.json` 与 `package.json`，确认是同一发布线；不要复用已经存在的版本目录。
2. **改界面**：编辑实际运行目录的 `client.js`。稍等热重载，看真实 DSH 窗口截图；颜色、注意力和动画结论不能只凭代码推断。
3. **验交互**：除静态画面，至少验证受影响的状态（默认、hover、固定、键盘焦点、关闭），以及邻近浮层是否被新层级反向遮挡。
4. **定版本**：确定新 `x.y.z`，更新 `package.json.version`、`client.js` 中的所有兜底版本号与 `// build`。界面发布版号、manifest current、npm/package 与 README 顶部必须一致。
5. **留快照**：`node tools/version.mjs backup "说明" --version x.y.z`。不带 `--version` 时只自动升 patch。脚本会同步 package 版本，写入 manifest 并把目录裁剪到当前 + 前五个。回档前也会先备份；`restore <version>` 覆盖运行文件并把 current 指回该版本。
6. **跑校验**：`node tools/check.mjs` 必须全绿。它检查版本、元数据、语言包、原创图标、快照与源码一致性。
7. **再验当前界面**：确认底部显示的版本号已变，受影响浮层仍正常；保存一张更新后的干净预览到插件根目录。
8. **推上游开源**：只提交发布文件到 GitHub 主分支，打 `v<version>` tag，写 Release 说明。上传凭据只由仓库所有者在本机注入，不写进仓库或日志。
9. **同步市场**：DSH 市场通过 GitHub 仓库收录插件；上架后也应让市场条目版本与 GitHub tag、npm 包/Release 的版本一致。若上游要求改版本或市场页副标题，提交同一个版本，不另造一个仅市场可见的版本号。
10. **同步文档**：更新 `CHANGELOG.md`、`MARKET.md`、本文件的当前状态；确认中文/英文简介与真实功能相符。

### 同步检查点

- 新 UI 是否只在 DSH 中改动，却忘了 `dsh-theme-liquid-glass` 发布副本与 GitHub 上游？
- 是否更新了显示版本、manifest、package 与 changelog，却只改了其中一个？
- 新功能是否真的本地可用？不要把规划中的出图、绘图或云同步写进“已有功能”。
- 是否新增外链脚本、字体 CDN、遥测或需要登录的服务？本插件默认不引入。
- 是否删除或重命名旧的 icon-180.png、路由或包名？它们可能被旧快照使用，只做加法或明确迁移。

## 市场资料位置

- 运行中的简介：[locale/en.json](../locale/en.json)、[locale/zh.json](../locale/zh.json)；Plugin Manager 读 `meta.title` 与 `meta.description`。
- 更长对照说明：[README.md](../README.md) 与 [docs/EN.md](EN.md)。
- 上架表单草稿：`submission/dsh-market.yml`；提交流程见 `submission/SUBMISSION.md`。
- 图标：`assets/icon.svg` 是原创的渐变上下文环 + 玻璃透镜，透明 36×36 画布，无文字；`assets/icon-512.png` 是从同一图形派生的透明市场图标。旧 `assets/icon-180.png` 留作历史资产，不再作为市场图标。`package.json` 的包根 `icon` 指向 SVG；DSH 读取这个声明时要经 exports 读取 `package.json`，所以同时保留 `"./icon": "./assets/icon.svg"` 与 `"./package.json": "./package.json"` 两个导出，改图标或导出映射后要从全新宿主进程验证实际渲染。
- 截图：`screenshots.json` 使用插件根目录的新版 `preview-*.png`；旧 `assets/screenshots/` 仅作历史存档，不再进入提交列表。

## 当前发布状态

- **v1.31.0 是最新公开版本（2026-12-25）**：查看状态感知的轻量动效与东方传统色「明黄」第 12 套主题色。根节点 `data-lg-view` 标记 `active` / `blurred` / `hidden`；失焦与最小化暂停所有 CSS 动画和过渡，失焦/隐藏时上下文消费、账户、`/sys` 与快速文本轮询停止计时，恢复时立即采样续接，不补发失焦请求。宿主采样器由客户端 `/sys` 心跳续租（8 秒），无租约时不采样，到期或宿主清理时停表、终止在途探针并清空旧读数；`host.js` 需重载 DSH 后生效。版本号同步 `1.31.0`，快照六槽为 v1.31.0、v1.30.0、v1.29.0、v1.28.0、v1.27.0、v1.26.1；`node tools/check.mjs` 145 项静态检查通过，宿主采样器离线测试 3 项通过。未做重载后的真实宿主采样验证或真实最小化资源测量。2026-12-25 已发布到 GitHub 主分支、`v1.31.0` tag、对应 GitHub Release 与预构建包 `dsh-theme-liquid-glass-1.31.0.tgz`；DSH 插件市场条目更新已提交上游审核，待维护者合并并重建目录，以官方目录为准。`node tools/version.mjs restore 1.30.0` 可回滚。
- **v1.30.0（2026-12-18；历史版本，当前由 v1.31.0 覆盖）**：七套音色各新增与主任务「任务完成」不同的 `generation` 提示音；提示音面板在「任务完成」后加入「生成完成」行、「新声」徽标、独立开关（默认开启，旧偏好缺项按开启）与试听。主题监听 `dsh-workbench-generation-complete` 窗口事件，只在 quickbar 只读轮询观察到工作台生成成功完成时通过既有 `fire('generation')` 发声；首次快照、历史已完成、失败、取消、暂停不响，去重防止重挂载重响。版本号同步 `1.30.0`；`node tools/check.mjs` 140 项静态检查通过，`node --check client.js` 与七套音型结构校验通过。未做真人听感验收或真实 GPU 生成触发的实时听测。v1.30.0 已随 v1.31.0 公开线一并发布（不单独打 tag）；`node tools/version.mjs restore 1.29.0` 可回滚。
- **v1.29.0 是上一公开版本（2026-12-18）**：提示音库新增第七套「钢琴 · 重低音」，覆盖八种语境；低音弦减轻高次泛音、叠轻微失谐双弦、低八度支声与柔和击弦，钢琴总线加 165 Hz 低架 `+6 dB` 与 78 Hz 钟形 `+2.5 dB`，再接统一母带；低频弦与钢琴输出分别校准 `0.19` / `0.66`。本次版本、文档与预览同步已完成；`node tools/check.mjs` 的 140 项静态检查已通过。离线 Web Audio 检查全部 56 个提示音无削波、无异常，真实 DSH 窗口可见钢琴音色可选并截图 `preview-sound-piano-v1.29.0.png`。离线波形/频谱不替代真人听感验收。2026-12-18 已发布到 GitHub 主分支、`v1.29.0` tag、对应 GitHub Release 与预构建包 `dsh-theme-liquid-glass-1.29.0.tgz`。
- **v1.28.0 一并随 v1.29.0 公开发布**：统一母带（柔膝压缩 + 补偿增益 + 八度泛音）与并行任务专用双声提示音（启动、完成、失败三种语气），提示音面板含默认开启的「并行任务」行、「双声」徽标、说明与试听；只读轮询 `/api/parallel-tasks?action=state&sessionId=…` 只对真实状态跃迁发声。该版本仍保留在本机回档中。
- **当前公开发布线为 v1.31.0**：GitHub 主分支、`v1.31.0` tag 与该 tag 的 GitHub Release 已发布，Release 附件为 `dsh-theme-liquid-glass-1.31.0.tgz`。v1.30.0 的生成完成提示音与 v1.31.0 的查看状态感知动效、东方传统色「明黄」第 12 套主题色均包含在当前公开发布线内。此前 v1.25.0 的六组任务失败音、v1.26.0 的爱马仕橙第 11 套主题色及 v1.26.1 的提示音兼容修复、v1.27.0 的 token-saver 合并玻璃状态区、v1.28.0 的母带与并行任务双声、v1.29.0 的钢琴 · 重低音与之同属公开历史。公开源码：<https://github.com/xiaokuoluo1993/DSH-ideal-studio>。
- **本地与公开副本的边界**：`desktop` profile 当前启用本机工作区链接的主题 v1.31.0；公开副本是白名单可运行快照，不包含账户/热键/偏好、聊天、缓存或 I 盘创作素材。公开包仍只包括 **DSH-ideal studio 界面层**；本机同时启用的 `dsh-model-quickbar` v3.3.2 是独立本地伴侣，不在这份仓库或 Release 归档里。并行任务板及其 `/api/parallel-tasks` 接口也是独立插件；主题只做只读观察，未安装时不会发声，轮询失败会指数退避至 15 s。
- **本地回档完整**：当前及前五槽为 `versions/v1.31.0`、`v1.30.0`、`v1.29.0`、`v1.28.0`、`v1.27.0`、`v1.26.1`。文档同步不改变运行时兼容版本；实际桌面宿主版本 `0.3.0-rc.3`，引擎声明保持 `dsh ^0.3.0-rc.1`。回档到 `versions/v1.30.0` 可撤回动效降耗；回档到 `versions/v1.29.0` 可撤回生成完成提示音。
- **v1.24.0 是本仓库的首个公开发布**：开源资料、MIT 许可、原创图标与验证归档于 2026-12-16 完成，保留为历史 tag 与 Release。
- **市场收录与版本更新**：向 `awesome-dsh-plugin/awesome-dsh-plugin` 提交的收录 PR #23525 已合并，DSH-ideal studio 已列入目录（<https://awesome-dsh-plugin.com/p/xiaokuoluo1993/DSH-ideal-studio/>）。该条目的 `version` 对 GitHub-only 插件只在声明固定 Release 预构建包 `tarball` 后由 Release 的 `package.json` 推导；v1.29.0 的条目更新 PR #24134 已合并。v1.30.0/v1.31.0 的条目更新已提交上游审核，待维护者合并并重建目录：描述改为 12 套主题色（含明黄）、生成完成提示音与查看状态感知降耗，固定 `tarball` 为 `https://github.com/xiaokuoluo1993/DSH-ideal-studio/releases/download/v1.31.0/dsh-theme-liquid-glass-1.31.0.tgz`，并更新版本。市场详情页正文读取本仓库公开 `main` 的 `README.md`（顶部即「更新亮点 · v1.31.0」），截图读取 `screenshots.json`；版本更新摘要来自最新 Release 正文（最多 4KB）与近 5 条提交，所以 Release 说明的前半段要直接写亮点。维护者审核并重建目录前，市场页仍显示上一公开版本，以官方目录为准。
- **同步方式**：后续界面更新在独立开发目录完成并验证后，使用发布校验工具（例如在当前工作区运行 `node tools/check.mjs`）检查；把同一版本的白名单文件同步到公开仓库，更新 `vX.Y.Z` tag 与 Release，再按市场收录结果更新条目。不要提交运行状态、账户 token 或本地凭据。
