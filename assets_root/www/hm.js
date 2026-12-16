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
    const gb=$("gbar"), w=gb?parseFloat(gb.style.width)||0:0; fpDraw(w/100);
    $("hmCnt").textContent=($("cnt")&&$("cnt").textContent)||"0";
    const gt=($("gtxt")&&$("gtxt").textContent)||""; const m=gt.match(/من\s+(.+)$/);
    $("hmGoal").textContent=/حققت/.test(gt)?"حققت هدفك اليوم":(m?"درست اليوم من هدف "+m[1]:"درست اليوم");
    $("hmStk").textContent=($("stk")&&$("stk").textContent)||"0";
    const nm=(($("wn")&&$("wn").textContent)||"").trim(); $("hmName").textContent=nm||"يا بطل";
    const h=new Date().getHours(); $("hmHi").textContent=h<12?"صباح الخير":h<17?"هلا بيك":"مساء الخير";
    const run=document.body.classList.contains("run"); $("hmGoT").textContent=run?("كمّل · "+(($("time")&&$("time").textContent)||"")):"ابدأ جلسة";
    const o=$("subj")&&$("subj").selectedOptions[0]; $("hmSubj").textContent=o?("كمّل "+o.text):"كمّل دراستك";
    const D=window.clsData&&window.clsData(); if(D){ $("hmLiveN").textContent=D.N; const sig=D.L.slice(0,3).map(x=>x.id).join(","); const lv=$("hmLav"); if(lv.dataset.s!==sig){ lv.dataset.s=sig; lv.textContent=""; D.L.slice(0,3).forEach(x=>{ const s=document.createElement("span"); s.className="fav"; window.clsAv&&window.clsAv(s,x.av); lv.appendChild(s); }); } }
  }catch(e){}
}
window.hmSync=sync;
window.bsmFP=fpPaths;


/* ---------- إعلانات الرئيسية: سلايدات تتقلّب ---------- */
/* سلايدر إعلانات: تلقائي كل ٥ ثواني، سحب يمين ويسار، دوران لا نهائي، مؤشرات */
function carBuild(){
  const host=$("hmCar"); if(!host||host.dataset.ok) return; host.dataset.ok=1;
  const ADS=(window.BSM_ADS||[]).filter(x=>x&&x.t); if(!ADS.length){ host.style.display="none"; return; }
  const ACT={ room:()=>window.rmOpen&&window.rmOpen(), isl:()=>px("islOpen"), adab:()=>px("adOpen"), lab:()=>window.labOpen&&window.labOpen(), errors:()=>window.elOpen&&window.elOpen() };
  const card=(x,i)=>'<div class="ad" data-i="'+i+'" style="--tone:'+(x.tone||"#F2C14E")+'" role="group" aria-roledescription="إعلان" aria-label="'+String(x.t).replace(/<br>/g," ")+'"><div class="ad-in"><span class="ad-bg"></span><span class="ad-sh"></span><img class="ad-art" src="'+x.img+'" alt="" draggable="false" decoding="async"><div class="ad-tx"><span class="ad-eb">'+x.eb+'</span><b class="ad-t">'+x.t+'</b><span class="ad-d">'+x.d+'</span><span class="ad-cta">'+x.cta+'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></span></div></div></div>';
  const N=ADS.length, loop=N>1;
  host.innerHTML='<div class="ad-vp"><div class="ad-tr" id="adTr">'+(loop?card(ADS[N-1],N-1):"")+ADS.map(card).join("")+(loop?card(ADS[0],0):"")+'</div></div><div class="ad-dots" id="adDots">'+ADS.map((x,i)=>'<button type="button" aria-label="إعلان '+(i+1)+'"><i></i></button>').join("")+'</div>';
  const tr=$("adTr"), vp=host.querySelector(".ad-vp"), dots=[...$("adDots").children];
  let idx=loop?1:0, W=vp.clientWidth, anim=false, timer=null;
  const real=()=>loop?((idx-1+N)%N):idx;
  const set=(x,t)=>{ tr.style.transition=t?"transform .65s cubic-bezier(.22,.8,.2,1)":"none"; tr.style.transform="translate3d("+x+"px,0,0)"; };
  const pos=()=>idx*W; // RTL: الإعلان الجاي يطلع من اليسار
  const mark=()=>{ const r=real(); dots.forEach((d,k)=>{ d.classList.toggle("on",k===r); }); [...tr.children].forEach((c,k)=>c.classList.toggle("act",k===idx)); };
  const go2=(i,t=true)=>{ idx=i; set(pos(),t); mark(); if(t) anim=true; restart(); };
  tr.addEventListener("transitionend",()=>{ anim=false; if(!loop) return; if(idx===N+1){ idx=1; set(pos(),false); mark(); } else if(idx===0){ idx=N; set(pos(),false); mark(); } });
  const next=()=>{ if(!loop) return; if(idx>=N+1){ idx=1; set(pos(),false); } go2(idx+1); };
  const prev=()=>{ if(!loop) return; if(idx<=0){ idx=N; set(pos(),false); } go2(idx-1); };
  function restart(){ clearInterval(timer); dots.forEach(d=>{ const i=d.firstChild; i.style.animation="none"; void i.offsetWidth; i.style.animation=""; }); timer=setInterval(()=>{ const v=$("vHome"); if(!v||v.classList.contains("hide")||document.hidden) return; const r=host.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; next(); },5000); }
  // سحب
  let sx=0,sy=0,dx=0,drag=false,lock=null,moved=false;
  vp.addEventListener("pointerdown",e=>{ if(anim) return; drag=true; lock=null; moved=false; sx=e.clientX; sy=e.clientY; dx=0; clearInterval(timer); },{passive:true});
  vp.addEventListener("pointermove",e=>{ if(!drag) return; const mx=e.clientX-sx, my=e.clientY-sy;
    if(lock===null&&(Math.abs(mx)>6||Math.abs(my)>6)){ lock=Math.abs(mx)>Math.abs(my)?"x":"y"; if(lock==="x"){ try{ vp.setPointerCapture(e.pointerId); }catch(_){} } }
    if(lock!=="x") return; dx=mx; moved=true; if(!loop&&((idx===0&&dx<0)||(idx===N-1&&dx>0))) dx/=3; set(pos()+dx,false); },{passive:true});
  const end=()=>{ if(!drag) return; drag=false; if(lock==="x"){ const th=Math.min(80,W*.18); if(dx>th) next(); else if(dx<-th) prev(); else go2(idx); } else restart(); };
  vp.addEventListener("pointerup",end); vp.addEventListener("pointercancel",end); vp.addEventListener("lostpointercapture",end);
  vp.addEventListener("click",e=>{ if(moved){ e.preventDefault(); e.stopPropagation(); return; } const c=e.target.closest(".ad"); if(!c) return; const x=ADS[+c.dataset.i]; const f=x&&ACT[x.go]; if(f) f(); },true);
  dots.forEach((d,k)=>d.onclick=()=>go2(loop?k+1:k));
  addEventListener("resize",()=>{ const w=vp.clientWidth; if(w&&w!==W){ W=w; set(pos(),false); } });
  new ResizeObserver(()=>{ const w=vp.clientWidth; if(w&&w!==W){ W=w; set(pos(),false); } }).observe(vp);
  set(pos(),false); mark(); restart();
}
/* ---------- الأزرار ---------- */
function bind(){
  $("hmGo").onclick=()=>{ go("timer"); setTimeout(()=>{ if(!document.body.classList.contains("run")) (window.ctStart?window.ctStart():px("go")); },120); };
  $("hmRowSubj").onclick=()=>go("timer");
  $("hmRowQz").onclick=()=>px("qzOpen");
  $("hmLiveTop").onclick=()=>{ if(window.clsOpen) window.clsOpen(); else bk("liveCard","يدرسون الآن"); };
  carBuild();
  const A={
    yt:()=>px("vdOpen"), lab:()=>window.labOpen&&window.labOpen(), dw:()=>window.dwOpen&&window.dwOpen(), qz:()=>px("qzOpen"),
    qa:()=>px("qaOpen"), el:()=>window.elOpen&&window.elOpen(), ach:()=>go("ach"), stats:()=>go("stats"),
    wr:()=>go("wr"), plan:()=>bk("planCard","خطة اليوم"), nb:()=>window.nbOpen&&window.nbOpen(), city:()=>bk("cityT","معالم العراق والعالم"),
    rm:()=>window.rmOpen&&window.rmOpen(), fr:()=>go("fr"), live:()=>{ if(window.clsOpen) window.clsOpen(); else bk("liveCard","يدرسون الآن"); }, pal:()=>{ try{ window.palOpen&&window.palOpen(); }catch(e){} },
    game:()=>{ const g=$("gameOpen"); if(g&&g.disabled){ try{ window.toast&&window.toast("الألعاب تنفتح بوقت الاستراحة 🎮 خلّص جلستك وارتاح"); }catch(e){} return; } px("gameOpen"); }, set:()=>go("set"), lead:()=>go("lead"), prof:()=>go("prof")
  };
  document.querySelectorAll("#vHome [data-hm]").forEach(b=>{ b.onclick=()=>{ const f=A[b.dataset.hm]; if(f) f(); }; });
}

function init(){
  if(!$("vHome")) return;
  document.body.classList.add("hasHome");
  bind(); sync();
  setInterval(sync,1000);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
