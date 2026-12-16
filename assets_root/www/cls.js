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
.cls-room{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 12px;margin-top:30px}
.cls-s{display:flex;flex-direction:column;align-items:center;border:0;background:transparent;padding:0;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}
.cls-av{position:relative;width:54px;height:54px;border-radius:50%;z-index:1}
.cls-av .fav{width:54px!important;height:54px!important;margin:0!important;box-shadow:none!important}
.cls-av .fav .ic{width:26px;height:26px}
.cls-av .fav.pic svg{width:100%;height:100%}
.cls-av::before{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--ac);opacity:.9;animation:clsR 2.4s ease-in-out infinite}
@keyframes clsR{50%{opacity:.25;transform:scale(1.06)}}
.cls-desk{position:relative;width:88%;max-width:100px;height:40px;margin-top:-10px;border-radius:10px 10px 6px 6px;background:linear-gradient(180deg,#4A3519,#33240F);box-shadow:inset 0 2px 0 rgba(255,255,255,.08),0 8px 14px -8px rgba(0,0,0,.7)}
.cls-desk::before{content:"";position:absolute;left:50%;top:8px;width:34px;height:18px;transform:translateX(-50%);border-radius:2px;background:linear-gradient(90deg,#F4EBD8 49%,#D9CDB5 50%,#F4EBD8 51%);box-shadow:0 1px 0 rgba(0,0,0,.3)}
.cls-desk::after{content:"";position:absolute;left:12px;right:12px;bottom:-10px;height:10px;border-left:4px solid #2A1D0C;border-right:4px solid #2A1D0C}
.cls-nm{margin-top:14px;max-width:100%;padding:3px 10px;border-radius:8px;background:var(--card);font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cls-t{font-size:11.5px;color:var(--mut);margin-top:3px}
.cls-s.me .cls-nm{background:var(--ac);color:var(--onac)}
.cls-s.empty{opacity:.35;pointer-events:none}
.cls-s.empty .cls-av{background:transparent;border:2px dashed var(--hair)}
.cls-s.empty .cls-av::before{display:none}
.cls-more{grid-column:1/-1;text-align:center;font-size:13px;color:var(--mut)}
.cls-hint{text-align:center;font-size:12.5px;color:var(--mut);margin-top:26px;line-height:1.7}
html[data-mode=light] .cls-desk{background:linear-gradient(180deg,#C79A63,#A87C47)}
html[data-mode=light] .cls-desk::after{border-color:#8A6235}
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

function render(){
  const ov=$("clsOv"); if(!ov||ov.classList.contains("hide")) return;
  const D=(window.clsData&&window.clsData())||{L:[],N:0};
  $("clsN").textContent=D.N;
  const h=new Date(); $("clsBs").textContent=h.toLocaleTimeString("ar-IQ",{hour:"numeric",minute:"2-digit"});
  $("clsBt").textContent=D.N?("هسه "+D.N+" طالب يدرسون ويّاك"):"الصف فارغ، كون أول واحد";
  const R=$("clsRoom"); R.textContent="";
  D.L.forEach(x=>{
    const b=document.createElement("button"); b.type="button"; b.className="cls-s"+(x.me?" me":"");
    b.innerHTML=`<span class="cls-av"><span class="fav"></span></span><span class="cls-desk"></span><span class="cls-nm">${esc(x.me?"أنت":x.name)}</span><span class="cls-t">${x.t?("درس "+esc(window.clsFmt?window.clsFmt(x.t):x.t)):"هسه بدى"}</span>`;
    window.clsAv&&window.clsAv(b.querySelector(".fav"),x.av);
    b.onclick=()=>{ back(); setTimeout(()=>{ window.clsProf&&window.clsProf(x.id); },60); };
    R.appendChild(b);
  });
  const empty=Math.max(D.L.length?(3-D.L.length%3)%3:6, D.L.length<6?6-D.L.length:0);
  for(let i=0;i<empty;i++){ const e=document.createElement("span"); e.className="cls-s empty"; e.innerHTML='<span class="cls-av"></span><span class="cls-desk"></span><span class="cls-nm">فارغة</span>'; R.appendChild(e); }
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
