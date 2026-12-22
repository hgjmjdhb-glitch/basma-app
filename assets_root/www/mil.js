/* من سيربح السادس — لعبة أسئلة بأسلوب برامج المسابقات، يقدّمها أستاذ بصمة
   الأسئلة من بنك أسئلة التطبيق (window.QBANK)، 15 سؤال، جوائز وهمية بالدينار، 3 وسائل مساعدة */
(function(){
  var LAD = [5000, 10000, 20000, 30000, 50000, 75000, 100000, 150000, 250000, 350000, 500000, 650000, 800000, 900000, 1000000];
  var SAFE = { 4: 1, 9: 1 };                 // المستوى 5 (50 ألف) و10 (350 ألف) مضمونة
  var L = ["أ", "ب", "ج", "د"];
  var G = null, R = null, snd = null;
  function $(id){ return document.getElementById(id); }
  function fmt(n){ return Number(n).toLocaleString("en-US"); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pickOne(a){ return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lsGet(k, d){ try { var v = localStorage.getItem("basma_mil_" + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }
  function lsSet(k, v){ try { localStorage.setItem("basma_mil_" + k, JSON.stringify(v)); } catch(e){} }

  /* ---------- الأصوات (مولّدة، بدون ملفات) ---------- */
  function ac(){ try { if (!snd) snd = new (window.AudioContext || window.webkitAudioContext)(); if (snd.state === "suspended") snd.resume(); return snd; } catch(e){ return null; } }
  function tone(f, d, type, vol, at){ var a = ac(); if (!a || lsGet("mute", false)) return; var t = a.currentTime + (at || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05); }
  var SFX = {
    pick: function(){ tone(440, .18, "triangle", .1); },
    lock: function(){ for (var i = 0; i < 6; i++) tone(i % 2 ? 196 : 185, .32, "sawtooth", .035, i * .3); },
    ok: function(){ [523, 659, 784, 1047].forEach(function(f, i){ tone(f, .35, "triangle", .12, i * .11); }); },
    bad: function(){ tone(160, .7, "sawtooth", .09); tone(120, .9, "sawtooth", .07, .15); },
    life: function(){ tone(880, .12, "sine", .08); tone(1175, .2, "sine", .08, .1); },
    win: function(){ [523, 659, 784, 1047, 784, 1047, 1319].forEach(function(f, i){ tone(f, .4, "triangle", .12, i * .14); }); }
  };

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
    return S.map(function(x){ var idx = shuffle([0, 1, 2, 3]); return { s: x.s, q: x.q, e: x.e, o: idx.map(function(i){ return x.o[i]; }), a: idx.indexOf(x.a) }; });
  }

  /* ---------- كلام الأستاذ ---------- */
  var SAY = {
    hi: ["هلا بيك ببرنامج «من سيربح السادس»! جاوب صح واصعد درجة درجة لحد المليون.", "يا هلا! خمسطعش سؤال يفصلك عن المليون، والمعلومة هي سلاحك."],
    q: function(i){ return i === 0 ? "السؤال الأول على " + fmt(LAD[0]) + " دينار. ركّز زين." : i === 14 ? "وهسه… سؤال المليون! خذ نفس عميق." : SAFE[i - 1] ? "وصلت لمبلغ مضمون! هسه السؤال على " + fmt(LAD[i]) + " دينار." : pickOne(["السؤال على " + fmt(LAD[i]) + " دينار.", "خلينا نشوف، السؤال الجاي على " + fmt(LAD[i]) + " دينار.", "ممتاز لحد هسه. السؤال على " + fmt(LAD[i]) + "."]); },
    sure: ["متأكد؟ جواب نهائي؟", "هذا جوابك الأخير؟", "تثبّت عليه؟ جواب نهائي؟"],
    ok: ["جواب صحيح! 👏", "صح! كمّل هيج.", "أحسنت، جواب صحيح!"],
    bad: ["للأسف، الجواب غلط.", "مع الأسف، مو هذا الجواب."]
  };
  function say(t){ var b = $("milSay"); if (!b) return; b.classList.remove("in"); void b.offsetWidth; b.textContent = t; b.classList.add("in"); }

  /* ---------- الواجهة ---------- */
  var CSS = '#milRoot{position:fixed;inset:0;z-index:9990;overflow:hidden;color:#eef2ff;font-family:inherit;direction:rtl;background:radial-gradient(120% 70% at 50% 0%,#3b1b78 0%,#1a0f45 40%,#070a24 75%,#03040f 100%)}'
    + '#milRoot *{box-sizing:border-box}#milRoot button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '#milRoot .rays{position:absolute;inset:-30% -50% auto;height:90%;background:repeating-conic-gradient(from 0deg at 50% 0%,rgba(140,120,255,.10) 0 6deg,transparent 6deg 18deg);animation:milRot 40s linear infinite;pointer-events:none;opacity:.7}'
    + '@keyframes milRot{to{transform:rotate(360deg)}}'
    + '#milRoot .wrap{position:relative;height:100%;display:flex;flex-direction:column;max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(12px + env(safe-area-inset-bottom,0px))}'
    + '#milRoot .top{display:flex;align-items:center;gap:8px}#milRoot .ib{width:40px;height:40px;border-radius:50%;border:1px solid rgba(180,170,255,.35);background:rgba(20,16,60,.6);display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}'
    + '#milRoot .prize{flex:1;text-align:center;font-weight:900;font-size:18px;color:#F5C542;text-shadow:0 0 16px rgba(245,197,66,.45)}#milRoot .prize small{display:block;font-size:11px;color:#b9b6e6;font-weight:700;text-shadow:none}'
    + '#milRoot .host{display:flex;align-items:flex-end;gap:10px;margin-top:6px;min-height:120px}#milRoot .host img{width:72px;height:138px;object-fit:contain;object-position:bottom;filter:drop-shadow(0 6px 18px rgba(0,0,0,.5));flex:none}'
    + '#milRoot .bub{position:relative;flex:1;margin-bottom:26px;padding:11px 13px;border-radius:16px 16px 4px 16px;background:linear-gradient(180deg,#fffdf6,#efe8d2);color:#1d1640;font-weight:800;font-size:14.5px;line-height:1.6;box-shadow:0 8px 22px rgba(0,0,0,.35);min-height:48px}'
    + '#milRoot .bub.in{animation:milPop .35s cubic-bezier(.2,.9,.3,1.3)}@keyframes milPop{from{opacity:0;transform:translateY(6px) scale(.96)}}'
    + '#milRoot .lifes{display:flex;justify-content:center;gap:10px;margin:2px 0 10px}#milRoot .lf{width:64px;height:40px;border-radius:50%;border:2px solid #8fa5ff;background:radial-gradient(circle at 50% 35%,#2d3a9a,#0f1550);font-weight:900;font-size:13px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px rgba(120,140,255,.35)}'
    + '#milRoot .lf:disabled{opacity:.28;filter:grayscale(1);box-shadow:none}#milRoot .lf svg{width:20px;height:20px}'
    + '#milRoot .qbox{position:relative;margin:0 0 12px;padding:16px 18px;min-height:86px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:16.5px;line-height:1.7;background:linear-gradient(180deg,#141a5c,#070b33);border:2px solid #aab8ff;border-radius:999px/40px;box-shadow:0 0 0 4px rgba(20,26,92,.6),0 0 24px rgba(120,140,255,.35)}'
    + '#milRoot .qbox small{position:absolute;top:-11px;right:50%;transform:translateX(50%);background:#F5C542;color:#1a1300;font-size:11px;font-weight:900;padding:2px 10px;border-radius:99px;white-space:nowrap}'
    + '#milRoot .tm{position:absolute;bottom:-14px;right:50%;transform:translateX(50%);min-width:34px;height:28px;padding:0 8px;border-radius:99px;background:#0b1050;border:2px solid #aab8ff;font-style:normal;font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center}#milRoot .tm.lo{border-color:#ff6b6b;color:#ff8a8a;animation:milBlink .5s infinite}#milRoot .qbox{margin-bottom:22px!important}'
    + '#milRoot .ans{display:grid;grid-template-columns:1fr;gap:9px}'
    + '#milRoot .an{position:relative;display:flex;align-items:center;gap:8px;min-height:50px;padding:9px 20px;border-radius:999px;border:2px solid #aab8ff;background:linear-gradient(180deg,#141a5c,#070b33);text-align:right;font-weight:700;font-size:15px;line-height:1.45;transition:background .2s,border-color .2s,transform .15s}'
    + '#milRoot .an::before,#milRoot .an::after{content:"";position:absolute;top:50%;width:14px;height:2px;background:#aab8ff}#milRoot .an::before{right:-14px}#milRoot .an::after{left:-14px}'
    + '#milRoot .an b{color:#F5C542;font-weight:900;flex:none;width:18px}#milRoot .an:active{transform:scale(.98)}'
    + '#milRoot .an.sel{background:linear-gradient(180deg,#f7a531,#c46a05);border-color:#ffd27a;color:#1a0d00}#milRoot .an.sel b{color:#1a0d00}'
    + '#milRoot .an.ok{background:linear-gradient(180deg,#2fd36b,#108a3c);border-color:#a7ffc6;color:#00210c;animation:milBlink .35s 3}#milRoot .an.ok b{color:#00210c}'
    + '#milRoot .an.bad{background:linear-gradient(180deg,#f05252,#9b1111);border-color:#ffb3b3;color:#fff}'
    + '#milRoot .an.gone{visibility:hidden}@keyframes milBlink{50%{filter:brightness(1.5)}}'
    + '#milRoot .foot{margin-top:auto;display:flex;gap:8px;padding-top:10px}#milRoot .btn{flex:1;min-height:48px;border-radius:14px;border:0;background:#F5C542;color:#1a1300;font-weight:900;font-size:15.5px}#milRoot .btn.gh{background:rgba(255,255,255,.08);color:#eef2ff;border:1px solid rgba(255,255,255,.18)}'
    + '#milRoot .lad{position:absolute;inset:0;z-index:5;background:rgba(5,6,25,.94);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:calc(56px + env(safe-area-inset-top,0px)) 22px 20px;display:flex;flex-direction:column-reverse;gap:3px;justify-content:flex-end;overflow:auto}'
    + '#milRoot .lad div{display:flex;justify-content:space-between;padding:7px 14px;border-radius:10px;font-weight:800;font-size:15px;color:#b9c4ff}#milRoot .lad div.sf{color:#fff}#milRoot .lad div.dn{color:#5d6596}#milRoot .lad div.cur{background:linear-gradient(90deg,#f7a531,#c46a05);color:#1a0d00}'
    + '#milRoot .lad .x{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:14px}'
    + '#milRoot .pop{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,4,15,.7)}#milRoot .pop>div{width:100%;max-width:400px;border-radius:22px;padding:20px;background:linear-gradient(180deg,#1c1660,#0a0b30);border:1px solid rgba(170,184,255,.4);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:milPop .3s}'
    + '#milRoot .pop h3{margin:0 0 6px;font-size:20px}#milRoot .pop p{margin:0 0 14px;color:#c9c6f0;font-size:14px;line-height:1.7}'
    + '#milRoot .bars{display:flex;justify-content:center;gap:14px;align-items:flex-end;height:150px;margin:12px 0 6px}#milRoot .bars div{width:44px;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end;font-weight:900}'
    + '#milRoot .bars i{display:block;width:100%;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,#8fa5ff,#3949c9);transition:height 1.1s cubic-bezier(.2,.8,.2,1);height:0}#milRoot .bars span{font-size:12px;color:#c9c6f0}'
    + '#milRoot .start{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}#milRoot .logo{width:150px;height:150px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 35%,#3b2a9a,#120c45 70%);border:3px solid #F5C542;box-shadow:0 0 0 6px rgba(245,197,66,.15),0 0 40px rgba(245,197,66,.35);animation:milGlow 3s ease-in-out infinite}'
    + '@keyframes milGlow{50%{box-shadow:0 0 0 10px rgba(245,197,66,.08),0 0 60px rgba(245,197,66,.5)}}#milRoot .logo b{font-size:14px;color:#c9c6f0}#milRoot .logo strong{font-size:27px;color:#F5C542;line-height:1.2}'
    + '#milRoot .subs{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin:6px 0}#milRoot .subs button{padding:9px 13px;border-radius:99px;border:1px solid rgba(170,184,255,.4);background:rgba(20,26,92,.6);font-weight:800;font-size:13.5px}#milRoot .subs button.on{background:#F5C542;color:#1a1300;border-color:#F5C542}'
    + '#milRoot .best{font-size:13px;color:#b9b6e6}#milRoot .fall{position:absolute;top:-20px;font-size:22px;animation:milFall linear forwards;pointer-events:none}@keyframes milFall{to{transform:translateY(110vh) rotate(540deg)}}'
    + '@media (max-height:700px){#milRoot .host{min-height:96px}#milRoot .host img{width:56px;height:108px}#milRoot .qbox{min-height:70px;font-size:15.5px;padding:12px 16px}#milRoot .an{min-height:44px;font-size:14px}#milRoot .lf{height:34px}}';

  var IC = {
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lad: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/></svg>',
    snd: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6"/></svg>',
    mute: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/></svg>',
    t: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    a: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V12M10 20V6M16 20v-9M22 20H2"/></svg>'
  };

  function open(){
    if ($("milRoot")) return;
    if (!$("milCss")) { var st = document.createElement("style"); st.id = "milCss"; st.textContent = CSS; document.head.appendChild(st); }
    R = document.createElement("div"); R.id = "milRoot"; document.body.appendChild(R); document.body.style.overflow = "hidden";
    startScreen();
  }
  function close(){ clearInterval(TM); if (R) { R.remove(); R = null; } G = null; document.body.style.overflow = ""; }
  function frame(inner){
    R.innerHTML = '<div class="rays"></div><div class="wrap">' + inner + '</div>';
    var x = R.querySelector("[data-x]"); if (x) x.onclick = function(){ if (G && G.i > 0 && !G.over) confirmQuit(); else close(); };
    var m = R.querySelector("[data-m]"); if (m) m.onclick = function(){ lsSet("mute", !lsGet("mute", false)); m.innerHTML = lsGet("mute", false) ? IC.mute : IC.snd; };
  }
  function topBar(mid){ return '<div class="top"><button class="ib" data-x aria-label="سد">' + IC.x + '</button>' + mid + '<button class="ib" data-m aria-label="الصوت">' + (lsGet("mute", false) ? IC.mute : IC.snd) + '</button></div>'; }

  var SUB = "";
  function startScreen(){
    var subs = [["", "كل المواد"]].concat((window.QBANK || []).filter(function(b){ return pool(b.subject).length >= 15; }).map(function(b){ return [b.subject, b.subject]; }));
    var best = lsGet("best", 0), plays = lsGet("plays", 0);
    frame(topBar('<div class="prize" style="font-size:15px;color:#c9c6f0">مسابقة بصمة</div>')
      + '<div class="start"><div class="logo"><b>من سيربح</b><strong>السادس</strong></div>'
      + '<div class="host" style="min-height:0;margin:4px 0"><img src="hm_teacher.webp" alt="أستاذ بصمة"><div class="bub in" id="milSay" style="margin-bottom:30px">' + esc(pickOne(SAY.hi)) + '</div></div>'
      + '<div style="font-weight:800;font-size:14px;color:#c9c6f0">اختار المادة</div><div class="subs">' + subs.map(function(s){ return '<button data-s="' + esc(s[0]) + '" class="' + (SUB === s[0] ? "on" : "") + '">' + esc(s[1]) + '</button>'; }).join("") + '</div>'
      + '<div class="best">' + (best ? "أعلى ربح إلك: <b style=\"color:#F5C542\">" + fmt(best) + " دينار</b> · لعبت " + plays + " مرة" : "15 سؤال، كل سؤال أصعب من اللي قبله · وقت محدد · 3 وسائل مساعدة") + '</div></div>'
      + '<div class="foot"><button class="btn" id="milGo">ابدأ اللعبة</button></div>');
    R.querySelectorAll("[data-s]").forEach(function(b){ b.onclick = function(){ SUB = b.dataset.s; R.querySelectorAll("[data-s]").forEach(function(x){ x.classList.toggle("on", x === b); }); SFX.pick(); }; });
    $("milGo").onclick = function(){ ac(); var set = buildSet(SUB); if (!set) { say("الأسئلة بعدها تتحمل، جرّب بعد ثواني."); return; } G = { set: set, i: 0, life: { h: 1, t: 1, a: 1 }, over: false, busy: false }; lsSet("plays", lsGet("plays", 0) + 1); qScreen(); };
  }

  function won(){ return G.i > 0 ? LAD[G.i - 1] : 0; }
  function safeWon(){ var s = 0; for (var k = 0; k < G.i; k++) if (SAFE[k]) s = LAD[k]; return s; }

  function qScreen(){
    var x = G.set[G.i];
    frame(topBar('<div class="prize">' + fmt(LAD[G.i]) + ' دينار<small>السؤال ' + (G.i + 1) + ' من 15 · ' + esc(x.s) + '</small></div><button class="ib" data-l aria-label="سلم الجوائز">' + IC.lad + '</button>')
      + '<div class="host"><img src="hm_teacher.webp" alt="أستاذ بصمة"><div class="bub" id="milSay"></div></div>'
      + '<div class="lifes"><button class="lf" data-lf="h"' + (G.life.h ? "" : " disabled") + ' aria-label="حذف إجابتين">50:50</button><button class="lf" data-lf="t"' + (G.life.t ? "" : " disabled") + ' aria-label="اسأل الأستاذ">' + IC.t + '</button><button class="lf" data-lf="a"' + (G.life.a ? "" : " disabled") + ' aria-label="رأي الطلاب">' + IC.a + '</button></div>'
      + '<div class="qbox"><small>' + fmt(LAD[G.i]) + ' دينار</small><em id="milTm" class="tm"></em>' + esc(x.q) + '</div>'
      + '<div class="ans">' + x.o.map(function(o, k){ return '<button class="an" data-k="' + k + '"><b>' + L[k] + ':</b><span>' + esc(o) + '</span></button>'; }).join("") + '</div>'
      + '<div class="foot"><button class="btn gh" id="milQuit">' + (G.i ? "انسحب بـ " + fmt(won()) + " دينار" : "انسحب") + '</button></div>');
    say(SAY.q(G.i)); timer();
    R.querySelector("[data-l]").onclick = ladder;
    R.querySelectorAll("[data-k]").forEach(function(b){ b.onclick = function(){ choose(+b.dataset.k); }; });
    R.querySelectorAll("[data-lf]").forEach(function(b){ b.onclick = function(){ life(b.dataset.lf, b); }; });
    $("milQuit").onclick = function(){ if (G.busy) return; if (!G.i) { close(); return; } confirmQuit(); };
  }

  var TM = null;
  function timer(){
    clearInterval(TM); var T = G.i < 5 ? 30 : G.i < 10 ? 45 : 60, end = Date.now() + T * 1000, el = $("milTm");
    if (!el) return; TM = setInterval(function(){ if (!R || !G || G.over) { clearInterval(TM); return; } if (G.busy || R.querySelector(".pop")) { end += 250; }
      var left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.textContent = left; el.classList.toggle("lo", left <= 10);
      if (left <= 5 && left > 0 && !G.busy && !R.querySelector(".pop")) tone(900, .06, "square", .05);
      if (left === 0) { clearInterval(TM); G.busy = true; SFX.bad(); var x = G.set[G.i], right = R.querySelector('[data-k="' + x.a + '"]'); if (right) right.classList.add("ok"); say("خلص الوقت! ⏰ الجواب الصحيح جان (" + L[x.a] + ")."); setTimeout(function(){ G.busy = false; finish(false); }, 2600); } }, 250);
  }
  function choose(k){
    if (G.busy || G.over) return; var b = R.querySelector('[data-k="' + k + '"]'); if (!b || b.classList.contains("gone")) return;
    R.querySelectorAll(".an").forEach(function(x){ x.classList.remove("sel"); }); b.classList.add("sel"); SFX.pick(); say(pickOne(SAY.sure));
    pop('<h3>جواب نهائي؟</h3><p>' + L[k] + ': ' + esc(G.set[G.i].o[k]) + '</p><div class="foot" style="padding:0"><button class="btn" id="milYes">نعم، نهائي</button><button class="btn gh" id="milNo">لا، خلّيني أفكر</button></div>', function(p){
      p.querySelector("#milNo").onclick = function(){ p.remove(); b.classList.remove("sel"); say("خذ وقتك…"); };
      p.querySelector("#milYes").onclick = function(){ p.remove(); lock(k, b); };
    });
  }
  function lock(k, b){
    G.busy = true; clearInterval(TM); SFX.lock(); say("خلينا نشوف…"); var x = G.set[G.i], ok = k === x.a;
    setTimeout(function(){
      var right = R.querySelector('[data-k="' + x.a + '"]');
      if (ok) { b.classList.remove("sel"); b.classList.add("ok"); SFX.ok(); say(pickOne(SAY.ok));
        setTimeout(function(){ G.i++; G.busy = false; if (G.i >= 15) return finish(true); if (SAFE[G.i - 1]) { SFX.win(); confetti(18); } qScreen(); }, 1700); }
      else { b.classList.remove("sel"); b.classList.add("bad"); if (right) right.classList.add("ok"); SFX.bad(); say(pickOne(SAY.bad) + (x.e ? " " + x.e : ""));
        setTimeout(function(){ G.busy = false; finish(false); }, 2600); }
    }, 2300);
  }

  function life(t, btn){
    if (G.busy || !G.life[t]) return; G.life[t] = 0; btn.disabled = true; SFX.life(); var x = G.set[G.i];
    var live = [0, 1, 2, 3].filter(function(k){ var e = R.querySelector('[data-k="' + k + '"]'); return e && !e.classList.contains("gone"); });
    if (t === "h") { var wrong = shuffle(live.filter(function(k){ return k !== x.a; })).slice(0, 2); wrong.forEach(function(k){ R.querySelector('[data-k="' + k + '"]').classList.add("gone"); }); say("شلنا جوابين غلط. بقى جوابين، واحد منهم صح."); return; }
    var hard = G.i / 14, sure = Math.random() < (0.92 - hard * 0.4);
    var guess = sure ? x.a : pickOne(live.filter(function(k){ return k !== x.a; }).concat([x.a]));
    if (t === "t") { say(sure ? pickOne(["أنا متأكد تقريباً إنه (" + L[guess] + ")، هاي من المادة اللي أكدنا عليها.", "حسب ما أتذكر الجواب (" + L[guess] + ")، بس القرار قرارك."]) : "صراحة محتار… أميل لـ (" + L[guess] + ") بس مو متأكد ١٠٠٪."); return; }
    // رأي الطلاب
    var pct = {}, left = 100, w = live.map(function(k){ return k === x.a ? (sure ? 3 + Math.random() * 3 : 1 + Math.random()) : Math.random() * 1.4; }), sum = w.reduce(function(a, b){ return a + b; }, 0);
    live.forEach(function(k, i){ pct[k] = Math.round(w[i] / sum * 100); }); var tot = live.reduce(function(a, k){ return a + pct[k]; }, 0); pct[live[0]] += 100 - tot;
    pop('<h3>رأي طلاب بصمة</h3><p>صوّتوا على الجواب الصح بنظرهم</p><div class="bars">' + [0, 1, 2, 3].map(function(k){ return '<div><span>' + (pct[k] != null ? pct[k] + "%" : "—") + '</span><i data-h="' + (pct[k] || 0) + '"></i><b>' + L[k] + '</b></div>'; }).join("") + '</div><div class="foot" style="padding:0"><button class="btn" id="milOkA">تمام</button></div>', function(p){
      setTimeout(function(){ p.querySelectorAll("[data-h]").forEach(function(i){ i.style.height = Math.max(3, +i.dataset.h * 1.1) + "px"; }); }, 60);
      p.querySelector("#milOkA").onclick = function(){ p.remove(); };
    });
    say("خلينا نشوف رأي الطلاب…");
  }

  function pop(html, bind){ var p = document.createElement("div"); p.className = "pop"; p.innerHTML = '<div>' + html + '</div>'; R.appendChild(p); bind && bind(p); return p; }
  function ladder(){
    var d = document.createElement("div"); d.className = "lad";
    d.innerHTML = LAD.map(function(v, i){ return '<div class="' + (i === G.i ? "cur " : "") + (i < G.i ? "dn " : "") + (SAFE[i] ? "sf" : "") + '"><span>' + (i + 1) + '</span><span>' + (SAFE[i] ? "★ " : "") + fmt(v) + '</span></div>'; }).join("") + '<button class="ib x" aria-label="سد">' + IC.x + '</button>';
    R.appendChild(d); d.querySelector(".x").onclick = function(){ d.remove(); };
  }
  function confirmQuit(){
    pop('<h3>تنسحب؟</h3><p>إذا انسحبت تطلع بـ <b style="color:#F5C542">' + fmt(won()) + ' دينار</b>. وإذا جاوبت غلط تنزل لـ ' + fmt(safeWon()) + '.</p><div class="foot" style="padding:0"><button class="btn" id="milQy">انسحب</button><button class="btn gh" id="milQn">لا، أكمل</button></div>', function(p){
      p.querySelector("#milQn").onclick = function(){ p.remove(); };
      p.querySelector("#milQy").onclick = function(){ p.remove(); G.quit = true; finish(true); };
    });
  }
  function finish(good){
    G.over = true; clearInterval(TM); var amt = G.i >= 15 ? LAD[14] : good ? won() : safeWon(); var x = G.set[Math.min(G.i, 14)];
    if (amt > lsGet("best", 0)) lsSet("best", amt);
    var title = G.i >= 15 ? "🎉 مبروك! ربحت المليون!" : good ? "انسحبت بذكاء 👏" : "انتهت اللعبة";
    var nq = function(n){ return n === 0 ? "ما جاوبت ولا سؤال صح" : n === 1 ? "جاوبت سؤال واحد صح" : n === 2 ? "جاوبت سؤالين صح" : "جاوبت " + n + (n <= 10 ? " أسئلة" : " سؤال") + " صح"; };
    var msg = G.i >= 15 ? "جاوبت 15 سؤال صح. إنت بطل السادس!" : good ? nq(G.i) + "." : nq(G.i) + "، والجواب الصحيح جان: " + L[x.a] + ": " + x.o[x.a];
    if (G.i >= 15) { SFX.win(); confetti(60); }
    frame(topBar('<div class="prize" style="font-size:15px;color:#c9c6f0">من سيربح السادس</div>')
      + '<div class="start"><div class="host" style="min-height:0"><img src="hm_teacher.webp" alt="أستاذ بصمة"><div class="bub in" id="milSay" style="margin-bottom:30px">' + esc(title) + '</div></div>'
      + '<div style="font-size:14px;color:#c9c6f0">ربحت</div><div style="font-size:40px;font-weight:900;color:#F5C542;text-shadow:0 0 24px rgba(245,197,66,.5)">' + fmt(amt) + '<small style="font-size:16px"> دينار</small></div>'
      + '<p style="margin:4px 0 0;color:#dcd9ff;font-size:14.5px;line-height:1.7;max-width:360px">' + esc(msg) + '</p>'
      + (!good && x.e ? '<p style="margin:0;color:#a9a6d6;font-size:13px;line-height:1.7;max-width:360px">💡 ' + esc(x.e) + '</p>' : '')
      + '<div class="best">أعلى ربح إلك: ' + fmt(lsGet("best", 0)) + ' دينار</div></div>'
      + '<div class="foot"><button class="btn" id="milAgain">العب مرة ثانية</button><button class="btn gh" id="milEnd">خروج</button></div>');
    $("milAgain").onclick = function(){ G = null; startScreen(); };
    $("milEnd").onclick = close;
  }
  function confetti(n){ if (!R) return; var C = ["#F5C542", "#8fa5ff", "#ff7ab6", "#5ef0a0", "#fff"]; for (var i = 0; i < n; i++) { var s = document.createElement("i"); s.className = "fall"; s.textContent = pickOne(["✦", "●", "■", "★"]); s.style.cssText = "left:" + Math.random() * 100 + "%;color:" + pickOne(C) + ";animation-duration:" + (2 + Math.random() * 2.5) + "s;animation-delay:" + Math.random() * .8 + "s;font-size:" + (10 + Math.random() * 14) + "px"; R.appendChild(s); setTimeout(function(e){ return function(){ e.remove(); }; }(s), 5500); } }

  window.milOpen = function(){ var go = function(){ open(); }; if (window.QREADY || !window.QLOAD) go(); else { try { window.toast && window.toast("جارٍ تجهيز الأسئلة…"); } catch(e){} window.QLOAD.then(go); } };
  // زر الرجوع بالأندرويد
  var prevBack = window.bsmBack;
  Object.defineProperty(window, "bsmBack", { configurable: true, get: function(){ return function(){ if (R) { var p = R.querySelector(".pop,.lad"); if (p) { p.remove(); return 1; } if (G && G.i > 0 && !G.over) { confirmQuit(); return 1; } close(); return 1; } return prevBack ? prevBack() : 0; }; }, set: function(v){ prevBack = v; } });
})();
