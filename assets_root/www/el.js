/* دفتر الأخطاء v2 — تصميم كامل جديد:
   هيرو بحلقة إتقان، نقاط الضعف حسب المادة، مراجعة بطاقات (قلب + سحب)، كروت مقارنة، وملف PDF بثيم دفتر المهام. */
(function(){
"use strict";
const $=i=>document.getElementById(i);
const K="basma_el"; let D;
function load(){try{D=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){D={}} D.it=D.it||[]; D.f=D.f||"all"; D.tab=D.tab||"r";}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=t=>String(t||"").replace(/[ً-ْـ\s]+/g," ").trim();
const ar=n=>String(n).replace(/\d/g,d=>d);
function ago(ts){const d=Math.floor((Date.now()-ts)/864e5); if(d<=0) return "اليوم"; if(d===1) return "أمس"; if(d<7) return "قبل "+ar(d)+" أيام"; try{return new Date(ts).toLocaleDateString("ar-IQ-u-nu-latn",{day:"numeric",month:"short"})}catch(e){return ""}}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* هوية كل مادة: لون + اختصار */
const SUBS=[["الأحياء","أح","#22A06B"],["الكيمياء","كي","#8E6CEF"],["الفيزياء","في","#2F80ED"],["الرياضيات","ري","#F2994A"],["العربية","عر","#E5484D"],["الإسلامية","إس","#12A594"],["الإنكليزية","En","#5B6CF0"],["الانكليزية","En","#5B6CF0"]];
function sm(s){s=String(s||"");for(const x of SUBS) if(s.indexOf(x[0])>=0) return {ab:x[1],c:x[2]}; return {ab:(s.replace(/^ال/,"")[0]||"؟"),c:"#8A8F98"};}
const badgeH=s=>{const m=sm(s);return '<i class="eB" style="--c:'+m.c+'">'+esc(m.ab)+'</i>';};
const ICO={
 cards:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="15" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v12"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 undo:'<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
 bulb:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
 pen:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 rep:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>'
};
load();

/* ---------- التسجيل التلقائي ---------- */
window.elAns=function(q,ok,info){
  try{ if(!q||!q.q) return; load();
    const key=norm(q.q); let it=D.it.find(z=>z.k===key);
    const right=q.o?q.o[q.a]:(info&&info.ok)||"";
    if(!ok){
      if(it){ it.x=(it.x||1)+1; it.m=false; it.c=0; it.my=info&&info.my||it.my; it.t=Date.now(); }
      else { D.it.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),k:key,sub:(info&&info.sub)||"",src:(info&&info.src)||"",q:q.q,my:(info&&info.my)||"",ok:right,e:q.e||"",o:q.o||null,a:q.a,n:"",x:1,c:0,m:false,t:Date.now(),t0:Date.now()}); if(D.it.length>800) D.it.length=800; }
    } else if(it){ it.c=(it.c||0)+1; if(it.c>=2&&!it.m){ it.m=true; it.mt=Date.now(); } }
    save(); badge();
  }catch(e){}
};
function badge(){const b=$("elCntB");if(!b)return;const n=D.it.filter(x=>!x.m).length;b.textContent=n?ar(n):"";b.style.display=n?"":"none";}

/* ---------- CSS ---------- */
const st=document.createElement("style"); st.textContent=`
#elBox{--eR:#E5484D;--eG:#22A06B;--eRt:rgba(229,72,77,.10);--eGt:rgba(34,160,107,.11);padding-bottom:28px}
#elBox svg,#eRv svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#elBox .hide,#eRv .hide{display:none!important}
.eHero{position:relative;overflow:hidden;border-radius:28px;padding:20px 18px 16px;color:#fff;isolation:isolate;
 background:radial-gradient(120% 90% at 100% 0%,#FF6B6B 0%,rgba(255,107,107,0) 55%),radial-gradient(90% 80% at 0% 100%,#7A1E48 0%,rgba(122,30,72,0) 60%),linear-gradient(160deg,#C2273F,#5B1530);
 box-shadow:0 18px 40px -18px rgba(150,20,50,.65)}
.eHero::after{content:"";position:absolute;inset:0;z-index:-1;opacity:.13;background-image:repeating-linear-gradient(0deg,#fff 0 1px,transparent 1px 30px)}
.eHero::before{content:"";position:absolute;width:220px;height:220px;border-radius:50%;left:-70px;top:-90px;background:rgba(255,255,255,.07);z-index:-1}
.eHt{display:flex;align-items:center;gap:16px}
.eRing{position:relative;width:96px;height:96px;flex:none}
.eRing svg{width:96px!important;height:96px!important;transform:rotate(-90deg)}
.eRing circle{fill:none;stroke-width:9!important;stroke-linecap:round}
.eRing .eTr{stroke:rgba(255,255,255,.16)}
.eRing .ePr{stroke:url(#eGr);transition:stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)}
.eRing div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.eRing b{font:800 22px/1 var(--fd)}
.eRing small{font:500 10.5px var(--fb);opacity:.8;margin-top:3px}
.eHx small{font:600 11.5px var(--fb);letter-spacing:.3px;opacity:.75;text-transform:uppercase}
.eHx h3{margin:4px 0 4px;font:800 22px/1.3 var(--fd)}
.eHx h3 span{font-size:30px}
.eHx p{margin:0;font:400 12.5px/1.6 var(--fb);opacity:.82}
.eSt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}
.eSt div{background:rgba(255,255,255,.11);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:9px 8px;text-align:center;min-width:0}
.eSt b{display:block;font:800 16px/1.25 var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eSt span{font:500 10.5px var(--fb);opacity:.78}
.eActs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}
.eAct{position:relative;overflow:hidden;text-align:start;border:1px solid var(--hair);background:var(--card);color:var(--tx);border-radius:22px;padding:14px 14px 13px;box-shadow:var(--sh1);transition:transform .15s}
.eAct:active{transform:scale(.97)}
.eAct:disabled{opacity:.5}
.eAct i{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;margin-bottom:10px;color:#fff}
.eAct.a1 i{background:linear-gradient(135deg,#FF7A6B,#E5484D);box-shadow:0 8px 18px -8px #E5484D}
.eAct.a2 i{background:var(--grad);color:var(--onac);box-shadow:0 8px 18px -8px var(--ac)}
.eAct b{display:block;font:700 15px var(--fd)}
.eAct small{display:block;font:400 11.5px/1.5 var(--fb);color:var(--mut);margin-top:2px}
.eSec{margin:18px 2px 8px;display:flex;align-items:baseline;justify-content:space-between}
.eSec h4{margin:0;font:700 15px var(--fd);color:var(--tx)}
.eSec small{font:500 12px var(--fb);color:var(--mut)}
.eWk{background:var(--card);border:1px solid var(--hair);border-radius:22px;padding:6px;box-shadow:var(--sh1)}
.eWr{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:var(--tx);padding:8px;border-radius:15px;text-align:start;transition:background .15s}
.eWr.on{background:var(--card2)}
.eWr .eNm{width:76px;flex:none;font:600 13px var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eWr .eTk{flex:1;height:8px;border-radius:9px;background:var(--card2);overflow:hidden}
.eWr.on .eTk{background:var(--card)}
.eWr .eTk u{display:block;height:100%;border-radius:9px;background:var(--c);transform-origin:right;animation:eGrow .8s cubic-bezier(.2,.8,.2,1) both}
.eWr em{font:700 13px var(--fd);font-style:normal;min-width:22px;text-align:center;color:var(--mut)}
@keyframes eGrow{from{transform:scaleX(0)}}
.eB{--c:#888;display:inline-grid;place-items:center;flex:none;width:30px;height:30px;border-radius:10px;font:800 12px var(--fd);font-style:normal;color:var(--c);background:color-mix(in srgb,var(--c) 15%,transparent)}
.eTb{display:flex;align-items:center;gap:8px;margin:18px 0 10px;position:sticky;top:0;z-index:3;padding:6px 0;background:var(--bg)}
.eSeg{position:relative;flex:1;display:grid;grid-template-columns:1fr 1fr;background:var(--card2);border-radius:15px;padding:4px}
.eSeg button{position:relative;z-index:1;border:0;background:none;color:var(--mut);font:600 13.5px var(--fd);padding:9px 4px;border-radius:11px;transition:color .2s}
.eSeg button.on{color:var(--tx)}
.eSeg button em{font-style:normal;font-size:11.5px;margin-inline-start:4px;padding:1px 7px;border-radius:9px;background:var(--hair)}
.eSeg .eInd{position:absolute;top:4px;bottom:4px;width:calc(50% - 4px);right:4px;background:var(--card);border-radius:11px;box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .3s cubic-bezier(.3,.9,.3,1)}
.eSeg.t2 .eInd{transform:translateX(-100%)}
.eFab{flex:none;width:46px;height:46px;border-radius:15px;border:0;display:grid;place-items:center;background:var(--tx);color:var(--bg);box-shadow:var(--sh1)}
.eFl{display:flex;align-items:center;gap:8px;margin:-2px 0 10px;font:500 12.5px var(--fb);color:var(--mut)}
.eFl button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--hair);background:var(--card);color:var(--tx);border-radius:99px;padding:4px 6px 4px 12px;font:600 12.5px var(--fd)}
.eFl button svg{width:14px!important;height:14px!important}
.eC{position:relative;background:var(--card);border:1px solid var(--hair);border-radius:22px;padding:14px 14px 12px;margin-bottom:12px;box-shadow:var(--sh1);overflow:hidden;animation:eUp .45s cubic-bezier(.2,.8,.2,1) both;transition:transform .35s,opacity .35s,max-height .4s,margin .4s,padding .4s}
.eC::before{content:"";position:absolute;inset-block:16px;inset-inline-start:0;width:3.5px;border-radius:0 4px 4px 0;background:var(--c)}
.eC.out{transform:translateX(-30px) scale(.96);opacity:0}
@keyframes eUp{from{opacity:0;transform:translateY(14px)}}
.eCh{display:flex;align-items:center;gap:9px;margin-bottom:9px}
.eCh .eMt{flex:1;min-width:0;font:600 12.5px var(--fd);color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eCh .eMt small{display:block;font:400 11px var(--fb);color:var(--mut)}
.eX2{flex:none;display:inline-flex;align-items:center;gap:3px;font:700 11px var(--fd);color:var(--eR);background:var(--eRt);padding:3px 8px;border-radius:99px}
.eX2 svg{width:12px!important;height:12px!important}
.eQ{font:700 16px/1.65 var(--fd);color:var(--tx);margin:0 0 10px}
.eCmp{display:grid;gap:6px}
.eCmp>div{display:flex;gap:9px;align-items:flex-start;border-radius:14px;padding:9px 11px}
.eCmp i{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;color:#fff;margin-top:2px}
.eCmp i svg{width:12px!important;height:12px!important;stroke-width:3!important}
.eCmp small{display:block;font:600 10.5px var(--fb);opacity:.75;margin-bottom:1px}
.eCmp span{font:500 14.5px/1.55 var(--fb)}
.eCmp .eW{background:var(--eRt);color:var(--eR)}.eCmp .eW i{background:var(--eR)}.eCmp .eW span{text-decoration:line-through;text-decoration-thickness:1px;text-decoration-color:color-mix(in srgb,var(--eR) 55%,transparent)}
.eCmp .eRr{background:var(--eGt);color:var(--eG)}.eCmp .eRr i{background:var(--eG)}.eCmp .eRr span{font-weight:700}
.eEx{margin-top:8px;border-radius:14px;background:var(--card2)}
.eEx summary{list-style:none;display:flex;align-items:center;gap:7px;padding:9px 11px;font:600 13px var(--fd);color:var(--tx);cursor:pointer}
.eEx summary::-webkit-details-marker{display:none}
.eEx summary svg{width:17px!important;height:17px!important;color:var(--ac)}
.eEx summary::after{content:"";margin-inline-start:auto;width:7px;height:7px;border:solid var(--mut);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}
.eEx[open] summary::after{transform:rotate(-135deg)}
.eEx p{margin:0;padding:0 11px 11px;font:400 13.5px/1.75 var(--fb);color:var(--tx);opacity:.88}
.eN{display:flex;align-items:center;gap:8px;margin-top:8px;border-bottom:1.5px dashed var(--hair);padding:2px 2px 6px;color:var(--mut)}
.eN svg{width:16px!important;height:16px!important;flex:none}
.eN input{flex:1;min-width:0;border:0;background:none;outline:0;color:var(--tx);font:500 16px var(--fd);padding:4px 0}
.eN input::placeholder{color:var(--mut);opacity:.75}
.eCf{display:flex;align-items:center;gap:8px;margin-top:11px}
.eOk{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:13px;padding:10px;font:700 13.5px var(--fd);background:var(--eGt);color:var(--eG);transition:transform .12s}
.eOk:active{transform:scale(.96)}
.eC.ms .eOk{background:var(--card2);color:var(--tx)}
.eC.ms::before{background:var(--eG)}
.eIc{flex:none;width:42px;height:40px;border-radius:13px;border:1px solid var(--hair);background:none;color:var(--mut);display:grid;place-items:center}
.eEm{text-align:center;padding:26px 16px 18px;background:var(--card);border:1px dashed var(--hair);border-radius:24px}
.eEm svg{width:110px!important;height:96px!important;stroke-width:1.6!important;color:var(--mut)}
.eEm b{display:block;font:700 16px var(--fd);color:var(--tx);margin:8px 0 4px}
.eEm p{margin:0;font:400 13px/1.8 var(--fb);color:var(--mut)}
.eFm{background:var(--card);border:1px solid var(--hair);border-radius:24px;padding:14px;margin-bottom:12px;box-shadow:var(--sh2);animation:eUp .35s both}
.eFm h5{margin:0 0 10px;font:700 15px var(--fd);color:var(--tx)}
.eFm .eCs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px 10px;padding:0 4px}
.eFm .eCs button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--hair);background:var(--card2);color:var(--tx);border-radius:99px;padding:4px 12px 4px 5px;font:600 12.5px var(--fd)}
.eFm .eCs button .eB{width:24px;height:24px;border-radius:50%;font-size:10px}
.eFm .eCs button.on{border-color:var(--tx);background:var(--card)}
.eFm label{display:block;font:600 11.5px var(--fb);color:var(--mut);margin:8px 2px 4px}
.eFm textarea,.eFm input{width:100%;box-sizing:border-box;font:16px/1.55 var(--fb);background:var(--card2);color:var(--tx);border:1.5px solid transparent;border-radius:14px;padding:10px 12px;resize:none;outline:0;transition:border-color .2s}
.eFm textarea:focus,.eFm input:focus{border-color:var(--ac)}
.eFm .eW2 input{border-color:var(--eRt)}.eFm .eG2 textarea{border-color:var(--eGt)}
.eFm .eBt{display:flex;gap:8px;margin-top:12px}
.eFm .eBt .eSv{flex:1;border:0;border-radius:14px;padding:12px;font:700 14.5px var(--fd);background:var(--grad);color:var(--onac)}
.eFm .eBt .eCn{border:1px solid var(--hair);background:none;color:var(--mut);border-radius:14px;padding:0 18px;font:600 14px var(--fd)}
.ePd{margin-top:22px;background:var(--card);border:1px solid var(--hair);border-radius:24px;padding:14px;box-shadow:var(--sh1)}
.ePd .eHd{display:flex;align-items:center;gap:11px}
.ePd .eHd i{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--card2);color:var(--tx);font:800 11px var(--fd);font-style:normal}
.ePd .eHd b{display:block;font:700 15px var(--fd);color:var(--tx)}
.ePd .eHd small{font:400 12px var(--fb);color:var(--mut)}
.eSw{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:12px -2px 10px;padding:2px}
.eSw button{flex:none;width:52px;border:0;background:none;padding:0;color:var(--mut);font:500 10.5px var(--fb)}
.eSw button i{display:block;height:58px;border-radius:12px;margin-bottom:4px;border:2px solid transparent;transition:transform .15s}
.eSw button.on{color:var(--tx);font-weight:700}
.eSw button.on i{border-color:var(--tx);transform:translateY(-2px)}
.ePd .eSeg{grid-template-columns:repeat(3,1fr);margin-bottom:10px}
.ePd .eSeg .eInd{width:calc(33.33% - 2.7px)}
.ePd .eSeg.t2 .eInd{transform:translateX(-100%)}.ePd .eSeg.t3 .eInd{transform:translateX(-200%)}
.ePd .eSeg button{font-size:12.5px}
.ePB{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:15px;padding:13px;font:700 15px var(--fd);background:var(--tx);color:var(--bg)}
.eMsg{text-align:center;font:500 13px var(--fb);color:var(--mut);min-height:20px;margin-top:10px}
/* ---- المراجعة بالبطاقات ---- */
#eRv{position:fixed;inset:0;z-index:9700;background:var(--bg);display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) 16px max(18px,env(safe-area-inset-bottom));animation:eFd .25s both}
@keyframes eFd{from{opacity:0}}
.eRt{display:flex;align-items:center;gap:12px}
.eRt button{width:40px;height:40px;border-radius:13px;border:1px solid var(--hair);background:var(--card);color:var(--tx);display:grid;place-items:center}
.eRt .ePg{flex:1;height:6px;border-radius:6px;background:var(--card2);overflow:hidden}
.eRt .ePg u{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,#FF7A6B,#E5484D);transition:width .4s}
.eRt span{font:700 13px var(--fd);color:var(--mut);min-width:40px;text-align:center}
.eRs{flex:1;display:flex;align-items:center;justify-content:center;perspective:1400px;position:relative;margin:16px 0}
.eCw{position:relative;width:100%;max-width:430px;height:min(62vh,470px)}
.eStk{position:absolute;inset:0;border-radius:30px;background:var(--card);border:1px solid var(--hair);transform:translateY(12px) scale(.94);opacity:.6}
.eFc{position:absolute;inset:0;transition:transform .25s;touch-action:pan-y}
.eFc .eIn{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.9,.3,1)}
.eFc.fl .eIn{transform:rotateY(180deg)}
.eFc .eFace{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:30px;padding:22px 20px;background:var(--card);border:1px solid var(--hair);box-shadow:var(--sh2),0 30px 60px -30px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:auto}
.eFc .eBack{transform:rotateY(180deg)}
.eFc .eTg{display:flex;align-items:center;gap:9px;font:600 13px var(--fd);color:var(--tx)}
.eFc .eTg em{margin-inline-start:auto}
.eFc .eFq{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font:800 22px/1.6 var(--fd);color:var(--tx);padding:10px 4px}
.eFc .eHt2{text-align:center;font:500 12.5px var(--fb);color:var(--mut);display:flex;align-items:center;justify-content:center;gap:6px}
.eFc .eHt2 svg{width:16px!important;height:16px!important;animation:eSpin 2.4s ease-in-out infinite}
@keyframes eSpin{50%{transform:rotate(180deg)}}
.eFc .eBq{font:600 13.5px/1.6 var(--fd);color:var(--mut);margin:12px 0 12px}
.eFc .eBig{font:800 20px/1.55 var(--fd);color:var(--eG,#22A06B);background:rgba(34,160,107,.10);border-radius:18px;padding:14px 14px}
.eFc .eBig small{display:block;font:600 11px var(--fb);opacity:.75;margin-bottom:2px}
.eFc .eMine{margin-top:8px;font:500 14px/1.55 var(--fb);color:#E5484D;padding:0 4px}
.eFc .eMine s{text-decoration-color:rgba(229,72,77,.5)}
.eFc .eXp{margin-top:12px;font:400 13.5px/1.8 var(--fb);color:var(--tx);opacity:.88;background:var(--card2);border-radius:14px;padding:10px 12px}
.eFc .eNt{margin-top:8px;font:500 13px var(--fd);color:var(--ac)}
.eSwL,.eSwR{position:absolute;top:20px;z-index:2;font:800 14px var(--fd);padding:6px 14px;border-radius:12px;border:2.5px solid;opacity:0;pointer-events:none}
.eSwR{left:20px;color:#22A06B;transform:rotate(-12deg)}.eSwL{right:20px;color:#E5484D;transform:rotate(12deg)}
.eRb{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.eRb button{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:18px;padding:15px 10px;font:700 15px var(--fd);transition:transform .12s}
.eRb button:active{transform:scale(.96)}
.eRb .eAg2{background:var(--card);color:var(--tx);border:1px solid var(--hair)}
.eRb .eKn2{background:#22A06B;color:#fff;box-shadow:0 10px 24px -12px #22A06B}
.eRb .eRv2{grid-column:1/-1;background:var(--grad);color:var(--onac);box-shadow:0 10px 24px -12px var(--ac)}
.eDn{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;animation:eUp .5s both}
.eDn .eRing{width:150px;height:150px}.eDn .eRing svg{width:150px!important;height:150px!important}
.eDn .eRing .eTr{stroke:var(--card2)}
.eDn .ePr{stroke:#22A06B}
.eDn .eRing b{font-size:34px;color:var(--tx)}.eDn .eRing small{color:var(--mut)}
.eDn h3{margin:14px 0 2px;font:800 22px var(--fd);color:var(--tx)}
.eDn p{margin:0 0 18px;font:400 14px/1.8 var(--fb);color:var(--mut)}
.eDn button{min-width:220px;border:0;border-radius:16px;padding:14px 20px;font:700 15px var(--fd);background:var(--tx);color:var(--bg)}
.eDn .eSec2{background:none;color:var(--mut);margin-top:4px}
@media (prefers-reduced-motion:reduce){#elBox *,#eRv *{animation:none!important;transition:none!important}}
`; document.head.appendChild(st);

/* ---------- الهيكل ---------- */
const box=document.createElement("div"); box.id="elBox";
box.innerHTML=`
<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="eGr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#FF9A5B"/></linearGradient><linearGradient id="eGr2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3DDC97"/><stop offset="1" stop-color="#22A06B"/></linearGradient></defs></svg>
<section class="eHero">
 <div class="eHt">
  <div class="eRing"><svg viewBox="0 0 100 100"><circle class="eTr" cx="50" cy="50" r="42"/><circle class="ePr" id="eRp" cx="50" cy="50" r="42" stroke-dasharray="263.9" stroke-dashoffset="263.9"/></svg><div><b id="eRpc">٠٪</b><small>إتقان</small></div></div>
  <div class="eHx"><small>مراجعتك اليوم</small><h3 id="eHh"></h3><p id="eHp"></p></div>
 </div>
 <div class="eSt"><div><b id="eS1">٠</b><span>هذا الأسبوع</span></div><div><b id="eS2">٠</b><span>اتقنتها</span></div><div><b id="eS3">—</b><span>أكثر مادة</span></div></div>
</section>
<div class="eActs">
 <button type="button" class="eAct a1" id="eRvB"><i>${ICO.cards}</i><b>مراجعة سريعة</b><small id="eRvS">بطاقات تقلبها وحدة وحدة</small></button>
 <button type="button" class="eAct a2" id="eQzB"><i>${ICO.bolt}</i><b>اختبرني</b><small id="eQzS">أسئلة من أخطائك</small></button>
</div>
<div id="eWkW"><div class="eSec"><h4>نقاط ضعفك</h4><small>دوس على المادة حتى تفلتر</small></div><div class="eWk" id="eWk"></div></div>
<div class="eTb"><div class="eSeg" id="eTab"><i class="eInd"></i><button type="button" data-t="r"></button><button type="button" data-t="m"></button></div><button type="button" class="eFab" id="eAdd" aria-label="أضيف غلطة">${ICO.plus}</button></div>
<div class="eFl hide" id="eFl"></div>
<div class="eFm hide" id="eFm">
 <h5>أضيف غلطة</h5>
 <div class="eCs" id="eFs"></div>
 <label>السؤال</label><textarea id="eFQ" rows="2" maxlength="400" placeholder="اكتب السؤال مثل ما جاك…"></textarea>
 <div class="eW2"><label>جوابي الغلط (اختياري)</label><input id="eFMy" maxlength="200" placeholder="شنو كتبت؟"></div>
 <div class="eG2"><label>الجواب الصحيح</label><textarea id="eFOk" rows="2" maxlength="500" placeholder="الجواب الصح…"></textarea></div>
 <label>ليش غلطت؟</label><input id="eFN" maxlength="200" placeholder="مثلاً: خلطت بين المصطلحين">
 <div class="eBt"><button type="button" class="eSv" id="eFSv">حفظ بالدفتر</button><button type="button" class="eCn" id="eFX">إلغاء</button></div>
</div>
<div id="eList"></div>
<section class="ePd">
 <div class="eHd"><i>PDF</i><div><b>ملف أخطائك</b><small>اختار ثيم الورق ونزّله، تراجعه حتى بدون نت</small></div></div>
 <div class="eSw" id="eSw"></div>
 <div class="eSeg" id="eRg"><i class="eInd"></i><button type="button" data-r="r">لازم أراجعها</button><button type="button" data-r="f">المادة المختارة</button><button type="button" data-r="a">الكل</button></div>
 <button type="button" class="ePB" id="ePdf">${ICO.dl}<span>تنزيل PDF</span></button>
</section>
<div class="eMsg" id="eMsg"></div>`;
(document.querySelector(".below")||document.body).appendChild(box);
let RG="r";

/* ---------- الرسم ---------- */
const kit=()=>window.nbKit;
function ring(el,p){const c=263.9; requestAnimationFrame(()=>{el.style.strokeDashoffset=String(c-c*p);});}
function subs(){const s={};D.it.forEach(x=>{if(!x.m){const k=x.sub||"عام";s[k]=(s[k]||0)+1;}});return Object.entries(s).sort((a,b)=>b[1]-a[1]);}
const inF=x=>D.f==="all"||(x.sub||"عام")===D.f;
const mcqOf=()=>D.it.filter(x=>!x.m&&x.o&&x.o.length>1&&inF(x));
function render(){load();
  const tot=D.it.length, rv=D.it.filter(x=>!x.m).length, mm=tot-rv, wk=D.it.filter(x=>(x.t0||x.t)>Date.now()-7*864e5).length, S=subs();
  if(D.f!=="all"&&!D.it.some(x=>(x.sub||"عام")===D.f)) D.f="all";
  $("eHh").innerHTML=rv?(rv===1?'<span>غلطة</span> وحدة تنتظرك':rv===2?'<span>غلطتين</span> ينتظرنك':'<span>'+ar(rv)+'</span> '+(rv<11?"أخطاء تنتظرك":"غلطة تنتظرك")):(tot?"خلصت كل أخطائك 🎉":"دفترك نظيف");
  $("eHp").textContent=rv?"كل غلطة تراجعها هسة، ما تتكرر بالوزاري.":(tot?"عفية عليك! استمر بالاختبارات حتى تكتشف نقاط جديدة.":"أي سؤال تغلط بيه بالاختبارات ينحفظ هنا تلقائياً.");
  const p=tot?mm/tot:0; $("eRpc").textContent=ar(Math.round(p*100))+"٪"; ring($("eRp"),p);
  $("eS1").textContent=(wk?"+":"")+ar(wk); $("eS2").textContent=ar(mm); $("eS3").textContent=S.length?S[0][0].replace(/^(اللغة|التربية)\s+/,""):"—";
  const fc=D.it.filter(x=>!x.m&&inF(x)).length, qn=mcqOf().length;
  $("eRvB").disabled=!fc; $("eRvS").textContent=fc?ar(fc)+" بطاقة جاهزة للمراجعة":"ما كو بطاقات هسة";
  $("eQzB").disabled=!qn; $("eQzS").textContent=qn?ar(Math.min(15,qn))+" سؤال من أخطائك":"يحتاج أسئلة اختيارات";
  /* نقاط الضعف */
  $("eWkW").classList.toggle("hide",S.length<1);
  const mx=S.length?S[0][1]:1;
  $("eWk").innerHTML=S.slice(0,6).map(([s,n],i)=>'<button type="button" class="eWr'+(D.f===s?" on":"")+'" data-s="'+esc(s)+'" style="--c:'+sm(s).c+'">'+badgeH(s)+'<span class="eNm">'+esc(s.replace(/^(اللغة|التربية)\s+/,""))+'</span><span class="eTk"><u style="width:'+Math.max(8,n/mx*100)+'%;animation-delay:'+(i*70)+'ms"></u></span><em>'+ar(n)+'</em></button>').join("");
  $("eWk").querySelectorAll(".eWr").forEach(b=>b.onclick=()=>{D.f=D.f===b.dataset.s?"all":b.dataset.s;save();render();vib(8);});
  /* التبويب */
  const T=$("eTab"); T.classList.toggle("t2",D.tab==="m");
  T.children[1].className=D.tab==="r"?"on":""; T.children[2].className=D.tab==="m"?"on":"";
  T.children[1].innerHTML="لازم أراجعها<em>"+ar(rv)+"</em>"; T.children[2].innerHTML="اتقنتها<em>"+ar(mm)+"</em>";
  const F=$("eFl"); F.classList.toggle("hide",D.f==="all");
  if(D.f!=="all"){F.innerHTML='<span>تعرض:</span><button type="button">'+esc(D.f)+ICO.x+'</button>'; F.querySelector("button").onclick=()=>{D.f="all";save();render();};}
  /* القائمة */
  const L=D.it.filter(x=>(D.tab==="m")===!!x.m&&inF(x));
  $("eList").innerHTML=L.length?L.map((x,i)=>{const m=sm(x.sub);
    return '<article class="eC'+(x.m?" ms":"")+'" data-id="'+x.id+'" style="--c:'+m.c+';animation-delay:'+Math.min(i,8)*50+'ms">'+
     '<div class="eCh">'+badgeH(x.sub)+'<div class="eMt">'+esc(x.sub||"عام")+'<small>'+esc(x.src?x.src+" · ":"")+ago(x.t)+'</small></div>'+(x.x>1?'<span class="eX2">'+ICO.rep+'×'+ar(x.x)+'</span>':'')+'</div>'+
     '<p class="eQ">'+esc(x.q)+'</p>'+
     '<div class="eCmp">'+(x.my?'<div class="eW"><i>'+ICO.x+'</i><div><small>جوابك</small><span>'+esc(x.my)+'</span></div></div>':'')+'<div class="eRr"><i>'+ICO.check+'</i><div><small>الصحيح</small><span>'+esc(x.ok)+'</span></div></div></div>'+
     (x.e?'<details class="eEx"><summary>'+ICO.bulb+'ليش هذا هو الجواب؟</summary><p>'+esc(x.e)+'</p></details>':'')+
     '<label class="eN">'+ICO.pen+'<input maxlength="200" placeholder="ليش غلطت؟ اكتب ملاحظة لنفسك" value="'+esc(x.n||"")+'"></label>'+
     '<div class="eCf"><button type="button" class="eOk">'+(x.m?ICO.undo+"رجّعها للمراجعة":ICO.check+"فهمتها")+'</button><button type="button" class="eIc" aria-label="حذف">'+ICO.trash+'</button></div></article>';
  }).join(""):empty();
  $("eList").querySelectorAll(".eC").forEach(c=>{const x=D.it.find(z=>z.id===c.dataset.id);
    const gone=fn=>{c.style.maxHeight=c.offsetHeight+"px";c.offsetHeight;c.classList.add("out");setTimeout(()=>{c.style.maxHeight="0";c.style.marginBottom="0";c.style.paddingTop="0";c.style.paddingBottom="0";},180);setTimeout(()=>{fn();render();},520);};
    c.querySelector(".eOk").onclick=()=>{vib(x.m?10:[12,40,18]);gone(()=>{x.m=!x.m;x.c=0;if(x.m)x.mt=Date.now();save();});};
    c.querySelector(".eIc").onclick=()=>{const del=()=>gone(()=>{D.it=D.it.filter(z=>z.id!==x.id);save();});
      if(window.appConfirm) appConfirm("تحذف هاي الغلطة من الدفتر؟","حذف",del); else del();};
    c.querySelector(".eN input").oninput=e=>{x.n=e.target.value;save();};});
  badge(); pdfUI();}
function empty(){
  const art='<svg viewBox="0 0 120 100"><rect x="28" y="12" width="64" height="80" rx="9"/><path d="M42 12v80M52 32h28M52 44h22M52 56h26"/><circle cx="88" cy="74" r="16" fill="var(--card)"/><path d="m81 74 5 5 9-10"/></svg>';
  return '<div class="eEm">'+art+(D.tab==="m"
   ?'<b>بعدك ما اتقنت شي هنا</b><p>دوس «فهمتها» على أي غلطة، أو جاوبها صح مرتين بالاختبارات وتنتقل هنا تلقائياً.</p>'
   :(D.it.length?'<b>ما كو أخطاء تراجعها 👏</b><p>كل أخطائك اتقنتها. روح سوّي اختبار جديد وشوف نفسك.</p>':'<b>دفترك بعده فارغ</b><p>أي سؤال تغلط بيه بالاختبارات أو ويا الأستاذ ينكتب هنا تلقائياً، ويا جوابك والجواب الصحيح وشرحه.</p>'))+'</div>';}

/* ---------- الإضافة اليدوية ---------- */
let FS="";
$("eAdd").onclick=()=>{const f=$("eFm"); f.classList.toggle("hide"); if(f.classList.contains("hide")) return; window.subOpen&&window.subOpen(f,()=>f.classList.add("hide"));
  const all=["الأحياء","الكيمياء","الفيزياء","الرياضيات","اللغة العربية","التربية الإسلامية","اللغة الإنكليزية"];
  D.it.forEach(x=>{if(x.sub&&all.indexOf(x.sub)<0)all.push(x.sub)}); FS=D.f!=="all"&&all.indexOf(D.f)>=0?D.f:(FS||all[0]);
  const draw=()=>{$("eFs").innerHTML=all.map(s=>'<button type="button" class="'+(s===FS?"on":"")+'" data-s="'+esc(s)+'">'+badgeH(s)+esc(s.replace(/^(اللغة|التربية)\s+/,""))+'</button>').join("");
    $("eFs").querySelectorAll("button").forEach(b=>b.onclick=()=>{FS=b.dataset.s;draw();});};
  draw(); setTimeout(()=>{f.scrollIntoView({behavior:"smooth",block:"center"});$("eFQ").focus({preventScroll:true});},60);};
$("eFX").onclick=()=>$("eFm").classList.add("hide");
$("eFSv").onclick=()=>{const q=$("eFQ").value.trim(),ok=$("eFOk").value.trim();
  if(!q||!ok){$("eMsg").textContent="اكتب السؤال والجواب الصحيح";(q?$("eFOk"):$("eFQ")).focus();return;}
  load(); D.it.unshift({id:Date.now().toString(36),k:norm(q),sub:FS,src:"أضفتها بيدي",q,my:$("eFMy").value.trim(),ok,e:"",o:null,n:$("eFN").value.trim(),x:1,c:0,m:false,t:Date.now(),t0:Date.now()});
  ["eFQ","eFMy","eFOk","eFN"].forEach(i=>$(i).value=""); $("eFm").classList.add("hide"); D.tab="r"; save(); render(); vib(15); $("eMsg").textContent="✓ انحفظت بالدفتر";};
$("eTab").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(D.tab===b.dataset.t)return;D.tab=b.dataset.t;save();render();});

/* ---------- اختبرني ---------- */
$("eQzB").onclick=()=>{const L=mcqOf(); if(!L.length||!window.qzExt) return;
  const qs=L.map(x=>({q:x.q,o:x.o,a:x.a,e:x.e,_sub:x.sub})), title="اختبار أخطائي"+(D.f!=="all"?" · "+D.f:"");
  const bk=$("bkBack"); if(bk&&!$("bkPg").classList.contains("hide")){bk.click();setTimeout(()=>window.qzExt(title,qs),260);} else window.qzExt(title,qs);};

/* ---------- المراجعة بالبطاقات ---------- */
let RV=null;
function rvOpen(){load(); const Q=D.it.filter(x=>!x.m&&inF(x)); if(!Q.length) return;
  RV={q:Q.map(x=>x.id),i:0,known:0,tot:Q.length,again:{}};
  const o=document.createElement("div"); o.id="eRv"; document.body.appendChild(o);
  const bp=$("bkPg"); RV.bk=bp&&!bp.classList.contains("hide"); if(RV.bk) bp.classList.add("hide");
  try{history.pushState({eRv:1},"")}catch(e){} rvDraw();}
function rvClose(fromPop){const o=$("eRv"); if(!o) return; if(!fromPop&&history.state&&history.state.eRv){try{history.back();return;}catch(e){}} o.remove(); if(RV&&RV.bk) $("bkPg").classList.remove("hide"); RV=null; render();}
window.addEventListener("popstate",()=>{ if($("eRv")) rvClose(true); });
function rvDraw(){const o=$("eRv"); if(!o||!RV) return;
  if(RV.i>=RV.q.length) return rvDone();
  const x=D.it.find(z=>z.id===RV.q[RV.i]); if(!x){RV.i++;return rvDraw();}
  const m=sm(x.sub), n=RV.q.length;
  o.innerHTML='<div class="eRt"><button type="button" id="eRx" aria-label="إغلاق">'+ICO.x+'</button><div class="ePg"><u style="width:'+(RV.i/n*100)+'%"></u></div><span>'+ar(RV.i+1)+'/'+ar(n)+'</span></div>'+
   '<div class="eRs"><div class="eCw"><div class="eStk"'+(RV.i+1<n?'':' style="display:none"')+'></div><div class="eFc" id="eFc"><span class="eSwR">حفظتها ✓</span><span class="eSwL">بعدني</span><div class="eIn">'+
   '<div class="eFace"><div class="eTg">'+badgeH(x.sub)+esc(x.sub||"عام")+(x.x>1?'<em class="eX2">'+ICO.rep+'×'+ar(x.x)+'</em>':'')+'</div><div class="eFq">'+esc(x.q)+'</div><div class="eHt2">'+ICO.rep+'دوس على البطاقة حتى تقلبها</div></div>'+
   '<div class="eFace eBack"><div class="eTg">'+badgeH(x.sub)+esc(x.sub||"عام")+'</div><div class="eBq">'+esc(x.q)+'</div><div class="eBig" style="color:#22A06B"><small>الجواب الصحيح</small>'+esc(x.ok)+'</div>'+
   (x.my?'<div class="eMine">جوابك كان: <s>'+esc(x.my)+'</s></div>':'')+(x.e?'<div class="eXp">💡 '+esc(x.e)+'</div>':'')+(x.n?'<div class="eNt">✍️ '+esc(x.n)+'</div>':'')+'</div>'+
   '</div></div></div></div><div class="eRb" id="eRbt"><button type="button" class="eRv2" id="eFlip">اكشف الجواب</button></div>';
  $("eRx").onclick=()=>rvClose(false);
  const fc=$("eFc"), flip=()=>{ if(fc.classList.contains("fl")) return; fc.classList.add("fl"); vib(8);
    $("eRbt").innerHTML='<button type="button" class="eAg2" id="eAg">'+ICO.rep+'بعدني</button><button type="button" class="eKn2" id="eKn">'+ICO.check+'حفظتها</button>';
    $("eAg").onclick=()=>rvNext(false,-1); $("eKn").onclick=()=>rvNext(true,1); };
  fc.onclick=()=>{ if(!drag.moved) flip(); };
  $("eFlip").onclick=flip;
  /* سحب البطاقة بعد ما تنقلب: يمين = حفظتها، يسار = بعدني */
  const drag={x0:0,dx:0,on:false,moved:false};
  fc.onpointerdown=e=>{ if(!fc.classList.contains("fl")) return; drag.on=true; drag.moved=false; drag.x0=e.clientX; drag.dx=0; fc.style.transition="none"; try{fc.setPointerCapture(e.pointerId)}catch(_){} };
  fc.onpointermove=e=>{ if(!drag.on) return; drag.dx=e.clientX-drag.x0; if(Math.abs(drag.dx)>6) drag.moved=true;
    fc.style.transform="translateX("+drag.dx+"px) rotate("+(drag.dx/18)+"deg)";
    fc.querySelector(".eSwR").style.opacity=Math.max(0,Math.min(1,drag.dx/90)); fc.querySelector(".eSwL").style.opacity=Math.max(0,Math.min(1,-drag.dx/90)); };
  fc.onpointerup=fc.onpointercancel=()=>{ if(!drag.on) return; drag.on=false; fc.style.transition="";
    if(Math.abs(drag.dx)>100) rvNext(drag.dx>0,drag.dx>0?1:-1); else { fc.style.transform=""; fc.querySelectorAll(".eSwR,.eSwL").forEach(s=>s.style.opacity=0); }
    setTimeout(()=>drag.moved=false,30); };
}
function rvNext(known,dir){const x=D.it.find(z=>z.id===RV.q[RV.i]);
  if(x){ if(known){ x.m=true; x.c=0; x.mt=Date.now(); RV.known++; vib([10,30,14]); } else { if(!RV.again[x.id]){ RV.again[x.id]=1; RV.q.push(x.id); } vib(10); } save(); }
  const fc=$("eFc"); if(fc){ fc.style.transition="transform .35s ease-in,opacity .35s"; fc.style.transform="translateX("+(dir*120)+"%) rotate("+(dir*18)+"deg)"; fc.style.opacity="0"; }
  RV.i++; setTimeout(rvDraw,260);}
function rvDone(){const o=$("eRv"), p=RV.tot?RV.known/RV.tot:0, left=D.it.filter(x=>!x.m).length;
  o.innerHTML='<div class="eRt"><button type="button" id="eRx" aria-label="إغلاق">'+ICO.x+'</button><div class="ePg"><u style="width:100%"></u></div><span></span></div>'+
   '<div class="eDn"><div class="eRing"><svg viewBox="0 0 100 100"><circle class="eTr" cx="50" cy="50" r="42"/><circle class="ePr" id="eDr" cx="50" cy="50" r="42" stroke="#22A06B" stroke-dasharray="263.9" stroke-dashoffset="263.9"/></svg><div><b>'+ar(RV.known)+'</b><small>من '+ar(RV.tot)+'</small></div></div>'+
   '<h3>'+(p>=.8?"أداء خرافي 🔥":p>=.5?"شغل زين 👏":"كل مراجعة تقربك 💪")+'</h3><p>'+(left?"بقت "+ar(left)+" بطاقة بدفترك، رجعلها باچر حتى تثبت.":"خلصت كل أخطائك! دفترك صار نظيف.")+'</p>'+
   '<button type="button" id="eDb">رجوع للدفتر</button>'+(left&&mcqOf().length?'<button type="button" class="eSec2" id="eDq">اختبرني بالباقي ⚡</button>':'')+'</div>';
  ring($("eDr"),p); $("eRx").onclick=$("eDb").onclick=()=>rvClose(false);
  if($("eDq")) $("eDq").onclick=()=>{rvClose(false); setTimeout(()=>$("eQzB").click(),400);};
  vib([15,50,15,50,30]);}
$("eRvB").onclick=rvOpen;

/* ---------- PDF ---------- */
function pdfUI(){const K2=kit(), sw=$("eSw"); if(!K2){$("eSw").innerHTML="";return;} const TH=K2.TH, cur=K2.theme();
  sw.innerHTML=Object.keys(TH).map(k=>{const t=TH[k];return '<button type="button" data-k="'+k+'" class="'+(k===cur?"on":"")+'"><i style="background:'+(t.grid?'repeating-linear-gradient(0deg,'+t.line+' 0 1px,transparent 1px 7px),repeating-linear-gradient(90deg,'+t.line+' 0 1px,transparent 1px 7px),':'repeating-linear-gradient(0deg,'+t.line+' 0 1.5px,transparent 1.5px 9px),')+t.paper+';box-shadow:inset -6px 0 0 -4px '+t.margin+',0 1px 3px rgba(0,0,0,.15)"></i>'+t.n+'</button>';}).join("");
  sw.querySelectorAll("button").forEach(b=>b.onclick=()=>{K2.setTheme(b.dataset.k);pdfUI();vib(6);});
  const R=$("eRg"); R.classList.toggle("t2",RG==="f"); R.classList.toggle("t3",RG==="a");
  R.querySelectorAll("button").forEach(b=>{b.className=b.dataset.r===RG?"on":""; b.onclick=()=>{RG=b.dataset.r;pdfUI();};});}
function pages(list){const K2=kit(),TH=K2.TH,t=TH[K2.theme()]||TH.classic,PW=K2.PW,PH=K2.PH,F=K2.FONT,out=[];let c,x,y,pn=0;
 function newPage(){pn++;c=document.createElement("canvas");c.width=PW;c.height=PH;x=c.getContext("2d");
   x.fillStyle=t.paper;x.fillRect(0,0,PW,PH);
   if(t.grid){x.strokeStyle=t.line;x.lineWidth=2;for(let gx=40;gx<PW;gx+=46){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,PH);x.stroke();}for(let gy=40;gy<PH;gy+=46){x.beginPath();x.moveTo(0,gy);x.lineTo(PW,gy);x.stroke();}}
   else{x.strokeStyle=t.line;x.lineWidth=2.5;for(let ly=290;ly<PH-80;ly+=62){x.beginPath();x.moveTo(60,ly);x.lineTo(PW-60,ly);x.stroke();}}
   K2.deco(x,t); x.strokeStyle=t.margin;x.lineWidth=3;x.beginPath();x.moveTo(PW-150,0);x.lineTo(PW-150,PH);x.stroke();
   x.direction="rtl";x.textAlign="right";x.textBaseline="alphabetic";
   x.fillStyle=t.sub;x.font="500 30px "+F;x.fillText("دفتر الأخطاء · بصمة",PW-180,100);
   x.fillStyle="#C62828";x.font="800 56px "+F;x.fillText("أخطائي"+(pn>1?"":" — "+ar(list.length)+" غلطة"),PW-180,180);
   x.fillStyle=t.ac;x.font="600 28px "+F;x.fillText(new Date().toLocaleDateString("ar-IQ-u-nu-latn",{day:"numeric",month:"long",year:"numeric"}),PW-180,235);
   y=300;}
 function flush(){if(c){x.textAlign="center";x.fillStyle=t.sub;x.font="400 24px "+F;x.fillText(String(pn),PW/2,PH-40);out.push(c.toDataURL("image/jpeg",.9));}}
 const lines=(txt,font,max)=>{x.font=font;return K2.wrap(x,txt,max);};
 newPage();
 list.forEach((it,i)=>{
   const W=PW-380, Lq=lines((i+1)+") "+it.q,"700 34px "+F,W), Lm=it.my?lines("✗ جوابي: "+it.my,"500 30px "+F,W):[], Lo=lines("✓ الصحيح: "+it.ok,"600 30px "+F,W), Ln=it.n?lines("✍️ "+it.n,"500 28px "+F,W):[];
   const need=(Lq.length+Lm.length+Lo.length+Ln.length)*52+70;
   if(y+need>PH-90){flush();newPage();}
   const mc=sm(it.sub).c; x.fillStyle=mc; x.beginPath(); x.arc(PW-188,y-9,8,0,7); x.fill();
   x.fillStyle=t.sub;x.font="600 24px "+F;x.textAlign="right";x.fillText((it.sub||"عام")+(it.src?" · "+it.src:"")+(it.x>1?" · غلطت "+ar(it.x)+" مرات":""),PW-206,y);y+=44;
   x.fillStyle=t.ink;x.font="700 34px "+F;Lq.forEach(s=>{x.fillText(s,PW-200,y);y+=52;});
   x.fillStyle="#C62828";x.font="500 30px "+F;Lm.forEach(s=>{x.fillText(s,PW-200,y);y+=52;});
   x.fillStyle="#1E8A50";x.font="600 30px "+F;Lo.forEach(s=>{x.fillText(s,PW-200,y);y+=52;});
   x.fillStyle=t.ac;x.font="500 28px "+F;Ln.forEach(s=>{x.fillText(s,PW-200,y);y+=52;});
   y+=26;});
 flush(); return out;}
$("ePdf").onclick=async()=>{const K2=kit(); if(!K2){$("eMsg").textContent="حدّث الصفحة وحاول مرة ثانية";return;}
 const L=RG==="a"?D.it.slice():RG==="f"?D.it.filter(inF):D.it.filter(x=>!x.m);
 if(!L.length){$("eMsg").textContent="ما كو أخطاء بهذا الاختيار";return;}
 const b=$("ePdf"); b.disabled=true; b.querySelector("span").textContent="جاري التجهيز…";
 try{ if(document.fonts&&document.fonts.ready) await document.fonts.ready;
  const blob=K2.pdf(pages(L)), st=await K2.save(blob,"دفتر-الأخطاء.pdf",null,"دفتر الأخطاء");
  $("eMsg").textContent=st==="abort"?"":"✓ نزل الملف ("+ar(L.length)+" غلطة)";
 }catch(e){$("eMsg").textContent="ما گدرت أسوي الملف: "+(e.message||e);}
 b.disabled=false; b.querySelector("span").textContent="تنزيل PDF";};

window.elOpen=()=>{load();$("eFm").classList.add("hide");$("eMsg").textContent="";render();if(window.bkOpen)window.bkOpen("elBox","دفتر الأخطاء");};
setTimeout(badge,500);
})();
