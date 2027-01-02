/* «بصمة هادئ» على كل التطبيق: البصمة بالمؤقت + منصة المتصدرين */
(function(){
"use strict";
const $=id=>document.getElementById(id);
document.documentElement.classList.add("calm");

/* ---------- البصمة بالمؤقت ---------- */
let cfpLast=-1,cfpBrk=null;
function cfpBuild(){
  const d=document.querySelector("#vTimer .dial"); if(!d||$("cfp")) return;
  const w=document.createElement("div"); w.id="cfp"; w.className="cfp";
  w.innerHTML='<svg viewBox="0 0 240 250" aria-hidden="true"><defs><linearGradient id="cfG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="s0"/><stop offset=".5" class="s1"/><stop offset="1" class="s2"/></linearGradient><filter id="cfB" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs><path class="off" id="cfOff"/><path class="glow" id="cfGlow" filter="url(#cfB)"/><path class="on" id="cfOn"/></svg>';
  d.insertBefore(w,d.firstChild);
}
window.cfpSet=(P,brk)=>{
  if(!$("cfp")) cfpBuild(); if(!$("cfp")||!window.bsmFP) return;
  P=Math.max(0,Math.min(1,P||0));
  if(brk!==cfpBrk){ cfpBrk=brk; $("cfp").classList.toggle("brk",!!brk); cfpLast=-1; }
  if(Math.abs(P-cfpLast)<0.002) return; cfpLast=P;
  const p=window.bsmFP(P); $("cfOff").setAttribute("d",p.off); $("cfOn").setAttribute("d",p.on); $("cfGlow").setAttribute("d",p.on);
};


/* ---------- المؤقت الجديد (نفس التصميم) ---------- */
const IC={
 rs:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>',
 play:'<svg viewBox="0 0 24 24" class="f"><path d="M7 4v16l13-8z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" class="f"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
 cls:'<svg viewBox="0 0 24 24"><path d="M16 19c0-2.5-2-4-4-4s-4 1.5-4 4M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M20 18c0-1.8-1-3-2.5-3.5M17 6.5a2.5 2.5 0 0 1 0 5M4 18c0-1.8 1-3 2.5-3.5M7 6.5a2.5 2.5 0 0 0 0 5"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M2 5h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg>',
 dn:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
 stop:'<svg viewBox="0 0 24 24" class="f"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>'
};
function toast2(t){ try{ window.toast&&window.toast(t); }catch(e){} }
/* اختيار نوع الجلسة: وقت مفتوح أو ٥٠ دقيقة */
function pickBuild(){
  if($("ctPick")) return;
  const d=document.createElement("div"); d.id="ctPick"; d.className="ct-pk hide";
  d.innerHTML='<div class="ct-pks" role="dialog" aria-label="اختار نوع الجلسة"><b class="ct-pkt">شلون تريد تدرس؟</b>'
   +'<button type="button" class="ct-pko" data-m="open"><span class="ct-pki"><svg viewBox="0 0 24 24"><path d="M18.2 8.5a4.2 4.2 0 1 1 0 7c-2.6 0-4.4-3.5-6.2-3.5s-3.6 3.5-6.2 3.5a4.2 4.2 0 1 1 0-7c2.6 0 4.4 3.5 6.2 3.5s3.6-3.5 6.2-3.5z"/></svg></span><span class="ct-pkx"><b>وقت مفتوح</b><small>ادرس براحتك بدون حد، وتگدر تطلع من التطبيق. إذا غبت ساعة نذكّرك ترجع تكمّل</small></span></button>'
   +'<button type="button" class="ct-pko" data-m="focus"><span class="ct-pki"><b>٥٠</b></span><span class="ct-pkx"><b>٥٠ دقيقة</b><small>جلسة تركيز، وبعدها استراحة</small></span></button>'
   +'<button type="button" class="ct-pkc" id="ctPickX">إلغاء</button></div>';
  document.body.appendChild(d);
  d.onclick=e=>{ if(e.target===d) d.classList.add("hide"); };
  $("ctPickX").onclick=()=>d.classList.add("hide");
  d.querySelectorAll(".ct-pko").forEach(b=>b.onclick=()=>{ d.classList.add("hide"); if(window.bsmSetMode) window.bsmSetMode(b.dataset.m); setTimeout(()=>{ const g=$("go"); if(g) g.click(); ctSync(); },60); });
}
function ctStart(){
  const D=window.calmData&&window.calmData();
  if(D && !D.run && D.full && (D.mode==="focus"||D.mode==="focus50"||D.mode==="open")){ pickBuild(); $("ctPick").classList.remove("hide"); return; }
  const g=$("go"); if(g) g.click(); setTimeout(ctSync,60);
}
window.ctStart=ctStart;
function ctBuild(){
  const st=document.querySelector("#vTimer .stage"); if(!st||$("ctm")) return;
  const w=document.createElement("div"); w.id="ctm";
  w.innerHTML='<div class="ct-top"><label class="ct-chip">'+IC.book+'<span id="ctSub"></span>'+IC.dn+'<select id="ctSubSel" aria-label="المادة"></select></label><label class="ct-chip ct-m"><span id="ctMode"></span>'+IC.dn+'<select id="ctModeSel" aria-label="نوع الجلسة"></select></label></div>'
   +'<div class="ct-fp" id="ctFp"></div><div class="ct-time" id="ctTime">00:00</div><div class="ct-lbl" id="ctLbl"></div><div class="ct-dots" id="ctDots"><i></i><i></i><i></i><i></i></div>'
   +'<div class="ct-ctrl"><span class="ct-sb"><button type="button" id="ctRs" aria-label="إعادة">'+IC.rs+'</button><small>إعادة</small></span><button type="button" id="ctGo" class="big" aria-label="ابدأ"></button><span class="ct-sb"><button type="button" id="ctCls" aria-label="الصف">'+IC.cls+'</button><small>الصف</small></span></div>'
   +'<button type="button" class="ct-live" id="ctLive"><i></i><span id="ctLiveT">يدرسون الآن</span></button><div class="ct-today" id="ctToday"></div>';
  st.insertBefore(w,st.firstChild);
  cfpBuild(); const fp=$("cfp"); if(fp) $("ctFp").appendChild(fp);
  const pal=$("palStage"); if(pal) $("ctFp").appendChild(pal);
  // المادة
  const ss=$("subj"), cs=$("ctSubSel");
  const fill=()=>{ if(!ss) return; cs.innerHTML=ss.innerHTML; cs.value=ss.value; };
  fill(); if(ss) new MutationObserver(fill).observe(ss,{childList:true});
  cs.onchange=()=>{ if(!ss) return; ss.value=cs.value; ss.dispatchEvent(new Event("change",{bubbles:true})); ctSync(); };
  // نوع الجلسة
  const ms=$("ctModeSel"), tb=[...document.querySelectorAll("#vTimer .tabs button")];
  ms.innerHTML=tb.map((b,k)=>'<option value="'+k+'">'+b.textContent.replace(/[^؀-ۿ0-9٠-٩ ]/g,"").trim()+'</option>').join("")+'<option value="open">وقت مفتوح</option>';
  ms.onchange=()=>{ if(ms.value==="open"){ if(window.bsmSetMode&&!window.bsmSetMode("open")) toast2("المؤقت شغال، أوقفه أولاً إذا تريد تبدّل"); } else { const b=tb[+ms.value]; if(b) b.click(); } ctSync(); };
  $("ctGo").onclick=()=>ctStart();
  $("ctRs").onclick=()=>{ const D=window.calmData&&window.calmData(); if(D&&D.mode==="open"&&!D.full){ window.bsmOpenEnd&&window.bsmOpenEnd(); setTimeout(ctSync,60); return; } const r=$("rs"); if(r) r.click(); setTimeout(ctSync,60); };
  const openCls=()=>{ if(window.clsOpen) window.clsOpen(); };
  $("ctCls").onclick=openCls; $("ctLive").onclick=openCls;
}
let ctTxt="";
const toW=t=>String(t).replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x660));
function isFocusMode(){ const tb=[...document.querySelectorAll("#vTimer .tabs button")]; const k=tb.findIndex(b=>b.classList.contains("on")); return k===0||k===1; }
function ctSync(){
  if(!$("ctm")) return; const v=$("vTimer"); if(v&&v.classList.contains("hide")) return;
  const t=($("time")&&$("time").textContent)||""; if(t!==ctTxt){ ctTxt=t; window.__sT($("ctTime"),t); }
  const lblT=toW(($("lbl")&&$("lbl").textContent)||"");
  const run=document.body.classList.contains("run"); const g=$("ctGo");
  if(g.dataset.r!==String(run)){ g.dataset.r=String(run); g.innerHTML=run?IC.pause:IC.play; g.setAttribute("aria-label",run?"إيقاف مؤقت":"ابدأ"); }
  const tb=[...document.querySelectorAll("#vTimer .tabs button")], k=tb.findIndex(b=>b.classList.contains("on"));
  const D0=window.calmData&&window.calmData(), op=D0&&D0.mode==="open";
  if(op){ $("ctModeSel").value="open"; window.__sT($("ctMode"),"وقت مفتوح"); } else if(k>=0){ $("ctModeSel").value=String(k); window.__sT($("ctMode"),toW($("ctModeSel").options[k].text)); }
  const rb=$("ctRs"), stopMode=op&&D0&&!D0.full; if(rb.dataset.s!==String(stopMode)){ rb.dataset.s=String(stopMode); rb.innerHTML=stopMode?IC.stop:IC.rs; rb.setAttribute("aria-label",stopMode?"إنهاء الوقت المفتوح":"إعادة"); const lb=rb.nextElementSibling; if(lb) lb.textContent=stopMode?"إنهاء":"إعادة"; }
  const bkL=$("bkL"), task=k===1&&bkL&&bkL.textContent.trim();
  const o=$("subj")&&$("subj").selectedOptions[0]; window.__sT($("ctSub"),task?bkL.textContent.trim():(o?o.text:"المادة"));
  const D=window.calmData&&window.calmData(); if(D){ const r=D.done%4; [...$("ctDots").children].forEach((x,i)=>x.className=i<r?"on":(i===r&&run?"cur":"")); }
  const ln=($("bLiveN")&&$("bLiveN").textContent)||""; window.__sT($("ctLiveT"),ln||"شوف منو يدرس هسه");
  window.__sT($("ctToday"),($("gtxt")&&$("gtxt").textContent)||"");
  /* v436: «درست اليوم» سطر صغير تحت الوقت، و«الجلسة كذا من ٤» تحت الشحطات */
  let td=$("ctTday"); if(!td){ td=document.createElement("div"); td.id="ctTday"; td.className="ct-tday"; td.innerHTML='درست اليوم <b></b>'; $("ctLbl").after(td); }
  td.querySelector("b").textContent=($("cnt")&&$("cnt").textContent)||"0";
  let dl=$("ctDl"); if(!dl){ dl=document.createElement("div"); dl.id="ctDl"; dl.className="ct-dl"; $("ctDots").after(dl); }
  dl.style.display="none";
  /* v437: سطر واحد تحت الوقت: نوع الجلسة · رقمها، وكل الأرقام نوع واحد */
  { let L=lblT; if(D&&!op&&isFocusMode()){ const r=D.done%4; L=(L?L+" · ":"")+(run?"الجلسة "+(r+1)+" من 4":(r?"خلصت "+r+" من 4":"4 جلسات ثم استراحة طويلة")); } if($("ctLbl").textContent!==L) window.__sT($("ctLbl"),L); }
  document.body.classList.toggle("ctTask",k===1);
}
window.ctSync=ctSync;

/* ---------- ملفي الجديد ---------- */
const PR=[
 ["set","M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4","الإعدادات","الثيمات، الأصوات، الهدف والإشعارات"],
 ["lq","M8 2h8l-2 6h-4zM12 22a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 13.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z","ألقابي","…"],
 ["av","M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6","غيّر اسمك وصورتك",""],
 ["fr","M16 19c0-2.5-2-4-4-4s-4 1.5-4 4M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M20 18c0-1.8-1-3-2.5-3.5M17 6.5a2.5 2.5 0 0 1 0 5","أصدقائي",""],
 ["ach","M8 3l4 6 4-6M12 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10z","إنجازاتي",""],
 ["stats","M3 3v18h18M7 15l4-4 3 3 5-6","إحصائياتي",""],
 ["pal","M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01","رفيقك بالدراسة",""],
 ["city","M3 21h18M5 21V11l4-3v13M9 21V6l6-3v18M15 21V10l4 2v9","معالم العراق والعالم","ابنِ الزقورة بساعاتك"]
];
function pfBuild(){
  const v=$("vProf"); if(!v||$("cpf")) return;
  const w=document.createElement("div"); w.id="cpf";
  w.innerHTML='<div class="cp-hd"><button type="button" class="cp-av" id="cpAvB" aria-label="غيّر أفتارك"><span id="cpAv"></span><i><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button><b id="cpN"></b><small id="cpT"></small><span class="cp-xp"><i id="cpX"></i></span><small id="cpXt" class="cp-xt"></small><button type="button" class="cp-id hide" id="cpId" aria-label="انسخ الايدي"><span></span><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div>'
   +'<div class="cp-st"><span class="s1"><em><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></em><b id="cpH">0</b><small>ساعة دراسة</small></span><i></i><span class="s2"><em><svg viewBox="0 0 24 24"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.6 2 3 0-3 .5-5.5.5-8z"/></svg></em><b id="cpS">0</b><small>يوم متتالي</small></span><i></i><span class="s3"><em><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z"/></svg></em><b id="cpP">0</b><small>نقطة</small></span></div>'
   +'<div class="cp-wk"><div class="cp-wh"><b>هالأسبوع</b><small id="cpWs"></small></div><div class="cp-bars" id="cpBars"></div></div>'
   +'<div class="cp-rows cp-staff"></div>'+[["حسابي",["av","lq","fr"]],["تقدّمي",["stats","ach","city"]],["التطبيق",["set"]]].map(([gt,ks])=>'<div class="cp-g"><div class="cp-gt">'+gt+'</div><div class="cp-rows cp-card">'+PR.filter(r=>ks.includes(r[0])).map(r=>'<button type="button" class="cp-r" data-cp="'+r[0]+'"><span class="cp-ri ri-'+r[0]+'"><svg viewBox="0 0 24 24"><path d="'+r[1]+'"/></svg></span><span class="cp-rt"><b>'+r[2]+'</b>'+(r[3]?'<small>'+r[3]+'</small>':'')+'</span><svg class="cp-ch" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>').join("")+'</div></div>').join("");
  w.insertAdjacentHTML("afterbegin",'<button type="button" class="cp-gear" id="cpGear" aria-label="الإعدادات"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>');
  v.insertBefore(w,v.firstChild);
  w.insertAdjacentHTML("afterbegin",'<div class="cp-top"><b>ملفي</b></div>');
  { const lc=$("lqCard"); const st=w.querySelector(".cp-st"); if(lc&&st) st.after(lc); }
  $("cpGear").onclick=()=>{ const g=$("setGear"); if(g) g.click(); };
  const go=x=>{ try{ window.showView&&window.showView(x); }catch(e){} };
  const A={ rz:()=>window.rzOpen&&window.rzOpen(), set:()=>{ const g=$("setGear"); if(g) g.click(); }, av:()=>edOpen(), fr:()=>go("fr"), ach:()=>go("ach"), stats:()=>go("stats"), pal:()=>window.palOpen&&window.palOpen(), city:()=>{ const b=$("iqGo"); if(b) b.click(); }, lq:()=>window.lqOpen&&window.lqOpen() };
  w.querySelectorAll("[data-cp]").forEach(b=>b.onclick=()=>{ const f=A[b.dataset.cp]; if(f) f(); });
  $("cpAvB").onclick=()=>edOpen("av");
  $("cpId").onclick=()=>{ const t=(($("pid")&&$("pid").textContent)||"").replace(/[^0-9]/g,""); if(!t) return; const ok=()=>{ try{ window.toast&&window.toast("✅ تم نسخ الايدي "+t); }catch(e){} };
    try{ navigator.clipboard.writeText(t).then(ok,()=>{ prompt("الايدي مالتك:",t); }); }catch(e){ prompt("الايدي مالتك:",t); } };
}
/* نافذة «اسمك وأفتارك» */
window.cpEdOpen=()=>edOpen();
function paintSx(){ const v=(window.bsmSx&&window.bsmSx())||""; document.querySelectorAll("#cpeSx [data-sx]").forEach(b=>b.classList.toggle("on",b.dataset.sx===v)); }
function edOpen(mode){
  let d=$("cpEd");
  if(!d){ d=document.createElement("div"); d.id="cpEd"; d.className="cpe hide";
    d.innerHTML='<div class="cpe-s" role="dialog" aria-label="اسمك وصورتك"><div class="cpe-h"><b>اسمك وصورتك</b><button type="button" id="cpeX" aria-label="سد">'+'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><button type="button" class="cpe-pv" id="cpePv" aria-label="اختار صورة من الاستوديو"></button><button type="button" class="cpe-up" id="cpeUp"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>اختار صورة من الاستوديو</button><div id="cpeBody"></div><button type="button" class="cpe-ok" id="cpeOk">تم</button></div>';
    document.body.appendChild(d);

    const cl=()=>{ d.classList.add("hide"); };
    $("cpeX").onclick=cl; $("cpeUp").onclick=$("cpePv").onclick=()=>{ try{ window.upPickNow&&window.upPickNow(); }catch(e){} }; $("cpeOk").onclick=cl; d.onclick=e=>{ if(e.target===d) cl(); };
  }
  const sn=$("setName"); if(sn&&sn.parentNode!==$("cpeBody")){ sn.open=true; $("cpeBody").appendChild(sn); }
  { let g=$("cpeSx"); if(!g){ g=document.createElement("div"); g.id="cpeSx"; g.className="cpeSx"; g.innerHTML='<b>الجنس</b><div class="sg"><button type="button" data-sx="m">👦 ولد</button><button type="button" data-sx="f">👧 بنت</button></div>';
      $("cpeBody").prepend(g); g.querySelectorAll("[data-sx]").forEach(b=>b.onclick=()=>{ window.bsmSetSx&&window.bsmSetSx(b.dataset.sx); paintSx(); try{ window.toast&&window.toast("✅ انحفظ"); }catch(e){} });
      const st=document.createElement("style"); st.textContent=".cpeSx{margin:0 0 12px;padding:12px;border-radius:16px;background:rgba(255,255,255,.05)}.cpeSx>b{display:block;font-size:13.5px;margin-bottom:8px;color:#ccc}.cpeSx .sg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cpeSx .sg button{padding:12px;border-radius:13px;border:1.5px solid rgba(255,255,255,.14);background:#111;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.cpeSx .sg button.on{border-color:#F5C542;background:#2a2006;color:#FFD86B}"; document.head.appendChild(st); }
    paintSx(); }
  try{ const sp=$("setPg"); if(sp&&!sp.classList.contains("hide")){ /* نبقى بالإعدادات */ } else if(window.showView && $("vProf").classList.contains("hide")) window.showView("prof"); }catch(e){}
  try{ window.mountAvPickerNow&&window.mountAvPickerNow(); }catch(e){}
  const dn=$("dn"); if(dn&&!dn.value) dn.value=(($("pname")&&$("pname").textContent)||"").trim();
  d.classList.remove("hide"); try{ window.subOpen&&window.subOpen(d,()=>d.classList.add("hide")); }catch(e){}
  if(mode==="av") setTimeout(()=>{ try{ const g=$("avs"); if(g) g.scrollIntoView({block:"start",behavior:"smooth"}); }catch(e){} },120);
}
setInterval(()=>{ const d=$("cpEd"); if(d&&!d.classList.contains("hide")&&$("pav")) $("cpePv").innerHTML=$("pav").innerHTML; },400);
function pfSync(){
  if(!$("cpf")) return; const v=$("vProf"); if(v&&v.classList.contains("hide")) return;
  const pav=$("pav"); if(pav&&$("cpAv").dataset.h!==pav.innerHTML){ $("cpAv").dataset.h=pav.innerHTML; $("cpAv").innerHTML=pav.innerHTML; }
  { const e=document.createElement("b"); e.textContent=($("pname")&&$("pname").textContent)||""; let h=e.innerHTML; try{ if(window.bsmMeVer&&window.bsmMeVer()) h+=window.bsmVB; }catch(x){} const N=$("cpN"); if(N.dataset.h!==h){ N.dataset.h=h; N.innerHTML=h; }
    /* v378: اللقب بسطر لحاله تحت الاسم بالنص */
    { const B=$("cpId"), t=(($("pid")&&$("pid").textContent)||"").replace(/[^0-9]/g,""); if(B){ B.classList.toggle("hide",!t); const s=B.querySelector("span"); if(s&&s.textContent!=="ID: "+t) s.textContent="ID: "+t; } }
    let ch=""; try{ ch=(window.lqMineChip&&window.lqMineChip())||""; }catch(x){} let L=$("cpLq"); if(!L){ L=document.createElement("div"); L.id="cpLq"; L.className="cpLq"; N.after(L); } if(L.dataset.h!==ch){ L.dataset.h=ch; L.innerHTML=ch; } L.style.display=ch?"":"none"; }
  window.__sT($("cpT"),($("ptitle")&&$("ptitle").textContent)||""); try{ const ls=document.querySelector('[data-cp="lq"] small'); const tx=window.lqMineName?window.lqMineName():""; if(ls&&ls.textContent!==tx) ls.textContent=tx; }catch(e){}
  const xb=$("xpbar"), xw=(xb&&xb.style.width)||"0%"; if($("cpX").style.width!==xw) $("cpX").style.width=xw; window.__sT($("cpXt"),($("xptxt")&&$("xptxt").textContent)||"");
  const D=window.calmData&&window.calmData(); if(!D) return;
  window.__sT($("cpH"),Math.floor(D.total*25/60)); window.__sT($("cpS"),D.streak); window.__sT($("cpP"),D.pts);
  const B=$("cpBars"); { const sg=JSON.stringify([D.days||null,D.total,D.done,new Date().getDate()]); if(B.dataset.s===sg) return; B.dataset.s=sg; } B.textContent=""; let max=1,sum=0; const arr=[];
  for(let k=6;k>=0;k--){ const d=new Date(Date.now()-k*864e5), key=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); const val=k===0?D.done:((D.days||{})[key]||0); arr.push({d,val,t:k===0}); max=Math.max(max,val); sum+=val; }
  arr.forEach(x=>{ const c=document.createElement("span"); c.className="cp-b"+(x.t?" t":""); c.innerHTML='<span class="cp-bw"><i style="height:'+Math.max(6,x.val/max*100)+'%"></i></span><small>'+x.d.toLocaleDateString("ar-IQ-u-nu-latn",{weekday:"narrow"})+'</small>'; B.appendChild(c); });
  window.__sT($("cpWs"),(D.fmt?D.fmt(sum*25):"")+" هالأسبوع");
}
setInterval(()=>{ try{ ctSync(); pfSync();
  const t=$("vTimer"), w=$("vWr"); if((t&&!t.classList.contains("hide"))||(w&&!w.classList.contains("hide"))){ const h=document.querySelector('.nav button[data-v="home"]'); if(h&&!h.classList.contains("on")) document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("on",b===h)); }
}catch(e){} },500);

/* ---------- منصة المتصدرين (أول ٣) ---------- */
function podium(){
  const ol=$("blist"); if(!ol) return;
  let pd=$("cPod"); if(!pd){ pd=document.createElement("div"); pd.id="cPod"; pd.className="cpod"; ol.parentNode.insertBefore(pd,ol); }
  const li=[...ol.querySelectorAll("li")].filter(x=>!x.classList.contains("bsep")).slice(0,3);
  if(li.length<3){ pd.innerHTML=""; pd.classList.add("hide"); ol.classList.remove("hasPod"); return; }
  pd.classList.remove("hide"); ol.classList.add("hasPod"); pd.innerHTML="";
  [1,0,2].forEach(k=>{
    const L=li[k], b=document.createElement("button"); b.type="button"; b.className="cp"+(k===0?" first":"")+(L.classList.contains("me")?" me":"");
    const av=L.querySelector(".fav"), nm=L.querySelector(".nm"), tm=L.querySelector("b");
    const a=document.createElement("span"); a.className="cpa"; if(av){ const c=av.cloneNode(true); c.classList.remove("sm"); a.appendChild(c); }
    const r=document.createElement("i"); r.textContent=["١","٢","٣"][k]; a.appendChild(r);
    const n=document.createElement("span"); n.className="cpn"; { const sr=nm&&(nm.querySelector(".lqNm")||nm); n.textContent=sr?((sr.firstChild&&sr.firstChild.nodeType===3)?sr.firstChild.nodeValue:sr.textContent):""; } if(nm&&nm.querySelector(".vbdg")) n.insertAdjacentHTML("beforeend",window.bsmVB||""); const lc=nm&&nm.querySelector(".lqChip"); if(lc){ const q=lc.cloneNode(true); q.classList.add("pod"); n.appendChild(q); n.classList.add("hasLq"); }
    const t=document.createElement("span"); t.className="cpt"; t.textContent=tm?tm.textContent:"";
    b.append(a,n,t); b.onclick=()=>L.click(); pd.appendChild(b);
  });
}
function navIcons(){
  const P={home:"M3 10.5 12 3l9 7.5M5 9.5V20h14V9.5",timer:"M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9v4l2.5 2.5M9.5 2h5",wr:"M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4",lead:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8",prof:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"};
  document.querySelectorAll(".nav button[data-v]").forEach(b=>{ const d=P[b.dataset.v], ic=b.querySelector("svg.ic"); if(d&&ic){ ic.setAttribute("viewBox","0 0 24 24"); ic.setAttribute("fill","none"); ic.setAttribute("stroke","currentColor"); ic.setAttribute("stroke-width","1.8"); ic.setAttribute("stroke-linecap","round"); ic.setAttribute("stroke-linejoin","round"); ic.innerHTML='<path d="'+d+'"/>'; } });
}
function navHome(){
  const o=window.showView; if(!o||o.__c) return;
  const w=v=>{ o(v); if(v==="timer"||v==="wr"){ document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("on",b.dataset.v==="home")); } };
  w.__c=1; window.showView=w;
}
function init(){
  cfpBuild(); ctBuild(); pfBuild(); navIcons(); navHome();
  { const H=$("lbHd"); if(H){ const f=()=>{ const r=H.getBoundingClientRect(); H.classList.toggle("stuck", window.scrollY>40 && r.top<=1); }; addEventListener("scroll",f,{passive:true}); } }
  /* v387: بدون منصة — ترتيب عادي، والأول والثاني والثالث بإطار ذهبي وفضي وبرونزي */
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();

/* ---------- إشعار المؤقت الدائم (بالمؤقت العادي أو بالغرفة الدراسية) ---------- */
(function(){
  const NB=window.BasmaNative, pad=n=>String(n).padStart(2,"0");
  const hms=ms=>{ let s=Math.max(0,Math.round(ms/1000)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), r=s%60; return (h?h+":":"")+pad(m)+":"+pad(r); };
  let last="", shown=false;
  async function web(title,body,until){
    try{ if(!("Notification" in window)||Notification.permission!=="granted") return; const reg=await navigator.serviceWorker.ready;
      await reg.showNotification(title,{body,tag:"pomo",silent:true,renotify:false,requireInteraction:true,icon:"icon-192.png",badge:"nt/badge-96.png",dir:"rtl",lang:"ar",timestamp:until,data:{keep:true,until}}); }catch(e){}
  }
  async function webClose(){ try{ const reg=await navigator.serviceWorker.ready; (await reg.getNotifications({tag:"pomo"})).forEach(n=>n.close()); }catch(e){} }
  function tick(){
    const I=window.bsmLiveInfo&&window.bsmLiveInfo();
    if(!I||!I.on){ window.__liveN=false; if(shown){ shown=false; last=""; webClose(); try{ NB&&NB.liveHide&&NB.liveHide(); }catch(e){} } return; }
    window.__liveN=true; const now=Date.now();
    let title, body, until=I.end, up=false, when=I.end;
    if(I.room){ title=I.brk?"بصمة · استراحة بالغرفة":"بصمة · تدرس بالغرفة"; body=(I.brk?"☕ ":"⏳ ")+"باقي "+hms(I.end-now)+" · "+I.name; }
    else if(I.up){ title="بصمة · وقت مفتوح"; body="⏳ درست "+hms(now-I.start)+" · "+I.subj; up=true; when=I.start; }
    else { title=I.brk?"بصمة · استراحة":"بصمة · المؤقت شغّال"; body=(I.brk?"☕ ":"⏳ ")+"باقي "+hms(I.end-now)+" · "+(I.brk?I.lb:I.subj); }
    // التطبيق: إشعار ثابت بعدّاد يمشي وحده
    const key=title+"|"+(I.room?I.name:I.subj)+"|"+when+"|"+up;
    if(NB&&NB.liveShow){ if(key!==last){ last=key; try{ NB.liveShow(title,(I.room?I.name:(I.up?"وقت مفتوح · ":"")+I.subj),when,!up); }catch(e){} } shown=true; return; }
    // الموقع: نحدّث الإشعار كل ١٠ ثواني (بدون صوت)، وإذا انسحب يرجع
    const k10=Math.floor(now/10000); if(key+"|"+k10!==last){ last=key+"|"+k10; web(title,body,until); }
    shown=true;
  }
  setInterval(tick,2000);
  document.addEventListener("visibilitychange",tick);
})();


/* ---------- الحساب الرسمي: أدوات المشرف + الإعلانات ---------- */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const toast=t=>{ try{ window.toast&&window.toast(t); }catch(e){} };
  function sheet(id,html){ let d=$(id); if(d) d.remove(); d=document.createElement("div"); d.id=id; d.className="cpe"; d.innerHTML='<div class="cpe-s" role="dialog">'+html+'</div>'; document.body.appendChild(d); d.onclick=e=>{ if(e.target===d) d.remove(); }; return d; }
  const X='<button type="button" class="stx" aria-label="سد"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  function annOpen(){
    const cur=window.__ann;
    const d=sheet("stAnn",'<div class="cpe-h"><b>📣 إعلان لكل الطلاب</b>'+X+'</div><p class="st-h">يطلع فوك بالرئيسية عند كل الطلاب، ويگدر كل طالب يسدّه.</p><textarea id="stAnnTx" maxlength="300" rows="4" placeholder="اكتب الإعلان هنا…">'+esc(cur&&cur.x||"")+'</textarea><button type="button" class="cpe-ok" id="stAnnGo">انشر الإعلان</button>'+(cur?'<button type="button" class="st-del" id="stAnnDel">شيل الإعلان الحالي</button>':''));
    d.querySelector(".stx").onclick=()=>d.remove();
    $("stAnnGo").onclick=async()=>{ const x=$("stAnnTx").value; try{ await window.bsmAnnPost(x); toast("📣 انتشر الإعلان لكل الطلاب"); d.remove(); }catch(e){ toast("ما انتشر: "+(e.code||e.message||"")); } };
    if($("stAnnDel")) $("stAnnDel").onclick=async()=>{ try{ await window.bsmAnnDel(); toast("انشال الإعلان"); d.remove(); }catch(e){ toast("ما انشال"); } };
  }
  async function roomsOpen(){
    const d=sheet("stRooms",'<div class="cpe-h"><b>🚪 كل الغرف الشغّالة</b>'+X+'</div><p class="st-h">تگدر تدخل أي غرفة، وتمسح رسائلها، وتطرد أو تحظر أي طالب.</p><div id="stRL" class="st-l">جاري التحميل…</div>');
    d.querySelector(".stx").onclick=()=>d.remove();
    try{ const L=await window.bsmStaffRooms(); const el=$("stRL"); if(!L.length){ el.textContent="ماكو غرف شغّالة هسه"; return; }
      el.innerHTML=L.map(r=>'<button type="button" class="st-r" data-c="'+esc(r.code)+'"><span><b>'+esc(r.name)+'</b><small>'+r.n+' طالب · '+(r.ph==="f"?"يدرسون":r.ph==="b"?"استراحة":"بانتظار البداية")+' · '+esc(r.code)+'</small></span><i>ادخل</i></button>').join("");
      el.querySelectorAll(".st-r").forEach(b=>b.onclick=()=>{ d.remove(); window.rmOpen&&window.rmOpen(b.dataset.c); });
    }catch(e){ $("stRL").textContent="تعذّر تحميل الغرف، حاول مجدداً"; }
  }
  setInterval(()=>{ try{
    if(!(window.bsmMeVer&&window.bsmMeVer())) return; const rows=document.querySelector("#cpf .cp-rows"); if(!rows||$("stRow1")) return;
    const mk=(id,ic,t,s,fn)=>{ const b=document.createElement("button"); b.type="button"; b.className="cp-r st-row"; b.id=id; b.innerHTML='<span class="cp-ri">'+ic+'</span><span class="cp-rt"><b>'+t+'</b><small>'+s+'</small></span><svg class="cp-ch" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>'; b.onclick=fn; return b; };
    rows.prepend(mk("stRow2",'<svg viewBox="0 0 24 24"><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18M15 12h.01"/></svg>',"كل الغرف","ادخل أي غرفة وراقبها",roomsOpen));
    rows.prepend(mk("stRow1",'<svg viewBox="0 0 24 24"><path d="M3 11l15-6v14L3 13zM7 13v5a2 2 0 0 0 4 0v-3"/></svg>',"إعلان لكل الطلاب","يطلع بالرئيسية عند الكل",annOpen));
    const h=document.createElement("div"); h.className="st-badge"; h.innerHTML=(window.bsmVB||"")+" حساب رسمي · صلاحيات المشرف"; rows.prepend(h);
  }catch(e){} },1000);
})();

/* v348: سجل الغرف للحساب الرسمي */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const X='<button type="button" class="stx" aria-label="سد"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const dt=t=>t?new Date(t).toLocaleString("ar-IQ-u-nu-latn",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
  const tm=t=>t?new Date(t).toLocaleTimeString("ar-IQ-u-nu-latn",{hour:"numeric",minute:"2-digit"}):"";
  const WHY={host:"حذفها المسؤول",gone:"انحذفت لأن المسؤول غاب أكثر من ساعة",old:"غرفة قديمة من قبل السجل"};
  function sheet(id,html){ let d=$(id); if(d) d.remove(); d=document.createElement("div"); d.id=id; d.className="cpe"; d.innerHTML='<div class="cpe-s rl-s" role="dialog">'+html+'</div>'; document.body.appendChild(d); d.onclick=e=>{ if(e.target===d) d.remove(); }; d.querySelector(".stx").onclick=()=>d.remove(); return d; }
  async function listOpen(){
    const d=sheet("rlList",'<div class="cpe-h"><b>🗂️ سجل الغرف</b>'+X+'</div><p class="st-h">كل غرفة انفتحت: منو فتحها، منو دخلها، شوكت انحذفت، وكل رسائلها.</p><div id="rlL" class="st-l">جاري التحميل…</div>');
    try{ const L=await window.bsmRoomLog(80), el=$("rlL");
      const oldBtn='<button type="button" class="cpe-ok rl-old" id="rlOld">🕰️ الغرف القديمة اللي انحذفت</button><div id="rlOL" class="st-l"></div>';
      if(!L.length){ el.innerHTML='<div class="st-h">بعد ما اكو غرف جديدة بالسجل.</div>'+oldBtn; oldBind(L); return; }
      el.innerHTML=L.map((r,i)=>{ const n=Object.keys(r.mem||{}).length; const st=r.end?'<em class="rl-x">انحذفت</em>':'<em class="rl-on">مفتوحة</em>';
        return '<button type="button" class="st-r" data-i="'+i+'"><span><b>'+esc(r.name||r.code)+' '+st+'</b><small>'+esc(r.on||"")+' · '+dt(r.t)+' · '+n+' دخلوها · '+esc(r.code||r.id)+'</small></span><i>افتح</i></button>'; }).join("");
      el.insertAdjacentHTML("beforeend",oldBtn);
      el.querySelectorAll(".st-r").forEach(b=>b.onclick=()=>detail(L[+b.dataset.i])); oldBind(L);
    }catch(e){ $("rlL").textContent="تعذّر تحميل السجل، حاول مجدداً"; }
  }
  function oldBind(L){ const b=$("rlOld"); if(!b) return; b.onclick=async()=>{ b.disabled=true; b.textContent="جاري التحميل… (ممكن ياخذ شوية)"; const box=$("rlOL");
    try{ const O=await window.bsmOldRooms(new Set(L.map(r=>r.code||r.id))); b.remove();
      if(!O.length){ box.innerHTML='<div class="st-h">ما لگيت رسائل لغرف قديمة.</div>'; return; }
      box.innerHTML='<h4 class="rl-h">🕰️ غرف قديمة ('+O.length+')</h4>'+O.map((r,i)=>'<button type="button" class="st-r" data-o="'+i+'"><span><b>غرفة '+esc(r.code)+' <em class="rl-x">قديمة</em></b><small>'+r.msgs.length+' رسالة · '+Object.keys(r.mem).length+' كتبوا · '+dt(r.t)+(r.te&&r.te!==r.t?' ← '+dt(r.te):'')+'</small></span><i>افتح</i></button>').join("");
      box.querySelectorAll(".st-r").forEach(x=>x.onclick=async()=>{ const r=O[+x.dataset.o]; const live=window.bsmRoomLive?await window.bsmRoomLive(r.code):null;
        detail(Object.assign({},r,{name:live&&live.name?live.name:"غرفة "+r.code,on:live&&live.hn||"",end:live?null:{w:"old",t:r.te}})); });
    }catch(e){ b.disabled=false; b.textContent="🕰️ الغرف القديمة اللي انحذفت"; box.innerHTML='<div class="st-h">تعذّر تحميل الغرف القديمة، حاول مجدداً</div>'; } }; }
  async function detail(r){
    const c=r.code||r.id, mem=Object.entries(r.mem||{});
    const d=sheet("rlDet",'<div class="cpe-h"><b>'+esc(r.name||c)+'</b>'+X+'</div>'+
      '<div class="rl-info"><div><span>الكود</span><b>'+esc(c)+'</b></div><div><span>فتحها</span><b>'+esc(r.on||"ما معروف")+'</b></div><div><span>'+(r.msgs?'أول رسالة':'انفتحت')+'</span><b>'+dt(r.t)+'</b></div>'+
      '<div><span>الحالة</span><b>'+(r.end?(esc(WHY[r.end.w]||"انحذفت")+' · '+dt(r.end.t)):'مفتوحة')+'</b></div></div>'+
      '<h4 class="rl-h">'+(r.msgs?'اللي كتبوا بيها':'اللي دخلوها')+' ('+mem.length+')</h4><div class="rl-mem">'+mem.map(([id,n])=>'<button type="button" data-u="'+esc(id)+'">'+esc(n)+'</button>').join("")+'</div>'+
      '<h4 class="rl-h">الرسائل</h4><div id="rlM" class="rl-msgs">جاري التحميل…</div>'+
      (r.end?'':'<button type="button" class="cpe-ok" id="rlGo">ادخل الغرفة</button>'));
    d.querySelectorAll(".rl-mem button").forEach(b=>b.onclick=()=>{ d.remove(); const l=$("rlList"); if(l) l.remove(); window.bsmOpenPf&&window.bsmOpenPf(b.dataset.u); });
    if($("rlGo")) $("rlGo").onclick=()=>{ d.remove(); const l=$("rlList"); if(l) l.remove(); window.rmOpen&&window.rmOpen(c); };
    try{ const M=r.msgs||await window.bsmRoomMsgs(c, r.t), el=$("rlM"); if(!M.length){ el.textContent="ما اكو رسائل"; return; }
      let last=""; el.innerHTML=M.map(m=>{ const day=m.t?new Date(m.t).toLocaleDateString("ar-IQ-u-nu-latn",{weekday:"long",day:"numeric",month:"short"}):""; const sep=day!==last?'<div class="rl-day">'+esc(day)+'</div>':""; last=day;
        return sep+'<div class="rl-m"><div><b>'+esc(m.n||"طالب")+'</b><small>'+tm(m.t)+'</small></div>'+(m.r?'<q>'+esc(m.r.n)+': '+esc(m.r.x)+'</q>':'')+'<p>'+esc(m.x)+'</p></div>'; }).join("");
    }catch(e){ $("rlM").textContent="تعذّر تحميل الرسائل، حاول مجدداً"; }
  }
  setInterval(()=>{ try{
    if(!(window.bsmMeVer&&window.bsmMeVer())) return; const r2=$("stRow2"); if(!r2||$("stRow3")) return;
    const b=document.createElement("button"); b.type="button"; b.className="cp-r st-row"; b.id="stRow3";
    b.innerHTML='<span class="cp-ri"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 11v3l2 1"/></svg></span><span class="cp-rt"><b>سجل الغرف</b><small>كل الغرف اللي انفتحت ورسائلها</small></span><svg class="cp-ch" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';
    b.onclick=listOpen; r2.insertAdjacentElement("afterend",b);
  }catch(e){} },1000);
})();

/* v542: لوحة الإدارة الرئيسية — زر واحد بالحساب الموثّق يفتح كل أدوات الإدارة بمكان واحد مرتب */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st=document.createElement("style"); st.textContent=`
#admPg{position:fixed;inset:0;z-index:80;background:var(--bg,#000);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 110px}
#admPg .ah{display:flex;align-items:center;gap:12px;margin-bottom:16px}#admPg .ah h2{margin:0;font-size:23px;font-weight:800;flex:1;display:flex;align-items:center;gap:6px}
#admPg .ah small{display:block;color:var(--mut,#999);font-size:13px;font-weight:600;margin-top:2px}
#admPg .ab{width:44px;height:44px;border-radius:50%;border:0;background:var(--card,#161616);color:var(--tx,#fff);display:grid;place-items:center;cursor:pointer;flex:none}
#admPg .ab svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
#admPg .as{font-size:14px;font-weight:800;color:var(--mut,#999);margin:20px 4px 10px}
#admPg .ag{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#admPg .at{position:relative;text-align:right;border:0;border-radius:20px;background:var(--card,#141414);color:var(--tx,#fff);font:inherit;padding:16px 16px 18px;display:flex;flex-direction:column;gap:4px;cursor:pointer;min-height:118px}
#admPg .at:active{transform:scale(.98)}#admPg .at .i{width:48px;height:48px;border-radius:15px;display:grid;place-items:center;background:color-mix(in srgb,var(--ac,#F5C542) 14%,transparent);margin-bottom:6px;font-size:25px;color:var(--ac,#F5C542)}
#admPg .at .i svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#admPg .at b{font-size:16px;font-weight:800}#admPg .at span{font-size:12.5px;color:var(--mut,#999);line-height:1.5}
#admPg .at em{position:absolute;top:12px;left:12px;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:#ef4444;color:#fff;font-style:normal;font-size:12.5px;font-weight:800;display:grid;place-items:center}
#admPg .at.w{grid-column:1/-1;min-height:0;flex-direction:row;align-items:center;gap:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--ac,#F5C542) 18%,var(--card,#141414)),var(--card,#141414));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ac,#F5C542) 45%,transparent)}
#admPg .at.w .i{margin:0;flex:none}#admPg .at.w>div:not(.i){flex:1}
#admPg .rp{background:var(--card,#141414);border-radius:18px;padding:14px;margin-bottom:10px}#admPg .rp .t{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
#admPg .rp b{font-size:15px}#admPg .rp small{color:var(--mut,#999);font-size:12px}#admPg .rp p{margin:8px 0;padding:10px 12px;border-radius:12px;background:#ffffff0d;font-size:14px;line-height:1.7;word-break:break-word}
#admPg .rp .w{display:inline-block;font-size:12px;font-weight:700;color:#f87171;background:#ef444422;border-radius:8px;padding:2px 8px}
#admPg .rp .a{display:flex;gap:8px;margin-top:8px}#admPg .rp .a button{flex:1;border:0;border-radius:12px;padding:11px;font:inherit;font-weight:700;font-size:13.5px;background:#ffffff12;color:var(--tx,#fff);cursor:pointer}
#admPg .rp .a .ok{background:var(--ac,#F5C542);color:#000}#admPg .em{text-align:center;color:var(--mut,#999);padding:40px 10px;line-height:1.9}
#cpf .st-row,#cpf .st-badge{display:none!important}
#stAdm{display:flex!important}`;
  document.head.appendChild(st);
  const BK='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  const IC={ph:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',rep:'<svg viewBox="0 0 24 24"><path d="M4 21V4m0 0h11l-1.5 4L15 12H4"/></svg>',crs:'<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM8 7h6M8 11h6"/></svg>'};
  let repN=0, phN=0;
  async function phCount(){ try{ const F=window.bsmFS(); const sn=await F.getDocs(F.query(F.collection(F.db,"avreq"),F.where("st","==","p"),F.limit(60))); phN=sn.size; }catch(e){} return phN; }
  async function repCount(){ try{ const F=window.bsmFS(); const sn=await F.getDocs(F.query(F.collection(F.db,"reports"),F.where("st","==","new"),F.limit(50))); repN=sn.size; }catch(e){} return repN; }
  function page(){ let p=$("admPg"); if(!p){ p=document.createElement("div"); p.id="admPg"; p.className="ov"; p.dir="rtl"; p.style.display="block"; p.style.alignItems=""; p.style.backdropFilter="none"; p.style.webkitBackdropFilter="none"; { let bg=""; for (const e of [document.body, document.documentElement]) { const c=getComputedStyle(e).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) { bg=c; break; } } p.style.setProperty("background", bg||"#000", "important"); } document.body.appendChild(p); } return p; }
  function close(){ const p=$("admPg"); if(p) p.remove(); }
  function home(){
    const p=page(), rows=[...document.querySelectorAll("#cpf .st-row")];
    const tiles=rows.map((r,i)=>{ const ic=r.querySelector(".cp-ri"), b=r.querySelector(".cp-rt b"), s=r.querySelector(".cp-rt small"); return '<button class="at" data-r="'+i+'"><div class="i">'+(ic?ic.innerHTML:"⚙️")+'</div><b>'+esc(b?b.textContent:"")+'</b><span>'+esc(s?s.textContent:"")+'</span></button>'; }).join("");
    p.innerHTML='<div class="ah"><button class="ab" id="admX" aria-label="رجوع">'+BK+'</button><h2>لوحة الإدارة '+(window.bsmVB||"")+'<span style="flex:1"></span></h2></div>'
      +'<div class="rp" id="admAi" style="display:flex;align-items:center;gap:12px"><div style="font-size:26px">💸</div><div style="flex:1"><b>مصاريف الذكاء</b><br><small id="admAiT">جاري الحساب…</small></div></div>'+'<button class="at w" id="admCrs"><div class="i">'+IC.crs+'</div><div><b>لوحة الدورات</b><br><span>الامتحانات، التصحيح، الرسائل، المشتركين والأكواد</span></div></button>'
      +'<button class="at w" id="admQz" style="margin-top:12px"><div class="i">🏆</div><div><b>مسابقة بصمة</b><br><span>اكتب مسائل رياضيات أو اختيارات وأطلقها أونلاين، والمراكز للأصح والأسرع</span></div></button>'+'<button class="at w" id="admStar" style="margin-top:12px"><div class="i">🌟</div><div><b>نجم الليلة</b><br><span>أطلق مفاجأة: اللي يدرس هسة ياخذ لقب وشهادة تقديرية</span></div></button>'+'<button class="at w" id="admDraw" style="margin-top:12px"><div class="i">🎲</div><div><b>السحب العشوائي</b><br><span>اسحب اسم من اللي يدرسون هسة ويفوز بكود مراجعة نصف السنة</span></div></button>'+'<button class="at w" id="admUnl" style="margin-top:12px"><div class="i">🔓</div><div><b>طلبات فتح «جدولي»</b><br><span>دلائل الطلاب: 5 طلاب جابوهم وستوري، اقبل أو ارفض</span></div></button>'+'<button class="at w" id="admAsk" style="margin-top:12px"><div class="i">🧑‍🏫</div><div><b>أسئلة أستاذ بصمة</b><br><span>شوف شنو يسألون الطلاب وشنو انجاوبوا</span></div></button>'+'<button class="at w" id="admShr" style="margin-top:12px"><div class="i">📣</div><div><b>قرعة المشاركة</b><br><span>الطلاب يشاركون التطبيق ويرفعون دليل، وانت تقبلهم بالقرعة</span></div></button>'+'<div class="as">إدارة التطبيق</div><div class="ag"><button class="at" id="admPh">'+(phN?'<em>'+phN+'</em>':'')+'<div class="i">'+IC.ph+'</div><b>الصور</b><span>اقبل أو ارفض صور الطلاب</span></button><button class="at" id="admRep">'+(repN?'<em>'+repN+'</em>':'')+'<div class="i">'+IC.rep+'</div><b>البلاغات</b><span>بلاغات الطلاب عن الرسائل والترويج</span></button>'+tiles+'</div>';
    $("admX").onclick=()=>{ if(window.history.state&&window.history.state.sub){ try{ history.back(); return; }catch(e){} } close(); };
    $("admCrs").onclick=()=>{ close(); try{ window.crsAdmin&&window.crsAdmin(); }catch(e){} window.showView&&window.showView("crs"); };
    aiSpend();
    $("admRep").onclick=reports; $("admPh").onclick=photos; $("admStar").onclick=()=>window.bsmStarAdmin&&window.bsmStarAdmin(page(),home); $("admQz").onclick=()=>window.bsmQuizAdmin&&window.bsmQuizAdmin(page(),home); $("admDraw").onclick=()=>window.bsmDrawAdmin&&window.bsmDrawAdmin(page(),home); $("admShr").onclick=()=>window.bsmShrAdmin&&window.bsmShrAdmin(page(),home); $("admAsk").onclick=()=>window.bsmAskAdmin&&window.bsmAskAdmin(page(),home); $("admUnl").onclick=()=>window.bsmUnlAdmin&&window.bsmUnlAdmin(page(),home);
    p.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{ const r=rows[+b.dataset.r]; r&&r.click(); });
    p.scrollTop=0;
  }
  async function aiSpend(){ const el=$("admAiT"); if(!el) return; try{ const F=window.bsmFS(), d=new Date(Date.now()+3*3600000).toISOString().slice(0,10);
      const [a,b]=await Promise.all([F.getDoc(F.doc(F.db,"crs_aiuse","d_"+d)),F.getDoc(F.doc(F.db,"crs_aiuse","m_"+d.slice(0,7)))]);
      const v=s=>s&&s.exists()?s.data():{c:0,n:0}, A=v(a), B=v(b), $f=c=>"$"+((+c||0)/1e6).toFixed(2);
      const e=$("admAiT"); if(e) e.innerHTML='اليوم: <b style="color:#FFD86B">'+$f(A.c)+'</b> ('+(A.n||0)+' طلب) · هذا الشهر: <b style="color:#FFD86B">'+$f(B.c)+'</b> ('+(B.n||0)+' طلب)<br><span style="font-size:11.5px;color:#888">يحسب كل طلبات التصحيح والدلائل والإعادات · تقريبي، والفاتورة النهائية من Google</span>';
      /* v610: آخر 10 أيام، حتى تعرف أي يوم صرف أكثر وكم طلب */
      try{ const ds=[]; for(let k=1;k<=10;k++) ds.push(new Date(Date.now()+3*3600000-k*864e5).toISOString().slice(0,10));
        const S=await Promise.all(ds.map(x=>F.getDoc(F.doc(F.db,"crs_aiuse","d_"+x)).catch(()=>null)));
        const rows=ds.map((x,k)=>{ const o=v(S[k]); return '<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px solid #ffffff10;font-size:12.5px"><span>'+x.slice(5).replace("-","/")+'</span><span>'+(o.n||0)+' طلب</span><b style="color:'+((+o.c||0)>2e6?"#fca5a5":"#FFD86B")+'">'+$f(o.c)+'</b></div>'; }).join("");
        const e2=$("admAiT"); if(e2) e2.insertAdjacentHTML("beforeend",'<details style="margin-top:8px"><summary style="cursor:pointer;color:#ccc;font-size:12.5px">📅 آخر 10 أيام</summary>'+rows+'</details>'); }catch(x){}
    }catch(e){ const x=$("admAiT"); if(x) x.textContent="ينحسب بعد ما تنشر الـ Worker الجديد وقواعد Firebase"; } }
  async function photos(){
    const p=page();
    p.innerHTML='<div class="ah"><button class="ab" id="admB" aria-label="رجوع">'+BK+'</button><div style="flex:1"><h2>🖼️ الصور</h2><small>صور الطلاب بانتظار الموافقة</small></div></div><div id="admPL" class="em">جاري التحميل…</div>';
    $("admB").onclick=()=>{ phCount().then(()=>{ if($("admCrs")) home(); }); home(); };
    let L=[]; try{ const F=window.bsmFS(); const sn=await F.getDocs(F.query(F.collection(F.db,"avreq"),F.where("st","==","p"),F.limit(60))); sn.forEach(d=>L.push(Object.assign({id:d.id},d.data()))); L.sort((a,b)=>(b.t||0)-(a.t||0)); }catch(e){ const el=$("admPL"); if(el) el.textContent="تعذّر تحميل الصور"; return; }
    const ok=v=>typeof v==="string"&&/^data:image\/(jpeg|webp|png);base64,/.test(v);
    const draw=()=>{ const el=$("admPL"); if(!el) return;
      if(!L.length){ el.className="em"; el.innerHTML="✅ ما كو صور بانتظار الموافقة"; return; } el.className="ag";
      el.innerHTML=L.map(r=>'<div class="rp" style="margin:0;text-align:center"><img alt="" src="'+(ok(r.img)?r.img:"")+'" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:50%;display:block;margin:0 auto 10px;max-width:150px;background:#222"><b style="display:block">'+esc(r.n||"طالب")+'</b><small>'+(r.t?new Date(r.t).toLocaleString("ar-IQ-u-nu-latn",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"")+'</small><div class="a"><button class="ok" data-y="'+esc(r.id)+'">✓ قبول</button><button data-n="'+esc(r.id)+'">✕ رفض</button></div><div class="a" style="margin-top:6px"><button data-pf="'+esc(r.id)+'">ملفه</button></div></div>').join("");
      const done=id=>{ L=L.filter(x=>x.id!==id); phN=Math.max(0,phN-1); draw(); };
      el.querySelectorAll("[data-y]").forEach(b=>b.onclick=async()=>{ const r=L.find(x=>x.id===b.dataset.y); if(!r) return; b.disabled=true; b.textContent="…";
        try{ const F=window.bsmFS(), v=Math.random().toString(36).slice(2,8).replace(/[^0-9a-z]/g,"a").padEnd(6,"x");
          await F.setDoc(F.doc(F.db,"avok",r.id),{img:r.img,v,t:Date.now(),by:F.user.id}); await F.deleteDoc(F.doc(F.db,"avreq",r.id)).catch(()=>{}); done(r.id); }
        catch(e){ b.disabled=false; b.textContent="✓ قبول"; alert("تعذّر القبول ("+(e&&(e.code||e.message)||"?")+")"); } });
      el.querySelectorAll("[data-n]").forEach(b=>b.onclick=async()=>{ b.disabled=true; try{ const F=window.bsmFS(); await F.updateDoc(F.doc(F.db,"avreq",b.dataset.n),{st:"no"}); done(b.dataset.n); }catch(e){ b.disabled=false; alert("تعذّر الرفض"); } });
      el.querySelectorAll("[data-pf]").forEach(b=>b.onclick=()=>{ close(); window.bsmOpenPf&&window.bsmOpenPf(b.dataset.pf); }); };
    draw();
  }
  async function reports(){
    const p=page();
    p.innerHTML='<div class="ah"><button class="ab" id="admB" aria-label="رجوع">'+BK+'</button><div style="flex:1"><h2>🚩 البلاغات</h2><small>لوحة الإدارة</small></div></div><div id="admRL" class="em">جاري التحميل…</div>';
    $("admB").onclick=()=>{ repCount().then(home); home(); };
    let L=[]; try{ const F=window.bsmFS(); const sn=await F.getDocs(F.query(F.collection(F.db,"reports"),F.orderBy("t","desc"),F.limit(60))); sn.forEach(d=>L.push(Object.assign({id:d.id},d.data()))); }catch(e){ const el=$("admRL"); if(el) el.textContent="تعذّر تحميل البلاغات"; return; }
    const draw=()=>{ const el=$("admRL"); if(!el) return; const N=L.filter(r=>r.st!=="done");
      if(!N.length){ el.className="em"; el.innerHTML="✅ ما كو بلاغات جديدة"; return; } el.className="";
      el.innerHTML=N.map(r=>{ const t=r.t&&r.t.toMillis?r.t.toMillis():0; return '<div class="rp"><div class="t"><div><b>'+esc(r.n||"طالب")+'</b><br><small>بلّغ عنه: '+esc(r.bn||"طالب")+(t?' · '+new Date(t).toLocaleString("ar-IQ-u-nu-latn",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):'')+(r.room?' · غرفة '+esc(r.room):'')+'</small></div>'+(r.why?'<span class="w">'+esc(r.why)+'</span>':'')+'</div>'
        +(r.x?'<p>'+esc(r.x)+'</p>':'')+'<div class="a"><button data-pf="'+esc(r.u)+'">ملفه</button>'+(r.room?'<button data-rm="'+esc(r.room)+'">الغرفة</button>':'')+'<button class="ok" data-ok="'+esc(r.id)+'">✓ تمت</button></div></div>'; }).join("");
      el.querySelectorAll("[data-pf]").forEach(b=>b.onclick=()=>{ close(); window.bsmOpenPf&&window.bsmOpenPf(b.dataset.pf); });
      el.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{ close(); window.rmOpen&&window.rmOpen(b.dataset.rm); });
      el.querySelectorAll("[data-ok]").forEach(b=>b.onclick=async()=>{ b.disabled=true; try{ const F=window.bsmFS(); await F.updateDoc(F.doc(F.db,"reports",b.dataset.ok),{st:"done"}); const r=L.find(x=>x.id===b.dataset.ok); if(r) r.st="done"; repN=Math.max(0,repN-1); draw(); }catch(e){ b.disabled=false; } }); };
    draw();
  }
  window.bsmAdmOpen=async()=>{ home(); try{ window.subOpen&&window.subOpen($("admPg"),close); }catch(e){} await Promise.all([repCount(), phCount()]); if($("admPg")&&$("admRep")) home(); };
  setInterval(()=>{ try{
    if(!(window.bsmMeVer&&window.bsmMeVer())) return; const box=document.querySelector("#cpf .cp-staff")||document.querySelector("#cpf .cp-rows"); if(!box||$("stAdm")) return;
    const b=document.createElement("button"); b.type="button"; b.className="cp-r"; b.id="stAdm";
    b.innerHTML='<span class="cp-ri"><svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></span><span class="cp-rt"><b>لوحة الإدارة '+(window.bsmVB||"")+'</b><small>كل أدوات الإدارة بمكان واحد</small></span><svg class="cp-ch" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';
    b.onclick=()=>window.bsmAdmOpen(); box.prepend(b);
  }catch(e){} },1000);
})();

/* v545: 🌟 نجم الليلة — مفاجأة يطلقها الأدمن بأي وكت: اللي يكمل دقائق الدراسة ياخذ اللقب + شهادة تقديرية */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const TITLE="نجم الليلة", WEEK=7*86400000;
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const LSg=k=>{ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } }, LSs=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
  const hm=t=>new Date(t).toLocaleTimeString("ar-IQ-u-nu-latn",{hour:"numeric",minute:"2-digit"});
  const dd=t=>new Date(t).toLocaleDateString("ar-IQ-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  let E=null, STARS=new Set(), lastLoad=0;
  const st=document.createElement("style"); st.textContent=`
.stBan{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:14px 16px;border-radius:20px;background:linear-gradient(135deg,#3a2c00,#141414 70%);box-shadow:inset 0 0 0 1.5px #F5C54288;color:#fff;font:inherit;width:100%;text-align:right;border:0;cursor:pointer}
.stBan i{font-style:normal;font-size:30px;flex:none}.stBan b{display:block;font-size:15.5px;color:#FFD86B}.stBan span{display:block;font-size:12.5px;color:#ddd;margin-top:3px;line-height:1.6}
.stBan .bar{height:6px;border-radius:3px;background:#ffffff1a;margin-top:8px;overflow:hidden}.stBan .bar u{display:block;height:100%;background:linear-gradient(90deg,#FFE29A,#F0A020);border-radius:3px}
.stChip{display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;padding:1px 8px;border-radius:10px;font-size:11px;font-weight:800;color:#1a1205;background:linear-gradient(135deg,#FFE29A,#F0A020);vertical-align:middle;white-space:nowrap}
#stCert{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:12px}
#stCert img{width:min(92vw,430px);border-radius:16px;box-shadow:0 10px 40px #F5C54233}#stCert .r{display:flex;gap:10px;width:min(92vw,430px)}
#stCert button{flex:1;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}#stCert .s{background:#F5C542;color:#111}#stCert .c{background:#222;color:#fff}
#stCert h3{color:#FFD86B;margin:0;font-size:20px;text-align:center}`;
  document.head.appendChild(st);

  /* ---------- الحدث ---------- */
  async function load(force){ const F=FS(); if(!F||!F.db) return; if(!force&&Date.now()-lastLoad<90000) return; lastLoad=Date.now();
    try{ const sn=await F.getDoc(F.doc(F.db,"evt","star")); E=sn.exists()?sn.data():null; }catch(e){}
    try{ const sn=await F.getDocs(F.query(F.collection(F.db,"stars"),F.where("t",">",Date.now()-WEEK),F.limit(300))); const S=new Set(); sn.forEach(d=>{ const x=d.data(); if(x&&x.uid) S.add(x.uid); }); STARS=S; }catch(e){}
    banner(); }
  const active=()=>!!(E&&E.id&&Date.now()<E.end&&Date.now()>=E.t0-60000);
  const myKey=()=>"bsm_star_"+(E&&E.id);
  const mine=()=>LSg(myKey())||{m:0,got:0};

  /* الدقائق تنحسب من جلسات الدراسة اللي تخلص بعد الإعلان (بس الوقت اللي بعد الإعلان) */
  window.bsmStarAdd=async(min)=>{ try{ if(!(min>0)) return; await load(false); if(!active()) return; const F=FS(); if(!F||!F.user) return;
      const s=mine(); if(s.got) return; const cr=Math.max(0,Math.min(min,(Date.now()-E.t0)/60000)); s.m=Math.round((s.m+cr)*10)/10; LSs(myKey(),s);
      if(s.m>=E.min){ s.got=Date.now(); LSs(myKey(),s); const n=String(F.user.name||"طالب").slice(0,30);
        try{ await F.setDoc(F.doc(F.db,"stars",E.id+"_"+F.user.id),{uid:F.user.id,n,eid:E.id,t:Date.now(),m:Math.round(s.m)}); }catch(e){}
        STARS.add(F.user.id); LSs("bsm_star_last",{n,t:s.got,m:Math.round(s.m)}); cert(n,s.got,Math.round(s.m),true); }
      banner(); }catch(e){} };

  /* ---------- بانر بالرئيسية ---------- */
  function banner(){ try{
    const home=$("vHome"); if(!home) return; let b=$("stBan"); const F=FS(); const last=LSg("bsm_star_last");
    let html="";
    if(active()&&F&&F.user){ const s=mine(), p=Math.min(100,Math.round(s.m/E.min*100));
      html=s.got?'<i>🌟</i><div style="flex:1"><b>مبروك! صرت '+TITLE+'</b><span>دوس حتى تشوف شهادتك التقديرية</span></div>'
        :'<i>🌟</i><div style="flex:1"><b>مفاجأة! '+TITLE+'</b><span>كمّل '+E.min+' دقيقة دراسة قبل '+hm(E.end)+' وخذ لقب '+TITLE+' + شهادة تقديرية · درست '+Math.floor(s.m)+' من '+E.min+'</span><div class="bar"><u style="width:'+p+'%"></u></div></div>'; }
    else if(last&&Date.now()-last.t<WEEK){ html='<i>🌟</i><div style="flex:1"><b>انت '+TITLE+'</b><span>دوس حتى تشوف شهادتك التقديرية</span></div>'; }
    if(!html){ if(b) b.remove(); return; }
    if(!b){ b=document.createElement("button"); b.type="button"; b.id="stBan"; b.className="stBan"; home.prepend(b); }
    if(b.dataset.h!==html){ b.innerHTML=html; b.dataset.h=html; }
    b.onclick=()=>{ const l=LSg("bsm_star_last"); if(l&&(!active()||mine().got)) cert(l.n,l.t,l.m,false); else if(window.showView) window.showView("timer"); };
  }catch(e){} }

  /* ---------- الشهادة التقديرية ---------- */
  async function certImg(name,t,m){
    try{ await document.fonts.load('700 60px "Readex Pro"'); }catch(e){}
    const W=1080,H=1350,c=document.createElement("canvas"); c.width=W; c.height=H; const g=c.getContext("2d"), F='"Readex Pro","IBM Plex Sans Arabic",sans-serif';
    g.fillStyle="#0a0a0a"; g.fillRect(0,0,W,H);
    const rg=g.createRadialGradient(W/2,380,40,W/2,380,700); rg.addColorStop(0,"rgba(245,197,66,.22)"); rg.addColorStop(1,"rgba(245,197,66,0)"); g.fillStyle=rg; g.fillRect(0,0,W,H);
    const gold=g.createLinearGradient(0,0,W,H); gold.addColorStop(0,"#FFE29A"); gold.addColorStop(.5,"#F5C542"); gold.addColorStop(1,"#C98A12");
    g.strokeStyle=gold; g.lineWidth=6; g.strokeRect(40,40,W-80,H-80); g.lineWidth=2; g.strokeRect(62,62,W-124,H-124);
    [[62,62],[W-62,62],[62,H-62],[W-62,H-62]].forEach(([x,y])=>{ g.fillStyle=gold; g.beginPath(); g.arc(x,y,9,0,7); g.fill(); });
    g.textAlign="center"; g.direction="rtl";
    // نجمة
    const star=(cx,cy,R,r)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r:R; g.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a)); } g.closePath(); };
    g.save(); g.shadowColor="rgba(245,197,66,.7)"; g.shadowBlur=40; star(W/2,250,95,40); g.fillStyle=gold; g.fill(); g.restore();
    g.fillStyle="#F5C542"; g.font="600 34px "+F; g.fillText("بصمة",W/2,420);
    g.fillStyle="#fff"; g.font="700 92px "+F; g.fillText("شهادة تقديرية",W/2,540);
    g.fillStyle="#bdbdbd"; g.font="400 38px "+F; g.fillText("تُمنح هذه الشهادة إلى",W/2,640);
    let fs=86; g.font="700 "+fs+"px "+F; while(g.measureText(name).width>W-220&&fs>44){ fs-=4; g.font="700 "+fs+"px "+F; }
    g.fillStyle=gold; g.fillText(name,W/2,755);
    g.strokeStyle="rgba(245,197,66,.35)"; g.lineWidth=2; g.beginPath(); g.moveTo(260,800); g.lineTo(W-260,800); g.stroke();
    g.fillStyle="#fff"; g.font="400 38px "+F; g.fillText("تقديراً للالتزام والحضور وقت النداء",W/2,880);
    g.fillText("بعد دراسة "+m+" دقيقة بليلة المفاجأة",W/2,940);
    // شارة اللقب
    const bw=520,bh=104,bx=(W-bw)/2,by=995; g.fillStyle=gold; g.beginPath(); if(g.roundRect) g.roundRect(bx,by,bw,bh,52); else g.rect(bx,by,bw,bh); g.fill();
    g.fillStyle="#1a1205"; g.font="700 52px "+F; g.fillText("🌟 "+TITLE,W/2,by+70);
    g.fillStyle="#9a9a9a"; g.font="400 30px "+F; g.fillText(dd(t),W/2,1170);
    g.fillStyle="#F5C542"; g.font="600 32px "+F; g.fillText("إدارة بصمة",W/2,1235);
    return c.toDataURL("image/png"); }
  async function cert(name,t,m,fresh){
    const F=FS(), u=F&&F.user, girl=!!(u&&u.gd==="g"), k="basma_lg_cn"; let nm=""; try{ nm=localStorage.getItem(k)||""; }catch(e){}
    if(fresh){ try{ navigator.vibrate&&navigator.vibrate([60,40,120]); }catch(e){} try{ window.confettiFx&&window.confettiFx(); }catch(e){} try{ window.toast&&window.toast("🎉 مبروك! صرت "+TITLE+" 🌟"); }catch(e){} }
    let full=nm; if(!full){ const v=prompt("🌟 مبروك! اكتب اسمك الكامل مثل ما تريده بالشهادة التقديرية:", name||""); if(v==null) return; full=v.trim().slice(0,40); if(full.length<2) full=name; try{ localStorage.setItem(k,full); }catch(e){} }
    if(!window.bsmCertX){ alert("حدّث التطبيق حتى تطلع الشهادة"); return; }
    window.bsmCertX(full,{gd:girl?"g":"b",t,ic:"🌟",st:TITLE,
      l1:m?(girl?"لحضورها":"لحضوره")+" وقت النداء وفوز"+(girl?"ها":"ه")+" بمفاجأة «"+TITLE+"»":(girl?"لمشاركتها":"لمشاركته")+" في «قرعة بصمة المباشرة» وحضور"+(girl?"ها":"ه")+" وقت النداء",
      l2:m?"بعد "+m+" دقيقة دراسة · "+dd(t):"لأن"+(girl?"ها چانت تدرس":"ه چان يدرس")+" وقت القرعة · "+dd(t),
      l3:"ومنح"+(girl?"ت":"")+" لقب «"+TITLE+"» تقديراً لالتزام"+(girl?"ها":"ه")+" ومثابرت"+(girl?"ها":"ه")});
  }
  window.bsmStarCert=cert;
  /* v549: كل المشاركين بالقرعة المباشرة (غير الفائز) ياخذون اللقب + شهادة تقديرية */
  window.bsmStarDraw=async(d)=>{ try{ const F=FS(); if(!F||!F.user||!d||!d.id) return; const k="bsm_star_"+d.id; if(LSg(k)) return; LSs(k,{got:Date.now()});
      const n=String(F.user.name||"طالب").slice(0,30), t=Date.now();
      try{ await F.setDoc(F.doc(F.db,"stars",d.id+"_"+F.user.id),{uid:F.user.id,n,eid:d.id,t,m:0}); }catch(e){}
      STARS.add(F.user.id); LSs("bsm_star_last",{n,t,m:0}); banner();
      setTimeout(()=>{ const o=document.getElementById("lvD"); if(o) o.remove(); cert(n,t,0,true); },6000); }catch(e){} };


  /* ---------- اللقب جنب الاسم بالمتصدرين ---------- */
  function chipHook(){ const o=window.lqAddChip; if(!o||o.__st) return; const w=function(el,r,me){ try{ o.apply(this,arguments); }catch(e){} try{ if(el&&r&&STARS.has(r.id)&&!el.querySelector(".stChip")) el.insertAdjacentHTML("beforeend",'<span class="stChip">🌟 '+TITLE+'</span>'); }catch(e){} }; w.__st=1; window.lqAddChip=w; }

  /* ---------- لوحة الإدارة: أطلق المفاجأة ---------- */
  window.bsmStarAdmin=async(page,back)=>{
    const F=FS(); await load(true);
    const on=active();
    page.innerHTML='<div class="ah"><button class="ab" id="stB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>🌟 '+TITLE+'</h2><small>مفاجأة للي يدرسون هسة</small></div></div>'
      +(on?'<div class="rp"><b>🟢 المفاجأة شغالة هسة</b><p>اللي يكمل '+E.min+' دقيقة قبل '+hm(E.end)+' ياخذ لقب '+TITLE+' + شهادة تقديرية.</p><div class="a"><button id="stStop">⏹ أوقفها</button></div></div>'
        :'<div class="rp"><b>أطلق مفاجأة جديدة</b><p style="background:none;padding:0;margin:6px 0 12px;color:#aaa">كل الطلاب يشوفون بانر بالرئيسية، واللي يكمل الدقائق ياخذ اللقب أسبوع + شهادة تقديرية ينزلها صورة.</p>'
          +'<label style="display:block;font-weight:700;margin:8px 0 6px">كم دقيقة لازم يدرس؟</label><div class="a" id="stM">'+[20,30,45,60].map(v=>'<button data-m="'+v+'"'+(v===30?' class="ok"':'')+'>'+v+'</button>').join("")+'</div>'
          +'<label style="display:block;font-weight:700;margin:14px 0 6px">المفاجأة تبقى شغالة لمدة</label><div class="a" id="stD">'+[[60,"ساعة"],[120,"ساعتين"],[180,"3 ساعات"]].map(([v,t])=>'<button data-d="'+v+'"'+(v===120?' class="ok"':'')+'>'+t+'</button>').join("")+'</div>'
          +'<div class="a" style="margin-top:16px"><button class="ok" id="stGo" style="padding:15px;font-size:16px">🌟 أطلق المفاجأة هسة</button></div></div>')
      +'<div class="as">الفائزين'+(E&&E.id?' · آخر مفاجأة':'')+'</div><div id="stW" class="em">جاري التحميل…</div>';
    page.querySelector("#stB").onclick=back;
    let m=30,d=120;
    page.querySelectorAll("#stM [data-m]").forEach(b=>b.onclick=()=>{ m=+b.dataset.m; page.querySelectorAll("#stM button").forEach(x=>x.classList.toggle("ok",x===b)); });
    page.querySelectorAll("#stD [data-d]").forEach(b=>b.onclick=()=>{ d=+b.dataset.d; page.querySelectorAll("#stD button").forEach(x=>x.classList.toggle("ok",x===b)); });
    const go=page.querySelector("#stGo"); if(go) go.onclick=async()=>{ go.disabled=true; go.textContent="…";
      try{ const t0=Date.now(), id="e"+t0.toString(36), end=t0+d*60000;
        await F.setDoc(F.doc(F.db,"evt","star"),{id,t0,end,min:m,by:F.user.id});
        try{ await window.bsmAnnPost("🌟 مفاجأة "+TITLE+"! اللي يكمل "+m+" دقيقة دراسة قبل "+hm(end)+" ياخذ لقب "+TITLE+" + شهادة تقديرية. يلا ابدأ هسة!"); }catch(e){}
        window.bsmStarAdmin(page,back); }catch(e){ go.disabled=false; go.textContent="🌟 أطلق المفاجأة هسة"; alert("تعذّر الإطلاق ("+(e&&(e.code||e.message)||"?")+") — تأكد من نشر قواعد Firebase الجديدة"); } };
    const sp=page.querySelector("#stStop"); if(sp) sp.onclick=async()=>{ sp.disabled=true; try{ await F.setDoc(F.doc(F.db,"evt","star"),Object.assign({},E,{end:Date.now()})); }catch(e){} window.bsmStarAdmin(page,back); };
    const W=page.querySelector("#stW"); if(!E||!E.id){ W.textContent="بعد ما أطلقت أي مفاجأة"; return; }
    try{ const sn=await F.getDocs(F.query(F.collection(F.db,"stars"),F.where("eid","==",E.id),F.limit(300))); const L=[]; sn.forEach(x=>L.push(x.data())); L.sort((a,b)=>a.t-b.t);
      W.className=L.length?"":"em"; W.innerHTML=L.length?'<div class="rp">'+L.map((x,i)=>'<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #ffffff12"><b>'+(i+1)+'. '+esc(x.n)+'</b><small>'+x.m+' دقيقة · '+hm(x.t)+'</small></div>').join("")+'</div>':"بعد ما أحد كمّل";
    }catch(e){ W.textContent="تعذّر تحميل الفائزين"; } };

  setInterval(()=>{ chipHook(); load(false); banner(); },5000);
  setTimeout(()=>{ load(true); chipHook(); },2500);
})();

/* v547: 🎲 السحب العشوائي — أسماء اللي يدرسون هسة، وسحب اسم يفوز بكود مراجعة نصف السنة */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st=document.createElement("style"); st.textContent=`
#admPg .dwN{display:flex;flex-wrap:wrap;gap:8px}#admPg .dwN span{background:#ffffff10;border-radius:12px;padding:7px 12px;font-size:13.5px;font-weight:600}
#admPg .dwN span.x{opacity:.35;text-decoration:line-through}
#admPg .dwBox{margin:6px 0 14px;border-radius:24px;padding:28px 16px;text-align:center;background:radial-gradient(circle at 50% 30%,#3a2c00,#111 70%);box-shadow:inset 0 0 0 1.5px #F5C54266;min-height:150px;display:flex;flex-direction:column;justify-content:center;gap:8px}
#admPg .dwBox small{color:#bbb;font-size:13px}#admPg .dwBox b{font-size:34px;font-weight:800;color:#fff;line-height:1.3;word-break:break-word}
#admPg .dwBox.win b{color:#FFD86B;font-size:38px;text-shadow:0 0 24px #F5C54288}
#admPg .dwGo{width:100%;border:0;border-radius:18px;padding:17px;font:inherit;font-weight:800;font-size:17px;background:linear-gradient(135deg,#FFE29A,#F0A020);color:#1a1205;cursor:pointer}
#admPg .dwGo:disabled{opacity:.5}#admPg .dwA{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#admPg .dwA button{border:0;border-radius:14px;padding:13px;font:inherit;font-weight:700;font-size:14px;background:#ffffff12;color:#fff;cursor:pointer}#admPg .dwA .ok{background:#F5C542;color:#111;grid-column:1/-1;font-size:15.5px;padding:15px}
#admPg .dwC{margin-top:12px;padding:14px;border-radius:16px;background:#0f2a1a;color:#b9f0da;text-align:center;line-height:1.8}#admPg .dwC code{display:block;font-size:22px;font-weight:800;color:#fff;letter-spacing:1px;direction:ltr;user-select:all}`;
  document.head.appendChild(st);
  window.bsmDrawAdmin=async(page,back,preset)=>{
    const F=window.bsmFS(); let L=[], out=new Set(), win=null;
    page.innerHTML='<div class="ah"><button class="ab" id="dwB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>🎲 '+(preset?'قرعة المشاركة':'السحب العشوائي')+'</h2><small>'+(preset?'من المقبولين':'من اللي يدرسون هسة')+' · انت تختار الجوائز</small></div></div>'
      +'<div class="rp" id="pzBox"><b>🎁 شنو يفوز الفائز؟ (اختار بكيفك)</b><div class="a" style="flex-wrap:wrap;margin-top:10px"><button data-pz="code" class="ok">🎟️ كود نصف السنة</button><button data-pz="shout" class="ok">💬 عبارة فوك</button><button data-pz="star" class="ok">🌟 لقب وشهادة للباقين</button></div><input id="pzTxt" maxlength="80" placeholder="جائزة ثانية تكتبها بيدك (اختياري) مثلاً: ملزمة مجانية" style="width:100%;box-sizing:border-box;margin-top:10px;border-radius:12px;border:1.5px solid #333;background:#0b0b0b;color:#fff;font:inherit;font-size:14.5px;padding:12px"></div>'+'<div class="dwBox" id="dwBox"><small>جاري جلب اللي يدرسون هسة…</small></div><button class="dwGo" id="dwLive" disabled style="background:#ef4444;color:#fff;margin-bottom:10px">🔴 القرعة بث مباشر لكل الطلاب</button><button class="dwGo" id="dwGo" disabled style="background:#222;color:#fff">🎲 سحب سري (بس انت تشوفه)</button><div id="dwRes"></div>'
      +'<div class="as" id="dwH">اللي يدرسون هسة</div><div class="dwN" id="dwN"></div><div class="dwA" style="grid-template-columns:1fr"><button id="dwR">🔄 حدّث القائمة</button></div>';
    page.querySelector("#dwB").onclick=back;
    const PZS={code:1,shout:1,star:1}; page.querySelectorAll("[data-pz]").forEach(b=>{ const L=b.textContent; const paint=()=>{ const on=!!PZS[b.dataset.pz]; b.classList.toggle("ok",on); b.style.opacity="1"; b.style.setProperty("background",on?"#F5C542":"#262626","important"); b.style.setProperty("color",on?"#111":"#9a9a9a","important"); b.textContent=(on?"✓ ":"")+L; }; paint(); b.onclick=()=>{ const k=b.dataset.pz; PZS[k]=PZS[k]?0:1; paint(); b.blur(); }; });
    const pzNow=()=>({code:PZS.code,shout:PZS.shout,star:PZS.star,txt:(($("pzTxt")||{}).value||"").trim().slice(0,80)});
    const box=$("dwBox"), go=$("dwGo");
    const pool=()=>L.filter(r=>!out.has(r.id));
    const names=()=>{ $("dwH").textContent=(preset?"المشاركين المقبولين":"اللي يدرسون هسة")+" ("+L.length+")"; $("dwN").innerHTML=L.length?L.map(r=>'<span class="'+(out.has(r.id)?"x":"")+'">'+esc(r.name||"طالب")+'</span>').join(""):'<div class="em" style="width:100%;padding:16px">ما أحد يدرس هسة</div>'; };
    async function fetchL(){ box.className="dwBox"; box.innerHTML="<small>جاري جلب "+(preset?"المشاركين":"اللي يدرسون هسة")+"…</small>"; go.disabled=true;
      if(preset){ try{ L=(await preset()).filter(r=>!(window.bsmVer&&window.bsmVer(r.id))); }catch(e){ box.innerHTML="<small>تعذّر جلب القائمة</small>"; return; } names(); box.innerHTML=L.length?'<small>'+L.length+' مشارك مقبول</small><b>جاهز للسحب 🎯</b>':'<small>ما أكو مشاركين مقبولين بعد</small><b>📭</b>'; go.disabled=!pool().length; $("dwLive").disabled=!pool().length; return; }
      try{ const sn=await F.getDocs(F.query(F.collection(F.db,"board"),F.where("live",">",Date.now()),F.limit(300))); L=[]; sn.forEach(d=>{ const x=d.data()||{}; if(window.bsmVer&&window.bsmVer(d.id)) return; L.push({id:d.id,name:String(x.name||"طالب")}); }); }catch(e){ box.innerHTML="<small>تعذّر جلب القائمة</small>"; return; }
      names(); box.innerHTML=L.length?'<small>'+L.length+' طالب يدرسون هسة</small><b>جاهز للسحب 🎯</b>':'<small>ما أحد يدرس هسة</small><b>😴</b>'; go.disabled=!pool().length; $("dwLive").disabled=!pool().length; }
    $("dwR").onclick=()=>{ out=new Set(); win=null; $("dwRes").innerHTML=""; fetchL(); };
    go.onclick=()=>{ const P=pool(); if(!P.length) return; go.disabled=true; $("dwRes").innerHTML=""; box.className="dwBox";
      const w=P[Math.floor((crypto.getRandomValues(new Uint32Array(1))[0]/4294967296)*P.length)]; let i=0, d=50; const total=34;
      const step=()=>{ const r=i<total-1?P[Math.floor(Math.random()*P.length)]:w; box.innerHTML='<small>🎲 جاري السحب…</small><b>'+esc(r.name)+'</b>'; try{ navigator.vibrate&&navigator.vibrate(8); }catch(e){}
        i++; if(i<total){ d=Math.min(420,d*1.11); setTimeout(step,d); } else done(w); };
      step(); };
    function done(w){ win=w; box.className="dwBox win"; box.innerHTML='<small>🎉 الفائز</small><b>'+esc(w.name)+'</b>'; try{ window.confettiFx&&window.confettiFx(); }catch(e){} try{ navigator.vibrate&&navigator.vibrate([80,50,160]); }catch(e){}
      $("dwRes").innerHTML='<div class="dwA"><button class="ok" id="dwGift">🎁 انطيه كود مراجعة نصف السنة</button><button id="dwPf">ملفه</button><button id="dwAgain">🎲 اسحب غيره</button></div>';
      $("dwPf").onclick=()=>{ const p=$("admPg"); if(p) p.remove(); window.bsmOpenPf&&window.bsmOpenPf(w.id); };
      $("dwAgain").onclick=()=>{ out.add(w.id); names(); go.disabled=!pool().length; go.click(); };
      $("dwGift").onclick=async()=>{ const b=$("dwGift"); b.disabled=true; b.textContent="…";
        try{ if(!window.crsGiftCode) throw new Error("افتح لوحة الدورات مرة وحدة وارجع"); const r=await window.crsGiftCode(w.id,w.name,"بسحب بصمة");
          out.add(w.id); names(); go.disabled=!pool().length;
          $("dwRes").innerHTML='<div class="dwC">✅ انرسل الكود لـ <b>'+esc(w.name)+'</b> برسالة من الأستاذ + إشعار<code>'+esc(r.code)+'</code>'+(r.enr?'<small>ملاحظة: هو مشترك أصلاً بالدورة</small>':'')+'</div><div class="dwA"><button class="ok" id="dwAnn">📢 أعلن الفائز لكل الطلاب</button></div>';
          $("dwAnn").onclick=async()=>{ const a=$("dwAnn"); a.disabled=true; try{ await window.bsmAnnPost("🎉 الفائز بسحب بصمة: "+w.name+" ربح اشتراك مراجعة نصف السنة مجاناً! ادرسوا بأوقات المفاجآت وممكن تكونون الفائز الجاي 🎁"); a.textContent="✅ انعلن بالرئيسية"; }catch(e){ a.disabled=false; a.textContent="تعذّر، حاول مجدداً"; } };
        }catch(e){ b.disabled=false; b.textContent="🎁 انطيه كود مراجعة نصف السنة"; alert("تعذّر إنشاء الكود ("+(e&&(e.code||e.message)||"?")+")"); } }; }
    let LD=null, ex=[];
    $("dwLive").onclick=async()=>{ const P=pool(); if(!P.length) return; const lb=$("dwLive"); lb.disabled=true; lb.textContent="…";
      try{ const z=pzNow(); if(!z.code&&!z.shout&&!z.star&&!z.txt){ lb.disabled=false; alert("اختار جائزة وحدة على الأقل"); return; } if(z.txt&&window.bsmPromo&&window.bsmPromo(z.txt)){ lb.disabled=false; alert("نص الجائزة بيه روابط أو يوزرات"); return; } LD=await window.bsmLiveStart(P,z); }catch(e){ lb.disabled=false; lb.textContent="🔴 القرعة بث مباشر لكل الطلاب"; alert("تعذّر بدء البث ("+(e&&(e.code||e.message)||"?")+") — تأكد من نشر قواعد Firebase"); return; }
      try{ const z=LD.pz||{}, pr=[z.code?"اشتراك مراجعة نصف السنة":"",z.txt||"",z.shout?"عبارة تطلع لكل الطلاب":""].filter(Boolean).join(" + "); await window.bsmAnnPost("🔴 قرعة بصمة على الهواء هسة!"+(pr?" الفائز ياخذ: "+pr+" 🎁":"")+(z.star?" وكل المشاركين ياخذون لقب نجم الليلة + شهادة تقديرية 🌟":"")+" افتح التطبيق وتابع"); }catch(e){}
      liveUI(); };
    function liveUI(){ go.style.display="none"; $("dwLive").style.display="none"; { const pb=$("pzBox"); if(pb) pb.style.display="none"; }
      box.className="dwBox"; box.innerHTML='<small><span style="color:#ef4444">🔴 على الهواء</span> · الطلاب يشوفون البث هسة</small><b>'+LD.names.length+' مشارك</b>';
      $("dwRes").innerHTML='<div class="dwA"><button class="ok" id="lvGo" style="background:#ef4444;color:#fff">🎲 اسحب على الهواء</button><button id="lvEnd" style="grid-column:1/-1">⏹ إنهاء البث</button></div>';
      $("lvGo").onclick=spinLive; $("lvEnd").onclick=endLive; }
    async function spinLive(){ const g=$("lvGo"); g.disabled=true;
      try{ LD=await window.bsmLiveSpinGo(LD,ex); }catch(e){ g.disabled=false; alert(e.message||"تعذّر"); return; }
      $("dwRes").innerHTML='<div class="em" style="padding:10px">الكل يشوف السحب هسة…</div>';
      box.dataset.base="dwBox"; window.bsmLiveSpin(box,LD,()=>{ const w={id:LD.ids[LD.w],name:LD.names[LD.w]}; box.innerHTML='<small>🎉 الفائز</small><b>'+esc(w.name)+'</b>'; box.className="dwBox win"; try{ window.confettiFx&&window.confettiFx(); }catch(e){}
        $("dwRes").innerHTML='<div class="dwA">'+(LD.pz&&LD.pz.code?'<button class="ok" id="lvGift">🎁 انطيه كود مراجعة نصف السنة</button>':'')+(LD.pz&&LD.pz.txt?'<div class="dwC" style="grid-column:1/-1">🎁 جائزته: <b>'+esc(LD.pz.txt)+'</b><br><small>سلّمها انت للفائز (تكدر تراسله من الرسائل)</small></div>':'')+'<button id="lvAgain">🎲 اسحب غيره على الهواء</button><button id="lvEnd2">⏹ إنهاء البث</button></div>';
        $("lvAgain").onclick=()=>{ ex.push(w.id); spinLive(); };
        $("lvEnd2").onclick=endLive;
        if($("lvGift")) $("lvGift").onclick=async()=>{ const b=$("lvGift"); b.disabled=true; b.textContent="…";
          try{ const r=await window.crsGiftCode(w.id,w.name,"بقرعة بصمة المباشرة"); b.outerHTML='<div class="dwC" style="grid-column:1/-1">✅ انرسل الكود لـ <b>'+esc(w.name)+'</b><code>'+esc(r.code)+'</code></div>';
            try{ await window.bsmAnnPost("🎉 الفائز بقرعة بصمة المباشرة: "+w.name+" ربح اشتراك مراجعة نصف السنة مجاناً! 🎁"); }catch(e){} }
          catch(e){ b.disabled=false; b.textContent="🎁 انطيه كود مراجعة نصف السنة"; alert("تعذّر إنشاء الكود ("+(e&&(e.code||e.message)||"?")+")"); } }; }); }
    async function shoutBox(){ try{ const S=await window.bsmShoutGet(); const el=$("dwShout"); if(!el) return; const on=S&&S.x&&Date.now()<(+S.until||0);
        el.innerHTML=on?'<div class="rp"><b>💬 العبارة الحالية فوك:</b><p>'+esc(S.x)+'</p><small>'+esc(S.n||"")+'</small><div class="a"><button id="shDel">🗑 احذف العبارة</button></div></div>':'';
        const d=$("shDel"); if(d) d.onclick=async()=>{ d.disabled=true; try{ await window.bsmShoutDel(); }catch(e){} shoutBox(); }; }catch(e){} }
    page.insertAdjacentHTML("beforeend",'<div id="dwShout" style="margin-top:14px"></div>'); shoutBox();
    async function endLive(){ try{ await window.bsmLiveEnd(LD); }catch(e){} LD=null; ex=[]; go.style.display=""; $("dwLive").style.display=""; { const pb=$("pzBox"); if(pb) pb.style.display=""; } $("dwLive").textContent="🔴 القرعة بث مباشر لكل الطلاب"; $("dwRes").innerHTML=""; fetchL(); }
    fetchL();
  };
})();

/* v548: 🔴 القرعة بث مباشر — كل الطلاب يشوفون الأسماء تدور والفائز يطلع بنفس اللحظة */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st=document.createElement("style"); st.textContent=`
#lvD{position:fixed;inset:0;z-index:88;background:radial-gradient(circle at 50% 25%,#3a2c00,#050505 65%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 18px;text-align:center;color:#fff;gap:14px}
#lvD .lv{display:inline-flex;align-items:center;gap:8px;background:#ef4444;color:#fff;font-weight:800;font-size:14px;padding:6px 14px;border-radius:20px}
#lvD .lv i{width:9px;height:9px;border-radius:50%;background:#fff;animation:lvP 1s infinite}@keyframes lvP{50%{opacity:.25}}
#lvD h2{margin:0;font-size:26px;font-weight:800;color:#FFD86B}#lvD p{margin:0;color:#ccc;font-size:14.5px;line-height:1.8}
#lvD .nm small{display:none}#lvD .nm{min-height:120px;width:100%;max-width:420px;border-radius:26px;display:flex;align-items:center;justify-content:center;padding:18px;background:#ffffff0a;box-shadow:inset 0 0 0 1.5px #F5C54255}
#lvD .nm b{font-size:36px;font-weight:800;line-height:1.3;word-break:break-word}#lvD .nm.win{background:linear-gradient(135deg,#5a4200,#1a1300);box-shadow:0 0 50px #F5C54255,inset 0 0 0 2px #F5C542}#lvD .nm.win b{color:#FFD86B;font-size:40px}
#lvD .ppl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:460px;max-height:30vh;overflow:auto}#lvD .ppl span{background:#ffffff12;border-radius:10px;padding:5px 10px;font-size:12.5px}
#lvD .me{background:#F5C542;color:#111;font-weight:800;border-radius:16px;padding:12px 18px;font-size:16px}
#lvD .x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);left:14px;width:42px;height:42px;border-radius:50%;border:0;background:#ffffff18;color:#fff;font-size:18px;cursor:pointer}
#lvPill{position:fixed;z-index:87;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;border:0;border-radius:22px;padding:9px 16px;background:#ef4444;color:#fff;font:inherit;font-weight:800;font-size:14px;box-shadow:0 6px 20px #0008;cursor:pointer}
#lvPill i{width:8px;height:8px;border-radius:50%;background:#fff;animation:lvP 1s infinite}`;
  document.head.appendChild(st);
  let D=null, hid="", spinT=0, unsub=null;
  const SN=()=>{ let k=0; try{ k=parseInt(String(localStorage.getItem("basma_skew")||"0").replace(/"/g,""),10)||0; }catch(e){} return Date.now()+(Math.abs(k)<600000?k:0); };
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const isStaff=()=>!!(window.bsmMeVer&&window.bsmMeVer());
  const fresh=d=>d&&d.id&&(d.st==="lobby"||d.st==="spin")&&Date.now()-(d.t||0)<45*60000&&!(d.st==="spin"&&Date.now()>d.at+d.dur+90000);
  function watch(){ const F=FS(); if(!F||!F.db||!F.onSnapshot||unsub) return; try{ unsub=F.onSnapshot(F.doc(F.db,"evt","draw"),sn=>{ D=sn.exists()?sn.data():null; show(); },()=>{ unsub=null; }); }catch(e){ unsub=null; } }
  /* يرسم الدوران محلياً: أسماء عشوائية تبطّي لحد وكت الكشف، وبعدين الفائز — نفس اللحظة عند الكل */
  function spinInto(el, d, onWin){ clearTimeout(spinT); const N=d.names||[], w=N[d.w]||"؟", B=el.dataset.base||"nm";
    const tick=()=>{ const now=SN(), end=d.at+d.dur;
      if(now<d.at){ el.className=B; el.innerHTML="<small>القرعة تبدي بعد</small><b>⏳ "+Math.ceil((d.at-now)/1000)+"</b>"; spinT=setTimeout(tick,250); return; }
      if(now>=end){ el.className=B+" win"; el.innerHTML="<small>🎉 الفائز</small><b>"+esc(w)+"</b>"; onWin&&onWin(w); return; }
      const p=(now-d.at)/d.dur; el.className=B; el.innerHTML="<small>🎲 جاري السحب…</small><b>"+esc(N[Math.floor(Math.random()*N.length)]||"")+"</b>";
      try{ navigator.vibrate&&navigator.vibrate(6); }catch(e){} spinT=setTimeout(tick,Math.min(520,45+Math.pow(p,2.4)*520)); };
    tick(); }
  window.bsmLiveSpin=spinInto;
  /* v555: الجوائز يختارها الأستاذ لكل قرعة */
  const PZ=d=>{ const z=(d&&d.pz)||{code:1,shout:1,star:1}; return {code:!!z.code,shout:!!z.shout,star:!!z.star,txt:String(z.txt||"").slice(0,80)}; };
  const winTxt=z=>[z.code?'اشتراك <b style="color:#FFD86B">مراجعة نصف السنة</b> مجاناً':'',z.txt?'<b style="color:#FFD86B">'+esc(z.txt)+'</b>':'',z.shout?'يكتب عبارة تطلع لكل الطلاب':''].filter(Boolean).join(' + ');
  window.bsmPzText=winTxt;
  function show(){ try{
    const F=FS(); let o=$("lvD"), pill=$("lvPill");
    if(!fresh(D)||isStaff()){ if(o) o.remove(); if(pill) pill.remove(); clearTimeout(spinT); return; }
    try{ if(D.st==="spin"&&SN()>=D.at+D.dur&&F&&F.user&&(D.ids||[])[D.w]===F.user.id){ const w=JSON.parse(localStorage.getItem("bsm_shout_win")||"null"); if((!w||w.did!==D.id)&&PZ(D).shout) window.bsmShoutWin&&window.bsmShoutWin(D); } }catch(e){}
    const key=D.id+":"+D.st;
    if(hid===D.id&&D.st!=="spin"){ if(o) o.remove(); if(!pill){ pill=document.createElement("button"); pill.id="lvPill"; pill.innerHTML="<i></i> قرعة بصمة على الهواء"; pill.onclick=()=>{ hid=""; show(); }; document.body.appendChild(pill); } return; }
    if(D.st==="spin"&&hid===D.id+":spin"){ if(o) o.remove(); return; }
    if(pill) pill.remove();
    if(!o){ o=document.createElement("div"); o.id="lvD"; document.body.appendChild(o); }
    if(o.dataset.k===key) return; o.dataset.k=key;
    const N=D.names||[];
    if(D.st==="lobby"){
      o.innerHTML='<button class="x" aria-label="صغّر">✕</button><span class="lv"><i></i> بث مباشر</span><h2>🎲 قرعة بصمة</h2><p>'+(winTxt(PZ(D))?'🎁 الفائز: '+winTxt(PZ(D))+'<br>':'')+(PZ(D).star?'🌟 كل المشاركين: لقب <b style="color:#FFD86B">نجم الليلة</b> + شهادة تقديرية<br>':'')+'المشاركين: اللي يدرسون هسة ('+N.length+')</p>'
        +'<div class="nm"><b>⏳ القرعة تبدي بعد شوية…</b></div><div class="ppl">'+N.map(n=>'<span>'+esc(n)+'</span>').join("")+'</div>'
        +((F&&F.user&&(D.ids||[]).includes(F.user.id))?'<div class="me">✅ اسمك داخل بالقرعة! '+(PZ(D).star?'مضمونلك اللقب والشهادة، و':'')+'بالتوفيق 🤞</div>':'<p style="font-size:13px;color:#999">اسمك مو داخل لأنك ما چنت تدرس وقت التسجيل. ادرس بالمفاجآت الجاية 💪</p>');
      o.querySelector(".x").onclick=()=>{ hid=D.id; show(); };
    } else {
      o.innerHTML='<button class="x" aria-label="سد">✕</button><span class="lv"><i></i> بث مباشر</span><h2>🎲 جاري السحب…</h2><div class="nm"></div><p id="lvMsg">'+(winTxt(PZ(D))?'🎁 الجائزة: '+winTxt(PZ(D)):'')+'</p>';
      o.querySelector(".x").onclick=()=>{ hid=D.id+":spin"; show(); };
      spinInto(o.querySelector(".nm"), D, w=>{ const h=o.querySelector("h2"); if(h) h.textContent="🎉 الفائز"; try{ window.confettiFx&&window.confettiFx(); }catch(e){}
        const me=F&&F.user&&(D.ids||[])[D.w]===F.user.id, m=$("lvMsg"); if(m) m.innerHTML=me?'<span class="me" style="display:inline-block">🎉 مبروك! انت الفائز!'+(PZ(D).code?' الكود يوصلك برسالة من الأستاذ.':'')+(PZ(D).txt?' جائزتك: '+esc(PZ(D).txt)+'، الأستاذ يتواصل وياك.':'')+(PZ(D).shout?' وهسة تكدر تكتب عبارة تطلع لكل الطلاب 🏆':'')+'</span>':'مبروك للفائز! 👏 ادرس بالمفاجآت الجاية وممكن تكون انت الفائز';
        if(me){ try{ navigator.vibrate&&navigator.vibrate([100,60,200,60,300]); }catch(e){} try{ if(PZ(D).shout) window.bsmShoutWin&&window.bsmShoutWin(D); }catch(e){} } else if(F&&F.user&&(D.ids||[]).includes(F.user.id)&&PZ(D).star){ if(m) m.innerHTML='مبروك للفائز! 👏<br><span class="me" style="display:inline-block;margin-top:10px">🌟 وانت ربحت لقب نجم الليلة + شهادة تقديرية لأنك چنت تدرس!</span>'; try{ window.bsmStarDraw&&window.bsmStarDraw(D); }catch(e){} } });
    }
  }catch(e){} }
  setInterval(()=>{ watch(); if(D&&!fresh(D)) show(); },3000);

  /* ---------- أدوات الأدمن (داخل صفحة السحب العشوائي) ---------- */
  window.bsmLiveStart=async(list,pz)=>{ const F=FS(); const P=list.slice(0,150); const d={id:"d"+Date.now().toString(36),st:"lobby",t:Date.now(),names:P.map(r=>String(r.name||"طالب").slice(0,30)),ids:P.map(r=>r.id),by:F.user.id,pz:pz||{code:1,shout:1,star:1,txt:""}};
    await F.setDoc(F.doc(F.db,"evt","draw"),d); return d; };
  window.bsmLiveSpinGo=async(d,exclude)=>{ const F=FS(); const idx=d.ids.map((_,i)=>i).filter(i=>!(exclude||[]).includes(d.ids[i])); if(!idx.length) throw new Error("ما بقى أحد");
    const w=idx[Math.floor((crypto.getRandomValues(new Uint32Array(1))[0]/4294967296)*idx.length)];
    const nd=Object.assign({},d,{st:"spin",w,at:SN()+3500,dur:9000,t:Date.now()}); await F.setDoc(F.doc(F.db,"evt","draw"),nd); return nd; };
  window.bsmLiveEnd=async(d)=>{ const F=FS(); await F.setDoc(F.doc(F.db,"evt","draw"),Object.assign({},d,{st:"end",t:Date.now()})); };
})();

/* v553: 💬 عبارة فائز القرعة — الفائز يكتب عبارة تطلع لكل الطلاب فوك بالرئيسية (24 ساعة) */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const DAY=86400000, MAXL=80;
  const st=document.createElement("style"); st.textContent=`
#shBan{display:block;margin:0 0 14px;padding:14px 16px;border-radius:20px;background:linear-gradient(135deg,#2a2000,#121212 75%);box-shadow:inset 0 0 0 1.5px #F5C54277;text-align:center}
#shBan .q{font-size:17px;font-weight:800;color:#fff;line-height:1.6;word-break:break-word}#shBan .q:before{content:"«";color:#F5C542;margin-inline-end:4px}#shBan .q:after{content:"»";color:#F5C542;margin-inline-start:4px}
#shBan small{display:block;margin-top:6px;color:#FFD86B;font-size:12.5px;font-weight:700}
#shW{position:fixed;inset:0;z-index:96;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;padding:18px}
#shW .b{width:min(94vw,430px);background:#141414;border-radius:24px;padding:20px;box-shadow:inset 0 0 0 1.5px #F5C54255;color:#fff;text-align:center}
#shW h3{margin:0 0 6px;color:#FFD86B;font-size:20px}#shW p{margin:0 0 12px;color:#bbb;font-size:13.5px;line-height:1.7}
#shW textarea{width:100%;box-sizing:border-box;min-height:90px;border-radius:14px;border:1.5px solid #333;background:#0b0b0b;color:#fff;font:inherit;font-size:16px;padding:12px;resize:none}
#shW .c{color:#888;font-size:12px;text-align:left;margin-top:4px}#shW .e{color:#f87171;font-size:13px;min-height:18px;margin-top:6px}
#shW .r{display:flex;gap:10px;margin-top:10px}#shW button{flex:1;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}#shW .s{background:#F5C542;color:#111}#shW .x{background:#222;color:#fff}
.shMe{display:block;width:100%;margin:0 0 14px;padding:14px;border:0;border-radius:18px;background:linear-gradient(135deg,#FFE29A,#F0A020);color:#1a1205;font:inherit;font-weight:800;font-size:15.5px;cursor:pointer}`;
  document.head.appendChild(st);
  let SH=null, last=0;
  async function load(force){ const F=FS(); if(!F||!F.db) return; if(!force&&Date.now()-last<60000) return; last=Date.now();
    try{ const s=await F.getDoc(F.doc(F.db,"evt","shout")); SH=s.exists()?s.data():null; }catch(e){} draw(); }
  const mineWin=()=>{ try{ return JSON.parse(localStorage.getItem("bsm_shout_win")||"null"); }catch(e){ return null; } };
  function draw(){ try{ const home=$("vHome"); if(!home) return; const F=FS();
    let b=$("shBan"); const on=SH&&SH.x&&Date.now()<(+SH.until||0);
    if(on){ if(!b){ b=document.createElement("div"); b.id="shBan"; home.prepend(b); } const adm=!!(window.bsmMeVer&&window.bsmMeVer()); const h=(adm?'<button id="shDelB" aria-label="احذف العبارة" style="float:left;margin:-6px -6px 0 0;width:32px;height:32px;border-radius:50%;border:0;background:#ffffff18;color:#fff;font-size:14px;cursor:pointer">✕</button>':'')+'<div class="q">'+esc(SH.x)+'</div><small>🏆 '+esc(SH.n||"فائز القرعة")+' · فائز قرعة بصمة</small>'; if(b.dataset.h!==h){ b.innerHTML=h; b.dataset.h=h; const d=b.querySelector("#shDelB"); if(d) d.onclick=async()=>{ if(!confirm("تشيل عبارة الفائز من واجهة التطبيق لكل الطلاب؟")) return; d.disabled=true; try{ await window.bsmShoutDel(); try{ window.toast&&window.toast("✅ انشالت العبارة"); }catch(e){} }catch(e){ d.disabled=false; alert("ما انشالت، حاول مرة ثانية"); } }; } }
    else if(b) b.remove();
    /* زر الفائز إذا بعده ما كتب عبارته */
    let m=$("shMe"); const w=mineWin(), can=w&&F&&F.user&&w.uid===F.user.id&&Date.now()-w.t<DAY&&!(SH&&SH.did===w.did&&SH.x);
    if(can){ if(!m){ m=document.createElement("button"); m.id="shMe"; m.className="shMe"; m.textContent="🏆 فزت بالقرعة! اكتب عبارتك تطلع لكل الطلاب"; m.onclick=()=>write(w.did); home.prepend(m); } }
    else if(m) m.remove();
  }catch(e){} }
  function write(did){ const F=FS(); if(!F||!F.user) return; let o=$("shW"); if(o) o.remove();
    o=document.createElement("div"); o.id="shW"; o.innerHTML='<div class="b"><h3>🏆 اكتب عبارتك</h3><p>عبارتك تطلع فوك بالرئيسية لكل طلاب بصمة لمدة 24 ساعة، ويه اسمك. ممنوع الروابط واليوزرات والترويج.</p><textarea id="shT" maxlength="'+MAXL+'" placeholder="مثلاً: ادرسوا يا جماعة، التعب ما يضيع 💪"></textarea><div class="c" id="shC">0/'+MAXL+'</div><div class="e" id="shE"></div><div class="r"><button class="s" id="shS">انشر العبارة</button><button class="x" id="shX">بعدين</button></div></div>';
    document.body.appendChild(o); try{ window.subOpen&&window.subOpen(o,()=>o.remove()); }catch(e){}
    const T=$("shT"); T.oninput=()=>{ $("shC").textContent=T.value.length+"/"+MAXL; $("shE").textContent=""; }; setTimeout(()=>{ try{ T.focus(); }catch(e){} },200);
    $("shX").onclick=()=>o.remove();
    $("shS").onclick=async()=>{ const x=T.value.replace(/\s+/g," ").trim().slice(0,MAXL), E=$("shE");
      if(x.length<2){ E.textContent="اكتب عبارتك أول"; return; }
      if((window.bsmPromo&&window.bsmPromo(x))||(window.bsmBad&&/@|https?:|t\.me|www\./i.test(x))){ E.textContent="🚫 ممنوع الروابط واليوزرات والترويج"; return; }
      const btn=$("shS"); btn.disabled=true; btn.textContent="…"; const t=Date.now();
      try{ await F.setDoc(F.doc(F.db,"evt","shout"),{uid:F.user.id,n:String(F.user.name||"طالب").slice(0,30),x,t,until:t+DAY,did}); SH={uid:F.user.id,n:F.user.name,x,t,until:t+DAY,did}; o.remove(); draw(); try{ window.toast&&window.toast("✅ عبارتك صارت فوك لكل الطلاب"); }catch(e){} }
      catch(e){ btn.disabled=false; btn.textContent="انشر العبارة"; E.textContent="ما انحفظت، حاول مرة ثانية"; } };
  }
  /* يتسجل الفوز من شاشة القرعة المباشرة */
  window.bsmShoutWin=(d)=>{ try{ const F=FS(); if(!F||!F.user||!d) return; localStorage.setItem("bsm_shout_win",JSON.stringify({uid:F.user.id,did:d.id,t:Date.now()})); setTimeout(()=>write(d.id),7000); draw(); }catch(e){} };
  /* للأدمن: احذف العبارة */
  window.bsmShoutGet=async()=>{ await load(true); return SH; };
  window.bsmShoutDel=async()=>{ const F=FS(); await F.setDoc(F.doc(F.db,"evt","shout"),{x:"",until:0,t:Date.now()}); SH=null; draw(); };
  setInterval(()=>{ load(false); draw(); },5000); setTimeout(()=>load(true),3000);
})();


/* v560: 📣 قرعة المشاركة — الطالب يشارك التطبيق (كروب، صديق…) ويرفع صورة دليل، الأدمن يقبل، والمقبولين يدخلون القرعة */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const LINK="https://play.google.com/store/apps/details?id=dev.workers.hgjmjdhb.lucky_firefly_19aa.twa";
  const MSG="📚 تطبيق بصمة للسادس الإعدادي: مؤقت دراسة، امتحانات، دوري ومتصدرين، ودورات مراجعة. نزّله مجاناً 👇\n"+LINK;
  const WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
  const when=t=>{ const d=new Date(t), h=d.getHours(), m=String(d.getMinutes()).padStart(2,"0"), h12=(h%12)||12, ap=h<12?"ص":"م";
    const t0=new Date(); t0.setHours(0,0,0,0); const dd=Math.round((new Date(d).setHours(0,0,0,0)-t0)/86400000);
    const day=dd===0?"اليوم":dd===1?"باچر":WD[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1); return day+" "+h12+":"+m+" "+ap; };
  const left=t=>{ let s=Math.max(0,Math.floor((t-Date.now())/1000)); const d=Math.floor(s/86400); s%=86400; const h=Math.floor(s/3600), m=Math.floor(s%3600/60);
    return d?d+" يوم و"+h+" ساعة":h?h+" ساعة و"+m+" دقيقة":m+" دقيقة"; };
  const st=document.createElement("style"); st.textContent=`
#shrC{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:12px 0 0;padding:12px 14px;border:1.5px solid #F5C54255;border-radius:18px;background:#1a1505;color:#fff;font:inherit;text-align:right;cursor:pointer}
#shrC .i{font-size:22px}#shrC .m{flex:1;min-width:0}#shrC .m b{display:block;font-size:14.5px;font-weight:800;color:#FFD86B}#shrC .m small{display:block;font-size:12px;color:#bbb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#shrC .g{font-size:12px;font-weight:800;border-radius:10px;padding:5px 9px;background:#F5C542;color:#111;white-space:nowrap}#shrC .g.ok{background:#14532d;color:#86efac}#shrC .g.p{background:#ffffff14;color:#FFD86B}#shrC .g.no{background:#451a1a;color:#fca5a5}
#shrW{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.8);display:flex;align-items:flex-end;justify-content:center}
#shrW .b{width:100%;max-width:480px;background:#121212;border-radius:24px 24px 0 0;padding:20px 18px calc(env(safe-area-inset-bottom,0px) + 20px);color:#fff}
#shrW h3{margin:0;font-size:18px;font-weight:800;color:#FFD86B}#shrW .pz{margin:6px 0 0;font-size:14px;color:#eee;line-height:1.7}
#shrW .tm{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}#shrW .tm div{background:#ffffff0d;border-radius:14px;padding:9px 10px}#shrW .tm small{display:block;color:#aaa;font-size:11.5px}#shrW .tm b{font-size:13.5px}
#shrW ol{margin:0 0 12px;padding:0 20px 0 0;color:#ccc;font-size:13.5px;line-height:1.9}
#shrW button.st{display:block;width:100%;margin:0 0 8px;background:linear-gradient(135deg,#7c3aed,#d946ef);color:#fff;box-shadow:inset 0 0 0 1px #ffffff22}#shrW button.st:disabled{opacity:.6}#shrW .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px}#shrW button{border:0;border-radius:15px;padding:13px 8px;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer}
#shrW .s{background:#ffffff14;color:#fff}#shrW .u{background:#F5C542;color:#111}#shrW button:disabled{opacity:.45}#shrW .x{width:100%;margin-top:8px;background:transparent;color:#999}
#shrW .sx{margin-top:10px;padding:11px 12px;border-radius:14px;font-size:13.5px;font-weight:700;text-align:center;line-height:1.6}
#shrW .sx.p{background:#ffffff10;color:#ffd86b}#shrW .sx.ok{background:#0f2a1a;color:#86efac}#shrW .sx.no{background:#2a0f0f;color:#fca5a5}
#admPg .shI{width:100%;border-radius:14px;margin-top:8px;max-height:340px;object-fit:contain;background:#000;cursor:zoom-in}
#admPg .shF label{display:block;margin:10px 0 4px;font-size:13px;color:#bbb}#admPg .shF input{width:100%;box-sizing:border-box;border-radius:12px;border:1.5px solid #333;background:#0b0b0b;color:#fff;font:inherit;font-size:15px;padding:12px;color-scheme:dark}
#admPg .shTb{display:flex;gap:8px;margin:12px 0}#admPg .shTb button{flex:1;border:0;border-radius:14px;padding:11px;font:inherit;font-weight:800;font-size:14px;background:#ffffff10;color:#bbb;cursor:pointer}#admPg .shTb button.on{background:#F5C542;color:#111}
#shrZ{position:fixed;inset:0;z-index:99;background:#000;display:flex;align-items:center;justify-content:center}#shrZ img{max-width:100%;max-height:100%}`;
  document.head.appendChild(st);

  let EV=null, ME=null, lastE=0;
  async function loadEv(force){ const F=FS(); if(!F||!F.db) return; if(!force&&Date.now()-lastE<60000) return; lastE=Date.now();
    try{ const s=await F.getDoc(F.doc(F.db,"evt","share")); EV=s.exists()?s.data():null; }catch(e){}
    ME=null; if(EV&&EV.on&&F.user){ try{ const m=await F.getDoc(F.doc(F.db,"shr",F.user.id)); const d=m.exists()?m.data():null; ME=d&&d.ev===EV.id?d:null; }catch(e){} }
    draw(); }
  const live=()=>EV&&EV.on&&EV.id&&Date.now()<(+EV.at||0)+3*3600000;
  function draw(){ try{ const home=$("vHome"); if(!home) return; let c=$("shrC");
    if(!live()){ if(c) c.remove(); const w=$("shrW"); if(w) w.remove(); return; }
    if(!c){ c=document.createElement("button"); c.type="button"; c.id="shrC"; const lt=$("hmLiveTop"); if(lt&&lt.parentNode) lt.after(c); else home.prepend(c); c.onclick=sheet; }
    const open=Date.now()<EV.dl, done=Date.now()>=EV.at;
    const g=ME&&ME.st==="ok"?'<span class="g ok">✓ داخل</span>':ME&&ME.st==="p"?'<span class="g p">⏳ مراجعة</span>':ME&&ME.st==="no"&&open?'<span class="g no">ارفع ثاني</span>':open?'<span class="g">ادخل</span>':'';
    const sub=done?'🔴 القرعة هسة':open?'🎁 '+esc(EV.pz||"")+' · باقي '+left(EV.dl):'انتهى وقت الدليل · القرعة '+when(EV.at);
    c.innerHTML='<span class="i">📣</span><span class="m"><b>شارك بصمة وادخل القرعة</b><small>'+sub+'</small></span>'+g;
    if($("shrW")) sheetBody();
  }catch(e){} }
  function sheet(){ let w=$("shrW"); if(w) w.remove(); w=document.createElement("div"); w.id="shrW"; w.innerHTML='<div class="b" id="shrWB"></div>'; w.onclick=e=>{ if(e.target===w) w.remove(); }; document.body.appendChild(w); try{ window.subOpen&&window.subOpen(w,()=>w.remove()); }catch(e){} sheetBody(); }
  function sheetBody(){ const B=$("shrWB"); if(!B||!live()) return; const open=Date.now()<EV.dl, done=Date.now()>=EV.at;
    let sx="";
    if(ME&&ME.st==="ok") sx='<div class="sx ok">✅ انقبل دليلك، انت داخل القرعة. بالتوفيق 🍀</div>';
    else if(ME&&ME.st==="p") sx='<div class="sx p">⏳ دليلك وصل وقيد المراجعة</div>';
    else if(ME&&ME.st==="no") sx='<div class="sx no">❌ ما انقبل الدليل'+(open?'، ارفع صورة ثانية واضحة':'')+'</div>';
    B.innerHTML='<h3>📣 شارك بصمة وادخل القرعة</h3>'+(EV.pz?'<div class="pz">🎁 الجائزة: <b>'+esc(EV.pz)+'</b></div>':'')
      +'<div class="tm"><div><small>آخر موعد للدليل</small><b>'+(open?when(EV.dl)+'<br><span style="color:#FFD86B;font-weight:700;font-size:12px">باقي '+left(EV.dl)+'</span>':'انتهى')+'</b></div><div><small>وقت القرعة</small><b>'+(done?'هسة 🔴':when(EV.at))+'</b></div></div>'
      +(ME&&ME.st==="ok"?'':'<ol><li>شارك التطبيق بكروب أو ويه صديق، أو انشر صورة ستوري جاهزة</li><li>خذ سكرين شوت للمشاركة أو الستوري</li><li>ارفع الصورة هنا ونراجعها</li></ol>')
      +'<button class="st" id="shrSt">📸 انشر ستوري عن بصمة</button>'+'<div class="bt"><button class="s" id="shrS">🔗 شارك التطبيق</button><button class="u" id="shrU"'+(open&&!(ME&&ME.st==="ok")?'':' disabled')+'>'+(ME&&ME.st==="p"?'🔄 بدّل الدليل':'📷 ارفع الدليل')+'</button></div>'+sx+'<button class="x" id="shrX">إغلاق</button>';
    $("shrS").onclick=share; $("shrSt").onclick=async()=>{ const b=$("shrSt"); if(b){ b.disabled=true; b.textContent="جاري تجهيز الصورة…"; } try{ if(window.bsmStoryShare) await window.bsmStoryShare(); }catch(e){} draw(); }; $("shrU").onclick=pick; $("shrX").onclick=()=>{ const w=$("shrW"); if(w) w.remove(); }; }
  async function share(){ try{ if(navigator.share){ await navigator.share({title:"بصمة",text:MSG}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
    try{ await navigator.clipboard.writeText(MSG); window.toast&&window.toast("✅ انسخ الرابط، الصقه بالكروب أو للصديق"); }catch(e){ prompt("انسخ هذا وشاركه:",MSG); } }
  function compress(file){ return new Promise((res,rej)=>{ const im=new Image(), u=URL.createObjectURL(file); im.onload=()=>{ try{ const M=1100, k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)); const c=document.createElement("canvas"); c.width=Math.round(im.naturalWidth*k); c.height=Math.round(im.naturalHeight*k);
      c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); let q=.72, o=c.toDataURL("image/jpeg",q); while(o.length>380000&&q>.3){ q-=.1; o=c.toDataURL("image/jpeg",q); }
      if(o.length>380000){ const c2=document.createElement("canvas"); c2.width=Math.round(c.width*.7); c2.height=Math.round(c.height*.7); c2.getContext("2d").drawImage(c,0,0,c2.width,c2.height); o=c2.toDataURL("image/jpeg",.5); } res(o); }catch(e){ rej(e); } }; im.onerror=()=>rej(new Error("img")); im.src=u; }); }
  function pick(){ const F=FS(); if(!F||!F.user){ window.toast&&window.toast("سجّل دخول أولاً"); return; } if(!live()||Date.now()>=EV.dl) return;
    try{ if(window.BasmaNative&&BasmaNative.isNative&&!BasmaNative.hasPicker){ alert("حدّث تطبيق بصمة من Google Play حتى تكدر ترفع صورة"); return; } }catch(e){}
    const inp=document.createElement("input"); inp.type="file"; inp.accept="image/*"; inp.style.cssText="position:fixed;left:-999px;top:0;width:1px;height:1px;opacity:0"; document.body.appendChild(inp); setTimeout(()=>{ try{ inp.remove(); }catch(e){} },120000);
    inp.onchange=async()=>{ const f=inp.files&&inp.files[0]; if(!f) return; const b=$("shrU"); if(b){ b.disabled=true; b.textContent="جاري الرفع…"; }
      try{ const img=await compress(f); const d={img,t:Date.now(),n:String(F.user.name||"طالب").slice(0,30),st:"p",ev:EV.id};
        await F.setDoc(F.doc(F.db,"shr",F.user.id),d); ME=d; draw(); window.toast&&window.toast("✅ وصل دليلك، راح نراجعه"); }
      catch(e){ draw(); alert("تعذّر رفع الصورة ("+(e&&(e.code||e.message)||"?")+")"); } };
    inp.click(); }
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) loadEv(false); });
  setInterval(()=>{ loadEv(false); draw(); },30000); setTimeout(()=>loadEv(true),2600);

  /* ===== الأدمن ===== */
  const loc=t=>{ const d=new Date(t-new Date(t).getTimezoneOffset()*60000); return d.toISOString().slice(0,16); };
  async function list(id){ const F=FS(); const sn=await F.getDocs(F.query(F.collection(F.db,"shr"),F.where("ev","==",id),F.limit(500))); const L=[]; sn.forEach(d=>L.push(Object.assign({id:d.id},d.data()))); L.sort((a,b)=>(a.t||0)-(b.t||0)); return L; }
  window.bsmShrAdmin=async(page,back)=>{ const F=FS(); let tab="p";
    const head=(t,s)=>'<div class="ah"><button class="ab" id="shrB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>'+t+'</h2><small>'+s+'</small></div></div>';
    async function render(){ page.innerHTML=head("📣 قرعة المشاركة","جاري التحميل…"); page.querySelector("#shrB").onclick=back;
      let E=null; try{ const s=await F.getDoc(F.doc(F.db,"evt","share")); E=s.exists()?s.data():null; }catch(e){}
      if(!E||!E.on) return form(E);
      let L=[]; try{ L=await list(E.id); }catch(e){ page.insertAdjacentHTML("beforeend",'<div class="em">تعذّر جلب الأدلة — تأكد من نشر قواعد Firebase الجديدة</div>'); }
      const ADD=(Array.isArray(E.add)?E.add:[]).filter(x=>x&&x.id&&!L.some(r=>r.id===x.id&&r.st==="ok"));
      const P=L.filter(r=>r.st==="p"), OK=L.filter(r=>r.st==="ok").concat(ADD.map(x=>({id:x.id,n:x.n,st:"ok",man:1})));
      page.innerHTML=head("📣 قرعة المشاركة","شغّالة هسة")
        +'<div class="rp"><b>🎁 '+esc(E.pz||"بدون جائزة مكتوبة")+'</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><p style="margin:0"><small>آخر موعد للدليل</small><br>'+when(E.dl)+'</p><p style="margin:0"><small>وقت القرعة</small><br>'+when(E.at)+'</p></div></div>'
        +'<button class="dwGo" id="shrGo"'+(OK.length?'':' disabled')+'>🎲 ابدأ القرعة من المقبولين ('+OK.length+')</button>'
        +'<div class="shTb"><button data-t="p" class="'+(tab==="p"?"on":"")+'">بانتظار ('+P.length+')</button><button data-t="ok" class="'+(tab==="ok"?"on":"")+'">مقبولين ('+OK.length+')</button></div><div id="shrL"></div>'
        +'<div class="rp" style="margin-top:12px"><b>➕ ضيف مشترك من عندك</b><br><small>بدون دليل، يدخل القرعة مباشرة</small><input id="shQ" placeholder="اكتب اسم الطالب…" style="width:100%;box-sizing:border-box;margin-top:10px;border-radius:12px;border:1.5px solid #333;background:#0b0b0b;color:#fff;font:inherit;font-size:15px;padding:12px"><div id="shQR" style="margin-top:8px"></div></div>'
        +'<div class="dwA" style="grid-template-columns:1fr 1fr"><button id="shrR">🔄 حدّث</button><button id="shrEnd">⏹ أنهِ الحدث</button></div>';
      page.querySelector("#shrB").onclick=back;
      page.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{ tab=b.dataset.t; render(); });
      $("shrR").onclick=render;
      $("shrEnd").onclick=async()=>{ if(!confirm("تنهي قرعة المشاركة؟ تختفي من عند الطلاب")) return; try{ await F.updateDoc(F.doc(F.db,"evt","share"),{on:false}); }catch(e){ alert("تعذّر"); return; } render(); };
      $("shrGo").onclick=()=>window.bsmDrawAdmin(page,render,async()=>{ const A=(await list(E.id)).filter(r=>r.st==="ok").map(r=>({id:r.id,name:r.n||"طالب"})); let M=[]; try{ const s2=await F.getDoc(F.doc(F.db,"evt","share")); M=(s2.exists()&&s2.data().add)||[]; }catch(e){} M.forEach(x=>{ if(x&&x.id&&!A.some(r=>r.id===x.id)) A.push({id:x.id,name:x.n||"طالب"}); }); return A; });
      let BRD=null; const addMan=async(id,n,b)=>{ b.disabled=true; const cur=Array.isArray(E.add)?E.add.slice():[]; if(!cur.some(x=>x.id===id)) cur.push({id,n:String(n||"طالب").slice(0,30)}); try{ await F.updateDoc(F.doc(F.db,"evt","share"),{add:cur}); E.add=cur; render(); }catch(e){ b.disabled=false; alert("تعذّر ("+(e&&(e.code||e.message)||"?")+")"); } };
      const rmMan=async(id,b)=>{ b.disabled=true; const cur=(Array.isArray(E.add)?E.add:[]).filter(x=>x.id!==id); try{ await F.updateDoc(F.doc(F.db,"evt","share"),{add:cur}); E.add=cur; render(); }catch(e){ b.disabled=false; alert("تعذّر"); } };
      const Q=$("shQ"); let qt=0; Q.oninput=()=>{ clearTimeout(qt); qt=setTimeout(async()=>{ const v=Q.value.trim().toLowerCase(), R=$("shQR"); if(v.length<2){ R.innerHTML=""; return; }
        if(!BRD){ R.innerHTML='<small>جاري البحث…</small>'; try{ const sn=await F.getDocs(F.query(F.collection(F.db,"board"),F.limit(2000))); BRD=[]; sn.forEach(d=>{ const x=d.data()||{}; BRD.push({id:d.id,n:String(x.name||"طالب")}); }); }catch(e){ R.innerHTML='<small>تعذّر البحث</small>'; return; } }
        const H=BRD.filter(x=>x.n.toLowerCase().includes(v)).slice(0,15);
        R.innerHTML=H.length?H.map(x=>{ const inn=OK.some(r=>r.id===x.id); return '<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #ffffff10"><span style="flex:1">'+esc(x.n)+'</span>'+(inn?'<small style="color:#86efac">✓ داخل</small>':'<button data-ad="'+esc(x.id)+'" data-an="'+esc(x.n)+'" style="border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:800;background:#F5C542;color:#111;cursor:pointer">➕ ضيف</button>')+'</div>'; }).join(""):'<small>ما لكيت طالب بهذا الاسم</small>';
        R.querySelectorAll("[data-ad]").forEach(b=>b.onclick=()=>addMan(b.dataset.ad,b.dataset.an,b)); },350); };
      const R=tab==="p"?P:OK, el=$("shrL");
      el.innerHTML=R.length?R.map(r=>'<div class="rp" data-id="'+esc(r.id)+'"><div class="t"><b>'+esc(r.n||"طالب")+'</b><small>'+(r.man?'':when(r.t||0))+'</small></div>'+(r.man?'<small style="display:block;margin-top:6px;color:#FFD86B">➕ مضاف من الإدارة</small>':'<img class="shI" src="'+esc(r.img)+'" alt="دليل المشاركة">')+''
        +'<div class="a" style="margin-top:10px">'+(r.st==="p"?'<button class="ok" data-ok="'+esc(r.id)+'">✓ اقبل</button><button data-no="'+esc(r.id)+'">✕ ارفض</button>':r.man?'<button data-rm="'+esc(r.id)+'">✕ شيله من القرعة</button>':'<button data-no="'+esc(r.id)+'">✕ شيله من القرعة</button>')+'</div></div>').join("")
        :'<div class="em" style="padding:20px">'+(tab==="p"?"ما أكو أدلة جديدة":"ما قبلت أحد بعد")+'</div>';
      el.querySelectorAll(".shI").forEach(i=>i.onclick=()=>{ const z=document.createElement("div"); z.id="shrZ"; z.innerHTML='<img src="'+i.src+'">'; z.onclick=()=>z.remove(); document.body.appendChild(z); });
      const setSt=async(id,v,b)=>{ b.disabled=true; try{ await F.updateDoc(F.doc(F.db,"shr",id),{st:v}); const c=el.querySelector('[data-id="'+CSS.escape(id)+'"]'); if(c) c.remove(); const r=L.find(x=>x.id===id); if(r) r.st=v; render(); }catch(e){ b.disabled=false; alert("تعذّر ("+(e&&(e.code||e.message)||"?")+")"); } };
      el.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>setSt(b.dataset.ok,"ok",b));
      el.querySelectorAll("[data-no]").forEach(b=>b.onclick=()=>setSt(b.dataset.no,"no",b));
      el.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>rmMan(b.dataset.rm,b));
    }
    function form(E){ const now=Date.now(), dl=now+2*86400000, at=dl+3600000;
      page.innerHTML=head("📣 قرعة المشاركة","الطلاب يشاركون التطبيق ويرفعون دليل")
        +'<div class="rp shF"><b>رتّب القرعة</b><label>🎁 الجائزة</label><input id="shPz" maxlength="80" placeholder="مثلاً: كود مراجعة نصف السنة مجاناً">'
        +'<label>⏳ آخر موعد لرفع الدليل</label><input id="shDl" type="datetime-local" value="'+loc(dl)+'"><label>🎲 وقت القرعة</label><input id="shAt" type="datetime-local" value="'+loc(at)+'">'
        +'<small style="display:block;margin-top:10px;line-height:1.7">تطلع بطاقة بالرئيسية لكل الطلاب: يشاركون التطبيق، يرفعون سكرين شوت، وانت تقبل أو ترفض. المقبولين بس يدخلون القرعة.</small></div>'
        +'<button class="dwGo" id="shGo">🚀 ابدأ قرعة المشاركة</button>'+(E&&E.id?'<small style="display:block;text-align:center;margin-top:10px;color:#888">آخر قرعة انتهت</small>':'');
      page.querySelector("#shrB").onclick=back;
      $("shGo").onclick=async()=>{ const pz=$("shPz").value.trim().slice(0,80), d=new Date($("shDl").value).getTime(), a=new Date($("shAt").value).getTime();
        if(!pz){ alert("اكتب الجائزة"); return; } if(window.bsmPromo&&window.bsmPromo(pz)){ alert("الجائزة بيها روابط أو يوزرات"); return; }
        if(!(d>Date.now()+60000)){ alert("آخر موعد للدليل لازم يكون بعد هسة"); return; } if(!(a>=d)){ alert("وقت القرعة لازم يكون بعد آخر موعد للدليل"); return; }
        const b=$("shGo"); b.disabled=true; b.textContent="…"; const ev={id:"s"+Date.now().toString(36),on:true,pz,dl:d,at:a,t:Date.now(),by:F.user.id};
        try{ await F.setDoc(F.doc(F.db,"evt","share"),ev); }catch(e){ b.disabled=false; b.textContent="🚀 ابدأ قرعة المشاركة"; alert("تعذّر ("+(e&&(e.code||e.message)||"?")+") — تأكد من نشر قواعد Firebase"); return; }
        try{ await window.bsmAnnPost("📣 قرعة جديدة على "+pz+" 🎁 التفاصيل بالرئيسية"); }catch(e){}
        EV=ev; ME=null; draw(); render(); }; }
    render(); };
})();


/* v563: 🧑‍🏫 استشر أستاذ بصمة — الطالب يكتب مشكلته ويجيه جواب (Workers AI المجاني) */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const URL_=()=>{ let u="https://super-base-7591.hgjmjdhb.workers.dev/send"; try{ u=localStorage.getItem("basma_notify_url")||u; }catch(e){} return u.replace(/\/send$/,"/ask"); };
  const HK="bsm_ask_h", fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/^\s*[-*•]\s+/gm,"• ").replace(/^#+\s*/gm,"").replace(/\n/g,"<br>");
  const st=document.createElement("style"); st.textContent=`
#askPg{position:fixed;inset:0;z-index:80;background:#000;color:#fff;display:flex;flex-direction:column}
#askPg .h{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;border-bottom:1px solid #ffffff12}
#askPg .h button{width:42px;height:42px;border-radius:50%;border:0;background:#ffffff12;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}#askPg .h svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2}
#askPg .h .av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#FFE29A,#F0A020);display:flex;align-items:center;justify-content:center;font-size:22px}
#askPg .h b{display:block;font-size:16.5px}#askPg .h small{display:block;font-size:12px;color:#9a9a9a}
#askPg .l{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:16px 14px;display:flex;flex-direction:column;gap:10px}
#askPg .m{max-width:86%;padding:11px 14px;border-radius:18px;font-size:15px;line-height:1.8;word-break:break-word}
#askPg .m.u{align-self:flex-start;background:#F5C542;color:#111;border-bottom-right-radius:6px}
#askPg .m.a{align-self:flex-end;background:#161616;border:1px solid #ffffff10;border-bottom-left-radius:6px}
#askPg .m.w{color:#aaa}#askPg .m.w i{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#F5C542;animation:askD 1s infinite}#askPg .m.w i:nth-child(2){animation-delay:.15s}#askPg .m.w i:nth-child(3){animation-delay:.3s}@keyframes askD{50%{opacity:.2}}
#askPg .e{margin:auto 0;text-align:center;padding:10px 6px}#askPg .e .av{width:74px;height:74px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(135deg,#FFE29A,#F0A020);display:flex;align-items:center;justify-content:center;font-size:38px}
#askPg .e h3{margin:0 0 6px;font-size:20px;color:#FFD86B}#askPg .e p{margin:0 0 16px;color:#aaa;font-size:14px;line-height:1.7}
#askPg .e .c{display:flex;flex-direction:column;gap:8px}#askPg .e .c button{border:1px solid #ffffff18;background:#111;color:#eee;border-radius:14px;padding:12px;font:inherit;font-size:14px;cursor:pointer;text-align:right}
#askPg .f{display:flex;gap:8px;align-items:flex-end;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid #ffffff12;background:#0a0a0a}
#askPg textarea{flex:1;min-height:46px;max-height:130px;border-radius:16px;border:1.5px solid #2a2a2a;background:#141414;color:#fff;font:inherit;font-size:15.5px;padding:11px 14px;resize:none;line-height:1.5}
#askPg .f button{transform:scaleX(-1);width:48px;height:48px;border-radius:50%;border:0;background:#F5C542;color:#111;font-size:20px;cursor:pointer;flex:none}#askPg .f button:disabled{opacity:.4}
#askPg .tp{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}#askPg .tp button,#askPg .mo button{border:1px solid #F5C54244;background:#141005;color:#FFD86B;border-radius:13px;padding:9px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}#askPg .mo{align-self:flex-end;display:flex;flex-wrap:wrap;gap:6px;max-width:90%}#askPg .mo.op:before{content:'';width:0}#askPg .mo.op button{background:#F5C542;color:#111;border-color:#F5C542}#askPg .mo:before{content:'مواضيع قريبة:';width:100%;font-size:11.5px;color:#888}
#askPg .avs{position:relative;display:inline-block;flex:none;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px #F5C54266}#askPg .avs svg{width:100%;height:100%;display:block}#askPg .ar{display:flex;gap:8px;align-items:flex-end;align-self:flex-end;max-width:92%}#askPg .ar .m{max-width:none}
#askPg .nw{animation:askIn .2s ease-out}@keyframes askIn{from{opacity:0;transform:translateY(8px)}}
#askPg .n{text-align:center;font-size:11.5px;color:#777;padding:0 12px 6px}
.askT .hm-ti{background:linear-gradient(135deg,#FFE29A,#F0A020)!important}.askT .hm-ti svg{stroke:#1a1205!important}`;
  document.head.appendChild(st);
  /* v566: أجوبة جاهزة (بدون أي سيرفر) — كل موضوع: كلمات تدل عليه + جواب */
  const KB=[
  {id:"hi",k:["هلا","هلو","مرحبا","السلام","سلام","هاي"],a:"هلا بيك حبيبي 🌷 آني أستاذ بصمة.\nاكتبلي شنو مضايقك بالدراسة: تشتت، كسل، خوف من الوزاري، تنظيم وقت، أو شلون تدرس مادة معينة، وأساعدك خطوة بخطوة 💪"},
  {id:"thx",k:["شكرا","زين","تمام","اوكي","خوش","حلو","فهمت","مشكور","تسلم","يعطيك","عاشت","ممنون","الله يخليك","حبيبي استاذ"],a:"العفو حبيبي، هذا واجبي 🤍\nكمّل وأنا وياك، وإذا احتاجيت أي شي ارجعلي. بالتوفيق إن شاء الله ✨"},
  {id:"who",k:["منو انت","من انت","شنو انت","انت ذكاء","انت روبوت","انت بوت","انت حقيقي"],a:"آني أستاذ بصمة 🧑‍🏫، أجاوبك بنصائح جاهزة رتبها فريق بصمة لأكثر مشاكل طلاب السادس.\nإذا مشكلتك خاصة أو تحتاج مساعدة حقيقية، احجي ويه أستاذك أو أحد من أهلك تثق بيه."},
  {id:"focus",k:["تركيز","اركز","أركز","ركز","مشتت","تشتت","اسرح","سرحان","بالي مشغول","ما ادخل","ما افهم شي من اقرا"],a:"التشتت طبيعي، وهاي خطوات تبدي بيها اليوم 👇\n• شيل التلفون بغرفة ثانية، أو حطه على وضع الطيران.\n• ادرس بمؤقت بصمة: 25 دقيقة دراسة و5 استراحة.\n• قبل ما تبدي اكتب هدف صغير: «أخلص 5 صفحات».\n• ابدي بالمادة الأسهل حتى تسخن، وبعدها الأصعب.\n• مكان ثابت وهادئ، ومكتب مرتب بس عليه الكتاب.\nجربها ثلاث أيام وراح تحس بفرق 💪"},
  {id:"lazy",k:["كسل","كسلان","اأجل","أأجل","اجل","تأجيل","تاجيل","ما عندي رغبة","ماعندي رغبة","ما احب ادرس","مااريد ادرس","ما اريد ادرس","ملل","ضجر","ما اكدر ابدي","صعب ابدي"],a:"الكسل يختفي من تبدي، مو قبل 😄\n• قاعدة الخمس دقايق: كول لنفسك «بس 5 دقايق»، وأغلب الأحيان راح تكمل.\n• قسّم الشغل: بدل «أدرس الفصل»، خليها «أقرا صفحتين».\n• شغّل مؤقت بصمة، لأن من تشوف الوقت يمشي تتحمس.\n• كافئ نفسك بعد كل جلسة: استراحة، أكلة تحبها، مشي.\n• ادرس ويه صديق بغرفة دراسة ببصمة، لأن الجماعة تحمّس.\nلا تنتظر المزاج، المزاج يجي وإنت تدرس ✨"},
  {id:"fear",k:["خايف","خوف","قلق","متوتر","توتر","رعب","مرعوب","الوزاري","وزاري","ارتجف","ضغط نفسي","مضغوط"],a:"خوفك معناه إنك تهتم، وهذا شي زين 🤍\n• الخوف يكل من تشتغل: كل يوم تدرس فيه ينقص القلق.\n• ركّز على الشي اللي بيدك اليوم، مو على نتيجة بعد أشهر.\n• حل أسئلة وزارية سنوات سابقة، حتى تتعود على شكل الأسئلة.\n• نام زين، لأن قلة النوم تكبّر الخوف.\n• تنفس ببطء: شهيق 4 ثواني، حبس 4، زفير 6. كررها 5 مرات.\nآلاف الطلاب كانوا مثلك ونجحوا، وإنت هم تكدر 💪"},
  {id:"plan",k:["جدول","تنظيم","انظم","أنظم","رتب وقتي","خطة","خطه","برنامج","وقتي","تقسيم","كيف اقسم","شلون اقسم"],a:"جدول بسيط ومجرّب 📅\n• كل يوم 3 مواد: مادتين علميات ومادة حفظ.\n• كل مادة بين ساعة ونص لساعتين، وبيناتها استراحة 15 دقيقة.\n• الصبح أو بعد الغدا للمواد اللي تحتاج تركيز (رياضيات، فيزياء)، وبالليل للحفظ.\n• يوم الجمعة مراجعة الأسبوع وحل أخطائك.\n• اكتب جدولك بميزة «جدولي» ببصمة، والتطبيق يذكرك يومياً ✅\nالمهم مو جدول مثالي، المهم جدول تلتزم بيه."},
  {id:"hours",k:["كم ساعة","كم ساعه","ساعات الدراسة","ساعات دراسة","كافي","يكفي","هواي ساعات","شكد ادرس"],a:"ما أكو رقم سحري، بس هذا تقريب ⏳\n• بالأيام العادية: من 4 لـ 6 ساعات دراسة حقيقية.\n• قبل الامتحانات: من 7 لـ 9 ساعات مع استراحات.\n• الأهم الساعات المركّزة، يعني بدون تلفون. ساعتين مركّزة أحسن من 5 مشتتة.\n• ابدي بعدد تكدر عليه وزيد نص ساعة كل أسبوع.\nشوف ساعاتك الحقيقية بمؤقت بصمة والدوري 📊"},
  {id:"sleep",k:["نوم","انام","أنام","سهر","اسهر","نعسان","نعس","ما انام","قلة النوم","الصبح","اكعد"],a:"النوم جزء من الدراسة، مو ضدها 😴\n• نام 7 لـ 8 ساعات، لأن المخ يثبّت المعلومات وإنت نايم.\n• حاول تنام وتكعد بنفس الوقت كل يوم.\n• لا تدرس على الفراش، خلي الفراش بس للنوم.\n• طفي التلفون قبل النوم بنص ساعة.\n• إذا نعسان وقت الدراسة: غسل وجه، مشي 5 دقايق، أو قيلولة 20 دقيقة بس.\nالسهر كل يوم يخليك تنسى أكثر ما تحفظ."},
  {id:"phone",k:["تلفون","موبايل","جوال","تيك توك","تيكتوك","انستا","سوشيال","يوتيوب","العاب","ببجي","سناب","مدمن"],a:"التلفون أكبر سارق للوقت 📱\n• وقت الدراسة حطه بغرفة ثانية، أو سلّمه لأحد من أهلك.\n• احذف التطبيقات اللي تضيع وقتك، أو اطلع منها لحد الامتحانات.\n• خلي التلفون مكافأة: بعد ساعتين دراسة، 15 دقيقة تلفون.\n• فعّل «عدم الإزعاج» وقت المؤقت.\n• استخدم بصمة للدراسة بس، والباقي بعدين 😉\nأول ثلاث أيام صعبة، وبعدها تتعود."},
  {id:"memory",k:["انسى","أنسى","نسيان","ما احفظ","ما يثبت","حفظ","احفظ","أحفظ","ذاكرة","يطير"],a:"النسيان طبيعي، والحل بالمراجعة 🧠\n• راجع الدرس بعد يوم، وبعد 3 أيام، وبعد أسبوع.\n• لا تقرا بس: سمّع لنفسك، واكتب من الذاكرة.\n• اشرح الدرس بصوت كأنك تدرّس أحد.\n• اربط المعلومة بصورة أو قصة أو اختصار.\n• حل أسئلة على الدرس، لأن الحل يثبّت أكثر من القراءة.\nجرب امتحانات بصمة حتى تشوف شنو ثبت وشنو لا ✅"},
  {id:"phys",k:["فيزياء","فيزيا","دائرة","متسعة","محث","رنين","تيار","فولتية","كهربائية"],a:"الفيزياء تنفهم ما تنحفظ ⚡\n• افهم معنى كل قانون: شنو يربط، وشوكت نستخدمه.\n• اكتب القوانين بورقة وحدة وراجعها يومياً.\n• حل المسائل المحلولة بالكتاب بنفسك قبل ما تشوف الحل.\n• بعدها حل وزاري: كل يوم 3 لـ 5 مسائل.\n• اكتب المعطيات والمطلوب والوحدات قبل ما تحل.\n• لا تهمل التعاريف والتعاليل، عليها درجات سهلة."},
  {id:"chem",k:["كيمياء","كيميا","معادلات","موازنة","تفاعل","مول","اتزان","حامض","قاعدة","عضوية","تأكسد"],a:"خطة الكيمياء 🧪\n• افهم الفكرة قبل الحل، خصوصاً الاتزان والحوامض والقواعد.\n• اكتب المعادلات المهمة وكررها كتابة، مو بس قراءة.\n• المسائل: ابدي بالمحلولة، وبعدها الوزاري.\n• العضوية: خلي مخطط للتفاعلات وراجعه.\n• التعاريف والتعاليل احفظها بأسلوبك وسمّعها."},
  {id:"bio",k:["احياء","أحياء","بايو","وراثة","حفظ الاحياء","هرمونات","تكاثر","مناعة","جهاز"],a:"الأحياء تحتاج حفظ ذكي 🧬\n• اقرا الفصل قراءة فهم أول مرة، بدون حفظ.\n• بعدها قسّمه لأجزاء صغيرة، واحفظ جزء وسمّعه.\n• الرسوم والمخططات مهمة جداً: ارسمها بنفسك.\n• الوراثة: حل مسائلها مثل الرياضيات، خطوة بخطوة.\n• الأسئلة الوزارية تتكرر، فحلها كلها.\nاستخدم بنك أسئلة الأحياء ببصمة ✅"},
  {id:"math",k:["رياضيات","رياضيات","ماث","تفاضل","تكامل","مشتقة","مشتقات","اعداد مركبة","قطوع","معادلة تفاضلية"],a:"الرياضيات بالحل، مو بالقراءة ✏️\n• كل يوم ساعة رياضيات على الأقل، حتى لو بالعطل.\n• افهم المثال المحلول، وبعدها غطّي الحل وحله بنفسك.\n• حل التمارين بالترتيب من السهل للصعب.\n• اكتب قوانين كل فصل بورقة وراجعها.\n• خلي دفتر للأسئلة اللي غلطت بيها، وارجعلها كل أسبوع.\nالسرعة تجي بكثرة الحل 💪"},
  {id:"arab",k:["عربي","العربي","نحو","قواعد","ادب","أدب","بلاغة","نصوص","مطالعة","تعبير","انشاء","شعر"],a:"خطة العربي 📖\n• القواعد: افهم القاعدة وبعدها حل تمارين وأمثلة وزارية هواي.\n• الأدب: احفظ الشعراء والخصائص بجداول مختصرة.\n• النصوص: احفظ الأبيات المقررة بالتدريج، بيت أو بيتين باليوم.\n• البلاغة: افهم الفرق بين المصطلحات بأمثلة.\n• التعبير: اكتب تعبير كل أسبوع، واحفظ مقدمة وخاتمة تنفع لكل المواضيع."},
  {id:"eng",k:["انكليزي","انجليزي","إنكليزي","english","انكلش","كرامر","grammar","قطعة","كلمات","vocab","reported","passive"],a:"خطة الإنكليزي 🇬🇧\n• الكلمات: كل يوم 10 كلمات من الكتاب، وراجعها.\n• القواعد: افهم كل قاعدة بمثال، وحل تمارين وزارية.\n• القطع: اقرا السؤال أول، وبعدها دوّر على الجواب بالقطعة.\n• الإنشاء: احفظ جمل عامة تنفع لأكثر من موضوع.\n• الأدب والمسرحية: لخّص الأحداث بنقاط.\nإنشاءات الإنكليزي موجودة ببصمة ✅"},
  {id:"isl",k:["اسلامية","إسلامية","تربية اسلامية","قرآن","آيات","احاديث","حديث","تلاوة","تفسير"],a:"خطة الإسلامية 🕌\n• الآيات المقررة: احفظ كل يوم جزء صغير، وكررها بصوت.\n• التفسير والمعاني: افهمها بأسلوبك وسمّعها.\n• الأحاديث: احفظ النص ويه المناسبة.\n• المباحث: لخّص كل سؤال بنقاط، والأجوبة الوزارية أهم شي.\nقسم «الإسلامية مع بصمة» يساعدك 🌙"},
  {id:"min",k:["اسئلة وزارية","أسئلة وزارية","سنوات سابقة","وزاريات","حل وزاري","نماذج"],a:"الأسئلة الوزارية كنز 💎\n• ابدي بيها من تخلص الفصل، مو بس قبل الامتحان.\n• حل بدون ما تشوف الجواب، وبعدها صحّح نفسك.\n• سجّل الأسئلة اللي غلطت بيها وارجعلها.\n• قبل الوزاري بشهر، حل امتحانات كاملة بالوقت الحقيقي.\nامتحانات بصمة وبنوك الأسئلة تساعدك بهذا ✅"},
  {id:"avg",k:["معدل","طب","طبي","هندسة","صيدلة","اسنان","كلية","قبول","96","98","99","100","هدف","حلم"],a:"هدفك مهم، وهاي الطريقة توصله 🎯\n• اكتب هدفك وعلّقه قدامك، حتى يذكرك كل يوم.\n• حوّل الهدف لشغل يومي: كم ساعة، وأي مواد.\n• المعدلات العالية تجي من الثبات، مو من الدراسة بالأخير.\n• لا تهمل أي مادة، لأن كل درجة تفرق.\n• معدلات القبول تتغير كل سنة، فتأكد منها من مصادر رسمية.\nركّز على الشي اللي بيدك: دراسة اليوم 💪"},
  {id:"late",k:["تأخرت","متأخر","فاتني","فاتتني","ضاع الوقت","ضيعت","بديت متاخر","ماكو وقت","ما ألحق","ما الحق","باقي وقت قليل"],a:"ما فات الوقت، الوقت يبدي من هسة ⏰\n• لا تضيّع وقت بالندم، ابدي اليوم.\n• رتب المواد حسب الأهمية والدرجات، وابدي بالأهم.\n• ركّز على الأساسيات والأسئلة الوزارية المكررة.\n• زيد ساعاتك بالتدريج، ولا تحرق نفسك.\n• كل يوم تشتغل بيه يقربك. هواي طلاب بدوا متأخرين ونجحوا بمعدلات حلوة ✨"},
  {id:"down",k:["تعبان","تعبت","يأس","يائس","محبط","احباط","زهقت","مليت","ما اكدر","فاشل","ما فايدة","بلا فايدة","حزين","ضايج","ضايق","مخنوق","ابجي"],a:"حبيبي، طبيعي تتعب أحياناً 🤍\n• خذ استراحة حقيقية اليوم: مشي، نوم زين، قعدة ويه أهلك.\n• احجي ويه أحد تثق بيه عن شعورك، لأن الحجي يخفف هواي.\n• قسّم شغلك لأشياء صغيرة، وفرح بكل شي تخلصه.\n• لا تقارن نفسك بالغير، قارن نفسك بنفسك أمس.\n• إذا الحزن طوّل أو صار ثقيل، احجي ويه أهلك أو مرشد المدرسة.\nإنت مو فاشل، إنت تعبان، والتعب يروح 🌷"},
  {id:"home",k:["اهلي","أهلي","ابوي","امي","البيت","يضغطون","يصيحون","مشاكل بالبيت","ضجة","صوت","اخوتي","ما يفهموني"],a:"ضغط البيت صعب، وأفهمك 🤍\n• احجي ويه أهلك بهدوء بوقت مناسب، وفهّمهم شنو تحتاج: وقت هادي، مكان، تشجيع.\n• ورّيهم جدولك وساعاتك، لأن هذا يطمّنهم ويقلل الضغط.\n• إذا البيت مزعج، جرب سماعات بدون أغاني، أو مكتبة، أو أوقات هادئة مثل الصبح الباكر.\n• تذكّر إن ضغطهم غالباً من خوفهم عليك.\nوإذا المشاكل كبيرة، احجي ويه أحد كبير تثق بيه أو مرشد المدرسة."},
  {id:"tutor",k:["مدرس","خصوصي","دروس خصوصية","معهد","ملزمة","ملازم","استاذ زين","يوتيوب شرح","شرح"],a:"عن المدرسين والملازم 👨‍🏫\n• المدرس يساعد، بس الشغل الحقيقي دراستك إنت بالبيت.\n• اختار مدرس واحد لكل مادة، ولا تشتت نفسك بهواي مصادر.\n• الكتاب المدرسي هو الأساس، والوزاري منه.\n• الملزمة الزينة اللي مرتبة وبيها أسئلة وزارية.\n• شوف شروحات «يوتيوب السادس» ببصمة للفصول الصعبة."},
  {id:"night",k:["ليلة الامتحان","ليلة امتحان","باچر امتحان","باجر امتحان","بكرة امتحان","قبل الامتحان","ليلة"],a:"ليلة الامتحان 🌙\n• لا تبدي شي جديد. راجع الملخصات والقوانين والأشياء المهمة.\n• حل كم سؤال وزاري سريع حتى تسخن.\n• جهّز أغراضك من الليل: هوية، أقلام، حاسبة.\n• نام بوقت، لأن النوم أهم من ساعة دراسة زيادة.\n• الصبح افطر شي خفيف وروح بوقت.\nبالتوفيق، إنت تعبت وتستاهل 💪"},
  {id:"exam",k:["القاعة","قاعة الامتحان","يوم الامتحان","وقت الامتحان","انسى بالامتحان","ارتبك","ورقة الاسئلة","ما الحق احل"],a:"داخل القاعة ✍️\n• اقرا الأسئلة كلها بهدوء أول شي.\n• ابدي بالسؤال اللي تعرفه، حتى تزيد ثقتك.\n• وزّع الوقت على الأسئلة، ولا تعلق بسؤال واحد.\n• إذا نسيت شي، اتركه وارجعله بعدين، وأغلب الأحيان يتذكر.\n• اكتب بخط واضح ومرتب، ولا تترك سؤال فارغ.\n• إذا توترت: نفس عميق 3 مرات وكمّل."},
  {id:"hard",k:["ما افهم","ما أفهم","مافهمت","صعبة","صعب","معقدة","ما يدخل مخي","غبي","ما اعرف شلون"],a:"إذا مادة صعبة عليك 💡\n• ارجع للأساس: يمكن أكو فكرة قبلها ما فاهمها.\n• شوف شرح ثاني بأسلوب مختلف، مثلاً يوتيوب السادس ببصمة.\n• قسّم الدرس لأجزاء صغيرة، وافهم كل جزء لوحده.\n• اسأل أستاذك أو صديقك الشاطر بدون خجل.\n• حل أمثلة سهلة أول، وبعدها الصعبة.\nإنت مو غبي، بس تحتاج طريقة تناسبك ✨"},
  {id:"rev",k:["مراجعة","اراجع","أراجع","مراجعه","المراجعة النهائية","اعيد","أعيد"],a:"المراجعة الذكية 🔁\n• راجع كل أسبوع اللي درسته بالأسبوع.\n• المراجعة مو قراءة: سمّع، واكتب، وحل أسئلة.\n• خلي لكل مادة ملخص صغير بخطك، وراجع منه.\n• ركّز على الأشياء اللي تغلط بيها، مو اللي تعرفها.\n• بالمراجعة النهائية: امتحانات كاملة بالوقت الحقيقي."},
  {id:"food",k:["اكل","أكل","قهوة","چاي","شاي","طاقة","مشروبات","ريد بول","جوع","فطور"],a:"الأكل والطاقة 🍎\n• افطر كل يوم، لأن المخ يحتاج طاقة.\n• اشرب مي هواي، فالعطش يتعب ويشتت.\n• القهوة والچاي بس بكمية معقولة، ولا تشربها قبل النوم.\n• ابتعد عن مشروبات الطاقة، تعطيك نشاط قليل وبعدها تعب.\n• وجبات خفيفة وقت الدراسة: فواكه، مكسرات، بدل الأكل الثقيل."},
  {id:"comp",k:["اقارن","مقارنة","صديقي احسن","غيري","الناس تدرس","هو يدرس","احسن مني","يغار"],a:"لا تقارن نفسك بغيرك 🤍\n• كل واحد ظروفه وقدراته مختلفة.\n• الناس تبين الأحلى بالسوشيال، مو الحقيقة كلها.\n• قارن نفسك بنفسك قبل أسبوع: شكد تحسنت؟\n• خلي المنافسة تحمّسك، مو تحبطك. الدوري ببصمة ممتع إذا تلعبه ويه نفسك 😉"},
  {id:"fail",k:["رسبت","راسب","درجة واطية","درجتي","طلعت ضعيفة","خربت","تعبت وما طلعت","سيء"],a:"درجة واطية مو نهاية العالم 🌱\n• اعتبرها جرس تنبيه، مو حكم عليك.\n• شوف وين غلطت بالضبط: فهم؟ حفظ؟ وقت؟\n• صلّح السبب: إذا الفهم، شرح ثاني. إذا الحفظ، تسميع أكثر.\n• ابدي من جديد هسة، والدرجات الجاية تعوّض.\nهواي من الأوائل مرت عليهم درجات واطية ✨"},
  {id:"app",k:["بصمة","التطبيق","المؤقت","الدوري","المتصدرين","الامتحانات","جدولي","غرفة","كيف استخدم","شلون استخدم"],a:"ببصمة تكدر تستفيد هواي 📱\n• ⏱️ المؤقت: ادرس وتنحسب ساعاتك بالدوري.\n• 🏆 الدوري والمتصدرين: تنافس ويه طلاب السادس.\n• 📝 الاختبارات والامتحانات: حل أسئلة وزارية وشوف مستواك.\n• 📅 جدولي: رتب أسبوعك ويذكرك التطبيق يومياً.\n• 👥 غرف الدراسة: ادرس ويه أصدقائك.\n• 📺 يوتيوب السادس: شروحات للفصول."},
  {id:"break",k:["استراحة","راحة","رياضة","مشي","عطلة","طلعة","اطلع","العب"],a:"الراحة جزء من النجاح 🌿\n• بعد كل 25 لـ 50 دقيقة دراسة، استراحة 5 لـ 15 دقيقة.\n• بالاستراحة قوم وتحرك، لا تمسك التلفون.\n• رياضة خفيفة أو مشي 20 دقيقة باليوم تزيد التركيز.\n• خلي نص يوم بالأسبوع راحة، حتى ترجع بطاقة.\nالراحة مو تضييع وقت، هي شحن 🔋"},
  {id:"motiv",k:["تحفيز","حمسني","حمسني","حفزني","شجعني","حماس","دافع","كلمة","نصيحة","شي يحمسني"],a:"كلمتين إلك 💛\nكل ساعة تدرسها هسة، هي خطوة نحو الحلم اللي تريده.\nالنجاح مو للأذكى، للأكثر ثبات.\nتعبك هسة سنة، بس نتيجته تبقى عمر.\nيلا، شغّل المؤقت وخلي اليوم يحسب 💪"},
  {id:"love",k:["احب","حب","علاقة","مرتبط","حبيبتي","حبيبي مشغول","مشاعر","بالي بشخص"],a:"المشاعر طبيعية، بس السنة هاي مهمة 🤍\n• حاول تأجل أي شي يشغل بالك هواي لبعد الوزاري.\n• إذا بالك مشغول، اكتب اللي تحسه بورقة وبعدها ارجع للدراسة.\n• ركّز على هدفك، لأن مستقبلك يستاهل.\nإذا الموضوع مأثر عليك هواي، احجي ويه أحد كبير تثق بيه."},
  {id:"summ",k:["تلخيص","ملخص","الخص","ألخص","ملاحظات","دفتر","كتابة"],a:"التلخيص الصح ✍️\n• لخّص بعد ما تفهم، مو أول قراءة.\n• اكتب بخطك وبأسلوبك، وبنقاط قصيرة.\n• استخدم ألوان: أحمر للتعاريف، أزرق للقوانين.\n• خلي الملخص صفحة أو صفحتين للفصل.\n• راجع من الملخص قبل الامتحانات."},
  ];
  /* v567: مواضيع إضافية + نصائح «زيدني» لكل موضوع */
  KB.push(
  {id:"school",k:["دوام","الدوام","المدرسة","مدرسة","غياب","اغيب","الصف","مدرس المدرسة"],a:"الدوام والدراسة سوية 🏫\n• استفاد من الدوام: انتبه بالصف، وهذا يوفر عليك نص الدراسة بالبيت.\n• راجع درس اليوم بنفس اليوم، ولو نص ساعة.\n• نام زين حتى ما تنعس بالصف.\n• إذا تغيب، شوف شنو فاتك من صديق واكتبه بنفس الأسبوع.\n• خلي جدولك بعد الدوام: ساعة راحة، وبعدها دراسة."},
  {id:"conf",k:["ثقة","ثقتي","اثق بنفسي","ما واثق","خجل","اخجل","ضعيف بنفسي","احس اقل"],a:"الثقة تنبني خطوة خطوة 🌟\n• كل يوم حط هدف صغير وخلّصه، فالإنجاز يبني الثقة.\n• سجّل تقدمك: ساعات الدراسة والدرجات، وشوف شكد تحسنت.\n• لا تسمع للصوت اللي يگلك «ما تكدر»، جرّب وشوف.\n• اسأل بالصف بدون خجل، كل الطلاب عندهم نفس الأسئلة.\nإنت أقوى مما تتخيل 💪"},
  {id:"sick",k:["مريض","مرضت","تعبان صحيا","صداع","راسي","عيوني","حرارة","زكام","ضهري"],a:"صحتك قبل كلشي 🤍\n• إذا مريض، ارتاح واشرب سوائل، والدراسة تكمّلها بعدين.\n• الصداع والتعب أحياناً من قلة النوم أو المي أو الجلسة الغلط.\n• خلي إضاءة زينة، وارتاح عيونك كل 20 دقيقة: باوع لبعيد 20 ثانية.\n• إذا الألم يتكرر أو قوي، راجع طبيب.\nلما تتحسن، ابدي بجلسات قصيرة وزيدها."},
  {id:"pray",k:["صلاة","دعاء","ادعي","الله","توكل","ايمان","قرآن قبل الدراسة","بركة"],a:"التوكل يريح القلب 🤲\n• اعمل اللي عليك، والنتيجة على الله.\n• الدعاء قبل الدراسة يهدّي: «رب اشرح لي صدري ويسر لي أمري».\n• الصلاة بوقتها تنظّم يومك وتعطيك استراحة حلوة.\n• الطمأنينة تساعد على التركيز والحفظ."},
  {id:"lonely",k:["وحيد","وحدي","ما عندي اصدقاء","ما عندي صديق","محد يفهمني","محد وياي"],a:"ما إنت وحدك 🤍\n• هواي طلاب السادس يحسون نفس الشعور هالسنة.\n• جرب غرف الدراسة ببصمة: تدرس ويه طلاب مثلك وتتعرف عليهم.\n• احجي ويه أحد من أهلك أو قرايبك تحبه.\n• إذا الشعور ثقيل ومطوّل، احجي ويه مرشد المدرسة أو أحد تثق بيه."},
  {id:"adab",k:["تاريخ","جغرافية","جغرافيه","اقتصاد","فلسفة","علم نفس","ادبي","الأدبي","فرنسي"],a:"مواد الأدبي 📚\n• التاريخ: رتّب الأحداث بخط زمني، واربط الأسباب بالنتائج.\n• الجغرافية: الخرائط مهمة، ارسمها بنفسك وحط المعلومات عليها.\n• الاقتصاد: افهم المصطلحات بأمثلة من الحياة، وحل المسائل.\n• لكل مادة حفظ: قسّم الفصل لأسئلة وأجوبة، وسمّع لنفسك.\n• الأسئلة الوزارية تتكرر هواي، فحلها كلها."},
  {id:"half",k:["نصف السنة","نص السنة","امتحانات نصف","الشهري","شهرية","امتحان شهري","كورس"],a:"امتحانات نصف السنة والشهرية 📝\n• هاي فرصة تعرف مستواك قبل الوزاري، فخذها جد.\n• راجع الفصول المطلوبة بالترتيب، وحل وزاري عليها.\n• بعد الامتحان شوف أخطاءك وصلّحها، هذا أهم من الدرجة نفسها.\n• العطلة بعدها: ارتاح أسبوع وكمّل، لا تضيعها كلها."},
  {id:"write",k:["كتابتي بطيئة","اكتب ببطء","خطي","الخط","ما الحق اكتب","الكتابة"],a:"الكتابة بالامتحان ✍️\n• تدرّب تكتب الأجوبة كتابة، مو بس قراءة، لأن هذا يسرّعك.\n• اكتب بنقاط مختصرة ومرتبة، مو جمل طويلة.\n• حل امتحانات كاملة بالوقت الحقيقي حتى تتعود.\n• الخط الواضح أهم من الخط الحلو."},
  {id:"acc",k:["حسابي","تسجيل الدخول","ما يدخل","نسيت الرمز","كلمة السر","الباسورد","الاشتراك","كود","الدورات","دورة"],a:"مساعدة بالتطبيق ⚙️\n• تسجيل الدخول: استخدم نفس الطريقة اللي سويت بيها حسابك (جوجل أو الإيميل).\n• الدورات والاشتراك: من تبويب «الدورات» تحت.\n• إذا عندك مشكلة بحسابك، راسل إدارة بصمة من كروب التلي."},
  );
  const MORE={
   focus:"نصائح زيادة للتركيز 🎯\n• جرب الدراسة بصوت واطي أو تكتب وإنت تقرا.\n• غيّر المكان إذا مليت: غرفة ثانية أو مكتبة.\n• اسمع صوت مطر أو ضوضاء بيضاء بدل الأغاني.\n• اشرب مي وكُل شي خفيف قبل ما تبدي.\n• نظّف مكتبك من كلشي ما تحتاجه.",
   lazy:"زيادة على الكسل ⚡\n• ادرس بنفس الوقت كل يوم حتى يصير عادة.\n• حط الكتاب مفتوح على المكتب من الليل، حتى الصبح تبدي مباشرة.\n• نافس صديقك على ساعات الدراسة بالدوري.\n• تذكّر ليش تدرس: اكتب هدفك وعلّقه قدامك.",
   fear:"زيادة على الخوف 🤍\n• اكتب الشي اللي خايف منه بورقة، وجنبه شنو تكدر تسوي.\n• لا تسمع إشاعات عن صعوبة الأسئلة، ركّز على دراستك.\n• تخيّل نفسك داخل القاعة هادي وتحل، هذا يقلل التوتر.\n• رياضة خفيفة كل يوم تقلل القلق.",
   plan:"زيادة على الجدول 📅\n• قسّم الكتاب: عدد الصفحات ÷ الأيام الباقية = صفحات كل يوم.\n• خلي وقت فاضي احتياط بالجدول للطوارئ.\n• بالأسبوع الأخير قبل أي امتحان: مراجعة بس.\n• قيّم جدولك كل أسبوع وعدّله.",
   sleep:"زيادة على النوم 😴\n• لا تشرب قهوة أو چاي بعد العصر.\n• غرفة مظلمة وهادئة تساعد على النوم.\n• إذا ما تنام، لا تبقى بالفراش ساعات: قوم اقرا شي خفيف وارجع.",
   phone:"زيادة على التلفون 📵\n• شوف «وقت الشاشة» بالتلفون، راح تنصدم بكمية الوقت 😅\n• خلي الشاشة أبيض وأسود (Grayscale)، تصير أقل جذب.\n• اطلع من الكروبات اللي ما تفيد لحد الوزاري.",
   memory:"زيادة على الحفظ 🧠\n• احفظ قبل النوم وراجع الصبح.\n• استخدم بطاقات: سؤال بوجه وجواب بالوجه الثاني.\n• قسّم المعلومات لمجموعات صغيرة (3 لـ 5).\n• الحفظ بصوت ويه حركة (مشي) يثبّت أكثر.",
   phys:"زيادة على الفيزياء ⚡\n• ارسم الدائرة أو الشكل دايماً قبل الحل.\n• انتبه للوحدات وحوّلها قبل التعويض.\n• خلي دفتر للمسائل اللي غلطت بيها وارجعلها.",
   chem:"زيادة على الكيمياء 🧪\n• الجدول الدوري وأعداد التأكسد لازم تكون بإيدك.\n• المسائل: اكتب المعادلة الموزونة أول خطوة.\n• العضوية: اربط كل تفاعل بالمجموعة الفعالة.",
   bio:"زيادة على الأحياء 🧬\n• سمّع الفصل لأحد من أهلك، كأنك تشرحله.\n• المقارنات (بين تراكيب أو عمليات) حطها بجداول.\n• ارسم الأشكال المهمة لحد ما تحفظها.",
   math:"زيادة على الرياضيات ✏️\n• لا تستخدم الحاسبة وقت التدريب إلا للضرورة.\n• إذا علكت بسؤال 10 دقايق، شوف الحل وافهمه، وبعد يومين حله من جديد.\n• راجع القواعد الأساسية (الجبر، المثلثات) لأن كل شي مبني عليها.",
   eng:"زيادة على الإنكليزي 🇬🇧\n• اسمع مقاطع قصيرة بالإنكليزي حتى تتعود.\n• اكتب جمل بنفسك على كل قاعدة.\n• الأخطاء الإملائية تنقص درجات، فاكتب الكلمات مو بس تقراها.",
   avg:"زيادة على الهدف 🎯\n• قسّم هدفك: كم تحتاج بكل مادة حتى يطلع المعدل؟\n• ركّز على المواد اللي بيها مجال تزيد درجاتك.\n• تابع نفسك كل شهر بامتحان شامل.",
   down:"زيادة إلك 🤍\n• سوّي شي تحبه كل يوم، ولو 20 دقيقة.\n• اطلع للشمس والهوا، يحسّن المزاج هواي.\n• اكتب 3 أشياء زينة صارت اليوم قبل النوم.\n• إذا الحزن ما يروح، احجي ويه مرشد المدرسة أو أهلك، هذا مو ضعف.",
   late:"زيادة على التأخير ⏰\n• ابدي بالمواد اللي درجاتها عالية والأسئلة المكررة.\n• خلي هدف يومي واضح، ولا تفكر بكل اللي فات.\n• قلل الأشياء الجانبية لحد الامتحانات.",
   min:"زيادة على الوزاري 💎\n• صنّف الأسئلة حسب الفصل، حتى تعرف الفصول الأكثر تكراراً.\n• انتبه لصيغة السؤال: «علل» غير «عرف» غير «قارن».\n• حل بالوقت وكأنك بالقاعة.",
   exam:"زيادة على القاعة ✍️\n• خلي آخر 10 دقايق لمراجعة الورقة.\n• تأكد إنك جاوبت كل الفروع.\n• لا تطلع قبل الوقت إذا تكدر تراجع.",
   night:"زيادة على ليلة الامتحان 🌙\n• لا تسهر ويه صديقك على التلفون تراجعون، كل واحد يراجع لوحده.\n• جهّز ملابسك وأغراضك وروح نام.\n• الصبح لا تقرا شي جديد بالطريق.",
  };
  /* v569: مواضيع أكثر */
  KB.push(
  {id:"start",k:["من وين ابدي","منين ابدي","شلون ابدي","ابدي من","اول خطوة","ضايع","محتار","ما اعرف شنو ادرس","شنو ادرس هسه","اي ماده ابدي"],a:"إذا محتار من وين تبدي 🧭\n• اكتب المواد كلها، وجنب كل مادة شكد خالص منها.\n• ابدي بالمادة اللي متأخر بيها أكثر، أو اللي درجاتها أعلى.\n• اليوم بس: اختار مادتين، وكل وحدة ساعة ونص.\n• لا تفكر بالكتاب كله، فكّر بالفصل اللي قدامك.\n• شغّل مؤقت بصمة وابدي هسة، أول 10 دقايق هي الأصعب 💪"},
  {id:"group",k:["ادرس ويه صديقي","ويه اصدقائي","دراسه جماعيه","جماعه","ويه صديق","ندرس سوا","سوه"],a:"الدراسة ويه أصدقاء 👥\n• تفيد للمراجعة والتسميع والأسئلة، مو للدراسة لأول مرة.\n• اتفقوا على هدف ووقت قبل ما تبدون.\n• خلوا التلفونات بعيد، والسوالف بالاستراحة بس.\n• جربوا غرف الدراسة ببصمة: كل واحد ببيته وتدرسون سوا 🔥\n• إذا الجلسة صارت سوالف أكثر من دراسة، ادرس لوحدك."},
  {id:"music",k:["موسيقى","اغاني","اسمع اغاني","سماعات","صوت وانا ادرس","هدوء","ضوضاء"],a:"الموسيقى وقت الدراسة 🎧\n• الأغاني اللي بيها كلام تشتت، خصوصاً بالحفظ.\n• إذا تحتاج صوت: ضوضاء بيضاء، صوت مطر، أو موسيقى هادئة بدون كلام.\n• بالحفظ والفهم الأحسن هدوء تام.\n• بالحل والرسم ممكن صوت خفيف إذا يساعدك.\nجرّب وشوف شنو يناسبك."},
  {id:"time",k:["الصبح لو الليل","الصبح ولا الليل","اي وقت احسن","افضل وقت","وقت الدراسه","الفجر","بعد الغدا","بالليل"],a:"أحسن وقت للدراسة ⏰\n• أحسن وقت هو الوقت اللي تكون بيه نشيط وتلتزم بيه كل يوم.\n• الصبح الباكر: المخ صافي، زين للمواد الصعبة.\n• بعد الغدا: أغلب الناس تنعس، فخليه للحل الخفيف أو استراحة قصيرة.\n• الليل: زين للحفظ والمراجعة، بس لا تسهر هواي.\n• المهم تنام 7 ساعات وتثبّت وقت ثابت."},
  {id:"speed",k:["بطيء","بطيئ","ابطأ","اخذ وقت هواي","الوقت ما يكفي","ما الحق","سرعه","اسرع"],a:"تريد تصير أسرع ⚡\n• السرعة تجي من التكرار: كل ما تحل أكثر تصير أسرع.\n• حل بالمؤقت: حدد وقت لكل سؤال وحاول تنزله.\n• لا تعيد قراءة نفس السطر، ركّز من أول مرة.\n• الأشياء اللي تتكرر (قوانين، تعاريف) خليها تطلع من راسك بسرعة بالتسميع.\n• بالامتحان: ابدي بالسهل ولا تعلك بسؤال."},
  {id:"cheat",k:["غش","الغش","اغش","براشيم","برشامه","سماعه بالامتحان","تسريب","الاسئله مسربه"],a:"لا تفكر بالغش أبداً 🚫\n• عقوبته كبيرة وممكن تخسر سنتك كلها.\n• الأسئلة «المسربة» أغلبها كذب، تضيّع وقتك وتشتتك.\n• تعبك الحقيقي هو اللي يبقى ويه، والله يبارك بيه.\nركّز على دراستك، وإنت تكدر تنجح بجهدك 💪"},
  {id:"second",k:["الدور الثاني","دور ثاني","الدور الثالث","مكمل","اكمال","اعيد السنه","اعاده","رسبت بالوزاري"],a:"إذا عندك دور ثاني أو إعادة 🌱\n• هاي مو نهاية، فرصة تعدّل وتطلع أحسن.\n• شوف بأي مادة وليش، وركّز عليها مباشرة.\n• جدول قصير ومكثف: المادة كل يوم، وحل وزاري هواي.\n• المواعيد والقوانين الرسمية تأكد منها من المدرسة أو الوزارة.\nهواي طلاب عدّلوا وصاروا أحسن من قبل ✨"},
  {id:"work",k:["اشتغل","شغل","عندي شغل","اعمل","دوام شغل","اساعد ابوي بالشغل"],a:"الشغل ويه الدراسة 💼\n• الله يقويك، هذا شي يحترم.\n• استغل كل وقت فاضي: مراجعة بالتلفون، تسميع بالطريق.\n• خلي ساعتين ثابتة يومياً للدراسة، حتى لو بالليل.\n• ركّز على الأهم: الوزاري والأسئلة المكررة.\n• احجي ويه أهلك إذا تكدر تقلل الشغل قرب الامتحانات."},
  {id:"place",k:["ما عندي غرفه","ما عندي مكان","مكان","المكان","غرفتي","مكتب","وين ادرس","البيت صغير"],a:"مكان الدراسة 🪑\n• مو لازم غرفة خاصة: زاوية ثابتة بالبيت تكفي.\n• خلي المكان بس للدراسة، وبيه إضاءة زينة.\n• إذا البيت مزدحم: ادرس الصبح الباكر أو بالليل لما يهدأ.\n• جرب مكتبة عامة أو جامع أو بيت قريب هادئ.\n• سماعات بدون أغاني تساعد تعزل الصوت."},
  {id:"power",k:["الكهرباء","كهرباء","تطفي","انطفت","المولده","حر","الحر","برد","البرد","مبرده"],a:"الكهرباء والحر والبرد 🔦\n• جهّز ضوء شحن أو لمبة احتياط على مكتبك.\n• خلي جدولك حسب أوقات الكهرباء الوطنية والمولدة.\n• وقت الطفي: تسميع، أو حفظ بصوت، أو حل بورقة على ضوء الشحن.\n• بالحر: ادرس بالأوقات الباردة (الصبح الباكر والليل)، واشرب مي هواي.\n• بالبرد: لا تدرس بالفراش، البس دافي واقعد على المكتب."},
  {id:"net",k:["ما عندي نت","النت ضعيف","انترنت","الانترنت","رصيد","باقه"],a:"إذا النت ضعيف 📶\n• أغلب الدراسة ما تحتاج نت: الكتاب والملازم والدفتر.\n• نزّل الشروحات من تكون بمكان بيه نت، وشوفها بعدين.\n• أستاذ بصمة يجاوبك حتى بدون نت 😉\n• المؤقت يشتغل بدون نت، وينحسب لما يرجع."},
  {id:"mind",k:["خريطه ذهنيه","خرائط ذهنيه","مخطط","مايند ماب","رسم مخطط","تنظيم المعلومات"],a:"الخرائط الذهنية 🗺️\n• حط عنوان الفصل بالنص، وطلّع منه فروع للأفكار الرئيسية.\n• كل فرع بيه كلمات قصيرة، مو جمل.\n• استخدم ألوان ورسوم صغيرة، تخلي الصورة تثبت.\n• تنفع هواي للأحياء والإسلامية والأدب والتاريخ.\n• راجع الخريطة بدل ما تقرا الفصل كامل."},
  {id:"goal",k:["هدف اليوم","اهداف","هدف يومي","انجاز","احقق","تحفيز يومي"],a:"الهدف اليومي 🎯\n• كل ليلة اكتب 3 أشياء تريد تخلصها باچر.\n• خلي الهدف واضح وصغير: «حل 10 مسائل»، مو «أدرس فيزياء».\n• أشّر عليها لما تخلصها، الإحساس حلو هواي ✅\n• استخدم «جدولي» ببصمة، يذكرك ويحسب إنجازك."},
  {id:"def",k:["تعاريف","تعريف","تعاليل","علل","التعليلات","مقارنات","قارن"],a:"التعاريف والتعاليل 📌\n• افهم التعريف أول، بعدين احفظ الكلمات المهمة بيه.\n• التعليل = سبب. اكتبه بـ «لأن…» وافهم المنطق.\n• المقارنات حطها بجدول: عمود لكل شي.\n• سمّعها كتابة، لأن الوزاري يحاسب على الكلمات المفتاحية.\n• خلي دفتر صغير للتعاريف وراجعه يومياً."},
  {id:"essay",k:["انشاء انكليزي","انشاء الانكليزي","برغراف انكليزي","الانشاء","برغراف","paragraph","composition","essay","تعبير انكليزي"],a:"الإنشاء بالإنكليزي ✍️\n• احفظ مقدمة وخاتمة عامة تنفع لأغلب المواضيع.\n• خلي جمل جاهزة للربط: First, Moreover, However, Finally.\n• اكتب جمل بسيطة وصحيحة، أحسن من جمل طويلة بيها أغلاط.\n• تدرّب على المواضيع المتوقعة واكتبها بنفسك.\n• قسم «إنشاءات الإنكليزي» ببصمة يساعدك ✅"},
  {id:"passage",k:["القطعه","قطعه انكليزي","reading","الفهم","comprehension"],a:"قطعة الإنكليزي 📄\n• اقرا الأسئلة أول، بعدين القطعة.\n• دوّر على الكلمات اللي بالسؤال داخل القطعة، الجواب غالباً قريبها.\n• لا تترجم كل كلمة، افهم الفكرة العامة.\n• جاوب بجمل من القطعة مع تعديل بسيط.\n• تدرّب على قطع وزارية سابقة."},
  {id:"nahw",k:["اعراب","الاعراب","نحو","فاعل","مفعول","مبتدا","خبر","كان واخواتها","الممنوع من الصرف"],a:"القواعد والإعراب 📝\n• افهم القاعدة بأمثلة الكتاب، بعدين أمثلة جديدة.\n• احفظ علامات الإعراب الأصلية والفرعية بجدول.\n• أعرب كل يوم 5 جمل، التكرار هو السر.\n• الأسئلة الوزارية للقواعد تتكرر، فحلها كلها.\n• إذا علكت، ارجع للأساس: الفعل والفاعل والمفعول."},
  {id:"poem",k:["حفظ الشعر","الابيات","ابيات","قصيده","النصوص","احفظ النص","المحفوظات"],a:"حفظ الأبيات والنصوص 📜\n• افهم معنى البيت أول، الحفظ يصير أسهل بهواي.\n• احفظ بيت أو بيتين باليوم، وكرر القديم.\n• اقراها بصوت وبنغمة، الإيقاع يثبّت.\n• اكتبها من الذاكرة، وصحّح أخطاءك.\n• راجعها قبل النوم والصبح."},
  {id:"ayat",k:["حفظ الايات","الايات","آيات","سوره","التلاوه","احفظ القرآن"],a:"حفظ الآيات 🌙\n• اسمعها بصوت قارئ حلو كم مرة قبل الحفظ.\n• احفظ آية آية، واربطها بالي قبلها.\n• كررها بالصلاة أو بالطريق.\n• اكتبها من الذاكرة حتى تنتبه للكلمات.\n• افهم المعنى العام، يساعدك بأسئلة التفسير."},
  {id:"draw",k:["رسم","الرسوم","ارسم","رسومات","الاشكال","التأشير"],a:"الرسوم 🖍️\n• ارسم الشكل بنفسك، لا تكتفي بالنظر.\n• ابدي بالشكل العام، بعدين التأشيرات.\n• ارسمه من الذاكرة كل كم يوم.\n• التأشيرات احفظها بالترتيب من فوك لجوة.\n• قسم «رسومات الأحياء» ببصمة يساعدك ✅"},
  {id:"genet",k:["وراثه","الوراثه","مسائل الوراثه","جينات","صفات","الطرز","تضريب","مندل"],a:"مسائل الوراثة 🧬\n• افهم الرموز: الصفة السائدة حرف كبير، والمتنحية صغير.\n• اكتب الطرز الوراثية للأبوين أول.\n• طلّع الأمشاج، بعدين ارسم مربع بانيت.\n• احسب النسب المظهرية والوراثية.\n• حل كل مسائل الكتاب والوزاري بالترتيب، تتكرر الأفكار."},
  {id:"calc",k:["تكامل","تفاضل","مشتقه","المشتقات","نهايات","الغايات","المساحه تحت المنحني"],a:"التفاضل والتكامل 📈\n• احفظ قواعد الاشتقاق والتكامل بورقة وحدة.\n• افهم العلاقة: التكامل عكس الاشتقاق.\n• حل أسئلة سهلة كثيرة حتى تتعود على الخطوات.\n• بالتطبيقات (مساحات، حجوم) ارسم الشكل دايماً.\n• راجع المثلثات واللوغاريتمات لأنها تدخل بهواي أسئلة."},
  {id:"complex",k:["اعداد مركبه","المركبه","الاعداد المركبه","i","تخيلي"],a:"الأعداد المركبة 🔢\n• احفظ قوى i: i² = −1، و i³ = −i، و i⁴ = 1.\n• العمليات (جمع، ضرب، قسمة بالمرافق) تدرّب عليها هواي.\n• الصيغة القطبية: افهم المقياس والسعة.\n• ديموافر: حل أمثلة الكتاب كلها."},
  {id:"tests",k:["الاختبارات","اختبار","الامتحانات بالتطبيق","امتحانات بصمه","بنك الاسئله","اختبر نفسي"],a:"اختبر نفسك ببصمة 📝\n• من قسم «الاختبارات» اختار المادة والفصل.\n• حل بدون ما تشوف الأجوبة، وبعدها شوف أخطاءك.\n• الأخطاء تنحفظ بـ «دفتر الأخطاء»، فارجعلها.\n• جرب «تحدّي 3 دقايق» للسرعة."},
  {id:"result",k:["خايف من اهلي","النتيجه","بعد النتيجه","اهلي يزعلون","يعاقبوني","خيبت ظنهم"],a:"الخوف من ردة فعل الأهل 🤍\n• أهلك يريدون مصلحتك، حتى لو ضغطوا.\n• احجي ويهم من هسة عن جهدك وخطتك، حتى يشوفون تعبك.\n• ركّز على اللي بيدك: الدراسة اليوم.\n• إذا صارت نتيجة ما تعجبك، احجي ويهم بهدوء عن الخطة الجاية.\nوإذا الخوف كبير هواي، احجي ويه أحد كبير تثق بيه."},
  {id:"hate",k:["اكره الدراسه","ما احب الدراسه","ما احبها","كرهت","زهقت من الدراسه","ليش ادرس","ما فايده من الدراسه"],a:"إذا كرهت الدراسة 💭\n• طبيعي، السادس سنة ثقيلة على الكل.\n• تذكّر ليش تدرس: الحلم، الكلية، المستقبل اللي تريده.\n• خلي الدراسة أخف: جلسات قصيرة، مكافآت، ويه أصدقاء.\n• غيّر الأسلوب: فيديو، رسم، تسميع بصوت.\n• السنة تخلص، والنتيجة تبقى ويه سنين ✨"},
  {id:"friends",k:["صديقي يشتتني","صديقي","صديقتي","يطلعني","اصدقائي","اصحابي","ربعي","يطلعوني","الطلعات","سوالف"],a:"الأصدقاء والدراسة 👥\n• صديقك الزين يشجعك، مو يعطلك.\n• قللهم بهدوء: «هالسنة مهمة إلي، نطلع بالعطلة».\n• خلي الطلعات مرة بالأسبوع كمكافأة.\n• ادرسوا سوا بغرفة دراسة ببصمة بدل السوالف 😉"},
  {id:"college",k:["شنو اختار","اي كليه","الكليه المناسبه","هندسه","صيدله","تمريض","علوم","مستقبلي","شنو ادرس بالجامعه"],a:"اختيار الكلية 🎓\n• فكّر بالشي اللي تحبه وتنجح بيه، مو بس شنو يگولون الناس.\n• اسأل طلاب بالكليات اللي تفكر بيها عن الدراسة والشغل.\n• معدلات القبول تتغير كل سنة، فتأكد منها من المصادر الرسمية.\n• هسة الأهم: ارفع معدلك حتى تكثر خياراتك 💪"},
  {id:"joke",k:["نكته","ضحكني","اضحك","مزحه","طفشان"],a:"نكتة خفيفة 😄\nطالب سألوه: شنو أصعب شي بالسادس؟ گال: أكعد على المكتب 😂\n\nيلا هسة كعدت؟ شغّل المؤقت وخلّينا نبدي 💪"},
  {id:"bored",k:["مليت من نفس الماده","نفس الماده","ممل","ملل من الماده","روتين"],a:"إذا مليت من نفس المادة 🔄\n• بدّل بين مادة علمية ومادة حفظ.\n• بدّل الأسلوب: قراءة، حل، فيديو، تسميع.\n• غيّر المكان مرات.\n• جلسات أقصر (25 دقيقة) ويه استراحات.\n• كافئ نفسك بعد كل جلستين."},
  {id:"ramadan",k:["رمضان","صايم","الصيام","السحور","الفطور برمضان"],a:"الدراسة برمضان 🌙\n• أحسن أوقات: بعد السحور، وبعد الفطور بساعة.\n• نام قيلولة قصيرة العصر حتى تكمل بالليل.\n• لا تكثر الأكل بالفطور حتى ما تثكل.\n• اشرب مي هواي بين الفطور والسحور."},
  {id:"teachpress",k:["المدرس يضغط","المدرس يصيح","المدرس ما يشرح","مدرس ما يفهم","الاستاذ ما يشرح"],a:"إذا المدرس ما يناسبك 👨‍🏫\n• لا تخليها سبب تكره المادة.\n• استفاد من اللي يگوله، وكمّل الفهم من مصادر ثانية.\n• شروحات «يوتيوب السادس» ببصمة تساعدك.\n• اسأل صديق شاطر، أو اطلب من المدرس يعيد بأدب."},
  {id:"crash",k:["باقي يومين","باقي يوم","باقي اسبوع","ما درست شي","ما قريت شي","حفظ سريع","بسرعه قبل الامتحان"],a:"إذا الوقت ضيق قبل الامتحان ⏳\n• لا تذعر. ركّز على الأهم.\n• ابدي بالأسئلة الوزارية المكررة والتعاريف المهمة.\n• الفصول الأكثر درجات أولاً.\n• ملخصات بدل الكتاب كامل.\n• نام على الأقل 6 ساعات، المخ المتعب ينسى.\nوالدرس الجاي: ابدي من وقت أبكر 😉"},
  {id:"commute",k:["الطريق","المواصلات","الخط","الكيه","بالسياره","وقت ضايع"],a:"وقت الطريق 🚌\n• راجع بطاقات صغيرة أو ملخص.\n• سمّع لنفسك التعاريف والقوانين.\n• اسمع شرح مسجّل إذا عندك سماعات.\n• حتى 20 دقيقة يومياً بالطريق = ساعات بالشهر!"},
  );
  Object.assign(MORE,{
   start:"زيادة للبداية 🧭\n• خلي أول أسبوع خفيف: 3 ساعات يومياً، وزيدها.\n• رتب جدول بـ «جدولي» حتى ما تضيع.\n• اختار مصدر واحد لكل مادة.",
   power:"زيادة على الكهرباء 🔦\n• شحن التلفون واللمبة وقت ما الكهرباء موجودة.\n• احفظ الشروحات بالتلفون مسبقاً.\n• خلي مواد الحفظ لأوقات الطفي، لأنها ما تحتاج كتابة هواي.",
   def:"زيادة على التعاريف 📌\n• اكتب التعريف بلونين: الكلمات المفتاحية بلون مختلف.\n• سمّع لأحد يصحح الكلمات.\n• اربط التعريف بمثال من الحياة.",
   genet:"زيادة على الوراثة 🧬\n• انتبه للصفات المرتبطة بالجنس، رموزها على X.\n• تدرّب على المسائل العكسية (من النسب للأبوين).\n• اكتب خطواتك مرتبة، عليها درجات حتى لو الناتج غلط.",
   crash:"زيادة إلك ⏳\n• قسّم الوقت الباقي بالساعات على الفصول.\n• كل ساعتين: 10 دقايق تسميع لكلشي درسته.\n• الصبح قبل الامتحان: راجع القوانين والتعاريف بس.",
  });
  const ASK_RISK=/(انتحر|انتحار|اقتل نفسي|اموت نفسي|ابي اموت|اريد اموت|انهي حياتي|اذي نفسي|اوذي نفسي|اجرح نفسي|ما اريد اعيش|ماريد اعيش|اخلص من حياتي)/;
  const ASK_SAFE="حبيبي، كلامك يهمني هواي، وحياتك غالية ❤️\nإنت مو وحدك بهالشعور، وأكيد أكو ناس يحبوك ويريدون يساعدوك.\n\n• هسة، احجي ويه أحد تثق بيه: أمك، أبوك، أخوك، صديق قريب، أو مرشد المدرسة.\n• إذا حاس إنك بخطر أو ممكن تأذي نفسك، اتصل بالطوارئ فوراً أو روح لأقرب مستشفى.\n\nالدراسة والمعدل مهمين، بس إنت أهم من كلشي 🤍";
  const SYNW={ابغي:"اريد",ابي:"اريد",ابغى:"اريد",ودي:"اريد",كيف:"شلون",شون:"شلون",اشلون:"شلون",كثير:"هواي",وايد:"هواي",هوايه:"هواي",استطيع:"اكدر",اقدر:"اكدر",شاسوي:"شسوي",غدا:"باجر",بكره:"باجر",بكرا:"باجر",لماذا:"ليش",ليه:"ليش",لا:"ما",مو:"ما",ماكو:"ما"};
  const NORM=t=>String(t||"").toLowerCase().replace(/[ًٌٍَُِّْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/گ/g,"ك").replace(/چ/g,"ج").replace(/پ/g,"ب").replace(/ڤ/g,"ف").replace(/(.)\1{2,}/g,"$1").replace(/\s+/g," ").trim().split(" ").map(w=>SYNW[w]||w).join(" ");
  const KBN=KB.map(t=>Object.assign({},t,{kn:[...new Set(t.k.map(NORM))].sort((a,b)=>b.length-a.length)}));
  const lev=(a,b)=>{ if(Math.abs(a.length-b.length)>2) return 9; const d=[]; for(let i=0;i<=a.length;i++){ d[i]=[i]; } for(let j=1;j<=b.length;j++) d[0][j]=j;
    for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; };
  const FU=["بعد","زيدني","زيد","اكثر","شنو بعد","وبعدين","بعدين","ما فهمت","مافهمت","وضح","وضحلي","تفاصيل","غيرها","شي ثاني","نصايح ثانيه","نصائح ثانيه","كمل","اوكي وبعد","زين وبعد"];
  let LAST=null;
  function answer(q){ const n0=NORM(q).replace(/[؟?!.,،]/g," ").replace(/\s+/g," ").trim(), W=n0.split(" ").map(w=>w.replace(/^(وال|بال|فال|كال|لل|ال|و)(?=..)/,"")), n=" "+n0+" "+W.join(" ")+" ";
    if(ASK_RISK.test(n)) return {a:ASK_SAFE,id:"risk",risk:true};
    const generic=["hi","thx","who"];
    const sc=KBN.map(t=>{ const got=[]; return {t,s:t.kn.reduce((s,k)=>{ if(got.some(g=>g.indexOf(k)>=0)) return s; if(k.length<=3?n.indexOf(" "+k+" ")>=0:n.indexOf(k)>=0){ got.push(k); return s+(k.length>4?3:2); }
        if(generic.indexOf(t.id)<0&&k.indexOf(" ")<0&&k.length>=3&&W.some(w=>w.length>=4&&w.length>=k.length&&(k.length===3?(w.length===4&&w.indexOf(k)===0):lev(w,k)<=(k.length>=7?2:1)))) return s+1; return s; },0)}; }).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
    /* متابعة: «بعد؟ زيدني، ما فهمت» عن آخر موضوع */
    const isFU=W.length<=5&&FU.some(f=>n.indexOf(" "+NORM(f)+" ")>=0)&&(!sc.length||generic.indexOf(sc[0].t.id)>=0);
    if(isFU&&LAST){ if(MORE[LAST]){ const r={a:MORE[LAST],id:LAST,more:[]}; return r; } return {a:"هذا أهم اللي عندي بهالموضوع 🙂 تكدر تشوف مواضيع قريبة:",id:LAST,more:["plan","focus","motiv"].filter(x=>x!==LAST)}; }
    const BROAD=["fear","hard","down","lazy","min","eng","arab","phys","chem","bio","math","isl","tutor","app","exam"];
    if(sc.some(x=>BROAD.indexOf(x.t.id)<0&&generic.indexOf(x.t.id)<0&&x.s>=2)){ sc.forEach(x=>{ if(BROAD.indexOf(x.t.id)>=0) x.s-=1.5; }); sc.sort((a,b)=>b.s-a.s); }
    let top=sc[0]; if(top&&generic.indexOf(top.t.id)>=0&&sc[1]) top=sc[1];
    if(!top) return {a:["حتى أفهمك أحسن 🤔 موضوعك يخص شنو؟","خلّيني أفهمك صح 🙂 هالشي يخص شنو أكثر؟","أريد أساعدك بالضبط 👌 اختارلي الموضوع الأقرب:"][Math.floor(Math.random()*3)],id:"none",op:CATS};
    const rest=sc.filter(x=>x.t.id!==top.t.id&&generic.indexOf(x.t.id)<0);
    let a=top.t.a;
    /* سؤالين بنفس الرسالة: نجاوب الثاني باختصار */
    if(rest[0]&&rest[0].s>=3&&rest[0].s>=top.s*0.7){ const L2=rest[0].t.a.split("\n").filter(l=>/^•/.test(l)).slice(0,3); if(L2.length) a+="\n\nوبخصوص «"+(TT[rest[0].t.id]||"")+"»:\n"+L2.join("\n"); }
    if(top.s<=1&&TT[top.t.id]) return {a:"ما متأكد فهمتك صح 🤔 تقصد «"+TT[top.t.id]+"»؟ لو موضوع ثاني؟",id:"clar",op:[{l:"✅ إي، "+TT[top.t.id],a:top.t.id==="plan"?"plan":"t:"+top.t.id}].concat(CATS)};
    const hr=new Date().getHours(); if(hr>=1&&hr<5&&["sleep","risk","joke","thx","hi"].indexOf(top.t.id)<0&&Math.random()<.6) a+="\n\n🌙 وهسة الوقت متأخر حبيبي، لا تنسى تنام زين، النوم يثبّت اللي درسته.";
    if(MORE[top.t.id]) a+="\n\nإذا تريد نصائح زيادة، اكتبلي «زيدني» 👇";
    LAST=top.t.id;
    return {a,id:top.t.id,more:rest.slice(rest[0]&&rest[0].s>=top.s*0.7?1:0,3).map(x=>x.t.id),fu:!!MORE[top.t.id]};
  }
  const TT={focus:"ما أكدر أركز",lazy:"الكسل والتأجيل",fear:"خوف الوزاري",plan:"رتبلي جدول",hours:"كم ساعة أدرس؟",sleep:"النوم والسهر",phone:"التلفون يضيع وقتي",memory:"أنسى بسرعة",phys:"الفيزياء",chem:"الكيمياء",bio:"الأحياء",math:"الرياضيات",arab:"العربي",eng:"الإنكليزي",isl:"الإسلامية",min:"الأسئلة الوزارية",avg:"المعدل والهدف",late:"بديت متأخر",down:"تعبان ومحبط",home:"ضغط البيت",tutor:"المدرسين والملازم",night:"ليلة الامتحان",exam:"داخل القاعة",hard:"المادة صعبة",rev:"المراجعة",food:"الأكل والطاقة",comp:"المقارنة بغيري",fail:"درجة واطية",app:"شلون أستفيد من بصمة",break:"الاستراحة",motiv:"حمّسني",summ:"التلخيص",school:"الدوام والمدرسة",conf:"الثقة بالنفس",sick:"مريض أو تعبان",pray:"الدعاء والتوكل",lonely:"أحس وحيد",adab:"مواد الأدبي",half:"نصف السنة والشهري",write:"كتابتي بطيئة",acc:"مشكلة بالتطبيق",start:"من وين أبدي؟",group:"الدراسة ويه صديق",music:"الأغاني وقت الدراسة",time:"الصبح لو الليل؟",speed:"أريد أصير أسرع",cheat:"الغش والتسريبات",second:"الدور الثاني",work:"أشتغل وأدرس",place:"ما عندي مكان أدرس",power:"الكهرباء والحر",net:"النت ضعيف",mind:"الخرائط الذهنية",goal:"هدف اليوم",def:"التعاريف والتعاليل",essay:"الإنشاء بالإنكليزي",passage:"القطعة بالإنكليزي",nahw:"القواعد والإعراب",poem:"حفظ الشعر",ayat:"حفظ الآيات",draw:"الرسوم",genet:"مسائل الوراثة",calc:"التفاضل والتكامل",complex:"الأعداد المركبة",tests:"اختبر نفسي",result:"خايف من أهلي",hate:"أكره الدراسة",friends:"الأصدقاء يشتتوني",college:"شنو أختار كلية؟",joke:"ضحّكني",bored:"مليت من المادة",ramadan:"الدراسة برمضان",teachpress:"المدرس ما يشرح",crash:"باقي وقت قليل",commute:"وقت الطريق",stats:"📊 قيّم دراستي"};
  const TOP12=["stats","focus","lazy","fear","plan","hours","phone","memory","late","down","night","phys","math"];
  const AVS='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset="1" stop-color="#E8A020"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#avg)"/><path d="M10 64c1-12 10-18 22-18s21 6 22 18z" fill="#151515"/><path d="M26 46l6 8 6-8z" fill="#fff"/><path d="M30.5 49h3l1 9-2.5 3-2.5-3z" fill="#D4A017"/><rect x="28" y="39" width="8" height="8" rx="3" fill="#e8b98f"/><ellipse cx="32" cy="29" rx="12" ry="13.5" fill="#f1c9a0"/><path d="M20 27c-1-10 6-15 12-15s14 4 12 15c-1-5-4-8-12-8s-11 3-12 8z" fill="#2b1d12"/><ellipse cx="19.6" cy="30" rx="1.8" ry="3" fill="#e8b98f"/><ellipse cx="44.4" cy="30" rx="1.8" ry="3" fill="#e8b98f"/><rect x="22.5" y="26.5" width="8" height="6" rx="2.2" fill="#fff6" stroke="#1a1a1a" stroke-width="1.4"/><rect x="33.5" y="26.5" width="8" height="6" rx="2.2" fill="#fff6" stroke="#1a1a1a" stroke-width="1.4"/><path d="M30.5 29h3" stroke="#1a1a1a" stroke-width="1.4"/><circle cx="26.5" cy="29.5" r="1.2" fill="#1a1a1a"/><circle cx="37.5" cy="29.5" r="1.2" fill="#1a1a1a"/><path d="M27 36.5c3-1.6 7-1.6 10 0" stroke="#2b1d12" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M28.5 39.3c2.2 1.4 4.8 1.4 7 0" stroke="#a0522d" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>';
  const AVI='<img src="ask_av.webp" alt="أستاذ بصمة" draggable="false" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;max-width:none">';
  const AV=(sz)=>'<span class="avs" style="width:'+sz+'px;height:'+sz+'px">'+AVI+'</span>';
  let H=[]; try{ H=JSON.parse(localStorage.getItem(HK)||"[]")||[]; }catch(e){ H=[]; }
  const save=()=>{ try{ localStorage.setItem(HK,JSON.stringify(H.slice(-24))); }catch(e){} };
  const SUG=["ما أكدر أركز بالدراسة، شسوي؟","رتبلي جدول دراسة يومي للسادس","خايف من الوزاري وأحس ضايع","شلون أدرس الفيزياء صح؟","أأجل الدراسة كل يوم، شلون أبطل؟"];
  let busy=false, left=null;
  function open(){ let p=$("askPg"); if(p) p.remove(); p=document.createElement("div"); p.id="askPg";
    p.innerHTML='<div class="h"><button id="askB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>'+AV(42)+'<div style="flex:1"><b>أستاذ بصمة</b><small id="askS">نصائح لأكثر مشاكل طلاب السادس</small></div>'+(H.length?'<button id="askC" aria-label="محادثة جديدة" style="font-size:16px">🗑</button>':'')+'</div><div class="l" id="askL"></div><div class="n">أجوبة جاهزة من فريق بصمة. لمشكلة خاصة احجي ويه أستاذك أو أهلك</div><div class="f"><textarea id="askT" maxlength="900" placeholder="اكتب مشكلتك أو سؤالك…" rows="1"></textarea><button id="askGo" aria-label="إرسال">➤</button></div>';
    document.body.appendChild(p); const close=()=>{ const x=$("askPg"); if(x) x.remove(); };
    try{ window.subOpen&&window.subOpen(p,close); }catch(e){}
    $("askB").onclick=()=>{ if(history.state&&history.state.sub){ try{ history.back(); return; }catch(e){} } close(); };
    if($("askC")) $("askC").onclick=()=>{ if(!confirm("تبدي محادثة جديدة؟")) return; H=[]; save(); open(); };
    const T=$("askT"); T.oninput=()=>{ T.style.height="auto"; T.style.height=Math.min(130,T.scrollHeight)+"px"; };
    $("askGo").onclick=()=>send(T.value);
    paint(); }
  function paint(wait){ const L=$("askL"); if(!L) return;
    if(!H.length&&!wait){ L.innerHTML='<div class="e"><div style="display:flex;justify-content:center;margin-bottom:12px">'+AV(84)+'</div><h3>هلا بيك! آني أستاذ بصمة</h3><p>اختار موضوع، أو اكتبلي مشكلتك بكلماتك.</p><div class="tp" id="askTp">'+TOP12.map(k=>'<button data-tp="'+k+'">'+esc(TT[k])+'</button>').join("")+'<button id="askAll" style="background:#F5C542;color:#111">كل المواضيع ▾</button></div><p style="margin-top:14px;font-size:13px;color:#888">✍️ أو اكتب سؤالك بالمربع تحت</p></div>';
      L.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>topic(b.dataset.tp)); return; }
    const ST0=Math.max(0,H.length-30);
    L.innerHTML=H.map((m,i)=>i<ST0?'':(m.r==="u"?'<div class="m u'+(i===H.length-1?' nw':'')+'">'+esc(m.x).replace(/\n/g,"<br>")+'</div>':'<div class="ar'+(i===H.length-1?' nw':'')+'"><div class="m a">'+fmt(m.x)+'</div>'+AV(30)+'</div>')+(m.r==="a"&&i===H.length-1&&!wait&&m.op&&m.op.length?'<div class="mo op">'+m.op.map((o,j)=>'<button data-op="'+j+'">'+esc(o.l)+'</button>').join("")+'</div>':'')+(m.r==="a"&&i===H.length-1&&!wait&&!(m.op&&m.op.length)&&m.more&&m.more.length?'<div class="mo">'+m.more.filter(k=>TT[k]||k==="__more").map(k=>k==="__more"?'<button data-zd="1">➕ زيدني</button>':'<button data-tp="'+k+'">'+esc(TT[k])+'</button>').join("")+'</div>':'')).join("")+(wait?'<div class="m a w nw"><i></i><i></i><i></i></div>':"");
    L.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>topic(b.dataset.tp));
    L.querySelectorAll("[data-zd]").forEach(b=>b.onclick=()=>send("زيدني")); L.querySelectorAll("[data-op]").forEach(b=>b.onclick=()=>{ const m=H[H.length-1], o=m&&m.op&&m.op[+b.dataset.op]; if(o) act(o.a,o.l.replace(/^[^\u0600-\u06FF0-9]+\s*/,"")); });
    requestAnimationFrame(()=>{ try{ L.scrollTo({top:L.scrollHeight,behavior:H.length>1?"smooth":"auto"}); }catch(e){ L.scrollTop=L.scrollHeight; } }); }
  /* v570: طبقة الذكاء — يعرف دراستك، يرتبلك جدول بأسئلة، يفهم الأرقام، ويسألك أسئلة متابعة */
  const hw=h=>h===1?"ساعة":h===2?"ساعتين":h<=10?h+" ساعات":h+" ساعة";
  const fm=m=>{ m=Math.round(m||0); const h=Math.floor(m/60), r=m%60; return h?(hw(h)+(r?" و"+r+" دقيقة":"")):(r+" دقيقة"); };
  const ST_=()=>{ try{ return window.bsmMyStats&&window.bsmMyStats(); }catch(e){ return null; } };
  const CORE_S=["فيزياء","كيمياء","أحياء","رياضيات","عربي","انكليزي","إسلامية"];
  let FLOW=null; const SEEN={};
  function statLine(){ const S=ST_(); if(!S||!S.in) return ""; const avg=S.week/7;
    if(S.today<30) return "\n\n📊 اليوم بعدك ما درست هواي ("+fm(S.today)+"). شغّل المؤقت هسة وخلّي أول 25 دقيقة تحسب 💪";
    if(S.today<avg) return "\n\n📊 اليوم درست "+fm(S.today)+"، وهذا أقل من معدلك ("+fm(avg)+" باليوم). باقي فرصة تعوّض!";
    return "\n\n📊 عاشت إيدك، اليوم درست "+fm(S.today)+"، أكثر من معدلك. كمّل هيج 🔥"; }
  function statsAns(){ const S=ST_(); if(!S||!S.in) return {a:"سجّل دخول بالتطبيق حتى أكدر أشوف دراستك وأقيّمها 🙂",id:"stats"};
    const avg=S.week/7, L=[];
    L.push("📊 خلّي نشوف دراستك:");
    L.push("• اليوم: "+fm(S.today));
    L.push("• آخر 7 أيام: "+fm(S.week)+" (معدلك "+fm(avg)+" باليوم)");
    L.push("• سلسلتك: "+S.streak+" يوم ورا بعض"+(S.best>S.streak?" (أحسن سلسلة إلك "+S.best+")":""));
    const E=Object.entries(S.subs||{}).sort((a,b)=>b[1]-a[1]), tot=E.reduce((a,b)=>a+b[1],0);
    if(E.length) L.push("• أكثر مادة تدرسها: "+E[0][0]);
    const weakS=tot>120?CORE_S.filter(s=>((S.subs||{})[s]||0)<tot*0.06):[];
    L.push("");
    if(avg<90) L.push("رأيي: معدلك قليل. حاول توصل ساعتين باليوم هالأسبوع، وبعدها زيد تدريجياً.");
    else if(avg<240) L.push("رأيي: بداية زينة 👍 حاول توصل 4 لـ 5 ساعات باليوم.");
    else if(avg<420) L.push("رأيي: ممتاز 🔥 إنت ماشي صح، كمّل بنفس الثبات.");
    else L.push("رأيي: شغل قوي جداً 💪 بس انتبه للنوم والراحة حتى ما تتعب.");
    if(weakS.length) L.push("لاحظت إنك ما تدرس هواي: "+weakS.slice(0,3).join("، ")+". لا تهملهن!");
    if(S.streak===0) L.push("السلسلة صفر. ادرس اليوم ولو 25 دقيقة حتى تبديها من جديد ✨");
    return {a:L.join("\n"),id:"stats",op:[{l:"📅 رتبلي جدول",a:"plan"},{l:"💪 حمّسني",a:"t:motiv"}]}; }
  function hoursEval(h){ let a;
    if(h<2) a="⏳ "+h+" ساعة قليلة للسادس. ابدي بيها إذا هسة بادي، بس زيدها نص ساعة كل أسبوع لحد ما توصل 4 لـ 5 ساعات.";
    else if(h<4) a="⏳ "+h+" ساعات بداية معقولة 👍 بس للسادس الأحسن توصل 5 ساعات تقريباً، خصوصاً قرب الامتحانات.";
    else if(h<=8) a="⏳ "+h+" ساعات ممتازة 🔥 المهم تكون ساعات مركّزة بدون تلفون، ومعها استراحات.";
    else if(h<=10) a="⏳ "+h+" ساعات هواي زينة، بس انتبه: نام 7 ساعات وخذ استراحات، لا تحرق نفسك.";
    else a="⚠️ "+h+" ساعات هواي وممكن تتعب وتنسى. الأحسن 7 لـ 9 ساعات مركّزة أحسن من 12 مشتتة.";
    return {a:a+statLine(),id:"hours"}; }
  function daysEval(d){ let a;
    if(d<=7) a="⏳ باقي "+d+" "+(d===1?"يوم":"أيام")+". هسة وقت التركيز:\n• ركّز على الأسئلة الوزارية المكررة والتعاريف المهمة.\n• الفصول الأكثر درجات أول.\n• ملخصات بدل الكتاب كامل.\n• نام 6 لـ 7 ساعات على الأقل.";
    else if(d<=30) a="⏳ باقي "+d+" يوم. هاي فترة المراجعة المكثفة:\n• قسّمها: ثلثين للمراجعة وحل الوزاري، وثلث للفصول الناقصة.\n• كل يوم مادتين أو ثلاث.\n• امتحن نفسك امتحان كامل كل أسبوع.";
    else if(d<=90) a="⏳ باقي "+d+" يوم، يعني حوالي "+Math.round(d/7)+" أسابيع. وقت كافي إذا تبدي هسة:\n• خلّص المنهج بأول "+Math.round(d*0.6)+" يوم.\n• والباقي ("+Math.round(d*0.4)+" يوم) للمراجعة والوزاري.\n• 5 لـ 6 ساعات باليوم تكفي.";
    else a="⏳ باقي "+d+" يوم، يعني وقت هواي 👌\n• ادرس بثبات 4 لـ 5 ساعات باليوم.\n• خلّص كل فصل وحل وزاريه أول بأول.\n• لا تأجل، لأن الوقت يمشي أسرع مما تتصور.";
    const hrs=Math.round(d*5); a+="\n\n📌 إذا تدرس 5 ساعات باليوم، يصير عندك تقريباً "+hrs+" ساعة دراسة. هذا شي كبير!";
    return {a,id:"days",op:[{l:"📅 رتبلي جدول",a:"plan"}]}; }
  /* معالج الجدول */
  const SCI=["فيزياء","كيمياء","أحياء","رياضيات","عربي","إنكليزي","إسلامية"], ADB=["عربي","إنكليزي","إسلامية","رياضيات","تاريخ","جغرافية","اقتصاد"];
  const PD=[6,0,1,2,3,4], PDN={6:"السبت",0:"الأحد",1:"الاثنين",2:"الثلاثاء",3:"الأربعاء",4:"الخميس",5:"الجمعة"};
  function genPlan(F,shuf){ const subs=F.br==="ادبي"?ADB:SCI, h=F.h, n=h<=3?2:h<=5?3:h<=7?4:5, per=Math.max(1,Math.round(h/n*2)/2);
    const w={}; subs.forEach(s=>{ w[s]=(F.br!=="ادبي"&&["فيزياء","كيمياء","أحياء","رياضيات"].indexOf(s)>=0)?2:1; if(F.weak.indexOf(s)>=0) w[s]+=2; });
    const tot=6*n, sw=subs.reduce((a,s)=>a+w[s],0), tgt={}, got={}; subs.forEach(s=>{ tgt[s]=w[s]/sw*tot; got[s]=0; });
    const order=subs.slice(); if(shuf) order.sort(()=>Math.random()-.5);
    const LIGHT=F.br==="ادبي"?[]:["عربي","إنكليزي","إسلامية"];
    const D={}; PD.forEach(d=>{ const day=[]; for(let i=0;i<n;i++){ const needL=LIGHT.length&&n>=3&&i===n-1&&!day.some(s=>LIGHT.indexOf(s)>=0); let best=null,bv=-1e9; order.forEach(s=>{ if(day.indexOf(s)>=0) return; if(needL&&LIGHT.indexOf(s)<0) return; if(!needL&&LIGHT.length&&LIGHT.indexOf(s)>=0&&day.some(x=>LIGHT.indexOf(x)>=0)) return; const v=tgt[s]-got[s]+(shuf?Math.random()*0.3:0); if(v>bv){ bv=v; best=s; } }); if(!best) best=order.find(s=>day.indexOf(s)<0); day.push(best); got[best]++; } D[d]=day; });
    return {D,per,n}; }
  const PH=h=>({0.5:"نص ساعة",1:"ساعة",1.5:"ساعة ونص",2:"ساعتين",2.5:"ساعتين ونص",3:"3 ساعات"})[h]||h+" ساعات";
  function planText(F,G){ const L=["📅 هذا جدولك ("+F.h+" ساعات باليوم"+(F.weak.length?"، وركّزت على "+F.weak.join(" و"):"")+"):",""];
    PD.forEach(d=>L.push("• "+PDN[d]+": "+G.D[d].map(s=>s+" ("+PH(G.per)+")").join("، ")));
    L.push("• الجمعة: مراجعة الأسبوع وحل أخطاء ("+PH(Math.min(3,F.h))+")"); L.push(""); L.push("بين كل مادة ومادة استراحة 10 لـ 15 دقيقة ☕");
    return L.join("\n"); }
  function planStep(v,label){ /* يرجع {a,op} */
    if(!FLOW||FLOW.type!=="plan"){ FLOW={type:"plan",step:"br",br:"",h:0,weak:[]}; return {a:"تدلل، خلّي أرتبلك جدول على كيفك 📅\nأول شي: فرعك شنو؟",id:"plan",op:[{l:"🔬 علمي",a:"p:br:علمي"},{l:"📚 أدبي",a:"p:br:ادبي"}]}; }
    if(FLOW.step==="br"){ FLOW.br=v; FLOW.step="h"; return {a:"زين 👌 كم ساعة تكدر تدرس باليوم بصراحة؟",id:"plan",op:[3,4,5,6,7,8].map(x=>({l:x+" ساعات",a:"p:h:"+x}))}; }
    if(FLOW.step==="h"){ FLOW.h=Math.max(2,Math.min(10,+v||4)); FLOW.step="w"; const subs=FLOW.br==="ادبي"?ADB:SCI; return {a:"تمام. أي مادة تحس نفسك ضعيف بيها؟ (أركّز عليها أكثر)",id:"plan",op:subs.map(s=>({l:s,a:"p:w:"+s})).concat([{l:"ماكو، كلهن زينات",a:"p:w:-"}])}; }
    if(FLOW.step==="w"){ if(v&&v!=="-"&&FLOW.weak.indexOf(v)<0) FLOW.weak.push(v);
      if(v!=="-"&&FLOW.weak.length<2){ FLOW.step="w2"; const subs=(FLOW.br==="ادبي"?ADB:SCI).filter(s=>FLOW.weak.indexOf(s)<0); return {a:"وبعد مادة ثانية؟",id:"plan",op:subs.map(s=>({l:s,a:"p:w:"+s})).concat([{l:"لا، بس هاي",a:"p:w:-"}])}; }
      return makePlan(false); }
    if(FLOW.step==="w2"){ if(v&&v!=="-"&&FLOW.weak.indexOf(v)<0) FLOW.weak.push(v); return makePlan(false); }
    return makePlan(true); }
  function makePlan(shuf){ const G=genPlan(FLOW,shuf); FLOW.G=G; FLOW.step="done"; return {a:planText(FLOW,G),id:"plan",op:[{l:"💾 حطه بجدولي",a:"p:save"},{l:"🔄 رتب غيره",a:"p:re"},{l:"⏳ غيّر الساعات",a:"p:hrs"}]}; }
  function planSave(){ if(!FLOW||!FLOW.G) return {a:"رتب الجدول أول 🙂",id:"plan"}; const S8=["إسلامية","عربي","إنكليزي","رياضيات","فيزياء","كيمياء","أحياء"], G=FLOW.G, D={};
    PD.forEach(d=>{ D[d]=G.D[d].map(s=>S8.indexOf(s)>=0?{s,x:"",tm:"",h:G.per}:{s:"أخرى",x:s,tm:"",h:G.per}); }); D[5]=[{s:"أخرى",x:"مراجعة الأسبوع وحل أخطاء",tm:"",h:Math.min(3,FLOW.h)}];
    const ok=window.bsmPlanSet&&window.bsmPlanSet(D);
    return {a:ok?"✅ انحفظ الجدول بـ «جدولي»! راح يذكرك التطبيق كل يوم بمهامه، ومن تخلص أي مهمة أشّر عليها «تم الإنجاز» 💪":"🔒 «جدولي» بعده مقفول عندك. افتحه من الصفحة اللي طلعتلك، وبعدها ارجع دوس «حطه بجدولي».",id:"plan",op:ok?[{l:"📅 افتح جدولي",a:"open:plan"}]:[{l:"💾 حطه بجدولي",a:"p:save"}]}; }
  /* أسئلة متابعة لبعض المواضيع */
  const ASKQ={
    focus:{q:"شنو أكثر شي يشتتك؟",op:[["📱 التلفون","t:phone"],["💭 أفكاري","t:down"],["🔊 الصوت والمكان","t:place"],["😴 النعاس","t:sleep"],["🤯 ما أفهم الدرس","t:hard"]]},
    fear:{q:"خايف من شنو بالضبط؟",op:[["😟 من أهلي والنتيجة","t:result"],["⏰ ما ألحق المنهج","t:late"],["🧠 أنسى بالقاعة","t:exam"],["📝 الأسئلة صعبة","t:min"]]},
    lazy:{q:"شنو اللي يخليك تأجل أكثر؟",op:[["📱 التلفون","t:phone"],["😩 الملل","t:bored"],["🤷 ما أعرف من وين أبدي","t:start"],["💔 ما عندي رغبة","t:hate"]]},
    down:{q:"تحب نحجي عن شي معين؟",op:[["😟 ضغط البيت","t:home"],["📉 درجاتي","t:fail"],["🫂 أحس وحيد","t:lonely"],["💪 حمّسني","t:motiv"]]},
    late:{q:"شكد باقيلك تقريباً؟",op:[["أسبوع","d:7"],["شهر","d:30"],["3 أشهر","d:90"],["أكثر","d:150"]]},
  };
  const NEG=/(تعبان|حزين|ضايج|ضايق|مضغوط|محبط|زهقان|مكتئب|متضايق|مقهور|خايف)/;

  /* v571: حجي طبيعي — سلام، «عندي مشكلة»، وأسئلة توضيح بدل «ما فهمت» */
  const CATS=[{l:"📚 الدراسة والتركيز",a:"c:study"},{l:"⏰ تنظيم الوقت",a:"c:time"},{l:"📖 مادة معينة",a:"c:subj"},{l:"😟 خوف وضغط",a:"c:feel"},{l:"🏠 البيت والأصدقاء",a:"c:home"},{l:"✍️ شي ثاني",a:"c:other"}];
  const CATO={study:["focus","lazy","memory","hours","start","speed"],time:["plan","late","sleep","phone","crash","goal"],subj:["phys","chem","bio","math","arab","eng","isl","adab"],feel:["fear","down","conf","hate","fail","exam"],home:["home","result","friends","lonely","place","power"]};
  const CATT={study:"تمام، شنو بالضبط بالدراسة؟",time:"زين، شنو بالضبط بالوقت؟",subj:"أي مادة؟",feel:"أفهمك 🤍 شنو أقرب شي لشعورك؟",home:"تدلل، شنو الموضوع؟"};
  const clarify=(t)=>({a:t||"تدلل حبيبي، أنا وياك 🤍\nاحجيلي، مشكلتك تخص شنو؟",id:"clar",op:CATS});
  const TALK=[
    [/(^| )(شلونك|شونك|اشلونك|شخبارك|اخبارك|شلون الحال|كيف حالك|شلون صحتك)( |$)/,()=>({a:["الحمد لله بخير 🌷 وإنت شلونك؟ شلون دراستك اليوم؟","تمام الحمد لله، وإنت شلونك حبيبي؟ درست اليوم؟ 📚","بخير دامك بخير 😄 شلونك إنت؟ وشلون الدراسة؟"][Math.floor(Math.random()*3)],id:"talk",op:[{l:"😊 زين",a:"m:good"},{l:"😐 عادي",a:"m:ok"},{l:"😔 مو زين",a:"m:bad"}]})],
    [/(^| )(زين وانت|تمام وانت|الحمد لله وانت|بخير وانت|زين الحمد لله|الحمد لله|الحمدلله|بخير|تمام الحمد)( |$)/,()=>({a:"الحمد لله، دوم 🌷\nشتحب نسوي اليوم؟ عندك مشكلة بالدراسة لو تريد أرتبلك يومك؟",id:"talk",op:[{l:"📊 قيّم دراستي",a:"t:stats"},{l:"📅 رتبلي جدول",a:"plan"},{l:"💪 حمّسني",a:"t:motiv"}]})],
    [/(^| )(صباح الخير|صباحو|صباح النور|صباح)( |$)/,()=>({a:"صباح النور والسرور ☀️\nالصبح أحسن وقت للمواد الصعبة. شنو ناوي تدرس اليوم؟",id:"talk",op:[{l:"📅 رتبلي جدول",a:"plan"},{l:"🧭 من وين أبدي؟",a:"t:start"}]})],
    [/(^| )(مساء الخير|مساء النور|مساء)( |$)/,()=>({a:"مساء النور 🌙\nشلون كان يومك؟ درست زين اليوم؟",id:"talk",op:[{l:"📊 قيّم دراستي",a:"t:stats"},{l:"😔 تعبان",a:"t:down"}]})],
    [/(^| )(تصبح علي خير|تصبحون علي خير|اروح انام|رايح انام|راح انام|نعسان اريد انام)( |$)/,()=>({a:"وإنت من أهل الخير 🌙\nنوم الهنا، النوم يثبّت اللي درسته. باجر نكمل بقوة 💪",id:"talk"})],
    [/(^| )(باي|مع السلامه|سلام عليكم وداعا|اشوفك|يلا باي|في امان الله)( |$)/,()=>({a:"بأمان الله حبيبي 🤍 ارجعلي أي وقت تحتاجني. بالتوفيق!",id:"talk"})],
    [/(^| )(احبك|حبيبي استاذ|انت احسن استاذ|انت رهيب|عاشت ايدك استاذ|يا سلام عليك)( |$)/,()=>({a:"تسلم حبيبي، وإنت الأحسن 🤍\nفرحتي الحقيقية لما أشوفك تنجح. يلا خلّينا نشتغل 💪",id:"talk",op:[{l:"📊 قيّم دراستي",a:"t:stats"},{l:"📅 رتبلي جدول",a:"plan"}]})],
    [/(^| )(شنو اسمك|اسمك شنو|منو سواك|منو صنعك)( |$)/,()=>({a:"آني أستاذ بصمة 🧑‍🏫، فريق تطبيق بصمة رتّبني حتى أساعد طلاب السادس بالدراسة والتنظيم والضغط.\nشلون أكدر أساعدك؟",id:"talk",op:CATS})],
    [/(^| )(عندي مشكله|عندي مشاكل|عندي سؤال|ممكن اسالك|اريد اسالك|اريد نصيحه|انصحني|ساعدني|محتاج مساعده|اريد مساعده|استاذ ساعدني|ممكن تساعدني|اريد احجي|اريد احجيلك|عندي شي)( |$)/,()=>clarify()],
    [/^ *(استاذ|يا استاذ|استاذي|اسمعني|هلو استاذ) *$/,()=>({a:"نعم حبيبي، أسمعك 👂\nاحجيلي شنو بخاطرك.",id:"talk",op:CATS})],
    [/^ *(اي|ايي|نعم|ايه|اكيد|صح) *$/,()=>({a:"زين 👌 احجيلي أكثر حتى أفهمك، أو اختار:",id:"talk",op:CATS})],
    [/^ *(لا|كلا|لا شكرا|ماكو شي|لا ماكو) *$/,()=>({a:"تمام حبيبي 🙂 إذا احتاجيت أي شي أنا هنا.",id:"talk"})],
  ];
  const MOOD={good:{a:"الله يديمها 😄 خلّي هالمزاج يتحول لساعات دراسة! شتريد نسوي؟",op:[{l:"📊 قيّم دراستي",a:"t:stats"},{l:"📅 رتبلي جدول",a:"plan"},{l:"🎯 هدف اليوم",a:"t:goal"}]},ok:{a:"عادي يعني ماشي الحال 🙂 خلّي نخلي يومك أحسن: شنو مضايقك شوية؟",op:CATS},bad:{a:"سلامتك حبيبي 🤍 شنو اللي مضايقك؟ احجيلي.",op:[{l:"😩 تعبان من الدراسة",a:"t:down"},{l:"😟 خايف",a:"t:fear"},{l:"🏠 مشاكل بالبيت",a:"t:home"},{l:"📉 درجاتي",a:"t:fail"},{l:"✍️ شي ثاني",a:"c:other"}]}};
  function talk(x){ const n=" "+NORM(x).replace(/[؟?!.,،]/g," ").replace(/\s+/g," ").trim()+" "; for(const [re,f] of TALK){ if(re.test(n)) return f(); } return null; }
  function smart(x){ const n=" "+NORM(x)+" ";
    if(/(احصاي|احصائ|شكد درست|كم درست|مستواي|تقدمي|ساعاتي|قيمني|قيمي|دراستي اليوم|شلون دراستي|شوف دراستي)/.test(n)) return statsAns();
    let m=n.match(/باقي\s*(\d+)\s*(يوم|ايام|اسبوع|اسابيع|شهر|اشهر)/); if(m){ const k=/اسب/.test(m[2])?7:/شهر/.test(m[2])?30:1; return daysEval(+m[1]*k); }
    m=n.match(/(\d+(?:\.\d+)?)\s*(ساعه|ساعات|ساع)/); if(m&&/(كافي|يكفي|زين|قليل|هواي|ادرس|اقرا|باليوم|يوميا)/.test(n)) return hoursEval(+m[1]);
    if(FLOW&&FLOW.type==="plan"&&FLOW.step==="h"){ const k=n.match(/(\d+)/); if(k) return planStep(k[1]); }
    return null; }
  function decorate(r,x){ if(r.risk||r.op) return r; if(r.id==="hi"){ r.op=CATS; return r; } const n=" "+NORM(x)+" ";
    SEEN[r.id]=(SEEN[r.id]||0)+1;
    if(SEEN[r.id]>1&&r.a){ const ls=r.a.split("\n"), bi=ls.map((l,i)=>/^•/.test(l)?i:-1).filter(i=>i>=0); if(bi.length>4){ const B=bi.map(i=>ls[i]), k=(SEEN[r.id]-1)%B.length, R=B.slice(k).concat(B.slice(0,k)).slice(0,4); const out=[]; let put=false; ls.forEach((l,i)=>{ if(bi.indexOf(i)>=0){ if(!put){ out.push(...R); put=true; } } else out.push(l); }); r.a=out.join("\n"); } }
    if(NEG.test(n)&&["down","risk","fear","hi"].indexOf(r.id)<0) r.a="أحس بيك 🤍\n"+r.a;
    if(["focus","lazy","hours","motiv","goal","start"].indexOf(r.id)>=0) r.a+=statLine();
    if(ASKQ[r.id]&&SEEN[r.id]===1){ r.a=r.a.replace("\n\nإذا تريد نصائح زيادة، اكتبلي «زيدني» 👇",""); r.a+="\n\n"+ASKQ[r.id].q; r.op=ASKQ[r.id].op.map(o=>({l:o[0],a:o[1]})); }
    return r; }
  function act(a,label){ if(busy) return; busy=true; H.push({r:"u",x:label}); paint(true); let r;
    if(a==="t:stats") r=statsAns();
    else if(a.indexOf("t:")===0){ const id=a.slice(2), t=KB.find(k=>k.id===id); LAST=id; r={a:t?t.a:"",id,more:MORE[id]?["__more"]:[]}; r=decorate(r,label); }
    else if(a==="plan"){ FLOW=null; r=planStep(); }
    else if(a.indexOf("p:")===0){ const [_,k,v]=a.split(":"); if(k==="save") r=planSave(); else if(k==="re") r=makePlan(true); else if(k==="hrs"){ FLOW.step="h"; r={a:"كم ساعة تريد باليوم؟",id:"plan",op:[3,4,5,6,7,8].map(x=>({l:x+" ساعات",a:"p:h:"+x}))}; } else r=planStep(v,label); }
    else if(a.indexOf("d:")===0) r=daysEval(+a.slice(2));
    else if(a.indexOf("c:")===0){ const c=a.slice(2); if(c==="other") r={a:"تدلل 🙂 اكتبلي بالتفصيل شنو صاير وياك، وكلما توضح أكثر أفهمك أحسن.",id:"clar"}; else r={a:CATT[c],id:"clar",op:CATO[c].filter(k=>TT[k]).map(k=>({l:TT[k],a:k==="plan"?"plan":"t:"+k}))}; }
    else if(a.indexOf("m:")===0){ const M=MOOD[a.slice(2)]; r={a:M.a,id:"talk",op:M.op}; }
    else if(a==="open:plan"){ busy=false; H.pop(); paint(); const p=$("askPg"); if(p) p.remove(); window.bsmPlanOpen&&window.bsmPlanOpen(); return; }
    setTimeout(()=>{ H.push({r:"a",x:r.a,more:r.more||[],op:r.op||null}); save(); busy=false; paint(); },320); }
  function send(x){ x=String(x||"").trim(); if(busy||x.length<2) return;
    if(window.bsmPromo&&window.bsmPromo(x)){ window.toast&&window.toast("🚫 ممنوع الروابط واليوزرات"); return; }
    busy=true; const T=$("askT"); if(T){ T.value=""; T.style.height=""; }
    H.push({r:"u",x}); paint(true); let r=smart(x); if(!r){ const pl=answer(x); const tk=["none","hi","thx","who"].indexOf(pl.id)>=0?talk(x):null; r=tk?tk:(pl.id==="plan")?(FLOW=null,planStep()):decorate(pl,x); }
    try{ const F0=FS(), nm=F0&&F0.user&&String(F0.user.name||"").trim().split(/\s+/)[0]; if(nm&&!r.risk&&["hi","thx","talk","clar","none","plan","stats","days"].indexOf(r.id)<0&&Math.random()<.45&&/^[\u0600-\u06FF]{2,14}$/.test(nm)) r.a=["تدلل "+nm+" 🌷\n","هلا "+nm+"، ","أبشر "+nm+" 💛\n"][Math.floor(Math.random()*3)]+r.a; }catch(e){}
    if(r.fu) r.more=["__more"].concat(r.more||[]);
    setTimeout(()=>{ H.push({r:"a",x:r.a,more:r.more||[],op:r.op||null}); save(); busy=false; paint();
      const F=FS(); if(F&&F.user&&F.db) try{ F.addDoc(F.collection(F.db,"ask"),{uid:F.user.id,n:String(F.user.name||"طالب").slice(0,30),q:x.slice(0,600),a:r.id,t:Date.now(),risk:!!r.risk}).catch(()=>{}); }catch(e){} },280+Math.random()*220); }
  function topic(id){ if(id==="plan"){ act("plan",TT.plan); return; } act("t:"+id,TT[id]); return;
    if(busy||!TT[id]) return; busy=true; H.push({r:"u",x:TT[id]}); paint(true); const t=KB.find(k=>k.id===id); LAST=id;
    setTimeout(()=>{ H.push({r:"a",x:t.a,more:MORE[id]?["__more"]:[]}); save(); busy=false; paint(); },500); }
  window.bsmAskOpen=open;
  function tile(){ try{ if(document.querySelector(".askT")) return; const g=document.querySelector("#vHome .hm-grid"); if(!g) return;
    const b=document.createElement("button"); b.type="button"; b.className="hm-t askT"; b.innerHTML='<span class="hm-ti" style="padding:0;overflow:hidden;position:relative">'+AVI+'</span><span>استشر أستاذ بصمة</span>';
    b.addEventListener("click",e=>{ e.stopPropagation(); open(); }); const pl=g.querySelector(".plnT"); if(pl) pl.before(b); else g.appendChild(b); }catch(e){} }
  setTimeout(tile,1500); setInterval(tile,5000);

  /* الأدمن: آخر الأسئلة */
  window.bsmAskAdmin=async(page,back)=>{ const F=FS();
    page.innerHTML='<div class="ah"><button class="ab" id="akB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>🧑‍🏫 أسئلة أستاذ بصمة</h2><small>آخر 60 سؤال</small></div></div><div id="akL"><div class="em">جاري التحميل…</div></div>';
    page.querySelector("#akB").onclick=back;
    let L=[]; try{ const sn=await F.getDocs(F.query(F.collection(F.db,"ask"),F.orderBy("t","desc"),F.limit(60))); sn.forEach(d=>L.push(d.data())); }
    catch(e){ $("akL").innerHTML='<div class="em">تعذّر التحميل — انشر قواعد Firebase الجديدة والـ Worker v24</div>'; return; }
    const when=t=>{ const d=new Date(t); return d.getDate()+"/"+(d.getMonth()+1)+" "+d.getHours()+":"+String(d.getMinutes()).padStart(2,"0"); };
    $("akL").innerHTML=L.length?L.map(r=>'<div class="rp"'+(r.risk?' style="border:1.5px solid #ef4444"':'')+'><div class="t"><b>'+esc(r.n||"طالب")+(r.risk?' <span class="w">⚠️ يحتاج انتباه</span>':'')+'</b><small>'+when(r.t||0)+'</small></div><p>'+esc(r.q)+'</p><small style="display:block;line-height:1.7;color:#bbb">'+(String(r.a||"").length<10?(r.a==="none"?"❓ ما لكى جواب — ضيفه للأجوبة الجاهزة":"✅ انجاوب: "+esc(TT[r.a]||r.a)):fmt(String(r.a||"").slice(0,600)))+'</small>'+(r.uid?'<div class="a" style="margin-top:8px"><button data-pf="'+esc(r.uid)+'">ملفه</button></div>':'')+'</div>').join(""):'<div class="em" style="padding:20px">بعد ما أحد سأل</div>';
    page.querySelectorAll("[data-pf]").forEach(b=>b.onclick=()=>{ const p=$("admPg"); if(p) p.remove(); window.bsmOpenPf&&window.bsmOpenPf(b.dataset.pf); });
  };
})();

/* v564: 📅 جدولي الأسبوعي — الطالب يرتب مهام كل يوم (بوقت أو بساعات)، يأشر «تم الإنجاز»، والتطبيق يذكّره يومياً */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const K="bsm_plan_v1", DN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"], ORD=[6,0,1,2,3,4,5];
  const SUBS=[["إسلامية","#34d399"],["عربي","#f59e0b"],["إنكليزي","#60a5fa"],["رياضيات","#f472b6"],["فيزياء","#a78bfa"],["كيمياء","#22d3ee"],["أحياء","#4ade80"],["أخرى","#d4d4d4"]];
  const col=s=>(SUBS.find(x=>x[0]===s)||SUBS[7])[1];
  const dk=d=>{ const x=new Date(d); return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"); };
  let P; function load(){ try{ P=JSON.parse(localStorage.getItem(K)||"null"); }catch(e){ P=null; } if(!P||typeof P!=="object") P={}; P.d=P.d||{}; for(let i=0;i<7;i++) P.d[i]=Array.isArray(P.d[i])?P.d[i]:[]; P.done=P.done||{}; if(P.rem==null) P.rem="16:00"; if(P.on==null) P.on=true; P.t=P.t||0; }
  load();
  let upT=0; function save(sync){ P.t=Date.now(); const k=Object.keys(P.done).sort(); while(k.length>40) delete P.done[k.shift()]; try{ localStorage.setItem(K,JSON.stringify(P)); }catch(e){} sched(); badge();
    if(sync!==false){ clearTimeout(upT); upT=setTimeout(async()=>{ const F=FS(); if(!F||!F.user) return; try{ await F.setDoc(F.doc(F.db,"plan",F.user.id),{j:JSON.stringify(P).slice(0,60000),t:P.t}); }catch(e){} },1500); } }
  async function pull(){ const F=FS(); if(!F||!F.user) return; try{ const s=await F.getDoc(F.doc(F.db,"plan",F.user.id)); if(!s.exists()) return; const r=s.data(); if((+r.t||0)>P.t){ const o=JSON.parse(r.j); if(o&&o.d){ localStorage.setItem(K,JSON.stringify(o)); load(); sched(); badge(); if($("plnPg")) paint(); } } }catch(e){} }
  const today=()=>new Date().getDay(), doneT=()=>P.done[dk(Date.now())]||[];
  const tasks=w=>P.d[w].slice().sort((a,b)=>(a.tm||"99").localeCompare(b.tm||"99"));
  const meta=t=>[t.tm?"⏰ "+t.tm:"",t.h?"⏳ "+(t.h%1?t.h:t.h)+" "+(t.h===1?"ساعة":t.h===2?"ساعتين":t.h<=10&&t.h%1===0?"ساعات":"ساعة"):""].filter(Boolean).join(" · ");
  /* ===== التذكيرات (تطبيق الأندرويد) ===== */
  function sched(){ const N=window.BasmaNative; if(!N||!N.scheduleNotify) return; if(window.bsmUnlOk&&!window.bsmUnlOk()){ try{ for(let i=40;i<90;i++) N.cancelNotify(i); }catch(e){} return; }
    try{ for(let i=40;i<90;i++) N.cancelNotify(i); }catch(e){}
    const now=Date.now(); let tid=50;
    for(let i=0;i<7;i++){ const d=new Date(); d.setDate(d.getDate()+i); const w=d.getDay(), L=P.d[w]; if(!L.length) continue;
      const dn=i===0?doneT():[], left=L.filter(t=>dn.indexOf(t.id)<0);
      if(P.on&&left.length){ const [h,m]=(P.rem||"16:00").split(":").map(Number); const at=new Date(d); at.setHours(h,m,0,0);
        const subs=[...new Set(left.map(t=>t.s))].slice(0,4).join("، ");
        if(at.getTime()>now+30000) try{ N.scheduleNotify(40+i,"📅 مهام اليوم من جدولك","عندك "+(left.length===1?"مهمة وحدة":left.length+" مهام")+" اليوم: "+subs+". يلا نكملها 💪",at.getTime()-now); }catch(e){}
        if(i===0){ const ev=new Date(d); ev.setHours(21,30,0,0); if(ev.getTime()>now+30000&&at.getTime()<ev.getTime()) try{ N.scheduleNotify(47,"⏳ باقي شوية من جدول اليوم","باقيلك "+(left.length===1?"مهمة وحدة":left.length+" مهام")+". خلّصها وأشّر «تم الإنجاز» ✅",ev.getTime()-now); }catch(e){} } }
      if(i<2) for(const t of left){ if(!t.tm||tid>=90) continue; const [h,m]=t.tm.split(":").map(Number); const at=new Date(d); at.setHours(h,m,0,0); if(at.getTime()>now+30000){ try{ N.scheduleNotify(tid++,"⏰ هسة وقت "+t.s,(t.x||"مهمتك من الجدول")+(t.h?" · "+meta({h:t.h}).replace("⏳ ",""):""),at.getTime()-now); }catch(e){} } }
    } }
  /* ===== الواجهة ===== */
  const st=document.createElement("style"); st.textContent=`
#plnPg{position:fixed;inset:0;z-index:80;background:#000;color:#fff;display:flex;flex-direction:column}
#plnPg .h{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 10px}
#plnPg .h button{width:42px;height:42px;border-radius:50%;border:0;background:#ffffff12;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px}#plnPg .h svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2}
#plnPg .h b{display:block;font-size:19px;font-weight:800}#plnPg .h small{display:block;font-size:12.5px;color:#9a9a9a}
#plnPg .bd{flex:1;overflow:auto;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 100px)}
#plnPg .dy{display:flex;gap:6px;overflow-x:auto;padding:4px 0 12px;scrollbar-width:none}#plnPg .dy::-webkit-scrollbar{display:none}
#plnPg .dy button{flex:1 0 auto;min-width:62px;border:1.5px solid #222;background:#0e0e0e;color:#bbb;border-radius:16px;padding:9px 6px 8px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
#plnPg .dy button .q{display:block;width:auto;height:auto;background:none;font-size:11px;color:#777;font-weight:600}#plnPg .dy button.t{border-color:#F5C54288;color:#FFD86B}#plnPg .dy button.on{background:#F5C542;border-color:#F5C542;color:#111}#plnPg .dy button.on .q{color:#3a2c00}
#plnPg .sm{background:linear-gradient(135deg,#2a2000,#121212 75%);border:1.5px solid #F5C54244;border-radius:20px;padding:14px 16px;margin-bottom:14px}
#plnPg .sm{text-align:right}#plnPg .sm b{font-size:16px}#plnPg .sm small{display:block;color:#bbb;font-size:12.5px;margin-top:3px}#plnPg .br{height:9px;border-radius:9px;background:#ffffff14;margin-top:10px;overflow:hidden}#plnPg .br i{display:block;height:100%;background:#F5C542;border-radius:9px;transition:width .4s}
#plnPg .tk{display:flex;align-items:center;gap:12px;background:#111;border:1px solid #ffffff10;border-radius:18px;padding:12px 12px;margin-bottom:9px}
#plnPg .tk .c{width:30px;height:30px;flex:none;border-radius:50%;border:2px solid #555;background:transparent;color:#111;font-size:16px;font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
#plnPg .tk.ok .c{background:#22c55e;border-color:#22c55e;color:#fff}#plnPg .tk.ok .x{text-decoration:line-through;color:#777}
#plnPg .tk .m{flex:1;min-width:0;cursor:pointer;text-align:right}#plnPg .tk .s{display:inline-block;font-size:11.5px;font-weight:800;border-radius:8px;padding:2px 8px;color:#111}#plnPg .tk .x{display:block;margin-top:5px;font-size:15px;line-height:1.5;word-break:break-word}#plnPg .tk small{display:block;margin-top:3px;font-size:12px;color:#999}
#plnPg .tk .dn{border:0;border-radius:12px;padding:9px 11px;font:inherit;font-size:12.5px;font-weight:800;background:#F5C542;color:#111;cursor:pointer;white-space:nowrap}
#plnPg .em{text-align:center;color:#999;padding:26px 10px;line-height:1.8;font-size:14px}#plnPg .em b{display:block;font-size:40px;margin-bottom:6px}
#plnPg .gh{border:1.5px dashed #F5C54266;background:transparent;color:#FFD86B;border-radius:16px;padding:12px;width:100%;font:inherit;font-weight:800;font-size:14px;cursor:pointer;margin-top:6px}
#plnPg .rm{display:flex;align-items:center;gap:10px;background:#0e0e0e;border:1px solid #ffffff10;border-radius:16px;padding:12px 14px;margin-top:16px;font-size:14px}#plnPg .rm input[type=time]{background:#1a1a1a;border:1px solid #333;border-radius:10px;color:#fff;font:inherit;padding:6px 8px;color-scheme:dark}
#plnPg .sw{width:46px;height:26px;border-radius:26px;background:#333;position:relative;border:0;cursor:pointer;flex:none}#plnPg .sw:after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}#plnPg .sw.on{background:#F5C542}#plnPg .sw.on:after{right:23px}
#plnPg .fab{position:absolute;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);border:0;border-radius:18px;padding:15px;background:#F5C542;color:#111;font:inherit;font-size:16px;font-weight:800;cursor:pointer}
#plnS{position:fixed;inset:0;z-index:96;background:rgba(0,0,0,.82);display:flex;align-items:flex-end;justify-content:center}
#plnS .b{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#121212;border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom,0px) + 18px);color:#fff}
#plnS h3{margin:0 0 12px;font-size:18px;color:#FFD86B}#plnS label{display:block;margin:14px 0 7px;font-size:13px;color:#aaa;font-weight:700}
#plnS .ch{display:flex;flex-wrap:wrap;gap:7px}#plnS .ch button{border:1.5px solid #2a2a2a;background:#0b0b0b;color:#ddd;border-radius:12px;padding:8px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}#plnS .ch button.on{background:#F5C542;border-color:#F5C542;color:#111}
#plnS input[type=text]{width:100%;box-sizing:border-box;border-radius:14px;border:1.5px solid #2a2a2a;background:#0b0b0b;color:#fff;font:inherit;font-size:15px;padding:12px}
#plnS .tg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}#plnS .tg button{border:1.5px solid #2a2a2a;background:#0b0b0b;color:#ddd;border-radius:12px;padding:10px 4px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}#plnS .tg button.on{background:#F5C542;border-color:#F5C542;color:#111}
#plnS input[type=time]{width:100%;box-sizing:border-box;border-radius:14px;border:1.5px solid #2a2a2a;background:#0b0b0b;color:#fff;font:inherit;font-size:16px;padding:11px;color-scheme:dark}
#plnS .hs{display:flex;align-items:center;justify-content:center;gap:18px}#plnS .hs button{width:46px;height:46px;border-radius:50%;border:0;background:#222;color:#fff;font-size:22px;cursor:pointer}#plnS .hs b{font-size:22px;min-width:90px;text-align:center}
#plnS .ac{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:20px}#plnS .ac button{border:0;border-radius:15px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;background:#222;color:#ddd}#plnS .ac .sv{background:#F5C542;color:#111}#plnS .del{width:100%;margin-top:8px;border:0;background:transparent;color:#f87171;font:inherit;font-weight:700;padding:10px;cursor:pointer}
#plnCf{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.7);pointer-events:none;animation:plF 2.4s forwards}#plnCf div{background:#121212;border:2px solid #F5C542;border-radius:26px;padding:26px 30px;text-align:center}#plnCf b{display:block;font-size:46px}#plnCf span{display:block;margin-top:8px;font-size:18px;font-weight:800;color:#FFD86B}@keyframes plF{0%{opacity:0}10%,80%{opacity:1}100%{opacity:0}}
.plnT .hm-ti{position:relative}.plnT em{position:absolute;top:-5px;left:-5px;min-width:19px;height:19px;border-radius:10px;background:#ef4444;color:#fff;font-size:11px;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 4px}`;
  document.head.appendChild(st);
  let sel=today();
  function open(){ if(window.bsmUnlOk&&!window.bsmUnlOk()){ window.bsmUnlOpen&&window.bsmUnlOpen(open); return; } openIn(); }
  function openIn(){ let p=$("plnPg"); if(p) p.remove(); p=document.createElement("div"); p.id="plnPg"; document.body.appendChild(p); sel=today();
    const close=()=>{ const x=$("plnPg"); if(x) x.remove(); }; try{ window.subOpen&&window.subOpen(p,close); }catch(e){} paint(); pull(); }
  function paint(){ const p=$("plnPg"); if(!p) return; const tw=today(), isT=sel===tw, L=tasks(sel), dn=isT?doneT():[];
    const tot=P.d[tw].length, ok=P.d[tw].filter(t=>doneT().indexOf(t.id)>=0).length, any=ORD.some(w=>P.d[w].length);
    p.innerHTML='<div class="h"><button id="plB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><b>📅 جدولي الأسبوعي</b><small>رتّب مهامك وأشّر عليها من تخلصها</small></div></div><div class="bd">'
      +'<div class="dy">'+ORD.map(w=>'<button data-w="'+w+'" class="'+(w===sel?"on ":"")+(w===tw?"t":"")+'">'+DN[w].replace("ال","")+'<span class="q">'+(w===tw?"اليوم":P.d[w].length?(P.d[w].length===1?"مهمة":P.d[w].length+" مهام"):"—")+'</span></button>').join("")+'</div>'
      +(any?'<div class="sm"><b>'+(tot?(ok===tot?"🎉 خلصت كل مهام اليوم!":"اليوم: خلصت "+ok+" من "+tot):"اليوم ما عندك مهام")+'</b><small>'+(tot&&ok<tot?"باقيلك "+(tot-ok)+" "+((tot-ok)===1?"مهمة":"مهام")+"، كمّلها 💪":"")+'</small><div class="br"><i style="width:'+(tot?Math.round(ok/tot*100):0)+'%"></i></div></div>':'')
      +(L.length?L.map(t=>{ const d=dn.indexOf(t.id)>=0; return '<div class="tk'+(d?" ok":"")+'"><button class="c" data-c="'+t.id+'"'+(isT?'':' disabled style="opacity:.35"')+' aria-label="تم">'+(d?"✓":"")+'</button><div class="m" data-e="'+t.id+'"><span class="s" style="background:'+col(t.s)+'">'+esc(t.s)+'</span>'+(t.x?'<span class="x">'+esc(t.x)+'</span>':'')+(meta(t)?'<small>'+meta(t)+'</small>':'')+'</div>'+(isT&&!d?'<button class="dn" data-c="'+t.id+'">تم الإنجاز ✅</button>':'')+'</div>'; }).join("")
        :'<div class="em"><b>📝</b>'+(any?"ما عندك مهام يوم "+DN[sel]+".<br>دوس «＋ أضف مهمة» وضيف.":"بعدك ما رتبت جدولك.<br>ضيف مهامك لكل يوم، بوقت محدد أو بعدد ساعات، وأشّر عليها من تخلصها.")+'</div>'+(any?'':'<button class="gh" id="plSug">✨ سوّيلي جدول مقترح وأعدله</button>'))
      +'<div class="rm"><span style="flex:1">🔔 ذكّرني يومياً بمهام اليوم</span><input type="time" id="plRm" value="'+esc(P.rem)+'"'+(P.on?'':' disabled')+'><button class="sw'+(P.on?" on":"")+'" id="plOn" aria-label="تشغيل التذكير"></button></div>'
      +(window.BasmaNative&&window.BasmaNative.scheduleNotify?'':'<small style="display:block;margin-top:8px;color:#777;font-size:12px;text-align:center">التذكيرات تشتغل بتطبيق بصمة من Google Play</small>')
      +'</div><button class="fab" id="plAdd">＋ أضف مهمة ليوم '+DN[sel]+'</button>';
    $("plB").onclick=()=>{ if(history.state&&history.state.sub){ try{ history.back(); return; }catch(e){} } p.remove(); };
    p.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{ sel=+b.dataset.w; paint(); });
    p.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>toggle(b.dataset.c));
    p.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>edit(b.dataset.e));
    $("plAdd").onclick=()=>edit(null);
    if($("plSug")) $("plSug").onclick=suggest;
    $("plOn").onclick=()=>{ P.on=!P.on; save(); paint(); };
    $("plRm").onchange=e=>{ if(e.target.value){ P.rem=e.target.value; save(); window.toast&&window.toast("🔔 راح نذكرك يومياً الساعة "+P.rem); } };
  }
  function toggle(id){ const k=dk(Date.now()), a=P.done[k]=P.done[k]||[], i=a.indexOf(id);
    if(i>=0) a.splice(i,1); else { a.push(id); try{ navigator.vibrate&&navigator.vibrate(40); }catch(e){}
      const tw=today(), all=P.d[tw].every(t=>a.indexOf(t.id)>=0);
      const c=document.createElement("div"); c.id="plnCf"; c.innerHTML='<div><b>'+(all?"🏆":"✅")+'</b><span>'+(all?"خلصت كل مهام اليوم! عاشت إيدك":"تم الإنجاز! كمّل")+'</span></div>'; const o=$("plnCf"); if(o) o.remove(); document.body.appendChild(c); setTimeout(()=>c.remove(),2500);
      if(all){ try{ window.BasmaNative&&window.BasmaNative.cancelNotify(47); }catch(e){} } }
    save(); paint(); }
  function edit(id){ let t=null, w0=sel; if(id){ for(let w=0;w<7;w++){ const f=P.d[w].find(x=>x.id===id); if(f){ t=f; w0=w; break; } } }
    let s=t?t.s:"", x=t?t.x||"":"", mode=t?(t.tm?"tm":t.h?"h":"n"):"h", tm=t&&t.tm||"16:00", h=t&&t.h||2, days=new Set(t?[w0]:[sel]);
    const w=document.createElement("div"); w.id="plnS"; w.onclick=e=>{ if(e.target===w) w.remove(); }; document.body.appendChild(w);
    function draw(){ w.innerHTML='<div class="b"><h3>'+(t?"✏️ عدّل المهمة":"＋ مهمة جديدة")+'</h3>'
      +'<label>المادة</label><div class="ch">'+SUBS.map(a=>'<button data-s="'+a[0]+'" class="'+(s===a[0]?"on":"")+'">'+a[0]+'</button>').join("")+'</div>'
      +'<label>شنو تدرس؟ (اختياري)</label><input type="text" id="plX" maxlength="80" placeholder="مثلاً: الفصل الثاني، ص 20 لـ 35" value="'+esc(x)+'">'
      +'<label>الوقت</label><div class="tg"><button data-m="h" class="'+(mode==="h"?"on":"")+'">⏳ بالساعات</button><button data-m="tm" class="'+(mode==="tm"?"on":"")+'">⏰ بوقت محدد</button><button data-m="n" class="'+(mode==="n"?"on":"")+'">بدون</button></div>'
      +(mode==="h"?'<div class="hs" style="margin-top:12px"><button id="plHm">−</button><b>'+meta({h}).replace("⏳ ","")+'</b><button id="plHp">+</button></div>':mode==="tm"?'<div style="margin-top:10px"><input type="time" id="plTm" value="'+tm+'"></div><div class="hs" style="margin-top:10px"><button id="plHm">−</button><b style="font-size:16px">'+(h?"لمدة "+meta({h}).replace("⏳ ",""):"بدون مدة")+'</b><button id="plHp">+</button></div>':'')
      +'<label>'+(t?"اليوم":"كرّرها بأيام")+'</label><div class="ch">'+ORD.map(d=>'<button data-d="'+d+'" class="'+(days.has(d)?"on":"")+'">'+DN[d].replace("ال","")+'</button>').join("")+'</div>'
      +'<div class="ac"><button id="plCx">إلغاء</button><button class="sv" id="plSv">'+(t?"حفظ":"أضف")+'</button></div>'+(t?'<button class="del" id="plDel">🗑 احذف المهمة</button>':'')+'</div>';
      w.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{ x=$("plX").value; s=b.dataset.s; draw(); });
      w.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{ x=$("plX").value; if($("plTm")) tm=$("plTm").value||tm; mode=b.dataset.m; if(mode==="tm"&&!t) h=0; if(mode==="h"&&!h) h=2; draw(); });
      w.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{ x=$("plX").value; if($("plTm")) tm=$("plTm").value||tm; const d=+b.dataset.d; if(t){ days=new Set([d]); } else { days.has(d)?days.delete(d):days.add(d); } draw(); });
      const step=v=>{ x=$("plX").value; if($("plTm")) tm=$("plTm").value||tm; h=Math.max(mode==="h"?0.5:0,Math.min(8,Math.round((h+v)*2)/2)); draw(); };
      if($("plHm")) $("plHm").onclick=()=>step(-0.5); if($("plHp")) $("plHp").onclick=()=>step(0.5);
      $("plCx").onclick=()=>w.remove();
      $("plSv").onclick=()=>{ x=$("plX").value.trim().slice(0,80); if($("plTm")) tm=$("plTm").value||tm;
        if(!s){ window.toast&&window.toast("اختار المادة"); return; } if(!days.size){ window.toast&&window.toast("اختار يوم واحد على الأقل"); return; }
        if(window.bsmPromo&&window.bsmPromo(x)){ window.toast&&window.toast("🚫 ممنوع الروابط"); return; }
        const o={s,x,tm:mode==="tm"?tm:"",h:mode==="n"?0:h};
        if(t){ P.d[w0]=P.d[w0].filter(q=>q.id!==t.id); const d=[...days][0]; P.d[d].push(Object.assign({id:t.id},o)); }
        else days.forEach(d=>{ if(P.d[d].length<20) P.d[d].push(Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)},o)); });
        save(); w.remove(); paint(); window.toast&&window.toast(t?"✅ انحفظت":"✅ انضافت للجدول"); };
      if($("plDel")) $("plDel").onclick=()=>{ if(!confirm("تحذف المهمة؟")) return; P.d[w0]=P.d[w0].filter(q=>q.id!==t.id); save(); w.remove(); paint(); };
    }
    draw(); }
  function suggest(){ const sc=["رياضيات","فيزياء","كيمياء","أحياء","عربي","إنكليزي","إسلامية"], id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
    ORD.forEach((w,i)=>{ if(w===5){ P.d[w]=[{id:id(),s:"أخرى",x:"مراجعة الأسبوع وحل أخطاء",tm:"",h:2}]; return; } P.d[w]=[0,1,2].map(k=>({id:id(),s:sc[(i*3+k)%7],x:k===2?"حل أسئلة وزارية":"",tm:"",h:k===2?1:2})); });
    save(); paint(); window.toast&&window.toast("✨ هذا جدول مقترح، دوس على أي مهمة وعدّلها حسبك"); }
  function badge(){ try{ const b=document.querySelector(".plnT"); if(!b) return; const tw=today(), left=P.d[tw].filter(t=>doneT().indexOf(t.id)<0).length; let e=b.querySelector("em"); if(left){ if(!e){ e=document.createElement("em"); b.querySelector(".hm-ti").appendChild(e); } e.textContent=left; } else if(e) e.remove(); }catch(e){} }
  function tile(){ try{ if(document.querySelector(".plnT")) return; const g=document.querySelector("#vHome .hm-grid"); if(!g) return;
    const b=document.createElement("button"); b.type="button"; b.className="hm-t plnT"; b.innerHTML='<span class="hm-ti"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14.5l2 2 4-4"/></svg></span><span>جدولي</span>';
    b.addEventListener("click",e=>{ e.stopPropagation(); open(); }); const a=g.querySelector(".askT"); if(a) a.after(b); else g.appendChild(b); badge(); }catch(e){} }
  window.bsmPlanOpen=open;
  window.bsmPlanSet=(D)=>{ if(window.bsmUnlOk&&!window.bsmUnlOk()){ window.bsmUnlOpen&&window.bsmUnlOpen(()=>{ window.bsmPlanSet(D); openIn(); }); return false; } for(let w=0;w<7;w++) P.d[w]=(D[w]||[]).map(o=>Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7)},o)); save(); return true; };
  setTimeout(()=>{ tile(); sched(); pull(); },1800); setInterval(()=>{ tile(); badge(); },5000);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden){ sched(); badge(); if($("plnPg")) paint(); } });
})();


/* v565: 🔓 فتح «جدولي» — الطالب يجيب 5 طلاب سادس للتطبيق + ينشر ستوري، يرفع الدلائل، والأدمن يقبل */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const LK="bsm_unl_plan", LINK="https://play.google.com/store/apps/details?id=dev.workers.hgjmjdhb.lucky_firefly_19aa.twa";
  const MSG="📚 أنصحك بتطبيق بصمة للسادس الإعدادي: مؤقت دراسة، امتحانات، جدول أسبوعي، دوري ومتصدرين. نزّله مجاناً 👇\n"+LINK;
  const SL=["الطالب 1","الطالب 2","الطالب 3","الطالب 4","الطالب 5","الستوري"];
  let ST=null; try{ ST=localStorage.getItem(LK); }catch(e){}
  window.bsmUnlOk=()=>ST==="ok"||!!(window.bsmMeVer&&window.bsmMeVer());
  async function check(){ const F=FS(); if(!F||!F.user||!F.db) return null; try{ const s=await F.getDoc(F.doc(F.db,"unl",F.user.id)); const d=s.exists()?s.data():null; ST=d?d.st:null; try{ ST==="ok"?localStorage.setItem(LK,"ok"):localStorage.removeItem(LK); }catch(e){} return d; }catch(e){ return undefined; } }
  setTimeout(check,3000);
  const st=document.createElement("style"); st.textContent=`
#unlPg{position:fixed;inset:0;z-index:81;background:#000;color:#fff;display:flex;flex-direction:column}
#unlPg .h{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 10px}
#unlPg .h button{width:42px;height:42px;border-radius:50%;border:0;background:#ffffff12;display:flex;align-items:center;justify-content:center;cursor:pointer}#unlPg .h svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2}
#unlPg .h b{display:block;font-size:19px;font-weight:800}#unlPg .h small{display:block;font-size:12.5px;color:#9a9a9a}
#unlPg .bd{flex:1;overflow:auto;padding:6px 16px calc(env(safe-area-inset-bottom,0px) + 24px)}
#unlPg .hero{text-align:center;padding:10px 6px 16px}#unlPg .hero b{display:block;font-size:46px}#unlPg .hero h3{margin:6px 0;font-size:20px;color:#FFD86B}#unlPg .hero p{margin:0;color:#bbb;font-size:14px;line-height:1.8}
#unlPg .stp{display:flex;gap:12px;align-items:flex-start;background:#111;border:1px solid #ffffff10;border-radius:18px;padding:14px;margin-bottom:10px;text-align:right}
#unlPg .stp em{flex:none;width:32px;height:32px;border-radius:50%;background:#F5C542;color:#111;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center}
#unlPg .stp b{display:block;font-size:15px}#unlPg .stp small{display:block;color:#aaa;font-size:12.5px;line-height:1.7;margin-top:3px}
#unlPg .stp button{margin-top:10px;border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:800;font-size:13.5px;background:#ffffff14;color:#fff;cursor:pointer}
#unlPg .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
#unlPg .sl{position:relative;aspect-ratio:3/4;border-radius:14px;border:1.5px dashed #F5C54266;background:#0d0d0d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#bbb;font-size:12.5px;font-weight:700;cursor:pointer;overflow:hidden;padding:0;font-family:inherit}
#unlPg .sl b{font-size:22px;color:#FFD86B}#unlPg .sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#unlPg .sl span.n{position:absolute;bottom:0;left:0;right:0;background:#000b;color:#fff;font-size:11.5px;padding:4px}
#unlPg .go{width:100%;margin-top:16px;border:0;border-radius:18px;padding:15px;background:#F5C542;color:#111;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#unlPg .go:disabled{opacity:.45}
#unlPg .sx{margin-top:4px;margin-bottom:12px;padding:13px;border-radius:16px;font-size:14px;font-weight:700;text-align:center;line-height:1.7}#unlPg .sx.p{background:#ffffff10;color:#FFD86B}#unlPg .sx.no{background:#2a0f0f;color:#fca5a5}
#admPg .unG{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}#admPg .unG img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;cursor:zoom-in;background:#000}`;
  document.head.appendChild(st);
  function compress(file){ return new Promise((res,rej)=>{ const im=new Image(), u=URL.createObjectURL(file); im.onload=()=>{ try{ const M=900, k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)); const c=document.createElement("canvas"); c.width=Math.round(im.naturalWidth*k); c.height=Math.round(im.naturalHeight*k);
      c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); let q=.62, o=c.toDataURL("image/jpeg",q); while(o.length>130000&&q>.25){ q-=.08; o=c.toDataURL("image/jpeg",q); }
      if(o.length>130000){ const c2=document.createElement("canvas"); c2.width=Math.round(c.width*.7); c2.height=Math.round(c.height*.7); c2.getContext("2d").drawImage(c,0,0,c2.width,c2.height); o=c2.toDataURL("image/jpeg",.45); } res(o); }catch(e){ rej(e); } }; im.onerror=()=>rej(new Error("img")); im.src=u; }); }
  async function share(){ try{ if(navigator.share){ await navigator.share({title:"بصمة",text:MSG}); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
    try{ await navigator.clipboard.writeText(MSG); window.toast&&window.toast("✅ انسخ الرابط، دزه للطلاب"); }catch(e){ prompt("انسخ هذا ودزه:",MSG); } }
  /* صورة ستوري جاهزة 1080×1920 */
  function storyImg(){ return new Promise(res=>{ const c=document.createElement("canvas"); c.width=1080; c.height=1920; const g=c.getContext("2d");
    const bg=g.createRadialGradient(540,620,60,540,760,1100); bg.addColorStop(0,"#4a3600"); bg.addColorStop(.5,"#140e00"); bg.addColorStop(1,"#000"); g.fillStyle=bg; g.fillRect(0,0,1080,1920);
    g.strokeStyle="#C8901C"; g.lineWidth=4; g.strokeRect(50,50,980,1820);
    const gold=(y,h)=>{ const gr=g.createLinearGradient(0,y-h,0,y); gr.addColorStop(0,"#FFF6D5"); gr.addColorStop(.45,"#FFD86B"); gr.addColorStop(.75,"#C8901C"); gr.addColorStop(1,"#FFE7A0"); return gr; };
    const T=(t,y,f,cl)=>{ g.font=f; g.fillStyle=cl; g.textAlign="center"; g.direction="rtl"; g.fillText(t,540,y); };
    const fin=()=>{ T("بصمة",640,"800 150px 'Readex Pro',sans-serif",gold(640,150)); T("تطبيق السادس الإعدادي",740,"600 52px 'Readex Pro',sans-serif","#f3ead0");
      const L=["⏱️  مؤقت دراسة ودوري ومتصدرين","📝  امتحانات وأسئلة وزارية","📅  جدول أسبوعي وتذكير يومي","🧑‍🏫  أستاذ بصمة يساعدك بمشاكلك"]; L.forEach((x,i)=>{ g.fillStyle="#ffffff12"; g.beginPath(); g.roundRect(110,860+i*150,860,118,30); g.fill(); T(x,935+i*150,"600 46px 'Readex Pro',sans-serif","#fff"); });
      g.fillStyle="#F5C542"; g.beginPath(); g.roundRect(150,1520,780,150,75); g.fill(); T("نزّله مجاناً من Google Play",1612,"800 54px 'Readex Pro',sans-serif","#1a1205");
      T("ابحث عن «بصمة»",1760,"600 42px 'Readex Pro',sans-serif","#FFD86B"); c.toBlob(b=>res(b),"image/png"); };
    const im=new Image(); im.onload=()=>{ g.save(); g.beginPath(); g.roundRect(390,210,300,300,70); g.clip(); g.drawImage(im,390,210,300,300); g.restore(); g.strokeStyle="#C8901C"; g.lineWidth=5; g.beginPath(); g.roundRect(390,210,300,300,70); g.stroke(); fin(); }; im.onerror=fin; im.src="icon-512.png"; }); }
  async function story(){ try{ const b=await storyImg(); const f=new File([b],"basma-story.png",{type:"image/png"});
      if(navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f],text:MSG}); return; }catch(e){ if(e&&e.name==="AbortError") return; } }
      const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="basma-story.png"; document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(),500); window.toast&&window.toast("✅ انحفظت صورة الستوري، انشرها"); }
    catch(e){ window.toast&&window.toast("تعذّر تجهيز الصورة"); } }
  window.bsmStoryShare=story;
  let IM=[null,null,null,null,null,null];
  window.bsmUnlOpen=async(after)=>{ let p=$("unlPg"); if(p) p.remove(); p=document.createElement("div"); p.id="unlPg"; document.body.appendChild(p);
    const close=()=>{ const x=$("unlPg"); if(x) x.remove(); }; try{ window.subOpen&&window.subOpen(p,close); }catch(e){}
    p.innerHTML='<div class="h"><button id="unB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><b>🔒 افتح «جدولي»</b><small>جاري التحميل…</small></div></div>';
    $("unB").onclick=()=>{ if(history.state&&history.state.sub){ try{ history.back(); return; }catch(e){} } close(); };
    const d=await check(); if(ST==="ok"){ close(); after&&after(); return; }
    paint(d); };
  function paint(d){ const p=$("unlPg"); if(!p) return; const pend=d&&d.st==="p";
    p.innerHTML='<div class="h"><button id="unB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><b>🔒 افتح «جدولي»</b><small>جدول أسبوعي وتذكير يومي بمهامك</small></div></div><div class="bd">'
      +(pend?'<div class="sx p">⏳ دلائلك وصلت وقيد المراجعة. أول ما تنقبل ينفتحلك «جدولي» 🌟</div>':d&&d.st==="no"?'<div class="sx no">❌ ما انقبلت الدلائل. تأكد إن الصور واضحة وبيها 5 طلاب مختلفين وستوري، وارفعها مرة ثانية</div>':'')
      +'<div class="hero"><b>📅</b><h3>هاي الميزة تنفتح بمساعدتك</h3><p>جيب 5 طلاب سادس لبصمة، وانشر ستوري عن التطبيق، وارفع الدلائل. من تنقبل ينفتحلك «جدولي» للأبد.</p></div>'
      +'<div class="stp"><em>1</em><div style="flex:1"><b>جيب 5 طلاب سادس للتطبيق</b><small>دز الرابط لأصدقائك بالسادس وانصحهم بيه، وخذ سكرين شوت لكل محادثة يبين إنك نصحته.</small><button id="unSh">🔗 دز رابط التطبيق</button></div></div>'
      +'<div class="stp"><em>2</em><div style="flex:1"><b>انشر ستوري عن بصمة</b><small>انشر ستوري بالانستا أو التلي أو الواتساب أو السناب، وخذ سكرين شوت للستوري.</small><button id="unSt">📲 صورة ستوري جاهزة</button></div></div>'
      +'<div class="stp"><em>3</em><div style="flex:1"><b>ارفع الدلائل (6 صور)</b><small>5 صور للطلاب + صورة الستوري</small><div class="gr">'+SL.map((n,i)=>'<button class="sl" data-i="'+i+'"'+(pend?' disabled':'')+'>'+(IM[i]?'<img src="'+IM[i]+'" alt=""><span class="n">'+n+' ✓</span>':'<b>＋</b>'+n)+'</button>').join("")+'</div></div></div>'
      +(pend?'':'<button class="go" id="unGo"'+(IM.every(Boolean)?'':' disabled')+'>📤 أرسل الدلائل ('+IM.filter(Boolean).length+'/6)</button>')+'</div>';
    $("unB").onclick=()=>{ if(history.state&&history.state.sub){ try{ history.back(); return; }catch(e){} } p.remove(); };
    $("unSh").onclick=share; $("unSt").onclick=story;
    p.querySelectorAll(".sl").forEach(b=>b.onclick=()=>pick(+b.dataset.i,d));
    if($("unGo")) $("unGo").onclick=()=>send(d); }
  function pick(i,d){ try{ if(window.BasmaNative&&BasmaNative.isNative&&!BasmaNative.hasPicker){ alert("حدّث تطبيق بصمة من Google Play حتى تكدر ترفع صور"); return; } }catch(e){}
    const inp=document.createElement("input"); inp.type="file"; inp.accept="image/*"; inp.style.cssText="position:fixed;left:-999px;top:0;width:1px;height:1px;opacity:0"; document.body.appendChild(inp); setTimeout(()=>{ try{ inp.remove(); }catch(e){} },120000);
    inp.onchange=async()=>{ const f=inp.files&&inp.files[0]; if(!f) return; try{ IM[i]=await compress(f); }catch(e){ window.toast&&window.toast("تعذّر قراءة الصورة"); } paint(d); }; inp.click(); }
  async function send(d){ const F=FS(); if(!F||!F.user){ window.toast&&window.toast("سجّل دخول أولاً"); return; } if(!IM.every(Boolean)) return;
    const b=$("unGo"); b.disabled=true; b.textContent="جاري الإرسال…";
    try{ const o={imgs:IM.slice(),st:"p",n:String(F.user.name||"طالب").slice(0,30),t:Date.now(),f:"plan"}; await F.setDoc(F.doc(F.db,"unl",F.user.id),o); ST="p"; IM=[null,null,null,null,null,null]; paint(o); window.toast&&window.toast("✅ وصلت دلائلك، راح نراجعها"); }
    catch(e){ b.disabled=false; b.textContent="📤 أرسل الدلائل (6/6)"; alert("تعذّر الإرسال ("+(e&&(e.code||e.message)||"?")+")"); } }
  /* ===== الأدمن ===== */
  window.bsmUnlAdmin=async(page,back)=>{ const F=FS(); let tab="p";
    async function render(){ page.innerHTML='<div class="ah"><button class="ab" id="unAB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>🔓 طلبات فتح «جدولي»</h2><small>جاري التحميل…</small></div></div>';
      page.querySelector("#unAB").onclick=back;
      let L=[]; try{ const sn=await F.getDocs(F.query(F.collection(F.db,"unl"),F.where("st","==",tab),F.limit(40))); sn.forEach(d=>L.push(Object.assign({id:d.id},d.data()))); L.sort((a,b)=>(b.t||0)-(a.t||0)); }
      catch(e){ page.insertAdjacentHTML("beforeend",'<div class="em">تعذّر التحميل — انشر قواعد Firebase الجديدة</div>'); return; }
      const when=t=>{ const d=new Date(t); return d.getDate()+"/"+(d.getMonth()+1)+" "+d.getHours()+":"+String(d.getMinutes()).padStart(2,"0"); };
      page.innerHTML='<div class="ah"><button class="ab" id="unAB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>🔓 طلبات فتح «جدولي»</h2><small>5 طلاب + ستوري</small></div></div>'
        +'<div class="shTb" style="display:flex;gap:8px;margin:12px 0"><button data-t="p" style="flex:1;border:0;border-radius:14px;padding:11px;font:inherit;font-weight:800;'+(tab==="p"?"background:#F5C542;color:#111":"background:#ffffff10;color:#bbb")+'">بانتظار</button><button data-t="ok" style="flex:1;border:0;border-radius:14px;padding:11px;font:inherit;font-weight:800;'+(tab==="ok"?"background:#F5C542;color:#111":"background:#ffffff10;color:#bbb")+'">مقبولين</button></div>'
        +(L.length?L.map(r=>'<div class="rp" data-id="'+esc(r.id)+'"><div class="t"><b>'+esc(r.n||"طالب")+'</b><small>'+when(r.t||0)+'</small></div><div class="unG">'+(r.imgs||[]).map((im,i)=>'<img src="'+esc(im)+'" alt="'+(i<5?"طالب "+(i+1):"ستوري")+'">').join("")+'</div><small style="display:block;margin-top:6px;color:#888">أول 5 صور للطلاب، والأخيرة الستوري</small>'
          +'<div class="a" style="margin-top:10px">'+(r.st==="p"?'<button class="ok" data-ok="'+esc(r.id)+'">✓ اقبل وافتح</button><button data-no="'+esc(r.id)+'">✕ ارفض</button>':'<button data-no="'+esc(r.id)+'">✕ اسحب الميزة</button>')+'</div></div>').join(""):'<div class="em" style="padding:20px">'+(tab==="p"?"ما أكو طلبات جديدة":"بعد ما قبلت أحد")+'</div>');
      page.querySelector("#unAB").onclick=back;
      page.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{ tab=b.dataset.t; render(); });
      page.querySelectorAll(".unG img").forEach(i=>i.onclick=()=>{ const z=document.createElement("div"); z.style.cssText="position:fixed;inset:0;z-index:99;background:#000;display:flex;align-items:center;justify-content:center"; z.innerHTML='<img src="'+i.src+'" style="max-width:100%;max-height:100%">'; z.onclick=()=>z.remove(); document.body.appendChild(z); });
      const set=async(id,v,b)=>{ b.disabled=true; try{ await F.updateDoc(F.doc(F.db,"unl",id),{st:v}); if(v==="ok"&&window.crsPush) try{ window.crsPush(id,"🔓 انفتحلك «جدولي»!","انقبلت دلائلك. رتّب جدولك الأسبوعي هسة 📅"); }catch(e){} render(); }catch(e){ b.disabled=false; alert("تعذّر ("+(e&&(e.code||e.message)||"?")+")"); } };
      page.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>set(b.dataset.ok,"ok",b));
      page.querySelectorAll("[data-no]").forEach(b=>b.onclick=()=>set(b.dataset.no,"no",b));
    }
    render(); };
})();

/* v574: 🎄 ثيم رأس السنة (قوي) — ثلج، زينة معلقة، أضواء، عدّاد لـ 2027، ثلج على الأزرار، ألعاب نارية بليلة رأس السنة.
   ON=true يشغله للكل. للتجربة: localStorage bsm_xmas=1 */
(function(){
  const ON=false;
  let on=ON; try{ localStorage.removeItem("bsm_xmas"); }catch(e){}
  window.bsmXmas=v=>{ try{ localStorage.setItem("bsm_xmas",v?"1":"0"); }catch(e){} location.reload(); };
  if(!on) return;
  const now0=new Date(), YR=now0.getMonth()===11?now0.getFullYear()+1:now0.getFullYear(), NY=new Date(YR,0,1,0,0,0).getTime();
  const st=document.createElement("style"); st.textContent=`
html body{background:radial-gradient(120% 55% at 50% -8%,#3a0b0b 0,#120404 40%,#000 70%) fixed,radial-gradient(90% 40% at 50% 108%,#06210f 0,#000 70%) fixed!important;background-color:#000!important}
#xmSnow{position:fixed;inset:0;z-index:60;pointer-events:none}
.xmLights{position:relative;height:24px;margin:-6px -6px 4px;overflow:hidden;pointer-events:none}
.xmLights:before{content:"";position:absolute;left:-10px;right:-10px;top:2px;height:14px;border-bottom:1.5px solid #4a4a4a;border-radius:0 0 50% 50%/0 0 100% 100%}
.xmLights i{position:absolute;top:10px;width:9px;height:13px;border-radius:50% 50% 45% 45%;animation:xmBl 1.8s infinite}
.xmLights i:before{content:"";position:absolute;top:-3px;left:2.5px;width:4px;height:4px;background:#666;border-radius:1px}
@keyframes xmBl{0%,100%{opacity:1;filter:brightness(1.25)}50%{opacity:.3}}
.nav .xmLights{position:absolute;top:-14px;left:10px;right:10px;margin:0;height:22px}
.xmOrn{position:relative;height:0;pointer-events:none;z-index:2}
.xmOrn span{position:absolute;top:-8px;width:2px;background:#a07a1a;transform-origin:top center;animation:xmSw 3.5s ease-in-out infinite}
.xmOrn span b{position:absolute;bottom:-16px;left:-8px;width:18px;height:18px;border-radius:50%}
.xmOrn span b:before{content:"";position:absolute;top:-4px;left:6px;width:6px;height:5px;background:#d4a017;border-radius:2px}
.xmOrn span b:after{content:"";position:absolute;top:4px;left:4px;width:5px;height:5px;border-radius:50%;background:#fff8}
@keyframes xmSw{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
#xmCard{position:relative;margin:0 0 12px;padding:16px;border-radius:22px;overflow:hidden;background:linear-gradient(125deg,#5a0f0f,#2a0707 45%,#0b2a16);border:1.5px solid #F5C54277;color:#fff;text-align:center}
#xmCard .tt{font-size:13px;color:#f3e3c3;font-weight:700}#xmCard .yr{font-size:44px;font-weight:900;line-height:1.1;margin:2px 0 6px;background:linear-gradient(180deg,#FFF6D5,#FFD86B 40%,#C8901C 75%,#FFE7A0);-webkit-background-clip:text;background-clip:text;color:transparent}
#xmCard .cd{display:flex;justify-content:center;gap:8px;direction:ltr}#xmCard .cd div{min-width:58px;background:#00000055;border:1px solid #F5C54244;border-radius:14px;padding:7px 4px}#xmCard .cd b{display:block;font-size:22px;font-weight:800;color:#fff}#xmCard .cd small{display:block;font-size:11px;color:#e7d6b2}
#xmCard .ms{margin-top:10px;font-size:13px;color:#f7ecd6;line-height:1.7}
#xmCard .x{position:absolute;top:8px;left:10px;width:26px;height:26px;border:0;border-radius:50%;background:#ffffff18;color:#ddd;font-size:13px;cursor:pointer;z-index:3}
#xmCard .tree{position:absolute;bottom:-6px;right:-4px;font-size:54px;opacity:.9}#xmCard .gift{position:absolute;bottom:-4px;left:-2px;font-size:40px;opacity:.9}
.xmCap{position:absolute!important;left:8%!important;width:84%!important;top:-6px!important;height:11px!important;pointer-events:none;z-index:3;display:block!important;fill:#f1f5f9!important;margin:0!important}
.xmHat{position:absolute;width:34px;height:30px;z-index:3;pointer-events:none;transform:rotate(18deg)}
html body .hm-go{position:relative;overflow:visible}
.hm-gh:before{content:"❄ ";color:#9fd8ff}
.hm-fp>svg:not(.xmTree){opacity:0!important}.hm-fp svg.xmTree{position:absolute;left:50%;top:-6px;transform:translateX(-50%);width:240px;height:250px;pointer-events:none}.xmTree .tp{fill:#0b1f12;fill-opacity:.55}.xmTree .gl{fill:none}
.hm-fp .xmTree .bl{fill:#2a2a2a;stroke:#444;stroke-width:.8;transition:fill .4s}.hm-fp .xmTree .bl.on{animation:xmTw 2.2s infinite;stroke:none}.hm-fp .xmTree .bl.nw{animation:xmPop .9s ease-out}
@keyframes xmPop{0%{r:9;opacity:.2}60%{r:6}100%{opacity:1}}
.hm-fp .xmTree .sp{fill:#3a3320;stroke:#6b5a2a;transition:fill .5s}.hm-fp .xmTree.full .sp{fill:#FFD86B;stroke:#fff6}.xmTree.full .st{animation:xmSt 2.6s ease-in-out infinite;transform-origin:120px 22px}.xmTree .gl2{opacity:.25;transition:opacity .6s}.xmTree.full .gl2{opacity:.9}
@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.25}}@keyframes xmSt{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.12);opacity:.85}}
#xmFw{position:fixed;inset:0;z-index:98;pointer-events:none}
#xmNY{position:fixed;inset:0;z-index:97;display:flex;align-items:center;justify-content:center;pointer-events:none}#xmNY div{text-align:center;animation:xmNYa 5s forwards}#xmNY div{background:#000a;border:1.5px solid #F5C54277;border-radius:26px;padding:18px 26px}#xmNY b{display:block;font-size:64px;font-weight:900;background:linear-gradient(180deg,#FFF6D5,#FFD86B 40%,#C8901C);-webkit-background-clip:text;background-clip:text;color:transparent}#xmNY span{font-size:22px;font-weight:800;color:#fff}
@keyframes xmNYa{0%{opacity:0;transform:scale(.6)}12%,80%{opacity:1;transform:scale(1)}100%{opacity:0}}`;
  document.head.appendChild(st);
  const CAP='<svg class="xmCap" viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M0 8 Q10 0 22 6 T48 5 T76 7 T104 4 T132 7 T160 4 T186 6 T200 5 V12 H0Z" fill="#f1f5f9"/></svg>';
  const HAT='<svg class="xmHat" viewBox="0 0 40 34"><path d="M6 26C9 12 18 4 30 6c-3 3-5 8-4 14z" fill="#d42a2a"/><path d="M4 24h26c2 0 2 6 0 6H4c-2 0-2-6 0-6z" fill="#fff"/><circle cx="32" cy="7" r="4.5" fill="#fff"/></svg>';
  const C=["#ef4444","#22c55e","#F5C542","#3b82f6","#f97316","#e879f9"];
  const lights=n=>{ let h=""; for(let i=0;i<n;i++) h+='<i style="right:'+(i*(100/n)+1)+'%;background:'+C[i%6]+';animation-delay:'+(i%3*0.6)+'s"></i>'; return '<div class="xmLights">'+h+'</div>'; };
  const orn=()=>{ const L=[[34,26,"#d61f2c"],[44,16,"#F5C542"],[53,30,"#1f9d4c"],[62,18,"#3b82f6"],[71,24,"#d61f2c"]]; return '<div class="xmOrn">'+L.map((o,i)=>'<span style="right:'+o[0]+'%;height:'+o[1]+'px;animation-delay:'+(i*.4)+'s"><b style="background:radial-gradient(circle at 35% 35%,#fff9,'+o[2]+' 45%,'+o[2]+')"></b></span>').join("")+'</div>'; };
  const pad=n=>String(n).padStart(2,"0");
  function card(){ const c=document.getElementById("xmCard"); if(!c) return; const ms=NY-Date.now(), cd=c.querySelector(".cd");
    if(ms>0&&ms<40*86400000){ const d=Math.floor(ms/86400000), h=Math.floor(ms%86400000/3600000), m=Math.floor(ms%3600000/60000), s2=Math.floor(ms%60000/1000);
      cd.innerHTML=(d?'<div><b>'+d+'</b><small>يوم</small></div>':'')+'<div><b>'+pad(h)+'</b><small>ساعة</small></div><div><b>'+pad(m)+'</b><small>دقيقة</small></div><div><b>'+pad(s2)+'</b><small>ثانية</small></div>'; c.querySelector(".tt").textContent="باقي على السنة الجديدة"; }
    else { cd.innerHTML=""; c.querySelector(".tt").textContent="🎉 كل عام وإنت بخير"; } }
  function treeSvg(){ const L=[[120,62],[104,92],[138,98],[92,126],[122,132],[152,122],[82,160],[110,166],[140,170],[166,156],[72,196],[100,204],[132,206],[160,200],[178,190]], CC=["#ef4444","#22c55e","#F5C542","#3b82f6","#f97316","#e879f9"];
    return '<svg class="xmTree" viewBox="0 0 240 250"><defs><linearGradient id="xmGd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset=".6" stop-color="#E0A526"/><stop offset="1" stop-color="#9a6b10"/></linearGradient><radialGradient id="xmGl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD86B" stop-opacity=".55"/><stop offset="1" stop-color="#FFD86B" stop-opacity="0"/></radialGradient></defs>'
     +'<ellipse class="gl2" cx="120" cy="140" rx="110" ry="105" fill="url(#xmGl)"/>'
     +'<path class="tp" d="M120 34 L150 84 L136 84 L168 128 L150 128 L186 176 L166 176 L204 222 L36 222 L74 176 L54 176 L90 128 L72 128 L104 84 L90 84 Z" stroke="url(#xmGd)" stroke-width="2.4" stroke-linejoin="round"/>'
     +'<path d="M100 92 Q122 104 144 90 M84 136 Q120 154 158 132 M66 184 Q120 206 176 180" fill="none" stroke="#F5C542" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round" opacity=".9"/>'
     +'<rect x="110" y="222" width="20" height="16" rx="2" fill="#6b4410" stroke="#E0A526" stroke-width="1.5"/>'
     +L.map((p,i)=>'<circle class="bl" data-c="'+CC[i%6]+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3?3.4:4.2)+'" style="animation-delay:'+(i%5*0.4)+'s"/>').join("")
     +'<g class="st"><path class="sp" d="M120 10 l4.7 9.6 10.6 1.5 -7.7 7.5 1.8 10.5 -9.4 -5 -9.4 5 1.8 -10.5 -7.7 -7.5 10.6 -1.5z" fill="#FFD86B" stroke="#fff6" stroke-width="1"/></g>'
     +'<g><rect x="56" y="226" width="22" height="16" rx="2" fill="#d61f2c"/><rect x="65" y="226" width="4" height="16" fill="#F5C542"/><rect x="164" y="228" width="20" height="14" rx="2" fill="#1f9d4c"/><rect x="172" y="228" width="4" height="14" fill="#F5C542"/></g></svg>'; }
  let LIT=-1;
  function treeProg(){ try{ const T=document.querySelector(".xmTree"); if(!T) return; let p=0; const C=window.calmData&&window.calmData(), live=!!(C&&(C.run||!C.full));
      if(live&&C.secs){ const el=C.secs-C.left; p=C.mode==="open"?Math.min(1,el/3000):el/C.secs; } else { const gb=document.getElementById("gbar"); p=gb?(parseFloat(gb.style.width)||0)/100:0; }
      p=Math.max(0,Math.min(1,p)); const B=T.querySelectorAll(".bl"), n=Math.round(p*B.length);
      if(n!==LIT){ B.forEach((b,i)=>{ const on=i<n; if(on&&!b.classList.contains("on")){ b.classList.add("on"); b.style.fill=b.dataset.c; if(LIT>=0){ b.classList.add("nw"); setTimeout(()=>b.classList.remove("nw"),950); } } else if(!on&&b.classList.contains("on")){ b.classList.remove("on"); b.style.fill=""; } });
        if(LIT>=0&&n>LIT&&n<B.length){ try{ navigator.vibrate&&navigator.vibrate(30); }catch(e){} }
        if(LIT>=0&&n===B.length&&LIT<B.length) window.toast&&window.toast("🌟 اشتغلت كل كلوبات الشجرة! عاشت إيدك");
        LIT=n; }
      T.classList.toggle("full",p>=1);
    }catch(e){} }
  function decorate(){ try{
    const home=document.getElementById("vHome"); if(!home) return; const top=home.querySelector(".hm-top");
    if(top&&!home.querySelector(".xmLights")) top.insertAdjacentHTML("beforebegin",lights(16)+orn());
    const fp=home.querySelector(".hm-fp"); if(fp&&!fp.querySelector(".xmTree")) fp.insertAdjacentHTML("beforeend",treeSvg());
    const nav=document.querySelector(".nav"); if(nav&&!nav.querySelector(".xmLights")){ if(getComputedStyle(nav).position==="static") nav.style.position="relative"; nav.insertAdjacentHTML("afterbegin",lights(14)); }
    [document.getElementById("hmGo")].forEach(el=>{ if(el&&!el.querySelector(".xmCap")){ if(getComputedStyle(el).position==="static") el.style.position="relative"; el.insertAdjacentHTML("afterbegin",CAP); } });
    document.querySelectorAll(".askT .hm-ti").forEach(t=>{ const p=t.parentNode; if(!p.querySelector(".xmHat")){ p.style.position="relative"; t.insertAdjacentHTML("afterend",HAT); const h=p.querySelector(".xmHat"), r=t.getBoundingClientRect(), pr=p.getBoundingClientRect(); h.style.top=(r.top-pr.top-13)+"px"; h.style.right=(pr.right-r.right-8)+"px"; } });
    const hi=document.getElementById("hmHi"); if(hi&&hi.textContent.indexOf("🎄")<0) hi.textContent="🎄 "+(Date.now()>NY?"سنة سعيدة":"كل عام وإنت بخير");
  }catch(e){} }
  function snow(){ if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return; const c=document.createElement("canvas"); c.id="xmSnow"; document.body.appendChild(c); const g=c.getContext("2d");
    let W,H,dpr=Math.min(2,window.devicePixelRatio||1); const F=[]; function rs(){ W=innerWidth; H=innerHeight; c.width=W*dpr; c.height=H*dpr; c.style.width=W+"px"; c.style.height=H+"px"; g.setTransform(dpr,0,0,dpr,0,0); } rs(); addEventListener("resize",rs);
    const N=Math.min(50,Math.round(innerWidth/8)); for(let i=0;i<N;i++){ const big=i%9===0; F.push({x:Math.random()*W,y:Math.random()*H,r:big?7+Math.random()*5:1+Math.random()*2.4,s:big?.35+Math.random()*.3:.3+Math.random()*.8,w:Math.random()*6.28,o:big?.55:.4+Math.random()*.5,big,a:Math.random()*6.28}); }
    let last=0; function fr(t){ requestAnimationFrame(fr); if(document.hidden||t-last<33) return; last=t; g.clearRect(0,0,W,H);
      for(const f of F){ f.y+=f.s; f.w+=.02; f.x+=Math.sin(f.w)*.4; f.a+=.01; if(f.y>H+12){ f.y=-12; f.x=Math.random()*W; } g.globalAlpha=f.o;
        if(f.big){ g.save(); g.translate(f.x,f.y); g.rotate(f.a); g.strokeStyle="#dff3ff"; g.lineWidth=1.4; for(let k=0;k<6;k++){ g.rotate(1.047); g.beginPath(); g.moveTo(0,0); g.lineTo(0,f.r); g.moveTo(0,f.r*.55); g.lineTo(f.r*.25,f.r*.75); g.moveTo(0,f.r*.55); g.lineTo(-f.r*.25,f.r*.75); g.stroke(); } g.restore(); }
        else { g.fillStyle="#fff"; g.beginPath(); g.arc(f.x,f.y,f.r,0,6.283); g.fill(); } } }
    requestAnimationFrame(fr); }
  /* ألعاب نارية: أول فتح بيوم 1/1، أو لما يدكّ نص الليل والتطبيق مفتوح */
  function fireworks(sec){ if(document.getElementById("xmFw")) return; const c=document.createElement("canvas"); c.id="xmFw"; document.body.appendChild(c); const g=c.getContext("2d"), W=c.width=innerWidth, H=c.height=innerHeight; const P=[]; const end=Date.now()+sec*1000;
    const t=document.createElement("div"); t.id="xmNY"; t.innerHTML='<div><b>'+YR+'</b><span>🎉 سنة سعيدة! كل عام وإنت بخير</span></div>'; document.body.appendChild(t); setTimeout(()=>t.remove(),5200);
    function boom(){ const x=W*(.15+Math.random()*.7), y=H*(.12+Math.random()*.35), col=C[Math.floor(Math.random()*6)]; for(let i=0;i<46;i++){ const a=i/46*6.283, v=1.5+Math.random()*2.6; P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:60+Math.random()*25,col}); } }
    let bt=0; (function fr(){ if(Date.now()>end&&!P.length){ c.remove(); return; } requestAnimationFrame(fr); if(Date.now()<end&&Date.now()-bt>420){ bt=Date.now(); boom(); }
      g.globalCompositeOperation="destination-out"; g.fillStyle="rgba(0,0,0,.22)"; g.fillRect(0,0,W,H); g.globalCompositeOperation="lighter";
      for(let i=P.length-1;i>=0;i--){ const p=P[i]; p.x+=p.vx; p.y+=p.vy; p.vy+=.035; p.vx*=.985; p.l--; if(p.l<=0){ P.splice(i,1); continue; } g.globalAlpha=Math.min(1,p.l/40); g.fillStyle=p.col; g.fillRect(p.x,p.y,2.4,2.4); }
      g.globalCompositeOperation="source-over"; g.globalAlpha=1; })(); }
  window.bsmXmFw=()=>fireworks(7);
  function nyCheck(){ const n=new Date(); if(n.getMonth()===0&&n.getDate()===1){ let k=""; try{ k=localStorage.getItem("bsm_xmfw"); }catch(e){} if(k!==String(YR)){ try{ localStorage.setItem("bsm_xmfw",String(YR)); }catch(e){} fireworks(8); } } }
  const go=()=>{ decorate(); treeProg(); snow(); nyCheck(); setInterval(decorate,3000); setInterval(treeProg,1000); setInterval(nyCheck,30000); };
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>setTimeout(go,1200)); else setTimeout(go,1200);
})();

/* v579: ⏰ منبّه أستاذ بصمة (تصميم جديد) — صوت أستاذ بصمة الحقيقي، قنابل بأصوات قوية، والإيقاف بسؤال رياضيات */
(function(){
  const $=id=>document.getElementById(id);
  const K="bsm_alarm", NID=95, N=()=>window.BasmaNative, TTS="https://basma-push.hgjmjdhb.workers.dev/tts";
  let A; try{ A=JSON.parse(localStorage.getItem(K)||"null"); }catch(e){} if(!A||typeof A!=="object") A={t:"06:30",on:false,bombs:true,next:0,done:0};
  if(!Array.isArray(A.days)) A.days=[0,1,2,3,4,5,6]; if(!A.lv) A.lv=1;
  const sv=()=>{ try{ localStorage.setItem(K,JSON.stringify(A)); }catch(e){} };
  const DN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"], DS=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"], ORD=[6,0,1,2,3,4,5];
  const t12=t=>{ const [h,m]=t.split(":").map(Number); return {h:h%12||12,m:String(m).padStart(2,"0"),ap:h<12?"ص":"م"}; };
  function nextAt(){ const [h,m]=(A.t||"06:30").split(":").map(Number); for(let k=0;k<8;k++){ const d=new Date(); d.setDate(d.getDate()+k); d.setHours(h,m,0,0); if(d.getTime()>Date.now()+5000&&A.days.indexOf(d.getDay())>=0) return d.getTime(); } return 0; }
  function sched(){ const n=N(); try{ n&&n.cancelNotify&&n.cancelNotify(NID); }catch(e){}
    /* v593: الجوال نفسه يعرف الأيام والوقت، فيضبط المنبّه الجاي لوحده حتى لو الطالب ما فتح التطبيق */
    try{ n&&n.setWakePlan&&n.setWakePlan(A.on?A.days.join(""):"", A.on?(A.t||""):""); }catch(e){}
    if(!A.on||!A.days.length){ A.next=0; sv(); return; } A.next=nextAt(); sv(); if(!A.next) return;
    try{ n&&n.scheduleNotify&&n.scheduleNotify(NID,"⏰ أستاذ بصمة: يلا اكعد حبيبي اكعد!","افتحني هسة قبل لا أرمي القنبلة 💣",A.next-Date.now()); }catch(e){} }
  /* ===== صوت أستاذ بصمة (نفس صوت الدروس) + كاش حتى يشتغل بدون نت ===== */
  const LINES={wake:"يلا اكعد حبيبي، اكعد! صار الوقت.",b1:"ما كعدت؟ زين، خذ هاي!",b2:"بعدك نايم؟ يلا اكعد!",b3:"هاي الثالثة! اكعد يا بطل!",b4:"والله ما أوقف لحد ما تكعد!",after:"هسة كعدت؟",wrong:"غلط! ركّز زين.",ask:"حتى أتأكد إنك صاحي، حل هالسؤال.",ok:"صباح الخير يا بطل! يلا اغسل وجهك وابدي يومك."};
  let IQ=null; const iq=async()=>{ if(IQ!==null) return IQ; try{ const j=await fetch(TTS+"/info").then(r=>r.json()); IQ=!!(j&&j.iq); }catch(e){ IQ=false; } return IQ; };
  const vurl=async t=>TTS+"?v=m"+((await iq())?"&d=iq":"")+"&t="+encodeURIComponent(t);
  async function voiceBlob(t){ try{ const u=await vurl(t), c=await caches.open("bsm-alarm-v1"); let r=await c.match(u); if(!r){ const f=await fetch(u); if(!f.ok||!/audio/.test(f.headers.get("content-type")||"")) throw 0; await c.put(u,f.clone()); r=f; } return URL.createObjectURL(await r.blob()); }catch(e){ return null; } }
  function warm(){ if(!A.on) return; Object.values(LINES).forEach(t=>voiceBlob(t)); }
  let AU=null; async function say(key){ const t=LINES[key]||key; try{ if(AU){ AU.pause(); } }catch(e){}
    const b=await voiceBlob(t); if(b){ try{ AU=new Audio(b); AU.volume=1; await AU.play(); return; }catch(e){} }
    try{ const n=N(); if(n&&n.speak){ n.speak("alm",t,"1"); return; } }catch(e){} try{ const u=new SpeechSynthesisUtterance(t); u.lang="ar"; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }
  /* ===== مؤثرات صوتية قوية (تتولّد بالكود) ===== */
  let AC=null, MG=null, REV=null;
  const ac=()=>{ try{ if(!AC){ AC=new (window.AudioContext||window.webkitAudioContext)(); MG=AC.createDynamicsCompressor(); MG.threshold.value=-10; MG.knee.value=6; MG.ratio.value=6; const g=AC.createGain(); g.gain.value=1.4; MG.connect(g).connect(AC.destination);
      const len=AC.sampleRate*2.2, ir=AC.createBuffer(2,len,AC.sampleRate); for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3); } REV=AC.createConvolver(); REV.buffer=ir; const rg=AC.createGain(); rg.gain.value=.35; REV.connect(rg).connect(MG); }
    if(AC.state==="suspended") AC.resume(); }catch(e){} return AC; };
  const noise=(c,sec)=>{ const b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; const s=c.createBufferSource(); s.buffer=b; return s; };
  function sfxBoom(){ const c=ac(); if(!c) return; const t=c.currentTime;
    const n1=noise(c,2.6), lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.setValueAtTime(5000,t); lp.frequency.exponentialRampToValueAtTime(90,t+2.2); const g1=c.createGain(); g1.gain.setValueAtTime(0.0001,t); g1.gain.exponentialRampToValueAtTime(2.2,t+0.012); g1.gain.exponentialRampToValueAtTime(0.0008,t+2.5); n1.connect(lp).connect(g1); g1.connect(MG); g1.connect(REV); n1.start(t);
    const o=c.createOscillator(); o.type="sine"; o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(28,t+1.1); const og=c.createGain(); og.gain.setValueAtTime(2.4,t); og.gain.exponentialRampToValueAtTime(0.001,t+1.4); o.connect(og).connect(MG); o.start(t); o.stop(t+1.5);
    for(let k=0;k<14;k++){ const tt=t+0.15+Math.random()*1.3, cr=noise(c,.05), hp=c.createBiquadFilter(); hp.type="bandpass"; hp.frequency.value=1500+Math.random()*3500; const cg=c.createGain(); cg.gain.setValueAtTime(.9*Math.random(),tt); cg.gain.exponentialRampToValueAtTime(.001,tt+.05); cr.connect(hp).connect(cg).connect(MG); cr.start(tt); } }
  function sfxFuse(sec){ const c=ac(); if(!c) return; const t=c.currentTime, n=noise(c,sec), bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=4200; bp.Q.value=.8; const g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.35,t+.1); g.gain.setValueAtTime(.35,t+sec-.05); g.gain.exponentialRampToValueAtTime(.001,t+sec); const lfo=c.createOscillator(), lg=c.createGain(); lfo.frequency.value=23; lg.gain.value=.18; lfo.connect(lg).connect(g.gain); n.connect(bp).connect(g).connect(MG); n.start(t); lfo.start(t); lfo.stop(t+sec); }
  function sfxBeep(hi){ const c=ac(); if(!c) return; const t=c.currentTime; [hi?1760:1320,hi?2640:1980].forEach((f,i)=>{ const o=c.createOscillator(), g=c.createGain(); o.type=i?"sine":"square"; o.frequency.value=f; g.gain.setValueAtTime(i?.18:.22,t); g.gain.exponentialRampToValueAtTime(.001,t+.18); o.connect(g).connect(MG); o.start(t); o.stop(t+.2); }); }
  function sfxWhoosh(){ const c=ac(); if(!c) return; const t=c.currentTime, n=noise(c,.7), bp=c.createBiquadFilter(); bp.type="bandpass"; bp.Q.value=2; bp.frequency.setValueAtTime(400,t); bp.frequency.exponentialRampToValueAtTime(3000,t+.6); const g=c.createGain(); g.gain.setValueAtTime(.001,t); g.gain.exponentialRampToValueAtTime(.8,t+.3); g.gain.exponentialRampToValueAtTime(.001,t+.7); n.connect(bp).connect(g).connect(MG); n.start(t); }
  function sfxBell(){ const c=ac(); if(!c) return; const t=c.currentTime, M=[1318.5,1568,2093,1568,1318.5,2093]; M.forEach((f,i)=>{ const st=t+i*.16; [1,2.76,5.4].forEach((h,j)=>{ const o=c.createOscillator(), g=c.createGain(); o.type="sine"; o.frequency.value=f*h; g.gain.setValueAtTime(.0001,st); g.gain.exponentialRampToValueAtTime([.5,.15,.06][j],st+.008); g.gain.exponentialRampToValueAtTime(.0005,st+.9); o.connect(g); g.connect(MG); g.connect(REV); o.start(st); o.stop(st+1); }); }); }
  function sfxOk(){ const c=ac(); if(!c) return; const t=c.currentTime; [523,659,784,1046].forEach((f,i)=>{ const o=c.createOscillator(), g=c.createGain(); o.type="triangle"; o.frequency.value=f; g.gain.setValueAtTime(.0001,t+i*.09); g.gain.exponentialRampToValueAtTime(.4,t+i*.09+.02); g.gain.exponentialRampToValueAtTime(.001,t+i*.09+.5); o.connect(g); g.connect(MG); g.connect(REV); o.start(t+i*.09); o.stop(t+i*.09+.6); }); }
  const vib=p=>{ try{ navigator.vibrate&&navigator.vibrate(p); }catch(e){} };
  /* ===== التصميم ===== */
  const st=document.createElement("style"); st.textContent=`
#almW{position:fixed;inset:0;z-index:120;color:#fff;overflow:hidden;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 22px) 20px calc(env(safe-area-inset-bottom,0px) + 20px);text-align:center;user-select:none;-webkit-user-select:none;
  background:radial-gradient(90% 55% at 50% 38%,#2b2006 0%,#0d0a03 45%,#050403 100%)}
#almW .cl{font-weight:200;font-size:76px;line-height:1;letter-spacing:-2px;direction:ltr;font-variant-numeric:tabular-nums}#almW .cl small{font-size:22px;font-weight:500;letter-spacing:0;margin-left:6px;color:#d9c48a}
#almW .dt{margin-top:6px;font-size:14px;color:#a89b78;letter-spacing:.3px}
#almW .stg{position:relative;flex:1;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0}
#almW .halo{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#F5C54233 0,#F5C54210 45%,transparent 70%);animation:alH 3s ease-in-out infinite}
#almW .tch{position:relative;height:min(42vh,330px);aspect-ratio:234/449;animation:alB 2.4s ease-in-out infinite;transition:height .35s}
#almW .tch img{width:100%;height:100%;object-fit:contain}
#almW .bub{position:relative;z-index:2;margin-bottom:14px;max-width:290px;padding:13px 18px;border-radius:20px;background:#fff;color:#111;font-size:17px;font-weight:800;line-height:1.55;animation:alPop .35s cubic-bezier(.2,1.4,.4,1)}
#almW .bub:after{content:"";position:absolute;bottom:-9px;left:50%;margin-left:-9px;width:18px;height:18px;background:#fff;transform:rotate(45deg);border-radius:3px}
#almW .act{width:100%;max-width:380px}
#almW .bt{width:100%;border:0;border-radius:22px;padding:19px;font:inherit;font-size:19px;font-weight:800;cursor:pointer;background:linear-gradient(180deg,#FFD866,#F0B429);color:#1a1205;position:relative;overflow:hidden}
#almW .bt:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#fff6 50%,transparent 70%);transform:translateX(-100%);animation:alSh 2.4s infinite}
#almW .hint{margin-top:10px;font-size:12.5px;color:#8c805f}
#almW .q{width:100%;max-width:380px;background:#0f0d08;border:1px solid #F5C54233;border-radius:26px;padding:16px 14px 14px}
#almW .q .lb{font-size:13px;color:#cdb877;font-weight:700;letter-spacing:.2px}
#almW .q .ex{font-size:40px;font-weight:300;direction:ltr;margin:6px 0 4px;font-variant-numeric:tabular-nums}#almW .q .ex b{font-weight:700;color:#FFD866;display:inline-block;min-width:80px;border-bottom:2px solid #F5C54299;padding:0 4px}#almW .q .ex b.e{color:#3a3426}
#almW .q .er{height:20px;font-size:13px;font-weight:700;color:#ff6b6b}
#almW .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;margin-top:4px}
#almW .kp button{border:0;border-radius:16px;height:54px;font:inherit;font-size:24px;font-weight:500;color:#fff;background:#1b1810;cursor:pointer;transition:transform .08s,background .15s}#almW .kp button:active{transform:scale(.94);background:#2a251a}
#almW .kp .ok{background:linear-gradient(180deg,#FFD866,#F0B429);color:#1a1205;font-weight:800}#almW .kp .dl{color:#ff8a8a}
#almW.ask .tch{height:min(18vh,150px)}#almW.ask .halo{width:170px;height:170px}#almW.ask .bub{font-size:14.5px;padding:9px 14px;margin-bottom:10px}
#almW .bomb{position:absolute;z-index:5;left:50%;top:46%;width:96px;height:96px;margin:-48px 0 0 -48px;pointer-events:none}
#almW .bomb.in{animation:alThrow .9s cubic-bezier(.25,.7,.35,1) forwards}#almW .bomb.sh{animation:alJit .12s infinite}
#almW .ring{position:absolute;z-index:6;left:50%;top:46%;width:150px;height:150px;margin:-75px 0 0 -75px;pointer-events:none}
#almW .ring circle{fill:none;stroke-width:6}#almW .ring .tr{stroke:#ffffff18}#almW .ring .pg{stroke:#ff4d4d;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset .95s linear}
#almW .num{position:absolute;z-index:7;left:50%;top:46%;transform:translate(-50%,-50%);font-size:88px;font-weight:900;color:#fff;pointer-events:none;animation:alN .95s ease-out}
#almW canvas.fx{position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none}
#almW .fl{position:absolute;inset:0;z-index:9;pointer-events:none;background:radial-gradient(circle at 50% 46%,#fff 0,#ffd27a 25%,#ff7a1a55 50%,transparent 75%);animation:alFl .7s forwards}
#almW.quake{animation:alQ .6s}
@keyframes alH{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}@keyframes alB{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes alPop{from{transform:scale(.6);opacity:0}}@keyframes alSh{60%,100%{transform:translateX(100%)}}
@keyframes alThrow{0%{transform:translate(40px,30px) scale(.3) rotate(0)}55%{transform:translate(-10px,-170px) scale(1.15) rotate(300deg)}100%{transform:translate(0,0) scale(1) rotate(560deg)}}
@keyframes alJit{0%{transform:translate(0,0) rotate(560deg)}50%{transform:translate(2px,-1px) rotate(563deg)}100%{transform:translate(-2px,1px) rotate(557deg)}}
@keyframes alN{0%{transform:translate(-50%,-50%) scale(1.8);opacity:0}30%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:.85}}
@keyframes alFl{0%{opacity:1}100%{opacity:0}}
@keyframes alQ{0%,100%{transform:translate(0)}10%{transform:translate(-18px,10px)}25%{transform:translate(16px,-12px)}40%{transform:translate(-12px,-8px)}55%{transform:translate(10px,12px)}70%{transform:translate(-6px,4px)}85%{transform:translate(4px,-3px)}}`;
  document.head.appendChild(st);
  const BOMB='<svg viewBox="0 0 100 100" width="96" height="96"><defs><radialGradient id="alBg" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#5a5a5a"/><stop offset=".45" stop-color="#222"/><stop offset="1" stop-color="#050505"/></radialGradient></defs><circle cx="46" cy="58" r="32" fill="url(#alBg)"/><ellipse cx="35" cy="45" rx="9" ry="6" fill="#fff" opacity=".22" transform="rotate(-30 35 45)"/><rect x="50" y="20" width="18" height="13" rx="3" fill="#3b3b3b" stroke="#111" stroke-width="1.5" transform="rotate(38 59 26)"/><path d="M64 18 C70 8 80 8 84 14" stroke="#c8924a" stroke-width="3.5" fill="none" stroke-linecap="round"/><g><circle cx="85" cy="13" r="7" fill="#ffb02e" opacity=".55"><animate attributeName="r" values="5;9;5" dur=".2s" repeatCount="indefinite"/></circle><circle cx="85" cy="13" r="3.2" fill="#fff"/></g></svg>';
  let RUN=null;
  function fxBlast(w){ const c=document.createElement("canvas"); c.className="fx"; w.appendChild(c); const r=w.getBoundingClientRect(), dpr=Math.min(2,devicePixelRatio||1); c.width=r.width*dpr; c.height=r.height*dpr; const g=c.getContext("2d"); g.scale(dpr,dpr);
    const cx=r.width/2, cy=r.height*.46, P=[], S=[]; for(let i=0;i<70;i++){ const a=Math.random()*6.283, v=3+Math.random()*9; P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:40+Math.random()*30,s:2+Math.random()*3.5,c:["#fff3c4","#ffd166","#ff9f1c","#ff5d2a"][i%4]}); }
    for(let i=0;i<16;i++){ const a=Math.random()*6.283, v=.6+Math.random()*1.4; S.push({x:cx+Math.cos(a)*20,y:cy+Math.sin(a)*20,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,r:20+Math.random()*24,l:90}); }
    let f=0; (function fr(){ f++; g.clearRect(0,0,r.width,r.height);
      if(f<28){ const k=f/28; g.globalAlpha=1-k; g.strokeStyle="#ffe0a0"; g.lineWidth=10*(1-k)+1; g.beginPath(); g.arc(cx,cy,30+k*Math.max(r.width,r.height)*.7,0,6.283); g.stroke(); g.globalAlpha=1; }
      if(f<18){ const fb=g.createRadialGradient(cx,cy,0,cx,cy,90+f*6); fb.addColorStop(0,"rgba(255,255,230,"+(1-f/18)+")"); fb.addColorStop(.4,"rgba(255,170,40,"+(0.8-f/22)+")"); fb.addColorStop(1,"rgba(255,80,0,0)"); g.fillStyle=fb; g.beginPath(); g.arc(cx,cy,90+f*6,0,6.283); g.fill(); }
      for(const s of S){ s.x+=s.vx; s.y+=s.vy; s.r+=.9; s.l--; if(s.l>0){ g.globalAlpha=Math.min(.55,s.l/90*.6); g.fillStyle="#6b6257"; g.beginPath(); g.arc(s.x,s.y,s.r,0,6.283); g.fill(); } }
      g.globalAlpha=1; for(const p of P){ p.x+=p.vx; p.y+=p.vy; p.vy+=.22; p.vx*=.98; p.l--; if(p.l>0){ g.globalAlpha=Math.min(1,p.l/25); g.fillStyle=p.c; g.beginPath(); g.arc(p.x,p.y,p.s,0,6.283); g.fill(); } }
      g.globalAlpha=1; if(f<100&&c.isConnected) requestAnimationFrame(fr); else c.remove(); })(); }
  function wake(test){ if($("almW")) return; const w=document.createElement("div"); w.id="almW"; document.body.appendChild(w);
    try{ N()&&N().keepScreenOn&&N().keepScreenOn(true); }catch(e){} try{ N()&&N().cancelNotify&&N().cancelNotify(NID); }catch(e){} try{ N()&&N().alarmLoud&&N().alarmLoud(true); }catch(e){}
    const t0=Date.now(); let bombs=0, lastB=Date.now(), stage="up", q=null, busyB=false;
    w.innerHTML='<div class="cl" id="alC"></div><div class="dt" id="alD"></div><div class="stg"><div class="halo"></div><div class="bub" id="alBub">يلا اكعد حبيبي، اكعد! ⏰</div><div class="tch"><img src="hm_teacher.webp" alt="أستاذ بصمة"></div></div><div class="act" id="alAct"></div>';
    const clock=()=>{ const d=new Date(), h=d.getHours(); $("alC").innerHTML=(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+"<small>"+(h<12?"ص":"م")+"</small>"; $("alD").textContent=DN[d.getDay()]+" · "+d.getDate()+"/"+(d.getMonth()+1); };
    const bub=(t)=>{ const b=$("alBub"); if(!b) return; b.textContent=t; b.style.animation="none"; void b.offsetWidth; b.style.animation=""; };
    function upUI(){ $("alAct").innerHTML='<button class="bt" id="alUp">كعدت ✋</button><div class="hint">'+(A.bombs!==false?"إذا ما تدوس… تجيك قنبلة 💣":"دوس حتى توقف المنبّه")+'</div>'; $("alUp").onclick=()=>{ ac(); ask(); }; }
    function ask(){ stage="q"; w.classList.add("ask"); bub("حتى أتأكد إنك صاحي 😏"); say("ask"); const L=A.lv||1, R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)); let a,b,op;
      if(L===1){ op=Math.random()<.5?"+":"×"; a=op==="×"?R(2,9):R(11,49); b=op==="×"?R(2,9):R(5,39); } else if(L===2){ op=["+","−","×"][R(0,2)]; a=op==="×"?R(4,12):R(30,99); b=op==="×"?R(3,9):op==="−"?R(11,a-5):R(15,79); } else { op=Math.random()<.5?"×":"+"; a=op==="×"?R(12,29):R(120,480); b=op==="×"?R(3,9):R(120,480); }
      q={x:a+" "+op+" "+b,r:op==="×"?a*b:op==="+"?a+b:a-b}; let v="";
      $("alAct").innerHTML='<div class="q"><div class="lb">حل حتى يوگف المنبّه</div><div class="ex">'+q.x+' = <b id="alV" class="e">?</b></div><div class="er" id="alE"></div><div class="kp">'+[1,2,3,4,5,6,7,8,9,"⌫",0,"✓"].map(k=>'<button data-k="'+k+'"'+(k==="✓"?' class="ok"':k==="⌫"?' class="dl"':'')+'>'+k+'</button>').join("")+'</div></div>';
      const V=$("alV"), pv=()=>{ V.textContent=v||"?"; V.classList.toggle("e",!v); };
      $("alAct").querySelectorAll("[data-k]").forEach(bt=>bt.onclick=()=>{ const k=bt.dataset.k; vib(10);
        if(k==="⌫") v=v.slice(0,-1); else if(k==="✓"){ if(v!==""&&+v===q.r){ done(); return; } $("alE").textContent="غلط! ركّز… 💣"; say("wrong"); v=""; vib([120,60,120]); lastB=Date.now()-8000; } else if(v.length<5) v+=k; pv(); }); }
    function bomb(){ if(busyB||!$("almW")) return; busyB=true; bombs++; const K=["b1","b2","b3","b4"][Math.min(3,bombs-1)]; bub({b1:"ما كعدت؟ زين، خذ هاي! 💣",b2:"بعدك نايم؟ 😤",b3:"هاي الثالثة! 💣💣",b4:"والله ما أوقف لحد ما تكعد! 😂"}[K]); say(K);
      const st=w.querySelector(".stg"), bm=document.createElement("div"); bm.className="bomb in"; bm.innerHTML=BOMB; st.appendChild(bm); sfxWhoosh();
      setTimeout(()=>{ if(!$("almW")) return; bm.classList.remove("in"); bm.classList.add("sh"); sfxFuse(3);
        const rg=document.createElementNS("http://www.w3.org/2000/svg","svg"); rg.setAttribute("viewBox","0 0 150 150"); rg.setAttribute("class","ring"); rg.innerHTML='<circle class="tr" cx="75" cy="75" r="68"/><circle class="pg" cx="75" cy="75" r="68" stroke-dasharray="427" stroke-dashoffset="0"/>'; st.appendChild(rg);
        let n=3; const step=()=>{ if(!$("almW")){ return; } if(n===0){ rg.remove(); bm.remove(); const nm=st.querySelector(".num"); if(nm) nm.remove(); blast(); return; }
          const nm=st.querySelector(".num"); if(nm) nm.remove(); const e=document.createElement("div"); e.className="num"; e.textContent=n; st.appendChild(e); sfxBeep(n===1); vib(60);
          rg.querySelector(".pg").style.strokeDashoffset=String(427*(1-(n-1)/3)); n--; setTimeout(step,1000); };
        step(); },900); }
    function blast(){ sfxBoom(); vib([500,100,300]); fxBlast(w); const fl=document.createElement("div"); fl.className="fl"; w.appendChild(fl); setTimeout(()=>fl.remove(),800);
      w.classList.remove("quake"); void w.offsetWidth; w.classList.add("quake");
      setTimeout(()=>{ if(!$("almW")) return; bub("هسة كعدت؟ 😂"); say("after"); lastB=Date.now(); busyB=false; },1400); }
    function done(){ stage="done"; clearInterval(RUN); RUN=null; A.done=A.next||Date.now(); sv(); w.classList.remove("ask"); sfxOk(); vib(40);
      try{ N()&&N().wakeDone&&N().wakeDone(); }catch(e){}
      bub("صباح الخير يا بطل! ☀️ يلا اغسل وجهك وابدي يومك 💪"); say("ok");
      $("alAct").innerHTML='<button class="bt" id="alGo">يلا نبدي 🚀</button>'; $("alGo").onclick=()=>{ try{ AU&&AU.pause(); }catch(e){} w.remove(); try{ N()&&N().keepScreenOn&&N().keepScreenOn(false); }catch(e){} };
      if(!test) sched(); }
    clock(); upUI(); sfxBell(); vib([600,250,600]); setTimeout(()=>say("wake"),700);
    RUN=setInterval(()=>{ if(!$("almW")){ clearInterval(RUN); RUN=null; return; } clock();
      if(Date.now()-t0>5*60000){ done(); return; }
      if(stage==="up"&&!busyB&&(Date.now()-lastB)>4000&&(Math.floor((Date.now()-t0)/1000)%8===0)) sfxBell();
      if(A.bombs!==false&&stage!=="done"&&!busyB&&Date.now()-lastB>10000) bomb(); },1000);
  }
  window.bsmAlarmWake=wake;
  function check(){ if(!A.on||!A.next) return; const now=Date.now(); if(now>=A.next&&now-A.next<40*60000&&A.done!==A.next) wake(false); else if(now-A.next>=40*60000) sched(); }
  /* ===== صفحة الإعداد ===== */
  const st2=document.createElement("style"); st2.textContent=`
#almP{position:fixed;inset:0;z-index:80;background:#050505;color:#fff;display:flex;flex-direction:column}
#almP .h{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 6px}#almP .h button{width:42px;height:42px;border-radius:50%;border:0;background:#ffffff10;display:flex;align-items:center;justify-content:center;cursor:pointer}#almP .h svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2}
#almP .h b{flex:1;font-size:18px;font-weight:800}
#almP .bd{flex:1;overflow:auto;padding:0 16px calc(env(safe-area-inset-bottom,0px) + 110px)}
#almP .tm{position:relative;margin-top:8px;padding:26px 16px 20px;border-radius:28px;background:radial-gradient(120% 90% at 50% 0%,#2a1f05 0%,#100c04 60%,#0a0906 100%);border:1px solid #F5C54229;text-align:center;overflow:hidden}
#almP .tm{padding-left:96px!important}#almP .tm .av{position:absolute;bottom:-8px;left:2px;width:86px;height:165px;object-fit:cover;object-position:top}
#almP .tm .big{font-size:72px;font-weight:200;line-height:1;letter-spacing:-3px;direction:ltr;font-variant-numeric:tabular-nums;color:#fff}#almP .tm .big span{font-size:24px;font-weight:600;letter-spacing:0;color:#e6c871;margin-left:8px}
#almP .tm .nx{margin-top:10px;font-size:13.5px;color:#cdb877}#almP .tm .tap{margin-top:4px;font-size:11.5px;color:#7d7259}
#almP .tm input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;color-scheme:dark}
#almP .sec{margin-top:18px;font-size:12.5px;font-weight:700;color:#7a7a7a;padding:0 4px 8px}
#almP .grp{background:#111;border-radius:22px;overflow:hidden}
#almP .it{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #ffffff0b;text-align:right}#almP .it:last-child{border-bottom:0}
#almP .it .ic{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}#almP .it .ic svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#almP .it b{display:block;font-size:15px;font-weight:700}#almP .it small{display:block;font-size:12px;color:#888;margin-top:2px}
#almP .sw{width:51px;height:31px;border-radius:31px;border:0;background:#39393d;position:relative;cursor:pointer;flex:none;transition:background .2s}#almP .sw:after{content:"";position:absolute;top:2px;right:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:right .2s}#almP .sw.on{background:#F5B82A}#almP .sw.on:after{right:22px}
#almP .days{display:flex;justify-content:space-between;gap:6px;padding:12px 14px 14px}#almP .days button{width:40px;height:40px;border-radius:50%;border:0;background:#1d1d1f;color:#aaa;font:inherit;font-size:12px;font-weight:700;cursor:pointer;flex:none}#almP .days button.on{background:#F5B82A;color:#1a1205}
#almP .seg{display:flex;background:#1d1d1f;border-radius:12px;padding:3px}#almP .seg button{border:0;background:transparent;color:#aaa;font:inherit;font-size:12.5px;font-weight:700;padding:7px 11px;border-radius:9px;cursor:pointer}#almP .seg button.on{background:#3a3a3c;color:#fff}
#almP .ft{position:absolute;left:0;right:0;bottom:0;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 14px);background:linear-gradient(180deg,transparent,#050505 30%)}
#almP .sv{width:100%;border:0;border-radius:20px;padding:17px;font:inherit;font-size:17px;font-weight:800;cursor:pointer;background:linear-gradient(180deg,#FFD866,#F0B429);color:#1a1205}#almP .sv.off{background:#1d1d1f;color:#ddd}
#almP .ok{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;font-size:13px;color:#86efac;font-weight:700}
#almP .warn{margin-top:12px;padding:12px 14px;border-radius:16px;background:#2a1414;color:#ffb4b4;font-size:12.5px;line-height:1.7;text-align:right}`;
  document.head.appendChild(st2);
  const IC={bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',bomb:'<circle cx="11" cy="14" r="6.5"/><path d="M15.5 9.5 18 7M18 7l1.5-1.5M20 4l.5-.5"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',screen:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>'};
  const ic=(k,bg)=>'<span class="ic" style="background:'+bg+'"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></span>';
  function nextTxt(){ const t=nextAt(); if(!A.days.length||!t) return "اختار يوم واحد على الأقل"; const d=new Date(t), dd=Math.round((new Date(t).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5), ms=t-Date.now(), h=Math.floor(ms/36e5), m=Math.round(ms%36e5/6e4);
    return "يرن "+(dd===0?"اليوم":dd===1?"باچر":"يوم "+DN[d.getDay()])+" · بعد "+(h?h+" ساعة و":"")+m+" دقيقة"; }
  function confirmSet(){ const T=t12(A.t), msg="⏰ تم ضبط المنبّه الساعة "+T.h+":"+T.m+" "+(T.ap==="ص"?"صباحاً":"مساءً"); try{ const n=N(); if(n&&n.notifyLocal) n.notifyLocal("تم ضبط المنبّه ✅",nextTxt()+" · أستاذ بصمة راح يكعّدك 😄"); }catch(e){} window.toast&&window.toast(msg); }
  function page(){ let p=$("almP"); if(p) p.remove(); p=document.createElement("div"); p.id="almP"; document.body.appendChild(p);
    const close=()=>{ const x=$("almP"); if(x) x.remove(); }; try{ window.subOpen&&window.subOpen(p,close); }catch(e){}
    let dirty=false; const D={t:A.t,days:A.days.slice(),bombs:A.bombs!==false,lv:A.lv};
    const draw=()=>{ const T=t12(D.t), fs=N()&&N().canFullScreen&&!N().canFullScreen(), ex=N()&&N().canExact&&!N().canExact();
      const tmpA=A.t, tmpD=A.days; A.t=D.t; A.days=D.days; const nx=nextTxt(); A.t=tmpA; A.days=tmpD;
      p.innerHTML='<div class="h"><button id="alB" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><b>منبّه أستاذ بصمة</b></div><div class="bd">'
        +'<div class="tm"><img class="av" src="hm_teacher.webp" alt=""><div class="big">'+T.h+':'+T.m+'<span>'+T.ap+'</span></div><div class="nx">'+nx+'</div><div class="tap">اضغط على الوقت حتى تغيّره</div><input id="alT" type="time" value="'+D.t+'" aria-label="وقت المنبّه"></div>'
        +'<div class="sec">الأيام</div><div class="grp"><div class="days">'+ORD.map(d=>'<button data-d="'+d+'" class="'+(D.days.indexOf(d)>=0?"on":"")+'" aria-label="'+DN[d]+'">'+"حنثرخجس"[d]+'</button>').join("")+'</div></div>'
        +'<div class="sec">الإيقاظ</div><div class="grp">'
        +'<div class="it">'+ic("bomb","#c2410c")+'<span style="flex:1"><b>قنابل إذا ما كعدت</b><small>كل 10 ثواني قنبلة بصوت انفجار</small></span><button class="sw'+(D.bombs?" on":"")+'" id="alBm" aria-label="القنابل"></button></div>'
        +'<div class="it">'+ic("calc","#2563eb")+'<span style="flex:1"><b>سؤال الإيقاف</b><small>ما يوگف إلا من تحل</small></span><div class="seg">'+[[1,"سهل"],[2,"وسط"],[3,"صعب"]].map(o=>'<button data-l="'+o[0]+'" class="'+(D.lv===o[0]?"on":"")+'">'+o[1]+'</button>').join("")+'</div></div>'
        +(ex?'<div class="it">'+ic("screen","#e0a526")+'<span style="flex:1"><b>يرن بوقته بالضبط</b><small>اسمح بـ«المنبّهات والتذكيرات» حتى ما يتأخر</small></span><button class="sw" id="alEx" aria-label="اسمح"></button></div>':'')
        +(fs?'<div class="it">'+ic("screen","#7c3aed")+'<span style="flex:1"><b>يطلع على الشاشة</b><small>اسمح حتى تطلع شاشة الأستاذ لوحدها</small></span><button class="sw" id="alFs" aria-label="اسمح"></button></div>':'')
        +'</div>'
        +(N()&&N().scheduleNotify?'':'<div class="warn">المنبّه يرن بتطبيق بصمة من Google Play بس.</div>')
        +'</div><div class="ft"><button class="sv'+(A.on&&!dirty?" off":"")+'" id="alSv">'+(A.on&&!dirty?"إطفاء المنبّه":"✓ اضبط المنبّه")+'</button>'+(A.on&&!dirty?'<div class="ok">● المنبّه مضبوط · '+t12(A.t).h+':'+t12(A.t).m+' '+t12(A.t).ap+'</div>':'')+'</div>';
      $("alB").onclick=()=>{ if(history.state&&history.state.sub){ try{ history.back(); return; }catch(e){} } close(); };
      $("alT").onchange=e=>{ if(e.target.value){ D.t=e.target.value; dirty=true; draw(); } };
      p.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{ const d=+b.dataset.d, k=D.days.indexOf(d); if(k>=0) D.days.splice(k,1); else D.days.push(d); dirty=true; draw(); });
      $("alBm").onclick=()=>{ D.bombs=!D.bombs; dirty=true; draw(); };
      p.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ D.lv=+b.dataset.l; dirty=true; draw(); });
      if($("alFs")) $("alFs").onclick=()=>{ try{ N().openFullScreenSettings(); }catch(e){} };
      if($("alEx")) $("alEx").onclick=()=>{ try{ N().openExactSettings(); }catch(e){} };
      $("alSv").onclick=()=>{ if(A.on&&!dirty){ A.on=false; sched(); badge(); window.toast&&window.toast("انطفى المنبّه"); draw(); return; }
        if(!D.days.length){ window.toast&&window.toast("اختار يوم واحد على الأقل"); return; }
        A.t=D.t; A.days=D.days.slice(); A.bombs=D.bombs; A.lv=D.lv; A.on=true; dirty=false; sched(); badge(); confirmSet(); warm(); ac(); draw(); };
    }; draw(); }
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&$("almP")&&(($("alFs")&&N()&&N().canFullScreen&&N().canFullScreen())||($("alEx")&&N()&&N().canExact&&N().canExact()))){ page(); if(A.on) sched(); } });
  function badge(){ const b=document.querySelector(".almT span:last-child"); if(b){ const T=t12(A.t); b.textContent=A.on?"منبّه "+T.h+":"+T.m:"منبّه أستاذ بصمة"; } }
  function tile(){ try{ if(document.querySelector(".almT")) return; const g=document.querySelector("#vHome .hm-grid"); if(!g) return;
    const b=document.createElement("button"); b.type="button"; b.className="hm-t almT"; b.innerHTML='<span class="hm-ti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M4.5 4.5l3 2.5M19.5 4.5l-3 2.5M6.5 20l1.5-1.8M17.5 20 16 18.2"/></svg></span><span></span>';
    b.addEventListener("click",e=>{ e.stopPropagation(); page(); }); const pl=g.querySelector(".plnT"); if(pl) pl.after(b); else g.appendChild(b); badge(); }catch(e){} }
  window.bsmAlarmOpen=page;
  setTimeout(()=>{ tile(); check(); if(A.on&&(!A.next||A.next<Date.now()-40*60000)) sched(); warm(); },1600); setInterval(tile,5000);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) check(); });
  setInterval(check,15000);
})();

/* v595: 🏆 مسابقة بصمة — الإدارة تكتب أسئلة (رياضيات برقم أو اختيارات) وتطلقها بوقت معيّن،
   الطلاب يشاركون أونلاين بنفس الوقت، والمراكز حسب: أكثر أجوبة صحيحة، وبعدها الأسرع.
   الأجوبة الصحيحة بمكان سري (quizkey) ما يشوفه الطالب، والوقت يتسجل من السيرفر حتى ما أحد يغش */
(function(){
  const $=id=>document.getElementById(id);
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const FS=()=>{ try{ return window.bsmFS&&window.bsmFS(); }catch(e){ return null; } };
  const now=()=>{ const k=+localStorage.getItem("basma_skew")||0; return Date.now()+(Math.abs(k)>2000?k:0); };
  const WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
  const when=t=>{ const d=new Date(t), h=d.getHours(), m=String(d.getMinutes()).padStart(2,"0"), ap=h<12?"ص":"م";
    const t0=new Date(); t0.setHours(0,0,0,0); const dd=Math.round((new Date(d).setHours(0,0,0,0)-t0)/86400000);
    return (dd===0?"اليوم":dd===1?"باچر":WD[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1))+" "+((h%12)||12)+":"+m+" "+ap; };
  const cd=ms=>{ let s=Math.max(0,Math.ceil(ms/1000)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0"); };
  const dur=ms=>{ const s=Math.round(ms/1000); return s<60?s+" ثانية":Math.floor(s/60)+" د "+(s%60)+" ث"; };
  const num=v=>{ const t=String(v==null?"":v).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٫,]/g,".").replace(/\s+/g,"").replace(/[−–]/g,"-");
    if(/^-?\d+\/\d+$/.test(t)){ const [a,b]=t.split("/").map(Number); return b?a/b:NaN; } return t===""?NaN:Number(t); };
  const same=(q,a,k)=>{ if(a==null||a==="") return false; if(q.o) return +a===+k; const x=num(a), y=num(k); return isFinite(x)&&isFinite(y)&&Math.abs(x-y)<1e-6*Math.max(1,Math.abs(y)); };
  let EV=null, ME=null, RES=null, lastL=0;
  const st=document.createElement("style"); st.textContent=`
#qzC{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:12px 0 0;padding:12px 14px;border:1.5px solid #F5C54255;border-radius:18px;background:#1a1505;color:#fff;font:inherit;text-align:right;cursor:pointer}
#qzC .i{font-size:22px}#qzC .m{flex:1;min-width:0}#qzC .m b{display:block;font-size:14.5px;font-weight:800;color:#FFD86B}#qzC .m small{display:block;font-size:12px;color:#bbb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#qzC .g{font-size:12px;font-weight:800;border-radius:10px;padding:5px 10px;background:#F5C542;color:#111;white-space:nowrap}#qzC .g.w{background:#ffffff14;color:#FFD86B}#qzC .g.live{background:#dc2626;color:#fff;animation:qzP 1.4s infinite}
@keyframes qzP{50%{opacity:.6}}
#qzP{position:fixed;inset:0;z-index:96;background:#050505;color:#fff;display:flex;flex-direction:column;font-family:'Readex Pro',sans-serif}
#qzP .hd{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 12px;border-bottom:1px solid #ffffff10}
#qzP .hd b{flex:1;font-size:17px;font-weight:800;color:#FFD86B}#qzP .hd .tm{font-weight:800;font-size:15px;background:#ffffff10;border-radius:12px;padding:6px 11px;font-variant-numeric:tabular-nums}#qzP .hd .tm.lo{background:#7f1d1d;color:#fff}
#qzP .x{width:38px;height:38px;border-radius:12px;border:0;background:#ffffff10;color:#fff;font-size:18px;cursor:pointer}
#qzP .qbd{flex:1;overflow:auto;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 18px)}
#qzP .bar{height:6px;border-radius:6px;background:#ffffff12;overflow:hidden;margin-bottom:16px}#qzP .bar i{display:block;height:100%;background:linear-gradient(90deg,#C8901C,#FFD86B);transition:width .3s}
#qzP .qn{font-size:13px;color:#bbb;margin-bottom:8px}#qzP .qt{font-size:20px;font-weight:800;line-height:1.6;margin-bottom:18px;white-space:pre-wrap;direction:auto}
#qzP .op{display:block;width:100%;text-align:right;margin:0 0 10px;padding:15px 16px;border-radius:16px;border:1.5px solid #ffffff18;background:#111;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;direction:auto}
#qzP .op.on{border-color:#F5C542;background:#2a2006;color:#FFD86B}
#qzP .in{width:100%;box-sizing:border-box;padding:16px;border-radius:16px;border:1.5px solid #F5C54266;background:#111;color:#fff;font:inherit;font-size:24px;font-weight:800;text-align:center;direction:ltr;outline:0}
#qzP .qt.ar{font-size:44px;text-align:center;direction:ltr;letter-spacing:1px;margin:26px 0 24px;color:#fff;font-variant-numeric:tabular-nums}
#qzP .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;direction:ltr}#qzP .kp button{padding:15px 0;border-radius:14px;border:0;background:#161616;color:#fff;font:inherit;font-size:22px;font-weight:800;cursor:pointer}#qzP .kp button:active,#qzP .kp button.hit{background:#3a2c08}#qzP button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;transition:none}#qzP .go.hit,#qzP .op.hit{filter:brightness(1.25)}
#qzP .qs{position:relative;height:30px;border-radius:15px;background:#ffffff10;overflow:hidden;margin:-2px 0 6px}#qzP .qs i{position:absolute;inset:0 auto 0 0;width:100%;background:linear-gradient(90deg,#C8901C,#FFD86B);transition:width .1s linear}#qzP .qs i.lo{background:linear-gradient(90deg,#b91c1c,#f87171)}#qzP .qs b{position:relative;display:block;text-align:center;line-height:30px;font-weight:800;color:#111;font-size:15px}
#qzP .hn{font-size:12px;color:#999;text-align:center;margin-top:8px}
#qzP .go{display:block;width:100%;margin-top:18px;padding:15px;border:0;border-radius:16px;background:#F5C542;color:#111;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#qzP .go:disabled{opacity:.45}
#qzP .go.s{background:#ffffff10;color:#fff}
#qzP .cn{text-align:center;padding-top:6vh}#qzP .cn .big{font-size:56px;margin-bottom:8px}#qzP .cn h3{font-size:22px;font-weight:800;color:#FFD86B;margin:6px 0}#qzP .cn p{color:#ccc;font-size:14.5px;line-height:1.8;margin:6px 0}
#qzP .cdn{font-size:44px;font-weight:800;color:#FFD86B;font-variant-numeric:tabular-nums;margin:14px 0}
#qzP .qrk{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:14px;background:#111;margin-bottom:8px}#qzP .qrk.me{background:#2a2006;box-shadow:inset 0 0 0 1.5px #F5C542}
#qzP .qrk .qp{width:34px;text-align:center;font-weight:800;font-size:16px;color:#FFD86B}#qzP .qrk .qnm{flex:1;font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#qzP .qrk small{color:#bbb;font-size:12px;white-space:nowrap}
#qzP .pz{margin:12px auto;max-width:340px;background:#1a1505;border:1px solid #F5C54244;border-radius:14px;padding:10px 12px;color:#FFD86B;font-weight:700;font-size:14px}
#qzA .fl{margin-bottom:10px}#qzA label{display:block;font-size:12.5px;color:#bbb;margin:0 0 5px}#qzA input,#qzA textarea,#qzA select{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid #ffffff22;background:#0d0d0d;color:#fff;font:inherit;font-size:14.5px}
#qzA textarea{min-height:64px;resize:vertical}#qzA .qq{border:1px solid #ffffff18;border-radius:16px;padding:12px;margin-bottom:12px;background:#0b0b0b}
#qzA .qh{display:flex;align-items:center;gap:8px;margin-bottom:8px}#qzA .qh b{flex:1;color:#FFD86B}#qzA .sg{display:flex;gap:6px}#qzA .sg button{flex:1;padding:9px;border-radius:11px;border:1px solid #ffffff22;background:#111;color:#ddd;font:inherit;font-weight:700;cursor:pointer}#qzA .sg button.on{background:#F5C542;color:#111;border-color:#F5C542}
#qzA .orow{display:flex;gap:8px;align-items:center;margin-bottom:6px}#qzA .orow input[type=radio]{width:22px;height:22px;accent-color:#F5C542;flex:none}
#qzA .dl{border:0;background:#3a1414;color:#fca5a5;border-radius:10px;padding:7px 10px;font:inherit;font-size:12.5px;cursor:pointer}
#qzA .qbb{display:block;width:100%;padding:13px;border-radius:14px;border:0;font:inherit;font-weight:800;font-size:15px;cursor:pointer;margin-top:10px}#qzA .qbb.g{background:#F5C542;color:#111}#qzA .qbb.s{background:#ffffff10;color:#fff}#qzA .qbb.r{background:#3a1414;color:#fca5a5}
#qzA .em{color:#fca5a5;font-size:13px;margin-top:8px}
`; document.head.appendChild(st);

  /* ===== الحالة ===== */
  const phase=()=>{ if(!EV||!EV.on||!EV.id) return ""; const t=now(), a=+EV.at||0, e=a+(+EV.dur||0)*60000; if(t<a) return "soon"; if(t<=e) return "live"; return "end"; };
  async function load(force){ const F=FS(); if(!F||!F.db) return; if(!force&&Date.now()-lastL<45000) return; lastL=Date.now();
    try{ const s=await F.getDoc(F.doc(F.db,"evt","quiz")); EV=s.exists()?s.data():null; }catch(e){}
    try{ const r=await F.getDoc(F.doc(F.db,"evt","quizres")); RES=r.exists()?r.data():null; if(RES&&EV&&RES.id!==EV.id) RES=null; }catch(e){ RES=null; }
    ME=null; if(EV&&EV.on&&F.user){ try{ const m=await F.getDoc(F.doc(F.db,"qz",F.user.id)); const d=m.exists()?m.data():null; ME=d&&d.ev===EV.id?d:null; }catch(e){} }
    card(); }
  const vis=()=>{ const p=phase(); if(!p) return false; if(p==="end") return !!RES||now()<(+EV.at||0)+(+EV.dur||0)*60000+6*3600000; return true; };
  function card(){ try{ const home=$("vHome"); if(!home) return; let c=$("qzC");
    if(!vis()){ if(c) c.remove(); return; }
    if(!c){ c=document.createElement("button"); c.type="button"; c.id="qzC"; const a=$("shrC")||$("hmLiveTop"); if(a&&a.parentNode) a.after(c); else home.prepend(c); c.onclick=()=>open(); }
    const p=phase(), done=ME&&ME.done; let g, sub;
    if(p==="soon"){ g='<span class="g w">بعد '+cd((+EV.at)-now())+'</span>'; sub=when(+EV.at)+" · "+(EV.n||0)+" سؤال"; }
    else if(p==="live"){ g=done?'<span class="g w">✓ سلّمت</span>':'<span class="g live">🔴 هسة</span>'; sub=done?"انتظر النتائج بعد ما تخلص المسابقة":"ادخل وحل قبل لا يخلص الوقت"; }
    else { g='<span class="g">'+(RES?"النتائج":"خلصت")+'</span>'; sub=RES?"شوف المراكز والفائزين":"النتائج تطلع قريباً"; }
    c.innerHTML='<div class="i">🏆</div><div class="m"><b>'+esc(EV.title||"مسابقة بصمة")+'</b><small>'+(EV.pz?"🎁 "+esc(EV.pz)+" · ":"")+sub+'</small></div>'+g;
  }catch(e){} }
  setInterval(()=>{ card(); const p=$("qzP"); if(p&&p.dataset.v==="wait") open(); },1000);
  setInterval(()=>load(false),45000); document.addEventListener("visibilitychange",()=>{ if(!document.hidden) load(true); }); setTimeout(()=>load(true),3000);

  /* ===== صفحة الطالب ===== */
  function shell(title){ let p=$("qzP"); if(!p){ p=document.createElement("div"); p.id="qzP"; document.body.appendChild(p); }
    p.innerHTML='<div class="hd"><button class="x" id="qzX" aria-label="إغلاق">✕</button><b>'+esc(title)+'</b><span class="tm" id="qzT" style="display:none"></span></div><div class="qbd" id="qzB"></div>';
    $("qzX").onclick=()=>{ if(p.dataset.v==="q"&&!confirm("تطلع؟ عندك محاولة وحدة بس، والسؤال اللي انت عليه ينحسب غلط")) return; clearInterval(TT); p.remove(); card(); }; return p; }
  let TT=null, Q=0, ANS=[];
  async function open(){ const F=FS(); if(!F||!F.user){ window.toast&&window.toast("سجّل دخول أولاً"); return; } const p0=phase();
    if(p0==="soon"){ const p=shell(EV.title||"مسابقة بصمة"); p.dataset.v="wait";
      $("qzB").innerHTML='<div class="cn"><div class="big">⏳</div><h3>المسابقة تبدي بعد</h3><div class="cdn">'+cd((+EV.at)-now())+'</div><p>'+(EV.n||0)+' سؤال'+(+EV.sec>0?' · '+EV.sec+' ثانية لكل سؤال':' · '+(EV.dur||0)+' دقيقة')+'</p>'+(EV.pz?'<div class="pz">🎁 الجائزة: '+esc(EV.pz)+'</div>':'')+'<p>المراكز حسب أكثر أجوبة صحيحة، وإذا تعادلتوا فاللي خلّص بأسرع وقت يفوز.<br>عندك محاولة وحدة بس. خليك فاتح هالصفحة، تبدي لوحدها.</p></div>'; return; }
    if(p0==="live"){ if(ME&&ME.done) return over(); return start(); }
    if(p0==="end") return results(); }
  async function start(){ const F=FS(); const p=shell(EV.title||"مسابقة بصمة"); p.dataset.v="q"; $("qzB").innerHTML='<div class="cn"><div class="big">🚀</div><p>جاري الدخول…</p></div>';
    try{ if(!ME){ const d={ev:EV.id,n:String(F.user.name||"طالب").slice(0,30),st:F.serverTimestamp(),a:[],done:false}; await F.setDoc(F.doc(F.db,"qz",F.user.id),d); const m=await F.getDoc(F.doc(F.db,"qz",F.user.id)); ME=m.data(); } }
    catch(e){ $("qzB").innerHTML='<div class="cn"><div class="big">⚠️</div><p>تعذّر الدخول للمسابقة ('+esc(e&&(e.code||e.message)||"?")+')</p><button class="go" onclick="this.closest(\'#qzP\').remove()">رجوع</button></div>'; return; }
    ANS=Array.isArray(ME.a)?ME.a.slice():[]; Q=ANS.length; /* v599: محاولة وحدة — إذا طلع ورجع، السؤال اللي كان عليه ينحسب غلط ويكمل من اللي بعده */
    clearInterval(TT); TT=setInterval(tick,500); tick(); qv(); }
  function tick(){ const e=(+EV.at)+(+EV.dur)*60000, l=e-now(), t=$("qzT"); if(!t) { clearInterval(TT); return; } t.style.display=""; t.textContent="⏱ "+cd(l); t.classList.toggle("lo",l<60000);
    if(l<=0){ clearInterval(TT); submit(true); } }
  let QT=null;
  /* v600: دوسة سريعة — نستجيب أول ما يلمس الإصبع الزر، بدون انتظار رفع الإصبع */
  let lastPD=0;
  const tap=(el,fn)=>{ if(!el) return; el.addEventListener("pointerdown",e=>{ if(e.button>0) return; e.preventDefault(); lastPD=Date.now(); el.classList.add("hit"); setTimeout(()=>el.classList.remove("hit"),90); fn(e); });
    el.addEventListener("click",e=>{ if(Date.now()-lastPD<700) { e.preventDefault(); return; } fn(e); }); };
  function qv(){ clearInterval(QT); QT=null; const qs=EV.qs||[], q=qs[Q]; if(!q) return submit(false); const B=$("qzB"); if(!B) return; if(ANS.length<=Q){ ANS[Q]=""; save(); } let v=null;
    B.innerHTML='<div class="bar"><i style="width:'+Math.round(Q/qs.length*100)+'%"></i></div><div class="qn">السؤال '+(Q+1)+' من '+qs.length+'</div>'+(+EV.sec>0?'<div class="qs"><i id="qzS"></i><b id="qzSn">'+EV.sec+'</b></div>':'')+(/^[\d ]+[-+×÷] [\d ]+= ؟$/.test(q.q)?'<div class="qt ar" dir="ltr">'+esc(q.q.replace(" = ؟",""))+' = <span style="color:#FFD86B">?</span></div>':'<div class="qt">'+esc(q.q)+'</div>')
      +(q.o?q.o.map((o,i)=>'<button class="op'+(v!=null&&+v===i?" on":"")+'" data-i="'+i+'">'+"أبجد"[i]+'. '+esc(o)+'</button>').join("")
        :'<input class="in" id="qzI" inputmode="none" readonly autocomplete="off" placeholder="الجواب" value="'+esc(v==null?"":v)+'"><div class="kp">'+["1","2","3","4","5","6","7","8","9","−","0","⌫"].map(x=>'<button data-kp="'+x+'">'+x+'</button>').join("")+'</div>')
      +'<button class="go" id="qzN"'+(v==null||v===""?" disabled":"")+'>'+(Q===qs.length-1?"✓ سلّم الأجوبة":"التالي ←")+'</button>'+(Q===qs.length-1?'':'<button class="go s" id="qzK">تخطّى</button>');
    B.querySelectorAll(".op").forEach(b=>tap(b,()=>{ v=+b.dataset.i; B.querySelectorAll(".op").forEach(x=>x.classList.toggle("on",x===b)); $("qzN").disabled=false; }));
    const I=$("qzI"); if(I){ const up=()=>{ I.value=v==null?"":v; $("qzN").disabled=!v||v==="-"; };
      B.querySelectorAll("[data-kp]").forEach(b=>tap(b,()=>{ const x=b.dataset.kp; v=v==null?"":String(v); if(x==="⌫") v=v.slice(0,-1); else if(x==="−"){ v=v.startsWith("-")?v.slice(1):"-"+v; } else if(v.replace("-","").length<7) v+=x; up(); }));
      document.onkeydown=e=>{ if(!$("qzI")) { document.onkeydown=null; return; } if(/^\d$/.test(e.key)){ v=(v==null?"":String(v))+e.key; up(); } else if(e.key==="Backspace"){ v=String(v||"").slice(0,-1); up(); } else if(e.key==="Enter"&&v) $("qzN").click(); }; }
    tap($("qzN"),()=>{ if($("qzN").disabled) return; ANS[Q]=v; next(); });
    /* v597: وقت لكل سؤال — يخلص ويعبر لوحده للي بعده */
    if(+EV.sec>0){ const T=(+EV.sec)*1000, t0=Date.now(), bar=$("qzS"), nn=$("qzSn");
      QT=setInterval(()=>{ const l=T-(Date.now()-t0); if(!$("qzS")){ clearInterval(QT); return; } bar.style.width=Math.max(0,l/T*100)+"%"; bar.classList.toggle("lo",l<3000); nn.textContent=Math.max(0,Math.ceil(l/1000));
        if(l<=0){ clearInterval(QT); QT=null; ANS[Q]=(v==null||v==="-")?"":v; next(); } },100); } if($("qzK")) tap($("qzK"),()=>{ ANS[Q]=ANS[Q]==null?"":ANS[Q]; next(); }); }
  let SAV=Promise.resolve();
  function save(){ const F=FS(); const a=ANS.map(x=>x==null?"":x); SAV=SAV.then(()=>F.updateDoc(F.doc(F.db,"qz",F.user.id),{a})).catch(()=>{}); return SAV; }
  function next(){ clearInterval(QT); QT=null; Q++; if(Q<(EV.qs||[]).length&&ANS.length<=Q) ANS[Q]=""; save(); if(Q>=(EV.qs||[]).length) return submit(false); qv(); }
  async function submit(late){ const F=FS(); clearInterval(TT); const B=$("qzB"); if(B) B.innerHTML='<div class="cn"><div class="big">📤</div><p>جاري التسليم…</p></div>';
    try{ await SAV; await F.updateDoc(F.doc(F.db,"qz",F.user.id),{a:ANS.map(x=>x==null?"":x),done:true,en:F.serverTimestamp()}); ME=Object.assign({},ME,{done:true}); }
    catch(e){ if(!late){ if(B) B.innerHTML='<div class="cn"><div class="big">⚠️</div><p>ما انسلّمت، تأكد من النت وجرب مرة ثانية</p><button class="go" id="qzR">جرب مرة ثانية</button></div>'; if($("qzR")) $("qzR").onclick=()=>submit(false); return; } }
    over(late); }
  function over(late){ const p=$("qzP")||shell(EV.title||"مسابقة بصمة"); p.dataset.v="done"; const t=$("qzT"); if(t) t.style.display="none";
    $("qzB").innerHTML='<div class="cn"><div class="big">'+(late?"⏰":"🎉")+'</div><h3>'+(late?"خلص الوقت":"سلّمت أجوبتك")+'</h3><p>النتائج والمراكز تطلع بعد ما تخلص المسابقة'+(EV?" ("+when((+EV.at)+(+EV.dur)*60000)+")":"")+'.</p><button class="go" id="qzD">تمام</button></div>';
    $("qzD").onclick=()=>{ p.remove(); card(); }; }
  function results(){ const F=FS(); const p=shell("نتائج "+(EV.title||"المسابقة")); p.dataset.v="res";
    if(!RES){ $("qzB").innerHTML='<div class="cn"><div class="big">⏳</div><h3>خلصت المسابقة</h3><p>النتائج تطلع قريباً، ارجع بعد شوية.</p></div>'; return; }
    const L=RES.r||[], me=F&&F.user?L.findIndex(x=>x.u===F.user.id):-1, md=["🥇","🥈","🥉"];
    const row=(x,i)=>'<div class="qrk'+(i===me?" me":"")+'"><span class="qp">'+(md[i]||i+1)+'</span><span class="qnm">'+esc(x.n)+'</span><small>'+x.s+'/'+(RES.n||"")+' · '+dur(x.t)+'</small></div>';
    $("qzB").innerHTML=(me>=0?'<div class="cn" style="padding-top:0"><div class="big">'+(md[me]||"🏅")+'</div><h3>مركزك: '+(me+1)+' من '+L.length+'</h3><p>'+L[me].s+' صح من '+(RES.n||"")+' · بوقت '+dur(L[me].t)+'</p></div>':'')
      +(EV.pz?'<div class="pz" style="text-align:center">🎁 الجائزة: '+esc(EV.pz)+'</div>':'')+L.slice(0,50).map(row).join("")+(me>=50?row(L[me],me):""); }
  window.bsmQuizOpen=open;

  /* ===== الإدارة ===== */
  const loc=t=>{ const d=new Date(t-new Date(t).getTimezoneOffset()*60000); return d.toISOString().slice(0,16); };
  window.bsmQuizAdmin=async(page,back)=>{ const F=FS();
    const head=(t,s)=>'<div class="ah"><button class="ab" id="qzBk" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div style="flex:1"><h2>'+t+'</h2><small>'+s+'</small></div></div>';
    async function render(){ page.innerHTML=head("🏆 مسابقة بصمة","جاري التحميل…"); page.querySelector("#qzBk").onclick=back;
      let E=null; try{ const s=await F.getDoc(F.doc(F.db,"evt","quiz")); E=s.exists()?s.data():null; }catch(e){}
      EV=E; if(!E||!E.on) return form(null);
      const a=+E.at, e=a+(+E.dur)*60000, t=now(), ph=t<a?"soon":t<=e?"live":"end";
      let L=[]; try{ const sn=await F.getDocs(F.query(F.collection(F.db,"qz"),F.where("ev","==",E.id),F.limit(1000))); sn.forEach(d=>L.push(Object.assign({u:d.id},d.data()))); }catch(x){}
      const dn=L.filter(x=>x.done).length;
      page.innerHTML=head("🏆 "+esc(E.title||"مسابقة بصمة"),ph==="soon"?"تبدي "+when(a):ph==="live"?"🔴 شغّالة هسة · تخلص "+when(e):"خلصت")
        +'<div id="qzA"><div class="rp"><b>🏆 '+(E.n||0)+' سؤال'+(+E.sec>0?' · '+E.sec+' ثانية لكل سؤال':' · '+E.dur+' دقيقة')+'</b><p style="margin:6px 0 0">👥 دخلوا: <b>'+L.length+'</b> · سلّموا: <b>'+dn+'</b></p></div>'
        +(ph==="end"?'<button class="qbb g" id="qzCalc">📊 احسب النتائج وانشرها للطلاب</button>':'')
        +(ph==="live"?'<button class="qbb s" id="qzEnd">⏹ خلّص المسابقة هسة</button>':'')
        +(ph==="soon"?'<button class="qbb s" id="qzEdit">✏️ عدّل الأسئلة أو الوقت</button>':'')
        +'<button class="qbb s" id="qzRe">🔄 تحديث</button><button class="qbb r" id="qzOff">🗑 ألغِ المسابقة</button><div id="qzOut"></div></div>';
      page.querySelector("#qzBk").onclick=back; $("qzRe").onclick=render;
      $("qzOff").onclick=async()=>{ if(!confirm("تلغي المسابقة؟ تختفي من عند الطلاب")) return; await F.setDoc(F.doc(F.db,"evt","quiz"),{on:false,id:E.id}); EV=null; card(); render(); };
      if($("qzEnd")) $("qzEnd").onclick=async()=>{ if(!confirm("تخلّص المسابقة هسة؟")) return; const m=Math.max(1,Math.ceil((now()-a)/60000)); await F.updateDoc(F.doc(F.db,"evt","quiz"),{dur:m}); setTimeout(render,1500); };
      if($("qzEdit")) $("qzEdit").onclick=async()=>{ let K=null; try{ const k=await F.getDoc(F.doc(F.db,"quizkey",E.id)); K=k.exists()?k.data():null; }catch(x){} form(E,K); };
      if($("qzCalc")) $("qzCalc").onclick=()=>calc(E,L); }
    async function calc(E,L){ const o=$("qzOut"); o.innerHTML='<p>جاري الحساب…</p>'; let K=null;
      try{ const k=await F.getDoc(F.doc(F.db,"quizkey",E.id)); K=k.exists()?k.data():null; }catch(e){} if(!K){ o.innerHTML='<div class="em">ما لكيت الأجوبة الصحيحة</div>'; return; }
      const qs=E.qs||[], end=(+E.at)+(+E.dur)*60000;
      const R=L.map(x=>{ const a=x.a||[]; let s=0; qs.forEach((q,i)=>{ if(same(q,a[i],K.k[i])) s++; }); const s0=x.st&&x.st.toMillis?x.st.toMillis():+E.at, e0=x.en&&x.en.toMillis?x.en.toMillis():end; return {u:x.u,n:String(x.n||"طالب").slice(0,30),s,t:Math.max(0,Math.min(e0,end)-s0)}; })
        .sort((a,b)=>b.s-a.s||a.t-b.t).slice(0,500);
      await F.setDoc(F.doc(F.db,"evt","quizres"),{id:E.id,n:qs.length,r:R,t:Date.now()}); RES={id:E.id,n:qs.length,r:R}; card();
      o.innerHTML='<div class="rp" style="margin-top:12px"><b>✅ انتشرت النتائج</b></div>'+R.slice(0,10).map((x,i)=>'<div class="rp" style="margin-top:8px;display:flex;gap:10px"><b style="color:#FFD86B">'+(["🥇","🥈","🥉"][i]||i+1)+'</b><span style="flex:1">'+esc(x.n)+'</span><small>'+x.s+'/'+qs.length+' · '+dur(x.t)+'</small></div>').join(""); }
    /* v596: الأسئلة تتولد لوحدها: جمع، طرح، ضرب، قسمة — الإدارة تختار العمليات والصعوبة والعدد */
    const RN=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    const LV={1:{n:"سهل"},2:{n:"متوسط"},3:{n:"صعب"}};
    function gen(op,lv){ let a,b,k;
      if(op==="+"||op==="-"){ const r=lv===1?[1,20]:lv===2?[10,99]:[100,999]; a=RN(r[0],r[1]); b=RN(r[0],r[1]); if(op==="-"&&b>a) [a,b]=[b,a]; k=op==="+"?a+b:a-b; }
      else if(op==="×"){ if(lv===1){ a=RN(2,9); b=RN(2,9); } else if(lv===2){ a=RN(6,15); b=RN(3,12); } else { a=RN(12,49); b=RN(6,25); } k=a*b; }
      else { if(lv===1){ b=RN(2,9); k=RN(2,9); } else if(lv===2){ b=RN(3,12); k=RN(6,15); } else { b=RN(6,25); k=RN(12,49); } a=b*k; }
      return {q:a+" "+op+" "+b+" = ؟",k:String(k)}; }
    function form(E,K){
      const D={title:E?E.title:"مسابقة الحساب السريع",pz:E?E.pz||"":"",at:E?+E.at:Math.ceil((Date.now()+30*60000)/300000)*300000,dur:E?+E.dur:5,ops:E&&E.ops?E.ops.slice():["+","-","×","÷"],lv:E&&E.lv?E.lv:1,cnt:E?+E.n||20:20,sec:E&&E.sec?+E.sec:10};
      let Qs=E&&E.qs&&K&&K.k?E.qs.map((q,i)=>({q:q.q,k:String(K.k[i])})):null;
      const mk=()=>{ Qs=[]; for(let i=0;i<D.cnt;i++){ const op=D.ops[i%D.ops.length]; let g, t=0; do{ g=gen(op,D.lv); t++; }while(Qs.some(x=>x.q===g.q)&&t<30); Qs.push(g); } for(let i=Qs.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [Qs[i],Qs[j]]=[Qs[j],Qs[i]]; } };
      if(!Qs) mk();
      const OPN={"+":"➕ جمع","-":"➖ طرح","×":"✖️ ضرب","÷":"➗ قسمة"};
      function draw(){ page.innerHTML=head("🏆 "+(E?"عدّل المسابقة":"مسابقة جديدة"),"أسئلة حساب تتولد لوحدها")
        +'<div id="qzA"><div class="fl"><label>اسم المسابقة</label><input id="qT" maxlength="40" value="'+esc(D.title)+'"></div>'
        +'<div class="fl"><label>وقت البداية</label><input type="datetime-local" id="qA" value="'+loc(D.at)+'"></div>'
        +'<div class="fl"><label>وقت كل سؤال (ثواني) — يخلص ويعبر للسؤال اللي بعده</label><div class="sg">'+[5,10,15,20,30].map(x=>'<button data-sc="'+x+'" class="'+(D.sec===x?"on":"")+'">'+x+' ث</button>').join("")+'</div></div>'
        +'<div class="fl"><label>العمليات</label><div class="sg">'+Object.keys(OPN).map(o=>'<button data-op="'+o+'" class="'+(D.ops.indexOf(o)>=0?"on":"")+'">'+OPN[o]+'</button>').join("")+'</div></div>'
        +'<div class="fl"><label>الصعوبة</label><div class="sg">'+[1,2,3].map(l=>'<button data-lv="'+l+'" class="'+(D.lv===l?"on":"")+'">'+LV[l].n+'</button>').join("")+'</div></div>'
        +'<div class="fl"><label>عدد الأسئلة</label><div class="sg">'+[10,20,30,50].map(c=>'<button data-cn="'+c+'" class="'+(D.cnt===c?"on":"")+'">'+c+'</button>').join("")+'</div></div>'
        +'<div class="qq"><div class="qh"><b>الأسئلة ('+Qs.length+')</b><button class="dl" id="qNew" style="background:#ffffff10;color:#FFD86B">🔀 ولّد غيرها</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;direction:ltr">'
          +Qs.map((q,i)=>'<div style="background:#111;border-radius:10px;padding:7px 9px;font-size:13.5px;font-weight:700"><span style="color:#888">'+(i+1)+'.</span> '+esc(q.q.replace(" = ؟",""))+' = <span style="color:#FFD86B">'+esc(q.k)+'</span></div>').join("")+'</div></div>'
        +'<div class="rp" style="margin-top:4px;font-size:13px">⏱ المسابقة كلها ≈ '+Math.ceil(Qs.length*D.sec/60)+' دقيقة للطالب، والدخول مفتوح 5 دقايق بعد البداية</div>'
        +'<button class="qbb g" id="qGo">🚀 '+(E?"احفظ التعديل":"أطلق المسابقة")+'</button><div class="em" id="qEr"></div></div>';
        page.querySelector("#qzBk").onclick=E?render:back;
        const sync=()=>{ D.title=$("qT").value; const v=new Date($("qA").value).getTime(); if(v) D.at=v; };
        page.querySelectorAll("[data-sc]").forEach(b=>b.onclick=()=>{ sync(); D.sec=+b.dataset.sc; draw(); });
        page.querySelectorAll("[data-op]").forEach(b=>b.onclick=()=>{ sync(); const o=b.dataset.op, x=D.ops.indexOf(o); if(x>=0){ if(D.ops.length>1) D.ops.splice(x,1); } else D.ops.push(o); D.ops.sort((a,b)=>"+-×÷".indexOf(a)-"+-×÷".indexOf(b)); mk(); draw(); });
        page.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{ sync(); D.lv=+b.dataset.lv; mk(); draw(); });
        page.querySelectorAll("[data-cn]").forEach(b=>b.onclick=()=>{ sync(); D.cnt=+b.dataset.cn; mk(); draw(); });
        $("qNew").onclick=()=>{ sync(); mk(); draw(); };
        $("qGo").onclick=async()=>{ sync(); const er=$("qEr"); er.textContent="";
          if(!E&&D.at<Date.now()-60000){ er.textContent="وقت البداية لازم يكون بعد هسة"; return; }
          const b=$("qGo"); b.disabled=true; b.textContent="جاري الإطلاق…";
          const id=E?E.id:"q"+Date.now().toString(36);
          try{ await F.setDoc(F.doc(F.db,"quizkey",id),{k:Qs.map(q=>q.k)});
            await F.setDoc(F.doc(F.db,"evt","quiz"),{id,on:true,title:D.title.trim()||"مسابقة الحساب السريع",pz:"",at:D.at,dur:Math.ceil(Qs.length*D.sec/60)+5,sec:D.sec,n:Qs.length,qs:Qs.map(q=>({q:q.q})),ops:D.ops,lv:D.lv,t:Date.now()});
            window.toast&&window.toast(E?"✅ انحفظ التعديل":"✅ انطلقت المسابقة"); lastL=0; load(true); render(); }
          catch(e){ b.disabled=false; b.textContent="🚀 أطلق المسابقة"; er.textContent="تعذّر الحفظ ("+(e&&(e.code||e.message)||"?")+") — تأكد إنك نشرت قواعد Firebase الجديدة"; } }; }
      draw(); }
    render(); };
})();
