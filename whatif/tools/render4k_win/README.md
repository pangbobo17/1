# 4K60 render on the user's Windows PC (NVIDIA GPU, NVENC)

The cloud container has no GPU and only 2 cores; the user's PC (RTX 4060 Ti, i5-12400F, 16 GB) renders 4K60 much faster.
There is no shell on the PC: Claude copies a kit to `D:\What If动画制作\<episode>\render4k\` with `device_commit_files`
and the user (or Claude via File Explorer double-click) runs `run_4k.bat`. Progress goes to `render4k\progress.log`
(stage it to read). Output: `<episode folder>\EP2_REFLECTION_FINAL_4K60.mp4` + `render4k\out\check_540p.mp4` (stage it,
run `tools/motion.py` / cut checks in the cloud).

Kit layout: `run_4k.bat`, `src/render.js`, `src/package.json`, `src/frames.json` ([[dir, frames@60fps], ...] in film order,
last = endcard), `src/audio_final.m4a` (made in the cloud: each chapter mix.wav loudnorm -14 LUFS, padded to
ceil(dur*60)/60 s with a SEPARATE apad pass — loudnorm+apad+atrim in one chain comes out short; endcard audio unnormalised),
`src/lib/*`, `src/chNN/{index.html,data.js,shots.js}`, `src/endcard/...`.
Resumable: finished `out/v_<dir>.mp4` are skipped. Encoder: h264_nvenc p6 hq VBR 30M (max 36M), High@5.2, GOP 120.
