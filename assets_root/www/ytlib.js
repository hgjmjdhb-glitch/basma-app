/* مكتبة الفيديو — كل فيديوهات وقوائم تشغيل قنوات أساتذة السادس (علمي وأدبي).
   القائمة تنزل من السيرفر مرة وحدة وتنحفظ بالموبايل (IndexedDB)، والبحث يصير محلياً: فوري، بلا حد، وما يصرف أي شي.
   الفيديو يشتغل داخل التطبيق بمشغّل يوتيوب الرسمي: يكمّل من وين وقفت، التالي تلقائياً بالقائمة، السرعة، وقلب الشاشة بالعرض. */
(function(){
"use strict";
const API="https://basma-push.hgjmjdhb.workers.dev";
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ar=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const arN=n=>ar(Number(n).toLocaleString("en"));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const lj=(k,d)=>{try{return JSON.parse(ls(k)||"")||d}catch(e){return d}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const NATIVE=!!window.BasmaNative||document.documentElement.classList.contains("native");
const norm=s=>String(s||"").toLowerCase().replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
  .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660)).replace(/[^\p{L}\p{N}]+/gu," ").trim();
const mmss=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return ar((h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0"));};
/* هوية المواد */
const SJ=[["الفيزياء","#2F80ED"],["الكيمياء","#8E6CEF"],["الأحياء","#22A06B"],["الرياضيات","#F2994A"],["العربية","#E5484D"],["الإنكليزية","#5B6CF0"],["الإسلامية","#12A594"],["التاريخ","#B7791F"],["الجغرافية","#0E9F9A"],["الاقتصاد","#D6409F"]];
const sjOf=s=>s>=0&&SJ[s]?SJ[s]:["عام","#8A8F98"];
const BR_SJ={1:[0,1,2,3,4,5,6],2:[4,5,6,7,8,9,3]};
const I=p=>'<svg viewBox="0 0 24 24">'+p+'</svg>';
const ICO={yt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.8 15.1V8.9l5.4 3.1z"/></svg>',
 search:I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
 x:I('<path d="M6 6l12 12M18 6 6 18"/>'),
 play:I('<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>'),
 back:I('<path d="M9 6l6 6-6 6"/>'),
 lib:I('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
 list:I('<path d="M4 6h11M4 12h11M4 18h7"/><path d="m16 15 5 3-5 3z" fill="currentColor"/>'),
 wifi:I('<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1"/>'),
 next:I('<path d="M17 6v12"/><path d="M6 6l8 6-8 6z" fill="currentColor"/>'),
 prev:I('<path d="M7 6v12"/><path d="M18 6l-8 6 8 6z" fill="currentColor"/>'),
 rot:I('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M2.5 15.5a8 8 0 0 0 5 5M2 18l.5-2.5L5 16"/>'),
 land:I('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M9 10.5 12 13l3-2.5"/>'),
 exit:I('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
 sort:I('<path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4M13.5 7.5 17 4l3.5 3.5"/>'),
 check:I('<path d="m5 12.5 4.5 4.5L19 7"/>'),
 speed:I('<path d="M12 13l4-4"/><path d="M3.5 17a9 9 0 1 1 17 0"/>')
};

/* ---------- CSS ---------- */
const st=document.createElement("style"); st.textContent=`
#ylPg{position:fixed;inset:0;z-index:72;background:var(--bg);overflow-y:auto;overscroll-behavior:contain;animation:fin .22s ease both}
#ylPg svg,#ylPl svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ylPg .hide,#ylPl .hide{display:none!important}
.ylTop{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 10px 8px;background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.ylTop button{width:40px;height:40px;border-radius:50%;border:0;background:var(--card);color:var(--tx);display:grid;place-items:center;flex:none;box-shadow:var(--sh1)}
.ylTop b{flex:1;min-width:0;font:800 16px var(--fd);color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylIn{padding:4px 16px 40px;max-width:720px;margin:0 auto}
.ylHero{position:relative;overflow:hidden;border-radius:26px;padding:18px 16px 16px;color:#fff;isolation:isolate;
 background:radial-gradient(120% 90% at 100% 0%,#FF4D4D 0%,rgba(255,77,77,0) 55%),radial-gradient(90% 90% at 0% 100%,#3B0F1E 0%,rgba(59,15,30,0) 60%),linear-gradient(160deg,#B3122B,#4A0B1C);
 box-shadow:0 18px 40px -20px rgba(170,20,40,.7)}
.ylHero::after{content:"";position:absolute;inset:0;z-index:-1;opacity:.1;background-image:radial-gradient(#fff 1px,transparent 1.3px);background-size:16px 16px}
.ylHt{display:flex;align-items:center;gap:12px}
.ylHi{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.2);flex:none}
.ylHi svg{width:24px!important;height:24px!important}
.ylHt b{display:block;font:800 19px/1.3 var(--fd)}
.ylHt small{font:500 12px/1.5 var(--fb);opacity:.82}
.ylS{position:relative;margin-top:14px}
.ylS input{width:100%;box-sizing:border-box;height:50px;border-radius:16px;border:0;outline:0;padding:0 46px 0 44px;font:500 16px var(--fb);color:#1d1d1f;background:#fff;box-shadow:0 6px 18px -8px rgba(0,0,0,.35)}
.ylS input::placeholder{color:#8a8f98}
.ylS input::-webkit-search-cancel-button{display:none;-webkit-appearance:none}
.ylS>i{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#8a8f98;display:flex}
.ylS>button{position:absolute;left:8px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;border-radius:50%;background:#EEF0F3;color:#555;display:grid;place-items:center}
.ylS>button svg{width:16px!important;height:16px!important}
.ylSeg{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-top:12px;padding:3px;border-radius:14px;background:rgba(0,0,0,.22)}
.ylSeg button{height:36px;border:0;border-radius:11px;background:transparent;color:rgba(255,255,255,.78);font:600 14px var(--fb)}
.ylSeg button.on{background:#fff;color:#B3122B;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.ylTabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;margin:14px 0 4px;padding:3px;border-radius:14px;background:var(--card2)}
.ylTabs button{height:38px;border:0;border-radius:11px;background:transparent;color:var(--mut);font:700 13.5px var(--fb)}
.ylTabs button.on{background:var(--card);color:var(--tx);box-shadow:var(--sh1)}
.ylChips{display:flex;gap:8px;overflow-x:auto;margin:14px -16px 4px;padding:2px 16px 6px;scrollbar-width:none}
.ylChips::-webkit-scrollbar{display:none}
.ylChip{flex:none;display:flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:600 13px var(--fb);white-space:nowrap}
.ylChip i{width:8px;height:8px;border-radius:50%;background:var(--c)}
.ylChip svg{width:16px!important;height:16px!important}
.ylChip.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.ylH{display:flex;align-items:baseline;justify-content:space-between;margin:18px 2px 10px}
.ylH b{font:800 16px var(--fd);color:var(--tx)}
.ylH small{font:500 12px var(--fb);color:var(--mut)}
.ylTch{display:flex;gap:12px;overflow-x:auto;margin:0 -16px;padding:2px 16px 4px;scrollbar-width:none}
.ylTch::-webkit-scrollbar{display:none}
.ylT{flex:none;width:76px;border:0;background:none;padding:0;text-align:center;color:var(--tx)}
.ylAv{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;font:800 20px var(--fd);color:#fff;background:var(--c);overflow:hidden;position:relative;box-shadow:0 0 0 2px var(--bg),0 0 0 4px color-mix(in srgb,var(--c) 55%,transparent)}
.ylAv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ylT .ylTn{display:block;font:600 11.5px/1.35 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ylT small{font:500 10.5px var(--fb);color:var(--mut)}
.ylList{display:flex;flex-direction:column;gap:10px}
.ylV{display:flex;gap:12px;align-items:flex-start;width:100%;border:0;padding:8px;margin:0;border-radius:18px;background:var(--card);color:var(--tx);text-align:right;box-shadow:var(--sh1);transition:transform .15s}
.ylV:active{transform:scale(.985)}
.ylV.cur{outline:2px solid #E5484D;outline-offset:-2px}
.ylNo{flex:none;align-self:center;width:22px;text-align:center;font:700 12px var(--fb);color:var(--mut)}
.ylTh{position:relative;flex:none;width:136px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--card2)}
.ylTh img{width:100%;height:100%;object-fit:cover;display:block}
.ylTh em{position:absolute;inset:auto auto 6px 6px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.6);color:#fff;font-style:normal}
.ylTh em svg{width:13px!important;height:13px!important}
.ylTh u{position:absolute;inset:auto auto 0 0;height:3.5px;background:#E5484D;text-decoration:none;border-radius:0 2px 2px 0}
.ylTh s{position:absolute;inset:6px 6px auto auto;padding:1px 6px;border-radius:6px;background:rgba(0,0,0,.66);color:#fff;font:700 10px var(--fb);text-decoration:none;display:flex;align-items:center;gap:3px}
.ylTh s svg{width:11px!important;height:11px!important;stroke-width:3!important}
.ylVx{min-width:0;flex:1;padding-top:1px}
.ylVx b{font:600 13.5px/1.5 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ylVx p{margin:5px 0 0;font:500 11.5px/1.4 var(--fb);color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylB{display:inline-flex;align-items:center;gap:5px;margin-top:6px;padding:2px 8px;border-radius:999px;font:700 10.5px var(--fb);color:var(--c);background:color-mix(in srgb,var(--c) 13%,transparent)}
.ylB::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--c)}
/* قوائم التشغيل */
.ylPls{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ylP{border:0;padding:0;background:none;text-align:right;color:var(--tx)}
.ylPc{display:block;position:relative;aspect-ratio:16/9;border-radius:14px;overflow:visible;margin-top:8px}
.ylPc::before,.ylPc::after{content:"";position:absolute;left:8%;right:8%;top:-5px;height:10px;border-radius:10px 10px 0 0;background:color-mix(in srgb,var(--tx) 22%,transparent)}
.ylPc::after{left:16%;right:16%;top:-9px;background:color-mix(in srgb,var(--tx) 12%,transparent)}
.ylPc>span{position:absolute;inset:0;border-radius:14px;overflow:hidden;background:var(--card2);box-shadow:var(--sh1)}
.ylPc img{width:100%;height:100%;object-fit:cover;display:block}
.ylPc i{position:absolute;inset:auto 0 0 0;display:flex;align-items:center;justify-content:center;gap:5px;height:28px;background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fff;font:700 11px var(--fb);font-style:normal}
.ylPc i svg{width:14px!important;height:14px!important}
.ylPc u{position:absolute;inset:auto auto 0 0;height:3.5px;background:#E5484D;z-index:1}
.ylP b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:7px;font:700 12.5px/1.45 var(--fb)}
.ylP small{font:500 11px var(--fb);color:var(--mut)}
/* رأس القناة/القائمة */
.ylCh{position:relative;overflow:hidden;border-radius:24px;padding:18px 16px;margin-top:6px;background:var(--card);box-shadow:var(--sh1);isolation:isolate}
.ylCh::before{content:"";position:absolute;inset:0 0 auto 0;height:70px;z-index:-1;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 40%,#000));opacity:.9}
.ylCh .ylAv{width:84px;height:84px;font-size:28px;margin:18px auto 10px;box-shadow:0 0 0 4px var(--card)}
.ylCh h2{margin:0;text-align:center;font:800 18px/1.4 var(--fd);color:var(--tx)}
.ylCh p{margin:4px 0 0;text-align:center;font:500 12.5px var(--fb);color:var(--mut)}
.ylCh .ylB{display:flex;width:max-content;margin:8px auto 0}
.ylPH{border-radius:24px;overflow:hidden;background:var(--card);box-shadow:var(--sh1);margin-top:6px}
.ylPH .cv{position:relative;aspect-ratio:16/9;background:#000}
.ylPH .cv img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92}
.ylPH .cv::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.75))}
.ylPH .cv div{position:absolute;inset:auto 14px 12px 14px;z-index:1;color:#fff}
.ylPH .cv b{display:block;font:800 17px/1.45 var(--fd)}
.ylPH .cv small{font:500 12px var(--fb);opacity:.85}
.ylPH .bt{display:flex;gap:10px;padding:12px}
.ylPH .bt button{flex:1;height:46px;border-radius:14px;border:0;font:700 14px var(--fb);display:flex;align-items:center;justify-content:center;gap:8px}
.ylPH .bt .pr{background:#E5484D;color:#fff}
.ylPH .bt .sc{background:var(--card2);color:var(--tx)}
.ylPH .pg{height:6px;margin:0 12px 12px;border-radius:6px;background:var(--card2);overflow:hidden}
.ylPH .pg i{display:block;height:100%;background:#22A06B;border-radius:6px}
.ylSm{position:relative;margin-top:12px}
.ylSm input{width:100%;box-sizing:border-box;height:44px;border-radius:14px;border:1px solid var(--hair);outline:0;padding:0 40px 0 12px;font:500 16px var(--fb);color:var(--tx);background:var(--card)}
.ylSm i{position:absolute;right:12px;top:50%;transform:translateY(-50%);color:var(--mut);display:flex}
.ylMore{display:block;width:100%;height:46px;margin-top:12px;border-radius:14px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:600 14px var(--fb)}
.ylEm{text-align:center;padding:34px 18px;color:var(--mut);font:500 13.5px/1.8 var(--fb)}
.ylEm i{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 10px;border-radius:18px;background:var(--card);color:var(--ac);box-shadow:var(--sh1)}
.ylEm i svg{width:28px!important;height:28px!important}
.ylEm b{display:block;color:var(--tx);font:800 16px var(--fd);margin-bottom:4px}
.ylSk{height:92px;border-radius:18px;background:linear-gradient(90deg,var(--card) 0%,var(--card2) 50%,var(--card) 100%);background-size:200% 100%;animation:ylSk 1.2s linear infinite}
@keyframes ylSk{to{background-position:-200% 0}}
/* المشغّل */
#ylPl{position:fixed;inset:0;z-index:95;background:var(--bg);overflow-y:auto;overscroll-behavior:contain;animation:fin .25s ease both;padding-bottom:40px}
.ylPh{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#000}
.ylPh button{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none}
.ylPh b{flex:1;min-width:0;color:#fff;font:600 14px var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylFr{position:sticky;top:calc(60px + env(safe-area-inset-top,0px));z-index:2;background:#000;aspect-ratio:16/9;width:100%}
.ylFr iframe{width:100%;height:100%;border:0;display:block}
.ylFr .ylLx{display:none;position:absolute;top:10px;left:10px;z-index:3;width:42px;height:42px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;place-items:center}
.ylFr.land{position:fixed;top:0;left:100vw;width:100vh;height:100vw;width:100dvh;aspect-ratio:auto;transform:rotate(90deg);transform-origin:top left;z-index:400}
.ylFr.land .ylLx,.ylFr:fullscreen .ylLx{display:grid}
.ylFr:fullscreen{aspect-ratio:auto}
.ylCt{display:flex;gap:8px;overflow-x:auto;padding:12px 16px 2px;scrollbar-width:none}
.ylCt::-webkit-scrollbar{display:none}
.ylCt button{flex:none;display:flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:700 12.5px var(--fb)}
.ylCt button svg{width:18px!important;height:18px!important}
.ylCt button.hot{background:#E5484D;border-color:#E5484D;color:#fff}
.ylCt button:disabled{opacity:.4}
.ylYt{display:block;margin:10px 16px 0;padding:10px 12px;border-radius:12px;background:var(--card2);color:var(--mut);font:500 12px/1.6 var(--fb);text-decoration:none;text-align:center}
.ylYt b{color:#E5484D;font-weight:700}
.ylPi{padding:12px 16px 4px}
.ylPi h3{margin:0;font:700 17px/1.55 var(--fd);color:var(--tx)}
.ylPm{display:flex;align-items:center;gap:10px;margin-top:12px;border:0;background:none;padding:0;width:100%;text-align:right;color:var(--tx)}
.ylPm .ylAv{width:40px;height:40px;margin:0;font-size:14px;flex:none}
.ylPm div{flex:1;min-width:0}
.ylPm b{display:block;font:700 14px var(--fb)}
.ylPm small{font:500 12px var(--fb);color:var(--mut)}
.ylPm>svg{color:var(--mut);transform:scaleX(-1)}
#ylPl .ylList{padding:0 16px}
#ylPl .ylH{margin:20px 16px 10px}
.ylBlk{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,#2a2f3d,#0e1118);color:#fff}
.ylBlk b{font:800 15px var(--fd)}.ylBlk span{font:500 12.5px/1.7 var(--fb);color:rgba(255,255,255,.75);max-width:320px}
.ylBlk div{display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;justify-content:center}
.ylBlk button{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:#fff;font:700 13px var(--fd)}
.ylBlk button.pr{background:#FF0033;border-color:#FF0033}.ylBlk button svg{width:18px;height:18px}
.ylNx{position:absolute;inset:auto 12px 12px auto;z-index:4;padding:8px 12px;border-radius:12px;background:rgba(0,0,0,.78);color:#fff;font:600 12px var(--fb);max-width:70%;pointer-events:none}
@media (prefers-reduced-motion:reduce){#ylPg,#ylPg *,#ylPl{animation:none!important;transition:none!important}}
`; document.head.appendChild(st);

/* ---------- البيانات (IndexedDB) ---------- */
function idb(){return new Promise((ok,no)=>{try{const r=indexedDB.open("basma_ytl",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);}catch(e){no(e);}});}
async function dbGet(k){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction("kv").objectStore("kv").get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null);});}catch(e){return null;}}
async function dbSet(k,v){try{const d=await idb();await new Promise(ok=>{const t=d.transaction("kv","readwrite");t.objectStore("kv").put(v,k);t.oncomplete=ok;t.onerror=ok;});}catch(e){}}

let L=null, IX=null, POS={}, CHPL={}, PLIX=null, busy=false, err="";
function index(){ if(!L) return; if(!Array.isArray(L.pl)) L.pl=[];
  IX=L.it.map(x=>norm(x[1]+" "+((L.ch[x[2]]||[])[1]||"")));
  POS={}; L.it.forEach((x,i)=>{POS[x[0]]=i;});
  CHPL={}; L.pl.forEach((p,k)=>{(CHPL[p[0]]=CHPL[p[0]]||[]).push(k);});
  PLIX=L.pl.map(p=>norm(p[1]));
}
async function sync(force){
  if(busy) return; busy=true;
  try{
    if(!L){ const c=await dbGet("lib"); if(c&&Array.isArray(c.it)){ L=c; index(); render(); } }
    const last=+ls("basma_ylchk")||0;
    if(!force && L && Date.now()-last<20*60000) return;
    const m=await (await fetch(API+"/ytlib/v",{cache:"no-store"})).json();
    ls("basma_ylchk",String(Date.now()));
    if(m&&m.v&&(!L||L.v!==m.v)){
      const r=await fetch(API+"/ytlib"); if(!r.ok) throw new Error("http "+r.status);
      const j=await r.json(); if(j&&Array.isArray(j.it)){ L=j; index(); await dbSet("lib",j); }
    }
    err="";
  }catch(e){ if(!L) err=navigator.onLine===false?"off":"wait"; }
  finally{ busy=false; render(); }
}

/* ---------- المشاهدة: وين وقفت بكل فيديو ---------- */
let WP=lj("basma_ylpos",{});           // {id:[ثانية, المدة]}
function wpSave(){ const k=Object.keys(WP); if(k.length>400){ k.slice(0,k.length-400).forEach(x=>delete WP[x]); } ls("basma_ylpos",JSON.stringify(WP)); }
const wpPct=id=>{const w=WP[id];return w&&w[1]?Math.min(1,w[0]/w[1]):0;};
const done=id=>wpPct(id)>=.92;
const hist=()=>lj("basma_ylh",[]);
function pushHist(id){const h=hist().filter(x=>x!==id);h.unshift(id);ls("basma_ylh",JSON.stringify(h.slice(0,40)));}

/* ---------- الحالة والتنقل ---------- */
const S={q:"",br:ls("basma_ylbr")==="2"?2:1,sj:"all",n:30};
let V={v:"home"};          // home | ch{c,tab,q,old} | pl{p}
let NAV=[];                // مكدس الصفحات (للرجوع)

function ago(d){ if(!d) return ""; const s=String(d), t=Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8)), n=Math.floor((Date.now()-t)/864e5);
  if(n<1) return "اليوم"; if(n<2) return "أمس"; if(n<7) return "قبل "+ar(n)+" أيام"; if(n<30){const w=Math.floor(n/7);return w===1?"قبل أسبوع":w===2?"قبل أسبوعين":"قبل "+ar(w)+" أسابيع";}
  if(n<365){const m=Math.floor(n/30);return m===1?"قبل شهر":m===2?"قبل شهرين":"قبل "+ar(m)+" "+(m<=10?"أشهر":"شهر");}
  const y=Math.floor(n/365); return y===1?"قبل سنة":y===2?"قبل سنتين":"قبل "+ar(y)+" سنوات"; }
const inBr=x=>x[5]===0||x[5]===S.br;
const chSj=ci=>{const c=L.ch[ci];return c?c[2]:-1;};
const inSj=x=>S.sj==="all"||(x[4]===S.sj&&(chSj(x[2])===S.sj||chSj(x[2])<0));
const thumb=id=>"https://i.ytimg.com/vi/"+encodeURIComponent(id)+"/mqdefault.jpg";
function avH(ci){ const c=L.ch[ci]||[], m=sjOf(c[2]), t=(String(c[1]||"").replace(/^(ال)?(استاذ|أستاذ|الأستاذ|الاستاذ|أ\.|د\.|الدكتور|دكتور|ست|الست|مس)\s*/,"")||"؟").trim()[0]||"؟";
  return '<span class="ylAv" style="--c:'+m[1]+'">'+esc(t)+(c[4]?'<img loading="lazy" referrerpolicy="no-referrer" src="'+esc(c[4])+'" alt="" onerror="this.remove()">':"")+'</span>'; }
function vH(i,o){ o=o||{}; const x=L.it[i], m=sjOf(x[4]), c=L.ch[x[2]]||[], p=wpPct(x[0]);
  return '<button class="ylV'+(o.cur?" cur":"")+'" type="button" data-i="'+i+'"'+(o.k!=null?' data-k="'+o.k+'"':"")+'>'+(o.no?'<span class="ylNo">'+ar(o.no)+'</span>':"")
   +'<span class="ylTh"><img loading="lazy" alt="" onerror="this.style.opacity=0" src="'+thumb(x[0])+'">'+(p>.02?'<u style="width:'+Math.round(p*100)+'%"></u>':'')+(p>=.92?'<s>'+ICO.check+'شفته</s>':'')+'<em>'+ICO.play+'</em></span>'
   +'<span class="ylVx"><b>'+esc(x[1])+'</b><p>'+(o.noch?"":esc(c[1]||"")+(x[3]?' · ':''))+(x[3]?ago(x[3]):"")+'</p>'+(o.nosj?"":'<span class="ylB" style="--c:'+m[1]+'">'+esc(m[0])+'</span>')+'</span></button>'; }
function plCard(k){ const p=L.pl[k], f=p[2][0], dn=p[2].filter(i=>done(L.it[i][0])).length;
  return '<button class="ylP" type="button" data-p="'+k+'"><span class="ylPc"><span><img loading="lazy" alt="" onerror="this.style.opacity=0" src="'+(f!=null?thumb(L.it[f][0]):"")+'"><i>'+ICO.list+ar(p[2].length)+' فيديو</i>'+(dn?'<u style="width:'+Math.round(dn/p[2].length*100)+'%"></u>':'')+'</span></span><b>'+esc(p[1])+'</b><small>'+esc((L.ch[p[0]]||[])[1]||"")+'</small></button>'; }

function results(){
  const toks=norm(S.q).split(" ").filter(Boolean), out=[];
  for(let i=0;i<L.it.length;i++){ const x=L.it[i];
    if(!inBr(x)) continue;
    if(!inSj(x)) continue;
    if(toks.length){ const t=IX[i]; let ok=true; for(const k of toks) if(t.indexOf(k)<0){ok=false;break;} if(!ok) continue; }
    out.push(i);
  }
  if(toks.length>1){ const ph=toks.join(" "); out.sort((a,b)=>(IX[b].indexOf(ph)>=0)-(IX[a].indexOf(ph)>=0)||L.it[b][3]-L.it[a][3]); }
  return out;
}

/* ---------- الصفحة ---------- */
let pg=null;
function build(){
  pg=document.createElement("div"); pg.id="ylPg"; pg.className="hide";
  pg.innerHTML='<div class="ylTop"><button type="button" id="ylBk" aria-label="رجوع">'+ICO.back+'</button><b id="ylTt">يوتيوب السادس</b></div><div class="ylIn" id="ylIn"></div>';
  document.body.appendChild(pg);
  $("ylBk").onclick=()=>goBack();
  $("ylIn").addEventListener("click",onClick);
  $("ylIn").addEventListener("input",onInput);
}
let qT=0;
function onInput(e){
  const t=e.target;
  if(t.id==="ylQ"){ clearTimeout(qT); qT=setTimeout(()=>{ S.q=t.value.trim(); S.n=30; drawBody(); $("ylX").classList.toggle("hide",!S.q); },120); }
  if(t.id==="ylCq"){ clearTimeout(qT); qT=setTimeout(()=>{ V.q=t.value.trim(); V.n=40; drawBody(); },120); }
}
function onClick(e){
  const g=s=>e.target.closest(s);
  let b;
  if((b=g(".ylV"))){ const k=b.dataset.k; if(V.v==="pl" && k!=null) plPlay(V.p,+k); else play(+b.dataset.i, null); return; }
  if((b=g(".ylP"))){ nav({v:"pl",p:+b.dataset.p}); return; }
  if((b=g(".ylT"))){ nav({v:"ch",c:+b.dataset.c,tab:"v",q:"",old:false,n:40}); return; }
  if((b=g("#ylBr button"))){ S.br=+b.dataset.b; ls("basma_ylbr",String(S.br)); S.sj="all"; S.n=30; vib(8); render(); return; }
  if((b=g("#ylSj button"))){ const v=b.dataset.s; S.sj=v==="all"?"all":+v; S.n=30; vib(8); render(); return; }
  if((b=g("#ylX"))){ $("ylQ").value=""; S.q=""; S.n=30; render(); $("ylQ").focus(); return; }
  if((b=g("#ylTabs button"))){ V.tab=b.dataset.t; vib(8); render(); return; }
  if((b=g("#ylSort"))){ V.old=!V.old; V.n=40; vib(8); drawBody(); return; }
  if((b=g("#ylMore"))){ if(V.v==="home") S.n+=30; else V.n=(V.n||40)+40; drawBody(); return; }
  if((b=g("#ylPa"))){ plPlay(V.p,0); return; }
  if((b=g("#ylPc"))){ plPlay(V.p,+b.dataset.k); return; }
}
function nav(v){ try{ V.scr=pg.scrollTop; }catch(e){} NAV.push(V); V=v; try{history.pushState({yl:NAV.length+1},"")}catch(e){} render(); pg.scrollTop=0; }
function goBack(){ if(history.state&&history.state.yl){ history.back(); } else close(); }
function close(){ if(pg) pg.classList.add("hide"); NAV=[]; V={v:"home"}; }

function render(){
  if(!pg||pg.classList.contains("hide")) return;
  const In=$("ylIn"); let h="";
  if(V.v==="home"){
    $("ylTt").textContent="يوتيوب السادس";
    h='<section class="ylHero"><div class="ylHt"><span class="ylHi">'+ICO.lib+'</span><div><b>شنو تريد تفهم اليوم؟</b><small id="ylSub">كل شروحات أساتذة السادس بمكان واحد</small></div></div>'
     +'<div class="ylS"><i>'+ICO.search+'</i><input id="ylQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="ابحث: قانون نيوتن، الخلية، المتسلسلات…" value="'+esc(S.q)+'"><button id="ylX" type="button" class="'+(S.q?"":"hide")+'" aria-label="مسح">'+ICO.x+'</button></div>'
     +'<div class="ylSeg" id="ylBr"><button type="button" data-b="1" class="'+(S.br===1?"on":"")+'">السادس العلمي</button><button type="button" data-b="2" class="'+(S.br===2?"on":"")+'">السادس الأدبي</button></div></section>'
     +'<div class="ylChips" id="ylSj"></div><div id="ylBody"></div>';
  } else if(V.v==="ch"){
    const c=L.ch[V.c]||[], m=sjOf(c[2]), nP=(CHPL[V.c]||[]).length;
    $("ylTt").textContent=c[1]||"";
    h='<section class="ylCh" style="--c:'+m[1]+'">'+avH(V.c)+'<h2>'+esc(c[1])+'</h2><p>'+arN(c[5]||0)+' فيديو'+(nP?' · '+ar(nP)+' قائمة تشغيل':'')+'</p><span class="ylB" style="--c:'+m[1]+'">'+esc(m[0])+'</span></section>'
     +(nP?'<div class="ylTabs" id="ylTabs"><button type="button" data-t="v" class="'+(V.tab==="v"?"on":"")+'">الفيديوهات</button><button type="button" data-t="p" class="'+(V.tab==="p"?"on":"")+'">قوائم التشغيل</button></div>':'')
     +(V.tab==="v"||!nP?'<div class="ylSm"><i>'+ICO.search+'</i><input id="ylCq" type="search" autocomplete="off" placeholder="ابحث بفيديوهات الأستاذ" value="'+esc(V.q||"")+'"></div>':'')
     +'<div id="ylBody"></div>';
  } else if(V.v==="pl"){
    const p=L.pl[V.p]; if(!p){ V={v:"home"}; return render(); }
    const c=L.ch[p[0]]||[], f=p[2][0], dn=p[2].filter(i=>done(L.it[i][0])).length;
    let k=p[2].findIndex(i=>!done(L.it[i][0])); if(k<0) k=0;
    $("ylTt").textContent=p[1];
    h='<section class="ylPH"><div class="cv"><img alt="" src="'+(f!=null?thumb(L.it[f][0]).replace("mqdefault","hqdefault"):"")+'" onerror="this.style.opacity=0"><div><b>'+esc(p[1])+'</b><small>'+esc(c[1]||"")+' · '+ar(p[2].length)+' فيديو</small></div></div>'
     +'<div class="bt"><button class="pr" type="button" id="'+(dn&&k>0?"ylPc":"ylPa")+'" data-k="'+k+'">'+ICO.play+(dn&&k>0?'كمّل من الفيديو '+ar(k+1):'شغّل القائمة')+'</button>'+(dn&&k>0?'<button class="sc" type="button" id="ylPa">من البداية</button>':'')+'</div>'
     +(dn?'<div class="pg"><i style="width:'+Math.round(dn/p[2].length*100)+'%"></i></div>':'')+'</section><div class="ylH"><b>الفيديوهات</b><small>'+(dn?'شفت '+ar(dn)+' من '+ar(p[2].length):ar(p[2].length))+'</small></div><div id="ylBody"></div>';
  }
  In.innerHTML=h;
  drawBody();
}
function chipsDraw(){
  const have=new Set(); L.it.forEach(x=>{ if(inBr(x)&&(chSj(x[2])===x[4]||chSj(x[2])<0)) have.add(x[4]); });
  const list=BR_SJ[S.br].filter(s=>have.has(s)); if(have.has(-1)) list.push(-1);
  if(S.sj!=="all" && !list.includes(S.sj)) S.sj="all";
  $("ylSj").innerHTML='<button class="ylChip'+(S.sj==="all"?" on":"")+'" data-s="all" type="button">الكل</button>'+list.map(s=>{const m=sjOf(s);return '<button class="ylChip'+(S.sj===s?" on":"")+'" data-s="'+s+'" type="button" style="--c:'+m[1]+'"><i></i>'+esc(m[0])+'</button>';}).join("");
}
function more(n,shown){ return n>shown?'<button class="ylMore" id="ylMore" type="button">عرض المزيد ('+arN(n-shown)+')</button>':''; }
function drawBody(){
  const B=$("ylBody"); if(!B) return;
  if(!L){
    if($("ylSj")) $("ylSj").innerHTML="";
    if(err==="off") B.innerHTML='<div class="ylEm"><i>'+ICO.wifi+'</i><b>ما اكو انترنت</b>أول مرة تحتاج نت حتى تنزل المكتبة، وبعدها البحث يشتغل حتى بلا نت.</div>';
    else if(err) B.innerHTML='<div class="ylEm"><i>'+ICO.lib+'</i><b>المكتبة دا تتجهز</b>دا نجمع فيديوهات الأساتذة، ارجعلها بعد شوية.</div>';
    else B.innerHTML='<div class="ylList" style="margin-top:14px"><div class="ylSk"></div><div class="ylSk"></div><div class="ylSk"></div></div>';
    return;
  }
  let h="";
  if(V.v==="home"){
    chipsDraw();
    const vis=L.it.filter(inBr), chs=new Set(vis.map(x=>x[2]));
    if($("ylSub")) $("ylSub").textContent=arN(vis.length)+" فيديو من "+ar(chs.size)+" "+(chs.size>10||chs.size<3?"أستاذ":"أساتذة");
    const R=results();
    if(!S.q){
      const T=[...chs].filter(ci=>S.sj==="all"||chSj(ci)===S.sj||(chSj(ci)<0&&L.it.some(x=>x[2]===ci&&x[4]===S.sj&&inBr(x)))).sort((a,b)=>(L.ch[b][5]||0)-(L.ch[a][5]||0));
      if(T.length) h+='<div class="ylH"><b>الأساتذة</b><small>اضغط على أستاذ حتى تشوف قناته</small></div><div class="ylTch">'+T.map(ci=>{const c=L.ch[ci];return '<button class="ylT" type="button" data-c="'+ci+'">'+avH(ci)+'<span class="ylTn">'+esc(c[1])+'</span><small>'+esc(sjOf(c[2])[0])+'</small></button>';}).join("")+'</div>';
      const HV=hist().map(id=>POS[id]).filter(i=>i!==undefined && inBr(L.it[i]) && inSj(L.it[i]) && !done(L.it[i][0])).slice(0,4);
      if(HV.length) h+='<div class="ylH"><b>كمّل المشاهدة</b></div><div class="ylList">'+HV.map(i=>vH(i)).join("")+'</div>';
      h+='<div class="ylH"><b>أحدث الفيديوهات</b><small>'+arN(R.length)+'</small></div>';
    } else {
      const toks=norm(S.q).split(" ").filter(Boolean);
      const P=[]; for(let k=0;k<L.pl.length&&P.length<6;k++){ const t=PLIX[k]; if(toks.every(z=>t.indexOf(z)>=0)) P.push(k); }
      if(P.length) h+='<div class="ylH"><b>قوائم تشغيل</b></div><div class="ylPls">'+P.map(plCard).join("")+'</div>';
      h+='<div class="ylH"><b>الفيديوهات</b><small>'+arN(R.length)+'</small></div>';
    }
    if(!R.length) h+='<div class="ylEm"><i>'+ICO.search+'</i><b>ما لگينا شي</b>جرّب كلمة أقصر أو ثانية، أو اختار «الكل».</div>';
    else h+='<div class="ylList">'+R.slice(0,S.n).map(i=>vH(i)).join("")+'</div>'+more(R.length,S.n);
  } else if(V.v==="ch"){
    const nP=(CHPL[V.c]||[]).length;
    if(V.tab==="p" && nP){
      h='<div class="ylPls" style="margin-top:14px">'+CHPL[V.c].map(plCard).join("")+'</div>';
    } else {
      const toks=norm(V.q||"").split(" ").filter(Boolean); let R=[];
      for(let i=0;i<L.it.length;i++){ if(L.it[i][2]!==V.c) continue; if(toks.length){ const t=IX[i]; if(!toks.every(z=>t.indexOf(z)>=0)) continue; } R.push(i); }
      if(V.old) R.reverse();
      h='<div class="ylH"><b>'+(toks.length?"النتائج":"كل الفيديوهات")+'</b><button class="ylChip" id="ylSort" type="button" style="height:32px">'+ICO.sort+(V.old?"الأقدم أول":"الأحدث أول")+'</button></div>';
      if(!R.length) h+='<div class="ylEm"><i>'+ICO.search+'</i><b>ما لگينا شي</b>جرّب كلمة ثانية.</div>';
      else h+='<div class="ylList">'+R.slice(0,V.n||40).map(i=>vH(i,{noch:1})).join("")+'</div>'+more(R.length,V.n||40);
    }
  } else if(V.v==="pl"){
    const p=L.pl[V.p];
    h='<div class="ylList">'+p[2].slice(0,V.n||60).map((i,k)=>vH(i,{no:k+1,k,noch:1,nosj:1})).join("")+'</div>'+more(p[2].length,V.n||60);
  }
  B.innerHTML=h;
  const mo=$("ylMore"); if(mo && "IntersectionObserver" in window){ const io=new IntersectionObserver(e=>{ if(e[0].isIntersecting){ io.disconnect(); mo.click(); } },{rootMargin:"300px"}); io.observe(mo); }
}

/* ---------- المشغّل ---------- */
let P=null;                 // {i, q:[...indices] | null, k, rate}
const RATES=[1,1.25,1.5,1.75,2,0.75];
let LAND=null, PEND=null, lastSave=0, endT=0;
function post(func,args){ try{ const f=$("ylIf"); f&&f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:"command",func,args:args||[],id:1,channel:"widget"}),"*"); }catch(e){} }
function listen(){ const f=$("ylIf"); if(!f) return; let n=0; const t=setInterval(()=>{ n++; try{ f.contentWindow.postMessage(JSON.stringify({event:"listening",id:1,channel:"widget"}),"*"); }catch(e){} if(n>12||!$("ylIf")) clearInterval(t); },400); }
window.addEventListener("message",e=>{
  if(!P||!/^https:\/\/(www\.)?youtube(-nocookie)?\.com$/.test(e.origin)) return;
  let d; try{ d=typeof e.data==="string"?JSON.parse(e.data):e.data; }catch(_){ return; }
  if(!d||!d.event) return;
  const id=(L.it[P.i]||[])[0]; if(!id) return;
  if(d.event==="onReady" && P.rate!==1) post("setPlaybackRate",[P.rate]);
  const info=d.info||{};
  if(d.event==="infoDelivery"){
    if(typeof info.currentTime==="number"){ P.t=info.currentTime; }
    if(typeof info.duration==="number" && info.duration>0) P.d=info.duration;
    if(P.d && P.t!=null && Date.now()-lastSave>4000){ lastSave=Date.now(); WP[id]=[Math.round(P.t),Math.round(P.d)]; wpSave(); }
    if(info.playerState===0) ended();
  }
  if(d.event==="onStateChange" && d.info===0) ended();
  /* صاحب الفيديو مانع تشغيله داخل التطبيقات (101/150/152/153) أو الفيديو محذوف/خاص (100) */
  if(d.event==="onError") blocked(id, +d.info);
});
function openYT(id){ const u="https://www.youtube.com/watch?v="+encodeURIComponent(id);
  try{ if(window.BasmaNative&&BasmaNative.openUrl){ BasmaNative.openUrl(u); return; } }catch(e){}
  const w=window.open(u,"_blank","noopener"); if(!w) location.href=u; }
function blocked(id,code){ const fr=$("ylFr"); if(!fr||fr.querySelector(".ylBlk")) return;
  const gone=code===100, hasNx=P&&P.q&&P.k<P.q.length-1;
  const b=document.createElement("div"); b.className="ylBlk";
  b.innerHTML='<b>'+(gone?"هذا الفيديو انحذف أو صار خاص":"صاحب الفيديو ما يسمح يشتغل داخل التطبيقات")+'</b>'
   +'<span>'+(gone?"ما نكدر نشغله، جرّب الدرس اللي بعده.":"تكدر تشوفه على تطبيق يوتيوب مباشرة، وترجع لبصمة بعدها.")+'</span>'
   +'<div>'+(gone?'':'<button type="button" class="pr" data-b="yt">'+ICO.yt+'افتح على يوتيوب</button>')+(hasNx?'<button type="button" data-b="nx">الدرس اللي بعده</button>':'')+'</div>';
  b.onclick=e=>{ const t=e.target.closest("button"); if(!t) return; if(t.dataset.b==="yt") openYT(id); if(t.dataset.b==="nx"){ b.remove(); step(1); } };
  fr.appendChild(b); }
function ended(){
  const id=(L.it[P.i]||[])[0]; if(!id||Date.now()-endT<3000) return; endT=Date.now();
  if(P.d){ WP[id]=[Math.round(P.d),Math.round(P.d)]; wpSave(); }
  if(P.q && P.k<P.q.length-1){
    const n=L.it[P.q[P.k+1]]; const fr=$("ylFr"); if(!fr) return;
    const t=document.createElement("div"); t.className="ylNx"; t.textContent="التالي: "+n[1]; fr.appendChild(t);
    setTimeout(()=>{ t.remove(); if(P) step(1); },1800);
  }
}
function src(id,start){ return "https://www.youtube.com/embed/"+encodeURIComponent(id)+"?autoplay=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&enablejsapi=1&fs="+(NATIVE?0:1)+(start?"&start="+start:"")+"&origin="+encodeURIComponent(location.origin); }
function resumeAt(id){ const w=WP[id]; return w&&w[1]&&w[0]>15&&w[0]<w[1]-20?w[0]:0; }
function play(i,q,k){
  const x=L.it[i]; if(!x) return;
  pushHist(x[0]); vib(10);
  let o=$("ylPl"); const first=!o;
  if(first){ o=document.createElement("div"); o.id="ylPl"; document.body.appendChild(o); try{history.pushState({yl:(history.state&&history.state.yl)||1,ply:1},"")}catch(e){} }
  P={i,q:q||null,k:k||0,rate:(P&&P.rate)||1,t:0,d:0};
  o.innerHTML='<div class="ylPh"><button type="button" id="ylPb" aria-label="رجوع">'+ICO.back+'</button><b id="ylPhT"></b></div>'
   +'<div class="ylFr" id="ylFr"><iframe id="ylIf" src="'+src(x[0],resumeAt(x[0]))+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="فيديو"></iframe><button type="button" class="ylLx" id="ylLx" aria-label="رجوع للوضع العادي">'+ICO.exit+'</button></div>'
   +'<div class="ylCt" id="ylCt"></div><div id="ylPd"></div>';
  $("ylPb").onclick=()=>plClose();
  $("ylLx").onclick=()=>land(false);
  $("ylIf").addEventListener("load",listen);
  $("ylCt").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; const a=b.dataset.a;
    if(a==="land") land(true);
    if(a==="next") step(1);
    if(a==="prev") step(-1);
    if(a==="rate"){ P.rate=RATES[(RATES.indexOf(P.rate)+1)%RATES.length]; post("setPlaybackRate",[P.rate]); vib(8); ctDraw(); }
    if(a==="back10"){ post("seekTo",[Math.max(0,(P.t||0)-10),true]); vib(8); }
    if(a==="fwd10"){ post("seekTo",[(P.t||0)+10,true]); vib(8); } };
  $("ylPd").onclick=e=>{ const v=e.target.closest(".ylV"); if(v){ const k=v.dataset.k; if(P.q&&k!=null){ P.k=+k; load(P.q[P.k]); } else play(+v.dataset.i,null); return; }
    if(e.target.closest("#ylPch")){ const ci=L.it[P.i][2]; PEND={v:"ch",c:ci,tab:"v",q:"",old:false,n:40}; if(history.state&&history.state.ply) plClose(); else { plClose(true); const v=PEND; PEND=null; nav(v); } } };
  info(); o.scrollTop=0;
}
function load(i){ // يبدّل الفيديو بنفس المشغّل (حتى يشتغل تلقائي بدون ضغطة)
  const x=L.it[i]; if(!x) return; P.i=i; P.t=0; P.d=0; pushHist(x[0]); const bk=document.querySelector("#ylFr .ylBlk"); bk&&bk.remove();
  post("cueVideoById",[{videoId:x[0],startSeconds:resumeAt(x[0])}]);   // بدون تشغيل تلقائي: الطالب يدوس تشغيل حتى تنحسب المشاهدة للأستاذ
  setTimeout(()=>{ if(P&&P.rate!==1) post("setPlaybackRate",[P.rate]); },1200);
  info(); const o=$("ylPl"); if(o) o.scrollTo({top:0,behavior:"smooth"});
}
function step(d){ if(!P||!P.q) return; const k=P.k+d; if(k<0||k>=P.q.length) return; P.k=k; load(P.q[k]); }
function ctDraw(){ const q=P.q;
  $("ylCt").innerHTML=(q?'<button type="button" data-a="prev"'+(P.k<=0?" disabled":"")+'>'+ICO.next+'السابق</button><button type="button" data-a="next"'+(P.k>=q.length-1?" disabled":"")+'>التالي'+ICO.prev+'</button>':'')
   +'<button type="button" data-a="land" class="hot">'+ICO.rot+'قلب الشاشة</button>'
   +'<button type="button" data-a="rate">'+ICO.speed+'السرعة '+ar(P.rate)+'×</button>'
   +'<button type="button" data-a="back10">رجوع ١٠ ث</button><button type="button" data-a="fwd10">قدّام ١٠ ث</button>'; }
function info(){
  const x=L.it[P.i], c=L.ch[x[2]]||[], m=sjOf(x[4]);
  $("ylPhT").textContent=P.q?(L.pl.find(p=>p[2]===P.q)||[0,""])[1]||c[1]:(c[1]||"");
  ctDraw();
  let h='<div class="ylPi"><h3>'+esc(x[1])+'</h3><span class="ylB" style="--c:'+m[1]+'">'+esc(m[0])+'</span>'
   +'<button class="ylPm" type="button" id="ylPch">'+avH(x[2])+'<div><b>'+esc(c[1]||"")+'</b><small>'+(x[3]?ago(x[3])+' · ':'')+'اضغط حتى تشوف القناة</small></div>'+ICO.back+'</button></div>';
  if(P.q){
    h+='<div class="ylH"><b>قائمة التشغيل</b><small>'+ar(P.k+1)+' / '+ar(P.q.length)+'</small></div><div class="ylList">'+P.q.map((i,k)=>vH(i,{no:k+1,k,cur:k===P.k,noch:1,nosj:1})).join("")+'</div>';
  } else {
    const more=[]; for(let k=0;k<L.it.length&&more.length<20;k++){ const y=L.it[k]; if(k!==P.i && y[2]===x[2] && y[4]===x[4]) more.push(k); }
    if(more.length<8) for(let k=0;k<L.it.length&&more.length<20;k++){ const y=L.it[k]; if(k!==P.i && y[2]!==x[2] && y[4]===x[4] && x[4]>=0 && inBr(y) && !more.includes(k)) more.push(k); }
    const pls=(CHPL[x[2]]||[]).filter(k=>L.pl[k][2].includes(P.i));
    if(pls.length) h+='<div class="ylH"><b>موجود بقائمة تشغيل</b></div><div class="ylPls" style="padding:0 16px">'+pls.slice(0,4).map(plCard).join("")+'</div>';
    if(more.length) h+='<div class="ylH"><b>'+(L.it[more[0]][2]===x[2]?"من نفس الأستاذ":"فيديوهات مشابهة")+'</b></div><div class="ylList">'+more.map(k=>vH(k)).join("")+'</div>';
  }
  $("ylPd").innerHTML=h;
  $("ylPd").querySelectorAll(".ylP").forEach(b=>b.onclick=ev=>{ ev.stopPropagation(); const k=+b.dataset.p; const ix=L.pl[k][2].indexOf(P.i); P.q=L.pl[k][2]; P.k=Math.max(0,ix); info(); });
  const cur=$("ylPd").querySelector(".ylV.cur"); if(cur) setTimeout(()=>{ try{ cur.scrollIntoView({block:"nearest"}); }catch(e){} },50);
}
function plPlay(pk,k){ const p=L.pl[pk]; if(!p||!p[2].length) return; k=Math.max(0,Math.min(k||0,p[2].length-1)); play(p[2][k],p[2],k); }
function plClose(fromPop){ const o=$("ylPl"); if(!o) return;
  if(!fromPop && history.state && history.state.ply){ try{history.back();return;}catch(e){} }
  if(LAND) land(false,true);
  if(P&&P.d&&P.t!=null){ const id=(L.it[P.i]||[])[0]; if(id){ WP[id]=[Math.round(P.t),Math.round(P.d)]; wpSave(); } }
  o.remove(); P=null; render(); }

/* قلب الشاشة: ملء الشاشة بالعرض (وإذا ما يدعمه الجهاز نقلب المشغّل نفسه) */
async function land(on,fromPop){
  const fr=$("ylFr"); if(!fr) return;
  if(on){
    if(LAND) return;
    let ok=false;
    if(!NATIVE && fr.requestFullscreen && screen.orientation && screen.orientation.lock && innerWidth<innerHeight){
      try{ await fr.requestFullscreen({navigationUI:"hide"}); await screen.orientation.lock("landscape"); ok=true; }
      catch(e){ try{ if(document.fullscreenElement) await document.exitFullscreen(); }catch(_){} }
    } else if(!NATIVE && fr.requestFullscreen && innerWidth>=innerHeight){ try{ await fr.requestFullscreen(); ok=true; }catch(e){} }
    if(!ok){ fr.classList.add("land"); document.documentElement.style.overflow="hidden"; }
    LAND=ok?"fs":"css"; vib(12);
    try{ history.pushState({yl:(history.state&&history.state.yl)||1,ply:1,land:1},""); }catch(e){}
  } else {
    if(!LAND) return;
    const was=LAND; LAND=null;
    if(was==="fs"){ try{ screen.orientation.unlock&&screen.orientation.unlock(); }catch(e){} try{ if(document.fullscreenElement) await document.exitFullscreen(); }catch(e){} }
    fr.classList.remove("land"); document.documentElement.style.overflow="";
    if(!fromPop && history.state && history.state.land){ try{ history.back(); }catch(e){} }
  }
}
document.addEventListener("fullscreenchange",()=>{ if(!document.fullscreenElement && LAND==="fs") land(false); });

/* زر الرجوع (الموبايل والمتصفح) */
window.addEventListener("popstate",()=>{
  const s=history.state||{};
  if(LAND && !s.land){ land(false,true); return; }
  if($("ylPl") && !s.ply){ plClose(true); if(PEND){ const v=PEND; PEND=null; nav(v); return; } }
  if(!pg||pg.classList.contains("hide")) return;
  if($("ylPl")) return;
  const d=s.yl||0;
  if(!d){ close(); return; }
  if(d<=NAV.length){ while(NAV.length>=d){ V=NAV.pop(); } render(); const y=V.scr||0; pg.scrollTop=y; requestAnimationFrame(()=>pg.scrollTop=y); setTimeout(()=>pg.scrollTop=y,250); }
});

window.ylOpen=()=>{ if(!pg) build(); NAV=[]; V={v:"home"}; pg.classList.remove("hide"); try{history.pushState({yl:1},"")}catch(e){} render(); pg.scrollTop=0; sync(false); };
})();
