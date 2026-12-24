"""Grades finished renders and writes the site's masters (assets/art/<name>.jpg)."""
import os, sys
import numpy as np
from PIL import Image
S=os.path.dirname(os.path.abspath(__file__))+'/'
D=S+'../'
NAMES={'cover0':'guide-setup','cover1':'guide-ownership','cover2':'guide-legal-form','cover3':'guide-attestation','cover4':'guide-misa','cover5':'guide-cr','cover6':'guide-portals',
       'cover7':'guide-pakistan','cover8':'guide-india','cover9':'guide-investor-visa','cover10':'guide-premium-residency','cover11':'guide-trademark','cover12':'guide-rhq',
       'cover13':'guide-vat','cover14':'guide-tax','cover15':'guide-bank','cover16':'guide-gosi','cover17':'guide-qiwa','cover18':'guide-saudization',
       'cover19':'guide-work-visa','cover20':'guide-iqama','cover21':'guide-renewals','cover22':'guide-municipal','cover23':'guide-closing','cover24':'guide-uae'}
NIGHT=np.array([0,18,60],np.float32)/255
for n in sys.argv[1:]:
    a=np.asarray(Image.open(f'{S}render/{n}.png').convert('RGB')).astype(np.float32)/255
    a=np.clip(a*1.085,0,1)
    # a gentle shoulder keeps the sunlit paper just under white
    a=np.where(a>.86,.86+(1-np.exp(-(a-.86)/.14))*.14/(1-np.exp(-1)),a)
    if n in ('folders','books','hero-d','hero-m','hero-s','cover2','cover4','cover15','cover18','cover20'):
        # the unlit ground is exactly the site's night, so the picture has no edge on the page
        x=600 if n=='cover2' else 0  # a patch of ground in full shade (the corner of cover2 is sunlit)
        c=np.median(a[:60,x:x+80].reshape(-1,3),axis=0)
        lum=a.max(axis=2,keepdims=True); k=np.clip(1-(lum-c.max())/.10,0,1)
        a=np.clip(a+(NIGHT-c)*k,0,1)
        if n!='hero-d':
            # and it settles to exactly that night towards every edge
            h,w=a.shape[:2]; y,x_=np.mgrid[0:h,0:w].astype(np.float32); m=np.minimum(np.minimum(x_,w-1-x_)/w,np.minimum(y,h-1-y)/h)
            t=np.clip(m/.09,0,1); t=t*t*(3-2*t)
            if n=='hero-s':
                # the folder sits inside this circle; beyond it there is only ground
                d=np.clip((np.hypot(x_/w-.47,y/h-.55)-.47)/.13,0,1); t=t*(1-d*d*(3-2*d))
            t=t[...,None]; bright=np.clip((a.max(axis=2,keepdims=True)-.42)/.1,0,1)
            a=a*np.maximum(t,bright)+NIGHT*(1-np.maximum(t,bright))
    rng=np.random.default_rng(1)
    a=np.clip(a+rng.normal(0,.0055,a.shape[:2])[...,None],0,1)
    Image.fromarray((a*255+.5).astype(np.uint8)).save(D+NAMES.get(n,n)+'.jpg',quality=93,subsampling=0)
    print(n,'#%02x%02x%02x'%tuple(int(x) for x in np.median((a[:60,:60]*255).reshape(-1,3),axis=0)))
