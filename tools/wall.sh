# twelve clips with no faces, 4x3, for the screens inside the brain
cd "$(dirname "$0")/../.." || exit 1
W="cliff-dream-small.mp4|11.33|560
goose-engine/build/base60.mp4|0.2|700
lemon-yellow-v2-small.mp4|0.2|560
dream-run-v2-small.mp4|1.2|500
finalpogo-small.mp4|48.5|860
pyramid-small.mp4|0.0|640|2.2
cube-loop-v1-small.mp4|0.0|800
goose-engine/build/base60.mp4|36.9|620|2.6
cliff-dream-small.mp4|19.3|700|2.4
dream-run-v2-small.mp4|12.0|700
lemon-yellow-v2-small.mp4|15.2|560
engine-test-v1.mp4|0.0|600|3"
A=(); F=""; n=0; I=""
while IFS='|' read -r f s y l; do l=${l:-6}; A+=(-ss "$s" -t "$l" -i "$f"); F+="[$n:v]crop=1080:607:0:$y,scale=432:243,fps=30,setsar=1,setpts=PTS-STARTPTS,loop=loop=5:size=$(python3 -c "print(int($l*30)-1)"):start=0,trim=0:6,setpts=N/30/TB,eq=saturation=1.1[v$n];"; I+="[v$n]"; n=$((n+1)); done <<< "$W"
ffmpeg -v error -y "${A[@]}" -filter_complex "${F}${I}xstack=inputs=12:layout=0_0|w0_0|w0+w0_0|w0+w0+w0_0|0_h0|w0_h0|w0+w0_h0|w0+w0+w0_h0|0_h0+h0|w0_h0+h0|w0+w0_h0+h0|w0+w0+w0_h0+h0,crop=1728:728:0:0,format=yuv420p[o]" -map "[o]" -r 30 -t 6 -c:v libx264 -preset slow -crf 25 -g 60 -movflags +faststart site/public/loops/wall.mp4; ls -la site/public/loops
