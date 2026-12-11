import sys
from PIL import Image, ImageFilter
import numpy as np
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert('RGB'); a=np.asarray(im).astype(float)
mx=a.max(axis=2)
alpha=np.clip((mx-48)/50,0,1); alpha[alpha<0.12]=0; alpha[:105,:]=0; alpha[895:,:]=0
# unpremultiply against bg ~ (31,31,33)
bg=np.array([30,30,32.])
rgb=np.where(alpha[...,None]>0.02,(a-bg*(1-alpha[...,None]))/np.maximum(alpha[...,None],0.02),a)
rgb=np.clip(rgb,0,255)
rgba=np.dstack([rgb,alpha*255]).astype(np.uint8)
img=Image.fromarray(rgba,'RGBA')
bb=img.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox(); print('bbox',bb)
full=img.crop((bb[0]-8,bb[1]-8,bb[2]+8,bb[3]+8))
full.save(f'{out}/logo-full.png',optimize=True)
w=full.width
full.resize((640,int(full.height*640/w)),Image.LANCZOS).save(f'{out}/logo.png',optimize=True)
# mark: region above the wordmark (A + excavator)
mark=img.crop((bb[0],bb[1],bb[2],590)); mb=mark.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox()
mark=mark.crop(mb); print('mark',mark.size)
m=mark.resize((256,int(mark.height*256/mark.width)),Image.LANCZOS); m.save(f'{out}/logo-mark.png',optimize=True)
# favicon / og
sq=Image.new('RGBA',(512,512),(23,25,28,255)); mm=mark.copy(); mm.thumbnail((430,430),Image.LANCZOS); sq.alpha_composite(mm,((512-mm.width)//2,(512-mm.height)//2+10)); sq.convert('RGB').save(f'{out}/icon-512.png')
sq.resize((180,180),Image.LANCZOS).convert('RGB').save(f'{out}/apple-touch-icon.png')
sq.resize((48,48),Image.LANCZOS).save(f'{out}/favicon.png')
og=Image.new('RGB',(1200,630),(23,25,28)); f=full.copy(); f.thumbnail((900,520),Image.LANCZOS); og.paste(f,((1200-f.width)//2,(630-f.height)//2),f); og.save(f'{out}/og-image.jpg',quality=88)
# horizontal lockup
txt=img.crop((bb[0],590,bb[2],bb[3]+4)); tb=txt.getchannel('A').point(lambda v:255 if v>60 else 0).getbbox(); txt=txt.crop(tb)
H=txt.height; mk=mark.resize((int(mark.width*H/mark.height*1.05),int(H*1.05)),Image.LANCZOS)
gap=int(H*0.18); hz=Image.new('RGBA',(mk.width+gap+txt.width,max(mk.height,H)),(0,0,0,0))
hz.alpha_composite(mk,(0,0)); hz.alpha_composite(txt,(mk.width+gap,(hz.height-H)//2))
hz=hz.resize((720,int(hz.height*720/hz.width)),Image.LANCZOS); hz.save(f'{out}/logo-horizontal.png',optimize=True); print('hz',hz.size)
