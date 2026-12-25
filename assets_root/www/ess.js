/* v528: إنشاءات الإنكليزي ويا أستاذ بصمة — جملة جملة.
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
  /* الإنكليزي: صوت إنكليزي حقيقي من السيرفر أولًا (حتى ما ينقرا بلكنة عربية)، وإذا ما اشتغل نرجع لصوت الجهاز */
  function sayEn(t, g){ g = g == null ? gen : g; t = String(t || "").trim(); if (!t) return Promise.resolve();
    return new Promise(res => { let done = false; const fin = () => { if (done) return; done = true; talk(false); res(); };
      if (g !== gen) return fin();
      const local = () => { if (g !== gen) return fin(); const N = window.BasmaNative, id = String(Date.now() % 1e9);
        if (N && N.speakLang) { window.__ttsEv = (i, ev) => { if (i == id && (ev === "done" || ev === "err")) fin(); }; try{ talk(true); N.speakLang(id, t, "en", String(spd())); setTimeout(fin, 4000 + t.length * 140 / spd()); return; }catch(e){} }
        const v = enVoice(); if (v) { try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = spd(); u.onend = u.onerror = fin; talk(true); speechSynthesis.speak(u); setTimeout(fin, 3000 + t.length * 120 / spd()); return; }catch(e){} }
        setTimeout(fin, 600); };
      if (enCloudBad >= 2 || navigator.onLine === false) return local();
      try{ unlock(); au.onended = fin; au.onerror = () => { enCloudBad++; local(); };
        au.src = SAY_URL + "?l=en&t=" + encodeURIComponent(t.slice(0, 300)); au.playbackRate = spd(); try{ au.preservesPitch = true; }catch(e){}
        talk(true); const p = au.play(); if (p && p.catch) p.catch(() => { enCloudBad++; local(); });
        setTimeout(fin, 6000 + t.length * 160 / spd()); }catch(e){ local(); } }); }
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
  const secsFor = en => { const c = cfg(); if (c.tm >= 60) return c.tm; return Math.max(1, Math.min(4, Math.ceil(words(en).length / 12))) * 60; };
  const mmss = n => { n = Math.max(0, n | 0); return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };

  /* ---------- التصميم (نفس طراز "ادرس ويا أستاذ بصمة") ---------- */
  const CSS = `
#essOv{position:fixed;inset:0;z-index:2147480000;color:#EEF1FF;display:flex;flex-direction:column;direction:rtl;font-family:var(--fb,system-ui);
 background:radial-gradient(120% 70% at 85% -10%,#22306B 0%,rgba(34,48,107,0) 55%),radial-gradient(90% 60% at 0% 100%,#1B1450 0%,rgba(27,20,80,0) 60%),#070B1F}
#essOv *{box-sizing:border-box}
#essOv button{font-family:inherit;-webkit-tap-highlight-color:transparent}
#essOv .esqTop{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 8px}
#essOv .esqTop .tt{flex:1;min-width:0}
#essOv .esqTop h2{margin:0;font:800 19px var(--fd,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#essOv .esqTop small{display:block;font:600 12.5px var(--fd,system-ui);color:#9AA3D6;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#essOv .esqX{width:44px;height:44px;border-radius:15px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.06);color:inherit;display:grid;place-items:center;flex:none}
#essOv .esqB{flex:1;overflow-y:auto;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 22px);-webkit-overflow-scrolling:touch;scrollbar-width:none}
#essOv .esqB::-webkit-scrollbar{display:none}
#essOv .esqTabs{display:flex;gap:6px;padding:6px;border-radius:20px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);margin-bottom:12px}
#essOv .esqTabs span{flex:1;text-align:center;padding:9px 2px;border-radius:14px;font:800 12.5px var(--fd,system-ui);color:#9AA3D6;display:flex;flex-direction:column;align-items:center;gap:3px}
#essOv .esqTabs span i{font-style:normal;font-size:16px}
#essOv .esqTabs span.on{background:linear-gradient(180deg,#FFD36E,#F2B43C);color:#1B1300;box-shadow:0 6px 18px rgba(242,180,60,.3)}
#essOv .esqTabs span.dn{color:#7CE0A6}
#essOv .esqBoard{position:relative;border-radius:26px;padding:16px 16px 18px;background:linear-gradient(180deg,rgba(64,86,190,.22),rgba(20,26,70,.5));border:1px solid rgba(140,160,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
#essOv .esqChips{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}
#essOv .esqChip{font:800 12.5px var(--fd,system-ui);padding:6px 12px;border-radius:99px;background:rgba(111,227,255,.13);color:#8BE9FF;direction:rtl}
#essOv .esqChip.g{background:rgba(255,211,110,.14);color:#FFD36E;direction:ltr}
#essOv .esqEn{direction:ltr;text-align:left;font:800 24px/1.6 var(--fd,system-ui);color:#fff;letter-spacing:.1px}
#essOv .esqAr{font:600 16.5px/1.9 var(--fd,system-ui);color:#B8C0EE;margin-top:12px;padding-top:12px;border-top:1px dashed rgba(255,255,255,.14)}
#essOv .essW{all:unset;cursor:pointer;border-radius:8px;padding:0 3px;margin:0 -3px;transition:background .15s,color .15s}
#essOv .essW:active,#essOv .essW.on{background:rgba(255,211,110,.25);color:#FFE7A6}
#essOv .esqWB{display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px 12px;border-radius:16px;background:rgba(255,211,110,.12);border:1px solid rgba(255,211,110,.35)}
#essOv .esqWB b{direction:ltr;font:800 20px var(--fd,system-ui);color:#FFE7A6}
#essOv .esqWB span{flex:1;font:700 16px var(--fd,system-ui)}
#essOv .esqWB button{border:0;width:44px;height:44px;border-radius:14px;background:#F2B43C;color:#1B1300;display:grid;place-items:center;flex:none}
#essOv .esqTeach{display:flex;align-items:flex-end;gap:10px;margin-top:12px}
#essOv .esqBub{flex:1;min-width:0;border-radius:22px 22px 6px 22px;padding:12px 14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);min-height:74px}
#essOv .esqBub b{display:block;font:800 12.5px var(--fd,system-ui);color:#FFD36E;margin-bottom:4px}
#essOv .esqBub p{margin:0;font:700 15.5px/1.75 var(--fd,system-ui)}
#essOv .essTch{width:96px;height:112px;flex:none;position:relative;border-radius:22px;background:radial-gradient(circle at 50% 70%,rgba(242,180,60,.28),rgba(242,180,60,0) 70%);overflow:hidden}
#essOv .essTch .tchW{position:absolute;inset:0 -14px -38px}
#essOv .essTchFb{display:grid;place-items:center;font-size:54px;inset:0!important}
#essOv .esqPlay{margin-top:14px}
#essOv .esqProg{height:6px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}
#essOv .esqProg i{display:block;height:100%;width:0;background:linear-gradient(90deg,#F2B43C,#FFD36E);border-radius:9px;transition:width .9s linear}
#essOv .esqMeta{display:flex;justify-content:space-between;font:800 12.5px var(--fd,system-ui);color:#9AA3D6;margin:8px 2px 10px}
#essOv .esqCtl{display:flex;align-items:center;justify-content:space-between;gap:8px}
#essOv .esqCtl button{width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.07);color:#fff;display:grid;place-items:center;font:800 13px var(--fd,system-ui);flex:none}
#essOv .esqCtl button.big{width:72px;height:72px;border:0;background:linear-gradient(180deg,#FFD36E,#F2B43C);color:#1B1300;box-shadow:0 10px 26px rgba(242,180,60,.35)}
#essOv .esqCtl button.sp{width:auto;min-width:64px;padding:0 12px;border-radius:26px}
#essOv .esqGo{display:block;width:100%;min-height:56px;border:0;border-radius:20px;margin-top:14px;font:800 16.5px var(--fd,system-ui);background:linear-gradient(180deg,#FFD36E,#F2B43C);color:#1B1300;box-shadow:0 8px 22px rgba(242,180,60,.25)}
#essOv .esqGo.gh{background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(255,255,255,.12);box-shadow:none}
#essOv .esqGo:disabled{opacity:.5}
#essOv .esqRow{display:flex;gap:8px}#essOv .esqRow .esqGo{flex:1}
#essOv .esqHelp{text-align:center;font:600 12.5px var(--fd,system-ui);color:#8D96C8;margin-top:10px}
#essOv textarea{width:100%;min-height:130px;margin-top:12px;border-radius:20px;border:1px solid rgba(140,160,255,.25);background:rgba(10,14,40,.7);color:#fff;font:600 18px/1.6 system-ui;padding:14px;direction:ltr;text-align:left;resize:vertical}
#essOv textarea:focus{outline:2px solid #F2B43C;outline-offset:1px}
#essOv .esqRes{margin-top:12px;padding:16px;border-radius:22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
#essOv .esqRes .sc{font:800 30px var(--fd,system-ui);color:#FFD36E}#essOv .esqRes .sc small{font-size:15px;color:#B8C0EE;font-weight:700;margin-inline-start:6px}
#essOv .esqRes .tx{direction:ltr;text-align:left;font-size:17px;line-height:1.9;margin-top:10px}
#essOv .w-ok{color:#4BE08F}#essOv .w-al{color:#FFC93C;text-decoration:underline wavy}#essOv .w-no{color:#FF7676;text-decoration:underline;text-decoration-thickness:2px}
#essOv .esqKey{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#9AA3D6;margin-top:10px}
#essOv .esqHint{direction:ltr;text-align:left;font-size:17px;letter-spacing:.5px;color:#B8C0EE;margin-top:10px}
#essOv .esqLink{display:flex;justify-content:center;margin-top:4px}#essOv .esqLink button{border:0;background:none;color:#9AA3D6;font:800 14px var(--fd,system-ui);min-height:44px;padding:0 12px}
#essOv .esqCard{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:15px;border-radius:22px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.05);color:inherit;margin-bottom:10px}
#essOv .esqCard .m{flex:1;min-width:0}
#essOv .esqCard .u{display:inline-block;font:800 11.5px var(--fd,system-ui);color:#8BE9FF;background:rgba(111,227,255,.12);padding:3px 9px;border-radius:99px;margin-bottom:7px}
#essOv .esqCard b{display:block;font:800 16.5px/1.45 var(--fd,system-ui);direction:ltr;text-align:left}
#essOv .esqCard small{display:block;font:600 13px var(--fd,system-ui);color:#9AA3D6;margin-top:4px}
#essOv .esqRing{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#F2B43C calc(var(--p,0)*1%),rgba(255,255,255,.1) 0);position:relative}
#essOv .esqRing:before{content:"";position:absolute;inset:5px;border-radius:50%;background:#0E1433}
#essOv .esqRing span{position:relative;font:800 12px var(--fd,system-ui);color:#FFD36E}
#essOv .esqHero{border-radius:26px;padding:16px;background:linear-gradient(160deg,rgba(242,180,60,.18),rgba(64,86,190,.18));border:1px solid rgba(255,211,110,.25);margin-bottom:12px}
#essOv .esqHero h3{margin:0 0 4px;font:800 19px/1.5 var(--fd,system-ui);direction:ltr;text-align:left}
#essOv .esqHero .ar{font:700 14px var(--fd,system-ui);color:#B8C0EE}
#essOv .esqStat{display:flex;gap:8px;margin-top:12px}
#essOv .esqStat div{flex:1;text-align:center;padding:10px 4px;border-radius:16px;background:rgba(0,0,0,.2)}
#essOv .esqStat b{display:block;font:800 18px var(--fd,system-ui);color:#FFD36E}#essOv .esqStat small{font:700 11.5px var(--fd,system-ui);color:#9AA3D6}
#essOv .esqSent{display:flex;gap:10px;padding:12px;border-radius:18px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);margin-bottom:8px;align-items:flex-start}
#essOv .esqSent i{flex:none;font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:800 12px var(--fd,system-ui);background:rgba(255,255,255,.08);color:#B8C0EE}
#essOv .esqSent.ok i{background:#4BE08F;color:#06210F}
#essOv .esqSent.now{border-color:#F2B43C;background:rgba(242,180,60,.1)}
#essOv .esqSent .t{flex:1;min-width:0}
#essOv .esqSent .en{direction:ltr;text-align:left;font:700 15.5px/1.6 var(--fd,system-ui)}
#essOv .esqSent .ar{font:600 13px/1.8 var(--fd,system-ui);color:#9AA3D6;margin-top:3px}
#essOv .esqSec{font:800 16px var(--fd,system-ui);margin:16px 2px 10px}
#essOv .esqIn{font:600 13.5px/1.8 var(--fd,system-ui);color:#9AA3D6;margin:0 2px 12px}
#essOv .esqSh{position:absolute;inset:0;background:rgba(3,5,18,.6);display:flex;align-items:flex-end;z-index:5}
#essOv .esqShB{width:100%;background:#10163A;border-radius:26px 26px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px);border-top:1px solid rgba(255,255,255,.1)}
#essOv .esqShB>b{font:800 18px var(--fd,system-ui)}
#essOv .esqShL{font:800 13px var(--fd,system-ui);color:#9AA3D6;margin:16px 2px 8px}
#essOv .esqSeg{display:flex;gap:6px;padding:5px;border-radius:16px;background:rgba(255,255,255,.06)}
#essOv .esqSeg button{flex:1;min-height:44px;border:0;border-radius:12px;background:none;color:#EEF1FF;font:800 13px var(--fd,system-ui)}
#essOv .esqSeg button.on{background:linear-gradient(180deg,#FFD36E,#F2B43C);color:#1B1300}
html.essOpen,html.essOpen body{overflow:hidden}
#essOv .tchS{width:100%;height:100%;overflow:visible;display:block}
#essOv .tchW .tBody{transform-origin:120px 300px;animation:esBr 4s ease-in-out infinite}
#essOv .tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
#essOv .tchW.talk .tHead{animation:esNod 2.4s ease-in-out infinite}
#essOv .tchW .tEye{transform-origin:120px 104px;animation:esBlink 4.6s infinite}
#essOv .tchW .mO{opacity:0}#essOv .tchW.talk .mC{opacity:0}
#essOv .tchW.talk .mO{opacity:1;animation:esTalk .19s ease-in-out infinite alternate}
#essOv .tchW.talk.amp .mO{animation:none;transform:scaleY(var(--o,.2));transition:transform .06s linear}
#essOv .tchW.cheer .tHead{animation:esHop .5s ease 2}
@keyframes esBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes esBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes esTalk{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes esNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.4deg) translateY(1px)}70%{transform:rotate(1.2deg)}}
@keyframes esHop{50%{transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){#essOv *{animation:none!important;transition:none!important}}
`;
  const ICO = {
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16 6v12l-8.5-6z"/><rect x="17.5" y="6" width="2" height="12" rx="1"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 6v12l8.5-6z"/><rect x="4.5" y="6" width="2" height="12" rx="1"/></svg>',
    spk: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
    rep: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>'
  };
  const B = () => ov.querySelector("#essB");
  const H = (t, st) => { ov.querySelector("#essH").textContent = t; ov.querySelector("#essSt").textContent = st || ""; };
  const STEPS = [["👂", "اسمع واحفظ"], ["🔁", "إعادة"], ["🎯", "تضبيط"], ["✍️", "اختبار"]];
  const tabs = k => '<div class="esqTabs">' + STEPS.map(([i, t], j) => '<span class="' + (j === k ? "on" : j < k ? "dn" : "") + '"><i>' + i + '</i>' + t + '</span>').join("") + '</div>';
  const teach = msg => '<div class="esqTeach"><div class="esqBub"><b>أستاذ بصمة</b><p id="esMsg">' + esc(msg) + '</p></div><div class="essTch">' + avatar() + '</div></div>';
  const setMsg = m => { const p = ov && ov.querySelector("#esMsg"); if (p) p.textContent = m; };
  /* الأستاذ يحچي: يكتب بالفقاعة ويقرا بصوته */
  const tSay = (m, g) => { setMsg(m); return sayAr(m, g); };

  function open(){
    if (ov) return;
    if (!document.getElementById("essCss2")) { const st = document.createElement("style"); st.id = "essCss2"; st.textContent = CSS; document.head.appendChild(st); }
    const old = document.getElementById("essCss"); if (old) old.remove();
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
      + '<div class="esqShL">أستاذ بصمة</div><div class="esqSeg"><button data-tch="1" class="' + (c.tch ? "on" : "") + '">يحچي ويردد وياي</button><button data-tch="0" class="' + (!c.tch ? "on" : "") + '">أحفظ لحالي</button></div>'
      + '<div class="esqShL">سرعة الصوت</div><div class="esqSeg">' + SPEEDS.map(v => '<button data-sp="' + v + '" class="' + (Math.abs(v - spd()) < .01 ? "on" : "") + '">' + spLabel(v) + '</button>').join("") + '</div>'
      + '<div class="esqShL">وقت كل جملة</div><div class="esqSeg">' + [[0, "تلقائي"], [60, "دقيقة"], [120, "دقيقتين"], [180, "3 د"], [300, "5 د"]].map(([v, l]) => '<button data-tm="' + v + '" class="' + ((c.tm >= 60 ? c.tm : 0) === v ? "on" : "") + '">' + l + '</button>').join("") + '</div>'
      + '<button class="esqGo" data-x="1">تم</button></div>';
      o.querySelectorAll("[data-tch]").forEach(b => b.onclick = () => { setCfg({ tch: +b.dataset.tch }); draw(); });
      o.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => { setCfg({ sp: +b.dataset.sp }); draw(); });
      o.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { setCfg({ tm: +b.dataset.tm }); draw(); }); };
    draw(); ov.appendChild(o); o.onclick = ev => { if (ev.target === o || ev.target.dataset.x) o.remove(); }; }

  /* ---------- قائمة الإنشاءات ---------- */
  function listV(){
    S = { v: "list" }; H("إنشاءات الإنكليزي", "ويا أستاذ بصمة · جملة جملة");
    let h = '<div class="esqHero" style="display:flex;gap:12px;align-items:center"><div style="flex:1"><b style="font:800 17px var(--fd,system-ui);display:block">احفظ الإنشاء جملة جملة</b><span class="ar" style="font:600 13.5px/1.8 var(--fd,system-ui);color:#B8C0EE">أستاذ بصمة يقرالك كل جملة ويردها، تدوس على أي كلمة تشوف معناها، وبعدها إعادة وتضبيط واختبار.</span></div><div class="essTch" style="width:84px;height:100px">' + avatar() + '</div></div>';
    h += all().map(e => { const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n), f = Math.round(k / n * 100);
      return '<button class="esqCard" data-e="' + esc(e.id) + '"><div class="m"><span class="u">' + esc(e.u || "إنشاء") + '</span><b>' + esc(e.t) + '</b><small>' + esc(e.ar || "") + ' · ' + n + ' جملة</small></div><span class="esqRing" style="--p:' + (p.best || f) + '"><span>' + (p.best ? p.best + "%" : f + "%") + '</span></span></button>'; }).join("");
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelectorAll("[data-e]").forEach(b => b.onclick = () => { const e = all().find(x => x.id === b.dataset.e); if (e) essayV(e); });
  }
  /* ---------- صفحة الإنشاء ---------- */
  function essayV(e){
    stopAll(); clearInterval(timer); S = { v: "essay", e }; H(e.t, e.u || ""); const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n);
    let h = '<div class="esqHero"><h3>' + esc(e.t) + '</h3><div class="ar">' + esc(e.ar || "") + '</div><div class="esqStat"><div><b>' + n + '</b><small>جملة</small></div><div><b>' + k + '</b><small>حافظها</small></div><div><b>' + (p.best ? p.best + "%" : "—") + '</b><small>الاختبار الكامل</small></div></div></div>';
    h += teach(k === 0 ? "هلا بيك! نحفظ هذا الإنشاء سوا جملة جملة. دوس ابدأ." : k >= n ? "عاشت إيدك، حافظ كل الجمل. اختبر نفسك بالإنشاء كامل." : "كمّل من وين ما وقفت، باقيلك " + (n - k) + " جمل.");
    h += '<button class="esqGo" id="esGo">' + (k === 0 ? "ابدأ الحفظ ويا الأستاذ" : k >= n ? "عيد الحفظ من الأول" : "كمّل من الجملة " + (Math.min(p.k, n - 1) + 1)) + '</button>';
    h += '<div class="esqRow"><button class="esqGo gh" id="esAll">🔊 اسمع الإنشاء كامل</button>' + (k ? '<button class="esqGo gh" id="esFin">✍️ اختبار كامل</button>' : '') + '</div>';
    h += '<div class="esqSec">جمل الإنشاء</div>' + e.lines.map((l, j) => '<div class="esqSent' + (p.ok.includes(j) ? " ok" : "") + '" data-s="' + j + '"><i>' + (j + 1) + '</i><div class="t"><div class="en">' + esc(l[0]) + '</div><div class="ar">' + esc(l[1]) + '</div></div></div>').join("");
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelector("#esGo").onclick = () => { if (k >= n) { setProg(e.id, { k: 0, best: p.best, ok: [] }); studyV(e, 0); } else studyV(e, Math.min(p.k, n - 1)); };
    const fin = B().querySelector("#esFin"); if (fin) fin.onclick = () => finalV(e);
    B().querySelector("#esAll").onclick = async () => { stopAll(); const g = gen; for (let j = 0; j < n; j++) { if (g !== gen || S.v !== "essay") break; B().querySelectorAll(".esqSent").forEach(x => x.classList.toggle("now", +x.dataset.s === j)); await sayEn(e.lines[j][0], g); await wait(500); } B().querySelectorAll(".esqSent.now").forEach(x => x.classList.remove("now")); };
  }

  /* ---------- لوحة الجملة + أدوات الصوت ---------- */
  function wordTap(e, root, onStop){
    root.querySelectorAll(".essW").forEach(b => b.onclick = () => { onStop && onStop(); stopAll();
      const l = +b.dataset.l, w = toks(e.lines[l][0])[+b.dataset.w] || b.textContent, c = cleanW(w), box = root.querySelector('[data-wb="' + l + '"]');
      root.querySelectorAll(".essW.on").forEach(y => y.classList.remove("on")); b.classList.add("on");
      if (box) { box.innerHTML = '<div class="esqWB"><b>' + esc(c) + '</b><span>' + esc(meanW(w) || "—") + '</span><button aria-label="اسمع الكلمة">' + ICO.spk + '</button></div>'; box.querySelector("button").onclick = () => { stopAll(); sayEn(c); }; }
      sayEn(c); }); }

  /* ١) اسمع واحفظ: الأستاذ يقرا الجملة، يگول معناها، ويرددها طول الوقت */
  function studyV(e, i){
    stopAll(); clearInterval(timer); const l = e.lines[i], n = e.lines.length, sec = secsFor(l[0]); let left = sec, playing = false;
    S = { v: "study", e, i }; H(e.t, "الجملة " + (i + 1) + " من " + n);
    B().innerHTML = tabs(0)
      + '<div class="esqBoard"><div class="esqChips"><span class="esqChip">الجملة ' + (i + 1) + ' / ' + n + '</span><span class="esqChip g" id="esTm">' + mmss(left) + '</span></div>'
      + '<div class="esqEn">' + wordsHtml(l[0], i) + '</div><div data-wb="' + i + '"></div><div class="esqAr">' + esc(l[1]) + '</div></div>'
      + teach("اسمع الجملة زين، ودوس على أي كلمة تشوف معناها.")
      + '<div class="esqPlay"><div class="esqProg"><i id="esPr"></i></div><div class="esqMeta"><span>وقت الحفظ</span><span>دوس ▶ حتى أرددها</span></div>'
      + '<div class="esqCtl"><button class="sp" id="esSp" aria-label="سرعة الصوت">' + spLabel(spd()) + '</button><button id="esPv" aria-label="الجملة السابقة">' + ICO.next + '</button><button class="big" id="esPl" aria-label="شغّل">' + ICO.play + '</button><button id="esNx" aria-label="روح للإعادة">' + ICO.prev + '</button><button id="esOne" aria-label="عيد الجملة مرة">' + ICO.rep + '</button></div></div>'
      + '<button class="esqGo" id="esRdy">حفظتها ← الإعادة</button><div class="esqHelp">إذا خلص الوقت ننتقل للإعادة لوحدنا</div>';
    B().scrollTop = 0; const R = B(), pl = R.querySelector("#esPl");
    const mark = on => { playing = on; pl.innerHTML = on ? ICO.pause : ICO.play; pl.setAttribute("aria-label", on ? "وقّف" : "شغّل"); };
    const stopLoop = () => { mark(false); stopAll(); };
    const loop = async (intro) => { stopAll(); const g = gen; mark(true);
      if (intro) { await tSay("اسمع الجملة وياي", g); if (g !== gen) return; }
      await sayEn(l[0], g); if (g !== gen) return; await wait(500);
      setMsg("معناها: " + l[1]); await sayAr("معناها، " + l[1], g); if (g !== gen) return; await wait(500);
      setMsg("هسة رددها وياي…");
      for (let k = 1; g === gen; k++) { await sayEn(l[0], g); if (g !== gen) return; await wait(2600);
        if (k % 3 === 0) { await sayAr(l[1], g); if (g !== gen) return; await wait(1200); } } };
    pl.onclick = () => playing ? stopLoop() : loop(false);
    R.querySelector("#esOne").onclick = () => { stopLoop(); sayEn(l[0]); };
    R.querySelector("#esSp").onclick = () => { const k = SPEEDS.findIndex(v => Math.abs(v - spd()) < .01); setCfg({ sp: SPEEDS[(k + 1) % SPEEDS.length] }); R.querySelector("#esSp").textContent = spLabel(spd()); const was = playing; stopLoop(); if (was) loop(false); else sayEn(l[0]); };
    R.querySelector("#esPv").onclick = () => { clearInterval(timer); i > 0 ? studyV(e, i - 1) : essayV(e); };
    R.querySelector("#esNx").onclick = () => { clearInterval(timer); revV(e, i); };
    R.querySelector("#esRdy").onclick = () => { clearInterval(timer); revV(e, i); };
    wordTap(e, R, () => mark(false));
    const pr = R.querySelector("#esPr"), tm = R.querySelector("#esTm");
    timer = setInterval(() => { left--; tm.textContent = mmss(left); pr.style.width = Math.round((sec - left) / sec * 100) + "%"; if (left <= 0) { clearInterval(timer); revV(e, i); } }, 1000);
    if (cfg().tch) loop(true);
  }
  /* ٢) إعادة و٣) تضبيط: كلمات مخفية والأستاذ يعيد */
  function revV(e, i, round){
    stopAll(); clearInterval(timer); round = round || 1; const l = e.lines[i], n = e.lines.length, W = toks(l[0]);
    S = { v: "rev", e, i, round }; H(e.t, "الجملة " + (i + 1) + " من " + n);
    const hide = (w, k) => (round === 1 ? k % 2 === 1 : k % 4 !== 0) && /[A-Za-z]{2,}/.test(w) ? w.replace(/[A-Za-z]/g, (ch, q) => q === w.search(/[A-Za-z]/) ? ch : "_") : w;
    B().innerHTML = tabs(round)
      + '<div class="esqBoard"><div class="esqChips"><span class="esqChip">' + (round === 1 ? "إعادة · نص الكلمات مخفية" : "تضبيط · أغلب الكلمات مخفية") + '</span></div>'
      + '<div class="esqEn" id="esCz">' + esc(W.map(hide).join(" ")) + '</div><div class="esqAr">' + esc(l[1]) + '</div></div>'
      + teach(round === 1 ? "گول الكلمات المخفية براسك، وأنا أعيدها وياك." : "هسة أصعب شوية، ضبطها زين.")
      + '<div class="esqPlay"><div class="esqCtl" style="justify-content:center;gap:14px"><button class="sp" id="esSp">' + spLabel(spd()) + '</button><button class="big" id="esPl" aria-label="اسمعها">' + ICO.play + '</button><button class="sp" id="esShow">شوف الجملة</button></div></div>'
      + '<button class="esqGo" id="esRdy">' + (round === 1 ? "تمام ← التضبيط" : "ضبطتها ← الاختبار") + '</button>'
      + '<div class="esqLink"><button id="esAgain">↺ ارجع للحفظ</button></div>';
    B().scrollTop = 0; const R = B();
    R.querySelector("#esPl").onclick = () => { stopAll(); sayEn(l[0]); };
    R.querySelector("#esSp").onclick = () => { const k = SPEEDS.findIndex(v => Math.abs(v - spd()) < .01); setCfg({ sp: SPEEDS[(k + 1) % SPEEDS.length] }); R.querySelector("#esSp").textContent = spLabel(spd()); stopAll(); sayEn(l[0]); };
    R.querySelector("#esShow").onclick = () => { R.querySelector("#esCz").textContent = l[0]; stopAll(); sayEn(l[0]); };
    R.querySelector("#esRdy").onclick = () => round === 1 ? revV(e, i, 2) : testV(e, i);
    R.querySelector("#esAgain").onclick = () => studyV(e, i);
    if (cfg().tch) (async () => { const g = gen; await sayAr(round === 1 ? "هسة نعيدها سوا" : "خلي نضبطها", g); if (g !== gen) return; await sayEn(l[0], g); if (g !== gen) return; await wait(1500); await sayEn(l[0], g); })();
  }
  /* ٤) الاختبار: المعنى بالعربي والطالب يكتب. group = مراجعة تراكمية */
  function testV(e, i, group){
    stopAll(); clearInterval(timer); const idx = group || [i], n = e.lines.length, target = idx.map(j => e.lines[j][0]).join(" ");
    S = { v: "test", e, i, group }; H(e.t, group ? "اختبار الجمل 1 – " + (idx[idx.length - 1] + 1) : "الجملة " + (i + 1) + " من " + n);
    B().innerHTML = tabs(3)
      + '<div class="esqBoard"><div class="esqChips"><span class="esqChip">' + (group ? "اكتب الجمل من 1 لحد " + (idx[idx.length - 1] + 1) : "اكتب الجملة بالإنكليزي") + '</span></div>'
      + '<div class="esqAr" style="border:0;margin:0;padding:0;color:#fff;font-size:18px">' + idx.map(j => (group ? (j + 1) + ". " : "") + esc(e.lines[j][1])).join("<br>") + '</div></div>'
      + '<textarea id="esIn" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Write in English…"></textarea>'
      + '<div id="esHn"></div><button class="esqGo" id="esChk">صحّح</button><div class="esqLink"><button id="esHint">💡 تلميح</button></div><div id="esR"></div>';
    B().scrollTop = 0; const Tx = B().querySelector("#esIn"); setTimeout(() => { try{ Tx.focus(); }catch(x){} }, 150);
    let hints = 0;
    B().querySelector("#esHint").onclick = () => { hints++; B().querySelector("#esHn").innerHTML = '<div class="esqHint">' + esc(toks(target).map((w, k) => k < hints * 3 ? w : w.replace(/[A-Za-z]/g, (ch, q) => q === 0 ? ch : "_")).join(" ")) + '</div>'; };
    B().querySelector("#esChk").onclick = () => {
      const v = Tx.value.trim(); if (!v) { toast("اكتب أول"); return; }
      const r = compare(target, v), pass = r.pct >= 85, ok2 = r.pct >= 60;
      let h = '<div class="esqRes"><div class="sc">' + r.pct + '%<small>' + (pass ? (r.pct === 100 ? "حافظها تمام 🌟" : "ممتاز ✅") : ok2 ? "قريب، بس بيها نقص" : "بعدك ما حافظها") + '</small></div><div class="tx">' + r.html + '</div>'
        + (r.extra.length ? '<div class="esqKey">كلمات زايدة: <span style="direction:ltr">' + esc(r.extra.join(", ")) + '</span></div>' : '')
        + '<div class="esqKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>';
      const last = idx[idx.length - 1];
      h += (pass || ok2) ? '<div class="esqRow">' + (pass ? '' : '<button class="esqGo gh" id="esAgain">عيد</button>') + '<button class="esqGo" id="esNext">' + (last + 1 >= n ? "الاختبار الكامل" : "الجملة " + (last + 2)) + '</button></div>' : '<button class="esqGo" id="esAgain">نعيدها سوا</button>';
      B().querySelector("#esR").innerHTML = h; B().querySelector("#esChk").disabled = true; B().querySelector("#esHint").disabled = true;
      if (cfg().tch) sayAr(pass ? (r.pct === 100 ? "عاشت إيدك، حافظها تمام" : "ممتاز، كمّل") : ok2 ? "قريب، ركّز على الكلمات الحمرة" : "ولا يهمك، نعيدها سوا");
      const again = B().querySelector("#esAgain"); if (again) again.onclick = () => group ? cumV(e, last) : studyV(e, i);
      const nx = B().querySelector("#esNext"); if (nx) nx.onclick = () => next(e, i, group, r.pct);
      setTimeout(() => { try{ B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }); }catch(x){} }, 60);
    };
  }
  function next(e, i, group, pct){
    const n = e.lines.length, p = prog(e.id);
    if (!group) { if (pct >= 60 && !p.ok.includes(i)) p.ok.push(i); p.k = Math.min(i + 1, n); setProg(e.id, p);
      if (i > 0) return cumV(e, i);
      return i + 1 >= n ? finalV(e) : studyV(e, i + 1); }
    const last = group[group.length - 1]; return last + 1 >= n ? finalV(e) : studyV(e, last + 1);
  }
  /* مراجعة تراكمية: 1-2، 1-3، 1-4 … الأستاذ يقراهن ورا بعض */
  function cumV(e, upto){
    stopAll(); clearInterval(timer); const n = e.lines.length, idx = Array.from({ length: upto + 1 }, (_, k) => k);
    S = { v: "cum", e, i: upto }; H(e.t, "مراجعة الجمل 1 – " + (upto + 1)); let playing = false;
    B().innerHTML = '<div class="esqBoard"><div class="esqChips"><span class="esqChip">مراجعة من 1 لحد ' + (upto + 1) + '</span><span class="esqChip g">' + (upto + 1) + ' / ' + n + '</span></div>'
      + idx.map(k => '<div class="esqSent" data-s="' + k + '"><i>' + (k + 1) + '</i><div class="t"><div class="en">' + wordsHtml(e.lines[k][0], k) + '</div><div data-wb="' + k + '"></div><div class="ar">' + esc(e.lines[k][1]) + '</div></div></div>').join("") + '</div>'
      + teach("نراجع الجمل من الأول لحد هسة، اسمعها وياي ورددها.")
      + '<div class="esqPlay"><div class="esqCtl" style="justify-content:center;gap:14px"><button class="sp" id="esSp">' + spLabel(spd()) + '</button><button class="big" id="esPl" aria-label="شغّل">' + ICO.play + '</button><button class="sp" id="esTop">من الأول</button></div></div>'
      + '<button class="esqGo" id="esCumT">اختبرني بالجمل 1 – ' + (upto + 1) + '</button>'
      + '<button class="esqGo gh" id="esCumN">' + (upto + 1 >= n ? "روح للاختبار الكامل" : "كمّل للجملة " + (upto + 2)) + '</button>';
    B().scrollTop = 0; const R = B(), pl = R.querySelector("#esPl");
    const mark = on => { playing = on; pl.innerHTML = on ? ICO.pause : ICO.play; };
    const hl = k => R.querySelectorAll(".esqSent").forEach(x => x.classList.toggle("now", +x.dataset.s === k));
    const play = async (intro) => { stopAll(); const g = gen; mark(true);
      if (intro) { await tSay("نراجع الجمل من الأول لحد هسة", g); if (g !== gen) return; }
      for (const k of idx) { if (g !== gen) return; hl(k); try{ R.querySelector('[data-s="' + k + '"]').scrollIntoView({ behavior: "smooth", block: "center" }); }catch(x){} await sayEn(e.lines[k][0], g); await wait(900); }
      if (g === gen) { hl(-1); mark(false); setMsg("زين! هسة اختبر نفسك بيهن، أو كمّل للجملة الجاية."); } };
    pl.onclick = () => playing ? (mark(false), stopAll(), hl(-1)) : play(false);
    R.querySelector("#esTop").onclick = () => play(false);
    R.querySelector("#esSp").onclick = () => { const k = SPEEDS.findIndex(v => Math.abs(v - spd()) < .01); setCfg({ sp: SPEEDS[(k + 1) % SPEEDS.length] }); R.querySelector("#esSp").textContent = spLabel(spd()); };
    wordTap(e, R, () => { mark(false); hl(-1); });
    R.querySelector("#esCumT").onclick = () => testV(e, upto, idx);
    R.querySelector("#esCumN").onclick = () => upto + 1 >= n ? finalV(e) : studyV(e, upto + 1);
    if (cfg().tch) play(true);
  }
  /* الاختبار الكامل */
  function finalV(e){
    stopAll(); clearInterval(timer); S = { v: "final", e }; H(e.t, "اختبار الإنشاء كامل");
    B().innerHTML = '<div class="esqBoard"><div class="esqChips"><span class="esqChip">اكتب الإنشاء كامل بالإنكليزي</span></div><div class="esqAr" style="border:0;margin:0;padding:0;color:#fff;font-size:16px">' + e.lines.map((l, k) => (k + 1) + ". " + esc(l[1])).join("<br>") + '</div></div>'
      + '<textarea id="esIn" style="min-height:240px" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(e.t) + '…"></textarea>'
      + '<button class="esqGo" id="esChk">صحّح الإنشاء</button><div id="esR"></div>';
    B().scrollTop = 0;
    B().querySelector("#esChk").onclick = () => {
      const v = B().querySelector("#esIn").value.trim(); if (!v) { toast("اكتب الإنشاء أول"); return; }
      const r = compare(e.lines.map(l => l[0]).join(" "), v), p = prog(e.id), nb = r.pct > (p.best || 0); if (nb) { p.best = r.pct; setProg(e.id, p); }
      B().querySelector("#esR").innerHTML = '<div class="esqRes"><div class="sc">' + r.pct + '%<small>' + (r.pct >= 90 ? "حافظ الإنشاء 🏆" : r.pct >= 70 ? "زين، راجع الأحمر" : "تحتاج تراجعه بعد") + (nb && p.best ? " · أحسن نتيجة إلك" : "") + '</small></div><div class="tx">' + r.html + '</div><div class="esqKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>'
        + '<div class="esqRow"><button class="esqGo gh" id="esBack">رجوع للإنشاء</button><button class="esqGo" id="esRe">عيد الاختبار</button></div>';
      B().querySelector("#esChk").disabled = true;
      if (cfg().tch) sayAr(r.pct >= 90 ? "عاشت إيدك، حافظ الإنشاء كامل" : r.pct >= 70 ? "زين، بس راجع الكلمات الحمرة" : "ولا يهمك، نرجع نحفظه جملة جملة");
      try{ if (r.pct >= 90 && window.confettiFx) window.confettiFx(); }catch(x){}
      B().querySelector("#esBack").onclick = () => essayV(e); B().querySelector("#esRe").onclick = () => finalV(e);
      setTimeout(() => { try{ B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }); }catch(x){} }, 60);
    };
  }
  window.essOpen = open;
  window.essCompare = compare;
})();
