# the four full-screen shots: picture on the left half, cut-out on the right half, so the page can put words between them
cd "$(dirname "$0")/.." || exit 1; P=../promo; W=build; mkdir -p $W/{goose,fall,jump,lemonm}
ffmpeg -v error -y -ss 0.1 -i ../goose-engine/build/base60.mp4 -frames:v 75 -q:v 2 $W/goose/%05d.jpg &
ffmpeg -v error -y -ss 15.6 -i ../cliff-dream-small.mp4 -vf "select=not(mod(n\,2)),setpts=N/30/TB" -r 30 -frames:v 99 -q:v 2 $W/fall/%05d.jpg &
ffmpeg -v error -y -ss 5.4 -i ../dream-run-v2-small.mp4 -frames:v 105 -q:v 2 $W/jump/%05d.jpg & wait
(cd $P; sh py.sh ../site/tools/matte.py)
enc(){ ffmpeg -v error -y -framerate 30 -start_number $4 -i "$2/%05d.jpg" -framerate 30 -start_number 0 -i "$3/%05d.jpg" -filter_complex "[0]scale=900:1600:flags=lanczos,setsar=1[a];[1]scale=900:1600,setsar=1[b];[a][b]hstack,format=yuv420p" -c:v libx264 -preset slow -crf 25 -g 30 -movflags +faststart public/loops/s-$1.mp4; }
enc goose $W/goose $P/build/w_mgoose 1 & enc fall $W/fall $P/build/w_mfall 1 & wait
enc jump $W/jump $P/build/w_mjump 1 & enc lemon $P/build/w_slemon $W/lemonm 0 & wait
ls -la public/loops/s-*
