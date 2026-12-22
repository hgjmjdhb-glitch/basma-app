/* ====== ادرس ويا أستاذ بصمة — محرك موحّد للأدب والإسلامية ======
   شرح بالصوت (لهجة عراقية)، الآيات بتلاوة القارئ مشاري العفاسي فقط (ما تنقرا بالصوت الآلي)،
   الحفظ، الوزاري، والاختبارات مربوطة بتبويب الاختبارات. التقدّم ينحفظ بالجهاز. */
(function(){
"use strict";
if (window.STUDY) return;
const $ = id => document.getElementById(id);
const esc = s => String(s==null?"":s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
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
const SILENT = "data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAHAAADkQBQUFBQUFBQUFBQUFBQUG1tbW1tbW1tbW1tbW1tioqKioqKioqKioqKioqoqKioqKioqKioqKioqKjFxcXFxcXFxcXFxcXFxeLi4uLi4uLi4uLi4uLi//////////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJANpAAAAAAAAA5G5oLCCAAAAAAD/+xDEAAPAAAGkAAAAIAAANIAAAARMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVf/7EsQpg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EMRTg8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sSxH0DwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQxKcDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xLE0IPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xDE1gPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";
const TTS = {
  mode:"", ok:false, voice:null, rate:1, seq:0, timer:null,
  cloud:true, cloudFail:0, err:"", au:null, ac:null, an:null, buf:null, face:null, raf:0, blobs:new Map(),
  unlock(){
    try {
      if (!this.au) { this.au = new Audio(); this.au.preload = "auto"; this.au.setAttribute("playsinline",""); }
      if (!this.au.src) { this.au.src = SILENT; this.au.muted = true; const p = this.au.play(); const um = () => { try{ this.au.muted = false; }catch(e){} }; if (p && p.then) p.then(()=>setTimeout(um,250),um); else setTimeout(um,250); }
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
  // رسالة واضحة إذا الصوت ما اشتغل، وتنشال أول ما يرجع يشتغل
  hint(){ const h = document.getElementById("stNoV"); if (!h) return;
    const bad = !(this.ok && !this.natFail) && (!!this.err || !this.useCloud());
    h.style.display = bad ? "" : "none";
    if (bad) h.innerHTML = '🔇 الصوت ما اشتغل'+(this.err ? ' <small style="opacity:.7">('+this.err+')</small>' : '')+'<br>تأكد من النت ودوس ▶ حتى نجرب مرة ثانية. لحد ذاك الشرح يمشي مكتوب.'; },
  retry(){ if (this.cloudFail >= 3) { this.cloudFail = 0; this.err = ""; } this.hint(); },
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
  // طرق تشغيل الصوت: blob ← الرابط مباشرة ← data:  (بعض أجهزة أندرويد ما تشغّل blob وتطلع NotSupportedError)
  srcMode: (function(){ try{ return +localStorage.getItem("basma_tts_src")||0; }catch(e){ return 0; } })(),
  async srcFor(text, m){
    if (m === 1) return this.url(text);
    const u = await this.fetchBlob(text);
    if (m === 0) return u;
    const b = await fetch(u).then(r => r.blob());
    return await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
  },
  async sayCloud(text, id){
    for (let m = this.srcMode; m < 3; m++) {
      const u = await this.srcFor(text, m);
      if (id !== this.seq) return false;
      const r = await new Promise(res => {
        const a = this.au; let fin = false;
        const end = ok => { if (fin) return; fin = true; a.onended = a.onerror = null; this.lip(false); res(ok); };
        a.onended = () => end(id === this.seq);
        a.onerror = () => { this.err = "تشغيل الصوت"+(a.error&&a.error.code?" ("+a.error.code+")":""); end("bad"); };
        try{ if (m === 1) a.crossOrigin = "anonymous"; else a.removeAttribute("crossorigin"); }catch(e){}
        a.src = u; a.muted = false; a.playbackRate = this.rate; try{ a.preservesPitch = true; }catch(e){}
        const p = a.play(); if (p && p.catch) p.catch(e => { this.err = "الجهاز منع تشغيل الصوت"+(e&&e.name?" ("+e.name+")":""); end(e && e.name === "NotAllowedError" ? null : "bad"); });
        this.lip(true);
        this._end = end;
      });
      if (r === "bad") { if (id !== this.seq) return false; continue; }   // جرّب الطريقة الجاية
      if (r && m !== this.srcMode) { this.srcMode = m; try{ localStorage.setItem("basma_tts_src", String(m)); }catch(e){} }
      if (r === null) this.cloudFail++;
      return r;
    }
    this.cloudFail++; return null;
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
      return this.sayCloud(text, id).then(r => { if (r === null) { this.hint(); return this.seq === id ? this.sayLocal(text, ++this.seq) : false; } if (r) { this.cloudFail = 0; this.err = ""; this.hint(); } return r; })
        .catch(e => { this.cloudFail++; this.err = navigator.onLine === false ? "لا يوجد اتصال بالإنترنت" : "تعذّر الاتصال بالخادم"; this.hint(); return this.seq === id ? this.sayLocal(text, ++this.seq) : false; });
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
const arN = n => String(n).replace(/\d/g, d => d);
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
    C.wq(L).forEach((x, j) => {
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
  l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Amiri+Quran&display=swap"; document.head.appendChild(l);
}
const QA = {
  au:null, seq:0, idx:null, idxP:null, _fin:null,
  unlock(){
    try {
      if (!this.au) { this.au = new Audio(); this.au.preload = "auto"; this.au.setAttribute("playsinline",""); }
      if (!this.au.src) { this.au.src = SILENT; this.au.muted = true; const p = this.au.play(); const um = () => { try{ this.au.muted = false; }catch(e){} }; if (p && p.then) p.then(()=>setTimeout(um,250),um); else setTimeout(um,250); }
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
        au.src = L[k++]; au.muted = false; au.playbackRate = 1;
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
      au.src = url; au.muted = false; au.playbackRate = 1;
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

/* ================= المواد ================= */
const UNITS = ["","الأولى","الثانية","الثالثة","الرابعة","الخامسة"];
const SUBJECTS = {
  adab: {
    id:"adab", ls:"basma_adab", subj:"اللغة العربية", name:"الأدب", trip:"رحلة الأدب",
    desc:"من مدرسة الإحياء لحد السيرة: كل شاعر وكل نص، شرح بالصوت، والحفظ، والوزاري، واختبارات.",
    L:() => window.ADAB_L || [],
    wq:l => (((window.WQ||{})["اللغة العربية"]||{})["أدب:"+l.n]) || [],
    exam:l => [["أدب", l.n]],
    isHifz:x => /للحفظ|معاني المفردات/.test(x.q),
    ex:(l,i) => ((window.ADAB_EX||{})[l.n]||{})[i] || "",
    ovIq:(l,j) => ((window.ADAB_IQ||{})[l.n]||[])[j] || "",
    group:l => l.n <= 10 ? ["الشعر الحديث","✒️"] : ["المسرح والنثر","📜"],
    kind:l => l.n === 11 ? ["🎭","مسرحية"] : l.n >= 12 ? ["📜","نثر"] : ["✒️","شعر"]
  },
  isl: {
    id:"isl", ls:"basma_isl", subj:"التربية الإسلامية", name:"الإسلامية", trip:"رحلة الإسلامية",
    desc:"الوحدات الخمس وأحكام التلاوة: كل آية بصوت القارئ ومعناها، وكل سؤال بالملزمة مشروح، والوزاري، والاختبارات.",
    L:() => window.ISL_L || [],
    wq:l => { const B = ((window.WQ||{})["التربية الإسلامية"])||{}; return [].concat(...(l.k||[]).map(k => B[k] || [])); },
    exam:l => l.qz || [],
    isHifz:x => /^\s*(اكتب|أكمل)[^؟]*(سورة|الحديث|حديث)/.test(x.q) || /اكتب الآي/.test(x.q),
    ex:(l,i) => ((window.ISL_EX||{})[l.n]||{})[i] || "",
    ovIq:(l,j) => (l.sc[j]||{}).iq || "",
    group:l => { const k = (l.k||[""])[0]; if (/^تلاوة/.test(k)) return ["أحكام التلاوة","🎙️"]; const u = +k.split(":")[0]; return ["الوحدة "+UNITS[u], arN(u)]; },
    kind:l => { const k = (l.k||[""])[0]; if (/^تلاوة/.test(k)) return ["🎙️","تلاوة"]; return [["📖","سورة"],["⛰️","قصة قرآنية"],["💬","حديث شريف"],["🧭","بحث"],["💎","تهذيب"]][(+k.split(":")[1]||1)-1]; }
  }
};
let C = SUBJECTS.isl, P = { L:{} };
const loadP = () => { try { P = JSON.parse(localStorage.getItem(C.ls)||"null") || {}; } catch(e){ P = {}; } P.L = P.L || {}; };
const save = () => { try { localStorage.setItem(C.ls, JSON.stringify(P)); } catch(e){} };
const LP = n => (P.L[n] = P.L[n] || { s:0, sc:-1, wq:[] });
const LESSONS = () => C.L();
const LOF = n => LESSONS().find(x => x.n === n) || {};
const wqOf = n => C.wq(LOF(n));

/* حالة الدرس من الاختبارات الحقيقية بتبويب الاختبارات */
function exInfo(l){ return (C.exam(l)||[]).map(([g,t]) => { try { return window.basmaExamInfo ? window.basmaExamInfo(C.subj, g, t) : null; } catch(e){ return null; } }).filter(Boolean); }
function isDone(l){ const p = P.L[l.n] || {}; if (p.sc >= 0) return true; return exInfo(l).some(x => x.best); }
function quizOf(l){
  let out = [];
  (C.exam(l)||[]).forEach(([g,t]) => { const S = (window.QBANK||[]).find(s => s.subject===C.subj); const CH = S && S.chapters.find(c => String(c.g)===String(g)); const T = CH && CH.topics[t-1]; if (T) out = out.concat(T.qs); });
  for (let i = out.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [out[i],out[j]] = [out[j],out[i]]; }
  return out;
}
function tagsOf(x){
  const t = [], s = x.q+" "+x.a;
  if (x.k && /وزاري/.test(x.k)) t.push(["🎯 "+x.k,"hot"]);
  if (/مرشح/.test(s)) t.push(["⭐ مرشح","hot"]);
  if (/علل|لماذا/.test(x.q)) t.push(["علّل",""]);
  if (/عرف|عرّف|ما المقصود|ماذا توحي|ما تعريف/.test(x.q)) t.push(["تعريف",""]);
  if (/وازن|الفرق|قارن/.test(x.q)) t.push(["موازنة",""]);
  return t.slice(0,2);
}
const cleanA = a => String(a).replace(/\s*\(?(علل|تصلح كتعريف)\s*\/\s*مرشح[^)]*\)?/g, "").trim();
const LEADS_IQ = ["هسة سؤال مهم:", "زين، وهسة:", "ركّز وياي بهاي:", "شوف هاي النقطة:", "خلّي نفهمها سوة:", "انتبه لهاي:"];
const ANS_IQ = ["الجواب:", "وجوابها:", "والجواب ببساطة:", "شوف الجواب:"];
const END_IQ = ["", " فهمتها؟ زين، نكمل.", "", " سهلة، صح؟ خلّي نكمل."];
/* انتقال واضح بين مراحل الدرس، مثل شرح نشاطات الفيزياء */
const STAGE_IQ = { "الشرح الكامل من الملزمة":"زين، خلصنا الفكرة. هسة نمر على أسئلة الملزمة وحدة وحدة، وأشرحلك كل جواب بطريقة سهلة.", "أسئلة الملزمة وشرحها":"زين، خلصنا الفكرة. هسة نمر على أسئلة الملزمة وحدة وحدة، وأشرحلك كل جواب بطريقة سهلة.", "الحفظ":"وهسة وصلنا لمرحلة الحفظ، ركّز وياي زين." };
const LEADS_MS = ["لننتقل الآن إلى:", "والسؤال التالي:", "ركز معي في هذه النقطة:", "وهذه تأتي في الوزاري:", "لنفهم هذه النقطة:"];
function shortQ(q){
  let t = String(q).split(/\s+أو\s*[:–-]|\s*\/\s*/)[0].replace(/^\s*(لماذا|ناقش|علل)\s*(أو|–|-)\s*/,"").trim();
  if (t.length <= 110) return t;
  const m = t.match(/^([^﴿]*)(﴿[^﴾]*﴾?)([\s\S]*)$/);
  if (m) { const af = m[3].trim(); return (m[1]+m[2]+(m[2].endsWith("﴾")?"":"﴾")+" "+(af.length > 100 ? af.slice(0,98)+"…" : af)).trim(); }
  return t.slice(0,108)+"…";
}
const sayA = a => cleanA(a).replace(/فائدة(\s*للإطلاع)?\s*:/g, "ومعلومة:").replace(/\s*\/\s*/g, "، ").replace(/\[|\]/g,"").replace(/\s+/g," ").trim();
function expandA(a, prev){
  return String(a).replace(/([^.\n…]{0,60}?)\s*(?:\.{2,3}|…)\s*إلى\s*(?:\.{2,3}|…)\s*([^.\n…]{0,60})/g, (m, x, y) => {
    const xw = x.trim().split(/\s+/).filter(Boolean), Y = y.trim().replace(/[.،]+$/,"").slice(-18);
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

/* ================= رموز المواضيع (رسم خطّي) ================= */
const SYM = {
  quill:'<path d="M20 3c-6 1-11 6-13 13l-1 5 4-1c7-2 11-8 10-17z"/><path d="M6 21l7-8M10 10h4M12 7h4"/>',
  gazelle:'<path d="M8 3c0 3 1 5 3 6M14 3c0 3-1 5-3 6"/><path d="M7 2c-1 2 0 3 1 3M15 2c1 2 0 3-1 3"/><path d="M8 12c0-2 1-3 3-3s3 1 3 3l-1 5c-.3 2-1.2 3-2 3s-1.7-1-2-3z"/><circle cx="9.8" cy="12.5" r=".6" fill="currentColor"/><circle cx="12.2" cy="12.5" r=".6" fill="currentColor"/><path d="M6 9l2 2M16 9l-2 2"/>',
  swordpen:'<path d="M4 20L16 8l2-4 2 2-4 2L4 20z"/><path d="M6 16l2 2"/><path d="M20 20c-2-6-6-10-12-13l-2 1 1 2c6 2 9 6 11 11z"/><path d="M8 7l-2 1"/>',
  tear:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/><path d="M17 17c0 1.2-.8 2.2-1.8 2.2s-1.8-1-1.8-2.2 1.8-3.4 1.8-3.4 1.8 2.2 1.8 3.4z"/>',
  dome:'<path d="M12 2v3M10.5 3.5h3"/><path d="M5 14c0-5 3-8 7-8s7 3 7 8z"/><path d="M4 14h16v3H4zM6 17v4M18 17v4M10 21v-3a2 2 0 0 1 4 0v3M3 21h18"/>',
  closedeye:'<path d="M3 12c3 3 6 4 9 4s6-1 9-4"/><path d="M6 15l-1.5 2M12 16v2.5M18 15l1.5 2"/><path d="M6 4l.6 1.4L8 6l-1.4.6L6 8l-.6-1.4L4 6l1.4-.6zM17 3l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5zM12 6l.4.8.8.4-.8.4-.4.8-.4-.8-.8-.4.8-.4z"/>',
  rain:'<path d="M7 14a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 7.5 3.3 3.3 0 0 1 17.5 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  vision:'<circle cx="12" cy="12" r="3.2"/><path d="M3 12s3.5-5.5 9-5.5S21 12 21 12s-3.5 5.5-9 5.5S3 12 3 12z"/><path d="M12 2v2M12 20v2M4 4l1.5 1.5M18.5 18.5L20 20M20 4l-1.5 1.5M5.5 18.5L4 20"/>',
  wings:'<circle cx="12" cy="7" r="3"/><path d="M12 12c-2-2-6-2-9 0 2 1 3 3 3 5 2-1 4-2 6-5zM12 12c2-2 6-2 9 0-2 1-3 3-3 5-2-1-4-2-6-5z"/><path d="M12 12v9"/>',
  olive:'<path d="M5 20C9 15 13 10 20 4"/><path d="M9 15c-3 0-4-2-4-3 2 0 4 1 4 3zM12 11c0-3 2-4 3-4 0 2-1 4-3 4zM14 9c3 1 4 3 4 4-2 0-4-1-4-4zM9 15c1 2 3 3 4 3 0-2-1-3-4-3z"/><ellipse cx="16.5" cy="13.5" rx="1.2" ry="1.6"/>',
  masks:'<path d="M3 4c3 1.5 6 1.5 9 0v6c0 3-2 5-4.5 5S3 13 3 10z"/><path d="M5.5 8h1.4M8.6 8H10M5.8 11c1 .8 2.4.8 3.4 0"/><path d="M13 9c3 1.5 6 1.5 8 0v6c0 3-2 5-4.5 5S13 18 13 15"/><path d="M15.2 13h1.3M18 13h1.3M15.6 17c.9-.8 2.3-.8 3.2 0"/>',
  podium:'<rect x="9" y="2" width="6" height="9" rx="3"/><path d="M6 9a6 6 0 0 0 12 0M12 15v2"/><path d="M5 17h14l-1.5 5h-11z"/>',
  door:'<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17"/><path d="M8 21V6h8v15"/><circle cx="14" cy="13.5" r=".8" fill="currentColor"/><path d="M3 21h18"/>',
  book:'<path d="M2 5c3-1 6-1 10 1v14c-4-2-7-2-10-1z"/><path d="M22 5c-3-1-6-1-10 1v14c4-2 7-2 10-1z"/><path d="M5 9h4M5 12h4M15 9h4M15 12h4"/>',
  paper:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h4"/><rect x="13" y="11" width="4" height="5" rx=".6"/>',
  days:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M8 14h2M12 14h2M16 14h0M8 17h2M12 17h2"/>',
  rehal:'<path d="M12 6c-2-1.5-5-2-8-1v11c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1z"/><path d="M12 6v11"/><path d="M5 20l14-3M19 20L5 17"/>',
  cave:'<path d="M2 20c1-8 5-14 10-14s9 6 10 14z"/><path d="M8 20c0-4 1.8-7 4-7s4 3 4 7"/><path d="M17 3.5a2.2 2.2 0 1 0 2.5 2.8A2.7 2.7 0 0 1 17 3.5z"/>',
  hands:'<path d="M3 12l4-4 4 2 3-2 3 1 4 3"/><path d="M7 8l-4 8 4 3 3-1M21 12l-3 5-4 2-3-1"/><path d="M10 14l2 2M12 12l3 3M14 11l2 2"/>',
  family:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 17.5s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6z"/>',
  flame:'<path d="M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 1 4 3 4 6 1-1 1-2 1-3 2 2 4 4 4 7 0 4-2 7-6 7z"/><path d="M12 21c-1.8 0-3-1.3-3-3 0-2 2-3 2-5 1.5 1 3 2.5 3 5 0 1.7-.8 3-2 3z"/>',
  palm:'<path d="M12 22c0-5 .5-9 1-12"/><path d="M13 10c-1-3-4-4-8-3 2 0 5 1 6 4M13 10c1-3 4-4 8-3-2 0-5 1-6 4M13 10c-3-1-6 0-7 3M13 10c3-1 6 0 7 3M13 10c0-3-1-5-3-7"/><circle cx="11.5" cy="12" r=".9"/><circle cx="14" cy="12.3" r=".9"/><path d="M7 22h10"/>',
  shade:'<path d="M3 11a9 9 0 0 1 18 0z"/><path d="M12 11v8a2 2 0 0 1-4 0"/><path d="M12 2v1"/>',
  rings:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M13 5l2-2 2 2-2 2z"/>',
  axe:'<path d="M4 20L15 9"/><path d="M13 5c2-2 5-2 7 0l-5 5c-2-2-2-3-2-5z"/><path d="M3 21h4"/>',
  ship:'<path d="M3 15h18l-3 5H6z"/><path d="M12 3v12M12 4l6 9h-6M12 6l-5 7h5"/><path d="M2 21c2 0 2-1 4-1s2 1 4 1"/>',
  check:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v2h6V3"/><path d="M8 11l1.5 1.5L12 10M8 16l1.5 1.5L12 15M14 11.5h2M14 16.5h2"/>',
  coins:'<ellipse cx="9" cy="7" rx="6" ry="2.5"/><path d="M3 7v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/><path d="M9 13.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4c0-1.4-2.7-2.5-6-2.5"/><path d="M9 17.5c0 1.4 2.7 2.5 6 2.5"/>',
  shield:'<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  scales:'<path d="M12 3v18M7 21h10M4 6h16"/><path d="M6 6l-3 7c0 1.7 1.3 3 3 3s3-1.3 3-3zM18 6l-3 7c0 1.7 1.3 3 3 3s3-1.3 3-3z"/>',
  banner:'<path d="M5 21V3"/><path d="M5 4h13l-3 4 3 4H5"/><path d="M10 7.2l.6 1.2 1.3.2-1 .9.3 1.3-1.2-.6-1.2.6.3-1.3-1-.9 1.3-.2z"/>',
  columns:'<path d="M3 9l9-6 9 6z"/><path d="M5 9v9M9.7 9v9M14.3 9v9M19 9v9M3 21h18M4 18h16"/>',
  crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z"/><path d="M5 21h14"/>',
  lens:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/><path d="M8.6 8.6a2.6 2.6 0 0 1 4.6 1.4c0 1.6-2.2 1.9-2.2 3.2M11 15.2v.2"/>',
  heart:'<path d="M12 20s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15.4 12 20 12 20z"/><path d="M18 3l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z"/>',
  dove:'<path d="M3 13c4 0 6-2 8-5 1 3 1 5-1 7 3 0 6-2 8-5 1-2 3-3 4-3l-2 2c0 6-5 9-10 9-3 0-5-1-7-3l3-1c-2 0-3-.5-3-1z"/><circle cx="17.5" cy="7.8" r=".6" fill="currentColor"/>',
  chest:'<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="M3 12h18M5 9c0-3 3-5 7-5s7 2 7 5"/><rect x="10.5" y="11" width="3" height="3.5" rx=".6"/>',
  tajweed:'<path d="M5 14c0 3 3 5 7 5s7-2 7-5"/><circle cx="12" cy="8" r="1.2" fill="currentColor"/><path d="M2 10v4M22 10v4M4.5 8.5v7M19.5 8.5v7"/>'
};
const SYM_ADAB = { 1:"quill", 2:"gazelle", 3:"swordpen", 4:"tear", 5:"dome", 6:"closedeye", 7:"rain", 8:"vision", 9:"wings", 10:"olive", 11:"masks", 12:"podium", 13:"door", 14:"book", 15:"paper", 16:"days" };
const SYM_ISL = { 1:"rehal", 2:"cave", 3:"hands", 4:"family", 5:"flame", 6:"rehal", 7:"palm", 8:"shade", 9:"rings", 10:"axe", 11:"rehal", 12:"ship", 13:"check", 14:"coins", 15:"shield", 16:"rehal", 17:"scales", 18:"banner", 19:"columns", 20:"crown", 21:"rehal", 22:"lens", 23:"heart", 24:"dove", 25:"chest", 26:"tajweed" };
function sym(l, cls){
  const k = (C.id === "adab" ? SYM_ADAB : SYM_ISL)[l.n], p = SYM[k];
  if (!p) return C.kind(l)[0];
  return '<svg class="'+(cls||"sym")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
/* إلقاء القصائد (يوتيوب) — درس الأدب: [المعرّف، اسم الإلقاء] */
const ADAB_YT = {
  2:[["q2JtHNX0_M8","إلقاء من منهج السادس"],["1nYDBTsQ3pg","أداء الأستاذ هشام المعموري"]],
  3:[["ZTwpEh6LMRw","بصوت أسعد الموسوي"],["nkOq98Nah2g","إلقاء ثاني"]],
  4:[["LCwRl1gn42w","بصوت أسعد الموسوي"],["M6ud0zFRYME","إلقاء بدون موسيقى"]],
  5:[["TAP8mNaiMmQ","آمنت بالحسين"],["rdIUODcXP6U","عينية الجواهري"]],
  6:[["Qg6doQ9vNQA","بصوت أسعد الموسوي"],["LSShqKA3F8g","أداء الأستاذ هشام المعموري"]],
  7:[["J1TeJnoOEeU","بصوت أسعد الموسوي"],["FzBOZjPS6Sg","إلقاء ثاني"]],
  8:[["UZyFllyTKXI","بصوت الشاعر أدونيس نفسه"],["cfEcBks8-qM","بصوت أسعد الموسوي"]],
  9:[["lEyZouhE9C8","بصوت أسعد الموسوي"],["uwsQIkzacBA","أداء الأستاذ هشام المعموري"]],
  10:[["TUNzMuLIAps","يوميات جرح فلسطيني"],["pQzgfgTjBgk","أداء الأستاذ هشام المعموري"]],
  11:[["Z-VIX-4FJhE","بصوت أسعد الموسوي"],["HD87ZVwtfmM","إلقاء ثاني"]]
};
/* مشغّل يوتيوب صغير: يرجّع Promise تخلص من ينتهي الفيديو */
const YT = {
  api:null,
  load(){
    if (this.api) return this.api;
    return this.api = new Promise((res, rej) => {
      if (window.YT && window.YT.Player) return res(window.YT);
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { try { prev && prev(); } catch(e){} res(window.YT); };
      const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { this.api = null; rej(); };
      document.head.appendChild(s); setTimeout(() => { if (!(window.YT && window.YT.Player)) rej(); }, 9000);
    });
  },
  cur:null, fin:null,
  play(el, id){
    this.stop();
    return new Promise(res => {
      this.fin = v => { if (!this.fin) return; this.fin = null; res(v); };
      const fallback = () => { el.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0&playsinline=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen></iframe>'; };
      this.load().then(Y => {
        if (!this.fin) return;
        const d = document.createElement("div"); el.innerHTML = ""; el.appendChild(d);
        this.cur = new Y.Player(d, { videoId:id, host:"https://www.youtube-nocookie.com", playerVars:{ autoplay:0, playsinline:1, rel:0, modestbranding:1 },
          events:{ onReady:() => {}, onStateChange:e => { if (e.data === 0 && this.fin) this.fin(true); }, onError:() => {} } });
      }).catch(fallback);
    });
  },
  stop(){ try { if (this.cur && this.cur.destroy) this.cur.destroy(); } catch(e){} this.cur = null; if (this.fin) this.fin(false); }
};

/* ================= ملف PDF لكل موضوع (تصميم بصمة) =================
   مرتّب مثل الملزمة: التعريف/حياة الشاعر ← النص ← المعاني ← التحليل والأسئلة الوزارية ← ملخص بصمة.
   نبني صفحات A4 وننطيها للطابعة: من المتصفح «حفظ بصيغة PDF»، ومن التطبيق BasmaNative.printPage */
const PR_CSS = `
#stPrint{display:none}
@media print{
  @page{size:A4;margin:16mm 14mm 18mm;
    @bottom-center{content:"بصمة  ·  " counter(page);font:700 8.5pt "Readex Pro",sans-serif;color:#9A8350}
    @top-right{content:var(--x);font:600 8pt "IBM Plex Sans Arabic",sans-serif;color:#9AA0B8}}
  @page:first{@bottom-center{content:none}@top-right{content:none}}
  html:has(body.st-print),html[data-mode]:has(body.st-print),body.st-print{background:#fff!important;color-scheme:light}
  body.st-print>*:not(#stPrint){display:none!important}
  body.st-print #stPrint{display:block!important}
}
#stPrint{width:100%;max-width:182mm;direction:rtl;color:#1A1E33;font-family:"IBM Plex Sans Arabic",var(--fb),sans-serif;font-size:11.5pt;line-height:1.9;-webkit-print-color-adjust:exact;print-color-adjust:exact}
#stPrint *{box-sizing:border-box}
#stPrint .p-hd,#stPrint h1,#stPrint h2,#stPrint h3{font-family:"Readex Pro",var(--fd),sans-serif}
/* ===== الغلاف ===== */
#stPrint .p-cover{position:relative;width:100%;height:258mm;overflow:hidden;break-after:page;border-radius:6mm;color:#fff;
  background:radial-gradient(90% 60% at 85% 0%,#3B2A86 0%,transparent 60%),radial-gradient(70% 50% at 0% 100%,#5A3A08 0%,transparent 60%),linear-gradient(160deg,#070B22,#0F1640 55%,#0A0E26)}
#stPrint .p-cover .pat{position:absolute;inset:0;opacity:.13}
#stPrint .p-cover .frm{position:absolute;inset:6mm;border:1.2pt solid rgba(247,197,90,.75);border-radius:6mm}
#stPrint .p-cover .frm:after{content:"";position:absolute;inset:2.2mm;border:.5pt solid rgba(247,197,90,.45);border-radius:4.5mm}
#stPrint .p-cover .orb{position:absolute;left:-30mm;top:-26mm;width:120mm;height:120mm;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFE6A3,#F5A524 38%,#8A3D06 76%,#2A1002);box-shadow:0 0 40mm rgba(245,165,36,.45)}
#stPrint .p-cover .ring{position:absolute;left:-52mm;top:22mm;width:170mm;height:34mm;border-radius:50%;border:1.2pt solid rgba(255,226,154,.6);transform:rotate(-16deg)}
#stPrint .p-cover .in{position:absolute;inset:17mm 15mm 15mm;display:flex;flex-direction:column}
#stPrint .p-cover .brand{display:flex;align-items:center;gap:4mm;align-self:flex-start}
#stPrint .p-cover .brand img{width:16mm;height:16mm;border-radius:4mm;box-shadow:0 0 0 .8pt rgba(247,197,90,.8)}
#stPrint .p-cover .brand b{display:block;font:800 15pt "Readex Pro",sans-serif;color:#FFE7A8}
#stPrint .p-cover .brand small{display:block;font:500 9pt "IBM Plex Sans Arabic",sans-serif;color:#C9CEEA}
#stPrint .p-cover .mid{margin-top:auto;margin-bottom:auto;padding-top:16mm}
#stPrint .p-cover .eye{display:inline-block;font:700 10pt "IBM Plex Sans Arabic",sans-serif;color:#7FE9FF;border:.8pt solid rgba(127,233,255,.5);border-radius:99px;padding:1.2mm 5mm}
#stPrint .p-cover .sym{width:30mm;height:30mm;margin:8mm 0 4mm;color:#FFD57A}
#stPrint .p-cover h1{margin:0;font:900 34pt/1.25 "Readex Pro",sans-serif;color:#FFF3CF}
#stPrint .p-cover .sub{margin-top:4mm;font:500 13pt "IBM Plex Sans Arabic",sans-serif;color:#D8DCF2}
#stPrint .p-cover .bar{width:40mm;height:1.6mm;border-radius:2mm;margin:7mm 0;background:linear-gradient(90deg,#FFE29A,#F5A524)}
#stPrint .p-cover .stats{display:flex;gap:4mm;flex-wrap:wrap}
#stPrint .p-cover .stats div{min-width:34mm;padding:3mm 4mm;border-radius:3.5mm;background:rgba(255,255,255,.07);border:.6pt solid rgba(255,255,255,.2)}
#stPrint .p-cover .stats b{display:block;font:800 17pt "Readex Pro",sans-serif;color:#FFD57A;line-height:1.2}
#stPrint .p-cover .stats span{font-size:9pt;color:#C9CEEA}
#stPrint .p-cover .toc{margin-top:10mm;padding:5mm 6mm;border-radius:4mm;background:rgba(5,8,26,.55);border:.6pt solid rgba(247,197,90,.35)}
#stPrint .p-cover .toc b{display:block;font:800 11pt "Readex Pro",sans-serif;color:#FFE7A8;margin-bottom:2mm}
#stPrint .p-cover .toc ol{margin:0;padding-right:6mm;font-size:10.5pt;color:#E6E9FA;columns:2;column-gap:8mm}
#stPrint .p-cover .foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:9pt;color:#AEB4D6}
#stPrint .p-cover .foot b{font:800 11pt "Readex Pro",sans-serif;color:#FFE7A8}
/* ===== الأقسام ===== */
#stPrint .p-sec{display:flex;align-items:center;gap:4mm;margin:8mm 0 4mm;padding:3.2mm 5mm;border-radius:4mm;color:#fff;break-after:avoid;
  background:linear-gradient(90deg,#0B1236,#1E1A55 70%,#3A2A0A)}
#stPrint .p-sec:first-child{margin-top:0}
#stPrint .p-sec .no{flex:none;width:11mm;height:11mm;border-radius:3mm;display:grid;place-items:center;background:linear-gradient(135deg,#FFE29A,#F5A524);color:#231500;font:900 13pt "Readex Pro",sans-serif}
#stPrint .p-sec b{display:block;font:800 14.5pt "Readex Pro",sans-serif;color:#FFF3CF;line-height:1.35}
#stPrint .p-sec small{display:block;font:500 9pt "IBM Plex Sans Arabic",sans-serif;color:#C9CEEA}
#stPrint .p-sec svg{width:10mm;height:10mm;margin-right:auto;color:#FFD57A;opacity:.9}
/* السؤال والجواب */
#stPrint .p-qa{margin-bottom:4mm;border-radius:3.5mm;border:.7pt solid #DDE1EE;overflow:hidden;break-inside:avoid;background:#fff}
#stPrint .p-qa .qh{display:flex;gap:3mm;align-items:flex-start;padding:2.6mm 4mm;background:linear-gradient(90deg,#F2F4FB,#FBF7EC)}
#stPrint .p-qa .n{flex:none;min-width:9mm;height:9mm;padding:0 1.5mm;border-radius:2.6mm;display:grid;place-items:center;background:#0B1236;color:#FFD57A;font:800 10.5pt "Readex Pro",sans-serif}
#stPrint .p-qa .qt{flex:1;margin:0;font:700 11.5pt/1.85 "Readex Pro",sans-serif;color:#0B1236}
#stPrint .p-qa .tg{flex:none;font:700 7.8pt "IBM Plex Sans Arabic",sans-serif;color:#8A4F02;background:#FFEBC2;border:.5pt solid #F3C46B;border-radius:99px;padding:.3mm 2.6mm;margin-top:1mm;white-space:nowrap}
#stPrint .p-qa .an{position:relative;padding:2.6mm 5mm 3mm 4mm;white-space:pre-line;border-right:1.2mm solid #F5A524;margin:2.5mm 3mm 3mm;background:#FFFCF5;border-radius:2mm}
#stPrint .p-qa .an i{font-style:normal;display:inline-block;font:800 9pt "Readex Pro",sans-serif;color:#fff;background:#1E7A50;border-radius:1.6mm;padding:0 2.2mm;margin-left:2mm;vertical-align:1pt}
#stPrint .p-qa .ex{margin:0 3mm 3mm;padding:2.2mm 4mm;border-radius:2.4mm;background:#ECF8FD;border:.5pt dashed #8CCFE6;color:#1E4458;font-size:10pt;line-height:1.8}
#stPrint .p-qa .ex b{color:#0B7499;font-family:"Readex Pro",sans-serif}
#stPrint .ayx{font-family:"Amiri Quran","Amiri",serif;font-weight:400;font-size:1.12em;color:#3B2A06}
/* النص الشعري */
#stPrint .p-poem{position:relative;margin:2mm 0 5mm;padding:7mm 7mm 6mm;border-radius:4mm;background:linear-gradient(180deg,#FFFBEF,#F6E9C6);border:1pt solid #C9A24A;box-shadow:inset 0 0 0 1.6mm #FFFBEF,inset 0 0 0 2.1mm #C9A24A}
#stPrint .p-poem .ttl{text-align:center;margin:-1mm 0 4mm}
#stPrint .p-poem .ttl b{display:inline-block;font:700 15pt "Amiri","Readex Pro",serif;color:#5A3D07;padding:1mm 8mm;border-top:.6pt solid #C9A24A;border-bottom:.6pt solid #C9A24A}
#stPrint .p-poem .row{display:grid;grid-template-columns:1fr 8mm 1fr;align-items:baseline;font:700 13.5pt/2.25 "Amiri","Readex Pro",serif;color:#1F1A10;break-inside:avoid}
#stPrint .p-poem .row .s1{text-align:left}
#stPrint .p-poem .row .s2{text-align:right}
#stPrint .p-poem .row .dv{text-align:center;color:#C9A24A;font-size:9pt}
#stPrint .p-poem .one{text-align:center;font:700 13.5pt/2.25 "Amiri","Readex Pro",serif;color:#1F1A10}
#stPrint .p-poem .hd{text-align:center;font:800 10.5pt "Readex Pro",sans-serif;color:#8A5A0B;margin:2mm 0 1mm}
/* المفردات */
#stPrint .p-voc{width:100%;border-collapse:separate;border-spacing:0;margin:1mm 0 5mm;border:.7pt solid #E3D4A8;border-radius:3mm;overflow:hidden;break-inside:avoid;font-size:10.5pt}
#stPrint .p-voc th{background:#0B1236;color:#FFE7A8;font:800 10pt "Readex Pro",sans-serif;padding:2mm 3mm;text-align:right}
#stPrint .p-voc td{padding:1.8mm 3mm;border-top:.5pt solid #EFE5C8;vertical-align:top}
#stPrint .p-voc td:first-child{width:28%;font:800 11pt "Amiri","Readex Pro",serif;color:#5A3D07;background:#FFF9EA}
/* القرآن */
#stPrint .p-mus{margin:2mm 0 5mm;padding:6mm 7mm;border-radius:4mm;background:radial-gradient(120% 80% at 50% 0%,#FFFDF5,#F7EBCB);border:1.2pt solid #B8862B;box-shadow:inset 0 0 0 1.6mm #FFFBEF,inset 0 0 0 2.2mm #C9A24A;break-inside:avoid}
#stPrint .p-mus .sn{display:block;width:max-content;margin:0 auto 4mm;padding:1.4mm 10mm;border-radius:3mm;font:800 12pt "Readex Pro",sans-serif;color:#F7EBCB;background:linear-gradient(135deg,#1E5B4A,#0F3B30);border:.8pt solid #C9A24A}
#stPrint .p-mus .tx{font-family:"Amiri Quran","Amiri",serif;font-size:17pt;line-height:2.35;text-align:justify;text-align-last:center;color:#1D1A13}
#stPrint .no2{display:inline-block;min-width:7mm;height:7mm;line-height:6.4mm;padding:0 1mm;border:.8pt solid #B8862B;border-radius:50%;font:700 8.5pt "Readex Pro",sans-serif;color:#7A5410;text-align:center;background:#FFF6DA;vertical-align:middle}
#stPrint .p-ay{display:grid;grid-template-columns:1fr;margin-bottom:3.2mm;border-radius:3.5mm;border:.7pt solid #E3D4A8;overflow:hidden;break-inside:avoid}
#stPrint .p-ay .v{padding:2.5mm 5mm;background:#FFFCF3;font-family:"Amiri Quran","Amiri",serif;font-size:15pt;line-height:2.15;text-align:center;color:#1D1A13}
#stPrint .p-ay .m{padding:2.2mm 5mm 2.6mm;font-size:10.5pt;color:#283052;border-top:.5pt dashed #E2D2A6;background:#fff}
#stPrint .p-ay .m b{color:#B07A12;font-family:"Readex Pro",sans-serif}
#stPrint .p-ay .hz{display:inline-block;font:800 7.8pt "Readex Pro",sans-serif;color:#231500;background:#F7C55A;border-radius:99px;padding:0 2.6mm;margin:0 0 0 2mm;vertical-align:2pt}
#stPrint .p-forms{margin:0 0 5mm;padding:3mm 5mm;border-radius:3mm;background:#F3F5FC;border:.6pt solid #DDE1EE;break-inside:avoid}
#stPrint .p-forms b{display:block;font:800 10.5pt "Readex Pro",sans-serif;color:#0B1236;margin-bottom:1mm}
#stPrint .p-forms li{font-size:10.5pt;margin:1mm 0}
#stPrint .p-hadith{margin:2mm 0 5mm;padding:7mm 8mm;border-radius:4mm;text-align:center;background:linear-gradient(180deg,#FFFBEF,#F6E9C6);border:1pt solid #C9A24A;box-shadow:inset 0 0 0 1.6mm #FFFBEF,inset 0 0 0 2.1mm #C9A24A;font:700 14pt/2.1 "Amiri","Readex Pro",serif;color:#1F1A10;break-inside:avoid}
#stPrint .p-hadith small{display:block;font:700 9.5pt "Readex Pro",sans-serif;color:#8A5A0B;margin-bottom:2mm}
/* الملخص */
#stPrint .p-sum{display:grid;grid-template-columns:1fr 1fr;gap:3mm}
#stPrint .p-sum div{padding:3mm 4mm;border-radius:3mm;background:#F7F8FD;border:.6pt solid #DDE1EE;break-inside:avoid;font-size:10.3pt;line-height:1.75}
#stPrint .p-sum div.w{grid-column:1/-1}
#stPrint .p-sum b{display:block;font:800 10.5pt "Readex Pro",sans-serif;color:#0B1236;margin-bottom:1mm;padding-bottom:1mm;border-bottom:.6pt solid #F5A524}
#stPrint .p-sum ul{margin:0;padding-right:5mm}
#stPrint .p-end{margin-top:9mm;padding:5mm;border-radius:4mm;text-align:center;color:#fff;background:linear-gradient(90deg,#0B1236,#1E1A55 70%,#3A2A0A);break-inside:avoid}
#stPrint .p-end b{display:block;font:800 13pt "Readex Pro",sans-serif;color:#FFE7A8}
#stPrint .p-end small{font-size:9.5pt;color:#C9CEEA}
`;
const prPat = '<svg class="pat" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice"><defs><pattern id="pp" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0l4 11 11 4-11 4-4 11-4-11L0 15l11-4z" fill="none" stroke="#F7C55A" stroke-width=".6"/><circle cx="15" cy="15" r="3" fill="none" stroke="#F7C55A" stroke-width=".4"/></pattern></defs><rect width="120" height="120" fill="url(#pp)"/></svg>';
function prPoem(title, a){
  let h = '<div class="p-poem"><div class="ttl"><b>'+esc(title)+'</b></div>';
  String(a).split(/\n+/).map(t => t.trim()).filter(Boolean).forEach(ln => {
    if (/[:：]\s*$/.test(ln) && ln.length < 40) { h += '<div class="hd">'+esc(ln.replace(/[:：]\s*$/,""))+'</div>'; return; }
    const hs = ln.split(/\s*(?:\.\.\.|…)\s*/).map(t => t.trim()).filter(Boolean);
    h += hs.length === 2 ? '<div class="row"><span class="s2">'+esc(hs[0])+'</span><span class="dv">✦</span><span class="s1">'+esc(hs[1])+'</span></div>' : '<div class="one">'+esc(hs.join(" "))+'</div>';
  });
  return h + '</div>';
}
function prVocab(a){
  const rows = [];
  String(a).split(/\n+|\.\s+(?=[^\s.:،]{2,20}(?:\s[^\s.:،]{1,12})?\s*:)/).forEach(p => { const k = p.indexOf(":"); if (k > 0 && k < 30) rows.push([p.slice(0,k).trim(), p.slice(k+1).trim().replace(/\.$/,"")]); else if (p.trim()) rows.push(["", p.trim()]); });
  return '<table class="p-voc"><tr><th>الكلمة</th><th>معناها</th></tr>'+rows.map(r => '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join("")+'</table>';
}
function prDoc(l){
  const g = C.group(l), kd = C.kind(l), all = wqOf(l.n), prev = all.map(x => String(x.a));
  const isH = C.isHifz, QQ = all.filter(x => !isH(x)), fq = q => esc(q).replace(/﴿[^﴾]*﴾/g, m => '<span class="ayx">'+m+'</span>');
  const title = l.t.replace(/^[^·]*·\s*/,""), secs = [];
  let qn = 0;
  const qa = (x, i) => { qn++; const ex = C.ex(l, i), a = cleanA(expandA(x.a, prev.slice(0, i)));
    return '<div class="p-qa"><div class="qh"><span class="n">'+AR(qn)+'</span><p class="qt">'+fq(x.q)+'</p>'+(x.k?'<span class="tg">'+esc(x.k)+'</span>':'')+'</div>'
      + '<div class="an"><i>ج</i>'+fq(a)+'</div>'+(ex?'<div class="ex"><b>💡 شرح الأستاذ: </b>'+esc(ex)+'</div>':'')+'</div>'; };
  const isl = C.id === "isl", surah = isl && l.qr;
  if (surah) {
    // ١) النص القرآني  ٢) المعنى العام لكل آية  ٣) الأسئلة الوزارية
    let t = ''; for (let a = l.qr.a; a <= l.qr.b; a++) t += esc(qtxt(l.qr.s,a)||"")+' <span class="no2">'+AR(a)+'</span> ';
    const forms = all.filter(x => isH(x) && /﴿/.test(x.a));
    secs.push(["النص القرآني المطلوب للحفظ", "سورة "+l.qr.nm+" · الآيات "+AR(l.qr.a)+" – "+AR(l.qr.b),
      '<div class="p-mus"><span class="sn">سورة '+esc(l.qr.nm)+'</span><div class="tx">'+t+'</div></div>'
      + (forms.length ? '<div class="p-forms"><b>🎯 هيچ يجي سؤال الحفظ بالوزاري</b><ul>'+forms.map(x => '<li>'+fq(x.q)+(x.k?' <span style="color:#8A4F02;font-weight:700">('+esc(x.k)+')</span>':'')+'</li>').join("")+'</ul></div>' : '')]);
    let m = ''; for (let a = l.qr.ta; a <= l.qr.tb; a++) { const hz = a >= l.qr.a && a <= l.qr.b, mm = (window.ISL_TF||{})[l.qr.s+":"+a] || "";
      m += '<div class="p-ay"><div class="v">'+esc(qtxt(l.qr.s,a)||"")+' <span class="no2">'+AR(a)+'</span></div><div class="m">'+(hz?'<span class="hz">📌 حفظ</span>':'')+'<b>المعنى العام: </b>'+esc(mm)+'</div></div>'; }
    secs.push(["الشرح والتفسير — المعنى العام لكل آية", "الآيات "+AR(l.qr.ta)+" – "+AR(l.qr.tb)+" (كل آيات التفسير مطلوبة)", m]);
    secs.push(["الأسئلة الوزارية على التفسير", "مرتبة حسب تسلسل الآيات بالملزمة", all.map((x,i) => isH(x) ? "" : qa(x,i)).join("")]);
  } else {
    // نفس تسلسل الملزمة: ما قبل النص ← النص (والمعاني) ← ما بعده
    const first = all.findIndex(isH);
    const nmA = C.id === "adab" ? (l.n === 1 || l.n >= 12 ? "التعريف بالفن الأدبي" : "حياة الأديب ومكانته") : kd[1] === "قصة قرآنية" ? "أحداث القصة" : "التمهيد";
    const nmB = C.id === "adab" ? (first >= 0 ? "تحليل النص والأسئلة الوزارية" : "الشرح والأسئلة الوزارية") : kd[1] === "حديث شريف" ? "شرح الحديث والأسئلة الوزارية" : kd[1] === "تلاوة" ? "الأحكام والنماذج الوزارية" : "الشرح والأسئلة الوزارية";
    if (first < 0) secs.push([nmB, "كل أسئلة الملزمة وأجوبتها مع شرح الأستاذ", all.map((x,i) => qa(x,i)).join("")]);
    else {
      const A = all.slice(0, first).map((x,i) => qa(x,i)).join("");
      if (A) secs.push([nmA, "من الملزمة، بالتسلسل", A]);
      let hz = '', k = first; while (k < all.length && isH(all[k])) { const x = all[k];
        if (/معاني المفردات/.test(x.q)) hz += '<div class="p-forms" style="background:#FFF9EA;border-color:#E3D4A8"><b>📖 '+esc(x.q)+'</b></div>'+prVocab(x.a);
        else if (C.id === "adab") hz += prPoem(x.q.replace(/\s*–.*$/,""), x.a);
        else hz += '<div class="p-hadith"><small>'+esc(x.q)+'</small>'+esc(x.a)+'</div>';
        k++; }
      secs.push([C.id === "adab" ? "النص المطلوب للحفظ" : "النص المطلوب للحفظ", C.id === "adab" ? "مع معاني المفردات" : "احفظه نصاً", hz]);
      const B = all.map((x,i) => i >= k && !isH(x) ? qa(x,i) : "").join("");
      // إذا بقى حفظ بعدين (نادر)
      const rest = all.slice(k).filter(isH).map(x => /معاني المفردات/.test(x.q) ? prVocab(x.a) : C.id === "adab" ? prPoem(x.q, x.a) : '<div class="p-hadith"><small>'+esc(x.q)+'</small>'+esc(x.a)+'</div>').join("");
      if (B || rest) secs.push([nmB, "بالتسلسل مثل الملزمة", B + rest]);
    }
  }
  // ملخص بصمة (من الفكرة العامة)
  let sm = '';
  l.sc.forEach(x => { const b = x.b;
    if (b[0] === "l") sm += '<div'+(b[2].length > 4 ? ' class="w"' : '')+'><b>'+esc(b[1])+'</b><ul>'+b[2].map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul></div>';
    else if (b[0] === "f") sm += '<div><b>'+esc(b[1])+'</b>'+esc(b[2])+'</div>'; });
  if (sm) secs.push(["ملخص بصمة للمراجعة السريعة", "راجعه ليلة الامتحان", '<div class="p-sum">'+sm+'</div>']);
  // الغلاف
  const nQ = QQ.length;
  let h = '<section class="p-cover">'+prPat+'<div class="orb"></div><div class="ring"></div><div class="frm"></div><div class="in">'
    + '<div class="brand"><img src="icon-192.png" alt=""><span><b>بصمة</b><small>مدرسين بصمة · منصة طلاب السادس الإعدادي</small></span></div>'
    + '<div class="mid"><span class="eye">ملزمة بصمة · '+esc(C.subj)+'</span>'+sym(l, "sym")+'<h1>'+esc(title)+'</h1><div class="sub">'+esc(g[0])+' · '+esc(kd[1])+' · المحطة '+AR(l.n)+'</div><div class="bar"></div>'
    + '<div class="stats"><div><b>'+AR(nQ)+'</b><span>سؤال وزاري مشروح</span></div>'+(l.qr?'<div><b>'+AR((l.qr.tb||l.qr.b)-(l.qr.ta||l.qr.a)+1)+'</b><span>آية بمعناها</span></div><div><b>'+AR(l.qr.a)+'–'+AR(l.qr.b)+'</b><span>آيات الحفظ</span></div>':all.some(isH)?'<div><b>✓</b><span>النص المطلوب للحفظ</span></div>':'')+'</div>'
    + '<div class="toc"><b>محتويات الملزمة</b><ol>'+secs.map(s=>'<li>'+esc(s[0])+'</li>').join("")+'</ol></div></div>'
    + '<div class="foot"><span>إعداد: <b>مدرسين بصمة</b><br>حسب ملازم السادس الإعدادي المعتمدة</span><span>العام الدراسي ٢٠٢٦ – ٢٠٢٧</span></div></div></section>';
  secs.forEach((s,i) => { h += '<div class="p-sec"><span class="no">'+AR(i+1)+'</span><span><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small></span>'+sym(l, "")+'</div>'+s[2]; });
  h += '<div class="p-end"><b>✦ بالتوفيق يا بطل ✦</b><small>هذا الملف من «ادرس ويا أستاذ بصمة» — كمّل الشرح بالصوت والاختبارات داخل التطبيق</small></div>';
  return h;
}

const PDF_ON = false;   // ملفات PDF موقفة هسة (نرجعها بعدين)
const PDF_GO = "https://basma-push.hgjmjdhb.workers.dev/open?p=";
const PV_CSS = `
body.st-view{background:#E6E8F0!important;overflow:auto!important}
body.st-view>*:not(#stPrint):not(#stTb){display:none!important}
body.st-view #stPrint{display:block!important;max-width:200mm;margin:0 auto;padding:14px 14px 110px;background:#fff;box-shadow:0 0 40px rgba(0,0,0,.15)}
#stTb{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;gap:10px;align-items:center;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 12px);background:#0B1236;color:#fff;direction:rtl;font-family:"Readex Pro",sans-serif;box-shadow:0 -10px 30px rgba(0,0,0,.3)}
#stTb b{flex:1;font-size:13px;line-height:1.5}
#stTb b small{display:block;font:400 11px "IBM Plex Sans Arabic",sans-serif;color:#B8BEDF}
#stTb .x{width:44px;height:44px;flex:none;padding:0;border-radius:14px;background:rgba(255,255,255,.1)!important;color:#fff!important;font-size:18px}
#stTb button{border:0;border-radius:14px;padding:13px 18px;font:800 15px "Readex Pro",sans-serif;background:linear-gradient(135deg,#FFE29A,#F5A524);color:#231500;cursor:pointer}
@media print{#stTb{display:none!important}}`;
/* نجهز صفحات الملف (بدون طباعة) */
async function prPrep(l){
  let sc = $("stPrCss"); if (!sc) { sc = document.createElement("style"); sc.id = "stPrCss"; document.head.appendChild(sc); }
  sc.textContent = PR_CSS.replace("var(--x)", JSON.stringify(C.subj+"  ·  "+l.sh));
  qFont();
  if (l.qr) { try { await qLoad(l.qr.s, l.qr.ta || l.qr.a, l.qr.tb || l.qr.b); } catch(e){} }
  let el = $("stPrint"); if (!el) { el = document.createElement("div"); el.id = "stPrint"; document.body.appendChild(el); }
  el.innerHTML = prDoc(l);
  try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]); } catch(e){}
}
async function printTopic(l){
  // تطبيق قديم ما بيه طباعة: نفتح الملف بالمتصفح (هناك ينحفظ PDF)
  if (window.BasmaNative && !BasmaNative.printPage) { stopAll(); openView(l, true); return; }
  try { window.toast && toast("⏳ جاي نجهز ملف PDF…"); } catch(e){}
  await prPrep(l);
  document.body.classList.remove("wq-print"); document.body.classList.add("st-print");
  const rs = document.documentElement.style, rb = rs.getPropertyValue("background"), rp = rs.getPropertyPriority("background");
  rs.setProperty("background", "#fff", "important"); const cs0 = rs.getPropertyValue("color-scheme"); rs.setProperty("color-scheme", "light", "important");
  const unbg = () => { if (rb) rs.setProperty("background", rb, rp); else rs.removeProperty("background"); if (cs0) rs.setProperty("color-scheme", cs0); else rs.removeProperty("color-scheme"); };
  const title = "بصمة - "+C.name+" - "+l.sh, old = document.title; document.title = title;
  const off = () => { document.body.classList.remove("st-print"); unbg(); document.title = old; window.removeEventListener("afterprint", off); };
  window.addEventListener("afterprint", off);
  setTimeout(() => {
    if (window.BasmaNative && BasmaNative.printPage) { BasmaNative.printPage(title); setTimeout(() => { document.title = old; }, 4000); document.addEventListener("pointerdown", function f(){ document.body.classList.remove("st-print"); unbg(); document.removeEventListener("pointerdown", f, true); }, true); }
    else { try { window.print(); } catch(e){ off(); } }
  }, 350);
}

/* صفحة عرض الملف بالمتصفح (?pdf=isl-1) ويا زر الحفظ */
let viewOn = false, viewOff = null;
async function pdfView(id, n){
  C = SUBJECTS[id] || SUBJECTS.isl; loadP();
  const l = LOF(n); if (l.n) await openView(l, false);
}
/* عرض الملف داخل التطبيق/المتصفح ويا زر الحفظ */
async function openView(l, inApp){
  await prPrep(l);
  let pc = $("stPvCss"); if (!pc) { pc = document.createElement("style"); pc.id = "stPvCss"; pc.textContent = PV_CSS; document.head.appendChild(pc); }
  const rs = document.documentElement.style, old = document.title;
  document.body.classList.add("st-print", "st-view");
  rs.setProperty("background", "#E6E8F0", "important"); rs.setProperty("color-scheme", "light", "important");
  document.title = "بصمة - "+C.name+" - "+l.sh;
  let tb = $("stTb"); if (!tb) { tb = document.createElement("div"); tb.id = "stTb"; document.body.appendChild(tb); }
  const canSave = !window.BasmaNative || !!BasmaNative.printPage;
  tb.innerHTML = (inApp ? '<button type="button" id="stTbX" class="x">→</button>' : '')
    + '<b>ملف «'+esc(l.sh)+'»<small id="stTbS">'+(canSave ? 'دوس «احفظ PDF» واختار «حفظ بصيغة PDF»' : 'تگدر تقرا الملف هنا كامل')+'</small></b><button type="button" id="stTbGo">📥 احفظ PDF</button>';
  const el = $("stPrint"), fit = () => { el.style.setProperty("width","196mm","important"); el.style.setProperty("min-width","196mm","important"); el.style.setProperty("max-width","none","important"); el.style.zoom = 1; el.style.zoom = Math.min(1, (window.innerWidth - 8) / el.offsetWidth); };
  const unfit = () => { el.style.zoom = ""; el.style.removeProperty("width"); el.style.removeProperty("min-width"); el.style.removeProperty("max-width"); };
  fit(); window.addEventListener("resize", fit); window.addEventListener("beforeprint", unfit); window.addEventListener("afterprint", fit);
  $("stTbGo").onclick = () => {
    if (window.BasmaNative && BasmaNative.printPage) { unfit(); BasmaNative.printPage(document.title); setTimeout(fit, 1500); }
    else if (window.BasmaNative) { const s = $("stTbS"); if (s) s.innerHTML = '<span style="color:#FFD57A">الحفظ يحتاج النسخة الجديدة من التطبيق</span>'; }
    else { try { window.print(); } catch(e){} }
  };
  window.scrollTo(0,0);
  viewOff = () => { viewOn = false; viewOff = null; window.removeEventListener("resize", fit); window.removeEventListener("beforeprint", unfit); window.removeEventListener("afterprint", fit);
    unfit(); document.body.classList.remove("st-print", "st-view"); rs.removeProperty("background"); rs.removeProperty("color-scheme"); document.title = old; const t = $("stTb"); if (t) t.remove(); };
  if (inApp) { viewOn = true; try { history.pushState({st:4}, ""); } catch(e){} $("stTbX").onclick = () => { try { history.back(); } catch(e){ viewOff && viewOff(); } }; }
}
/* ================= فقرات الشرح =================
   كل فقرة: {b: السبورة, s: فصحى, iq: عراقي, qr: [سورة، آية] إذا آية, pn: اسم الجزء, lab: عنوانها بالخطة} */
function labOf(b){ return b[0]==="t" ? b[1] : b[0]==="v" ? "الأبيات" : b[0]==="q" ? "الخلاصة" : (b[1]||""); }
function scenes(l){
  const out = [], all = wqOf(l.n), prev = all.map(x => String(x.a)), seen = new Set();
  l.sc.forEach((x,j) => out.push({ b:x.b, s:x.s, iq:C.ovIq(l,j) || x.iq || "", pn:"الفكرة العامة", lab:labOf(x.b) }));
  const Q = l.qr && l.qr.ta;
  if (Q) {
    out.push({ b:["t","المعنى العام للآيات","سورة "+l.qr.nm+" · الآيات "+arN(l.qr.ta)+" – "+arN(l.qr.tb)],
      s:"والآن نمرّ على كل الآيات واحدة واحدة: يتلو القارئ الآية، ثم أشرح لك معناها باختصار. والآيات المطلوبة للحفظ عليها علامة، فركّز عليها أكثر.",
      iq:"هسة نمر على كل الآيات وحدة وحدة: القارئ يتلو الآية، وأني أشرحلك معناها بكلمتين. والآيات اللي عليها علامة الحفظ ركّز عليها أكثر.",
      pn:"المعنى العام للآيات", lab:"🎧 المعنى العام للآيات" });
    for (let a = l.qr.ta; a <= l.qr.tb; a++) {
      const hz = a >= l.qr.a && a <= l.qr.b, m = (window.ISL_TF||{})[l.qr.s+":"+a] || "";
      out.push({ b:["qv", l.qr.s, a, hz, m], qr:[l.qr.s, a], s:m, iq:m, pn:"المعنى العام للآيات", lab:"الآية "+arN(a)+(hz?" · 📌 حفظ":"") });
    }
  }
  const pnQ = C.id === "adab" ? "الشرح الكامل من الملزمة" : "أسئلة الملزمة وشرحها";
  let k = 0;
  all.forEach((x, idx) => {
    if (C.isHifz(x)) return;
    const a = sayA(expandA(x.a, prev.slice(0, idx))); if (!a) return;
    const key = a.replace(/\s+/g,""), same = seen.has(key); seen.add(key);
    const ex = C.ex(l, idx), q = shortQ(x.q), hot = /مرشح/.test(x.q+" "+x.a) || /وزاري/.test(x.k||"");
    out.push({ b:["d", q, a, hot], pn:pnQ, lab:q,
      s:LEADS_MS[k % LEADS_MS.length]+" "+q+(ex ? " "+ex+" وفي الامتحان تكتبها هكذا: " : " والجواب: ")+a,
      iq:(same && !ex ? "وهذا السؤال جوابه نفس اللي گلناه، بس بصيغة ثانية. " : LEADS_IQ[k % LEADS_IQ.length]+" ")+q+(/[؟?]$/.test(q)?"":"؟")
        +(ex ? " "+ex+" وبالامتحان تكتبها هيچ: " : " "+ANS_IQ[k % ANS_IQ.length]+" ")+a
        +(hot ? " وهاي مرشحة للوزاري، فاحفظها زين." : END_IQ[k % END_IQ.length]) });
    k++;
  });
  // الحفظ: الأبيات ومعاني المفردات (أدب) والأحاديث (إسلامية)
  all.filter(x => C.isHifz(x) && !/﴿/.test(x.a)).forEach(x => {
    const verse = C.id === "adab" ? /للحفظ/.test(x.q) : true;
    const lines = String(x.a).split(/\n|\s*\.\.\.\s*|\s*…\s*/).map(t=>t.trim()).filter(Boolean);
    const spoken = String(x.a).replace(/\s*(\.\.\.|…)\s*/g, "، ").replace(/\n+/g, ". ").replace(/\s*\/\s*/g,"، ");
    const yt = C.id === "adab" && /للحفظ/.test(x.q) && ADAB_YT[l.n];
    if (yt) { out.push({ b:["y", shortQ(x.q), yt[0][0], yt[0][1]], yt:yt[0],
      s:"والآن نستمع إلى النص المطلوب للحفظ بإلقاء جميل، فركّز معه، وبعده ردّده بصوتك.",
      iq:"هسة نسمع النص المطلوب للحفظ بإلقاء حلو. اسمعه زين، وبعدين عيده بصوتك لحد ما يثبت.",
      pn:"الحفظ", lab:"🎬 "+shortQ(x.q) }); return; }
    out.push({ b: verse ? ["h", shortQ(x.q), lines.slice(0, 9)] : ["d", shortQ(x.q), sayA(x.a), false],
      s:(verse ? "والآن النص المطلوب للحفظ، فاستمع وردّد معي: " : "وهذه معاني المفردات المطلوبة: ")+spoken,
      iq:(verse ? "هسة النص المطلوب للحفظ. اسمعه وعيده وياي بصوت لحد ما يثبت: " : "وهاي معاني الكلمات المطلوبة، احفظها لأن تجي بالامتحان: ")+spoken,
      pn:"الحفظ", lab:(verse ? "📜 " : "📖 ")+shortQ(x.q) });
  });
  /* بداية كل مرحلة: الأستاذ يعلن عنها */
  out.forEach((x,j) => { if (j && x.pn !== out[j-1].pn && STAGE_IQ[x.pn] && x.iq) x.iq = STAGE_IQ[x.pn]+" "+x.iq; });
  /* الخاتمة */
  out.push({ b:["t","✅ خلصنا الدرس","راجع الخطة ☰ إذا تريد تعيد أي فقرة"], pn:"الخاتمة", lab:"✅ الخاتمة",
    s:"وبهذا انتهى الدرس. إن أردت التأكد من فهمك فانتقل إلى الاختبار.", iq:"وبهذا خلصنا الدرس يا بطل. إذا تريد تتأكد إنك فاهم كلشي، روح للاختبار وجرّب نفسك، وأني متأكد راح تطلع عليه." });
  return out;
}

/* ================= الواجهة ================= */
const CSS = `#stPg{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;color:#EEF1FF;font-family:var(--fb,system-ui),sans-serif;
  --g1:#FFD57A;--g2:#F5A524;--gg:linear-gradient(135deg,#FFE29A,#F5A524);--cy:#5EE7FF;--vi:#9C8CFF;--ok:#3DDC97;--bad:#FF6B81;--mut:#A3ABCF;--dim:#6E77A0;
  --line:rgba(255,255,255,.09);--glass:rgba(255,255,255,.055);--glass2:rgba(255,255,255,.085);--card:#0E1430;--card2:#131B3D;
  background:#05081A;overflow:hidden;-webkit-tap-highlight-color:transparent}
#stPg *{box-sizing:border-box}
#stPg button{font-family:inherit;cursor:pointer;-webkit-user-select:none;user-select:none}
#stPg .bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
#stPg .bg:before{content:"";position:absolute;inset:-25%;background:
  radial-gradient(38% 30% at 88% 6%,rgba(156,140,255,.34),transparent 70%),
  radial-gradient(34% 28% at 4% 36%,rgba(94,231,255,.16),transparent 70%),
  radial-gradient(48% 34% at 60% 104%,rgba(245,165,36,.16),transparent 70%);animation:stAur 22s ease-in-out infinite alternate}
@keyframes stAur{to{transform:translate3d(-5%,4%,0) rotate(8deg)}}
#stPg #stSky{position:absolute;inset:0;width:100%;height:100%}
#stPg>*:not(.bg){position:relative;z-index:1}
/* الرأس */
#stH{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 10px}
#stH .ib{width:42px;height:42px;flex:none;border-radius:14px;border:1px solid var(--line);background:var(--glass);color:#fff;display:grid;place-items:center;font-size:18px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#stH .tt{flex:1;min-width:0}
#stH .tt b{display:block;font:800 17px/1.3 var(--fd,inherit);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#stH .tt small{display:block;font-size:12px;color:var(--mut);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#stH .rg{width:42px;height:42px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--g2) calc(var(--p,0)*1%),rgba(255,255,255,.1) 0);position:relative}
#stH .rg:before{content:"";position:absolute;inset:4px;border-radius:50%;background:#0A0F26}
#stH .rg span{position:relative;font:800 11px var(--fd,inherit);color:var(--g1)}
#stSt:empty{display:none}
#stB{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 28px);scrollbar-width:none}
#stB::-webkit-scrollbar{display:none}
/* الأستاذ */
.tchS{width:100%;height:100%;overflow:visible;display:block}
.tchW .tBody{transform-origin:120px 300px;animation:stBr 4s ease-in-out infinite}
.tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
.tchW.point .tHead{transform:rotate(-4deg) translateX(-2px)}
.tchW.talk .tHead{animation:stNod 2.4s ease-in-out infinite}
.tchW .tEye{transform-origin:120px 104px;animation:stBlink 4.6s infinite}
.tchW .mO{opacity:0}
.tchW.talk .mC{opacity:0}
.tchW.talk .mO{opacity:1;animation:stTalk .19s ease-in-out infinite alternate}
.tchW.talk.amp .mO{animation:none;transform:scaleY(var(--o,.2));transition:transform .06s linear}
.tchW.cheer .tHead{animation:stHop .5s ease 2}
.tchW.listen .tHead{transform:rotate(3deg) translateY(1px)}
.tchW.listen .tEye{animation:none;transform:scaleY(.3)}
@keyframes stBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes stBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes stTalk{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes stNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.4deg) translateY(1px)}70%{transform:rotate(1.2deg)}}
@keyframes stHop{50%{transform:translateY(-10px)}}
@keyframes stIn{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes stPulse{0%{box-shadow:0 0 0 0 rgba(94,231,255,.55)}70%{box-shadow:0 0 0 16px rgba(94,231,255,0)}100%{box-shadow:0 0 0 0 rgba(94,231,255,0)}}
@keyframes stFloat{50%{transform:translateY(-5px)}}
@keyframes stSpin{to{transform:rotate(360deg)}}
@keyframes stWave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
/* ====== الرئيسية ====== */
#stPg .zHero{position:relative;border-radius:30px;padding:20px 18px 18px;margin-top:6px;overflow:hidden;
  background:linear-gradient(155deg,rgba(156,140,255,.26),rgba(94,231,255,.07) 46%,rgba(245,165,36,.14));border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 60px -30px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.12);animation:stIn .5s both}
#stPg .zHero .pl{position:absolute;left:-46px;top:-52px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFE6A3,#F5A524 38%,#8A3D06 76%,#3A1603);box-shadow:0 0 60px rgba(245,165,36,.45),inset -18px -22px 40px rgba(0,0,0,.45);opacity:.9}
#stPg .zHero .pl:after{content:"";position:absolute;left:-30%;top:42%;width:160%;height:26%;border-radius:50%;border:2px solid rgba(255,226,154,.55);transform:rotate(-18deg);box-shadow:0 0 18px rgba(255,226,154,.3)}
#stPg .zHero .htop{position:relative;display:flex;align-items:flex-end;gap:8px}
#stPg .zHero .tb{position:relative;width:112px;height:134px;flex:none;margin:-6px -6px -2px 0}
#stPg .zHero .tb .tchW{position:absolute;inset:0}
#stPg .zHero .hx{position:relative;flex:1;min-width:0}
#stPg .zHero .ey{display:inline-flex;align-items:center;gap:6px;font:700 11.5px var(--fb,inherit);color:var(--cy);background:rgba(94,231,255,.1);border:1px solid rgba(94,231,255,.22);padding:4px 10px;border-radius:99px}
#stPg .zHero h2{margin:10px 0 6px;font:900 27px/1.2 var(--fd,inherit);background:linear-gradient(90deg,#FFF3CF,#FFC24A);-webkit-background-clip:text;background-clip:text;color:transparent}
#stPg .zHero p{margin:0;font-size:13px;line-height:1.75;color:#C9CEEA}
#stPg .hst{display:flex;gap:8px;margin:14px 0 12px}
#stPg .hst div{flex:1;text-align:center;padding:9px 4px;border-radius:16px;background:rgba(5,8,26,.45);border:1px solid var(--line)}
#stPg .hst b{display:block;font:800 18px var(--fd,inherit);color:#fff}
#stPg .hst span{font-size:11px;color:var(--mut)}
#stPg .pbar{height:8px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}
#stPg .pbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--cy),var(--g2));box-shadow:0 0 12px rgba(245,165,36,.6);transition:width .6s}
#stPg .cta{display:flex;align-items:center;gap:12px;width:100%;margin-top:14px;padding:13px 14px;border:0;border-radius:20px;background:var(--gg);color:#231500;text-align:right;box-shadow:0 14px 30px -10px rgba(245,165,36,.65),inset 0 1px 0 rgba(255,255,255,.5)}
#stPg .cta .pi{width:42px;height:42px;flex:none;border-radius:50%;background:#231500;color:var(--g1);display:grid;place-items:center;font-size:15px}
#stPg .cta b{display:block;font:800 16px var(--fd,inherit)}
#stPg .cta small{display:block;font:600 12px var(--fb,inherit);opacity:.72;margin-top:1px}
/* المجموعات والطريق */
#stPg .grp{display:flex;align-items:center;gap:12px;margin:26px 0 6px;padding:12px 14px;border-radius:20px;background:linear-gradient(90deg,rgba(156,140,255,.16),rgba(255,255,255,.03));border:1px solid var(--line)}
#stPg .grp .gi{width:40px;height:40px;flex:none;border-radius:13px;display:grid;place-items:center;background:rgba(156,140,255,.22);font:900 15px var(--fd,inherit);color:#fff}
#stPg .grp .gt{flex:1;min-width:0}
#stPg .grp .gt b{display:block;font:800 15px var(--fd,inherit)}
#stPg .grp .gt small{display:block;font-size:11.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#stPg .grp .gc{font:800 12px var(--fd,inherit);color:var(--g1);background:rgba(245,165,36,.12);border:1px solid rgba(245,165,36,.3);padding:4px 10px;border-radius:99px}
#stPg .path{position:relative;margin:4px 0}
#stPg .path svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#stPg .nd{position:absolute;width:120px;margin-left:-60px;display:flex;flex-direction:column;align-items:center;gap:7px;background:none;border:0;padding:0;color:#fff;animation:stIn .45s both}
#stPg .nd .ob{position:relative;width:70px;height:70px;border-radius:50%;display:grid;place-items:center;font-size:28px;
  background:radial-gradient(circle at 35% 30%,#2A3466,#121A3D 70%);border:2px solid rgba(255,255,255,.12);box-shadow:0 10px 24px -8px rgba(0,0,0,.8),inset 0 -6px 14px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.08)}
#stPg .nd .ob .nm{position:absolute;bottom:-4px;right:-4px;min-width:24px;height:24px;padding:0 6px;border-radius:99px;background:#0A0F26;border:1.5px solid rgba(255,255,255,.2);font:800 11px/21px var(--fd,inherit);color:#C9CEEA}
#stPg .nd.done .ob{background:radial-gradient(circle at 35% 30%,#FFE9B0,#F5A524 55%,#9A5A08);border-color:#FFE29A;box-shadow:0 0 24px rgba(245,165,36,.45),inset 0 -6px 14px rgba(0,0,0,.25)}
#stPg .nd.done .ob .nm{background:var(--ok);border-color:#0A0F26;color:#04210F}
#stPg .nd.cur .ob{background:radial-gradient(circle at 35% 30%,#7FF0FF,#1BA6C9 55%,#0B4A63);border-color:#BFF7FF;animation:stPulse 2s infinite}
#stPg .nd.wip .ob{border-color:rgba(94,231,255,.6)}
#stPg .nd .ob svg.ring{position:absolute;inset:-6px;width:82px;height:82px;transform:rotate(-90deg)}
#stPg .nd .lb{font:800 12.5px/1.35 var(--fd,inherit);text-align:center;max-width:120px;text-shadow:0 2px 8px #000}
#stPg .nd .lb small{display:block;font:500 10.5px var(--fb,inherit);color:var(--mut)}
#stPg .nd .bub{position:absolute;top:-34px;white-space:nowrap;font:800 12px var(--fd,inherit);color:#04212B;background:var(--cy);padding:5px 12px;border-radius:12px;box-shadow:0 8px 20px rgba(94,231,255,.4);animation:stFloat 2.2s ease-in-out infinite}
#stPg .nd .bub:after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-top-color:var(--cy);border-bottom:0}
/* الورقة السفلية */
#stPg .shd{position:absolute;inset:0;z-index:20;background:rgba(2,4,14,.6);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:stFade .25s both}
@keyframes stFade{from{opacity:0}}
#stPg .sh{position:absolute;left:0;right:0;bottom:0;z-index:21;max-height:86%;overflow-y:auto;border-radius:30px 30px 0 0;padding:10px 18px calc(env(safe-area-inset-bottom,0px) + 22px);
  background:linear-gradient(180deg,#141C45,#0B1130);border-top:1px solid rgba(255,255,255,.14);box-shadow:0 -30px 60px rgba(0,0,0,.6);animation:stUp .35s cubic-bezier(.2,.9,.3,1) both}
@keyframes stUp{from{transform:translateY(100%)}}
#stPg .sh .hd{width:44px;height:5px;border-radius:9px;background:rgba(255,255,255,.22);margin:2px auto 14px}
#stPg .sh .sk{display:flex;align-items:center;gap:14px}
#stPg .sh .sk .ob{width:62px;height:62px;flex:none;border-radius:20px;display:grid;place-items:center;font-size:28px;background:linear-gradient(135deg,rgba(156,140,255,.35),rgba(94,231,255,.15));border:1px solid rgba(255,255,255,.16)}
#stPg .sh .sk b{display:block;font:900 19px/1.3 var(--fd,inherit)}
#stPg .sh .sk small{display:block;font-size:12.5px;color:var(--mut);margin-top:3px}
#stPg .sh .ss{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:16px 0}
#stPg .sh .ss button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 2px 10px;border-radius:18px;border:1px solid var(--line);background:var(--glass);color:#fff;font:700 12px var(--fb,inherit)}
#stPg .sh .ss button i{font-style:normal;font-size:20px}
#stPg .sh .ss button em{font-style:normal;font-size:10.5px;color:var(--mut);font-weight:500}
#stPg .sh .ss button.ok{border-color:rgba(61,220,151,.45);background:rgba(61,220,151,.08)}
#stPg .sh .ss button.ok em{color:var(--ok)}
#stPg .sh .info{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
#stPg .sh .info span{font-size:12px;color:#D6DAF2;background:var(--glass);border:1px solid var(--line);padding:6px 10px;border-radius:99px}
#stPg .zBtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:15px;border:0;border-radius:18px;background:var(--gg);color:#231500;font:800 16px var(--fd,inherit);box-shadow:0 14px 30px -12px rgba(245,165,36,.7),inset 0 1px 0 rgba(255,255,255,.5)}
#stPg .zBtn.gh{background:var(--glass2);color:#fff;border:1px solid var(--line);box-shadow:none;font-size:14.5px}
#stPg .zBtn+.zBtn{margin-top:10px}
/* شريط الخطوات */
#stPg .zSeg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 16px 8px;padding:5px;border-radius:20px;background:rgba(255,255,255,.05);border:1px solid var(--line)}
#stPg .zSeg button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:15px;padding:8px 2px 7px;background:none;color:var(--mut);font:700 11.5px var(--fb,inherit);transition:.25s}
#stPg .zSeg button i{font-style:normal;font-size:17px;filter:grayscale(.6);opacity:.75}
#stPg .zSeg button.on{background:var(--gg);color:#231500;box-shadow:0 8px 20px -6px rgba(245,165,36,.6)}
#stPg .zSeg button.on i{filter:none;opacity:1}
#stPg .zSeg button.ok:not(.on):after{content:"";position:absolute;top:7px;right:12px;width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 8px var(--ok)}
/* ====== مشغّل الشرح ====== */
#stPg .zStg{border-radius:28px;padding:12px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.025));border:1px solid var(--line);box-shadow:0 30px 60px -30px rgba(0,0,0,.9)}
#stPg .stPhs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 2px 8px}
#stPg .stPhs::-webkit-scrollbar{display:none}
#stPg .stPhs span{flex:none;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.05);border:1px solid var(--line);color:var(--mut);font:700 11.5px var(--fd,inherit)}
#stPg .stPhs span.on{background:var(--gg);color:#231500;border-color:transparent}
#stPg .stPhs span.ok{color:var(--ok)}
#stPg .stPhs span.ok:before{content:"✓ "}
#stPg .stTop{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 4px 10px}
#stPg .chip{display:inline-flex;align-items:center;gap:6px;font:700 11.5px var(--fb,inherit);padding:5px 11px;border-radius:99px;background:rgba(94,231,255,.1);color:var(--cy);border:1px solid rgba(94,231,255,.2);max-width:72%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#stPg .cnt{font:800 12px var(--fd,inherit);color:#fff;background:rgba(255,255,255,.08);padding:5px 10px;border-radius:99px}
#stPg .zBrd{position:relative;height:clamp(150px,calc(100dvh - 590px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)),320px);border-radius:22px;padding:18px 16px;overflow:hidden;
  background:radial-gradient(120% 90% at 50% 0%,rgba(94,231,255,.10),transparent 60%),linear-gradient(180deg,#0E1638,#0A1030);border:1px solid rgba(94,231,255,.18);box-shadow:inset 0 0 40px rgba(94,231,255,.06)}
#stPg .zBrd:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,rgba(255,255,255,.018) 28px 29px);pointer-events:none}
#stPg .bIn{position:relative;height:100%;overflow-y:auto;display:flex;flex-direction:column;text-align:center;scrollbar-width:none;animation:stIn .5s cubic-bezier(.2,.8,.3,1) both}
#stPg .bIn::-webkit-scrollbar{display:none}
#stPg .bIn>*{flex-shrink:0}
#stPg .bIn>:first-child{margin-top:auto}
#stPg .bIn>:last-child{margin-bottom:auto}
#stPg .b-t{font:900 26px/1.3 var(--fd,inherit);background:linear-gradient(90deg,#FFF3CF,#FFC24A);-webkit-background-clip:text;background-clip:text;color:transparent}
#stPg .b-s{font-size:15px;color:#E6E9FA;margin-top:8px;line-height:1.7}
#stPg .b-k{font:800 13px var(--fd,inherit);color:var(--cy);margin-bottom:8px;letter-spacing:.2px}
#stPg .b-v{font:800 19px/1.6 var(--fd,inherit);color:#fff}
#stPg .b-l{list-style:none;margin:0 auto;padding:0;text-align:right;display:inline-flex;flex-direction:column;gap:7px;max-width:100%}
#stPg .b-l li{display:flex;gap:9px;align-items:flex-start;font:600 14.5px/1.55 var(--fb,inherit);color:#fff}
#stPg .b-l li i{flex:none;width:22px;height:22px;border-radius:8px;background:rgba(245,165,36,.18);color:var(--g1);font:800 11.5px/22px var(--fd,inherit);font-style:normal;text-align:center;margin-top:1px}
#stPg .b-q{font:700 17px/1.8 var(--fd,inherit);color:#fff;position:relative;padding:0 14px}
#stPg .b-q:before{content:"❝";display:block;font-size:34px;line-height:1;color:var(--g2);opacity:.7;margin-bottom:4px}
#stPg .b-vr{font:700 16.5px/2.05 var(--fd,inherit);color:#fff}
#stPg .b-vr span{display:block}
#stPg .b-vr span:nth-child(odd){color:#FFE7B0}
#stPg .b-pre{font:700 12px var(--fb,inherit);color:var(--cy);margin-bottom:2px}
#stPg .b-ay{font-family:"Amiri Quran","Amiri",serif;font-size:19px;line-height:2.05;color:#FFF3D0;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
#stPg .b-dq{font:800 15px/1.65 var(--fd,inherit);color:var(--g1);margin:4px 0 8px}
#stPg .b-dq em{font-style:normal;font-size:11px;background:rgba(245,165,36,.2);color:#FFE6A8;border-radius:7px;padding:1px 8px;margin-left:6px;vertical-align:2px}
#stPg .b-da{font:500 14px/1.8 var(--fb,inherit);color:#E9ECFB;text-align:right;background:rgba(255,255,255,.04);border:1px solid var(--line);border-right:3px solid var(--g2);border-radius:14px;padding:9px 12px}
#stPg .b-qv{font-family:"Amiri Quran","Amiri",serif;font-size:22px;line-height:2.15;color:#FFF6DC;direction:rtl}
#stPg .b-qv .no{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 4px;margin:0 3px;border-radius:50%;border:1.5px solid var(--g2);font:700 13px var(--fd,inherit);color:var(--g1);vertical-align:middle}
#stPg .b-hz{display:inline-flex;align-items:center;gap:5px;font:800 11px var(--fd,inherit);color:#231500;background:var(--gg);padding:3px 10px;border-radius:99px;margin:0 auto 6px}
#stPg .b-mn{margin-top:10px;font:500 13.5px/1.8 var(--fb,inherit);color:#DDE2F8;text-align:right;background:rgba(94,231,255,.06);border:1px solid rgba(94,231,255,.16);border-radius:14px;padding:9px 12px}
#stPg .b-mn b{color:var(--cy);font-weight:800}
#stPg .b-rc{margin-top:8px;font:700 11.5px var(--fb,inherit);color:var(--cy)}
/* الأستاذ والترجمة */
#stPg .tRow{display:flex;align-items:flex-end;gap:12px;margin-top:12px}
#stPg .tAv{position:relative;width:104px;height:122px;flex:none}
#stPg .tAv:before{content:"";position:absolute;left:50%;bottom:0;width:104px;height:104px;margin-left:-52px;border-radius:50%;background:radial-gradient(circle,rgba(245,165,36,.35),rgba(156,140,255,.15) 55%,transparent 70%)}
#stPg .tAv .tchW{position:absolute;inset:0}
#stPg .cap{flex:1;min-width:0;border-radius:20px;padding:10px 12px 12px;background:rgba(5,8,26,.55);border:1px solid var(--line);transition:border-color .3s,box-shadow .3s}
#stPg .cap.live{border-color:rgba(245,165,36,.4);box-shadow:0 0 0 1px rgba(245,165,36,.15),0 10px 30px -10px rgba(245,165,36,.35)}
#stPg .cap.qr{border-color:rgba(94,231,255,.5);box-shadow:0 0 0 1px rgba(94,231,255,.2),0 10px 30px -10px rgba(94,231,255,.4)}
#stPg .cap .who{display:flex;align-items:center;gap:7px;font:800 12px var(--fd,inherit);color:var(--g1);margin-bottom:5px}
#stPg .cap .who .wv{display:inline-flex;gap:2px;height:12px;align-items:center;margin-right:auto}
#stPg .cap .who .wv i{width:3px;height:100%;border-radius:2px;background:currentColor;transform:scaleY(.3);opacity:.5}
#stPg .cap.live .who .wv i,#stPg .cap.qr .who .wv i{animation:stWave .8s ease-in-out infinite;opacity:1}
#stPg .cap .who .wv i:nth-child(2){animation-delay:.15s!important}#stPg .cap .who .wv i:nth-child(3){animation-delay:.3s!important}#stPg .cap .who .wv i:nth-child(4){animation-delay:.45s!important}
#stPg .cap.qr .who{color:var(--cy)}
#stPg .capT{min-height:88px;display:flex;align-items:center}
#stPg .capT>div{width:100%}
#stPg .capT span{display:none}
#stPg .capT span.on{display:block;color:#fff;font:700 15px/1.8 var(--fb,inherit);animation:stIn .3s both}
#stPg .capT span.qs{font-family:"Amiri Quran","Amiri",serif;font-size:16px;line-height:2}
#stPg .capT span.qs.on{color:#FFE9B0}
/* التقدّم والتحكم */
#stPg .prg{margin:14px 4px 0}
#stPg .prg .tx{display:flex;justify-content:space-between;font:700 12px var(--fb,inherit);color:var(--mut);margin-bottom:6px}
#stPg .prg .tx b{color:#fff;font-family:var(--fd,inherit)}
#stPg .prg .tr{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.08)}
#stPg .prg .tr i{position:absolute;inset:0 auto 0 0;border-radius:9px;background:linear-gradient(90deg,var(--cy),var(--g2));transition:width .4s}
html[dir=rtl] #stPg .prg .tr i,#stPg[dir=rtl] .prg .tr i{left:auto;right:0}
#stPg .prg .tr em{position:absolute;top:-3px;width:2px;height:12px;border-radius:2px;background:rgba(255,255,255,.35)}
#stPg .ctl{display:flex;align-items:center;justify-content:center;gap:14px;margin:16px 0 4px}
#stPg .ctl button{width:50px;height:50px;border-radius:50%;border:1px solid var(--line);background:var(--glass);color:#fff;font-size:17px;display:grid;place-items:center}
#stPg .ctl .pp{width:76px;height:76px;border:0;background:var(--gg);color:#231500;font-size:27px;box-shadow:0 14px 34px -8px rgba(245,165,36,.75),inset 0 2px 0 rgba(255,255,255,.5)}
#stPg .ctl .sm{font:800 13px var(--fd,inherit)}
#stPg .zHint{text-align:center;font-size:12px;color:var(--mut);margin-top:6px}
#stPg .done{margin-top:14px;padding:16px;border-radius:22px;text-align:center;background:linear-gradient(135deg,rgba(61,220,151,.16),rgba(94,231,255,.06));border:1px solid rgba(61,220,151,.35);animation:stIn .5s both}
#stPg .done b{display:block;font:900 18px var(--fd,inherit);margin-bottom:10px}
/* خطة الدرس */
#stPg .pl-s{font:800 12.5px var(--fd,inherit);color:var(--g1);margin:14px 4px 6px}
#stPg .pl-i{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:none;border:0;border-radius:14px;padding:9px 8px;color:#E3E6F5;font:500 13.5px var(--fb,inherit)}
#stPg .pl-i span{flex:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.55}
#stPg .pl-i i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:800 11px var(--fd,inherit);font-style:normal;background:rgba(255,255,255,.08);color:var(--mut)}
#stPg .pl-i.ok{color:#8E95B8}#stPg .pl-i.ok i{background:rgba(61,220,151,.18);color:var(--ok)}
#stPg .pl-i.on{background:rgba(245,165,36,.12);color:#fff}#stPg .pl-i.on i{background:var(--g2);color:#231500}
/* نصيحة الأستاذ أعلى الخطوات */
#stPg .tip{display:flex;gap:12px;align-items:center;margin:4px 0 14px;animation:stIn .4s both}
#stPg .tip .tchW{width:74px;height:88px;flex:none;position:relative}
#stPg .tip .bu{flex:1;padding:12px 14px;border-radius:20px 20px 20px 6px;background:var(--glass2);border:1px solid var(--line);font-size:13.5px;line-height:1.75;color:#E6E9FA}
#stPg .tip .bu b{color:var(--g1)}
/* المصحف */
#stPg .mus{position:relative;border-radius:26px;padding:16px 14px 14px;color:#2A2113;
  background:radial-gradient(120% 80% at 50% 0%,#FFFBEF,#F7EBCB 70%,#EEDDB0);border:2px solid #C9A24A;box-shadow:inset 0 0 0 5px #F7EBCB,inset 0 0 0 6.5px #C9A24A,0 30px 60px -30px rgba(0,0,0,.9)}
#stPg .mus .sn{margin:4px auto 10px;max-width:250px;text-align:center;padding:7px 18px;border-radius:14px;font:800 15px var(--fd,inherit);color:#F7EBCB;background:linear-gradient(135deg,#1E5B4A,#0F3B30);border:2px solid #C9A24A;box-shadow:0 6px 14px -6px rgba(0,0,0,.4)}
#stPg .mus .sn small{display:block;font:600 11px var(--fb,inherit);color:#E9D9A8}
#stPg .mus .tx{font-family:"Amiri Quran","Amiri",serif;font-size:23px;line-height:2.35;text-align:justify;text-align-last:center;direction:rtl}
#stPg .mus .ay{cursor:pointer;border-radius:10px;padding:2px 2px;transition:background .25s,color .25s}
#stPg .mus .ay.on{background:#F3D98C;box-shadow:0 0 0 3px #F3D98C}
#stPg .mus .no{display:inline-grid;place-items:center;min-width:30px;height:30px;margin:0 2px;border-radius:50%;border:1.5px solid #B8862B;font:700 13px var(--fd,inherit);color:#7A5410;background:#FFF6DA;vertical-align:middle;line-height:1}
#stPg .mus.hid .ay:not(.rv) .t{color:transparent;text-shadow:0 0 12px rgba(80,60,20,.55)}
#stPg .qbar{display:flex;gap:8px;margin:12px 0 4px}
#stPg .qbar button{flex:1;padding:11px 4px;border-radius:16px;border:1px solid var(--line);background:var(--glass);color:#fff;font:700 12.5px var(--fb,inherit)}
#stPg .qbar button.pr{background:var(--gg);color:#231500;border:0;flex:1.4}
#stPg .note{font-size:11.5px;color:var(--mut);text-align:center;margin-top:8px}
#stPg .paper{border-radius:24px;padding:16px;background:linear-gradient(180deg,#FFFBEF,#F3E6C4);color:#2A2113;border:1.5px solid #D8BB78;margin-bottom:12px;box-shadow:0 20px 40px -24px rgba(0,0,0,.9)}
#stPg .paper h4{margin:0 0 10px;font:800 14px var(--fd,inherit);color:#6B4A0F}
#stPg .paper .ps{font:700 17px/2.1 var(--fd,inherit);text-align:center;white-space:pre-line}
#stPg .paper .pf{display:flex;justify-content:flex-end;margin-top:8px}
#stPg .paper .pf button{border:0;border-radius:12px;padding:8px 14px;background:#2A2113;color:#F7EBCB;font:700 12.5px var(--fb,inherit)}
#stPg .sec{font:800 13px var(--fd,inherit);color:var(--g1);margin:18px 4px 10px;display:flex;align-items:center;gap:8px}
#stPg .sec:after{content:"";flex:1;height:1px;background:var(--line)}
/* بطاقات الأسئلة */
#stPg .wqH{display:flex;align-items:center;gap:14px;padding:14px;border-radius:22px;background:var(--glass);border:1px solid var(--line);margin-bottom:12px}
#stPg .wqH .rg{width:58px;height:58px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--ok) calc(var(--p,0)*1%),rgba(255,255,255,.1) 0);position:relative}
#stPg .wqH .rg:before{content:"";position:absolute;inset:5px;border-radius:50%;background:#0B1130}
#stPg .wqH .rg b{position:relative;font:800 14px var(--fd,inherit)}
#stPg .wqH div b{display:block;font:800 15px var(--fd,inherit)}
#stPg .wqH div small{font-size:12px;color:var(--mut)}
#stPg .qc{border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.03));border:1px solid var(--line);margin-bottom:10px;overflow:hidden;animation:stIn .4s both;transition:border-color .3s}
#stPg .qc.done{border-color:rgba(61,220,151,.4)}
#stPg .qc .q{display:flex;gap:11px;padding:14px 14px 12px;cursor:pointer;align-items:flex-start}
#stPg .qc .q .n{flex:none;width:28px;height:28px;border-radius:10px;display:grid;place-items:center;background:rgba(245,165,36,.16);color:var(--g1);font:800 12.5px var(--fd,inherit)}
#stPg .qc.done .q .n{background:rgba(61,220,151,.2);color:var(--ok)}
#stPg .qc .q p{flex:1;margin:0;font:700 14.5px/1.75 var(--fd,inherit);color:#fff}
#stPg .qc .q p .ayx{font-family:"Amiri Quran","Amiri",serif;font-weight:400;color:#FFE9B0;font-size:15.5px}
#stPg .qc .q .ch{flex:none;color:var(--mut);transition:transform .3s;margin-top:4px}
#stPg .qc.open .q .ch{transform:rotate(180deg)}
#stPg .qc .a{display:none;margin:0 14px 12px;padding:12px 14px;border-radius:16px;background:rgba(5,8,26,.55);border-right:3px solid var(--g2);font:500 14px/1.9 var(--fb,inherit);color:#E6E9FA;white-space:pre-line}
#stPg .qc.open .a{display:block;animation:stIn .3s both}
#stPg .qc .a.qf{font-family:"Amiri Quran","Amiri",serif;font-size:17.5px;line-height:2.1;color:#FFF3D0}
#stPg .qc .f{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:0 14px 12px}
#stPg .qc .f .sp{flex:1}
#stPg .tg{font:700 11px var(--fb,inherit);padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.07);color:#D2D6EE}
#stPg .tg.hot{background:rgba(245,165,36,.16);color:#FFD98A}
#stPg .ab{border:1px solid var(--line);border-radius:12px;padding:7px 12px;background:var(--glass);color:#fff;font:700 12px var(--fb,inherit)}
#stPg .ab.ok{background:rgba(61,220,151,.16);border-color:rgba(61,220,151,.45);color:var(--ok)}
/* الاختبارات */
#stPg .xc{display:flex;gap:14px;align-items:center;width:100%;text-align:right;padding:16px;border-radius:24px;margin-bottom:12px;border:1px solid var(--line);color:#fff;background:linear-gradient(135deg,rgba(156,140,255,.18),rgba(255,255,255,.03));animation:stIn .45s both}
#stPg .xc.w{background:linear-gradient(135deg,rgba(245,165,36,.18),rgba(255,255,255,.03))}
#stPg .xc.v{background:linear-gradient(135deg,rgba(94,231,255,.16),rgba(255,255,255,.03))}
#stPg .xc .xi{width:56px;height:56px;flex:none;border-radius:18px;display:grid;place-items:center;font-size:26px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}
#stPg .xc .xt{flex:1;min-width:0}
#stPg .xc .xt b{display:block;font:800 16px var(--fd,inherit)}
#stPg .xc .xt small{display:block;font-size:12.5px;color:var(--mut);margin-top:3px;line-height:1.5}
#stPg .xc .xs{flex:none;font:800 12px var(--fd,inherit);padding:6px 10px;border-radius:12px;background:rgba(255,255,255,.08)}
#stPg .xc .xs.ok{background:rgba(61,220,151,.18);color:var(--ok)}
#stPg .xsub{font-size:12px;color:var(--mut);margin:-4px 4px 12px}
/* التحدي السريع */
#stPg .qz{border-radius:24px;padding:16px;background:var(--glass);border:1px solid var(--line)}
#stPg .qz .h{display:flex;justify-content:space-between;font:700 12px var(--fb,inherit);color:var(--mut);margin-bottom:10px}
#stPg .qz .qq{font:800 16.5px/1.7 var(--fd,inherit);margin-bottom:12px}
#stPg .qz .op{display:block;width:100%;text-align:right;margin-bottom:8px;padding:13px 14px;border-radius:16px;border:1px solid var(--line);background:rgba(5,8,26,.5);color:#fff;font:600 14.5px/1.6 var(--fb,inherit);transition:.2s}
#stPg .qz .op.ok{background:rgba(61,220,151,.18);border-color:var(--ok)}
#stPg .qz .op.no{background:rgba(255,107,129,.16);border-color:var(--bad)}
#stPg .qz .ex{margin-top:6px;font-size:13px;line-height:1.7;color:#D6DAF2;padding:10px 12px;border-radius:14px;background:rgba(94,231,255,.07)}
#stPg .res{text-align:center;padding:18px 0}
#stPg .res .big{font:900 54px var(--fd,inherit);background:linear-gradient(90deg,#FFF3CF,#FFC24A);-webkit-background-clip:text;background-clip:text;color:transparent}
#stPg .res .tchW{width:150px;height:176px;margin:0 auto;position:relative}
html.native #stPg .zHero,html.native #stPg .shd,html.native #stH .ib{backdrop-filter:none;-webkit-backdrop-filter:none}
@media (min-width:640px){#stB{padding-left:max(16px,calc(50% - 300px));padding-right:max(16px,calc(50% - 300px))}#stPg .zSeg{margin-left:max(16px,calc(50% - 300px));margin-right:max(16px,calc(50% - 300px))}}
@media (prefers-reduced-motion:reduce){#stPg *{animation-duration:.01ms!important;animation-iteration-count:1!important}}
#stPg>#stSh{position:absolute;inset:0;z-index:30;pointer-events:none}
#stPg #stSh>*{pointer-events:auto}
#stPg .ob .sym{width:34px;height:34px;color:#EAF6FF;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}
#stPg .nd.done .ob .sym{color:#3A2100;filter:none}
#stPg .nd.cur .ob .sym{color:#04212B;filter:none}
#stPg .sh .sk .ob .sym{width:34px;height:34px;color:#fff}
#stPg .ytBox{position:relative;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;border:1px solid rgba(255,255,255,.14);margin:6px 0}
#stPg .ytBox iframe,#stPg .ytBox>div{position:absolute;inset:0;width:100%!important;height:100%!important;border:0}
#stPg .ytWait{position:absolute;inset:0;display:grid;place-items:center;padding:12px;text-align:center;font:700 13px/1.7 var(--fb,inherit);color:var(--mut);background:radial-gradient(circle,rgba(94,231,255,.1),transparent 70%)}
#stPg .ytC{margin:0 0 12px}
#stPg .ytP{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:100%;border:0;background:radial-gradient(circle at 50% 40%,#2B2350,#0B0F24);color:#fff;font:800 14px var(--fd,inherit)}
#stPg .ytP span{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:var(--gg);color:#231500;font-size:22px;box-shadow:0 10px 30px rgba(245,165,36,.5)}
#stPg .ytAlt{display:flex;gap:6px;flex-wrap:wrap}
#stPg .ytA{border:1px solid #D8BB78;background:#FFF6DA;color:#6B4A0F;border-radius:99px;padding:6px 12px;font:700 11.5px var(--fb,inherit)}
#stPg .ytA.on{background:#2A2113;color:#F7EBCB;border-color:#2A2113}
#stH .pdfB{width:auto;padding:0 12px;background:linear-gradient(135deg,rgba(255,226,154,.18),rgba(245,165,36,.12));border-color:rgba(245,165,36,.4);color:var(--g1)}
#stH .pdfB span{font:900 12px var(--fd,inherit);letter-spacing:.5px}
`;
let pg = null, tk = "m", cur = 0, step = 0, play = null, sheetOn = false, ignorePop = 0;
/* v404: سجل خطوات داخل الدرس، حتى «رجوع» يرجعك للخطوة اللي قبلها بالضبط (مو لبداية الرحلة) */
let NS = [], nsR = 0;
function nsPop(){ const it = NS.pop(); if (!it) return false; nsR = 1; stBk = 1; try { lesson(it[0], it[1], true); } finally { nsR = 0; } return true; }
const tch = cls => '<div class="tchW '+(cls||"")+'">'+(window.BT&&BT.dressSVG?BT.dressSVG(teacherSVG()):teacherSVG())+'</div>';
const AR = n => arN(n);
function mount(){
  if (!$("stCss")) { const s = document.createElement("style"); s.id = "stCss"; s.textContent = CSS; document.head.appendChild(s); }
  pg = document.createElement("div"); pg.id = "stPg"; pg.setAttribute("dir","rtl");
  pg.innerHTML = '<div class="bg"><canvas id="stSky"></canvas></div><div id="stH"></div><div id="stSt"></div><div id="stB"></div><div id="stSh"></div>';
  document.body.appendChild(pg); document.body.style.overflow = "hidden";
  pg.addEventListener("pointerdown", () => { TTS.unlock(); QA.unlock(); }, true);
  sky();
}
function sky(){
  const cv = $("stSky"), ctx = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio||1), few = document.documentElement.classList.contains("native");
  let W = 0, H = 0, st = [];
  const rs = () => { W = cv.width = pg.clientWidth*dpr; H = cv.height = pg.clientHeight*dpr;
    st = Array.from({length: few?50:100}, () => ({ x:Math.random()*W, y:Math.random()*H, r:(Math.random()*1.2+.25)*dpr, p:Math.random()*6.3, s:.4+Math.random()*1.2, v:(Math.random()*.1+.02)*dpr, g:Math.random()<.16 })); };
  rs(); window.addEventListener("resize", rs);
  let last = 0;
  const fr = t => {
    if (!pg || !cv.isConnected) { window.removeEventListener("resize", rs); return; }
    if (t - last > 50 && !document.hidden) { last = t; ctx.clearRect(0,0,W,H);
      for (const q of st) { q.p += .03*q.s; q.y -= q.v; if (q.y < 0) { q.y = H; q.x = Math.random()*W; }
        ctx.globalAlpha = .25 + .75*Math.abs(Math.sin(q.p)); ctx.fillStyle = q.g ? "#FFD98A" : "#D6ECFF";
        ctx.beginPath(); ctx.arc(q.x, q.y, q.g ? q.r*1.3 : q.r, 0, 6.283); ctx.fill(); } }
    requestAnimationFrame(fr);
  };
  requestAnimationFrame(fr);
}
function header(t, sub, ring, pdf){
  $("stH").innerHTML = '<button type="button" class="ib" id="stX" aria-label="رجوع">'+(cur ? "→" : "✕")+'</button><div class="tt"><b>'+esc(t)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'
    + (ring != null ? '<div class="rg" style="--p:'+ring+'"><span>'+ring+'%</span></div>' : '')
    + (pdf ? '<button type="button" class="ib pdfB" id="stPdf" aria-label="ملف PDF للموضوع"><span>PDF</span></button>' : '');
  if (pdf) $("stPdf").onclick = () => { stopAll(); printTopic(pdf); };
  $("stX").onclick = () => { stopAll(); try { history.back(); } catch(e){ back(); } };
}
/* v406: كل خطوة تتذكر وين جنت نازل بيها، والرجوع يرجعك لنفس المكان */
let stKey = "", stScr = {}, stBk = 0;
function body(h){ const b = $("stB"); if (stKey) stScr[stKey] = b.scrollTop; b.innerHTML = h; const k = cur ? cur + ":" + step : "home"; stKey = k;
  const y = stBk ? (stScr[k] || 0) : 0; stBk = 0; b.scrollTop = y; if (y) { requestAnimationFrame(() => b.scrollTop = y); setTimeout(() => b.scrollTop = y, 200); } return b; }
function stopAll(){ if (play) play.stop(); TTS.stop(); QA.stop(); YT.stop(); }
function back(){ stopAll(); if (sheetOn) { hideSheet(); return; } if (NS.length && nsPop()) return; if (cur) { cur = 0; stBk = 1; home(); return; } close(); }
function close(){ stopAll(); hideSheet(); if (pg) { pg.remove(); pg = null; } document.body.style.overflow = ""; document.removeEventListener("visibilitychange", onVis); window.STUDY.isOpen = false; }
function onVis(){ if (document.hidden && play) play.pause(); }

/* ---------- الرئيسية: طريق الرحلة ---------- */
const ZZ = [0, 26, 34, 26, 0, -26, -34, -26];
function home(){
  cur = 0; NS = []; stopAll(); $("stSt").innerHTML = "";
  const L = LESSONS(), dn = L.filter(isDone).length, pct = Math.round(dn/Math.max(1,L.length)*100);
  const nxt = L.find(l => !isDone(l)) || L[0] || {};
  header(C.trip+" ويا أستاذ بصمة", "مدرسين بصمة · "+L.length+" محطة", pct);
  const last = P.last && L.find(x => x.n === P.last), lp = last && (P.L[last.n]||{});
  const goL = last && !isDone(last) ? last : nxt, gp = P.L[goL.n] || {};
  const stepNm = ["الشرح","احفظ","الوزاري","الاختبار"][Math.min(3, gp.s||0)];
  const wqN = L.reduce((a,l) => a + wqOf(l.n).filter(x => !C.isHifz(x)).length, 0);
  let h = '<div class="zHero"><div class="pl"></div><div class="htop"><div class="hx"><span class="ey">✦ مدرسين بصمة · '+esc(C.name)+'</span>'
    + '<h2>'+esc(C.trip)+'</h2><p>'+esc(C.desc)+'</p></div><div class="tb">'+tch("")+'</div></div>'
    + '<div class="hst"><div><b>'+AR(dn)+'/'+AR(L.length)+'</b><span>محطة مكتملة</span></div><div><b>'+AR(wqN)+'</b><span>سؤال مشروح</span></div><div><b>'+AR(pct)+'٪</b><span>من الرحلة</span></div></div>'
    + '<div class="pbar"><i style="width:'+pct+'%"></i></div>'
    + '<button type="button" class="cta" id="stGo"><span class="pi">▶</span><span><b>'+(P.last ? "كمّل من وين ما وقفت" : "ابدأ الرحلة")+'</b><small>'+esc(goL.sh||"")+' · '+stepNm+((gp.s||0)===0&&gp.i>0?" · الفقرة "+AR(gp.i+1):"")+'</small></span></button></div>';
  // المجموعات
  const groups = []; L.forEach(l => { const g = C.group(l); let G = groups[groups.length-1]; if (!G || G.t !== g[0]) groups.push(G = { t:g[0], ic:g[1], ls:[] }); G.ls.push(l); });
  let idx = 0;
  groups.forEach((G, gi) => {
    const gd = G.ls.filter(isDone).length;
    h += '<div class="grp"><span class="gi">'+esc(G.ic)+'</span><span class="gt"><b>'+esc(G.t)+'</b><small>'+esc(G.ls.map(x=>x.sh).join(" · "))+'</small></span><span class="gc">'+AR(gd)+'/'+AR(G.ls.length)+'</span></div>';
    const RH = 128, H = G.ls.length*RH + 20;
    let pts = [];
    let nodes = '';
    G.ls.forEach((l, j) => {
      const x = 50 + ZZ[(idx++) % ZZ.length], y = 26 + j*RH + 35;
      pts.push([x, y]);
      const p = P.L[l.n] || {}, d = isDone(l), c = l.n === nxt.n, w = !d && (p.s > 0 || p.i > 0);
      const kd = C.kind(l), sp = d ? 100 : Math.round(((p.s||0) + (p.s ? 0 : Math.min(.9, (p.i||0)/20)))/4*100);
      nodes += '<button type="button" class="nd'+(d?" done":c?" cur":w?" wip":"")+'" data-n="'+l.n+'" style="left:'+x+'%;top:'+(y-35)+'px;animation-delay:'+(j*50)+'ms">'
        + (c ? '<span class="bub">'+(p.s||p.i ? "كمّل" : "ابدأ هنا")+'</span>' : '')
        + '<span class="ob">'+sym(l)+(w&&!d?'<svg class="ring" viewBox="0 0 82 82"><circle cx="41" cy="41" r="38" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="4"/><circle cx="41" cy="41" r="38" fill="none" stroke="#5EE7FF" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(2.387*sp).toFixed(1)+' 999"/></svg>':'')+'<span class="nm">'+(d?"✓":AR(l.n))+'</span></span>'
        + '<span class="lb">'+esc(l.sh)+'<small>'+esc(kd[1])+'</small></span></button>';
    });
    let d = ""; pts.forEach((q, j) => { if (!j) { d += "M"+q[0]+" "+q[1]; return; } const p0 = pts[j-1], my = (p0[1]+q[1])/2; d += " C"+p0[0]+" "+my+" "+q[0]+" "+my+" "+q[0]+" "+q[1]; });
    h += '<div class="path" style="height:'+H+'px"><svg viewBox="0 0 100 '+H+'" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>'+nodes+'</div>';
  });
  const b = body(h);
  b.querySelectorAll(".nd").forEach(x => x.onclick = () => { vib(10); showSheet(+x.dataset.n); });
  $("stGo").onclick = () => lesson(goL.n, Math.min(3, gp.s||0));
  const cn = b.querySelector(".nd.cur"); if (cn && dn) setTimeout(() => cn.scrollIntoView({block:"center", behavior:"smooth"}), 300);
}
/* ورقة معاينة المحطة */
function showSheet(n){
  const l = LOF(n); if (!l.n) return;
  const p = P.L[n] || {}, kd = C.kind(l), g = C.group(l), all = wqOf(n), hz = all.filter(C.isHifz).length, d = isDone(l);
  const xi = exInfo(l), best = xi.map(x => x.best).filter(Boolean)[0];
  const nm = ["الشرح","احفظ","الوزاري","الاختبار"], ic = ["🎧","📖","🎯","📝"];
  const st = i => i === 3 ? (best || p.sc >= 0) : i < (p.s||0);
  $("stSh").innerHTML = '<div class="shd" id="stShD"></div><div class="sh"><div class="hd"></div>'
    + '<div class="sk"><span class="ob">'+sym(l)+'</span><span><b>'+esc(l.t)+'</b><small>'+esc(g[0])+' · '+esc(kd[1])+' · المحطة '+AR(n)+'</small></span></div>'
    + '<div class="ss">'+nm.map((x,i) => '<button type="button" data-s="'+i+'" class="'+(st(i)?"ok":"")+'"><i>'+ic[i]+'</i>'+x+'<em>'+(st(i)?"✓ تم":i===0&&p.i>0&&!(p.s>0)?"الفقرة "+AR(p.i+1):"—")+'</em></button>').join("")+'</div>'
    + '<div class="info"><span>🎧 '+AR(scenes(l).length)+' فقرة شرح</span><span>🎯 '+AR(all.length-hz)+' سؤال وزاري</span>'+(l.qr?'<span>📌 حفظ آيات '+AR(l.qr.a)+'–'+AR(l.qr.b)+'</span>':hz?'<span>📜 بيه حفظ</span>':'')+(best?'<span>⚡ أفضل نتيجة '+esc(best)+'</span>':'')+'</div>'
    + '<button type="button" class="zBtn" id="stShGo">'+(d ? "↻ راجع الدرس" : (p.s||p.i) ? "▶ كمّل الدرس" : "▶ ابدأ الشرح")+'</button>'
    + (PDF_ON ? '<button type="button" class="zBtn gh" id="stShPdf">📄 حمّل ملف الموضوع PDF</button>' : '')+'</div>';
  if (!sheetOn) { try { history.pushState({st:3}, ""); } catch(e){} }
  sheetOn = true;
  $("stShD").onclick = () => hideSheet(true);
  $("stSh").querySelectorAll(".ss button").forEach(x => x.onclick = () => fromSheet(n, +x.dataset.s));
  $("stShGo").onclick = () => fromSheet(n, d ? 0 : Math.min(3, p.s||0));
  if ($("stShPdf")) $("stShPdf").onclick = () => printTopic(l);
}
function hideSheet(viaUI){
  if (!sheetOn) return; sheetOn = false;
  const s = $("stSh"); if (s) s.innerHTML = "";
  if (viaUI) { ignorePop = 1; try { history.back(); } catch(e){ ignorePop = 0; } }
}
function fromSheet(n, s){ sheetOn = false; $("stSh").innerHTML = ""; try { history.replaceState({st:2}, ""); } catch(e){} lesson(n, s, true); }

/* ---------- الدرس ---------- */
function lesson(n, s, noPush){
  const l = LOF(n); if (!l.n) return;
  if (cur && !nsR) { const ns = s != null ? s : step; if (cur !== n || step !== ns) NS.push([cur, step]); }
  if (!cur && !noPush) { try { history.pushState({st:2}, ""); } catch(e){} }
  cur = n; const p = LP(n); P.last = n; save();
  step = s != null ? s : Math.min(p.s||0, 3);
  const g = C.group(l), kd = C.kind(l);
  header(l.sh, g[0]+" · "+kd[1]+" · المحطة "+AR(n)+" من "+AR(LESSONS().length), null, PDF_ON ? l : null);
  const nm = ["الشرح","احفظ","الوزاري","اختبار"], ic = ["🎧","📖","🎯","📝"];
  const ok = i => i === 3 ? isDone(l) : i < (p.s||0);
  $("stSt").innerHTML = '<div class="zSeg">'+nm.map((x,i)=>'<button type="button" data-i="'+i+'" class="'+(i===step?"on ":"")+(ok(i)?"ok":"")+'"><i>'+ic[i]+'</i>'+x+'</button>').join("")+'</div>';
  $("stSt").querySelectorAll("button").forEach(x => x.onclick = () => { stopAll(); lesson(n, +x.dataset.i); });
  stopAll();
  [explain, hifz, wazari, tests][step](l);
}
function reach(n, s){ const p = LP(n); if ((p.s||0) < s) { p.s = s; save(); } }

/* ---------- الخطوة ١: الشرح ---------- */
function boardHTML(S){
  const b = S.b, k = b[0];
  if (k === "t") return '<div class="b-t">'+esc(b[1])+'</div>'+(b[2]?'<div class="b-s">'+esc(b[2])+'</div>':'');
  if (k === "f") return '<div class="b-k">'+esc(b[1])+'</div><div class="b-v">'+esc(b[2])+'</div>';
  if (k === "l") return '<div class="b-k">'+esc(b[1])+'</div><ul class="b-l">'+b[2].map((x,i)=>'<li><i>'+AR(i+1)+'</i><span>'+esc(x)+'</span></li>').join("")+'</ul>';
  if (k === "v") return '<div class="b-vr">'+b[1].map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
  if (k === "y") return '<div class="b-k">🎬 '+esc(b[1])+'</div><div class="ytBox" id="stYt"><div class="ytWait">▶ القصيدة تبدي بعد ما يخلص الأستاذ كلامه</div></div><div class="b-rc">'+esc(b[3])+' · من يوتيوب</div>';
  if (k === "h") return '<div class="b-k">📜 '+esc(b[1])+'</div><div class="b-vr">'+b[2].map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
  if (k === "qv") return (b[3] ? '<div><span class="b-hz">📌 مطلوبة للحفظ</span></div>' : '')
    + '<div class="b-qv">'+esc(qtxt(b[1],b[2])||"…")+' <span class="no">'+AR(b[2])+'</span></div>'
    + (b[4] ? '<div class="b-mn"><b>المعنى: </b>'+esc(b[4])+'</div>' : '');
  if (k === "d") {
    const m = String(b[1]).match(/^([^﴿]*)(﴿[^﴾]*﴾)([\s\S]*)$/), hot = b[3] ? '<em>🎯 وزاري</em>' : '';
    return (m ? (m[1].trim() ? '<div class="b-pre">'+esc(m[1].trim())+'</div>' : '')+'<div class="b-ay">'+esc(m[2])+'</div>'+(m[3].trim() ? '<div class="b-dq">'+hot+esc(m[3].trim())+'</div>' : '')
              : '<div class="b-dq">'+hot+esc(b[1])+'</div>') + '<div class="b-da">'+esc(b[2])+'</div>';
  }
  return '<div class="b-q">'+esc(b[1])+'</div>';
}
function explain(l){
  const sc = scenes(l), n = sc.length, p0 = LP(l.n);
  let i = (p0.i > 0 && p0.i < n) ? p0.i : 0, ci = 0, playing = false, alive = true, started = false, parts = [];
  const keep = () => { const q = LP(l.n); q.i = i < n ? i : 0; save(); };
  const say = j => { const S = sc[j]; if (S.qr) return "﴿"+(qtxt(S.qr[0],S.qr[1])||"")+"﴾ "+((TTS.iq && S.iq) || S.s || ""); return (TTS.iq && S.iq) || S.s; };
  const len = sc.reduce((a,x) => a + (x.s||"").length + (x.qr ? 160 : 0), 0);
  const bounds = []; sc.forEach((x,j) => { if (j && x.pn !== sc[j-1].pn) bounds.push(j); });
  const phs = []; sc.forEach(x => { if (!phs.includes(x.pn)) phs.push(x.pn); });
  const b = body('<div class="zStg"><div class="stPhs" id="stPhs">'+phs.map((p,j)=>'<span data-ph="'+j+'">'+esc(p)+'</span>').join("")+'</div><div class="stTop"><span class="chip" id="stPn"></span><span class="cnt" id="stCn"></span></div>'
    + '<div class="zBrd"><div class="bIn" id="stBd"></div></div>'
    + '<div class="tRow"><div class="tAv">'+tch("")+'</div><div class="cap" id="stCap"><div class="who"><span id="stWho">أستاذ بصمة</span><span class="wv"><i></i><i></i><i></i><i></i></span></div><div class="capT"><div id="stCT"></div></div></div></div>'
    + '<div class="prg"><div class="tx"><b id="stPN"></b><span id="stPT"></span></div><div class="tr"><i id="stPB"></i>'+bounds.map(j=>'<em style="right:'+(j/n*100).toFixed(2)+'%"></em>').join("")+'</div></div>'
    + '<div class="ctl"><button type="button" class="sm" id="stSp" aria-label="السرعة">'+TTS.rate+'×</button><button type="button" id="stPv" aria-label="السابق">⏭</button><button type="button" class="pp" id="stPP" aria-label="تشغيل">▶</button><button type="button" id="stNx" aria-label="التالي">⏮</button><button type="button" id="stPl" aria-label="خطة الدرس">☰</button></div>'
    + '<div class="zHint" id="stHint">'+(i > 0 ? "دوس ▶ وتكمّل من الفقرة "+AR(i+1) : "دوس ▶ وعلّي الصوت 🔊")+' · '+AR(n)+' فقرة · حوالي '+AR(Math.max(1, Math.round(len*0.072/60)))+' دقيقة</div>'
    + '<div id="stEnd"></div></div>'
    + '<div class="zHint" id="stNoV" style="margin-top:12px;display:none"></div>');
  const W = b.querySelector(".tAv .tchW"); TTS.face = W;
  if (l.qr) qLoad(l.qr.s, l.qr.ta || l.qr.a, l.qr.tb || l.qr.b).then(() => { if (alive && sc[i] && sc[i].qr) board(); });
  function board(){ const el = $("stBd"); if (!el) return; el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; el.innerHTML = boardHTML(sc[Math.min(i, n-1)]); el.scrollTop = 0; }
  function cap(k){
    const T = $("stCT"); if (!T) return;
    T.innerHTML = parts.map((x,j) => '<span class="'+(j===k?"on":"")+(x[0]==="﴿"?" qs":"")+'">'+esc(x)+'</span>').join("");
    if (k < 0 && T.children[0]) T.children[0].classList.add("on");
  }
  function dots(){
    const k = Math.min(i, n-1), fin = i >= n;
    $("stCn").textContent = AR(k+1)+" / "+AR(n); $("stPn").textContent = sc[k].pn;
    { const P = $("stPhs"); if (P) { const cur = phs.indexOf(sc[k].pn); [...P.children].forEach((e,j) => { e.className = j===cur ? "on" : j<cur || fin ? "ok" : ""; }); const on = P.children[cur]; if (on) P.scrollLeft = on.offsetLeft-(P.clientWidth-on.offsetWidth)/2; } }
    $("stPN").textContent = fin ? "خلص الشرح ✓" : "الفقرة "+AR(k+1)+" من "+AR(n);
    $("stPB").style.width = Math.round((fin ? n : k)/n*100)+"%";
    let rem = 0; for (let j = k; j < n; j++) rem += say(j).length;
    $("stPT").textContent = fin ? "" : "باقي ~"+AR(Math.max(1, Math.round(rem*0.07/TTS.rate/60)))+" د";
  }
  function prep(){ parts = segs(say(Math.min(i, n-1))); }
  async function run(){
    if (!alive) return;
    playing = true; $("stPP").textContent = "⏸"; const h = $("stHint"); if (h) h.style.visibility = "hidden";
    while (alive && playing && i < n) {
      const S = sc[i];
      if (ci === 0) { prep(); board(); dots(); W.classList.add("point"); setTimeout(() => W.classList.remove("point"), 1300); }
      for (; ci < parts.length; ci++) {
        if (!alive || !playing) return;
        cap(ci);
        if (S.qr && ci === 1) { const bd = $("stBd"); if (bd) bd.scrollTo({ top: bd.scrollHeight, behavior: "smooth" }); }
        const nx = parts[ci+1] || (sc[i+1] && segs(say(i+1))[0]); if (nx) TTS.prefetch(nx);
        const CP = $("stCap"); let ok;
        if (parts[ci][0] === "﴿") {
          W.classList.add("listen"); CP.classList.add("qr"); $("stWho").textContent = "🎧 القارئ مشاري العفاسي";
          const r = await QA.say(parts[ci], S.qr && ci === 0 ? [S.qr] : null);
          W.classList.remove("listen"); if ($("stCap")) { $("stCap").classList.remove("qr"); $("stWho").textContent = "أستاذ بصمة"; }
          if (r === null && alive && playing) await new Promise(z => setTimeout(z, Math.min(8000, Math.max(2500, parts[ci].length*70))));
          ok = r !== false;
        } else {
          W.classList.add("talk"); CP.classList.add("live");
          ok = await TTS.say(parts[ci]);
          W.classList.remove("talk"); if ($("stCap")) $("stCap").classList.remove("live");
        }
        if (!ok || !alive || !playing) return;
        await new Promise(z => setTimeout(z, 240));
      }
      if (S.yt && alive && playing) {
        const CP = $("stCap"); CP.classList.add("qr"); $("stWho").textContent = "🎬 القصيدة بالإلقاء"; cap(-1);
        const r = await YT.play($("stYt"), S.yt[0]);
        if ($("stCap")) { $("stCap").classList.remove("qr"); $("stWho").textContent = "أستاذ بصمة"; }
        if (r === false || !alive || !playing) return;
      }
      ci = 0; i++; keep();
      if (i < n) await new Promise(z => setTimeout(z, 480));
    }
    if (alive && i >= n) {
      playing = false; dots(); $("stPP").textContent = "↻"; W.classList.add("cheer"); setTimeout(() => W.classList.remove("cheer"), 1100);
      reach(l.n, 1); vib(20);
      $("stEnd").innerHTML = '<div class="done"><b>🎉 خلصت الشرح كامل!</b><button type="button" class="zBtn" id="stDn">'+(l.qr || wqOf(l.n).some(C.isHifz) ? "يلا نحفظ" : "يلا للوزاري")+' ←</button></div>';
      $("stDn").onclick = () => lesson(l.n, 1);
    }
  }
  function pause(){ playing = false; TTS.stop(); QA.stop(); YT.stop(); W.classList.remove("talk","listen"); const pp = $("stPP"); if (pp) pp.textContent = "▶"; const cp = $("stCap"); if (cp) cp.classList.remove("live","qr"); }
  function go(k){ pause(); i = Math.max(0, Math.min(n-1, k)); ci = 0; keep(); prep(); board(); dots(); cap(-1); $("stEnd").innerHTML = ""; run(); }
  play = { stop(){ alive = false; pause(); }, pause };
  prep(); board(); dots(); cap(-1);
  TTS.prefetch(parts[0]);
  setTimeout(() => TTS.hint(), 0);
  $("stPP").onclick = () => { TTS.unlock(); QA.unlock(); if (!playing) TTS.retry(); if (playing) pause(); else { if (i >= n) { i = 0; ci = 0; $("stEnd").innerHTML = ""; } run(); } };
  $("stNx").onclick = () => go(i+1);
  $("stPv").onclick = () => go(i-1);
  $("stSp").onclick = () => { TTS.rate = TTS.rate >= 1.5 ? 0.8 : +(TTS.rate+0.25).toFixed(2); $("stSp").textContent = TTS.rate+"×"; if (playing) { pause(); run(); } };
  $("stPl").onclick = () => {
    let h = '<div class="shd" id="stShD"></div><div class="sh"><div class="hd"></div><div class="sk"><span class="ob">☰</span><span><b>خطة الدرس</b><small>'+AR(n)+' فقرة · وصلت للفقرة '+AR(Math.min(i+1,n))+'</small></span></div>';
    sc.forEach((x,j) => { if (!j || x.pn !== sc[j-1].pn) h += '<div class="pl-s">'+esc(x.pn)+'</div>'; h += '<button type="button" class="pl-i '+(j===i?"on":j<i?"ok":"")+'" data-j="'+j+'"><i>'+(j<i?"✓":AR(j+1))+'</i><span>'+esc(x.lab)+'</span></button>'; });
    $("stSh").innerHTML = h + '</div>';
    if (!sheetOn) { try { history.pushState({st:3}, ""); } catch(e){} } sheetOn = true;
    $("stShD").onclick = () => hideSheet(true);
    $("stSh").querySelectorAll(".pl-i").forEach(x => x.onclick = () => { hideSheet(true); setTimeout(() => go(+x.dataset.j), 60); });
    const on = $("stSh").querySelector(".pl-i.on"); if (on) setTimeout(() => on.scrollIntoView({block:"center"}), 100);
  };
}

/* قراءة نص بالصوت (الآيات بصوت القارئ) */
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
const tip = t => '<div class="tip">'+tch("")+'<div class="bu">'+t+'</div></div>';
const fmtQ = q => esc(q).replace(/﴿[^﴾]*﴾/g, m => '<span class="ayx">'+m+'</span>');

/* ---------- الخطوة ٢: احفظ ---------- */
function hifz(l){
  const H = wqOf(l.n).filter(C.isHifz), qH = H.filter(x => /﴿/.test(x.a)), dH = H.filter(x => !/﴿/.test(x.a));
  let h = tip(l.qr ? 'هاي <b>الآيات المطلوبة للحفظ</b> بصوت القارئ مشاري العفاسي 🎧 دوس على أي آية تنسمع، أو «اسمع الكل». عيدها وراه، وبعدين دوس «خفّي» وسمّع لنفسك.'
    : dH.length ? (C.id === "adab" ? 'هاي <b>الأبيات والمعاني المطلوبة للحفظ</b> من الملزمة. دوس 🔊 وأني أقرالك، وعيدها وياي لحد ما تحفظها.' : 'هذا <b>النص المطلوب للحفظ</b> من الملزمة. دوس 🔊 وأني أقرالك، وعيده وياي لحد ما تحفظه.')
    : 'هذا الدرس <b>ما بيه حفظ</b> 👌 ركّز على أسئلة الوزاري، هي المهمة.');
  if (l.qr) {
    h += '<div class="mus" id="stMus"><div class="sn">سورة '+esc(l.qr.nm)+'<small>الآيات المطلوبة للحفظ '+AR(l.qr.a)+' – '+AR(l.qr.b)+'</small></div><div class="tx" id="stAys"></div></div>'
      + '<div class="qbar"><button type="button" class="pr" id="qAll">▶ اسمع الكل</button><button type="button" id="qRep">🔁 مرة</button><button type="button" id="qHide">🙈 خفّي</button></div>'
      + '<div class="note">النص بالرسم العثماني، والتلاوة بصوت الشيخ مشاري العفاسي.</div>';
    if (qH.length) h += '<div class="sec">هيچ يجي بالامتحان</div>';
    qH.forEach((x,j) => { h += '<div class="qc"><div class="q"><span class="n">'+AR(j+1)+'</span><p>'+fmtQ(x.q)+'</p><span class="ch">⌄</span></div><div class="a qf">'+esc(String(x.a).replace(/\s*۝\s*/g," ۝ "))+'</div><div class="f">'+(x.k?'<span class="tg hot">🎯 '+esc(x.k)+'</span>':'')+'</div></div>'; });
  }
  dH.forEach((x,j) => {
    const verse = C.id !== "adab" || /للحفظ/.test(x.q);
    const yt = C.id === "adab" && /للحفظ/.test(x.q) && ADAB_YT[l.n];
    h += '<div class="paper"><h4>'+esc(x.q)+'</h4>'+(yt ? '<div class="ytC"><div class="ytBox" id="ytB'+j+'"><button type="button" class="ytP" data-j="'+j+'" data-v="'+yt[0][0]+'"><span>▶</span>اسمع القصيدة بالإلقاء</button></div><div class="ytAlt">'+yt.map((v,q)=>'<button type="button" class="ytA'+(q?"":" on")+'" data-j="'+j+'" data-v="'+v[0]+'">'+esc(v[1])+'</button>').join("")+'</div></div>' : '')+'<div class="ps">'+esc(verse ? String(x.a).replace(/\s*\.\.\.\s*/g,"\n").replace(/\s*\/\s*/g,"\n") : x.a)+'</div><div class="pf">'+(yt?'':'<button type="button" class="rd" data-j="'+j+'">🔊 اسمع</button>')+'</div></div>';
  });
  h += '<button type="button" class="zBtn" id="stN2" style="margin-top:14px">يلا للوزاري ←</button>';
  const b = body(h), W = b.querySelector(".tip .tchW");
  b.querySelectorAll(".qc .q").forEach(q => q.onclick = () => q.parentNode.classList.toggle("open"));
  b.querySelectorAll(".rd[data-j]").forEach(x => x.onclick = () => readAloud(dH[+x.dataset.j].a, x, W));
  const ytGo = (j, v) => { stopAll(); const box = $("ytB"+j); if (box) YT.play(box, v); b.querySelectorAll('.ytA[data-j="'+j+'"]').forEach(a => a.classList.toggle("on", a.dataset.v === v)); };
  b.querySelectorAll(".ytP").forEach(x => x.onclick = () => ytGo(+x.dataset.j, x.dataset.v));
  b.querySelectorAll(".ytA").forEach(x => x.onclick = () => ytGo(+x.dataset.j, x.dataset.v));
  let rep = 1, hid = false, busy = false;
  function draw(){
    const box = $("stAys"); if (!box) return;
    let t = ""; for (let a = l.qr.a; a <= l.qr.b; a++) t += '<span class="ay" data-a="'+a+'"><span class="t">'+esc(qtxt(l.qr.s,a)||"…")+'</span></span> <span class="no">'+AR(a)+'</span> ';
    box.innerHTML = t;
    box.querySelectorAll(".ay").forEach(x => x.onclick = () => { if (hid && !x.classList.contains("rv")) { x.classList.add("rv"); return; } playFrom(+x.dataset.a, +x.dataset.a); });
  }
  async function playFrom(a, b2){
    TTS.stop(); QA.unlock(); busy = true; $("qAll").textContent = "⏹ وقّف";
    const refs = []; for (let k = a; k <= b2; k++) for (let r = 0; r < rep; r++) refs.push([l.qr.s, k]);
    const r = await QA.playRefs(refs, ref => { b.querySelectorAll(".ay").forEach(x => x.classList.toggle("on", +x.dataset.a === ref[1])); });
    b.querySelectorAll(".ay.on").forEach(x => x.classList.remove("on"));
    busy = false; const qa = $("qAll"); if (qa) qa.textContent = "▶ اسمع الكل";
    if (r === null) { try { window.toast && toast("تعذّر تشغيل التلاوة، تأكد من الإنترنت"); } catch(e){} }
  }
  if (l.qr) {
    draw(); qLoad(l.qr.s, l.qr.a, l.qr.b).then(() => { if ($("stAys")) draw(); });
    $("qAll").onclick = () => { if (busy) { QA.stop(); return; } playFrom(l.qr.a, l.qr.b); };
    $("qRep").onclick = e => { rep = rep === 1 ? 3 : rep === 3 ? 5 : 1; e.currentTarget.textContent = "🔁 "+(rep===1?"مرة":AR(rep)+" مرات"); };
    $("qHide").onclick = e => { hid = !hid; $("stMus").classList.toggle("hid", hid); b.querySelectorAll(".ay.rv").forEach(x => x.classList.remove("rv")); e.currentTarget.textContent = hid ? "👁 بيّن" : "🙈 خفّي"; };
  }
  play = { stop(){ TTS.stop(); QA.stop(); }, pause(){ TTS.stop(); QA.stop(); } };
  $("stN2").onclick = () => { reach(l.n, 2); lesson(l.n, 2); };
  reach(l.n, 1);
}

/* ---------- الخطوة ٣: الوزاري ---------- */
function wazari(l){
  const all = wqOf(l.n).map((x,j) => ({x,j})).filter(o => !C.isHifz(o.x)), p = LP(l.n);
  p.wq = p.wq || [];
  const cnt = () => all.filter(o => p.wq.includes(o.j)).length, pc = () => Math.round(cnt()/Math.max(1,all.length)*100);
  let h = tip('هاي <b>الأسئلة اللي تجي بالوزاري</b> من هذا الدرس 🎯 دوس على السؤال يطلعلك جواب الملزمة، وإذا حفظته أشّر عليه.')
    + '<div class="wqH"><div class="rg" id="stRg" style="--p:'+pc()+'"><b id="stRc">'+AR(cnt())+'</b></div><div><b>حفظت <span id="stRt">'+AR(cnt())+'</span> من '+AR(all.length)+'</b><small>أشّر «حفظته» على كل سؤال تحفظه</small></div></div>';
  all.forEach((o,k) => {
    const d = p.wq.includes(o.j);
    h += '<div class="qc'+(d?" done":"")+'" data-j="'+o.j+'" style="animation-delay:'+Math.min(k*35,400)+'ms"><div class="q"><span class="n">'+AR(k+1)+'</span><p>'+fmtQ(o.x.q)+'</p><span class="ch">⌄</span></div>'
      + '<div class="a">'+esc(cleanA(o.x.a))+'</div><div class="f">'+tagsOf(o.x).map(t=>'<span class="tg '+t[1]+'">'+esc(t[0])+'</span>').join("")+'<span class="sp"></span><button type="button" class="ab rd">🔊 اسمع</button><button type="button" class="ab mk'+(d?" ok":"")+'">'+(d?"حفظته ✓":"حفظته؟")+'</button></div></div>';
  });
  h += '<button type="button" class="zBtn" id="stN3" style="margin-top:14px">اختبرني ←</button>';
  const b = body(h), W = b.querySelector(".tip .tchW");
  b.querySelectorAll(".qc[data-j]").forEach(c => {
    const j = +c.dataset.j, o = all.find(z => z.j === j);
    c.querySelector(".q").onclick = () => c.classList.toggle("open");
    c.querySelector(".rd").onclick = e => { c.classList.add("open"); readAloud(cleanA(o.x.a), e.currentTarget, W); };
    c.querySelector(".mk").onclick = e => {
      const i = p.wq.indexOf(j); if (i >= 0) p.wq.splice(i,1); else { p.wq.push(j); vib(12); }
      save(); const d = i < 0; c.classList.toggle("done", d); e.currentTarget.classList.toggle("ok", d); e.currentTarget.textContent = d ? "حفظته ✓" : "حفظته؟";
      $("stRc").textContent = AR(cnt()); $("stRt").textContent = AR(cnt()); $("stRg").style.setProperty("--p", pc());
    };
  });
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
  $("stN3").onclick = () => { reach(l.n, 3); lesson(l.n, 3); };
  reach(l.n, 2);
}

/* ---------- الخطوة ٤: الاختبارات (نفس تبويب الاختبارات) ---------- */
function tests(l){
  const xs = C.exam(l), info = exInfo(l), multi = xs.length > 1;
  let h = tip('هاي <b>نفس اختبارات تبويب الاختبارات</b> لهذا الموضوع 📝 نتيجتك تنحفظ هناك وهنا سوة. ابدأ بالاختيار من متعدد، وبعدها حل الورقة الوزارية.');
  h += '<div class="sec">⚡ اختيار من متعدد</div>';
  xs.forEach((r,k) => { const I = info[k] || {};
    h += '<button type="button" class="xc" data-k="'+k+'" data-m="mcq" style="animation-delay:'+(k*60)+'ms"><span class="xi">⚡</span><span class="xt"><b>'+(multi ? esc(I.t||"اختبار "+AR(k+1)) : "اختبار الموضوع")+'</b><small>'+AR(Math.min(15, I.n||0))+' سؤال من '+AR(I.n||0)+' · بالخيارات يتغير كل مرة</small></span>'+(I.best?'<span class="xs ok">أفضل '+esc(I.best)+'</span>':'<span class="xs">ابدأ</span>')+'</button>'; });
  if (info.some(I => I.wq)) {
    h += '<div class="sec">📝 الورقة الوزارية</div>';
    xs.forEach((r,k) => { const I = info[k] || {}; if (!I.wq) return;
      h += '<button type="button" class="xc w" data-k="'+k+'" data-m="wq"><span class="xi">📝</span><span class="xt"><b>'+(multi ? esc(I.t||"") : "الأسئلة الوزارية للموضوع")+'</b><small>'+AR(I.wq)+' أسئلة كتابية مثل ورقة الامتحان، وبعدها الأجوبة النموذجية</small></span>'+(I.wqDone?'<span class="xs ok">✓ أكملتها</span>':'<span class="xs">افتح</span>')+'</button>'; });
  }
  if (PDF_ON) h += '<div class="sec">📄 ملف الموضوع</div><button type="button" class="xc" id="stPdf2"><span class="xi">📄</span><span class="xt"><b>حمّل ملف PDF للموضوع</b><small>الفكرة العامة، '+(l.qr?"الآيات ومعناها، ":"")+'كل أسئلة الملزمة وأجوبتها مع شرح الأستاذ، والمطلوب للحفظ — بتصميم بصمة</small></span><span class="xs">PDF</span></button>';
  h += '<div class="sec">🎤 تحدي ويا الأستاذ</div><button type="button" class="xc v" id="stQk"><span class="xi">🎤</span><span class="xt"><b>تحدي سريع ويا الأستاذ</b><small>١٠ أسئلة، والأستاذ يگلك صح لو غلط بالصوت</small></span>'+((P.L[l.n]||{}).sc>=0?'<span class="xs ok">'+AR(P.L[l.n].sc)+'/١٠</span>':'<span class="xs">ابدأ</span>')+'</button>';
  const nx = LESSONS().find(x => x.n === l.n+1);
  h += '<button type="button" class="zBtn gh" id="stNl" style="margin-top:6px">'+(nx ? "المحطة الجاية: "+esc(nx.sh)+" ←" : "🎉 رجوع للرحلة")+'</button>';
  const b = body(h);
  b.querySelectorAll(".xc[data-k]").forEach(x => x.onclick = () => {
    const r = xs[+x.dataset.k]; reach(l.n, 3); stopAll();
    if (window.basmaExam) window.basmaExam(C.subj, r[0], r[1], x.dataset.m); else toast && toast("حدّث التطبيق حتى تفتح الاختبار");
  });
  $("stQk").onclick = () => quick(l);
  if ($("stPdf2")) $("stPdf2").onclick = () => printTopic(l);
  $("stNl").onclick = () => nx ? lesson(nx.n, 0) : history.back();
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
  reach(l.n, 3);
}
function quick(l){
  if (!nsR) NS.push([cur || l.n, 3]);
  const Q = quizOf(l).slice(0,10).map(q => { const o = q.o.map((t,i)=>({t,ok:i===q.a})); for (let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } return {q:q.q,o,e:q.e}; });
  let k = 0, score = 0;
  if (!Q.length) { body(tip('الاختبار مال هذا الدرس بعده ما جاهز.')); return; }
  const praise = ["أحسنت!","ممتاز، صح!","برافو عليك!","جواب صحيح!","عاشت إيدك!"];
  function show(){
    const q = Q[k];
    const b = body(tip('<span id="stSay">'+(k===0?"يلا نشوف شگد فهمت 💪 ركّز زين.":"السؤال الجاي…")+'</span>')
      + '<div class="qz"><div class="h"><span>السؤال '+AR(k+1)+' / '+AR(Q.length)+'</span><span>✅ '+AR(score)+' صح</span></div><div class="qq">'+esc(q.q)+'</div>'
      + q.o.map((o,i)=>'<button type="button" class="op" data-i="'+i+'">'+esc(o.t)+'</button>').join("")+'<div id="stEx"></div></div>'
      + '<button type="button" class="zBtn" id="stQn" style="display:none;margin-top:12px">'+(k+1<Q.length?"السؤال الجاي ←":"شوف نتيجتك ←")+'</button>');
    const W = b.querySelector(".tip .tchW");
    b.querySelectorAll(".op").forEach(btn => btn.onclick = () => {
      if (b.querySelector(".op.ok,.op.no")) return;
      const o = q.o[+btn.dataset.i], right = q.o.find(z => z.ok);
      b.querySelectorAll(".op").forEach(x => { if (q.o[+x.dataset.i].ok) x.classList.add("ok"); });
      let s;
      if (o.ok) { score++; vib(15); s = praise[Math.floor(Math.random()*praise.length)]; W.classList.add("cheer"); setTimeout(()=>W.classList.remove("cheer"),1000); }
      else { btn.classList.add("no"); vib([30,40,30]); s = "لا، الجواب الصحيح: "+right.t; }
      try { window.elAns && window.elAns({q:q.q,o:q.o.map(z=>z.t),a:q.o.findIndex(z=>z.ok),e:q.e||""}, o.ok, {sub:C.id==="isl"?"التربية الإسلامية":"اللغة العربية",src:(C.id==="isl"?"ادرس إسلامية":"ادرس أدب")+" · "+(l.t||""),my:o.t}); } catch(e){}
      $("stSay").textContent = s;
      if (q.e) $("stEx").innerHTML = '<div class="ex">💡 '+esc(q.e)+'</div>';
      $("stQn").style.display = "flex";
      W.classList.add("talk"); TTS.face = W; TTS.say(s).then(() => W.classList.remove("talk"));
    });
    $("stQn").onclick = () => { TTS.stop(); k++; if (k < Q.length) show(); else end(); };
  }
  function end(){
    const p = LP(l.n); p.sc = Math.max(p.sc, score); p.s = Math.max(p.s||0, 3); save();
    const msg = score>=9 ? "ممتاز! إنت جاهز للوزاري بهذا الدرس 🏆" : score>=7 ? "زين جداً! راجع اللي غلطت بيه وتصير كامل 💪" : score>=5 ? "مو بطال، ارجع للوزاري وراجعه مرة ثانية." : "لا تزعل، ارجع اسمع الشرح مرة ثانية وراح تفرق.";
    const b = body('<div class="res">'+tch(score>=7?"cheer":"")+'<div class="big">'+AR(score)+'/١٠</div></div>'+tip(msg)
      + '<button type="button" class="zBtn" id="stBk">رجوع للاختبارات ←</button><button type="button" class="zBtn gh" id="stRq">عيد التحدي</button>');
    const W = b.querySelector(".res .tchW"); W.classList.add("talk"); TTS.face = W; TTS.say(msg.replace(/[^؀-ۿ\s،!.]/g,"")).then(() => W.classList.remove("talk"));
    $("stBk").onclick = () => { if (!nsPop()) tests(l); };
    $("stRq").onclick = () => quick(l);
  }
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
  show();
}

/* ---------------- فتح القسم ---------------- */
window.addEventListener("popstate", () => {
  if (!pg) return;
  const t = window.__exPopT || 0;
  if (t && (Date.now() - t < 400 || Date.now() < t)) { window.__exPopT = 0; return; }
  if (ignorePop) { ignorePop = 0; return; }
  if (viewOn) { viewOff && viewOff(); return; }
  if (sheetOn) { hideSheet(false); return; }
  stopAll();
  if (NS.length && nsPop()) { try { history.pushState({st:2}, ""); } catch(e){} return; }
  if (cur) { cur = 0; stBk = 1; home(); } else close();
});
window.addEventListener("basma-exam-closed", () => { if (pg && cur && step === 3) { const l = LOF(cur); if (l.n) lesson(cur, 3, true); } });
window.STUDY = {
  isOpen:false,
  open(id){
    if (this.isOpen) return;
    C = SUBJECTS[id] || SUBJECTS.isl; loadP();
    this.isOpen = true; TTS.init(); TTS.info(); mount(); qFont(); try { qFallback(); } catch(e){}
    if (C.id === "isl") QA.load().catch(()=>{});
    document.addEventListener("visibilitychange", onVis);
    try { history.pushState({st:1}, ""); } catch(e){}
    home();
  },
  close, back, pdfView,
  _svg: () => (window.BT&&BT.dressSVG?BT.dressSVG(teacherSVG()):teacherSVG()),
  _tts: TTS, _qa: QA, _segs: t => segs(t), _det: (id, n) => { const o = C; C = SUBJECTS[id]; loadP(); const r = scenes(LOF(n)); C = o; return r; }
};
window.ADAB = { open(){ window.STUDY.open("adab"); }, close, get isOpen(){ return window.STUDY.isOpen; } };
window.ISL = { open(){ window.STUDY.open("isl"); }, close, get isOpen(){ return window.STUDY.isOpen; } };
})();
