/* ====== ادرس الأدب ويا الأستاذ ======
   أستاذ كرتون يشرح كل درس بصوته (قراءة آلية من الموبايل)، والسبورة تتغير وياه.
   الخطوات: الشرح ← احفظ ← الوزاري ← اختبار. التقدّم ينحفظ بالجهاز. */
(function(){
"use strict";
if (window.ADAB) return;
const $ = id => document.getElementById(id);
const LS = "basma_adab";
const P = (()=>{ try{ return JSON.parse(localStorage.getItem(LS)||"null")||{}; }catch(e){ return {}; } })();
P.L = P.L || {};
const save = () => { try{ localStorage.setItem(LS, JSON.stringify(P)); }catch(e){} };
const esc = s => String(s==null?"":s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LP = n => (P.L[n] = P.L[n] || { s:0, sc:-1, wq:[] });
const vib = ms => { try{ navigator.vibrate && navigator.vibrate(ms); }catch(e){} };

/* ---------------- الشخصيات ---------------- */
const TCH = {
  m: { n:"الأستاذ", hi:"هلا بيك! أني أستاذك بالأدب" },
  f: { n:"الست",    hi:"هلا حبيبي! أني ستّك بالأدب" }
};
function teacherSVG(k){
  const f = k === "f", g = "adt"+k;
  const S = f ? ["#F3CDB0","#E2AF8E","#C98F6C"] : ["#DDA57E","#C68A62","#9E6643"];
  const lid = f ? "#3b2219" : "#24160f";
  let d = '<defs>'
   +'<radialGradient id="'+g+'sk" cx=".46" cy=".4" r=".62"><stop offset="0" stop-color="'+S[0]+'"/><stop offset=".72" stop-color="'+S[1]+'"/><stop offset="1" stop-color="'+S[2]+'"/></radialGradient>'
   +'<linearGradient id="'+g+'nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+S[2]+'"/><stop offset="1" stop-color="'+S[1]+'"/></linearGradient>'
   +'<radialGradient id="'+g+'ir" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="'+(f?"#7a4a2a":"#6a4126")+'"/><stop offset="1" stop-color="#1e120b"/></radialGradient>'
   +'<linearGradient id="'+g+'cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+(f?"#8C2F49":"#2B3756")+'"/><stop offset="1" stop-color="'+(f?"#561429":"#141B30")+'"/></linearGradient>'
   +'<linearGradient id="'+g+'hj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3F8A93"/><stop offset=".55" stop-color="#2A6870"/><stop offset="1" stop-color="#174850"/></linearGradient>'
   +'<linearGradient id="'+g+'hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c221d"/><stop offset="1" stop-color="#120d0a"/></linearGradient>'
   +'<radialGradient id="'+g+'sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
   +'</defs>';
  let b = '';
  if (f) {
    // ملابس + حجاب
    b += '<path d="M14 300C20 252 62 232 120 230s100 22 106 70z" fill="url(#'+g+'cl)"/>'
      +  '<path d="M40 300C34 236 46 150 62 98 76 50 98 26 120 26s44 24 58 72c16 52 28 138 22 202z" fill="url(#'+g+'hj)"/>'
      +  '<path d="M70 250c16 14 34 22 50 24M170 250c-16 14-34 22-50 24M60 214c20 26 40 36 60 40" stroke="#123b42" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      +  '<circle cx="120" cy="262" r="5.5" fill="#E9B949"/><circle cx="120" cy="262" r="2.5" fill="#FFF0C2"/>';
  } else {
    b += '<path d="M10 300C16 246 58 222 120 218s104 28 110 82z" fill="url(#'+g+'cl)"/>'
      +  '<path d="M94 216l26 56 26-56c-8-4-18-6-26-6s-18 2-26 6z" fill="#F2F2F0"/>'
      +  '<path d="M94 216l12 30 12-28zM146 216l-12 30-12-28z" fill="#fff" stroke="#d8d8d8" stroke-width=".8"/>'
      +  '<path d="M114 230h12l4 40-10 16-10-16z" fill="#7B1F2E"/><path d="M114 230h12l-2 8h-8z" fill="#5c1420"/>'
      +  '<path d="M115 248l12 8M113 262l14 9" stroke="#C99A3B" stroke-width="2" opacity=".8"/>'
      +  '<path d="M94 216L72 228l26 72 14-34zM146 216l22 12-26 72-14-34z" fill="#1B2440"/>'
      +  '<rect x="148" y="240" width="18" height="3" rx="1.5" fill="#fff" opacity=".7" transform="rotate(-14 157 241)"/>';
  }
  // الرقبة
  if (!f) b += '<path d="M93 166h54v52c-10 9-44 9-54 0z" fill="url(#'+g+'nk)"/><ellipse cx="120" cy="176" rx="30" ry="10" fill="url(#'+g+'sh)"/>';
  else b += '<path d="M84 140c6 30 20 44 36 48 16-4 30-18 36-48 4 26 2 46-10 60-14 8-38 8-52 0-12-14-14-34-10-60z" fill="#1F5961"/>';
  if (!f) b += '<ellipse cx="63" cy="118" rx="9" ry="15" fill="'+S[1]+'"/><path d="M62 110c3 4 3 12 0 16" stroke="'+S[2]+'" stroke-width="2" fill="none"/>'
             + '<ellipse cx="177" cy="118" rx="9" ry="15" fill="'+S[1]+'"/><path d="M178 110c-3 4-3 12 0 16" stroke="'+S[2]+'" stroke-width="2" fill="none"/>';
  b += '<g class="tHead">';
  // الوجه
  b += f ? '<path d="M78 104c0-38 20-58 42-58s42 20 42 58c0 38-16 64-42 70-26-6-42-32-42-70z" fill="url(#'+g+'sk)"/>'
         : '<path d="M66 100c0-42 26-64 54-64s54 22 54 64c0 42-18 74-54 80-36-6-54-38-54-80z" fill="url(#'+g+'sk)"/>';
  if (f) b += '<path d="M78 104c0-38 20-58 42-58s42 20 42 58" fill="none" stroke="#4C98A1" stroke-width="5" opacity=".7"/>'
           +  '<path d="M76 96c4-36 22-56 44-56s40 20 44 56c-10-22-26-30-44-30s-34 8-44 30z" fill="url(#'+g+'hj)"/>';
  else b += '<path d="M62 104C56 58 86 28 122 28s64 30 56 76c-4-16-10-28-18-36-20 8-56 8-78-2-8 10-14 22-20 38z" fill="url(#'+g+'hr)"/>'
          + '<path d="M66 92c2-10 6-18 10-22M174 92c-2-10-6-18-10-22" stroke="#8d8680" stroke-width="2.4" opacity=".7" fill="none"/>'
          + '<path d="M66 110c4 40 26 68 54 70 28-2 50-30 54-70-6 20-14 30-24 34-12 14-48 14-60 0-10-4-18-14-24-34z" fill="#2a1f19" opacity=".82"/>'
          + '<path d="M66 110c4 40 26 68 54 70 28-2 50-30 54-70" fill="none" stroke="#1c1410" stroke-opacity=".35" stroke-width="3"/>';
  // تظليل جوانب الوجه
  b += '<ellipse cx="'+(f?84:72)+'" cy="118" rx="10" ry="26" fill="'+S[2]+'" opacity=".28"/><ellipse cx="'+(f?156:168)+'" cy="118" rx="10" ry="26" fill="'+S[2]+'" opacity=".28"/>';
  // الحواجب
  b += f ? '<path d="M90 92q12-8 24-2" stroke="'+lid+'" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M126 90q12-6 24 2" stroke="'+lid+'" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
         : '<path d="M84 92q14-9 30-3l-1 4q-14-4-29 3z" fill="#1c1410"/><path d="M156 92q-14-9-30-3l1 4q14-4 29 3z" fill="#1c1410"/>';
  // العيون
  const ex = f ? [102,138] : [100,140], ey = f ? 106 : 106;
  b += '<g class="tEye">';
  ex.forEach((x,i) => {
    b += '<ellipse cx="'+x+'" cy="'+ey+'" rx="'+(f?9:8.5)+'" ry="'+(f?5.6:5)+'" fill="#F7F2EC"/>'
      +  '<circle cx="'+x+'" cy="'+(ey+.5)+'" r="'+(f?4.6:4.2)+'" fill="url(#'+g+'ir)"/><circle cx="'+x+'" cy="'+(ey+.5)+'" r="2" fill="#0b0705"/><circle cx="'+(x+1.6)+'" cy="'+(ey-1.2)+'" r="1.3" fill="#fff"/>'
      +  '<path d="M'+(x-9.5)+' '+(ey+.5)+'q9.5-8 19 0" stroke="'+lid+'" stroke-width="'+(f?2.6:2.1)+'" fill="none" stroke-linecap="round"/>'
      +  (f ? '<path d="M'+(i?x+9:x-9)+' '+(ey-1)+'l'+(i?3:-3)+' -3" stroke="'+lid+'" stroke-width="1.8" stroke-linecap="round"/>' : '')
      +  '<path d="M'+(x-7)+' '+(ey+5)+'q7 3 14 0" stroke="'+S[2]+'" stroke-width="1.2" fill="none" opacity=".7"/>';
  });
  b += '</g>';
  // الأنف
  b += f ? '<path d="M120 108c-1 9-4 15-6 18 3 3 9 3 12 0-2-3-5-9-6-18" fill="none" stroke="'+S[2]+'" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="116" cy="126" rx="2" ry="1.2" fill="#9a5f45" opacity=".6"/><ellipse cx="124" cy="126" rx="2" ry="1.2" fill="#9a5f45" opacity=".6"/>'
         : '<path d="M118 104c-1 12-6 20-9 24 4 4 18 4 22 0-3-4-8-12-9-24" fill="'+S[1]+'" stroke="'+S[2]+'" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="114" cy="127" rx="2.6" ry="1.5" fill="#6d3f29" opacity=".7"/><ellipse cx="126" cy="127" rx="2.6" ry="1.5" fill="#6d3f29" opacity=".7"/><path d="M119 106v14" stroke="#fff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round"/>';
  if (f) b += '<ellipse cx="96" cy="128" rx="9" ry="5" fill="#E88C8C" opacity=".22"/><ellipse cx="144" cy="128" rx="9" ry="5" fill="#E88C8C" opacity=".22"/>';
  else b += '<path d="M102 138c5-5 15-6 18-3 3-3 13-2 18 3-5 2-11 2-18 1-7 1-13 1-18-1z" fill="#2e211a"/>';
  // الشفايف: مسدودة / مفتوحة (تفتح حسب الصوت)
  const my = f ? 141 : 145;
  b += '<g class="mC"><path d="M'+(f?106:104)+' '+my+'q7-4 14-2q7-2 14 2q-7 3-14 3t-14-3z" fill="'+(f?"#B2525E":"#7d3e30")+'"/><path d="M'+(f?107:105)+' '+(my+.5)+'q13 9 26 0q-13 4-26 0z" fill="'+(f?"#C96A75":"#9b5442")+'"/></g>'
    +  '<g class="mO" style="transform-origin:120px '+(my-2)+'px"><path d="M'+(f?106:104)+' '+my+'q14-6 28 0q-2 14-14 15-12-1-14-15z" fill="#3a1110"/><path d="M'+(f?109:107)+' '+(my+.5)+'q11-3 22 0v3h-22z" fill="#F4F1EA"/><ellipse cx="120" cy="'+(my+10)+'" rx="7" ry="3" fill="#C8545A"/>'
    +  '<path d="M'+(f?106:104)+' '+my+'q7-4 14-2q7-2 14 2" stroke="'+(f?"#B2525E":"#7d3e30")+'" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  // النظارة
  const fr = f ? "#7A2E44" : "#3a3a42";
  b += '<g fill="#fff" fill-opacity=".05" stroke="'+fr+'" stroke-width="'+(f?2:2.2)+'"><rect x="'+(ex[0]-16)+'" y="94" width="32" height="23" rx="9"/><rect x="'+(ex[1]-16)+'" y="94" width="32" height="23" rx="9"/></g>'
    +  '<path d="M'+(ex[0]+16)+' 103q4-3 8 0" stroke="'+fr+'" stroke-width="2" fill="none"/>'
    +  '<path d="M'+(ex[0]-11)+' 98l6-2M'+(ex[1]-11)+' 98l6-2" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>';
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
  prefetch(t){ if (this.useCloud()) this.fetchBlob(t).catch(()=>{}); },
  useCloud(){ return this.cloud && this.cloudFail < 3 && navigator.onLine !== false; },
  lip(on){
    const W = this.face; cancelAnimationFrame(this.raf);
    if (!W) return;
    if (!on || !this.an) { W.classList.remove("amp"); return; }
    W.classList.add("amp");
    const tick = () => {
      this.an.getByteTimeDomainData(this.buf); let s = 0;
      for (let i=0;i<this.buf.length;i+=4){ const v=(this.buf[i]-128)/128; s+=v*v; }
      const rms = Math.sqrt(s/(this.buf.length/4)); W.style.setProperty("--o", Math.min(1, .08 + rms*5.5).toFixed(2));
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

/* ---------------- البيانات ---------------- */
const LESSONS = () => window.ADAB_L || [];
function wqOf(n){ const B = (window.WQ||{})["اللغة العربية"]||{}; return B["أدب:"+n] || []; }
function quizOf(n){
  const S = (window.QBANK||[]).find(s => s.subject==="اللغة العربية");
  const CH = S && S.chapters.find(c => c.name==="الأدب والنصوص");
  const T = CH && CH.topics[n-1];
  return T ? T.qs : [];
}
const isHifz = x => /للحفظ|معاني المفردات/.test(x.q);
function tagsOf(x){
  const t = [], s = x.q+" "+x.a;
  if (/مرشح/.test(s)) t.push(["⭐ مرشح","hot"]);
  if (/علل|لماذا/.test(x.q)) t.push(["علّل",""]);
  if (/عرف|ما المقصود|ماذا توحي|ما تعريف/.test(x.q)) t.push(["تعريف",""]);
  if (/وازن|الفرق/.test(x.q)) t.push(["موازنة",""]);
  return t.slice(0,2);
}
const cleanA = a => String(a).replace(/\s*\(?(علل|تصلح كتعريف)\s*\/\s*مرشح[^)]*\)?/g, "").trim();

/* ---------------- الشاشة ---------------- */
const CSS = `
#adPg{position:fixed;inset:0;z-index:9000;background:var(--bg,#000);color:var(--tx,#fff);display:flex;flex-direction:column;font-family:var(--fb,inherit)}
#adPg *{box-sizing:border-box}
#adPg .adH{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:color-mix(in srgb,var(--bg,#000) 88%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--hair,#2a2a2f);position:relative;z-index:3}
#adPg .adX{width:40px;height:40px;border-radius:13px;border:0;background:var(--card2,#1d1d21);color:var(--tx,#fff);font-size:18px;display:grid;place-items:center;flex:none;cursor:pointer}
#adPg .adH b{flex:1;font-family:var(--fd,inherit);font-size:16.5px;line-height:1.25;min-width:0}
#adPg .adH b small{display:block;font-family:var(--fb,inherit);font-weight:400;font-size:12px;color:var(--mut,#999);margin-top:2px}
#adPg .adB{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 18px)}
#adPg .adSteps{display:flex;gap:6px;padding:10px 14px 0}
#adPg .adSteps button{flex:1;border:0;border-radius:11px;padding:8px 2px;font:600 12px var(--fb,inherit);background:var(--card2,#1d1d21);color:var(--mut,#999);cursor:pointer}
#adPg .adSteps button.on{background:var(--ac,#F6B73C);color:var(--onac,#111)}
#adPg .adSteps button.ok{color:var(--ok,#34C759)}
/* الشخصيات */
.tchS{width:100%;height:100%;overflow:visible;display:block}
.tchW .tBody{transform-origin:120px 300px;animation:adBr 4s ease-in-out infinite}
.tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
.tchW.point .tHead{transform:rotate(-4deg) translateX(-2px)}
.tchW.talk .tHead{animation:adNod 2.4s ease-in-out infinite}
.tchW .tEye{transform-origin:120px 106px;animation:adBlink 4.6s infinite}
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
/* اختيار الأستاذ */
#adPg .adPick{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
#adPg .adPick button{border:1px solid var(--hair,#2a2a2f);background:linear-gradient(180deg,var(--card,#141416),var(--card2,#1d1d21));border-radius:22px;padding:14px 8px 12px;color:var(--tx,#fff);cursor:pointer;font:700 16px var(--fd,inherit)}
#adPg .adPick .tchW{height:210px;margin:-6px 0 8px;border-radius:16px;overflow:hidden;background:radial-gradient(90% 70% at 50% 30%,#2f5a45,#1b3529)}
/* الرئيسية */
#adPg .adHero{display:flex;gap:10px;align-items:flex-end;border-radius:24px;padding:14px 14px 0;background:radial-gradient(120% 120% at 100% 0%,color-mix(in srgb,var(--ac,#F6B73C) 22%,transparent),transparent 60%),var(--card,#141416);border:1px solid var(--hair,#2a2a2f);overflow:hidden;margin-bottom:12px}
#adPg .adHero .tchW{width:118px;height:148px;flex:none;margin-bottom:-1px}
#adPg .adHero .tx{flex:1;padding-bottom:14px}
#adPg .adHero h2{font:700 18px var(--fd,inherit);margin:0 0 6px}
#adPg .adHero p{margin:0;font-size:13px;line-height:1.7;color:var(--mut,#aaa)}
#adPg .adPr{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mut,#999);margin:4px 2px 6px}
#adPg .adBar{height:8px;border-radius:9px;background:var(--card2,#1d1d21);overflow:hidden;margin-bottom:14px}
#adPg .adBar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--ac,#F6B73C),var(--ac2,#FFD36B));margin-inline-start:0}
#adPg .adL{display:flex;align-items:center;gap:12px;width:100%;text-align:right;border:1px solid var(--hair,#2a2a2f);background:var(--card,#141416);border-radius:18px;padding:12px 14px;margin-bottom:9px;color:var(--tx,#fff);cursor:pointer;font-family:inherit}
#adPg .adL .nm{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font-weight:700;background:var(--card2,#1d1d21);color:var(--mut,#999);flex:none}
#adPg .adL.done .nm{background:color-mix(in srgb,var(--ok,#34C759) 16%,transparent);color:var(--ok,#34C759)}
#adPg .adL.cur{border-color:color-mix(in srgb,var(--ac,#F6B73C) 45%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--ac,#F6B73C) 12%,var(--card,#141416)),var(--card,#141416))}
#adPg .adL.cur .nm{background:var(--ac,#F6B73C);color:var(--onac,#111)}
#adPg .adL .t{flex:1;min-width:0}
#adPg .adL .t b{display:block;font-size:14.5px;font-family:var(--fd,inherit)}
#adPg .adL .t small{font-size:12px;color:var(--mut,#999)}
#adPg .adL .go{font-size:12px;color:var(--ac,#F6B73C);flex:none}
/* المسرح */
#adPg .adStage{position:relative;height:min(56vh,430px);border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#2a2218 0%,#3a2e20 62%,#5b4128 62%,#4a3420 100%);border:1px solid #3d3022}
#adPg .adStage:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 0%,rgba(255,220,150,.18),transparent 70%);pointer-events:none}
#adPg .adBoard{position:absolute;top:14px;left:12px;right:12px;height:58%;border-radius:12px;background:radial-gradient(120% 100% at 50% 30%,#2f5a45,#1d3a2c);border:7px solid #8a5a30;box-shadow:inset 0 0 30px rgba(0,0,0,.45),0 8px 18px rgba(0,0,0,.35);padding:12px 14px;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden}
#adPg .adBoard:after{content:"";position:absolute;left:10%;right:10%;bottom:-7px;height:6px;background:#a77446;border-radius:3px}
#adPg .adBin{width:100%;color:#F4F1E6;text-shadow:0 0 1px rgba(255,255,255,.4);animation:adIn .45s ease both}
@keyframes adIn{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}
#adPg .adBin .bt{font:700 22px var(--fd,inherit);line-height:1.35;color:#FFE7A3}
#adPg .adBin .bs{font-size:15px;margin-top:6px;opacity:.9}
#adPg .adBin .bk{font-size:13px;color:#BFE3CF;margin-bottom:6px;letter-spacing:.2px}
#adPg .adBin .bv{font:700 18px var(--fd,inherit);line-height:1.5;color:#FFE7A3}
#adPg .adBin ul{list-style:none;margin:0;padding:0;text-align:right;display:inline-block}
#adPg .adBin li{font-size:14px;line-height:1.55;margin:3px 0;padding-right:16px;position:relative}
#adPg .adBin li:before{content:"✦";position:absolute;right:0;color:#FFD36B;font-size:11px;top:2px}
#adPg .adBin .vr{font:600 15.5px var(--fd,inherit);line-height:2;color:#FFF3CF}
#adPg .adBin .vr span{display:block}
#adPg .adBin .qt{font:700 17px var(--fd,inherit);line-height:1.6;color:#FFF3CF}
#adPg .adStage .tchW{position:absolute;bottom:0;right:0;width:50%;height:56%;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}
#adPg .adStage .desk{position:absolute;left:0;bottom:0;width:52%;height:13%;background:linear-gradient(180deg,#9a6a3c,#6d4524);border-top-right-radius:10px}
#adPg .adStage .desk:before{content:"📚";position:absolute;left:14px;top:-22px;font-size:26px}
#adPg .adSub{margin:12px 2px 0;min-height:84px;background:var(--card,#141416);border:1px solid var(--hair,#2a2a2f);border-radius:18px;padding:12px 14px;font-size:15px;line-height:1.85;color:var(--mut,#9a9aa3)}
#adPg .adSub .on{color:var(--tx,#fff);background:color-mix(in srgb,var(--ac,#F6B73C) 14%,transparent);border-radius:6px;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:0 2px}
#adPg .adCtl{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px}
#adPg .adCtl button{border:0;cursor:pointer;font-family:inherit}
#adPg .adCtl .cb{width:48px;height:48px;border-radius:16px;background:var(--card2,#1d1d21);color:var(--tx,#fff);font-size:18px}
#adPg .adCtl .pp{width:66px;height:66px;border-radius:22px;background:var(--ac,#F6B73C);color:var(--onac,#111);font-size:24px;box-shadow:0 8px 22px color-mix(in srgb,var(--ac,#F6B73C) 35%,transparent)}
#adPg .adCtl .sp{height:40px;padding:0 12px;border-radius:12px;background:var(--card2,#1d1d21);color:var(--mut,#999);font-size:13px;font-weight:700}
#adPg .adDots{display:flex;gap:5px;justify-content:center;margin-top:12px;flex-wrap:wrap}
#adPg .adDots i{width:7px;height:7px;border-radius:9px;background:var(--card2,#2a2a2f);transition:.3s}
#adPg .adDots i.on{width:22px;background:var(--ac,#F6B73C)}
#adPg .adDots i.ok{background:color-mix(in srgb,var(--ac,#F6B73C) 45%,transparent)}
#adPg .adStart{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(0,0,0,.45);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:2}
#adPg .adStart button{border:0;border-radius:20px;padding:15px 26px;font:700 17px var(--fd,inherit);background:var(--ac,#F6B73C);color:var(--onac,#111);cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.4)}
#adPg .adStart small{color:#eee;font-size:12.5px;max-width:260px;text-align:center;line-height:1.6}
#adPg .adWarn{font-size:12.5px;color:var(--warn,#FF9F0A);background:color-mix(in srgb,var(--warn,#FF9F0A) 12%,transparent);border-radius:12px;padding:9px 12px;margin-top:10px;line-height:1.6}
/* الحفظ والوزاري */
#adPg .adTip{display:flex;gap:10px;align-items:flex-end;margin-bottom:12px}
#adPg .adTip .tchW{width:64px;height:80px;flex:none;border-radius:16px;overflow:hidden;background:radial-gradient(90% 70% at 50% 30%,#2f5a45,#1b3529)}
#adPg .adTip .bub{flex:1;background:var(--card,#141416);border:1px solid var(--hair,#2a2a2f);border-radius:18px 18px 6px 18px;padding:11px 13px;font-size:14px;line-height:1.7}
#adPg .adTip .bub b{color:var(--ac,#F6B73C)}
#adPg .adC{background:var(--card,#141416);border:1px solid var(--hair,#2a2a2f);border-radius:18px;padding:13px 14px;margin-bottom:9px}
#adPg .adC .q{display:flex;gap:9px;font-size:14.5px;line-height:1.7;font-weight:600;cursor:pointer}
#adPg .adC .q .i{color:var(--ac,#F6B73C);flex:none;min-width:18px}
#adPg .adC .a{display:none;margin-top:10px;padding-top:10px;border-top:1px dashed var(--hair,#33333a);font-size:14px;line-height:1.9;color:var(--tx,#ddd);white-space:pre-line}
#adPg .adC.open .a{display:block}
#adPg .adC .f{display:flex;gap:6px;align-items:center;margin-top:10px;flex-wrap:wrap}
#adPg .adC .tg{font-size:11.5px;padding:4px 9px;border-radius:8px;background:var(--card2,#1d1d21);color:var(--mut,#aaa)}
#adPg .adC .tg.hot{background:color-mix(in srgb,var(--ac,#F6B73C) 16%,transparent);color:var(--ac2,#FFD36B)}
#adPg .adC .sp{flex:1}
#adPg .adC .ab{border:0;border-radius:10px;padding:7px 11px;font:600 12.5px var(--fb,inherit);background:var(--card2,#1d1d21);color:var(--tx,#ddd);cursor:pointer}
#adPg .adC .ab.ok{background:color-mix(in srgb,var(--ok,#34C759) 16%,transparent);color:var(--ok,#34C759)}
#adPg .adC.done{border-color:color-mix(in srgb,var(--ok,#34C759) 35%,transparent)}
#adPg .adC .vrs{font:600 15px var(--fd,inherit);line-height:2.1;text-align:center;color:var(--tx,#fff)}
#adPg .adNext{display:block;width:100%;border:0;border-radius:18px;padding:15px;margin-top:14px;font:700 16px var(--fd,inherit);background:var(--ac,#F6B73C);color:var(--onac,#111);cursor:pointer}
#adPg .adNext.alt{background:var(--card2,#1d1d21);color:var(--tx,#fff)}
/* الاختبار */
#adPg .adQ{background:var(--card,#141416);border:1px solid var(--hair,#2a2a2f);border-radius:22px;padding:16px}
#adPg .adQ .h{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mut,#999);margin-bottom:10px}
#adPg .adQ .qq{font:700 16.5px var(--fd,inherit);line-height:1.7;margin-bottom:12px}
#adPg .adQ .op{display:block;width:100%;text-align:right;border:1px solid var(--hair,#2a2a2f);background:var(--card2,#1d1d21);color:var(--tx,#fff);border-radius:14px;padding:13px 14px;margin-bottom:8px;font:500 15px var(--fb,inherit);cursor:pointer}
#adPg .adQ .op.ok{background:color-mix(in srgb,var(--ok,#34C759) 15%,transparent);border-color:color-mix(in srgb,var(--ok,#34C759) 55%,transparent)}
#adPg .adQ .op.no{background:color-mix(in srgb,var(--bad,#FF453A) 13%,transparent);border-color:color-mix(in srgb,var(--bad,#FF453A) 50%,transparent)}
#adPg .adQ .ex{font-size:13.5px;line-height:1.75;color:var(--mut,#bbb);background:var(--card2,#1d1d21);border-radius:12px;padding:10px 12px;margin-top:4px}
#adPg .adRes{text-align:center;padding:10px 0}
#adPg .adRes .big{font:800 46px var(--fd,inherit);color:var(--ac,#F6B73C)}
#adPg .adRes .tchW{width:170px;height:200px;margin:0 auto}
`;

let pg = null, tk = P.t || "", cur = 0, step = 0, play = null;
function T(){ return TCH[tk] || TCH.m; }
function tch(cls){ return '<div class="tchW '+(cls||"")+'">'+teacherSVG(tk||"m")+'</div>'; }

function mount(){
  if (!$("adCss")) { const s=document.createElement("style"); s.id="adCss"; s.textContent=CSS; document.head.appendChild(s); }
  pg = document.createElement("div"); pg.id = "adPg";
  pg.innerHTML = '<div class="adH"><button class="adX" id="adX" type="button" aria-label="رجوع">✕</button><b id="adHt"></b></div><div id="adSt"></div><div class="adB" id="adB"></div>';
  document.body.appendChild(pg);
  pg.addEventListener("pointerdown", () => TTS.unlock(), true);
  $("adX").onclick = () => { stopAll(); try{ history.back(); }catch(e){ back(); } };
}
function head(t, sub){ $("adHt").innerHTML = esc(t) + (sub ? '<small>'+esc(sub)+'</small>' : ""); }
function body(h){ const b=$("adB"); b.innerHTML = h; b.scrollTop = 0; return b; }
function stopAll(){ if (play) play.stop(); TTS.stop(); }

function back(){
  stopAll();
  if (cur) { cur = 0; home(); return; }
  close();
}
function close(){ stopAll(); if (pg) { pg.remove(); pg = null; } document.removeEventListener("visibilitychange", onVis); window.ADAB.isOpen = false; }
function onVis(){ if (document.hidden && play) play.pause(); }

/* ---------- اختيار الأستاذ ---------- */
function pick(){
  head("ادرس الأدب ويا الأستاذ", "اختار منو يدرّسك");
  $("adSt").innerHTML = "";
  const b = body('<div class="adTip" style="margin-top:6px"><div class="bub" style="border-radius:18px">هلا بيك 👋 هنا تدرس الأدب كله داخل التطبيق: <b>شرح بالصوت</b>، الأبيات المطلوبة للحفظ، <b>أسئلة الوزاري</b> وأجوبتها من الملزمة، واختبار بكل درس.<br>أول شي اختار منو يدرّسك:</div></div>'
    + '<div class="adPick"><button type="button" data-k="m"><div class="tchW">'+teacherSVG("m")+'</div>الأستاذ</button><button type="button" data-k="f"><div class="tchW">'+teacherSVG("f")+'</div>الست</button></div>');
  b.querySelectorAll(".adPick button").forEach(x => x.onclick = () => { tk = P.t = x.dataset.k; save(); vib(15); home(); });
}

/* ---------- الرئيسية ---------- */
function home(){
  cur = 0; stopAll();
  const L = LESSONS(), done = L.filter(l => (P.L[l.n]||{}).sc >= 0).length;
  const nxt = (L.find(l => !((P.L[l.n]||{}).sc >= 0)) || L[0] || {}).n;
  head("ادرس الأدب ويا "+T().n, L.length+" درس · الأدب والنصوص");
  $("adSt").innerHTML = "";
  let h = '<div class="adHero">'+tch("")+'<div class="tx"><h2>'+esc(T().hi)+' 📖</h2><p>اختار الدرس: أشرحلك بالصوت، أگلك شنو تحفظ وشنو يجي بالوزاري، وبعدين أختبرك.</p></div></div>'
    + '<div class="adPr"><span>تقدّمك</span><span>'+done+' من '+L.length+' درس</span></div><div class="adBar"><i style="width:'+Math.round(done/Math.max(1,L.length)*100)+'%"></i></div>';
  L.forEach(l => {
    const p = P.L[l.n] || {}, wq = wqOf(l.n), hz = wq.filter(isHifz).length, d = p.sc >= 0, c = !d && l.n === nxt;
    const sub = d ? ("نتيجتك "+p.sc+"/10 · حفظت "+((p.wq||[]).length)+" من "+(wq.length-hz)+" وزاري")
              : p.s ? ("وصلت لخطوة: "+["الشرح","احفظ","الوزاري","اختبار"][Math.min(3,p.s)])
              : ((wq.length-hz)+" سؤال وزاري"+(hz?" · بيه حفظ":""));
    h += '<button type="button" class="adL'+(d?" done":"")+(c?" cur":"")+'" data-n="'+l.n+'"><span class="nm">'+(d?"✓":l.n)+'</span><span class="t"><b>'+esc(l.t)+'</b><small>'+esc(sub)+'</small></span>'+(c?'<span class="go">'+(p.s?"كمّل":"ابدأ")+' ←</span>':"")+'</button>';
  });
  h += '<div style="text-align:center;margin-top:8px"><button type="button" class="adNext alt" id="adChg" style="display:inline-block;width:auto;padding:10px 18px;font-size:13.5px">تبديل '+(tk==="f"?"الست ← الأستاذ":"الأستاذ ← الست")+'</button></div>';
  const b = body(h);
  b.querySelectorAll(".adL").forEach(x => x.onclick = () => lesson(+x.dataset.n));
  $("adChg").onclick = () => { tk = P.t = tk==="f"?"m":"f"; save(); home(); };
}

/* ---------- الدرس ---------- */
function lesson(n, s){
  const l = LESSONS().find(x => x.n===n); if (!l) return;
  if (!cur) { try{ history.pushState({ad:2}, ""); }catch(e){} }
  cur = n; const p = LP(n);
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
  const sc = l.sc;
  let i = 0, ci = 0, playing = false, started = false, alive = true;
  const b = body('<div class="adStage"><div class="adBoard"><div class="adBin" id="adBin"></div></div><div class="desk"></div>'+tch("")+
    '<div class="adStart" id="adGo"><button type="button">▶ ابدأ الشرح</button><small>'+esc(T().n)+' راح يشرحلك الدرس بالصوت 🔊 علّي صوت الموبايل</small></div></div>'
    + '<div class="adSub" id="adSub"></div>'
    + '<div class="adCtl"><button type="button" class="cb" id="adPv" aria-label="السابق">⏭</button><button type="button" class="pp" id="adPP" aria-label="تشغيل">▶</button><button type="button" class="cb" id="adNx" aria-label="التالي">⏮</button><button type="button" class="sp" id="adSp">'+TTS.rate+'×</button></div>'
    + '<div class="adDots" id="adDots">'+sc.map(()=>"<i></i>").join("")+'</div>'
    + (TTS.useCloud() || (TTS.ok && !TTS.natFail) ? "" : (window.BasmaNative && !BasmaNative.speak) ? '<div class="adWarn">🔇 حتى تسمع صوت الأستاذ، حدّث التطبيق لآخر نسخة. هسة الشرح يطلع مكتوب ويمشي وحده.</div>' : '<div class="adWarn">🔇 ما لگينا صوت عربي بموبايلك، فراح يطلع الشرح مكتوب ويمشي وحده. حتى تسمعه: إعدادات الموبايل ← اللغة ← <b>تحويل النص إلى كلام</b> ← نزّل اللغة العربية.</div>')
    + '<button type="button" class="adNext hide" id="adDone" style="display:none">يلا '+(wqOf(l.n).some(isHifz)?"نحفظ":"للوزاري")+' ←</button>');
  const W = b.querySelector(".adStage .tchW"); TTS.face = W;
  const IQT = window.ADAB_IQ && window.ADAB_IQ[l.n];
  const say = j => (TTS.iq && IQT && IQT[j]) || sc[j].s;
  function board(sp){
    const [k,a,c] = sp; let h = "";
    if (k==="t") h = '<div class="bt">'+esc(a)+'</div>'+(c?'<div class="bs">'+esc(c)+'</div>':"");
    else if (k==="f") h = '<div class="bk">'+esc(a)+'</div><div class="bv">'+esc(c)+'</div>';
    else if (k==="l") h = '<div class="bk">'+esc(a)+'</div><ul>'+c.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
    else if (k==="v") h = '<div class="vr">'+a.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
    else h = '<div class="qt">'+esc(a)+'</div>';
    const el = $("adBin"); el.style.animation="none"; void el.offsetWidth; el.style.animation=""; el.innerHTML = h;
  }
  function sub(parts, k){ $("adSub").innerHTML = parts.map((x,j)=>'<span class="'+(j===k?"on":"")+'">'+esc(x)+'</span>').join(" "); }
  function dots(){ $("adDots").querySelectorAll("i").forEach((d,j)=>d.className = j===i?"on":(j<i?"ok":"")); }
  async function run(){
    if (!alive) return;
    playing = true; $("adPP").textContent = "⏸";
    while (alive && playing && i < sc.length) {
      const S = sc[i], parts = chunks(say(i));
      if (ci === 0) { board(S.b); dots(); W.classList.add("point"); setTimeout(()=>W.classList.remove("point"), 1400); }
      for (; ci < parts.length; ci++) {
        if (!alive || !playing) return;
        sub(parts, ci); W.classList.add("talk");
        const nx = parts[ci+1] || (sc[i+1] && chunks(say(i+1))[0]); if (nx) TTS.prefetch(nx);
        const ok = await TTS.say(parts[ci]);
        W.classList.remove("talk");
        if (!ok || !alive || !playing) return;
        await new Promise(r => setTimeout(r, 260));
      }
      ci = 0; i++;
      if (i < sc.length) await new Promise(r => setTimeout(r, 520));
    }
    if (alive && i >= sc.length) {
      playing = false; $("adPP").textContent = "↻"; W.classList.add("cheer"); setTimeout(()=>W.classList.remove("cheer"),1100);
      reach(l.n, 1); const d=$("adDone"); d.style.display="block"; d.classList.remove("hide"); vib(20);
    }
  }
  function pause(){ playing = false; TTS.stop(); W.classList.remove("talk"); const pp=$("adPP"); if(pp) pp.textContent = "▶"; }
  function go(k){ pause(); i = Math.max(0, Math.min(sc.length-1, k)); ci = 0; board(sc[i].b); dots(); sub(chunks(say(i)), -1); run(); }
  play = { stop(){ alive = false; pause(); }, pause };
  board(sc[0].b); dots(); sub(chunks(say(0)), -1);
  TTS.prefetch(chunks(say(0))[0]);
  $("adGo").onclick = () => { TTS.unlock(); $("adGo").remove(); started = true; run(); };
  $("adPP").onclick = () => { if ($("adGo")) { $("adGo").remove(); started = true; } if (playing) pause(); else { if (i >= sc.length) { i = 0; ci = 0; } run(); } };
  $("adNx").onclick = () => { if ($("adGo")) $("adGo").remove(); go(i+1); };
  $("adPv").onclick = () => { if ($("adGo")) $("adGo").remove(); go(i-1); };
  $("adSp").onclick = () => { TTS.rate = TTS.rate>=1.5 ? 0.8 : +(TTS.rate+0.25).toFixed(2); $("adSp").textContent = TTS.rate+"×"; if (playing) { pause(); run(); } };
  $("adDone").onclick = () => lesson(l.n, 1);
}

/* قراءة نص طويل بالصوت (للحفظ والوزاري) */
let readBtn = null;
async function readAloud(text, btn, W){
  if (readBtn === btn) { TTS.stop(); return; }
  TTS.stop(); if (readBtn) readBtn.textContent = "🔊 اسمع";
  readBtn = btn; btn.textContent = "⏹ وقّف"; if (W) { W.classList.add("talk"); TTS.face = W; }
  const cs = chunks(String(text).replace(/\.\.\./g,"، ").replace(/\n+/g,". "));
  for (let k = 0; k < cs.length; k++) { if (cs[k+1]) TTS.prefetch(cs[k+1]); const ok = await TTS.say(cs[k]); if (!ok) break; }
  if (W) W.classList.remove("talk");
  if (readBtn === btn) { btn.textContent = "🔊 اسمع"; readBtn = null; }
}

/* الخطوة ٢: احفظ */
function hifz(l){
  const H = wqOf(l.n).filter(isHifz);
  let h = '<div class="adTip">'+tch("")+'<div class="bub">'+(H.length ? 'هاي <b>الأبيات والمعاني المطلوبة للحفظ</b> من الملزمة. دوس 🔊 وأني أقرالك، وعيدها وياي لحد ما تحفظها.' : 'هذا الدرس <b>ما بيه حفظ أبيات</b> 👌 ركّز على أسئلة الوزاري، هي المهمة.')+'</div></div>';
  H.forEach((x,j) => {
    const verse = /للحفظ/.test(x.q);
    h += '<div class="adC open"><div class="q"><span class="i">📜</span><span>'+esc(x.q)+'</span></div><div class="a'+(verse?" vrs":"")+'">'+esc(verse ? x.a.replace(/\s*\.\.\.\s*/g,"\n").replace(/\s*\/\s*/g,"\n") : x.a)+'</div><div class="f"><span class="sp"></span><button type="button" class="ab" data-j="'+j+'">🔊 اسمع</button></div></div>';
  });
  h += '<button type="button" class="adNext" id="adNx2">يلا للوزاري ←</button>';
  const b = body(h), W = b.querySelector(".adTip .tchW");
  b.querySelectorAll(".ab[data-j]").forEach(x => x.onclick = () => readAloud(H[+x.dataset.j].a, x, W));
  play = { stop(){ TTS.stop(); }, pause(){ TTS.stop(); } };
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
      + (nx ? '<button type="button" class="adNext" id="adNl">الدرس الجاي: '+esc(nx.sh)+' ←</button>' : '<button type="button" class="adNext" id="adNl">🎉 خلصت كل دروس الأدب! رجوع للقائمة</button>')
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
window.ADAB = {
  isOpen:false,
  open(){
    if (this.isOpen) return;
    this.isOpen = true; TTS.init(); TTS.info(); mount();
    document.addEventListener("visibilitychange", onVis);
    try{ history.pushState({ad:1}, ""); }catch(e){}
    if (!tk) pick(); else home();
  },
  close, back,
  _tts: TTS
};
})();
