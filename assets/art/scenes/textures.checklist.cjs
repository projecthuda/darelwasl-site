// Typesets the real checklist documents that lie in the still lifes.
const fs=require('fs');const {chromium}=require('playwright');
const R=__dirname+'/../../../';
const f=n=>fs.readFileSync(R+'public/fonts/readex-pro-'+n+'.woff2').toString('base64');
const mark=fs.readFileSync(R+'public/mark.svg','utf8');
const css=`@font-face{font-family:R;src:url(data:font/woff2;base64,${f('latin')});font-weight:160 700;unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:R;src:url(data:font/woff2;base64,${f('arabic')});font-weight:160 700;unicode-range:U+0600-06FF,U+FB50-FDFF,U+FE70-FEFC}
*{margin:0;box-sizing:border-box}body{width:1240px;height:1754px;background:#fff;color:#1f2147;font-family:R;padding:84px 88px;font-size:24px;line-height:1.4}
.t{display:flex;justify-content:space-between;align-items:center;font-size:25px;font-weight:600}.t svg{height:54px;width:auto}.t span{display:flex;align-items:center;gap:18px}
h1{font-weight:300;font-size:86px;line-height:1.02;letter-spacing:-.035em;margin:74px 0 20px}.s{font-size:27px;color:#5a5e86;margin-bottom:44px}
li{list-style:none;display:grid;grid-template-columns:52px 1fr auto;gap:22px;align-items:center;border-top:2px solid #d9dcec;padding:21px 0}
li b{font-weight:500;font-size:29px;letter-spacing:-.01em}li i{font-style:normal;font-size:27px;color:#5a5e86}
.k{width:40px;height:40px;border:2.5px solid #1f2147;border-radius:7px;display:grid;place-items:center}.k.y{background:#0b6bcb;border-color:#0b6bcb}`;
const tick='<svg width="26" height="26" viewBox="0 0 26 26"><path d="M5 13.5l5.4 5.4L21.5 7.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const rows=[['Certificate of incorporation, attested','تصديق الوثائق',1],['Investment registration','وزارة الاستثمار',1],['Articles of association','عقد التأسيس',1],['Commercial registration','السجل التجاري',1],['National Address','العنوان الوطني',0],['Zakat and tax registration','الزكاة والضريبة',0],['Social insurance','التأمينات الاجتماعية',0],['Government portals','المنصات الحكومية',0],['Bank account','الحساب البنكي',0]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:2});
const go=async(n,body)=>{await p.setContent(`<style>${css}</style>${body}`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:`${__dirname}/textures/${n}.png`})};
await go('checklist',`<div class=t><span>${mark}Dar El Wasl</span><span style="font-weight:400;color:#5a5e86">Foreign investor</span></div><h1>Your company setup checklist</h1><p class=s>What we need from you, and what we file for you.</p><ul style="padding:0;border-bottom:2px solid #d9dcec">${rows.map(r=>`<li><span class="k ${r[2]?'y':''}">${r[2]?tick:''}</span><b>${r[0]}</b><i dir=rtl lang=ar>${r[1]}</i></li>`).join('')}</ul>`);
await go('letter',`<div class=t><span>${mark}Dar El Wasl</span></div><h1 style="font-size:64px">Next steps</h1>${[92,97,88,60,0,95,90,96,40,0,93,97,55].map(w=>w?`<div style="height:12px;width:${w}%;background:#c9cde0;margin:0 0 30px;border-radius:3px"></div>`:'<div style="height:34px"></div>').join('')}`);
await b.close()})()
