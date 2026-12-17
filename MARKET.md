# DSH-ideal studio · 插件市场上架说明

**分类**：`theme`（主题与外观）  
**当前版本**：`1.27.0`  
**源码仓库**：<https://github.com/xiaokuoluo1993/DSH-ideal-studio>  
**技术包名 / 兼容标识**：`dsh-theme-liquid-glass`（界面与市场标题一律为 **DSH-ideal studio**）  
**引擎声明**：`dsh ^0.3.0-rc.1`，当前在 Windows 桌面版上验证；其他平台未验证。  
**许可**：MIT

## 一句话定位

**DSH-ideal studio 是一个基于本地的理想设计师工作台界面层：保留 DSH 原生对话、工具与效率，用克制的 Liquid Glass 材质、会呼吸的信息层级和本地优先的反馈，让长时间的设计与思考更安静、更有空间感。**

不是云端设计套件，不接管账户，不增加绘图、出图或协作工具；主题是它可以关闭的一层皮肤与体验，应用仍然是 DeepSeek Harness。

## 当前状态（2026-12-17）

- **发布版本**：本机运行、GitHub 主分支、`v1.27.0` tag 与 Release、本文件、`package.json`、`versions/manifest.json`、中英文语言包和界面版本兜底统一为 **v1.27.0**；`node tools/check.mjs` 的 133 项静态检查通过。
- **实际使用环境**：Windows 桌面版 DeepSeek Harness `0.3.0-rc.3`；`desktop` profile 以本地工作区链接启用主题，当前六槽是 v1.27.0、v1.26.1、v1.26.0、v1.25.0、v1.24.1、v1.24.0。
- **另一个本地插件不是本仓库内容**：本机同时启用的 `dsh-model-quickbar` v3.3.1 提供本地创作台（图片/视频创作、设计工位等），是独立伴侣插件，不在主题的开源源代码、npm 包或 GitHub Release 中。它复用主题的 Liquid Glass 语言；安装主题不自动获得这些创作工具。
- **云协同边界**：低消耗 / 均衡 / 极致三档目前只保存本地偏好；没有内置 Liblib 开放平台 API 凭据、积分计费或自动云端任务。通过已登录网页生成角色/场景卡属于本地伴侣配合的人工工作流，不是本主题的云服务。
- **市场状态**：公开源码已发布；市场收录仍以维护者审核为准，不将公开仓库等同于已上架。

## 市场简介（中 / 英）

中文：

> DSH-ideal studio 是 DeepSeek Harness 上面向“基于本地的理想设计师工作台”的界面层。原版 DSH 的优点是以对话为中心、直接、克制、效率高；本插件保留原生交互和功能，只重做视觉与反馈：用磨砂玻璃、亮边与柔和阴影代替硬分隔，让长时间工作的桌面更安静、有层次。上下文环只常驻一个百分比，tokens、缓存、CPU/GPU、网速与估算消费悬停或固定后才展开；十一种年度色、品牌时尚与科技色从同一个主题色贯穿输入卡、Dock 与插件市场；六组 Web Audio 合成提示音提供轻微的触觉反馈，无需音频文件或云端服务。另有 Windows 全局快速呼出、本地版本快照回档与快捷键。目标是把工作留在本机；本插件是主题界面层，不增加绘图、出图或云创作工具，快速呼出、网速与热键录制仅支持 Windows。

> 版本补注（v1.27.0）：装有 token-saver 时，上下文/账户 Dock 与 token-saver 的已节省 token 统计合并为一条连续的玻璃胶囊；未安装时保持独立 Dock。开源包只包含主题界面层，本地创作台/视频/训练等由独立本地伴侣插件提供，不属于本插件。

English:

> The interface layer for a local-first ideal designer workbench on DeepSeek Harness. It keeps the native conversation flow, then replaces hard dividers with frosted glass, light edges and soft depth. Compared with the stock interface, it is calmer and more tactile: a focused context ring hides token and system details until hovered or pinned, eleven accent palettes tint the composer, dock and plugin market from one source, and six synthesized sound sets give quiet feedback without adding files or cloud services. Also includes Windows global quick input, local cost and system estimates, keyboard shortcuts, and six local version snapshots for one-click rollback. This is a theme plugin: it adds no drawing, image-generation or cloud-creation tools. Global quick input, network-speed readings and hotkey recording are Windows-only.

> v1.27.0 note: when the separate token-saver plugin is installed, its saved-token summary joins the context/account dock in one continuous glass capsule. The open-source theme does not bundle the local creative workbench, video/training tools or cloud-collaboration integrations; those belong to a separate local companion plugin.

英文括注：以上为语言包 `locale/en.json` / `locale/zh.json` 的简介内容；上架提交时不再重复拼接营销词，保持同一版本的事实一致。

## 与原来界面相比：优点、设计美学与用户体验

**先肯定原版。** 原生 DSH 的强项是“工具感”：以对话为中心，控件直接、结构清楚、信息密度高、学习成本低。它使用扁平的灰阶与硬边界，适合快速操作；但情绪被压到很低，长时间工作时更像一块功能密集的仪表，而不是一个愿意待着的创作空间。DSH-ideal studio 保留这些效率优点，**不用牺牲原生功能来换漂亮**，而是补足审美、空间层级与注意力节奏。

1. **材质与设计美学：从“平铺控件”到“桌面上的玻璃层”。** 侧栏、内容区、顶栏与 Dock 用半透明冷调磨砂、背景模糊、1px 亮边和柔和接触阴影来区分；30px 大圆角与嵌套递减让形态更软，但没有噪点、点阵、网格或高饱和装饰。原版更利落硬朗，新版更温润、有触觉与空间景深。它是受 Liquid Glass 启发的独立社区主题，不依赖 Apple 的实现或商标。
2. **色彩：从单一功能蓝到克制的个人表达。** 约 99% 是冷中性灰，只用约 1% 蓝→紫→粉→橙的虹彩标记焦点、运行状态与输入时的呼吸。十一种主题色（潘通年度色灵感五套 + 品牌时尚 / 科技配色六套，含爱马仕橙）每个带两个辅助色，从同一 `--lg-accent` 贯穿输入卡、上下文环、发送键、侧栏、Dock 与插件市场，避免“改了主题但市场仍是原生蓝”的割裂。默认红色不用于非破坏动作；用户可显式选择带红调的配色。
3. **心态与信息层级：少即是多，按需出现。** 原版把信息摊开让人扫视；本版本 Dock 常态只留上下文百分比、余额与少量状态。悬停或点击固定后才滑出玻璃明细卡：输入/输出/缓存读写、CPU/GPU、上下行速率、估算项目与本次花费；≥70% 用琥珀提示，≥85% 提示即将压缩。它从“监控面板心态”变成“桌面托盘心态”，需要时可查、不需要时不抢眼光。
4. **质感与反馈：有生命感但不表演。** 运行目标/工具时低透明度极光缓慢漂移，停顿即收束；六组自然听感「玻璃、晨林、溪滴、雨竹、木铃、海风」由 Web Audio 现场合成，覆盖开始、待审批、完成、任务失败与余额提醒，可静音、调音量、试听。动效遵循 `prefers-reduced-motion`，不依赖音频包或在线素材。
5. **形态与可用性：可触摸的精致，不是易碎的玻璃。** 大胶囊、层次清楚的前景对比、键盘焦点环、ARIA 标签、Esc 关闭与两步确认回档都在。明细卡停留可达、版本号 hover 才展开却可被键盘聚焦；开/关插件会完整卸载效果并回到原生 DSH，不把人困在主题里。
6. **本地优先的 UX 增值。** 本地上下文统计、余额与估算消费、系统负载、六槽版本快照回档与 Windows 全局快速呼出，让“工作台”不只是门面。估算以官方公开价与北京时间峰谷计算、实际以平台账单为准；没有新增遥测、远程脚本、字体 CDN 或服务器。

**取舍（诚实写进市场条目）**：若只需最轻的原生纯功能界面，原版依然优秀；模糊材质会占用合成器/GPU，对低端设备或绝对最高对比度需求不一定更优，可以关闭主题。主题不是完整的设计软件，长期目标是本地优先设计师工作台，当前交付的是其界面与本地效率层。跨平台目前只实际验证 Windows，桌面级扩展仅 Windows。

## v1.27.0 本次更新

- **v1.25.0–v1.27.0 一并同步开源**：自公开 v1.24.0 后，本机已验证的更新现已进入同一 GitHub 发布线——六组独立任务失败提示音（只对错误结束触发）、第 11 套「爱马仕橙」主题色及非潘通年份提示修复、token-saver 合并玻璃状态区。
- **底部状态区合并**：上下文/账户 Dock 与 token-saver 条合成一条连续的液态玻璃胶囊，不再并排两个独立小块；没有 token-saver 时保持原来的独立 Dock。
- **节省 token 提升为关键指标**：右侧将「已节省 token」用主题强调色的加粗主数字呈现，并配以小状态点；压缩次数与请求数退到下方一行作为次级信息。
- **版本号同步**：`1.26.x → 1.27.0`，同步 package、manifest（界面底部动态来源）、界面兜底与 build 标记，保留当前 + 前五个本地快照。
- **验证与回滚**：新增 v1.27.0 真实窗口预览；回退可恢复 `versions/v1.26.0` 快照，完整记录见 README 与 CHANGELOG。

## 功能亮点（供审核与编辑参考）

- Liquid Glass：三块独立玻璃外壳、胶囊输入卡、30px 形体、中央玻璃 Dock。
- 分组 Dock：上下文进度环 + 可固定明细卡、tokens/缓存、CPU/GPU、网速、余额与估算花费、版本/听感/快捷键入口；与 token-saver 共用一条玻璃状态区，并把已节省 token 作为强调指标。
- 十一种主题色与双辅助色实时贯通界面及插件市场（含品牌时尚橙）；本地记忆偏好。
- 六组 Web Audio 自然音色，开始/审批/完成/任务失败/低余额提示，音量、静音、试听可调。
- 有节制的执行极光、输入虹彩、上下文慢呼吸；减动效支持。
- 六槽本机版本快照，界面或 `node tools/version.mjs` 回档。
- Windows 全局快速呼出（默认 Alt+Space，可改绑定）、四个可录制全局快捷键。

## 打包信息

- 市场/Plugin Manager 元数据：`locale/en.json`、`locale/zh.json`，`meta.title = "DSH-ideal studio"`。
- 原创图标：`assets/icon.svg`（36×36 透明渐变环 + 玻璃透镜）及其 512 PNG 派生图。旧鲸鱼图标只作历史资产保留，不用于新的市场条目。
- 截图声明：`screenshots.json` 使用最新的真实窗口预览 `preview-unified-dock-v1.27.0.png`、`preview-accent-hermes-v1.26.0.png`、`preview-sound-fail-v1.25.0.png`；旧 `assets/screenshots/` 与本机历史草稿仅作存档，不再进入公开截图列表。预览里出现的本地创作台按钮来自本机另装的伴侣插件，不是主题包自带功能。
- 发布校验：`node tools/check.mjs`。
- 上架表单与流程：`submission/dsh-market.yml` 与 `submission/SUBMISSION.md`；市场实际以 GitHub 公开仓库为来源，需项目所有者提交和维护者审核。公开源码与 Release 已发布；是否已收录以官方插件市场目录为准。
