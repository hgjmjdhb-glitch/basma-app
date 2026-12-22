/* أستاذ بصمة — شخصية كاملة مرسومة (SVG) بملابس تتبدّل: نظارات، شفقات، سترات، قمصان وربطات، بناطيل، أحذية، إكسسوارات
   window.BT.svg(outfit, {talk, cls}) يرجع الرسمة. window.BT.ITEMS قائمة الملابس ويا أسعارها. */
(function(){
  var SK = "#c68a5e", SKD = "#a8714a", HR = "#231712";
  /* ---------- قائمة الملابس ---------- */
  var ITEMS = [
    /* سترات */
    { id: "j_suit", c: "jk", n: "بدلة كحلي", p: 0, v: { t: "suit", a: "#1c2550", b: "#141b3d" } },
    { id: "j_black", c: "jk", n: "بدلة سوداء فخمة", p: 180000, v: { t: "suit", a: "#17171c", b: "#0b0b0f" } },
    { id: "j_grey", c: "jk", n: "بدلة رصاصي", p: 150000, v: { t: "suit", a: "#5d6472", b: "#454b57" } },
    { id: "j_brown", c: "jk", n: "بليزر بني", p: 200000, v: { t: "suit", a: "#6b4428", b: "#52331d" } },
    { id: "j_wine", c: "jk", n: "بليزر خمري", p: 260000, v: { t: "suit", a: "#6e1f33", b: "#531524" } },
    { id: "j_white", c: "jk", n: "بدلة بيضاء", p: 450000, v: { t: "suit", a: "#eceae4", b: "#d3d0c7" } },
    { id: "j_gold", c: "jk", n: "سترة ذهبية للأبطال", p: 900000, v: { t: "suit", a: "#d6a531", b: "#b2861f" } },
    { id: "j_leather", c: "jk", n: "جاكيت جلد", p: 320000, v: { t: "leather", a: "#1d1a19", b: "#0e0c0c" } },
    { id: "j_hoodie", c: "jk", n: "هودي رمادي", p: 120000, v: { t: "hoodie", a: "#7a808c", b: "#5e636e" } },
    { id: "j_hoodie2", c: "jk", n: "هودي أسود", p: 140000, v: { t: "hoodie", a: "#25262b", b: "#17181c" } },
    { id: "j_track", c: "jk", n: "تراكسوت رياضي", p: 160000, v: { t: "track", a: "#1d4fd6", b: "#163ea8" } },
    { id: "j_track2", c: "jk", n: "تراكسوت أحمر", p: 160000, v: { t: "track", a: "#c62a36", b: "#9c1f29" } },
    { id: "j_sweat", c: "jk", n: "بلوز صوف", p: 100000, v: { t: "sweater", a: "#2f6b4f", b: "#24543d" } },
    { id: "j_lab", c: "jk", n: "صدرية المختبر", p: 220000, v: { t: "lab", a: "#f4f6f8", b: "#d9dee3" } },
    { id: "j_dish", c: "jk", n: "دشداشة بيضاء", p: 280000, v: { t: "dish", a: "#f1efe9", b: "#d8d4ca" } },
    { id: "j_dish2", c: "jk", n: "دشداشة رصاصية", p: 280000, v: { t: "dish", a: "#9aa0a8", b: "#7f858d" } },
    /* قمصان وربطات */
    { id: "t_gold", c: "tie", n: "ربطة ذهبية", p: 0, v: { t: "tie", a: "#f2c14e", s: "#ffffff" } },
    { id: "t_red", c: "tie", n: "ربطة حمراء", p: 30000, v: { t: "tie", a: "#c3273b", s: "#ffffff" } },
    { id: "t_blue", c: "tie", n: "ربطة زرقاء", p: 30000, v: { t: "tie", a: "#2f6fe0", s: "#ffffff" } },
    { id: "t_stripe", c: "tie", n: "ربطة مخططة", p: 45000, v: { t: "tie", a: "#1f2a5a", st: "#f2c14e", s: "#ffffff" } },
    { id: "t_bow", c: "tie", n: "بابيون أسود", p: 60000, v: { t: "bow", a: "#111", s: "#ffffff" } },
    { id: "t_bowr", c: "tie", n: "بابيون أحمر", p: 60000, v: { t: "bow", a: "#b3172b", s: "#ffffff" } },
    { id: "t_blue_sh", c: "tie", n: "قميص سمائي بلا ربطة", p: 40000, v: { t: "none", s: "#bcd7f5" } },
    { id: "t_pink_sh", c: "tie", n: "قميص وردي وربطة كحلي", p: 55000, v: { t: "tie", a: "#1c2550", s: "#f5c9d3" } },
    { id: "t_black_sh", c: "tie", n: "قميص أسود وربطة ذهبية", p: 90000, v: { t: "tie", a: "#e2b13c", s: "#1b1b1f" } },
    /* بناطيل */
    { id: "p_navy", c: "pt", n: "بنطلون كحلي", p: 0, v: { a: "#18203f" } },
    { id: "p_black", c: "pt", n: "بنطلون أسود", p: 50000, v: { a: "#121216" } },
    { id: "p_grey", c: "pt", n: "بنطلون رصاصي", p: 50000, v: { a: "#5a606c" } },
    { id: "p_khaki", c: "pt", n: "بنطلون بيج", p: 70000, v: { a: "#b99d72" } },
    { id: "p_jeans", c: "pt", n: "جينز أزرق", p: 90000, v: { a: "#3c5f95", j: 1 } },
    { id: "p_jeansb", c: "pt", n: "جينز أسود", p: 90000, v: { a: "#2b2e36", j: 1 } },
    { id: "p_white", c: "pt", n: "بنطلون أبيض", p: 120000, v: { a: "#e8e6df" } },
    { id: "p_track", c: "pt", n: "بنطلون رياضي", p: 80000, v: { a: "#1a1c24", sp: "#ffffff" } },
    /* أحذية */
    { id: "s_black", c: "sh", n: "حذاء رسمي أسود", p: 0, v: { a: "#0d0d10", t: "f" } },
    { id: "s_brown", c: "sh", n: "حذاء جلد بني", p: 60000, v: { a: "#5a341b", t: "f" } },
    { id: "s_white", c: "sh", n: "سنيكرز أبيض", p: 90000, v: { a: "#f4f4f4", sole: "#d9d9d9", t: "s" } },
    { id: "s_red", c: "sh", n: "سنيكرز أحمر", p: 110000, v: { a: "#d62d3a", sole: "#ffffff", t: "s" } },
    { id: "s_gold", c: "sh", n: "حذاء ذهبي", p: 400000, v: { a: "#d6a531", t: "f" } },
    /* نظارات */
    { id: "g_none", c: "gl", n: "بدون نظارات", p: 0, v: { t: "none" } },
    { id: "g_round", c: "gl", n: "نظارة دائرية", p: 35000, v: { t: "round", a: "#1a1a1a" } },
    { id: "g_square", c: "gl", n: "نظارة مربعة سوداء", p: 45000, v: { t: "square", a: "#121212" } },
    { id: "g_gold", c: "gl", n: "نظارة ذهبية", p: 120000, v: { t: "round", a: "#d6a531", thin: 1 } },
    { id: "g_sun", c: "gl", n: "نظارة شمسية", p: 90000, v: { t: "sun", a: "#111" } },
    { id: "g_avi", c: "gl", n: "نظارة طيار", p: 150000, v: { t: "avi", a: "#c9a24a" } },
    { id: "g_red", c: "gl", n: "نظارة حمراء عصرية", p: 70000, v: { t: "square", a: "#c62a36" } },
    /* شفقات وأغطية رأس */
    { id: "h_none", c: "hat", n: "بدون", p: 0, v: { t: "none" } },
    { id: "h_cap", c: "hat", n: "شفقة سوداء", p: 50000, v: { t: "cap", a: "#18181d", b: "#0c0c10" } },
    { id: "h_capr", c: "hat", n: "شفقة حمراء", p: 50000, v: { t: "cap", a: "#c62a36", b: "#931c26" } },
    { id: "h_capb", c: "hat", n: "شفقة زرقاء بصمة", p: 70000, v: { t: "cap", a: "#2849c9", b: "#1d36a0", logo: 1 } },
    { id: "h_beanie", c: "hat", n: "طاقية صوف", p: 60000, v: { t: "beanie", a: "#d0752c", b: "#b0601f" } },
    { id: "h_fedora", c: "hat", n: "برنيطة كلاسيك", p: 180000, v: { t: "fedora", a: "#2a2a30", b: "#7a5230" } },
    { id: "h_grad", c: "hat", n: "قبعة التخرج", p: 250000, v: { t: "grad", a: "#14141a", b: "#f2c14e" } },
    { id: "h_shmagh", c: "hat", n: "يشماغ وعگال", p: 300000, v: { t: "shmagh", a: "#ffffff", b: "#c3273b" } },
    { id: "h_crown", c: "hat", n: "تاج بطل المليون", p: 2000000, v: { t: "crown", a: "#f2c14e", b: "#c3273b" } },
    /* إكسسوارات */
    { id: "a_none", c: "acc", n: "بدون", p: 0, v: { t: "none" } },
    { id: "a_watch", c: "acc", n: "ساعة ذهبية", p: 150000, v: { t: "watch", a: "#e2b13c" } },
    { id: "a_pen", c: "acc", n: "قلم بالجيب", p: 25000, v: { t: "pen", a: "#2f6fe0" } },
    { id: "a_rose", c: "acc", n: "وردة بالجيب", p: 40000, v: { t: "rose", a: "#d62d3a" } },
    { id: "a_book", c: "acc", n: "كتاب الأحياء", p: 60000, v: { t: "book", a: "#2f8f5b" } },
    { id: "a_mic", c: "acc", n: "مايك المقدّم", p: 200000, v: { t: "mic", a: "#222" } },
    { id: "a_trophy", c: "acc", n: "كأس البطولة", p: 600000, v: { t: "trophy", a: "#f2c14e" } }
  ];
  var CATS = [["jk", "السترات"], ["tie", "القميص والربطة"], ["pt", "البناطيل"], ["sh", "الأحذية"], ["gl", "النظارات"], ["hat", "الشفقات"], ["acc", "إكسسوارات"]];
  var DEF = { jk: "j_suit", tie: "t_gold", pt: "p_navy", sh: "s_black", gl: "g_none", hat: "h_none", acc: "a_none" };
  var BY = {}; ITEMS.forEach(function(x){ BY[x.id] = x; });
  function V(o, c){ var it = BY[o && o[c]] || BY[DEF[c]]; return it.v; }

  /* ---------- الرسم ---------- */
  function svg(o, opt){
    opt = opt || {}; o = o || DEF;
    var jk = V(o, "jk"), tie = V(o, "tie"), pt = V(o, "pt"), sh = V(o, "sh"), gl = V(o, "gl"), hat = V(o, "hat"), acc = V(o, "acc");
    var long = jk.t === "dish", h = [];
    h.push('<svg class="btSvg ' + (opt.cls || "") + '" viewBox="0 0 200 440" xmlns="http://www.w3.org/2000/svg" aria-label="أستاذ بصمة">');
    h.push('<defs><pattern id="btChk" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="' + (hat.a || "#fff") + '"/><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="' + (hat.b || "#c3273b") + '" opacity=".85"/></pattern>'
      + '<linearGradient id="btShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>');
    h.push('<ellipse cx="100" cy="428" rx="64" ry="9" fill="#000" opacity=".28"/>');
    // البنطلون
    if (!long) {
      h.push('<path d="M55 262h45l-2 150H68z" fill="' + pt.a + '"/><path d="M100 262h45l-13 150h-30z" fill="' + pt.a + '"/>');
      h.push('<path d="M55 262h90l-1 14H56z" fill="#000" opacity=".25"/><rect x="94" y="262" width="12" height="14" rx="2" fill="#c9a24a" opacity=".9"/>');
      if (pt.j) h.push('<path d="M78 290v118M122 290v118" stroke="#fff" stroke-opacity=".18" stroke-width="1.4" stroke-dasharray="3 3"/>');
      if (pt.sp) h.push('<path d="M58 272l11 138M142 272l-11 138" stroke="' + pt.sp + '" stroke-width="4"/>');
      h.push('<path d="M55 262h90l-13 150H68z" fill="url(#btShade)"/>');
    }
    // الحذاء
    if (sh.t === "s") h.push('<path d="M60 408q20-10 42 0v12H58z" fill="' + sh.a + '"/><path d="M98 408q22-10 44 0l2 12H98z" fill="' + sh.a + '"/><rect x="56" y="417" width="48" height="6" rx="3" fill="' + sh.sole + '"/><rect x="96" y="417" width="50" height="6" rx="3" fill="' + sh.sole + '"/><path d="M68 412l14-3M108 412l14-3" stroke="#000" stroke-opacity=".25" stroke-width="1.5"/>');
    else h.push('<path d="M58 410q22-9 44 0l1 12H56q-3-8 2-12z" fill="' + sh.a + '"/><path d="M98 410q23-9 46 0q5 4 2 12H97z" fill="' + sh.a + '"/><path d="M64 412q10-3 20 0M106 412q10-3 20 0" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>');
    // الرقبة
    h.push('<rect x="88" y="128" width="24" height="28" rx="8" fill="' + SKD + '"/>');
    // القميص
    h.push('<path d="M52 172q8-20 36-22h24q28 2 36 22l2 98H50z" fill="' + tie.s + '"/>');
    // الجسم حسب نوع السترة
    var A = jk.a, B = jk.b;
    if (jk.t === "suit" || jk.t === "lab") {
      var bot = jk.t === "lab" ? 340 : 274;
      h.push('<path d="M50 174q8-22 38-24l12 52v' + (bot - 202) + 'H50z" fill="' + A + '"/><path d="M150 174q-8-22-38-24l-12 52v' + (bot - 202) + 'h50z" fill="' + A + '"/>');
      h.push('<path d="M88 150l12 52-16-12 6-12-14-6zM112 150l-12 52 16-12-6-12 14-6z" fill="' + B + '"/>');
      h.push('<circle cx="100" cy="224" r="3" fill="' + B + '"/><circle cx="100" cy="246" r="3" fill="' + B + '"/><path d="M118 214h18" stroke="' + B + '" stroke-width="3"/>');
      if (jk.t === "lab") h.push('<path d="M60 250h22v24H60zM118 250h22v24h-22z" fill="none" stroke="' + B + '" stroke-width="2"/>');
    } else if (jk.t === "leather") {
      h.push('<path d="M50 174q8-22 38-24h24q30 2 38 24v100H50z" fill="' + A + '"/><path d="M100 160v114" stroke="#9a9a9a" stroke-width="2"/><path d="M88 150l-6 22 18-10 18 10-6-22" fill="' + B + '"/>');
      h.push('<path d="M60 230h28M112 230h28" stroke="#888" stroke-width="2"/><path d="M50 262h100v12H50z" fill="' + B + '"/>');
    } else if (jk.t === "hoodie") {
      h.push('<path d="M50 174q8-22 38-24h24q30 2 38 24v100H50z" fill="' + A + '"/><path d="M76 154q24 22 48 0q-4 18-24 22q-20-4-24-22z" fill="' + B + '"/><path d="M93 172v26M107 172v26" stroke="#eee" stroke-width="2" stroke-linecap="round"/><path d="M70 236h60l-6 28H76z" fill="' + B + '"/>');
    } else if (jk.t === "track") {
      h.push('<path d="M50 174q8-22 38-24h24q30 2 38 24v100H50z" fill="' + A + '"/><path d="M100 152v122" stroke="#e8e8e8" stroke-width="3"/><path d="M86 150l14 10 14-10" fill="none" stroke="' + B + '" stroke-width="6"/><path d="M50 266h100v8H50z" fill="' + B + '"/>');
    } else if (jk.t === "sweater") {
      h.push('<path d="M50 174q8-22 38-24h24q30 2 38 24v100H50z" fill="' + A + '"/><path d="M84 152q16 14 32 0" fill="none" stroke="' + B + '" stroke-width="7"/><path d="M52 264h96v10H52z" fill="' + B + '"/><path d="M60 200h80M60 214h80" stroke="' + B + '" stroke-opacity=".5" stroke-width="2"/>');
    } else if (jk.t === "dish") {
      h.push('<path d="M50 174q8-22 38-24h24q30 2 38 24l6 238H44z" fill="' + A + '"/><path d="M100 152v70" stroke="' + B + '" stroke-width="2"/><circle cx="100" cy="176" r="2" fill="' + B + '"/><circle cx="100" cy="192" r="2" fill="' + B + '"/><path d="M118 214h16" stroke="' + B + '" stroke-width="2"/>');
      h.push('<path d="M44 412l6-238q8-22 38-24h24q30 2 38 24l6 238z" fill="url(#btShade)"/>');
    }
    // الربطة
    if (jk.t === "suit" || jk.t === "lab") {
      if (tie.t === "tie") { h.push('<path d="M96 152h8l3 8-3 6 5 50-9 12-9-12 5-50-3-6z" fill="' + tie.a + '"/>'); if (tie.st) h.push('<path d="M95 176l10-6M94 192l12-7M93 208l13-8" stroke="' + tie.st + '" stroke-width="2.5"/>'); }
      else if (tie.t === "bow") h.push('<path d="M100 158l-14-8v16zM100 158l14-8v16z" fill="' + tie.a + '"/><circle cx="100" cy="158" r="4" fill="' + tie.a + '"/>');
      h.push('<path d="M88 150l12 14 12-14" fill="none" stroke="' + tie.s + '" stroke-width="4"/>');
    }
    // الأذرع
    var armC = A, cuff = jk.t === "dish" ? B : (jk.t === "suit" || jk.t === "lab") ? tie.s : B;
    h.push('<path d="M50 176q-14 30-12 92h16q0-50 10-76z" fill="' + armC + '"/><path d="M150 176q14 30 12 92h-16q0-50-10-76z" fill="' + armC + '"/>');
    if (jk.t === "track") h.push('<path d="M45 190l-3 76M155 190l3 76" stroke="#fff" stroke-width="3"/>');
    h.push('<rect x="38" y="262" width="16" height="7" rx="2" fill="' + cuff + '"/><rect x="146" y="262" width="16" height="7" rx="2" fill="' + cuff + '"/>');
    h.push('<circle cx="46" cy="276" r="9" fill="' + SK + '"/><circle cx="154" cy="276" r="9" fill="' + SK + '"/>');
    // إكسسوارات
    if (acc.t === "watch") h.push('<rect x="38" y="256" width="16" height="8" rx="2" fill="' + acc.a + '"/><circle cx="46" cy="260" r="3.2" fill="#fff8e0" stroke="#8a6a1a"/>');
    if (acc.t === "pen") h.push('<rect x="120" y="198" width="4" height="18" rx="2" fill="' + acc.a + '"/><rect x="119" y="196" width="6" height="4" rx="1" fill="#c9a24a"/>');
    if (acc.t === "rose") h.push('<circle cx="124" cy="206" r="6" fill="' + acc.a + '"/><path d="M124 210v10" stroke="#2f7a3c" stroke-width="2"/><circle cx="122" cy="204" r="2.5" fill="#ff8a93"/>');
    if (acc.t === "book") h.push('<g transform="rotate(-12 154 262)"><rect x="140" y="244" width="30" height="38" rx="3" fill="' + acc.a + '"/><rect x="143" y="247" width="24" height="32" fill="#fff" opacity=".18"/><path d="M147 258h16M147 264h12" stroke="#fff" stroke-width="2"/></g><circle cx="154" cy="276" r="9" fill="' + SK + '"/>');
    if (acc.t === "mic") h.push('<path d="M154 278l14-44" stroke="' + acc.a + '" stroke-width="8" stroke-linecap="round"/><circle cx="170" cy="226" r="12" fill="#55565c"/><path d="M161 222h18M160 228h20M162 234h16" stroke="#2a2b30" stroke-width="2"/><circle cx="154" cy="276" r="9" fill="' + SK + '"/>');
    if (acc.t === "trophy") h.push('<path d="M142 236h28v6q0 18-14 20q-14-2-14-20z" fill="' + acc.a + '"/><path d="M142 240q-8 0-8 8t10 8M170 240q8 0 8 8t-10 8" fill="none" stroke="' + acc.a + '" stroke-width="3"/><rect x="152" y="262" width="8" height="8" fill="' + acc.a + '"/><rect x="146" y="268" width="20" height="5" rx="2" fill="#8a6a1a"/><circle cx="154" cy="278" r="8" fill="' + SK + '"/>');
    // اليشماغ: الطرف النازل يكون ورا الراس
    if (hat.t === "shmagh") h.push('<path d="M54 96q-4-64 46-64t46 64l14 84q-30-8-36-40l-6-36H82l-6 36q-6 32-36 40z" fill="url(#btChk)"/>');
    // الرأس
    h.push('<ellipse cx="62" cy="96" rx="7" ry="11" fill="' + SKD + '"/><ellipse cx="138" cy="96" rx="7" ry="11" fill="' + SKD + '"/>');
    h.push('<ellipse cx="100" cy="92" rx="38" ry="46" fill="' + SK + '"/>');
    // الشعر (يختفي تحت بعض أغطية الرأس)
    if (["shmagh", "crown2"].indexOf(hat.t) < 0) h.push('<path d="M62 92q-4-48 38-52q42 4 38 52q-4-22-10-26q-14 8-30 6q-18-2-26-8q-8 8-10 28z" fill="' + HR + '"/>');
    // الحواجب والعيون
    h.push('<path d="M76 80q10-6 20-1M104 79q10-5 20 1" stroke="' + HR + '" stroke-width="4" fill="none" stroke-linecap="round"/>');
    h.push('<g class="btEye"><ellipse cx="87" cy="92" rx="4.6" ry="5.2" fill="#1b1410"/><ellipse cx="113" cy="92" rx="4.6" ry="5.2" fill="#1b1410"/><circle cx="88.6" cy="90.4" r="1.4" fill="#fff"/><circle cx="114.6" cy="90.4" r="1.4" fill="#fff"/></g>');
    h.push('<path d="M100 96q-5 12-2 15q4 2 7-1" fill="none" stroke="' + SKD + '" stroke-width="2.4" stroke-linecap="round"/>');
    // اللحية والشوارب والفم
    h.push('<path d="M63 96q2 46 37 52q35-6 37-52q-6 24-14 28q-10-8-23-8t-23 8q-8-4-14-28z" fill="' + HR + '"/>');
    h.push('<path d="M83 117q17-10 34 0q-17-3-34 0z" fill="' + HR + '" stroke="' + HR + '" stroke-width="3" stroke-linejoin="round"/>');
    h.push('<ellipse class="btMo" cx="100" cy="125" rx="8" ry="4.2" fill="#5a1d1d"/><path class="btSm" d="M92 124q8 5 16 0" stroke="#3a1212" stroke-width="2.2" fill="none" stroke-linecap="round"/>');
    // النظارات
    if (gl.t === "round") h.push('<g fill="' + (gl.thin ? "rgba(255,240,200,.08)" : "rgba(255,255,255,.08)") + '" stroke="' + gl.a + '" stroke-width="' + (gl.thin ? 2 : 3) + '"><circle cx="86" cy="92" r="10"/><circle cx="114" cy="92" r="10"/><path d="M96 92q4-3 8 0M76 90l-12-3M124 90l12-3" fill="none"/></g>');
    if (gl.t === "square") h.push('<g fill="rgba(255,255,255,.08)" stroke="' + gl.a + '" stroke-width="3.4"><rect x="74" y="84" width="22" height="16" rx="3"/><rect x="104" y="84" width="22" height="16" rx="3"/><path d="M96 91h8M74 89l-10-2M126 89l10-2" fill="none"/></g>');
    if (gl.t === "sun") h.push('<g stroke="' + gl.a + '" stroke-width="3"><path d="M73 86h25v6q0 10-12 10t-13-10zM102 86h25v6q0 10-13 10t-12-10z" fill="#0c0c10"/><path d="M98 89h4M73 88l-9-2M127 88l9-2" fill="none"/></g><path d="M78 90l6-2M107 90l6-2" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>');
    if (gl.t === "avi") h.push('<g stroke="' + gl.a + '" stroke-width="2.2"><path d="M74 86q12-4 24 0q0 16-12 16q-12 0-12-16zM102 86q12-4 24 0q0 16-12 16q-12 0-12-16z" fill="rgba(60,40,10,.55)"/><path d="M98 87h4M80 84q20-6 40 0M74 88l-10-2M126 88l10-2" fill="none"/></g>');
    // أغطية الرأس
    if (hat.t === "cap") { h.push('<path d="M61 76q2-40 39-40q37 0 39 40z" fill="' + hat.a + '"/><path d="M100 36v40" stroke="' + hat.b + '" stroke-width="2"/><ellipse cx="100" cy="78" rx="46" ry="8" fill="' + hat.b + '"/><circle cx="100" cy="37" r="3" fill="' + hat.b + '"/>'); if (hat.logo) h.push('<text x="100" y="66" text-anchor="middle" font-size="12" font-weight="900" fill="#f2c14e" font-family="sans-serif">بصمة</text>'); }
    if (hat.t === "beanie") h.push('<path d="M60 80q0-46 40-46t40 46z" fill="' + hat.a + '"/><rect x="58" y="68" width="84" height="16" rx="7" fill="' + hat.b + '"/><circle cx="100" cy="32" r="8" fill="' + hat.b + '"/><path d="M70 72v8M82 72v8M94 72v8M106 72v8M118 72v8M130 72v8" stroke="' + hat.a + '" stroke-width="2"/>');
    if (hat.t === "fedora") h.push('<ellipse cx="100" cy="72" rx="60" ry="10" fill="' + hat.a + '"/><path d="M68 70q0-38 32-40q32 2 32 40z" fill="' + hat.a + '"/><path d="M68 62q32 6 64 0v8q-32 6-64 0z" fill="' + hat.b + '"/><path d="M92 34q8 8 16 0" stroke="#000" stroke-opacity=".3" stroke-width="3" fill="none"/>');
    if (hat.t === "grad") h.push('<path d="M66 70q0-20 34-20t34 20v8q-34-10-68 0z" fill="' + hat.a + '"/><path d="M100 26l62 22-62 22-62-22z" fill="' + hat.a + '"/><path d="M100 48l48-1v32" stroke="' + hat.b + '" stroke-width="2.5" fill="none"/><path d="M144 78h8l-4 14z" fill="' + hat.b + '"/><circle cx="100" cy="48" r="3.5" fill="' + hat.b + '"/>');
    if (hat.t === "shmagh") h.push('<path d="M58 86q0-54 42-54t42 54q-4-6-8-8q-6-14-34-14t-34 14q-4 2-8 8z" fill="url(#btChk)"/><path d="M56 92q2-12 8-18M144 92q-2-12-8-18" stroke="url(#btChk)" stroke-width="8" fill="none"/><ellipse cx="100" cy="54" rx="40" ry="9" fill="none" stroke="#111" stroke-width="6"/><ellipse cx="100" cy="46" rx="36" ry="8" fill="none" stroke="#111" stroke-width="5"/>');
    if (hat.t === "crown") h.push('<path d="M64 70l6-36 16 20 14-28 14 28 16-20 6 36z" fill="' + hat.a + '" stroke="#a87a10" stroke-width="2"/><rect x="62" y="64" width="76" height="12" rx="3" fill="' + hat.a + '" stroke="#a87a10" stroke-width="2"/><circle cx="100" cy="70" r="4" fill="' + hat.b + '"/><circle cx="80" cy="70" r="3" fill="#2f6fe0"/><circle cx="120" cy="70" r="3" fill="#2fbf6b"/>');
    h.push('</svg>');
    return h.join("");
  }
  /* الحالة: الرصيد والملابس المشتراة واللبس الحالي (محفوظة بالجهاز) */
  function lg(k, d){ try { var v = localStorage.getItem("basma_bt_" + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }
  function ls(k, v){ try { localStorage.setItem("basma_bt_" + k, JSON.stringify(v)); } catch(e){} }
  var BT = {
    ITEMS: ITEMS, CATS: CATS, DEF: DEF, BY: BY, svg: svg,
    wallet: function(){ return lg("wallet", 0); },
    add: function(n){ var w = lg("wallet", 0) + Math.max(0, n | 0); ls("wallet", w); return w; },
    owned: function(){ var o = lg("own", []); Object.keys(DEF).forEach(function(c){ if (o.indexOf(DEF[c]) < 0) o.push(DEF[c]); }); return o; },
    outfit: function(){ var o = lg("fit", {}), r = {}; Object.keys(DEF).forEach(function(c){ r[c] = o[c] && BY[o[c]] ? o[c] : DEF[c]; }); return r; },
    wear: function(id){ var it = BY[id]; if (!it || BT.owned().indexOf(id) < 0) return false; var o = BT.outfit(); o[it.c] = id; ls("fit", o); return true; },
    buy: function(id){ var it = BY[id], w = lg("wallet", 0); if (!it) return "x"; if (BT.owned().indexOf(id) >= 0) return "own"; if (w < it.p) return "poor"; ls("wallet", w - it.p); var o = lg("own", []); o.push(id); ls("own", o); BT.wear(id); return "ok"; }
  };
  window.BT = BT;
})();
