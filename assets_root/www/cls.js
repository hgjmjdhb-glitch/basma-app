/* الصف — «يدرسون الآن» كصف حقيقي: منظر من آخر الصف للسبورة، وكل طالب يدرس هسه گاعد على رحلته واسمه فوك راسه */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let tmr=null;

const CSS=`
#clsOv{position:fixed;inset:0;z-index:80;background:#0B0907;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:var(--fb);color:#fff}
#clsOv.hide{display:none}
#clsOv.c3f{overflow:hidden}
#clsOv.c3f .cls-bar{position:absolute;left:0;right:0;top:0;background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.18) 70%,transparent);pointer-events:none}
#clsOv.c3f .cls-bar>*{pointer-events:auto}
#clsOv.c3f .cls-bar button,#clsOv.c3f .cls-n{background:rgba(10,8,6,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#clsOv.c3f .cls-bar h2{text-shadow:0 2px 8px rgba(0,0,0,.6)}
#clsOv.c3f .cls-scene.cls3{position:fixed;inset:0;height:100%!important;width:100%}
#clsOv.c3f .cls-foot{display:none}
#clsOv.c3f .c3j{bottom:max(22px,env(safe-area-inset-bottom))}
.cls-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:12px;padding:max(12px,env(safe-area-inset-top)) 14px 12px;background:linear-gradient(180deg,rgba(11,9,7,.96),rgba(11,9,7,.75) 70%,transparent)}
.cls-bar button{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;display:grid;place-items:center;flex:none}
.cls-bar button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cls-bar h2{flex:1;margin:0;font-family:var(--fd);font-weight:600;font-size:21px}
.cls-n{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:99px;background:rgba(255,255,255,.08);font-size:13px;font-weight:600}
.cls-n i{width:8px;height:8px;border-radius:50%;background:#34D17A;box-shadow:0 0 8px #34D17A;animation:clsP 1.6s ease-in-out infinite}
@keyframes clsP{50%{opacity:.35}}
.cls-scene{position:relative;max-width:520px;margin:-6px auto 0;overflow:hidden}
.cls-scene>svg.room{position:absolute;inset:0;width:100%;height:100%;display:block}
.cls-seat{position:absolute;padding:0;border:0;background:transparent;transform:translateX(-50%);-webkit-tap-highlight-color:transparent;cursor:pointer}
.cls-seat svg{display:block;width:100%;height:auto;overflow:visible}
.cls-seat.empty{pointer-events:none;opacity:.8}
.cls-tag{position:absolute;left:50%;top:22%;transform:translate(-50%,-100%);z-index:2;white-space:nowrap;padding:2px 8px;border-radius:99px;background:rgba(10,8,6,.72);color:#F6EBD6;font-weight:700;line-height:1.5;box-shadow:0 2px 6px rgba(0,0,0,.4);max-width:150px;overflow:hidden;text-overflow:ellipsis}
.cls-seat.me .cls-tag{background:var(--ac);color:var(--onac)}
.cls-hd{animation:clsHd 6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes clsHd{0%,100%{transform:rotate(0)}35%{transform:rotate(-3deg)}65%{transform:rotate(2deg)}}
@media (prefers-reduced-motion:reduce){.cls-hd{animation:none}}
.cls-scene.cls3{max-width:none;margin:0;overflow:hidden;background:#e9e7e1}
.cls-scene .cls3c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.cls-scene.cls3::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 85% 75% at 50% 42%,transparent 58%,rgba(10,8,6,.34))}
.cls-scene .cls3t{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.cls3tag{position:absolute;left:0;top:0;pointer-events:auto;white-space:nowrap;padding:3px 10px;border-radius:99px;border:0;background:rgba(10,8,6,.74);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#F6EBD6;font:700 13px var(--fd);line-height:1.5;box-shadow:0 4px 14px rgba(0,0,0,.35);transform-origin:50% 100%}
.cls3tag small{margin-inline-start:6px;font-weight:600;opacity:.75;font-size:11px}
.cls3tag.me{background:var(--ac);color:var(--onac)}
.cls3tag.tch{pointer-events:none;background:linear-gradient(135deg,#ffe58a,#F5C542 55%,#c9961a);color:#2a1d00;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.cls3l{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#5a5a55;font-size:14px}
.cls3l span{width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,201,60,.2);border-top-color:#FFC93C;animation:z3s 1s linear infinite}
@keyframes z3s{to{transform:rotate(360deg)}}
.cls-foot{max-width:520px;margin:0 auto;padding:14px 16px 40px;text-align:center;font-size:12.5px;color:#BFAF95;line-height:1.8}
.cls-more{display:inline-block;margin-bottom:6px;padding:4px 12px;border-radius:99px;background:rgba(255,255,255,.07);color:#F0E2C6;font-weight:600}
`;

function hsh(t){ let h=0; t=String(t||""); for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))|0; return Math.abs(h); }
function shade(c,k){ const m=/^#?([0-9a-f]{6})$/i.exec(c||""); if(!m) return c||"#ccc"; const n=parseInt(m[1],16); let r=n>>16,g=(n>>8)&255,b=n&255; r=Math.round(r*k); g=Math.round(g*k); b=Math.round(b*k); return "rgb("+r+","+g+","+b+")"; }

/* طالب من الخلف گاعد على رحلته */
function student(x){
  const F=(window.clsFig&&window.clsFig(x.av,hsh(x.id)))||{};
  const sh=shade(F.shirt||"#E9ECF2",.82), sk=F.skin||"#C68A60", hr=F.hair||"#2b1a14", d=(hsh(x.id)%23)/10;
  let g='<svg viewBox="0 0 100 130" aria-hidden="true">';
  if(x.me) g+='<ellipse cx="50" cy="96" rx="46" ry="30" fill="var(--ac)" opacity=".22"/>';
  g+='<path d="M10 60H90L97 73H3Z" fill="#9A6A3A"/><path d="M3 73H97V79H3Z" fill="#6B4523"/><path d="M6 79V118M94 79V118" stroke="#4A2F17" stroke-width="3"/>';
  g+='<path d="M36 62L50 64L64 62L66 70L50 72L34 70Z" fill="#EFE6D2" opacity=".9"/>';
  g+='<path d="M23 128L26 88Q29 70 50 68Q71 70 74 88L77 128Z" fill="'+sh+'"/>';
  g+='<path d="M30 84Q22 78 16 72" stroke="'+sh+'" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M70 84Q78 78 84 72" stroke="'+sh+'" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g+='<path d="M50 72V124" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>';
  g+='<g class="cls-hd" style="animation-delay:-'+d+'s">';
  if(F.hj){
    g+='<path d="M31 50Q29 74 22 90L78 90Q71 74 69 50Z" fill="'+F.hj+'"/><ellipse cx="50" cy="45" rx="18" ry="20" fill="'+F.hj+'"/><path d="M36 38Q50 30 64 38" stroke="rgba(0,0,0,.12)" stroke-width="2" fill="none"/>';
  } else {
    g+='<rect x="44" y="56" width="12" height="13" rx="4" fill="'+sk+'"/><circle cx="33.5" cy="47" r="4" fill="'+sk+'"/><circle cx="66.5" cy="47" r="4" fill="'+sk+'"/><ellipse cx="50" cy="45" rx="16.5" ry="18.5" fill="'+sk+'"/>';
    if(F.st==="long") g+='<path d="M33 46Q33 25 50 25Q67 25 67 46L71 86L29 86Z" fill="'+hr+'"/>';
    else if(F.st==="curly") g+='<g fill="'+hr+'"><circle cx="38" cy="34" r="9"/><circle cx="50" cy="29" r="10"/><circle cx="62" cy="34" r="9"/><circle cx="35" cy="45" r="7"/><circle cx="65" cy="45" r="7"/><circle cx="50" cy="44" r="12"/><circle cx="42" cy="52" r="6"/><circle cx="58" cy="52" r="6"/></g>';
    else { g+='<path d="M34 50Q32 27 50 26Q68 27 66 50Q59 57 50 57Q41 57 34 50Z" fill="'+hr+'"/>';
      if(F.st==="pony") g+='<path d="M50 50Q56 62 52 78Q46 66 48 52Z" fill="'+hr+'"/>';
      if(F.st==="bun") g+='<circle cx="50" cy="30" r="8" fill="'+hr+'"/>';
      if(F.st==="cap"&&F.cap) g+='<path d="M33 40Q33 24 50 24Q67 24 67 40Z" fill="'+F.cap+'"/>'; }
  }
  g+='</g>';
  g+='<rect x="27" y="96" width="46" height="20" rx="4" fill="#5B3B1F"/><rect x="31" y="100" width="38" height="3" rx="1.5" fill="#6F4826"/><path d="M30 116V130M70 116V130" stroke="#43290F" stroke-width="4"/>';
  return g+'</svg>';
}
function emptySeat(){
  return '<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M10 60H90L97 73H3Z" fill="#8A5E33"/><path d="M3 73H97V79H3Z" fill="#5E3D1F"/><path d="M6 79V118M94 79V118" stroke="#432A14" stroke-width="3"/><rect x="27" y="96" width="46" height="20" rx="4" fill="#4E331B"/><rect x="31" y="100" width="38" height="3" rx="1.5" fill="#5E3E20"/><path d="M30 116V130M70 116V130" stroke="#3A230D" stroke-width="4"/></svg>';
}

/* الغرفة: الحايط والسبورة والشباك والساعة والأرضية */
function room(W,H,wb,N){
  const night=(()=>{ const h=new Date().getHours(); return h<6||h>=18; })();
  const sky=night?['#0E1B3A','#1D2E57']:['#9ED3F5','#E4F3FC'];
  const L=W*0.1, R=W*0.9;
  let s='<svg class="room" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs>'
   +'<linearGradient id="cwF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3E24"/><stop offset="1" stop-color="#2E1F12"/></linearGradient>'
   +'<linearGradient id="cwW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3226"/><stop offset="1" stop-color="#4A3F30"/></linearGradient>'
   +'<linearGradient id="cwS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sky[0]+'"/><stop offset="1" stop-color="'+sky[1]+'"/></linearGradient>'
   +'<radialGradient id="cwL" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".35"/><stop offset="1" stop-color="#FFE9B0" stop-opacity="0"/></radialGradient>'
   +'</defs>';
  s+='<rect x="0" y="'+wb+'" width="'+W+'" height="'+(H-wb)+'" fill="url(#cwF)"/>';
  for(let k=-8;k<=8;k++){ const x0=W/2+k*W*0.045, x1=W/2+k*W*0.16; s+='<path d="M'+x0+' '+wb+'L'+x1+' '+H+'" stroke="rgba(0,0,0,.22)" stroke-width="1.2"/>'; }
  s+='<rect x="0" y="0" width="'+W+'" height="'+wb+'" fill="url(#cwW)"/><rect x="0" y="'+(wb-8)+'" width="'+W+'" height="8" fill="#2A2118"/>';
  s+='<path d="M0 0L'+L+' 0L'+L+' '+wb+'L0 '+(wb+H*0.18)+'Z" fill="#30281E"/><path d="M'+W+' 0L'+R+' 0L'+R+' '+wb+'L'+W+' '+(wb+H*0.18)+'Z" fill="#2B241B"/>';
  const wy=wb*0.25, wh=wb*0.5;
  s+='<path d="M'+(L*0.15)+' '+(wy+6)+'L'+(L*0.85)+' '+(wy)+'L'+(L*0.85)+' '+(wy+wh)+'L'+(L*0.15)+' '+(wy+wh+10)+'Z" fill="url(#cwS)" stroke="#D9CBB0" stroke-width="2"/>';
  if(night) s+='<circle cx="'+(L*0.6)+'" cy="'+(wy+wh*0.3)+'" r="3.5" fill="#F4F1DE"/>';
  const bw=W*0.56, bx=(W-bw)/2, by=wb*0.2, bh=wb*0.5;
  s+='<rect x="'+(bx-6)+'" y="'+(by-6)+'" width="'+(bw+12)+'" height="'+(bh+12)+'" rx="4" fill="#6B4A2A"/><rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="2" fill="#1E3B2D"/>';
  s+='<rect x="'+(bx+bw*0.1)+'" y="'+(by+bh+6)+'" width="'+(bw*0.8)+'" height="4" rx="2" fill="#4E3520"/>';
  s+='<text x="'+(W/2)+'" y="'+(by+bh*0.46)+'" text-anchor="middle" font-size="'+Math.max(13,W*0.042)+'" font-weight="700" fill="#EEF4EC" font-family="Readex Pro, sans-serif">'+(N?("هسه "+N+" طالب يدرسون"):"الصف فارغ")+'</text>';
  s+='<text x="'+(W/2)+'" y="'+(by+bh*0.78)+'" text-anchor="middle" font-size="'+Math.max(10,W*0.03)+'" fill="#CFE0D2" opacity=".8" font-family="IBM Plex Sans Arabic, sans-serif">'+(N?"ادرسوا بهدوء":"كون أول واحد")+'</text>';
  const cx=R-W*0.07, cy=by+bh*0.3, h=new Date(), a1=(h.getHours()%12+h.getMinutes()/60)*30, a2=h.getMinutes()*6;
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(W*0.028)+'" fill="#F3EEE2" stroke="#2A2118" stroke-width="2"/>';
  const hand=(a,l,w)=>'<path d="M'+cx+' '+cy+'L'+(cx+Math.sin(a*Math.PI/180)*l)+' '+(cy-Math.cos(a*Math.PI/180)*l)+'" stroke="#222" stroke-width="'+w+'" stroke-linecap="round"/>';
  s+=hand(a1,W*0.014,2)+hand(a2,W*0.021,1.3);
  for(const fx of [.3,.7]) s+='<ellipse cx="'+(W*fx)+'" cy="0" rx="'+(W*0.32)+'" ry="'+(wb*1.1)+'" fill="url(#cwL)"/>';
  s+='<path d="M0 '+(wb+H*0.05)+'L'+(W*0.35)+' '+(wb+H*0.25)+'L'+(W*0.2)+' '+(wb+H*0.45)+'L0 '+(wb+H*0.3)+'Z" fill="'+(night?"#6E8BD0":"#FFF1C8")+'" opacity=".07"/>';
  return s+'</svg>';
}

function build(){
  if($("clsOv")) return;
  const st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  const d=document.createElement("div"); d.id="clsOv"; d.className="hide"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","الصف");
  d.innerHTML='<div class="cls-bar"><button type="button" id="clsX" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><h2>الصف</h2><span class="cls-n"><i></i><span id="clsN">0</span> يدرسون هسه<span class="lvR" id="clsR" aria-label="تحديث">↻</span></span></div><div class="cls-scene" id="clsScene"></div><div class="cls-foot" id="clsFoot"></div>';
  document.body.appendChild(d);
  $("clsX").onclick=back;
  addEventListener("resize",()=>{ if(!$("clsOv").classList.contains("hide")) render(); });
}

/* v362: الصف الواقعي ثلاثي الأبعاد (cls3d.js)، والرسم القديم احتياط إذا الجهاز ما يدعم */
let R3=null, R3fail=false, R3load=null;
/* v405: فتح ملف طالب من الصف: نخلي الصف بسجل الرجوع، فـ«رجوع» من الملف يرجعك للصف نفسه */
function pick(id){ close(); window.clsProf&&window.clsProf(id); }
function render3(D){
  const sc=$("clsScene");
  if(R3){ R3.update(D); return true; }
  if(R3fail) return false;
  if(!R3load){ sc.classList.add("cls3"); sc.style.height="100%"; const ov=document.getElementById("clsOv"); if(ov) ov.classList.add("c3f"); sc.innerHTML='<div class="cls3l"><span></span>جاي يتجهز الصف…</div>';
    R3load=import("./cls3d.js").then(m=>{ sc.innerHTML=""; R3=m.mount(sc,pick); R3.update((window.clsData&&window.clsData())||{L:[],N:0}); }).catch(e=>{ console.warn(e); R3fail=true; const ov2=document.getElementById("clsOv"); if(ov2) ov2.classList.remove("c3f"); sc.classList.remove("cls3"); sc.style.height=""; render(); }); }
  return true;
}
function render(){
  const ov=$("clsOv"); if(!ov||ov.classList.contains("hide")) return;
  const D=(window.clsData&&window.clsData())||{L:[],N:0};
  $("clsN").textContent=D.N;
  if(render3(D)){ const cap=(R3&&R3.cap)||48; $("clsFoot").style.display="none";$("clsFoot").innerHTML=(D.N>Math.min(D.L.length,cap)?'<span class="cls-more">و'+(D.N-Math.min(D.L.length,cap))+' طالب غيرهم يدرسون هسه</span><br>':'')+'كل طالب يشغّل المؤقت يگعد بالصف واسمه يطلع فوك راسه.<br>دوس على أي طالب حتى تشوف ملفه.<br>امشي بالدائرة اللي تحت، واسحب بإصبعك حتى تلف 360°، وقرّب بإصبعين.'; return; }
  const sc=$("clsScene"), W=Math.min(sc.clientWidth||innerWidth,520), k=W/390;
  const per=4, R=Math.max(4,Math.ceil(D.L.length/per)), wb=Math.round(170*k);
  const rows=[]; let y=wb+18*k;
  for(let r=0;r<R;r++){ const t=R===1?1:r/(R-1), s=0.5+0.5*Math.pow(t,1.1); y+=(r===0?60:92)*s*k; rows.push({s,y,t}); }
  const H=Math.round(y+28*k);
  sc.style.height=H+"px";
  let html=room(W,H,wb,D.N);
  const seats=[];
  for(let r=0;r<R;r++){ const row=rows[r], hw=W*(0.2+0.25*row.t), xs=[-0.92,-0.38,0.38,0.92];
    for(let c=0;c<per;c++) seats.push({x:W/2+xs[c]*hw, y:row.y, s:row.s}); }
  // نوزّع الطلاب من الصف القريب علينا للقدّام، وأنت أول واحد بالنص
  const order=[]; for(let r=R-1;r>=0;r--) for(const c of [1,2,0,3]) order.push(r*per+c);
  const L=D.L.slice().sort((a,b)=>(b.me-a.me));
  const occ={}; L.forEach((x,i)=>{ if(i<order.length) occ[order[i]]=x; });
  seats.forEach((p,idx)=>{
    const x=occ[idx], w=Math.round(104*p.s*k), top=(p.y-w*1.3).toFixed(1), left=p.x.toFixed(1);
    if(x){ const fs=Math.max(9,Math.round(12.5*p.s*k));
      html+='<button type="button" class="cls-seat'+(x.me?' me':'')+'" data-id="'+esc(x.id)+'" style="left:'+left+'px;top:'+top+'px;width:'+w+'px" aria-label="'+esc(x.me?"أنت":x.name)+'"><span class="cls-tag" style="font-size:'+fs+'px">'+esc(x.me?"أنت":x.name)+(window.bsmVer&&window.bsmVer(x.id)?window.bsmVB:'')+'</span>'+student(x)+'</button>';
    } else html+='<span class="cls-seat empty" style="left:'+left+'px;top:'+top+'px;width:'+w+'px">'+emptySeat()+'</span>';
  });
  sc.innerHTML=html;
  sc.querySelectorAll(".cls-seat[data-id]").forEach(b=>b.onclick=()=>{ const id=b.dataset.id; close(); window.clsProf&&window.clsProf(id); });
  $("clsFoot").style.display="none";$("clsFoot").innerHTML=(D.N>D.L.length?'<span class="cls-more">و'+(D.N-D.L.length)+' طالب غيرهم يدرسون هسه</span><br>':'')+'كل طالب يشغّل المؤقت يگعد بالصف واسمه يطلع فوك راسه.<br>دوس على أي طالب حتى تشوف ملفه.';
}

function open(noPush){
  build(); $("clsOv").classList.remove("hide"); $("clsOv").scrollTop=0;
  if(!noPush){ try{ history.pushState({cls:1},""); }catch(e){} }
  render(); Promise.resolve(window.clsPull&&window.clsPull(60)).then(render,render);
  clearInterval(tmr); tmr=setInterval(render,30000); const cr=document.getElementById("clsR"); if(cr) cr.onclick=async(e)=>{ e.stopPropagation(); cr.classList.add("spin"); try{ await (window.bsmLiveRefresh&&window.bsmLiveRefresh(60)); }catch(x){} cr.classList.remove("spin"); render(); }; /* v602: الصف يجيب الطلاب بس من ينفتح، وبعدها يرسم من اللي عنده */
}
function back(){ if(history.state&&history.state.cls){ try{ history.back(); return; }catch(e){} } close(); }
function close(){ const o=$("clsOv"); if(!o||o.classList.contains("hide")) return; o.classList.add("hide"); clearInterval(tmr); if(R3){ try{ R3.dispose(); }catch(e){} R3=null; R3load=null; const sc=$("clsScene"); if(sc){ sc.innerHTML=""; } } }
window.addEventListener("popstate",()=>{ const st=history.state; if(st&&st.cls){ const o=$("clsOv"); if(!o||o.classList.contains("hide")) open(true); return; } close(); });
window.clsOpen=open;
window.clsRender=render;
})();
