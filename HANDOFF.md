# What If 系列 · 制作规则（每次开工前先读）

> 源码与流水线：GitHub `pangbobo17/1`，分支 `claude/brave-planck-ha7rad`（不合并到主分支）。新会话先拉这个分支。
> 本文件与仓库里的 `HANDOFF.md` 内容一致；规则有改动时两边一起更新。（2026-12-03 片尾会话对仓库只读，它的改动已由 EP2 会话同步进 `HANDOFF.md`。2026-12-04 EP4 剧本会话把"不用全屏 FACT 卡"等改动同步进了 `HANDOFF.md`。）


> 给新会话的 Claude：先通读本文件，再开始做下一期。用户（Pang）用中文沟通，**一律用中文回复**；视频本身是**英文、面向美国市场**。
> EP3（不用睡觉，暂定标题《What If You Never Had to Sleep, But Everyone Else Still Did?》，发布时再定）：剧本 v3 在项目文档 `claude/EP3_never_sleep_script_v3.md`（v3 只把三张 FACT 卡改成场景内演出，台词没变），源码在 `whatif/episodes/never-sleep/`，共用素材 `whatif/lib/ep3.js`（夜空、城市天际线和梦泡泡、鲸鱼公交、卧室、浴室镜子等）。12-04 先后做了全片预览 v1、v2（旧版已从审片台删掉）。v2 已按剧本 v3 把三处事实改成场景内 FACT TAG（`factTag()` 在 `lib/ep3.js`），全片运动量 PASS（只有第 21 秒低于 5）。用户审 v2 后（12-04）：补嘴（所有角色），1:09 群聊气泡溢出、1:30 书架箱子看不懂两处已改；片段审核（`projects/ep3-clips-v5`）通过后，**全片预览 v3（11:32，含片尾）在审片台 `projects/ep3-full-v3`**，等用户审；全片运动量 PASS（均值 26.8，只有第 21 秒低于 5）。片段渲染工具 `tools/clip.sh chNN 起 止 out.mp4`。配乐 8 首见 `episodes/never-sleep/music/README.md`，发布时简介逐首署名。
> EP4（看见声音，暂定标题《What If You Could See Every Sound?》）：大纲 v2 在项目文档 `claude/EP4_see_sound_outline_v2.md`，剧本 v1 在 `claude/EP4_see_sound_script_v1.md`（2060 词，约 10 分钟）。源码在 `whatif/episodes/see-sound/`（`voices.json`：本期 BARISTA 用 MOM 的声音、FIREFIGHTER 用 KYLE 的声音），共用素材 `whatif/lib/ep4.js`（咖啡馆、声音形状 sndStar/sndBubble/sndCloud/sndNeedle/sndBlob/sndMorph、SOUND TAG `soundTag()`、地铁站和世界地图、咖啡馆后墙燃气管）。12-04 做了冷开场样片和全片 v1（旧版已从审片台删掉），用户审了 10 条；v2（`ep4-full-v2`，11:09，全员有嘴 + 10 条意见和自查 3 条都改了）在审片台，等用户审。v2 全片运动量均值 25.2，低于 5 的只有第 35 秒。拼接脚本 `whatif/tools/assemble_ep4.sh`，审片台记录生成 `whatif/tools/board_ep4.py`。剧本两处台词按配音改过：第 2 章 f 句末加 gets，结尾改成 "So where did it come from?"。以后各章沿用"人说的话 = 带字的泡泡，其他声音 = 形状 + 小拟声词"。
> EP5（肚子里的细菌，暂定标题《What If You Could See the Bacteria Inside You?》）：大纲 v1 在项目文档 `claude/EP5_gut_bacteria_outline_v1.md`，剧本 v1 在 `claude/EP5_gut_bacteria_script_v1.md`（2002 词，约 9:50）。源码在 `whatif/episodes/gut-bacteria/`（`eplibs.txt` = ep3 ep4 ep5；`voices.json`：DOCTOR 用 MOM 的声音），共用素材 `whatif/lib/ep5.js`（细菌角色 `bug()`、肠道城 `gutCity()`/天际线 `GB`、卫衣上的圆窗 `bellyWin()`、舷窗转场 `porthole()`、甜甜圈）。细菌不配人声，只用带字泡泡 + `sfx.py` 里新加的叽喳声 `chirps/tinygroan/tinycheer`。12-04 冷开场样片 v1（第 1 章，67 秒，运动量 PASS 均值 30.5，切点自查 0 可疑）在审片台 `ep5-coldopen-v1`，等用户审。配乐见 `episodes/gut-bacteria/music/README.md`。
> EP6（听见谎言，暂定标题《What If You Could Hear Lies?》）：大纲 v1 在项目文档 `claude/EP6_hear_lies_outline_v1.md`，剧本 **v2** 在 `claude/EP6_hear_lies_script_v2.md`（1973 词，约 10 分钟；v1 嫌短）。源码在 `whatif/episodes/hear-lies/`（`eplibs.txt` = ep3 ep4 ep6；`voices.json`：INTERVIEWER/EMPLOYEE 用 DAWSON 的声音），共用素材 `whatif/lib/ep6.js`（谎言 `LIE()`/真话 `TRUTH()` 登记、四种裂纹 `lieMark()`/`bigCracks()`、白色光环 `halo()`、空气噪点 `specks()`、左上角计数牌 `liesBadge()`、Glosscorp 玻璃会议室/大堂/玻璃大楼、Little Oak 工作室、`handsOver()` 把手画在脸前面）。`sfx.py` 新加 `lie_small/lie_big/lie_kind/lie_cruel/quiet_in/roomtone`。**配乐改用冷门曲库**（用户 12-04 要求，不用 Kevin MacLeod）：FMA 上的 CC0 作者 Komiku / HoliznaCC0 / Monplaisir，试听页 https://claude.ai/artifact/FkjqiHeRz7rXr6BzYQoThX ，用户还没选，第 1 章暂用 1A《Pretending》；见 `episodes/hear-lies/music/README.md`。12-04 先做冷开场样片（已被全片取代并从审片台删掉）；同日用户说"做全篇"，**全片 v1 做完并上了审片台 `projects/ep6-full-v1`**，等用户审（6 章 + 片尾 10:55，全片运动量 PASS 均值 25.7、低于 5 的 0 秒；拼接 `tools/assemble_ep6.sh`，输出 `HEARLIES_preview_1080p.mp4`）。配乐用户还没选，全片按每段第一感觉暂定（见 music/README.md），选好后各章 `tools/resub.sh NN` 重混即可。计数牌锁定：谎言 1–34、沉默 1–19，各章开头用 `BASE.lies/sil/flip` 接上一章。第 3 章派对嘈杂段 = `sfx crowd03`（预混 TTS）。审片台上限约 1 GB：12-04 用户同意删掉所有旧版本，现在只留各期最新一版（EP3 全片 v3、EP3 片段 v5、EP4 全片 v2、EP5 冷开场 v1、EP6 全片 v1）；以后满了，先问用户再删被取代的旧版。审片台记录生成 `whatif/tools/board_ep6.py`（在 EP6 工作目录里跑）。`vo_check.py` 现在忽略重音符号（résumé == resume）。
> EP7（听懂婴儿，标题《What If You Could Understand Babies?》）：大纲 v1 `claude/EP7_understand_babies_outline_v1.md`，剧本 v1 `claude/EP7_understand_babies_script_v1.md`（约 1720 词 + 46 个婴儿泡泡，约 10 分钟；用户定：App 叫 CRYBUDDY、隔壁婴儿叫 Benji、结尾所有婴儿同时转头）。第 1 章 l 句按配音改成 "By Wednesday, they'll be everywhere you go."（原句 "escape them" 的 them 两次被吞）。**本期起用三层景深**（`lib/depth.js`，见第 2 节）。源码在 `whatif/episodes/understand-babies/`（`eplibs.txt` = ep3 ep4 ep6 ep7 depth；`voices.json`：BUS MOM/NEIGHBOR MOM 用 MAYA、APP DAD 用 DAWSON、CAFE MOM/DOCTOR 用 MOM、NEIGHBOR DAD 用 KYLE），共用素材 `whatif/lib/ep7.js`（婴儿 `baby()` 三档 newborn/infant/toddler、Benji 固定造型 `BENJI`、翻译泡泡 `babyBubble()`（CRY 粉/BABBLE 黄/COO 绿/WHIMPER 紫，`rough` 0–1 = 疼的毛糙外框）、背带 `carrierStraps/carrierPouch/carrierBaby`、婴儿车 `stroller()`、购物车 `cart()`、袜子/奶瓶，透视场景 `streetPersp/aislePersp/cafePersp/hallPersp`）。婴儿不配人声：泡泡 + ElevenLabs 音效生成的婴儿声（30 条原始 mp3 在 `episodes/understand-babies/sfx/`，用户试听 5 类全过），混音里 `X('bb', dt, {name, amp})`（`sfx.py` 的 `bb()`）。章节里每个镜头用 `DS(build)` 包装（`ch01/shots.js`），三层放 world、cam 固定，泡泡/日期牌/闪回标签放 screen（不虚化）。配乐沿用冷门曲库，第 1 章暂用 Komiku《The weekly fair》（见 `music/README.md`，用户还没试听）。12-04 **冷开场样片 v1（第 1 章，69.7 秒）在审片台 `projects/ep7-coldopen-v1`**，等用户审；运动量 PASS（均值 26.6，低于 5 的 0 秒），切点自查 0 可疑。2 核容器上这章 build 实测约 9 分钟（三层虚化比平铺慢约一倍）。设计静帧 `episodes/understand-babies/design/`。
> EP8（脸红一次 10 美元，标题《What If You Got $10 Every Time You Blushed?》）：12-04 用 vidIQ 查重（同题全是暗恋/学校/测谎路线），用户要求路线不撞。大纲 v1 `claude/EP8_blush_money_outline_v1.md`（主角上班族；用户定：结尾钩子 A"藏住一次脸红扣 100 美元"、第 4 章 Feinberg 只进旁白、第 6 章爸爸不出声、配乐冷门曲库）。**剧本 v3 `claude/EP8_blush_money_script_v3.md`**（12-04 用户说"可以"）：全片只有一条规律"别人看着你 → 你脸红 → 10 美元"；第 1 章 = 冷开场 v3（台词四版才定，见 script_v2）；第 2–6 章：周二让别人看你（Kyle 说"你脸红了"、第一次举手、第一次出声唱生日歌，FACT 215 Riddell & Nikolić 2025）→ 周三上台唱 K、夜里一个人循环重看录像（FACT 40 Nikolić 2024 Proc R Soc B）→ 周四客户面前泼咖啡不躲、删掉录像 → 周五/六陪怕脸红的 Maya 上台致辞 → 周日约全公司唱 K、打给爸爸、新规则钩子。余额链锁定 $0→$20→$80→$200→$1,260→$1,270→$1,310→$1,320。源码 `whatif/episodes/blush-money/`（`eplibs.txt` = ep3 ep4 depth ep8；第 2–6 章各有 `chNN/libs.txt` = ep8s.js；`voices.json`：REYES 用 MOM；RAJ 在 `tts_el.py` 里新加了自己的声音 Antoni，免得和老板 DAWSON 撞），共用素材 `whatif/lib/ep8.js`（透视房间 `room8`/`box8`、坐着 `seat8`、站着 `stand8(t,X,Z,hM,style,extra,FL)`、后脑勺 `backHead8`、脸红 `BLUSH8`/`blushK`、余额牌 `bankPill`/`kaching8`/`KC8`+`BAL0`）和 **`whatif/lib/ep8s.js`**（第 2–6 章共用：`cam8` 半线性缓动、会议室/办公室/茶水间/玄关/日落街/KTV 舞台和观众 `barCrowd`/卧室 `bedroom8`（车灯扫过 + 手机光变色）/玻璃会议室/餐馆/婚礼大厅（`back` 反向）/粉色洗手间/夜街/周日厨房/公寓外墙；手机屏 `notifScr/videoScr/chatScr/contactsScr/callScr/statementScr/deleteScr/splitScr`、拇指 `thumb8`、FACT TAG `fact8`、背影人群 `backBody8/backCrowd8`、话筒 `MICH/micIn`）。音效：ElevenLabs 生成 14 条（`episodes/blush-money/sfx8/*.mp3`：笑声、跟拍子鼓掌、蟋蟀、心跳、跑调哼唱、生日歌、环境声等），`sfx.py` 的 `ef8(name, amp, dur)`。配乐同专辑 Komiku CC0（见 `music/README.md`），`mixch.py` 支持 `'track:名字~'` 循环。**全片预览 v1（8:00 含片尾）在审片台 `projects/ep8-full-v1`**，等用户审（全片运动量 PASS 均值 23.4，低于 5 的只有第 372 秒；拼接 `tools/assemble_ep8.sh` → `BLUSHMONEY_preview_1080p.mp4`，审片台记录 `tools/board_ep8.py`；审片台空间只剩约 170 MB，这版是 crf 22 重编码、按 1 分钟切成 8 段传的，约 103 MB）。冷开场 v1/v2/v3 还在审片台上（用户没说删）。Claude 自查 6 条记在 `claude/EP8_待改清单.md`（B–G）。
> 上一期（HARD-TRUTH，《What If You Grew an Inch Every Time You Told a Hard Truth?》）已完整交付，全部源码在 `whatif/`。EP2（REFLECTION，《What If Your Reflection Did the Opposite?》）源码在 `whatif/episodes/reflection/`，共用素材在 `whatif/lib/ep2.js`。

---

## 1. 用户偏好（必须遵守）

- 回复用中文，简洁（**过程中的说明也用中文**，不要夹英文）。进度问"还要多久"时给**实测**估算，不要说"快好了"后又拖。
- **预览视频不发到对话框**（2026-12-04 用户说：审片台已经有了），只放审片台；4K 成片等最终交付物另说。文档交付用 **.md 文件**，不要用 Claude Docs。
- **不要把成片上传到 Google Drive**（连接器 10 MB 上限，且制作规矩禁止）。单文件发送上限约 400 MB：大文件用 `split -b 350M` 分卷发，附 Windows 合并命令 `copy /b a.vol1+a.vol2+... out.mp4`。
- 预览：**1080p，烧录中英双语字幕**（英文 Fredoka 在上，中文文泉驿正黑在下）。
- 成片：**4K60（3840×2160, 60fps），30 Mbps，不烧录任何字幕**，另交一份英文 `.srt`（按成片实际章节时长对齐）。
- **4K 只在用户明确说"过"之后渲染。** 改片流程：改完把新版 1080p 预览放进审片台，通过后再出 4K。**不再做前后对比短片，也不放进审片台**（2026-12-04 用户说）。
- 不要在片中加订阅条（用户试过后明确不要）。
- **片中不放片名卡**（黑底大字标题那种）。YouTube 标题已经有了，冷开场结束直接接正片。
- **片中不放全屏静态的 FACT 科普卡**（2026-12-04 用户说"影响观感"，所有新做的部分都适用；已经做完的 EP1、EP2 和 EP3 冷开场不回头改）。事实改成场景内动画，做法见第 2 节。
- **固定主角 you**：见 `docs/characters/YOU.md`（黑色圆头、两只白色椭圆眼、黄色毛线帽、橙色卫衣）。每期都用它，不要重新设计。
- **you 有嘴（2026-12-04 用户定，方案 A：一直有嘴）**：**之后所有新做的镜头默认都加嘴**；已经做好的旧片段不用管、不回头改。嘴是白色线条，张嘴时内部填红、白色描边；**所有角色都有嘴（12-04 用户定，不只是 you）**。**不说话时按表情闭着嘴**（平静微笑的弧线、开心的大弧线、坏笑、担心的波浪、难过下弯、生气咬牙、震惊小 O；参考 `docs/characters/you/you_mouth_expr.png`），**不是一条横线，也不张着**；**只有说话时才张嘴**，按配音音量开合（闭 / 半开 / 全开，`tools/vo_env.py` 生成的音量包络），字与字之间会闭上。每个角色只在自己的台词时动嘴（`char()` 自动带上是谁；直接 `person()` 画的配角在"有别的角色说话"时动嘴）。代码在 `whatif/lib/mouth.js`（`docs/characters/you/mouth.js` 是同一份），用法见 `docs/characters/YOU.md` 和项目文档 `claude/you_嘴巴源码.md`。`gen_data.py` 新生成的章节页面会最后加载 `mouth.js`，`build.sh` 会先跑 `vo_env.py`；**已有 `index.html` 的旧章节不受影响**。有嘴以后剧本可以写吃喝、说话、大笑、吐舌头这类动作。
- 别的频道的参考图只是参考风格，不要照搬其角色。
- ElevenLabs 密钥：用户已放在本项目文档 **`Eric Api`** 里。开工时用 `project_read` 读出，写到容器 `~/.secrets/elevenlabs_key`（chmod 600），`tts_el.py` 从环境变量 `ELEVEN_API_KEY` 读取。**密钥绝不写进仓库、代码、提交信息或聊天回复。** 项目里读不到时再用 `request_credential`（host `api.elevenlabs.io`，header `xi-api-key`，代码里写 `proxy-injected`）。
- 提交信息/代码里不要写模型名。
- **用户发选题/大纲时先评估**（逻辑、能不能拍、和规则冲不冲突、时长成本），有问题直接提、可以反驳，不要一律说"可以做"。
- **审片意见先记、不先改**：用户提的和 Claude 自己发现的问题，都先记进项目文档 `claude/EPn_待改清单.md`，**用户说"改"之后再动手**。
- **预览片和代码都不放用户电脑**（2026-12-04 用户明确说；以前存 `D:\What If动画制作` 的做法作废）。
- **预览放进"审片台"**（用户自己的 artifact：https://claude.ai/artifact/Qvnsx8KcwGqFKtUVxozHxw ，slug `c1c4e1f1-9b52-4afc-ae61-49227dd3e994`）：mp4 用 `upload_asset` 传成素材（单个 ≤32 MiB，超了就分段），再在数据库 `projects/<id>` 写一条记录：`title, episode, version, created, duration, fps, pauses, chapters[{name,start,end}], segments[{start,dur,url}], shots[{id,start,end,en,zh,checks[{ok,text}]}]`。用户的意见在 `reviews` 集合（`pid`、`sid`、`status`、`note`、`marks[{t,x,y,note}]`），整体意见在 `overall/<pid>`。**不在会话里另发视频。**2026-12-04 用户让把审片台里以前的旧片子全删了，现在只放 What If 的。

## 2. 制作规矩（上一期的 production prompt v2，下一期默认沿用，除非用户给新 prompt）

- **风格**：扁平 2D 矢量卡通，粗描边、纯色填充。非 3D、非写实、非动漫。
- **频道定位：有科学依据的 What If（2026-12-04 用户定）**：同类 What If 频道大多是纯编的设定故事，没有知识含量；我们要和它们区别开。每期的设定都要连上真实科学（心理学、生理学、物理……），故事里讲清"现实里真的是这样"，结尾升华到观众自己的生活。知识点用场景内演出 / FACT TAG 放进剧情，**不能打断节奏**（EP1 的教训）；结尾的道理要演出来，不说教。选题时先问：这个设定背后有没有扎实的研究可讲？没有就不选。所有数据都要有出处，不编数字。选题查重时，同类视频几乎都是这种纯编的故事（2026-12-04 搜了 30 多条），所以"有真科学"本身就是我们和别人的区别，标题和封面也要尽量透出这一点。
- **计数器**（核心道具）：身高计数器在主角头顶，跟随主角，屏幕上大小恒定；数值严格按剧本锁定的链条走，**从不无故跳变**。缩小 = 红色 "BOINK!" + "−1 in"；长高 = 绿色 "BOINK!" + 向上箭头 + "+1 in"。**音效字只用 BOINK!**（不要 BLOOP/POMF 等）。不足 1 英尺只显示英寸（1", 2"…）。蒙太奇连发 BOINK 时计数器逐一跳。（这是 EP1 的道具；**每期的核心道具要换**，EP2 用的是"同步条"，EP3 是 BANKED HOURS 沙漏罐，EP4 是 SOUND TAG。）
- **事实（2026-12-04 起，替代旧的全屏 FACT 卡）**：
  - **不切走、不铺满全屏、不静止。** 事实要长在当前场景里，画在场景中的物件上（锅盖、墙上的地图、天空、报纸、梦泡泡……），用动画把它"演"出来，镜头照常推移。
  - **FACT TAG**：小胶囊标签、粗描边，前面一个小 "FACT" 字样，钉在相关物件旁边，跟着物件和镜头走。上面只写一个关键数字 + 一行极短说明；出处用更小一号的字挂在下面一行。
  - 保留的硬规矩：数字/措辞/出处与剧本锁定版**逐字一致**，屏上至少 2 秒；不得新增无出处的数据；一条事实只跟一句旁白（约 3–4 秒）；两条事实不挨着放；冷开场不放事实。
  - FACT TAG 放画面中上部，**不进字幕区**；同屏有其他标签时让它们暂时隐藏。
  - 旧的 `factBig()` / `quoteBig()` 全屏卡**新做的部分不再用**（EP1、EP2、EP3 冷开场已做完的不回头改）。
- **日期 pacer**：MONDAY…SATURDAY + 时间，一节一个。
- **运动量标准（硬指标，必须实测）**：全片 1fps 帧差均值 ≥ 20，**低于 5 的秒数最多 1 秒**。每章单测通过不代表全片通过——**一定要对拼好的全片再测一次**。工具：`tools/motion.py`。
- **配音**：ElevenLabs，**Eric**（VO），模型 `eleven_flash_v2_5`（便宜档，不用高级模型），**`language_code: 'en'` 必须强制**（否则个别句子会跑成别的口音）。VO speed .88；角色 speed .95。
- **音乐**：**EP3 起用真实免版权曲库**（用户 12-04 定）：Kevin MacLeod / incompetech.com，CC BY 4.0，发布时简介里必须署名（"Music: 曲名 by Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0"）。容器能直接下 incompetech 的 mp3（Pixabay、chosic 会被拦），转成 48 kHz wav 放 `music/`。`mixch.py` 加了 `MUS(level, 'track:名字[@起始秒]')`（音量档：intro .6 / soft .55 / groove .85 / busy 1 / break .4 / stop 0）。BGM 和 SFX 在旁白时压低（ducking）。注意：制作 prompt 原文要求"使用真实的免版权音乐，不要自己生成"，上一期用的是 `music.py` 程序化生成的配乐——**下一期开工前跟用户确认用哪种**。（片尾已定：**无配乐，只有音效**。）
- **标题承诺前 30 秒兑现（2026-12-04 用户定）**：YouTube 标题里承诺的那件事（核心设定/核心画面），必须在片子前 30 秒出现，至少要用闪回预告出来。写剧本时就检查，大纲和剧本里写明"标题承诺在第几秒兑现"。标题和封面负责拉点击，片子开头负责接住；两者对不上，点进来的人就会走。
- 每 3–4 秒切镜头，不允许 10 秒以上的静止画面。
- **运镜要有目的（2026-12-04 用户定，EP8 审片）**：连续的镜头不能跳帧；**不要没有意义的同一个镜头长时间晃动**。每个镜头只留一个有目的的运镜（推近、拉远、升起、摇、转焦），不加闲置的漂移/呼吸式晃动（EP8 起 `CH.drift = 0`），道具（手机等）不要无故左右摆；同一机位不要在句中再切一刀（看起来像跳帧），要切就换真正不同的机位。运动量不够时靠换机位、有意义的动作和光影补，不靠晃。
- **三层景深（2026-12-04 用户定，EP7 起所有新做的镜头）**：画面不再是"人物侧面排成一排 + 平铺背景"，每个镜头分三层：**前景**（离镜头很近、被画框切掉一部分的大物件：另一个人的后脑勺和肩膀、椅背、栏杆、植物……）**虚化**；**中景**是这一镜的主体，**清楚**；**背景**是一点透视的房间/街道（墙、地板、天花板往消失点收，道具按远近缩小），**略虚 + 一层薄雾**。镜头横移/推进时三层自然产生视差（前景走得最快）。对话用**过肩镜头 + 反打**；剧情需要时用**转焦**（`rackFocus`）把清楚的层换掉。代码在 `whatif/lib/depth.js`（透视 `dpProj`、三层合成 `depthLayers`、对焦预设 `DOF`、前景视差 `fgX`、前景后脑勺 `backHead`、透视公交车厢 `busPersp`），本期 `eplibs.txt` 里加 `depth.js`。样片和用法：`whatif/episodes/understand-babies/dof_test/`（审片台 `ep7-dof-test-v1`）。
  - 注意：虚化会把帧差测低（样片 13.6 秒均值只有 16.3）。用这种镜头时更要勤切镜，糊掉的层里加会动的东西（窗外车灯、楼房滑过、浮动光点），全片运动量照样按硬指标测。
  - 每个镜头多一层前景，估时按每章多 20–30% 算。
  - 字幕、FACT TAG、泡泡、计数器等 UI 画在三层**之上**，不虚化。
- **镜头跟着旁白说的人走**：旁白说"你"就拍你，说"它/别人"就拍那个人；一句话里两个人都有动作时，在动作发生的那一刻切过去。
- **画面连续性（硬规矩，不许出现跳变）**：跨越多个镜头的卡片、图解、道具动画，计时一律跟着**台词或全局时间**（`t - at(key)`），**不准用镜头内时间 `lt`**——否则一切镜动画就从头重播。在一句台词中间加切镜时，只换背景/机位，前景的卡片和图解必须连续。每章 build 后必须做切点自查：把每个切点前后各一帧并排出图逐个看，确认没有"动画倒退、元素消失又出现、卡片位置跳一下"；同时查特写构图：脸/关键道具要在画面中上部、居中，不能被字幕挡住（特写机位按角色头部位置算，不要手填坐标）；再逐帧扫一遍帧差，所有突变都必须落在计划好的切点上。自查不过不准发预览。
- **结尾**：剧本的结尾台词 → 直接接**系列通用片尾** `WhatIf_endcard_4k60.mp4`（2026-12-03 用户定稿）：7 秒，LIKE / SUBSCRIBE / NOTIFY 三个同款"图标 + 字"胶囊按钮居中偏上，you 小跳步入场、挨个用头顶亮，最后欢呼；无配乐只有音效。源码和用法见项目文档 **`claude/片尾源码.md`**（仓库里也有一份：`whatif/episodes/reflection/endcard/`）。不再做"两个视频位 + 订阅位"的 end screen；每期都用同一个片尾，不要每期重做。

## 3. 目录结构

```
whatif/
  lib/          base.js（人物/背景/道具绘制）, engine.js（时间线调度+计数器+卡片+镜头）, scenes.js（场景库）, ep2.js（EP2 共用：镜子/倒影/同步条/各场景）, ep3.js（EP3 共用）, depth.js（三层景深/一点透视，EP7 起）, mouth.js（you 的嘴，最后加载）, Fredoka.ttf
  tools/        流水线脚本（见第 4 节）
  music.py      程序化配乐（cue: mischief/tender/tense/party；level: intro/groove/busy/break/soft/stop）
  sfx.py        程序化音效库（boink, rboink, whoosh, cardpop, ding, cheer, confetti … 50+ 个）
  tts_el.py     ElevenLabs 配音（voice map V，参数 SET）
  episodes/hard-truth/   EP1 全部分章源码
  episodes/reflection/   EP2 全部分章源码（ch01–ch06、endcard、lines_all.json）
  episodes/never-sleep/  EP3 源码（eplibs.txt、lines_*.json、chNN/{shots.js,zh.json,en_split.json}）；配乐 wav 不进仓库，按 music/README.md 重新下载
docs/characters/  固定角色 you 的设定、绘制源码、头像
```

工作时：把 `whatif/` 复制到 scratchpad 的工作目录（如 `ep/`），所有命令在该目录下执行；视频/音频等大文件只放 scratchpad，**不要提交进仓库**。

## 4. 流水线（每一章 chNN）

1. **台词**：`lines_all.json` → `{"chNN": [[key, who, text], ...]}`；`lines_chNN.json` → `[[who, text], ...]`（同顺序）。who ∈ VO/YOU/MOM/DAWSON/MAYA/KYLE（EP2 加了 LADY/BARISTA/BOSS，分别复用 MOM/MAYA/DAWSON 的声音；新角色要在 `tts_el.py` 的 V 和 `engine.js` 的 WMAP/STY 里加）。
2. **配音**：`python3 tts_el.py lines_chNN.json voNN` → `python3 tools/vo_prep.py NN`（去静音，生成 `voNN/dur.json`）→ **`python3 tools/vo_check.py NN --fix`（必做）**：每句配音转文字和剧本逐字比对、检查句首句尾有没有多余声音、**语速和句中停顿**（每词超过 0.8 秒、或句中空白超过 0.6 秒〔6 词以内的短句〕/1.2 秒〔长句〕都算不合格），不合格自动重生成（最多 3 轮），全部 OK 才能进动画。标 `[WARN 1 word differs]` 的多半是转写听错（"for/four"、"laugh/laughed"），但"slide slide"这种重复要重生成。动画时间轴按**真实配音时长**排。之后 **`tools/vo_env.py NN`** 生成 `voNN/env.json`（you 对口型用的音量包络，见第 1 节；`build.sh` 会自动跑）。
3. **数据**：`tools/gen_data.py NN` 生成 `chNN/data.js` 和 `index.html`（会自动带上 `lib/ep2.js`；工作目录里有 `eplibs.txt` 时，再加载里面列的库，EP3 是 `ep3.js`）。新生成的 `index.html` 最后加载 `lib/mouth.js`；有 `voNN/env.json` 时 `data.js` 带上 `VOENV`。
4. **分镜动画**：写 `chNN/shots.js`。场景函数 `(t, lt, sh) => {world, hero, screen, cam?, blur?}`；时间线用：
   - `S(fn, {cam:[C(z,x,y), C(z,x,y)]})` 新镜头（起止镜头位置，自动插值+推镜+漂移）
   - 句中切镜：`TL.shots.push({ a: 时间, f: 场景函数, cam: [...] })`（场景里的动画必须按台词计时）
   - `L(key, gap)` 播一句台词；`Wt(sec)` 等待；`M(name)` 打标记；`at(key)` 取台词开始时间
   - `E(±1, dt)` 计数器 ±1 英寸（自动 BOINK 字+音效）；`EB(±1, n, rate)` 连发蒙太奇
   - `X(sfx, dt, opts)` 音效；`MUS(level, cue)` 配乐段落；`END(pad)` 结束
   - 事实：用场景内动画 + FACT TAG（见第 2 节）；旧的全屏卡 `factBig(...)`、`quoteBig(...)` 新做的部分不再用。`pacer(t, t0, 'MONDAY', h0,m0,h1,m1)`
   - 角色：`hero(t, x, {...})`、`char('mom', t, x, inch, {...})`、`person(o, t)`；`say(t, key, x, y)` 对白气泡。嘴（所有角色）：不写时不说话按表情闭嘴、说话自动开合；`{mouth:'laugh'}` 可强制指定嘴型（只在剧情需要时用）；新表情 `mood:'sad'|'angry'|'wink'`，腮红 `blush:true`
   - 特写机位用 `CF(x, z, sy, headY)`（EP2 的 ep2.js 里），按头部位置算，不手填坐标
   - 参考 `episodes/reflection/ch01/shots.js`。
5. **中文字幕**：`chNN/zh.json`（key → 中文）。长句可在 `chNN/en_split.json` 写 `{key:"前半|后半"}`，zh 里同样用 `|` 分段，字幕会拆成两条。
6. **构建**：`WORKERS=4 tools/build.sh NN` → cues → 混音 → 1080p30 渲染 → 烧双语字幕 → `motion.txt` → `contact.png` → **`cutcheck.png`（切点自查，自动列出可疑跳变）**。只改了字幕/音效时用 `tools/resub.sh NN`，不用重渲画面。
7. **全片预览**：EP2 用 `tools/assemble_ep2.sh`（拼 6 章 + 通用片尾 + 拼接 srt）。然后 `python3 tools/motion.py <全片>`。
8. **改版对比**：`tools/compare.py`（v1/v2 同一句台词处各截一段，顶部标注改了什么）。**12-04 起默认不做**，用户要时才做。drawtext 标签里**不要出现 `%`**。
9. **4K 成片（用户电脑显卡渲染，2026-12-03 起；⚠️ 12-04 用户说别把代码放他电脑，这条要先问过用户再用，默认走第 10 条云端）**：用户 PC 是 RTX 4060 Ti / i5-12400F / 16 GB，装好了 Node、ffmpeg（带 NVENC）、Chrome。云端没有 PC 的命令行，做法见仓库 `whatif/tools/render4k_win/README.md`：在云端做好音频（各章 loudnorm 后按 4K 帧数补齐）和英文 srt，把渲染包用 `device_commit_files` 放到 `D:\What If动画制作\<这期>\render4k\`，在文件资源管理器里双击 `run_4k.bat`（终端窗口只能点、不能打字），进度看 `progress.log`。**截图必须用 CDP `Page.captureScreenshot`（JPEG 95，clip scale 2）**，Playwright 的 `page.screenshot` 在 Windows Chrome 上 4K 每帧要 0.94 秒，CDP 方式只要 0.12 秒；3 路并行全片 9 分钟约 20 分钟。用户要求 3 路、码率 20–40 Mbps（用 NVENC VBR 30M）。要停止渲染就双击 `stop_render.bat`。
10. **4K 成片（云端备用）**：`tools/final4k.sh`（每章 `prender.sh chNN 60 2`，`VB=30M` 直接按 30 Mbps 编码，音频逐章 loudnorm −14 LUFS 后对齐视频时长拼接）。可断点续跑（已完成的 `final/vNN.mp4` 会跳过）。然后按 `final/vdur.txt` 重新对齐英文 srt。最后接上系列通用片尾 `WhatIf_endcard_4k60.mp4`（同为 4K60 / 30 Mbps / 48 kHz，可直接拼接）。

## 5. 实测数据（用于估时）

- 4 核云容器：1080p30 每章约 2 分钟；全片 14 章重建约 25–30 分钟。
- 4K60：约 0.2 秒/帧（4 并发），**成片每 1 秒约需 13 秒渲染**；9 分钟成片约 2 小时。后台命令上限 2 小时，脚本可续跑。
- 4K60 30 Mbps、9 分钟 ≈ 2 GB。
- 2026-12-03 的容器只有 **2 核 / 7.8 GB**：7 秒片尾 4K60 用 2 路渲染约 3.5 分钟（约 30 秒渲染 / 1 秒成片）。开工先 `nproc`、`free -h` 看配置再估时。
- 同一台 2 核容器上 EP2：1080p30 每章 100 秒左右约 8–10 分钟；全片 9:17 共 6 章，第一轮渲染加返工约 1.5 小时。两个章节同时渲染不会更快。
- 剧本词数 → 成片时长：EP2 实测约 203 词/分钟（含停顿和音效段落）。
- EP5 冷开场（67 秒）在 2 核容器上 `WORKERS=2 tools/build.sh 01` 实测 5 分钟。
- EP8 冷开场（69 秒，整章三层景深）在 2 核容器上 `WORKERS=2 tools/build.sh 01` 实测约 15 分钟（1 秒成片约 13 秒）。EP8 第 2–6 章（共 7 分钟）同样约 1 秒成片 12–13 秒：第 2 章 105 秒约 21 分钟、第 5 章 100 秒约 20 分钟、第 6 章 47 秒约 9 分钟；第一轮 + 运动量返工共约 3.5 小时（含写代码 2.5 小时）。词数 → 时长：EP8 约 1540 词 / 8 分钟（Eric 比 EP2 快）。build 命令的超时要设够（45 分钟），10 分钟上限会在渲染中途被停掉；同一回合里等它结束。

## 6. 踩过的坑

- EP2 第 1 章：为提高运动量在一句台词中间加了切镜，图解动画用的是镜头内时间 `lt`，切镜后从头重播，观众看到明显一跳（用户发现）。见第 2 节"画面连续性"。
- EP2 第 1 章：ElevenLabs 在一句句尾多生成了约 1.5 秒含糊人声（用户听出来的）。之后每章配音都要跑 `tools/vo_check.py`。
- 冷开场里别塞全屏解释卡：EP2 第 1 章两张卡连着放约 13 秒，用户觉得碍事。能在画面里演出来的就别用卡片讲。（2026-12-04 起全片都不用全屏 FACT 卡，见第 2 节。）
- 全片运动量不达标的常见位置：手机屏幕特写、角色静站的镜头、夜景（暗、对比低）、颜色很浅的纯色背景（以前还有全屏 FACT 卡，现在不用了）。解法：镜头推进（engine 里每个镜头默认 +10% 推镜）、加大 cam 起止差、长句中间加切镜、夜景加明显的雨。
- 旋转的放射光芒：18 条光芒每 20° 一个周期，转速若接近每秒 20° 的整数倍，1fps 采样时图案几乎重合，运动量会测得很低。片尾用每秒 30°（每秒正好错开半个周期）。
- `while read` 循环里调用 ffmpeg/渲染会吃掉 stdin → 用 `while read -u 3 ...; done 3< file`。
- 等待函数叫 `Wt()`，不要叫 `W`（和常量冲突）。也不要定义叫 `H`、`shake`、`mix`、`P`、`BY` 的全局（和 base/engine/ep 库冲突；片尾页面自己有 `mix`，它不加载 ep2.js）。
- Pacer 胶囊宽度要随星期名长度变（WEDNESDAY/THURSDAY）。 便利贴同理：用 `ep2.js` 的 `stickyFit()`（宽度按最长一行算，一组用同一个宽度），不要用 scenes.js 里固定 140 宽的 `stickyNote()`。
- 只改了一章重拼全片后，**全片运动量要重测**：章节变长变短会改变 1fps 的采样点，原来侥幸过关的静止镜头可能掉到 5 以下。
- 字幕不要挡住特写画面里的关键内容（眼睛、道具）——调 cam。
- 同一角色在不同场景必须一致（服装道具变化要按剧情延续，例如周四开场主角穿袜子毛衣）。
- 品牌名：不要出现真实商标/logo（ROOMBA 只写字，不画 iRobot 标）。片尾的订阅图标用通用"人像 + 加号"，不用 YouTube 标。
- 真人（如 EP3 的 Randy Gardner）不画肖像，只用通用剪影或物件（报纸、时钟）表现。
- ElevenLabs 不加 `language_code:'en'` 时个别句子口音跑偏。
- EP4 第 1 章：句末省略号（"...you'll see a shape..."）会让 Eric 拖出一个 "uh"；单词 "shape" 放在句尾，结尾的 p 会被吞掉，转写成 sheep/show/shade。句末不用省略号，关键词别放句尾。`vo_check.py` 现在会把转写里的 "70""6,000""Nobody's" 和剧本里的 "seventy""six thousand""Nobody is" 当成一样。
- EP2 第 2 章："Test four. Fingers.""Last test. Speed."这种两个短句拼成的 3 词台词，Eric 会读得拖沓、中间留大段空白甚至多吐字，而转文字核对查不出来（用户听出来的）。之后 `vo_check.py` 加了语速/停顿检查；连重配都过不了时，把台词改成一句完整的话（"The last test is speed."一次就过）。
- 用户说"之前半小时就搞定"：4K 渲染慢先查截图方式，别先怪机器。
- 远程连接用户电脑（Remote Control）目前在用户的 Windows 机上不可用（文件夹显示 not_available，可能是桌面版需要更新）。默认在云端渲染。2026-12-03 申请访问 `D:\What If动画制作` 也被拒，需要用户在桌面版用"Add folder"加进来（后来用户加了，EP2 会话可以写入）。
- **4K 渲染内存**：2 核 / 7.8 GB 的容器上 `prender.sh` 开 4 路 4K，Chromium 会崩（Target crashed），崩完残留的 4 个 ffmpeg 编码进程还占着约 5.6 GB → 先 `pkill ffmpeg; pkill -f chrome`，再用 2 路（`prender.sh <dir> 60 2 <dur> <out> 2`）。`final4k.sh` 内部调 prender 默认 4 路，小容器上要改成 2。
- 时间重映射（顿帧）里比较 `t >= hit` 时有浮点误差（4.3999 < 4.4），会让"顶到那一刻"晚亮 0.07 秒 → 时间取整到微秒。
- 角色头顶碰东西时如果加"压扁"，要同步把身体抬高，否则头会被拉离接触点、看起来没碰到。
- 人物"坐下"只把身体往下挪会像站着矮了一截：要加坐垫/椅子挡住腿。人物前后图层：手画在头后面，伸到脸前的道具会被头挡住。
- 依赖：容器里可能没有 `soundfile`、`scipy`，`mixch.py` 前先 `pip install --break-system-packages soundfile scipy`。
- 多个"排队渲染"脚本同时等待时会一起开跑，抢 CPU；只开一个队列。用 `pgrep -f "build.sh 02"` 等前一个任务时，它会匹配到等待脚本自己的命令行，永远等不完（12-04 卡了 15 分钟）→ 直接写成一个顺序循环。
- **EP1 数据教训（2026-12-04，发布约 10 小时）**：展示 430、点击率 7.9%（标题和封面没问题，不要改），但平均观看时长 1:29–1:33 / 9:06（约 17%）。原因：标题说"说真话长高"，片子开头讲的是"撒谎变矮"，长高到 5:48 才揭晓；另外 1:18、2:29、2:51、6:01 四张全屏 FACT 卡打断节奏（平均观看时长正好落在第一张卡附近）。样本很小，留存曲线要发布 24–48 小时后才有。由此定了"标题承诺前 30 秒兑现"和"不用全屏 FACT 卡"两条规矩。
- **云端容器会在回合结束后停掉/重启，后台任务全断**（2026-12-04 凌晨 EP3 排队渲染全丢，耽误了 5 小时）。渲染一律在前台跑：一条命令一章（`tools/build.sh NN`，2 核约 6–9 分钟，命令超时设 10 分钟），不要开后台队列后结束回合。
- 每章单测过了，拼全片后采样点会错开，又冒出低于 5 的秒。用 `tools/motion_phases.py chNN/video_1080.mp4` 查任意相位下的薄弱段，一次改干净；章节之间的淡出淡入别太长（≤ .3 秒）。运动量是灰度帧差：亮度相近的两个场景切换、深色大块背景上的平移都测得很低；加高对比的运动元素（扫过的车灯光束、漂浮光点 `motes()`），闪烁用平滑渐变，硬切开关会被切点自查报跳变。
- **多个会话同时改仓库**（2026-12-04 EP3 和 EP4 并行）：提交共用文件（`lib/engine.js`、`tts_el.py`、`tools/*`、`HANDOFF.md`）前先 `git pull`，再在拉下来的版本上改，**不要把自己工作目录里的旧副本整份拷过去**（EP3 会话这样覆盖过一次 EP4 的 `vo_check.py`、`tts_el.py` 和本文件，已合并恢复）。项目文档同理：先 `project_read` 最新版再改。
- 2026-12-04：第一次申请仓库推送权限（add_repo push）被拦；用户明确说"你自己去操作"后再申请就通过了。被拦时先只改项目文档，并在本文件顶部标注 `HANDOFF.md` 待同步。（加嘴会话也被拦了一次，用户说"你自己去操作"后通过。被拦时仓库只读克隆仍然可以用。）
- you 的嘴：头下半部空间小，张大嘴会顶到下巴，所以张嘴类嘴型会让眼睛自动上移 1.6；新加嘴型时也要在中景原尺寸（身高 290）下看一眼清不清楚。
- EP4 第 3–6 章（12-04）：`TL.shots.push({ a: AT('k', .5) ... })` 必须写在 `L('k')` **之后**——`L` 之前 `at('k')` 还不存在，插入的镜头会落到错误时间。（EP5 第 1 章也踩了一次，同样的原因。）
- EP4 第 4 章：黄昏公园整章 1fps 运动量均值只有 14.8。只把每个镜头的 cam 起止差加大（±60 平移、+0.12 缩放）也只到 17.3。有效的是 `lib/ep4.js` 的 `splitLong(maxLen, every, ok)`：在所有 `L()` 之后、`TL.shots.sort` 之前调用，把超过 4.5 秒的镜头每 3.2 秒加一个切点（同场景，取景拉远到 0.8 倍、左右错开 90）。拉近会切到头，所以只拉远。有信息条/标签贴边的镜头（如听觉范围条）用 `ok` 参数排除。
- 声音泡泡（台词单词）排版：一排放不下就竖着排成一列，放在两个人中间的空隙里，不能叠在一起、不能盖脸；特写镜头里要放在画面内（按 CF 的可见范围算）。上一句的泡泡在下一句开始前淡出。
- 开工时工作目录要从**最新的**仓库拷：EP4 第 2–6 章是用早上拷的旧工作目录做的，那之后另一个会话加了"所有角色有嘴"的规则和 `mouth.js`，做完全片才发现。长任务中途也 `git pull` 看一眼规则有没有变。
- 自己截静帧检查时，页面的 SVG 是 1920×1080：浏览器视口要开 1920×1080（`deviceScaleFactor 2/3` 出 1280×720 图），开成 1280×720 只截到左上角三分之二，会误以为构图错了（EP5 第 1 章踩过）。仓库里的 `tools/stills.js` 是对的。
- 用脚本批量替换 shots.js 时，**别在一行中间插 `//` 注释**：EP4 第 6 章两次把注释插在 `S(...);` 后面，同一行后面的 `L('j')`、`L('r')` 被注释掉，那句台词整句消失（cues 的 vo 数从 21 掉到 20 才发现）。每次改完看一眼 `cues.js` 打出的 vo 数和改之前一样。
- 配音乱码检查：EP4 第 6 章 r 句 "tag." 后面拖了 3.5 秒杂音，转写文字完全对、停顿检测也没报（杂音不是静音），用户听出来的。`vo_check.py` 现在加了"任何一个词在转写里占超过 1.2 秒就不合格"。
- 审片台素材上限 1 GB（每个 artifact）。全片每版约 270 MB，满了先删**已经没有记录引用**的旧分段（比如被替换掉的分段），别删还在用的。
- 形状里的拟声词统一用 `lib/ep4.js` 的 `sLab()`：白字深色描边、按形状大小自动缩字号，不会溢出也不会看不清。

- EP8 第 2–6 章（12-05）：`stand8(t, X, Z, hM, style, extra, FL)` 的地面高度是**第 7 个参数**，写成第 6 个会被当成 extra 忽略，人还站在 1.6 的地面上（舞台、阳台都踩空过一次）。
- EP8 第 2–6 章：`cam8` 用 ioc 缓动时，每个镜头开头和结尾都很慢，1fps 测出一串 5–9；改成半线性（`.55*u + .45*ioc(u)`）后整章明显好转。夜里卧室这种暗场景再加高对比的车灯光带扫过墙面。
- EP8：往共用库里加注释又在一行中间插了 `//`，整个 `ep8s.js` 语法错，排队的 4 章渲染全部一秒失败（白等 10 分钟）。改完库先 `node -e "new Function(require('fs').readFileSync('lib/ep8s.js','utf8'))"` 查一遍语法、再用 `chk.js` 每章截一帧确认没报错，再开渲染队列。
- 新全局名先查有没有撞库：EP8 的 `HH` 和 ep2.js 撞了，页面直接报 "already been declared"。
- 审片台空间：全片按原码率（crf 18）约 260 MB，空间不够时用 `-preset veryfast -crf 22 -maxrate 3.4M` 重编码（约 100 MB），`-force_key_frames "expr:gte(t,n_forced*60)"` + `-f segment -segment_time 60` 切段，每段实际时长用 ffprobe 量出来再写进 segments。
- 三层景深的镜头运动量（EP8 冷开场）：手机特写、镜子、坐着点头这类安静镜头单测会掉到 5 以下。有效的三招：句中加切镜（`TL.shots.push({a: AT8('k', 秒), f, v: 1})`，同一个镜头函数用 `sh.v` 换机位——**v 变体必须是真正不同的机位**，只换方向/大小的切会被看成跳帧，见第 2 节"运镜要有目的"）、`DPC.x` 起止差加到 ±.2 以上（前景视差大）、背景墙上加扫过的光带 `sweep8()`（ep8.js）。

## 7. 新一期开工清单

1. 拿到用户的剧本、分镜、production prompt（若有新 prompt，以新的为准）。剧本先查：标题承诺是否在前 30 秒兑现（见第 2 节）。
2. 确认：配乐来源（程序化 vs 免版权曲库）、时长目标、角色表（you 固定，**有嘴**）。
3. 从项目文档 `Eric Api` 读取 ElevenLabs 密钥（见第 1 节）。
4. 冷开场先做 30 秒样片给用户确认风格 → 通过后做全片。
5. 每章 build → 看 contact.png 和 cutcheck.png 自查 → 全片拼接 → 全片运动量 → 1080p 双语预览放进审片台。
6. 用户审片意见 → 记进待改清单 → 用户说"改" → 改（大改先给静态帧）→ 新预览放进审片台 → 用户说"过" → 4K60 + 英文 srt → 接通用片尾 → 分卷交付。
7. 交付后可提供：标题/简介（不写章节时间戳）/标签、封面提示词（GPT 用，风格参考用户提供的图，人物按 you 的设定写：round glossy black head, two white oval eyes, a simple white cartoon mouth, yellow knit beanie with pom-pom, orange hoodie with white drawstrings, thin black stick limbs）。
