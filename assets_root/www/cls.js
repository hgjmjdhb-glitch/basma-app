/* الصف — «يدرسون الآن» كصف دراسي: كل طالب يدرس هسه گاعد على رحلته واسمه عليها */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let tmr=null;

const CSS=`
#clsOv{position:fixed;inset:0;z-index:80;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:var(--fb);color:var(--tx)}
#clsOv.hide{display:none}
.cls-in{max-width:520px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 16px 40px}
.cls-top{display:flex;align-items:center;gap:12px}
.cls-top button{width:40px;height:40px;border-radius:50%;border:0;background:var(--card);color:var(--tx);display:grid;place-items:center;flex:none}
.cls-top button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cls-top h2{flex:1;margin:0;font-family:var(--fd);font-weight:600;font-size:22px}
.cls-n{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:99px;background:var(--card);font-size:13px;font-weight:600}
.cls-n i{width:8px;height:8px;border-radius:50%;background:#34D17A;box-shadow:0 0 8px #34D17A;animation:clsP 1.6s ease-in-out infinite}
@keyframes clsP{50%{opacity:.35}}
.cls-board{position:relative;margin:18px 6px 0;height:110px;border-radius:14px;background:linear-gradient(160deg,#1B3A2C,#10261C);border:6px solid #5A4126;box-shadow:inset 0 0 30px rgba(0,0,0,.45),0 10px 30px -12px rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#EAF2EC;text-align:center}
.cls-board b{font-family:var(--fd);font-size:20px;font-weight:600;letter-spacing:.2px}
.cls-board small{font-size:12.5px;opacity:.75}
.cls-board::after{content:"";position:absolute;bottom:-12px;left:18%;right:18%;height:6px;border-radius:3px;background:#5A4126}
.cls-tdesk{width:120px;height:16px;margin:22px auto 0;border-radius:6px;background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 40%,#3A2A14),#2A1E0E);box-shadow:0 6px 14px -6px rgba(0,0,0,.6)}
.cls-room{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 8px;margin:26px -16px 0;padding:22px 12px 26px;background:linear-gradient(180deg,rgba(0,0,0,.25),transparent 40px),repeating-linear-gradient(90deg,#2A1E12 0 46px,#25190F 46px 48px);border-top:3px solid #3A2A18}
html[data-mode=light] .cls-room{background:repeating-linear-gradient(90deg,#D9B98E 0 46px,#CFAE82 46px 48px);border-top-color:#B89466}
.cls-s{display:flex;flex-direction:column;align-items:center;border:0;background:transparent;padding:0;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent;min-width:0}
.cls-sc{position:relative;display:block;width:100%;max-width:120px}
.cls-sc svg{display:block;width:100%;height:auto;overflow:visible}
.cls-nm{position:absolute;left:8%;right:8%;bottom:4%;text-align:center;font-size:11.5px;font-weight:700;color:#F6E7C8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 0 rgba(0,0,0,.5)}
.cls-s.me .cls-nm{color:#FFD45A}
.cls-t{font-size:11px;color:#C9B89A;margin-top:4px;background:rgba(0,0,0,.35);padding:1px 8px;border-radius:99px}
html[data-mode=light] .cls-t{color:#4A3720;background:rgba(255,255,255,.5)}
.cls-s.empty{opacity:.45;pointer-events:none}
.cls-hd{animation:clsHd 5s ease-in-out infinite;transform-origin:60px 66px}
@keyframes clsHd{0%,100%{transform:rotate(0)}30%{transform:rotate(-2.5deg) translateY(1px)}60%{transform:rotate(1.5deg)}}
.cls-pen{animation:clsPn 1.1s ease-in-out infinite;transform-origin:73px 109px}
@keyframes clsPn{0%,100%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}50%{transform:translate(1px,0)}75%{transform:translate(-2px,1px)}}
@media (prefers-reduced-motion:reduce){.cls-hd,.cls-pen{animation:none}}
.cls-more{grid-column:1/-1;text-align:center;font-size:13px;color:#C9B89A}
.cls-hint{text-align:center;font-size:12.5px;color:var(--mut);margin-top:18px;line-height:1.7}
`;

function build(){
  if($("clsOv")) return;
  const st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  const d=document.createElement("div"); d.id="clsOv"; d.className="hide"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","الصف");
  d.innerHTML=`<div class="cls-in"><div class="cls-top"><button type="button" id="clsX" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><h2>الصف</h2><span class="cls-n"><i></i><span id="clsN">0</span> يدرسون هسه</span></div>
<div class="cls-board"><b id="clsBt">ادرسوا بهدوء</b><small id="clsBs"></small></div><div class="cls-tdesk"></div>
<div class="cls-room" id="clsRoom"></div><div class="cls-hint">كل طالب يشغّل المؤقت يگعد بالصف ويطلع اسمه على رحلته.<br>دوس على أي طالب حتى تشوف ملفه.</div></div>`;
  document.body.appendChild(d);
  $("clsX").onclick=back;
}


function hsh(t){ let h=0; t=String(t||""); for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))|0; return Math.abs(h); }
function scene(x,empty){
  const chair='<rect x="27" y="50" width="66" height="52" rx="9" fill="#5B3B1F"/><rect x="33" y="56" width="54" height="5" rx="2.5" fill="#6E4826"/><rect x="33" y="66" width="54" height="5" rx="2.5" fill="#6E4826"/>';
  const desk='<path d="M5 104H115L120 115H0Z" fill="#A9763D"/><path d="M5 104H115L116 106H4Z" fill="#C48C4C"/><rect x="1" y="115" width="118" height="25" rx="2" fill="#6E4521"/><rect x="1" y="115" width="118" height="2.5" fill="#55341A"/>';
  if(empty) return '<svg viewBox="0 0 120 140" aria-hidden="true">'+chair+desk+'</svg>';
  const F=(window.clsFig&&window.clsFig(x.av,hsh(x.id)))||{svg:"",shirt:"#EDEFF3",skin:"#D9A272"};
  const sh=F.shirt||"#EDEFF3", sk=F.skin||"#D9A272", d=(hsh(x.id)%17)/10;
  let g='<svg viewBox="0 0 120 140" aria-hidden="true">';
  if(x.me) g+='<circle cx="60" cy="52" r="40" fill="var(--ac)" opacity=".18"/>';
  g+=chair;
  g+='<path d="M30 132L33 88Q35 72 50 69H70Q85 72 87 88L90 132Z" fill="'+sh+'"/><path d="M50 69L60 80L70 69" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="2"/>';
  g+='<g class="cls-hd" style="animation-delay:-'+d+'s"><svg x="24" y="9" width="72" height="72" viewBox="0 0 100 100">'+F.svg+'</svg></g>';
  g+=desk;
  g+='<path d="M41 99L59 101V112L38 110Z" fill="#F4EBD8"/><path d="M79 99L61 101V112L82 110Z" fill="#EADFC8"/><path d="M43 103L56 104M43 106L56 107M64 104L77 103M64 107L77 106" stroke="#B9AC92" stroke-width=".8"/>';
  g+='<path d="M36 84Q38 100 46 108" stroke="'+sh+'" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M84 84Q82 100 74 108" stroke="'+sh+'" stroke-width="11" fill="none" stroke-linecap="round"/>';
  g+='<circle cx="47" cy="109" r="5" fill="'+sk+'"/><g class="cls-pen" style="animation-delay:-'+d+'s"><path d="M75 110L83 97" stroke="#F2C14E" stroke-width="2.6" stroke-linecap="round"/><path d="M75 110L76.5 107.6" stroke="#333" stroke-width="2.6" stroke-linecap="round"/><circle cx="73" cy="109" r="5" fill="'+sk+'"/></g>';
  return g+'</svg>';
}
function render(){
  const ov=$("clsOv"); if(!ov||ov.classList.contains("hide")) return;
  const D=(window.clsData&&window.clsData())||{L:[],N:0};
  $("clsN").textContent=D.N;
  const h=new Date(); $("clsBs").textContent=h.toLocaleTimeString("ar-IQ",{hour:"numeric",minute:"2-digit"});
  $("clsBt").textContent=D.N?("هسه "+D.N+" طالب يدرسون ويّاك"):"الصف فارغ، كون أول واحد";
  const R=$("clsRoom"); R.textContent="";
  D.L.forEach(x=>{
    const b=document.createElement("button"); b.type="button"; b.className="cls-s"+(x.me?" me":"");
    b.innerHTML=`<span class="cls-sc">${scene(x)}<span class="cls-nm">${esc(x.me?"أنت":x.name)}</span></span><span class="cls-t">${x.t?("درس "+esc(window.clsFmt?window.clsFmt(x.t):x.t)):"هسه بدى"}</span>`;
    b.onclick=()=>{ back(); setTimeout(()=>{ window.clsProf&&window.clsProf(x.id); },60); };
    R.appendChild(b);
  });
  const empty=Math.max(D.L.length?(3-D.L.length%3)%3:6, D.L.length<6?6-D.L.length:0);
  for(let i=0;i<empty;i++){ const e=document.createElement("span"); e.className="cls-s empty"; e.innerHTML='<span class="cls-sc">'+scene(null,true)+'</span><span class="cls-t">رحلة فارغة</span>'; R.appendChild(e); }
  if(D.N>D.L.length){ const m=document.createElement("div"); m.className="cls-more"; m.textContent="و"+(D.N-D.L.length)+" طالب غيرهم يدرسون هسه"; R.appendChild(m); }
}

function open(){
  build(); $("clsOv").classList.remove("hide"); $("clsOv").scrollTop=0;
  try{ history.pushState({cls:1},""); }catch(e){}
  render(); Promise.resolve(window.clsPull&&window.clsPull(60)).then(render,render);
  clearInterval(tmr); tmr=setInterval(()=>{ Promise.resolve(window.clsPull&&window.clsPull(60)).then(render,render); },30000);
}
function back(){ if(history.state&&history.state.cls){ try{ history.back(); return; }catch(e){} } close(); }
function close(){ const o=$("clsOv"); if(!o||o.classList.contains("hide")) return; o.classList.add("hide"); clearInterval(tmr); }
window.addEventListener("popstate",()=>close());
window.clsOpen=open;
window.clsRender=render;
})();
