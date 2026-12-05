/* ====== ادرس الإسلامية ويا أستاذ بصمة ======
   نفس محرك الأدب، والآيات القرآنية ما تنقرا بالصوت الآلي أبداً: تنسمع بتلاوة القارئ مشاري العفاسي. */
/* (أصل الملف:) ادرس الأدب ويا الأستاذ ======
   أستاذ كرتون يشرح كل درس بصوته (قراءة آلية من الموبايل)، والسبورة تتغير وياه.
   الخطوات: الشرح ← احفظ ← الوزاري ← اختبار. التقدّم ينحفظ بالجهاز. */
(function(){
"use strict";
if (window.ISL) return;
const $ = id => document.getElementById(id);
const LS = "basma_isl";
const P = (()=>{ try{ return JSON.parse(localStorage.getItem(LS)||"null")||{}; }catch(e){ return {}; } })();
P.L = P.L || {};
const save = () => { try{ localStorage.setItem(LS, JSON.stringify(P)); }catch(e){} };
const esc = s => String(s==null?"":s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LP = n => (P.L[n] = P.L[n] || { s:0, sc:-1, wq:[] });
const vib = ms => { try{ navigator.vibrate && navigator.vibrate(ms); }catch(e){} };

/* ---------------- الشخصيات ---------------- */
const TCH = {
  m: { n:"أستاذ بصمة", hi:"هلا بيك! أني أستاذك بالإسلامية" },
  f: { n:"الست",    hi:"هلا حبيبي! أني ستّك بالإسلامية" }
};
function teacherSVG(){
  const g = "adB", S = ["#E0A97F","#C68A60","#9A6240"];
  let d = '<defs>'
   +'<radialGradient id="'+g+'sk" cx=".46" cy=".4" r=".62"><stop offset="0" stop-color="'+S[0]+'"/><stop offset=".72" stop-color="'+S[1]+'"/><stop offset="1" stop-color="'+S[2]+'"/></radialGradient>'
   +'<linearGradient id="'+g+'nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+S[2]+'"/><stop offset="1" stop-color="'+S[1]+'"/></linearGradient>'
   +'<radialGradient id="'+g+'ir" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#7a4b2a"/><stop offset="1" stop-color="#1a0f08"/></radialGradient>'
   +'<linearGradient id="'+g+'cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A2F45"/><stop offset=".6" stop-color="#151927"/><stop offset="1" stop-color="#0B0D16"/></linearGradient>'
   +'<linearGradient id="'+g+'gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset=".5" stop-color="#F2B43C"/><stop offset="1" stop-color="#B9791A"/></linearGradient>'
   +'<linearGradient id="'+g+'hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e241f"/><stop offset="1" stop-color="#0f0b09"/></linearGradient>'
   +'<radialGradient id="'+g+'sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
   +'<linearGradient id="'+g+'rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6FE7FF" stop-opacity=".55"/><stop offset=".25" stop-color="#6FE7FF" stop-opacity="0"/><stop offset=".75" stop-color="#F6B73C" stop-opacity="0"/><stop offset="1" stop-color="#F6B73C" stop-opacity=".45"/></linearGradient>'
   +'<clipPath id="'+g+'pin"><circle cx="166" cy="246" r="9"/></clipPath>'
   +'</defs>';
  let b = '';
  // الكتوف والبدلة (عريضة)
  b += '<path d="M0 300C4 240 50 214 120 210s116 30 120 90z" fill="url(#'+g+'cl)"/>'
    +  '<path d="M0 300C4 240 50 214 120 210s116 30 120 90" fill="none" stroke="url(#'+g+'rim)" stroke-width="3"/>'
    +  '<path d="M92 212l28 60 28-60c-9-4-19-6-28-6s-19 2-28 6z" fill="#F4F2EE"/>'
    +  '<path d="M92 212l13 32 13-30zM148 212l-13 32-13-30z" fill="#fff" stroke="#d6d3cc" stroke-width=".8"/>'
    +  '<path d="M113 228h14l5 44-12 18-12-18z" fill="url(#'+g+'gd)"/><path d="M113 228h14l-3 9h-8z" fill="#B9791A"/>'
    +  '<path d="M115 246l14 9M113 262l16 10" stroke="#8a5a12" stroke-width="1.6" opacity=".55"/>'
    +  '<path d="M92 212L64 226l30 74 16-40zM148 212l28 14-30 74-16-40z" fill="#1E2336"/>'
    +  '<path d="M64 226l30 74M176 226l-30 74" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>'
    // دبوس بصمة على الجاكيت
    +  '<circle cx="166" cy="246" r="11" fill="url(#'+g+'gd)"/><image href="icon-192.png" x="157" y="237" width="18" height="18" clip-path="url(#'+g+'pin)"/>';
  // الرقبة والإذن
  b += '<path d="M92 164h56v54c-11 9-45 9-56 0z" fill="url(#'+g+'nk)"/><ellipse cx="120" cy="174" rx="32" ry="10" fill="url(#'+g+'sh)"/>'
    +  '<ellipse cx="62" cy="116" rx="9" ry="15" fill="'+S[1]+'"/><path d="M61 108c3 4 3 12 0 16" stroke="'+S[2]+'" stroke-width="2" fill="none"/>'
    +  '<ellipse cx="178" cy="116" rx="9" ry="15" fill="'+S[1]+'"/><path d="M179 108c-3 4-3 12 0 16" stroke="'+S[2]+'" stroke-width="2" fill="none"/>';
  b += '<g class="tHead">';
  // وجه بفك عريض
  b += '<path d="M64 98c0-42 26-64 56-64s56 22 56 64c0 30-6 52-18 66-10 12-24 18-38 18s-28-6-38-18c-12-14-18-36-18-66z" fill="url(#'+g+'sk)"/>';
  // شعر مرتب لفوق
  b += '<path d="M60 100C52 52 84 22 124 22c38 0 64 26 58 78-4-18-10-30-18-38-6-10-30-14-48-12-18-2-36 6-44 16-6 8-10 20-12 34z" fill="url(#'+g+'hr)"/>'
    +  '<path d="M88 34c14-8 40-10 60-2" stroke="#4a3c34" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>'
    +  '<path d="M64 90c2-10 4-16 8-22M176 90c-2-10-4-16-8-22" stroke="#7d7670" stroke-width="2.2" opacity=".55" fill="none"/>';
  // لحية مرتبة
  b += '<path d="M66 112c4 38 24 66 54 68 30-2 50-30 54-68-6 18-14 28-24 32-12 14-48 14-60 0-10-4-18-14-24-32z" fill="#241a15" opacity=".88"/>'
    +  '<path d="M66 112c4 38 24 66 54 68 30-2 50-30 54-68" fill="none" stroke="#120c09" stroke-opacity=".35" stroke-width="3"/>';
  // تظليل
  b += '<ellipse cx="72" cy="116" rx="10" ry="26" fill="'+S[2]+'" opacity=".3"/><ellipse cx="168" cy="116" rx="10" ry="26" fill="'+S[2]+'" opacity=".3"/>'
    +  '<path d="M80 70c10-8 22-10 40-10s30 2 40 10" stroke="#fff" stroke-opacity=".12" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // حواجب قوية
  b += '<path d="M82 90q16-11 33-3l-1 5q-15-5-31 3z" fill="#16100c"/><path d="M158 90q-16-11-33-3l1 5q15-5 31 3z" fill="#16100c"/>';
  // عيون واثقة
  b += '<g class="tEye">';
  [100,140].forEach(x => {
    b += '<ellipse cx="'+x+'" cy="104" rx="8.5" ry="4.8" fill="#F6F1EA"/>'
      +  '<circle cx="'+x+'" cy="104.5" r="4.3" fill="url(#'+g+'ir)"/><circle cx="'+x+'" cy="104.5" r="2" fill="#090604"/><circle cx="'+(x+1.6)+'" cy="103" r="1.3" fill="#fff"/>'
      +  '<path d="M'+(x-9.5)+' 104q9.5-7 19 0" stroke="#22150e" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      +  '<path d="M'+(x-7)+' 109q7 2.5 14 0" stroke="'+S[2]+'" stroke-width="1.2" fill="none" opacity=".7"/>';
  });
  b += '</g>';
  // أنف
  b += '<path d="M118 102c-1 12-6 20-9 24 4 4 18 4 22 0-3-4-8-12-9-24" fill="'+S[1]+'" stroke="'+S[2]+'" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="114" cy="125" rx="2.6" ry="1.5" fill="#6d3f29" opacity=".7"/><ellipse cx="126" cy="125" rx="2.6" ry="1.5" fill="#6d3f29" opacity=".7"/><path d="M119 104v14" stroke="#fff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/>';
  // شارب
  b += '<path d="M101 136c5-5 15-6 19-3 4-3 14-2 19 3-5 2-12 2-19 1-7 1-14 1-19-1z" fill="#2a1e18"/>';
  // شفايف (مسدودة بابتسامة خفيفة / مفتوحة حسب الصوت)
  b += '<g class="mC"><path d="M104 143q8-3 16-1q8-2 16 1q-8 4-16 4t-16-4z" fill="#7a3a2c"/><path d="M106 144q14 8 28 0q-14 4-28 0z" fill="#985140"/><path d="M134 142q3 1 4 3" stroke="#5a2a1f" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>'
    +  '<g class="mO" style="transform-origin:120px 141px"><path d="M104 143q16-6 32 0q-3 15-16 16-13-1-16-16z" fill="#360f0e"/><path d="M107 143.5q13-3 26 0v3h-26z" fill="#F4F1EA"/><ellipse cx="120" cy="153" rx="7.5" ry="3" fill="#C24E55"/>'
    +  '<path d="M104 143q8-3 16-1q8-2 16 1" stroke="#7a3a2c" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  b += '</g>';
  return '<svg class="tchS" viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+d+'<g class="tBody">'+b+'</g></svg>';
}

/* ---------------- الصوت ---------------- */
const TTS_URL = "https://basma-push.hgjmjdhb.workers.dev/tts";
const SILENT = "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//tQxAADB8AhSmxhIIEVCSiJrDCQBTcu3UrAIwUdkRgQbFAZC1CQEwTJ9mjRvBA4UOLD8nKVOWfh+UlK3z/177OXrfOdKl7pyn3Xf//WreyTRUoAWgBgkOAGbZHBgG1OF6zM82DWbZaUmMBptgQhGjsyYqc9ae9XFz280948NMBWInljyzsNRFLPWdnZGWrddDsjK1unuSrVN9jJsK8KuQtQCtMBjCEtImISdNKJOopIpBFpNSMbIHCSRpRR5iakjTiyzLhchUUBwCgyKiweBv/7UsQbg8isVNoMPMjAAAA0gAAABEVFGmgqK////9bP/6XCykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";
const TTS = {
  mode:"", ok:false, voice:null, rate:1, seq:0, timer:null,
  cloud:true, cloudFail:0, au:null, ac:null, an:null, buf:null, face:null, raf:0, blobs:new Map(),
  unlock(){
    try {
      if (!this.au) { this.au = new Audio(); this.au.preload = "auto"; this.au.setAttribute("playsinline",""); }
      if (!this.au.src) { this.au.src = SILENT; const p = this.au.play(); if (p && p.catch) p.catch(()=>{}); }
      if (!this.ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) { this.ac = new AC(); const src = this.ac.createMediaElementSource(this.au); this.an = this.ac.createAnalyser(); this.an.fftSize = 512; src.connect(this.an); this.an.connect(this.ac.destination); this.buf = new Uint8Array(this.an.fftSize); }
      }
      if (this.ac && this.ac.state === "suspended") this.ac.resume();
    } catch(e){}
  },
  iq:false,
  url(t){ return TTS_URL+"?v="+(tk==="f"?"f":"m")+(this.iq?"&d=iq":"")+"&t="+encodeURIComponent(t); },
  info(){ if (this._info) return this._info; this._info = fetch(TTS_URL+"/info").then(r=>r.json()).then(j=>{ this.iq = !!(j && j.iq); }).catch(()=>{}); return this._info; },
  fetchBlob(t){
    const k = (tk==="f"?"f":"m")+(this.iq?"q":"")+"|"+t;
    if (this.blobs.has(k)) return this.blobs.get(k);
    const p = fetch(this.url(t)).then(r => { if (!r.ok || !/audio/.test(r.headers.get("content-type")||"")) throw new Error("tts "+r.status); return r.blob(); })
      .then(b => URL.createObjectURL(b));
    p.catch(()=>this.blobs.delete(k));
    this.blobs.set(k, p); return p;
  },
  prefetch(t){ if (t && t[0] !== "﴿" && this.useCloud()) this.fetchBlob(spk(t)).catch(()=>{}); },
  useCloud(){ return this.cloud && this.cloudFail < 3 && navigator.onLine !== false; },
  lip(on){
    const W = this.face; cancelAnimationFrame(this.raf);
    if (!W) return;
    W.classList.remove("amp");
    if (!on || !this.an) return;
    // إذا المحلل ما يسمع الصوت (يصير ببعض الأجهزة) نخلي حركة الفم العادية بدل ما يبقى مسدود
    let seen = false, n = 0;
    const tick = () => {
      let rms = 0;
      try { this.an.getByteTimeDomainData(this.buf); let s = 0; for (let i=0;i<this.buf.length;i+=4){ const v=(this.buf[i]-128)/128; s+=v*v; } rms = Math.sqrt(s/(this.buf.length/4)); } catch(e){}
      n++; if (rms > 0.015) seen = true;
      if (seen) { W.classList.add("amp"); W.style.setProperty("--o", Math.min(1, .14 + rms*7).toFixed(2)); }
      else if (n > 12) W.classList.remove("amp");
      this.raf = requestAnimationFrame(tick);
    };
    tick();
  },
  async sayCloud(text, id){
    const u = await this.fetchBlob(text);
    if (id !== this.seq) return false;
    return new Promise(res => {
      const a = this.au; let fin = false;
      const end = ok => { if (fin) return; fin = true; a.onended = a.onerror = null; this.lip(false); res(ok); };
      a.onended = () => end(id === this.seq);
      a.onerror = () => { this.cloudFail++; end(null); };
      a.src = u; a.playbackRate = this.rate; try{ a.preservesPitch = true; }catch(e){}
      const p = a.play(); if (p && p.catch) p.catch(() => { this.cloudFail++; end(null); });
      this.lip(true);
      this._end = end;
    });
  },
  init(){
    if (window.BasmaNative && BasmaNative.speak) { this.mode="nat"; this.ok=true; return; }
    if ("speechSynthesis" in window) {
      this.mode="web";
      const pick = () => {
        const v = speechSynthesis.getVoices().filter(x => /^ar/i.test(x.lang));
        this.voice = v.find(x => /google/i.test(x.name)) || v.find(x => /SA|AE|EG/i.test(x.lang)) || v[0] || null;
        this.ok = !!this.voice;
      };
      pick(); try{ speechSynthesis.addEventListener("voiceschanged", pick); }catch(e){ speechSynthesis.onvoiceschanged = pick; }
    }
  },
  // يحچي جملة وحدة، ويرجع Promise تخلص من يخلص
  say(text){
    text = spk(text);
    const id = ++this.seq;
    if (this.useCloud()) {
      return this.sayCloud(text, id).then(r => r === null ? (this.seq === id ? this.sayLocal(text, ++this.seq) : false) : r)
        .catch(() => { this.cloudFail++; return this.seq === id ? this.sayLocal(text, ++this.seq) : false; });
    }
    return this.sayLocal(text, id);
  },
  sayLocal(text, id){
    return new Promise(res => {
      const done = () => { if (id === this.seq) res(true); else res(false); };
      if (this.mode==="nat") {
        window.__ttsEv = (i, ev) => { if (+i!==id) return; if (ev==="done") done(); else if (ev==="err") { this.natFail = true; this.fake(text, done); } };
        try { BasmaNative.speak(String(id), text, String(this.rate)); } catch(e){ this.fake(text, done); }
        return;
      }
      if (this.mode==="web" && this.ok) {
        try {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.voice = this.voice; u.lang = this.voice.lang || "ar-SA"; u.rate = Math.min(1.6, 0.95*this.rate); u.pitch = 1;
          u.onend = done; u.onerror = done;
          speechSynthesis.speak(u);
          // بعض الأجهزة ما ترجع onend: احتياط
          this.timer = setTimeout(done, Math.max(4000, text.length*120/this.rate));
        } catch(e){ this.fake(text, done); }
        return;
      }
      this.fake(text, done);
    }).finally(()=>{ clearTimeout(this.timer); });
  },
  fake(text, done){ this.timer = setTimeout(done, Math.max(2200, text.length*62/this.rate)); },
  stop(){
    try{ QA.stop(); }catch(e){}
    this.seq++; clearTimeout(this.timer);
    try{ if (this.au) { this.au.pause(); if (this._end) this._end(false); } }catch(e){}
    this.lip(false);
    try{ if (this.mode==="nat") BasmaNative.stopSpeak && BasmaNative.stopSpeak(); }catch(e){}
    try{ if ("speechSynthesis" in window) speechSynthesis.cancel(); }catch(e){}
  }
};
function chunks(s){
  const parts = String(s).replace(/([.،؟!:])\s+/g,"$1\u0001").split("\u0001"), out = [];
  let cur = "";
  for (const p of parts) { if ((cur+" "+p).trim().length > 150 && cur) { out.push(cur.trim()); cur = p; } else cur = (cur+" "+p).trim(); }
  if (cur) out.push(cur.trim());
  return out;
}

/* ---------------- القرآن: نص صحيح + تلاوة حقيقية ---------------- */
const QC = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const QG = (() => { const a = [0]; let t = 0; for (const c of QC) { t += c; a.push(t); } return a; })();
const arN = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
/* الكلام اللي يقراه الصوت الآلي: نوضّح الرموز */
function spk(t){
  return String(t).replace(/\(\s*ﷺ\s*\)|ﷺ|\(\s*صلى الله عليه وآله\s*\)/g, " صلى الله عليه وآله وسلم ")
    .replace(/\(\s*ع\s*\)/g, " عليه السلام ").replace(/\(\s*عليهم السلام\s*\)/g," عليهم السلام ").replace(/\(\s*عليها السلام\s*\)/g," عليها السلام ")
    .replace(/←/g, "، حكمها: ").replace(/\(\(|\)\)|[«»﴿﴾]/g, " ").replace(/\s+([،.])/g,"$1").replace(/\s+/g, " ").trim();
}
/* نقسم الكلام: الآيات (بين ﴿ ﴾) تبقى قطعة وحدة تنسمع بصوت القارئ، والباقي جمل للصوت */
function segs(s){
  const out = [];
  String(s).split(/(﴿[^﴾]*(?:﴾|$))/).forEach(p => {
    if (!p || !p.trim()) return;
    if (p[0] === "﴿") { out.push(p.trim().replace(/﴾?$/, "﴾")); return; }
    chunks(p).forEach(c => { if (c.replace(/[\s.،:؛\-–()]/g,"")) out.push(c); });
  });
  return out;
}
/* نص الآيات بالرسم العثماني (من api.alquran.cloud) — ينحفظ بالجهاز */
const QT = (() => { try { return JSON.parse(localStorage.getItem("basma_qt")||"{}"); } catch(e){ return {}; } })();
const QTF = {};   // احتياط: النص المكتوب بالملزمة
function qtxt(s, a){ return QT[s+":"+a] || QTF[s+":"+a] || ""; }
function qFallback(){
  LESSONS().forEach(L => {
    if (!L.qr) return;
    const B = (window.WQ||{})[SUBJ]||{}, all = [].concat(...(L.k||[]).map(k => B[k] || []));
    all.forEach((x, j) => {
      const st = (L.qr.fs||{})[j]; if (st == null) return;
      const m = String(x.a).match(/﴿([^﴾]*)﴾/); if (!m) return;
      m[1].split("۝").map(t => t.trim()).filter(Boolean).forEach((t, k) => { const key = L.qr.s+":"+(st+k); if (!QTF[key]) QTF[key] = t; });
    });
  });
}
function qLoad(s, a, b){
  const need = []; for (let i = a; i <= b; i++) if (!QT[s+":"+i]) need.push(i);
  if (!need.length) return Promise.resolve(true);
  return Promise.all(need.map(i => fetch("https://api.alquran.cloud/v1/ayah/"+s+":"+i+"/quran-uthmani").then(r => r.json()).then(j => {
    let t = String(j && j.data && j.data.text || "").trim();
    if (i === 1 && s !== 1 && s !== 9) t = t.replace(/^\S*بِسْمِ\s+\S+\s+\S+\s+\S+\s+/, "");
    if (t) QT[s+":"+i] = t;
  }).catch(() => {}))).then(() => { try { localStorage.setItem("basma_qt", JSON.stringify(QT)); } catch(e){} return true; });
}
function qFont(){
  if (document.getElementById("qFontL")) return;
  const l = document.createElement("link"); l.id = "qFontL"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap"; document.head.appendChild(l);
}
const QA = {
  au:null, seq:0, idx:null, idxP:null, _fin:null,
  unlock(){
    try {
      if (!this.au) { this.au = new Audio(); this.au.preload = "auto"; this.au.setAttribute("playsinline",""); }
      if (!this.au.src) { this.au.src = SILENT; const p = this.au.play(); if (p && p.catch) p.catch(()=>{}); }
    } catch(e){}
  },
  urls(s, a){ const p = n => String(n).padStart(3,"0");
    return ["https://everyayah.com/data/Alafasy_128kbps/"+p(s)+p(a)+".mp3", "https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+(QG[s-1]+a)+".mp3"]; },
  playOne(s, a, id){
    this.unlock();
    return new Promise(res => {
      const L = this.urls(s, a), au = this.au; let k = 0, done = false;
      const fin = v => { if (done) return; done = true; au.onended = au.onerror = null; this._fin = null; res(v); };
      this._fin = fin;
      const next = () => {
        if (id !== this.seq) return fin(false);
        if (k >= L.length) return fin(null);
        au.src = L[k++]; au.playbackRate = 1;
        const p = au.play(); if (p && p.catch) p.catch(e => { if (e && e.name === "NotAllowedError") fin(null); else if (!done) next(); });
      };
      au.onended = () => fin(id === this.seq);
      au.onerror = () => next();
      next();
    });
  },
  async playRefs(refs, onAyah){
    const id = ++this.seq;
    for (let i = 0; i < refs.length; i++) {
      if (onAyah) onAyah(refs[i], i);
      const r = await this.playOne(refs[i][0], refs[i][1], id);
      if (r !== true) return r;
    }
    return true;
  },
  stop(){ this.seq++; try { if (this.au) this.au.pause(); } catch(e){} if (this._fin) this._fin(false); },
  norm(t){
    return String(t).replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي")
      .replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "").replace(/[^ء-ي\s]/g, " ").replace(/\s+/g, " ").trim();
  },
  load(){
    if (this.idxP) return this.idxP;
    const U = "https://api.alquran.cloud/v1/quran/quran-simple-clean";
    this.idxP = (async () => {
      let r = null, c = null;
      try { c = await caches.open("basma-quran-1"); r = await c.match(U); } catch(e){}
      if (!r) { r = await fetch(U); if (!r.ok) throw new Error("quran "+r.status); try { if (c) await c.put(U, r.clone()); } catch(e){} }
      const j = await r.json(), parts = [], map = []; let pos = 0;
      j.data.surahs.forEach(su => su.ayahs.forEach(ay => {
        let t = this.norm(ay.text);
        if (ay.numberInSurah === 1 && su.number !== 1 && su.number !== 9) t = t.replace(/^بسم الله الرحمن الرحيم\s*/, "");
        map.push([pos, su.number, ay.numberInSurah]); parts.push(t); pos += t.length + 1;
      }));
      this.idx = { B: parts.join(" "), map, parts };
      return this.idx;
    })();
    this.idxP.catch(() => { this.idxP = null; });
    return this.idxP;
  },
  at(p){ const m = this.idx.map; let lo = 0, hi = m.length-1; while (lo < hi) { const md = (lo+hi+1) >> 1; if (m[md][0] <= p) lo = md; else hi = md-1; } return lo; },
  /* يلگي رقم السورة والآية من نص الآية */
  async find(frag){
    const I = await this.load(), F = this.norm(frag); if (F.length < 4) return null;
    const B = I.B; let p = B.indexOf(F), q = p >= 0 ? p + F.length - 1 : -1;
    if (p < 0) {
      const w = F.split(" ");
      for (let k = 0; k < Math.min(3, w.length-2) && p < 0; k++) p = B.indexOf(w.slice(k, k+Math.min(5, w.length-k)).join(" "));
      if (p < 0) return null;
      const tl = w.slice(-4).join(" "), q2 = B.indexOf(tl, p);
      q = (q2 >= 0 && q2 - p < 3000) ? q2 + tl.length - 1 : p;
    }
    const i0 = this.at(p), i1 = this.at(q), refs = [];
    for (let i = i0; i <= i1 && refs.length < 12; i++) refs.push([I.map[i][1], I.map[i][2]]);
    return refs;
  },
  /* كلمات الآية بنفس ترقيم المصحف العثماني (يا/ها النداء تلتصق بالكلمة اللي بعدها) */
  words(t){
    const w = this.norm(t).split(" ").filter(Boolean), out = [];
    for (let i = 0; i < w.length; i++) { if ((w[i] === "يا" || w[i] === "ها") && i+1 < w.length) { out.push(w[i]+w[i+1]); i++; } else out.push(w[i]); }
    return out;
  },
  /* وين يبدي المقطع ووين يخلص بالكلمات (حتى القارئ يقرا بس النص المكتوب) */
  span(frag, refs){
    const I = this.idx, key = r => I.map.findIndex(m => m[1] === r[0] && m[2] === r[1]);
    const A0 = this.words(I.parts[key(refs[0])] || ""), A1 = this.words(I.parts[key(refs[refs.length-1])] || "");
    const F = this.words(frag); if (!F.length || !A0.length || !A1.length) return null;
    const k = Math.min(3, F.length), eq = (A, i, B, j, n) => { for (let t = 0; t < n; t++) if (A[i+t] !== B[j+t]) return false; return true; };
    let st = -1, en = -1;
    for (let i = 0; i + k <= A0.length; i++) if (eq(A0, i, F, 0, k)) { st = i; break; }
    for (let i = A1.length - k; i >= 0; i--) if (eq(A1, i, F, F.length-k, k)) { en = i + k - 1; break; }
    if (st < 0 || en < 0 || (refs.length === 1 && en < st)) return null;
    return { st, en, n0: A0.length, n1: A1.length };
  },
  /* توقيت كلمات تلاوة العفاسي (من quran.com) لكل سورة */
  chap: {},
  loadChap(s){
    if (this.chap[s]) return this.chap[s];
    return this.chap[s] = (async () => {
      const U = ["https://api.qurancdn.com/api/qdc/audio/reciters/7/audio_files?chapter="+s+"&segments=true",
                 "https://api.quran.com/api/v4/chapter_recitations/7/"+s+"?segments=true"];
      for (const u of U) {
        try {
          const j = await (await fetch(u)).json();
          const af = (j.audio_files && j.audio_files[0]) || j.audio_file;
          const tl = af && (af.verse_timings || af.timestamps || j.timestamps);
          if (!af || !af.audio_url || !tl || !tl.length) continue;
          const T = {};
          tl.forEach(v => {
            const a = +String(v.verse_key).split(":")[1], from = +v.timestamp_from, to = +v.timestamp_to;
            let sg = (v.segments || []).filter(x => Array.isArray(x) && x.length >= 3).map(x => [+x[0], +x[x.length-2], +x[x.length-1]]);
            if (sg.length && sg[0][1] < from - 50) sg = sg.map(x => [x[0], x[1]+from, x[2]+from]);
            T[a] = { from, to, sg };
          });
          if (Object.values(T).some(t => t.sg.length && t.sg[0][0] === 0)) Object.values(T).forEach(t => t.sg = t.sg.map(x => [x[0]+1, x[1], x[2]]));
          const url = /^https?:/.test(af.audio_url) ? af.audio_url : "https://verses.quran.com/"+String(af.audio_url).replace(/^\/+/, "");
          return { url, T };
        } catch(e){}
      }
      return null;
    })();
  },
  playRange(url, st, en, id){
    this.unlock();
    return new Promise(res => {
      const au = this.au; let done = false, iv = null, to = null;
      const fin = v => { if (done) return; done = true; clearInterval(iv); clearTimeout(to); au.onended = au.onerror = au.onloadedmetadata = null; try { au.pause(); } catch(e){} this._fin = null; res(v); };
      this._fin = fin;
      const go = () => {
        if (done) return;
        try { au.currentTime = st/1000; } catch(e){}
        const p = au.play(); if (p && p.catch) p.catch(() => fin(null));
        iv = setInterval(() => { if (id !== this.seq) return fin(false); if (au.currentTime*1000 >= en) fin(true); }, 50);
      };
      au.onerror = () => fin(null); au.onended = () => fin(id === this.seq);
      au.src = url; au.playbackRate = 1;
      if (au.readyState >= 1) go(); else au.onloadedmetadata = go;
      to = setTimeout(() => { if (!done && (au.paused || au.currentTime*1000 < st)) fin(null); }, 15000);
    });
  },
  async say(part, hint){
    if (hint) return this.playRefs(hint);
    const frag = String(part).replace(/[﴿﴾]/g, "");
    let refs = null; try { refs = await this.find(frag); } catch(e){}
    if (!refs || !refs.length) return null;
    const sp = this.span(frag, refs), s0 = refs[0][0];
    const whole = !sp || (sp.st === 0 && sp.en === sp.n1 - 1) || refs.some(r => r[0] !== s0);
    if (!whole) {
      // جزء من آية: نشغّل بس الكلمات المكتوبة من تلاوة السورة الكاملة
      try {
        const c = await this.loadChap(s0), a0 = refs[0][1], a1 = refs[refs.length-1][1];
        const t0 = c && c.T[a0], t1 = c && c.T[a1];
        const ok = t0 && t1 && t0.sg.length === sp.n0 && t1.sg.length === sp.n1;
        if (ok) {
          const w0 = t0.sg.find(x => x[0] === sp.st+1), w1 = t1.sg.find(x => x[0] === sp.en+1);
          if (w0 && w1 && w1[2] > w0[1]) {
            const id = ++this.seq, r = await this.playRange(c.url, Math.max(0, w0[1]-40), w1[2]+160, id);
            if (r !== null) return r;
          }
        }
      } catch(e){}
    }
    return this.playRefs(refs);
  }
};

/* ---------------- البيانات ---------------- */
const LESSONS = () => window.ISL_L || [];
const SUBJ = "التربية الإسلامية";
const LOF = n => LESSONS().find(x => x.n===n) || {};
function wqOf(n){ const B = (window.WQ||{})[SUBJ]||{}; return [].concat(...(LOF(n).k||[]).map(k => B[k] || [])); }
function quizOf(n){
  const S = (window.QBANK||[]).find(s => s.subject===SUBJ);
  let out = [];
  (LOF(n).qz||[]).forEach(([g,t]) => { const C = S && S.chapters.find(c => String(c.g)===String(g)); const T = C && C.topics[t-1]; if (T) out = out.concat(T.qs); });
  if (out.length > 10) { out = out.slice(); for (let i=out.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [out[i],out[j]]=[out[j],out[i]]; } }
  return out;
}
const isHifz = x => /^\s*(اكتب|أكمل)[^؟]*(سورة|الحديث|حديث)/.test(x.q) || /اكتب الآي/.test(x.q);
function tagsOf(x){
  const t = [], s = x.q+" "+x.a;
  if (x.k && /وزاري/.test(x.k)) t.push(["🎯 "+x.k,"hot"]);
  if (/مرشح/.test(s)) t.push(["⭐ مرشح","hot"]);
  if (/علل|لماذا/.test(x.q)) t.push(["علّل",""]);
  if (/عرف|ما المقصود|ماذا توحي|ما تعريف/.test(x.q)) t.push(["تعريف",""]);
  if (/وازن|الفرق/.test(x.q)) t.push(["موازنة",""]);
  return t.slice(0,2);
}
const cleanA = a => String(a).replace(/\s*\(?(علل|تصلح كتعريف)\s*\/\s*مرشح[^)]*\)?/g, "").trim();

/* الشرح الكامل: كل نقاط الملزمة بالترتيب، بدون الأجوبة المكررة */
const LEADS_IQ = ["هسة نشوف:", "زين، السؤال الجاي:", "ركّز وياي بهاي:", "وهاي تجي بالوزاري:", "خلّي نفهم هاي:", "وانتبه لهاي النقطة:"];
const LEADS_MS = ["لننتقل الآن إلى:", "والسؤال التالي:", "ركز معي في هذه النقطة:", "وهذه تأتي في الوزاري:", "لنفهم هذه النقطة:"];
function shortQ(q){
  let t = String(q).split(/\s+أو\s*[:–-]|\s*\/\s*/)[0].replace(/^\s*(لماذا|ناقش|علل)\s*(أو|–|-)\s*/,"").trim();
  if (t.length <= 110) return t;
  // سؤال بيه آية: نخلي الآية كاملة (تنسمع بصوت القارئ) والسؤال اللي بعدها
  const m = t.match(/^([^﴿]*)(﴿[^﴾]*﴾?)([\s\S]*)$/);
  if (m) { const af = m[3].trim(); return (m[1]+m[2]+(m[2].endsWith("﴾")?"":"﴾")+" "+(af.length > 100 ? af.slice(0,98)+"…" : af)).trim(); }
  return t.slice(0,108)+"…";
}
function sayA(a){
  return cleanA(a).replace(/فائدة(\s*للإطلاع)?\s*:/g, "ومعلومة:").replace(/\s*\/\s*/g, "، ").replace(/\[|\]/g,"").replace(/\s+/g," ").trim();
}
/* يكمّل الأجوبة المختصرة بالملزمة («كذا ... إلى ... كذا») من الجواب الكامل اللي قبلها */
function expandA(a, prev){
  return String(a).replace(/([^.\n…]{0,60}?)\s*(?:\.{2,3}|…)\s*إلى\s*(?:\.{2,3}|…)\s*([^.\n…]{0,60})/g, (m, x, y) => {
    const xw = x.trim().split(/\s+/).filter(Boolean), Y = y.trim().replace(/[.،]+$/,"").slice(-18);
    // نجرب بداية الجملة، وإذا ما لگيناها نشيل كلمة من أولها (مثل «هو أشهر…» ← «أشهر…»)
    for (let w = 0; w < Math.max(1, xw.length-1); w++) {
      const X = xw.slice(w).join(" ").slice(0, 18);
      for (let k = prev.length-1; k >= 0; k--) {
        const t = prev[k], p1 = X ? t.indexOf(X) : -1, p2 = Y ? t.indexOf(Y, Math.max(0,p1)) : -1;
        if (p1 >= 0 && p2 > p1) return (w ? xw.slice(0,w).join(" ")+" " : "") + t.slice(p1, p2 + Y.length);
      }
    }
    return (x+" "+y).trim();
  });
}
function detailScenes(n){
  const out = [], prev = [], seen = new Set();
  const all = wqOf(n);
  all.forEach(x => prev.push(String(x.a)));
  all.forEach((x, idx) => {
    if (isHifz(x)) return;
    const full = expandA(x.a, prev.slice(0, idx));
    const a = sayA(full); if (!a) return;
    const key = a.replace(/\s+/g,"");
    const same = seen.has(key); seen.add(key);
    const ex = ((window.ISL_EX||{})[n]||{})[idx] || "";
    out.push({ q:shortQ(x.q), a, hot:/مرشح/.test(x.q+" "+x.a), same, ex });
  });
  const det = out.map((d,i) => ({
    b:["d", d.q, d.a, d.hot],
    s:LEADS_MS[i % LEADS_MS.length]+" "+d.q+(d.ex ? " "+d.ex+" وفي الامتحان تكتبها هكذا: " : " والجواب: ")+d.a,
    iq:(d.same && !d.ex ? "وهذا السؤال جوابه نفس اللي گلناه، بس بصيغة ثانية: " : LEADS_IQ[i % LEADS_IQ.length]+" ")+d.q+(d.ex ? " "+d.ex+" وبالامتحان تكتبها هيچ: " : " والجواب: ")+d.a+(d.hot?" وهاي النقطة مرشحة للوزاري، فاحفظها زين.":""),
    lab:d.q, part:2
  }));
  // الجزء ٣: الآيات (بصوت القارئ) والأحاديث المطلوبة للحفظ
  const L = LOF(n);
  if (L.qr) {
    det.push({ b:["t","🎧 الآيات المطلوبة للحفظ","سورة "+L.qr.nm+" · الآيات "+arN(L.qr.a)+" – "+arN(L.qr.b)],
      s:"والآن نستمع إلى الآيات المطلوبة للحفظ بصوت القارئ، فاستمع بتركيز وردّد معه بصوت منخفض.",
      iq:"هسة نسمع الآيات المطلوبة للحفظ بصوت القارئ. اسمع زين، وعيد وياه بصوت واطي، وانتبه لنطق كل كلمة.",
      lab:"🎧 الآيات المطلوبة للحفظ", part:3 });
    for (let a = L.qr.a; a <= L.qr.b; a++) det.push({ b:["qv", L.qr.s, a], s:"﴿"+(qtxt(L.qr.s,a)||"")+"﴾", iq:"﴿"+(qtxt(L.qr.s,a)||"")+"﴾", qr:[L.qr.s,a], lab:"📖 الآية "+arN(a), part:3 });
  }
  all.filter(x => isHifz(x) && !/﴿/.test(x.a)).forEach(x => {
    const spoken = String(x.a).replace(/\n+/g, ". ");
    det.push({ b:["h", shortQ(x.q), String(x.a).split(/\n|،\s*(?=و?(?:رجل|شاب|إمام|ومن))/).map(t=>t.trim()).filter(Boolean).slice(0,9)],
      s:"وهذا النص مطلوب للحفظ، فاستمع إليه وردّده: "+spoken, iq:"وهذا مطلوب للحفظ، اسمعه وعيده وياي لحد ما يثبت: "+spoken,
      lab:"📜 "+shortQ(x.q), part:3 });
  });
  return det;
}

/* ---------------- الشاشة ---------------- */
const CSS = `
#adPg{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;font-family:var(--fb,inherit);color:#F4F1FF;
  --card:rgba(255,255,255,.055);--card2:rgba(255,255,255,.09);--hair:rgba(255,255,255,.11);--tx:#F4F1FF;--mut:#A9A6C8;--ac:#F6B73C;--ac2:#FFD98A;--onac:#1a1200;--cy:#6FE7FF;--ok:#4BE38A;--bad:#FF5D73;
  background:radial-gradient(120% 70% at 85% -10%,#3a1d6e 0%,transparent 55%),radial-gradient(90% 60% at -10% 30%,#0d3b5c 0%,transparent 60%),radial-gradient(80% 50% at 50% 110%,#3b2208 0%,transparent 60%),linear-gradient(180deg,#070A18,#0B0F24 50%,#090B1A)}
#adPg *{box-sizing:border-box}
#adPg>*:not(#adSky){position:relative;z-index:1}
#adSky{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
#adPg .adH{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:linear-gradient(180deg,rgba(7,10,24,.85),rgba(7,10,24,.4));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.07)}
#adPg .adX{width:40px;height:40px;border-radius:13px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff;font-size:17px;display:grid;place-items:center;flex:none;cursor:pointer}
#adPg .adH b{flex:1;font-family:var(--fd,inherit);font-size:16.5px;line-height:1.25;min-width:0}
#adPg .adH b small{display:block;font-family:var(--fb,inherit);font-weight:400;font-size:12px;color:var(--mut);margin-top:2px}
#adPg .adB{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 22px)}
#adPg .adSteps{display:flex;gap:6px;padding:10px 14px 2px}
#adPg .adSteps button{flex:1;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:8px 2px;font:600 12px var(--fb,inherit);background:rgba(255,255,255,.05);color:var(--mut);cursor:pointer}
#adPg .adSteps button.on{background:linear-gradient(135deg,#FFD98A,#F6B73C);color:#1a1200;border-color:transparent;box-shadow:0 6px 20px rgba(246,183,60,.35)}
#adPg .adSteps button.ok{color:var(--ok)}
/* الأستاذ */
.tchS{width:100%;height:100%;overflow:visible;display:block}
.tchW .tBody{transform-origin:120px 300px;animation:adBr 4s ease-in-out infinite}
.tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
.tchW.point .tHead{transform:rotate(-4deg) translateX(-2px)}
.tchW.talk .tHead{animation:adNod 2.4s ease-in-out infinite}
.tchW .tEye{transform-origin:120px 104px;animation:adBlink 4.6s infinite}
.tchW .mO{opacity:0}
.tchW.talk .mC{opacity:0}
.tchW.talk .mO{opacity:1;animation:adTalk .2s ease-in-out infinite alternate}
.tchW.talk.amp .mO{animation:none;transform:scaleY(var(--o,.15));transition:transform .06s linear}
.tchW.cheer .tHead{animation:adHop .5s ease 2}
@keyframes adBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes adBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes adTalk{from{transform:scaleY(.2)}to{transform:scaleY(1)}}
@keyframes adNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.4deg) translateY(1px)}70%{transform:rotate(1.2deg)}}
@keyframes adHop{50%{transform:translateY(-10px)}}
@keyframes adSpin{to{transform:rotate(360deg)}}
@keyframes adGlow{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes adIn{from{opacity:0;transform:translateY(10px) scale(.97);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
/* بوابة الرحلة */
#adPg .adCont{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0 4px;padding:14px 16px;border:0;border-radius:20px;background:linear-gradient(135deg,#FFD98A,#F6B73C);color:#1a1200;text-align:right;cursor:pointer;box-shadow:0 10px 30px rgba(246,183,60,.35)}
#adPg .adCont>span{width:38px;height:38px;border-radius:50%;background:rgba(26,18,0,.12);display:grid;place-items:center;font-size:16px;flex:none}
#adPg .adCont b{font:800 16px var(--fd,inherit);display:block}
#adPg .adCont small{display:block;font:500 12.5px var(--fb,inherit);opacity:.75;margin-top:2px}
#adPg .adPortal{display:flex;gap:14px;align-items:center;padding:16px;border-radius:26px;background:linear-gradient(135deg,rgba(246,183,60,.12),rgba(111,231,255,.05) 60%,rgba(255,255,255,.03));border:1px solid rgba(246,183,60,.25);box-shadow:0 20px 50px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);margin-bottom:16px;overflow:hidden}
#adPg .ptl{position:relative;width:128px;height:128px;flex:none;border-radius:50%;background:radial-gradient(circle at 50% 40%,#23305a,#0b0f24 70%);box-shadow:0 0 0 2px rgba(246,183,60,.5),0 0 40px rgba(246,183,60,.35),inset 0 0 30px rgba(111,231,255,.25);overflow:hidden}
#adPg .ptl i{position:absolute;inset:-14px;border-radius:50%;border:1.5px dashed rgba(246,183,60,.55);animation:adSpin 26s linear infinite}
#adPg .ptl i+i{inset:6px;border-color:rgba(111,231,255,.4);animation-duration:18s;animation-direction:reverse}
#adPg .ptl .tchW{position:absolute;left:50%;bottom:-6px;width:118%;height:104%;transform:translateX(-50%)}
#adPg .ptx{flex:1;min-width:0}
#adPg .ptx small{font-size:11.5px;letter-spacing:.5px;color:var(--cy);font-weight:700}
#adPg .ptx h2{margin:4px 0 6px;font:800 19px var(--fd,inherit);background:linear-gradient(90deg,#FFE9B0,#F6B73C);-webkit-background-clip:text;background-clip:text;color:transparent}
#adPg .ptx p{margin:0 0 10px;font-size:12.5px;line-height:1.7;color:#cfcbe8}
#adPg .prg{height:7px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:5px}
#adPg .prg i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#6FE7FF,#F6B73C);box-shadow:0 0 12px rgba(246,183,60,.6)}
#adPg .ptx span{font-size:11.5px;color:var(--mut)}
/* طريق المحطات */
#adPg .adPath{position:relative;padding-right:8px}
#adPg .adPath:before{content:"";position:absolute;right:27px;top:22px;bottom:22px;width:2px;background:linear-gradient(180deg,rgba(246,183,60,.8),rgba(111,231,255,.5),rgba(155,107,255,.4));box-shadow:0 0 12px rgba(246,183,60,.4)}
#adPg .stn{display:flex;gap:12px;align-items:center;width:100%;background:none;border:0;padding:0;margin:0 0 12px;color:inherit;text-align:right;cursor:pointer;font-family:inherit}
#adPg .stn .orb{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;font:800 15px var(--fd,inherit);color:#cfcbe8;background:radial-gradient(circle at 35% 30%,#2b3570,#0e1330);border:1.5px solid rgba(255,255,255,.18);position:relative;z-index:1}
#adPg .stn.done .orb{color:#08240f;background:radial-gradient(circle at 35% 30%,#9CFFC2,#2BBF6A);border-color:transparent;box-shadow:0 0 16px rgba(75,227,138,.55)}
#adPg .stn.cur .orb{color:#1a1200;background:radial-gradient(circle at 35% 30%,#FFF0C2,#F6B73C);border-color:transparent;box-shadow:0 0 0 6px rgba(246,183,60,.18),0 0 26px rgba(246,183,60,.8);animation:adGlow 2s ease-in-out infinite}
#adPg .stn .cd{flex:1;min-width:0;padding:12px 14px;border-radius:18px;background:#121833;border:1px solid rgba(255,255,255,.1)}
#adPg .stn .cd .mini{height:4px;border-radius:4px;background:rgba(255,255,255,.1);margin-top:6px;overflow:hidden}
#adPg .stn .cd .mini i{display:block;height:100%;background:#F6B73C}
#adPg .stn.cur .cd{background:linear-gradient(135deg,rgba(246,183,60,.16),rgba(255,255,255,.04));border-color:rgba(246,183,60,.4)}
#adPg .stn .cd em{font-style:normal;font-size:11px;color:var(--cy);letter-spacing:.3px}
#adPg .stn .cd b{display:block;font:700 14.5px var(--fd,inherit);margin:2px 0}
#adPg .stn .cd small{font-size:12.5px;color:#B8BCDA}
/* المسرح الخيالي */
#adPg .adStage{position:relative;height:min(60vh,470px);margin:-14px -14px 0;overflow:hidden;
  background:radial-gradient(60% 45% at 50% 100%,rgba(246,183,60,.28),transparent 70%),radial-gradient(70% 50% at 50% 0%,rgba(111,231,255,.12),transparent 70%)}
#adPg .stRing{position:absolute;left:50%;bottom:-120px;width:420px;height:420px;transform:translateX(-50%);pointer-events:none}
#adPg .stRing i{position:absolute;inset:0;border-radius:50%;border:1.5px dashed rgba(246,183,60,.45);animation:adSpin 40s linear infinite}
#adPg .stRing i:nth-child(2){inset:34px;border-style:solid;border-color:rgba(111,231,255,.22);animation-duration:28s;animation-direction:reverse}
#adPg .stRing i:nth-child(3){inset:70px;border-color:rgba(155,107,255,.35);animation-duration:20s}
#adPg .floor{position:absolute;left:-10%;right:-10%;bottom:-30px;height:90px;background:radial-gradient(50% 50% at 50% 50%,rgba(246,183,60,.35),transparent 70%);filter:blur(6px)}
#adPg .holo{position:absolute;top:12px;left:12px;right:12px;height:47%;border-radius:18px;padding:30px 16px 12px;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;
  background:linear-gradient(180deg,rgba(10,18,44,.94),rgba(14,22,52,.92));border:1px solid rgba(111,231,255,.45);box-shadow:0 0 26px rgba(111,231,255,.16),inset 0 0 30px rgba(111,231,255,.06)}
#adPg .holo:after{content:none}
#adPg .holo .hc{position:absolute;width:16px;height:16px;border:2px solid #6FE7FF;filter:drop-shadow(0 0 4px #6FE7FF)}
#adPg .holo .tl{top:6px;right:6px;border-left:0;border-bottom:0;border-radius:0 6px 0 0}
#adPg .holo .tr{top:6px;left:6px;border-right:0;border-bottom:0;border-radius:6px 0 0 0}
#adPg .holo .bl{bottom:6px;right:6px;border-left:0;border-top:0;border-radius:0 0 6px 0}
#adPg .holo .br{bottom:6px;left:6px;border-right:0;border-top:0;border-radius:0 0 0 6px}
#adPg .hTop{position:absolute;top:9px;left:28px;right:28px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:#BFF3FF;font-weight:700}
#adPg .hTop b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#adPg .hTop span{flex:none;background:rgba(111,231,255,.15);border-radius:8px;padding:1px 8px;color:#fff}
#adPg .hTop b{color:#FFD98A;font-weight:700}
#adPg .adBin{width:100%;max-height:100%;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;animation:adIn .55s cubic-bezier(.2,.8,.3,1) both}
#adPg .adBin::-webkit-scrollbar{display:none}
#adPg .adBin>*{flex-shrink:0}
#adPg .adBin>:first-child{margin-top:auto}
#adPg .adBin>:last-child{margin-bottom:auto}
#adPg .holo{align-items:stretch!important;padding-top:34px!important}
#adPg .adBin .dqp{font:600 12.5px var(--fb,inherit);color:#8FEAFF;margin-bottom:2px}
#adPg .adBin .dqv{font-family:"Amiri Quran","Amiri",serif;font-size:18px;line-height:2;color:#FFF3D0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:4px}
#adPg .adBin .bt{font:800 24px var(--fd,inherit);line-height:1.35;color:#FFD98A}
#adPg .adBin .bs{font-size:15.5px;margin-top:6px;color:#FFFFFF}
#adPg .adBin .bk{font-size:13.5px;color:#8FEAFF;margin-bottom:6px;font-weight:700}
#adPg .adBin .bv{font:800 19px var(--fd,inherit);line-height:1.5;color:#FFFFFF}
#adPg .adBin ul{list-style:none;margin:0;padding:0;text-align:right;display:inline-block}
#adPg .adBin li{font-size:14.5px;line-height:1.55;margin:3px 0;padding-right:16px;position:relative;color:#FFFFFF;font-weight:600}
#adPg .adBin li:before{content:"◆";position:absolute;right:0;color:#F6B73C;font-size:9px;top:4px}
#adPg .adBin .vr{font:700 16px var(--fd,inherit);line-height:2;color:#FFFFFF}
#adPg .adBin .vr span{display:block}
#adPg .adBin .qt{font:700 17px var(--fd,inherit);line-height:1.65;color:#FFFFFF}
#adPg .adStage .tchW{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:min(66%,300px);height:52%;filter:drop-shadow(0 0 24px rgba(246,183,60,.25)) drop-shadow(0 10px 18px rgba(0,0,0,.5))}
#adPg .plate{position:absolute;bottom:12px;right:12px;display:flex;align-items:center;gap:7px;padding:6px 10px 6px 12px;border-radius:12px;background:rgba(7,10,24,.6);border:1px solid rgba(246,183,60,.4);font:700 12px var(--fd,inherit);color:#FFD98A;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#adPg .plate img{width:20px;height:20px;border-radius:6px}
#adPg .plate small{display:block;font:400 10px var(--fb,inherit);color:#9fe9ff}
#adPg .adStart{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(60% 50% at 50% 50%,rgba(7,10,24,.35),rgba(7,10,24,.75));z-index:3}
#adPg .adStart button{border:0;border-radius:22px;padding:16px 30px;font:800 18px var(--fd,inherit);background:linear-gradient(135deg,#FFE29A,#F6B73C);color:#1a1200;cursor:pointer;box-shadow:0 0 0 8px rgba(246,183,60,.15),0 0 40px rgba(246,183,60,.55);animation:adGlow 2.2s ease-in-out infinite}
#adPg .adStart small{color:#d7d3f0;font-size:12.5px}
#adPg .adSubW{margin:10px 0 0;border-radius:20px;padding:10px 14px 12px;background:#121833;border:1px solid rgba(111,231,255,.18)}
#adPg .adSubW .who{display:flex;align-items:center;gap:6px;font:700 11.5px var(--fd,inherit);color:#FFD98A;margin-bottom:4px}
#adPg .adSubW .who img{width:16px;height:16px;border-radius:5px}
#adPg .adSubW .who i{width:7px;height:7px;border-radius:50%;background:#4BE38A;margin-inline-start:auto;opacity:.3}
#adPg .adSubW.live .who i{opacity:1;box-shadow:0 0 8px #4BE38A}
#adPg #adSub{font-size:16px;line-height:1.9;color:#8E95B8;min-height:58px}
#adPg #adSub .on{color:#FFFFFF}
#adPg .adCtl{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:14px}
#adPg .adCtl button{border:0;cursor:pointer;font-family:inherit}
#adPg .adCtl .cb{width:48px;height:48px;border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:16px}
#adPg .adCtl .pp{width:68px;height:68px;border-radius:50%;background:linear-gradient(135deg,#FFE29A,#F6B73C);color:#1a1200;font-size:24px;box-shadow:0 0 0 6px rgba(246,183,60,.15),0 10px 30px rgba(246,183,60,.45)}
#adPg .adCtl .sp{height:40px;padding:0 12px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#cfcbe8;font-size:13px;font-weight:700}
#adPg .adDots{display:flex;gap:5px;justify-content:center;margin-top:12px;flex-wrap:wrap}
#adPg .adDots i{width:7px;height:7px;border-radius:9px;background:rgba(255,255,255,.14);transition:.3s}
#adPg .adDots i.on{width:24px;background:linear-gradient(90deg,#6FE7FF,#F6B73C);box-shadow:0 0 10px rgba(246,183,60,.6)}
#adPg .adDots i.ok{background:rgba(246,183,60,.5)}
#adPg .adWarn{font-size:12.5px;color:#FFCF7A;background:rgba(255,159,10,.1);border:1px solid rgba(255,159,10,.25);border-radius:14px;padding:9px 12px;margin-top:12px;line-height:1.6}
/* الحفظ والوزاري والاختبار */
#adPg .adTip{display:flex;gap:10px;align-items:flex-end;margin-bottom:12px}
#adPg .adTip .tchW{width:64px;height:76px;flex:none;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 40%,#23305a,#0b0f24 70%);box-shadow:0 0 0 2px rgba(246,183,60,.5),0 0 18px rgba(246,183,60,.3)}
#adPg .adTip .bub{flex:1;background:#121833;border:1px solid rgba(255,255,255,.1);border-radius:18px 18px 6px 18px;padding:11px 13px;font-size:14px;line-height:1.7}
#adPg .adTip .bub b{color:#FFD98A}
#adPg .adPr{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mut);margin:4px 2px 6px}
#adPg .adBar{height:7px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:14px}
#adPg .adBar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#6FE7FF,#F6B73C)}
#adPg .adC{background:#121833;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:13px 14px;margin-bottom:9px}
#adPg .adC .q{display:flex;gap:9px;font-size:14.5px;line-height:1.7;font-weight:600;cursor:pointer}
#adPg .adC .q .i{color:#F6B73C;flex:none;min-width:18px}
#adPg .adC .a{display:none;margin-top:10px;padding-top:10px;border-top:1px dashed rgba(255,255,255,.14);font-size:14.5px;line-height:1.9;color:#FFFFFF;white-space:pre-line}
#adPg .adC.open .a{display:block}
#adPg .adC .f{display:flex;gap:6px;align-items:center;margin-top:10px;flex-wrap:wrap}
#adPg .adC .tg{font-size:11.5px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.07);color:var(--mut)}
#adPg .adC .tg.hot{background:rgba(246,183,60,.16);color:#FFD98A}
#adPg .adC .sp{flex:1}
#adPg .adC .ab{border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:7px 11px;font:600 12.5px var(--fb,inherit);background:rgba(255,255,255,.06);color:#e7e4ff;cursor:pointer}
#adPg .adC .ab.ok{background:rgba(75,227,138,.15);border-color:rgba(75,227,138,.4);color:#7CF0AC}
#adPg .adC.done{border-color:rgba(75,227,138,.35)}
#adPg .adC .vrs{font:700 15px var(--fd,inherit);line-height:2.1;text-align:center;color:#FFF0C8}
#adPg .adNext{display:block;width:100%;border:0;border-radius:18px;padding:15px;margin-top:14px;font:800 16px var(--fd,inherit);background:linear-gradient(135deg,#FFE29A,#F6B73C);color:#1a1200;cursor:pointer;box-shadow:0 10px 30px rgba(246,183,60,.3)}
#adPg .adNext.alt{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#fff;box-shadow:none}
#adPg .adQ{background:#121833;border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:16px}
#adPg .adQ .h{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mut);margin-bottom:10px}
#adPg .adQ .qq{font:700 16.5px var(--fd,inherit);line-height:1.7;margin-bottom:12px}
#adPg .adQ .op{display:block;width:100%;text-align:right;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#fff;border-radius:14px;padding:13px 14px;margin-bottom:8px;font:500 15px var(--fb,inherit);cursor:pointer}
#adPg .adQ .op.ok{background:rgba(75,227,138,.15);border-color:rgba(75,227,138,.55)}
#adPg .adQ .op.no{background:rgba(255,93,115,.14);border-color:rgba(255,93,115,.5)}
#adPg .adQ .ex{font-size:13.5px;line-height:1.75;color:#cfcbe8;background:rgba(255,255,255,.05);border-radius:12px;padding:10px 12px;margin-top:4px}
#adPg .adRes{text-align:center;padding:10px 0}
#adPg .adRes .big{font:900 50px var(--fd,inherit);background:linear-gradient(90deg,#FFF1C7,#F6B73C);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 18px rgba(246,183,60,.5))}
#adPg .adRes .tchW{width:180px;height:200px;margin:0 auto}
#adPg .adProg{display:flex;align-items:center;gap:10px;margin:12px 0 0}
#adPg .adProg .pb{flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}
#adPg .adProg .pb i{display:block;height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,#6FE7FF,#F6B73C);transition:width .5s ease}
#adPg .adProg b{font:700 13px var(--fd,inherit);white-space:nowrap;color:#fff}
#adPg .adProg small{font-size:12px;color:#B8BCDA;white-space:nowrap}
#adPg .adPlan{margin-top:14px;border-radius:18px;background:#121833;border:1px solid rgba(255,255,255,.1);padding:12px 12px 6px}
#adPg .adPlan h4{margin:0 2px 8px;font:700 14px var(--fd,inherit);display:flex;justify-content:space-between;color:#fff}
#adPg .adPlan h4 span{font:400 12px var(--fb,inherit);color:#B8BCDA}
#adPg .adPlan button{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:none;border:0;border-radius:12px;padding:8px;color:#E3E6F5;font:500 13.5px var(--fb,inherit);cursor:pointer}
#adPg .adPlan button span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.5}
#adPg .adPlan button i{width:24px;height:24px;border-radius:50%;flex:none;display:grid;place-items:center;font:700 11.5px var(--fd,inherit);font-style:normal;background:rgba(255,255,255,.08);color:#B8BCDA}
#adPg .adPlan button.ok{color:#8E95B8}
#adPg .adPlan button.ok i{background:rgba(75,227,138,.18);color:#4BE38A}
#adPg .adPlan button.on{background:rgba(246,183,60,.12);color:#fff}
#adPg .adPlan button.on i{background:#F6B73C;color:#1a1200;box-shadow:0 0 12px rgba(246,183,60,.6)}
#adPg .adPlan .pSec{font:700 12px var(--fd,inherit);color:#F6B73C;margin:8px 4px 4px;padding-top:6px;border-top:1px solid rgba(255,255,255,.08)}
#adPg .adPlan .pSec:first-child{border-top:0;margin-top:0;padding-top:0}
#adPg .adBin .dq{font:700 15px var(--fd,inherit);line-height:1.6;color:#FFD98A;margin-bottom:8px}
#adPg .adBin .dq em{font-style:normal;display:inline-block;font-size:11px;background:rgba(246,183,60,.22);color:#FFE6A8;border-radius:7px;padding:1px 7px;margin-left:6px}
#adPg .adBin .da{font:500 14px var(--fb,inherit);line-height:1.75;color:#FFFFFF;max-height:7.2em;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,#000 75%,transparent)}
/* القرآن */
#adPg .qvB{font-family:"Amiri Quran","Amiri",serif;font-size:21px;line-height:2.15;color:#FFF6DC;text-align:center;direction:rtl}
#adPg .qvN{color:#F6B73C;font-size:18px;white-space:nowrap}
#adPg .qvS{margin-top:6px;text-align:center;font:600 11.5px var(--fb,inherit);color:var(--cy)}
#adPg .adSubW.qr{border-color:rgba(111,231,255,.45)!important;box-shadow:0 0 0 1px rgba(111,231,255,.25),0 0 24px rgba(111,231,255,.18)}
#adPg .adSubW.qr .who i{background:#6FE7FF}
#adPg #adSub span.qs{font-family:"Amiri Quran","Amiri",serif;font-size:1.08em;line-height:2}
#adPg #adSub span.qs.on{color:#FFE9B0}
.tchW.listen .tHead{transform:rotate(3deg) translateY(1px)}
.tchW.listen .tEye{animation:none;transform:scaleY(.35)}
#adPg .qBox{border-radius:20px;background:linear-gradient(180deg,#151B3A,#0F1430);border:1px solid rgba(246,183,60,.28);padding:12px;margin:12px 0}
#adPg .qHd{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}
#adPg .qHd b{font:700 14.5px var(--fd,inherit);color:#FFD98A}
#adPg .qBt{display:flex;gap:6px;flex-wrap:wrap}
#adPg .qBt button{flex:1;min-width:84px;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 6px;background:rgba(255,255,255,.06);color:#fff;font:600 12.5px var(--fb,inherit);cursor:pointer}
#adPg .qBt #qAll{background:linear-gradient(135deg,#FFD98A,#F6B73C);color:#1a1200;border-color:transparent}
#adPg .qAy{display:block;width:100%;text-align:right;background:none;border:0;border-radius:14px;padding:8px 10px;margin:2px 0;color:#FFF6DC;font-family:"Amiri Quran","Amiri",serif;font-size:21px;line-height:2.2;cursor:pointer;direction:rtl}
#adPg .qAy .no{color:#F6B73C;font-size:18px;white-space:nowrap}
#adPg .qAy.on{background:rgba(111,231,255,.12);box-shadow:inset 0 0 0 1px rgba(111,231,255,.35)}
#adPg .qBox.hid .qAy:not(.rv) .tx{filter:blur(7px);opacity:.55}
#adPg .qNote{font:400 11px var(--fb,inherit);color:var(--mut);margin-top:6px;text-align:center}
#adPg .adC .a.qf{font-family:"Amiri Quran","Amiri",serif;font-size:18px;line-height:2.1}
html.native #adPg .holo,html.native #adPg .stn .cd,html.native #adPg .adSubW,html.native #adPg .adTip .bub,html.native #adPg .adQ,html.native #adPg .adH{backdrop-filter:none;-webkit-backdrop-filter:none}
`;

let pg = null, tk = "m", cur = 0, step = 0, play = null;
function T(){ return TCH[tk] || TCH.m; }
function tch(cls){ return '<div class="tchW '+(cls||"")+'">'+teacherSVG(tk||"m")+'</div>'; }

function mount(){
  if (!$("islCss")) { const s=document.createElement("style"); s.id="islCss"; s.textContent=CSS; document.head.appendChild(s); }
  pg = document.createElement("div"); pg.id = "adPg";
  pg.innerHTML = '<div class="adH"><button class="adX" id="adX" type="button" aria-label="رجوع">✕</button><b id="adHt"></b></div><div id="adSt"></div><div class="adB" id="adB"></div>';
  document.body.appendChild(pg);
  pg.addEventListener("pointerdown", () => { TTS.unlock(); QA.unlock(); }, true);
  sky();
  $("adX").onclick = () => { stopAll(); try{ history.back(); }catch(e){ back(); } };
}
/* سما نجوم متحركة خلف القسم */
function sky(){
  const cv = document.createElement("canvas"); cv.id = "adSky"; pg.prepend(cv);
  const ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio||1), few = document.documentElement.classList.contains("native");
  let W = 0, H = 0, st = [];
  const rs = () => { W = cv.width = pg.clientWidth*dpr; H = cv.height = pg.clientHeight*dpr;
    st = Array.from({length: few?55:110}, () => ({ x:Math.random()*W, y:Math.random()*H, r:(Math.random()*1.3+.3)*dpr, p:Math.random()*6.3, s:.4+Math.random()*1.2, v:(Math.random()*.12+.02)*dpr, g:Math.random()<.18 })); };
  rs(); window.addEventListener("resize", rs);
  let last = 0;
  const fr = t => {
    if (!pg || !cv.isConnected) { window.removeEventListener("resize", rs); return; }
    if (t - last > 45 && !document.hidden) { last = t; ctx.clearRect(0,0,W,H);
      for (const q of st) { q.p += .035*q.s; q.y -= q.v; if (q.y < 0) { q.y = H; q.x = Math.random()*W; }
        ctx.globalAlpha = .3 + .7*Math.abs(Math.sin(q.p)); ctx.fillStyle = q.g ? "#FFD98A" : "#D6ECFF";
        ctx.beginPath(); ctx.arc(q.x, q.y, q.g ? q.r*1.3 : q.r, 0, 6.283); ctx.fill(); } }
    requestAnimationFrame(fr);
  };
  requestAnimationFrame(fr);
}
/* سما نجوم متحركة خلف القسم */
function sky(){
  const cv = document.createElement("canvas"); cv.id = "adSky"; pg.prepend(cv);
  const ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio||1), few = document.documentElement.classList.contains("native");
  let W = 0, H = 0, st = [];
  const rs = () => { W = cv.width = pg.clientWidth*dpr; H = cv.height = pg.clientHeight*dpr;
    st = Array.from({length: few?55:110}, () => ({ x:Math.random()*W, y:Math.random()*H, r:(Math.random()*1.3+.3)*dpr, p:Math.random()*6.3, s:.4+Math.random()*1.2, v:(Math.random()*.12+.02)*dpr, g:Math.random()<.18 })); };
  rs(); window.addEventListener("resize", rs);
  let last = 0;
  const fr = t => {
    if (!pg || !cv.isConnected) { window.removeEventListener("resize", rs); return; }
    if (t - last > 45 && !document.hidden) { last = t; ctx.clearRect(0,0,W,H);
      for (const q of st) { q.p += .035*q.s; q.y -= q.v; if (q.y < 0) { q.y = H; q.x = Math.random()*W; }
        ctx.globalAlpha = .3 + .7*Math.abs(Math.sin(q.p)); ctx.fillStyle = q.g ? "#FFD98A" : "#D6ECFF";
        ctx.beginPath(); ctx.arc(q.x, q.y, q.g ? q.r*1.3 : q.r, 0, 6.283); ctx.fill(); } }
    requestAnimationFrame(fr);
  };
  requestAnimationFrame(fr);
}
function head(t, sub){ $("adHt").innerHTML = esc(t) + (sub ? '<small>'+esc(sub)+'</small>' : ""); }
function body(h){ const b=$("adB"); b.innerHTML = h; b.scrollTop = 0; return b; }
function stopAll(){ if (play) play.stop(); TTS.stop(); QA.stop(); }

function back(){
  stopAll();
  if (cur) { cur = 0; home(); return; }
  close();
}
function close(){ stopAll(); if (pg) { pg.remove(); pg = null; } document.removeEventListener("visibilitychange", onVis); window.ISL.isOpen = false; }
function onVis(){ if (document.hidden && play) play.pause(); }

/* ---------- اختيار الأستاذ ---------- */
function pick(){
  head("ادرس الإسلامية ويا الأستاذ", "اختار منو يدرّسك");
  $("adSt").innerHTML = "";
  const b = body('<div class="adTip" style="margin-top:6px"><div class="bub" style="border-radius:18px">هلا بيك 👋 هنا تدرس الإسلامية كلها داخل التطبيق: <b>شرح بالصوت</b>، الأبيات المطلوبة للحفظ، <b>أسئلة الوزاري</b> وأجوبتها من الملزمة، واختبار بكل درس.<br>أول شي اختار منو يدرّسك:</div></div>'
    + '<div class="adPick"><button type="button" data-k="m"><div class="tchW">'+teacherSVG("m")+'</div>الأستاذ</button><button type="button" data-k="f"><div class="tchW">'+teacherSVG("f")+'</div>الست</button></div>');
  b.querySelectorAll(".adPick button").forEach(x => x.onclick = () => { tk = P.t = x.dataset.k; save(); vib(15); home(); });
}

/* ---------- الرئيسية: رحلة فضائية بالأدب ---------- */
function home(){
  cur = 0; stopAll();
  const L = LESSONS(), done = L.filter(l => (P.L[l.n]||{}).sc >= 0).length;
  const nxt = (L.find(l => !((P.L[l.n]||{}).sc >= 0)) || L[0] || {}).n;
  head("رحلة الإسلامية ويا أستاذ بصمة", "مدرسين بصمة · "+L.length+" محطة");
  $("adSt").innerHTML = "";
  let h = '<div class="adPortal"><div class="ptl"><i></i><i></i>'+tch("")+'</div><div class="ptx"><small>✦ مدرسين بصمة</small><h2>رحلة فضائية بالإسلامية</h2>'
    + '<p>'+L.length+' محطة. بكل محطة أشرحلك الفكرة العامة، وبعدها كل أسئلة الملزمة بالترتيب، والآيات تسمعها بصوت القارئ، وبعدها الوزاري واختبار.</p>'
    + '<div class="prg"><i style="width:'+Math.round(done/Math.max(1,L.length)*100)+'%"></i></div><span>خلّصت '+done+' من '+L.length+' محطة · باقي '+(L.length-done)+'</span></div></div>';
  { const ln = P.last && L.find(x => x.n === P.last), lp = ln && (P.L[ln.n]||{});
    if (ln && !(lp.sc >= 0)) h += '<button type="button" class="adCont" id="adCont"><span>▶</span><b>كمّل من وين ما وقفت<small>'+esc(ln.sh)+' · '+["الشرح","احفظ","الوزاري","اختبار"][Math.min(3,lp.s||0)]+((lp.s||0)===0&&lp.i>0?" · الفقرة "+(lp.i+1):"")+'</small></b></button>'; }
  h += '<div class="adPath">';
  L.forEach(l => {
    const p = P.L[l.n] || {}, wq = wqOf(l.n), hz = wq.filter(isHifz).length, d = p.sc >= 0, c = !d && l.n === nxt;
    const st = d ? 4 : Math.min(3, p.s||0);
    const sub = d ? ("✓ مكتملة · نتيجتك "+p.sc+"/10")
              : p.s ? ("وصلت للخطوة "+(st+1)+" من 4: "+["الشرح","احفظ","الوزاري","اختبار"][st])
              : ((l.sc.length+detailScenes(l.n).length)+" فقرة شرح · "+(wq.length-hz)+" سؤال وزاري"+(l.qr?" · حفظ آيات 🎧":hz?" · بيه حفظ":""));
    h += '<button type="button" class="stn'+(d?" done":"")+(c?" cur":"")+'" data-n="'+l.n+'"><span class="orb">'+(d?"✓":l.n)+'</span><span class="cd"><em>المحطة '+l.n+(c?' · '+(p.s?"كمّل من هنا ←":"ابدأ من هنا ←"):'')+'</em><b>'+esc(l.t)+'</b><small>'+esc(sub)+'</small>'+(p.s&&!d?'<div class="mini"><i style="width:'+(st*25)+'%"></i></div>':'')+'</span></button>';
  });
  h += '</div>';
  const b = body(h);
  b.querySelectorAll(".stn").forEach(x => x.onclick = () => lesson(+x.dataset.n));
  const cn = $("adCont"); if (cn) cn.onclick = () => lesson(P.last);
  const c = b.querySelector(".stn.cur"); if (c && done) setTimeout(() => c.scrollIntoView({block:"center", behavior:"smooth"}), 250);
}

/* ---------- الدرس ---------- */
function lesson(n, s){
  const l = LESSONS().find(x => x.n===n); if (!l) return;
  if (!cur) { try{ history.pushState({ad:2}, ""); }catch(e){} }
  cur = n; const p = LP(n); P.last = n; save();
  step = s != null ? s : Math.min(p.s||0, 3);
  head(l.t, "الدرس "+n+" من "+LESSONS().length);
  const names = ["الشرح","احفظ","الوزاري","اختبار"];
  $("adSt").innerHTML = '<div class="adSteps">'+names.map((x,i)=>'<button type="button" data-i="'+i+'" class="'+(i===step?"on":(i<(p.s||0)||(i===3&&p.sc>=0)?"ok":""))+'">'+(i<(p.s||0)&&i!==step?"✓ ":(i+1)+" ")+x+'</button>').join("")+'</div>';
  $("adSt").querySelectorAll("button").forEach(x => x.onclick = () => { stopAll(); lesson(n, +x.dataset.i); });
  stopAll();
  [explain, hifz, wazari, quiz][step](l);
}
function reach(n, s){ const p = LP(n); if ((p.s||0) < s) { p.s = s; save(); } }

/* الخطوة ١: الشرح بالصوت */
function explain(l){
  const det = detailScenes(l.n), ov = l.sc.length;
  const sc = l.sc.concat(det);
  const pp0 = LP(l.n); let i = (pp0.i > 0 && pp0.i < sc.length) ? pp0.i : 0, ci = 0, playing = false, started = false, alive = true;
  const keep = () => { const q = LP(l.n); q.i = i < sc.length ? i : 0; save(); };
  const lab = j => { const B = sc[j].b; return sc[j].lab || (B[0]==="t" ? "المقدمة" : B[0]==="v" ? "الأبيات" : B[0]==="q" ? "الخلاصة" : B[1]); };
  const b = body('<div class="adStage"><div class="stRing"><i></i><i></i><i></i></div><div class="floor"></div>'
    + '<div class="holo"><span class="hc tl"></span><span class="hc tr"></span><span class="hc bl"></span><span class="hc br"></span><div class="hTop"><b>✦ '+esc(l.t)+'</b><span id="adCnt">1 / '+sc.length+'</span></div><div class="adBin" id="adBin"></div></div>'
    + tch("") + '<div class="plate"><img src="icon-192.png" alt=""><span>أستاذ بصمة<small>مدرسين بصمة</small></span></div>'
    + '<div class="adStart" id="adGo"><button type="button">'+(i>0?"▶ كمّل من الفقرة "+(i+1):"▶ ابدأ الرحلة")+'</button><small>'+sc.length+' فقرات · حوالي '+(m=>m<2?"دقيقة":m+" دقايق")(Math.max(1,Math.round(sc.reduce((a,x)=>a+x.s.length,0)*0.075/60)))+' · فكرة عامة + شرح كامل · علّي الصوت 🔊</small></div></div>'
    + '<div class="adProg"><b id="adPN">الفقرة 1 من '+sc.length+'</b><div class="pb"><i id="adPB"></i></div><small id="adPT"></small></div>'
    + '<div class="adSubW" id="adSW"><div class="who"><img src="icon-192.png" alt="">أستاذ بصمة<i></i></div><div id="adSub"></div></div>'
    + '<div class="adCtl"><button type="button" class="cb" id="adPv" aria-label="الفقرة السابقة">⏭</button><button type="button" class="pp" id="adPP" aria-label="تشغيل">▶</button><button type="button" class="cb" id="adNx" aria-label="الفقرة التالية">⏮</button><button type="button" class="sp" id="adSp">'+TTS.rate+'×</button></div>'
    + '<div class="adPlan"><h4>خطة الدرس<span id="adPL"></span></h4><div id="adPlanL">'+sc.map((x,j)=>(j===0?'<div class="pSec">الجزء ١: الفكرة العامة</div>':j===ov?'<div class="pSec">الجزء ٢: الشرح الكامل من الملزمة ('+det.filter(d=>d.part===2).length+' نقطة)</div>':(sc[j].part===3&&sc[j-1].part!==3)?'<div class="pSec">الجزء ٣: الحفظ والمعاني</div>':'')+'<button type="button" data-j="'+j+'"><i>'+(j+1)+'</i><span>'+esc(lab(j))+'</span></button>').join("")+'</div></div>'
    + (TTS.useCloud() || (TTS.ok && !TTS.natFail) ? "" : (window.BasmaNative && !BasmaNative.speak) ? '<div class="adWarn">🔇 حتى تسمع صوت الأستاذ، حدّث التطبيق لآخر نسخة. هسة الشرح يطلع مكتوب ويمشي وحده.</div>' : '<div class="adWarn">🔇 ما لگينا صوت عربي بموبايلك، فراح يطلع الشرح مكتوب ويمشي وحده. حتى تسمعه: إعدادات الموبايل ← اللغة ← <b>تحويل النص إلى كلام</b> ← نزّل اللغة العربية.</div>')
    + '<button type="button" class="adNext hide" id="adDone" style="display:none">يلا '+(l.qr||wqOf(l.n).some(isHifz)?"نحفظ":"للوزاري")+' ←</button>');
  const W = b.querySelector(".adStage .tchW"); TTS.face = W;
  const say = j => { const S = sc[j]; if (S.qr) return "﴿"+(qtxt(S.qr[0],S.qr[1])||"")+"﴾"; return (TTS.iq && S.iq) || S.s; };
  if (l.qr) qLoad(l.qr.s, l.qr.a, l.qr.b).then(() => { if (alive && sc[i] && sc[i].qr) board(sc[i].b); });
  function board(sp){
    const [k,a,c] = sp; let h = "";
    if (k==="t") h = '<div class="bt">'+esc(a)+'</div>'+(c?'<div class="bs">'+esc(c)+'</div>':"");
    else if (k==="f") h = '<div class="bk">'+esc(a)+'</div><div class="bv">'+esc(c)+'</div>';
    else if (k==="l") h = '<div class="bk">'+esc(a)+'</div><ul>'+c.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
    else if (k==="v") h = '<div class="vr">'+a.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
    else if (k==="h") h = '<div class="dq">'+esc(a)+'</div><div class="vr">'+c.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
    else if (k==="qv") h = '<div class="qvB"><span class="qvT">'+esc(qtxt(a,c)||"…")+'</span> <span class="qvN">﴿'+arN(c)+'﴾</span></div><div class="qvS">🎧 تلاوة القارئ مشاري العفاسي</div>';
    else if (k==="d") { const m = String(a).match(/^([^﴿]*)(﴿[^﴾]*﴾)([\s\S]*)$/);
      h = (m ? (m[1].trim() ? '<div class="dqp">'+esc(m[1].trim())+'</div>' : '')+'<div class="dqv">'+esc(m[2])+'</div>'+(m[3].trim() ? '<div class="dq">'+(sp[3]?'<em>⭐ مرشح</em>':'')+esc(m[3].trim())+'</div>' : '')
             : '<div class="dq">'+(sp[3]?'<em>⭐ مرشح</em>':'')+esc(a)+'</div>') + '<div class="da">'+esc(c)+'</div>'; }
    else h = '<div class="qt">'+esc(a)+'</div>';
    const el = $("adBin"); el.style.animation="none"; void el.offsetWidth; el.style.animation=""; el.innerHTML = h;
  }
  function sub(parts, k){ $("adSub").innerHTML = parts.map((x,j)=>'<span class="'+(j===k?"on":"")+(x[0]==="﴿"?" qs":"")+'">'+esc(x)+'</span>').join(" "); }
  function dots(){
    const n = sc.length, k = Math.min(i, n-1), fin = i >= n;
    $("adCnt").textContent = (k+1)+" / "+n; $("adPN").textContent = fin ? "خلص الشرح ✓" : "الفقرة "+(k+1)+" من "+n;
    $("adPB").style.width = Math.round((fin ? n : k)/n*100)+"%";
    let rem = 0; for (let j = k; j < n; j++) rem += say(j).length; const m = fin ? 0 : Math.max(1, Math.round(rem*0.07/TTS.rate/60));
    $("adPT").textContent = fin ? "" : "باقي ~"+m+" د"; $("adPL").textContent = fin ? "مكتمل" : "باقي "+(n-k)+" فقرات";
    $("adPlanL").querySelectorAll("button").forEach((d,j) => { d.className = j===k && !fin ? "on" : (j<i ? "ok" : ""); d.querySelector("i").textContent = j<i ? "✓" : (j+1); });
  }
  async function run(){
    if (!alive) return;
    playing = true; $("adPP").textContent = "⏸";
    while (alive && playing && i < sc.length) {
      const S = sc[i], parts = segs(say(i));
      if (ci === 0) { board(S.b); dots(); W.classList.add("point"); setTimeout(()=>W.classList.remove("point"), 1400); }
      for (; ci < parts.length; ci++) {
        if (!alive || !playing) return;
        sub(parts, ci);
        const nx = parts[ci+1] || (sc[i+1] && segs(say(i+1))[0]); if (nx) TTS.prefetch(nx);
        let ok;
        if (parts[ci][0] === "﴿") {
          W.classList.add("listen"); $("adSW").classList.add("qr");
          const r = await QA.say(parts[ci], S.qr && parts.length === 1 ? [S.qr] : null);
          W.classList.remove("listen"); const sw0=$("adSW"); if (sw0) sw0.classList.remove("qr");
          if (r === null && alive && playing) await new Promise(z => setTimeout(z, Math.min(9000, Math.max(2500, parts[ci].length*75))));
          ok = r !== false;
        } else {
          W.classList.add("talk"); $("adSW").classList.add("live");
          ok = await TTS.say(parts[ci]);
          W.classList.remove("talk"); const sw=$("adSW"); if (sw) sw.classList.remove("live");
        }
        if (!ok || !alive || !playing) return;
        await new Promise(r => setTimeout(r, 260));
      }
      ci = 0; i++; keep();
      if (i < sc.length) await new Promise(r => setTimeout(r, 520));
    }
    if (alive && i >= sc.length) {
      playing = false; dots(); $("adPP").textContent = "↻"; W.classList.add("cheer"); setTimeout(()=>W.classList.remove("cheer"),1100);
      reach(l.n, 1); const d=$("adDone"); d.style.display="block"; d.classList.remove("hide"); vib(20);
    }
  }
  function pause(){ playing = false; TTS.stop(); W.classList.remove("talk"); const pp=$("adPP"); if(pp) pp.textContent = "▶"; }
  function go(k){ pause(); i = Math.max(0, Math.min(sc.length-1, k)); ci = 0; keep(); board(sc[i].b); dots(); sub(segs(say(i)), -1); run(); }
  play = { stop(){ alive = false; pause(); }, pause };
  board(sc[i].b); dots(); sub(segs(say(i)), -1);
  TTS.prefetch(segs(say(i))[0]);
  $("adGo").onclick = () => { TTS.unlock(); QA.unlock(); $("adGo").remove(); started = true; run(); };
  $("adPP").onclick = () => { if ($("adGo")) { $("adGo").remove(); started = true; } if (playing) pause(); else { if (i >= sc.length) { i = 0; ci = 0; } run(); } };
  $("adNx").onclick = () => { if ($("adGo")) $("adGo").remove(); go(i+1); };
  $("adPv").onclick = () => { if ($("adGo")) $("adGo").remove(); go(i-1); };
  $("adSp").onclick = () => { TTS.rate = TTS.rate>=1.5 ? 0.8 : +(TTS.rate+0.25).toFixed(2); $("adSp").textContent = TTS.rate+"×"; if (playing) { pause(); run(); } };
  $("adDone").onclick = () => lesson(l.n, 1);
  $("adPlanL").querySelectorAll("button").forEach(x => x.onclick = () => { if ($("adGo")) $("adGo").remove(); go(+x.dataset.j); window.scrollTo && $("adB").scrollTo({top:0, behavior:"smooth"}); });
}

/* قراءة نص طويل بالصوت (للحفظ والوزاري) */
let readBtn = null;
async function readAloud(text, btn, W){
  if (readBtn === btn) { TTS.stop(); return; }
  TTS.stop(); if (readBtn) readBtn.textContent = "🔊 اسمع";
  readBtn = btn; btn.textContent = "⏹ وقّف"; if (W) { W.classList.add("talk"); TTS.face = W; }
  const cs = segs(String(text).replace(/\.\.\.(?![^﴿]*﴾)/g,"، ").replace(/\n+/g,". "));
  for (let k = 0; k < cs.length; k++) {
    if (cs[k+1]) TTS.prefetch(cs[k+1]);
    let ok;
    if (cs[k][0] === "﴿") { if (W) W.classList.remove("talk"); const r = await QA.say(cs[k]); ok = r !== false; if (W && readBtn === btn) W.classList.add("talk"); }
    else ok = await TTS.say(cs[k]);
    if (!ok || readBtn !== btn) break;
  }
  if (W) W.classList.remove("talk");
  if (readBtn === btn) { btn.textContent = "🔊 اسمع"; readBtn = null; }
}

/* الخطوة ٢: احفظ — الآيات بصوت القارئ، والأحاديث بصوت الأستاذ */
function hifz(l){
  const H = wqOf(l.n).filter(isHifz), qH = H.filter(x => /﴿/.test(x.a)), dH = H.filter(x => !/﴿/.test(x.a));
  let h = '<div class="adTip">'+tch("")+'<div class="bub">'+(l.qr
      ? 'هاي <b>الآيات المطلوبة للحفظ</b> بصوت القارئ مشاري العفاسي 🎧 دوس على أي آية تنسمع، أو «اسمع الكل». عيدها وراه، وبعدين دوس «خفّي» وسمّع لنفسك.'
      : dH.length ? 'هذا <b>النص المطلوب للحفظ</b> من الملزمة. دوس 🔊 وأني أقرالك، وعيده وياي لحد ما تحفظه.'
      : 'هذا الدرس <b>ما بيه حفظ آيات أو حديث</b> 👌 ركّز على أسئلة الوزاري، هي المهمة.')+'</div></div>';
  if (l.qr) {
    h += '<div class="qBox" id="qBox"><div class="qHd"><b>سورة '+esc(l.qr.nm)+' · الآيات '+arN(l.qr.a)+' – '+arN(l.qr.b)+'</b><div class="qBt">'
      + '<button type="button" id="qAll">▶ اسمع الكل</button><button type="button" id="qRep">🔁 مرة</button><button type="button" id="qHide">🙈 خفّي</button></div></div><div class="qAys" id="qAys"></div>'
      + '<div class="qNote">النص بالرسم العثماني، والتلاوة بصوت الشيخ مشاري العفاسي.</div></div>';
    qH.forEach(x => {
      h += '<div class="adC"><div class="q"><span class="i">📝</span><span>'+esc(x.q)+'</span></div><div class="a vrs qf">'+esc(String(x.a).replace(/\s*۝\s*/g," ۝ "))+'</div><div class="f">'+(x.k?'<span class="tg hot">🎯 '+esc(x.k)+'</span>':'')+'<span class="sp"></span><span class="tg">هيچ يجي بالامتحان</span></div></div>';
    });
  }
  dH.forEach((x,j) => {
    h += '<div class="adC open"><div class="q"><span class="i">📜</span><span>'+esc(x.q)+'</span></div><div class="a vrs">'+esc(x.a)+'</div><div class="f"><span class="sp"></span><button type="button" class="ab" data-j="'+j+'">🔊 اسمع</button></div></div>';
  });
  h += '<button type="button" class="adNext" id="adNx2">يلا للوزاري ←</button>';
  const b = body(h), W = b.querySelector(".adTip .tchW");
  b.querySelectorAll(".adC .q").forEach(q => { if (!q.closest(".open")) q.onclick = () => q.parentNode.classList.toggle("open"); });
  b.querySelectorAll(".ab[data-j]").forEach(x => x.onclick = () => readAloud(dH[+x.dataset.j].a, x, W));
  let rep = 1, hid = false, busy = false;
  function draw(){
    const box = $("qAys"); if (!box) return;
    let t = "";
    for (let a = l.qr.a; a <= l.qr.b; a++) t += '<button type="button" class="qAy" data-a="'+a+'"><span class="tx">'+esc(qtxt(l.qr.s,a)||"…")+'</span> <span class="no">﴿'+arN(a)+'﴾</span></button>';
    box.innerHTML = t;
    box.querySelectorAll(".qAy").forEach(x => x.onclick = () => { if (hid && !x.classList.contains("rv")) { x.classList.add("rv"); return; } playFrom(+x.dataset.a, +x.dataset.a); });
  }
  async function playFrom(a, b2){
    TTS.stop(); QA.unlock(); busy = true; $("qAll").textContent = "⏹ وقّف";
    const refs = []; for (let k = a; k <= b2; k++) for (let r = 0; r < rep; r++) refs.push([l.qr.s, k]);
    const r = await QA.playRefs(refs, ref => { b.querySelectorAll(".qAy").forEach(x => x.classList.toggle("on", +x.dataset.a === ref[1])); const el = b.querySelector('.qAy[data-a="'+ref[1]+'"]'); if (el && el.scrollIntoView) el.scrollIntoView({block:"nearest", behavior:"smooth"}); });
    b.querySelectorAll(".qAy.on").forEach(x => x.classList.remove("on"));
    busy = false; const qa = $("qAll"); if (qa) qa.textContent = "▶ اسمع الكل";
    if (r === null) { try { window.toast && toast("تعذّر تشغيل التلاوة، تأكد من الإنترنت"); } catch(e){} }
  }
  if (l.qr) {
    draw(); qLoad(l.qr.s, l.qr.a, l.qr.b).then(() => { if ($("qAys")) draw(); });
    $("qAll").onclick = () => { if (busy) { QA.stop(); return; } playFrom(l.qr.a, l.qr.b); };
    $("qRep").onclick = e => { rep = rep === 1 ? 3 : rep === 3 ? 5 : 1; e.currentTarget.textContent = "🔁 "+(rep===1?"مرة":rep+" مرات"); };
    $("qHide").onclick = e => { hid = !hid; $("qBox").classList.toggle("hid", hid); b.querySelectorAll(".qAy.rv").forEach(x => x.classList.remove("rv")); e.currentTarget.textContent = hid ? "👁 بيّن" : "🙈 خفّي"; };
  }
  play = { stop(){ TTS.stop(); QA.stop(); }, pause(){ TTS.stop(); QA.stop(); } };
  $("adNx2").onclick = () => { reach(l.n, 2); lesson(l.n, 2); };
  reach(l.n, 1);
}

/* الخطوة ٣: الوزاري */
function wazari(l){
  const all = wqOf(l.n).map((x,j)=>({x,j})).filter(o => !isHifz(o.x)), p = LP(l.n);
  p.wq = p.wq || [];
  const cnt = () => all.filter(o => p.wq.includes(o.j)).length;
  let h = '<div class="adTip">'+tch("")+'<div class="bub">هاي <b>الأسئلة اللي تجي بالوزاري</b> من هذا الدرس 🎯 دوس على السؤال يطلعلك الجواب من الملزمة، وإذا حفظته أشّر عليه.</div></div>'
    + '<div class="adPr"><span>حفظت</span><span id="adCnt">'+cnt()+' من '+all.length+'</span></div><div class="adBar"><i id="adCntB" style="width:'+Math.round(cnt()/Math.max(1,all.length)*100)+'%"></i></div>';
  all.forEach((o,k) => {
    const d = p.wq.includes(o.j);
    h += '<div class="adC'+(d?" done":"")+'" data-j="'+o.j+'"><div class="q"><span class="i">'+(k+1)+'</span><span>'+esc(o.x.q)+'</span></div><div class="a">'+esc(cleanA(o.x.a))+'</div><div class="f">'+tagsOf(o.x).map(t=>'<span class="tg '+t[1]+'">'+t[0]+'</span>').join("")+'<span class="sp"></span><button type="button" class="ab rd">🔊 اسمع</button><button type="button" class="ab mk'+(d?" ok":"")+'">'+(d?"حفظته ✓":"حفظته؟")+'</button></div></div>';
  });
  h += '<button type="button" class="adNext" id="adNx3">اختبرني ←</button>';
  const b = body(h), W = b.querySelector(".adTip .tchW");
  b.querySelectorAll(".adC[data-j]").forEach(c => {
    const j = +c.dataset.j, o = all.find(z => z.j===j);
    c.querySelector(".q").onclick = () => c.classList.toggle("open");
    c.querySelector(".rd").onclick = e => { c.classList.add("open"); readAloud(cleanA(o.x.a), e.currentTarget, W); };
    c.querySelector(".mk").onclick = e => {
      const i = p.wq.indexOf(j); if (i>=0) p.wq.splice(i,1); else { p.wq.push(j); vib(12); }
      save(); const d = i < 0; c.classList.toggle("done", d); e.currentTarget.classList.toggle("ok", d); e.currentTarget.textContent = d?"حفظته ✓":"حفظته؟";
      $("adCnt").textContent = cnt()+" من "+all.length; $("adCntB").style.width = Math.round(cnt()/Math.max(1,all.length)*100)+"%";
    };
  });
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
  $("adNx3").onclick = () => { reach(l.n, 3); lesson(l.n, 3); };
  reach(l.n, 2);
}

/* الخطوة ٤: اختبار */
function quiz(l){
  const Q = quizOf(l.n).slice(0,10).map(q => { const o = q.o.map((t,i)=>({t,ok:i===q.a})); for (let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } return {q:q.q,o,e:q.e}; });
  let k = 0, score = 0;
  if (!Q.length) { body('<div class="adTip">'+tch("")+'<div class="bub">الاختبار مال هذا الدرس بعده ما جاهز.</div></div>'); return; }
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
  const praise = ["أحسنت!","ممتاز، صح!","برافو عليك!","جواب صحيح!","عاشت إيدك!"];
  function show(){
    const q = Q[k];
    const b = body('<div class="adTip">'+tch("")+'<div class="bub" id="adSay">'+(k===0?"يلا نشوف شكد فهمت 💪 ركّز زين.":"السؤال الجاي…")+'</div></div>'
      + '<div class="adQ"><div class="h"><span>السؤال '+(k+1)+' / '+Q.length+'</span><span>✅ '+score+' صح</span></div><div class="qq">'+esc(q.q)+'</div>'
      + q.o.map((o,i)=>'<button type="button" class="op" data-i="'+i+'">'+esc(o.t)+'</button>').join("") + '<div id="adEx"></div></div>'
      + '<button type="button" class="adNext" id="adQn" style="display:none">'+(k+1<Q.length?"السؤال الجاي ←":"شوف نتيجتك ←")+'</button>');
    const W = b.querySelector(".adTip .tchW");
    b.querySelectorAll(".op").forEach(btn => btn.onclick = () => {
      if (b.querySelector(".op.ok,.op.no")) return;
      const o = q.o[+btn.dataset.i], right = q.o.find(z=>z.ok);
      b.querySelectorAll(".op").forEach(x => { if (q.o[+x.dataset.i].ok) x.classList.add("ok"); });
      let say;
      if (o.ok) { score++; vib(15); say = praise[Math.floor(Math.random()*praise.length)]; W.classList.add("cheer"); setTimeout(()=>W.classList.remove("cheer"),1000); }
      else { btn.classList.add("no"); vib([30,40,30]); say = "لا، الجواب الصحيح: "+right.t; }
      $("adSay").textContent = say;
      if (q.e) $("adEx").innerHTML = '<div class="ex">💡 '+esc(q.e)+'</div>';
      $("adQn").style.display = "block";
      W.classList.add("talk"); TTS.face = W; TTS.say(say).then(()=>W.classList.remove("talk"));
    });
    $("adQn").onclick = () => { TTS.stop(); k++; if (k < Q.length) show(); else end(); };
  }
  function end(){
    const p = LP(l.n); p.sc = Math.max(p.sc, score); p.s = Math.max(p.s||0, 3); save();
    const L = LESSONS(), nx = L.find(x => x.n === l.n+1);
    const msg = score>=9 ? "ممتاز! إنت جاهز للوزاري بهذا الدرس 🏆" : score>=7 ? "زين جداً! راجع الأسئلة اللي غلطت بيها وتصير كامل 💪" : score>=5 ? "مو بطال، بس ارجع للوزاري وراجعه مرة ثانية." : "لا تزعل، ارجع اسمع الشرح مرة ثانية وراح تفرق وياك.";
    const b = body('<div class="adRes">'+tch(score>=7?"cheer":"")+'<div class="big">'+score+'/10</div><div class="adTip" style="justify-content:center"><div class="bub" style="border-radius:18px;text-align:center">'+msg+'</div></div></div>'
      + (nx ? '<button type="button" class="adNext" id="adNl">الدرس الجاي: '+esc(nx.sh)+' ←</button>' : '<button type="button" class="adNext" id="adNl">🎉 خلصت كل دروس الإسلامية! رجوع للقائمة</button>')
      + '<button type="button" class="adNext alt" id="adRq">عيد الاختبار</button>');
    const W = b.querySelector(".tchW"); W.classList.add("talk"); TTS.face = W; TTS.say(msg.replace(/[^؀-ۿ\s،!.]/g,"")).then(()=>W.classList.remove("talk"));
    $("adNl").onclick = () => nx ? lesson(nx.n, 0) : history.back();
    $("adRq").onclick = () => quiz(l);
    try { window.toast && toast("🎯 نتيجتك "+score+"/10 بدرس "+l.sh); } catch(e){}
  }
  show();
}

/* ---------------- فتح القسم ---------------- */
window.addEventListener("popstate", () => { if (!pg) return; stopAll(); if (cur) { cur = 0; home(); } else close(); });
window.ISL = {
  isOpen:false,
  open(){
    if (this.isOpen) return;
    this.isOpen = true; TTS.init(); TTS.info(); mount(); qFont(); try{ qFallback(); }catch(e){} QA.load().catch(()=>{});
    document.addEventListener("visibilitychange", onVis);
    try{ history.pushState({ad:1}, ""); }catch(e){}
    home();
  },
  close, back,
  _tts: TTS,
  _det: n => detailScenes(n), _qa: QA, _segs: t => segs(t)
};
})();
