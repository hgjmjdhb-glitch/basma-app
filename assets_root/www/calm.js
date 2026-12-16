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
    const n=document.createElement("span"); n.className="cpn"; n.textContent=nm?nm.textContent:"";
    const t=document.createElement("span"); t.className="cpt"; t.textContent=tm?tm.textContent:"";
    b.append(a,n,t); b.onclick=()=>L.click(); pd.appendChild(b);
  });
}
function init(){
  cfpBuild();
  const ol=$("blist"); if(ol){ new MutationObserver(podium).observe(ol,{childList:true}); podium(); }
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
