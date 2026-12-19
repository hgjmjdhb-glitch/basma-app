/* بصمة — تخفيف تلقائي للمؤثرات الثقيلة على الجوالات الضعيفة + إيقاف الحركة بالخلفية */
/* يكتب النص بس إذا تغيّر (حتى التحديث الدوري ما يعيد رسم الصفحة كل نص ثانية) */
window.__sT=function(e,v){ if(!e) return; v=v==null?"":String(v); if(e.textContent!==v) e.textContent=v; };
(function(){
  var d=document.documentElement, n=navigator, c=n.connection||{}, low=false;
  try{
    low=(n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.deviceMemory&&n.deviceMemory<=3)||c.saveData===true;
    var f=localStorage.getItem("basma_perf"); if(f==="1") low=true; else if(f==="0") low=false;
  }catch(e){}
  if(low) d.classList.add("perf-lite");
  var css="html.bg *,html.bg *::before,html.bg *::after{animation-play-state:paused!important}"
   +"html.perf-lite *,html.perf-lite *::before,html.perf-lite *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}"
   +"html.perf-lite .nav,html.perf-lite body .nav{background:color-mix(in srgb,var(--card) 97%,transparent)!important}"
   +"html.perf-lite header.hero{background:color-mix(in srgb,var(--bg) 97%,transparent)!important}"
   +"html.perf-lite .ov{background:rgba(5,5,10,.82)!important}"
   +"html.perf-lite .toast{box-shadow:none!important}";
  var st=document.createElement("style"); st.id="perfCss"; st.textContent=css; (document.head||d).appendChild(st);
  document.addEventListener("visibilitychange",function(){ d.classList.toggle("bg",document.hidden); });
  if(!low) return;
  /* على الجوال الضعيف: نوقّف الحركات اللانهائية ونشيل التمويه الثقيل من ستايلات التطبيق */
  var seen=new WeakSet();
  function pass(){
    try{
      for(var i=0;i<document.styleSheets.length;i++){
        var sh=document.styleSheets[i], rules; if(seen.has(sh)) continue;
        try{ rules=sh.cssRules; }catch(e){ continue; }
        seen.add(sh); walk(rules);
      }
    }catch(e){}
  }
  function walk(rules){
    for(var j=0;j<rules.length;j++){
      var r=rules[j];
      if(r.cssRules&&r.type!==7&&r.type!==8){ walk(r.cssRules); continue; }
      if(!r.style) continue;
      var a=r.style.getPropertyValue("animation")||r.style.getPropertyValue("animation-iteration-count");
      if(a&&/infinite/.test(a)) r.style.setProperty("animation-play-state","paused","important");
      var fl=r.style.getPropertyValue("filter");
      if(fl&&/blur\(/.test(fl)&&!/drop-shadow/.test(fl)) r.style.setProperty("filter","none","important");
    }
  }
  var t; function later(){ clearTimeout(t); t=setTimeout(pass,300); }
  if(document.readyState==="complete") later(); else addEventListener("load",later);
  try{ new MutationObserver(later).observe(document.head,{childList:true}); }catch(e){}
})();
