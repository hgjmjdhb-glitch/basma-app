/* مدخل مختبر الفيزياء: بطاقة بالشاشة الرئيسية + تحميل ملفات المختبر عند الحاجة فقط */
(function(){
"use strict";
const FILES=["lab3d.js","lab3g.js","lab_a1.js","lab_a2.js","lab_les.js","lab_book.js"];
let P=null;
/* three.js (MIT) يتحمّل كوحدة ES؛ إذا فشل (جهاز قديم) يشتغل المحرك البسيط */
function three(){ try{ return Promise.all([import("./lib3d/three.js"),import("./lib3d/OrbitControls.js"),import("./lib3d/RoomEnvironment.js"),import("./lib3d/RoundedBoxGeometry.js")])
  .then(([T,O,R,B])=>{ window.L3.T={THREE:T,OrbitControls:O.OrbitControls,RoomEnvironment:R.RoomEnvironment,RoundedBoxGeometry:B.RoundedBoxGeometry}; }).catch(()=>{}); }catch(e){ return Promise.resolve(); } }
function load(){ if(P) return P; P=FILES.reduce((pr,f)=>pr.then(()=>new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=f; s.onload=ok; s.onerror=()=>{P=null;no(new Error(f));}; document.head.appendChild(s); })),Promise.resolve()).then(three).then(teacher); return P; }
/* أستاذ بصمة (الصوت والشخصية) من study.js إذا بعده ما تحمّل */
function teacher(){ if(window.STUDY){ try{ window.STUDY._tts.info(); }catch(e){} return; } return new Promise(ok=>{ const s=document.createElement("script"); s.src="study.js"; s.onload=ok; s.onerror=ok; document.head.appendChild(s); }); }
window.labOpen=id=>{ const b=document.getElementById("lbHome"); if(b) b.classList.add("ld");
  load().then(()=>{ window.L3.open(id); }).catch(()=>{ try{ window.toast&&window.toast("ما تحمّل المختبر، تأكد من النت وجرّب مرة ثانية"); }catch(e){} }).finally(()=>{ if(b) b.classList.remove("ld"); }); };
function card(){
  if(document.getElementById("lbHome")) return;
  const anc=document.getElementById("ctHome")||document.querySelector(".bhome #bkRank"); if(!anc) return;
  const st=document.createElement("style"); st.textContent=`.bhome .lbHome{margin-top:12px}.brank .bi.lb{background:#152C3A;color:#5EC8F2}html[data-mode=light] .brank .bi.lb{background:#E1F4FC;color:#0A7FB0}.lbHome.ld .bi{animation:lbSp 1s linear infinite}@keyframes lbSp{to{transform:rotate(360deg)}}`;
  document.head.appendChild(st);
  const b=document.createElement("button"); b.id="lbHome"; b.type="button"; b.className="brank lbHome";
  b.innerHTML=`<span class="bi lb"><svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg></span><span class="bt"><b>مختبر الفيزياء 3D</b><small>١٧ نشاط تفاعلي · جرّب التجربة بيدك</small></span><span class="n" style="font-size:18px">←</span>`;
  anc.insertAdjacentElement("afterend",b); b.onclick=()=>window.labOpen();
}
/* رسومات الأحياء */
const DWF=["dw.js","dw_b1.js","dw_b2.js","dw_b3.js"]; let DP=null;
function dwLoad(){ if(DP) return DP; DP=DWF.reduce((pr,f)=>pr.then(()=>new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=f; s.onload=ok; s.onerror=()=>{DP=null;no(new Error(f));}; document.head.appendChild(s); })),Promise.resolve()).then(teacher); return DP; }
window.dwOpen=id=>{ const b=document.getElementById("dwHome"); if(b) b.classList.add("ld"); dwLoad().then(()=>window.DW.open(id)).catch(()=>{ try{ window.toast&&window.toast("ما تحمّلت الرسومات، تأكد من النت"); }catch(e){} }).finally(()=>{ if(b) b.classList.remove("ld"); }); };
function card2(){ if(document.getElementById("dwHome")) return; const anc=document.getElementById("lbHome"); if(!anc) return;
  const st=document.createElement("style"); st.textContent=`.bhome .dwHome{margin-top:12px}.brank .bi.dw{background:#16301F;color:#5FD38D}html[data-mode=light] .brank .bi.dw{background:#E2F6E9;color:#1E8E5A}.dwHome.ld .bi{animation:lbSp 1s linear infinite}`; document.head.appendChild(st);
  const b=document.createElement("button"); b.id="dwHome"; b.type="button"; b.className="brank dwHome";
  b.innerHTML=`<span class="bi dw"><svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span><span class="bt"><b>رسومات الأحياء الوزارية</b><small>الأستاذ يرسم ويشرح · أشّر وارسم بنفسك</small></span><span class="n" style="font-size:18px">←</span>`;
  anc.insertAdjacentElement("afterend",b); b.onclick=()=>window.dwOpen(); }
function cards(){ card(); card2(); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",cards); else cards();
setTimeout(cards,1600);
})();
