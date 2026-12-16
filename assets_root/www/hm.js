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
const FACE=k=>{ const f=window.clsFig&&window.clsFig(k,0); return f?'<svg viewBox="0 0 100 100">'+f.svg+'</svg>':""; };
const SL=[
 {k:"adOpen", c:"#F2C14E", eb:"شرح بالصوت + الوزاري", t:"ادرس الأدب<br>ويا أستاذ بصمة", cta:"ابدأ الأدب", art:()=>'<img src="hm_teacher.webp" alt="" class="hc-tch">'},
 {k:"islOpen", c:"#3FC38B", eb:"الآيات بصوت القارئ", t:"الإسلامية<br>ويا أستاذ بصمة", cta:"ابدأ الإسلامية", art:()=>'<svg class="hc-bg" viewBox="0 0 140 160"><path d="M70 18C48 34 36 46 36 72V150H104V72C104 46 92 34 70 18Z" fill="currentColor" opacity=".16"/><path d="M70 8V18M64 12A8 8 0 1 0 74 4" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg><img src="hm_teacher.webp" alt="" class="hc-tch">'},
 {k:"lab", c:"#4FC3F7", eb:"١٧ تجربة تفاعلية 3D", t:"مختبر<br>الفيزياء", cta:"ادخل المختبر", art:()=>'<svg class="hc-art" viewBox="0 0 140 150" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><ellipse cx="70" cy="70" rx="58" ry="22"/><ellipse cx="70" cy="70" rx="58" ry="22" transform="rotate(60 70 70)"/><ellipse cx="70" cy="70" rx="58" ry="22" transform="rotate(-60 70 70)"/><circle cx="70" cy="70" r="11" fill="currentColor"/><circle cx="128" cy="70" r="5" fill="#fff" stroke="none"/><circle cx="41" cy="20" r="4.5" fill="#fff" stroke="none"/><circle cx="41" cy="120" r="4" fill="#fff" stroke="none"/></svg>'},
 {k:"rm", c:"#F2C14E", eb:"نفس المؤقت ويا أصدقائك", t:"غرفة دراسة<br>ويا ربعك", cta:"سوّي غرفة", art:()=>'<span class="hc-faces"><i>'+FACE("b2")+'</i><i>'+FACE("g1")+'</i><i>'+FACE("b4")+'</i></span>'},
 {k:"dw", c:"#7BD88F", eb:"الأستاذ يرسم ويشرح", t:"رسومات<br>الأحياء الوزارية", cta:"شوف الرسومات", art:()=>{ let d=""; for(let y=6;y<=146;y+=10){ const a=Math.sin(y/22)*34, b2=-a; d+='<path d="M'+(70+a).toFixed(1)+' '+y+'H'+(70+b2).toFixed(1)+'" stroke="'+(y%20?"#fff":"currentColor")+'" stroke-width="3" opacity=".9"/>'; } let p1="",p2=""; for(let y=0;y<=150;y+=3){ p1+=(y?"L":"M")+(70+Math.sin(y/22)*34).toFixed(1)+" "+y; p2+=(y?"L":"M")+(70-Math.sin(y/22)*34).toFixed(1)+" "+y; } return '<svg class="hc-art" viewBox="0 0 140 150" fill="none" stroke-linecap="round">'+d+'<path d="'+p1+'" stroke="currentColor" stroke-width="4"/><path d="'+p2+'" stroke="currentColor" stroke-width="4" opacity=".6"/></svg>'; }},
 {k:"qa", c:"#FF8A3D", eb:"سولف دراسي مع زميل", t:"تحدّي<br>٣ دقايق", cta:"ابدأ التحدي", art:()=>'<svg class="hc-art" viewBox="0 0 140 150" stroke-linejoin="round"><circle cx="66" cy="82" r="50" fill="none" stroke="currentColor" stroke-width="3" opacity=".4"/><path d="M78 18L40 88H66L56 140L102 64H74L88 18Z" fill="currentColor"/></svg>'},
 {k:"yt", c:"#FF7A6B", eb:"كل شروحات الأساتذة", t:"يوتيوب<br>السادس", cta:"شوف الدروس", art:()=>'<svg class="hc-art" viewBox="0 0 140 150" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="28" width="112" height="80" rx="12"/><path d="M50 128H90M70 108V128"/><path d="M60 50L88 68L60 86Z" fill="currentColor"/><circle cx="112" cy="20" r="6" fill="currentColor" stroke="none"/></svg>'}
];
function carBuild(){
  const cs=$("hmCs"), dots=$("hmDots"); if(!cs||cs.childElementCount) return;
  cs.innerHTML=SL.map((x,i)=>'<button type="button" class="hc" data-i="'+i+'" style="--hc:'+x.c+'"><span class="hc-tx"><small>'+x.eb+'</small><b>'+x.t+'</b><span class="hc-cta">'+x.cta+'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></span></span><span class="hc-ar">'+x.art()+'</span></button>').join("");
  dots.innerHTML=SL.map((x,i)=>'<i'+(i?'':' class="on"')+'></i>').join("");
  const A={ lab:()=>window.labOpen&&window.labOpen(), dw:()=>window.dwOpen&&window.dwOpen(), rm:()=>window.rmOpen&&window.rmOpen(), qa:()=>px("qaOpen"), yt:()=>px("vdOpen") };
  cs.querySelectorAll(".hc").forEach(b=>b.onclick=()=>{ const x=SL[+b.dataset.i]; if(A[x.k]) A[x.k](); else px(x.k); });
  let cur=0, hold=0;
  const idx=()=>{ const r=cs.getBoundingClientRect(); let best=0,bd=1e9; [...cs.children].forEach((c,i)=>{ const d=Math.abs(c.getBoundingClientRect().left-r.left- (r.width-c.offsetWidth)/2); if(d<bd){bd=d;best=i;} }); return best; };
  cs.addEventListener("scroll",()=>{ const i=idx(); if(i!==cur){ cur=i; [...dots.children].forEach((d,k)=>d.classList.toggle("on",k===i)); } },{passive:true});
  ["touchstart","pointerdown","wheel"].forEach(e=>cs.addEventListener(e,()=>{ hold=Date.now(); },{passive:true}));
  const go2=i=>{ const c=cs.children[i]; if(!c) return; const r=cs.getBoundingClientRect(), cr=c.getBoundingClientRect(); cs.scrollBy({left:cr.left-r.left-(r.width-cr.width)/2,behavior:"smooth"}); };
  dots.querySelectorAll("i").forEach((d,i)=>d.onclick=()=>{ hold=Date.now(); go2(i); });
  setInterval(()=>{ const v=$("vHome"); if(!v||v.classList.contains("hide")||document.hidden||Date.now()-hold<8000) return; const r=cs.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; go2((idx()+1)%SL.length); },5000);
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
