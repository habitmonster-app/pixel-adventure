# 녹화 조각 → 언어별 미리보기 동영상 1920x1080 (약 27초)
# python3 mkvid.py <lang>   (먼저 node rec.js <lang>, node endcard.js <lang>)
import json, subprocess, sys, os
L = sys.argv[1]
V = '/home/user/i18n_work/vid/' + L
O = '/home/user/i18n_work/vid_out'; os.makedirs(O, exist_ok=True)
PLAN = [('1title', 3.0, 0.0), ('2mage', 5.5, 0.5), ('3glow', 4.5, 0.5), ('4boss', 5.5, 0.3), ('5frost', 4.5, 0.5)]
parts = []
def run(a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for n, dur, skip in PLAN:
    m = json.load(open(f'{V}/seg_{n}.json'))
    st = m['start'] + skip
    dur = min(dur, max(1.5, m['end'] - st - 0.2))
    out = f'{V}/p_{n}.mp4'
    run(['ffmpeg', '-y', '-ss', f'{st:.2f}', '-t', f'{dur:.2f}', '-i', f'{V}/seg_{n}.webm', '-vf',
         f'scale=1920:1080:flags=lanczos,fps=30,format=yuv420p,fade=in:st=0:d=0.3,fade=out:st={dur-0.3:.2f}:d=0.3',
         '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', out])
    parts.append(out)
end = f'{V}/p_end.mp4'
run(['ffmpeg', '-y', '-loop', '1', '-t', '3.5', '-i', f'{V}/endcard.png', '-vf', 'scale=1920:1080,fps=30,format=yuv420p,fade=in:st=0:d=0.4',
     '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', end])
parts.append(end)
lst = f'{V}/list.txt'
open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
final = f'{O}/preview_{L}.mp4'
run(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
     '-c:v', 'copy', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', final])
print(final, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', final], capture_output=True, text=True).stdout.strip())
