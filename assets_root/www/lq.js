/* v366: الألقاب — كل لقب يحتاج سلسلة أيام + ساعات دراسة + أصدقاء، ويطلع بصف الاسم */
(function(){
  /* [id, اسم الولد, اسم البنت, أعلى سلسلة أيام, ساعات, أصدقاء, الطبقة] */
  const LQ = [
    ["new","طالب جديد","طالبة جديدة",0,0,0,0],
    ["fs","أول الطريق","أول الطريق",1,1,0,0],
    ["st","بداية بصمة","بداية بصمة",2,2,1,0],
    ["mt","مثابر","مثابرة",3,4,1,0],
    ["sm","شمعة الصف","شمعة الصف",4,6,1,0],
    ["qh","قلبه على الكتاب","قلبها على الكتاب",4,8,1,0],
    ["hm","صاحب همّة","صاحبة همّة",5,10,2,1],
    ["fj","طالع الفجر","طالعة الفجر",6,14,2,1],
    ["mj","مجتهد","مجتهدة",7,18,3,1],
    ["ql","قلم ما يوگف","قلم ما يوگف",8,23,3,1],
    ["hr","حريص","حريصة",10,30,3,1],
    ["rk","رفيق الكتاب","رفيقة الكتاب",12,38,4,1],
    ["nf","نَفَس طويل","نَفَس طويل",13,44,4,1],
    ["mz","متميّز","متميّزة",14,50,5,2],
    ["sr","سهران على الحلم","سهرانة على الحلم",17,60,5,2],
    ["az","صاحب عزيمة","صاحبة عزيمة",21,72,6,2],
    ["fr","فارس المراجعة","فارسة المراجعة",24,84,6,2],
    ["mf","متفوّق","متفوّقة",30,100,7,2],
    ["nr","نجم صاعد","نجمة صاعدة",35,115,8,2],
    ["dj","دجلة ما تنضب","دجلة ما تنضب",40,130,8,2],
    ["nj","نجم الصف","نجمة الصف",45,150,9,3],
    ["qs","قاهر الصعاب","قاهرة الصعاب",50,170,10,3],
    ["sq","صقر بصمة","صقرة بصمة",55,190,10,3],
    ["bw","بطل الوزاري","بطلة الوزاري",60,215,11,3],
    ["nk","نخلة ما تنحني","نخلة ما تنحني",70,240,12,3],
    ["sy","سيّد الوقت","سيّدة الوقت",80,265,13,3],
    ["ab","عبقري بصمة","عبقرية بصمة",90,300,14,3],
    ["fq","فخر العراق","فخر العراق",100,340,15,4],
    ["ar","أسد الرافدين","لبوة الرافدين",110,375,16,4],
    ["os","أسطورة السادس","أسطورة السادس",120,410,18,4],
    ["nb","نور بغداد","نور بغداد",135,450,19,4],
    ["sa","صانع المجد","صانعة المجد",150,500,20,4],
    ["zh","عزيمة من ذهب","عزيمة من ذهب",165,550,22,4],
    ["db","بصمة ذهبية","بصمة ذهبية",180,600,24,5],
    ["ml","ملك المثابرة","ملكة المثابرة",200,660,25,5],
    ["sh","شمس الرافدين","شمس الرافدين",225,720,26,5],
    ["bb","أسطورة بابل","أسطورة بابل",250,800,28,5],
    ["aw","الأوّل على العراق","الأولى على العراق",280,900,29,5],
    ["kh","بصمة خالدة","بصمة خالدة",300,1000,30,5]
  ];
  const TIER = [["#9AA4B2","عادي"],["#C98B4E","برونزي"],["#AEB9C4","فضّي"],["#E8B931","ذهبي"],["#4FC8E0","ماسي"],["#B07CFF","أسطوري"],["#FF6A3D","بطولة"]];
  /* v392: لقب خاص لبطل دوري بصمة (يعطيه المشرف من إعلان الفائز) */
  const SPT = ["lgw","بطل دوري بصمة","بطلة دوري بصمة",0,0,0,6];
  const spOk = uid => !!(uid && window.LGW && window.LGW.has(String(uid)));
  const T = i => i === -2 ? SPT : LQ[i];
  const idx = id => LQ.findIndex(t => t[0] === id);
  const nm = (t, g) => g === "g" ? t[2] : t[1];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch(e){ return null; } };
  const med = (tier, sz) => '<svg class="lqMed" viewBox="0 0 24 24" width="'+(sz||22)+'" height="'+(sz||22)+'" aria-hidden="true">'+(tier===5?'<defs><linearGradient id="lqG'+sz+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD66B"/><stop offset=".5" stop-color="#B07CFF"/><stop offset="1" stop-color="#4FC8E0"/></linearGradient></defs>':'')+
    '<path d="M8 2h8l-2 6h-4z" fill="'+TIER[tier][0]+'" opacity=".55"/><circle cx="12" cy="15" r="7" fill="'+(tier===5?'url(#lqG'+sz+')':TIER[tier][0])+'"/><path d="M12 11.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" opacity=".92"/></svg>';
  /* شارة اللقب جنب الاسم */
  const chip = (t, g) => '<span class="lqChip t'+t[6]+'">'+med(t[6], 13)+'<span>'+esc(nm(t, g))+'</span></span>';

  function data(){ const d = window.lqData && window.lqData(); if (!d) return null; const fk = "basma_lqf_" + (d.uid||"");
    let f = d.fr||0; if (d.frOk) ls(fk, String(f)); else f = Math.max(f, +(ls(fk)||0) || 0);
    return { best: d.best||0, hrs: (d.total||0)*25/60, fr: f, uid: d.uid, gd: d.gd||"" }; }
  const okFor = (t, d) => d.best >= t[3] && d.hrs >= t[4] && d.fr >= t[5];
  /* اللقب اللي ينفتح يبقى مفتوح (حتى لو حذف صديق) */
  function unlocked(d){
    const k = "basma_lqu_" + (d.uid||""), saved = +(ls(k)||0) || 0; let hi = 0;
    LQ.forEach((t, i) => { if (okFor(t, d)) hi = i; });
    const top = Math.max(saved, hi); if (top > saved) ls(k, String(top)); return top;
  }
  const hidden = () => (window.UI || {}).lq === "-";
  function chosen(d){ const top = unlocked(d), u = (window.UI || {}).lq; if (u === "lgw" && spOk(d.uid)) return -2; const i = idx(u); return (i >= 0 && i <= top) ? i : top; }

  /* للملف مالتي */
  window.lqMine = function(){ const d = data(); if (!d) return null; const t = T(chosen(d)); return t ? nm(t, d.gd) : null; };
  let tAt = 0;
  window.lqMineChip = function(){ const d = data(); if (!d) return ""; if (Date.now() - tAt > 3000) { tAt = Date.now(); tick(d); } if (hidden()) return ""; return chip(T(chosen(d)), d.gd); };
  window.lqMineName = function(){ const d = data(); if (!d) return ""; return hidden() ? "مخفي" : nm(T(chosen(d)), d.gd); };
  /* لغيري: نتأكد من الأيام والساعات من بياناته العامة */
  function other(r){ if (!r || !r.lq || r.lq === "-") return null; if (r.lq === "lgw") return spOk(r.id) ? SPT : null; const t = LQ[idx(r.lq)]; if (!t) return null;
    const best = Math.max(r.best||0, r.streak||0), hrs = (r.total||0)*25/60; return (best >= t[3] && hrs >= t[4]) ? t : null; }
  window.lqOf = function(r){ const t = other(r); return t ? nm(t, r.gd) : null; };
  window.lqChipOf = function(r, me){ if (me) return window.lqMineChip(); const t = other(r); return t ? chip(t, r.gd) : ""; };
  /* يضيف الشارة لعنصر اسم */
  /* الاسم يصغر شوية إذا طويل حتى يبين كامل ويا اللقب، وإذا قصير يبقى بحجمه الطبيعي */
  const RO = ("ResizeObserver" in window) ? new ResizeObserver(es => es.forEach(e => fit(e.target))) : null;
  const over = t => { try { const r = document.createRange(); r.selectNodeContents(t); return Math.max(t.scrollWidth, r.getBoundingClientRect().width) > t.clientWidth + 1; } catch(e){ return t.scrollWidth > t.clientWidth + 1; } };
  function fit(el){
    const t = el.querySelector(".lqNm"), c = el.querySelector(".lqChip"); if (!t || !el.clientWidth) return;
    if (!el.dataset.fs) el.dataset.fs = parseFloat(getComputedStyle(el).fontSize) || 15;
    const base = +el.dataset.fs, min = Math.max(10, base * .68), cmin = 8.5;
    let fs = base; t.classList.remove("lqWrap"); t.style.fontSize = fs + "px"; if (c) { c.style.fontSize = ""; c.style.padding = ""; }
    let n = 0; while (over(t) && fs > min && n++ < 20) { fs -= .5; t.style.fontSize = fs + "px"; }
    /* إذا بعده ما يكفي، نصغّر اللقب هم شوية */
    if (c && over(t)) { let cf = 10.5; while (over(t) && cf > cmin) { cf -= .5; c.style.fontSize = cf + "px"; c.style.padding = "1px 6px 1px 5px"; } }
    /* اسم طويل كلش: ينزل لسطرين حتى يبين كامل */
    if (over(t)) { t.classList.add("lqWrap"); t.style.fontSize = Math.max(min, base * .8) + "px"; }
  }
  const refit = () => document.querySelectorAll(".lqFit").forEach(fit);
  try { document.fonts && document.fonts.ready.then(refit); } catch(e){}
  window.lqAddChip = function(el, r, me){ if (!el || el.querySelector(".lqChip")) return; const h = window.lqChipOf(r, me); if (!h) return;
    if (el.classList.contains("pname") || el.classList.contains("cpLq")) { el.insertAdjacentHTML("beforeend", h); return; }
    const w = document.createElement("span"); w.className = "lqNm"; while (el.firstChild) w.appendChild(el.firstChild);
    el.appendChild(w); el.insertAdjacentHTML("beforeend", h); el.classList.add("lqFit");
    if (RO) RO.observe(el); requestAnimationFrame(() => fit(el)); setTimeout(() => fit(el), 450); };

  /* لقب جديد انفتح؟ */
  function tick(d){
    const k = "basma_lqn_" + (d.uid||""), seen = ls(k), top = unlocked(d);
    if (seen === null) { ls(k, String(top)); return; }
    if (top > +seen) { ls(k, String(top)); const t = LQ[top];
      setTimeout(() => { try { (window.toast||(()=>{}))("🏅 فتحت لقب جديد: «"+nm(t, d.gd)+"» وصار يطلع جنب اسمك"); (window.confettiFx||(()=>{}))(); } catch(e){} }, 900);
      const UI = window.UI; if (UI && UI.lq !== "-" && UI.lq !== "lgw" && (!UI.lq || idx(UI.lq) < top)) { UI.lq = t[0]; window.saveUI && window.saveUI(); window.lqSave && window.lqSave(t[0]); }
    }
  }

  function need(t, d){
    const p = [[d.best, t[3], "يوم سلسلة", "flame"], [Math.floor(d.hrs), t[4], "ساعة دراسة", "clock"], [d.fr, t[5], "صديق", "users"]];
    return '<div class="lqNeed">' + p.map(([v, n, l, ic]) => { const ok = v >= n, pc = n ? Math.min(100, v / n * 100) : 100;
      return '<div class="lqN'+(ok?" ok":"")+'"><svg class="ic sm"><use href="#i-'+ic+'"/></svg><span>'+(ok?n:Math.min(v,n)+" من "+n)+' '+l+'</span><i><b style="width'+':'+pc.toFixed(0)+'%"></b></i></div>'; }).join("") + '</div>';
  }

  window.lqRender = function(){ const d = data(); if (d) tick(d); };

  /* صفحة ألقابي: صفحة كاملة، بطاقات مرتبة، وكل بطاقة بيها مهامها */
  const TASK = [["flame","سلسلة أيام","يوم",3],["clock","ساعات دراسة","ساعة",4],["users","أصدقاء","صديق",5]];
  function card(t, i, d, top, cur, hid){
    const op = i <= top, on = op && i === cur && !hid, vals = [d.best, Math.floor(d.hrs), d.fr];
    let doneN = 0, pc = 0;
    const tasks = TASK.map(([ic, lab, u, k], j) => { const n = t[k], v = Math.min(vals[j], n), ok = op || vals[j] >= n; if (ok) doneN++; pc += n ? (ok ? 1 : v / n) : 1;
      return '<li class="'+(ok?"ok":"")+'"><span class="lqTi">'+(ok?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':'<svg class="ic sm"><use href="#i-'+ic+'"/></svg>')+'</span><span class="lqTl">'+(n ? n+" "+u : "بدون "+lab)+'</span>'+(ok||!n?'':'<span class="lqTv">'+v+'/'+n+'</span>')+'</li>'; }).join("");
    pc = Math.round(pc / 3 * 100);
    return '<div class="lqC t'+t[6]+(op?" op":"")+(on?" on":"")+'" style="--tc:'+TIER[t[6]][0]+'">' +
      '<div class="lqCtop">'+med(t[6], 40)+(on?'<span class="lqBadge">لقبك</span>':op?'':'<svg class="lqLk" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>')+'</div>' +
      '<b class="lqCn">'+esc(nm(t, d.gd))+'</b><small class="lqCt">'+TIER[t[6]][1]+'</small>' +
      '<div class="lqCm">المهام</div><ul class="lqTs">'+tasks+'</ul>' +
      (op ? (on ? '<div class="lqCb cur">يطلع جنب اسمك</div>' : '<button type="button" class="lqCb" data-i="'+i+'">اختاره</button>') : '<div class="lqCp"><i style="width:'+pc+'%"></i></div><div class="lqCpt">'+doneN+' من 3 مهام · '+pc+'%</div>') + '</div>';
  }
  function open(){
    const d = data(); if (!d) return; tick(d); const top = unlocked(d), cur = chosen(d), hid = hidden(), nx = LQ[top + 1];
    let o = document.getElementById("lqPg"); if (!o) { o = document.createElement("div"); o.id = "lqPg"; o.className = "lqPg"; document.body.appendChild(o); }
    const keep = o.classList.contains("hide") ? 0 : (o.querySelector(".lqPb") || {}).scrollTop || 0;
    let h = '<div class="lqPh"><button type="button" class="lqBk" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><b>ألقابي</b><span class="lqCnt">'+(top+1)+' من '+LQ.length+'</span></div><div class="lqPb">' +
      '<div class="lqHero t'+T(cur)[6]+'" style="--tc:'+TIER[T(cur)[6]][0]+'">'+med(T(cur)[6], 56)+'<div><small>لقبك الحالي</small>'+(hid?'<b class="lqOffT">مخفي</b>':'<div>'+chip(T(cur), d.gd)+'</div>')+
      '<label class="lqHide"><input type="checkbox" id="lqHideCb"'+(hid?' checked':'')+'> لا تطلّع لقب جنب اسمي</label></div></div>' +
      '<div class="lqStats"><span><svg class="ic sm"><use href="#i-flame"/></svg><b>'+d.best+'</b><small>أعلى سلسلة</small></span><span><svg class="ic sm"><use href="#i-clock"/></svg><b>'+Math.floor(d.hrs)+'</b><small>ساعة دراسة</small></span><span><svg class="ic sm"><use href="#i-users"/></svg><b>'+d.fr+'</b><small>صديق</small></span></div>';
    if (nx) h += '<h4 class="lqH">اللقب الجاي</h4><div class="lqNextW">'+card(nx, top + 1, d, top, cur, hid)+'</div>';
    if (spOk(d.uid)) { const on = cur === -2 && !hid; h += '<h4 class="lqH" style="--tc:#FF6A3D"><i></i>بطولات<em>👑</em></h4><div class="lqGrid"><div class="lqC t6 op'+(on?' on':'')+'" style="--tc:#FF6A3D"><div class="lqCtop">'+med(6, 40)+(on?'<span class="lqBadge">لقبك</span>':'')+'</div><b class="lqCn">'+esc(nm(SPT, d.gd))+'</b><small class="lqCt">لقب خاص</small><div class="lqCm">كيف حصلت عليه</div><ul class="lqTs"><li class="ok"><span class="lqTi"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="lqTl">فزت بالمركز الأول بدوري بصمة</span></li></ul>'+(on?'<div class="lqCb cur">يطلع جنب اسمك</div>':'<button type="button" class="lqCb" data-i="-2">اختاره</button>')+'</div></div>'; }
    TIER.forEach((x, k) => { if (k === 6) return; const items = LQ.map((t, i) => [t, i]).filter(([t]) => t[6] === k); const g = items.filter(([t, i]) => i <= top).length;
      h += '<h4 class="lqH" style="--tc:'+x[0]+'"><i></i>'+x[1]+'<em>'+g+' من '+items.length+'</em></h4><div class="lqGrid">'+items.map(([t, i]) => card(t, i, d, top, cur, hid)).join("")+'</div>'; });
    o.innerHTML = h + '</div>';
    if (o.classList.contains("hide") || !o.dataset.st) { try { history.pushState({lq:1}, ""); o.dataset.st = 1; } catch(e){} }
    o.classList.remove("hide"); document.documentElement.classList.add("lqOpen");
    o.querySelector(".lqPb").scrollTop = keep;
    const close = () => { if (o.dataset.st) { o.dataset.st = ""; try { history.back(); } catch(e){} } o.classList.add("hide"); document.documentElement.classList.remove("lqOpen"); }, UI = window.UI, set = (v, msg) => { if (!UI) return; UI.lq = v; window.saveUI && window.saveUI(); window.lqSave && window.lqSave(v); if (msg) (window.toast||(()=>{}))(msg); window.lqRefresh && window.lqRefresh(); };
    o.querySelector(".lqBk").onclick = close;
    o.querySelector("#lqHideCb").onchange = e => { set(e.target.checked ? "-" : LQ[unlocked(d)][0], e.target.checked ? "انشال اللقب من جنب اسمك" : "رجع لقبك جنب اسمك"); open(); };
    o.querySelectorAll("button.lqCb").forEach(b => b.onclick = () => { const t = T(+b.dataset.i); set(t[0], "صار لقبك «"+nm(t, d.gd)+"»"); open(); });
  }
  window.lqOpen = open;
  addEventListener("popstate", () => { const o = document.getElementById("lqPg"); if (o && !o.classList.contains("hide")) { o.dataset.st = ""; o.classList.add("hide"); document.documentElement.classList.remove("lqOpen"); } });
})();
