# EP8 配乐（脸红一次 10 美元）

沿用 EP6 的做法：Free Music Archive 上的小众 CC0 作者（公有领域，可商用、不需署名；发布时简介里仍可写出处）。
wav 不进仓库：按下表下载 mp3（FMA 页面源码里的 "fileUrl"），`ffmpeg -i x.mp3 -ar 48000 -ac 2 music/<名字>.wav`。

| 用在 | 文件名 | 曲目 | 作者 | 许可 | mp3 |
|---|---|---|---|---|---|
| 第 1 章 周一办公室（冷开场主曲） | mall.wav | Mall | Komiku | CC0 | https://files.freemusicarchive.org/storage-freemusicarchive-org/music/Music_for_Video/Komiku/Captain_Glouglous_Incredible_Week_Soundtrack/Komiku_-_08_-_Mall.mp3 |
| 第 1 章 闪回预告（从第 18 秒起） | balance.wav | Balance | Komiku | CC0 | https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Komiku/Its_time_for_adventure__vol_2/Komiku_-_01_-_Balance.mp3 |

v1 用过 The weekly fair，和 EP7 冷开场撞了，v2 换成 Mall。备选（已下载，未用）：Home、Skate（同专辑 Captain Glouglou's Incredible Week）、Good Fellow、Bicycle（Poupis incredible adventures）。

## 第 2–6 章（全片 v1，12-04）

同专辑（Komiku《Captain Glouglou's Incredible Week Soundtrack》，CC0）再下 5 首：Soundtrack、Mushrooms、Beach、School、Glouglou，URL 规则同上（`.../Captain_Glouglous_Incredible_Week_Soundtrack/Komiku_-_NN_-_<名字>.mp3`）。`mixch.py` 现在支持 `MUS(level, 'track:名字~')`：章节比曲子长时循环（1 秒交叉淡入）。

| 章 | 用曲 |
|---|---|
| 第 2 章 周二 | beach.wav（Beach） |
| 第 3 章 周三 | skate.wav（Skate）→ 夜里 home.wav（Home） |
| 第 4 章 周四 | school.wav（School）→ 回工位 home.wav |
| 第 5 章 周五/周六 | mushrooms.wav（Mushrooms）→ 婚礼 glouglou.wav（Glouglou） |
| 第 6 章 周日 | mall.wav（Mall，和冷开场首尾呼应） |

音效：`episodes/blush-money/sfx8/*.mp3` 是 ElevenLabs 音效生成的（笑声、跟拍子鼓掌、蟋蟀、心跳、跑调哼唱、生日歌、酒吧/餐馆环境声、起立鼓掌、翻纸、咖啡杯倒、打印机、鸟叫），`sfx.py` 的 `ef8(name, amp, dur)` 第一次用时转成 `sfx8/<name>.wav`。
