/* مدينتي — يبني الطالب مدينة عراقية قديمة (طراز أور) بدقائق دراسته.
   الدراسة تجمع رصيد، يدفعه على بناية، والعامل يبنيها بوقت حقيقي (نص ساعة أو أكثر حسب صعوبتها).
   الحالة محفوظة بالجوال: localStorage basma_city */
(function(){
"use strict";
const $=i=>document.getElementById(i);
const ar=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const say=t=>{try{window.toast?window.toast(t):0}catch(e){}};
const fmtM=m=>{m=Math.max(0,Math.ceil(m));const h=Math.floor(m/60),x=m%60;return h?ar(h)+" س"+(x?" و"+ar(x)+" د":""):ar(x)+" دقيقة";};

/* ===== البنايات ===== (c = دقائق المستوى الأول، المستوى n يكلّف c×n) */
const T={
 house:{n:"بيت طين",c:20,h:62,d:"بيت أهل المدينة، من الطين والقصب."},
 palm:{n:"بستان نخيل",c:15,h:78,d:"نخيل على ضفة النهر، يعطي المدينة حياة."},
 well:{n:"البئر",c:25,h:46,d:"ماي للبيوت والبساتين."},
 market:{n:"السوق",c:45,h:64,d:"تجّار وبضاعة، المدينة تصير عامرة."},
 school:{n:"بيت الألواح",c:60,h:76,d:"مدرسة الكتابة المسمارية، هنا يتعلم الطلاب."},
 lib:{n:"مكتبة الألواح",c:80,h:86,d:"آلاف الألواح الطينية محفوظة على الرفوف.",lock:3},
 gate:{n:"البوابة الزرقاء",c:100,h:64,d:"بوابة من الطابوق المزجج الأزرق تحمي المدينة.",lock:5},
 zig:{n:"الزقورة",c:150,h:120,d:"قلب المدينة وأعلى بناية بيها.",lock:8}
};
const MAXL=3;
/* المواقع على المشهد (x,y = منتصف القاعدة) */
const SL=[
 {id:"zig",t:"zig",x:180,y:178},
 {id:"lib",t:"lib",x:66,y:176},
 {id:"school",t:"school",x:294,y:176},
 {id:"h1",t:"house",x:54,y:270},
 {id:"market",t:"market",x:140,y:272},
 {id:"well",t:"well",x:222,y:266},
 {id:"h2",t:"house",x:306,y:270},
 {id:"p1",t:"palm",x:40,y:362},
 {id:"h3",t:"house",x:124,y:360},
 {id:"gate",t:"gate",x:226,y:366},
 {id:"p2",t:"palm",x:322,y:362}
];
const SLM={}; SL.forEach(s=>SLM[s.id]=s);

/* ===== الحالة =====
   الدراسة تجمع «رصيد» (دقائق دراسة). البناء يكلّف رصيد، وبعدها العامل ياخذ وقت حقيقي حتى يخلّص (يكمل حتى لو التطبيق مسدود). */
const BT={house:30,palm:20,well:30,market:45,school:60,lib:90,gate:120,zig:180};   // دقائق البناء للمستوى الأول
let S={}; try{S=JSON.parse(ls("basma_city")||"{}")||{};}catch(e){S={};}
S.b=S.b||{}; S.tot=+S.tot||0; S.bank=+S.bank||0;
if(typeof S.cur==="string"||S.cur&&!S.cur.e){ S.cur=null; }
Object.keys(S.b).forEach(k=>{ const b=S.b[k]; if(b&&b.p){ S.bank+=b.p; delete b.p; } });
const lv=id=>(S.b[id]&&S.b[id].l)||0;
const cost=id=>T[SLM[id].t].c*(lv(id)+1);                 // دقائق دراسة
const btime=id=>Math.round(BT[SLM[id].t]*(1+0.5*lv(id))); // دقائق بناء
const cityLv=()=>SL.reduce((a,s)=>a+lv(s.id),0);
const locked=id=>{const k=T[SLM[id].t].lock||0;return cityLv()<k?k:0;};
const bankM=()=>Math.floor(S.bank/60);
const curId=()=>S.cur&&SLM[S.cur.id]?S.cur.id:null;
const frac=()=>S.cur?Math.max(0,Math.min(1,(Date.now()-S.cur.s)/(S.cur.e-S.cur.s))):0;
const left=()=>S.cur?Math.max(0,S.cur.e-Date.now()):0;
const hms=ms=>{let t=Math.ceil(ms/1000);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;return ar((h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0"));};
let lastSave=0, RUN=false;
const save=()=>{lastSave=Date.now();ls("basma_city",JSON.stringify(S));};

/* ===== الرصيد: يجي من المؤقت (كل دقيقة دراسة = دقيقة رصيد) ===== */
window.cityTick=function(e){
  const now=Date.now();
  if(!e){ if(RUN){RUN=false;S.lt=0;save();paint();} return; }
  if(!RUN){RUN=true;paint();}
  const upto=Math.min(now,e);
  if(S.re===e && S.lt>0 && upto>S.lt){ const d=Math.min(upto-S.lt,4*3600e3)/1000; S.tot+=d; S.bank+=d; }
  S.lt=upto; S.re=e;
  if(now-lastSave>5000) save();
};
/* البناء يخلص؟ */
function check(){
  if(!S.cur) return false;
  if(!SLM[S.cur.id]){ S.cur=null; save(); return true; }
  if(Date.now()<S.cur.e) return false;
  const id=S.cur.id, b=S.b[id]=S.b[id]||{l:0}; b.l=Math.min(MAXL,(b.l||0)+1); S.cur=null; save(); celebrate(id); return true;
}
function celebrate(id){
  const n=T[SLM[id].t].n, l=lv(id);
  vib([60,40,120]);
  say("🎉 العامل خلّص: "+n+(l>1?" (مستوى "+ar(l)+")":"")+"!");
  try{ window.confettiFx&&window.confettiFx(); }catch(e){}
  JUST=id; paint();
  setTimeout(()=>{JUST=null;paint();},2600);
}
let JUST=null, SEL=null, pg=null;

/* ===== الرسم (SVG أصلي) ===== */
const C={m:"#C9A26B",m2:"#B08850",m3:"#8F6A3C",top:"#DDBB84",door:"#5A3E22",blue:"#2F6FB3",blue2:"#21558C",gold:"#E8B53A",leaf:"#4E8B3A",leaf2:"#3B7030",trunk:"#8B5E34",water:"#3A86B8"};
const R=(x,y,w,h,f,ex)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${ex||""}/>`;
function bricks(x,y,w,h){ let s=""; for(let r=y+6;r<y+h-2;r+=7) s+=`<path d="M${x+3} ${r}h${w-6}" stroke="${C.m3}" stroke-opacity=".28" stroke-width="1"/>`; return s; }
const DR={
 house(l){ const w=40+l*6,h=26+l*6; let s=R(-w/2,-h,w,h,C.m)+R(-w/2,-h-4,w,4,C.top)+bricks(-w/2,-h,w,h)+R(-5,-15,10,15,C.door,' rx="5"')+R(-w/2+5,-h+8,6,6,C.door);
   if(l>=2) s+=R(-w/2+4,-h-16,w*0.5,12,C.m2)+R(-w/2+4,-h-19,w*0.5,3,C.top)+R(-w/2+10,-h-12,5,5,C.door);
   if(l>=3) s+=`<path d="M${w/2-12} ${-h-4}v-14" stroke="${C.trunk}" stroke-width="2"/><path d="M${w/2-12} ${-h-18}l10 3-10 3z" fill="${C.blue}"/>`+R(-w/2,-h+2,w,2,C.blue);
   return s; },
 palm(l){ let s=""; const n=l===1?1:l===2?2:3, xs=[[0,62],[-16,48],[17,54]];
   for(let i=0;i<n;i++){ const [x,h]=xs[i]; s+=`<path d="M${x} 0q-3 ${-h/2} 2 ${-h}" stroke="${C.trunk}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
     const tx=x+2,ty=-h; [[-22,-4],[22,-4],[-16,10],[16,10],[0,-14]].forEach(([dx,dy])=>{ s+=`<path d="M${tx} ${ty}q${dx/2} ${dy-10} ${dx} ${dy+6}" stroke="${i%2?C.leaf2:C.leaf}" stroke-width="5" fill="none" stroke-linecap="round"/>`; });
     if(l>=2) s+=`<circle cx="${tx-3}" cy="${ty+5}" r="2.6" fill="#B5651D"/><circle cx="${tx+3}" cy="${ty+6}" r="2.6" fill="#B5651D"/>`; }
   return s; },
 well(l){ let s=`<ellipse cx="0" cy="-4" rx="${18+l*2}" ry="7" fill="${C.m2}"/>`+R(-18-l*2,-16,36+l*4,12,C.m)+`<ellipse cx="0" cy="-16" rx="${18+l*2}" ry="6" fill="${C.water}"/>`;
   if(l>=2) s+=`<path d="M-14 -16v-24M14 -16v-24M-17 -40h34" stroke="${C.trunk}" stroke-width="3" fill="none"/><path d="M0 -40v12" stroke="#555" stroke-width="1.4"/>`+R(-4,-30,8,6,C.door);
   if(l>=3) s+=`<path d="M-20 -42l20-8 20 8z" fill="${C.blue}"/>`;
   return s; },
 market(l){ const w=62+l*6; let s=R(-w/2,-34,w,34,C.m)+bricks(-w/2,-34,w,34)+R(-w/2,-38,w,4,C.top);
   const cols=["#C0392B",C.gold,C.blue];
   for(let i=0;i<Math.min(3,l+1);i++){ const x=-w/2+4+i*((w-8)/3); s+=`<path d="M${x} -26h${(w-8)/3-2}l-3 9h${-((w-8)/3-8)}z" fill="${cols[i]}"/>`+R(x+3,-17,(w-8)/3-8,17,C.door,' opacity=".75"'); }
   if(l>=2) s+=`<circle cx="${w/2+8}" cy="-7" r="7" fill="#B5651D"/><circle cx="${w/2+18}" cy="-5" r="5" fill="${C.gold}"/>`;
   if(l>=3) s+=R(-12,-52,24,14,C.m2)+R(-12,-55,24,3,C.top)+`<path d="M0 -55v-10" stroke="${C.trunk}" stroke-width="2"/><path d="M0 -65l10 3-10 3z" fill="${C.gold}"/>`;
   return s; },
 school(l){ const w=58+l*4,h=40+l*4; let s=R(-w/2,-h,w,h,C.m)+bricks(-w/2,-h,w,h)+R(-w/2-3,-h-5,w+6,5,C.top)+R(-8,-22,16,22,C.door,' rx="8"');
   for(let i=-1;i<=1;i+=2) s+=R(i*w/4-6,-h+10,12,9,"#F1E0BE")+`<path d="M${i*w/4-3} ${-h+13}h6M${i*w/4-3} ${-h+16}h4" stroke="${C.m3}" stroke-width="1"/>`;
   if(l>=2) s+=R(-w/2+6,-h-22,w-12,17,C.m2)+R(-w/2+6,-h-25,w-12,3,C.top);
   if(l>=3) s+=R(-w/2,-h+h*0.45,w,3,C.blue)+R(-w/2,-h+h*0.45+3,w,2,C.gold);
   return s; },
 lib(l){ const w=54+l*6,h=52+l*6; let s=R(-w/2,-h,w,h,C.m2)+bricks(-w/2,-h,w,h)+R(-w/2-4,-h-6,w+8,6,C.top);
   for(let i=0;i<3;i++) s+=R(-w/2+5+i*(w-10)/3,-h+6,(w-10)/3-4,h-30,C.m,' opacity=".9"');
   s+=R(-9,-24,18,24,C.door,' rx="9"');
   for(let r=0;r<Math.min(3,l+1);r++) for(let k=0;k<3;k++) s+=R(-w/2+8+k*(w-10)/3,-h+10+r*9,(w-10)/3-10,5,"#EAD3A6");
   if(l>=3) s+=R(-w/2-4,-h-9,w+8,3,C.blue)+`<circle cx="0" cy="${-h-18}" r="6" fill="${C.gold}"/>`;
   return s; },
 gate(l){ const tw=18+l*2, th=52+l*6, w=70+l*6; let s="";
   const blue=l>=2?C.blue:C.m, blue2=l>=2?C.blue2:C.m2;
   s+=R(-w/2+tw-4,-th+18,w-2*tw+8,th-18,blue)+R(-w/2,-th,tw,th,blue2)+R(w/2-tw,-th,tw,th,blue2);
   for(const x of [-w/2,w/2-tw]) for(let k=0;k<tw;k+=6) s+=R(x+k,-th-5,4,5,blue2);
   s+=`<path d="M-13 0v-28a13 13 0 0 1 26 0v28z" fill="${C.door}"/>`;
   if(l>=2){ for(let k=0;k<2;k++) s+=`<path d="M${-w/2+tw+6} ${-th+32+k*16}h${w-2*tw-12}" stroke="${C.gold}" stroke-width="2" stroke-dasharray="5 4"/>`; }
   if(l>=3){ [-w/2+tw/2,w/2-tw/2].forEach(x=>{ s+=`<circle cx="${x}" cy="${-th+20}" r="5" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M${x-6} ${-th+40}h12M${x-6} ${-th+48}h12" stroke="${C.gold}" stroke-width="2"/>`; }); }
   return s; },
 zig(l){ const tiers=[[118,30],[86,26],[56,22],[30,18]]; let s="",y=0; const n=Math.min(4,l+1);
   for(let i=0;i<n;i++){ const [w,h]=tiers[i]; s+=R(-w/2,y-h,w,h,i%2?C.m2:C.m)+bricks(-w/2,y-h,w,h)+R(-w/2,y-h,w,3,C.top); y-=h; }
   s+=`<path d="M-7 0l3 ${y+2}h8l3 ${-y-2}z" fill="${C.m3}" opacity=".85"/>`;
   for(let k=6;k<-y;k+=6) s+=`<path d="M-6 ${-k}h12" stroke="${C.top}" stroke-width="1.2"/>`;
   if(l>=3) s+=R(-12,y-14,24,14,C.blue)+R(-12,y-17,24,3,C.gold);
   return s; }
};
const draw=(t,l)=>DR[t](Math.max(1,Math.min(MAXL,l)));
const zH=(t,l)=>t==="zig"?[30,56,78,96][Math.min(3,l)]+(l>=3?17:0):T[t].h+(l-1)*10;

function worker(x,y,on){
  return `<g transform="translate(${x} ${y})" class="ctW${on?" on":""}">
<ellipse cx="0" cy="0" rx="9" ry="2.5" fill="#000" opacity=".18"/>
<path d="M-4 -1l2-12h4l2 12" fill="#3D5A80"/><rect x="-5" y="-23" width="10" height="11" rx="3" fill="#E07A3F"/>
<circle cx="0" cy="-27" r="4.6" fill="#B98059"/><path d="M-5.5 -28.5a5.6 5.6 0 0 1 11 0z" fill="${C.gold}"/><rect x="-6.5" y="-29" width="13" height="2" rx="1" fill="${C.gold}"/>
<g class="ctArm"><path d="M3 -20l8 -4" stroke="#B98059" stroke-width="3" stroke-linecap="round"/><path d="M10 -25v-6" stroke="${C.trunk}" stroke-width="2"/><rect x="7" y="-33" width="7" height="4" rx="1" fill="#777"/></g></g>`;
}
function scaffold(w,h){ const x=w/2+4; return `<g stroke="#8B5E34" stroke-width="2" opacity=".85"><path d="M${-x} 0v${-h-6}M${x} 0v${-h-6}"/>${[0.3,0.62,0.94].map(f=>`<path d="M${-x} ${-h*f}h${2*x}"/>`).join("")}<path d="M${-x} ${-h*0.3}L${x} ${-h*0.62}" stroke-width="1.2"/></g>`; }

function scene(){
  let s=`<svg class="ctSvg" viewBox="0 0 360 440" role="img" aria-label="مدينتي">
<defs><linearGradient id="ctSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ctS1)"/><stop offset="1" stop-color="var(--ctS2)"/></linearGradient>
<linearGradient id="ctG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ctG1)"/><stop offset="1" stop-color="var(--ctG2)"/></linearGradient></defs>
<rect width="360" height="440" fill="url(#ctSky)"/>
<circle cx="300" cy="40" r="18" fill="var(--ctSun)"/>
<path d="M0 92q60-14 120-4t120 0 120 2V440H0z" fill="url(#ctG)"/>
<path d="M0 412q70-20 150-6t130-2 80 0V440H0z" fill="var(--ctW)"/>
<path d="M30 420q20-4 40 0M190 426q24-5 48 0" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>
<path d="M98 300q82 10 164 0M180 200v200" stroke="var(--ctP)" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>`;
  SL.forEach(sl=>{
    const l=lv(sl.id), t=sl.t, cur=curId()===sl.id, sel=SEL===sl.id, lk=locked(sl.id);
    s+=`<g class="ctSl${sel?" sel":""}${JUST===sl.id?" pop":""}" data-s="${sl.id}" transform="translate(${sl.x} ${sl.y})"><g class="in">`;
    s+=`<ellipse cx="0" cy="2" rx="${t==="zig"?66:t==="gate"?48:36}" ry="${t==="zig"?12:9}" fill="#000" opacity=".1"/>`;
    if(!l && !cur){
      s+=`<ellipse class="ctLot" cx="0" cy="-2" rx="${t==="zig"?52:28}" ry="${t==="zig"?12:8}" fill="var(--ctL)" stroke="var(--ctLs)" stroke-dasharray="4 3"/>`;
      s+= lk?`<g transform="translate(0 -14)"><rect x="-7" y="-4" width="14" height="11" rx="2" fill="var(--ctLs)"/><path d="M-4 -4v-3a4 4 0 0 1 8 0v3" stroke="var(--ctLs)" stroke-width="2" fill="none"/></g>`
             :`<g transform="translate(0 -14)"><circle r="9" fill="var(--ac)"/><path d="M-4 0h8M0 -4v8" stroke="var(--onac)" stroke-width="2.2" stroke-linecap="round"/></g>`;
    } else {
      if(l) s+=`<g>${draw(t,l)}</g>`;
      if(cur){
        const nl=l+1, h=zH(t,nl), f=frac(), cid="ctc"+sl.id;
        s+=`<clipPath id="${cid}"><rect id="ctClipR" data-h="${h}" x="-80" y="${-h*f-2}" width="160" height="${h*f+6}"/></clipPath>`;
        if(!l) s+=`<g opacity=".16">${draw(t,nl)}</g>`;
        s+=`<g clip-path="url(#${cid})">${draw(t,nl)}</g>`;
        s+=scaffold(t==="zig"?118:t==="gate"?88:t==="market"?70:56,h)+worker(t==="zig"?-72:-38,0,true);
      }
    }
    if(sel) s+=`<path d="M0 ${l?-zH(t,l)-18:-30}l-6-8h12z" fill="var(--ac)" class="ctPin"/>`;
    s+=`</g></g>`;
  });
  return s+"</svg>";
}

/* ===== الصفحة ===== */
const CSS=`
#ctPg{position:fixed;inset:0;z-index:72;background:var(--bg);overflow-y:auto;overscroll-behavior:contain;animation:fin .22s ease both;
 --ctS1:#9FD3F0;--ctS2:#F4E2BC;--ctSun:#FFD45C;--ctG1:#E9CF98;--ctG2:#D9B77A;--ctW:#4A9AC9;--ctP:#F3E1B6;--ctL:rgba(139,94,52,.12);--ctLs:#A7834E}
html[data-mode=dark] #ctPg,html:not([data-mode=light]) #ctPg.dk{--ctS1:#152238;--ctS2:#3A3350;--ctSun:#F2E6C2;--ctG1:#8E7550;--ctG2:#735C3D;--ctW:#2A5F86;--ctP:#9B8360;--ctL:rgba(0,0,0,.18);--ctLs:#C7A46A}
#ctPg svg.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ctHd{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--bg)}
.ctHd h2{flex:1;margin:0;font:700 18px var(--fd);color:var(--tx)}
.ctHd button{width:40px;height:40px;border-radius:13px;border:0;background:var(--card);color:var(--tx);display:grid;place-items:center;box-shadow:var(--sh1)}
.ctLv{font:700 13px var(--fd);color:var(--ac);background:var(--acs);padding:6px 11px;border-radius:999px}
.ctBox{margin:0 16px;border-radius:24px;overflow:hidden;box-shadow:var(--sh1);background:var(--card)}
.ctSvg{display:block;width:100%;height:auto}
.ctSl{cursor:pointer}.ctSl.sel .ctLot{stroke:var(--ac)}
.ctSl.pop>g.in{animation:ctPop .7s ease;transform-box:fill-box;transform-origin:50% 100%}
@keyframes ctPop{40%{transform:scale(1.1)}}
.ctPin{animation:ctBob 1.2s ease-in-out infinite}
@keyframes ctBob{50%{transform:translateY(-4px)}}
.ctW.on .ctArm{transform-box:fill-box;transform-origin:0% 100%;animation:ctHit .55s ease-in-out infinite}
@keyframes ctHit{50%{transform:rotate(30deg)}}
.ctCard{margin:14px 16px 0;padding:16px;border-radius:22px;background:var(--card);box-shadow:var(--sh1);color:var(--tx)}
.ctCard h3{margin:0 0 4px;font:700 16px var(--fd)}
.ctCard p{margin:0;color:var(--mut);font-size:13.5px;line-height:1.7}
.ctBar{height:10px;border-radius:99px;background:var(--card2);overflow:hidden;margin:12px 0 6px}
.ctBar i{display:block;height:100%;border-radius:99px;background:var(--grad,var(--ac));transition:width .6s}
.ctRow{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--mut)}
.ctRow b{color:var(--tx)}
.ctBtns{display:flex;gap:8px;margin-top:12px}
.ctBtns button{flex:1;height:46px;border:0;border-radius:14px;font:700 15px var(--fd);background:var(--ac);color:var(--onac)}
.ctBtns button.alt{background:var(--card2);color:var(--tx)}
.ctBtns button:disabled{opacity:.5}
.ctLive{display:inline-flex;align-items:center;gap:6px;font:600 12.5px var(--fb);color:var(--ok,#34D17A)}
.ctLive i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 6px currentColor}
.ctList{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 16px calc(24px + env(safe-area-inset-bottom))}
.ctIt{display:flex;flex-direction:column;gap:3px;padding:12px;border-radius:18px;border:0;background:var(--card);box-shadow:var(--sh1);text-align:right;color:var(--tx);font-family:var(--fb)}
.ctIt b{font:700 14px var(--fd)}.ctIt small{color:var(--mut);font-size:12px}
.ctIt .st{display:flex;gap:3px;margin-top:2px}.ctIt .st i{width:16px;height:5px;border-radius:3px;background:var(--card2)}.ctIt .st i.on{background:var(--ac)}
.ctIt.on{box-shadow:inset 0 0 0 2px var(--ac),var(--sh1)}
.ctIt.lk{opacity:.55}
.ctH{margin:18px 20px 0;font:700 14px var(--fd);color:var(--mut)}
@media (prefers-reduced-motion:reduce){#ctPg,#ctPg *{animation:none!important}}
.brank .bi.ct{background:#1E2A3A;color:#7FB2E5}
html[data-mode=light] .brank .bi.ct{background:#E5F0FB;color:#2F6FB3}
.bhome .ctHome{margin-top:12px}
`;
const ICO={back:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'};

function build(){
  const st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  pg=document.createElement("div"); pg.id="ctPg"; pg.className="hide"; document.body.appendChild(pg);
  pg.addEventListener("click",ev=>{
    const g=ev.target.closest("[data-s]"); if(g){ SEL=g.dataset.s; vib(10); paint(); return; }
    const a=ev.target.closest("[data-a]"); if(!a) return;
    const k=a.dataset.a;
    if(k==="back") close();
    else if(k==="build"&&SEL){ if(locked(SEL)||lv(SEL)>=MAXL||S.cur||S.bank<cost(SEL)*60) return; const bt=btime(SEL); S.bank-=cost(SEL)*60; S.cur={id:SEL,s:Date.now(),e:Date.now()+bt*60000}; save(); vib(20); say("👷 العامل بدأ يبني، يخلص بعد "+fmtM(bt)); paint(); }
    else if(k==="study"){ close(); setTimeout(()=>{ try{ const g=$("go"); if(g && /ابدأ/.test(g.textContent)) g.scrollIntoView({behavior:"smooth",block:"center"}); }catch(e){} },150); }
  });
}
function card(){
  const id=SEL||curId(); if(!id||!SLM[id]) return `<div class="ctCard"><h3>اختار مكان بالمدينة</h3><p>ادرس بالمؤقت حتى تجمع رصيد (كل دقيقة دراسة = دقيقة رصيد). بعدين دوس على أرض فاضية (＋) أو بناية، ادفع الرصيد، والعامل يجي يبنيها. البناء ياخذ وقت، والصعبة تطوّل أكثر.</p></div>`;
  const t=SLM[id].t, I=T[t], l=lv(id), lk=locked(id), cur=curId()===id;
  let h=`<div class="ctCard"><h3>${I.n}${l?` · مستوى ${ar(l)}`:""}</h3><p>${I.d}</p>`;
  if(cur) return h+`<div class="ctBar"><i id="ctBarI" style="width:${(frac()*100).toFixed(1)}%"></i></div><div class="ctRow"><span class="ctLive"><i></i>العامل يبني ${l?"مستوى "+ar(l+1):""}</span><span>باقي <b id="ctTm">${hms(left())}</b></span></div><p style="margin-top:8px;font-size:12px">البناء يكمل حتى لو سديت التطبيق.</p></div>`;
  if(l>=MAXL) return h+`<p style="margin-top:8px;color:var(--ac)">✨ وصلت أعلى مستوى</p></div>`;
  if(lk) return h+`<p style="margin-top:8px">🔒 تنفتح لما توصل مدينتك مستوى ${ar(lk)} (هسة ${ar(cityLv())})</p></div>`;
  const c=cost(id), need=c-bankM();
  h+=`<div class="ctRow" style="margin-top:12px"><span>💰 الكلفة <b>${fmtM(c)} دراسة</b></span><span>👷 البناء <b>${fmtM(btime(id))}</b></span></div>`;
  if(S.cur) h+=`<div class="ctBtns"><button disabled>العامل مشغول بـ«${T[SLM[S.cur.id].t].n}»</button></div>`;
  else if(need>0) h+=`<div class="ctBtns"><button data-a="study">▶️ ادرس ${fmtM(need)} بعد</button></div>`;
  else h+=`<div class="ctBtns"><button data-a="build">🔨 ${l?"طوّرها لمستوى "+ar(l+1):"ابنيها"}</button></div>`;
  return h+"</div>";
}
function list(){
  return `<div class="ctH">البنايات</div><div class="ctList">`+SL.map(sl=>{
    const I=T[sl.t], l=lv(sl.id), lk=locked(sl.id);
    return `<button class="ctIt${SEL===sl.id?" on":""}${lk?" lk":""}" data-s="${sl.id}"><b>${I.n}</b><small>${lk?"🔒 مستوى المدينة "+ar(lk):l>=MAXL?"✨ مكتملة":curId()===sl.id?"👷 قيد البناء":"💰 "+fmtM(I.c*(l+1))+" · 👷 "+fmtM(Math.round(BT[sl.t]*(1+0.5*l)))}</small><span class="st">${[1,2,3].map(k=>`<i class="${l>=k?"on":""}"></i>`).join("")}</span></button>`;
  }).join("")+"</div>";
}
function paint(){
  home();
  if(!pg||pg.classList.contains("hide")) return;
  const y=pg.scrollTop;
  pg.innerHTML=`<div class="ctHd"><button data-a="back" aria-label="رجوع">${ICO.back}</button><h2>مدينتي</h2><span class="ctLv">مستوى ${ar(cityLv())}</span></div>
<div class="ctBox">${scene()}</div>${card()}
<div class="ctCard" style="display:flex;justify-content:space-around;text-align:center"><div><b style="font:800 20px var(--fd);color:var(--ac)">${ar(bankM())}</b><p>${RUN?'<span class="ctLive"><i></i>رصيدك يزيد</span>':"دقيقة رصيدك"}</p></div><div><b style="font:800 20px var(--fd);color:var(--ac)">${ar(SL.filter(s=>lv(s.id)).length)}/${ar(SL.length)}</b><p>بناية</p></div><div><b style="font:800 20px var(--fd);color:var(--ac)">${ar(cityLv())}/${ar(SL.length*MAXL)}</b><p>مستوى</p></div></div>
${list()}`;
  pg.scrollTop=y;
}
/* بطاقة الشاشة الرئيسية */
function home(){
  let b=$("ctHome");
  if(!b){
    const anc=document.querySelector(".bhome #bkRank"); if(!anc) return;
    b=document.createElement("button"); b.id="ctHome"; b.type="button"; b.className="brank ctHome";
    anc.insertAdjacentElement("afterend",b); b.onclick=()=>window.cityOpen();
  }
  let sub;
  if(curId()) sub="<i></i>العامل يبني "+T[SLM[S.cur.id].t].n+" · باقي <span id=\"ctHmT\">"+hms(left())+"</span>";
  else { const can=SL.some(x=>!locked(x.id)&&lv(x.id)<MAXL&&cost(x.id)<=bankM()); sub="💰 رصيدك "+fmtM(bankM())+(can?" · تكدر تبني هسة":" · ادرس حتى تبني"); }
  b.innerHTML=`<span class="bi ct"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21v-5h14v5M7 16v-4h10v4M9.5 12V8.5h5V12"/></svg></span><span class="bt"><b>مدينتي</b><small>${sub}</small></span><span class="n" style="font-size:18px">${ar(cityLv())}</span>`;
}
function close(fromPop){ if(!pg) return; pg.classList.add("hide"); document.documentElement.style.overflow=""; if(!fromPop&&history.state&&history.state.ct===TOK){ try{history.back()}catch(e){} } }
let TOK=0;
window.addEventListener("popstate",()=>{ if(pg&&!pg.classList.contains("hide")&&!(history.state&&history.state.ct===TOK)) close(true); });
window.cityOpen=()=>{ if(!pg) build(); check(); SEL=curId(); pg.classList.remove("hide"); TOK=Date.now(); try{history.pushState({ct:TOK},"")}catch(e){} paint(); pg.scrollTop=0; };
window.cityState=()=>JSON.parse(JSON.stringify(S));
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",home); else home();
setTimeout(home,1500);
/* كل ثانية: نحدّث العداد والشريط بدون ما نعيد رسم المشهد */
setInterval(()=>{
  if(check()) return;
  if(!S.cur) return;
  const f=frac(), r=$("ctClipR"), bi=$("ctBarI"), tm=$("ctTm"), ht=$("ctHmT");
  if(r){ const h=+r.dataset.h; r.setAttribute("y",-h*f-2); r.setAttribute("height",h*f+6); }
  if(bi) bi.style.width=(f*100).toFixed(1)+"%";
  if(tm) tm.textContent=hms(left());
  if(ht) ht.textContent=hms(left());
},1000);
})();
