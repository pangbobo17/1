# HANDOFF — "What If" 动画系列制作交接

> 给新会话的 Claude：先通读本文件，再开始做下一期。用户（Pang）用中文沟通，**一律用中文回复**；视频本身是**英文、面向美国市场**。
> 上一期（HARD-TRUTH，《What If You Grew an Inch Every Time You Told a Hard Truth?》）已完整交付，全部源码在 `whatif/`。

---

## 1. 用户偏好（必须遵守）

- 回复用中文，简洁。进度问"还要多久"时给**实测**估算，不要说"快好了"后又拖。
- 交付文件放在会话里（SendUserFile）。文档交付用 **.md 文件**，不要用 Claude Docs。
- **不要把成片上传到 Google Drive**（连接器 10 MB 上限，且制作规矩禁止）。单文件发送上限约 400 MB：大文件用 `split -b 350M` 分卷发，附 Windows 合并命令 `copy /b a.vol1+a.vol2+... out.mp4`。
- 预览：**1080p，烧录中英双语字幕**（英文 Fredoka 在上，中文文泉驿正黑在下）。
- 成片：**4K60（3840×2160, 60fps），30 Mbps，不烧录任何字幕**，另交一份英文 `.srt`（按成片实际章节时长对齐）。
- **4K 只在用户明确说"过"之后渲染。** 改片流程：改完先发 1080p 预览 + 前后对比短片（v1/v2 标注对比），通过后再出 4K。
- 不要在片中加订阅条（用户试过后明确不要）。
- **片中不放片名卡**（黑底大字标题那种）。YouTube 标题已经有了，冷开场结束直接接正片。
- **固定主角 you**：见 `docs/characters/YOU.md`（黑色圆头、两只白色椭圆眼、无嘴、黄色毛线帽、橙色卫衣）。每期都用它，不要重新设计。
- 别的频道的参考图只是参考风格，不要照搬其角色。
- ElevenLabs 密钥：用户已放在本项目文档 **`Eric Api`** 里。开工时用 `project_read` 读出，写到容器 `~/.secrets/elevenlabs_key`（chmod 600），`tts_el.py` 从环境变量 `ELEVEN_API_KEY` 读取。**密钥绝不写进仓库、代码、提交信息或聊天回复。** 项目里读不到时再用 `request_credential`（host `api.elevenlabs.io`，header `xi-api-key`，代码里写 `proxy-injected`）。
- 提交信息/代码里不要写模型名。
- **用户发选题/大纲时先评估**（逻辑、能不能拍、和规则冲不冲突、时长成本），有问题直接提、可以反驳，不要一律说"可以做"。
- **审片意见先记、不先改**：用户提的和 Claude 自己发现的问题，都先记进项目文档 `claude/EPn_待改清单.md`，**用户说"改"之后再动手**。
- 预览和成片除了在会话里发，还要存一份到用户电脑 `D:\What If动画制作` 对应的那期文件夹（EP2 是"影子 相反"）。

## 2. 制作规矩（上一期的 production prompt v2，下一期默认沿用，除非用户给新 prompt）

- **风格**：扁平 2D 矢量卡通，粗描边、纯色填充。非 3D、非写实、非动漫。
- **计数器**（核心道具）：身高计数器在主角头顶，跟随主角，屏幕上大小恒定；数值严格按剧本锁定的链条走，**从不无故跳变**。缩小 = 红色 "BOINK!" + "−1 in"；长高 = 绿色 "BOINK!" + 向上箭头 + "+1 in"。**音效字只用 BOINK!**（不要 BLOOP/POMF 等）。不足 1 英尺只显示英寸（1", 2"…）。蒙太奇连发 BOINK 时计数器逐一跳。
- **FACT 卡**：表头统一写 "FACT"，一个大数字 + 一两行说明 + 出处。数字/措辞/出处必须与剧本锁定版**逐字一致**，屏上至少 2 秒。不得新增无出处的数据。
- **日期 pacer**：MONDAY…SATURDAY + 时间，一节一个。
- **运动量标准（硬指标，必须实测）**：全片 1fps 帧差均值 ≥ 20，**低于 5 的秒数最多 1 秒**。每章单测通过不代表全片通过——**一定要对拼好的全片再测一次**。工具：`tools/motion.py`。
- **配音**：ElevenLabs，**Eric**（VO），模型 `eleven_flash_v2_5`（便宜档，不用高级模型），**`language_code: 'en'` 必须强制**（否则个别句子会跑成别的口音）。VO speed .88；角色 speed .95。
- **音乐**：BGM 和 SFX 在旁白时压低（ducking）。注意：制作 prompt 原文要求"使用真实的免版权音乐，不要自己生成"，上一期用的是 `music.py` 程序化生成的配乐——**下一期开工前跟用户确认用哪种**。
- 每 3–4 秒切镜头，不允许 10 秒以上的静止画面。
- **镜头跟着旁白说的人走**：旁白说"你"就拍你，说"它/别人"就拍那个人；一句话里两个人都有动作时，在动作发生的那一刻切过去。
- **画面连续性（硬规矩，不许出现跳变）**：跨越多个镜头的卡片、图解、道具动画，计时一律跟着**台词或全局时间**（`t - at(key)`），**不准用镜头内时间 `lt`**——否则一切镜动画就从头重播。在一句台词中间加切镜时，只换背景/机位，前景的卡片和图解必须连续。每章 build 后必须做切点自查：把每个切点前后各一帧并排出图逐个看，确认没有"动画倒退、元素消失又出现、卡片位置跳一下"；同时查特写构图：脸/关键道具要在画面中上部、居中，不能被字幕挡住（特写机位按角色头部位置算，不要手填坐标）；再逐帧扫一遍帧差，所有突变都必须落在计划好的切点上。自查不过不准发预览。
- 结尾：剧本的结尾台词 + 约 7 秒 end screen（两个视频位 + 订阅位）。

## 3. 目录结构

```
whatif/
  lib/          base.js（人物/背景/道具绘制）, engine.js（时间线调度+计数器+卡片+镜头）, scenes.js（场景库）, Fredoka.ttf
  tools/        流水线脚本（见第 4 节）
  music.py      程序化配乐（cue: mischief/tender/tense/party；level: intro/groove/busy/break/soft/stop）
  sfx.py        程序化音效库（boink, rboink, whoosh, cardpop, ding, cheer, confetti … 50+ 个）
  tts_el.py     ElevenLabs 配音（voice map V，参数 SET）
  episodes/hard-truth/   上一期全部分章源码（shots.js, zh.json）、台词 json、成片 srt —— 当模板参考
docs/characters/  固定角色 you 的设定、绘制源码、头像
```

工作时：把 `whatif/` 复制到 scratchpad 的工作目录（如 `ep/`），所有命令在该目录下执行；视频/音频等大文件只放 scratchpad，**不要提交进仓库**。

## 4. 流水线（每一章 chNN）

1. **台词**：`lines_all.json` → `{"chNN": [[key, who, text], ...]}`；`lines_chNN.json` → `[[who, text], ...]`（同顺序）。who ∈ VO/YOU/MOM/DAWSON/MAYA/KYLE（新角色要在 `tts_el.py` 的 V 和 `engine.js` 的 WMAP/STY 里加）。
2. **配音**：`python3 tts_el.py lines_chNN.json voNN` → `python3 tools/vo_prep.py NN`（去静音，生成 `voNN/dur.json`）→ **`python3 tools/vo_check.py NN --fix`（必做）**：每句配音转文字和剧本逐字比对、检查句首句尾有没有多余声音，不合格自动重生成（最多 3 轮），全部 OK 才能进动画。动画时间轴按**真实配音时长**排。
3. **数据**：`tools/gen_data.py NN` 生成 `chNN/data.js` 和 `index.html`。**注意 `START` 字典（每章起始身高）是上一期硬编码的，新一期要改。**
4. **分镜动画**：写 `chNN/shots.js`。场景函数 `(t, lt, sh) => {world, hero, screen, cam?, blur?}`；时间线用：
   - `S(fn, {cam:[C(z,x,y), C(z,x,y)]})` 新镜头（起止镜头位置，自动插值+推镜+漂移）
   - `L(key, gap)` 播一句台词；`Wt(sec)` 等待；`M(name)` 打标记；`at(key)` 取台词开始时间
   - `E(±1, dt)` 计数器 ±1 英寸（自动 BOINK 字+音效）；`EB(±1, n, rate)` 连发蒙太奇
   - `X(sfx, dt, opts)` 音效；`MUS(level, cue)` 配乐段落；`END(pad)` 结束
   - 卡片：`factBig(t, t0, {big, lines, src, col, bigCol})`、`quoteBig(...)`；`pacer(t, t0, 'MONDAY', h0,m0,h1,m1)`
   - 角色：`hero(t, x, {...})`、`char('mom', t, x, inch, {...})`、`person(o, t)`；`say(t, key, x, y)` 对白气泡
   - 参考 `episodes/hard-truth/ch02/shots.js`。
5. **中文字幕**：`chNN/zh.json`（key → 中文）。
6. **构建**：`WORKERS=4 tools/build.sh NN` → cues → 混音 → 1080p30 渲染 → 烧双语字幕 → `motion.txt` → `contact.png`（接触表，用来自查画面）。**然后做切点自查（见第 2 节"画面连续性"），不过不准发。**
7. **全片预览**：`tools/assemble_preview.sh` → `HARD-TRUTH_preview_1080p.mp4` + 拼接 srt（改脚本里的文件名）。然后 `python3 tools/motion.py <全片>`。
8. **改版对比**：`tools/compare.py`（v1/v2 同一句台词处各截一段，顶部标注改了什么）。drawtext 标签里**不要出现 `%`**。
9. **4K 成片**：`tools/final4k.sh`（每章 `prender.sh chNN 60 2`，`VB=30M` 直接按 30 Mbps 编码，音频逐章 loudnorm −14 LUFS 后对齐视频时长拼接）。可断点续跑（已完成的 `final/vNN.mp4` 会跳过）。然后按 `final/vdur.txt` 重新对齐英文 srt。

## 5. 实测数据（用于估时）

- 4 核云容器：1080p30 每章约 2 分钟；全片 14 章重建约 25–30 分钟。
- 4K60：约 0.2 秒/帧（4 并发），**成片每 1 秒约需 13 秒渲染**；9 分钟成片约 2 小时。后台命令上限 2 小时，脚本可续跑。
- 4K60 30 Mbps、9 分钟 ≈ 2 GB。
- EP2（2 核容器）：1080p30 每章 100 秒左右约 8–10 分钟；全片 9:17 共 6 章，第一轮渲染加返工约 1.5 小时。两个章节同时渲染不会更快（CPU 只有 2 核）。

## 6. 踩过的坑

- EP2 第 1 章：为提高运动量在一句台词中间加了切镜，图解动画用的是镜头内时间 `lt`，切镜后从头重播，观众看到明显一跳（用户发现）。见第 2 节"画面连续性"。
- EP2 第 1 章：ElevenLabs 在一句句尾多生成了约 1.5 秒含糊人声（用户听出来的）。之后每章配音都要跑 `tools/vo_check.py`。
- 冷开场里别塞全屏解释卡：EP2 第 1 章两张卡连着放约 13 秒，用户觉得碍事。能在画面里演出来的就别用卡片讲。
- 全片运动量不达标的常见位置：FACT 卡、手机屏幕特写、角色静站的镜头。解法：镜头推进（engine 里每个镜头默认 +10% 推镜）、卡片闪光粒子 `cardSparkles`、卡片位移/旋转摆动、加大 cam 起止差。
- `while read` 循环里调用 ffmpeg/渲染会吃掉 stdin → 用 `while read -u 3 ...; done 3< file`。
- 等待函数叫 `Wt()`，不要叫 `W`（和常量冲突）。
- Pacer 胶囊宽度要随星期名长度变（WEDNESDAY/THURSDAY）。
- 字幕不要挡住特写画面里的关键内容（眼睛、道具）——调 cam。
- 同一角色在不同场景必须一致（服装道具变化要按剧情延续，例如周四开场主角穿袜子毛衣）。
- 品牌名：不要出现真实商标/logo（ROOMBA 只写字，不画 iRobot 标）。
- ElevenLabs 不加 `language_code:'en'` 时个别句子口音跑偏。
- 远程连接用户电脑（Remote Control）目前在用户的 Windows 机上不可用（文件夹显示 not_available，可能是桌面版需要更新）。默认在云端渲染。

## 7. 新一期开工清单

1. 拿到用户的剧本、分镜、production prompt（若有新 prompt，以新的为准）。
2. 确认：配乐来源（程序化 vs 免版权曲库）、时长目标、角色表（you 固定）。
3. 从项目文档 `Eric Api` 读取 ElevenLabs 密钥（见第 1 节）。
4. 冷开场先做 30 秒样片给用户确认风格 → 通过后做全片。
5. 每章 build → 看 contact.png 自查 → 全片拼接 → 全片运动量 → 发 1080p 双语预览。
6. 用户审片意见 → 改 → 前后对比短片 + v2 预览 → 用户说"过" → 4K60 + 英文 srt → 分卷交付。
7. 交付后可提供：标题/简介/章节时间戳/标签、封面提示词（GPT 用，风格参考用户提供的图，人物按 you 的设定写）。
