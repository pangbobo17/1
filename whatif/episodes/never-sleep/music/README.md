# EP3 配乐（不进仓库，按下面重新下载）

全部来自 Kevin MacLeod / incompetech.com，CC BY 4.0。发布时简介里逐首署名：
"Music: <曲名> by Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0"

| 文件 | 曲名 | 用在 |
|---|---|---|
| brittle_rille.wav | Brittle Rille | 第 1 章 |
| life_of_riley.wav | Life of Riley | 第 2 章 |
| late_night_radio.wav | Late Night Radio | 第 3 章 |
| daily_beetle.wav | Daily Beetle | 第 4 章（白天） |
| gymnopedie_no_1.wav | Gymnopedie No 1 | 第 4 章（电影夜、两只钟） |
| dreamer.wav | Dreamer | 第 5 章（咖啡、数羊） |
| floating_cities.wav | Floating Cities | 第 5 章楼顶、第 6 章结尾梦境（从 60 秒处开始） |
| heartwarming.wav | Heartwarming | 第 6 章 |

下载：`curl -o "x.mp3" "https://incompetech.com/music/royalty-free/mp3-royaltyfree/<曲名，空格写成 %20>.mp3"`，再 `ffmpeg -i x.mp3 -ar 48000 -ac 2 <文件名>.wav`，放到工作目录的 `music/`。
