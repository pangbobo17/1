# EP4 配乐（不进仓库，按下面重新下载）

全部来自 Kevin MacLeod / incompetech.com，CC BY 4.0。发布时简介里署名（每首一行）：
"Music: <曲名> by Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0"

| 文件 | 曲名 | 用在 |
|---|---|---|
| bossa_antigua.wav | Bossa Antigua | 第 1 章咖啡馆（闪回 `break`，周六那拍 `stop`）；第 2 章；第 5 章开头和结尾（`@30` 从 30 秒处接） |
| hyperfun.wav | Hyperfun | 第 3 章（街道/地铁/办公室）；第 6 章公园野餐 |
| investigations.wav | Investigations | 第 4 章（公园黄昏、蝙蝠、听觉范围） |
| hidden_agenda.wav | Hidden Agenda | 第 5 章燃气泄漏到撤离、消防员 |
| wallpaper.wav | Wallpaper | 第 6 章夜里卧室（`soft` → `break`，形状出现前 `stop`，结尾全静音） |

下载：`curl -o "<曲名>.mp3" "https://incompetech.com/music/royalty-free/mp3-royaltyfree/<曲名URL编码>.mp3"`
转 48 kHz：`ffmpeg -i "<曲名>.mp3" -ar 48000 -ac 2 <文件名>.wav`，放到工作目录的 `music/`。
