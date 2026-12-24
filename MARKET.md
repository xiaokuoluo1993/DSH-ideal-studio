# DSH-ideal studio · 插件市场上架说明

**分类**：`theme`（主题与外观）  
**当前版本**：`1.31.0`  
**源码仓库**：<https://github.com/xiaokuoluo1993/DSH-ideal-studio>  
**技术包名 / 兼容标识**：`dsh-theme-liquid-glass`（界面与市场标题一律为 **DSH-ideal studio**）  
**引擎声明**：`dsh ^0.3.0-rc.1`，当前在 Windows 桌面版上验证；其他平台未验证。  
**许可**：MIT

## 更新亮点（v1.31.0）

- **第 12 套主题色「明黄」**：主题色面板顶部新增「东方色谱 · 传统色」分组与「明黄」（`ming`，主色 `#FFD60A`、墨色 `#6B4F00`）。暖橙与暖珊瑚为辅色，贯通输入卡环境光、Dock 焦点与插件市场；亮色主按钮用专属深色前景 `#241B00` 保证对比度，小字用墨色保证可读。
- **「生成完成」独立提示音**：七套音色（含钢琴 · 重低音）各配一段区别于主任务「任务完成」的音型；提示音面板新增「生成完成」行、「新声」徽标、默认开启的独立开关与试听。只在本地创作台的生成任务真实成功完成时响，首次快照/历史完成/失败/取消/暂停不响。
- **失焦与最小化不再空转**：失焦暂停全部 CSS 动画与过渡，并停止上下文消费、账户、`/sys` 与创作台快速文本轮询；最小化/隐藏同样不再驱动视觉动效；回到窗口立即采样续接。宿主 CPU/GPU/网速采样仅在客户端 8 秒心跳租约有效时运行，到期终止在途探针并清除旧读数。
- **保留并延续**：提示音母带、并行任务双声、钢琴 · 重低音、token-saver 合并玻璃状态胶囊、六槽本地回档与 Windows 全局快速呼出。

## 一句话定位

**DSH-ideal studio 是一个基于本地的理想设计师工作台界面层：保留 DSH 原生对话、工具与效率，用克制的 Liquid Glass 材质、会呼吸的信息层级和本地优先的反馈，让长时间的设计与思考更安静、更有空间感。**

不是云端设计套件，不接管账户，不增加绘图、出图或协作工具；主题是它可以关闭的一层皮肤与体验，应用仍然是 DeepSeek Harness。

## 当前状态（2026-12-25）

- **本机版本**：本机运行、本文件、`package.json`、`versions/manifest.json`、界面版本兜底与构建标记统一为 **v1.31.0**；`node tools/check.mjs` 的 145 项静态检查通过。GitHub 主分支、`v1.31.0` tag 与 Release 已发布，Release 附带预构建包 `dsh-theme-liquid-glass-1.31.0.tgz`，包含 v1.30.0 的生成完成提示音、v1.31.0 的查看状态感知轻量动效与东方传统色「明黄」。
- **实际使用环境**：Windows 桌面版 DeepSeek Harness `0.3.0-rc.3`；`desktop` profile 以本地工作区链接启用主题，当前六槽是 v1.31.0、v1.30.0、v1.29.0、v1.28.0、v1.27.0、v1.26.1。
- **另一个本地插件不是本仓库内容**：本机同时启用的 `dsh-model-quickbar` v3.3.2 提供本地创作台（图片/视频创作、设计工位等），是独立伴侣插件，不在主题的开源源代码、npm 包或 GitHub Release 中。它复用主题的 Liquid Glass 语言；安装主题不自动获得这些创作工具。
- **云协同边界**：低消耗 / 均衡 / 极致三档目前只保存本地偏好；没有内置 Liblib 开放平台 API 凭据、积分计费或自动云端任务。通过已登录网页生成角色/场景卡属于本地伴侣配合的人工工作流，不是本主题的云服务。
- **市场状态**：DSH-ideal studio 已收录于 awesome-dsh-plugin 的 DSH 插件市场目录（收录 PR #23525 已合并，v1.29.0 条目更新 PR #24134 已合并，条目页 <https://awesome-dsh-plugin.com/p/xiaokuoluo1993/DSH-ideal-studio/>）。v1.31.0 的条目描述、固定 Release 预构建包、版本与亮点更新已提交上游审核；维护者合并并重建目录前，市场页仍显示上一公开版本，以官方目录为准。市场详情页的正文读取本仓库公开 `main` 的 `README.md`，其顶部「更新亮点」即为详情页的新增亮点。

## 市场简介（中 / 英）

中文：

> DSH-ideal studio 是 DeepSeek Harness 上面向“基于本地的理想设计师工作台”的界面层。原版 DSH 的优点是以对话为中心、直接、克制、效率高；本插件保留原生交互和功能，只重做视觉与反馈：用磨砂玻璃、亮边与柔和阴影代替硬分隔，让长时间工作的桌面更安静、有层次。上下文环只常驻一个百分比，tokens、缓存、CPU/GPU、网速与估算消费悬停或固定后才展开；十二种主题色（潘通年度色、品牌时尚与科技色、东方传统色「明黄」）从同一个主题色贯穿输入卡、Dock 与插件市场；七组 Web Audio 合成提示音经统一母带增强，起音更清晰、尾音更饱满，含任务失败音、区别于主任务的并行任务双声提示音、区别于主任务完成的生成完成独立提示音，以及低音弦加厚、双弦泛音与柔和击弦的钢琴 · 重低音音色，无需音频文件或云端服务。窗口失焦或最小化时自动暂停动效与外壳轮询，CPU/GPU/网速采样仅在客户端续租时运行。另有 Windows 全局快速呼出、本地版本快照回档与快捷键。目标是把工作留在本机；本插件是主题界面层，不增加绘图、出图或云创作工具，快速呼出、网速与热键录制仅支持 Windows。

> 版本补注（v1.30.0）：提示音库新增「生成完成」独立提示音——七套音色各配一段与主任务「任务完成」不同的音型；面板新增「生成完成」行、「新声」徽标、独立开关（默认开启）与试听，旧偏好缺项按开启处理。声音由本地伴侣插件 `dsh-model-quickbar` 的只读轮询在工作台生成任务成功完成时派发 `dsh-workbench-generation-complete` 窗口事件触发；首次快照与历史完成任务不补响，失败、取消、暂停不响。v1.30.0 已随 v1.31.0 公开线一并发布。

> 版本补注（v1.31.0）：动效只在窗口真正被查看时运行。前台保留完整动效与实时数据；失焦后暂停 CSS 动画和过渡，并停止上下文消费、账户、系统监测与创作台快速文本轮询；最小化或隐藏后也不再驱动视觉动效。回到窗口时立即采样续接，不补发失焦请求。宿主仅在客户端持续续租时运行 CPU/GPU/网速采样，到期自动停止并清理可能仍在运行的查询子进程。宿主改动需重载 DSH 后生效。v1.31.0 已发布到 GitHub 主分支、tag、Release 与预构建包，并加入东方传统色「明黄」这一第 12 套主题色。

> 版本补注（v1.29.0）：音色库新增第七套「钢琴」并带「重低音」标记，覆盖开始、待审批、完成、任务失败、并行任务与余额提示音，仍可静音、调音量、逐项开关与试听。低频靠更轻的高次泛音、双弦微失谐、低八度支声、165 Hz 低架与 78 Hz 钟形补偿塑造，不使用音频文件。v1.28.0 的「并行任务」独立开关（默认开启，带「双声」徽标与试听）保留；只在并行任务真实状态跃迁时发声，首次载入、暂停、取消与无变化不响。装有 token-saver 时上下文/账户 Dock 仍与其节省统计合并为一条连续玻璃胶囊。开源包只包含主题界面层，本地创作台/视频/训练等由独立本地伴侣插件提供，不属于本插件。

English:

> The interface layer for a local-first ideal designer workbench on DeepSeek Harness. It keeps the native conversation flow, then replaces hard dividers with frosted glass, light edges and soft depth. Compared with the stock interface, it is calmer and more tactile: a focused context ring hides token and system details until hovered or pinned, twelve accent palettes — including luminous Ming Yellow with its dedicated bright button fill and warm orange / coral companions — tint the composer, dock and plugin market from one source, and seven mastered synthesized sound sets give clearer, fuller feedback without adding files or cloud services — including a failure cue, a distinct two-voice parallel-task cue, a separate generation-complete cue, and a Piano · Deep Bass set with thicker low strings, paired detuned harmonics and a soft hammer. When the window is blurred or hidden, CSS motion and shell polling pause; host CPU/GPU/network sampling runs only while the viewed client renews its lease. Also includes Windows global quick input, local cost and system estimates, keyboard shortcuts, and six local version snapshots for one-click rollback. This is a theme plugin: it adds no drawing, image-generation or cloud-creation tools. Global quick input, network-speed readings and hotkey recording are Windows-only.

> v1.30.0 note: the Sound library adds a **Generation complete** cue. All seven sets get a tone distinct from the main task-completion cue, with a default-on "生成完成" row, a new-voice badge, its own toggle and preview; saved older preferences treat the missing key as on. The local companion `dsh-model-quickbar` dispatches a `dsh-workbench-generation-complete` window event when its read-only polling observes a workbench generation succeeding. Historical completed jobs present in the first snapshot stay silent, as do failures, cancellations and pauses. v1.30.0 ships in the v1.31.0 public release line.

> v1.31.0 note: motion now runs only while the window is genuinely viewed. Blur pauses CSS animations and transitions plus context, account, system-monitor and quick-workbench text polling; minimizing or hiding also stops motion, and returning samples immediately. The host samples CPU, GPU and network speed only while the viewed client keeps renewing its 8-second lease, terminating in-flight probes and clearing stale readings when it expires; reload DSH after updating host.js. The twelfth accent, **Ming Yellow**, joins with warm orange and coral companions, dedicated dark-on-yellow text and a deep foreground for bright primary buttons. Published on GitHub main, tag v1.31.0, Release and the prebuilt tarball.

> v1.29.0 note: the Sound library adds a seventh **Piano** set marked **Deep Bass**, covering start, approval, completion, failure, parallel tasks and low balance while keeping mute, volume, per-row toggles and preview. Richer low notes come from lighter upper-harmonic weights, slightly detuned paired strings, a sub-octave sine voice, a 165 Hz low shelf and a 78 Hz bell boost — all synthesized locally without audio files. The v1.28.0 default-on Parallel tasks switch with a "two-voice" badge and preview remains: its cues ring only on real parallel-task status transitions, never on first load, pause, cancellation or an unchanged snapshot. When token-saver is installed, its saved-token summary still shares the context/account glass capsule. The open-source theme does not bundle the local creative workbench, video/training tools or cloud-collaboration integrations; those belong to a separate local companion plugin.

英文括注：以上为语言包 `locale/en.json` / `locale/zh.json` 的简介内容；上架提交时不再重复拼接营销词，保持同一版本的事实一致。

## 与原来界面相比：优点、设计美学与用户体验

**先肯定原版。** 原生 DSH 的强项是“工具感”：以对话为中心，控件直接、结构清楚、信息密度高、学习成本低。它使用扁平的灰阶与硬边界，适合快速操作；但情绪被压到很低，长时间工作时更像一块功能密集的仪表，而不是一个愿意待着的创作空间。DSH-ideal studio 保留这些效率优点，**不用牺牲原生功能来换漂亮**，而是补足审美、空间层级与注意力节奏。

1. **材质与设计美学：从“平铺控件”到“桌面上的玻璃层”。** 侧栏、内容区、顶栏与 Dock 用半透明冷调磨砂、背景模糊、1px 亮边和柔和接触阴影来区分；30px 大圆角与嵌套递减让形态更软，但没有噪点、点阵、网格或高饱和装饰。原版更利落硬朗，新版更温润、有触觉与空间景深。它是受 Liquid Glass 启发的独立社区主题，不依赖 Apple 的实现或商标。
2. **色彩：从单一功能蓝到克制的个人表达。** 约 99% 是冷中性灰，只用约 1% 蓝→紫→粉→橙的虹彩标记焦点、运行状态与输入时的呼吸。十二种主题色（潘通年度色灵感五套 + 品牌时尚 / 科技配色六套 + 东方传统色「明黄」）每个带两个辅助色，从同一 `--lg-accent` 贯穿输入卡、上下文环、发送键、侧栏、Dock 与插件市场，避免“改了主题但市场仍是原生蓝”的割裂。默认红色不用于非破坏动作；用户可显式选择带红调的配色。
3. **心态与信息层级：少即是多，按需出现。** 原版把信息摊开让人扫视；本版本 Dock 常态只留上下文百分比、余额与少量状态。悬停或点击固定后才滑出玻璃明细卡：输入/输出/缓存读写、CPU/GPU、上下行速率、估算项目与本次花费；≥70% 用琥珀提示，≥85% 提示即将压缩。它从“监控面板心态”变成“桌面托盘心态”，需要时可查、不需要时不抢眼光。
4. **质感与反馈：有生命感但不表演。** 运行目标/工具时低透明度极光缓慢漂移，停顿即收束；六组自然听感「玻璃、晨林、溪滴、雨竹、木铃、海风」加第七组「钢琴 · 重低音」由 Web Audio 现场合成并经母带增强，覆盖开始、待审批、完成、生成完成、任务失败、并行任务与余额提醒，并行任务用独立的双声部音型，与主任务单线旋律区分；工作台生成成功另有区别于主任务「任务完成」的独立音型；可静音、调音量、试听。钢琴以低音弦、双弦泛音、柔和击弦与专门的低架补偿强化重低音，同时保留中高频的木质音符轮廓。动效遵循 `prefers-reduced-motion`，不依赖音频包或在线素材。
5. **形态与可用性：可触摸的精致，不是易碎的玻璃。** 大胶囊、层次清楚的前景对比、键盘焦点环、ARIA 标签、Esc 关闭与两步确认回档都在。明细卡停留可达、版本号 hover 才展开却可被键盘聚焦；开/关插件会完整卸载效果并回到原生 DSH，不把人困在主题里。
6. **本地优先的 UX 增值。** 本地上下文统计、余额与估算消费、系统负载、六槽版本快照回档与 Windows 全局快速呼出，让“工作台”不只是门面。估算以官方公开价与北京时间峰谷计算、实际以平台账单为准；没有新增遥测、远程脚本、字体 CDN 或服务器。

**取舍（诚实写进市场条目）**：若只需最轻的原生纯功能界面，原版依然优秀；模糊材质会占用合成器/GPU，对低端设备或绝对最高对比度需求不一定更优，可以关闭主题。主题不是完整的设计软件，长期目标是本地优先设计师工作台，当前交付的是其界面与本地效率层。跨平台目前只实际验证 Windows，桌面级扩展仅 Windows。

## v1.31.0 本次更新

- **第十二套主题色「明黄」**：主题色面板顶部新增「东方色谱 · 传统色」分组与「明黄」（主色 `#FFD60A`，辅色暖橙 `#FF9F1C` 与暖珊瑚 `#FF7A59`）。输入卡环境光、Dock 焦点与插件市场从同一变量换色；亮黄主按钮改用专属深色前景 `#241B00`（对比约 12.08:1），小字用墨色 `#6B4F00`（约 7.65:1），并记住偏好、不改默认水漾蓝。
- **只在被查看时运行动效与轮询**：前台保留完整动效与实时数据；失焦后暂停全部 CSS 动画和过渡，并停止上下文消费、账户、`/sys` 与创作台快速文本轮询；最小化或隐藏后同样不再驱动动效。回到窗口立即采样续接，不补发失焦期间的请求。查看状态由根元素 `data-lg-view`（`active` / `blurred` / `hidden`）驱动。
- **宿主采样按需启动**：CPU/GPU/网速采样只在被查看的客户端持续续租时运行，客户端每 8 秒心跳续租；租约到期自动停止、终止在途采样子进程并清除旧读数。宿主改动需重载 DSH 后生效。
- **验证与边界**：`node --check client.js`、`node --check host.js` 与 145 项静态检查通过，宿主采样器离线测试 3 项通过；未在真实最小化窗口下长期测量资源曲线，也未做真实 GPU 触发后的实时听测。明黄已在真实 DSH 窗口验证；本版未新增独立预览图。`node tools/version.mjs restore 1.30.0` 撤回 v1.31.0 的动效降耗，`restore 1.29.0` 回到上一公开版本。

## v1.30.0 本次更新

- **生成完成也有自己的声音**：七套音色（玻璃、晨林、溪滴、雨竹、木铃、海风、钢琴 · 重低音）各新增一段与主任务「任务完成」不同的 `generation` 音型。玻璃是 D 大调上行闪光，晨林是三声鸟鸣回落，溪滴是三滴上行再回落，雨竹是细雨沙沙加两声钟音，木铃是四击上行木音，海风是涌浪加三音上浮，钢琴是 E 小调五音花朵上行并以 G2/E2 低音托底。主任务「任务完成」与其他既有提示音保持不变。
- **独立开关、默认开启**：提示音面板在「任务完成」后新增「生成完成」行、「新声」徽标、说明与试听按钮；`cues.generation` 默认 `true`，旧提示音偏好缺少该项时也按开启处理，静音、音量与音色选择沿用全局设置。
- **只对真实成功完成发声**：本地伴侣 `dsh-model-quickbar` 从既有只读快照轮询发现图片生成、视频、放大、修复、LoRA 训练与导演成片成功完成时，派发 `dsh-workbench-generation-complete` 窗口事件；主题监听 `detail.count > 0` 后调用既有 `fire('generation')`。首次快照和历史已完成任务不补响，失败、取消、暂停不响；完成标记去重避免多挂载或重挂载重响，同一任务重试后再次完成会重新提醒。不改生成流程、不调用后端、不写状态。
- **验证与边界**：`node --check`、主题 140 项静态检查、七套音型结构校验与 quickbar 桥接测试通过；未做真人听感验收或真实 GPU 生成触发的实时听测。v1.30.0 已随 v1.31.0 一并公开发布；回滚运行 `node tools/version.mjs restore 1.29.0`，会撤回第七套新音型并恢复上一版运行文件。

## v1.29.0 本次更新

- **加入一组有辨识度的钢琴**：音色库末尾新增第七套「钢琴 · 重低音」，保留原有六套自然音色与八种提示语境；独立音色选择沿用静音、音量、逐项开关与试听，不引入音频文件、远程素材或新依赖。
- **强化重低音而非单纯调大音量**：低音弦减弱刺耳的高次泛音、叠加轻微失谐的第二根弦与低八度支声，并加柔和击弦噪声；钢琴独立总线使用 165 Hz 低架 `+6 dB` 与 78 Hz 附近钟形 `+2.5 dB`，再接入现有母带。低频弦与输出分轨校准到 `0.19` / `0.66`，保证低频厚而不靠削波换响度。
- **每种提示仍可分辨**：开始用 D–A 低音上行；待审批为低音根音加温暖的 E–G♯–B；完成为 D–F♯–A–D 大调和弦收束；失败为 D–B♭–G 双音下行；余额不足用 C–G 低音与 G–E♭–C 下行三音；并行任务的启动/完成/失败各有独立双音句型。
- **版本与验证**：`1.28.0 → 1.29.0`，同步 package、manifest、locale、README、EN、本文件、预览清单、界面兜底与 build 标记；`node tools/check.mjs` 的 140 项静态检查通过。离线 Web Audio 检查 7 套 × 8 种 = 56 个提示音，钢琴全部无削波、无异常，峰值 `-9.61` 至 `-3.69 dBFS`，多数提示音过半能量在 120 Hz 以下；这是频谱/波形核验，不替代真人听感验收。
- **验证与回滚**：新增 `preview-sound-piano-v1.29.0.png` 真实窗口预览；回退可恢复 `versions/v1.28.0` 快照以撤回钢琴改动。`v1.28.0` 与 `v1.29.0` 已随 `v1.29.0` GitHub Release 一并公开；详细方案见 [docs/PIANO-SOUND.md](docs/PIANO-SOUND.md)。

## 功能亮点（供审核与编辑参考）

- Liquid Glass：三块独立玻璃外壳、胶囊输入卡、30px 形体、中央玻璃 Dock。
- 分组 Dock：上下文进度环 + 可固定明细卡、tokens/缓存、CPU/GPU、网速、余额与估算花费、版本/听感/快捷键入口；与 token-saver 共用一条玻璃状态区，并把已节省 token 作为强调指标。
- 十二种主题色与双辅助色实时贯通界面及插件市场（含东方明黄与品牌时尚橙）；本地记忆偏好。
- 七组 Web Audio 提示音经母带增强：六组自然音色 + 钢琴 · 重低音；开始/审批/完成/生成完成/任务失败/并行任务/低余额提示，音量为统一滑块，静音、试听、逐项开关可调；并行任务使用独立双声提示音，生成完成使用区别于主任务完成的独立音型，钢琴以双弦泛音、低八度支声与专门低架补强重低音。
- 有节制的执行极光、输入虹彩、上下文慢呼吸；减动效支持。
- 六槽本机版本快照，界面或 `node tools/version.mjs` 回档。
- Windows 全局快速呼出（默认 Alt+Space，可改绑定）、四个可录制全局快捷键。

## 打包信息

- 市场/Plugin Manager 元数据：`locale/en.json`、`locale/zh.json`，`meta.title = "DSH-ideal studio"`。
- 原创图标：`assets/icon.svg`（36×36 透明渐变环 + 玻璃透镜）及其 512 PNG 派生图。旧鲸鱼图标只作历史资产保留，不用于新的市场条目。
- 截图声明：`screenshots.json` 使用最新的真实窗口预览 `preview-sound-piano-v1.29.0.png`、`preview-unified-dock-v1.27.0.png`、`preview-accent-hermes-v1.26.0.png`；旧 `assets/screenshots/` 与本机历史草稿仅作存档，不再进入公开截图列表。预览里出现的本地创作台按钮和并行任务悬浮胶囊来自本机另装的伴侣插件，不是主题包自带功能。
- 发布校验：`node tools/check.mjs`。
- 上架表单与流程：`submission/dsh-market.yml` 与 `submission/SUBMISSION.md`；市场实际以 awesome-dsh-plugin 的条目为来源，需项目所有者提交和维护者审核。当前公开源码与 Release 为 v1.31.0（主分支、`v1.31.0` tag、Release 与 `dsh-theme-liquid-glass-1.31.0.tgz`）；收录条目已通过 PR #23525 合并，v1.29.0 条目更新 PR #24134 已合并，v1.31.0 的条目描述、版本、亮点与预构建包更新已提交上游审核，待维护者合并并重建目录。
