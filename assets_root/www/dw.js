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
#dwPg{position:fixed;inset:0;z-index:74;background:var(--bg);color:var(--tx);display:flex;flex-direction:column;animation:fin .22s ease both;-webkit-user-select:none;user-select:none;--paper:#FFFCF3;--ink:#1d2230}
#dwPg.hide{display:none}
#dwPg .sc{flex:1;overflow-y:auto;overscroll-behavior:contain;padding-bottom:calc(24px + env(safe-area-inset-bottom))}
#dwPg svg.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#dwPg svg.ic.f{fill:currentColor;stroke:none}
/* الشريط العلوي */
.dwTop{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 8px;flex:none}
.dwBk,.dwIc{width:42px;height:42px;flex:none;border-radius:14px;border:1px solid var(--hair);background:var(--card);color:var(--tx);display:grid;place-items:center;box-shadow:var(--sh1)}
.dwBk:active,.dwIc:active{transform:scale(.94)}
.dwTopT{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.dwTopT b{font:700 16.5px/1.35 var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dwTopT small{font:600 11.5px var(--fb);color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dwTopT small.yr{color:#E5484D}
.dwSort{height:36px;padding:0 11px;border-radius:12px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:700 12px var(--fd);display:flex;align-items:center;gap:5px;flex:none}
.dwSort svg.ic{width:16px;height:16px}
/* الواجهة الرئيسية */
.dwHero{position:relative;overflow:hidden;margin:4px 16px 0;padding:20px 18px 18px;border-radius:26px;background:radial-gradient(120% 90% at 100% 0%,rgba(245,165,36,.28),transparent 60%),radial-gradient(90% 80% at 0% 100%,rgba(46,184,114,.22),transparent 60%),var(--card);border:1px solid var(--hair);box-shadow:var(--sh2,var(--sh1))}
.dwHero .wm{position:absolute;left:-40px;top:-46px;width:150px;height:150px;opacity:.06;color:var(--tx)}
.dwHero .hx{position:relative;display:flex;gap:14px;align-items:center}
.dwHero .tt{flex:1;min-width:0}
.dwHero .tt small{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;background:rgba(245,165,36,.16);color:var(--ac);font:700 11px var(--fd)}
.dwHero h1{margin:10px 0 6px;font:800 24px/1.35 var(--fd);letter-spacing:-.2px}
.dwHero p{margin:0;font:500 13px/1.75 var(--fb);color:var(--mut)}
.dwRing{position:relative;width:86px;height:86px;flex:none}
.dwRing svg{width:100%;height:100%;transform:rotate(-90deg)}
.dwRing .v{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:800 19px/1.1 var(--fd)}
.dwRing .v small{display:block;font:600 10px var(--fb);color:var(--mut)}
.dwStats{position:relative;display:flex;gap:8px;margin-top:16px}
.dwStats span{flex:1;padding:9px 6px;border-radius:15px;background:rgba(127,127,127,.09);border:1px solid var(--hair);text-align:center;font:600 11px var(--fb);color:var(--mut)}
.dwStats b{display:block;font:800 18px/1.2 var(--fd);color:var(--tx)}
.dwRes{display:flex;align-items:center;gap:12px;width:calc(100% - 32px);margin:12px 16px 0;padding:10px 12px 10px 14px;border-radius:20px;border:1px solid rgba(245,165,36,.35);background:linear-gradient(90deg,rgba(245,165,36,.0),rgba(245,165,36,.12)),var(--card);color:var(--tx);text-align:right;box-shadow:var(--sh1)}
.dwRes .th{width:58px;height:46px;border-radius:12px;background:var(--paper);overflow:hidden;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.dwRes .th svg{width:100%;height:100%}
.dwRes .tx{flex:1;min-width:0}
.dwRes .tx small{display:block;font:700 11px var(--fd);color:var(--ac)}
.dwRes .tx b{display:block;font:700 14px var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dwRes .go{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--ac);color:var(--onac);flex:none}
.dwSec{display:flex;align-items:center;justify-content:space-between;margin:22px 20px 10px;font:800 15px var(--fd)}
.dwSec small{font:600 11.5px var(--fb);color:var(--mut)}
.dwChs{display:flex;flex-direction:column;gap:12px;margin:0 16px}
.dwChC{position:relative;display:flex;align-items:stretch;gap:0;width:100%;min-height:118px;text-align:right;border:1px solid var(--hair);border-radius:24px;background:var(--card);color:var(--tx);box-shadow:var(--sh1);padding:0;overflow:hidden;transition:transform .15s}
.dwChC:active{transform:scale(.985)}
.dwChC .bd{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:3px;padding:14px 16px}
.dwChC .tg{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;font:700 11px var(--fd);color:var(--cc)}
.dwChC .tg .dt{display:block;width:8px;height:8px;flex:none;border-radius:50%;background:var(--cc);box-shadow:0 0 0 4px color-mix(in srgb,var(--cc) 22%,transparent)}
.dwChC .bd b{font:800 19px/1.3 var(--fd)}
.dwChC .mt{font:600 12px var(--fb);color:var(--mut)}
.dwChC .br{height:5px;border-radius:5px;background:var(--hair);margin-top:8px;overflow:hidden;max-width:150px}
.dwChC .br i{display:block;height:100%;background:var(--cc);border-radius:5px}
.dwChC .cv{position:relative;width:132px;flex:none;background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 30%,transparent),color-mix(in srgb,var(--cc) 8%,transparent))}
.dwChC .cv .p{position:absolute;width:74px;height:58px;border-radius:12px;background:var(--paper);box-shadow:0 6px 16px -6px rgba(0,0,0,.35);overflow:hidden;top:50%;left:50%}
.dwChC .cv .p svg{width:100%;height:100%}
.dwChC .cv .p:nth-child(1){transform:translate(-88%,-62%) rotate(-9deg)}
.dwChC .cv .p:nth-child(2){transform:translate(-12%,-38%) rotate(8deg)}
.dwChC .cv .p:nth-child(3){transform:translate(-50%,-50%) rotate(-1deg);z-index:2}
.dwChC .ar{position:absolute;left:10px;bottom:10px;width:30px;height:30px;border-radius:50%;background:var(--card);color:var(--tx);display:grid;place-items:center;box-shadow:var(--sh1);z-index:3}
.dwChC .ar svg.ic{width:16px;height:16px}
.dwOff{display:flex;gap:10px;margin:12px 16px 0}
.dwOff div{flex:1;padding:12px;border-radius:18px;border:1.5px dashed var(--hair);color:var(--mut)}
.dwOff small{display:block;font:700 11px var(--fd)}
.dwOff b{display:block;margin:2px 0 4px;font:700 13.5px var(--fd);color:var(--tx);opacity:.6}
.dwOff em{display:flex;align-items:center;gap:5px;font:600 11px var(--fb);font-style:normal}
.dwOff em svg.ic{width:14px;height:14px}
.dwNote{display:flex;gap:10px;margin:14px 16px 0;padding:12px 14px;border-radius:18px;background:rgba(94,167,255,.08);border:1px solid rgba(94,167,255,.25)}
.dwNote svg.ic{color:#5EA7FF;margin-top:2px}
.dwNote p{margin:0;font:500 12.5px/1.75 var(--fb);color:var(--mut)}.dwNote b{color:var(--tx);font-family:var(--fd)}
/* صفحة الفصل */
.dwBan{margin:4px 16px 4px;padding:14px 16px;border-radius:22px;background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 26%,transparent),transparent 70%),var(--card);border:1px solid var(--hair);display:flex;align-items:center;gap:14px}
.dwBan .tx{flex:1}.dwBan .tx b{display:block;font:800 15px var(--fd)}.dwBan .tx small{font:600 12px var(--fb);color:var(--mut)}
.dwBan .br{height:6px;border-radius:6px;background:var(--hair);margin-top:8px;overflow:hidden}.dwBan .br i{display:block;height:100%;background:var(--cc)}
.dwBan .rg{width:52px;height:52px;flex:none}
.dwGrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 16px 0}
.dwIt{position:relative;display:flex;flex-direction:column;gap:8px;padding:8px 8px 10px;border:1px solid var(--hair);border-radius:22px;background:var(--card);color:var(--tx);box-shadow:var(--sh1);text-align:right;font-family:var(--fb);transition:transform .15s}
.dwIt:active{transform:scale(.97)}
.dwIt .th{position:relative;aspect-ratio:4/3;border-radius:15px;background:var(--paper);display:grid;place-items:center;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}
.dwIt .th svg{width:100%;height:100%}
.dwIt .no{position:absolute;top:6px;right:6px;min-width:22px;height:22px;padding:0 6px;border-radius:8px;background:rgba(29,34,48,.78);color:#fff;font:800 11px/22px var(--fd);text-align:center}
.dwIt .st{position:absolute;top:6px;left:6px;height:22px;padding:0 7px;border-radius:8px;background:#2EB872;color:#fff;font:800 11px/22px var(--fd)}
.dwIt b{font:700 13px/1.5 var(--fd);padding:0 4px;min-height:39px}
.dwIt .ch{align-self:flex-start;margin:0 4px;padding:3px 8px;border-radius:99px;font:700 10.5px var(--fd);background:rgba(229,72,77,.12);color:#E5484D}
.dwIt .ch.lo{background:rgba(127,127,127,.12);color:var(--mut)}
/* صفحة الرسمة */
.dwTabs{position:relative;display:flex;gap:4px;margin:0 12px;padding:4px;border-radius:17px;background:var(--card);border:1px solid var(--hair);flex:none}
.dwTabs button{flex:1;height:40px;border:0;border-radius:13px;background:none;color:var(--mut);font:700 12.5px var(--fd);display:flex;align-items:center;justify-content:center;gap:6px;transition:background .2s,color .2s}
.dwTabs button svg.ic{width:17px;height:17px}
.dwTabs button.on{background:var(--ac);color:var(--onac);box-shadow:0 6px 16px -8px rgba(245,165,36,.9)}
.dwBoard{position:relative;flex:1 1 0;min-height:240px;margin:10px 12px 0;border-radius:24px;background:var(--paper);box-shadow:var(--sh1),inset 0 0 0 1px rgba(0,0,0,.05);overflow:hidden}
.dwBoard:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(40,80,160,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(40,80,160,.055) 1px,transparent 1px);background-size:20px 20px;pointer-events:none}
.dwBoard:after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 80% at 50% 0%,rgba(255,255,255,.5),transparent 60%);mix-blend-mode:soft-light}
.dwBoard svg.dwS{display:block;position:absolute;inset:0;width:100%;height:100%}
#dwPg.fs .dwTop,#dwPg.fs .dwTabs{display:none}
#dwPg.fs .dwBoard{margin:calc(8px + env(safe-area-inset-top)) 8px 0;border-radius:20px}
#dwPg.fs .dwLes .tAv{display:none}
.dwFsX{display:none}
#dwPg.fs .dwFsX{display:grid}
.dwHand{position:absolute;left:0;top:0;width:346px;height:346px;margin:-5.8px 0 0 -5.8px;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3;will-change:transform}
.dwHand.img{width:190px;height:auto;margin:-17.5px 0 0 -1px;filter:drop-shadow(10px 16px 12px rgba(0,0,0,.2))}
.dwHand img{width:100%;height:auto;display:block}
.dwHand.on{opacity:1}.dwHand.mv{transition:opacity .3s,transform .2s ease}
.dwHand>*{transition:transform .15s ease}.dwHand.up>*{transform:translate(5px,-6px) scale(1.02)}
.dwBoard canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.dwBt{position:absolute;top:10px;left:10px;display:flex;gap:4px;z-index:4;padding:4px;border-radius:15px;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 6px 18px -8px rgba(0,0,0,.3),inset 0 0 0 1px rgba(0,0,0,.06)}
.dwBt:empty{display:none}
.dwBt button{height:34px;min-width:34px;padding:0 9px;border-radius:11px;border:0;background:transparent;color:#2a2f3a;font:700 12px var(--fd);display:flex;align-items:center;gap:5px}
.dwBt button svg.ic{width:17px;height:17px}
.dwBt button.on{background:#F5A524;color:#231500}
.dwBt .dwNo{color:#5b6275}
.dwTip{position:absolute;left:10px;right:10px;bottom:10px;padding:10px 13px;border-radius:16px;background:rgba(18,22,34,.9);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;font-size:13px;line-height:1.65;z-index:4;animation:fin .2s}
.dwTip b{color:#FFD36B;font-family:var(--fd)}
.dwTip.hide{display:none}
.dwSnap{position:absolute;z-index:5;display:flex;gap:5px;padding:5px;border-radius:16px;background:rgba(18,22,34,.92);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 10px 24px -10px rgba(0,0,0,.5);transform:translate(-50%,-100%);animation:fin .18s;white-space:nowrap}
.dwSnap button{height:36px;padding:0 11px;border:0;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font:700 12.5px var(--fd);display:flex;align-items:center;gap:6px}
.dwSnap button:first-child{background:#F5A524;color:#231500}
.dwSnap button svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2}
.dwSnap button.x{padding:0 9px;background:transparent;color:#aab}
.dwS .pt{cursor:pointer;transition:filter .25s}
.dwS .pt.hl{filter:drop-shadow(0 0 3px #F5A524) drop-shadow(0 0 7px rgba(245,165,36,.7))}
.dwS .pt.dim{opacity:.35}
.dwS .lb{transition:opacity .45s}
.dwS .lb text{font:700 12.5px 'IBM Plex Sans Arabic',sans-serif;fill:#1d2230;paint-order:stroke;stroke:#FFFCF3;stroke-width:3px}
.dwS .lb line,.dwS .lb polyline{stroke:#1d2230;stroke-width:1;fill:none}
.dwS .lb circle{fill:#1d2230}
.dwS .lb.now text{fill:#B26A00}
.dwS .ttl{font:800 12px 'IBM Plex Sans Arabic',sans-serif;fill:#C0392B}
.dwS .qm circle{fill:#F5A524;stroke:#fff;stroke-width:2}
.dwS .qm text{font:800 11px sans-serif;fill:#231500}
.dwS .qm.ok circle{fill:#2EB872}.dwS .qm.no circle{fill:#E5484D}.dwS .qm.cur circle{stroke:#231500;stroke-width:2.5}
.dwP{flex:none;margin:10px 12px calc(10px + env(safe-area-inset-bottom))}
.dwLes{border-radius:24px;padding:12px 12px 8px;background:var(--card);border:1px solid var(--hair);box-shadow:var(--sh1)}
.dwLes .tRow{display:flex;align-items:flex-end;gap:10px}
.dwLes .tAv{position:relative;width:70px;height:84px;flex:none}
.dwLes .tAv:before{content:"";position:absolute;left:50%;bottom:0;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:radial-gradient(circle,rgba(245,165,36,.35),rgba(156,140,255,.15) 55%,transparent 70%)}
.dwLes .tAv .tchW{position:absolute;inset:0}.dwLes .tAv svg{width:100%;height:100%}
.dwLes .cap{flex:1;min-width:0;border-radius:18px;padding:8px 12px 9px;background:rgba(127,127,127,.08);border:1px solid var(--hair);transition:border-color .3s,box-shadow .3s}
.dwLes .cap.live{border-color:rgba(245,165,36,.5);box-shadow:0 10px 30px -14px rgba(245,165,36,.55)}
.dwLes .who{display:flex;align-items:center;gap:7px;font:800 12px var(--fd);color:var(--ac);margin-bottom:2px}
.dwLes .who:before{content:"";width:7px;height:7px;border-radius:50%;background:#2EB872;box-shadow:0 0 0 3px rgba(46,184,114,.2)}
.dwLes .who em{font-style:normal;font-weight:700;color:var(--mut);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dwLes .capT{min-height:62px;display:flex;align-items:center}
.dwLes .capT div{font:700 14px/1.75 var(--fb);color:var(--tx);animation:fin .3s}
.dwLes .prg{display:flex;align-items:center;gap:10px;margin:10px 4px 0}
.dwLes .prg .tr{flex:1;position:relative;height:6px;border-radius:9px;background:var(--hair);overflow:hidden}
.dwLes .prg .tr i{position:absolute;top:0;bottom:0;right:0;border-radius:9px;background:linear-gradient(90deg,#F5A524,#FFD36B);transition:width .4s}
.dwLes .prg .tx{display:flex;gap:8px;font:700 11.5px var(--fb);color:var(--mut);white-space:nowrap}
.dwLes .prg .tx b{color:var(--tx);font-family:var(--fd)}
.dwLes .ctl{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 4px 2px}
.dwLes .ctl button{width:46px;height:46px;border-radius:16px;border:1px solid var(--hair);background:rgba(127,127,127,.07);color:var(--tx);display:grid;place-items:center}
.dwLes .ctl button:active{transform:scale(.93)}
.dwLes .ctl .pp{width:64px;height:64px;border-radius:50%;border:0;background:linear-gradient(135deg,#FFE29A,#F5A524);color:#231500;box-shadow:0 12px 28px -8px rgba(245,165,36,.75),inset 0 2px 0 rgba(255,255,255,.55)}
.dwLes .ctl .pp svg.ic{width:26px;height:26px}
.dwLes .ctl .sm{font:800 13px var(--fd)}
.dwCard{padding:14px 16px;border-radius:24px;background:var(--card);border:1px solid var(--hair);box-shadow:var(--sh1)}
.dwCard h4{display:flex;align-items:center;gap:8px;margin:0 0 6px;font:800 15px var(--fd)}
.dwCard h4 svg.ic{color:var(--ac)}
.dwCard p{margin:0;font-size:13.5px;line-height:1.75;color:var(--mut)}
.dwQp{height:8px;border-radius:8px;background:var(--hair);overflow:hidden;margin:10px 0 2px}.dwQp i{display:block;height:100%;background:linear-gradient(90deg,#2EB872,#7BE3A8);transition:width .3s}
.dwRes2{display:flex;align-items:center;gap:14px;margin:6px 0 2px}
.dwRes2 .dwRing{width:78px;height:78px}
.dwBtns{display:flex;gap:8px;margin-top:12px}
.dwBtns button{flex:1;height:46px;border:1px solid var(--hair);border-radius:15px;background:rgba(127,127,127,.08);color:var(--tx);font:700 13.5px var(--fd);display:flex;align-items:center;justify-content:center;gap:6px}
.dwBtns button.pr{background:var(--ac);color:var(--onac);border-color:transparent;box-shadow:0 10px 22px -12px rgba(245,165,36,.9)}
.dwSheet{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:flex;align-items:flex-end;animation:fin .2s}
.dwSheet>div{width:100%;border-radius:28px 28px 0 0;background:var(--bg);padding:10px 16px calc(18px + env(safe-area-inset-bottom));animation:dwUp .28s cubic-bezier(.2,.9,.3,1)}
.dwSheet>div:before{content:"";display:block;width:40px;height:5px;border-radius:5px;background:var(--hair);margin:0 auto 12px}
@keyframes dwUp{from{transform:translateY(40%)}to{transform:none}}
.dwSheet h4{margin:0 0 12px;font:800 16px var(--fd)}
.dwSheet h4 small{display:block;font:600 12px var(--fb);color:var(--mut);margin-top:2px}
.dwSheet .op{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:12px 14px;margin-bottom:8px;border-radius:16px;border:1.5px solid var(--hair);background:var(--card);color:var(--tx);font:700 14.5px var(--fb)}
.dwSheet .op i{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:rgba(245,165,36,.15);color:var(--ac);font:800 13px var(--fd);font-style:normal;flex:none}
.dwSheet .op:active{border-color:var(--ac)}
.dwScore{font:800 30px var(--fd);color:var(--ac)}
.dwMiss{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.dwMiss span{padding:5px 10px;border-radius:99px;background:rgba(229,72,77,.13);color:#E5484D;font:700 12px var(--fd)}
.dwMiss span.ok{background:rgba(46,184,114,.14);color:#2EB872}
@media (prefers-reduced-motion:reduce){#dwPg,#dwPg *{animation:none!important;transition:none!important}}
`;
let pg=null, D=null, MODE="learn", ST=null;
const IP={back:'<path d="M9 6l6 6-6 6"/>',fwd:'<path d="M15 6l-6 6 6 6"/>',learn:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9"/>',draw:'<path d="M3 17c3-3 5 3 8 0s4-6 7-3 2 5 3 4"/><path d="M15 4l5 5"/>',play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',pause:'<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',next:'<path d="M17 6v12"/><path d="M14 12L6 6v12z" fill="currentColor"/>',prev:'<path d="M7 6v12"/><path d="M10 12l8-6v12z" fill="currentColor"/>',redo:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',tag:'<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',sort:'<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'};
const I=(n,c)=>`<svg class="ic${c?" "+c:""}" viewBox="0 0 24 24">${IP[n]||""}</svg>`;
const ring=(pc,col,sz,inner)=>{ const r=15.5, C=2*Math.PI*r; return `<div class="dwRing"${sz?` style="width:${sz}px;height:${sz}px"`:""}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" fill="none" stroke="var(--hair)" stroke-width="3.2"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="${col||"var(--ac)"}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${(C*pc/100).toFixed(2)} ${C.toFixed(2)}"/></svg><div class="v">${inner}</div></div>`; };
const yrs=d=>(String(d.y||"").match(/(19|20)\d\d/g)||[]).length;
const WM=`<svg class="wm" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="50" cy="50" rx="46" ry="38"/><circle cx="54" cy="50" r="14"/><circle cx="55" cy="48" r="4" fill="currentColor"/><ellipse cx="25" cy="40" rx="8" ry="4"/><ellipse cx="30" cy="66" rx="7" ry="4"/><path d="M70 30c6 2 10 6 12 12M74 66c4-2 8-6 9-10"/></svg>`;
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
/* إذا انحطت صورة يد حقيقية dw_hand.png (رأس القلم بالزاوية اليسرى العليا) تنستخدم بدل المرسومة */
let HIMG=null; (function(){ try{ const im=new Image(); im.onload=()=>{ HIMG=im.src; }; im.src="dw_hand.png"; }catch(e){} })();
function handEl(){ const B=$("dwB"); if(!B) return null; let h=$("dwHand"); if(!h){ B.insertAdjacentHTML("beforeend",`<div id="dwHand" class="dwHand${HIMG?" img":""}">${HIMG?`<img src="${HIMG}" alt="">`:HANDSVG}</div>`); h=$("dwHand"); } return h; }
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
/* v407: نتذكر مكانك بقائمة الرسومات */
let HS=0, HC=0;
function home(){ const hs=HS; HS=0; if(hs) { setTimeout(()=>{ const sc=pg&&pg.querySelector(".sc"); if(sc) sc.scrollTop=hs; },0); setTimeout(()=>{ const sc=pg&&pg.querySelector(".sc"); if(sc) sc.scrollTop=hs; },200); } hush(); D=null; pg.classList.remove("fs"); const P=PROG(); const isDone=d=>{ const r=P[d.id]||{}; return r.q!=null||r.dr!=null; };
  if(!CUR){ const CHS=[...new Set(LIST.map(d=>d.ch))], done=LIST.filter(isDone).length, pc=Math.round(done/Math.max(1,LIST.length)*100);
    const last=LIST.findIndex(d=>d.id===ls("basma_dw_last"));
    let h=`<div class="dwTop"><button class="dwBk" data-a="close" aria-label="رجوع">${I("back")}</button><div class="dwTopT"><b>رسومات الأحياء الوزارية</b><small>السادس الإعدادي · أستاذ بصمة يرسم ويشرح</small></div></div><div class="sc">
<div class="dwHero">${WM}<div class="hx"><div class="tt"><small>${I("learn")} تعلّم بالرسم</small><h1>ارسمها مثل الامتحان</h1><p>الأستاذ يرسم كل رسمة خط بخط ويشرح بالصوت، وبعدها تختبر التأشير وترسمها بإيدك.</p></div>${ring(pc,"#F5A524",86,`${pc}%<small>إنجازك</small>`)}</div>
<div class="dwStats"><span><b>${LIST.length}</b>رسمة</span><span><b>${CHS.length}</b>فصول</span><span><b>${done}</b>أنجزت</span></div></div>`;
    if(last>=0){ const d=LIST[last]; h+=`<button class="dwRes" data-o="${last}"><span class="th">${svgOf(d,{noLabels:1})}</span><span class="tx"><small>كمّل من وين وقفت</small><b>${esc(d.t)}</b></span><span class="go">${I("play","f")}</span></button>`; }
    h+=`<div class="dwSec">اختار الفصل<small>${CHS.length} فصول بيها رسومات</small></div><div class="dwChs">`;
    CHS.forEach(c=>{ const m=chMeta(c), L=LIST.filter(d=>d.ch===c), dn=L.filter(isDone).length, cp=Math.round(dn/L.length*100);
      const th=L.slice(0,3).map(d=>`<span class="p">${svgOf(d,{noLabels:1})}</span>`).join("");
      h+=`<button class="dwChC" data-ch="${esc(c)}" style="--cc:${m.c}"><span class="bd"><span class="tg"><span class="dt"></span>${esc(m.n)}</span><b>${esc(m.t)}</b><span class="mt">${L.length} رسمة وزارية${dn?` · أنجزت ${dn}`:""}</span><span class="br"><i style="width:${cp}%"></i></span></span><span class="cv">${th}<span class="ar">${I("fwd")}</span></span></button>`; });
    h+=`</div><div class="dwOff">${NOCH.map(c=>`<div><small>${c.n}</small><b>${c.t}</b><em>${I("lock")} ماكو رسومات وزارية</em></div>`).join("")}</div>
<div class="dwNote">${I("info")}<p><b>ملاحظة: </b>الفصل الرابع والخامس ما بيهم رسومات وزارية مطلوبة، فالرسومات بس للفصول الأول والثاني والثالث.</p></div></div>`;
    pg.innerHTML=h; return; }
  const m=chMeta(CUR); let L=LIST.map((d,i)=>[d,i]).filter(x=>x[0].ch===CUR); L.forEach((x,k)=>x[2]=k+1);
  const srt=ls("basma_dw_sort")==="y"; if(srt) L=L.slice().sort((a,b)=>yrs(b[0])-yrs(a[0])||a[2]-b[2]);
  const dn=L.filter(x=>isDone(x[0])).length, cp=Math.round(dn/L.length*100);
  let h=`<div class="dwTop"><button class="dwBk" data-a="chs" aria-label="رجوع">${I("back")}</button><div class="dwTopT"><b>${esc(m.n)}: ${esc(m.t)}</b><small>${L.length} رسمة وزارية</small></div><button class="dwSort" data-a="sort">${I("sort")}${srt?"الأكثر وزاري":"ترتيب الملزمة"}</button></div><div class="sc">
<div class="dwBan" style="--cc:${m.c}"><div class="tx"><b>أنجزت ${dn} من ${L.length}</b><small>الرسمة تنحسب منجزة من تختبر تأشيرها أو ترسمها.</small><div class="br"><i style="width:${cp}%"></i></div></div></div><div class="dwGrid">`;
  L.forEach(([d,i,n])=>{ const pr=P[d.id]||{}, best=Math.max(pr.q||0,pr.dr||0), y=yrs(d);
    h+=`<button class="dwIt" data-o="${i}"><span class="th">${svgOf(d,{noLabels:1})}<span class="no">${n}</span>${isDone(d)?`<span class="st">✓ ${best}%</span>`:""}</span><b>${esc(d.t)}</b><span class="ch${y?"":" lo"}">${y?`وزاري × ${y}`:"مهم وزارياً"}</span></button>`; });
  h+=`</div></div>`;
  pg.innerHTML=h; }
function open(i){ try{ const sc=!D&&pg&&pg.querySelector(".sc"); if(sc) HS=sc.scrollTop; }catch(e){} hush(); D=LIST[i]; if(!D) return; ls("basma_dw_last",D.id); MODE="learn"; ST={i:0,ci:0,playing:0,seq:0,spd:1};
  pg.innerHTML=`<div class="dwTop"><button class="dwBk" data-a="home" aria-label="رجوع">${I("back")}</button><div class="dwTopT"><b>${esc(D.t)}</b><small class="yr">${esc(D.y||"")}</small></div><button class="dwIc" data-a="fs" aria-label="ملء الشاشة">${I("full")}</button></div>
<div class="dwTabs"><button data-m="learn" class="on">${I("learn")}الشرح والرسم</button><button data-m="quiz">${I("quiz")}اختبر التأشير</button><button data-m="draw">${I("draw")}ارسمها</button></div>
<div class="dwBoard" id="dwB"></div><div class="dwP" id="dwP"></div>`;
  mode("learn"); }
function mode(m){ hush(); stopAnim(); MODE=m; document.querySelectorAll(".dwTabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
  const B=$("dwB"); B.innerHTML=svgOf(D)+`<div class="dwBt" id="dwBt"></div><div class="dwTip hide" id="dwTip"></div>`;
  const svg=B.querySelector("svg"); fitVB(svg);
  svg.addEventListener("click",ev=>{ const g=ev.target.closest(".pt"); if(MODE==="quiz"){ const q=ev.target.closest(".qm"); if(q) ask(+q.dataset.i); return; } if(g) tip(+g.dataset.i); else tip(-1); });
  if(m==="learn") learn(); else if(m==="quiz") quiz(); else draw(); }

/* ----- الشرح والرسم ----- */
function learn(){ const svg=$("dwB").querySelector("svg"); prep(svg); ST.i=0; ST.drawn=-1;
  $("dwBt").innerHTML=`<button data-a="lbl" class="${DW.lbl?"on":""}">${I("tag")}التأشير</button><button data-a="redraw">${I("redo")}من جديد</button><button class="dwFsX" data-a="fs">${I("close")}</button>`;
  const svgT=window.STUDY&&window.STUDY._svg?window.STUDY._svg():"";
  $("dwP").innerHTML=`<div class="dwLes"><div class="tRow"><div class="tAv"><div class="tchW" id="dwFace">${svgT||'<div style="font-size:48px;text-align:center;padding-top:26px">👨‍🏫</div>'}</div></div>
<div class="cap" id="dwCap"><div class="who"><span>أستاذ بصمة</span><em id="dwPh"></em></div><div class="capT"><div id="dwCT"></div></div></div></div>
<div class="prg"><div class="tx"><b id="dwPN"></b></div><div class="tr"><i id="dwPB"></i></div><div class="tx"><span id="dwPT"></span></div></div>
<div class="ctl"><button class="sm" data-a="spd" id="dwSp">${ST.spd}×</button><button data-a="prev" aria-label="السابق">${I("prev")}</button><button class="pp" id="dwPP" data-a="pp" aria-label="تشغيل">${I("play")}</button><button data-a="next" aria-label="التالي">${I("next")}</button><button data-a="redraw" aria-label="من جديد">${I("redo")}</button></div></div>`;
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
  $("dwPN").textContent=s.k==="p"?"الجزء "+(s.i+1)+"/"+D.parts.length:s.k==="i"?"المقدمة":"كاملة ✓"; $("dwPT").textContent=(i+1)+" من "+S.length; $("dwPB").style.width=((i+1)/S.length*100).toFixed(1)+"%";
  cap(0); ppUI(); }
function cap(k){ const s=steps(D)[ST.i], e=$("dwCT"); if(e&&s) e.textContent=s.parts[k]||""; }
function ppUI(){ const b=$("dwPP"); if(b) b.innerHTML=I(ST&&ST.playing?"pause":"play"); const c=$("dwCap"); if(c) c.classList.toggle("live",!!(ST&&ST.playing)); }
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
  $("dwBt").innerHTML=`<button data-a="qre">${I("redo")}من جديد</button>`;
  qPanel(); }
function qPanel(){ const q=ST.q, n=q.list.length, done=Object.keys(q.ans).length, ok=Object.values(q.ans).filter(Boolean).length;
  const pc=Math.round(ok/Math.max(1,n)*100);
  $("dwP").innerHTML=done<n?`<div class="dwCard"><h4>${I("quiz")}أشّر الأجزاء</h4><p>دوس على أي رقم بالرسمة واختار اسم الجزء الصحيح.</p><div class="dwQp"><i style="width:${done/n*100}%"></i></div><p style="font-size:12px">${done} من ${n} · صح ${ok}</p><div class="dwBtns"><button data-a="qnext" class="pr">${done?"الرقم اللي بعده":"ابدي الاختبار"} ${I("fwd")}</button></div></div>`
  :`<div class="dwCard"><div class="dwRes2">${ring(pc,pc>=80?"#2EB872":pc>=50?"#F5A524":"#E5484D",78,`<span class="dwScore" style="font-size:19px;color:var(--tx)">${pc}%</span>`)}<div><h4>${pc>=80?"ممتاز! تأشيرك قوي":pc>=50?"زين، راجع الأحمر":"يحتاج مراجعة"}</h4><p>${ok} صح من ${n}</p></div></div><div class="dwMiss">${q.list.map(i=>`<span class="${q.ans[i]?"ok":""}">${q.ans[i]?"✓":"✗"} ${esc(short(D.parts[i].n))}</span>`).join("")}</div><div class="dwBtns"><button class="pr" data-a="qre">${I("redo")}أعد الاختبار</button><button data-m2="draw">${I("draw")}هسة ارسمها</button></div></div>`;
  if(done>=n) setProg(D.id,"q",Math.round(ok/n*100)); }
function ask(i){ const q=ST.q; if(q.ans[i]!=null) return; const p=D.parts[i]; let pool=D.parts.filter((x,j)=>j!==i&&x.l).map(x=>short(x.n)); pool=[...new Set(pool)].filter(x=>x!==short(p.n));
  for(let k=pool.length-1;k>0;k--){ const j=Math.random()*(k+1)|0; [pool[k],pool[j]]=[pool[j],pool[k]]; }
  const ops=[short(p.n)].concat(pool.slice(0,3)); for(let k=ops.length-1;k>0;k--){ const j=Math.random()*(k+1)|0; [ops[k],ops[j]]=[ops[j],ops[k]]; }
  document.querySelectorAll("#dwB .qm").forEach(m=>m.classList.toggle("cur",+m.dataset.i===i));
  const sh=document.createElement("div"); sh.className="dwSheet"; const AB=["أ","ب","ج","د"]; sh.innerHTML=`<div><h4>شنو الجزء رقم ${q.list.indexOf(i)+1}؟<small>اختار الاسم اللي ينكتب على التأشير</small></h4>${ops.map((o,k)=>`<button class="op" data-ans="${esc(o)}"><i>${AB[k]}</i>${esc(o)}</button>`).join("")}</div>`;
  sh.addEventListener("click",ev=>{ const b=ev.target.closest("[data-ans]"); if(ev.target===sh){ sh.remove(); return; } if(!b) return; const ok=b.dataset.ans===short(p.n); q.ans[i]=ok; vib(ok?15:[20,30,20]); sh.remove();
    const m=document.querySelector(`#dwB .qm[data-i="${i}"]`); m.classList.remove("cur"); m.classList.add(ok?"ok":"no");
    const L=p.l, svg=$("dwB").querySelector("svg"); svg.insertAdjacentHTML("beforeend",`<text x="${L[2]+(L[2]<L[0]?-12:12)}" y="${L[3]+4}" text-anchor="${L[2]<L[0]?"start":"end"}" direction="rtl" style="font:800 11px 'IBM Plex Sans Arabic',sans-serif;fill:${ok?"#1E8E5A":"#C0392B"};paint-order:stroke;stroke:#FFFDF6;stroke-width:3px">${esc(short(p.n))}</text>`);
    const t=$("dwTip"); t.innerHTML=ok?`<b>صح ✓</b> ${esc(p.f||"")}`:`<b>مو صح ✗</b> هذا <b>${esc(p.n)}</b>. ${esc(p.f||"")}`; t.classList.remove("hide"); clearTimeout(tip.t); tip.t=setTimeout(()=>t.classList.add("hide"),3500);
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
  const up=()=>{ const s0=cur; cur=null; if(s0) snapAsk(s0); }; cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",()=>{ cur=null; });
  cv.addEventListener("pointerdown",()=>snapHide(),true);
  $("dwBt").innerHTML=`<button data-a="guide" class="${DW.guide===0?"":"on"}">${I("eye")}الدليل</button><button data-a="undo" aria-label="تراجع">${I("undo")}</button><button data-a="clr" aria-label="امسح">${I("trash")}</button>`;
  $("dwP").innerHTML=`<div class="dwCard"><h4>${I("draw")}ارسمها بإصبعك</h4><p>ارسم الرسمة مثل ما تنرسم بالامتحان. تگدر تخلي الدليل الخفيف يساعدك أو تطفيه وترسم من ذاكرتك. لما تخلص دوس «قيّم رسمتي».</p><div class="dwBtns"><button class="pr" data-a="grade">${I("check")}قيّم رسمتي</button></div></div>`; }
/* ===== تحويل الشكل: يرسم شكل تقريبي ← يقترح عليه دائرة، بيضوي، مربع، مستطيل، أو خط مستقيم بنفس الحجم ===== */
const SNI={c:'<circle cx="12" cy="12" r="8"/>',e:'<ellipse cx="12" cy="12" rx="9.5" ry="6"/>',q:'<rect x="5" y="5" width="14" height="14" rx="1"/>',r:'<rect x="3" y="7" width="18" height="10" rx="1"/>',l:'<path d="M4 19L20 5"/>'};
function snapHide(){ const o=$("dwSnap"); if(o) o.remove(); }
function snapFit(P){ const n=P.length; if(n<6) return null;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,L=0; P.forEach((q,i)=>{ x0=Math.min(x0,q[0]); y0=Math.min(y0,q[1]); x1=Math.max(x1,q[0]); y1=Math.max(y1,q[1]); if(i) L+=Math.hypot(q[0]-P[i-1][0],q[1]-P[i-1][1]); });
  const w=x1-x0, h=y1-y0, sz=Math.max(w,h); if(sz<22) return null;
  const A=P[0], B=P[n-1], gap=Math.hypot(A[0]-B[0],A[1]-B[1]), O=[];
  /* خط مستقيم: مفتوح وقريب من الخط بين أوله وآخره */
  if(gap>sz*0.6){ const dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy)||1; let dev=0; P.forEach(q=>{ dev=Math.max(dev,Math.abs((q[0]-A[0])*dy-(q[1]-A[1])*dx)/d); }); if(dev<d*0.09) O.push({k:"l",t:"خط مستقيم",e:dev/d,g:{a:A,b:B}}); return O.length?O:null; }
  if(gap>sz*0.35||L<sz*2.2) return null;
  const cx=(x0+x1)/2, cy=(y0+y1)/2;
  /* بيضوي باتجاه الرسمة (PCA) */
  let mx=0,my=0; P.forEach(q=>{ mx+=q[0]; my+=q[1]; }); mx/=n; my/=n; let sxx=0,syy=0,sxy=0; P.forEach(q=>{ const a=q[0]-mx,b=q[1]-my; sxx+=a*a; syy+=b*b; sxy+=a*b; });
  const th=0.5*Math.atan2(2*sxy,sxx-syy), co=Math.cos(th), si=Math.sin(th); let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
  P.forEach(q=>{ const a=q[0]-mx,b=q[1]-my, u=a*co+b*si, v=-a*si+b*co; u0=Math.min(u0,u); u1=Math.max(u1,u); v0=Math.min(v0,v); v1=Math.max(v1,v); });
  const ra=Math.max(4,(u1-u0)/2), rb=Math.max(4,(v1-v0)/2), ec=[mx+co*(u0+u1)/2-si*(v0+v1)/2, my+si*(u0+u1)/2+co*(v0+v1)/2];
  let eE=0; P.forEach(q=>{ const a=q[0]-ec[0],b=q[1]-ec[1], u=a*co+b*si, v=-a*si+b*co; eE+=Math.abs(Math.hypot(u/ra,v/rb)-1); }); eE/=n;
  /* دائرة */
  const r=(w+h)/4; let eC=0; P.forEach(q=>{ eC+=Math.abs(Math.hypot(q[0]-cx,q[1]-cy)/r-1); }); eC/=n; eC+=Math.abs(w-h)/sz*0.5;
  /* مربع / مستطيل: بعد النقاط عن أقرب حافة، والزوايا لازم تكون مليانة */
  let eR=0; P.forEach(q=>{ eR+=Math.min(Math.abs(q[0]-x0),Math.abs(q[0]-x1),Math.abs(q[1]-y0),Math.abs(q[1]-y1))/sz; }); eR/=n; eR*=3.2;
  const sq=Math.min(w,h)/Math.max(w,h)>0.8, sd=(w+h)/2;
  O.push(sq?{k:"c",t:"دائرة",e:eC,g:{c:[cx,cy],r}}:{k:"e",t:"بيضوي",e:eE,g:{c:ec,a:ra,b:rb,th}});
  O.push(sq?{k:"e",t:"بيضوي",e:eE+0.02,g:{c:ec,a:ra,b:rb,th}}:{k:"c",t:"دائرة",e:eC,g:{c:[cx,cy],r}});
  O.push(sq?{k:"q",t:"مربع",e:eR,g:{x:cx-sd/2,y:cy-sd/2,w:sd,h:sd}}:{k:"r",t:"مستطيل",e:eR,g:{x:x0,y:y0,w,h}});
  if(sq) O.push({k:"r",t:"مستطيل",e:eR+0.05,g:{x:x0,y:y0,w,h}}); else O.push({k:"q",t:"مربع",e:eR+0.05,g:{x:cx-sd/2,y:cy-sd/2,w:sd,h:sd}});
  O.sort((a,b)=>a.e-b.e); if(O[0].e>0.32) return null; return O.slice(0,3); }
function snapPts(o){ const g=o.g, P=[];
  if(o.k==="l"){ for(let i=0;i<=24;i++){ const t=i/24; P.push([g.a[0]+(g.b[0]-g.a[0])*t,g.a[1]+(g.b[1]-g.a[1])*t]); } }
  else if(o.k==="c"){ for(let i=0;i<=72;i++){ const t=i/72*Math.PI*2; P.push([g.c[0]+g.r*Math.cos(t),g.c[1]+g.r*Math.sin(t)]); } }
  else if(o.k==="e"){ const co=Math.cos(g.th), si=Math.sin(g.th); for(let i=0;i<=80;i++){ const t=i/80*Math.PI*2, u=g.a*Math.cos(t), v=g.b*Math.sin(t); P.push([g.c[0]+u*co-v*si,g.c[1]+u*si+v*co]); } }
  else { const C=[[g.x,g.y],[g.x+g.w,g.y],[g.x+g.w,g.y+g.h],[g.x,g.y+g.h],[g.x,g.y]]; for(let k=0;k<4;k++) for(let i=0;i<12;i++){ const t=i/12; P.push([C[k][0]+(C[k+1][0]-C[k][0])*t,C[k][1]+(C[k+1][1]-C[k][1])*t]); } P.push(C[4]); }
  return P; }
function snapAsk(st){ snapHide(); const R=ST.dr; if(!R||MODE!=="draw") return; const O=snapFit(st); if(!O) return;
  let x0=1e9,y0=1e9,x1=-1e9; st.forEach(q=>{ x0=Math.min(x0,q[0]); y0=Math.min(y0,q[1]); x1=Math.max(x1,q[0]); });
  const B=$("dwB"), cr=R.cv.getBoundingClientRect(), br=B.getBoundingClientRect(), ox=cr.left-br.left, oy=cr.top-br.top;
  const d=document.createElement("div"); d.id="dwSnap"; d.className="dwSnap";
  d.innerHTML=O.map((o,i)=>`<button data-s="${i}"><svg viewBox="0 0 24 24">${SNI[o.k]}</svg>${o.t}</button>`).join("")+`<button class="x" data-s="x" aria-label="خليها مثل ما هي">${I("close")}</button>`;
  B.appendChild(d); const W=d.offsetWidth; let lx=ox+(x0+x1)/2, ty=oy+y0-8; lx=clamp(lx,W/2+6,B.clientWidth-W/2-6); if(ty<d.offsetHeight+58){ let y1=-1e9; st.forEach(q=>{ y1=Math.max(y1,q[1]); }); ty=Math.min(B.clientHeight-6,oy+y1+d.offsetHeight+10); }
  d.style.left=lx+"px"; d.style.top=ty+"px";
  const tm=setTimeout(snapHide,6000);
  d.addEventListener("pointerdown",e=>e.stopPropagation());
  d.addEventListener("click",e=>{ e.stopPropagation(); const b=e.target.closest("[data-s]"); if(!b) return; clearTimeout(tm); snapHide(); if(b.dataset.s==="x") return;
    const o=O[+b.dataset.s], i=R.strokes.indexOf(st); if(i<0) return; const c2=R.cv.getBoundingClientRect(), svg=R.svg, M=svg.getScreenCTM().inverse();
    R.strokes[i]=snapPts(o).map(q=>{ const p=svg.createSVGPoint(); p.x=c2.left+q[0]; p.y=c2.top+q[1]; const z=p.matrixTransform(M); return [q[0],q[1],z.x,z.y]; });
    redraw(R); vib(15); }); }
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
  $("dwP").innerHTML=`<div class="dwCard"><div class="dwRes2">${ring(score,score>=80?"#2EB872":score>=55?"#F5A524":"#E5484D",78,`<span class="dwScore" style="font-size:19px;color:var(--tx)">${score}%</span>`)}<div><h4>نتيجة رسمتك</h4><p>${score>=80?"رسمة ممتازة، قريبة كلش من الرسمة المنهجية!":score>=55?"زينة، بس ركّز على الأجزاء الحمرة.":"تحتاج تمرين. شوف الرسمة الخفيفة خلف رسمتك وعيدها."}</p></div></div>
<div class="dwMiss">${parts.map(x=>`<span class="${x.r>=0.5?"ok":""}">${x.r>=0.5?"✓":"✗"} ${esc(x.n)}</span>`).join("")}</div>
<p style="margin-top:8px;font-size:12px">ولا تنسى بالامتحان تأشر الأسماء على الرسمة.</p><div class="dwBtns"><button class="pr" data-a="clr">${I("redo")}ارسم مرة ثانية</button><button data-m2="learn">${I("learn")}شوف الشرح</button></div></div>`;
  vib([30,40,60]); }

function onClick(ev){ const t=ev.target;
  const cb=t.closest("[data-ch]"); if(cb&&!D){ try{ const sc=pg.querySelector(".sc"); HC=sc?sc.scrollTop:0; }catch(e){} CUR=cb.dataset.ch; home(); return; }
  const o=t.closest("[data-o]"); if(o){ open(+o.dataset.o); return; }
  const m=t.closest("[data-m]"); if(m&&D){ mode(m.dataset.m); return; }
  const m2=t.closest("[data-m2]"); if(m2&&D){ mode(m2.dataset.m2); return; }
  const b=t.closest("[data-a]"); if(!b) return; const a=b.dataset.a;
  if(a==="close") close(); else if(a==="chs"){ CUR=null; HS=HC; home(); } else if(a==="sort"){ ls("basma_dw_sort",ls("basma_dw_sort")==="y"?"o":"y"); home(); } else if(a==="fs"){ pg.classList.toggle("fs"); const svg=$("dwB")&&$("dwB").querySelector("svg"); if(MODE==="draw") mode("draw"); } else if(a==="home"){ home(); }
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
  else if(a==="undo"){ snapHide(); const R=ST.dr; R.strokes.pop(); redraw(R); }
  else if(a==="clr"){ if(MODE==="draw"&&ST.dr&&ST.dr.svg.style.opacity==="1"){ mode("draw"); return; } snapHide(); const R=ST.dr; R.strokes.length=0; redraw(R); }
  else if(a==="grade"){ grade(); }
}
function redraw(R){ const c=R.ctx, cv=R.cv; c.save(); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,cv.width,cv.height); c.restore(); R.strokes.forEach(s=>{ c.beginPath(); s.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke(); }); }
let TOK=0;
function close(fromPop){ hush(); if(!pg) return; pg.classList.add("hide"); pg.innerHTML=""; D=null; if(!fromPop&&history.state&&history.state.dw===TOK){ try{history.back()}catch(e){} } }
window.addEventListener("popstate",()=>{ if(!pg||pg.classList.contains("hide")) return; if(history.state&&history.state.dw===TOK) return; if(D){ home(); TOK=Date.now(); try{history.pushState({dw:TOK},"")}catch(e){} return; } if(CUR){ CUR=null; HS=HC; home(); TOK=Date.now(); try{history.pushState({dw:TOK},"")}catch(e){} return; } close(true); });
DW.lbl=ls("basma_dw_lbl")!=="0";
DW.open=id=>{ if(!pg) build(); pg.classList.remove("hide"); TOK=Date.now(); try{history.pushState({dw:TOK},"")}catch(e){}
  const i=id?LIST.findIndex(d=>d.id===id):-1; home(); if(i>=0) open(i); };
DW._st=()=>({D,ST,MODE});
})();
