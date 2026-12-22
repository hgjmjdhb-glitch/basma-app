/* أزياء أستاذ بصمة — نفس الأستاذ (hm_teacher.webp / رسمة دروس الإسلامية والأدب) بس ملابسه تتبدّل
   - البدلة والقميص والربطة: طبقات ملوّنة مأخوذة من صورة الأستاذ نفسها (مجلد bt/)
   - النظارات والشفقات والإكسسوارات: رسمات فوك راسه
   - الرصيد = الفلوس اللي يربحها الطالب بـ «من سيربح السادس»
   window.BT.html() / BT.dressSVG(svg) / window.btShop() */
(function(){
  var ITEMS = [
    { id: "s_navy", c: "suit", n: "بدلة كحلي (الأصلية)", p: 0, col: "#1c2550" },
    { id: "s_black", c: "suit", n: "بدلة سوداء فخمة", p: 120000, col: "#141418" },
    { id: "s_grey", c: "suit", n: "بدلة رصاصي", p: 100000, col: "#626874" },
    { id: "s_brown", c: "suit", n: "بدلة بني", p: 140000, col: "#70482c" },
    { id: "s_wine", c: "suit", n: "بدلة خمري", p: 180000, col: "#762036" },
    { id: "s_green", c: "suit", n: "بدلة زيتوني", p: 160000, col: "#1e5c40" },
    { id: "s_royal", c: "suit", n: "بدلة زرقاء ملكية", p: 200000, col: "#2848be" },
    { id: "s_purple", c: "suit", n: "بدلة بنفسجي", p: 220000, col: "#54308c" },
    { id: "s_beige", c: "suit", n: "بدلة بيج صيفية", p: 240000, col: "#c4aa80" },
    { id: "s_plaid", c: "suit", n: "بدلة مربعات", p: 300000, col: "#464652" },
    { id: "s_white", c: "suit", n: "بدلة بيضاء", p: 450000, col: "#ecebe4" },
    { id: "s_gold", c: "suit", n: "بدلة ذهبية للأبطال", p: 900000, col: "#deaa34" },
    { id: "h_white", c: "shirt", n: "قميص أبيض (الأصلي)", p: 0, col: "#f8f8f6" },
    { id: "h_sky", c: "shirt", n: "قميص سمائي", p: 40000, col: "#b0d2f5" },
    { id: "h_pink", c: "shirt", n: "قميص وردي", p: 40000, col: "#f5c8d4" },
    { id: "h_cream", c: "shirt", n: "قميص كريمي", p: 50000, col: "#f4e8cd" },
    { id: "h_black", c: "shirt", n: "قميص أسود", p: 90000, col: "#28282e" },
    { id: "t_gold", c: "tie", n: "ربطة ذهبية (الأصلية)", p: 0, col: "#f2b43c" },
    { id: "t_red", c: "tie", n: "ربطة حمراء", p: 30000, col: "#cd263a" },
    { id: "t_blue", c: "tie", n: "ربطة زرقاء", p: 30000, col: "#2e6ee1" },
    { id: "t_green", c: "tie", n: "ربطة خضراء", p: 35000, col: "#28965a" },
    { id: "t_purple", c: "tie", n: "ربطة بنفسجي", p: 35000, col: "#8246c8" },
    { id: "t_pink", c: "tie", n: "ربطة وردية", p: 35000, col: "#f078aa" },
    { id: "t_black", c: "tie", n: "ربطة سوداء", p: 45000, col: "#18181c" },
    { id: "t_silver", c: "tie", n: "ربطة فضية", p: 70000, col: "#bec4ce" },
    { id: "t_bow", c: "tie", n: "بابيون أسود", p: 60000, col: "#111111", bow: "#111" },
    { id: "t_bowr", c: "tie", n: "بابيون أحمر", p: 60000, col: "#b3172b", bow: "#b3172b" },
    { id: "t_none", c: "tie", n: "بدون ربطة", p: 20000, col: "none", none: 1 },
    { id: "g_none", c: "gl", n: "بدون نظارات", p: 0 },
    { id: "g_round", c: "gl", n: "نظارة دائرية", p: 35000 },
    { id: "g_square", c: "gl", n: "نظارة مربعة سوداء", p: 45000 },
    { id: "g_red", c: "gl", n: "نظارة حمراء عصرية", p: 60000 },
    { id: "g_gold", c: "gl", n: "نظارة ذهبية", p: 120000 },
    { id: "g_sun", c: "gl", n: "نظارة شمسية", p: 90000 },
    { id: "g_avi", c: "gl", n: "نظارة طيار", p: 150000 },
    { id: "c_none", c: "hat", n: "بدون", p: 0 },
    { id: "c_cap", c: "hat", n: "شفقة سوداء", p: 50000 },
    { id: "c_capr", c: "hat", n: "شفقة حمراء", p: 50000 },
    { id: "c_capb", c: "hat", n: "شفقة بصمة الزرقاء", p: 80000 },
    { id: "c_beanie", c: "hat", n: "طاقية صوف", p: 60000 },
    { id: "c_fedora", c: "hat", n: "برنيطة كلاسيك", p: 180000 },
    { id: "c_grad", c: "hat", n: "قبعة التخرج", p: 250000 },
    { id: "c_shmagh", c: "hat", n: "يشماغ وعگال", p: 300000 },
    { id: "c_crown", c: "hat", n: "تاج بطل المليون", p: 2000000 },
    { id: "a_none", c: "acc", n: "بدون", p: 0 },
    { id: "a_pen", c: "acc", n: "قلم بالجيب", p: 25000 },
    { id: "a_rose", c: "acc", n: "وردة حمراء", p: 40000 },
    { id: "a_medal", c: "acc", n: "وسام التفوق", p: 150000 },
    { id: "a_mic", c: "acc", n: "مايك المقدّم", p: 200000 },
    { id: "a_chain", c: "acc", n: "سلسلة ذهبية", p: 350000 }
  ];
  var CATS = [["suit", "البدلة"], ["shirt", "القميص"], ["tie", "الربطة"], ["gl", "النظارات"], ["hat", "الشفقات"], ["acc", "إكسسوارات"]];
  var DEF = { suit: "s_navy", shirt: "h_white", tie: "t_gold", gl: "g_none", hat: "c_none", acc: "a_none" };
  var BY = {}; ITEMS.forEach(function(x){ BY[x.id] = x; });

  function lg(k, d){ try { var v = localStorage.getItem("basma_bt_" + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }
  function ls(k, v){ try { localStorage.setItem("basma_bt_" + k, JSON.stringify(v)); } catch(e){} }
  function fmt(n){ return Number(n).toLocaleString("en-US"); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shade(hex, f){ var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return hex; var n = parseInt(m[1], 16), r = Math.min(255, Math.round((n >> 16 & 255) * f)), g = Math.min(255, Math.round((n >> 8 & 255) * f)), b = Math.min(255, Math.round((n & 255) * f)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }

  /* رسمات فوك الراس بإحداثيات موحّدة: العيون عند ±20 والراس من فوك عند -84 */
  function headArt(o){
    var g = o.gl, h = o.hat, s = "";
    if (h === "c_shmagh") s += '<defs><pattern id="btChk" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#fff"/><path d="M0 0h3.5v3.5H0zM3.5 3.5H7V7H3.5z" fill="#c3273b" opacity=".85"/></pattern></defs>'
      + '<path d="M-70 -20q-2-82 70-82t70 82l10 150q-26-4-34-44l-8-70q-10-28-38-28t-38 28l-8 70q-8 40-34 44z" fill="url(#btChk)"/>';
    if (g === "g_round" || g === "g_gold") { var c = g === "g_gold" ? "#d6a531" : "#141414", w = g === "g_gold" ? 2.2 : 3.2;
      s += '<g fill="rgba(255,255,255,.1)" stroke="' + c + '" stroke-width="' + w + '"><circle cx="-20" cy="0" r="12.5"/><circle cx="20" cy="0" r="12.5"/><path d="M-7.5 -1q7.5-5 15 0M-32.5 -2l-20-4M32.5 -2l20-4" fill="none"/></g>'; }
    if (g === "g_red") s += '<g fill="rgba(255,255,255,.1)" stroke="#c62a36" stroke-width="3.4"><rect x="-33" y="-9" width="26" height="19" rx="5"/><rect x="7" y="-9" width="26" height="19" rx="5"/><path d="M-7 -1q7-4 14 0M-33 -3l-20-4M33 -3l20-4" fill="none"/></g>';
    if (g === "g_square") s += '<g fill="rgba(255,255,255,.08)" stroke="#111" stroke-width="4"><rect x="-34" y="-10" width="27" height="20" rx="3"/><rect x="7" y="-10" width="27" height="20" rx="3"/><path d="M-7 -1h14M-34 -4l-19-3M34 -4l19-3" fill="none"/></g>';
    if (g === "g_sun") s += '<g stroke="#111" stroke-width="3"><path d="M-35 -8h29v7q0 12-14 12t-15-12zM6 -8h29v7q0 12-15 12t-14-12z" fill="#0c0c10"/><path d="M-6 -4h12M-35 -5l-18-3M35 -5l18-3" fill="none"/></g><path d="M-29 -3l8-3M12 -3l8-3" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>';
    if (g === "g_avi") s += '<g stroke="#c9a24a" stroke-width="2.4"><path d="M-35 -8q15-5 29 0q0 20-14 20q-15 0-15-20zM6 -8q15-5 29 0q0 20-15 20q-14 0-14-20z" fill="rgba(60,40,10,.6)"/><path d="M-6 -7h12M-28 -12q28-8 56 0M-35 -6l-18-3M35 -6l18-3" fill="none"/></g>';
    if (h === "c_cap" || h === "c_capr" || h === "c_capb") { var A = h === "c_capr" ? "#c62a36" : h === "c_capb" ? "#2849c9" : "#18181d", B = h === "c_capr" ? "#921c26" : h === "c_capb" ? "#1c349c" : "#0b0b0f";
      s += '<path d="M-64 -44q0-58 64-58t64 58z" fill="' + A + '"/><path d="M0 -102v58" stroke="' + B + '" stroke-width="2.4"/><ellipse cx="0" cy="-44" rx="70" ry="11" fill="' + B + '"/><circle cx="0" cy="-101" r="4" fill="' + B + '"/>';
      if (h === "c_capb") s += '<circle cx="0" cy="-70" r="12" fill="#f2c14e"/><path d="M-5 -74q5-6 10 0M-7 -69q7-7 14 0M-5 -64q5-4 10 0" stroke="#2849c9" stroke-width="2" fill="none"/>'; }
    if (h === "c_beanie") s += '<path d="M-64 -36q0-70 64-70t64 70z" fill="#d0752c"/><rect x="-67" y="-52" width="134" height="22" rx="10" fill="#b0601f"/><circle cx="0" cy="-106" r="11" fill="#b0601f"/><path d="M-50 -48v14M-30 -48v14M-10 -48v14M10 -48v14M30 -48v14M50 -48v14" stroke="#d0752c" stroke-width="3"/>';
    if (h === "c_fedora") s += '<ellipse cx="0" cy="-52" rx="92" ry="15" fill="#2a2a30"/><path d="M-50 -54q0-60 50-62q50 2 50 62z" fill="#2a2a30"/><path d="M-50 -66q50 9 100 0v12q-50 9-100 0z" fill="#7a5230"/><path d="M-12 -112q12 12 24 0" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none"/>';
    if (h === "c_grad") s += '<path d="M-54 -58q0-28 54-28t54 28v12q-54-14-108 0z" fill="#14141a"/><path d="M0 -122l96 32-96 32-96-32z" fill="#14141a"/><circle cx="0" cy="-90" r="5" fill="#f2c14e"/><path d="M0 -90l74-1v46" stroke="#f2c14e" stroke-width="3" fill="none"/><path d="M68 -46h12l-6 20z" fill="#f2c14e"/>';
    if (h === "c_shmagh") s += '<path d="M-66 -34q0-70 66-70t66 70q-6-10-12-12q-10-22-54-22t-54 22q-6 2-12 12z" fill="url(#btChk)"/><ellipse cx="0" cy="-74" rx="58" ry="12" fill="none" stroke="#111" stroke-width="8"/><ellipse cx="0" cy="-86" rx="52" ry="11" fill="none" stroke="#111" stroke-width="7"/>';
    if (h === "c_crown") s += '<path d="M-50 -60l8-54 24 30 18-42 18 42 24-30 8 54z" fill="#f2c14e" stroke="#a87a10" stroke-width="3"/><rect x="-54" y="-66" width="108" height="18" rx="4" fill="#f2c14e" stroke="#a87a10" stroke-width="3"/><circle cx="0" cy="-57" r="6" fill="#c3273b"/><circle cx="-30" cy="-57" r="4.5" fill="#2f6fe0"/><circle cx="30" cy="-57" r="4.5" fill="#2fbf6b"/>';
    if (o.acc === "a_mic") s += '<path d="M-62 4q-6 40 30 48" stroke="#222" stroke-width="4" fill="none"/><ellipse cx="-28" cy="52" rx="9" ry="6" fill="#333"/><rect x="-70" y="-14" width="14" height="26" rx="6" fill="#222"/>';
    return s;
  }
  /* إكسسوارات الصدر: p = الجيب، n = تحت الياقة */
  function bodyArt(o, p, n, k){
    var a = o.acc, s = "";
    if (a === "a_pen") s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + k + ')"><rect x="-6" y="-14" width="4.5" height="22" rx="2" fill="#2f6fe0"/><rect x="2" y="-12" width="4.5" height="20" rx="2" fill="#c3273b"/><rect x="-7" y="-16" width="14" height="4" rx="1.5" fill="#d6a531"/></g>';
    if (a === "a_rose") s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + k + ')"><path d="M0 2v16" stroke="#2f7a3c" stroke-width="2.5"/><path d="M0 10q-8-2-9 4q6 2 9-4z" fill="#2f7a3c"/><circle cx="0" cy="-4" r="8.5" fill="#d62d3a"/><path d="M-4 -6q4-5 8 0q-2 4-4 2t-4-2z" fill="#ff8a93"/></g>';
    if (a === "a_medal") s += '<g transform="translate(' + n[0] + ' ' + n[1] + ') scale(' + k + ')"><path d="M-14 -6l10 32h8l10-32" fill="#c3273b"/><path d="M-4 -6l4 32 4-32" fill="#f2c14e"/><circle cx="0" cy="38" r="13" fill="#f2c14e" stroke="#a87a10" stroke-width="2.5"/><path d="M0 30l2.6 5.4 5.9.8-4.3 4.1 1 5.9L0 43.4l-5.3 2.8 1-5.9-4.2-4.1 5.9-.8z" fill="#fff4c8"/></g>';
    if (a === "a_chain") s += '<g transform="translate(' + n[0] + ' ' + n[1] + ') scale(' + k + ')"><path d="M-26 -8q26 46 52 0" fill="none" stroke="#f2c14e" stroke-width="3.5" stroke-dasharray="3 2"/><circle cx="0" cy="16" r="7" fill="#f2c14e" stroke="#a87a10" stroke-width="2"/></g>';
    return s;
  }

  var BT = {
    ITEMS: ITEMS, CATS: CATS, DEF: DEF, BY: BY,
    wallet: function(){ return lg("wallet", 0); },
    add: function(n){ var w = lg("wallet", 0) + Math.max(0, n | 0); ls("wallet", w); return w; },
    owned: function(){ var o = lg("own2", []); Object.keys(DEF).forEach(function(c){ if (o.indexOf(DEF[c]) < 0) o.push(DEF[c]); }); return o; },
    outfit: function(){ var o = lg("fit2", {}), r = {}; Object.keys(DEF).forEach(function(c){ r[c] = o[c] && BY[o[c]] && BY[o[c]].c === c ? o[c] : DEF[c]; }); return r; },
    wear: function(id){ var it = BY[id]; if (!it || BT.owned().indexOf(id) < 0) return false; var o = BT.outfit(); o[it.c] = id; ls("fit2", o); try { document.dispatchEvent(new Event("bt:change")); } catch(e){} return true; },
    buy: function(id){ var it = BY[id], w = lg("wallet", 0); if (!it) return "x"; if (BT.owned().indexOf(id) >= 0) return "own"; if (w < it.p) return "poor"; ls("wallet", w - it.p); var o = lg("own2", []); o.push(id); ls("own2", o); BT.wear(id); return "ok"; },
    /* صورة الأستاذ (hm_teacher.webp) ويا الملابس. opt.bare = بدون غلاف · opt.mouth = فم يتحرك ويا الكلام */
    html: function(opt){
      opt = opt || {}; var o = opt.fit || BT.outfit(), L = ['<img src="hm_teacher.webp" alt="أستاذ بصمة" draggable="false">'];
      if (o.suit !== "s_navy") L.push('<img src="bt/' + o.suit + '.webp" alt="" draggable="false">');
      if (o.shirt !== "h_white") L.push('<img src="bt/' + o.shirt + '.webp" alt="" draggable="false">');
      var t = BY[o.tie], sh = o.shirt.slice(2);
      if (t.none || t.bow) L.push('<img src="bt/n_' + sh + '.webp" alt="" draggable="false">'); else if (o.tie !== "t_gold") L.push('<img src="bt/' + o.tie + '.webp" alt="" draggable="false">');
      var ov = '<g transform="translate(118 99) scale(1.15)">' + headArt(o) + '</g>' + bodyArt(o, [64, 262], [117, 206], 1.15);
      if (t.bow) ov += '<g transform="translate(117 208)"><path d="M0 0l-17-10v20zM0 0l17-10v20z" fill="' + t.bow + '"/><circle r="5" fill="' + t.bow + '"/></g>';
      if (opt.mouth) ov += '<ellipse class="btMouth" cx="117" cy="143" rx="9" ry="4.5" fill="#5a2418"/>';
      L.push('<svg class="btO" viewBox="0 0 234 449" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + ov + '</svg>');
      return opt.bare ? L.join("") : '<span class="btW ' + (opt.cls || "") + '">' + L.join("") + '</span>';
    },
    /* رسمة الأستاذ بدروس الإسلامية والأدب (study.js) ويا الملابس */
    dressSVG: function(svg, fit){
      try {
        var o = fit || BT.outfit(), s = BY[o.suit], sh = BY[o.shirt], t = BY[o.tie];
        if (o.suit !== "s_navy") { var c = s.col; svg = svg.replace('stop-color="#2A2F45"', 'stop-color="' + shade(c, 1.3) + '"').replace('stop-color="#151927"', 'stop-color="' + c + '"').replace('stop-color="#0B0D16"', 'stop-color="' + shade(c, .55) + '"').split('fill="#1E2336"').join('fill="' + shade(c, .8) + '"'); }
        if (o.shirt !== "h_white") svg = svg.split('fill="#F4F2EE"').join('fill="' + sh.col + '"').split('fill="#fff" stroke="#d6d3cc"').join('fill="' + shade(sh.col, 1.05) + '" stroke="' + shade(sh.col, .85) + '"');
        var tieRx = /<path d="M113 228h14l5 44-12 18-12-18z" fill="url\(#adBgd\)"\/><path d="M113 228h14l-3 9h-8z" fill="#B9791A"\/>/, stripes = '<path d="M115 246l14 9M113 262l16 10" stroke="#8a5a12" stroke-width="1.6" opacity=".55"/>';
        if (t.none || t.bow) svg = svg.replace(tieRx, t.bow ? '<path d="M120 226l-18-10v20zM120 226l18-10v20z" fill="' + t.bow + '"/><circle cx="120" cy="226" r="5.5" fill="' + t.bow + '"/>' : "").replace(stripes, "");
        else if (o.tie !== "t_gold") svg = svg.replace(tieRx, '<path d="M113 228h14l5 44-12 18-12-18z" fill="' + t.col + '"/><path d="M113 228h14l-3 9h-8z" fill="' + shade(t.col, .7) + '"/>').replace(stripes, "");
        var head = '<g transform="translate(120 104)">' + headArt(o) + '</g>', body = bodyArt(o, [74, 250], [120, 216], 1);
        var k = svg.lastIndexOf("</g></g></svg>");
        if (k > 0) svg = svg.slice(0, k) + head + "</g>" + body + "</g></svg>";
      } catch(e){}
      return svg;
    }
  };

  /* ---------- شاشة «أزياء أستاذ بصمة» ---------- */
  var CSS = [
    '.btW{position:relative;display:inline-block;line-height:0}.btW>img{display:block;width:100%;height:auto}.btW>img+img,.btW>svg.btO{position:absolute;left:0;top:0;width:100%;height:100%}',
    '.rzF>svg.btO{position:absolute;left:0;top:0;width:100px;height:192px;pointer-events:none}.rzF>img+img{filter:none!important}',
    '.btMouth{transform-box:fill-box;transform-origin:50% 30%;transform:scaleY(.12);opacity:0;transition:opacity .15s}.talk .btMouth{opacity:1;animation:btMo .16s ease-in-out infinite alternate}@keyframes btMo{from{transform:scaleY(.3)}to{transform:scaleY(1.05)}}',
    '#btShop{position:fixed;inset:0;z-index:9995;display:flex;flex-direction:column;color:#f2f0ff;direction:rtl;background:radial-gradient(90% 50% at 50% 0%,rgba(124,92,255,.45),transparent 60%),linear-gradient(180deg,#0d0828,#05041a);padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(12px + env(safe-area-inset-bottom,0px));animation:btIn .25s}',
    '@keyframes btIn{from{opacity:0;transform:translateY(12px)}}#btShop *{box-sizing:border-box}#btShop button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#btShop .hd{display:flex;align-items:center;gap:10px}#btShop .x{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;font-size:20px}#btShop h2{flex:1;margin:0;font-size:17px;font-weight:900;text-align:center;color:#ffd970}',
    '#btShop .wal{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:10px 14px;border-radius:16px;background:linear-gradient(90deg,rgba(245,197,66,.2),rgba(245,197,66,.05));box-shadow:inset 0 0 0 1px rgba(245,197,66,.4)}#btShop .wal span{font-size:12px;color:#d9d3ff;font-weight:800;line-height:1.4}#btShop .wal b{font-size:20px;color:#ffd970;font-weight:900}',
    '#btShop .stg{position:relative;height:210px;display:flex;justify-content:center;align-items:flex-start;margin-top:8px;overflow:hidden;padding-top:16px}#btShop .stg::after{content:"";position:absolute;left:0;right:0;bottom:0;height:40px;background:linear-gradient(180deg,transparent,#07051c)}#btShop .stg .btW{width:140px;align-self:flex-start;flex:none}',
    '#btShop .cats{display:flex;gap:6px;overflow-x:auto;padding:8px 1px;scrollbar-width:none}#btShop .cats::-webkit-scrollbar{display:none}#btShop .cats button{flex:none;padding:8px 14px;border-radius:99px;font-weight:800;font-size:13.5px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}#btShop .cats button.on{color:#241600;background:linear-gradient(180deg,#ffe48a,#f5c542)}',
    '#btShop .grid{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:auto;gap:8px;align-content:start;padding:2px 1px 8px}',
    '#btShop .it{position:relative;height:auto!important;min-height:148px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;padding:0 4px 8px;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#btShop .it.sel{box-shadow:inset 0 0 0 2px #f5c542,0 0 18px rgba(245,197,66,.25)}',
    '#btShop .mini{flex:none;width:100%;height:84px;overflow:hidden;display:flex;align-items:flex-start;justify-content:center;background:radial-gradient(circle at 50% 70%,rgba(124,92,255,.35),transparent 70%)}#btShop .mini .btW{width:70px;margin-top:8px;flex:none;align-self:flex-start}#btShop .mini.head .btW{width:96px;margin-top:10px}#btShop .mini.body .btW{width:100px;margin-top:-118px}#btShop .mini.suit .btW{width:72px;margin-top:-34px}',
    '#btShop .it b{font-size:11.5px;line-height:1.35;font-weight:800;min-height:31px;display:flex;align-items:center;text-align:center}#btShop .it small{font-size:11px;font-weight:900;color:#ffd970}#btShop .it small.own{color:#7dffb0}#btShop .it small.wr{color:#9fd3ff}#btShop .it em{position:absolute;top:5px;left:6px;font-style:normal;font-size:12px}',
    '#btShop .act{display:flex;gap:8px;padding-top:10px}#btShop .act button{flex:1;min-height:50px;border-radius:16px;font-weight:900;font-size:15px}#btShop .pri{color:#241600!important;background:linear-gradient(180deg,#ffe48a,#f5c542 50%,#d89f18)!important;box-shadow:0 10px 24px rgba(245,197,66,.28)}#btShop .gh{background:rgba(255,255,255,.07)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}#btShop .pri:disabled{opacity:.5;filter:saturate(.3)}',
    '#btShop .tip{margin:4px 0 0;font-size:11.5px;color:#a79fe0;text-align:center;line-height:1.6}'
  ].join("\n");
  function css(){ if (document.getElementById("btCss") || !document.head) return; var s = document.createElement("style"); s.id = "btCss"; s.textContent = CSS; document.head.appendChild(s); }
  css();
  var CUR = "suit", SEL = null, onClose = null;
  function shop(cb){ css(); onClose = typeof cb === "function" ? cb : null; var o = document.getElementById("btShop"); if (!o) { o = document.createElement("div"); o.id = "btShop"; document.body.appendChild(o); } render(); }
  function closeShop(){ var o = document.getElementById("btShop"); if (o) o.remove(); SEL = null; if (onClose) { var c = onClose; onClose = null; c(); } }
  function render(){
    var o = document.getElementById("btShop"); if (!o) return; var fit = BT.outfit(), own = BT.owned(), sel = SEL ? BY[SEL] : null, prev = Object.assign({}, fit); if (sel) prev[sel.c] = sel.id;
    var list = ITEMS.filter(function(x){ return x.c === CUR; }), zone = { gl: "head", hat: "head", shirt: "body", tie: "body", suit: "suit", acc: "suit" }[CUR] || "";
    o.innerHTML = '<div class="hd"><button class="x" data-x aria-label="رجوع">→</button><h2>أزياء أستاذ بصمة</h2><span style="width:40px"></span></div>'
      + '<div class="wal"><span>رصيدك<br>من «من سيربح السادس»</span><b>' + fmt(BT.wallet()) + ' <small style="font-size:12px">دينار</small></b></div>'
      + '<div class="stg">' + BT.html({ fit: prev }) + '</div>'
      + '<div class="cats">' + CATS.map(function(c){ return '<button data-c="' + c[0] + '" class="' + (CUR === c[0] ? "on" : "") + '">' + c[1] + '</button>'; }).join("") + '</div>'
      + '<div class="grid">' + list.map(function(x){ var f = Object.assign({}, fit); f[x.c] = x.id; var have = own.indexOf(x.id) >= 0, worn = fit[x.c] === x.id;
          return '<button class="it' + (SEL === x.id ? " sel" : "") + '" data-i="' + x.id + '"><div class="mini ' + zone + '">' + BT.html({ fit: f }) + '</div><b>' + esc(x.n) + '</b>' + (worn ? '<small class="wr">لابسه ✓</small>' : have ? '<small class="own">عندك</small>' : '<small>' + fmt(x.p) + '</small>') + (have ? '' : '<em>🔒</em>') + '</button>'; }).join("") + '</div>'
      + '<div class="act" id="btAct"></div><p class="tip">ملابس الأستاذ تطلع بكل مكان: الإسلامية، الأدب، تنبيهات الأستاذ، ومن سيربح السادس</p>';
    o.querySelector("[data-x]").onclick = closeShop;
    o.querySelectorAll("[data-c]").forEach(function(b){ b.onclick = function(){ CUR = b.dataset.c; SEL = null; render(); }; });
    o.querySelectorAll("[data-i]").forEach(function(b){ b.onclick = function(){ var st = o.querySelector(".grid").scrollTop; SEL = b.dataset.i; render(); o.querySelector(".grid").scrollTop = st; }; });
    var A = o.querySelector("#btAct"), x = sel;
    if (!x) A.innerHTML = '<button class="gh" data-b>رجوع</button>';
    else if (fit[x.c] === x.id) A.innerHTML = '<button class="gh" disabled>الأستاذ لابسه ✓</button><button class="gh" data-b style="flex:.6">رجوع</button>';
    else if (own.indexOf(x.id) >= 0) A.innerHTML = '<button class="pri" data-w>لبّسه للأستاذ</button><button class="gh" data-b style="flex:.6">رجوع</button>';
    else { var poor = BT.wallet() < x.p; A.innerHTML = '<button class="pri" data-y' + (poor ? " disabled" : "") + '>' + (poor ? "رصيدك ما يكفي (يحتاج " + fmt(x.p - BT.wallet()) + ")" : "اشتريه بـ " + fmt(x.p) + " دينار") + '</button><button class="gh" data-b style="flex:.5">رجوع</button>'; }
    var bb = A.querySelector("[data-b]"); if (bb) bb.onclick = closeShop;
    var bw = A.querySelector("[data-w]"); if (bw) bw.onclick = function(){ BT.wear(x.id); SEL = null; render(); try { window.toast && window.toast("✅ الأستاذ لبس " + x.n); } catch(e){} };
    var by = A.querySelector("[data-y]"); if (by) by.onclick = function(){ if (BT.buy(x.id) === "ok") { SEL = null; render(); try { window.toast && window.toast("🎉 اشتريت " + x.n + " والأستاذ لبسه"); } catch(e){} } };
  }
  BT.shop = shop; BT.close = closeShop; window.BT = BT; window.btShop = shop;
  var pb = window.bsmBack;
  try { Object.defineProperty(window, "bsmBack", { configurable: true, get: function(){ return function(){ if (document.getElementById("btShop")) { closeShop(); return 1; } return pb ? pb() : 0; }; }, set: function(v){ pb = v; } }); } catch(e){}
  function hook(){ var b = document.getElementById("btRow"); if (b && !b._bt) { b._bt = 1; b.onclick = function(){ shop(); }; } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hook); else hook();
})();
