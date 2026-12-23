"""Grades finished renders and writes the site's masters (assets/art/<name>.jpg)."""
import os, sys
import numpy as np
from PIL import Image
S=os.path.dirname(os.path.abspath(__file__))+'/'
D=S+'../'
for n in sys.argv[1:]:
    a=np.asarray(Image.open(f'{S}render/{n}.png').convert('RGB')).astype(np.float32)/255
    a=np.clip(a*1.085,0,1)
    # a gentle shoulder keeps the sunlit paper just under white
    a=np.where(a>.86,.86+(1-np.exp(-(a-.86)/.14))*.14/(1-np.exp(-1)),a)
    rng=np.random.default_rng(1)
    a=np.clip(a+rng.normal(0,.0055,a.shape[:2])[...,None],0,1)
    Image.fromarray((a*255+.5).astype(np.uint8)).save(D+n+'.jpg',quality=93,subsampling=0)
    print(n,'#%02x%02x%02x'%tuple(int(x) for x in np.median((a[:60,:60]*255).reshape(-1,3),axis=0)))
