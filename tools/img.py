import glob
from PIL import Image
for f in glob.glob('public/img/*.jpg'):
    if 'room' in f: continue
    Image.open(f).resize((540,960),3).save(f[:-3]+'webp',quality=74,method=6)
B='../brain-glitch-brand/'
m=Image.open(B+'brain-glitch-logo-white-text.png').crop((55,120,815,710));m.resize((152,118),3).save('public/img/mark.webp',quality=88,method=6)
p=Image.open(B+'brain-glitch-profile-picture.png').convert('RGB')
for s in(512,192,180,48):p.resize((s,s),3).save(f'public/icon-{s}.png',optimize=True)
