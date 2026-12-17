/* تعريف المعالم العشرة للبناء ثلاثي الأبعاد: كل معلم = كتل بناء مرتبة من الأسفل للأعلى + مستويات للصعود + بيئة + عمال حقبته + تشطيبات */
import * as THREE from "./lib3d/three.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const qY = a => new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), a);
const qZ = a => new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------------- أدوات البناء ---------------- */
class Bld {
  constructor() { this.B = []; this.i = 0; }
  add(o) { o.m = o.m || 0; o.g = o.g || "box"; if (o.yb === undefined) o.yb = o.y - o.sy / 2; o.idx = this.i++; this.B.push(o); return o; }
  /* كتلة مستطيلة بطبقات (مصمتة أو جدار مجوّف)، مع ميلان للجدران */
  box({ x = 0, z = 0, w, d, y = 0, h, ch = 1, seg = 1.6, bat = 0, hollow = 0, m = 0, k = "wall", lv = 0, skip = null, pri = 0, wf = null, df = null }) {
    const n = Math.max(1, Math.round(h / ch)), CH = h / n;
    for (let c = 0; c < n; c++) {
      const yc = y + c * CH + CH / 2, W = wf ? wf(yc) : w - 2 * bat * c * CH, D = df ? df(yc) : d - 2 * bat * c * CH;
      const put = (px, pz, sx, sz) => { if (skip && skip(px, yc, pz, sx, sz)) return; this.add({ x: px, y: yc, z: pz, sx: sx * .985, sy: CH * .985, sz: sz * .985, k, lv, c, m, pri }); };
      if (hollow && W > hollow * 2.5 && D > hollow * 2.5) {
        const nx = Math.max(1, Math.round(W / seg)), sx = W / nx;
        for (let i = 0; i < nx; i++) { const px = x - W / 2 + (i + .5) * sx; put(px, z - D / 2 + hollow / 2, sx, hollow); put(px, z + D / 2 - hollow / 2, sx, hollow); }
        const Di = D - hollow * 2, nz = Math.max(1, Math.round(Di / seg)), sz = Di / nz;
        for (let j = 0; j < nz; j++) { const pz = z - Di / 2 + (j + .5) * sz; put(x - W / 2 + hollow / 2, pz, hollow, sz); put(x + W / 2 - hollow / 2, pz, hollow, sz); }
      } else {
        const nx = Math.max(1, Math.round(W / seg)), nz = Math.max(1, Math.round(D / seg)), sx = W / nx, sz = D / nz;
        for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const rz = c % 2 ? nz - 1 - j : j, cx = rz % 2 ? nx - 1 - i : i; put(x - W / 2 + (cx + .5) * sx, z - D / 2 + (rz + .5) * sz, sx, sz); }
      }
    }
  }
  /* حلقة (دائرة أو قطع ناقص) بطبقات — للأبراج والمآذن والتلال والتماثيل */
  ring({ x = 0, z = 0, rx, rz = null, y = 0, h, ch = 1, seg = 1.6, th = 1.2, m = 0, k = "wall", lv = 0, skip = null, core = false, coreM = null, pri = 0, cx = null, cz = null }) {
    const n = Math.max(1, Math.round(h / ch)), CH = h / n;
    for (let c = 0; c < n; c++) {
      const yc = y + c * CH + CH / 2, RX = typeof rx === "function" ? rx(yc) : rx, RZ = rz === null ? RX : (typeof rz === "function" ? rz(yc) : rz);
      if (RX <= .05) continue;
      const ox = cx ? cx(yc) : x, oz = cz ? cz(yc) : z, per = Math.PI * (3 * (RX + RZ) - Math.sqrt((3 * RX + RZ) * (RX + 3 * RZ))), N = Math.max(6, Math.round(per / seg));
      for (let i = 0; i < N; i++) {
        const a = (i + (c % 2) * .5) / N * Math.PI * 2, rX = Math.max(.1, RX - th / 2), rZ = Math.max(.1, RZ - th / 2), px = ox + Math.cos(a) * rX, pz = oz + Math.sin(a) * rZ;
        if (skip && skip(px, yc, pz, a)) continue;
        const tx = -Math.sin(a) * RX, tz = Math.cos(a) * RZ;
        this.add({ x: px, y: yc, z: pz, sx: per / N * 1.04, sy: CH * .985, sz: th, q: qY(Math.atan2(-tz, tx)), k, lv, c, m, pri });
      }
      if (core && RX - th > .3) this.add({ x: ox, y: yc, z: oz, sx: (RX - th + .05) * 2, sy: CH * .985, sz: (RZ - th + .05) * 2, g: "cyl", k, lv, c, m: coreM === null ? m : coreM, pri: pri + .5 });
    }
  }
  /* قوس (نصف دائري، مكافئ، أو مدبب) من حجارة متتالية، مع عمق */
  arch({ cx = 0, cy = 0, cz = 0, span, rise, depth = 1, th = 1, n = 16, axis = "z", shape = "semi", m = 0, k = "arch", lv = 0, pri = 0 }) {
    const P = []; for (let i = 0; i <= n; i++) { const t = i / n; let u, v;
      if (shape === "para") { u = -span / 2 + t * span; v = rise * (1 - Math.pow(2 * u / span, 2)); }
      else if (shape === "pointed") { const a = Math.PI * t, s = Math.sin(a); u = -Math.cos(a) * span / 2; v = rise * Math.pow(s, .8) * (1 + .18 * (1 - Math.abs(Math.cos(a)))) / 1.18; }
      else { const a = Math.PI * (1 - t); u = Math.cos(a) * span / 2; v = Math.sin(a) * rise; }
      P.push([u, v]); }
    for (let i = 0; i < n; i++) {
      const [u0, v0] = P[i], [u1, v1] = P[i + 1], du = u1 - u0, dv = v1 - v0, L = Math.hypot(du, dv), ang = Math.atan2(dv, du), nu = -dv / L, nv = du / L;
      const mu = (u0 + u1) / 2 - nu * th / 2, mv = (v0 + v1) / 2 + Math.abs(nv) * th / 2 * Math.sign(nv || 1);
      const q = axis === "z" ? qZ(ang) : qY(-Math.PI / 2).multiply(qZ(ang));
      const px = axis === "z" ? cx + mu : cx, pz = axis === "z" ? cz : cz + mu;
      this.add({ x: px, y: cy + mv, z: pz, sx: L * 1.03, sy: th, sz: depth, q, yb: cy + Math.min(v0, v1), k, lv, m, pri });
    }
  }
  /* عارضة حديد بين نقطتين */
  beam(p1, p2, s, o) { const d = p2.clone().sub(p1), L = d.length(); if (L < .05) return; const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
    this.add(Object.assign({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2, z: (p1.z + p2.z) / 2, sx: s, sy: L, sz: s, q, yb: Math.min(p1.y, p2.y) }, o)); }
  done() { this.B.forEach(b => b.o = Math.round(b.yb * 2) / 2 * 1000 + (b.pri || 0) * 100 + b.idx * 1e-4); this.B.sort((a, b) => a.o - b.o); return this.B; }
}
const inArch = (x, y, cx, spring, span, rise, shape) => { const u = (x - cx) / (span / 2); if (Math.abs(u) >= 1) return false; if (y < spring) return true; const v = (y - spring) / rise; return shape === "para" ? v < 1 - u * u : v < Math.sqrt(Math.max(0, 1 - u * u)); };

/* ======================= المعالم ======================= */
export const LMS = {};

/* ---------- زقورة أور ---------- */
LMS.ur = () => {
  const b = new Bld(), T = [{ w: 30, d: 20, h: 6, y: .5, z: 0, bat: .22, name: "المصطبة الأولى" }, { w: 19, d: 12.5, h: 4, y: 6.5, z: 2, bat: .2, name: "المصطبة الثانية" }, { w: 11, d: 7, h: 3, y: 10.5, z: 3, bat: .15, name: "المصطبة الثالثة" }];
  b.box({ x: 0, z: 0, w: 31, d: 21, y: 0, h: .5, ch: .5, seg: 1.9, k: "found", lv: 0, m: 1 });
  T.forEach((t, i) => b.box({ x: 0, z: t.z, w: t.w, d: t.d, y: t.y, h: t.h, seg: 1.6, bat: t.bat, k: "wall", lv: i }));
  const top1 = 6.5, fz = -10;
  for (let s = 0; s < 13; s++) { const hg = (s + 1) * top1 / 13; b.add({ x: 0, z: fz - 10.4 + s * .8 + .4, y: hg / 2, sx: 3.4, sy: hg, sz: .8, k: "stair", lv: 0, pri: .4, yb: hg - .5 }); }
  [-1, 1].forEach(sd => { for (let s = 0; s < 11; s++) { const hg = (s + 1) * top1 / 11; b.add({ x: sd * (14 - s * 1.15), z: fz - 1.2, y: hg / 2, sx: 1.15, sy: hg, sz: 2.2, k: "stair", lv: 0, pri: .4, yb: hg - .5 }); } });
  for (let s = 0; s < 8; s++) { const hg = (s + 1) * 4 / 8; b.add({ x: 0, z: 2 - 6.25 - 4 + s * .5 + .25, y: top1 + hg / 2, sx: 2.6, sy: hg, sz: .5, k: "stair", lv: 1, pri: .4, yb: top1 + hg - .5 }); }
  const sy0 = 13.5, SW = 6, SD = 4.2;
  b.box({ x: 0, z: 3, w: SW, d: SD, y: sy0, h: 3, hollow: .6, seg: 1, k: "shrine", lv: 2, skip: (x, y, z) => Math.abs(x) < .8 && z < 3 - 1.5 && y < sy0 + 2 });
  b.add({ x: 0, z: 3, y: sy0 + 3.15, sx: SW + .4, sy: .3, sz: SD + .4, k: "roof", lv: 2 });
  return {
    n: "زقورة أور", ms: 1.6, blocks: b.done(),
    mats: [{ kind: "brick", color: 0xffffff, fin: 0xf1d6b6 }, { kind: "brick", color: 0xcbb8a0 }],
    levels: T.map(t => ({ shape: "rect", x: 0, z: t.z, w: t.w, d: t.d, y: t.y, h: t.h, bat: t.bat, name: t.name })),
    lab: { found: "وضع الأساسات", wall: "رصف طبقات المصاطب", stair: "بناء الدرج العظيم", shrine: "بناء معبد الإله نانا بالقمة", roof: "تسقيف المعبد" },
    obst: { x0: -15.3, x1: 15.3, z0: -21, z1: 10.3 }, outline: [[-15.5, -10.5], [15.5, -10.5], [15.5, 10.5], [-15.5, 10.5]],
    yard: { piles: [[-20, -22], [17, -22], [-23, 6]], entry: [-30, -36], trough: [-14, -24], kiln: [-26, -16] },
    cam: { p: [-40, 26, -50], t: [0, 5, 0], max: 110 }, cine: { r: 60, h: 14, look: 8 }, sh: 42, scaf: "rect", front: [0, -24],
    env: { ground: "sand", water: { type: "river", x: 78, w: 36 }, veg: "palm", town: "mud", sky: "clear" },
    wk: { top: "bare", skirt: "kaunakes", head: "band", legs: "bare", beard: 1, cloth: "#d9ccb0", band: "#9c3b28" },
    finLab: "اللمسات الأخيرة: التلبيس والزخرفة",
    finish: F => { const top3 = 13.5, z3 = 3; return [
      { at: .45, o: F.box(6.5, .35, 4.7, 0, top3 + 2.75, z3, F.glaze) }, { at: .55, o: F.box(1.4, 2, .12, 0, top3 + 1, z3 - 2.15, F.woodDark) },
      ...[[-2.2, 6.5, -9.4], [2.2, 6.5, -9.4], [-1.6, top3, z3 - 2.6], [1.6, top3, z3 - 2.6]].map((p, i) => ({ at: .7 + i * .05, o: F.torch(...p) }))]; }
  };
};

/* ---------- ملوية سامراء ---------- */
LMS.samarra = () => {
  const b = new Bld(), P = 9, y0 = 3, R0 = 13, step = 2.2, turns = 5, H = y0 + turns * P;
  const outer = (y, a) => { const s = (y - y0) / P - ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2); return R0 - Math.max(0, Math.floor(s + 1)) * step + step; };
  b.box({ x: 0, z: 0, w: 32, d: 32, y: 0, h: y0, ch: 1, seg: 1.9, k: "found", lv: 0, m: 1 });
  /* جسم الملوية: حلقتين خارجيتين لكل طبقة، والداخل كتلة أسطوانية، والحافة تنزل بشكل حلزوني = المنحدر */
  const ch = 1.5, nC = Math.round((H - y0) / ch);
  for (let c = 0; c < nC; c++) {
    const yc = y0 + c * ch + ch / 2;
    let minR = 99; for (let i = 0; i < 36; i++) minR = Math.min(minR, outer(yc - ch / 2 + .01, i / 36 * Math.PI * 2));
    const N = Math.round(2 * Math.PI * R0 / 1.8);
    for (let i = 0; i < N; i++) { const a = (i + (c % 2) * .5) / N * Math.PI * 2, lim = outer(yc - ch / 2 + .01, a);
      for (let r = 0; ; r++) { const rr = lim - .55 - r * 1.1; if (rr < 1 || rr < minR - 2.3) break;
        b.add({ x: Math.cos(a) * rr, y: yc, z: Math.sin(a) * rr, sx: 2 * Math.PI * rr / N * 1.06, sy: ch * .985, sz: 1.1, q: qY(Math.atan2(-Math.cos(a), -Math.sin(a))), k: "wall", lv: 1, c }); } }
    if (minR - 2.2 > .5) b.add({ x: 0, y: yc, z: 0, sx: (minR - 2.1) * 2, sy: ch * .985, sz: (minR - 2.1) * 2, g: "cyl", k: "wall", lv: 1, c, pri: .5 });
  }
  /* الجوسق بالقمة */
  b.ring({ x: 0, z: 0, rx: 3, y: H, h: 3.2, ch: 1.06, seg: 1.3, th: .8, k: "top", lv: 1, skip: (x, y, z, a) => y < H + 2.2 && (Math.abs(Math.sin(a * 4)) < .35) });
  b.add({ x: 0, y: H + 3.4, z: 0, sx: 6.6, sy: .35, sz: 6.6, g: "cyl", k: "top", lv: 1 });
  /* مسار الصعود على المنحدر الحلزوني */
  const path = (fy) => { const pts = []; const sMax = clamp((fy - y0) / P, 0, turns); for (let s = .02; s <= sMax + .001; s += 1 / 18) { const n = Math.floor(s), a = (s - n) * Math.PI * 2, rr = R0 - n * step - 1.1; pts.push(V(Math.cos(a) * rr, y0 + s * P - .05 + (n ? 0 : 0), Math.sin(a) * rr)); } return pts; };
  return {
    n: "ملوية سامراء", ms: 1.15, blocks: b.done(),
    mats: [{ kind: "brick", color: 0xf3dcc0, fin: 0xf6e2c6 }, { kind: "brick", color: 0xd6c2a4 }],
    levels: [{ shape: "rect", x: 0, z: 0, w: 32, d: 32, y: 0, h: y0, name: "القاعدة المربعة" }, { shape: "ell", x: 0, z: 0, rx: y => R0 - (y - y0) / (H - y0) * (R0 - 3), y: y0, h: H - y0 + 3, name: "جسم الملوية", path }],
    lab: { found: "بناء القاعدة المربعة", wall: "رفع الملوية والمنحدر الحلزوني", top: "بناء الجوسق بالقمة" },
    obst: { x0: -16.3, x1: 16.3, z0: -16.3, z1: 16.3 }, outline: [[-16.5, -16.5], [16.5, -16.5], [16.5, 16.5], [-16.5, 16.5]],
    yard: { piles: [[-21, -22], [19, -22], [-24, 8]], entry: [-34, -40], trough: [-12, -25], kiln: [-28, -14] },
    cam: { p: [-48, 30, -58], t: [0, 14, 0], max: 140 }, cine: { r: 72, h: 18, look: 22 }, sh: 46, scaf: "ring", front: [0, -24],
    env: { ground: "sand", water: { type: "river", x: -95, w: 40 }, veg: "palm", town: "mud", sky: "clear", extra: "mosque" },
    wk: { top: "robe", skirt: "robe", head: "turban", legs: "bare", beard: 1, cloth: "#e8e0cf", band: "#f1ece0" },
    finLab: "اللمسات الأخيرة: الزخارف والمحاريب",
    finish: F => [{ at: .3, o: F.niches(16.05, 1.5, 16) }, { at: .8, o: F.torch(-2, 3, -16.6) }, { at: .85, o: F.torch(2, 3, -16.6) }]
  };
};

/* ---------- بوابة عشتار ---------- */
LMS.babylon = () => {
  const b = new Bld(), G = 1;
  b.box({ x: 0, z: 2, w: 14, d: 70, y: 0, h: .3, ch: .3, seg: 2, k: "road", lv: 0, m: 2 });
  const parts = [
    { x: -7.6, z: 0, w: 5, d: 6, h: 16 }, { x: 7.6, z: 0, w: 5, d: 6, h: 16 },
    { x: 0, z: 0, w: 10.2, d: 5, h: 13, arch: { span: 4.4, spring: 6, rise: 2.2 } },
    { x: -9.2, z: 10, w: 7, d: 7, h: 20 }, { x: 9.2, z: 10, w: 7, d: 7, h: 20 },
    { x: 0, z: 10, w: 11.4, d: 7, h: 16, arch: { span: 5, spring: 7, rise: 2.5 } },
    { x: -6.6, z: 5, w: 1.8, d: 4, h: 13 }, { x: 6.6, z: 5, w: 1.8, d: 4, h: 13 },
    { x: -23, z: 1, w: 20, d: 4, h: 11, wall: 1 }, { x: 23, z: 1, w: 20, d: 4, h: 11, wall: 1 }
  ];
  parts.forEach((p, i) => { b.box({ x: p.x, z: p.z, w: p.w, d: p.d, y: .3, h: p.h, ch: 1, seg: 1.5, k: p.wall ? "cwall" : "tower", lv: i, m: 0, skip: p.arch ? (x, y) => inArch(x, y - .3, p.x, p.arch.spring, p.arch.span, p.arch.rise) : null });
    if (p.arch) b.arch({ cx: p.x, cy: .3 + p.arch.spring, cz: p.z, span: p.arch.span, rise: p.arch.rise, depth: p.d, th: .7, n: 12, k: "arch", lv: i, m: 0 });
    /* شرفات مدرجة بالقمة */
    const yt = .3 + p.h, n = Math.max(2, Math.round(p.w / 1.6));
    for (let j = 0; j < n; j++) { const x = p.x - p.w / 2 + (j + .5) * p.w / n; [p.z - p.d / 2 + .3, p.z + p.d / 2 - .3].forEach(z => { b.add({ x, y: yt + .45, z, sx: p.w / n * .62, sy: .9, sz: .6, k: "merlon", lv: i, pri: 2 }); b.add({ x, y: yt + 1.1, z, sx: p.w / n * .32, sy: .4, sz: .6, k: "merlon", lv: i, pri: 2 }); }); }
  });
  return {
    n: "بوابة عشتار", ms: 1.2, blocks: b.done(),
    mats: [{ kind: "glaze", color: 0x4a8be0, fin: 0x3f86e6 }, { kind: "brick", color: 0xd9c2a0 }, { kind: "brick", color: 0xbfb29c }],
    levels: parts.map(p => ({ shape: "rect", x: p.x, z: p.z, w: p.w, d: p.d, y: .3, h: p.h + 1.3 })),
    lab: { road: "رصف شارع الموكب", tower: "رفع الأبراج بالطابوق المزجج الأزرق", cwall: "بناء سور المدينة", arch: "عقد قوس البوابة", merlon: "بناء الشرفات المدرجة" },
    obst: { x0: -33.2, x1: 33.2, z0: -3.2, z1: 13.7 }, outline: [[-13, -3.5], [13, -3.5], [13, 14], [-13, 14]],
    yard: { piles: [[-16, -14], [16, -14], [-30, -8]], entry: [-34, -40], trough: [-9, -16], kiln: [-26, -18] },
    cam: { p: [-30, 18, -42], t: [0, 9, 4], max: 110 }, cine: { r: 50, h: 12, look: 10 }, sh: 40, scaf: "rect", front: [0, -12],
    env: { ground: "sand", water: { type: "river", x: 70, w: 34 }, veg: "palm", town: "mud", sky: "clear" },
    wk: { top: "shirt", skirt: "tunic", head: "band", legs: "bare", beard: 1, cloth: "#c9b48c", band: "#7b2d1e", shirt: "#d8c9a6" },
    finLab: "اللمسات الأخيرة: نقوش الثيران والتنانين الذهبية",
    finish: F => { const L = []; [[-7.6, -3.02, 5], [7.6, -3.02, 5], [-9.2, 6.48, 7], [9.2, 6.48, 7], [0, -2.52, 10]].forEach((p, i) => { for (let r = 0; r < 4; r++) L.push({ at: .15 + (i * 4 + r) * .035, o: F.relief(p[0], 2.4 + r * 3.2, p[1], Math.min(4.2, p[2] - .6), (r + i) % 2) }); }); L.push({ at: .92, o: F.torch(-3.2, .3, -3.6) }, { at: .95, o: F.torch(3.2, .3, -3.6) }); return L; }
  };
};

/* ---------- طاق كسرى ---------- */
LMS.ctesiphon = () => {
  const b = new Bld(), span = 20, rise = 29, depth = 34, fw = 70, fh = 27;
  b.box({ x: 0, z: 14, w: 74, d: 44, y: 0, h: .6, ch: .6, seg: 2.2, k: "found", lv: 0, m: 1 });
  /* الواجهة مع فتحة القوس المكافئ */
  b.box({ x: 0, z: -1.5, w: fw, d: 3, y: .6, h: fh, ch: 1.2, seg: 1.9, k: "facade", lv: 0, skip: (x, y) => inArch(x, y - .6, 0, 0, span + 2, rise + 1, "para") });
  /* القبو: حلقات قوس مكافئ من الطابوق، تنبني من الجهتين لحد التاج (بدون قالب خشبي، مثل الساسانيين) */
  for (let z = 1; z <= depth; z += 1.7) b.arch({ cx: 0, cy: .6, cz: z, span: span + 2, rise: rise + 1, depth: 1.66, th: 1.6, n: 34, shape: "para", k: "vault", lv: 1 });
  [-1, 1].forEach(s => b.box({ x: s * 13.2, z: 1 + depth / 2, w: 2.4, d: depth, y: .6, h: 7, ch: 1.4, seg: 2, k: "pier", lv: 1 }));
  return {
    n: "طاق كسرى", ms: 1.25, blocks: b.done(),
    mats: [{ kind: "brick", color: 0xf0d9b8, fin: 0xf5e0c2 }, { kind: "brick", color: 0xd0bc9c }],
    levels: [{ shape: "rect", x: 0, z: -1.5, w: fw, d: 3, y: .6, h: fh }, { shape: "rect", x: 0, z: 1 + depth / 2, w: span + 6, d: depth + 1, y: .6, h: rise + 2 }],
    lab: { found: "تسوية الأرض والأساس", facade: "رفع الواجهة العظيمة", vault: "عقد الإيوان بدون قالب خشبي", pier: "بناء الجدران الحاملة" },
    obst: { x0: -36, x1: 36, z0: -3.4, z1: 36 }, outline: [[-36, -3.5], [36, -3.5], [36, 36], [-36, 36]],
    yard: { piles: [[-22, -14], [22, -14], [-40, -6]], entry: [-44, -44], trough: [-12, -16], kiln: [-34, -20] },
    cam: { p: [-46, 22, -54], t: [0, 12, 8], max: 140 }, cine: { r: 70, h: 14, look: 14 }, sh: 50, scaf: "rect", front: [0, -12],
    env: { ground: "sand", water: { type: "river", x: 95, w: 44 }, veg: "palm", town: "mud", sky: "clear" },
    wk: { top: "shirt", skirt: "tunic", head: "phrygian", legs: "pants", beard: 1, cloth: "#a8794a", band: "#6b2f2a", shirt: "#cbb48f", pants: "#5e4a35" },
    finLab: "اللمسات الأخيرة: الأقواس العمياء وزخارف الواجهة",
    finish: F => { const L = []; for (let r = 0; r < 4; r++) [-1, 1].forEach((s, j) => L.push({ at: .1 + (r * 2 + j) * .1, o: F.arcade(s * 23.5, 3 + r * 6, -3.02, 23, 5.2) })); return L; }
  };
};

/* ---------- الحضر ---------- */
LMS.hatra = () => {
  const b = new Bld(), W = 56, H = 17, D = 3;
  b.box({ x: 0, z: 8, w: 62, d: 26, y: 0, h: 1, ch: .5, seg: 2.2, k: "found", lv: 0, m: 0 });
  const A = [{ x: 0, span: 10, spring: 8, rise: 5 }, { x: -13, span: 6, spring: 6, rise: 3 }, { x: 13, span: 6, spring: 6, rise: 3 }, { x: -23, span: 4.4, spring: 5, rise: 2.2 }, { x: 23, span: 4.4, spring: 5, rise: 2.2 }];
  b.box({ x: 0, z: -1.5, w: W, d: D, y: 1, h: H, ch: 1, seg: 1.7, k: "facade", lv: 0, skip: (x, y) => A.some(a => inArch(x, y - 1, a.x, a.spring, a.span, a.rise)) });
  A.forEach(a => { b.arch({ cx: a.x, cy: 1 + a.spring, cz: -1.5, span: a.span, rise: a.rise, depth: D, th: .8, n: 14, k: "arch", lv: 0 });
    for (let z = .6; z < 16; z += 1.6) b.arch({ cx: a.x, cy: 1 + a.spring, cz: z, span: a.span, rise: a.rise, depth: 1.56, th: .9, n: 12, k: "vault", lv: 1 }); });
  [-18, -8, 8, 18].forEach(x => b.box({ x, z: 8, w: 3.4, d: 16, y: 1, h: 11, ch: 1, seg: 1.8, k: "pier", lv: 1 }));
  [-27.5, -18, -8, 8, 18, 27.5].forEach(x => b.ring({ x, z: -3.4, rx: .7, y: 1, h: 14, ch: 1, seg: .9, th: .7, core: true, k: "column", lv: 0, pri: 1 }));
  return {
    n: "معبد الحضر الكبير", ms: 1.1, blocks: b.done(),
    mats: [{ kind: "stone", color: 0xead7b4, fin: 0xf0dfc0 }],
    levels: [{ shape: "rect", x: 0, z: -1.5, w: W, d: D + 1.6, y: 1, h: H }, { shape: "rect", x: 0, z: 8, w: W, d: 16, y: 1, h: 13 }],
    lab: { found: "رصف المصطبة الحجرية", facade: "رفع واجهة الإيوانات بالحجر", arch: "عقد أقواس الإيوانات", vault: "بناء القبوات", pier: "الجدران الفاصلة", column: "نحت ورفع الأعمدة" },
    obst: { x0: -29, x1: 29, z0: -4.6, z1: 21 }, outline: [[-29, -4.5], [29, -4.5], [29, 21], [-29, 21]],
    yard: { piles: [[-20, -14], [20, -14], [-36, -6]], entry: [-40, -44], trough: [-10, -16], kiln: null },
    cam: { p: [-40, 20, -50], t: [0, 8, 6], max: 120 }, cine: { r: 62, h: 12, look: 9 }, sh: 46, scaf: "rect", front: [0, -12],
    env: { ground: "sand", water: null, veg: "palm", vegN: .35, town: "ruins", sky: "clear" },
    wk: { top: "shirt", skirt: "tunic", head: "band", legs: "pants", beard: 1, cloth: "#b99a6a", band: "#3d5a7a", shirt: "#d6c4a0", pants: "#6e5a40" },
    finLab: "اللمسات الأخيرة: نحت الوجوه والأفاريز",
    finish: F => { const L = []; A.forEach((a, i) => L.push({ at: .2 + i * .12, o: F.frieze(a.x, 1 + a.spring + a.rise + .9, -3.02, a.span + 2) })); L.push({ at: .9, o: F.torch(-5.6, 1, -3.6) }, { at: .93, o: F.torch(5.6, 1, -3.6) }); return L; }
  };
};

/* ---------- قلعة أربيل ---------- */
LMS.erbil = () => {
  const b = new Bld(), RX = 42, RZ = 32, TH = 11;
  /* التل: طبقات تراب متراكمة */
  b.ring({ x: 0, z: 0, rx: y => RX - y * .55, rz: y => RZ - y * .5, y: 0, h: TH, ch: 1.1, seg: 2.6, th: 2.4, core: true, k: "tell", lv: 0, m: 1 });
  /* سور البيوت الدائري */
  const ry = TH, rx2 = RX - TH * .55 - .5, rz2 = RZ - TH * .5 - .5;
  b.ring({ x: 0, z: 0, rx: rx2, rz: rz2, y: ry, h: 7, ch: 1, seg: 1.8, th: 2.6, k: "rwall", lv: 1, skip: (x, y, z, a) => Math.abs(a - Math.PI * 1.5) < .09 && y < ry + 5 });
  b.arch({ cx: 0, cy: ry + 3.6, cz: -rz2 + 1.3, span: 3.6, rise: 1.6, depth: 2.6, th: .7, n: 10, k: "gate", lv: 1 });
  /* بيوت داخل القلعة */
  let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .78, x = Math.cos(a) * (rx2 - 6) * d, z = Math.sin(a) * (rz2 - 6) * d, w = 4 + rnd() * 3, dd = 4 + rnd() * 3, h = 3 + Math.floor(rnd() * 2) * 2.5;
    b.box({ x, z, w, d: dd, y: ry, h, ch: 1.25, seg: 2.2, hollow: .7, k: "house", lv: 1, pri: 1 }); b.add({ x, y: ry + h + .15, z, sx: w + .3, sy: .3, sz: dd + .3, k: "house", lv: 1, pri: 1.5 }); }
  /* طريق الصعود */
  for (let i = 0; i < 18; i++) { const t = i / 17, y = t * TH; b.add({ x: 0, y: y / 2, z: -RZ - 9 + t * (9 + TH * .5) , sx: 4, sy: Math.max(.3, y), sz: 1.2, k: "ramp", lv: 0, pri: .3, yb: y - .3 }); }
  return {
    n: "قلعة أربيل", ms: 2.6, blocks: b.done(),
    mats: [{ kind: "brick", color: 0xe2cfb0, fin: 0xe8d6b8 }, { kind: "earth", color: 0xb79a72 }],
    levels: [{ shape: "ell", x: 0, z: 0, rx: y => RX - y * .55, rz: y => RZ - y * .5, y: 0, h: TH }, { shape: "ell", x: 0, z: 0, rx: () => rx2, rz: () => rz2, y: ry, h: 8 }],
    lab: { tell: "تكديس طبقات التل", rwall: "بناء بيوت السور الدائري", gate: "عقد البوابة الكبيرة", house: "بناء بيوت القلعة", ramp: "تبليط طريق الصعود" },
    obst: { x0: -RX, x1: RX, z0: -RZ - 9, z1: RZ }, outline: Array.from({ length: 24 }, (_, i) => [Math.cos(i / 24 * 6.283) * (RX + .5), Math.sin(i / 24 * 6.283) * (RZ + .5)]),
    yard: { piles: [[-18, -42], [18, -42], [-48, -16]], entry: [-50, -60], trough: [-8, -45], kiln: [-40, -36] },
    cam: { p: [-62, 34, -78], t: [0, 8, 0], max: 170 }, cine: { r: 90, h: 20, look: 10 }, sh: 60, scaf: "ring", front: [0, -46],
    env: { ground: "grass", groundTint: 0xb6a77a, water: null, veg: "tree", vegN: .6, town: "erbil", sky: "clear" },
    wk: { top: "shirt", skirt: "none", head: "turban", legs: "pants", beard: 1, cloth: "#7b6a55", band: "#cfc2a5", shirt: "#e4dccb", pants: "#4e4538", sash: "#8a2f2a" },
    finLab: "اللمسات الأخيرة: الشبابيك والأبواب الخشبية",
    finish: F => { const L = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; if (Math.abs(a - Math.PI * 1.5) < .2) continue; L.push({ at: .1 + i * .035, o: F.window(Math.cos(a) * (rx2 + .03), ry + 4.5, Math.sin(a) * (rz2 + .03), a) }); } L.push({ at: .85, o: F.flag(0, ry + 7, -rz2 + 1) }); return L; }
  };
};

/* ---------- برج إيفل ---------- */
LMS.paris = () => {
  const b = new Bld(), Wf = y => 19.3 * Math.exp(-y / 30.5) + .6, P1 = 17.8, P2 = 35.7, TOP = 85, TIP = 100, iron = { m: 0 };
  const legW = y => clamp(5 - y * .07, 2.6, 5), legC = y => Wf(y) - legW(y) / 2;
  const dz = 2.2;
  /* الأرجل الأربعة (شبكة حديد) لحد الطابق الثاني */
  for (let y = 0; y < P2 - .01; y += dz) {
    const y2 = Math.min(P2, y + dz);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz], li) => {
      const c0 = legC(y), c1 = legC(y2), w0 = legW(y) / 2, w1 = legW(y2) / 2;
      const cr = (c, w, yy) => [V(sx * c - w, yy, sz * c - w), V(sx * c + w, yy, sz * c - w), V(sx * c + w, yy, sz * c + w), V(sx * c - w, yy, sz * c + w)];
      const A = cr(c0, w0, y), B = cr(c1, w1, y2);
      for (let i = 0; i < 4; i++) { b.beam(A[i], B[i], .42, { k: "leg", lv: li, m: 0 }); b.beam(A[i], B[(i + 1) % 4], .18, { k: "leg", lv: li, m: 0, pri: .2 }); b.beam(A[(i + 1) % 4], B[i], .18, { k: "leg", lv: li, m: 0, pri: .2 }); }
      for (let i = 0; i < 4; i++) b.beam(B[i], B[(i + 1) % 4], .2, { k: "leg", lv: li, m: 0, pri: .3 });
    });
  }
  /* الأقواس الزخرفية بين الأرجل */
  [0, 1, 2, 3].forEach(f => { const rot = f * Math.PI / 2, n = 18, span = 2 * (legC(10) - legW(10) / 2) + 1, P = [];
    for (let i = 0; i <= n; i++) { const t = Math.PI * i / n; P.push([Math.cos(t) * span / 2, 3 + Math.sin(t) * 9.5]); }
    for (let i = 0; i < n; i++) { const off = Wf(P[i][1]) - legW(P[i][1]); const p1 = V(P[i][0], P[i][1], -off), p2 = V(P[i + 1][0], P[i + 1][1], -off); p1.applyAxisAngle(V(0, 1, 0), rot); p2.applyAxisAngle(V(0, 1, 0), rot); b.beam(p1, p2, .3, { k: "arch", lv: 4, pri: .6 }); } });
  /* الطوابق */
  const deck = (y, hw, k) => { for (let i = -hw; i < hw - .1; i += 2.2) { b.add({ x: i + 1.1, y, z: -hw + .6, sx: 2.2, sy: .8, sz: 1.2, k, lv: 4, pri: 1 }); b.add({ x: i + 1.1, y, z: hw - .6, sx: 2.2, sy: .8, sz: 1.2, k, lv: 4, pri: 1 }); b.add({ x: -hw + .6, y, z: i + 1.1, sx: 1.2, sy: .8, sz: 2.2, k, lv: 4, pri: 1 }); b.add({ x: hw - .6, y, z: i + 1.1, sx: 1.2, sy: .8, sz: 2.2, k, lv: 4, pri: 1 }); } };
  deck(P1, Wf(P1) + .4, "deck1"); deck(P2, Wf(P2) + .3, "deck2");
  /* البرج العلوي */
  for (let y = P2; y < TOP - .01; y += dz) { const y2 = Math.min(TOP, y + dz), w0 = Wf(y), w1 = Wf(y2), A = [V(-w0, y, -w0), V(w0, y, -w0), V(w0, y, w0), V(-w0, y, w0)], B = [V(-w1, y2, -w1), V(w1, y2, -w1), V(w1, y2, w1), V(-w1, y2, w1)];
    for (let i = 0; i < 4; i++) { b.beam(A[i], B[i], .4, { k: "shaft", lv: 4 }); b.beam(A[i], B[(i + 1) % 4], .16, { k: "shaft", lv: 4, pri: .2 }); b.beam(A[(i + 1) % 4], B[i], .16, { k: "shaft", lv: 4, pri: .2 }); b.beam(B[i], B[(i + 1) % 4], .18, { k: "shaft", lv: 4, pri: .3 }); } }
  b.box({ x: 0, z: 0, w: 3.6, d: 3.6, y: TOP, h: 3, ch: 1, seg: 1.2, hollow: .3, k: "top", lv: 4 });
  b.ring({ x: 0, z: 0, rx: .5, y: TOP + 3, h: TIP - TOP - 3, ch: 1.2, seg: .8, th: .3, core: true, k: "antenna", lv: 4 });
  return {
    n: "برج إيفل", ms: 3.24, blocks: b.done(),
    mats: [{ kind: "steel", color: 0x4a3a2e, fin: 0x6b4f3a, rough: .5, metal: .6 }],
    levels: [{ shape: "rect", x: 0, z: 0, w: 38.6, d: 38.6, y: 0, h: TIP, wf: y => Wf(y), df: y => Wf(y) }],
    lab: { leg: "تركيب الأرجل الحديدية الأربعة", arch: "تركيب الأقواس الزخرفية", deck1: "الطابق الأول", deck2: "الطابق الثاني", shaft: "رفع البرج العلوي", top: "القمة", antenna: "السارية" },
    obst: { x0: -20, x1: 20, z0: -20, z1: 20 }, outline: [[-20, -20], [20, -20], [20, 20], [-20, 20]],
    yard: { piles: [[-26, -26], [26, -26], [-30, 12]], entry: [-46, -50], trough: null, kiln: null, pileKind: "steel" },
    cam: { p: [-62, 36, -74], t: [0, 26, 0], max: 190 }, cine: { r: 92, h: 24, look: 38 }, sh: 50, scaf: "crane", front: [0, -30],
    env: { ground: "grass", water: { type: "river", x: -88, w: 30 }, veg: "tree", town: "paris", sky: "clear" },
    wk: { top: "shirt", skirt: "none", head: "cap", legs: "pants", beard: .5, cloth: "#38404a", band: "#2b2b2b", shirt: "#e9e5dc", pants: "#3a3530", vest: "#2e2a26" },
    finLab: "اللمسات الأخيرة: الطلاء والإنارة والعلم",
    finish: F => [{ at: .3, o: F.pavilion(0, 17.8 + .4, 0, 18) }, { at: .6, o: F.lights(Wf, 100) }, { at: .9, o: F.flag(0, 100, 0, "fr") }]
  };
};

/* ---------- برج خليفة ---------- */
LMS.dubai = () => {
  const b = new Bld(), FH = 2, NF = 60, TOPW = NF * FH, TIP = 160, wing = [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 - 2.094];
  const len = (y, k) => { const s = Math.floor(clamp(y / (TOPW * .97), 0, 1) * 26); const cnt = Math.ceil(Math.max(0, s - k) / 3); return Math.max(0, 15 - cnt * 1.35); };
  for (let f = 0; f < NF; f++) {
    const y = f * FH + FH / 2;
    b.add({ x: 0, y, z: 0, sx: 8, sy: FH * .98, sz: 8, g: "cyl", k: "core", lv: 0, c: f, m: 1 });
    wing.forEach((a, k) => { const L = len(y, k); for (let d = 3.4; d < 3.4 + L - .1; d += 2.6) { const seg = Math.min(2.6, 3.4 + L - d); b.add({ x: Math.cos(a) * (d + seg / 2), y, z: -Math.sin(a) * (d + seg / 2), sx: seg * .99, sy: FH * .98, sz: 5.4 - (d - 3.4) * .05, q: qY(a), k: "wing", lv: 0, c: f, m: 0, pri: .2 }); } });
  }
  b.ring({ x: 0, z: 0, rx: y => 3.6 - (y - TOPW) / (TIP - TOPW) * 3.3, y: TOPW, h: TIP - TOPW, ch: 2, seg: 1.4, th: .5, core: true, k: "spire", lv: 0, m: 2 });
  return {
    n: "برج خليفة", ms: 5.2, blocks: b.done(),
    mats: [{ kind: "glass", color: 0x9fb6c9 }, { kind: "concrete", color: 0xb8b4ac }, { kind: "steel", color: 0xc9ced4, rough: .25, metal: .9 }],
    levels: [{ shape: "ell", x: 0, z: 0, rx: y => 3.4 + Math.max(len(y, 0), len(y, 1), len(y, 2)), y: 0, h: TIP }],
    lab: { core: "صب القلب الخرساني", wing: "تركيب الأجنحة والواجهات الزجاجية", spire: "رفع السارية الفولاذية" },
    obst: { x0: -19, x1: 19, z0: -19, z1: 19 }, outline: [[-19, -19], [19, -19], [19, 19], [-19, 19]],
    yard: { piles: [[-26, -28], [26, -28], [-32, 10]], entry: [-50, -56], trough: null, kiln: null, pileKind: "steel" },
    cam: { p: [-80, 50, -96], t: [0, 40, 0], max: 260 }, cine: { r: 130, h: 30, look: 70 }, sh: 60, scaf: "crane", front: [0, -30],
    env: { ground: "paved", water: { type: "sea", x: 220 }, veg: "palm", vegN: .6, town: "dubai", sky: "clear", lake: 1 },
    wk: { top: "vest", skirt: "none", head: "helmet", legs: "pants", beard: .4, cloth: "#2d4f7c", band: "#f2c12e", shirt: "#2d4f7c", pants: "#2d4f7c", vest: "#ff7a1a" },
    finLab: "اللمسات الأخيرة: الإنارة والنافورة",
    finish: F => [{ at: .3, o: F.lights(y => 3.4 + Math.max(len(y, 0), len(y, 1), len(y, 2)) * .6, TIP, 0xbfe4ff) }, { at: .7, o: F.beacon(0, TIP + .5, 0) }]
  };
};

/* ---------- تمثال الحرية ---------- */
LMS.newyork = () => {
  const b = new Bld();
  /* قلعة وود النجمية */
  const star = a => 30 - 7 * Math.abs(((a / (Math.PI * 2) * 11) % 1) - .5) * 2;
  for (let c = 0; c < 4; c++) { const y = c * 1.5 + .75; for (let i = 0; i < 132; i++) { const a = i / 132 * Math.PI * 2, r = star(a) - .8, a2 = (i + 1) / 132 * Math.PI * 2, r2 = star(a2) - .8; const p1 = V(Math.cos(a) * r, y, Math.sin(a) * r), p2 = V(Math.cos(a2) * r2, y, Math.sin(a2) * r2), d = p2.clone().sub(p1);
    b.add({ x: (p1.x + p2.x) / 2, y, z: (p1.z + p2.z) / 2, sx: d.length() * 1.05, sy: 1.47, sz: 1.6, q: qY(Math.atan2(-d.z, d.x)), k: "fort", lv: 0, c, m: 1 }); } }
  /* القاعدة الجرانيتية */
  b.box({ x: 0, z: 0, w: 28, d: 28, y: 0, h: 2, ch: 1, seg: 2.2, k: "pbase", lv: 1, m: 1 });
  b.box({ x: 0, z: 0, w: 20, d: 20, y: 2, h: 20, ch: 1, seg: 1.8, hollow: 1.4, bat: .06, k: "ped", lv: 1, m: 1, skip: (x, y, z) => y > 14 && y < 18 && (Math.abs(x) < 2.6 && Math.abs(Math.abs(z) - 9.4) < 1 || Math.abs(z) < 2.6 && Math.abs(Math.abs(x) - 9.4) < 1) });
  b.box({ x: 0, z: 0, w: 22, d: 22, y: 22, h: 1.6, ch: .8, seg: 2, hollow: 2, k: "ped", lv: 1, m: 1 });
  /* الهيكل الحديدي الداخلي (صممه إيفل) */
  const S0 = 23.6;
  for (let y = S0; y < S0 + 36; y += 3) [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]].forEach(([x, z]) => b.beam(V(x, y, z), V(x, y + 3, z), .35, { k: "frame", lv: 2, m: 3, pri: -.5 }));
  /* جلد النحاس: حلقات بيضوية حسب جسم التمثال */
  const prof = [[0, 7.2, 6], [3, 6.6, 5.4], [10, 6, 4.9], [18, 5.4, 4.5], [22, 5.8, 4.6], [27, 6.6, 4.4], [29.5, 6.9, 4.2], [31, 3.6, 3], [32, 1.9, 1.9], [33, 2.3, 2.6], [35.5, 2.6, 3], [37.5, 2.1, 2.4], [38.6, .8, .9]];
  const pr = (y, i) => { const t = y - S0; for (let j = 0; j < prof.length - 1; j++) if (t <= prof[j + 1][0]) { const k = (t - prof[j][0]) / (prof[j + 1][0] - prof[j][0]); return prof[j][i] + (prof[j + 1][i] - prof[j][i]) * k; } return .5; };
  b.ring({ x: 0, z: 0, rx: y => pr(y, 1), rz: y => pr(y, 2), y: S0, h: 38.6, ch: 1.2, seg: 1.5, th: .3, k: "skin", lv: 2, m: 0, cx: y => Math.sin((y - S0) / 38 * Math.PI) * .6 });
  /* التاج: سبع أشعة */
  for (let i = 0; i < 7; i++) { const a = Math.PI * (.12 + i * .127), o = V(0, S0 + 37, -1.2); b.beam(o, o.clone().add(V(Math.cos(a) * 6, Math.sin(a) * 2.4 + 1.6, -Math.sin(a) * 2 - 1.5).multiplyScalar(.9)), .45, { k: "crown", lv: 2, m: 0, pri: 1 }); }
  /* الذراع اليمنى والشعلة */
  const sh = V(5.6, S0 + 29, .4), el = V(7.2, S0 + 36, 1), wr = V(7.6, S0 + 43, .6);
  [[sh, el, 1.6], [el, wr, 1.25]].forEach(([p, q, r]) => { const d = q.clone().sub(p), L = d.length(), n = Math.round(L / 1.2), qq = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
    for (let s = 0; s < n; s++) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, loc = V(Math.cos(a) * r, (s + .5) * L / n, Math.sin(a) * r).applyQuaternion(qq).add(p); b.add({ x: loc.x, y: loc.y, z: loc.z, sx: r * .66, sy: L / n * .98, sz: .3, q: qq.clone().multiply(qY(-(a + Math.PI / 2))), k: "arm", lv: 2, m: 0, pri: 1 }); } });
  b.ring({ x: wr.x, z: wr.z, rx: y => .7 + (y - wr.y) * .18, y: wr.y, h: 4, ch: 1, seg: .9, th: .3, core: true, k: "torch", lv: 2, m: 0, pri: 1 });
  /* اللوح بيدها اليسرى */
  b.add({ x: -5.6, y: S0 + 24, z: -1.6, sx: 1, sy: 7, sz: 4.2, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(.15, 0, .25)), k: "tablet", lv: 2, m: 0, pri: 1 });
  return {
    n: "تمثال الحرية", ms: 1.2, blocks: b.done(),
    mats: [{ kind: "copper", color: 0xb8703a, fin: 0x6fb09b, finRough: .75, finMetal: .15 }, { kind: "stone", color: 0xcfc6b8 }, { kind: "stone", color: 0x9aa09a }, { kind: "steel", color: 0x3c3c40, rough: .6, metal: .7 }],
    levels: [{ shape: "ell", x: 0, z: 0, rx: () => 30, y: 0, h: 6 }, { shape: "rect", x: 0, z: 0, w: 22, d: 22, y: 0, h: 23.6 }, { shape: "ell", x: 0, z: 0, rx: y => pr(y, 1) + .2, rz: y => pr(y, 2) + .2, y: 23.6, h: 38.6 }],
    lab: { fort: "بناء أسوار القلعة النجمية", pbase: "أساس القاعدة", ped: "رفع القاعدة الجرانيتية", frame: "تركيب الهيكل الحديدي الداخلي", skin: "تثبيت صفائح النحاس", crown: "تركيب التاج", arm: "رفع الذراع", torch: "الشعلة", tablet: "لوح الاستقلال" },
    obst: { x0: -31, x1: 31, z0: -31, z1: 31 }, outline: Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, r = star(a); return [Math.cos(a) * r, Math.sin(a) * r]; }),
    yard: { piles: [[-36, -20], [36, -20], [-30, 30]], entry: [-46, -50], trough: null, kiln: null },
    cam: { p: [-62, 38, -74], t: [0, 28, 0], max: 190 }, cine: { r: 88, h: 26, look: 40 }, sh: 50, scaf: "ring", front: [0, -36],
    env: { ground: "grass", water: { type: "island", r: 60 }, veg: "tree", vegN: .4, town: "nyc", sky: "clear" },
    wk: { top: "shirt", skirt: "none", head: "cap", legs: "pants", beard: .6, cloth: "#3b4250", band: "#333", shirt: "#ddd6c8", pants: "#3b3630", vest: "#4a3d33" },
    finLab: "اللمسات الأخيرة: النحاس يخضرّ مع الزمن، والشعلة الذهبية",
    finish: F => [{ at: .5, o: F.flame(wr.x, wr.y + 4.6, wr.z) }]
  };
};

/* ---------- بيگ بن ---------- */
LMS.london = () => {
  const b = new Bld(), W = 8.6;
  b.box({ x: 0, z: 0, w: 11, d: 11, y: 0, h: 1.2, ch: .6, seg: 1.9, k: "found", lv: 0, m: 0 });
  b.box({ x: 0, z: 0, w: W, d: W, y: 1.2, h: 38.8, ch: 1, seg: 1.45, hollow: 1.1, k: "shaft", lv: 0, m: 0 });
  b.box({ x: 0, z: 0, w: W + 1, d: W + 1, y: 40, h: 8, ch: 1, seg: 1.5, hollow: 1.2, k: "clock", lv: 0, m: 0 });
  b.box({ x: 0, z: 0, w: W, d: W, y: 48, h: 6, ch: 1, seg: 1.4, hollow: .9, k: "belfry", lv: 0, m: 0, skip: (x, y, z) => y > 49 && y < 53 && ((Math.abs(x) % 2.6) < 1.1 && Math.abs(Math.abs(z) - W / 2 + .45) < .5 || (Math.abs(z) % 2.6) < 1.1 && Math.abs(Math.abs(x) - W / 2 + .45) < .5) });
  b.box({ x: 0, z: 0, w: W + .4, d: W + .4, y: 54, h: 9, ch: 1, seg: 1.3, wf: y => (W + .4) * (1 - (y - 54) / 12), df: y => (W + .4) * (1 - (y - 54) / 12), k: "spire", lv: 0, m: 1 });
  b.ring({ x: 0, z: 0, rx: y => 1.1 - (y - 63) * .12, y: 63, h: 6, ch: 1, seg: .9, th: .4, core: true, k: "spire", lv: 0, m: 1 });
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => b.ring({ x: sx * (W / 2 + .2), z: sz * (W / 2 + .2), rx: y => .45 - (y - 54) * .04, y: 54, h: 6, ch: 1, seg: .6, th: .3, core: true, k: "pinn", lv: 0, m: 2, pri: 1 }));
  return {
    n: "ساعة بيگ بن", ms: 1.4, blocks: b.done(),
    mats: [{ kind: "stone", color: 0xe7cf95, fin: 0xecd59f }, { kind: "slate", color: 0x40464c, rough: .5, metal: .4 }, { kind: "steel", color: 0xd8b04a, rough: .3, metal: .9 }],
    levels: [{ shape: "rect", x: 0, z: 0, w: W + 1, d: W + 1, y: 0, h: 70 }],
    lab: { found: "صب الأساس", shaft: "رفع البرج بالحجر الجيري الذهبي", clock: "بناء طابق الساعة", belfry: "بناء برج الجرس", spire: "تسقيف القمة بالحديد", pinn: "القمم الذهبية الصغيرة" },
    obst: { x0: -6, x1: 6, z0: -6, z1: 6 }, outline: [[-6, -6], [6, -6], [6, 6], [-6, 6]],
    yard: { piles: [[-14, -14], [14, -14], [-16, 10]], entry: [-30, -36], trough: [-8, -16], kiln: null },
    cam: { p: [-34, 30, -42], t: [0, 26, 0], max: 150 }, cine: { r: 52, h: 24, look: 34 }, sh: 40, scaf: "rect", front: [0, -16],
    env: { ground: "paved", water: { type: "river", x: 34, w: 30 }, veg: "tree", vegN: .5, town: "london", sky: "overcast", extra: "palace" },
    wk: { top: "shirt", skirt: "none", head: "cap", legs: "pants", beard: .7, cloth: "#3d3a36", band: "#2a2a2a", shirt: "#e6e1d5", pants: "#34302b", vest: "#4b4038" },
    finLab: "اللمسات الأخيرة: وجوه الساعة والزخارف القوطية",
    finish: F => { const L = []; [0, 1, 2, 3].forEach(i => L.push({ at: .15 + i * .12, o: F.clock(i, (W + 1) / 2 + .06, 44.2) })); for (let i = 0; i < 4; i++) L.push({ at: .65 + i * .05, o: F.tracery(i, W / 2 + .04, 6, 34) }); L.push({ at: .95, o: F.lantern(0, 61.5, 0) }); return L; }
  };
};
