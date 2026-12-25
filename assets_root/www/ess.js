/* v529: إنشاءات الإنكليزي ويا أستاذ بصمة — كل إنشاء 12 قسم، الأستاذ يقرا الإنكليزي بصوت إنكليزي ويرده، وقت لكل قسم وينتقل لوحده،
   ومراجعة تراكمية بعد كل قسم (1-2، 1-3 …). بستايل التطبيق.
   (قبل) v528: إنشاءات الإنكليزي ويا أستاذ بصمة — جملة جملة.
   أستاذ بصمة يحچي بصوته (عراقي) ويقرا الإنكليزي بصوت إنكليزي، كل كلمة إلها معنى وصوت، سرعة الصوت، وقت لكل جملة،
   بعدها إعادة وتضبيط واختبار، ومراجعة تراكمية: 1-2، 1-3، 1-4 … */
(function(){
  "use strict";
  const SAY_URL = "https://super-base-7591.hgjmjdhb.workers.dev/say";
  const ls = { get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const toast = t => { try{ (window.toast || alert)(t); }catch(e){} };
  const F = () => window.bsmFS && window.bsmFS();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let custom = ls.get("ess_custom", []), ov = null, timer = 0, S = {}, gen = 0;

  /* ---------- الإعدادات ---------- */
  const cfg = () => Object.assign({ tch: 1, tm: 0, sp: 0.9 }, ls.get("ess_cfg", {}) || {});
  const setCfg = o => ls.set("ess_cfg", Object.assign(cfg(), o));
  const spd = () => { const v = +cfg().sp; return v >= 0.5 && v <= 1.5 ? v : 0.9; };
  const SPEEDS = [0.6, 0.75, 0.9, 1.15];
  const spLabel = v => v <= 0.6 ? "بطيء" : v <= 0.75 ? "أبطأ" : v <= 0.9 ? "عادي" : "أسرع";

  /* ---------- الصوت ---------- */
  /* gen: كل ما يتغير (وقف/انتقال) تنلغى كل الأصوات اللي بالطريق */
  let au = null, enCloudBad = 0;
  const face = () => ov && ov.querySelector(".essTch .tchW");
  const talk = on => { const W = face(); if (W) W.classList.toggle("talk", !!on); };
  const T = () => (window.STUDY && window.STUDY._tts) || null;
  function stopAll(){ gen++; try{ if (au) { au.onended = au.onerror = null; au.pause(); } }catch(e){} try{ speechSynthesis.cancel(); }catch(e){} try{ const t = T(); if (t) t.stop(); }catch(e){} try{ window.BasmaNative && BasmaNative.stopSpeak && BasmaNative.stopSpeak(); }catch(e){} talk(false); }
  function unlock(){ try{ const t = T(); if (t) t.unlock(); }catch(e){} try{ if (!au) { au = new Audio(); au.preload = "auto"; au.setAttribute("playsinline", ""); } }catch(e){} }
  function enVoice(){ try{ const v = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)); return v.find(x => /google/i.test(x.name) && /US|GB/.test(x.lang)) || v.find(x => /US|GB/.test(x.lang)) || v[0] || null; }catch(e){ return null; } }
  /* الإنكليزي: صوت إنكليزي حقيقي (مو صوت التلفون العربي). نجرب بالترتيب ونتذكر اللي يشتغل:
     0) سيرفرنا /say  1) StreamElements (صوت Brian)  2) Google مباشرة  3) صوت الجهاز */
  const SRC = [
    t => [SAY_URL + "?l=en&t=" + encodeURIComponent(t.slice(0, 300))],
    t => chunks(t, 280).map(p => "https://api.streamelements.com/kappa/v2/speech?voice=Brian&text=" + encodeURIComponent(p)),
    t => chunks(t, 180).map(p => "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=" + encodeURIComponent(p))
  ];
  const chunks = (t, mx) => { const P = []; let c = ""; for (const w of t.split(" ")) { if ((c + " " + w).trim().length > mx) { if (c) P.push(c); c = w; } else c = (c + " " + w).trim(); } if (c) P.push(c); return P; };
  let enSrc = +ls.get("ess_en_src2", 0) || 0, enErr = "";
  /* يشغّل رابط: نجيب الصوت بـ fetch ونشغله blob (نفس طريقة صوت الأستاذ اللي تشتغل بالتطبيق)، وإذا ما صار نشغل الرابط مباشرة.
     لازم يبدي فعلًا (حدث playing) خلال 8 ثواني، وإلا نعتبره فشل */
  const blobs = new Map();
  async function toBlob(u){ if (blobs.has(u)) return blobs.get(u);
    const r = await fetch(u, { mode: "cors" }); if (!r.ok) throw new Error("http" + r.status);
    const ct = r.headers.get("content-type") || ""; if (ct && !/audio|mpeg|octet|ogg|wav/.test(ct)) throw new Error("type");
    const b = await r.blob(); if (b.size < 300) throw new Error("small"); const o = URL.createObjectURL(b); blobs.set(u, o); return o; }
  function playSrc(src, g){ return new Promise((ok, no) => { if (g !== gen) return ok(); try{ unlock(); let done = false, started = false; const end = f => { if (done) return; done = true; clearTimeout(t1); clearTimeout(t2); au.onplaying = au.onended = au.onerror = null; f(); };
      const t1 = setTimeout(() => { if (!started) end(() => no(new Error("timeout"))); }, 8000), t2 = setTimeout(() => end(ok), 40000);
      au.onplaying = () => { started = true; }; au.onended = () => end(ok); au.onerror = () => end(() => no(new Error("err" + (au.error && au.error.code || ""))));
      try{ au.removeAttribute("crossorigin"); }catch(e){}
      au.src = src; au.muted = false; au.playbackRate = spd(); try{ au.preservesPitch = true; }catch(e){}
      const p = au.play(); if (p && p.catch) p.catch(x => end(() => no(new Error((x && x.name) || "play")))); }catch(e){ no(e); } }); }
  async function playUrl(u, g){ let src = null, e1 = "";
    try{ src = await toBlob(u); }catch(e){ e1 = (e && e.message) || "fetch"; }
    if (g !== gen) return;
    if (src) { try{ return await playSrc(src, g); }catch(e){ e1 = "blob:" + ((e && e.message) || e); blobs.delete(u); } }
    if (g !== gen) return;
    try{ return await playSrc(u, g); }catch(e){ throw new Error(e1 + "/direct:" + ((e && e.message) || e)); } }
  function nativeEn(t, g){ return new Promise(res => { const N = window.BasmaNative, id = String(Date.now() % 1e9); let d = false; const fin = ok => { if (!d) { d = true; res(ok); } };
      if (g !== gen) return fin(true);
      if (N && N.speakLang) { window.__ttsEv = (i, ev) => { if (i == id) { if (ev === "done") fin(true); else if (ev === "err") fin(false); } }; try{ N.speakLang(id, t, "en", String(spd())); setTimeout(() => fin(true), 4000 + t.length * 140 / spd()); return; }catch(e){} }
      const v = enVoice(); if (v) { try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = spd(); u.onend = () => fin(true); u.onerror = () => fin(false); speechSynthesis.speak(u); setTimeout(() => fin(true), 3000 + t.length * 120 / spd()); return; }catch(e){} }
      fin(false); }); }
  async function sayEn(t, g){ g = g == null ? gen : g; t = String(t || "").replace(/\s+/g, " ").trim(); if (!t || g !== gen) return;
    talk(true);
    try{
      enErr = ""; const order = [enSrc, 0, 1, 2].filter((v, k, a) => a.indexOf(v) === k && v < 3);
      for (const s of order) { if (g !== gen) return;
        try{ for (const u of SRC[s](t)) { if (g !== gen) return; await playUrl(u, g); }
          if (enSrc !== s) { enSrc = s; ls.set("ess_en_src2", s); } return; }catch(e){ enErr += " " + s + ":" + ((e && e.message) || e); } }
      if (g !== gen) return;
      const ok = await nativeEn(t, g);
      if (!ok) { enErr = enErr || "native"; if (S && S.v && ov) { const m = ov.querySelector("#esMsg"); if (m) m.textContent = "⚠️ الصوت الإنكليزي ما اشتغل، تأكد من النت وجرب مرة ثانية (" + enErr.slice(0, 120) + ")"; } await wait(1200); }
    } finally { talk(false); } }
  window.essVoiceDiag = () => ({ src: enSrc, err: enErr });
  /* العربي: بصوت أستاذ بصمة (نفس صوت الشرح)، وإذا ما متوفر بصوت الجهاز */
  function sayAr(t, g){ g = g == null ? gen : g; t = String(t || "").trim(); if (!t || g !== gen) return Promise.resolve();
    const tt = T(); if (tt) { try{ const W = face(); if (W) { tt.face = W; W.classList.add("talk"); } return Promise.resolve(tt.say(t)).catch(() => {}).then(() => talk(false)); }catch(e){} }
    return new Promise(res => { const N = window.BasmaNative, id = String(Date.now() % 1e9), fin = () => { talk(false); res(); };
      if (N && N.speak) { window.__ttsEv = (i, ev) => { if (i == id && (ev === "done" || ev === "err")) fin(); }; try{ talk(true); N.speak(id, t, "1"); setTimeout(fin, 2500 + t.length * 90); return; }catch(e){} }
      try{ const v = speechSynthesis.getVoices().filter(x => /^ar/i.test(x.lang))[0]; if (!v) return fin(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.onend = u.onerror = fin; talk(true); speechSynthesis.speak(u); setTimeout(fin, 2500 + t.length * 90); }catch(e){ fin(); } }); }
  try{ speechSynthesis.getVoices(); }catch(e){}
  function loadTeacher(){ if (window.STUDY) return Promise.resolve();
    return new Promise(res => { try{ const s = document.createElement("script"); s.src = "study.js"; s.onload = s.onerror = () => res(); document.head.appendChild(s); setTimeout(res, 6000); }catch(e){ res(); } }); }
  function teacherInit(){ try{ const t = T(); if (t) { if (!t.mode) t.init(); t.info && t.info(); } }catch(e){} }
  const avatar = () => { try{ return window.STUDY && window.STUDY._svg ? '<div class="tchW">' + window.STUDY._svg() + '</div>' : '<div class="tchW essTchFb">🧑‍🏫</div>'; }catch(e){ return '<div class="tchW essTchFb">🧑‍🏫</div>'; } };

  /* ---------- الكلمات ---------- */
  const normW = w => String(w).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']/g, "").replace(/'s$/, "");
  const meanW = w => { const d = window.ESS_DICT || {}, k = normW(w); return d[k] || d[k.replace(/'/g, "")] || ""; };
  const cleanW = w => String(w).replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, "");
  const toks = en => String(en).split(/\s+/).filter(Boolean);
  const wordsHtml = (en, line) => toks(en).map((w, k) => '<button class="essW" data-l="' + line + '" data-w="' + k + '">' + esc(w) + '</button>').join(" ");

  /* ---------- المقارنة كلمة كلمة ---------- */
  const words = s => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\s-]/g, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean);
  function lev(a, b){ if (a === b) return 0; const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++){ const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const sim = (a, b) => a === b ? 1 : (a.length >= 4 && lev(a, b) <= 1) ? .75 : 0;
  function compare(target, typed){
    const Tt = words(target), Y = words(typed), m = Tt.length, n = Y.length, D = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) { const s = sim(Tt[i], Y[j]); D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], s ? D[i + 1][j + 1] + s : 0); }
    const mark = new Array(m).fill(0), used = new Array(n).fill(false); let i = 0, j = 0;
    while (i < m && j < n) { const s = sim(Tt[i], Y[j]); if (s && D[i][j] === D[i + 1][j + 1] + s) { mark[i] = s; used[j] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
    const extra = Y.filter((_, k) => !used[k]), got = mark.reduce((a, b) => a + b, 0);
    const pct = m ? Math.max(0, Math.round((got - extra.length * .25) / m * 100)) : 0;
    const raw = toks(target); let k = 0;
    const html = raw.map(w => { const parts = words(w); if (!parts.length) return esc(w); let cls = "ok"; for (const _ of parts) { const s = mark[k++]; if (s === 0) cls = "no"; else if (s < 1 && cls === "ok") cls = "al"; } return '<span class="w-' + cls + '">' + esc(w) + '</span>'; }).join(" ");
    return { pct: Math.min(100, pct), html, extra };
  }

  /* ---------- البيانات ---------- */
  const all = () => (window.ESS_BUILTIN || []).concat(custom);
  const prog = id => Object.assign({ k: 0, best: 0, ok: [] }, ls.get("ess_p_" + id, {}) || {});
  const setProg = (id, p) => ls.set("ess_p_" + id, p);
  async function loadCustom(){ try{ const f = F(); if (!f || !f.db) return; const q = await f.getDocs(f.collection(f.db, "ess")); const L = [];
      q.forEach(d => { const v = d.data(); if (v && Array.isArray(v.lines) && v.lines.length) L.push({ id: "c_" + d.id, t: v.t || "Essay", ar: v.ar || "", u: "إنشاء من الأستاذ", lines: v.lines.map(x => [String(x.en || ""), String(x.ar || "")]), ord: +v.ord || 0, c: 1 }); });
      L.sort((a, b) => a.ord - b.ord); custom = L; ls.set("ess_custom", L); if (S.v === "list") listV(); }catch(e){} }
  const secsFor = en => { const c = cfg(); if (c.tm >= 60) return c.tm; return 180; };
  const mmss = n => { n = Math.max(0, n | 0); return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };

  /* ---------- التصميم: ستايل التطبيق (أسود وذهبي، Readex) ---------- */
  const CSS = `
#essOv{position:fixed;inset:0;z-index:2147480000;background:var(--bg,#000);color:var(--tx,#fff);display:flex;flex-direction:column;direction:rtl;font-family:var(--fd,"Readex Pro",system-ui)}
#essOv *{box-sizing:border-box}
#essOv button{font-family:inherit;-webkit-tap-highlight-color:transparent;color:inherit}
#essOv .esqTop{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 8px}
#essOv .esqTop .tt{flex:1;min-width:0}
#essOv .esqTop h2{margin:0;font:800 19px var(--fd,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#essOv .esqTop small{display:block;font:600 12.5px var(--fd,system-ui);color:var(--mut,#9a9a9a);margin-top:2px}
#essOv .esqX{width:44px;height:44px;border-radius:50%;border:0;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent);display:grid;place-items:center;flex:none}
#essOv .esqB{flex:1;overflow-y:auto;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 22px);-webkit-overflow-scrolling:touch;scrollbar-width:none}
#essOv .esqB::-webkit-scrollbar{display:none}
#essOv .esqSeg{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;margin:2px 0 14px}
#essOv .esqSeg i{height:6px;border-radius:6px;background:color-mix(in srgb,var(--tx,#fff) 12%,transparent)}
#essOv .esqSeg i.d{background:var(--ac,#F2B43C)}
#essOv .esqSeg i.c{background:color-mix(in srgb,var(--ac,#F2B43C) 55%,transparent);animation:esPulse 1.4s ease-in-out infinite}
@keyframes esPulse{50%{opacity:.45}}
#essOv .esqStage{position:relative;display:flex;gap:12px;align-items:stretch}
#essOv .esqTeacher{flex:none;width:104px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
#essOv .esqTeacher .tchW{width:104px;height:200px}
#essOv .esqTeacher b{font:800 12px var(--fd,system-ui);color:var(--ac,#F2B43C);margin-top:4px}
#essOv .essTchFb{display:grid;place-items:center;font-size:64px}
#essOv .esqCard{flex:1;min-width:0;background:var(--card,#141417);border:1px solid color-mix(in srgb,var(--ac,#F2B43C) 22%,transparent);border-radius:24px;padding:16px;position:relative}
#essOv .esqBub{font:700 13.5px/1.7 var(--fd,system-ui);color:var(--mut,#aaa);margin-bottom:10px;display:flex;align-items:center;gap:6px}
#essOv .esqBub:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--ac,#F2B43C);flex:none}
#essOv .esqEn{direction:ltr;text-align:left;font:800 23px/1.6 var(--fd,system-ui);letter-spacing:.1px}
#essOv .esqAr{font:600 15px/1.85 var(--fd,system-ui);color:var(--mut,#a7a7a7);margin-top:12px;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--tx,#fff) 9%,transparent)}
#essOv .esqAr small{display:block;font:800 11.5px var(--fd,system-ui);color:var(--ac,#F2B43C);margin-bottom:2px}
#essOv .essW{all:unset;cursor:pointer;border-radius:8px;padding:0 3px;margin:0 -3px}
#essOv .essW:active,#essOv .essW.on{background:color-mix(in srgb,var(--ac,#F2B43C) 30%,transparent)}
#essOv .esqWB{display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px 12px;border-radius:16px;background:color-mix(in srgb,var(--ac,#F2B43C) 13%,transparent);border:1px solid color-mix(in srgb,var(--ac,#F2B43C) 40%,transparent)}
#essOv .esqWB b{direction:ltr;font:800 19px var(--fd,system-ui)}
#essOv .esqWB span{flex:1;font:700 15.5px var(--fd,system-ui)}
#essOv .esqWB button{border:0;width:44px;height:44px;border-radius:14px;background:var(--ac,#F2B43C);color:#111;display:grid;place-items:center;flex:none}
#essOv .esqTime{display:flex;align-items:center;gap:14px;margin:16px 2px 0}
#essOv .esqRing{flex:none;width:66px;height:66px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--ac,#F2B43C) calc(var(--p,0)*1%),color-mix(in srgb,var(--tx,#fff) 10%,transparent) 0);position:relative}
#essOv .esqRing:before{content:"";position:absolute;inset:6px;border-radius:50%;background:var(--bg,#000)}
#essOv .esqRing span{position:relative;font:800 14px var(--fd,system-ui);direction:ltr}
#essOv .esqTime p{margin:0;flex:1;font:600 13.5px/1.7 var(--fd,system-ui);color:var(--mut,#999)}
#essOv .esqCtl{display:flex;align-items:center;gap:8px;margin-top:14px}
#essOv .esqCtl button{flex:1;min-height:52px;border-radius:16px;border:1px solid color-mix(in srgb,var(--tx,#fff) 12%,transparent);background:var(--card,#141417);font:800 13.5px var(--fd,system-ui);display:flex;align-items:center;justify-content:center;gap:6px}
#essOv .esqCtl button.pp{flex:none;width:64px;height:64px;border-radius:50%;border:0;background:var(--ac,#F2B43C);color:#111}
#essOv .esqGo{display:block;width:100%;min-height:54px;border:0;border-radius:18px;margin-top:12px;font:800 16px var(--fd,system-ui);background:var(--ac,#F2B43C);color:#111}
#essOv .esqGo.gh{background:color-mix(in srgb,var(--tx,#fff) 8%,transparent);color:var(--tx,#fff)}
#essOv .esqGo:disabled{opacity:.5}
#essOv .esqRow{display:flex;gap:8px}#essOv .esqRow .esqGo{flex:1}
#essOv .esqNote{text-align:center;font:600 12.5px var(--fd,system-ui);color:var(--mut,#888);margin-top:10px}
#essOv .esqList{display:flex;flex-direction:column;gap:8px;margin-top:12px}
#essOv .esqP{display:flex;gap:10px;padding:12px;border-radius:18px;background:var(--card,#141417);border:1px solid transparent;align-items:flex-start}
#essOv .esqP i{flex:none;font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:800 12.5px var(--fd,system-ui);background:color-mix(in srgb,var(--tx,#fff) 9%,transparent)}
#essOv .esqP.ok i{background:var(--ac,#F2B43C);color:#111}
#essOv .esqP.now{border-color:var(--ac,#F2B43C);background:color-mix(in srgb,var(--ac,#F2B43C) 10%,var(--card,#141417))}
#essOv .esqP .t{flex:1;min-width:0}
#essOv .esqP .en{direction:ltr;text-align:left;font:700 15.5px/1.6 var(--fd,system-ui)}
#essOv .esqP .ar{font:600 12.5px/1.8 var(--fd,system-ui);color:var(--mut,#999);margin-top:2px}
#essOv .esqHero{display:flex;gap:12px;align-items:flex-end;background:var(--card,#141417);border:1px solid color-mix(in srgb,var(--ac,#F2B43C) 22%,transparent);border-radius:24px;padding:16px 16px 0;margin-bottom:12px;overflow:hidden}
#essOv .esqHero .m{flex:1;min-width:0;padding-bottom:16px}
#essOv .esqHero h3{margin:0 0 6px;font:800 18px/1.5 var(--fd,system-ui);direction:ltr;text-align:left}
#essOv .esqHero p{margin:0;font:600 13.5px/1.8 var(--fd,system-ui);color:var(--mut,#a7a7a7)}
#essOv .esqHero .tchW{width:96px;height:180px;flex:none}
#essOv .esqStat{display:flex;gap:8px;margin-top:12px}
#essOv .esqStat div{flex:1;text-align:center;padding:9px 4px;border-radius:14px;background:color-mix(in srgb,var(--tx,#fff) 6%,transparent)}
#essOv .esqStat b{display:block;font:800 17px var(--fd,system-ui);color:var(--ac,#F2B43C)}#essOv .esqStat small{font:700 11px var(--fd,system-ui);color:var(--mut,#999)}
#essOv .esqItem{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:15px;border-radius:22px;border:1px solid color-mix(in srgb,var(--tx,#fff) 8%,transparent);background:var(--card,#141417);margin-bottom:10px}
#essOv .esqItem .m{flex:1;min-width:0}
#essOv .esqItem .u{display:inline-block;font:800 11.5px var(--fd,system-ui);color:var(--ac,#F2B43C);background:color-mix(in srgb,var(--ac,#F2B43C) 14%,transparent);padding:3px 9px;border-radius:99px;margin-bottom:7px}
#essOv .esqItem b{display:block;font:800 16px/1.45 var(--fd,system-ui);direction:ltr;text-align:left}
#essOv .esqItem small{display:block;font:600 12.5px var(--fd,system-ui);color:var(--mut,#999);margin-top:4px}
#essOv .esqItem .esqRing{width:48px;height:48px}#essOv .esqItem .esqRing:before{inset:5px;background:var(--card,#141417)}#essOv .esqItem .esqRing span{font-size:11.5px}
#essOv .esqSec{font:800 16px var(--fd,system-ui);margin:16px 2px 4px}
#essOv textarea{width:100%;min-height:130px;margin-top:12px;border-radius:18px;border:1px solid color-mix(in srgb,var(--tx,#fff) 14%,transparent);background:var(--card,#141417);color:inherit;font:600 18px/1.6 system-ui;padding:14px;direction:ltr;text-align:left;resize:vertical}
#essOv textarea:focus{outline:2px solid var(--ac,#F2B43C);outline-offset:1px}
#essOv .esqRes{margin-top:12px;padding:16px;border-radius:20px;background:var(--card,#141417)}
#essOv .esqRes .sc{font:800 30px var(--fd,system-ui);color:var(--ac,#F2B43C)}#essOv .esqRes .sc small{font-size:15px;color:var(--mut,#aaa);font-weight:700;margin-inline-start:6px}
#essOv .esqRes .tx{direction:ltr;text-align:left;font-size:17px;line-height:1.9;margin-top:10px}
#essOv .w-ok{color:#34d17a}#essOv .w-al{color:#f5b700;text-decoration:underline wavy}#essOv .w-no{color:#ff6b6b;text-decoration:underline;text-decoration-thickness:2px}
#essOv .esqKey{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--mut,#999);margin-top:10px}
#essOv .esqSh{position:absolute;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;z-index:5}
#essOv .esqShB{width:100%;background:var(--card,#141417);border-radius:24px 24px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px)}
#essOv .esqShB>b{font:800 18px var(--fd,system-ui)}
#essOv .esqShL{font:800 13px var(--fd,system-ui);color:var(--mut,#999);margin:16px 2px 8px}
#essOv .esqSg{display:flex;gap:6px;padding:4px;border-radius:14px;background:color-mix(in srgb,var(--tx,#fff) 6%,transparent)}
#essOv .esqSg button{flex:1;min-height:44px;border:0;border-radius:11px;background:none;font:800 13px var(--fd,system-ui)}
#essOv .esqSg button.on{background:var(--ac,#F2B43C);color:#111}
html.essOpen,html.essOpen body{overflow:hidden}
#essOv .tchS{width:100%;height:100%;overflow:visible;display:block}
#essOv .tchW .tBody{transform-origin:120px 300px;animation:esBr 4s ease-in-out infinite}
#essOv .tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
#essOv .tchW.talk .tHead{animation:esNod 2.4s ease-in-out infinite}
#essOv .tchW .tEye{transform-origin:120px 104px;animation:esBlink 4.6s infinite}
#essOv .tchW .mO{opacity:0}#essOv .tchW.talk .mC{opacity:0}
#essOv .tchW.talk .mO{opacity:1;animation:esTalk .19s ease-in-out infinite alternate}
#essOv .tchW.cheer .tHead{animation:esHop .5s ease 2}
@keyframes esBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes esBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes esTalk{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes esNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.4deg) translateY(1px)}70%{transform:rotate(1.2deg)}}
@keyframes esHop{50%{transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){#essOv *{animation:none!important}}
`;
  const ICO = {
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    spk: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'
  };
  const B = () => ov.querySelector("#essB");
  const H = (t, st) => { ov.querySelector("#essH").textContent = t; ov.querySelector("#essSt").textContent = st || ""; };
  const segs = (e, cur) => { const p = prog(e.id); return '<div class="esqSeg">' + e.lines.map((_, j) => '<i class="' + (p.ok.includes(j) ? "d" : j === cur ? "c" : "") + '"></i>').join("") + '</div>'; };
  const stage = (inner, msg) => '<div class="esqStage"><div class="esqCard"><div class="esqBub" id="esMsg">' + esc(msg) + '</div>' + inner + '</div><div class="esqTeacher essTch">' + avatar() + '<b>أستاذ بصمة</b></div></div>';
  const setMsg = m => { const p = ov && ov.querySelector("#esMsg"); if (p) p.textContent = m; };
  const nextSp = () => { const k = SPEEDS.findIndex(v => Math.abs(v - spd()) < .01); setCfg({ sp: SPEEDS[(k + 1) % SPEEDS.length] }); return spLabel(spd()); };
  /* معنى القسم = معنى الجملة اللي هو منها */

  function open(){
    if (ov) return;
    if (!document.getElementById("essCss3")) { const st = document.createElement("style"); st.id = "essCss3"; st.textContent = CSS; document.head.appendChild(st); }
    ["essCss", "essCss2"].forEach(id => { const o = document.getElementById(id); if (o) o.remove(); });
    ov = document.createElement("div"); ov.id = "essOv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "إنشاءات الإنكليزي");
    ov.innerHTML = '<div class="esqTop"><button class="esqX" id="essBk" aria-label="رجوع">' + ICO.back + '</button><div class="tt"><h2 id="essH"></h2><small id="essSt"></small></div><button class="esqX" id="essCf" aria-label="الإعدادات">' + ICO.gear + '</button></div><div class="esqB" id="essB"></div>';
    document.body.appendChild(ov); document.documentElement.classList.add("essOpen");
    ov.addEventListener("pointerdown", unlock, true);
    ov.querySelector("#essBk").onclick = back; ov.querySelector("#essCf").onclick = cfgSheet;
    try{ history.pushState({ ess: 1 }, ""); }catch(e){}
    listV(); loadCustom();
    loadTeacher().then(() => { teacherInit(); if (ov && S.v === "list") listV(); });
  }
  function close(){ stopAll(); clearInterval(timer); if (ov) ov.remove(); ov = null; S = {}; document.documentElement.classList.remove("essOpen"); }
  function back(){ stopAll(); clearInterval(timer); if (S.v === "list" || !S.v) { close(); try{ if (history.state && history.state.ess) history.back(); }catch(e){} return; } if (S.v === "essay") return listV(); essayV(S.e); }
  window.addEventListener("popstate", () => { if (ov) { if (S.v === "list") close(); else { back(); try{ history.pushState({ ess: 1 }, ""); }catch(e){} } } });

  function cfgSheet(){ const o = document.createElement("div"); o.className = "esqSh";
    const draw = () => { const c = cfg(); o.innerHTML = '<div class="esqShB"><b>الإعدادات</b>'
      + '<div class="esqShL">أستاذ بصمة يقرا ويردد لوحده</div><div class="esqSg"><button data-tch="1" class="' + (c.tch ? "on" : "") + '">نعم</button><button data-tch="0" class="' + (!c.tch ? "on" : "") + '">لا، أشغّل بيدي</button></div>'
      + '<div class="esqShL">سرعة الصوت</div><div class="esqSg">' + SPEEDS.map(v => '<button data-sp="' + v + '" class="' + (Math.abs(v - spd()) < .01 ? "on" : "") + '">' + spLabel(v) + '</button>').join("") + '</div>'
      + '<div class="esqShL">وقت كل قسم</div><div class="esqSg">' + [[0, "3 د"], [120, "2 د"], [300, "5 د"], [420, "7 د"], [600, "10 د"]].map(([v, l]) => '<button data-tm="' + v + '" class="' + ((c.tm >= 60 ? c.tm : 0) === v ? "on" : "") + '">' + l + '</button>').join("") + '</div>'
      + '<button class="esqGo" data-x="1">تم</button></div>';
      o.querySelectorAll("[data-tch]").forEach(b => b.onclick = () => { setCfg({ tch: +b.dataset.tch }); draw(); });
      o.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => { setCfg({ sp: +b.dataset.sp }); draw(); });
      o.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { setCfg({ tm: +b.dataset.tm }); draw(); }); };
    draw(); ov.appendChild(o); o.onclick = ev => { if (ev.target === o || ev.target.dataset.x) o.remove(); }; }

  /* ---------- القائمة ---------- */
  function listV(){
    stopAll(); clearInterval(timer); S = { v: "list" }; H("إنشاءات الإنكليزي", "ويا أستاذ بصمة");
    let h = '<div class="esqHero"><div class="m"><h3 style="direction:rtl;text-align:right">احفظ الإنشاء ويا أستاذ بصمة</h3><p>كل إنشاء 12 قسم. الأستاذ يقرالك القسم ويردده، وبعدها ينتقل للقسم الجاي ويراجع وياك كل اللي قبله.</p></div>' + avatar() + '</div>';
    h += all().map(e => { const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n), f = Math.round(k / n * 100);
      return '<button class="esqItem" data-e="' + esc(e.id) + '"><div class="m"><span class="u">' + esc(e.u || "إنشاء") + '</span><b>' + esc(e.t) + '</b><small>' + esc(e.ar || "") + '</small></div><span class="esqRing" style="--p:' + f + '"><span>' + k + '/' + n + '</span></span></button>'; }).join("");
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelectorAll("[data-e]").forEach(b => b.onclick = () => { const e = all().find(x => x.id === b.dataset.e); if (e) essayV(e); });
  }
  /* ---------- صفحة الإنشاء ---------- */
  function essayV(e){
    stopAll(); clearInterval(timer); S = { v: "essay", e }; H(e.t, e.u || ""); const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n);
    let h = '<div class="esqHero"><div class="m"><h3>' + esc(e.t) + '</h3><p>' + esc(e.ar || "") + '</p><div class="esqStat"><div><b>' + n + '</b><small>قسم</small></div><div><b>' + k + '</b><small>خلصت</small></div><div><b>' + (p.best ? p.best + "%" : "—") + '</b><small>الاختبار</small></div></div></div>' + avatar() + '</div>';
    h += '<button class="esqGo" id="esGo">' + (k === 0 ? "ابدأ ويا أستاذ بصمة" : k >= n ? "عيد من الأول" : "كمّل من القسم " + (Math.min(p.k, n - 1) + 1)) + '</button>';
    h += '<div class="esqRow"><button class="esqGo gh" id="esAll">🔊 اسمع الإنشاء كامل</button><button class="esqGo gh" id="esFin">✍️ اختبار كامل</button></div>';
    h += '<div class="esqSec">أقسام الإنشاء</div><div class="esqList">' + e.lines.map((l, j) => '<div class="esqP' + (p.ok.includes(j) ? " ok" : "") + '" data-s="' + j + '"><i>' + (j + 1) + '</i><div class="t"><div class="en">' + esc(l[0]) + '</div></div></div>').join("") + '</div>';
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelector("#esGo").onclick = () => { if (k >= n) { setProg(e.id, { k: 0, best: p.best, ok: [] }); partV(e, 0); } else partV(e, Math.min(p.k, n - 1)); };
    B().querySelector("#esFin").onclick = () => finalV(e);
    B().querySelectorAll("[data-s]").forEach(x => x.onclick = () => partV(e, +x.dataset.s));
    B().querySelector("#esAll").onclick = async () => { stopAll(); const g = gen; for (let j = 0; j < n; j++) { if (g !== gen || S.v !== "essay") break; B().querySelectorAll(".esqP").forEach(x => x.classList.toggle("now", +x.dataset.s === j)); await sayEn(e.lines[j][0], g); await wait(350); } if (ov) B().querySelectorAll(".esqP.now").forEach(x => x.classList.remove("now")); };
  }
  function wordTap(e, root, onStop){
    root.querySelectorAll(".essW").forEach(b => b.onclick = ev => { ev.stopPropagation(); onStop && onStop(); stopAll();
      const l = +b.dataset.l, w = toks(e.lines[l][0])[+b.dataset.w] || b.textContent, c = cleanW(w), box = root.querySelector('[data-wb="' + l + '"]');
      root.querySelectorAll(".essW.on").forEach(y => y.classList.remove("on")); b.classList.add("on");
      if (box) { box.innerHTML = '<div class="esqWB"><b>' + esc(c) + '</b><span>' + esc(meanW(w) || "—") + '</span><button aria-label="اسمع الكلمة">' + ICO.spk + '</button></div>'; box.querySelector("button").onclick = () => { stopAll(); sayEn(c); }; }
      sayEn(c); }); }

  /* ---------- القسم: الأستاذ يقرا ويردد طول الوقت، ولما يخلص الوقت ينتقل لوحده ---------- */
  function partV(e, i){
    stopAll(); clearInterval(timer); const l = e.lines[i], n = e.lines.length, sec = secsFor(l[0]); let left = sec, playing = false;
    S = { v: "part", e, i }; H(e.t, "القسم " + (i + 1) + " من " + n);
    B().innerHTML = segs(e, i)
      + stage('<div class="esqEn">' + wordsHtml(l[0], i) + '</div><div data-wb="' + i + '"></div><div class="esqAr"><small>المعنى</small>' + esc(l[1]) + '</div>', "اسمعه وردده ويا الأستاذ · دوس على أي كلمة")
      + '<div class="esqTime"><span class="esqRing" id="esRg" style="--p:100"><span id="esTm">' + mmss(left) + '</span></span><p>' + (i + 1 < n ? "لما يخلص الوقت ننتقل للقسم " + (i + 2) + (i > 0 ? " بعد مراجعة الأقسام 1 – " + (i + 1) : "") : "آخر قسم، بعده مراجعة الإنشاء كامل") + '</p></div>'
      + '<div class="esqCtl"><button id="esSp">' + spLabel(spd()) + '</button><button id="esOne">' + ICO.spk + ' مرة</button><button class="pp" id="esPl" aria-label="شغّل">' + ICO.play + '</button><button id="esNx">التالي ' + ICO.next + '</button></div>';
    B().scrollTop = 0; const R = B(), pl = R.querySelector("#esPl");
    const mark = on => { playing = on; pl.innerHTML = on ? ICO.pause : ICO.play; pl.setAttribute("aria-label", on ? "وقّف" : "شغّل"); };
    const loop = async () => { stopAll(); const g = gen; mark(true);
      for (let k = 0; g === gen; k++) { setMsg(k === 0 ? "اسمع وياي…" : "ردده وياي…"); await sayEn(l[0], g); if (g !== gen) return; await wait(2800); } };
    const stopLoop = () => { mark(false); stopAll(); };
    const go = () => { clearInterval(timer); stopAll(); done(e, i); };
    pl.onclick = () => playing ? stopLoop() : loop();
    R.querySelector("#esOne").onclick = () => { stopLoop(); sayEn(l[0]); };
    R.querySelector("#esSp").onclick = () => { R.querySelector("#esSp").textContent = nextSp(); const was = playing; stopLoop(); if (was) loop(); else sayEn(l[0]); };
    R.querySelector("#esNx").onclick = go;
    wordTap(e, R, () => mark(false));
    const rg = R.querySelector("#esRg"), tm = R.querySelector("#esTm");
    timer = setInterval(() => { left--; tm.textContent = mmss(left); rg.style.setProperty("--p", Math.max(0, Math.round(left / sec * 100))); if (left <= 0) go(); }, 1000);
    if (cfg().tch) loop();
  }
  /* خلص القسم: نحفظه، وإذا هو الثاني فما فوق نراجع كل اللي قبله */
  function done(e, i){
    const n = e.lines.length, p = prog(e.id); if (!p.ok.includes(i)) p.ok.push(i); p.k = Math.min(i + 1, n); setProg(e.id, p);
    if (i > 0) return cumV(e, i);
    return i + 1 >= n ? finalV(e) : partV(e, i + 1);
  }
  /* ---------- مراجعة تراكمية: الأقسام 1 لحد الحالي، الأستاذ يقراهن ورا بعض، وبعدها ينتقل لوحده ---------- */
  function cumV(e, upto){
    stopAll(); clearInterval(timer); const n = e.lines.length, idx = Array.from({ length: upto + 1 }, (_, k) => k), last = upto + 1 >= n;
    S = { v: "cum", e, i: upto }; H(e.t, "مراجعة الأقسام 1 – " + (upto + 1)); let playing = false;
    B().innerHTML = segs(e, -1)
      + stage('<div class="esqList" style="margin:0">' + idx.map(k => '<div class="esqP" data-s="' + k + '"><i>' + (k + 1) + '</i><div class="t"><div class="en">' + wordsHtml(e.lines[k][0], k) + '</div><div data-wb="' + k + '"></div></div></div>').join("") + '</div>', "نراجع من القسم 1 لحد " + (upto + 1))
      + '<div class="esqTime"><span class="esqRing" id="esRg" style="--p:0"><span id="esTm">…</span></span><p id="esCn">الأستاذ يقرا الأقسام وياك</p></div>'
      + '<div class="esqCtl"><button id="esSp">' + spLabel(spd()) + '</button><button class="pp" id="esPl" aria-label="شغّل">' + ICO.play + '</button><button id="esNx">' + (last ? "الاختبار" : "القسم " + (upto + 2)) + ' ' + ICO.next + '</button></div>'
      + '<button class="esqGo gh" id="esT">✍️ اختبرني بالأقسام 1 – ' + (upto + 1) + '</button>';
    B().scrollTop = 0; const R = B(), pl = R.querySelector("#esPl"), cn = R.querySelector("#esCn"), tm = R.querySelector("#esTm"), rg = R.querySelector("#esRg");
    const mark = on => { playing = on; pl.innerHTML = on ? ICO.pause : ICO.play; };
    const hl = k => R.querySelectorAll(".esqP").forEach(x => x.classList.toggle("now", +x.dataset.s === k));
    const go = () => { clearInterval(timer); stopAll(); last ? finalV(e) : partV(e, upto + 1); };
    const play = async () => { stopAll(); clearInterval(timer); const g = gen; mark(true); cn.textContent = "الأستاذ يقرا الأقسام وياك";
      for (const k of idx) { if (g !== gen) return; hl(k); tm.textContent = (k + 1) + "/" + idx.length; rg.style.setProperty("--p", Math.round((k + 1) / idx.length * 100));
        try{ R.querySelector('[data-s="' + k + '"]').scrollIntoView({ behavior: "smooth", block: "center" }); }catch(x){}
        await sayEn(e.lines[k][0], g); if (g !== gen) return; await wait(700); }
      if (g !== gen) return; hl(-1); mark(false);
      /* وقت قصير وبعدها ينتقل لوحده */
      let c = 8; tm.textContent = c; cn.textContent = last ? "زين! بعد " + c + " ثواني ننتقل للاختبار" : "زين! بعد " + c + " ثواني ننتقل للقسم " + (upto + 2);
      timer = setInterval(() => { c--; tm.textContent = Math.max(0, c); rg.style.setProperty("--p", Math.round(c / 8 * 100)); cn.textContent = last ? "بعد " + c + " ثواني ننتقل للاختبار" : "بعد " + c + " ثواني ننتقل للقسم " + (upto + 2); if (c <= 0) go(); }, 1000); };
    pl.onclick = () => playing ? (mark(false), stopAll(), hl(-1)) : play();
    R.querySelector("#esSp").onclick = () => { R.querySelector("#esSp").textContent = nextSp(); };
    R.querySelector("#esNx").onclick = go;
    R.querySelector("#esT").onclick = () => { clearInterval(timer); testV(e, upto, idx); };
    wordTap(e, R, () => { mark(false); hl(-1); clearInterval(timer); });
    if (cfg().tch) play(); else { tm.textContent = "▶"; cn.textContent = "دوس ▶ حتى يقرالك الأستاذ"; }
  }
  /* ---------- اختبار (اختياري) للأقسام ---------- */
  function testV(e, upto, idx){
    stopAll(); clearInterval(timer); const n = e.lines.length, target = idx.map(j => e.lines[j][0]).join(" ");
    S = { v: "test", e, i: upto }; H(e.t, "اختبار الأقسام 1 – " + (upto + 1));
    B().innerHTML = '<div class="esqCard"><div class="esqBub">اكتب الأقسام من 1 لحد ' + (upto + 1) + ' بالإنكليزي</div><div style="font:700 16px/1.9 var(--fd,system-ui)">' + [...new Set(idx.map(j => e.lines[j][1]))].map(esc).join("<br>") + '</div></div>'
      + '<textarea id="esIn" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Write in English…"></textarea>'
      + '<button class="esqGo" id="esChk">صحّح</button><div id="esR"></div>';
    B().scrollTop = 0;
    B().querySelector("#esChk").onclick = () => { const v = B().querySelector("#esIn").value.trim(); if (!v) { toast("اكتب أول"); return; }
      const r = compare(target, v);
      B().querySelector("#esR").innerHTML = '<div class="esqRes"><div class="sc">' + r.pct + '%<small>' + (r.pct >= 85 ? "ممتاز ✅" : r.pct >= 60 ? "قريب، راجع الأحمر" : "تحتاج تراجعها") + '</small></div><div class="tx">' + r.html + '</div><div class="esqKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>'
        + '<div class="esqRow"><button class="esqGo gh" id="esBk2">رجوع للمراجعة</button><button class="esqGo" id="esNx2">' + (upto + 1 >= n ? "الاختبار الكامل" : "القسم " + (upto + 2)) + '</button></div>';
      B().querySelector("#esChk").disabled = true;
      B().querySelector("#esBk2").onclick = () => cumV(e, upto); B().querySelector("#esNx2").onclick = () => upto + 1 >= n ? finalV(e) : partV(e, upto + 1);
      setTimeout(() => { try{ B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }); }catch(x){} }, 60); };
  }
  /* ---------- الاختبار الكامل ---------- */
  function finalV(e){
    stopAll(); clearInterval(timer); S = { v: "final", e }; H(e.t, "اختبار الإنشاء كامل");
    const src = e.sent || e.lines;
    B().innerHTML = '<div class="esqCard"><div class="esqBub">اكتب الإنشاء كامل بالإنكليزي، وهذا معناه</div><div style="font:700 15.5px/1.95 var(--fd,system-ui)">' + src.map((l, k) => (k + 1) + ". " + esc(l[1])).join("<br>") + '</div></div>'
      + '<textarea id="esIn" style="min-height:240px" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(e.t) + '…"></textarea>'
      + '<button class="esqGo" id="esChk">صحّح الإنشاء</button><div id="esR"></div>';
    B().scrollTop = 0;
    B().querySelector("#esChk").onclick = () => {
      const v = B().querySelector("#esIn").value.trim(); if (!v) { toast("اكتب الإنشاء أول"); return; }
      const r = compare(e.lines.map(l => l[0]).join(" "), v), p = prog(e.id), nb = r.pct > (p.best || 0); if (nb) { p.best = r.pct; setProg(e.id, p); }
      B().querySelector("#esR").innerHTML = '<div class="esqRes"><div class="sc">' + r.pct + '%<small>' + (r.pct >= 90 ? "حافظ الإنشاء 🏆" : r.pct >= 70 ? "زين، راجع الأحمر" : "تحتاج تراجعه بعد") + (nb && p.best ? " · أحسن نتيجة إلك" : "") + '</small></div><div class="tx">' + r.html + '</div><div class="esqKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>'
        + '<div class="esqRow"><button class="esqGo gh" id="esBack">رجوع للإنشاء</button><button class="esqGo" id="esRe">عيد الاختبار</button></div>';
      B().querySelector("#esChk").disabled = true;
      try{ if (r.pct >= 90 && window.confettiFx) window.confettiFx(); }catch(x){}
      B().querySelector("#esBack").onclick = () => essayV(e); B().querySelector("#esRe").onclick = () => finalV(e);
      setTimeout(() => { try{ B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }); }catch(x){} }, 60);
    };
  }
  window.essOpen = open;
  window.essCompare = compare;
})();
