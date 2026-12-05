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
  const f = k === "f";
  const skin = f ? "#F1C29B" : "#D9A074", skinD = f ? "#D9A07E" : "#B97F55";
  const coat = f ? ["#8E2F4E","#5C1830"] : ["#2E3D63","#18213A"];
  const g = "ad"+k;
  return '<svg class="tchS" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'
   +'<linearGradient id="'+g+'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+coat[0]+'"/><stop offset="1" stop-color="'+coat[1]+'"/></linearGradient>'
   +'<radialGradient id="'+g+'s" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="'+skin+'"/><stop offset="1" stop-color="'+skinD+'"/></radialGradient>'
   +'<linearGradient id="'+g+'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+(f?"#2B8C93":"#3A2A20")+'"/><stop offset="1" stop-color="'+(f?"#13525A":"#1C120C")+'"/></linearGradient>'
   +'</defs>'
   +'<ellipse cx="112" cy="311" rx="62" ry="7" fill="#000" opacity=".28"/>'
   +'<g class="tBody">'
   // الرجلين
   +(f ? '<path d="M78 248h64l6 58H72z" fill="url(#'+g+'c)"/><rect x="80" y="300" width="24" height="9" rx="4.5" fill="#1b1b1f"/><rect x="116" y="300" width="24" height="9" rx="4.5" fill="#1b1b1f"/>'
        : '<rect x="84" y="244" width="22" height="60" rx="8" fill="#23293a"/><rect x="114" y="244" width="22" height="60" rx="8" fill="#23293a"/><rect x="78" y="298" width="30" height="10" rx="5" fill="#141417"/><rect x="112" y="298" width="30" height="10" rx="5" fill="#141417"/>')
   // الجسم
   +'<path d="M66 156c10-12 28-18 44-18s34 6 44 18l6 96c-18 6-34 8-50 8s-32-2-50-8z" fill="url(#'+g+'c)"/>'
   +(f ? '<path d="M96 146h28l-6 50h-16z" fill="#F4E9DC" opacity=".95"/><path d="M110 150l-6 104M110 150l6 104" stroke="#000" stroke-opacity=".18" stroke-width="2"/>'
        : '<path d="M94 142l16 30 16-30z" fill="#F7F7F7"/><path d="M106 150h8l3 46-7 9-7-9z" fill="#F6B73C"/><path d="M94 142l-14 40 18-8zM126 142l14 40-18-8z" fill="#1F2A47"/>')
   // اليد اليسرى (نازلة) ماسكة كتاب
   +'<path d="M150 162c8 20 10 44 6 66" stroke="url(#'+g+'c)" stroke-width="20" stroke-linecap="round" fill="none"/>'
   +'<g transform="translate(140 222) rotate(-8)"><rect x="0" y="0" width="30" height="38" rx="3" fill="#F6B73C"/><rect x="3" y="3" width="24" height="32" rx="2" fill="#FFF6E0"/><path d="M8 12h14M8 18h14M8 24h10" stroke="#C9A24C" stroke-width="2"/></g>'
   +'<circle cx="156" cy="232" r="9" fill="url(#'+g+'s)"/>'
   +'</g>'
   // اليد اليمنى بالعصا (تأشر على السبورة)
   +'<g class="tArm"><path d="M70 162c-14 14-26 28-34 44" stroke="url(#'+g+'c)" stroke-width="20" stroke-linecap="round" fill="none"/>'
   +'<line x1="34" y1="210" x2="-6" y2="150" stroke="#8B5A2B" stroke-width="4" stroke-linecap="round"/><circle cx="-6" cy="150" r="3.5" fill="#F6B73C"/>'
   +'<circle cx="35" cy="208" r="9.5" fill="url(#'+g+'s)"/></g>'
   // الرقبة والراس
   +'<g class="tHead">'
   +(f ? '<path d="M58 96c0-40 24-66 52-66s52 26 52 66c0 26-8 46-18 56H76c-10-10-18-30-18-56z" fill="url(#'+g+'h)"/>'
        : '<rect x="100" y="124" width="20" height="22" rx="8" fill="'+skinD+'"/>')
   +(f ? '' : '<ellipse cx="70" cy="96" rx="7" ry="10" fill="'+skinD+'"/><ellipse cx="150" cy="96" rx="7" ry="10" fill="'+skinD+'"/>')
   +'<ellipse cx="110" cy="94" rx="'+(f?34:38)+'" ry="'+(f?40:44)+'" fill="url(#'+g+'s)"/>'
   +(f ? '<path d="M76 70c8-20 22-28 34-28s26 8 34 28c-12-8-22-10-34-10s-22 2-34 10z" fill="url(#'+g+'h)"/>'
        : '<path d="M72 84c-2-30 16-46 38-46s42 14 38 46c-4-12-12-22-20-24-8 6-26 8-40 4-6 4-12 10-16 20z" fill="url(#'+g+'h)"/>'
          +'<path d="M78 104c4 22 16 36 32 36s28-14 32-36c-4 10-12 14-16 12-6 6-26 6-32 0-4 2-12-2-16-12z" fill="#2A1E17" opacity=".85"/>')
   // الحواجب
   +'<g class="tBrow"><path d="M84 76q10-6 20 0" stroke="'+(f?"#3a2418":"#1C120C")+'" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M116 76q10-6 20 0" stroke="'+(f?"#3a2418":"#1C120C")+'" stroke-width="4" stroke-linecap="round" fill="none"/></g>'
   // العيون
   +'<g class="tEye"><ellipse cx="94" cy="92" rx="5" ry="6" fill="#1b1410"/><ellipse cx="126" cy="92" rx="5" ry="6" fill="#1b1410"/><circle cx="96" cy="90" r="1.8" fill="#fff"/><circle cx="128" cy="90" r="1.8" fill="#fff"/></g>'
   // النظارة
   +'<g fill="none" stroke="'+(f?"#6B2A3F":"#2b2b33")+'" stroke-width="3"><rect x="80" y="81" width="27" height="22" rx="9"/><rect x="113" y="81" width="27" height="22" rx="9"/><path d="M107 90q3-3 6 0"/></g>'
   +'<path d="M110 98q-4 10 0 13" stroke="'+skinD+'" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
   +(f ? '<ellipse cx="86" cy="110" rx="6" ry="3.5" fill="#FF8FA3" opacity=".45"/><ellipse cx="134" cy="110" rx="6" ry="3.5" fill="#FF8FA3" opacity=".45"/>' : '')
   // الحلق: مسدود يبتسم / مفتوح يحچي
   +'<path class="mC" d="M98 119q12 10 24 0" stroke="#7a2f22" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
   +'<g class="mO"><ellipse cx="110" cy="121" rx="10" ry="7" fill="#5a1d16"/><ellipse cx="110" cy="125" rx="6" ry="3" fill="#E36A6A"/><rect x="102" y="114.5" width="16" height="3.5" rx="1.7" fill="#fff"/></g>'
   +'</g></svg>';
}

/* ---------------- الصوت ---------------- */
const TTS = {
  mode:"", ok:false, voice:null, rate:1, seq:0, timer:null,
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
.tchW .tBody,.tchW .tHead{transform-origin:110px 300px;animation:adBr 3.6s ease-in-out infinite}
.tchW .tArm{transform-origin:68px 160px;transition:transform .5s cubic-bezier(.3,1.4,.5,1);transform:rotate(18deg)}
.tchW.point .tArm{transform:rotate(-6deg)}
.tchW .tEye{transform-origin:110px 92px;animation:adBlink 4.2s infinite}
.tchW .mO{opacity:0;transform-origin:110px 121px}
.tchW.talk .mC{opacity:0}
.tchW.talk .mO{opacity:1;animation:adTalk .22s ease-in-out infinite alternate}
.tchW.talk .tBrow{animation:adBrow 1.6s ease-in-out infinite}
.tchW.cheer .tHead{animation:adHop .5s ease 2}
@keyframes adBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes adBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes adTalk{from{transform:scaleY(.35)}to{transform:scaleY(1.05)}}
@keyframes adBrow{50%{transform:translateY(-2px)}}
@keyframes adHop{50%{transform:translateY(-10px)}}
/* اختيار الأستاذ */
#adPg .adPick{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
#adPg .adPick button{border:1px solid var(--hair,#2a2a2f);background:linear-gradient(180deg,var(--card,#141416),var(--card2,#1d1d21));border-radius:22px;padding:14px 8px 12px;color:var(--tx,#fff);cursor:pointer;font:700 16px var(--fd,inherit)}
#adPg .adPick .tchW{height:200px;margin-bottom:8px}
/* الرئيسية */
#adPg .adHero{display:flex;gap:10px;align-items:flex-end;border-radius:24px;padding:14px 14px 0;background:radial-gradient(120% 120% at 100% 0%,color-mix(in srgb,var(--ac,#F6B73C) 22%,transparent),transparent 60%),var(--card,#141416);border:1px solid var(--hair,#2a2a2f);overflow:hidden;margin-bottom:12px}
#adPg .adHero .tchW{width:110px;height:150px;flex:none;margin-bottom:-4px}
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
#adPg .adStage .tchW{position:absolute;bottom:0;right:2%;width:44%;height:60%}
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
#adPg .adTip .tchW{width:62px;height:84px;flex:none}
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
#adPg .adRes .tchW{width:140px;height:190px;margin:0 auto}
`;

let pg = null, tk = P.t || "", cur = 0, step = 0, play = null;
function T(){ return TCH[tk] || TCH.m; }
function tch(cls){ return '<div class="tchW '+(cls||"")+'">'+teacherSVG(tk||"m")+'</div>'; }

function mount(){
  if (!$("adCss")) { const s=document.createElement("style"); s.id="adCss"; s.textContent=CSS; document.head.appendChild(s); }
  pg = document.createElement("div"); pg.id = "adPg";
  pg.innerHTML = '<div class="adH"><button class="adX" id="adX" type="button" aria-label="رجوع">✕</button><b id="adHt"></b></div><div id="adSt"></div><div class="adB" id="adB"></div>';
  document.body.appendChild(pg);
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
    + (TTS.ok && !TTS.natFail ? "" : (window.BasmaNative && !BasmaNative.speak) ? '<div class="adWarn">🔇 حتى تسمع صوت الأستاذ، حدّث التطبيق لآخر نسخة. هسة الشرح يطلع مكتوب ويمشي وحده.</div>' : '<div class="adWarn">🔇 ما لگينا صوت عربي بموبايلك، فراح يطلع الشرح مكتوب ويمشي وحده. حتى تسمعه: إعدادات الموبايل ← اللغة ← <b>تحويل النص إلى كلام</b> ← نزّل اللغة العربية.</div>')
    + '<button type="button" class="adNext hide" id="adDone" style="display:none">يلا '+(wqOf(l.n).some(isHifz)?"نحفظ":"للوزاري")+' ←</button>');
  const W = b.querySelector(".adStage .tchW");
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
      const S = sc[i], parts = chunks(S.s);
      if (ci === 0) { board(S.b); dots(); W.classList.add("point"); setTimeout(()=>W.classList.remove("point"), 1400); }
      for (; ci < parts.length; ci++) {
        if (!alive || !playing) return;
        sub(parts, ci); W.classList.add("talk");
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
  function go(k){ pause(); i = Math.max(0, Math.min(sc.length-1, k)); ci = 0; board(sc[i].b); dots(); sub(chunks(sc[i].s), -1); run(); }
  play = { stop(){ alive = false; pause(); }, pause };
  board(sc[0].b); dots(); sub(chunks(sc[0].s), -1);
  $("adGo").onclick = () => { $("adGo").remove(); started = true; run(); };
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
  readBtn = btn; btn.textContent = "⏹ وقّف"; if (W) W.classList.add("talk");
  for (const c of chunks(String(text).replace(/\.\.\./g,"، ").replace(/\n+/g,". "))) { const ok = await TTS.say(c); if (!ok) break; }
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
      W.classList.add("talk"); TTS.say(say).then(()=>W.classList.remove("talk"));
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
    const W = b.querySelector(".tchW"); W.classList.add("talk"); TTS.say(msg.replace(/[^؀-ۿ\s،!.]/g,"")).then(()=>W.classList.remove("talk"));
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
    this.isOpen = true; TTS.init(); mount();
    document.addEventListener("visibilitychange", onVis);
    try{ history.pushState({ad:1}, ""); }catch(e){}
    if (!tk) pick(); else home();
  },
  close, back,
  _tts: TTS
};
})();
