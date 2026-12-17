/* v365: الألقاب — كل لقب يحتاج سلسلة أيام + ساعات دراسة + أصدقاء */
(function(){
  /* [id, الاسم, أيام سلسلة (أعلى سلسلة), ساعات, أصدقاء, الطبقة] */
  const LQ = [
    ["new","طالب جديد",0,0,0,0],
    ["st","بداية بصمة",2,2,1,0],
    ["mt","مثابر",3,5,1,0],
    ["hm","صاحب همّة",5,10,2,1],
    ["mj","مجتهد",7,20,3,1],
    ["hr","حريص",10,35,4,1],
    ["mz","متميّز",14,50,5,2],
    ["az","صاحب عزيمة",21,75,6,2],
    ["mf","متفوّق",30,100,8,2],
    ["nj","نجم الصف",45,150,10,3],
    ["bw","بطل الوزاري",60,220,12,3],
    ["ab","عبقري بصمة",90,300,15,3],
    ["os","أسطورة السادس",120,400,20,4],
    ["db","بصمة ذهبية",180,600,25,4]
  ];
  const TIER = [["#9AA4B2","عادي"],["#C98B4E","برونزي"],["#B8C2CC","فضي"],["#E8B931","ذهبي"],["#5FD4E8","ماسي"]];
  const byId = id => LQ.find(t => t[0] === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e){ return null; } };
  const med = (tier, sz) => '<svg class="lqMed" viewBox="0 0 24 24" width="'+(sz||22)+'" height="'+(sz||22)+'"><path d="M8 2h8l-2 6h-4z" fill="'+TIER[tier][0]+'" opacity=".55"/><circle cx="12" cy="15" r="7" fill="'+TIER[tier][0]+'"/><path d="M12 11.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" opacity=".9"/></svg>';

  function data(){ const d = window.lqData && window.lqData(); if (!d) return null; return { best: d.best||0, hrs: (d.total||0)*25/60, fr: d.fr||0, frOk: !!d.frOk, uid: d.uid }; }
  const okFor = (t, d) => d.best >= t[2] && d.hrs >= t[3] && d.fr >= t[4];
  /* اللقب اللي ينفتح يبقى مفتوح (حتى لو حذف صديق أو انكطعت السلسلة) */
  function unlocked(d){
    const k = "basma_lqu_" + (d.uid||""), saved = +(ls(k)||0) || 0; let hi = 0;
    LQ.forEach((t, i) => { if (okFor(t, d)) hi = i; });
    if (!d.frOk) hi = Math.max(saved, Math.min(hi, saved)); /* قبل ما تتحمل قائمة الأصدقاء لا ننزّل ولا نصعّد بالغلط */
    const top = Math.max(saved, hi);
    if (top > saved) ls(k, String(top));
    return top;
  }
  function chosen(d){ const top = unlocked(d), UI = window.UI || {}, i = LQ.findIndex(t => t[0] === UI.lq); return (i >= 0 && i <= top) ? i : top; }

  /* للملف مالتي */
  window.lqMine = function(){ const d = data(); if (!d) return null; const t = LQ[chosen(d)]; return t ? t[1] : null; };
  /* لملف غيري: نتأكد من الأيام والساعات من بياناته العامة */
  window.lqOf = function(r){ if (!r || !r.lq) return null; const t = byId(r.lq); if (!t) return null;
    const best = Math.max(r.best||0, r.streak||0), hrs = (r.total||0)*25/60; return (best >= t[2] && hrs >= t[3]) ? t[1] : null; };
  window.lqTier = function(name){ const t = LQ.find(x => x[1] === name); return t ? t[5] : 0; };

  /* لقب جديد انفتح؟ */
  function tick(d){
    const k = "basma_lqn_" + (d.uid||""), seen = ls(k), top = unlocked(d);
    if (seen === null) { ls(k, String(top)); return; }
    if (top > +seen) { ls(k, String(top)); const t = LQ[top];
      setTimeout(() => { try { (window.toast||(()=>{}))("🏅 فتحت لقب جديد: «"+t[1]+"»"); (window.confettiFx||(()=>{}))(); } catch(e){} }, 900);
      const UI = window.UI; if (UI && (!UI.lq || LQ.findIndex(x => x[0] === UI.lq) < top)) { UI.lq = t[0]; window.saveUI && window.saveUI(); window.lqSave && window.lqSave(t[0]); }
    }
  }

  function need(t, d){
    const p = [[d.best, t[2], "يوم سلسلة", "flame"], [Math.floor(d.hrs), t[3], "ساعة دراسة", "clock"], [d.fr, t[4], "صديق", "users"]];
    return '<div class="lqNeed">' + p.map(([v, n, l, ic]) => { const ok = v >= n, pc = n ? Math.min(100, v / n * 100) : 100;
      return '<div class="lqN'+(ok?" ok":"")+'"><svg class="ic sm"><use href="#i-'+ic+'"/></svg><span>'+(ok?n:Math.min(v,n)+" من "+n)+' '+l+'</span><i><b style="width:'+pc.toFixed(0)+'%"></b></i></div>'; }).join("") + '</div>';
  }

  /* الكارت بالملف */
  window.lqRender = function(){
    const box = document.getElementById("lqCard"); const d = data(); if (!box || !d) return;
    tick(d);
    const top = unlocked(d), cur = chosen(d), nx = LQ[top + 1], t = LQ[cur];
    box.innerHTML = '<div class="lqHead">'+med(t[5], 34)+'<div><small>لقبك</small><b>'+esc(t[1])+'</b></div><button type="button" class="lqAll">كل الألقاب<em>'+(top+1)+'/'+LQ.length+'</em></button></div>' +
      (nx ? '<div class="lqNext"><small>اللقب الجاي: <b>'+esc(nx[1])+'</b></small>'+need(nx, d)+'</div>' : '<div class="lqNext"><small>وصلت أعلى لقب بالتطبيق 👑</small></div>');
    box.querySelector(".lqAll").onclick = open;
  };

  function open(){
    const d = data(); if (!d) return; const top = unlocked(d), cur = chosen(d);
    let o = document.getElementById("lqOv"); if (!o) { o = document.createElement("div"); o.id = "lqOv"; o.className = "lqOv"; document.body.appendChild(o); }
    o.innerHTML = '<div class="lqSh" role="dialog" aria-label="الألقاب"><div class="lqShT"><b>الألقاب</b><button type="button" class="lqX" aria-label="سد">✕</button></div>' +
      '<p class="lqHint">كل لقب يحتاج ثلاث شغلات سوا: أعلى سلسلة أيام وصلتها، ساعات دراستك الكلية، وعدد أصدقائك. اللقب اللي تفتحه يبقى إلك، وتگدر تختار أي لقب مفتوح يطلع بملفك.</p><div class="lqList">' +
      LQ.map((t, i) => { const op = i <= top, on = i === cur;
        return '<div class="lqRow'+(op?" op":"")+(on?" on":"")+'">'+med(t[5], 30)+'<div class="lqRb"><b>'+esc(t[1])+'</b><small>'+TIER[t[5]][1]+'</small>'+(op?'':need(t, d))+'</div>'+
          (on ? '<span class="lqCur">لقبك</span>' : op ? '<button type="button" class="lqPick" data-i="'+i+'">اختاره</button>' : '<svg class="ic sm lqLock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>')+'</div>'; }).join("") + '</div></div>';
    o.classList.remove("hide");
    const close = () => o.classList.add("hide");
    o.onclick = e => { if (e.target === o) close(); };
    o.querySelector(".lqX").onclick = close;
    o.querySelectorAll(".lqPick").forEach(b => b.onclick = () => { const t = LQ[+b.dataset.i], UI = window.UI; if (!UI) return; UI.lq = t[0]; window.saveUI && window.saveUI(); window.lqSave && window.lqSave(t[0]); (window.toast||(()=>{}))("صار لقبك «"+t[1]+"»"); close(); window.lqRefresh && window.lqRefresh(); });
  }
  window.lqOpen = open;
})();
