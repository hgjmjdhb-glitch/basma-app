/* من سيربح المليون — v2: تصميم احترافي، أستاذ بصمة يقدّم ويحجي بصوته، وأصوات سينمائية أصلية (مولّدة، مو مأخوذة من أي برنامج)
   الأسئلة من بنك أسئلة التطبيق (window.QBANK)، 15 سؤال تصعب تدريجياً، وقت لكل سؤال، 3 وسائل مساعدة */
(function(){
  var LAD = [5000, 10000, 20000, 30000, 50000, 75000, 100000, 150000, 250000, 350000, 500000, 650000, 800000, 900000, 1000000];
  var LADW = ["خمسة آلاف", "عشرة آلاف", "عشرين ألف", "ثلاثين ألف", "خمسين ألف", "خمسة وسبعين ألف", "مية ألف", "مية وخمسين ألف", "ميتين وخمسين ألف", "ثلاثمية وخمسين ألف", "خمسمية ألف", "ستمية وخمسين ألف", "ثمانمية ألف", "تسعمية ألف", "مليون"];
  var ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر"];
  var SAFE = { 4: 1, 9: 1 };
  var L = ["أ", "ب", "ج", "د"];
  var TTS = "https://basma-push.hgjmjdhb.workers.dev/tts";
  var G = null, R = null, SUB = "", TM = null;
  function $(id){ return document.getElementById(id); }
  function fmt(n){ return Number(n).toLocaleString("en-US"); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pickOne(a){ return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lsGet(k, d){ try { var v = localStorage.getItem("basma_mil_" + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }
  function lsSet(k, v){ try { localStorage.setItem("basma_mil_" + k, JSON.stringify(v)); } catch(e){} }
  var muted = function(){ return lsGet("mute", false); };

  /* =====================================================================
     محرك الصوت: صوت سينمائي أصلي (درون، نبض، صدى) مولّد بالكامل بالمتصفح
     ===================================================================== */
  var AX = null, MST = null, REV = null, BED = null;
  function ax(){
    try {
      if (!AX) {
        AX = new (window.AudioContext || window.webkitAudioContext)();
        var comp = AX.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4; comp.connect(AX.destination);
        MST = AX.createGain(); MST.gain.value = .9; MST.connect(comp);
        REV = AX.createConvolver(); var len = AX.sampleRate * 2.6, ir = AX.createBuffer(2, len, AX.sampleRate);
        for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
        REV.buffer = ir; var rg = AX.createGain(); rg.gain.value = .32; REV.connect(rg); rg.connect(MST);
      }
      if (AX.state === "suspended") AX.resume();
      return AX;
    } catch(e){ return null; }
  }
  function out(node, wet){ node.connect(MST); if (wet) { var s = AX.createGain(); s.gain.value = wet; node.connect(s); s.connect(REV); } }
  function env(g, t, a, peak, d){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function osc(type, f, t, dur, peak, wet, f2, a){ var o = AX.createOscillator(), g = AX.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    env(g, t, a || .01, peak, dur); o.connect(g); out(g, wet); o.start(t); o.stop(t + dur + .1); return o; }
  function noise(t, dur, peak, type, f1, f2, q, wet){ var n = AX.createBufferSource(), b = AX.createBuffer(1, AX.sampleRate * (dur + .1), AX.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; n.buffer = b; var f = AX.createBiquadFilter(); f.type = type || "bandpass"; f.Q.value = q || 1;
    f.frequency.setValueAtTime(f1, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur); var g = AX.createGain(); env(g, t, .02, peak, dur);
    n.connect(f); f.connect(g); out(g, wet); n.start(t); n.stop(t + dur + .1); }
  function bell(f, t, peak, dur){ [1, 2.01, 3.02, 4.16].forEach(function(m, i){ osc("sine", f * m, t, dur / (1 + i * .6), peak / (1 + i * 1.4), .55); }); }
  var SFX = {
    play: function(name){ if (muted() || !ax()) return; try { SFX[name](AX.currentTime + .01); } catch(e){} },
    intro: function(t){ noise(t, 1.4, .18, "bandpass", 200, 3200, 1.2, .5); osc("sine", 55, t + .2, 2.2, .35, .4); [196, 247, 294, 392].forEach(function(f, i){ osc("sawtooth", f, t + .35 + i * .12, 1.8, .035, .6); }); bell(784, t + 1.1, .09, 2.4); },
    reveal: function(t){ noise(t, .7, .12, "bandpass", 300, 4200, 1.4, .45); osc("sine", 62, t, 1.1, .3, .25, 48); bell(1175, t + .25, .05, 1.4); },
    tap: function(t){ noise(t, .05, .08, "highpass", 2500, 0, .7, .1); osc("sine", 880, t, .08, .05, .1); },
    lock: function(t){ for (var i = 0; i < 4; i++) { osc("sine", 52, t + i * .55, .32, .45, .15, 40); osc("sine", 52, t + i * .55 + .18, .26, .3, .15, 40); }
      noise(t, 2.2, .06, "highpass", 400, 5000, .8, .5); osc("sawtooth", 98, t, 2.2, .03, .6, 196, .6); },
    ok: function(t){ [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function(f, i){ bell(f, t + i * .09, .07, 1.8); }); osc("sine", 65.4, t, 1.4, .3, .3); noise(t, .6, .05, "highpass", 6000, 12000, .5, .6); },
    bad: function(t){ osc("sawtooth", 147, t, 1.3, .12, .4, 73); osc("sawtooth", 155, t, 1.3, .08, .4, 77); osc("sine", 49, t, 1.6, .45, .2, 36); noise(t, .5, .1, "lowpass", 900, 200, .7, .3); },
    life: function(t){ for (var i = 0; i < 7; i++) osc("sine", 1500 + Math.random() * 1600, t + i * .05, .9, .035, .8); osc("triangle", 392, t, .5, .05, .5, 784); },
    tick: function(t){ noise(t, .04, .12, "bandpass", 3000, 0, 6, .05); },
    win: function(t){ [[261.6, 329.6, 392], [293.7, 370, 440], [329.6, 415.3, 493.9], [392, 493.9, 587.3, 784]].forEach(function(c, i){ c.forEach(function(f){ osc("sawtooth", f, t + i * .42, 1.3, .03, .6); bell(f * 2, t + i * .42, .03, 1.6); }); });
      osc("sine", 65, t + 1.26, 2.5, .35, .4); noise(t + 1.26, 2, .06, "highpass", 5000, 12000, .5, .7); }
  };
  /* درون التشويق بالخلفية: يتصاعد ويا مستوى السؤال */
  function bedStart(){ if (muted() || !ax() || BED) return; try {
      var t = AX.currentTime, g = AX.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + 2.5);
      var f = AX.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 260; f.Q.value = 4; var lfo = AX.createOscillator(), lg = AX.createGain(); lfo.frequency.value = .09; lg.gain.value = 120; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
      var os = [55, 55.35, 82.4].map(function(fr){ var o = AX.createOscillator(); o.type = "sawtooth"; o.frequency.value = fr; o.connect(f); o.start(); return o; });
      f.connect(g); out(g, .5); BED = { g: g, f: f, os: os.concat([lfo]) };
    } catch(e){} }
  function bedLevel(i){ if (!BED || !AX) return; var t = AX.currentTime; BED.f.frequency.setTargetAtTime(240 + i * 38, t, 1.2); BED.g.gain.setTargetAtTime(.04 + i * .004, t, 1.2); }
  function bedDuck(on){ if (!BED || !AX) return; BED.g.gain.setTargetAtTime(on ? .012 : .045, AX.currentTime, .25); }
  function bedStop(){ if (!BED || !AX) return; var b = BED; BED = null; try { b.g.gain.setTargetAtTime(0.0001, AX.currentTime, .4); setTimeout(function(){ b.os.forEach(function(o){ try { o.stop(); } catch(e){} }); }, 1800); } catch(e){} }

  /* =====================================================================
     صوت أستاذ بصمة (نفس محرك الصوت مال الأستاذ بالتطبيق)
     ===================================================================== */
  var VC = {}, AU = null, vIq = null, sayId = 0;
  function vInfo(){ if (vIq !== null) return Promise.resolve(vIq); return fetch(TTS + "/info").then(function(r){ return r.json(); }).then(function(j){ vIq = !!(j && j.iq); return vIq; }).catch(function(){ vIq = false; return false; }); }
  function vGet(t){ t = String(t).slice(0, 260); if (!VC[t]) VC[t] = vInfo().then(function(iq){ return fetch(TTS + "?v=m" + (iq ? "&d=iq" : "") + "&t=" + encodeURIComponent(t)); }).then(function(r){ if (!r.ok) throw new Error("tts"); return r.blob(); }).then(function(b){ return URL.createObjectURL(b); }).catch(function(e){ delete VC[t]; throw e; }); return VC[t]; }
  function vEl(){ if (!AU) { AU = new Audio(); AU.preload = "auto"; AU.setAttribute("playsinline", ""); } return AU; }
  function vStop(){ sayId++; try { if (AU) { AU.pause(); AU.onended = null; } } catch(e){} talk(false); }
  function talk(on){ var h = R && R.querySelector(".mHost"); if (h) h.classList.toggle("talk", !!on); bedDuck(on); }
  /* يكتب الكلام بالفقاعة ويحجيه. cb ينادى بعد ما يخلص (أو فوراً إذا الصوت مسدود) */
  function say(text, voice, cb){
    var id = ++sayId, b = $("mSay"); if (b) { b.classList.remove("in"); void b.offsetWidth; b.textContent = text; b.classList.add("in"); }
    try { if (AU) AU.pause(); } catch(e){}
    var done = function(){ if (id !== sayId) return; talk(false); if (cb) { var c = cb; cb = null; c(); } };
    if (muted()) { setTimeout(done, Math.min(2200, 500 + text.length * 25)); return; }
    var spoken = voice || text, guard = setTimeout(done, 12000);
    vGet(spoken).then(function(u){ if (id !== sayId) return; var a = vEl(); a.muted = false; a.src = u; a.onended = function(){ clearTimeout(guard); done(); };
      a.onplaying = function(){ if (id === sayId) talk(true); }; var p = a.play(); if (p && p.catch) p.catch(function(){ clearTimeout(guard); done(); }); })
      .catch(function(){ clearTimeout(guard); setTimeout(done, 400); });
  }
  function unlockVoice(){ try { var a = vEl(); a.muted = true; a.src = (typeof SILENT_RZ !== "undefined" ? SILENT_RZ : ""); if (!a.src) return; var p = a.play(); var u = function(){ try { a.pause(); a.muted = false; } catch(e){} }; if (p && p.then) p.then(u, u); else u(); } catch(e){} }


  /* ---------- الأسئلة من بنك التطبيق ---------- */
  function pool(subj){
    var out = [];
    (window.QBANK || []).forEach(function(b){
      if (subj && b.subject !== subj) return;
      (b.chapters || []).forEach(function(c){ (c.topics || [c]).forEach(function(t){ (t.qs || []).forEach(function(q){
        if (!q || !q.q || !q.o || q.o.length < 4) return;
        var o = q.o.slice(0, 4); if (o.some(function(x){ return !x || /^(كل|جميع) ما (سبق|ذكر)|^لا شيء مما|^كلا? الجوابين/.test(String(x)); })) return;
        out.push({ s: b.subject, q: (q.s ? "«" + q.s + "» " : "") + String(q.q).replace(/^«وزاري[^»]*»\s*/, ""), o: o, a: q.a || 0, e: q.e || "", wz: /وزاري/.test(q.q), st: !!q.s });
      }); }); });
    });
    return out;
  }
  /* صعوبة السؤال (تقدير): كلما الخيارات متشابهة وطويلة، أو بيها أرقام وحساب، أو السؤال وزاري أو إعراب = أصعب */
  function words(t){ return String(t).replace(/[^\u0600-\u06FFa-zA-Z0-9٠-٩]+/g, " ").trim().split(/\s+/).filter(function(w){ return w.length > 1; }); }
  function sim(a, b){ var A = words(a), B = words(b); if (!A.length || !B.length) return 0; var n = 0; A.forEach(function(w){ if (B.indexOf(w) >= 0) n++; }); return n / Math.max(A.length, B.length); }
  function diff(x){
    var o = x.o, ov = 0, c = 0; for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) { ov += sim(o[i], o[j]); c++; } ov /= c;
    var len = (x.q + o.join(" ")).length, olen = o.reduce(function(a, t){ return a + String(t).length; }, 0) / 4;
    var num = o.filter(function(t){ return /[0-9٠-٩]/.test(t); }).length >= 3 ? 1 : 0;
    var neg = /(ليس|لا ي|عدا|باستثناء|غير صحيح|خطأ|خاطئ)/.test(x.q) ? 1 : 0;
    return ov * 3 + Math.min(1, olen / 60) * 1.6 + Math.min(1, len / 260) * 1.2 + num * 1.4 + (x.wz ? .8 : 0) + (x.st ? .9 : 0) + neg * .9;
  }
  function buildSet(subj){
    var P = pool(subj); if (P.length < 40) return null;
    P.forEach(function(x){ x.d = diff(x) + Math.random() * .25; }); P.sort(function(a, b){ return a.d - b.d; });
    var N = P.length, used = {}, S = [];
    for (var i = 0; i < 15; i++) {
      // السؤال الأول من الأسئلة المتوسطة، والأخير من أصعب 4٪ — كل سؤال أصعب من اللي قبله
      var c = .35 + .63 * Math.pow(i / 14, .85), lo = Math.floor(N * Math.max(0, c - .05)), hi = Math.min(N - 1, Math.ceil(N * Math.min(1, c + .05)));
      var pick = null; for (var t = 0; t < 30 && !pick; t++) { var k = lo + Math.floor(Math.random() * (hi - lo + 1)); if (!used[k]) { used[k] = 1; pick = P[k]; } }
      if (!pick) for (var k2 = hi; k2 >= 0; k2--) if (!used[k2]) { used[k2] = 1; pick = P[k2]; break; }
      S.push(pick);
    }
    S.sort(function(a, b){ return a.d - b.d; });
    var out = S.map(mix); out.pool = P; out.used = used; return out;
  }
  function mix(x){ var idx = shuffle([0, 1, 2, 3]); return { s: x.s, q: x.q, e: x.e, d: x.d, o: idx.map(function(i){ return x.o[i]; }), a: idx.indexOf(x.a) }; }
  /* تبديل السؤال: سؤال جديد بنفس الصعوبة تقريباً */
  function swapQ(set, i){
    var P = set.pool, N = P.length, c = .35 + .63 * Math.pow(i / 14, .85), lo = Math.floor(N * Math.max(0, c - .06)), hi = Math.min(N - 1, Math.ceil(N * Math.min(1, c + .06)));
    for (var t = 0; t < 40; t++) { var k = lo + Math.floor(Math.random() * (hi - lo + 1)); if (!set.used[k]) { set.used[k] = 1; return mix(P[k]); } }
    for (var k2 = 0; k2 < N; k2++) if (!set.used[k2]) { set.used[k2] = 1; return mix(P[k2]); } return null;
  }


  /* ---------- كلام الأستاذ ---------- */
  var SAY = {
    hi: ["هلا بيكم ببرنامج من سيربح المليون. خمسطعش سؤال، وكل سؤال أصعب من اللي قبله، والمعلومة هي سلاحك.", "أهلاً وسهلاً. الليلة نشوف منو بطل السادس. جاوب صح، واصعد درجة درجة، لحد المليون."],
    start: ["خلينا نبدي. بالتوفيق!", "يلا، على بركة الله."],
    sure: ["متأكد؟ جواب نهائي؟", "هذا جوابك الأخير؟", "تثبّت عليه؟"],
    wait: ["خلينا نشوف…", "لحظات الحسم…", "الجواب الصحيح هو…"],
    ok: ["جواب صحيح! أحسنت.", "صح! كمّل هيج.", "ممتاز، جواب صحيح!", "عفيه! جواب صحيح."],
    bad: ["للأسف، الجواب غلط.", "مع الأسف، مو هذا الجواب."],
    safe: "وصلت لمبلغ مضمون! هسه حتى لو غلطت، هذا المبلغ بجيبك.",
    think: ["خذ وقتك، بس انتبه للوقت.", "فكّر زين…"]
  };
  function qLine(i, x){ var pre = i === 0 ? "السؤال الأول، على خمسة آلاف دينار." : i === 14 ? "وهسه… سؤال المليون!" : "السؤال " + ORD[i] + "، على " + LADW[i] + " دينار.";
    return { text: i === 14 ? "سؤال المليون! خذ نفس عميق." : "السؤال " + ORD[i] + " على " + fmt(LAD[i]) + " دينار.", voice: pre + " " + x.q.replace(/[«»"]/g, "") }; }

  /* =====================================================================
     التصميم
     ===================================================================== */
  var CSS = [
  '#milRoot{position:fixed;inset:0;z-index:9990;overflow:hidden;color:#f2f0ff;direction:rtl;font-family:inherit;background:#04030d;-webkit-user-select:none;user-select:none}',
  '#milRoot *{box-sizing:border-box}#milRoot button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;border:0;background:none}',
  /* المسرح: إضاءة متحركة + أرضية لامعة + نجوم */
  '#milRoot .stg{position:absolute;inset:0;background:radial-gradient(90% 55% at 50% -5%,rgba(124,92,255,.55),transparent 60%),radial-gradient(70% 40% at 50% 105%,rgba(52,96,255,.35),transparent 70%),linear-gradient(180deg,#0d0828 0%,#07051a 55%,#030210 100%)}',
  '#milRoot .beam{position:absolute;top:-10%;width:38%;height:85%;background:linear-gradient(180deg,rgba(180,160,255,.22),transparent 80%);filter:blur(6px);transform-origin:50% 0;clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);animation:mBeam 9s ease-in-out infinite alternate;mix-blend-mode:screen}',
  '#milRoot .beam.b1{left:2%;--r:-22deg;animation-delay:-2s}#milRoot .beam.b2{left:31%;--r:4deg;opacity:.75}#milRoot .beam.b3{right:2%;--r:22deg;animation-delay:-5s}',
  '@keyframes mBeam{0%{transform:rotate(calc(var(--r) - 9deg))}100%{transform:rotate(calc(var(--r) + 9deg))}}',
  '#milRoot .stars{position:absolute;inset:0;background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff8,transparent),radial-gradient(1px 1px at 72% 12%,#fff7,transparent),radial-gradient(1.4px 1.4px at 88% 34%,#fff6,transparent),radial-gradient(1px 1px at 30% 40%,#fff5,transparent),radial-gradient(1.2px 1.2px at 55% 26%,#fff6,transparent),radial-gradient(1px 1px at 8% 62%,#fff4,transparent),radial-gradient(1px 1px at 93% 70%,#fff4,transparent);animation:mTw 6s ease-in-out infinite alternate;opacity:.8}',
  '@keyframes mTw{to{opacity:.35}}',
  '#milRoot .floor{position:absolute;left:-20%;right:-20%;bottom:-38%;height:70%;border-radius:50%;background:radial-gradient(closest-side,rgba(90,120,255,.28),transparent 75%);filter:blur(4px)}',
  'html.perf-lite #milRoot .beam,html.perf-lite #milRoot .stars{animation:none}',
  '#milRoot .wrap{position:relative;height:100%;overflow-y:auto;scrollbar-width:none;max-width:560px;margin:0 auto;display:flex;flex-direction:column;padding:calc(8px + env(safe-area-inset-top,0px)) 14px calc(12px + env(safe-area-inset-bottom,0px))}',
  /* الشريط العلوي */
  '#milRoot .hd{display:flex;align-items:center;gap:8px;min-height:44px}',
  '#milRoot .ib{width:40px;height:40px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
  '#milRoot .ib svg{width:19px;height:19px}',
  '#milRoot .mBrand{flex:1;text-align:center;font-size:12px;letter-spacing:.5px;color:#b9b2e8;font-weight:700}#milRoot .mBrand b{display:block;font-size:15px;letter-spacing:0;background:linear-gradient(180deg,#fff3c4,#f5c542 45%,#b8860b);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:900}',
  /* التقدّم */
  '#milRoot .prog{display:flex;gap:3px;margin:8px 2px 0;direction:rtl}#milRoot .prog i{flex:1;height:4px;border-radius:9px;background:rgba(255,255,255,.12)}#milRoot .prog i.d{background:linear-gradient(90deg,#f5c542,#ffde7a)}#milRoot .prog i.c{background:#fff;box-shadow:0 0 10px #fff,0 0 18px #f5c542;animation:mPulse 1.2s ease-in-out infinite}#milRoot .prog i.s{box-shadow:inset 0 0 0 1px #f5c542}',
  '@keyframes mPulse{50%{opacity:.45}}',
  '#milRoot .amt{display:flex;align-items:baseline;justify-content:center;gap:8px;margin-top:8px}#milRoot .amt b{font-size:30px;font-weight:900;letter-spacing:.5px;background:linear-gradient(180deg,#fff7d6 0%,#f5c542 48%,#b07d12 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 10px rgba(245,197,66,.35))}#milRoot .amt span{font-size:13px;color:#c9c2f2;font-weight:700}',
  '#milRoot .sub{text-align:center;font-size:12px;color:#8f88c4;font-weight:700;margin-top:1px}',
  /* المقدّم */
  '#milRoot .mHost{display:flex;align-items:center;gap:12px;margin:12px 0 10px}',
  '#milRoot .av{position:relative;flex:none;width:74px;height:74px;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,#f5c542,#fff3c4,#b07d12,#f5c542);box-shadow:0 0 0 4px rgba(245,197,66,.12),0 10px 24px rgba(0,0,0,.45)}',
  '#milRoot .av>div{width:100%;height:100%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 30%,#3a2c8f,#120b3a)}#milRoot .av img{width:100%;height:190%;object-fit:cover;object-position:50% 0;transform:translateY(2%)}',
  '#milRoot .av::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(245,197,66,.0);transition:border-color .3s}',
  '#milRoot .mHost.talk .av::after{border-color:rgba(245,197,66,.65);animation:mRing 1s ease-out infinite}@keyframes mRing{from{transform:scale(.96);opacity:1}to{transform:scale(1.14);opacity:0}}',
  '#milRoot .bub{position:relative;flex:1;min-height:58px;padding:11px 14px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05));box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 10px 30px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-size:14.5px;font-weight:700;line-height:1.65;color:#f4f1ff}',
  '#milRoot .bub::before{content:"";position:absolute;right:-6px;top:22px;width:12px;height:12px;transform:rotate(45deg);background:rgba(255,255,255,.1);box-shadow:inset -1px 1px 0 rgba(255,255,255,.14)}',
  '#milRoot .bub.in{animation:mIn .4s cubic-bezier(.2,.9,.25,1)}@keyframes mIn{from{opacity:0;transform:translateY(6px)}}',
  '#milRoot .bub small{display:block;font-size:11px;color:#b9b2e8;font-weight:800;margin-bottom:2px}',
  '#milRoot .wv{position:absolute;left:10px;bottom:8px;display:flex;gap:2px;align-items:flex-end;height:14px;opacity:0;transition:opacity .2s}#milRoot .mHost.talk .wv{opacity:1}#milRoot .wv i{width:3px;border-radius:2px;background:#f5c542;animation:mWv .8s ease-in-out infinite}#milRoot .wv i:nth-child(2){animation-delay:-.2s}#milRoot .wv i:nth-child(3){animation-delay:-.4s}#milRoot .wv i:nth-child(4){animation-delay:-.6s}',
  '@keyframes mWv{0%,100%{height:3px}50%{height:14px}}',
  '#milRoot .chr{position:relative;flex:none;width:80px;height:154px;margin:-6px 0 -10px;overflow:hidden}#milRoot .chr .btW{width:100%;filter:drop-shadow(0 8px 18px rgba(0,0,0,.5))}#milRoot .mHost.talk .chr .btW{animation:mTalk .9s ease-in-out infinite;transform-origin:50% 100%}@keyframes mTalk{30%{transform:rotate(-2deg)}70%{transform:rotate(1.5deg)}}#milRoot .chr::before{content:"";position:absolute;left:-14px;right:-14px;bottom:0;height:36px;border-radius:50%;background:radial-gradient(closest-side,rgba(245,197,66,.35),transparent)}',
  '',
  '#milRoot .mHost.lg .chr{width:110px;height:212px}#milRoot .mHost.lg{margin:4px 0}',
  '#milRoot .btMo{transform-box:fill-box;transform-origin:50% 50%;transform:scaleY(.12);opacity:0;transition:opacity .15s}#milRoot .talk .btMo{opacity:1;animation:mMouth .16s ease-in-out infinite alternate}#milRoot .talk .btSm{opacity:0}',
  '@keyframes mMouth{from{transform:scaleY(.25)}to{transform:scaleY(1.05)}}',
  '#milRoot .btEye{transform-box:fill-box;transform-origin:50% 50%;animation:mBlink 4.5s infinite}@keyframes mBlink{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}',
  /* خزانة الأستاذ */
  '#milRoot .wal{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding:10px 14px;border-radius:16px;background:linear-gradient(90deg,rgba(245,197,66,.18),rgba(245,197,66,.05));box-shadow:inset 0 0 0 1px rgba(245,197,66,.4)}#milRoot .wal span{font-size:12.5px;color:#d9d3ff;font-weight:800}#milRoot .wal b{font-size:20px;font-weight:900;color:#ffd970}',
  '#milRoot .wdStage{position:relative;height:250px;display:flex;align-items:flex-end;justify-content:center;margin:6px 0 4px}#milRoot .wdStage::before{content:"";position:absolute;bottom:6px;width:220px;height:40px;border-radius:50%;background:radial-gradient(closest-side,rgba(245,197,66,.4),transparent)}#milRoot .wdStage .chr{width:116px;height:250px;margin:0}',
  '#milRoot .wdCats{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none}#milRoot .wdCats::-webkit-scrollbar{display:none}#milRoot .wdCats button{flex:none;padding:8px 13px;border-radius:99px;font-weight:800;font-size:13px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}#milRoot .wdCats button.on{color:#241600;background:linear-gradient(180deg,#ffe48a,#f5c542)}',
  '#milRoot .wdGrid{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start;padding:2px 1px 6px}',
  '#milRoot .wdIt{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px 8px;border-radius:14px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);text-align:center}#milRoot .wdIt.sel{box-shadow:inset 0 0 0 2px #f5c542,0 0 18px rgba(245,197,66,.25)}',
  '#milRoot .wdIt .mini{width:100%;height:86px;overflow:hidden;display:flex;justify-content:center}#milRoot .wdIt .mini svg{height:100%;width:auto}#milRoot .wdIt .mini.z svg{height:200%;margin-top:-6px}#milRoot .wdIt .mini.zb svg{height:150%;margin-top:-58px}#milRoot .wdIt .mini.zf svg{height:130%;margin-top:-30px}',
  '#milRoot .wdIt b{font-size:11.5px;line-height:1.35;font-weight:800;color:#eee9ff;min-height:31px;display:flex;align-items:center}#milRoot .wdIt small{font-size:11px;font-weight:900;color:#ffd970}#milRoot .wdIt small.own{color:#7dffb0}#milRoot .wdIt small.wr{color:#9fd3ff}',
  '#milRoot .wdIt em{position:absolute;top:6px;left:6px;font-style:normal;font-size:12px}',
  /* وسائل المساعدة */
  '#milRoot .lifes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:12px}#milRoot .lf{font-size:11.5px!important;gap:5px!important;padding:0 4px}#milRoot .lf svg{width:16px!important;height:16px!important}',
  '#milRoot .lf{position:relative;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:7px;font-weight:800;font-size:12.5px;background:linear-gradient(180deg,rgba(120,110,255,.22),rgba(60,50,180,.12));box-shadow:inset 0 0 0 1px rgba(170,160,255,.35),inset 0 1px 0 rgba(255,255,255,.15);transition:transform .15s,opacity .3s}',
  '#milRoot .lf svg{width:18px;height:18px;color:#ffd970}#milRoot .lf b{font-size:14px;color:#ffd970;font-weight:900}#milRoot .lf:active{transform:scale(.96)}',
  '#milRoot .lf:disabled{opacity:.28;filter:saturate(0)}#milRoot .lf:disabled::after{content:"";position:absolute;left:12%;right:12%;top:50%;height:2px;background:#ff6b6b;transform:rotate(-12deg);border-radius:2px}',
  /* السؤال */
  '#milRoot .qc{position:relative;margin:4px 0 22px;padding:22px 18px 26px;border-radius:22px;text-align:center;font-weight:800;font-size:17px;line-height:1.75;color:#fff;background:linear-gradient(180deg,rgba(32,24,96,.92),rgba(12,9,44,.95));box-shadow:0 0 0 1px rgba(245,197,66,.55),0 0 0 5px rgba(245,197,66,.07),0 18px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12);animation:mQ .5s cubic-bezier(.2,.9,.25,1)}',
  '#milRoot .qc::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.12) 45%,transparent 60%);background-size:250% 100%;animation:mShine 3.5s ease-in-out infinite;pointer-events:none}',
  '@keyframes mShine{0%{background-position:120% 0}60%,100%{background-position:-120% 0}}@keyframes mQ{from{opacity:0;transform:translateY(14px) scale(.98)}}',
  '#milRoot .qn{position:absolute;top:-12px;right:50%;transform:translateX(50%);padding:3px 12px;border-radius:99px;font-size:11.5px;font-weight:900;color:#2a1a00;background:linear-gradient(180deg,#ffe48a,#f5c542);box-shadow:0 4px 14px rgba(245,197,66,.4);white-space:nowrap}',
  '#milRoot .tmr{position:absolute;bottom:-21px;right:50%;transform:translateX(50%);width:42px;height:42px}#milRoot .tmr svg{width:42px;height:42px;transform:rotate(-90deg)}#milRoot .tmr circle{fill:#0c0930;stroke-width:4}#milRoot .tmr .bg{stroke:rgba(255,255,255,.15)}#milRoot .tmr .fg{stroke:#7fe0ff;stroke-linecap:round;transition:stroke-dashoffset .25s linear,stroke .3s}',
  '#milRoot .tmr b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900}#milRoot .tmr.lo .fg{stroke:#ff5a6a}#milRoot .tmr.lo b{color:#ff8a95;animation:mPulse .5s infinite}',
  /* الأجوبة */
  '#milRoot .ans{display:grid;gap:9px}',
  '#milRoot .an{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;padding:9px 14px;border-radius:16px;text-align:right;font-weight:700;font-size:15px;line-height:1.5;color:#f4f1ff;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.035));box-shadow:inset 0 0 0 1px rgba(170,160,255,.32),inset 0 1px 0 rgba(255,255,255,.1);transition:transform .15s,background .25s,box-shadow .25s,opacity .35s;animation:mA .45s cubic-bezier(.2,.9,.25,1) both}',
  '#milRoot .an:nth-child(2){animation-delay:.08s}#milRoot .an:nth-child(3){animation-delay:.16s}#milRoot .an:nth-child(4){animation-delay:.24s}@keyframes mA{from{opacity:0;transform:translateX(-16px)}}',
  '#milRoot .an i{flex:none;width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:14px;color:#2a1a00;background:linear-gradient(180deg,#ffe48a,#d9a521)}',
  '#milRoot .an:active{transform:scale(.985)}',
  '#milRoot .an.sel{background:linear-gradient(180deg,#ffb547,#e07b0c);color:#231100;box-shadow:0 0 0 2px #ffd27a,0 0 26px rgba(255,170,60,.55);animation:mSel 1s ease-in-out infinite}#milRoot .an.sel i{background:#231100;color:#ffcf6a}',
  '@keyframes mSel{50%{box-shadow:0 0 0 2px #ffd27a,0 0 6px rgba(255,170,60,.3)}}',
  '#milRoot .an.ok{background:linear-gradient(180deg,#3ee07f,#11994a);color:#022410;box-shadow:0 0 0 2px #b4ffd0,0 0 34px rgba(60,230,130,.6);animation:mOk .3s 3}#milRoot .an.ok i{background:#022410;color:#7dffb0}',
  '@keyframes mOk{50%{filter:brightness(1.35)}}',
  '#milRoot .an.bad{background:linear-gradient(180deg,#ff5a6a,#b01226);color:#fff;box-shadow:0 0 0 2px #ffb3bb,0 0 30px rgba(255,60,80,.5);animation:mShake .4s}#milRoot .an.bad i{background:#fff;color:#b01226}',
  '@keyframes mShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}',
  '#milRoot .an.gone{opacity:.0;pointer-events:none;transform:scale(.96)}#milRoot .an.dim{opacity:.45}',
  /* الأسفل */
  '#milRoot .ft{margin-top:auto;display:flex;gap:8px;padding-top:12px}',
  '#milRoot .btn{position:relative;overflow:hidden;flex:1;min-height:52px;border-radius:16px;font-weight:900;font-size:16px;color:#241600;background:linear-gradient(180deg,#ffe48a,#f5c542 50%,#d89f18);box-shadow:0 10px 26px rgba(245,197,66,.3),inset 0 1px 0 rgba(255,255,255,.6)}',
  '#milRoot .btn::after{content:"";position:absolute;inset:0;mix-blend-mode:soft-light;opacity:.8;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.9) 50%,transparent 65%);background-size:250% 100%;animation:mShine 3s ease-in-out infinite}',
  '#milRoot .btn.gh{color:#f2f0ff;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}#milRoot .btn.gh::after{display:none}',
  /* شاشة البداية */
  '#milRoot .st{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px}',
  '#milRoot .emb{position:relative;width:150px;height:150px;display:flex;align-items:center;justify-content:center}',
  '#milRoot .emb .r{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(245,197,66,.55)}#milRoot .emb .r2{inset:12px;border-style:dashed;border-color:rgba(255,255,255,.22);animation:mRot 26s linear infinite}#milRoot .emb .r3{inset:24px;background:radial-gradient(circle at 50% 30%,#3b2a9a,#130b44 70%);box-shadow:0 0 50px rgba(124,92,255,.55),inset 0 0 30px rgba(0,0,0,.5);border:2px solid #f5c542}',
  '#milRoot .emb .r1{background:conic-gradient(from 0deg,transparent 0 70%,rgba(245,197,66,.9) 85%,transparent);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));border:0;animation:mRot 4s linear infinite}',
  '@keyframes mRot{to{transform:rotate(360deg)}}',
  '#milRoot .emb .tx{position:relative;line-height:1.1}#milRoot .emb small{display:block;font-size:15px;color:#d7d0ff;font-weight:800;letter-spacing:1px}#milRoot .emb strong{display:block;font-size:27px;font-weight:900;background:linear-gradient(180deg,#fff7d6,#f5c542 50%,#a8740d);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 12px rgba(245,197,66,.4))}',
  '#milRoot .emb em{display:block;font-style:normal;font-size:10.5px;color:#a79fe0;font-weight:800;margin-top:4px;letter-spacing:.5px}',
  '#milRoot .pick{width:100%}#milRoot .pick h4{margin:0 0 8px;font-size:13px;color:#b9b2e8;font-weight:800}',
  '#milRoot .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}#milRoot .chips button{padding:9px 14px;border-radius:99px;font-weight:800;font-size:13.5px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}',
  '#milRoot .chips button.on{color:#241600;background:linear-gradient(180deg,#ffe48a,#f5c542);box-shadow:0 6px 18px rgba(245,197,66,.3)}',
  '#milRoot .rec{display:flex;gap:8px;width:100%}#milRoot .st .mHost.lg .bub{align-self:center}#milRoot .rec div{flex:1;padding:10px;border-radius:14px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#milRoot .rec b{display:block;font-size:17px;color:#ffd970;font-weight:900}#milRoot .rec span{font-size:11.5px;color:#a79fe0;font-weight:700}',
  /* السلّم */
  '#milRoot .lad{position:absolute;inset:0;z-index:6;padding:calc(64px + env(safe-area-inset-top,0px)) 18px 18px;background:rgba(4,3,16,.88);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;overflow:auto;animation:mFade .25s}',
  '#milRoot .lad div{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-radius:12px;font-weight:800;font-size:15px;color:#a9a3d8}#milRoot .lad div span:first-child{width:28px;color:#6f68a8;font-size:13px}',
  '#milRoot .lad div.sf{color:#fff}#milRoot .lad div.sf span:last-child::before{content:"★ ";color:#f5c542}#milRoot .lad div.dn{color:#55508a}#milRoot .lad div.cur{color:#241600;background:linear-gradient(90deg,#ffe48a,#f5c542);box-shadow:0 6px 20px rgba(245,197,66,.35)}#milRoot .lad div.cur span:first-child{color:#241600}',
  '#milRoot .lad .ib{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:14px}#milRoot .lad h3{position:absolute;top:calc(18px + env(safe-area-inset-top,0px));right:20px;margin:0;font-size:16px;color:#ffd970}',
  '@keyframes mFade{from{opacity:0}}',
  /* النوافذ */
  '#milRoot .pop{position:absolute;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;padding:22px;background:rgba(3,2,12,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:mFade .2s}',
  '#milRoot .pop>div{width:100%;max-width:400px;padding:22px 18px 18px;border-radius:24px;text-align:center;background:linear-gradient(180deg,rgba(40,30,110,.96),rgba(14,10,48,.98));box-shadow:0 0 0 1px rgba(245,197,66,.4),0 30px 60px rgba(0,0,0,.55);animation:mQ .35s cubic-bezier(.2,.9,.25,1)}',
  '#milRoot .pop h3{margin:0 0 6px;font-size:20px;font-weight:900}#milRoot .pop p{margin:0 0 16px;color:#cfc9f5;font-size:14.5px;line-height:1.75}#milRoot .pop .ft{padding:0}',
  '#milRoot .bars{display:flex;justify-content:center;gap:16px;align-items:flex-end;height:160px;margin:6px 0 16px}#milRoot .bars div{width:46px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;font-weight:900}',
  '#milRoot .bars i{width:100%;height:0;border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,#ffe48a,#d9a521);box-shadow:0 0 16px rgba(245,197,66,.35);transition:height 1.3s cubic-bezier(.2,.8,.2,1)}#milRoot .bars span{font-size:12.5px;color:#e9e4ff}#milRoot .bars b{font-size:14px;color:#ffd970}',
  /* النهاية */
  '#milRoot .big{font-size:46px;font-weight:900;background:linear-gradient(180deg,#fff7d6,#f5c542 50%,#a8740d);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 18px rgba(245,197,66,.45));line-height:1.2}#milRoot .big small{font-size:18px}',
  '#milRoot .note{max-width:380px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font-size:13.5px;line-height:1.75;color:#d9d3ff;text-align:right}#milRoot .note b{color:#7dffb0}',
  '#milRoot .fx{position:absolute;inset:0;pointer-events:none;z-index:8}#milRoot .fx i{position:absolute;top:-16px;width:8px;height:14px;border-radius:2px;animation:mFall linear forwards}@keyframes mFall{to{transform:translateY(112vh) rotate(720deg)}}',
  '#milRoot .flash{position:absolute;inset:0;pointer-events:none;z-index:4;animation:mFl .7s ease-out forwards}@keyframes mFl{from{opacity:.55}to{opacity:0}}',
  '@media (max-height:780px){#milRoot .chr{width:64px;height:123px;margin:-4px 0 -6px}#milRoot .mHost.lg .chr{width:90px;height:173px}#milRoot .amt{margin-top:4px}#milRoot .amt b{font-size:25px}}'
  ,'@media (max-height:720px){#milRoot .av{width:60px;height:60px}#milRoot .mHost{margin:8px 0 6px}#milRoot .bub{min-height:48px;font-size:13.5px;padding:9px 12px}#milRoot .lf{height:42px}#milRoot .qc{font-size:15.5px;padding:18px 14px 24px;margin-bottom:20px}#milRoot .an{min-height:46px;font-size:14px}#milRoot .amt b{font-size:25px}#milRoot .emb{width:160px;height:160px}#milRoot .emb strong{font-size:25px}}'
  ].join("\n");

  var IC = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20h4v-5h4v-5h4V5h4"/></svg>',
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/></svg>',
    t: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2-2.4 3.2M12 16.5h.01"/></svg>',
    a: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 20V13M10 20V7M15 20v-9M20 20V4"/></svg>',
    sw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>'
  };

  function open(){
    if ($("milRoot")) return;
    if (!$("milCss")) { var st = document.createElement("style"); st.id = "milCss"; st.textContent = CSS; document.head.appendChild(st); }
    R = document.createElement("div"); R.id = "milRoot"; document.body.appendChild(R); document.body.style.overflow = "hidden";
    startScreen();
  }
  function close(){ clearInterval(TM); vStop(); bedStop(); if (R) { R.remove(); R = null; } G = null; document.body.style.overflow = ""; }
  function frame(inner){
    R.innerHTML = '<div class="stg"></div><div class="stars"></div><div class="beam b1"></div><div class="beam b2"></div><div class="beam b3"></div><div class="floor"></div><div class="wrap">' + inner + '</div>';
    var x = R.querySelector("[data-x]"); if (x) x.onclick = function(){ SFX.play("tap"); if (G && G.i > 0 && !G.over) confirmQuit(); else close(); };
    var m = R.querySelector("[data-m]"); if (m) m.onclick = function(){ lsSet("mute", !muted()); m.innerHTML = muted() ? IC.off : IC.on; if (muted()) { vStop(); bedStop(); } else if (G && !G.over) { bedStart(); bedLevel(G.i); } };
  }
  function hd(mid){ return '<div class="hd"><button class="ib" data-x aria-label="سد">' + IC.x + '</button>' + mid + '<button class="ib" data-m aria-label="الصوت">' + (muted() ? IC.off : IC.on) + '</button></div>'; }
  function chr(cls){ return '<div class="chr ' + (cls || "") + '">' + (window.BT ? BT.html({ mouth: 1 }) : '<span class="btW"><img src="hm_teacher.webp" alt="أستاذ بصمة"></span>') + '</div>'; }
  function host(text, big){ return '<div class="mHost' + (big ? " lg" : "") + '">' + chr() + '<div class="bub in"><small>أستاذ بصمة</small><span id="mSay">' + esc(text || "") + '</span><div class="wv"><i></i><i></i><i></i><i></i></div></div></div>'; }

  function startScreen(){
    var subs = [["", "كل المواد"]].concat((window.QBANK || []).filter(function(b){ return pool(b.subject).length >= 40; }).map(function(b){ return [b.subject, b.subject]; }));
    var hi = pickOne(SAY.hi);
    frame(hd('<div class="mBrand">مسابقة بصمة<b>من سيربح المليون</b></div>')
      + '<div class="st"><div class="emb"><div class="r r1"></div><div class="r"></div><div class="r r2"></div><div class="r r3"></div><div class="tx"><small>من سيربح</small><strong>السادس</strong><em>تقديم أستاذ بصمة</em></div></div>'
      + host(hi, true)
      + '<div class="pick"><h4>اختار المادة</h4><div class="chips">' + subs.map(function(s){ return '<button data-s="' + esc(s[0]) + '" class="' + (SUB === s[0] ? "on" : "") + '">' + esc(s[1]) + '</button>'; }).join("") + '</div></div>'
      + '<div class="rec"><div><b>' + fmt(lsGet("best", 0)) + '</b><span>أعلى ربح (دينار)</span></div><div><b>' + lsGet("plays", 0) + '</b><span>مرات اللعب</span></div><div><b>' + lsGet("wins", 0) + '</b><span>ربحت المليون</span></div></div></div>'
      + (window.BT ? '<div style="font-size:12px;color:#b9b2e8;font-weight:700;text-align:center;margin-top:8px">رصيد الأزياء: <b style="color:#ffd970">' + fmt(BT.wallet()) + '</b> دينار' + (lsGet("bday", "") !== new Date().toDateString() ? ' · 🎁 أول لعبة اليوم أرباحها ×2' : '') + '</div>' : '')
      + '<div class="ft"><button class="btn gh" id="mWd" style="flex:.8">👔 أزياء الأستاذ</button><button class="btn" id="mGo">ابدأ اللعبة</button></div>');
    $("mWd").onclick = function(){ SFX.play("tap"); vStop(); wardrobe(); };
    R.querySelectorAll("[data-s]").forEach(function(b){ b.onclick = function(){ SUB = b.dataset.s; R.querySelectorAll("[data-s]").forEach(function(x){ x.classList.toggle("on", x === b); }); SFX.play("tap"); }; });
    $("mGo").onclick = function(){
      ax(); unlockVoice(); var set = buildSet(SUB); if (!set) { say("الأسئلة بعدها تتحمّل، جرّب بعد ثواني."); return; }
      G = { set: set, i: 0, life: { h: 1, t: 1, a: 1, s: 1 }, log: [], over: false, busy: true, subj: SUB }; lsSet("plays", lsGet("plays", 0) + 1);
      vGet(qLine(0, set[0]).voice).catch(function(){});
      SFX.play("intro"); bedStart(); say(pickOne(SAY.start), null, function(){ qScreen(); });
    };
    setTimeout(function(){ if (R && !G) say(hi); }, 350);
  }

  function won(){ return G.i > 0 ? LAD[G.i - 1] : 0; }
  function safeWon(){ var s = 0; for (var k = 0; k < G.i; k++) if (SAFE[k]) s = LAD[k]; return s; }
  function prog(){ var h = ""; for (var k = 0; k < 15; k++) h += '<i class="' + (k < G.i ? "d" : k === G.i ? "c" : "") + (SAFE[k] ? " s" : "") + '"></i>'; return '<div class="prog">' + h + '</div>'; }

  function qScreen(){
    var x = G.set[G.i], ql = qLine(G.i, x); G.busy = true;
    frame(hd('<div class="mBrand">من سيربح المليون<b>السؤال ' + (G.i + 1) + ' من 15</b></div><button class="ib" data-l aria-label="سلّم الجوائز">' + IC.lad + '</button>')
      + prog() + '<div class="amt"><b>' + fmt(LAD[G.i]) + '</b><span>دينار</span></div><div class="sub">' + esc(x.s) + (SAFE[G.i] ? " · ★ مبلغ مضمون" : "") + '</div>'
      + host(ql.text)
      + '<div class="lifes"><button class="lf" data-lf="h"' + (G.life.h ? "" : " disabled") + '><b>50:50</b></button><button class="lf" data-lf="t"' + (G.life.t ? "" : " disabled") + '>' + IC.t + 'الأستاذ</button><button class="lf" data-lf="a"' + (G.life.a ? "" : " disabled") + '>' + IC.a + 'الطلاب</button><button class="lf" data-lf="s"' + (G.life.s && G.i >= 5 ? "" : " disabled") + ' title="تنفتح بعد 50 ألف">' + IC.sw + (G.i >= 5 ? 'بدّل' : '🔒 بدّل') + '</button></div>'
      + '<div class="qc"><span class="qn">' + fmt(LAD[G.i]) + ' دينار</span>' + esc(x.q) + '<div class="tmr" id="mTm"><svg viewBox="0 0 42 42"><circle class="bg" cx="21" cy="21" r="18"/><circle class="fg" cx="21" cy="21" r="18" stroke-dasharray="113.1" stroke-dashoffset="0"/></svg><b></b></div></div>'
      + '<div class="ans">' + x.o.map(function(o, k){ return '<button class="an" data-k="' + k + '"><i>' + L[k] + '</i><span>' + esc(o) + '</span></button>'; }).join("") + '</div>'
      + '<div class="ft"><button class="btn gh" id="mQuit">' + (G.i ? "انسحب بـ " + fmt(won()) + " دينار" : "انسحب") + '</button></div>');
    SFX.play("reveal"); bedLevel(G.i);
    var T = G.i < 5 ? 30 : G.i < 10 ? 45 : 60; setTm(T, T);
    say(ql.text, ql.voice, function(){ if (G && !G.over && G.busy && !G.locked) { G.busy = false; timer(T); } });
    setTimeout(function(){ if (G && G.busy && !G.locked && !G.over && !G.tmOn) { G.busy = false; timer(T); } }, 15000);   // احتياط إذا الصوت تأخر
    if (G.i < 14) vGet(qLine(G.i + 1, G.set[G.i + 1]).voice).catch(function(){});
    R.querySelector("[data-l]").onclick = function(){ SFX.play("tap"); ladder(); };
    R.querySelectorAll("[data-k]").forEach(function(b){ b.onclick = function(){ choose(+b.dataset.k); }; });
    R.querySelectorAll("[data-lf]").forEach(function(b){ b.onclick = function(){ life(b.dataset.lf, b); }; });
    $("mQuit").onclick = function(){ if (G.locked) return; SFX.play("tap"); if (!G.i) { close(); return; } confirmQuit(); };
  }
  function setTm(left, T){ var el = $("mTm"); if (!el) return; el.querySelector("b").textContent = left; el.querySelector(".fg").style.strokeDashoffset = (113.1 * (1 - left / T)).toFixed(1); el.classList.toggle("lo", left <= 10); }
  function timer(T){
    clearInterval(TM); G.tmOn = true; var end = Date.now() + T * 1000, last = T;
    TM = setInterval(function(){ if (!R || !G || G.over) { clearInterval(TM); return; } if (G.locked || R.querySelector(".pop")) { end += 250; return; }
      var left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (left !== last) { last = left; setTm(left, T); if (left <= 10 && left > 0) SFX.play("tick"); }
      if (left === 0) { clearInterval(TM); G.locked = true; SFX.play("bad"); vib([80, 60, 120]); rec(G.set[G.i], -1, false); var x = G.set[G.i], right = R.querySelector('[data-k="' + x.a + '"]'); if (right) right.classList.add("ok");
        R.querySelectorAll(".an").forEach(function(e){ if (e !== right) e.classList.add("dim"); });
        say("خلص الوقت! الجواب الصحيح جان " + L[x.a] + ".", "خلص الوقت! الجواب الصحيح جان: " + x.o[x.a], function(){ setTimeout(function(){ finish(false); }, 600); }); } }, 250);
  }

  function choose(k){
    if (!G || G.over || G.locked) return; var b = R.querySelector('[data-k="' + k + '"]'); if (!b || b.classList.contains("gone")) return;
    R.querySelectorAll(".an").forEach(function(x){ x.classList.remove("sel"); }); b.classList.add("sel"); SFX.play("tap");
    var q = pickOne(SAY.sure); say(q);
    pop('<h3>' + esc(q) + '</h3><p><b style="color:#ffd970">' + L[k] + '</b> · ' + esc(G.set[G.i].o[k]) + '</p><div class="ft"><button class="btn" id="mYes">نعم، جواب نهائي</button><button class="btn gh" id="mNo">لا</button></div>', function(p){
      p.querySelector("#mNo").onclick = function(){ p.remove(); b.classList.remove("sel"); SFX.play("tap"); say(pickOne(SAY.think)); };
      p.querySelector("#mYes").onclick = function(){ p.remove(); lock(k, b); };
    });
  }
  function lock(k, b){
    G.locked = true; clearInterval(TM); SFX.play("lock"); var x = G.set[G.i], ok = k === x.a;
    R.querySelectorAll(".an").forEach(function(e){ if (e !== b) e.classList.add("dim"); });
    say(pickOne(SAY.wait));
    setTimeout(function(){
      var right = R.querySelector('[data-k="' + x.a + '"]'); b.classList.remove("sel");
      rec(x, k, ok);
      if (ok) { b.classList.add("ok"); SFX.play("ok"); flash("rgba(60,230,130,.35)"); vib(30); G.i++;
        var safe = SAFE[G.i - 1], last = G.i >= 15;
        if (last) { lsSet("wins", lsGet("wins", 0) + 1); return setTimeout(function(){ finish(true); }, 1200); }
        if (safe) { SFX.play("win"); confetti(40); }
        say(safe ? pickOne(SAY.ok) + " " + SAY.safe : pickOne(SAY.ok), null, function(){ setTimeout(function(){ G.locked = false; qScreen(); }, 500); });
      } else { vib([80, 60, 120]); b.classList.add("bad"); if (right) { right.classList.remove("dim"); right.classList.add("ok"); } SFX.play("bad"); flash("rgba(255,60,80,.3)");
        say(pickOne(SAY.bad) + " الجواب الصحيح " + L[x.a] + ".", pickOne(SAY.bad) + " الجواب الصحيح: " + x.o[x.a], function(){ setTimeout(function(){ finish(false); }, 700); }); }
    }, 3300);
  }

  function vib(p){ try { if (!muted() && navigator.vibrate) navigator.vibrate(p); } catch(e){} }
  /* كل جواب ينحفظ للمراجعة، والغلط يروح لدفتر الأخطاء */
  function rec(x, k, ok){
    try { G.log.push({ q: x.q, o: x.o, a: x.a, e: x.e, s: x.s, my: k, ok: ok, lv: G.i });
      if (window.elAns) window.elAns({ q: x.q, o: x.o, a: x.a, e: x.e }, ok, { sub: x.s, src: "من سيربح المليون", my: k >= 0 ? x.o[k] : "خلص الوقت" });
      lsSet("right", lsGet("right", 0) + (ok ? 1 : 0)); } catch(e){}
  }
  function life(t, btn){
    if (!G || G.locked || G.over || !G.life[t]) return;
    if (t === "s") { if (G.i < 5) { say("تبديل السؤال ينفتح بعد ما توصل خمسين ألف."); return; } var nx = swapQ(G.set, G.i); if (!nx) return; G.life.s = 0; SFX.play("life"); G.set[G.i] = nx; clearInterval(TM); G.locked = false; G.tmOn = false; say("تمام، بدّلنا السؤال إلك."); setTimeout(qScreen, 900); return; }
    G.life[t] = 0; btn.disabled = true; SFX.play("life"); var x = G.set[G.i];
    var live = [0, 1, 2, 3].filter(function(k){ var e = R.querySelector('[data-k="' + k + '"]'); return e && !e.classList.contains("gone"); });
    if (t === "h") { shuffle(live.filter(function(k){ return k !== x.a; })).slice(0, 2).forEach(function(k){ R.querySelector('[data-k="' + k + '"]').classList.add("gone"); }); say("شلنا جوابين غلط. بقى جوابين، واحد منهم صح."); return; }
    var hard = G.i / 14, sure = Math.random() < (0.92 - hard * 0.4), guess = sure ? x.a : pickOne(live.filter(function(k){ return k !== x.a; }).concat([x.a]));
    if (t === "t") { var s1 = sure ? pickOne(["أنا متأكد تقريباً إن الجواب " + L[guess] + ". هاي من المادة اللي أكدنا عليها.", "حسب ما أتذكر، الجواب " + L[guess] + ". بس القرار قرارك."]) : "صراحة محتار… أميل للجواب " + L[guess] + "، بس مو متأكد مية بالمية.";
      say(s1, s1.replace(" " + L[guess], ": " + x.o[guess])); return; }
    var pct = {}, w = live.map(function(k){ return k === x.a ? (sure ? 3 + Math.random() * 3 : 1 + Math.random()) : Math.random() * 1.4; }), sum = w.reduce(function(a, b){ return a + b; }, 0);
    live.forEach(function(k, i){ pct[k] = Math.round(w[i] / sum * 100); }); var tot = live.reduce(function(a, k){ return a + pct[k]; }, 0); pct[live[0]] += 100 - tot;
    say("خلينا نشوف رأي طلاب بصمة…");
    pop('<h3>رأي طلاب بصمة</h3><p>صوّتوا على الجواب الصحيح بنظرهم</p><div class="bars">' + [0, 1, 2, 3].map(function(k){ return '<div><span>' + (pct[k] != null ? pct[k] + "٪" : "—") + '</span><i data-h="' + (pct[k] || 0) + '"></i><b>' + L[k] + '</b></div>'; }).join("") + '</div><div class="ft"><button class="btn" id="mOkA">تمام</button></div>', function(p){
      setTimeout(function(){ p.querySelectorAll("[data-h]").forEach(function(i){ i.style.height = Math.max(4, +i.dataset.h * 1.15) + "px"; }); }, 80);
      p.querySelector("#mOkA").onclick = function(){ p.remove(); };
    });
  }

  function pop(html, bind){ var p = document.createElement("div"); p.className = "pop"; p.innerHTML = '<div>' + html + '</div>'; R.appendChild(p); if (bind) bind(p); return p; }
  function ladder(){
    var d = document.createElement("div"); d.className = "lad";
    d.innerHTML = LAD.map(function(v, i){ return '<div class="' + (G && i === G.i ? "cur " : "") + (G && i < G.i ? "dn " : "") + (SAFE[i] ? "sf" : "") + '"><span>' + (i + 1) + '</span><span>' + fmt(v) + '</span></div>'; }).join("") + '<h3>سلّم الجوائز</h3><button class="ib" aria-label="سد">' + IC.x + '</button>';
    R.appendChild(d); d.querySelector(".ib").onclick = function(){ d.remove(); };
  }
  function confirmQuit(){
    pop('<h3>تنسحب؟</h3><p>إذا انسحبت تطلع بـ <b style="color:#ffd970">' + fmt(won()) + ' دينار</b>.<br>وإذا جاوبت غلط تنزل لـ ' + fmt(safeWon()) + ' دينار.</p><div class="ft"><button class="btn" id="mQy">انسحب</button><button class="btn gh" id="mQn">أكمل</button></div>', function(p){
      p.querySelector("#mQn").onclick = function(){ p.remove(); };
      p.querySelector("#mQy").onclick = function(){ p.remove(); finish(true, true); };
    });
  }
  function finish(good, quit){
    G.over = true; clearInterval(TM); bedStop(); var all = G.i >= 15, amt = all ? LAD[14] : good ? won() : safeWon(), x = G.set[Math.min(G.i, 14)];
    if (amt > lsGet("best", 0)) lsSet("best", amt);
    var day = new Date().toDateString(), bonus = amt > 0 && lsGet("bday", "") !== day; if (amt > 0) lsSet("bday", day);
    var gain = bonus ? amt * 2 : amt, wal = window.BT ? BT.add(gain) : 0;
    var nq = function(n){ return n === 0 ? "ما جاوبت ولا سؤال صح" : n === 1 ? "جاوبت سؤال واحد صح" : n === 2 ? "جاوبت سؤالين صح" : "جاوبت " + n + (n <= 10 ? " أسئلة" : " سؤال") + " صح"; };
    var line = all ? "مبروك! ربحت المليون! إنت بطل السادس." : quit ? "قرار حكيم. طلعت بـ " + fmt(amt) + " دينار." : amt ? "طلعت بالمبلغ المضمون، " + fmt(amt) + " دينار. حظ أوفر المرة الجاية." : "ما ربحت هالمرة، بس كل غلطة تعلّمك معلومة. جرّب مرة ثانية.";
    var voice = all ? "مبروك! ربحت المليون! إنت بطل السادس." : quit ? "قرار حكيم. طلعت بـ " + (G.i ? LADW[G.i - 1] : "صفر") + " دينار." : amt ? "طلعت بالمبلغ المضمون. حظ أوفر المرة الجاية." : line;
    frame(hd('<div class="mBrand">من سيربح المليون<b>' + (all ? "بطل السادس 🏆" : "انتهت اللعبة") + '</b></div>')
      + '<div class="st">' + host(line) + '<div style="font-size:13px;color:#b9b2e8;font-weight:800">ربحت</div><div class="big" id="mBig">0<small> دينار</small></div>'
      + '<div style="font-size:14px;color:#d9d3ff;font-weight:700">' + nq(G.i) + '</div>'
      + (!good && !all ? '<div class="note">الجواب الصحيح: <b>' + L[x.a] + ' · ' + esc(x.o[x.a]) + '</b>' + (x.e ? '<br>💡 ' + esc(x.e) : '') + '</div>' : '')
      + (window.BT ? '<div class="wal" style="width:100%"><span>' + (amt ? "+" + fmt(gain) + " لرصيد الأزياء 👔" + (bonus ? "<br><b style=\"font-size:11px;color:#7dffb0\">🎁 مكافأة أول لعبة اليوم ×2</b>" : "") : "رصيد أزياء الأستاذ") + '</span><b>' + fmt(wal) + '</b></div>' : '')
      + (G.log.length ? '<button class="btn gh" id="mRev" style="width:100%;flex:none;min-height:44px;font-size:14px">📋 راجع أسئلة اللعبة (' + G.log.length + ')</button>' : '')
      + '<div class="rec"><div><b>' + fmt(lsGet("best", 0)) + '</b><span>أعلى ربح</span></div><div><b>' + lsGet("plays", 0) + '</b><span>مرات اللعب</span></div><div><b>' + lsGet("right", 0) + '</b><span>جواب صح</span></div></div></div>'
      + '<div class="ft"><button class="btn" id="mAgain">العب ثانية</button>' + (window.BT ? '<button class="btn gh" id="mWd2">👔 الأزياء</button>' : '') + '<button class="btn gh" id="mEnd" style="flex:.6">خروج</button></div>');
    if ($("mRev")) $("mRev").onclick = function(){ SFX.play("tap"); review(); };
    if ($("mWd2")) $("mWd2").onclick = function(){ SFX.play("tap"); vStop(); G = null; wardrobe(); };
    if (all) { SFX.play("win"); confetti(90); } else if (amt) SFX.play("ok");
    countUp($("mBig"), amt); say(line, voice);
    $("mAgain").onclick = function(){ SFX.play("tap"); vStop(); G = null; startScreen(); };
    $("mEnd").onclick = close;
  }
  function wardrobe(){ if (!window.btShop) return; vStop(); window.btShop(function(){ if (R) startScreen(); }); }
  function review(){
    var L2 = G.log;
    pop('<h3>مراجعة الأسئلة</h3><div style="max-height:60vh;overflow:auto;text-align:right;display:grid;gap:8px;margin-bottom:14px">' + L2.map(function(r, i){
      return '<div style="padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px ' + (r.ok ? "rgba(60,230,130,.35)" : "rgba(255,90,106,.4)") + '"><div style="font-size:11px;color:#a79fe0;font-weight:800">' + (r.ok ? "✅" : "❌") + ' السؤال ' + (i + 1) + ' · ' + fmt(LAD[r.lv]) + ' دينار · ' + esc(r.s) + '</div>'
        + '<div style="font-size:14px;font-weight:800;line-height:1.7;margin:4px 0">' + esc(r.q) + '</div>'
        + '<div style="font-size:13px;color:#7dffb0;font-weight:700">الصحيح: ' + esc(r.o[r.a]) + '</div>'
        + (!r.ok ? '<div style="font-size:13px;color:#ff8a95;font-weight:700">جوابك: ' + (r.my >= 0 ? esc(r.o[r.my]) : "خلص الوقت") + '</div>' : '')
        + (r.e ? '<div style="font-size:12.5px;color:#cfc9f5;margin-top:4px;line-height:1.7">💡 ' + esc(r.e) + '</div>' : '') + '</div>'; }).join("") + '</div>'
      + (L2.some(function(r){ return !r.ok; }) ? '<p style="font-size:12.5px;margin:-4px 0 12px">الأسئلة اللي غلطت بيها انحفظت بـ «دفتر الأخطاء» حتى تراجعها.</p>' : '')
      + '<div class="ft"><button class="btn" id="mRvOk">تمام</button></div>', function(p){ p.querySelector("#mRvOk").onclick = function(){ p.remove(); }; });
  }
  function countUp(el, n){ if (!el) return; var t0 = performance.now(), d = 1400; (function st(t){ var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.firstChild.nodeValue = fmt(Math.round(n * e)); if (p < 1 && R) requestAnimationFrame(st); })(t0); }
  function flash(c){ if (!R) return; var f = document.createElement("div"); f.className = "flash"; f.style.background = "radial-gradient(circle at 50% 60%," + c + ",transparent 70%)"; R.appendChild(f); setTimeout(function(){ f.remove(); }, 800); }
  function confetti(n){ if (!R) return; var box = document.createElement("div"), C = ["#f5c542", "#ffe48a", "#9b87ff", "#7fe0ff", "#ff7ab6", "#7dffb0"]; box.className = "fx";
    for (var i = 0; i < n; i++) { var s = document.createElement("i"); s.style.cssText = "left:" + (Math.random() * 100) + "%;background:" + pickOne(C) + ";animation-duration:" + (2.2 + Math.random() * 2.4) + "s;animation-delay:" + (Math.random() * .9) + "s;transform:rotate(" + (Math.random() * 360) + "deg);width:" + (5 + Math.random() * 6) + "px;height:" + (9 + Math.random() * 8) + "px"; box.appendChild(s); }
    R.appendChild(box); setTimeout(function(){ box.remove(); }, 6000); }

  window.milOpen = function(){ var go = function(){ open(); }; if (window.QREADY || !window.QLOAD) go(); else { try { window.toast && window.toast("جارٍ تجهيز الأسئلة…"); } catch(e){} window.QLOAD.then(go); } };
  var prevBack = window.bsmBack;
  Object.defineProperty(window, "bsmBack", { configurable: true, get: function(){ return function(){ if (document.getElementById("btShop") && window.BT && BT.close) { BT.close(); return 1; } if (R) { var p = R.querySelector(".pop,.lad"); if (p) { p.remove(); return 1; } if (G && G.i > 0 && !G.over) { confirmQuit(); return 1; } close(); return 1; } return prevBack ? prevBack() : 0; }; }, set: function(v){ prevBack = v; } });
  document.addEventListener("visibilitychange", function(){ if (document.hidden && R) { vStop(); bedStop(); } else if (!document.hidden && R && G && !G.over) { bedStart(); bedLevel(G.i); } });
})();
