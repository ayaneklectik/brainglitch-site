# small web copies of the finished films. originals are only read. run from the site folder
cd "$(dirname "$0")/../.." || exit 1; O=site/public
f(){ [ -s "$O/films/$1.mp4" ] || ffmpeg -v error -y -i "$2" -vf "scale=720:1280:flags=lanczos" -c:v libx264 -preset medium -crf "${3:-26}" -maxrate 3400k -bufsize 7M -threads 4 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k "$O/films/$1.mp4"; ls -la "$O/films/$1.mp4"; }
# a soft loop for the work wall: name, file, start, seconds
l(){ ffmpeg -v error -y -ss "$3" -t "$4" -i "$2" -vf "fps=30,scale=480:854:flags=lanczos,setsar=1" -an -c:v libx264 -preset slow -crf 27 -threads 4 -pix_fmt yuv420p -movflags +faststart "$O/loops/$1.mp4"; ffmpeg -v error -y -ss "$3" -i "$2" -frames:v 1 -vf "scale=720:1280:flags=lanczos" -c:v mjpeg -q:v 5 "$O/img/$1.jpg"; }
#l goose goose-engine/build/base60.mp4 36.9 4 & l cliff cliff-dream-small.mp4 11.2 5 & wait
#l run dream-run-v2-small.mp4 1.2 6 & l lemon lemon-yellow-v2-small.mp4 9.6 4 & wait
#l cube cube-loop-v1-small.mp4 0 7 & l pogo finalpogo-small.mp4 44 5 & l promo brain-glitch-promo-no-song.mp4 6.4 5 & wait
f cube cube-loop-v1.mp4; f promo brain-glitch-promo-no-song.mp4; f cliff cliff-dream-small.mp4 24; f run dream-run-v2-small.mp4 24; f goose goose-engine-music-small.mp4 25; f pogo finalpogo-small.mp4 25; f lemon lemon-yellow-v2-small.mp4 25
