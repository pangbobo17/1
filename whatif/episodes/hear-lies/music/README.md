# EP6 配乐（听见谎言）

用户 2026-12-04 要求：配乐要冷门，不要油管上人人都用的（Kevin MacLeod 太常见）。
本期改用 Free Music Archive 上的小众 CC0 作者（公有领域，可商用、不需署名；发布时简介里仍可写出处）。
wav 不进仓库：按下表从 FMA 下载 mp3，`ffmpeg -i x.mp3 -ar 48000 -ac 2 music/<名字>.wav`。

试听页（33 首候选，按章节分组）：https://claude.ai/artifact/FkjqiHeRz7rXr6BzYQoThX

| 用在 | 文件名 | 曲目 | 作者 | 许可 | 原曲页 |
|---|---|---|---|---|---|
| 第 1 章 面试（1A，暂定） | pretending.wav | Pretending | Monplaisir | CC0 | https://freemusicarchive.org/music/Monplaisir/American_Dreams_Soundtrack/Monplaisir_-_American_Dreams_Original_Soundtrack_-_13_Pretending/ |
| 第 2 章 测规则（2A，暂定） | walk.wav | Time for the walk of the day | Komiku | CC0 | https://freemusicarchive.org/music/Komiku/Poupis_incredible_adventures_/Komiku_-_Poupis_incredible_adventures__-_03_Time_for_the_walk_of_the_day/ |
| 第 3 章 派对（3A，暂定） | groovy.wav | Everything is groovy | Komiku | CC0 | https://freemusicarchive.org/music/Komiku/Helice_Awesome_Dance_Adventure_/everything-is-groovy-how-to-move-your-body/ |
| 第 3 章 阳台（4B，暂定，从第 8 秒起） | keepsakes.wav | Forgotten Keep Sakes | HoliznaCC0 | CC0 | https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/forgotten-keep-sakes-lofi-sad-mp3/ |
| 第 4 章 听见沉默（5A，暂定，循环 4 遍） | musicbox.wav | Music Box 3 | HoliznaCC0 | CC0 | https://freemusicarchive.org/music/holiznacc0/simple-music-box/music-box-3/ |
| 第 5 章 Glosscorp 电话（6A，暂定） | tension.wav | Tension | Komiku | CC0 | https://freemusicarchive.org/music/Komiku/Its_time_for_adventure__vol_2/Komiku_-_Its_time_for_adventure_vol_2_-_12_Tension/ |
| 第 5 章 拒绝之后（7A，暂定） | startagain.wav | To Start Again | Monplaisir | CC0 | https://freemusicarchive.org/music/Monplaisir/American_Dreams_Soundtrack/Monplaisir_-_American_Dreams_Original_Soundtrack_-_17_To_Start_Again/ |
| 第 6 章 新工位（8A，暂定） | human.wav | Feeling Human Again | HoliznaCC0 | CC0 | https://freemusicarchive.org/music/holiznacc0/spring-woke-me-up/feeling-human-again/ |

第 3 章嘈杂段的 6 句同时说的台词是 TTS 预混的 `music/crowd03.wav`（`lines_crowd.json`，偏移 0/.9/1.6/2.6/3.3/4.2 秒），sfx 名 `crowd03`。
音乐 musicbox.wav = Music Box 3 用 `ffmpeg -stream_loop 3` 循环。
用户在试听页选定后替换（只需重新混音：`tools/resub.sh NN`）。
