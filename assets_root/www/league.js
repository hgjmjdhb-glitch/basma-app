/* v392: دوري بصمة — المشرف يسوي دوري بتاريخ بداية ونهاية وعدد مشاركين، والأول ياخذ شهادة تقديرية + لقب «بطل دوري بصمة» */
(function(){
  const $ = i => document.getElementById(i);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const F = () => window.bsmFS && window.bsmFS();
  const toast = t => { try { (window.toast || (() => {}))(t); } catch(e){} };
  const AR = n => String(n).replace(/\d/g, d => d);
  const fmtH = n => { const m = Math.round(n * 25), h = Math.floor(m / 60), r = m % 60; return h ? (h + "س" + (r ? " " + r + "د" : "")) : (r + "د"); };
  const dShow = s => { try { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("ar-IQ-u-nu-latn", { day: "numeric", month: "long" }); } catch(e){ return s; } };
  const ymdAdd = (s, k) => { const [y, m, d] = s.split("-").map(Number), t = new Date(y, m - 1, d + k), p = x => String(x).padStart(2, "0"); return t.getFullYear() + "-" + p(t.getMonth() + 1) + "-" + p(t.getDate()); };
  const MAXD = 14;   // الأيام تنحفظ بالحساب ١٤ يوم، فالدوري لحد ١٤ يوم

  let LG = null, LGt = 0, BO = {}, BOt = 0;
  window.LGW = window.LGW || new Set();

  async function load(force){
    const f = F(); if (!f || !f.db) return null;
    if (!force && LG && Date.now() - LGt < 5 * 60000) return LG;
    try { const s = await f.getDoc(f.doc(f.db, "lg", "cur")); LG = s.exists() ? s.data() : null; LGt = Date.now(); } catch(e){}
    try { const s = await f.getDoc(f.doc(f.db, "config", "lgwin")); const d = s.exists() ? s.data() : {}; window.LGW = new Set((d.ids || []).map(String)); } catch(e){}
    return LG;
  }
  const phase = L => { if (!L) return "none"; const t = F().today(); if (L.res) return "done"; if (t < L.start) return "soon"; if (t > L.end) return "ended"; return "on"; };
  /* نقاط الطالب = جلسات الدراسة بأيام الدوري (من سجل الأيام بحسابه) */
  const score = (r, L) => { if (!r) return 0; const d = Object.assign({}, r.days || {}); if (r.day) d[r.day] = Math.max(d[r.day] || 0, r.n || 0); let s = 0; Object.keys(d).forEach(k => { if (k >= L.start && k <= L.end) s += +d[k] || 0; }); return s; };
  async function boards(L, force){
    const f = F(), ids = Object.keys(L.ps || {}); if (!ids.length) return {};
    if (!force && Date.now() - BOt < 3 * 60000 && ids.every(i => BO[i])) return BO;
    for (let i = 0; i < ids.length; i += 30) {
      try { const sn = await f.getDocs(f.query(f.collection(f.db, "board"), f.where(f.documentId(), "in", ids.slice(i, i + 30)))); sn.forEach(d => { BO[d.id] = { id: d.id, ...d.data() }; }); } catch(e){}
    }
    BOt = Date.now(); return BO;
  }
  const ranking = (L, B) => Object.keys(L.ps || {}).map(u => ({ u, n: (B[u] && B[u].name) || L.ps[u], s: score(B[u], L), av: B[u] && B[u].av, gd: B[u] && B[u].gd })).sort((a, b) => b.s - a.s);

  /* ---------- الأنماط ---------- */
  const st = document.createElement("style");
  st.textContent = `
.lgC{display:flex;align-items:center;gap:12px;margin:12px 0 4px;padding:14px;border-radius:20px;border:1.5px solid color-mix(in srgb,var(--ac) 55%,var(--hair));background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 18%,var(--card)),var(--card));color:var(--tx);width:100%;text-align:start;font:inherit;cursor:pointer}
.lgC .lgI{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:24px;background:color-mix(in srgb,var(--ac) 22%,transparent)}
.lgC b{display:block;font:800 15.5px var(--fd)}.lgC small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}.lgC em{margin-inline-start:auto;font-style:normal;color:var(--ac);font:800 13px var(--fd);white-space:nowrap}
.lgP{position:fixed;inset:0;z-index:9100;background:var(--bg);display:flex;flex-direction:column}.lgP.hide{display:none}
.lgH{display:flex;align-items:center;gap:12px;padding:calc(12px + env(safe-area-inset-top)) 16px 10px}.lgH b{flex:1;font:800 20px var(--fd)}
.lgX{width:40px;height:40px;border-radius:50%;border:0;background:var(--card2);color:var(--tx);display:grid;place-items:center;font-size:18px}
.lgB{flex:1;overflow:auto;padding:4px 16px calc(28px + env(safe-area-inset-bottom))}
.lgHero{padding:20px 16px;border-radius:24px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--ac) 28%,var(--card)) 0%,var(--card) 70%);border:1px solid color-mix(in srgb,var(--ac) 40%,var(--hair))}
.lgHero .tr{font-size:44px;line-height:1}.lgHero h3{font:800 22px var(--fd);margin:8px 0 4px}.lgHero p{color:var(--mut);font-size:13px;margin:0}
.lgPr{display:inline-flex;gap:6px;align-items:center;margin-top:10px;padding:6px 12px;border-radius:99px;background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--ac);font:700 12.5px var(--fb)}
.lgSt{display:flex;margin-top:12px;border-radius:18px;background:var(--card);border:1px solid var(--hair)}.lgSt span{flex:1;text-align:center;padding:12px 4px}.lgSt span+span{border-inline-start:1px solid var(--hair)}.lgSt b{display:block;font:800 18px var(--fd)}.lgSt small{color:var(--mut);font-size:11.5px}
.lgBtn{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:16px;background:var(--ac);color:var(--onac);font:800 15px var(--fd)}.lgBtn.sec{background:var(--card2);color:var(--tx)}.lgBtn.red{background:color-mix(in srgb,#ef4444 18%,transparent);color:#f87171}
.lgL{margin-top:16px}.lgL h4{font:800 15px var(--fd);margin:0 4px 8px}
.lgR{display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:16px;margin-bottom:6px;background:var(--card);border:1px solid var(--hair)}
.lgR .k{width:32px;height:32px;flex:none;border-radius:50%;display:grid;place-items:center;font:800 14px var(--fd);background:var(--card2);color:var(--mut)}
.lgR.r1{border-color:#F5C542;background:linear-gradient(90deg,rgba(245,197,66,.16),var(--card))}.lgR.r1 .k{background:#F5C542;color:#2a1d00}
.lgR.r2{border-color:#C9D3DC}.lgR.r2 .k{background:#C9D3DC;color:#1f2a33}.lgR.r3{border-color:#CD8A4E}.lgR.r3 .k{background:#CD8A4E;color:#fff}
.lgR.me{box-shadow:0 0 0 1.5px var(--ac) inset}
.lgR .fav{width:42px!important;height:42px!important;flex:none}.lgR .n{flex:1;min-width:0;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lgR .s{font:800 15px var(--fd)}
.lgF label{display:block;font:700 13px var(--fb);color:var(--mut);margin:12px 2px 6px}.lgF input{width:100%;padding:13px 14px;border-radius:14px;border:1px solid var(--hair);background:var(--card);color:var(--tx);font:600 16px var(--fb)}
.lgF .row{display:flex;gap:10px}.lgF .row>div{flex:1}
.lgHint{color:var(--mut);font-size:12.5px;line-height:1.7;margin-top:10px}
.lgTop{display:block!important;border:0!important;padding:0!important;margin:0 0 10px!important;background:none!important;min-height:0!important;cursor:default}
.lgTopC{display:flex;align-items:center;gap:12px;padding:14px;border-radius:20px;border:1.5px solid color-mix(in srgb,var(--ac) 55%,var(--hair));background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 18%,var(--card)),var(--card));cursor:pointer}
.lgTopC .lgI{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:23px;background:color-mix(in srgb,var(--ac) 22%,transparent)}
.lgTopC .tx{flex:1;min-width:0}.lgTopC b{display:block;font:800 16px var(--fd)}.lgTopC small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}
.lgJ{border:0;border-radius:99px;padding:9px 16px;background:var(--ac);color:var(--onac);font:800 13.5px var(--fd)}.lgOk{color:var(--ok);font:800 13px var(--fd);white-space:nowrap}
.lgCert{position:fixed;inset:0;z-index:9300;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;gap:12px}.lgCert img{max-width:100%;max-height:70vh;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,.6)}.lgCert .bt{display:flex;gap:10px;width:100%;max-width:420px}.lgCert .bt button,.lgCert .bt a{flex:1;text-align:center;text-decoration:none;padding:13px;border-radius:14px;border:0;font:800 14px var(--fd);background:var(--ac);color:var(--onac)}.lgCert .bt .c{background:#333;color:#fff}
`;
  document.head.appendChild(st);

  /* ---------- كارت بالرئيسية ---------- */
  async function homeSync(){
    /* v395: الدوري بس بتبويب المتصدرين، مو بالرئيسية */
    { const e = $("hmLg"); if (e) e.remove(); return; }
    const top = $("hmLiveTop"); if (!top) return;
    const L = await load(false); let el = $("hmLg");
    const ph = phase(L);
    if (!L || (ph === "done" && F().today() > ymdAdd(L.end, 4))) { if (el) el.remove(); return; }
    const me = F().user && F().user.id, joined = !!(L.ps && me && L.ps[me]), n = Object.keys(L.ps || {}).length;
    const sub = ph === "soon" ? "يبدأ " + dShow(L.start) + " · " + AR(n) + "/" + AR(L.max) + " مشارك" : ph === "on" ? "شغّال لحد " + dShow(L.end) + " · " + AR(n) + " مشارك" : ph === "ended" ? "خلص، ننتظر إعلان الفائز" : "🏆 الفائز: " + ((L.win && L.win.n) || "");
    const cta = ph === "done" ? "النتائج" : joined ? "ترتيبك" : (n >= L.max ? "اكتمل" : (ph === "ended" ? "" : "اشترك"));
    const h = '<span class="lgI">🏆</span><span><b>' + esc(L.name || "دوري بصمة") + '</b><small>' + esc(sub) + '</small></span><em>' + cta + ' ‹</em>';
    if (!el) { el = document.createElement("button"); el.type = "button"; el.id = "hmLg"; el.className = "lgC"; el.onclick = () => open(); }
    if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
    const anchor = $("hmAnn") || top; if (el.previousElementSibling !== anchor) anchor.insertAdjacentElement("afterend", el);
  }

  /* ---------- صفحة الدوري ---------- */
  function page(){ let o = $("lgPg"); if (!o) { o = document.createElement("div"); o.id = "lgPg"; o.className = "lgP hide"; document.body.appendChild(o); } return o; }
  /* v404: صفحة الدوري تدخل بسجل الرجوع: «رجوع» يسدها ويرجعك للمكان اللي جنت بيه */
  function close(fromPop){ const o = $("lgPg"); if (!o || o.classList.contains("hide")) return; o.classList.add("hide"); if (!fromPop && history.state && history.state.lg) { try { history.back(); } catch (e) {} } }
  addEventListener("popstate", () => close(true));
  async function open(){
    const o = page(); if (o.classList.contains("hide")) { try { history.pushState({ lg: 1 }, ""); } catch (e) {} } o.classList.remove("hide");
    o.innerHTML = '<div class="lgH"><button class="lgX" type="button" aria-label="رجوع">›</button><b>دوري بصمة</b></div><div class="lgB"><p class="lgHint">جاري التحميل…</p></div>';
    o.querySelector(".lgX").onclick = () => close();
    const L = await load(true); const B = o.querySelector(".lgB");
    if (!L) { B.innerHTML = '<div class="lgHero"><div class="tr">🏆</div><h3>ماكو دوري هسه</h3><p>من تسوي الإدارة دوري جديد يطلعلك هنا وبالرئيسية.</p></div>'; return; }
    const f = F(), me = f.user && f.user.id, ph = phase(L), n = Object.keys(L.ps || {}).length, joined = !!(L.ps && L.ps[me]);
    const BO2 = await boards(L, true), R = ranking(L, BO2), myI = R.findIndex(x => x.u === me);
    const left = ph === "soon" ? "يبدأ بعد " + AR(Math.max(1, Math.round((new Date(L.start) - new Date(f.today())) / 864e5))) + " يوم" : ph === "on" ? "باقي " + AR(Math.max(0, Math.round((new Date(L.end) - new Date(f.today())) / 864e5)) + 1) + " يوم" : ph === "ended" ? "خلص الدوري" : "انتهى";
    let h = '<div class="lgHero"><div class="tr">🏆</div><h3>' + esc(L.name || "دوري بصمة") + '</h3><p>' + dShow(L.start) + ' ← ' + dShow(L.end) + '</p><span class="lgPr">🥇 الجائزة: شهادة تقديرية + لقب «بطل دوري بصمة»' + (L.prize ? ' + ' + esc(L.prize) : '') + '</span></div>';
    h += '<div class="lgSt"><span><b>' + AR(n) + '/' + AR(L.max) + '</b><small>مشارك</small></span><span><b>' + left + '</b><small>' + (ph === "on" ? "الدوري شغّال" : ph === "soon" ? "قريباً" : "") + '</small></span><span><b>' + (myI >= 0 ? "#" + AR(myI + 1) : "—") + '</b><small>ترتيبك</small></span></div>';
    if (ph === "done" && L.win) {
      h += '<div class="lgL"><h4>👑 بطل الدوري</h4><div class="lgR r1"><span class="k">١</span><span class="fav" data-av="' + esc(L.win.av || "") + '" data-u="' + esc(L.win.u) + '"></span><span class="n">' + esc(L.win.n) + '</span><span class="s">' + fmtH(L.win.s || 0) + '</span></div></div>';
      if (L.win.u === me) h += '<button class="lgBtn" id="lgCertB" type="button">🎓 استلم شهادتك التقديرية</button>';
    }
    if (!joined && (ph === "soon" || ph === "on")) h += n >= L.max ? '<button class="lgBtn sec" type="button" disabled>اكتمل العدد</button>' : '<button class="lgBtn" id="lgJoin" type="button">اشترك بالدوري</button>';
    if (joined && (ph === "soon" || ph === "on")) h += '<p class="lgHint">✅ انت مشترك. كل دقيقة تدرسها بأيام الدوري تنحسبلك. ' + (ph === "on" ? "" : "العد يبدأ يوم " + dShow(L.start) + ".") + '</p>';
    h += '<div class="lgL"><h4>' + (ph === "done" ? "النتائج النهائية" : "الترتيب") + '</h4>' + (R.length ? R.map((x, i) => '<div class="lgR' + (i < 3 && x.s > 0 ? " r" + (i + 1) : "") + (x.u === me ? " me" : "") + '"><span class="k">' + AR(i + 1) + '</span><span class="fav" data-av="' + esc(x.av || "") + '" data-u="' + esc(x.u) + '"></span><span class="n">' + esc(x.n) + (x.u === me ? " (أنت)" : "") + '</span><span class="s">' + fmtH(x.s) + '</span></div>').join("") : '<p class="lgHint">بعد ما أحد مشترك، كون أول واحد!</p>') + '</div>';
    if (joined && (ph === "soon" || ph === "on")) h += '<button class="lgBtn red" id="lgLeave" type="button">انسحب من الدوري</button>';
    if (window.bsmMeVer && window.bsmMeVer()) h += '<button class="lgBtn sec" id="lgAdm" type="button">⚙️ إدارة الدوري</button>';
    B.innerHTML = h;
    B.querySelectorAll(".fav[data-u]").forEach(e => { try { window.bsmSetAv && window.bsmSetAv(e, e.dataset.av, e.dataset.u); } catch(x){} });
    const j = $("lgJoin"); if (j) j.onclick = () => join(true);
    const lv = $("lgLeave"); if (lv) lv.onclick = () => (window.appConfirm || ((m, o2, cb) => { if (confirm(m)) cb(); }))("تنسحب من الدوري؟", "انسحب", () => join(false));
    const cb = $("lgCertB"); if (cb) cb.onclick = () => certAsk(L);
    const ad = $("lgAdm"); if (ad) ad.onclick = () => admin(L);
  }
  async function join(on){
    const f = F(), me = f.user && f.user.id; if (!me) return;
    try {
      await f.updateDoc(f.doc(f.db, "lg", "cur"), { ["ps." + me]: on ? String(f.user.name || "طالب").slice(0, 30) : f.deleteField() });
      toast(on ? "🏆 اشتركت بالدوري! بالتوفيق" : "انسحبت من الدوري"); LGt = 0; open(); homeSync();
    } catch(e){ toast(e.code === "permission-denied" ? "تعذّر الاشتراك — الدوري اكتمل أو انتهى" : "تعذّر إتمام العملية، حاول مجدداً"); }
  }

  /* ---------- إدارة الدوري (المشرف) ---------- */
  function admin(L){
    const f = F(), o = page(), B = o.querySelector(".lgB"), t = f.today();
    const ph = phase(L);
    let h = '<div class="lgF"><h3 style="font:800 18px var(--fd);margin:4px 2px 6px">' + (L ? "الدوري الحالي" : "دوري جديد") + '</h3>';
    if (!L || ph === "done") {
      h += '<label>اسم الدوري</label><input id="lgN" maxlength="40" value="دوري بصمة">' +
        '<div class="row"><div><label>يبدأ</label><input id="lgS" type="date" value="' + ymdAdd(t, 1) + '"></div><div><label>ينتهي</label><input id="lgE" type="date" value="' + ymdAdd(t, 7) + '"></div></div>' +
        '<label>عدد المشاركين (أقصى حد)</label><input id="lgM" type="number" min="2" max="300" value="50">' +
        '<label>جائزة إضافية (اختياري)</label><input id="lgPz" maxlength="60" placeholder="مثلاً: رصيد ١٠ آلاف">' +
        '<p class="lgHint">الدوري لحد ' + AR(MAXD) + ' يوم. الترتيب حسب وقت الدراسة بأيام الدوري بس. الأول ياخذ شهادة تقديرية باسمه ولقب «بطل دوري بصمة».</p>' +
        '<button class="lgBtn" id="lgMk" type="button">🏆 أطلق الدوري</button>';
    } else {
      h += '<p class="lgHint">' + esc(L.name) + ' · ' + dShow(L.start) + ' ← ' + dShow(L.end) + ' · ' + AR(Object.keys(L.ps || {}).length) + '/' + AR(L.max) + ' مشارك</p>';
      if (ph === "ended") h += '<button class="lgBtn" id="lgFin" type="button">👑 اعتمد النتائج وأعلن الفائز</button>';
      else h += '<p class="lgHint">من يخلص الدوري (بعد ' + dShow(L.end) + ') يطلعلك هنا زر «اعتمد النتائج وأعلن الفائز».</p>';
      h += '<button class="lgBtn red" id="lgDel" type="button">🗑 احذف الدوري</button>';
    }
    h += '<button class="lgBtn sec" id="lgBk" type="button">رجوع</button></div>';
    B.innerHTML = h;
    $("lgBk").onclick = () => open();
    const mk = $("lgMk"); if (mk) mk.onclick = async () => {
      const name = $("lgN").value.trim() || "دوري بصمة", s = $("lgS").value, e = $("lgE").value, mx = Math.max(2, Math.min(300, parseInt($("lgM").value) || 50)), pz = $("lgPz").value.trim().slice(0, 60);
      if (!s || !e || e < s) { toast("تأكد من تاريخ البداية والنهاية"); return; }
      const days = Math.round((new Date(e) - new Date(s)) / 864e5) + 1; if (days > MAXD) { toast("الدوري لازم يكون " + AR(MAXD) + " يوم أو أقل"); return; }
      const [ey, em, ed] = e.split("-").map(Number);
      try { await f.setDoc(f.doc(f.db, "lg", "cur"), { name: name.slice(0, 40), start: s, end: e, endT: new Date(ey, em - 1, ed + 1).getTime(), max: mx, prize: pz, ps: {}, t: Date.now(), by: f.user.id });
        toast("🏆 انطلق الدوري! يطلع للطلاب بالرئيسية"); LGt = 0; open(); homeSync(); } catch(x){ toast("تعذّر إطلاق الدوري — تأكد من نشر قواعد Firebase الجديدة"); }
    };
    const fin = $("lgFin"); if (fin) fin.onclick = async () => {
      const R = ranking(L, await boards(L, true)).filter(x => x.s > 0);
      if (!R.length) { toast("ما أحد درس بالدوري"); return; }
      const w = R[0], top = R.slice(0, 10).map(x => ({ u: x.u, n: String(x.n).slice(0, 30), s: x.s }));
      try {
        await f.updateDoc(f.doc(f.db, "lg", "cur"), { res: top, win: { u: w.u, n: String(w.n).slice(0, 30), s: w.s, av: String(w.av || "").slice(0, 12), gd: w.gd || "" } });
        try { const s = await f.getDoc(f.doc(f.db, "config", "lgwin")); const d = s.exists() ? s.data() : {}; const ids = (d.ids || []).filter(x => x !== w.u).concat([w.u]); const hist = (d.h || []).concat([{ u: w.u, n: String(w.n).slice(0, 30), lg: String(L.name).slice(0, 40), e: L.end }]).slice(-50);
          await f.setDoc(f.doc(f.db, "config", "lgwin"), { ids, h: hist }); } catch(x){}
        toast("👑 انعلن الفائز: " + w.n); LGt = 0; open(); homeSync();
      } catch(x){ toast("تعذّر إعلان الفائز، حاول مجدداً"); }
    };
    const del = $("lgDel"); if (del) del.onclick = () => (window.appConfirm || ((m, o2, cb) => { if (confirm(m)) cb(); }))("تحذف الدوري؟ يروح الترتيب كله.", "احذف", async () => {
      try { await f.deleteDoc(f.doc(f.db, "lg", "cur")); LG = null; LGt = Date.now(); toast("انحذف الدوري"); open(); homeSync(); } catch(x){ toast("تعذّر حذف الدوري، حاول مجدداً"); }
    });
  }

  /* ---------- الشهادة التقديرية ---------- */
  function certAsk(L){
    const k = "basma_lg_cn"; let nm = ""; try { nm = localStorage.getItem(k) || ""; } catch(e){}
    const v = prompt("اكتب اسمك الكامل مثل ما تريده بالشهادة:", nm || (L.win && L.win.n) || "");
    if (v == null) return; const name = v.trim().slice(0, 40); if (name.length < 2) { toast("اكتب اسمك"); return; }
    try { localStorage.setItem(k, name); } catch(e){}
    cert(L, name);
  }
  async function cert(L, name, X){
    try { await document.fonts.load("800 80px 'Readex Pro'"); await document.fonts.load("600 30px 'IBM Plex Sans Arabic'"); } catch(e){}
    const W = 2000, H = 1414, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
    const girl = L.win && L.win.gd === "g";
    // خلفية كريمية وإطار ذهبي
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#fffaf0"); bg.addColorStop(1, "#f6ecd6"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.globalAlpha = .06; g.fillStyle = "#b8860b"; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(W / 2, H / 2, 120 + i * 40, 90 + i * 30, 0, 0, 7); g.lineWidth = 3; g.strokeStyle = "#b8860b"; g.stroke(); } g.globalAlpha = 1;
    const gold = g.createLinearGradient(0, 0, W, 0); gold.addColorStop(0, "#a8700a"); gold.addColorStop(.5, "#f2c230"); gold.addColorStop(1, "#a8700a");
    g.strokeStyle = gold; g.lineWidth = 28; g.strokeRect(40, 40, W - 80, H - 80); g.lineWidth = 4; g.strokeRect(90, 90, W - 180, H - 180);
    [[90, 90], [W - 90, 90], [90, H - 90], [W - 90, H - 90]].forEach(([x, y]) => { g.fillStyle = gold; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); });
    g.textAlign = "center"; g.direction = "rtl";
    const T = (t, y, font, col) => { g.font = font; g.fillStyle = col; g.fillText(t, W / 2, y); };
    // الشعار
    try { const im = new Image(); im.src = "icon-192.png"; await new Promise(r => { im.onload = r; im.onerror = r; setTimeout(r, 1500); }); g.save(); g.beginPath(); g.arc(W / 2, 230, 80, 0, 7); g.clip(); g.drawImage(im, W / 2 - 80, 150, 160, 160); g.restore(); g.lineWidth = 6; g.strokeStyle = gold; g.beginPath(); g.arc(W / 2, 230, 83, 0, 7); g.stroke(); } catch(e){}
    T("شهادة تقديرية", 430, "800 110px 'Readex Pro', sans-serif", "#5a3d00");
    T("تتشرّف إدارة تطبيق بصمة بمنح هذه الشهادة إلى", 540, "600 44px 'IBM Plex Sans Arabic', sans-serif", "#6b5a3a");
    T(name, 690, "800 104px 'Readex Pro', sans-serif", "#1f1600");
    g.strokeStyle = gold; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2 - 460, 730); g.lineTo(W / 2 + 460, 730); g.stroke();
    T(X ? X.l1 : (girl ? "لحصولها" : "لحصوله") + " على المركز الأول في «" + (L.name || "دوري بصمة") + "»", 830, "700 50px 'IBM Plex Sans Arabic', sans-serif", "#3d2c0a");
    T(X ? X.l2 : "بمجموع " + fmtH((L.win && L.win.s) || 0) + " دراسة · من " + dShow(L.start) + " إلى " + dShow(L.end), 910, "600 40px 'IBM Plex Sans Arabic', sans-serif", "#6b5a3a");
    T(X ? X.l3 : "ومنح" + (girl ? "ت" : "") + " لقب «" + (girl ? "بطلة" : "بطل") + " دوري بصمة» تقديراً لجهد" + (girl ? "ها" : "ه") + " ومثابرت" + (girl ? "ها" : "ه"), 985, "600 40px 'IBM Plex Sans Arabic', sans-serif", "#6b5a3a");
    // الختم
    const sx = W / 2, sy = 1160; g.fillStyle = gold; g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = i % 2 ? 118 : 132; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.closePath(); g.fill();
    g.fillStyle = "#fff6d6"; g.beginPath(); g.arc(sx, sy, 96, 0, 7); g.fill(); g.strokeStyle = "#a8700a"; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, 84, 0, 7); g.stroke();
    T(X ? X.ic : "🏆", sy + 8, "70px sans-serif", "#a8700a"); T(X ? X.st : "الأول", sy + 62, "800 30px 'Readex Pro', sans-serif", "#5a3d00");
    g.textAlign = "right";
    g.font = "800 46px 'Readex Pro', sans-serif"; g.fillStyle = "#5a3d00"; g.fillText("إدارة بصمة", W - 250, 1170); g.font = "600 32px 'IBM Plex Sans Arabic', sans-serif"; g.fillStyle = "#6b5a3a"; g.fillText("التوقيع", W - 250, 1225);
    g.textAlign = "left"; g.font = "800 40px 'Readex Pro', sans-serif"; g.fillStyle = "#5a3d00"; g.fillText(new Date((X && X.t) || Date.now()).toLocaleDateString("ar-IQ-u-nu-latn", { year: "numeric", month: "long", day: "numeric" }), 250, 1170); g.font = "600 32px 'IBM Plex Sans Arabic', sans-serif"; g.fillStyle = "#6b5a3a"; g.fillText("التاريخ", 250, 1225);
    const url = c.toDataURL("image/png");
    const o = document.createElement("div"); o.className = "lgCert"; o.innerHTML = '<img alt="الشهادة التقديرية"><div class="bt"><a download="basma-certificate.png">حفظ الصورة</a><button type="button" class="sh">مشاركة</button><button type="button" class="c">سد</button></div>';
    o.querySelector("img").src = url; o.querySelector("a").href = url; document.body.appendChild(o);
    o.querySelector(".c").onclick = () => o.remove();
    o.querySelector(".sh").onclick = async () => { try { const b = await (await fetch(url)).blob(), fl = new File([b], "basma-certificate.png", { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [fl] })) await navigator.share({ files: [fl], title: "شهادتي من بصمة" }); else toast("اضغط مطوّلاً على الصورة واحفظها"); } catch(e){} };
  }
  /* v546: نفس تصميم الشهادة لأي جائزة ثانية (مثل نجم الليلة) */
  window.bsmCertX = (name, X) => cert({ win: { gd: X && X.gd } }, name, X);
  window.lgCertTest = (name, L) => cert(L || { name: "دوري بصمة", start: "2026-12-18", end: "2026-12-24", win: { s: 120, gd: "b" } }, name || "أحمد حيدر علي");

  /* ---------- لقب البطل: من يفوز ينطيه اللقب ويطلعله إشعار ---------- */
  async function winCheck(){
    const f = F(); if (!f || !f.user) return; await load(false);
    const me = f.user.id; if (!window.LGW.has(me)) return;
    let seen = ""; try { seen = localStorage.getItem("basma_lgw_" + me) || ""; } catch(e){}
    if (seen) return; try { localStorage.setItem("basma_lgw_" + me, "1"); } catch(e){}
    const UI = window.UI; if (UI) { UI.lq = "lgw"; window.saveUI && window.saveUI(); window.lqSave && window.lqSave("lgw"); }
    toast("👑 مبروك! فزت بدوري بصمة وصار لقبك «بطل دوري بصمة». استلم شهادتك من صفحة الدوري");
    try { window.confettiFx && window.confettiFx(); } catch(e){}
    try { window.lqRefresh && window.lqRefresh(); } catch(e){}
  }

  /* ---------- سطر المشرف بملفي ---------- */
  setInterval(() => { try {
    homeSync();
    if (!(window.bsmMeVer && window.bsmMeVer())) return; const rows = document.querySelector("#cpf .cp-staff") || document.querySelector("#cpf .cp-rows"); if (!rows || !$("stRow1") || $("stRowLg")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "cp-r st-row"; b.id = "stRowLg";
    b.innerHTML = '<span class="cp-ri"><svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8"/></svg></span><span class="cp-rt"><b>دوري بصمة</b><small>سوّي دوري، حدد التاريخ والعدد، وأعلن الفائز</small></span><svg class="cp-ch" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';
    b.onclick = async () => { await open(); const L = await load(false); admin(L); };
    $("stRow1").insertAdjacentElement("afterend", b);
  } catch(e){} }, 2000);
  setTimeout(winCheck, 6000); setInterval(winCheck, 10 * 60000);
  window.lgOpen = open;

  /* ---------- تبويب «الدوري» بالمتصدرين ---------- */
  let rSeq = 0;
  window.lgRenderInto = async function(ol, bst){
    const my = ++rSeq; const L = await load(false); if (my !== rSeq || !ol.isConnected) return;
    const f = F(), me = f.user && f.user.id;
    const lb = document.querySelector('.lt button.on'); if (lb && lb.dataset.l !== "lg") return;
    ol.textContent = "";
    const top = document.createElement("li"); top.className = "lgTop";
    if (!L) { top.innerHTML = '<div class="lgHero"><div class="tr">🏆</div><h3>ماكو دوري هسه</h3><p>من تسوي الإدارة دوري جديد يطلعلك هنا.</p></div>'; ol.appendChild(top); return; }
    const ph = phase(L), n = Object.keys(L.ps || {}).length, joined = !!(L.ps && L.ps[me]);
    const sub = ph === "soon" ? "يبدأ " + dShow(L.start) : ph === "on" ? "شغّال لحد " + dShow(L.end) : ph === "ended" ? "خلص، ننتظر إعلان الفائز" : "انتهى · الفائز " + ((L.win && L.win.n) || "");
    const can = !joined && (ph === "soon" || ph === "on") && n < L.max;
    top.innerHTML = '<div class="lgTopC"><span class="lgI">🏆</span><span class="tx"><b>' + esc(L.name || "دوري بصمة") + '</b><small>' + esc(sub) + ' · ' + AR(n) + '/' + AR(L.max) + ' مشارك</small></span>' +
      (can ? '<button type="button" class="lgJ">اشترك</button>' : joined ? '<span class="lgOk">✓ مشترك</span>' : '') + '</div>';
    ol.appendChild(top);
    const jb = top.querySelector(".lgJ"); if (jb) jb.onclick = e => { e.stopPropagation(); join(true); };
    top.querySelector(".lgTopC").onclick = e => { if (e.target.closest(".lgJ")) return; open(); };
    const B = await boards(L, false); if (my !== rSeq || !ol.isConnected) return;
    const R = ranking(L, B);
    if (!R.length) { const e = document.createElement("li"); e.className = "lgTop"; e.innerHTML = '<p class="lgHint" style="text-align:center">بعد ما أحد مشترك، كون أول واحد!</p>'; ol.appendChild(e); return; }
    R.forEach((x, i) => {
      const li = document.createElement("li"); li.className = (x.u === me ? "me " : "") + (i < 3 && x.s > 0 ? "t" + (i + 1) : "");
      const a = document.createElement("span"); a.className = "rk"; a.textContent = String(i + 1);
      const av = document.createElement("span"); av.className = "fav sm"; try { window.bsmSetAv && window.bsmSetAv(av, x.av, x.u); } catch(e){}
      const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = x.n + (x.u === me ? " (أنت)" : "");
      try { if (B[x.u]) window.lqAddChip && window.lqAddChip(nm, B[x.u], x.u === me); } catch(e){}
      const c = document.createElement("b"); c.textContent = fmtH(x.s);
      li.append(a, av, nm, c); li.onclick = () => open(); ol.appendChild(li);
    });
    if (bst) bst.textContent = ph === "done" ? "النتائج النهائية" : "الترتيب حسب الدراسة بأيام الدوري";
  };
})();
