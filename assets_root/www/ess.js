/* v526: إنشاءات ملف السادس — أستاذ بصمة يردد الفقرة، وقت بالدقائق، بعدها إعادة وتضبيط واختبار */
/* v518: احفظ إنشاءات الإنكليزي — جملة جملة: تقرا الجملة ومعناها، تاخذ وقت تحفظها، وبعدها تنختبر من المعنى */
(function(){
  "use strict";
  const SAY_URL = "https://super-base-7591.hgjmjdhb.workers.dev/say";
  const ls = { get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const toast = t => { try{ (window.toast || alert)(t); }catch(e){} };
  const F = () => window.bsmFS && window.bsmFS();
  let custom = ls.get("ess_custom", []), ov = null, timer = 0, S = {};

  /* ---------- الصوت ---------- */
  let au = null, seq = 0, rd = 0;
  const spd = () => { const v = +((ls.get("ess_cfg", {}) || {}).sp); return v >= 0.5 && v <= 1.5 ? v : 0.9; };
  const SPEEDS = [[0.6, "🐢 بطيء"], [0.75, "أبطأ"], [0.9, "عادي"], [1.15, "أسرع"]];
  const normW = w => String(w).toLowerCase().replace(/[^a-z0-9']/g, "").replace(/'s$/, "");
  const meanW = w => { const d = window.ESS_DICT || {}, k = normW(w); return d[k] || d[k.replace(/'/g, "")] || ""; };
  const wordsHtml = en => String(en).split(/\s+/).filter(Boolean).map((w, k) => '<button class="essW" data-w="' + k + '">' + esc(w) + '</button>').join(" ");
  function enVoice(){ try{ const v = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)); return v.find(x => /google/i.test(x.name) && /US|GB/.test(x.lang)) || v.find(x => /US|GB/.test(x.lang)) || v[0] || null; }catch(e){ return null; } }
  function stopSay(){ seq++; rd++; try{ speechSynthesis.cancel(); }catch(e){} try{ if (au) au.pause(); }catch(e){} try{ window.BasmaNative && BasmaNative.stopSpeak && BasmaNative.stopSpeak(); }catch(e){} }
  function sayEn(t){ const id = ++seq; return new Promise(res => {
    const N = window.BasmaNative;
    if (N && N.speakLang) { window.__ttsEv = (i, ev) => { if (+i === id && (ev === "done" || ev === "err")) res(); }; try{ N.speakLang(String(id), t, "en", String(spd())); return; }catch(e){} }
    const v = enVoice();
    if (v) { try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = spd(); u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 2500 + t.length * 110 / spd()); return; }catch(e){} }
    try{ au = au || new Audio(); au.src = SAY_URL + "?l=en&t=" + encodeURIComponent(t.slice(0, 300)); au.playbackRate = spd(); au.onended = au.onerror = () => res(); const p = au.play(); if (p && p.catch) p.catch(() => res()); setTimeout(res, 3000 + t.length * 120 / spd()); }catch(e){ res(); }
  }); }
  function sayAr(t){ const id = ++seq; return new Promise(res => {
    const N = window.BasmaNative;
    if (N && N.speak) { window.__ttsEv = (i, ev) => { if (+i === id && (ev === "done" || ev === "err")) res(); }; try{ N.speak(String(id), t, "1"); setTimeout(res, 2500 + t.length * 90); return; }catch(e){} }
    try{ const v = speechSynthesis.getVoices().filter(x => /^ar/i.test(x.lang))[0]; if (!v) return res(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 2500 + t.length * 90); }catch(e){ res(); }
  }); }
  try{ speechSynthesis.getVoices(); }catch(e){}

  /* ---------- المقارنة كلمة كلمة ---------- */
  const words = s => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9'\s-]/g, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean);
  function lev(a, b){ if (a === b) return 0; const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++){ const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  const sim = (a, b) => a === b ? 1 : (a.length >= 4 && lev(a, b) <= 1) ? .75 : 0;
  /* يطابق الكلمات بالترتيب (LCS) ويرجع لكل كلمة بالأصل: 1 صح، .75 غلط إملائي بسيط، 0 ناقصة */
  function compare(target, typed){
    const T = words(target), Y = words(typed), m = T.length, n = Y.length, D = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) { const s = sim(T[i], Y[j]); D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], s ? D[i + 1][j + 1] + s : 0); }
    const mark = new Array(m).fill(0), used = new Array(n).fill(false); let i = 0, j = 0;
    while (i < m && j < n) { const s = sim(T[i], Y[j]); if (s && D[i][j] === D[i + 1][j + 1] + s) { mark[i] = s; used[j] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
    const extra = Y.filter((_, k) => !used[k]), got = mark.reduce((a, b) => a + b, 0);
    const pct = m ? Math.max(0, Math.round((got - extra.length * .25) / m * 100)) : 0;
    /* نعرض كلمات الجملة الأصلية بعلاماتها (نحافظ على الحروف الكبيرة والفواصل) */
    const raw = String(target).split(/\s+/).filter(Boolean); let k = 0;
    const html = raw.map(w => { const parts = words(w); if (!parts.length) return esc(w); let cls = "ok"; for (const _ of parts) { const s = mark[k++]; if (s === 0) cls = "no"; else if (s < 1 && cls === "ok") cls = "al"; } return '<span class="w-' + cls + '">' + esc(w) + '</span>'; }).join(" ");
    return { pct: Math.min(100, pct), html, extra };
  }

  /* ---------- البيانات ---------- */
  const all = () => (window.ESS_BUILTIN || []).concat(custom);
  const prog = id => ls.get("ess_p_" + id, { k: 0, best: 0, ok: [] });
  const setProg = (id, p) => ls.set("ess_p_" + id, p);
  const cfg = () => ls.get("ess_cfg", { tch: 1, tm: 0 });
  async function loadCustom(){ try{ const f = F(); if (!f || !f.db) return; const q = await f.getDocs(f.collection(f.db, "ess")); const L = [];
      q.forEach(d => { const v = d.data(); if (v && Array.isArray(v.lines) && v.lines.length) L.push({ id: "c_" + d.id, t: v.t || "Essay", ar: v.ar || "", lines: v.lines.map(x => [String(x.en || ""), String(x.ar || "")]), ord: +v.ord || 0, c: 1 }); });
      L.sort((a, b) => a.ord - b.ord); custom = L; ls.set("ess_custom", L); if (S.v === "list") listV(); }catch(e){} }
  const secsFor = en => { const c = cfg(); if (c.tm >= 60) return c.tm; return Math.max(1, Math.min(4, Math.ceil(words(en).length / 15))) * 60; };
  const mmss = n => { n = Math.max(0, n | 0); return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- الواجهة ---------- */
  const CSS = `
#essOv{position:fixed;inset:0;z-index:2147480000;background:var(--bg,#0d0e12);color:var(--tx,#fff);display:flex;flex-direction:column;font-family:var(--fb,system-ui);direction:rtl}
#essOv .essTop{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 10px}
#essOv .essTop h2{flex:1;margin:0;font:800 19px var(--fd,system-ui);min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#essOv .essX{width:42px;height:42px;border-radius:50%;border:0;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent);color:inherit;display:flex;align-items:center;justify-content:center;flex:none}
#essOv .essB{flex:1;overflow-y:auto;padding:6px 16px calc(env(safe-area-inset-bottom,0px) + 24px);-webkit-overflow-scrolling:touch}
#essOv .essBar{height:6px;border-radius:9px;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent);overflow:hidden;margin:4px 0 14px}#essOv .essBar i{display:block;height:100%;background:var(--ac,#F2B43C);border-radius:9px;transition:width .3s}
#essOv .essIn{font-size:14px;color:var(--mut,#999);line-height:1.8;margin:2px 2px 14px}
#essOv .essSet{display:flex;gap:8px;margin-bottom:14px}#essOv .essSet button{flex:1;min-height:44px;border-radius:14px;border:1px solid color-mix(in srgb,var(--tx,#fff) 12%,transparent);background:var(--card,#1b1d24);color:inherit;font:700 13px var(--fd,system-ui)}
#essOv .essSet button.on{border-color:var(--ac,#F2B43C);background:color-mix(in srgb,var(--ac,#F2B43C) 14%,var(--card,#1b1d24))}
#essOv .essC{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:14px;border-radius:18px;border:1px solid color-mix(in srgb,var(--tx,#fff) 9%,transparent);background:var(--card,#1b1d24);color:inherit;font:inherit;margin-bottom:8px}
#essOv .essC .m{flex:1;min-width:0}#essOv .essC b{display:block;font:800 16px var(--fd,system-ui);direction:ltr;text-align:right}#essOv .essC small{display:block;font-size:13px;color:var(--mut,#999);margin-top:3px}
#essOv .essC .p{flex:none;font:800 15px var(--fd,system-ui);color:var(--ac,#F2B43C)}
#essOv .essSec{font:800 17px var(--fd,system-ui);margin:20px 2px 10px}
#essOv .essL{display:flex;gap:10px;padding:11px 12px;border-radius:14px;background:var(--card,#1b1d24);margin-bottom:6px;align-items:flex-start}
#essOv .essL i{flex:none;font-style:normal;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent)}#essOv .essL.ok i{background:#22a06b;color:#fff}
#essOv .essL .t{flex:1;min-width:0}#essOv .essL .en{direction:ltr;text-align:left;font-size:15px;line-height:1.6}#essOv .essL .ar{font-size:13px;color:var(--mut,#999);margin-top:3px;line-height:1.7}
#essOv .essBtn{display:block;width:100%;min-height:54px;border:0;border-radius:16px;font:800 16px var(--fd,system-ui);margin-top:10px;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent);color:inherit}
#essOv .essBtn.ac{background:var(--ac,#F2B43C);color:#141007}#essOv .essBtn:disabled{opacity:.5}
#essOv .essRow{display:flex;gap:8px}#essOv .essRow .essBtn{flex:1}
#essOv .essCard{border-radius:22px;padding:22px 18px;background:var(--card,#1b1d24);border:1px solid color-mix(in srgb,var(--tx,#fff) 9%,transparent);margin-top:6px}
#essOv .essEn{direction:ltr;text-align:left;font:700 23px/1.55 var(--fd,system-ui);letter-spacing:.1px}
#essOv .essAr{font-size:16px;line-height:1.9;color:var(--mut,#aaa);margin-top:14px;padding-top:14px;border-top:1px solid color-mix(in srgb,var(--tx,#fff) 9%,transparent)}
#essOv .essArBig{font:700 19px/1.9 var(--fd,system-ui)}
#essOv .essTm{display:flex;align-items:center;gap:14px;margin:18px 2px 0}
#essOv .essTm svg{flex:none}#essOv .essTm span{font-size:14px;color:var(--mut,#999);line-height:1.7}
#essOv textarea{width:100%;box-sizing:border-box;min-height:120px;margin-top:14px;border-radius:16px;border:1px solid color-mix(in srgb,var(--tx,#fff) 14%,transparent);background:var(--card,#1b1d24);color:inherit;font:500 18px/1.6 system-ui;padding:14px;direction:ltr;text-align:left;resize:vertical}
#essOv textarea:focus{outline:2px solid var(--ac,#F2B43C);outline-offset:1px}
#essOv .essRes{margin-top:14px;padding:16px;border-radius:18px;background:var(--card,#1b1d24)}
#essOv .essRes .sc{font:800 30px var(--fd,system-ui)}#essOv .essRes .sc small{font-size:15px;color:var(--mut,#999);font-weight:600;margin-inline-start:6px}
#essOv .essRes .tx{direction:ltr;text-align:left;font-size:17px;line-height:1.9;margin-top:10px}
#essOv .w-ok{color:#34d17a}#essOv .w-al{color:#f5b700;text-decoration:underline wavy}#essOv .w-no{color:#ff6b6b;text-decoration:underline;text-decoration-thickness:2px;font-weight:700}
#essOv .essKey{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--mut,#999);margin-top:10px}
#essOv .essHint{direction:ltr;text-align:left;font-size:17px;letter-spacing:.5px;color:var(--mut,#999);margin-top:12px}
#essOv .essTag{display:inline-block;font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px;background:color-mix(in srgb,var(--ac,#F2B43C) 16%,transparent);color:var(--ac,#F2B43C);margin-bottom:10px}
#essOv .essSt{flex:none;font:800 14px var(--fd,system-ui);color:var(--mut,#999);direction:ltr}
#essOv .essC{padding:16px;margin-bottom:10px}#essOv .essC small{margin-top:4px}
#essOv .essC .pb{display:block;height:4px;border-radius:4px;background:color-mix(in srgb,var(--tx,#fff) 9%,transparent);margin-top:10px;overflow:hidden}#essOv .essC .pb i{display:block;height:100%;background:var(--ac,#F2B43C)}
#essOv .essHero{display:flex;align-items:center;gap:16px;padding:6px 2px 16px}#essOv .essHero b{display:block;font:800 18px var(--fd,system-ui)}#essOv .essHero span{display:block;font-size:13.5px;color:var(--mut,#999);margin-top:4px}
#essOv .essLk{display:flex;justify-content:center;gap:6px;margin-top:6px}#essOv .essLk button{border:0;background:none;color:var(--mut,#aaa);font:700 14px var(--fd,system-ui);padding:12px 10px;min-height:44px}
#essOv .essTxt{border-radius:18px;background:var(--card,#1b1d24);padding:4px 16px}
#essOv .essTxt p{margin:0;padding:12px 0;border-bottom:1px solid color-mix(in srgb,var(--tx,#fff) 7%,transparent)}#essOv .essTxt p:last-child{border-bottom:0}
#essOv .essTxt .en{display:block;direction:ltr;text-align:left;font-size:15.5px;line-height:1.6}#essOv .essTxt .ar{display:block;font-size:13px;color:var(--mut,#999);margin-top:4px;line-height:1.7}
#essOv .essTxt p.ok .en::before{content:"✓ ";color:#34d17a;font-weight:800}
#essOv .essK{font:700 14px var(--fd,system-ui);color:var(--mut,#999);margin:2px 2px 8px}
#essOv .essCard{position:relative}#essOv .essSpk{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:color-mix(in srgb,var(--tx,#fff) 8%,transparent);font-size:17px}
#essOv .essCard .essEn{padding-right:40px}
#essOv .essW{all:unset;cursor:pointer;border-radius:8px;padding:0 2px;margin:0 -2px;transition:background .15s}#essOv .essW:active,#essOv .essW.on{background:color-mix(in srgb,var(--ac,#F2B43C) 30%,transparent)}
#essOv .essWB{display:flex;align-items:center;gap:10px;margin-top:12px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--ac,#F2B43C) 14%,transparent);border:1px solid color-mix(in srgb,var(--ac,#F2B43C) 40%,transparent)}#essOv .essWB b{direction:ltr;font:800 19px var(--fd,system-ui)}#essOv .essWB span{flex:1;font:700 16px var(--fd,system-ui)}#essOv .essWB button{border:0;min-width:44px;min-height:44px;border-radius:12px;background:var(--ac,#F2B43C);color:#141007;font-size:18px}
#essOv .essCtl{display:flex;gap:8px;margin-top:12px}#essOv .essCtl button{flex:1;min-height:46px;border-radius:14px;border:1px solid color-mix(in srgb,var(--tx,#fff) 12%,transparent);background:var(--card,#1b1d24);color:inherit;font:700 14px var(--fd,system-ui)}#essOv .essCtl button.on{background:var(--ac,#F2B43C);color:#141007;border-color:transparent}
#essOv .essSpd{display:flex;gap:6px;margin-top:8px;padding:4px;border-radius:14px;background:color-mix(in srgb,var(--tx,#fff) 6%,transparent)}#essOv .essSpd button{flex:1;min-height:40px;border:0;border-radius:11px;background:none;color:inherit;font:700 13px var(--fd,system-ui)}#essOv .essSpd button.on{background:var(--ac,#F2B43C);color:#141007}
#essOv .essCum{margin-bottom:10px}#essOv .essCum .n{display:inline-block;min-width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--ac,#F2B43C);color:#141007;font:800 13px var(--fd,system-ui);margin-bottom:6px}#essOv .essCum.now{outline:2px solid var(--ac,#F2B43C)}
#essOv .essTm{justify-content:center;margin:20px 0 6px}
#essOv .essSh{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;z-index:2}
#essOv .essShB{width:100%;background:var(--card,#1b1d24);border-radius:24px 24px 0 0;padding:20px 16px calc(env(safe-area-inset-bottom,0px) + 16px)}#essOv .essShB>b{font:800 18px var(--fd,system-ui)}
#essOv .essShL{font-size:13px;color:var(--mut,#999);margin:16px 2px 8px}
#essOv .essSeg{display:flex;gap:6px;padding:4px;border-radius:14px;background:color-mix(in srgb,var(--tx,#fff) 6%,transparent)}#essOv .essSeg button{flex:1;min-height:42px;border:0;border-radius:11px;background:none;color:inherit;font:700 13.5px var(--fd,system-ui)}#essOv .essSeg button.on{background:var(--ac,#F2B43C);color:#141007}
@media (prefers-reduced-motion:reduce){#essOv .essBar i{transition:none}}`;
  function open(){
    if (ov) return; if (!document.getElementById("essCss")) { const st = document.createElement("style"); st.id = "essCss"; st.textContent = CSS; document.head.appendChild(st); }
    ov = document.createElement("div"); ov.id = "essOv"; ov.setAttribute("role", "dialog"); ov.innerHTML = '<div class="essTop"><button class="essX" id="essBk" aria-label="رجوع"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button><h2 id="essH">إنشاءات الإنكليزي</h2><span id="essSt" class="essSt"></span><button class="essX" id="essCf" aria-label="الإعدادات"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button></div><div class="essB" id="essB"></div>';
    document.body.appendChild(ov); document.documentElement.classList.add("essOpen");
    ov.querySelector("#essBk").onclick = back; ov.querySelector("#essCf").onclick = cfgSheet;
    try{ history.pushState({ ess: 1 }, ""); }catch(e){}
    listV(); loadCustom();
  }
  function close(){ stopSay(); clearInterval(timer); if (ov) ov.remove(); ov = null; S = {}; document.documentElement.classList.remove("essOpen"); }
  function back(){ stopSay(); clearInterval(timer); if (S.v === "list" || !S.v) { close(); try{ if (history.state && history.state.ess) history.back(); }catch(e){} return; } if (S.v === "essay") return listV(); essayV(S.e); }
  window.addEventListener("popstate", () => { if (ov) { if (S.v === "list") close(); else { back(); try{ history.pushState({ ess: 1 }, ""); }catch(e){} } } });
  const B = () => ov.querySelector("#essB"), H = (t, st) => { ov.querySelector("#essH").textContent = t; ov.querySelector("#essSt").textContent = st || ""; };
  /* الإعدادات بنافذة صغيرة بدل ما تزحم الصفحة */
  function cfgSheet(){ const c = cfg(), o = document.createElement("div"); o.className = "essSh";
    o.innerHTML = '<div class="essShB"><b>الإعدادات</b><div class="essShL">أستاذ بصمة</div><div class="essSeg"><button data-tch="1" class="' + (c.tch ? "on" : "") + '">🔊 يردد ويّاي</button><button data-tch="0" class="' + (!c.tch ? "on" : "") + '">🤫 أحفظ لحالي</button></div>'
      + '<div class="essShL">وقت حفظ الجملة</div><div class="essSeg">' + [[0, "تلقائي"], [60, "دقيقة"], [120, "دقيقتين"], [180, "3 دقائق"], [300, "5 دقائق"]].map(([v, l]) => '<button data-tm="' + v + '" class="' + ((c.tm >= 60 ? c.tm : 0) === v ? "on" : "") + '">' + l + '</button>').join("") + '</div><button class="essBtn ac" data-x="1">تم</button></div>';
    ov.appendChild(o); const up = () => { const x = cfg(); o.querySelectorAll("[data-tch]").forEach(b => b.classList.toggle("on", +b.dataset.tch === (x.tch ? 1 : 0))); o.querySelectorAll("[data-tm]").forEach(b => b.classList.toggle("on", +b.dataset.tm === (x.tm >= 60 ? x.tm : 0))); };
    o.querySelectorAll("[data-tch]").forEach(b => b.onclick = () => { const x = cfg(); x.tch = +b.dataset.tch; ls.set("ess_cfg", x); up(); });
    o.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { const x = cfg(); x.tm = +b.dataset.tm; ls.set("ess_cfg", x); up(); });
    o.onclick = ev => { if (ev.target === o || ev.target.dataset.x) o.remove(); }; }

  function listV(){
    S = { v: "list" }; H("إنشاءات الإنكليزي");
    let h = '<div class="essIn">إنشاءات ملف السادس. اختار إنشاء، وأستاذ بصمة يردده وياك سطر سطر: وقت للحفظ، بعدها إعادة وتضبيط، وبعدها اختبار.</div>';
    h += all().map(e => { const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n), f = Math.round(k / n * 100);
      return '<button class="essC" data-e="' + esc(e.id) + '"><div class="m"><b>' + esc(e.t) + '</b><small>' + esc((e.u ? e.u + " · " : "") + (e.ar || "")) + '</small>' + (k ? '<span class="pb"><i style="width:' + f + '%"></i></span>' : '') + '</div><span class="p">' + (p.best ? p.best + '%' : k ? k + '/' + n : '') + '</span></button>'; }).join("");
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelectorAll("[data-e]").forEach(b => b.onclick = () => { const e = all().find(x => x.id === b.dataset.e); if (e) essayV(e); });
  }
  function essayV(e){
    stopSay(); clearInterval(timer); S = { v: "essay", e }; H(e.t); const p = prog(e.id), n = e.lines.length, k = Math.min(p.ok.length, n);
    let h = '<div class="essHero">' + bigRing(k / n) + '<div><b>' + (k >= n ? "حافظ كل الجمل" : k ? "حافظ " + k + " من " + n + " جمل" : n + " جمل") + '</b><span>' + (p.best ? "أحسن نتيجة بالاختبار الكامل " + p.best + "%" : esc(e.ar || "")) + '</span></div></div>';
    h += '<button class="essBtn ac" id="esGo">' + (k === 0 ? 'ابدأ الحفظ' : k >= n ? 'عيد الحفظ من الأول' : 'كمّل من الجملة ' + (Math.min(p.k, n - 1) + 1)) + '</button>';
    h += '<div class="essLk"><button id="esAll">📝 اختبار الإنشاء كامل</button><button id="esRd">🔊 اسمعه كامل</button></div>';
    h += '<div class="essSec">النص</div><div class="essTxt">' + e.lines.map((l, i) => '<p class="' + (p.ok.includes(i) ? "ok" : "") + '"><span class="en">' + esc(l[0]) + '</span><span class="ar">' + esc(l[1]) + '</span></p>').join("") + '</div>';
    B().innerHTML = h; B().scrollTop = 0;
    B().querySelector("#esGo").onclick = () => { if (k >= n) { setProg(e.id, { k: 0, best: p.best, ok: [] }); studyV(e, 0); } else studyV(e, Math.min(p.k, n - 1)); };
    B().querySelector("#esAll").onclick = () => finalV(e);
    B().querySelector("#esRd").onclick = async () => { const my = ++rd; for (const l of e.lines) { if (rd !== my || S.v !== "essay") break; await sayEn(l[0]); } };
  }
  function bigRing(f){ const r = 30, c = 2 * Math.PI * r; return '<svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="7"/><circle cx="38" cy="38" r="' + r + '" fill="none" stroke="var(--ac,#F2B43C)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 38 38)"/><text x="38" y="44" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">' + Math.round(f * 100) + '%</text></svg>'; }
  /* الحفظ: الجملة ومعناها ويا عدّاد */
  function studyV(e, i){
    stopSay(); clearInterval(timer); S = { v: "study", e, i }; const l = e.lines[i], n = e.lines.length, sec = secsFor(l[0]); let left = sec;
    H(e.t, (i + 1) + " / " + n);
    B().innerHTML = '<div class="essBar"><i style="width:' + Math.round(i / n * 100) + '%"></i></div><div class="essK">اقرا وراجع السطر · دوس على أي كلمة تشوف معناها وتسمعها</div>'
      + '<div class="essCard"><div class="essEn">' + wordsHtml(l[0]) + '</div><div id="esWB"></div><div class="essAr">' + esc(l[1]) + '</div><button class="essSpk" id="esSay" aria-label="اسمع الجملة">🔊</button></div>'
      + ctlHtml()
      + '<div class="essTm">' + ringSvg(1) + '</div>'
      + '<button class="essBtn ac" id="esRdy">قريتها وراجعتها، اختبرني</button>';
    B().scrollTop = 0;
    const R = B().querySelector(".essTm svg");
    timer = setInterval(() => { left--; upd(R, left / sec, left); if (left <= 0) { clearInterval(timer); revV(e, i); } }, 1000); upd(R, 1, left);
    const loop = () => { const tok = S.tok = Math.random(), on = () => S.v === "study" && S.i === i && S.tok === tok; markLoop(true);
      (async () => { await sayEn(l[0]); if (!on()) return; await sayAr(l[1]); let k = 0;
        while (on()) { await wait(2500); if (!on()) return; await sayEn(l[0]); k++; if (k % 3 === 0 && on()) { await wait(1500); if (!on()) return; await sayAr(l[1]); } } })(); };
    bindCtl(l[0], loop);
    B().querySelector("#esRdy").onclick = () => { clearInterval(timer); revV(e, i); };
    if (cfg().tch) loop();
  }
  /* إعادة وتضبيط: كلمات مخفية، الأستاذ يعيدها، والطالب يتأكد قبل الاختبار */
  function revV(e, i, round){
    stopSay(); clearInterval(timer); round = round || 1; S = { v: "rev", e, i, round }; const l = e.lines[i], n = e.lines.length, W = l[0].split(/\s+/);
    const hide = (w, k) => (round === 1 ? k % 2 === 1 : k % 4 !== 0) && /[A-Za-z]{2,}/.test(w) ? w.replace(/[A-Za-z]/g, (ch, q) => q === w.search(/[A-Za-z]/) ? ch : "_") : w;
    H(e.t, (i + 1) + " / " + n);
    B().innerHTML = '<div class="essBar"><i style="width:' + Math.round(i / n * 100) + '%"></i></div><div class="essK">' + (round === 1 ? 'إعادة: كمّل الكلمات المخفية براسك' : 'تضبيط: أغلب الكلمات مخفية') + '</div>'
      + '<div class="essCard"><div class="essEn" id="esCz">' + esc(W.map(hide).join(" ")) + '</div><div class="essAr">' + esc(l[1]) + '</div><button class="essSpk" id="esSay" aria-label="اسمعها">🔊</button></div>'
      + '<div class="essRow"><button class="essBtn" id="esShow">شوف الجملة</button><button class="essBtn" id="esMore">' + (round === 1 ? 'تضبيط أكثر' : 'عيد الوقت') + '</button></div>'
      + '<button class="essBtn ac" id="esRdy">ضبطتها، اختبرني</button>';
    B().scrollTop = 0;
    B().querySelector("#esSay").onclick = () => sayEn(l[0]);
    B().querySelector("#esShow").onclick = () => { B().querySelector("#esCz").textContent = l[0]; sayEn(l[0]); };
    B().querySelector("#esMore").onclick = () => round === 1 ? revV(e, i, 2) : studyV(e, i);
    B().querySelector("#esRdy").onclick = () => testV(e, i);
    if (cfg().tch) (async () => { await sayAr(round === 1 ? "هسة نعيدها سوا" : "خلي نضبطها"); if (S.v !== "rev" || S.i !== i) return; await sayEn(l[0]); })();
  }
  /* أزرار الصوت: إعادة الجملة، تشغيل/إيقاف الترديد، والسرعة */
  function ctlHtml(){ const sp = spd(); return '<div class="essCtl"><button id="esRep">🔊 عيد الجملة</button><button id="esLoop">🔁 ردد</button></div>'
    + '<div class="essSpd">' + SPEEDS.map(([v, t]) => '<button data-sp="' + v + '" class="' + (Math.abs(v - sp) < .01 ? "on" : "") + '">' + t + '</button>').join("") + '</div>'; }
  function markLoop(on){ const b = ov && ov.querySelector("#esLoop"); if (b) { b.classList.toggle("on", !!on); b.textContent = on ? "⏸ وقّف الترديد" : "🔁 ردد"; } }
  function bindCtl(en, loop){ const R = B(), W = en.split(/\s+/).filter(Boolean), stopLoop = () => { S.tok = 0; markLoop(false); stopSay(); };
    const say = () => { stopLoop(); sayEn(en); };
    R.querySelector("#esSay").onclick = say; R.querySelector("#esRep").onclick = say;
    R.querySelector("#esLoop").onclick = () => { if (S.tok) stopLoop(); else if (loop) { stopSay(); loop(); } };
    R.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => { const x = cfg(); x.sp = +b.dataset.sp; ls.set("ess_cfg", x); R.querySelectorAll("[data-sp]").forEach(y => y.classList.toggle("on", y === b)); stopLoop(); sayEn(en); });
    R.querySelectorAll(".essW").forEach(b => b.onclick = () => { const w = W[+b.dataset.w] || b.textContent, m = meanW(w), box = b.closest(".essCard, .essCum").querySelector(".essWBx, #esWB");
      R.querySelectorAll(".essW.on").forEach(y => y.classList.remove("on")); b.classList.add("on"); stopLoop();
      const clean = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, "");
      if (box) { box.innerHTML = '<div class="essWB"><b>' + esc(clean) + '</b><span>' + esc(m || "—") + '</span><button aria-label="اسمع الكلمة">🔊</button></div>'; box.querySelector("button").onclick = () => sayEn(clean); }
      sayEn(clean); }); }
  function ringSvg(f){ const r = 26, c = 2 * Math.PI * r; return '<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="6"/><circle class="rg" cx="32" cy="32" r="' + r + '" fill="none" stroke="var(--ac,#F2B43C)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor"></text></svg>'; }
  function upd(R, f, n){ const c = 2 * Math.PI * 26; R.querySelector(".rg").setAttribute("stroke-dasharray", (c * Math.max(0, f)).toFixed(1) + " " + c.toFixed(1)); R.querySelector("text").textContent = mmss(n); }
  /* الاختبار: المعنى العربي فقط، والطالب يكتب الجملة */
  function testV(e, i, group){
    stopSay(); clearInterval(timer); const idx = group || [i], n = e.lines.length, target = idx.map(j => e.lines[j][0]).join(" ");
    S = { v: "test", e, i, group };
    H(e.t, group ? "مراجعة" : (i + 1) + " / " + n);
    B().innerHTML = '<div class="essBar"><i style="width:' + Math.round(i / n * 100) + '%"></i></div><div class="essK">' + (group ? 'اكتب الجمل ' + (idx[0] + 1) + ' – ' + (idx[idx.length - 1] + 1) + ' سوا' : 'اكتبها بالإنكليزي') + '</div>'
      + '<div class="essCard"><div class="essArBig">' + idx.map(j => esc(e.lines[j][1])).join("<br>") + '</div></div>'
      + '<textarea id="esIn" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + (group ? 'Write the sentences in English…' : 'Write the sentence in English…') + '"></textarea>'
      + '<div id="esHn"></div><button class="essBtn ac" id="esChk">تحقق</button><div class="essLk"><button id="esHint">💡 تلميح</button></div><div id="esR"></div>';
    B().scrollTop = 0; const T = B().querySelector("#esIn"); setTimeout(() => { try{ T.focus(); }catch(e){} }, 150);
    let hints = 0;
    B().querySelector("#esHint").onclick = () => { hints++; B().querySelector("#esHn").innerHTML = '<div class="essHint">' + esc(target.split(/\s+/).map((w, k) => k < hints * 3 ? w : w.replace(/[A-Za-z]/g, (ch, q) => q === 0 ? ch : "_")).join(" ")) + '</div>'; };
    B().querySelector("#esChk").onclick = () => {
      const v = T.value.trim(); if (!v) { toast("اكتب الجملة أول"); return; }
      const r = compare(target, v), pass = r.pct >= 85, ok2 = r.pct >= 60;
      let h = '<div class="essRes"><div class="sc">' + r.pct + '%<small>' + (pass ? (r.pct === 100 ? "حافظها تمام 🌟" : "ممتاز، حافظها ✅") : ok2 ? "قريب، بس بيها نقص" : "بعدك ما حافظها") + '</small></div><div class="tx">' + r.html + '</div>'
        + (r.extra.length ? '<div class="essKey">كلمات زايدة كتبتها: <span style="direction:ltr">' + esc(r.extra.join(", ")) + '</span></div>' : '')
        + '<div class="essKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>';
      h += pass || ok2 ? '<div class="essRow">' + (pass ? '' : '<button class="essBtn" id="esAgain">عيد حفظها</button>') + '<button class="essBtn ac" id="esNext">' + (group ? "كمّل" : i + 1 >= n ? "الاختبار الكامل" : "الجملة الجاية") + '</button></div>' : '<button class="essBtn ac" id="esAgain">عيد حفظها</button>';
      B().querySelector("#esR").innerHTML = h; B().querySelector("#esChk").disabled = true; B().querySelector("#esHint").disabled = true;
      if (cfg().tch) sayAr(pass ? (r.pct === 100 ? "عاشت إيدك، حافظها تمام" : "ممتاز، كمّل") : ok2 ? "قريب، ركّز على الكلمات الحمرة" : "ولا يهمك، نعيدها سوا");
      const again = B().querySelector("#esAgain"); if (again) again.onclick = () => group ? cumV(e, idx[idx.length - 1]) : studyV(e, i);
      const nx = B().querySelector("#esNext"); if (nx) nx.onclick = () => next(e, i, group, r.pct);
      setTimeout(() => B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    };
  }
  function next(e, i, group, pct){
    const n = e.lines.length, p = prog(e.id);
    if (!group) { if (pct >= 60 && !p.ok.includes(i)) p.ok.push(i); p.k = Math.min(i + 1, n); setProg(e.id, p);
      /* من السطر الثاني فما فوق: مراجعة كل الأسطر من الأول لحد هسة */
      if (i > 0) return cumV(e, i);
      if (i + 1 >= n) return finalV(e); return studyV(e, i + 1); }
    const last = group[group.length - 1]; if (last + 1 >= n) return finalV(e); studyV(e, last + 1);
  }
  /* مراجعة تراكمية: الأسطر من 1 لحد السطر الحالي، الأستاذ يقراهن ورا بعض */
  function cumV(e, upto){
    stopSay(); clearInterval(timer); const n = e.lines.length, idx = Array.from({ length: upto + 1 }, (_, k) => k), tok = Math.random(); S = { v: "cum", e, i: upto, tok };
    H(e.t, "مراجعة 1 – " + (upto + 1));
    B().innerHTML = '<div class="essBar"><i style="width:' + Math.round((upto + 1) / n * 100) + '%"></i></div><div class="essK">راجع الأسطر من 1 لحد ' + (upto + 1) + ' سوا</div>'
      + idx.map(k => '<div class="essCard essCum" data-c="' + k + '"><div class="n">' + (k + 1) + '</div><div class="essEn" style="font-size:19px">' + wordsHtml(e.lines[k][0]) + '</div><div class="essWBx"></div><div class="essAr">' + esc(e.lines[k][1]) + '</div></div>').join("")
      + '<div class="essCtl"><button id="esCumPlay">🔊 اسمعهن كلهن</button><button id="esCumStop">⏸ وقّف</button></div>'
      + '<div class="essSpd">' + SPEEDS.map(([v, t]) => '<button data-sp="' + v + '" class="' + (Math.abs(v - spd()) < .01 ? "on" : "") + '">' + t + '</button>').join("") + '</div>'
      + '<button class="essBtn ac" id="esCumT">اختبرني بالأسطر 1 – ' + (upto + 1) + '</button>'
      + '<button class="essBtn" id="esCumN">' + (upto + 1 >= n ? "روح للاختبار الكامل" : "كمّل للسطر " + (upto + 2)) + '</button>';
    B().scrollTop = 0; const R = B(), on = t => S.v === "cum" && S.tok === t;
    const play = async () => { const t = S.tok = Math.random(); for (const k of idx) { if (!on(t)) return; R.querySelectorAll(".essCum").forEach(c => c.classList.toggle("now", +c.dataset.c === k)); try{ R.querySelector('[data-c="' + k + '"]').scrollIntoView({ behavior: "smooth", block: "center" }); }catch(x){} await sayEn(e.lines[k][0]); await wait(900); } if (on(t)) R.querySelectorAll(".essCum").forEach(c => c.classList.remove("now")); };
    R.querySelector("#esCumPlay").onclick = () => { stopSay(); play(); };
    R.querySelector("#esCumStop").onclick = () => { S.tok = 0; stopSay(); R.querySelectorAll(".essCum").forEach(c => c.classList.remove("now")); };
    R.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => { const x = cfg(); x.sp = +b.dataset.sp; ls.set("ess_cfg", x); R.querySelectorAll("[data-sp]").forEach(y => y.classList.toggle("on", y === b)); });
    R.querySelectorAll(".essW").forEach(b => b.onclick = () => { S.tok = 0; stopSay(); const card = b.closest(".essCum"), k = +card.dataset.c, w = e.lines[k][0].split(/\s+/).filter(Boolean)[+b.dataset.w] || b.textContent, clean = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, ""), box = card.querySelector(".essWBx");
      R.querySelectorAll(".essW.on").forEach(y => y.classList.remove("on")); b.classList.add("on");
      box.innerHTML = '<div class="essWB"><b>' + esc(clean) + '</b><span>' + esc(meanW(w) || "—") + '</span><button aria-label="اسمع الكلمة">🔊</button></div>'; box.querySelector("button").onclick = () => sayEn(clean); sayEn(clean); });
    R.querySelector("#esCumT").onclick = () => testV(e, upto, idx);
    R.querySelector("#esCumN").onclick = () => upto + 1 >= n ? finalV(e) : studyV(e, upto + 1);
    if (cfg().tch) (async () => { const t = S.tok; await sayAr("هسة نراجع الأسطر من الأول"); if (on(t)) play(); })();
  }
  /* الاختبار الكامل */
  function finalV(e){
    stopSay(); clearInterval(timer); S = { v: "final", e }; H(e.t, "اختبار كامل");
    B().innerHTML = '<div class="essK">اكتب الإنشاء كامل بالإنكليزي</div>'
      + '<div class="essCard"><div class="essArBig" style="font-size:16px">' + e.lines.map((l, k) => (k + 1) + '. ' + esc(l[1])).join("<br>") + '</div></div>'
      + '<textarea id="esIn" style="min-height:220px" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(e.t) + '…"></textarea>'
      + '<button class="essBtn ac" id="esChk">صحّح الإنشاء</button><div id="esR"></div>';
    B().scrollTop = 0;
    B().querySelector("#esChk").onclick = () => {
      const v = B().querySelector("#esIn").value.trim(); if (!v) { toast("اكتب الإنشاء أول"); return; }
      const r = compare(e.lines.map(l => l[0]).join(" "), v), p = prog(e.id), nb = r.pct > (p.best || 0); if (nb) { p.best = r.pct; setProg(e.id, p); }
      B().querySelector("#esR").innerHTML = '<div class="essRes"><div class="sc">' + r.pct + '%<small>' + (r.pct >= 90 ? "حافظ الإنشاء 🏆" : r.pct >= 70 ? "زين، بس راجع الأحمر" : "تحتاج تراجعه بعد") + (nb && p.best ? " · أحسن نتيجة إلك" : "") + '</small></div><div class="tx">' + r.html + '</div><div class="essKey"><span class="w-ok">صح</span><span class="w-al">غلط إملائي بسيط</span><span class="w-no">ناقصة أو غلط</span></div></div>'
        + '<div class="essRow"><button class="essBtn" id="esBack">رجوع للإنشاء</button><button class="essBtn ac" id="esRe">عيد الاختبار</button></div>';
      B().querySelector("#esChk").disabled = true;
      if (cfg().tch) sayAr(r.pct >= 90 ? "عاشت إيدك، حافظ الإنشاء كامل" : r.pct >= 70 ? "زين، بس راجع الكلمات الحمرة" : "ولا يهمك، نرجع نحفظه جملة جملة");
      try{ if (r.pct >= 90 && window.confettiFx) window.confettiFx(); }catch(e){}
      B().querySelector("#esBack").onclick = () => essayV(e); B().querySelector("#esRe").onclick = () => finalV(e);
      setTimeout(() => B().querySelector("#esR").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    };
  }
  window.essOpen = open;
  window.essCompare = compare;
})();
