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

/* ---------- الأزرار ---------- */
function bind(){
  $("hmGo").onclick=()=>{ go("timer"); setTimeout(()=>{ if(!document.body.classList.contains("run")) (window.ctStart?window.ctStart():px("go")); },120); };
  $("hmRowSubj").onclick=()=>go("timer");
  $("hmRowQz").onclick=()=>px("qzOpen");
  $("hmLiveTop").onclick=()=>{ if(window.clsOpen) window.clsOpen(); else bk("liveCard","يدرسون الآن"); };
  $("hmAd").onclick=()=>px("adOpen");
  $("hmIsl").onclick=()=>px("islOpen");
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
