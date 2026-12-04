# EP7 配乐（听懂婴儿）

沿用 EP6 的冷门曲库（用户 12-04 确认）：Free Music Archive 上的 CC0 作者（公有领域，可商用、不需署名；发布时简介里仍写出处）。
wav 不进仓库：按下表下载 mp3，`ffmpeg -i x.mp3 -ar 48000 -ac 2 music/<名字>.wav`。

| 用在 | 文件名 | 曲目 | 作者 | 许可 | 下载 |
|---|---|---|---|---|---|
| 第 1 章 冷开场（暂定，用户还没试听） | weekly_fair.wav | The weekly fair（80 秒） | Komiku | CC0 | https://files.freemusicarchive.org/storage-freemusicarchive-org/music/Music_for_Video/Komiku/Poupis_incredible_adventures_/Komiku_-_04_-_The_weekly_fair.mp3 |

婴儿声音不是配乐，见 `../sfx/README.md`；混音里用 `X('bb', dt, { name: '01_newborn_cry_a', amp: .7 })`（`sfx.py` 的 `bb()` 会从 mp3 自动生成 `babysfx/*.wav`）。
