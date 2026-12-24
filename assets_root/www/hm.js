/* الرئيسية — تصميم «بصمة هادئ»: البصمة الذهبية تتلوّن حسب دراسة اليوم + كل المميزات */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const NS="http://www.w3.org/2000/svg";
const go=v=>{ try{ window.showView&&window.showView(v); }catch(e){} };
const px=id=>{ const b=$(id); if(b) b.click(); };
const bk=(id,t)=>{ try{ window.bkOpen&&window.bkOpen(id,t); }catch(e){} };

/* ---------- البصمة ---------- */
function rnd(seed){ let s=seed; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
const FP=(function(){
  const R=rnd(5), N=16, segs=[];
  const pt=(i,a)=>{ const rx=6+i*6.3, ry=rx*1.3, w=1+0.03*Math.sin(3*a+i*.7)+0.02*Math.sin(5*a-i);
    let x=rx*w*Math.cos(a), y=ry*w*Math.sin(a); if(y>0) y*=0.78; return [x+120,y-8+125]; };
  for(let i=0;i<N;i++){
    const gap=i<3?0:Math.min(4+i*0.7,14), a0=90+gap/2, a1=450-gap/2;
    const nc=Math.floor(R()*3), cuts=[]; for(let k=0;k<nc;k++) cuts.push(a0+30+R()*(a1-a0-60)); cuts.sort((a,b)=>a-b);
    const bd=[a0]; cuts.forEach(c=>bd.push(c-3,c+3)); bd.push(a1);
    for(let k=0;k<bd.length;k+=2){ const s=bd[k], e=bd[k+1], n=Math.max(8,Math.floor((e-s)/2.5)), pts=[];
      for(let j=0;j<=n;j++){ const a=s+(e-s)*j/n; pts.push({p:pt(i,a*Math.PI/180),ang:((a-270)%360+360)%360}); }
      segs.push({ring:i,pts}); }
  }
  const bottom=[]; for(let k=0;k<3;k++){ const y0=80+k*9, h=70-k*14, pts=[]; for(let t=0;t<=30;t++){ const x=-h+2*h*t/30; pts.push([x+120,y0-6*(x/h)*(x/h)+125]); } bottom.push(pts); }
  return {N,segs,bottom};
})();
function fpPaths(P){
  let on="",off=""; const lit=P*FP.N;
  const add=(pts,isOn)=>{ if(pts.length<2) return; const d="M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L")+" "; if(isOn) on+=d; else off+=d; };
  FP.segs.forEach(sg=>{ const fr=Math.max(0,Math.min(1,lit-sg.ring)); let cur=null,run=[];
    sg.pts.forEach(q=>{ const l=q.ang<fr*360; if(cur===null) cur=l; if(l!==cur){ run.push(q.p); add(run,cur); run=[q.p]; cur=l; } else run.push(q.p); });
    add(run,cur); });
  FP.bottom.forEach(pts=>add(pts,P>=1));
  return {on,off};
}
let lastP=-1;
function fpDraw(P){
  P=Math.max(0,Math.min(1,P||0)); if(Math.abs(P-lastP)<0.004) return; lastP=P;
  const d=fpPaths(P); $("hmFpOff").setAttribute("d",d.off); $("hmFpOn").setAttribute("d",d.on); $("hmFpGlow").setAttribute("d",d.on);
}

/* ---------- المزامنة ويا المؤقت ---------- */
function sync(){
  const v=$("vHome"); if(!v||v.classList.contains("hide")) return;
  try{
    const C=window.calmData&&window.calmData(), live=!!(C&&(C.run||!C.full));
    v.classList.toggle("live",live); v.classList.toggle("brk",!!(live&&!C.isF));
    $("hmGo").classList.toggle("hide",live); $("hmCtl").classList.toggle("hide",!live);
    $("hmTday").classList.toggle("hide",!live); if(live) window.__sT($("hmTdayN"),($("cnt")&&$("cnt").textContent)||"0");
    if(live){
      // جلسة شغّالة: البصمة تمتلي ويا الجلسة، والرقم هو وقت المؤقت، وتگدر توكفه من هنا
      const el=C.secs-C.left; fpDraw(C.mode==="open"?Math.min(1,el/3000):el/C.secs);
      window.__sT($("hmCnt"),($("time")&&$("time").textContent)||"");
      window.__sT($("hmGoal"),(C.run?(C.isF?"⏳ ":"☕ "):"⏸ متوقف · ")+C.lb+(C.isF?" · "+C.subj:""));
      if($("hmPI").dataset.r!==String(C.run)){ $("hmPI").dataset.r=String(C.run); $("hmPI").innerHTML=C.run?'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>':'<path d="M7 4v16l13-8z"/>'; window.__sT($("hmPT"),C.run?"إيقاف مؤقت":"كمّل"); }
    } else {
      const gb=$("gbar"), w=gb?parseFloat(gb.style.width)||0:0; fpDraw(w/100);
      window.__sT($("hmCnt"),($("cnt")&&$("cnt").textContent)||"0");
      const gt=($("gtxt")&&$("gtxt").textContent)||""; const m=gt.match(/من\s+(.+)$/);
      window.__sT($("hmGoal"),/حققت/.test(gt)?"حققت هدفك اليوم":(m?"درست اليوم من هدف "+m[1]:"درست اليوم"));
    }
    window.__sT($("hmStk"),($("stk")&&$("stk").textContent)||"0");
    const nm=(($("wn")&&$("wn").textContent)||"").trim(); { const vb=(window.bsmMeVer&&window.bsmMeVer())?(window.bsmVB||""):"", sg=(nm||"يا بطل")+"|"+vb, E=$("hmName"); if(E.dataset.s!==sg){ E.dataset.s=sg; E.textContent=nm||"يا بطل"; if(vb) E.insertAdjacentHTML("beforeend",vb); } }
    const h=new Date().getHours(); window.__sT($("hmHi"),h<12?"صباح الخير":h<17?"هلا بيك":"مساء الخير");
    const run=document.body.classList.contains("run"); window.__sT($("hmGoT"),run?("كمّل · "+(($("time")&&$("time").textContent)||"")):"ابدأ جلسة");
    const o=$("subj")&&$("subj").selectedOptions[0]; window.__sT($("hmSubj"),o?("كمّل "+o.text):"كمّل دراستك");
    const D=window.clsData&&window.clsData(); if(D){ window.__sT($("hmLiveN"),D.N); const sig=D.L.slice(0,3).map(x=>x.id).join(","); const lv=$("hmLav"); if(lv.dataset.s!==sig){ lv.dataset.s=sig; lv.textContent=""; D.L.slice(0,3).forEach(x=>{ const s=document.createElement("span"); s.className="fav"; window.clsAv&&window.clsAv(s,x.av); lv.appendChild(s); }); } }
  }catch(e){}
}
/* إعلان الحساب الرسمي فوك بالرئيسية */
function annSync(){
  const A=window.__ann, top=document.getElementById("hmLiveTop"); if(!top) return;
  let el=$("hmAnn"); let seen=0; try{ seen=+localStorage.getItem("basma_ann_seen")||0; }catch(e){}
  if(!A||!A.x||A.t<=seen){ if(el) el.remove(); return; }
  if(el&&el.dataset.t===String(A.t)) return;
  if(el) el.remove(); el=document.createElement("div"); el.id="hmAnn"; el.className="hm-ann"; el.dataset.t=String(A.t);
  el.innerHTML='<span class="ai">📣</span><div class="at"><b>بصمة'+(window.bsmVB||"")+'</b><p></p></div><button type="button" aria-label="سد الإعلان"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  el.querySelector("p").textContent=A.x;
  el.querySelector("button").onclick=()=>{ try{ localStorage.setItem("basma_ann_seen",String(A.t)); }catch(e){} el.remove(); };
  top.insertAdjacentElement("afterend",el);
}
window.hmSync=sync;
window.bsmFP=fpPaths;


/* ---------- إعلانات الرئيسية: سلايدات تتقلّب ---------- */
/* سلايدر إعلانات: تلقائي كل ٥ ثواني، سحب يمين ويسار، دوران لا نهائي، مؤشرات */
function carBuild(){
  const host=$("hmCar"); if(!host||host.dataset.ok) return; host.dataset.ok=1;
  const ADS=(window.BSM_ADS||[]).filter(x=>x&&x.t); if(!ADS.length){ host.style.display="none"; return; }
  const ACT={ room:()=>window.rmOpen&&window.rmOpen(), duel:()=>window.qdOpen&&window.qdOpen(), isl:()=>px("islOpen"), adab:()=>px("adOpen"), ess:()=>px("essOpenT"), lab:()=>window.labOpen&&window.labOpen(), errors:()=>window.elOpen&&window.elOpen() };
  const card=(x,i)=>'<div class="ad" data-i="'+i+'" style="--tone:'+(x.tone||"#F2C14E")+'" role="group" aria-roledescription="إعلان" aria-label="'+String(x.t).replace(/<br>/g," ")+'"><div class="ad-in"><span class="ad-bg"></span><span class="ad-sh"></span><img class="ad-art" src="'+x.img+'" alt="" draggable="false" decoding="async"><div class="ad-tx"><span class="ad-eb">'+x.eb+'</span><b class="ad-t">'+x.t+'</b><span class="ad-d">'+x.d+'</span><span class="ad-cta">'+x.cta+'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></span></div></div></div>';
  const N=ADS.length, loop=N>1;
  host.innerHTML='<div class="ad-vp" id="adVp">'+(loop?card(ADS[N-1],N-1):"")+ADS.map(card).join("")+(loop?card(ADS[0],0):"")+'</div><div class="ad-dots" id="adDots">'+ADS.map((x,i)=>'<button type="button" aria-label="إعلان '+(i+1)+'"><i></i></button>').join("")+'</div>';
  const vp=$("adVp"), kids=[...vp.children], dots=[...$("adDots").children];
  let hold=0, timer=null, last=-1, endT=null;
  // أقرب إعلان لنص الشاشة (يشتغل صح ويا العربي RTL)
  const near=()=>{ const r=vp.getBoundingClientRect(), c=r.left+r.width/2; let b=0,bd=1e9; kids.forEach((k,i)=>{ const q=k.getBoundingClientRect(), d=Math.abs(q.left+q.width/2-c); if(d<bd){bd=d;b=i;} }); return b; };
  const to=(i,smooth)=>{ const k=kids[i]; if(!k) return; const r=vp.getBoundingClientRect(), q=k.getBoundingClientRect(); vp.scrollBy({left:q.left-r.left,behavior:smooth?"smooth":"instant"}); };
  const real=i=>loop?((i-1+N)%N):i;
  const mark=()=>{ const i=near(); if(i===last) return; last=i; const r=real(i); dots.forEach((d,k)=>d.classList.toggle("on",k===r)); kids.forEach((k,j)=>k.classList.toggle("act",j===i)); restartDot(); };
  function restartDot(){ dots.forEach(d=>{ const i=d.firstChild; i.style.animation="none"; void i.offsetWidth; i.style.animation=""; }); }
  // دوران لا نهائي: إذا وصل للنسخة المكررة نقفز بصمت للأصلية
  const fix=()=>{ if(!loop) return; const i=near(); if(i===0) to(N,false); else if(i===N+1) to(1,false); mark(); };
  let rq=0; vp.addEventListener("scroll",()=>{ if(!rq) rq=requestAnimationFrame(()=>{ rq=0; mark(); }); clearTimeout(endT); endT=setTimeout(fix,160); },{passive:true});
  if("onscrollend" in window) vp.addEventListener("scrollend",fix);
  ["touchstart","pointerdown","wheel"].forEach(e=>vp.addEventListener(e,()=>{ hold=Date.now(); },{passive:true}));
  vp.addEventListener("touchend",()=>{ hold=Date.now(); },{passive:true});
  vp.addEventListener("click",e=>{ const c=e.target.closest(".ad"); if(!c) return; const x=ADS[+c.dataset.i]; const f=x&&ACT[x.go]; if(f) f(); });
  dots.forEach((d,k)=>d.onclick=()=>{ hold=Date.now()-3000; to(loop?k+1:k,true); });
  const next=()=>{ const i=near(); to(Math.min(i+1,kids.length-1),true); };
  timer=setInterval(()=>{ const v=$("vHome"); if(!v||v.classList.contains("hide")||document.hidden||Date.now()-hold<7000) return; const r=host.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; next(); },5000);
  const init=()=>{ if(!vp.clientWidth) return false; to(loop?1:0,false); last=-1; mark(); return true; };
  if(!init()){ const ro=new ResizeObserver(()=>{ if(init()) ro.disconnect(); }); ro.observe(vp); }
  addEventListener("resize",()=>{ const i=near(); setTimeout(()=>to(i,false),50); });
}
/* ---------- الأزرار ---------- */
function bind(){
  $("hmPause").onclick=()=>{ px("go"); setTimeout(sync,80); };
  $("hmOpenT").onclick=()=>go("timer");
  $("hmStop").onclick=()=>{ const C=window.calmData&&window.calmData(); if(!C) return;
    if(C.mode==="open"){ window.bsmOpenEnd&&window.bsmOpenEnd(); }
    else { if(C.run) px("go"); setTimeout(()=>{ px("rs"); setTimeout(sync,80); },120); } };
  $("hmGo").onclick=()=>{ go("timer"); setTimeout(()=>{ if(!document.body.classList.contains("run")) (window.ctStart?window.ctStart():px("go")); },120); };
  $("hmRowSubj").onclick=()=>go("timer");
  $("hmRowQz").onclick=()=>px("qzOpen");
  $("hmLiveTop").onclick=()=>{ if(window.clsOpen) window.clsOpen(); else bk("liveCard","يدرسون الآن"); };
  carBuild();
  const A={
    isl:()=>px("islOpen"), adab:()=>px("adOpen"), ess:()=>px("essOpenT"), yt:()=>px("vdOpen"), lab:()=>window.labOpen&&window.labOpen(), dw:()=>window.dwOpen&&window.dwOpen(), qz:()=>px("qzOpen"),
    qa:()=>px("qaOpen"), el:()=>window.elOpen&&window.elOpen(), ach:()=>go("ach"), stats:()=>go("stats"),
    wr:()=>go("wr"), plan:()=>bk("planCard","خطة اليوم"), nb:()=>window.nbOpen&&window.nbOpen(), city:()=>bk("cityT","معالم العراق والعالم"), mil:()=>window.milOpen&&window.milOpen(),
    rm:()=>window.rmOpen&&window.rmOpen(), qd:()=>window.qdOpen&&window.qdOpen(), rz:()=>window.rzOpen&&window.rzOpen(), fr:()=>go("fr"), live:()=>{ if(window.clsOpen) window.clsOpen(); else bk("liveCard","يدرسون الآن"); }, pal:()=>{ try{ window.palOpen&&window.palOpen(); }catch(e){} },
    game:()=>{ const g=$("gameOpen"); if(g&&g.disabled){ try{ window.toast&&window.toast("الألعاب تنفتح بوقت الاستراحة 🎮 خلّص جلستك وارتاح"); }catch(e){} return; } px("gameOpen"); }, set:()=>{ if($("setQ")) px("setQ"); else if($("setGear")) px("setGear"); else go("prof"); }, lead:()=>go("lead"), prof:()=>go("prof")
  };
  document.querySelectorAll("#vHome [data-hm]").forEach(b=>{ b.onclick=()=>{ const f=A[b.dataset.hm]; if(f) f(); }; });
}

function init(){
  if(!$("vHome")) return;
  document.body.classList.add("hasHome");
  bind(); sync();
  setInterval(()=>{ if(!document.hidden) sync(); },500); setInterval(()=>{ if(!document.hidden) annSync(); },2000);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
