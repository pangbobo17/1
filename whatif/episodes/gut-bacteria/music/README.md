# EP5 配乐（不进仓库，按下面重新下载）

全部来自 Kevin MacLeod / incompetech.com，CC BY 4.0。发布时简介里署名：
"Music: <曲名> by Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0"

| 文件 | 曲名 | 用在 |
|---|---|---|
| carefree.wav | Carefree | 第 1 章（厨房冷开场）`MUS('soft','track:carefree')`，闪回时 `break`，周六那拍 `stop` |

下载：`curl -o carefree.mp3 "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3"`
转 48 kHz：`ffmpeg -i carefree.mp3 -ar 48000 -ac 2 carefree.wav`，放到工作目录的 `music/`。
