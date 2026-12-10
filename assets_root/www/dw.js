/* رسومات الأحياء الوزارية — أستاذ بصمة يرسم ويشرح خطوة بخطوة.
   كل رسمة: أجزاء SVG تنرسم بالترتيب (رسم الخط ثم التلوين)، تأشير يطلع ويا كل جزء،
   لمس الجزء يبين اسمه ووظيفته، اختبار التأشير، ووضع «ارسمها بنفسك» مع تقييم بالمقارنة ويا الرسمة المنهجية.
   الرسومات تنضاف بـ DW.def({...}) من ملفات dw_b1.js و dw_b2.js و dw_b3.js */
(function(){
"use strict";
const DW=window.DW=window.DW||{}; const LIST=DW.L=DW.L||[];
DW.def=d=>LIST.push(d);
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const SV="http://www.w3.org/2000/svg";
const T_=()=>window.STUDY&&window.STUDY._tts;
const PROG=()=>{try{return JSON.parse(ls("basma_dw")||"{}")||{}}catch(e){return{}}};
const setProg=(id,k,v)=>{const p=PROG();p[id]=p[id]||{};p[id][k]=Math.max(v,p[id][k]||0);ls("basma_dw",JSON.stringify(p));};

const CSS=`
#dwPg{position:fixed;inset:0;z-index:74;background:var(--bg);color:var(--tx);display:flex;flex-direction:column;animation:fin .22s ease both;-webkit-user-select:none;user-select:none}
#dwPg.hide{display:none}
#dwPg .sc{flex:1;overflow-y:auto;overscroll-behavior:contain}
.dwHd{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 8px;flex:none}
.dwHd h2{flex:1;margin:0;font:700 16.5px var(--fd);line-height:1.35;min-width:0}
.dwHd h2 small{display:block;font:600 11.5px var(--fb);color:#E5484D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dwHd button{width:40px;height:40px;flex:none;border-radius:13px;border:0;background:var(--card);color:var(--tx);display:grid;place-items:center;box-shadow:var(--sh1);font-size:18px}
.dwIntro{margin:2px 16px 6px;padding:16px;border-radius:22px;background:linear-gradient(135deg,rgba(46,184,114,.18),rgba(46,184,114,0) 65%),var(--card);box-shadow:var(--sh1)}
.dwIntro b{font:700 16px var(--fd)}.dwIntro p{margin:6px 0 0;color:var(--mut);font-size:13px;line-height:1.7}
.dwSec{margin:18px 20px 8px;font:700 14px var(--fd);color:var(--mut)}
.dwChs{display:flex;flex-direction:column;gap:10px;margin:0 16px}
.dwChC{position:relative;display:flex;align-items:center;gap:12px;width:100%;text-align:right;border:0;border-radius:20px;background:var(--card);color:var(--tx);box-shadow:var(--sh1);padding:14px 14px 14px 12px;overflow:hidden}
.dwChC::before{content:"";position:absolute;inset:0 0 0 auto;width:4px;background:var(--cc)}
.dwChC:active{transform:scale(.985)}
.dwChC .nm{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font:800 19px var(--fd);font-style:normal;color:#fff;background:var(--cc)}
.dwChC .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.dwChC .tx small{font:600 11.5px var(--fb);color:var(--mut)}
.dwChC .tx b{font:700 16px var(--fd)}
.dwChC .tx em{font:600 11.5px var(--fb);font-style:normal;color:var(--mut)}
.dwChC .br{height:4px;border-radius:4px;background:var(--hair);margin-top:6px;overflow:hidden;max-width:120px}
.dwChC .br span{display:block;height:100%;background:var(--cc);border-radius:4px}
.dwChC .tb{flex:none;display:flex;flex-direction:row-reverse}
.dwChC .tb span{width:42px;height:42px;border-radius:12px;background:#FFFDF6;border:2px solid var(--card);margin-left:-14px;overflow:hidden;display:grid;place-items:center;box-shadow:var(--sh1)}
.dwChC .tb span svg{width:100%;height:100%}
.dwChC .cv{flex:none;color:var(--mut)}
.dwChC.off{opacity:.55;box-shadow:none;border:1px dashed var(--hair);background:transparent}
.dwChC.off .nm{background:var(--card2,var(--card));color:var(--mut)}
.dwNote{margin:16px 16px 0;padding:12px 14px;border-radius:var(--r-md,14px);background:var(--card);border:1px dashed var(--hair);box-shadow:var(--sh1)}
.dwNote b{font:700 13px var(--fd)}.dwNote p{margin:4px 0 0;font:500 12.5px/1.7 var(--fb);color:var(--mut)}
.dwCh{margin:18px 20px 8px;font:700 14px var(--fd);color:var(--mut)}
.dwGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 16px}
.dwIt{display:flex;flex-direction:column;gap:6px;padding:8px;border:0;border-radius:18px;background:var(--card);color:var(--tx);box-shadow:var(--sh1);text-align:right;font-family:var(--fb)}
.dwIt .th{aspect-ratio:4/3;border-radius:12px;background:#FFFDF6;display:grid;place-items:center;overflow:hidden}
.dwIt .th svg{width:100%;height:100%}
.dwIt b{font:700 13px var(--fd);line-height:1.45;padding:0 4px}
.dwIt small{font-size:11px;color:var(--mut);padding:0 4px 2px}
.dwIt small i{font-style:normal;color:var(--ok,#34D17A)}
.dwTabs{display:flex;gap:6px;margin:0 12px;padding:4px;border-radius:16px;background:var(--card);box-shadow:var(--sh1);flex:none}
.dwTabs button{flex:1;height:38px;border:0;border-radius:12px;background:none;color:var(--mut);font:700 12.5px var(--fd)}
.dwTabs button.on{background:var(--ac);color:var(--onac)}
.dwBoard{position:relative;margin:8px 12px 0;border-radius:22px;background:#FFFDF6;box-shadow:var(--sh1),inset 0 0 0 1px rgba(0,0,0,.04);overflow:hidden;flex:none}
.dwBoard:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(40,80,160,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(40,80,160,.05) 1px,transparent 1px);background-size:18px 18px;pointer-events:none}
.dwBoard svg.dwS{display:block;width:100%;height:calc(100dvh - 420px - env(safe-area-inset-top) - env(safe-area-inset-bottom));min-height:230px;max-height:62vh;position:relative}
.dwHand{position:absolute;left:0;top:0;width:346px;height:346px;margin:-5.8px 0 0 -5.8px;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;will-change:transform}
.dwHand.on{opacity:1}.dwHand.mv{transition:opacity .3s,transform .2s ease}
.dwHand svg{transition:transform .15s ease}.dwHand.up svg{transform:translate(5px,-6px) scale(1.02)}
.dwBoard canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.dwBt{position:absolute;top:8px;left:8px;display:flex;gap:6px;z-index:2}
.dwBt button{height:34px;min-width:34px;padding:0 9px;border-radius:11px;border:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.9);color:#2a2f3a;font:700 12px var(--fd);box-shadow:0 2px 8px rgba(0,0,0,.08)}
.dwBt button.on{background:#F5A524;color:#231500;border-color:transparent}
.dwTip{position:absolute;left:8px;right:8px;bottom:8px;padding:9px 12px;border-radius:14px;background:rgba(18,22,34,.92);color:#fff;font-size:13px;line-height:1.6;z-index:2;animation:fin .2s}
.dwTip b{color:#FFD36B;font-family:var(--fd)}
.dwTip.hide{display:none}
/* أجزاء الرسمة */
.dwS .pt{cursor:pointer;transition:filter .25s}
.dwS .pt.hl{filter:drop-shadow(0 0 3px #F5A524) drop-shadow(0 0 7px rgba(245,165,36,.7))}
.dwS .pt.dim{opacity:.35}
.dwS .lb{transition:opacity .45s}
.dwS .lb text{font:700 12.5px 'IBM Plex Sans Arabic',sans-serif;fill:#1d2230;paint-order:stroke;stroke:#FFFDF6;stroke-width:3px}
.dwS .lb line,.dwS .lb polyline{stroke:#1d2230;stroke-width:1;fill:none}
.dwS .lb circle{fill:#1d2230}
.dwS .lb.now text{fill:#B26A00}
.dwS .ttl{font:800 12px 'IBM Plex Sans Arabic',sans-serif;fill:#C0392B}
.dwS .qm circle{fill:#F5A524;stroke:#fff;stroke-width:2}
.dwS .qm text{font:800 11px sans-serif;fill:#231500}
.dwS .qm.ok circle{fill:#2EB872}.dwS .qm.no circle{fill:#E5484D}.dwS .qm.cur circle{stroke:#231500;stroke-width:2.5}
.dwP{flex:none;margin:8px 12px calc(8px + env(safe-area-inset-bottom))}
.dwLes{border-radius:22px;padding:10px 12px 6px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.025)),var(--card);border:1px solid rgba(255,255,255,.08);box-shadow:var(--sh1)}
.dwLes .tRow{display:flex;align-items:flex-end;gap:10px}
.dwLes .tAv{position:relative;width:78px;height:92px;flex:none}
.dwLes .tAv:before{content:"";position:absolute;left:50%;bottom:0;width:78px;height:78px;margin-left:-39px;border-radius:50%;background:radial-gradient(circle,rgba(245,165,36,.35),rgba(156,140,255,.15) 55%,transparent 70%)}
.dwLes .tAv .tchW{position:absolute;inset:0}.dwLes .tAv svg{width:100%;height:100%}
.dwLes .cap{flex:1;min-width:0;border-radius:18px;padding:8px 11px 9px;background:rgba(5,8,26,.4);border:1px solid rgba(255,255,255,.08)}
.dwLes .cap.live{border-color:rgba(245,165,36,.45);box-shadow:0 10px 30px -12px rgba(245,165,36,.4)}
.dwLes .who{display:flex;align-items:center;gap:7px;font:800 12px var(--fd);color:#FFD57A;margin-bottom:3px}
.dwLes .who em{font-style:normal;font-weight:700;color:var(--mut);font-size:11px}
.dwLes .capT{min-height:66px;display:flex;align-items:center}
.dwLes .capT div{font:700 14px/1.75 var(--fb);color:var(--tx);animation:fin .3s}
.dwLes .prg{margin:8px 4px 0}
.dwLes .prg .tx{display:flex;justify-content:space-between;font:700 12px var(--fb);color:var(--mut);margin-bottom:5px}
.dwLes .prg .tx b{color:var(--tx);font-family:var(--fd)}
.dwLes .prg .tr{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.08)}
.dwLes .prg .tr i{position:absolute;top:0;bottom:0;right:0;border-radius:9px;background:linear-gradient(90deg,#5EE7FF,#F5A524);transition:width .4s}
.dwLes .ctl{display:flex;align-items:center;justify-content:center;gap:12px;margin:9px 0 2px}
.dwLes .ctl button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.055);color:var(--tx);font-size:15px;display:grid;place-items:center}
.dwLes .ctl .pp{width:62px;height:62px;border:0;background:linear-gradient(135deg,#FFE29A,#F5A524);color:#231500;font-size:23px;box-shadow:0 12px 30px -8px rgba(245,165,36,.7),inset 0 2px 0 rgba(255,255,255,.5)}
.dwLes .ctl .sm{font:800 12px var(--fd)}
.dwCard{padding:12px 14px;border-radius:20px;background:var(--card);box-shadow:var(--sh1)}
.dwCard h4{margin:0 0 6px;font:800 14.5px var(--fd)}
.dwCard p{margin:0;font-size:13.5px;line-height:1.75;color:var(--mut)}
.dwBtns{display:flex;gap:8px;margin-top:10px}
.dwBtns button{flex:1;height:44px;border:0;border-radius:14px;background:var(--card2);color:var(--tx);font:700 13.5px var(--fd)}
.dwBtns button.pr{background:var(--ac);color:var(--onac)}
.dwSheet{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;animation:fin .2s}
.dwSheet>div{width:100%;border-radius:24px 24px 0 0;background:var(--bg);padding:16px 16px calc(18px + env(safe-area-inset-bottom))}
.dwSheet h4{margin:0 0 10px;font:800 15px var(--fd)}
.dwSheet .op{display:block;width:100%;text-align:right;padding:12px 14px;margin-bottom:8px;border-radius:14px;border:1.5px solid var(--hair);background:var(--card2);color:var(--tx);font:700 14px var(--fb)}
.dwScore{font:800 30px var(--fd);color:var(--ac)}
.dwMiss{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.dwMiss span{padding:4px 9px;border-radius:99px;background:rgba(229,72,77,.14);color:#E5484D;font:700 12px var(--fd)}
.dwMiss span.ok{background:rgba(46,184,114,.14);color:#2EB872}
@media (prefers-reduced-motion:reduce){#dwPg,#dwPg *{animation:none!important;transition:none!important}}
`;
let pg=null, D=null, MODE="learn", ST=null;
const short=n=>String(n).replace(/\s*\(.*?\)\s*/g," ").trim();

/* ===== بناء SVG ===== */
function svgOf(d,opt){ opt=opt||{}; const [w,h]=d.vb;
  let s=`<svg class="dwS" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" xmlns="${SV}">`;
  if(d.defs) s+=`<defs>${d.defs}</defs>`;
  if(d.bg) s+=`<g class="bgp">${d.bg}</g>`;
  d.parts.forEach((p,i)=>{ s+=`<g class="pt" data-i="${i}">${p.g}</g>`; });
  if(!opt.noLabels) d.parts.forEach((p,i)=>{ if(!p.l) return; s+=`<g class="lb" data-i="${i}">${labelSVG(p)}</g>`; });
  if(d.extra) s+=`<g class="ex">${d.extra}</g>`;
  return s+"</svg>"; }
/* تأشير: l = [ax, ay, tx, ty, side] — side: "l" النص يسار الخط، "r" يمينه، "t"/"b" فوق/تحت */
function labelSVG(p){ const L=p.l, [ax,ay,tx,ty]=L, sd=L[4]||(tx<ax?"l":"r"); const nm=p.ln||short(p.n);
  const ta=sd==="l"?"start":sd==="r"?"end":"middle", ox=sd==="l"?-3:sd==="r"?3:0, oy=sd==="t"?-4:sd==="b"?10:4;
  const mk=(L[5]||[]).map(q=>`<line x1="${q[0]}" y1="${q[1]}" x2="${tx}" y2="${ty}"/><circle cx="${q[0]}" cy="${q[1]}" r="1.8"/>`).join("");
  return `<line x1="${ax}" y1="${ay}" x2="${tx}" y2="${ty}"/><circle cx="${ax}" cy="${ay}" r="1.8"/>${mk}<text x="${tx+ox}" y="${ty+oy}" text-anchor="${ta}" direction="rtl">${esc(nm)}</text>`; }
/* نوسّع مساحة الرسمة حتى ما ينقص أي تأشير على الحافات */
function fitVB(svg){ try{ const b=svg.getBBox(), [w,h]=D.vb, x0=Math.min(0,b.x-6), y0=Math.min(0,b.y-6), x1=Math.max(w,b.x+b.width+6), y1=Math.max(h,b.y+b.height+6); svg.setAttribute("viewBox",`${x0} ${y0} ${x1-x0} ${y1-y0}`); }catch(e){} }
function geo(g){ return [...g.querySelectorAll("path,line,polyline,polygon,circle,ellipse,rect")]; }

/* ===== الرسم التدريجي ===== */
function prep(svg){ svg.querySelectorAll(".pt").forEach(g=>hidePart(g)); svg.querySelectorAll(".lb").forEach(g=>{ g.style.opacity=0; }); }
function hidePart(g){ g.style.opacity=0; geo(g).forEach(e=>{ e.style.transition="none"; let L=1; try{ L=e.getTotalLength(); }catch(x){} e._L=L; e.style.strokeDasharray=L+" "+L; e.style.strokeDashoffset=L; e.style.fillOpacity=0; }); g.querySelectorAll("text").forEach(t=>t.style.opacity=0); }
function showPart(g,instant,speed){ g.style.opacity=1; const E=geo(g); let t=0; const sp=speed||1;
  E.forEach((e,k)=>{ const L=e._L||1, dur=instant?0:clamp(L/260,0.35,1.5)/sp, dl=instant?0:Math.min(k*0.06,0.6)/sp;
    void e.getBoundingClientRect();
    e.style.transition=instant?"none":`stroke-dashoffset ${dur}s cubic-bezier(.45,.05,.3,1) ${dl}s, fill-opacity .5s ease ${dl+dur*0.75}s`;
    e.style.strokeDashoffset=0; e.style.fillOpacity=""; t=Math.max(t,dur+dl); });
  g.querySelectorAll("text").forEach(x=>{ x.style.transition=instant?"none":`opacity .4s ease ${t*0.8}s`; x.style.opacity=1; });
  return t; }
function showLabel(svg,i,instant,delay){ const g=svg.querySelector(`.lb[data-i="${i}"]`); if(!g) return; if(g.querySelector("[style*=dash]")) lbDone(g); g.style.transition=instant?"none":`opacity .45s ease ${delay||0}s`; g.style.opacity=DW.lbl?1:0; g._on=1; }

/* ===== يد الأستاذ: ترسم ببطء خط بخط حتى الطالب يتعلم ترتيب الرسم ===== */
const HANDSVG=`<svg viewBox="0 0 600 600" width="100%" height="100%"><defs><filter id="dwhb3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter><filter id="dwhb6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter><filter id="dwhb10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="dwhsk" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter><linearGradient id="dwhfe" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#F4F6F9"/><stop offset=".5" stop-color="#A7ADB7"/><stop offset="1" stop-color="#666C78"/></linearGradient><linearGradient id="dwhsl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4A78"/><stop offset=".5" stop-color="#2A3760"/><stop offset="1" stop-color="#18213F"/></linearGradient><path id="dwhpB" d="M112 -22 C112 -50 118 -82 132 -100 C142 -110 160 -108 178 -100 C200 -92 222 -86 250 -84 L700 -84 L700 40 L250 40 C220 40 196 42 170 40 C148 38 128 30 116 12 Z"/><path id="dwhpR1" d="M134 -62 C120 -62 104 -60 94 -56 C84 -52 84 -40 94 -37 C106 -34 122 -38 134 -40 Z"/><path id="dwhpR2" d="M140 -84 C126 -84 112 -82 104 -78 C95 -74 96 -63 105 -61 C116 -59 130 -62 140 -64 Z"/><path id="dwhpM" d="M144 -102 C132 -102 120 -100 114 -97 C107 -93 108 -84 115 -82 C124 -80 136 -82 144 -84 Z"/><path id="dwhpI" d="M36 -4 C36 -11 44 -14 54 -14 L64 -15 C74 -16 84 -20 96 -26 C106 -31 116 -38 126 -42 C136 -40 138 -24 128 -14 C118 -6 104 -2 90 0 C76 2 60 3 46 3 C39 3 36 0 36 -4 Z"/><path id="dwhpT" d="M42 7 C45 2 56 1 68 5 C84 10 100 16 120 20 C142 24 166 26 176 36 C180 46 166 54 148 52 C126 50 104 44 86 36 C70 29 56 22 47 18 C42 15 40 11 42 7 Z"/><clipPath id="dwhcB"><use href="#dwhpB"/></clipPath><clipPath id="dwhcI"><use href="#dwhpI"/></clipPath><clipPath id="dwhcT"><use href="#dwhpT"/></clipPath><clipPath id="dwhcM"><use href="#dwhpM"/></clipPath><clipPath id="dwhcR1"><use href="#dwhpR1"/></clipPath><clipPath id="dwhcR2"><use href="#dwhpR2"/></clipPath><clipPath id="dwhcAll"><use href="#dwhpB"/><use href="#dwhpI"/><use href="#dwhpT"/><use href="#dwhpM"/><use href="#dwhpR1"/><use href="#dwhpR2"/></clipPath></defs><g transform="translate(10 10) rotate(45)"><g opacity=".22" filter="url(#dwhb10)" transform="translate(14 22)"><use href="#dwhpB"/><use href="#dwhpI"/><use href="#dwhpT"/><rect x="0" y="-4" width="230" height="10"/></g><path d="M0 0 L11 -2.6 L11 2.6 Z" fill="#2B2B30"/><path d="M2 -.6 L9 -2 L9 -.6 Z" fill="#77777E"/><path d="M11 -2.6 L34 -7 L34 7 L11 2.6 Z" fill="#E7C291"/><path d="M11 -2.6 L34 -7 L34 -2.4 Z" fill="#F4DCB5"/><path d="M11 2.6 L34 7 L34 2.4 Z" fill="#C99B62"/><path d="M34 -7 q2.2 2.3 0 4.6 q2.2 2.4 0 4.8 q2.2 2.3 0 4.6" fill="none" stroke="#B9860F" stroke-width="1.1"/><rect x="34" y="-7" width="186" height="4.7" fill="#FFDA62"/><rect x="34" y="-2.3" width="186" height="4.6" fill="#F0B21A"/><rect x="34" y="2.3" width="186" height="4.7" fill="#C2850C"/><rect x="200" y="-7.4" width="18" height="14.8" fill="url(#dwhfe)"/><path d="M204 -7.4v14.8M208 -7.4v14.8M212 -7.4v14.8" stroke="#7A808B" stroke-width=".8"/><rect x="218" y="-7" width="14" height="14" rx="3" fill="#E9879C"/><g><use href="#dwhpM" fill="#D9A07C"/><g clip-path="url(#dwhcM)"><path d="M112 -82 C124 -80 136 -82 146 -86" stroke="#9E5E40" stroke-width="6" fill="none" opacity=".55" filter="url(#dwhb3)"/><path d="M114 -99 C124 -101 134 -101 146 -100" stroke="#FBE2CF" stroke-width="3" fill="none" opacity=".7" filter="url(#dwhb3)"/></g><use href="#dwhpM" fill="none" stroke="#A86A4A" stroke-width=".7" opacity=".7"/><path d="M126 -100 q-3 8 0 17" stroke="#A3634A" stroke-width="1" fill="none" opacity=".55"/><use href="#dwhpR2" fill="#DFA683"/><g clip-path="url(#dwhcR2)"><path d="M104 -62 C118 -60 132 -62 142 -66" stroke="#9E5E40" stroke-width="7" fill="none" opacity=".55" filter="url(#dwhb3)"/><path d="M106 -80 C118 -82 130 -83 142 -82" stroke="#FBE2CF" stroke-width="4" fill="none" opacity=".7" filter="url(#dwhb3)"/></g><use href="#dwhpR2" fill="none" stroke="#A86A4A" stroke-width=".7" opacity=".7"/><path d="M118 -81 q-3 9 0 19" stroke="#A3634A" stroke-width="1.1" fill="none" opacity=".55"/><use href="#dwhpR1" fill="#E0A884"/><g clip-path="url(#dwhcR1)"><path d="M92 -38 C108 -35 124 -38 136 -42" stroke="#9E5E40" stroke-width="8" fill="none" opacity=".55" filter="url(#dwhb3)"/><path d="M94 -58 C108 -60 122 -61 136 -60" stroke="#FBE2CF" stroke-width="4" fill="none" opacity=".7" filter="url(#dwhb3)"/></g><use href="#dwhpR1" fill="none" stroke="#A86A4A" stroke-width=".7" opacity=".7"/><path d="M110 -58 q-3 10 0 20" stroke="#A3634A" stroke-width="1.1" fill="none" opacity=".55"/><use href="#dwhpI" fill="#E7B08C"/><g clip-path="url(#dwhcI)"><path d="M40 -11 C60 -14 90 -22 124 -40" stroke="#FBE3D2" stroke-width="6" fill="none" opacity=".8" filter="url(#dwhb3)"/><path d="M42 3 C70 3 104 0 134 -16" stroke="#99573A" stroke-width="9" fill="none" opacity=".55" filter="url(#dwhb3)"/><path d="M64 -16 q3 8 1 17 M92 -26 q5 9 2 22" stroke="#A3634A" stroke-width="1.2" fill="none" opacity=".6"/><path d="M66 -16 q3 8 1 17 M94 -26 q5 9 2 22" stroke="#FBE3D2" stroke-width="1" fill="none" opacity=".5"/></g><use href="#dwhpI" fill="none" stroke="#A86A4A" stroke-width=".8" opacity=".75"/><path d="M39 -7 C40 -13 47 -15 54 -14 C57 -11 56 -6 52 -4 C47 -3 41 -4 39 -7 Z" fill="#F1CBBD" stroke="#C48E7C" stroke-width=".6"/><path d="M42 -10 C45 -12 49 -12 52 -11" stroke="#fff" stroke-width="1.1" opacity=".75" fill="none" stroke-linecap="round"/><use href="#dwhpB" fill="#E4AD89"/><g clip-path="url(#dwhcB)"><ellipse cx="190" cy="-50" rx="60" ry="30" fill="#F6D3BA" opacity=".85" filter="url(#dwhb10)"/><path d="M116 20 C140 40 190 46 260 44" stroke="#9A583A" stroke-width="18" fill="none" opacity=".45" filter="url(#dwhb10)"/><path d="M130 -30 C170 -36 210 -40 250 -42 M138 -52 C176 -56 214 -60 250 -62 M144 -76 C180 -76 214 -76 250 -76" stroke="#B9785A" stroke-width="3.5" fill="none" opacity=".28" filter="url(#dwhb3)"/><path d="M130 -28 C170 -34 210 -38 250 -40 M138 -50 C176 -54 214 -58 250 -60" stroke="#FBE3D2" stroke-width="2" fill="none" opacity=".35" filter="url(#dwhb3)"/><ellipse cx="124" cy="-34" rx="9" ry="7" fill="#F9DFCB" opacity=".8" filter="url(#dwhb3)"/><ellipse cx="128" cy="-56" rx="8" ry="7" fill="#F9DFCB" opacity=".7" filter="url(#dwhb3)"/><ellipse cx="134" cy="-78" rx="7" ry="6" fill="#F9DFCB" opacity=".65" filter="url(#dwhb3)"/><ellipse cx="140" cy="-98" rx="6" ry="5" fill="#F9DFCB" opacity=".6" filter="url(#dwhb3)"/><path d="M116 -20 C108 -40 114 -76 128 -98" stroke="#9E5E40" stroke-width="5" fill="none" opacity=".35" filter="url(#dwhb3)"/></g><use href="#dwhpB" fill="none" stroke="#A86A4A" stroke-width=".8" opacity=".7"/><use href="#dwhpT" fill="#E3AA86"/><g clip-path="url(#dwhcT)"><path d="M46 6 C66 4 96 14 122 19 C148 24 168 28 176 36" stroke="#FAE0CD" stroke-width="7" fill="none" opacity=".8" filter="url(#dwhb3)"/><path d="M50 20 C80 38 130 54 178 50" stroke="#93533A" stroke-width="12" fill="none" opacity=".55" filter="url(#dwhb6)"/><path d="M84 16 q-3 8 2 16" stroke="#A3634A" stroke-width="1.2" fill="none" opacity=".6"/></g><use href="#dwhpT" fill="none" stroke="#A86A4A" stroke-width=".8" opacity=".75"/><path d="M44 9 C48 5 56 5 60 8 C61 12 57 15 52 15 C47 14 44 12 44 9 Z" fill="#F1CBBD" stroke="#C48E7C" stroke-width=".6"/><path d="M47 8 C50 6 54 6 57 7.5" stroke="#fff" stroke-width="1" opacity=".75" fill="none" stroke-linecap="round"/><g clip-path="url(#dwhcAll)" opacity=".18"><rect x="0" y="-120" width="470" height="200" fill="#000" filter="url(#dwhsk)"/></g></g><path d="M240 -100 L700 -100 L700 60 L232 56 C244 20 246 -50 240 -100 Z" fill="url(#dwhsl)"/><path d="M240 -100 C246 -50 244 20 232 56" stroke="#5A6CA2" stroke-width="3.5" fill="none"/><path d="M256 -84 C262 -40 260 10 252 52 M274 -90 C280 -50 278 0 270 54" stroke="#111A33" stroke-width="5" fill="none" opacity=".35" filter="url(#dwhb3)"/></g></svg>`;
const RM=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };
function handEl(){ const B=$("dwB"); if(!B) return null; let h=$("dwHand"); if(!h){ B.insertAdjacentHTML("beforeend",`<div id="dwHand" class="dwHand">${HANDSVG}</div>`); h=$("dwHand"); } return h; }
function scr(e,len){ try{ const p=e.getPointAtLength(len), M=e.getScreenCTM(), R=$("dwB").getBoundingClientRect(); return [p.x*M.a+p.y*M.c+M.e-R.left, p.x*M.b+p.y*M.d+M.f-R.top]; }catch(x){ return null; } }
function handTo(xy,down,move){ const h=handEl(); if(!h||!xy) return; h.classList.toggle("mv",!!move); h.classList.toggle("up",!down); h.classList.add("on"); h.style.transform=`translate(${xy[0].toFixed(1)}px,${xy[1].toFixed(1)}px)`; }
function handOff(){ const h=$("dwHand"); if(h) h.classList.remove("on"); }
function lbPrep(lb){ lb.style.transition="none"; lb.style.opacity=1; geo(lb).forEach(e=>{ let L=1; try{ L=e.getTotalLength(); }catch(x){} e._L=L; e.style.transition="none"; e.style.strokeDasharray=L+" "+L; e.style.strokeDashoffset=L; e.style.fillOpacity=0; }); lb.querySelectorAll("text").forEach(t=>{ t.style.transition="none"; t.style.opacity=0; }); }
function lbDone(lb){ geo(lb).forEach(e=>{ e.style.transition="none"; e.style.strokeDashoffset=0; e.style.strokeDasharray=""; e.style.fillOpacity=""; }); lb.querySelectorAll("text").forEach(t=>{ t.style.opacity=""; }); }
function stopAnim(){ if(ST&&ST.anim){ const a=ST.anim; ST.anim=null; a.fin(); } }
/* يرسم الجزء عنصر بعد عنصر واليد تمشي ويا رأس القلم */
function animPart(g,lb,sp){ stopAnim();
  const E=geo(g).map(e=>({e,L:e._L||1})), LB=lb?geo(lb).map(e=>({e,L:e._L||1,lb:1})):[];
  if(RM()||!E.length){ showPart(g,true); if(lb){ lbDone(lb); showLabel($("dwB").querySelector("svg"),+lb.dataset.i,true); } return {p:Promise.resolve(),t:0}; }
  g.style.opacity=1; if(lb) lbPrep(lb);
  let R=85*sp; const GAP=0.22/sp; const tot=E.concat(LB).reduce((a,x)=>a+Math.max(0.2,x.L/R)+GAP,0), CAP=16/sp; if(tot>CAP) R*=tot/CAP;
  let t=0; const TL=E.concat(LB).map(x=>{ const d=Math.min(6/sp,Math.max(0.25/sp,x.L/R)); const o={...x,t0:t+GAP,d}; t+=GAP+d; return o; }); const END=t;
  let done=0, t00=performance.now(), fin, res; const p=new Promise(r=>res=r);
  const ease=u=>u<.06?u*u/.12:u>.94?1-(1-u)*(1-u)/.12:u;
  const untmp=o=>{ if(o.tmp){ o.tmp=0; setTimeout(()=>{ o.e.style.stroke=""; o.e.style.strokeWidth=""; o.e.style.strokeOpacity=""; },450); } };
  const finish=()=>{ if(done) return; done=1; TL.forEach(o=>{ o.e.style.strokeDashoffset=0; if(!o.f){ o.e.style.transition="fill-opacity .35s"; o.e.style.fillOpacity=""; } untmp(o); }); g.querySelectorAll("text").forEach(x=>{ x.style.transition="opacity .4s"; x.style.opacity=1; }); if(lb){ lbDone(lb); lb.style.opacity=DW.lbl?1:0; lb._on=1; } setTimeout(handOff,250); res(); };
  fin=finish;
  let cur=-1;
  const step=now=>{ if(done) return; if(!g.isConnected){ done=1; handOff(); res(); return; }
    const tt=(now-t00)/1000;
    for(let k=0;k<TL.length;k++){ const o=TL[k]; if(tt<o.t0){ if(k===cur+1&&tt>o.t0-GAP){ if(cur!==k-0.5){ cur=k-0.5; handTo(scr(o.e,0),false,true); } } break; }
      const u=Math.min(1,(tt-o.t0)/o.d), v=ease(u); o.e.style.strokeDashoffset=(o.L*(1-v)).toFixed(2);
      if(u<1){ cur=k; handTo(scr(o.e,o.L*v),true,false); }
      else if(!o.f){ o.f=1; o.e.style.transition="fill-opacity .45s ease"; o.e.style.fillOpacity=""; untmp(o); if(o.lb) lb.querySelectorAll("text").forEach(x=>{ x.style.transition="opacity .4s"; x.style.opacity=1; }); } }
    if(tt>=END){ finish(); return; } requestAnimationFrame(step); };
  E.forEach(o=>{ o.e.style.transition="none"; const cs=getComputedStyle(o.e); if(cs.stroke==="none"||parseFloat(cs.strokeWidth)===0||cs.strokeOpacity==="0"){ o.tmp=1; o.e.style.stroke="#3a3a3a"; o.e.style.strokeWidth="1.1"; o.e.style.strokeOpacity=".75"; } });
  requestAnimationFrame(step);
  ST.anim={fin:()=>fin(),p}; return {p,t:END}; }

/* ===== الخطوات (المقدمة، الأجزاء بالترتيب، الخاتمة) ===== */
function steps(d){ if(d._S) return d._S; const S=[{k:"i",say:d.i||("هسة نتعلم نرسم "+d.t+". ركّز وياي خطوة بخطوة.")}];
  d.parts.forEach((p,i)=>S.push({k:"p",i,say:p.say||("هذا "+p.n+".")}));
  S.push({k:"o",say:d.o||"وهيچ خلصت الرسمة كاملة ويا التأشير. هسة جرّب تأشرها بنفسك، أو ارسمها بإيدك."});
  S.forEach(s=>s.parts=chunks(s.say)); return d._S=S; }
function chunks(t){ const out=[]; let cur=""; String(t).split(/(?<=[.؟!:،])\s+/).forEach(p=>{ if((cur+" "+p).length>110&&cur){ out.push(cur); cur=p; } else cur=(cur?cur+" ":"")+p; }); if(cur) out.push(cur); return out; }

/* ===== الصفحة ===== */
function build(){ const st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  pg=document.createElement("div"); pg.id="dwPg"; pg.className="hide"; document.body.appendChild(pg);
  pg.addEventListener("click",onClick); pg.addEventListener("pointerdown",()=>{ try{ T_()&&T_().unlock(); }catch(e){} },true); }
let CUR=null;
const CHX=[{n:"الفصل الثالث",t:"التكاثر",c:"#E0730F"},{n:"الفصل الثاني",t:"الأنسجة",c:"#1F9E6E"},{n:"الفصل الأول",t:"الخلية",c:"#3B6FE0"}];
const NOCH=[{n:"الفصل الرابع",t:"النمو والتكوين الجنيني"},{n:"الفصل الخامس",t:"الوراثة"}];
function chMeta(c){ const n=(c||"").split("·")[0].trim(), t=((c||"").split("·")[1]||"").trim(); const m=CHX.find(x=>x.n===n)||{c:"#888"}; return {n,t,c:m.c,num:["الأول","الثاني","الثالث"].findIndex(w=>n.indexOf(w)>=0)+1}; }
function home(){ hush(); D=null; const P=PROG();
  if(!CUR){ const CHS=[...new Set(LIST.map(d=>d.ch))];
    let h=`<div class="dwHd"><button data-a="close" aria-label="رجوع">›</button><h2>رسومات الأحياء الوزارية<small style="color:var(--mut)">${LIST.length} رسمة · أستاذ بصمة يرسم ويشرح</small></h2></div><div class="sc">
<div class="dwIntro"><b>✏️ تعلّم ترسمها مثل الامتحان</b><p>اختار الفصل، والأستاذ يرسم كل رسمة جزء جزء ويشرح بالصوت، وبعدها اختبر نفسك بالتأشير وارسمها بإيدك.</p></div><div class="dwSec">اختار الفصل</div><div class="dwChs">`;
    CHS.forEach(c=>{ const m=chMeta(c), L=LIST.filter(d=>d.ch===c), done=L.filter(d=>{const r=P[d.id]||{}; return r.q!=null||r.dr!=null;}).length, pc=Math.round(done/L.length*100);
      const th=L.slice(0,3).map(d=>`<span>${svgOf(d,{noLabels:1})}</span>`).join("");
      h+=`<button class="dwChC" data-ch="${esc(c)}" style="--cc:${m.c}"><i class="nm">${m.num}</i><span class="tx"><small>${esc(m.n)}</small><b>${esc(m.t)}</b><em>${L.length} رسمة${done?` · أنجزت ${done}`:""}</em><span class="br"><span style="width:${pc}%"></span></span></span><span class="tb">${th}</span><svg class="cv" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>`; });
    NOCH.forEach((c,k)=>{ h+=`<div class="dwChC off"><i class="nm">${k+4}</i><span class="tx"><small>${c.n}</small><b>${c.t}</b><em>ماكو رسومات وزارية بهذا الفصل</em></span></div>`; });
    h+=`</div><div class="dwNote"><b>ℹ️ ملاحظة</b><p>الفصل الرابع والخامس ما بيهم رسومات وزارية مطلوبة، فالرسومات بس للفصول الأول والثاني والثالث.</p></div><div style='height:30px'></div></div>`;
    pg.innerHTML=h; return; }
  const m=chMeta(CUR), L=LIST.map((d,i)=>[d,i]).filter(x=>x[0].ch===CUR);
  let h=`<div class="dwHd"><button data-a="chs" aria-label="رجوع">›</button><h2>${esc(m.n)}: ${esc(m.t)}<small style="color:var(--mut)">${L.length} رسمة وزارية</small></h2></div><div class="sc"><div class="dwGrid" style="margin-top:12px">`;
  L.forEach(([d,i])=>{ const pr=P[d.id]||{}; h+=`<button class="dwIt" data-o="${i}"><span class="th">${svgOf(d,{noLabels:1})}</span><b>${esc(d.t)}</b><small>${pr.q!=null?`<i>✓ تأشير ${pr.q}%</i> · `:""}${pr.dr!=null?`<i>✓ رسم ${pr.dr}%</i>`:esc(d.y||"")}</small></button>`; });
  h+=`</div><div style='height:30px'></div></div>`;
  pg.innerHTML=h; }
function open(i){ hush(); D=LIST[i]; if(!D) return; MODE="learn"; ST={i:0,ci:0,playing:0,seq:0,spd:1};
  pg.innerHTML=`<div class="dwHd"><button data-a="home" aria-label="رجوع">›</button><h2>${esc(D.t)}<small>${esc(D.y||"")}</small></h2></div>
<div class="dwTabs"><button data-m="learn" class="on">✏️ الشرح والرسم</button><button data-m="quiz">📝 اختبر التأشير</button><button data-m="draw">🖍️ ارسمها</button></div>
<div class="dwBoard" id="dwB"></div><div class="dwP" id="dwP"></div>`;
  mode("learn"); }
function mode(m){ hush(); stopAnim(); MODE=m; document.querySelectorAll(".dwTabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
  const B=$("dwB"); B.innerHTML=svgOf(D)+`<div class="dwBt" id="dwBt"></div><div class="dwTip hide" id="dwTip"></div>`;
  const svg=B.querySelector("svg"); fitVB(svg);
  svg.addEventListener("click",ev=>{ const g=ev.target.closest(".pt"); if(MODE==="quiz"){ const q=ev.target.closest(".qm"); if(q) ask(+q.dataset.i); return; } if(g) tip(+g.dataset.i); else tip(-1); });
  if(m==="learn") learn(); else if(m==="quiz") quiz(); else draw(); }

/* ----- الشرح والرسم ----- */
function learn(){ const svg=$("dwB").querySelector("svg"); prep(svg); ST.i=0; ST.drawn=-1;
  $("dwBt").innerHTML=`<button data-a="lbl" class="${DW.lbl?"on":""}">🏷️ التأشير</button><button data-a="redraw">↺ ارسم من جديد</button>`;
  const svgT=window.STUDY&&window.STUDY._svg?window.STUDY._svg():"";
  $("dwP").innerHTML=`<div class="dwLes"><div class="tRow"><div class="tAv"><div class="tchW" id="dwFace">${svgT||'<div style="font-size:48px;text-align:center;padding-top:26px">👨‍🏫</div>'}</div></div>
<div class="cap" id="dwCap"><div class="who"><span>أستاذ بصمة</span><em id="dwPh"></em></div><div class="capT"><div id="dwCT"></div></div></div></div>
<div class="prg"><div class="tx"><b id="dwPN"></b><span id="dwPT"></span></div><div class="tr"><i id="dwPB"></i></div></div>
<div class="ctl"><button class="sm" data-a="spd" id="dwSp">${ST.spd}×</button><button data-a="prev">⏭</button><button class="pp" id="dwPP" data-a="pp">▶</button><button data-a="next">⏮</button><button data-a="redraw">↺</button></div></div>`;
  go(0); }
function go(i,keep){ const S=steps(D); i=clamp(i,0,S.length-1); const svg=$("dwB")&&$("dwB").querySelector("svg"); if(!svg) return; if(!keep) hush(); stopAnim(); ST.i=i; ST.ci=0; const s=S[i];
  const upto=s.k==="p"?s.i:s.k==="o"?D.parts.length-1:-1;
  /* نرجع أو نتقدم: الأجزاء قبل الحالي تبين فوراً، الحالي ينرسم بحركة */
  D.parts.forEach((p,j)=>{ const g=svg.querySelector(`.pt[data-i="${j}"]`); const lb=svg.querySelector(`.lb[data-i="${j}"]`);
    if(j<upto||(j===upto&&s.k==="o")){ if(j>ST.drawn||!g._shown){ showPart(g,true); g._shown=1; } if(lb){ showLabel(svg,j,true); lb.classList.remove("now"); } }
    else if(j>upto){ if(g._shown){ hidePart(g); g._shown=0; } if(lb){ lb.style.opacity=0; lb._on=0; } } });
  if(s.k==="p"){ const g=svg.querySelector(`.pt[data-i="${s.i}"]`); hidePart(g); g._shown=1; const lb=svg.querySelector(`.lb[data-i="${s.i}"]`); if(lb){ svg.querySelectorAll(".lb.now").forEach(x=>x.classList.remove("now")); lb.classList.add("now"); } animPart(g,DW.lbl?lb:null,ST.spd); if(lb&&!DW.lbl){ lb._on=1; lb.style.opacity=0; } }
  else svg.querySelectorAll(".lb.now").forEach(x=>x.classList.remove("now"));
  ST.drawn=upto;
  $("dwPh").textContent=s.k==="i"?"المقدمة":s.k==="o"?"الرسمة النهائية":(D.parts[s.i].n);
  $("dwPN").textContent=s.k==="p"?"الجزء "+(s.i+1)+" من "+D.parts.length:s.k==="i"?"المقدمة":"الرسمة كاملة ✓"; $("dwPT").textContent=(i+1)+" / "+S.length; $("dwPB").style.width=((i+1)/S.length*100).toFixed(1)+"%";
  cap(0); ppUI(); }
function cap(k){ const s=steps(D)[ST.i], e=$("dwCT"); if(e&&s) e.textContent=s.parts[k]||""; }
function ppUI(){ const b=$("dwPP"); if(b) b.textContent=ST&&ST.playing?"⏸":"▶"; const c=$("dwCap"); if(c) c.classList.toggle("live",!!(ST&&ST.playing)); }
function hush(){ if(!ST) return; ST.seq++; ST.playing=0; try{ const t=T_(); t&&t.stop(); }catch(e){} const f=$("dwFace"); f&&f.classList.remove("talk"); ppUI(); }
async function ready(){ const tts=T_(); if(!tts) return null; try{ tts.init(); }catch(e){}
  try{ await Promise.race([tts.info(),new Promise(r=>setTimeout(r,4000))]); if(!tts.iq){ tts._info=null; await Promise.race([tts.info(),new Promise(r=>setTimeout(r,4000))]); } }catch(e){} return tts; }
async function play(){ const my=++ST.seq; ST.playing=1; ppUI(); const tts=await ready(); if(my!==ST.seq) return; const face=$("dwFace"); if(tts) tts.face=face;
  for(;;){ const S=steps(D), s=S[ST.i];
    for(let c=ST.ci;c<s.parts.length;c++){ ST.ci=c; cap(c); if(!tts){ await new Promise(r=>setTimeout(r,2500)); } else { face&&face.classList.add("talk"); const r=await tts.say(s.parts[c]); face&&face.classList.remove("talk"); if(my!==ST.seq) return; if(!r){ ST.playing=0; ppUI(); return; } } if(my!==ST.seq||MODE!=="learn") return; }
    ST.ci=0; if(ST.anim){ await ST.anim.p; if(my!==ST.seq) return; } if(ST.i>=S.length-1){ ST.playing=0; ppUI(); return; }
    await new Promise(r=>setTimeout(r,650)); if(my!==ST.seq) return; go(ST.i+1,true); }
}
function tip(i){ const t=$("dwTip"), svg=$("dwB").querySelector("svg"); svg.querySelectorAll(".pt.hl").forEach(x=>x.classList.remove("hl")); if(i<0||!D.parts[i]){ t.classList.add("hide"); return; }
  const p=D.parts[i]; const g=svg.querySelector(`.pt[data-i="${i}"]`); if(g&&getComputedStyle(g).opacity==="0") return; g.classList.add("hl"); vib(8);
  t.innerHTML=`<b>${esc(p.n)}</b>${p.f?"<br>"+esc(p.f):""}`; t.classList.remove("hide"); clearTimeout(tip.t); tip.t=setTimeout(()=>{ t.classList.add("hide"); g.classList.remove("hl"); },5000); }

/* ----- اختبار التأشير ----- */
function quiz(){ const svg=$("dwB").querySelector("svg"); svg.querySelectorAll(".lb").forEach(g=>g.style.display="none");
  const Q=D.parts.map((p,i)=>i).filter(i=>D.parts[i].l); ST.q={ans:{},list:Q};
  if(!Q.length){ $("dwBt").innerHTML=`<div class="dwNo" style="padding:10px;text-align:center;color:var(--mut);font-weight:700;font-size:13px">هاي الرسمة بدون تأشيرات بالملزمة — جرّب وضع «ارسم» أو «تعلّم» عليها.</div>`; return; }
  const mk=Q.map((i,k)=>{ const L=D.parts[i].l; return `<g class="qm" data-i="${i}"><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" stroke="#1d2230" stroke-width="1"/><circle cx="${L[2]}" cy="${L[3]}" r="8.5"/><text x="${L[2]}" y="${L[3]+3.8}" text-anchor="middle">${k+1}</text></g>`; }).join("");
  svg.insertAdjacentHTML("beforeend",`<g id="dwQM">${mk}</g>`);
  $("dwBt").innerHTML=`<button data-a="qre">↺ من جديد</button>`;
  qPanel(); }
function qPanel(){ const q=ST.q, n=q.list.length, done=Object.keys(q.ans).length, ok=Object.values(q.ans).filter(Boolean).length;
  $("dwP").innerHTML=`<div class="dwCard"><h4>📝 أشّر الأجزاء</h4><p>${done<n?`دوس على أي رقم بالرسمة واختار اسم الجزء. (${done} من ${n})`:`خلصت! نتيجتك:`}</p>${done>=n?`<div class="dwScore">${Math.round(ok/n*100)}%</div><div class="dwMiss">${q.list.map(i=>`<span class="${q.ans[i]?"ok":""}">${esc(short(D.parts[i].n))}</span>`).join("")}</div><div class="dwBtns"><button class="pr" data-a="qre">↺ أعد الاختبار</button><button data-m2="draw">🖍️ هسة ارسمها</button></div>`:`<div class="dwBtns"><button data-a="qnext" class="pr">التالي ←</button></div>`}</div>`;
  if(done>=n) setProg(D.id,"q",Math.round(ok/n*100)); }
function ask(i){ const q=ST.q; if(q.ans[i]!=null) return; const p=D.parts[i]; let pool=D.parts.filter((x,j)=>j!==i&&x.l).map(x=>short(x.n)); pool=[...new Set(pool)].filter(x=>x!==short(p.n));
  for(let k=pool.length-1;k>0;k--){ const j=Math.random()*(k+1)|0; [pool[k],pool[j]]=[pool[j],pool[k]]; }
  const ops=[short(p.n)].concat(pool.slice(0,3)); for(let k=ops.length-1;k>0;k--){ const j=Math.random()*(k+1)|0; [ops[k],ops[j]]=[ops[j],ops[k]]; }
  document.querySelectorAll("#dwB .qm").forEach(m=>m.classList.toggle("cur",+m.dataset.i===i));
  const sh=document.createElement("div"); sh.className="dwSheet"; sh.innerHTML=`<div><h4>شنو هذا الجزء؟ (رقم ${q.list.indexOf(i)+1})</h4>${ops.map(o=>`<button class="op" data-ans="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  sh.addEventListener("click",ev=>{ const b=ev.target.closest("[data-ans]"); if(ev.target===sh){ sh.remove(); return; } if(!b) return; const ok=b.dataset.ans===short(p.n); q.ans[i]=ok; vib(ok?15:[20,30,20]); sh.remove();
    const m=document.querySelector(`#dwB .qm[data-i="${i}"]`); m.classList.remove("cur"); m.classList.add(ok?"ok":"no");
    const L=p.l, svg=$("dwB").querySelector("svg"); svg.insertAdjacentHTML("beforeend",`<text x="${L[2]+(L[2]<L[0]?-12:12)}" y="${L[3]+4}" text-anchor="${L[2]<L[0]?"start":"end"}" direction="rtl" style="font:800 11px 'IBM Plex Sans Arabic',sans-serif;fill:${ok?"#1E8E5A":"#C0392B"};paint-order:stroke;stroke:#FFFDF6;stroke-width:3px">${esc(short(p.n))}</text>`);
    const t=$("dwTip"); t.innerHTML=ok?`<b>✅ صح!</b> ${esc(p.f||"")}`:`<b>❌ مو صح</b>، هذا <b>${esc(p.n)}</b>. ${esc(p.f||"")}`; t.classList.remove("hide"); clearTimeout(tip.t); tip.t=setTimeout(()=>t.classList.add("hide"),3500);
    qPanel(); });
  pg.appendChild(sh); }

/* ----- ارسمها بنفسك ----- */
function draw(){ const B=$("dwB"), svg=B.querySelector("svg"); svg.querySelectorAll(".lb").forEach(g=>g.style.display="none"); svg.style.opacity=DW.guide===0?0:0.16;
  const cv=document.createElement("canvas"); B.appendChild(cv); const R=svg.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1); cv.width=R.width*dpr; cv.height=R.height*dpr;
  const ctx=cv.getContext("2d"); ctx.scale(dpr,dpr); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle="#1d2230"; ctx.lineWidth=2.4;
  const strokes=[]; let cur=null; ST.dr={cv,ctx,strokes,svg};
  const toSvg=(x,y)=>{ const p=svg.createSVGPoint(); p.x=x; p.y=y; const m=svg.getScreenCTM().inverse(); const q=p.matrixTransform(m); return [q.x,q.y]; };
  cv.addEventListener("pointerdown",e=>{ cv.setPointerCapture(e.pointerId); const r=cv.getBoundingClientRect(); cur=[[e.clientX-r.left,e.clientY-r.top,...toSvg(e.clientX,e.clientY)]]; strokes.push(cur); });
  cv.addEventListener("pointermove",e=>{ if(!cur) return; const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top, l=cur[cur.length-1]; if(Math.hypot(x-l[0],y-l[1])<1.5) return; cur.push([x,y,...toSvg(e.clientX,e.clientY)]); ctx.beginPath(); ctx.moveTo(l[0],l[1]); ctx.lineTo(x,y); ctx.stroke(); });
  const up=()=>{ cur=null; }; cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up);
  $("dwBt").innerHTML=`<button data-a="guide" class="${DW.guide===0?"":"on"}">👁️ الدليل</button><button data-a="undo">↶ تراجع</button><button data-a="clr">🗑️ امسح</button>`;
  $("dwP").innerHTML=`<div class="dwCard"><h4>🖍️ ارسمها بإصبعك</h4><p>ارسم الرسمة مثل ما تنرسم بالامتحان. تگدر تخلي الدليل الخفيف يساعدك أو تطفيه وترسم من ذاكرتك. لما تخلص دوس «قيّم رسمتي».</p><div class="dwBtns"><button class="pr" data-a="grade">✅ قيّم رسمتي</button></div></div>`; }
/* التقييم: نقارن نقاط حدود الرسمة المنهجية بخطوط الطالب (بعد ضبط الموقع والحجم إذا الدليل مطفي) */
function grade(){ const R=ST.dr; if(!R||!R.strokes.length){ const t=$("dwTip"); t.innerHTML="<b>ارسم أول شي!</b> بعدين دوس قيّم."; t.classList.remove("hide"); return; }
  const svg=R.svg, ref=[]; D.parts.forEach((p,i)=>{ const g=svg.querySelector(`.pt[data-i="${i}"]`); geo(g).forEach(e=>{ let L=0; try{ L=e.getTotalLength(); }catch(x){} const M=e.getCTM&&svg.getCTM()?svg.getCTM().inverse().multiply(e.getCTM()):null; for(let s=0;s<=L;s+=5){ const q=e.getPointAtLength(s); const pt=M?(()=>{ const o=svg.createSVGPoint(); o.x=q.x; o.y=q.y; return o.matrixTransform(M); })():q; ref.push([pt.x,pt.y,i]); } }); });
  let U=[]; R.strokes.forEach(s=>s.forEach(q=>U.push([q[2],q[3]])));
  if(DW.guide===0&&U.length>4){ const bb=a=>{ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; a.forEach(q=>{ x0=Math.min(x0,q[0]); y0=Math.min(y0,q[1]); x1=Math.max(x1,q[0]); y1=Math.max(y1,q[1]); }); return [x0,y0,x1,y1]; };
    const A=bb(U), Bb=bb(ref), sx=(Bb[2]-Bb[0])/Math.max(1,A[2]-A[0]), sy=(Bb[3]-Bb[1])/Math.max(1,A[3]-A[1]); U=U.map(q=>[Bb[0]+(q[0]-A[0])*sx,Bb[1]+(q[1]-A[1])*sy]); }
  const vb=D.vb, tol=Math.max(vb[0],vb[1])*0.035, cell=tol, grid=new Map(); const key=(x,y)=>Math.floor(x/cell)+","+Math.floor(y/cell);
  U.forEach(q=>{ const k=key(q[0],q[1]); (grid.get(k)||grid.set(k,[]).get(k)).push(q); });
  const near=(x,y)=>{ const cx=Math.floor(x/cell), cy=Math.floor(y/cell); for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++){ const L=grid.get((cx+a)+","+(cy+b)); if(L) for(const q of L) if(Math.hypot(q[0]-x,q[1]-y)<=tol) return true; } return false; };
  const per=D.parts.map(()=>[0,0]); let hit=0; ref.forEach(r=>{ const h=near(r[0],r[1]); per[r[2]][1]++; if(h){ per[r[2]][0]++; hit++; } });
  const cov=hit/Math.max(1,ref.length); const rg=new Map(); ref.forEach(r=>{ const k=key(r[0],r[1]); (rg.get(k)||rg.set(k,[]).get(k)).push(r); });
  let acc=0; U.forEach(q=>{ const cx=Math.floor(q[0]/cell), cy=Math.floor(q[1]/cell); let ok=false; for(let a=-1;a<=1&&!ok;a++) for(let b=-1;b<=1&&!ok;b++){ const L=rg.get((cx+a)+","+(cy+b)); if(L) for(const r of L) if(Math.hypot(r[0]-q[0],r[1]-q[1])<=tol*1.4){ ok=true; break; } } if(ok) acc++; }); acc/=Math.max(1,U.length);
  const score=Math.round(100*clamp(0.7*cov+0.3*acc,0,1)); setProg(D.id,"dr",score);
  svg.style.opacity=1; svg.querySelectorAll(".pt").forEach(g=>{ g.style.opacity=0.45; });
  const parts=D.parts.map((p,i)=>({n:short(p.n),r:per[i][1]?per[i][0]/per[i][1]:1}));
  $("dwP").innerHTML=`<div class="dwCard"><h4>نتيجة رسمتك</h4><div class="dwScore">${score}%</div><p>${score>=80?"🎉 رسمة ممتازة، قريبة كلش من الرسمة المنهجية!":score>=55?"👍 زينة، بس ركّز على الأجزاء الحمرة.":"📘 تحتاج تمرين. شوف الرسمة الخفيفة خلف رسمتك وعيدها."}</p>
<div class="dwMiss">${parts.map(x=>`<span class="${x.r>=0.5?"ok":""}">${x.r>=0.5?"✓":"✗"} ${esc(x.n)}</span>`).join("")}</div>
<p style="margin-top:8px;font-size:12px">ولا تنسى بالامتحان تأشر الأسماء على الرسمة.</p><div class="dwBtns"><button class="pr" data-a="clr">↺ ارسم مرة ثانية</button><button data-m2="learn">✏️ شوف الشرح</button></div></div>`;
  vib([30,40,60]); }

function onClick(ev){ const t=ev.target;
  const cb=t.closest("[data-ch]"); if(cb&&!D){ CUR=cb.dataset.ch; home(); return; }
  const o=t.closest("[data-o]"); if(o){ open(+o.dataset.o); return; }
  const m=t.closest("[data-m]"); if(m&&D){ mode(m.dataset.m); return; }
  const m2=t.closest("[data-m2]"); if(m2&&D){ mode(m2.dataset.m2); return; }
  const b=t.closest("[data-a]"); if(!b) return; const a=b.dataset.a;
  if(a==="close") close(); else if(a==="chs"){ CUR=null; home(); } else if(a==="home"){ home(); }
  else if(!D) return;
  else if(a==="pp"){ try{ T_()&&T_().unlock(); }catch(e){} if(ST.playing) hush(); else { if(ST.i>=steps(D).length-1) go(0); play(); } }
  else if(a==="next"){ const w=ST.playing; if(ST.i<steps(D).length-1){ go(ST.i+1); if(w) play(); } else mode("quiz"); }
  else if(a==="prev"){ const w=ST.playing; go(ST.i-1); if(w) play(); }
  else if(a==="redraw"){ const svg=$("dwB").querySelector("svg"); prep(svg); svg.querySelectorAll(".pt").forEach(g=>g._shown=0); ST.drawn=-1; go(0); }
  else if(a==="spd"){ const R=[1,1.5,2,0.75]; ST.spd=R[(R.indexOf(ST.spd)+1)%R.length]; b.textContent=ST.spd+"×"; const t2=T_(); if(t2) t2.rate=Math.min(1.5,ST.spd); }
  else if(a==="lbl"){ DW.lbl=!DW.lbl; ls("basma_dw_lbl",DW.lbl?"1":"0"); b.classList.toggle("on",DW.lbl); $("dwB").querySelectorAll(".lb").forEach(g=>{ if(g._on) g.style.opacity=DW.lbl?1:0; }); }
  else if(a==="qre"){ mode("quiz"); }
  else if(a==="qnext"){ const q=ST.q, nx=q.list.find(i=>q.ans[i]==null); if(nx!=null) ask(nx); }
  else if(a==="guide"){ DW.guide=DW.guide===0?1:0; b.classList.toggle("on",DW.guide!==0); ST.dr.svg.style.opacity=DW.guide===0?0:0.16; }
  else if(a==="undo"){ const R=ST.dr; R.strokes.pop(); redraw(R); }
  else if(a==="clr"){ if(MODE==="draw"&&ST.dr&&ST.dr.svg.style.opacity==="1"){ mode("draw"); return; } const R=ST.dr; R.strokes.length=0; redraw(R); }
  else if(a==="grade"){ grade(); }
}
function redraw(R){ const c=R.ctx, cv=R.cv; c.save(); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,cv.width,cv.height); c.restore(); R.strokes.forEach(s=>{ c.beginPath(); s.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke(); }); }
let TOK=0;
function close(fromPop){ hush(); if(!pg) return; pg.classList.add("hide"); pg.innerHTML=""; D=null; if(!fromPop&&history.state&&history.state.dw===TOK){ try{history.back()}catch(e){} } }
window.addEventListener("popstate",()=>{ if(!pg||pg.classList.contains("hide")) return; if(history.state&&history.state.dw===TOK) return; if(D){ home(); TOK=Date.now(); try{history.pushState({dw:TOK},"")}catch(e){} return; } close(true); });
DW.lbl=ls("basma_dw_lbl")!=="0";
DW.open=id=>{ if(!pg) build(); pg.classList.remove("hide"); TOK=Date.now(); try{history.pushState({dw:TOK},"")}catch(e){}
  const i=id?LIST.findIndex(d=>d.id===id):-1; home(); if(i>=0) open(i); };
DW._st=()=>({D,ST,MODE});
})();
