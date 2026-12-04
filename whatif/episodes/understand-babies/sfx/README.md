# EP7 婴儿声音（ElevenLabs sound-generation，prompt_influence 0.6）

用户 12-04 试听 1–5 类 A/B 全部通过。wav = 去首尾静音 + loudnorm -18 LUFS，48 kHz 单声道。

| 文件 | 时长(秒) | prompt |
|---|---|---|
| 01_newborn_cry_a | 2.5 | Newborn baby crying, hungry wail, close mic, real recording, no music, no speech |
| 01_newborn_cry_b | 2.5 | A real newborn infant crying loudly in short bursts, indoor, close up, no other sounds |
| 02_toddler_babble_a | 2.5 | Happy toddler babbling baby talk syllables like ba ba da da, real recording, no words, close mic |
| 02_toddler_babble_b | 2.5 | One year old baby babbling and pointing excitedly, nonsense syllables, real home recording |
| 03_baby_coo_a | 2.0 | Happy baby cooing softly and giggling, gentle, real recording, close mic |
| 03_baby_coo_b | 2.0 | Infant cooing contentedly, soft ooh and aah sounds, real recording |
| 04_baby_whimper_a | 2.0 | Scared baby whimpering softly, small frightened whine, about to cry, real recording |
| 04_baby_whimper_b | 2.0 | Baby whimpering quietly with a trembling voice, scared, close mic, real recording |
| 05_pain_cry_rough_a | 3.0 | Baby crying in pain, harsh rough raspy screaming cry, distressed, at night, real recording |
| 05_pain_cry_rough_b | 3.0 | Infant screaming in pain, very rough strained voice cracking, desperate cry, real recording |
| 01_newborn_cry_c | 2.0 | Newborn baby crying, short hungry cry, real hospital recording, close mic, no other sounds |
| 01_newborn_cry_d | 2.0 | Small newborn infant fussing and crying, tired wail, real home recording, close mic |
| 02_toddler_babble_c | 2.0 | Toddler babbling excitedly, short baby talk syllables, delighted, real recording, close mic |
| 02_toddler_babble_d | 2.0 | Baby babbling questioning tone, ba da ga, curious, real home recording |
| 03_baby_coo_c | 1.5 | Baby cooing and squealing with delight, short happy sound, real recording |
| 03_baby_coo_d | 1.5 | Infant soft happy coo, single gentle ooh sound, real recording |
| 04_baby_whimper_c | 1.5 | Baby whimpering in fear, short trembling whine, real recording, close mic |
| 04_baby_whimper_d | 1.5 | Frightened baby small whimper and sniffle, real recording |
| 06_night1_cry_a | 2.5 | Baby crying at night through a wall, tired upset cry, slightly hoarse, muffled, real recording |
| 06_night1_cry_b | 2.5 | Baby crying in the next room at night, fussy and a little raspy, muffled through wall |
| 07_night2_cry_a | 2.5 | Baby crying in pain at night, hoarse rough cry, distressed, muffled through a wall, real recording |
| 07_night2_cry_b | 2.5 | Infant crying with a raspy strained voice at night, uncomfortable and hurting, muffled |
| 08_better_coo_a | 1.5 | Sleepy baby making a soft tired coo, relieved, almost asleep, very quiet, real recording |
| 08_better_coo_b | 1.5 | Baby sighs and softly coos while falling asleep, gentle, real recording |
| 09_baby_giggle_a | 2.0 | Baby giggling and laughing happily, real recording, close mic |
| 09_baby_giggle_b | 2.0 | Infant belly laugh, delighted baby laughter, real recording |
| 10_adult_coo_a | 1.2 | Adult man softly imitating a baby coo, playful ooh sound, single short coo, close mic |
| 10_adult_coo_b | 1.2 | Grown man making a gentle cooing baby sound to talk to an infant, playful, close mic |
| 10_adult_coo_c | 1.2 | Adult woman cooing back to a baby, soft playful ooh aah, close mic |
| 11_chaos_food_court | 10.0 | Busy mall food court full of many babies crying, babbling, laughing and fussing all at once, overlapping, building chaos |

mp3 是 ElevenLabs 直接生成的原始文件（共约 1 MB，进仓库，避免重生成后声音变了）。混音用的 wav 由此生成：
`ffmpeg -i X.mp3 -af "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-18:TP=-1.5" -ar 48000 -ac 1 X.wav`
