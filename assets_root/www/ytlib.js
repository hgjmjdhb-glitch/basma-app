/* مكتبة الفيديو — كل فيديوهات قنوات أساتذة السادس (علمي وأدبي).
   القائمة تنزل من السيرفر مرة وحدة وتنحفظ بالموبايل (IndexedDB)، والبحث يصير محلياً: فوري، بلا حد، وما يصرف أي شي.
   الفيديو يشتغل داخل التطبيق بمشغّل يوتيوب الرسمي. */
(function(){
"use strict";
const API="https://basma-push.hgjmjdhb.workers.dev";
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ar=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const norm=s=>String(s||"").toLowerCase().replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
  .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\p{L}\p{N}]+/gu," ").trim();
/* هوية المواد */
const SJ=[["الفيزياء","في","#2F80ED"],["الكيمياء","كي","#8E6CEF"],["الأحياء","أح","#22A06B"],["الرياضيات","ري","#F2994A"],["العربية","عر","#E5484D"],["الإنكليزية","En","#5B6CF0"],["الإسلامية","إس","#12A594"],["التاريخ","تا","#B7791F"],["الجغرافية","جغ","#0E9F9A"],["الاقتصاد","اق","#D6409F"]];
const sjOf=s=>s>=0&&SJ[s]?SJ[s]:["عام","ع","#8A8F98"];
const BR_SJ={1:[0,1,2,3,4,5,6],2:[4,5,6,7,8,9,3]};
const ICO={
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 lib:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>',
 wifi:'<svg viewBox="0 0 24 24"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1"/></svg>'
};

/* ---------- CSS ---------- */
const st=document.createElement("style"); st.textContent=`
#ytlBox{display:none;padding-bottom:30px}
#bkC #ytlBox{display:block!important}
#ytlBox svg,#ylPl svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ytlBox .hide,#ylPl .hide{display:none!important}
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
.ylChips{display:flex;gap:8px;overflow-x:auto;margin:14px -16px 4px;padding:2px 16px 6px;scrollbar-width:none}
.ylChips::-webkit-scrollbar{display:none}
.ylChip{flex:none;display:flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:600 13px var(--fb);white-space:nowrap}
.ylChip i{width:8px;height:8px;border-radius:50%;background:var(--c)}
.ylChip.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.ylH{display:flex;align-items:baseline;justify-content:space-between;margin:18px 2px 10px}
.ylH b{font:800 16px var(--fd);color:var(--tx)}
.ylH small{font:500 12px var(--fb);color:var(--mut)}
.ylTch{display:flex;gap:12px;overflow-x:auto;margin:0 -16px;padding:2px 16px 4px;scrollbar-width:none}
.ylTch::-webkit-scrollbar{display:none}
.ylT{flex:none;width:76px;border:0;background:none;padding:0;text-align:center;color:var(--tx)}
.ylAv{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;font:800 20px var(--fd);color:#fff;background:var(--c);overflow:hidden;box-shadow:0 0 0 2px var(--bg),0 0 0 4px color-mix(in srgb,var(--c) 55%,transparent)}
.ylAv img{width:100%;height:100%;object-fit:cover}
.ylT .ylTn{display:block;font:600 11.5px/1.35 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ylT small{font:500 10.5px var(--fb);color:var(--mut)}
.ylList{display:flex;flex-direction:column;gap:10px}
.ylV{display:flex;gap:12px;align-items:flex-start;width:100%;border:0;padding:8px;margin:0;border-radius:18px;background:var(--card);color:var(--tx);text-align:right;box-shadow:var(--sh1);transition:transform .15s}
.ylV:active{transform:scale(.985)}
.ylTh{position:relative;flex:none;width:136px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--card2)}
.ylTh img{width:100%;height:100%;object-fit:cover;display:block}
.ylTh em{position:absolute;inset:auto auto 6px 6px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.6);color:#fff;font-style:normal}
.ylTh em svg{width:13px!important;height:13px!important}
.ylTh u{position:absolute;inset:0 0 auto 0;height:3px;background:#E5484D;text-decoration:none}
.ylVx{min-width:0;flex:1;padding-top:1px}
.ylVx b{font:600 13.5px/1.5 var(--fb);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ylVx p{margin:5px 0 0;font:500 11.5px/1.4 var(--fb);color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylB{display:inline-flex;align-items:center;gap:5px;margin-top:6px;padding:2px 8px;border-radius:999px;font:700 10.5px var(--fb);color:var(--c);background:color-mix(in srgb,var(--c) 13%,transparent)}
.ylB::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--c)}
.ylCh{display:flex;align-items:center;gap:12px;padding:12px;border-radius:20px;background:var(--card);box-shadow:var(--sh1);margin-top:14px}
.ylCh .ylAv{width:50px;height:50px;margin:0;font-size:17px;flex:none}
.ylCh div{flex:1;min-width:0}
.ylCh b{display:block;font:800 15px var(--fd);color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylCh small{font:500 12px var(--fb);color:var(--mut)}
.ylCh button{width:36px;height:36px;border-radius:50%;border:0;background:var(--card2);color:var(--tx);display:grid;place-items:center;flex:none}
.ylMore{display:block;width:100%;height:46px;margin-top:12px;border-radius:14px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:600 14px var(--fb)}
.ylEm{text-align:center;padding:34px 18px;color:var(--mut);font:500 13.5px/1.8 var(--fb)}
.ylEm i{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 10px;border-radius:18px;background:var(--card);color:var(--ac);box-shadow:var(--sh1)}
.ylEm i svg{width:28px!important;height:28px!important}
.ylEm b{display:block;color:var(--tx);font:800 16px var(--fd);margin-bottom:4px}
.ylSk{height:92px;border-radius:18px;background:linear-gradient(90deg,var(--card) 0%,var(--card2) 50%,var(--card) 100%);background-size:200% 100%;animation:ylSk 1.2s linear infinite}
@keyframes ylSk{to{background-position:-200% 0}}
#ylPl{position:fixed;inset:0;z-index:95;background:var(--bg);overflow:auto;animation:fin .25s ease both;padding-bottom:40px}
.ylPh{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#000}
.ylPh button{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none}
.ylPh b{color:#fff;font:600 14px var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ylFr{position:sticky;top:calc(60px + env(safe-area-inset-top,0px));z-index:2;background:#000;aspect-ratio:16/9;width:100%}
.ylFr iframe{width:100%;height:100%;border:0;display:block}
.ylPi{padding:14px 16px 4px}
.ylPi h3{margin:0;font:700 17px/1.55 var(--fd);color:var(--tx)}
.ylPm{display:flex;align-items:center;gap:10px;margin-top:12px}
.ylPm .ylAv{width:40px;height:40px;margin:0;font-size:14px;flex:none}
.ylPm div{flex:1;min-width:0}
.ylPm b{display:block;font:700 14px var(--fb);color:var(--tx)}
.ylPm small{font:500 12px var(--fb);color:var(--mut)}
#ylPl .ylList{padding:0 16px}
#ylPl .ylH{margin:20px 16px 10px}
@media (prefers-reduced-motion:reduce){#ytlBox *,#ylPl{animation:none!important;transition:none!important}}
`; document.head.appendChild(st);

/* ---------- البيانات (IndexedDB) ---------- */
function idb(){return new Promise((ok,no)=>{try{const r=indexedDB.open("basma_ytl",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);}catch(e){no(e);}});}
async function dbGet(k){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction("kv").objectStore("kv").get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null);});}catch(e){return null;}}
async function dbSet(k,v){try{const d=await idb();await new Promise(ok=>{const t=d.transaction("kv","readwrite");t.objectStore("kv").put(v,k);t.oncomplete=ok;t.onerror=ok;});}catch(e){}}

let L=null, IX=null, busy=false, err="";
function index(){ if(!L) return; IX=L.it.map(x=>norm(x[1]+" "+((L.ch[x[2]]||[])[1]||""))); }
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

/* ---------- الحالة ---------- */
const S={q:"",br:ls("basma_ylbr")==="2"?2:1,sj:"all",ch:-1,n:30};
const hist=()=>{try{return JSON.parse(ls("basma_ylh")||"[]")}catch(e){return []}};
function pushHist(id){const h=hist().filter(x=>x!==id);h.unshift(id);ls("basma_ylh",JSON.stringify(h.slice(0,30)));}

function ago(d){ if(!d) return ""; const s=String(d), t=Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8)), n=Math.floor((Date.now()-t)/864e5);
  if(n<1) return "اليوم"; if(n<2) return "أمس"; if(n<7) return "قبل "+ar(n)+" أيام"; if(n<30){const w=Math.floor(n/7);return w===1?"قبل أسبوع":w===2?"قبل أسبوعين":"قبل "+ar(w)+" أسابيع";}
  if(n<365){const m=Math.floor(n/30);return m===1?"قبل شهر":m===2?"قبل شهرين":"قبل "+ar(m)+" "+(m<=10?"أشهر":"شهر");}
  const y=Math.floor(n/365); return y===1?"قبل سنة":y===2?"قبل سنتين":"قبل "+ar(y)+" سنوات"; }
const inBr=x=>x[5]===0||x[5]===S.br;
function avH(ci){ const c=L.ch[ci]||[], m=sjOf(c[2]), t=(String(c[1]||"").replace(/^(ال)?(استاذ|أستاذ|الأستاذ|الاستاذ|أ\.|د\.|الدكتور|دكتور)\s*/,"")||"؟").trim()[0]||"؟";
  return '<span class="ylAv" style="--c:'+m[2]+'">'+(c[4]?'<img loading="lazy" referrerpolicy="no-referrer" src="'+esc(c[4])+'" alt="" onerror="this.remove()">':"")+esc(t)+'</span>'; }
function vH(x,i){ const m=sjOf(x[4]), c=L.ch[x[2]]||[], seen=hist().includes(x[0]);
  return '<button class="ylV" type="button" data-i="'+i+'"><span class="ylTh"><img loading="lazy" alt="" onerror="this.style.opacity=0" src="https://i.ytimg.com/vi/'+esc(x[0])+'/mqdefault.jpg">'+(seen?'<u></u>':'')+'<em>'+ICO.play+'</em></span><span class="ylVx"><b>'+esc(x[1])+'</b><p>'+esc(c[1]||"")+(x[3]?' · '+ago(x[3]):"")+'</p><span class="ylB" style="--c:'+m[2]+'">'+esc(m[0])+'</span></span></button>'; }

function results(){
  if(!L) return [];
  const toks=norm(S.q).split(" ").filter(Boolean);
  const out=[];
  for(let i=0;i<L.it.length;i++){ const x=L.it[i];
    if(!inBr(x)) continue;
    if(S.sj!=="all" && x[4]!==S.sj) continue;
    if(S.ch>=0 && x[2]!==S.ch) continue;
    if(toks.length){ const t=IX[i]; let ok=true; for(const k of toks) if(t.indexOf(k)<0){ok=false;break;} if(!ok) continue; }
    out.push(i);
  }
  if(toks.length>1){ const ph=toks.join(" "); out.sort((a,b)=>(IX[b].indexOf(ph)>=0)-(IX[a].indexOf(ph)>=0)||L.it[b][3]-L.it[a][3]); }
  return out;
}

/* ---------- الرسم ---------- */
const box=document.createElement("div"); box.id="ytlBox";
box.innerHTML=`
<section class="ylHero">
 <div class="ylHt"><span class="ylHi">${ICO.lib}</span><div><b>شنو تريد تفهم اليوم؟</b><small id="ylSub">كل شروحات أساتذة السادس بمكان واحد</small></div></div>
 <div class="ylS"><i>${ICO.search}</i><input id="ylQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="ابحث: قانون نيوتن، الخلية، المتسلسلات…"><button id="ylX" type="button" class="hide" aria-label="مسح">${ICO.x}</button></div>
 <div class="ylSeg" id="ylBr"><button type="button" data-b="1">السادس العلمي</button><button type="button" data-b="2">السادس الأدبي</button></div>
</section>
<div class="ylChips" id="ylSj"></div>
<div id="ylBody"></div>`;
(document.querySelector("main")||document.body).appendChild(box);

function chipsDraw(){
  const have=new Set(); if(L) L.it.forEach(x=>{ if(inBr(x)) have.add(x[4]); });
  const list=BR_SJ[S.br].filter(s=>have.has(s)); if(have.has(-1)) list.push(-1);
  if(S.sj!=="all" && !list.includes(S.sj)) S.sj="all";
  $("ylSj").innerHTML='<button class="ylChip'+(S.sj==="all"?" on":"")+'" data-s="all" type="button">الكل</button>'+list.map(s=>{const m=sjOf(s);return '<button class="ylChip'+(S.sj===s?" on":"")+'" data-s="'+s+'" type="button" style="--c:'+m[2]+'"><i></i>'+esc(m[0])+'</button>';}).join("");
  $("ylSj").classList.toggle("hide",!L);
}
function render(){
  if(!$("ylBody")) return;
  $("ylBr").querySelectorAll("button").forEach(b=>b.classList.toggle("on",+b.dataset.b===S.br));
  $("ylX").classList.toggle("hide",!S.q);
  chipsDraw();
  const B=$("ylBody");
  if(!L){
    if(err==="off") B.innerHTML='<div class="ylEm"><i>'+ICO.wifi+'</i><b>ما اكو انترنت</b>أول مرة تحتاج نت حتى تنزل المكتبة، وبعدها البحث يشتغل حتى بلا نت.</div>';
    else if(err) B.innerHTML='<div class="ylEm"><i>'+ICO.lib+'</i><b>المكتبة دا تتجهز</b>دا نجمع فيديوهات الأساتذة، ارجعلها بعد شوية.</div>';
    else B.innerHTML='<div class="ylList" style="margin-top:14px"><div class="ylSk"></div><div class="ylSk"></div><div class="ylSk"></div></div>';
    $("ylSub").textContent="كل شروحات أساتذة السادس بمكان واحد"; return;
  }
  const tot=L.it.filter(inBr).length, chs=new Set(L.it.filter(inBr).map(x=>x[2]));
  $("ylSub").textContent=ar(tot.toLocaleString("en"))+" فيديو من "+ar(chs.size)+" "+(chs.size>10||chs.size<3?"أستاذ":"أساتذة");
  const R=results(); let h="";
  const home=!S.q && S.ch<0;
  if(S.ch>=0){ const c=L.ch[S.ch]||[]; h+='<div class="ylCh">'+avH(S.ch)+'<div><b>'+esc(c[1])+'</b><small>'+ar(R.length)+' فيديو'+(S.sj!=="all"?' · '+esc(sjOf(S.sj)[0]):"")+'</small></div><button type="button" id="ylChX" aria-label="رجوع">'+ICO.x+'</button></div>'; }
  if(home){
    const T=[...chs].filter(ci=>S.sj==="all"||L.it.some(x=>x[2]===ci&&x[4]===S.sj&&inBr(x))).sort((a,b)=>(L.ch[b][5]||0)-(L.ch[a][5]||0));
    if(T.length) h+='<div class="ylH"><b>الأساتذة</b><small>'+ar(T.length)+'</small></div><div class="ylTch">'+T.map(ci=>{const c=L.ch[ci];return '<button class="ylT" type="button" data-c="'+ci+'">'+avH(ci)+'<span class="ylTn">'+esc(c[1])+'</span><small>'+esc(sjOf(c[2])[0])+'</small></button>';}).join("")+'</div>';
    const H=hist(), pos={}; L.it.forEach((x,i)=>{pos[x[0]]=i;});
    const HV=H.map(id=>pos[id]).filter(i=>i!==undefined && inBr(L.it[i]) && (S.sj==="all"||L.it[i][4]===S.sj)).slice(0,3);
    if(HV.length) h+='<div class="ylH"><b>شفتها مؤخراً</b></div><div class="ylList">'+HV.map(i=>vH(L.it[i],i)).join("")+'</div>';
    h+='<div class="ylH"><b>أحدث الفيديوهات</b><small>'+ar(R.length.toLocaleString("en"))+'</small></div>';
  } else if(S.q) h+='<div class="ylH"><b>النتائج</b><small>'+ar(R.length.toLocaleString("en"))+'</small></div>';
  else h+='<div class="ylH"><b>كل الفيديوهات</b></div>';
  if(!R.length) h+='<div class="ylEm"><i>'+ICO.search+'</i><b>ما لگينا شي</b>جرّب كلمة أقصر أو ثانية، أو اختار «الكل».</div>';
  else h+='<div class="ylList">'+R.slice(0,S.n).map(i=>vH(L.it[i],i)).join("")+'</div>'+(R.length>S.n?'<button class="ylMore" id="ylMore" type="button">عرض المزيد ('+ar(R.length-S.n)+')</button>':'');
  B.innerHTML=h;
  const mo=$("ylMore"); if(mo && "IntersectionObserver" in window){ const io=new IntersectionObserver(e=>{ if(e[0].isIntersecting){ io.disconnect(); S.n+=30; render(); } },{rootMargin:"300px"}); io.observe(mo); }
}

/* ---------- الأحداث ---------- */
let qT=0;
$("ylQ").addEventListener("input",()=>{ clearTimeout(qT); qT=setTimeout(()=>{ S.q=$("ylQ").value.trim(); S.n=30; render(); },120); });
$("ylQ").addEventListener("keydown",e=>{ if(e.key==="Enter") $("ylQ").blur(); });
$("ylX").onclick=()=>{ $("ylQ").value=""; S.q=""; S.n=30; render(); $("ylQ").focus(); };
$("ylBr").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; S.br=+b.dataset.b; ls("basma_ylbr",String(S.br)); S.sj="all"; S.ch=-1; S.n=30; vib(8); render(); };
$("ylSj").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; const v=b.dataset.s; S.sj=v==="all"?"all":+v; S.n=30; vib(8); render(); };
$("ylBody").onclick=e=>{
  const v=e.target.closest(".ylV"); if(v){ plOpen(+v.dataset.i); return; }
  const t=e.target.closest(".ylT"); if(t){ S.ch=+t.dataset.c; S.n=30; render(); const p=$("bkPg"); if(p) p.scrollTo({top:0,behavior:"smooth"}); return; }
  if(e.target.closest("#ylChX")){ S.ch=-1; S.n=30; render(); return; }
  if(e.target.closest("#ylMore")){ S.n+=30; render(); }
};

/* ---------- المشغّل ---------- */
let PL=null, PLbk=false;
function plOpen(i){ const x=L&&L.it[i]; if(!x) return;
  pushHist(x[0]); vib(10);
  let o=$("ylPl"); const first=!o;
  if(!o){ o=document.createElement("div"); o.id="ylPl"; document.body.appendChild(o); try{history.pushState({ylPl:1},"")}catch(e){}
    const bp=$("bkPg"); PLbk=!!(bp&&!bp.classList.contains("hide")); if(PLbk) bp.classList.add("hide"); }
  PL={i};
  const c=L.ch[x[2]]||[], m=sjOf(x[4]);
  const more=[]; for(let k=0;k<L.it.length&&more.length<20;k++){ const y=L.it[k]; if(k!==i && y[2]===x[2] && y[4]===x[4] && inBr(y)) more.push(k); }
  if(more.length<8) for(let k=0;k<L.it.length&&more.length<20;k++){ const y=L.it[k]; if(k!==i && y[2]!==x[2] && y[4]===x[4] && x[4]>=0 && inBr(y) && !more.includes(k)) more.push(k); }
  o.innerHTML='<div class="ylPh"><button type="button" id="ylPb" aria-label="رجوع">'+ICO.back+'</button><b>'+esc(c[1]||"")+'</b></div>'
   +'<div class="ylFr"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(x[0])+'?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&fs=0" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" title="فيديو"></iframe></div>'
   +'<div class="ylPi"><h3>'+esc(x[1])+'</h3><span class="ylB" style="--c:'+m[2]+'">'+esc(m[0])+'</span>'
   +'<div class="ylPm">'+avH(x[2])+'<div><b>'+esc(c[1]||"")+'</b><small>'+(x[3]?ago(x[3]):"")+'</small></div></div></div>'
   +(more.length?'<div class="ylH"><b>'+(L.it[more[0]][2]===x[2]?"من نفس الأستاذ":"فيديوهات مشابهة")+'</b></div><div class="ylList">'+more.map(k=>vH(L.it[k],k)).join("")+'</div>':'');
  o.scrollTop=0;
  $("ylPb").onclick=()=>plClose();
  o.querySelector(".ylList")&&o.querySelector(".ylList").addEventListener("click",e=>{ const v=e.target.closest(".ylV"); if(v) plOpen(+v.dataset.i); });
}
function plClose(fromPop){ const o=$("ylPl"); if(!o) return;
  if(!fromPop && history.state && history.state.ylPl){ try{history.back();return;}catch(e){} }
  o.remove(); PL=null; if(PLbk){ $("bkPg").classList.remove("hide"); PLbk=false; } render(); }
window.addEventListener("popstate",()=>{ if($("ylPl")) plClose(true); });

window.ylOpen=()=>{ render(); if(window.bkOpen) window.bkOpen("ytlBox","مكتبة الفيديو"); sync(false); };
})();
