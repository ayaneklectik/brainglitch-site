import glob,os,json,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
S='../site/build/'
fs=sorted(glob.glob('build/w_slemon/*.jpg'))
for n_,f in enumerate(fs):
    im=Image.open(f).convert('RGB');a=np.asarray(im.resize((540,960),1)).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
    k=nd.binary_opening(((r+g)/2-b>30)&(r>38),iterations=2);l,n=nd.label(k);s=nd.sum(k,l,range(1,n+1));k=l==(1+int(np.argmax(s)))
    k=nd.binary_fill_holes(nd.binary_closing(np.pad(k,40,mode='edge'),iterations=30)[40:-40,40:-40])
    Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2)).resize((1080,1920),2).convert('RGB').save(S+'lemonm/'+os.path.basename(f),quality=92)
    if n_==len(fs)//2: # the empty room: the lemon is painted out by letting the picture around it flow in
        m=nd.binary_dilation(k,iterations=9);c=a.copy();avg=a[~m].mean(0);c[m]=avg
        for z in(40,20,10,5):
            for _ in range(30):
                q=np.stack([nd.gaussian_filter(c[...,i],z) for i in range(3)],-1);c[m]=q[m]
        w=nd.gaussian_filter(m.astype(float),4)[...,None];q=np.stack([nd.gaussian_filter(c[...,i],3) for i in range(3)],-1);c=c*(1-w)+q*w
        Image.fromarray(np.clip(c+np.random.normal(0,1,c.shape[:2])[...,None],0,255).astype('uint8')).resize((900,1600),3).save('../site/public/img/room.jpg',quality=88)
box={}
for name,d in(('goose','build/w_mgoose'),('fall','build/w_mfall'),('jump','build/w_mjump'),('lemon',S+'lemonm')):
    L=[]
    for f in sorted(glob.glob(d+'/*.jpg')):
        a=np.asarray(Image.open(f).convert('L').resize((108,192),1))>90;l,n=nd.label(a)
        if not n:L.append(None);continue
        s=nd.sum(a,l,range(1,n+1));y,x=np.where(l==1+int(np.argmax(s)));L.append([round(float(v),3) for v in(x.min()/108,y.min()/192,(x.max()+1)/108,(y.max()+1)/192)])
    box[name]=L
json.dump(box,open('../site/src/boxes.json','w'),separators=(',',':'));print({k:len(v) for k,v in box.items()})
