# 更新记录

DSH-ideal studio 的界面版本遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。完整可回档代码保存在 `versions/v<version>/`，`versions/manifest.json` 的 `current` 是本机当前版本；界面版本入口从该值读取。

## v1.29.0 — 2026-12-18

### 新增

- **提示音加入第七套音色「钢琴 · 重低音」**：位于音色库末尾，保留前六套自然音色与既有选择；新音色覆盖开始、待审批、完成、任务失败、并行任务启动/完成/失败、余额不足八种语境，沿用静音、音量、逐项开关、逐项试听和双击并行的行为。音色按钮带「重低音」标记及说明「重低音钢琴 · 低音弦加厚，双弦泛音与柔和击弦」。
- **强化重低音的音色方案**：钢琴以本机 Web Audio 实时合成，不用音频文件。低音弦（`deep`）使用更轻的高次泛音权重、双弦微失谐、柔和带通击弦噪声，并叠加低八度正弦支声；普通中高音键保留偏暖的十二个泛音、分长度衰减与轻微非谐性。钢琴独立总线先做 165 Hz 低架（`+6 dB`），再在 78 Hz 处做钟形补偿（`+2.5 dB`），最后接入现有母带压缩；低频弦分轨与钢琴输出分别校准到 `0.19` 与 `0.66`，避免靠过载换响度。
- **八种语气的可辨识编排**：开始以 D–A 低音支点叠加高八度的 D、A 回声；待审批用 A1/A2 低音与上行 E–G♯–B；完成为 D–F♯–A–D 明亮收束；失败为 D–B♭–G 小调下行和声；余额不足用 C2/G2 低音配 G–E♭–C 下行提醒；并行任务启动/完成/失败各用三组双音与低音根音，区别于主任务旋律。
- **离线可复现验证**：从运行中的 `client.js` 提取真实合成函数，在离线 Web Audio 中检查 7 套 × 8 种 = 56 个提示音，全部无异常、无 NaN。钢琴 8 个提示音峰值 `-9.61` 至 `-3.69 dBFS`、RMS `-31.62` 至 `-27.07 dBFS`、削波计数均为 0；相对玻璃对照保持接近的响度，未靠削波提响。频谱上大部分钢琴提示音把过半能量放在 120 Hz 以下，失败音的低音则集中在 120–250 Hz。该验证是波形/频谱层面的离线核验，不替代真人听感或不同扬声器上的验收。

### 同步

- 版本号同步到 `package.json`、`versions/manifest.json`、client 的 `lg-ver-hero` / `lg-verbtn-label` 兜底与 `// build` 标记（`v1.29.0`）；快照保留 `v1.29.0`、`v1.28.0`、`v1.27.0`、`v1.26.1`、`v1.26.0`、`v1.25.0`，回档 `v1.28.0` 可撤回钢琴及重低音改动。
- README、`MARKET.md`、`docs/EN.md`、`docs/SYNC.md`、`docs/PIANO-SOUND.md`、`locale/en.json`、`locale/zh.json`、`screenshots.json`、`tools/check.mjs` 与 `package.json` 白名单同步；新增真实窗口预览 `preview-sound-piano-v1.29.0.png`，`node tools/check.mjs` 通过 140 项静态检查。
- 2026-12-18 已发布到 GitHub 主分支、`v1.29.0` tag 与该 tag 的 GitHub Release，附件为 `dsh-theme-liquid-glass-1.29.0.tgz`；市场条目（收录 PR #23525 已合并）的描述、固定预构建包 `tarball` 与版本更新已提交上游审核。

## v1.28.0 — 2026-12-18

### 新增

- **提示音存在感增强**：六组音色的全部提示音改走同一条母带总线——快速软膝压缩器（阈值 `-20`、膝宽 `14`、比率 `4:1`、起音 `3 ms`、释放 `160 ms`）压住叠加音符的峰值，再以 `2.1×` 补偿增益（环境不支持压缩器时回退 `1.8×`）整体抬起响度；正弦提示音叠加 17% 的八度泛音，起音更清晰、尾音更饱满，仍由原有 0–100% 音量滑块统一控制，不引入音频文件或外部服务。
- **并行任务专用双声提示音**：六组自然音色各自新增 `parallel`、`parallelDone`、`parallelFail` 三种双声部语气（共 8 种语气 × 6 组）。它们与主任务的单线旋律不同：玻璃以平行五度双声上行，晨林双鸟应答，溪滴双滴成对跳跃，雨竹双节错拍，木铃双木铃对答，海风双浪叠涌；完成与失败各有专属收束。主任务开始/审批/完成/失败提示音保持原样。
- **提示音面板加入「并行任务」**：位于「任务失败」与「余额不足」之间，带「双声」徽标、完整说明与试听按钮；默认开启，旧提示音偏好缺少该项时也按开启处理。一个「并行任务」开关统一管辖启动、完成、失败三种并行语气；静音、音量和音色选择与其余提示音共用。
- **并行状态只读观察**：以当前会话的 `/api/parallel-tasks?action=state&sessionId=…` 快照为准；页面可见时成功轮询间隔约 1.6 s，隐藏时暂停，失败时指数退避至 15 s。首次载入、切换会话、快照无变化、暂停与取消都不响；只对真实跃迁发声，每个快照最多一声，同一窗口内的新启动优先于完成音。主任务时间线的完成/失败判定未改动。

### 同步

- 版本号同步到 `package.json`、`versions/manifest.json`、client 的 `lg-ver-hero` / `lg-verbtn-label` 兜底与 `// build` 标记（`v1.28.0`）；本地快照裁剪为 `v1.28.0`、`v1.27.0`、`v1.26.1`、`v1.26.0`、`v1.25.0`、`v1.24.1`。
- README、`MARKET.md`、`docs/EN.md`、`docs/SYNC.md`、`locale/en.json`、`locale/zh.json`、`screenshots.json`、`tools/check.mjs` 与 `package.json` 白名单同步；新增 `preview-sound-parallel-v1.28.0.png` 真实窗口预览。
- 本机已验证 v1.28.0；其提示音母带与并行任务双声已随 2026-12-18 的 `v1.29.0` GitHub Release 一并公开发布。回档可恢复 `versions/v1.27.0`。

## v1.27.0 — 2026-12-17

### 新增

- 底部状态区合并：当 token-saver 安装并显示时，上下文/账户 Dock 与 token-saver 条共用一条连续的液态玻璃胶囊，不再并排两个独立小块；通过 `:has(.st-strip)` 只在 token-saver 存在时生效，未安装时保留原来的独立 Dock。
- 将「已节省 token」提升为关键信息：右侧用主题强调色的加粗主指标显示，并配小状态点；压缩次数与请求数改为下方的小字次级信息；第一行保留细小的 `TOKEN-SAVER` 标识。
- 合并态的悬停/展开逻辑仍把明细与弹出面板维持在创作台工具条之上；支持暗色主题与 `prefers-reduced-transparency`。

### 同步

- 版本号同步到 `package.json`、`versions/manifest.json`、client 的 `lg-ver-hero` / `lg-verbtn-label` 兜底与 `// build` 标记；README、市场说明与 `preview-unified-dock-v1.27.0.png` 同步更新。
- **文档同步（2026-12-17，不改变运行时版本）**：README 增加“当前状态”与低消耗/均衡/极致只是本地偏好的边界，中英文、市场说明、语言包与维护同步记录统一到 v1.27.0；说明本机 DSH 桌面版 `0.3.0-rc.3` 的 profile 启用与六槽回档，并明确开源包只含主题，本地创作台 `dsh-model-quickbar` v3.3.2 是独立伴侣插件、不在主题 Release 中。截图清单改为 v1.25.0–v1.27.0 的当前预览。

## v1.26.0 — 2026-12-16

### 新增

- 主题色面板加入「爱马仕橙」（Hermès Orange）：主色 `#F37021`，香槟金 `#FFC15A` 与暖珊瑚 `#FF8E72` 为辅助色，归入「品牌 · 时尚 · 科技」组，共 11 套主题色。默认仍是水漾蓝，旧的主题色偏好保留。
- 修正非潘通配色在主题色按钮提示中显示 `undefined` 年份的问题；分组标题与面板说明同步改为「品牌 · 时尚 · 科技」及「品牌时尚 / 科技灵感色」。

### 同步

- 版本号同步到 `package.json`、`versions/manifest.json`、client 的 `lg-ver-hero` / `lg-verbtn-label` 兜底与 `// build` 标记；README、市场说明、英文简介、语言包与 `preview-accent-hermes-v1.26.0.png` 同步更新。

## v1.25.0 — 2026-12-16

### 新增

- 提示音设置加入「任务失败」：六组自然音色各配一段独立的下行失败音，可在面板中单独开关、试听；旧提示音偏好缺少该项时默认开启。
- 失败判定读取 DSH 回合时间线的 `turn/end → data.reason.kind`，仅 `error` 播放「任务失败」。用户停止、中断或其他非错误结束既不会冒充失败，也不会误放完成音。

### 同步

- 版本号同步到 `package.json`、`versions/manifest.json`、client 的 `lg-ver-hero` / `lg-verbtn-label` 兜底与 `// build` 标记；README、市场说明、英文简介与当前预览同步更新。

## v1.24.0 — 2026-12-16

**首个以 DSH-ideal studio 开源的发布候选。**

### 修复

- 上下文明细弹出卡曾被“本地创作台”工具条遮挡。现在只有处于 hover、键盘焦点、固定打开或面板展开状态时，Dock 才提升自己的层叠上下文到工具条之上；关闭后立即恢复，以免压住创作台向下展开的面板。

### 开源与品牌

- 产品名统一为 **DSH-ideal studio**：Plugin Manager 标题、市场简介、英文/中文语言包、README、MIT 版权人、原创渐变环图标全部同步。
- 包名保留 `dsh-theme-liquid-glass` 以兼容既有安装、快照与主题 token；它只是技术标识。
- 重写开源说明：对照原生 DSH 的效率优点与视觉局限，解释 Liquid Glass 的材质、色彩、形态、渐进披露和本地优先设计取舍，不以“功能堆叠”代替美学说明。
- 版本号同步到 `package.json`、`versions/manifest.json`、界面版本兜底与 `// build` 标记；`version.mjs backup` 支持显式 `--version x.y.z`，并把 locale、新图标等纳入快照。

### 新增交付物

- 官方 DSH 元数据所需的 `locale/en.json`、`locale/zh.json`、`assets/icon.svg` 导出。
- 可重复的 `tools/check.mjs` 发布校验、同步指南与上架用模板。
- 公开发布：源码托管于 <https://github.com/xiaokuoluo1993/DSH-ideal-studio>，并提供 `v1.24.0` 标签、GitHub Release 与 SHA-256 校验和；市场收录由 awesome-dsh-plugin 审核。

## v1.23.0 — 2026-12-15

- 主题色贯通插件市场：`--lg-accent` 挂到 `html` 根，跨页保留；市场 root 内重绑 brand/business tokens。
- 市场简介去掉渐变蒙版，改为两行纯省略号；宿主要求项在 hover 展开，保留功能标签。

## v1.22.0 — 2026-12-14

- 整理为可开关的单体插件：关闭后卸载全部主题 effects 与 `--lg-*` 变量、停用路由与热键 helper，回到原生 DSH；开启恢复。

## v1.21.0 — 2026-12-14

- 主状态聚焦：充值/版本只有 hover 才展开；明细卡扩到 500px，改善字阶与 2×2 tokens 排布。
- 补齐延迟展开、Esc、`aria-controls`、`focus-visible`、`prefers-reduced-motion`；版本仅保留当前 + 前五个快照。

## v1.20.0 — 2026-12-14

- Dock 信息收纳：常驻上下文环、百分比、余额与图标；tokens、缓存、CPU/GPU、网速、消费进入悬停滑出的玻璃明细卡，点击百分比固定。

## v1.19.0 — 2026-12-14

- 悬浮快速呼出窗口重绘发送键与悬浮状态，支持拖动、失焦淡出，修复账户统计行与分隔线相压。

更早的本地快照可通过 `node tools/version.mjs list` 查看；为控制占用，只保留最近六个版本目录。
