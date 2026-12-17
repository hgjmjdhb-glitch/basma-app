/* زقورة أور — موقع بناء ثلاثي الأبعاد بالوقت الحقيقي (three.js r160, MIT)
   كل شي بالمشهد مبني بالكود: الطابوق، العمال وهيكلهم العظمي وحركاتهم، البيئة، الغبار، الأصوات.
   التقدم = دقائق العمل اللي اشتراها الطالب من مخزون دراسته، محسوبة بتوقيت السيرفر (iraq.js). */
import * as THREE from "./lib3d/three.js";
import { OrbitControls } from "./lib3d/OrbitControls.js";

const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
let SEED = 7; const rnd = () => (SEED = (SEED * 16807) % 2147483647) / 2147483647;

/* ---------------- الجودة ---------------- */
const QUAL = {
  low:   { pr: 1,    sh: 0,    aa: false, parts: 120, fps: 30, lights: false, palms: 14, lod: 18 },
  mid:   { pr: 1.25, sh: 1024, aa: false, parts: 260, fps: 45, lights: false, palms: 22, lod: 30 },
  high:  { pr: 1.75, sh: 2048, aa: true,  parts: 420, fps: 60, lights: true,  palms: 30, lod: 45 },
  ultra: { pr: 2,    sh: 4096, aa: true,  parts: 700, fps: 60, lights: true,  palms: 40, lod: 70 }
};
const QN = { low: "منخفضة", mid: "متوسطة", high: "عالية", ultra: "فائقة" };
function autoQ() {
  const c = navigator.hardwareConcurrency || 4, m = navigator.deviceMemory || 4;
  if (c >= 8 && m >= 8) return "high"; if (c >= 6 && m >= 4) return "mid"; return c <= 4 || m <= 2 ? "low" : "mid";
}
function getQ() { try { const q = localStorage.getItem("basma_3dq"); if (QUAL[q]) return q; } catch (e) { } return autoQ(); }

/* ---------------- خامات مرسومة بالكود (PBR: لون + خريطة نورمال) ---------------- */
function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function normalFrom(src, strength) {
  const w = src.width, h = src.height, s = src.getContext("2d").getImageData(0, 0, w, h).data, c = cv(w, h), g = c.getContext("2d"), o = g.createImageData(w, h);
  const H = (x, y) => s[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x - 1, y) - H(x + 1, y)) * strength, dy = (H(x, y - 1) - H(x, y + 1)) * strength, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    o.data[i] = (dx / l * .5 + .5) * 255; o.data[i + 1] = (dy / l * .5 + .5) * 255; o.data[i + 2] = (1 / l * .5 + .5) * 255; o.data[i + 3] = 255;
  }
  g.putImageData(o, 0, 0); return c;
}
function tex(c, rep, srgb) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function brickTextures() {
  const S = 256, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d");
  g.fillStyle = "#8d6a45"; g.fillRect(0, 0, S, S); k.fillStyle = "#222"; k.fillRect(0, 0, S, S);
  const rows = 4, bh = S / rows, m = 5;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? S / 4 : 0;
    for (let i = -1; i < 3; i++) {
      const x = i * S / 2 + off, y = r * bh;
      const v = 0.85 + rnd() * 0.3, R = 190 * v, G = 146 * v, B = 98 * v;
      g.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`; g.fillRect(x + m, y + m, S / 2 - m * 2, bh - m * 2);
      k.fillStyle = "#c8c8c8"; k.fillRect(x + m, y + m, S / 2 - m * 2, bh - m * 2);
      for (let n = 0; n < 60; n++) { const px = x + m + rnd() * (S / 2 - m * 2), py = y + m + rnd() * (bh - m * 2), sz = 1 + rnd() * 3, d = rnd() * 40 - 20;
        g.fillStyle = `rgba(${d > 0 ? 255 : 0},${d > 0 ? 230 : 0},${d > 0 ? 200 : 0},${Math.abs(d) / 200})`; g.fillRect(px, py, sz, sz);
        k.fillStyle = `rgba(${d > 0 ? 255 : 0},${d > 0 ? 255 : 0},${d > 0 ? 255 : 0},.25)`; k.fillRect(px, py, sz, sz); }
      g.strokeStyle = "rgba(60,35,15,.35)"; g.lineWidth = 2; g.strokeRect(x + m, y + m, S / 2 - m * 2, bh - m * 2);
    }
  }
  return { map: tex(a, 0, true), normal: tex(normalFrom(h, 3)) };
}
function sandTextures() {
  const S = 512, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d");
  g.fillStyle = "#cfae7a"; g.fillRect(0, 0, S, S); k.fillStyle = "#808080"; k.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) { const x = rnd() * S, y = rnd() * S, v = rnd(); g.fillStyle = v > .5 ? `rgba(240,215,170,${v * .25})` : `rgba(120,85,45,${(1 - v) * .2})`; g.fillRect(x, y, 2, 2);
    k.fillStyle = `rgba(${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},.18)`; k.fillRect(x, y, 2, 2); }
  for (let y = 0; y < S; y += 9) { k.strokeStyle = "rgba(255,255,255,.08)"; k.lineWidth = 3; k.beginPath(); for (let x = 0; x <= S; x += 8) k.lineTo(x, y + Math.sin(x * .05 + y) * 3); k.stroke(); }
  return { map: tex(a, 60, true), normal: tex(normalFrom(h, 2), 60) };
}
function waterNormal() {
  const S = 256, h = cv(S, S), k = h.getContext("2d"), im = k.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = (Math.sin(x * .098) + Math.sin(y * .147 + x * .05) + Math.sin((x + y) * .07)) / 6 + .5, i = (y * S + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v * 255; im.data[i + 3] = 255; }
  k.putImageData(im, 0, 0); return tex(normalFrom(h, 4), 8);
}
function spriteTex(inner, outer) { const c = cv(64, 64), g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
function cloudTex() { const c = cv(256, 128), g = c.getContext("2d"); for (let i = 0; i < 18; i++) { const x = 40 + rnd() * 176, y = 50 + rnd() * 40, r = 20 + rnd() * 34, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function leafTex() { const c = cv(64, 256), g = c.getContext("2d"); g.strokeStyle = "#5a4a20"; g.lineWidth = 3; g.beginPath(); g.moveTo(32, 0); g.lineTo(32, 256); g.stroke();
  for (let y = 6; y < 250; y += 7) { const L = 28 * Math.sin(y / 256 * Math.PI) + 4; g.strokeStyle = `hsl(${85 + rnd() * 20},45%,${26 + rnd() * 12}%)`; g.lineWidth = 3.2; g.beginPath(); g.moveTo(32, y); g.lineTo(32 - L, y + 10); g.moveTo(32, y); g.lineTo(32 + L, y + 10); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function clothTex(base, stripe) { const c = cv(128, 128), g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 4) { g.fillStyle = stripe; g.fillRect(x + (y / 16 % 2) * 2, y + 8, 2, 8 + rnd() * 6); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; }

/* دمج هندسات (حتى النخلة وحدة تكون رسمة وحدة) */
function merge(list) {
  let P = [], N = [], U = [], I = [], off = 0;
  list.forEach(([geo, m]) => { const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(m);
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); I.push(off + i); }
    off += p.count; });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
const M4 = (p, r, s) => new THREE.Matrix4().compose(p || new THREE.Vector3(), r || new THREE.Quaternion(), s || new THREE.Vector3(1, 1, 1));

/* ---------------- تصميم الزقورة: كل طابوقة بمكانها وترتيب بنائها ---------------- */
const TIERS = [
  { w: 30, d: 20, h: 6, y: .5, z: 0, bat: .22, name: "المصطبة الأولى" },
  { w: 19, d: 12.5, h: 4, y: 6.5, z: 2, bat: .2, name: "المصطبة الثانية" },
  { w: 11, d: 7, h: 3, y: 10.5, z: 3, bat: .15, name: "المصطبة الثالثة" }
];
function layout() {
  const B = [];
  /* الأساس الحجري */
  const F = TIERS[0];
  for (let x = 0; x < 16; x++) for (let z = 0; z < 11; z++) B.push({ x: -F.w / 2 - .5 + (x + .5) * (F.w + 1) / 16, z: -F.d / 2 - .5 + (z + .5) * (F.d + 1) / 11, y: .25, sx: (F.w + 1) / 16, sy: .5, sz: (F.d + 1) / 11, t: -1, c: 0, k: "found" });
  TIERS.forEach((T, ti) => {
    for (let c = 0; c < T.h; c++) {
      const w = T.w - c * T.bat * 2, d = T.d - c * T.bat * 2, nx = Math.max(2, Math.round(w / 1.6)), nz = Math.max(2, Math.round(d / 1.6)), sx = w / nx, sz = d / nz;
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const rowZ = (c % 2 ? nz - 1 - j : j), col = (rowZ % 2 ? nx - 1 - i : i);
        B.push({ x: -w / 2 + (col + .5) * sx, z: T.z - d / 2 + (rowZ + .5) * sz, y: T.y + c + .5, sx: sx * .985, sy: .985, sz: sz * .985, t: ti, c, k: "wall" });
      }
    }
  });
  /* الدرج العظيم (عمودي على الواجهة) والدرجين الجانبيين */
  const top1 = TIERS[0].y + TIERS[0].h, fz = -TIERS[0].d / 2;
  for (let s = 0; s < 13; s++) { const hgt = (s + 1) * top1 / 13; B.push({ x: 0, z: fz - 10.4 + s * .8 + .4, y: hgt / 2, sx: 3.4, sy: hgt, sz: .8, t: 0, c: Math.floor(hgt - .5), k: "stair" }); }
  [-1, 1].forEach(sd => { for (let s = 0; s < 11; s++) { const hgt = (s + 1) * top1 / 11; B.push({ x: sd * (TIERS[0].w / 2 - 1 - s * 1.15), z: fz - 1.2, y: hgt / 2, sx: 1.15, sy: hgt, sz: 2.2, t: 0, c: Math.floor(hgt - .5), k: "stair" }); } });
  const top2 = TIERS[1].y + TIERS[1].h, f2 = TIERS[1].z - TIERS[1].d / 2;
  for (let s = 0; s < 8; s++) { const hgt = (s + 1) * (top2 - top1) / 8; B.push({ x: 0, z: f2 - 4 + s * .5 + .25, y: top1 + hgt / 2, sx: 2.6, sy: hgt, sz: .5, t: 1, c: Math.floor(hgt - .5), k: "stair" }); }
  /* المعبد بالقمة (جدران مع باب) */
  const T3 = TIERS[2], sy0 = T3.y + T3.h, SW = 6, SD = 4.2;
  for (let c = 0; c < 3; c++) {
    for (let i = 0; i < 6; i++) { const x = -SW / 2 + (i + .5) * SW / 6; if (!(c < 2 && Math.abs(x) < .8)) B.push({ x, z: T3.z - SD / 2 + .3, y: sy0 + c + .5, sx: SW / 6 * .98, sy: .98, sz: .6, t: 3, c, k: "shrine" });
      B.push({ x, z: T3.z + SD / 2 - .3, y: sy0 + c + .5, sx: SW / 6 * .98, sy: .98, sz: .6, t: 3, c, k: "shrine" }); }
    for (let j = 1; j < 4; j++) [-1, 1].forEach(sd => B.push({ x: sd * (SW / 2 - .3), z: T3.z - SD / 2 + j * SD / 4, y: sy0 + c + .5, sx: .6, sy: .98, sz: SD / 4 * .98, t: 3, c, k: "shrine" }));
  }
  B.push({ x: 0, z: T3.z, y: sy0 + 3.15, sx: SW + .4, sy: .3, sz: SD + .4, t: 3, c: 3, k: "roof" });
  /* الترتيب: من الأسفل للأعلى */
  B.forEach((b, i) => { b.o = (b.y - b.sy / 2) * 1000 + (b.k === "stair" ? 400 : 0) + i * .001; });
  B.sort((a, b) => a.o - b.o);
  return B;
}
function phaseName(f, B, shown) {
  if (f < .03) return "تجهيز الأرض وتخطيط الموقع";
  if (f >= .93) return f >= 1 ? "اكتملت الزقورة" : "اللمسات الأخيرة: التلبيس والزخرفة";
  const b = B[Math.max(0, shown - 1)] || B[0];
  if (b.k === "found") return "وضع الأساسات";
  if (b.k === "shrine" || b.k === "roof") return "بناء معبد الإله نانا بالقمة";
  if (b.k === "stair") return "بناء الدرج العظيم";
  const T = TIERS[b.t]; return T ? T.name + " · الطبقة " + AR(b.c + 1) + " من " + AR(T.h) : "البناء";
}

/* ---------------- العامل: هيكل عظمي (مفاصل) + لحم + ملابس سومرية ---------------- */
function makeWorker(i, mats) {
  const root = new THREE.Group(), skinC = [0x9a6a45, 0x8a5a38, 0xa87a52, 0x7d5232][i % 4];
  const skin = new THREE.MeshStandardMaterial({ color: skinC, roughness: .62, metalness: 0 });
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12);
  const J = {}; const joint = (name, parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };
  const add = (parent, geo, mat, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (sx) m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m; };
  const hips = joint("hips", root, 0, .96, 0);
  const spine = joint("spine", hips, 0, .06, 0);
  add(spine, cap(.15, .22), skin, 0, .2, 0, 1.05, 1, .78);                 /* الصدر */
  add(spine, cap(.13, .08), skin, 0, .02, 0, 1, 1, .8);                    /* البطن */
  const neck = joint("neck", spine, 0, .42, 0);
  add(neck, new THREE.CylinderGeometry(.05, .055, .1, 10), skin, 0, .03, 0);
  const head = joint("head", neck, 0, .1, 0);
  add(head, new THREE.SphereGeometry(.11, 20, 16), skin, 0, .08, .005, .92, 1.08, 1);
  add(head, new THREE.SphereGeometry(.03, 8, 6), skin, 0, .07, -.105, 1, 1.3, .9);         /* الأنف */
  add(head, new THREE.SphereGeometry(.075, 12, 8), mats.beard, 0, .0, -.05, 1.25, .9, 1.1); /* اللحية */
  add(head, new THREE.TorusGeometry(.105, .018, 6, 20), mats.band, 0, .13, 0).rotation.x = Math.PI / 2; /* عصابة الراس */
  [-1, 1].forEach(sd => add(head, new THREE.SphereGeometry(.014, 6, 6), mats.eye, sd * .038, .1, -.098));
  /* الإيزار السومري (كاوناكيس) */
  const skirt = add(hips, new THREE.CylinderGeometry(.17, .24, .42, 16, 1, true), mats.cloth, 0, -.2, 0); skirt.material.side = THREE.DoubleSide;
  add(hips, new THREE.TorusGeometry(.165, .025, 6, 16), mats.belt, 0, .02, 0).rotation.x = Math.PI / 2;
  ["L", "R"].forEach((s, k) => {
    const sd = k ? 1 : -1;
    const sh = joint("sh" + s, spine, sd * .2, .36, 0);
    add(sh, new THREE.SphereGeometry(.065, 10, 8), skin, 0, 0, 0);
    add(sh, cap(.052, .2), skin, 0, -.14, 0);
    const el = joint("el" + s, sh, 0, -.28, 0);
    add(el, cap(.045, .19), skin, 0, -.12, 0);
    const hd = joint("hd" + s, el, 0, -.25, 0);
    add(hd, new THREE.BoxGeometry(.07, .09, .04), skin, 0, -.03, 0);
    const hp = joint("hp" + s, hips, sd * .1, -.04, 0);
    add(hp, cap(.075, .3), skin, 0, -.2, 0);
    const kn = joint("kn" + s, hp, 0, -.42, 0);
    add(kn, cap(.058, .3), skin, 0, -.19, 0);
    const ft = joint("ft" + s, kn, 0, -.42, 0);
    add(ft, new THREE.BoxGeometry(.09, .05, .22), mats.sandal, 0, -.02, -.04);
  });
  /* الأدوات */
  const mallet = new THREE.Group();
  add(mallet, new THREE.CylinderGeometry(.016, .016, .34, 6), mats.wood, 0, -.12, 0);
  add(mallet, new THREE.CylinderGeometry(.05, .05, .14, 10), mats.wood, 0, -.3, 0).rotation.z = Math.PI / 2;
  J.hdR.add(mallet); mallet.rotation.x = -Math.PI / 2; mallet.position.set(0, -.05, -.02);
  const brick = add(J.hdL, new THREE.BoxGeometry(.32, .09, .16), mats.brickOne, .14, -.07, -.05); brick.visible = false;
  const basket = new THREE.Group(); add(basket, new THREE.CylinderGeometry(.2, .14, .16, 14, 1, true), mats.reed, 0, 0, 0).material.side = THREE.DoubleSide;
  for (let n = 0; n < 3; n++) add(basket, new THREE.BoxGeometry(.28, .08, .14), mats.brickOne, 0, .06 + n * .02, (n - 1) * .05).rotation.y = n * .3;
  spine.add(basket); basket.position.set(.16, .55, 0); basket.visible = false;
  /* ظل تماس ناعم (يعوّض الـ AO على الأرض) */
  const blob = new THREE.Mesh(new THREE.CircleGeometry(.42, 20), mats.blob); blob.rotation.x = -Math.PI / 2; blob.position.y = .02; root.add(blob);
  /* صندوق اللمس */
  const hit = new THREE.Mesh(new THREE.BoxGeometry(.9, 2, .9), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1; root.add(hit);
  root.traverse(o => { if (o.isMesh) o.receiveShadow = false; });
  return { root, J, mallet, brick, basket, hit, skin };
}
/* وضعيات (زوايا المفاصل) — الحركة = مزج سلس بينها + دورة مشي */
function pose(W, name, t) {
  const J = W.J, P = {
    sh: [0, 0], el: [0, 0], hp: [0, 0], kn: [0, 0], sp: 0, hd: 0, hy: .96, shz: [0, 0]
  };
  const s = Math.sin, c = Math.cos;
  switch (name) {
    case "walk": case "carry": case "walkTool": {
      const p = t * 7.2, a = s(p);
      P.hp = [a * .55, -a * .55]; P.kn = [Math.max(0, -s(p - .6)) * .9 + .05, Math.max(0, s(p - .6)) * .9 + .05];
      P.hy = .96 + Math.abs(c(p)) * .035 - .02; P.sp = .06;
      if (name === "carry") { P.sh = [-1.25, -1.25]; P.el = [-1.1, -1.1]; P.sp = .12; }
      else { P.sh = [-a * .45, a * .45]; P.el = [-.25 - Math.max(0, a) * .3, -.25 - Math.max(0, -a) * .3]; }
      break; }
    case "basket": { const p = t * 6.4, a = s(p); P.hp = [a * .45, -a * .45]; P.kn = [Math.max(0, -s(p - .6)) * .8 + .05, Math.max(0, s(p - .6)) * .8 + .05]; P.hy = .95 + Math.abs(c(p)) * .03 - .02;
      P.sh = [-a * .4, -2.6]; P.el = [-.3, -1.2]; P.shz = [0, -.25]; P.sp = .1; break; }
    case "idle": { P.sp = s(t * 1.6) * .015; P.sh = [.05, -.05]; P.el = [-.1, -.1]; P.hd = s(t * .5) * .15; break; }
    case "pick": case "place": { const k = name === "pick" ? s(clamp(t / 1.1, 0, 1) * Math.PI) : s(clamp(t / 1.3, 0, 1) * Math.PI);
      P.sp = k * 1.05; P.hp = [-k * 1.2, -k * 1.2]; P.kn = [k * 1.5, k * 1.5]; P.hy = .96 - k * .32; P.sh = [-k * 1.3, -k * 1.3]; P.el = [-k * .4, -k * .4]; break; }
    case "hammer": { const cyc = (t * 1.5) % 1, up = cyc < .62 ? ease(cyc / .62) : 1 - ease((cyc - .62) / .38);
      P.sp = .55; P.hp = [-.75, -.6]; P.kn = [1.05, .9]; P.hy = .78; P.sh = [-.9, -1.1 - up * 1.75]; P.el = [-.6, -.3 - up * .6]; P.hd = .15; break; }
    case "climb": { const p = t * 5, a = s(p); P.sh = [-2.4 + a * .35, -2.4 - a * .35]; P.el = [-.5 - a * .2, -.5 + a * .2]; P.hp = [-.6 - a * .45, -.6 + a * .45]; P.kn = [.9 + a * .45, .9 - a * .45]; P.sp = -.05; break; }
    case "wipe": { const k = s(clamp(t / 2.2, 0, 1) * Math.PI); P.sh = [-.05, -k * 2.1]; P.el = [-.1, -k * 1.9]; P.shz = [0, k * .45]; P.hd = -k * .2; P.sp = -k * .05; break; }
    case "sit": { P.hy = .4; P.hp = [-1.45, -1.35]; P.kn = [1.35, 1.25]; P.sp = .25 + s(t * 1.4) * .02; P.sh = [-.6, -.55]; P.el = [-.9, -.95]; P.hd = .1; break; }
    case "cheer": { const a = Math.abs(s(t * 6)); P.sh = [-2.9, -2.9]; P.el = [-.2, -.2]; P.shz = [-.35 * a, .35 * a]; P.hy = .96 + a * .22; P.kn = [a * .3, a * .3]; break; }
  }
  return P;
}
function applyPose(W, A, B, k) {
  const J = W.J, m = (a, b) => lerp(a, b, k);
  J.hips.position.y = m(A.hy, B.hy); J.spine.rotation.x = m(A.sp, B.sp); J.head.rotation.x = m(A.hd, B.hd);
  J.shL.rotation.x = m(A.sh[0], B.sh[0]); J.shR.rotation.x = m(A.sh[1], B.sh[1]); J.shL.rotation.z = m(A.shz[0], B.shz[0]); J.shR.rotation.z = m(A.shz[1], B.shz[1]);
  J.elL.rotation.x = m(A.el[0], B.el[0]); J.elR.rotation.x = m(A.el[1], B.el[1]);
  J.hpL.rotation.x = m(A.hp[0], B.hp[0]); J.hpR.rotation.x = m(A.hp[1], B.hp[1]); J.knL.rotation.x = m(A.kn[0], B.kn[0]); J.knR.rotation.x = m(A.kn[1], B.kn[1]);
  J.ftL.rotation.x = -J.hpL.rotation.x * .3 - J.knL.rotation.x * .5; J.ftR.rotation.x = -J.hpR.rotation.x * .3 - J.knR.rotation.x * .5;
}

/* ---------------- الأصوات (مولّدة بالكود) ---------------- */
function Audio3() {
  let ctx = null, master = null, amb = null, on = true; try { on = localStorage.getItem("basma_3dsnd") !== "0"; } catch (e) { }
  const ok = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = on ? .7 : 0; master.connect(ctx.destination); } catch (e) { return false; } } if (ctx.state === "suspended") ctx.resume(); return true; };
  const noise = (dur) => { const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s; };
  const env = (node, t, a, d, v) => { const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); node.connect(g); return g; };
  return {
    start() { if (!ok() || amb) return; const n = noise(4); n.loop = true; const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 420; const g = ctx.createGain(); g.gain.value = .07; n.connect(f); f.connect(g); g.connect(master); n.start(); amb = { n, g, f }; },
    hammer(vol) { if (!ctx || !on) return; const t = ctx.currentTime, n = noise(.2), f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900 + Math.random() * 400; f.Q.value = 2; n.connect(f); env(f, t, .002, .12, .5 * vol).connect(master); n.start(t);
      const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(170 + Math.random() * 30, t); o.frequency.exponentialRampToValueAtTime(70, t + .15); env(o, t, .002, .16, .35 * vol).connect(master); o.start(t); o.stop(t + .2); },
    step(vol) { if (!ctx || !on) return; const t = ctx.currentTime, n = noise(.08), f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500; n.connect(f); env(f, t, .004, .06, .16 * vol).connect(master); n.start(t); },
    thud(vol) { if (!ctx || !on) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + .2); env(o, t, .003, .25, .5 * vol).connect(master); o.start(t); o.stop(t + .3);
      const n = noise(.3), f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1200; n.connect(f); env(f, t, .01, .25, .12 * vol).connect(master); n.start(t); },
    bird() { if (!ctx || !on) return; const t = ctx.currentTime; for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(); o.type = "sine"; const s = t + i * .12, b = 2400 + Math.random() * 800; o.frequency.setValueAtTime(b, s); o.frequency.exponentialRampToValueAtTime(b * 1.4, s + .07); env(o, s, .01, .08, .05).connect(master); o.start(s); o.stop(s + .12); } },
    cricket() { if (!ctx || !on) return; const t = ctx.currentTime; for (let i = 0; i < 4; i++) { const o = ctx.createOscillator(); o.type = "square"; o.frequency.value = 4300; const s = t + i * .05; env(o, s, .003, .025, .012).connect(master); o.start(s); o.stop(s + .04); } },
    fanfare() { if (!ok() || !on) return; const t = ctx.currentTime, N = [392, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5]; N.forEach((f, i) => { const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = f; const s = t + i * .16, d = i === N.length - 1 ? 1.4 : .3; env(o, s, .02, d, .22).connect(master); o.start(s); o.stop(s + d + .1);
      const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f / 2; env(o2, s, .02, d, .1).connect(master); o2.start(s); o2.stop(s + d + .1); }); },
    toggle() { on = !on; try { localStorage.setItem("basma_3dsnd", on ? "1" : "0"); } catch (e) { } if (master) master.gain.value = on ? .7 : 0; if (on) this.start(); return on; },
    get on() { return on; },
    stop() { try { amb && amb.n.stop(); } catch (e) { } amb = null; try { ctx && ctx.close(); } catch (e) { } ctx = null; }
  };
}

/* ======================================================================= */
let CUR = null;
export function open(k, API, opt) {
  if (CUR) CUR.close();
  CUR = new Site(k, API, opt || {}); window.__z3 = CUR;
}
class Site {
  constructor(k, API, opt) {
    this.k = k; this.API = API; this.info = API.info(k); this.q = getQ(); this.Q = QUAL[this.q]; this.snd = Audio3(); SEED = 7;
    this.ui(); this.three(); this.world(); this.building(); this.hud(); this.loop = this.loop.bind(this);
    this.shown = this.target(); this.applyShown(true); this.syncWorkers(true); this.last = performance.now(); this.t = 0;
    this.raf = requestAnimationFrame(this.loop);
    this.onVis = () => { if (!document.hidden) { this.shown = Math.max(this.shown, this.target() - 2); this.applyShown(true); this.syncWorkers(); } };
    document.addEventListener("visibilitychange", this.onVis);
    API.changed = () => { this.syncWorkers(); this.hudUpdate(true); };
    this.hudUpdate(true);
    if (opt.ask) setTimeout(() => this.ask(), 650);
    try { history.pushState({ z3: 1 }, ""); } catch (e) { }
    this.onPop = () => this.close(true); window.addEventListener("popstate", this.onPop);
  }
  /* ---------- الطبقة الرسومية ---------- */
  ui() {
    const o = document.createElement("div"); o.id = "z3"; o.innerHTML = `
<canvas id="z3c"></canvas>
<div class="z3top"><button type="button" class="z3b" id="z3x" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
 <div class="z3tt"><b>${this.info.n}</b><small>${this.info.era}</small></div>
 <button type="button" class="z3b" id="z3s" aria-label="الصوت"></button><button type="button" class="z3b" id="z3g" aria-label="الجودة"><svg viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></button></div>
<button type="button" class="z3wal" id="z3w"><span>⏳ مخزونك <b id="z3wv"></b></span><i>شغّل عامل</i></button>
<div class="z3pr"><div class="z3prt"><span id="z3ph"></span><b id="z3pc"></b></div><div class="z3bar"><i id="z3pb"></i></div></div>
<div class="z3tip" id="z3tip"></div>
<div class="z3bot" id="z3bot"></div>
<div class="z3cel" id="z3cel"><b>🏆 اكتملت ${this.info.n}!</b><small>بنيتها بساعات دراستك. فخر إلك.</small></div>
<div class="z3load" id="z3load"><span></span><b>جاي يتجهز موقع البناء…</b></div>`;
    document.body.appendChild(o); this.el = o; document.body.style.overflow = "hidden";
    o.querySelector("#z3x").onclick = () => this.close();
    o.querySelector("#z3w").onclick = () => this.ask();
    o.querySelector("#z3g").onclick = () => this.qualSheet();
    const sb = o.querySelector("#z3s"), sic = () => sb.innerHTML = this.snd.on ? '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/></svg>';
    sic(); sb.onclick = () => { this.snd.toggle(); sic(); };
    const st = document.createElement("style"); st.id = "z3css"; st.textContent = Z3CSS; if (!document.getElementById("z3css")) document.head.appendChild(st);
  }
  three() {
    const c = this.el.querySelector("#z3c"), Q = this.Q;
    const r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr)); r.setSize(innerWidth, innerHeight, false);
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = !!Q.sh; r.shadowMap.type = this.q === "ultra" ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0xe9d6b0, 90, 300);
    this.cam = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, .1, 900); this.cam.position.set(-40, 26, -50);
    const ctl = this.ctl = new OrbitControls(this.cam, c); ctl.target.set(0, 5, 0); ctl.enableDamping = true; ctl.dampingFactor = .07; ctl.minDistance = 6; ctl.maxDistance = 110; ctl.maxPolarAngle = 1.48; ctl.enablePan = true; ctl.panSpeed = .6; ctl.rotateSpeed = .55;
    ctl.addEventListener("start", () => { this.userT = performance.now(); this.follow = null; this.snd.start(); });
    this.onResize = () => { r.setSize(innerWidth, innerHeight, false); this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix(); };
    window.addEventListener("resize", this.onResize);
    /* لمس العامل */
    let down = null; c.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY, performance.now()]; this.snd.start(); });
    c.addEventListener("pointerup", e => { if (!down) return; const d = Math.hypot(e.clientX - down[0], e.clientY - down[1]); if (d < 8 && performance.now() - down[2] < 400) this.pick(e.clientX, e.clientY); down = null; });
    this.ray = new THREE.Raycaster();
  }
  /* ---------- البيئة: سما، شمس، صحرا، فرات، نخيل، غيوم ---------- */
  world() {
    const S = this.scene, Q = this.Q;
    /* السما (شيدر يتغير مع الشمس) */
    this.skyU = { top: { value: new THREE.Color(0x5d8fc7) }, bot: { value: new THREE.Color(0xf1dfba) }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Color(0xfff2c8) } };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU,
      vertexShader: "varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform vec3 top,bot,sunDir,sunC;varying vec3 vP;void main(){float h=clamp(vP.y*1.6+.1,0.,1.);vec3 c=mix(bot,top,pow(h,.7));float s=max(dot(normalize(vP),normalize(sunDir)),0.);c+=sunC*(pow(s,600.)*2.5+pow(s,12.)*.35);gl_FragColor=vec4(c,1.);}" }));
    S.add(sky); this.sky = sky;
    const sp = new Float32Array(900); for (let i = 0; i < 300; i++) { const a = rnd() * Math.PI * 2, b = rnd() * .45 + .08, R = 560; sp[i * 3] = Math.cos(a) * Math.cos(b) * R; sp[i * 3 + 1] = Math.sin(b) * R; sp[i * 3 + 2] = Math.sin(a) * Math.cos(b) * R; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); S.add(this.stars);
    /* الإضاءة */
    this.hemi = new THREE.HemisphereLight(0xcfe3ff, 0xa88a5c, 1.15); S.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xfff0d0, 3.2); sun.castShadow = !!Q.sh; S.add(sun); S.add(sun.target);
    if (Q.sh) { sun.shadow.mapSize.set(Q.sh, Q.sh); const sc = sun.shadow.camera; sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42; sc.near = 1; sc.far = 220; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; }
    this.moon = new THREE.DirectionalLight(0x9bb4ff, 0); S.add(this.moon);
    /* الأرض */
    const st = sandTextures();
    const gg = new THREE.PlaneGeometry(700, 700, 120, 120); gg.rotateX(-Math.PI / 2);
    const gp = gg.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), d = Math.hypot(x, z); if (d > 55) gp.setY(i, (Math.sin(x * .03) * Math.cos(z * .025) * 3 + Math.sin(x * .011 + z * .017) * 5) * clamp((d - 55) / 120, 0, 1)); }
    gg.computeVertexNormals();
    this.ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: st.map, normalMap: st.normal, normalScale: new THREE.Vector2(.8, .8), roughness: .96, metalness: 0 }));
    this.ground.receiveShadow = true; S.add(this.ground);
    /* أرض الموقع المسوّاة (تبين بمرحلة التجهيز) */
    this.pad = new THREE.Mesh(new THREE.PlaneGeometry(42, 44), new THREE.MeshStandardMaterial({ color: 0xb08c5e, roughness: 1, transparent: true, opacity: 0, map: st.map, normalMap: st.normal }));
    this.pad.rotation.x = -Math.PI / 2; this.pad.position.set(0, .03, -3); this.pad.receiveShadow = true; S.add(this.pad);
    /* الفرات */
    const wn = waterNormal(); this.water = new THREE.Mesh(new THREE.PlaneGeometry(36, 700, 1, 1), new THREE.MeshStandardMaterial({ color: 0x2e6d8a, roughness: .12, metalness: .25, normalMap: wn, normalScale: new THREE.Vector2(.6, .6), transparent: true, opacity: .93 }));
    this.water.rotation.x = -Math.PI / 2; this.water.position.set(78, .06, 0); this.water.receiveShadow = true; S.add(this.water); this.wn = wn;
    const bank = new THREE.Mesh(new THREE.PlaneGeometry(52, 700), new THREE.MeshStandardMaterial({ color: 0x8c7a4a, roughness: 1 })); bank.rotation.x = -Math.PI / 2; bank.position.set(78, .04, 0); S.add(bank);
    /* القصب */
    const reed = new THREE.MeshStandardMaterial({ color: 0x7d8a3a, roughness: .9, side: THREE.DoubleSide }), rg = [];
    for (let i = 0; i < 260; i++) { const z = rnd() * 260 - 130, x = 58 + rnd() * 3 + (rnd() < .5 ? 0 : 37); const h = 1 + rnd() * 1.6; rg.push([new THREE.PlaneGeometry(.06, h), M4(new THREE.Vector3(x, h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * .3, rnd() * 3, rnd() * .3)))]); }
    const reeds = new THREE.Mesh(merge(rg), reed); S.add(reeds); this.reeds = reeds;
    /* النخيل (مستويين تفاصيل LOD) */
    const lt = leafTex(), leafM = new THREE.MeshStandardMaterial({ map: lt, alphaTest: .4, side: THREE.DoubleSide, roughness: .8, color: 0xdfe8c8 });
    const barkM = new THREE.MeshStandardMaterial({ color: 0x6b5034, roughness: .95 });
    const trunkHi = (() => { const L = []; for (let i = 0; i < 10; i++) { const r = .32 - i * .015; L.push([new THREE.CylinderGeometry(r, r + .05, .9, 9), M4(new THREE.Vector3(Math.sin(i * .25) * .25, i * .82 + .45, 0))]); } return merge(L); })();
    const trunkLo = new THREE.CylinderGeometry(.2, .32, 8.4, 6); trunkLo.translate(0, 4.2, 0);
    const crownHi = (() => { const L = []; for (let i = 0; i < 12; i++) { const g = new THREE.PlaneGeometry(1, 4.2, 1, 5); const p = g.attributes.position; for (let v = 0; v < p.count; v++) { const y = p.getY(v) + 2.1; p.setZ(v, -y * y * .085); } g.translate(0, 2.1, 0); g.computeVertexNormals();
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.95 - rnd() * .5, i / 12 * Math.PI * 2, 0, "YXZ")); L.push([g, M4(new THREE.Vector3(0, 0, 0), q)]); } return merge(L); })();
    const crownLo = (() => { const L = []; for (let i = 0; i < 6; i++) { const g = new THREE.PlaneGeometry(1, 3.8); g.translate(0, 1.9, 0); L.push([g, M4(null, new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.2, i / 6 * Math.PI * 2, 0, "YXZ")))]); } return merge(L); })();
    this.palms = [];
    const spots = []; for (let i = 0; i < Q.palms; i++) { const z = rnd() * 200 - 100, x = rnd() < .75 ? 50 + rnd() * 16 : (rnd() < .5 ? -1 : 1) * (36 + rnd() * 40); if (Math.hypot(x, z) > 30) spots.push([x, z]); }
    spots.forEach(([x, z]) => { const lod = new THREE.LOD(), s = .85 + rnd() * .45;
      const hi = new THREE.Group(); const tr = new THREE.Mesh(trunkHi, barkM); tr.castShadow = true; hi.add(tr); const cr = new THREE.Mesh(crownHi, leafM); cr.position.set(Math.sin(2.5) * .25, 8.4, 0); cr.castShadow = true; hi.add(cr);
      const lo = new THREE.Group(); lo.add(new THREE.Mesh(trunkLo, barkM)); const c2 = new THREE.Mesh(crownLo, leafM); c2.position.y = 8.4; lo.add(c2);
      lod.addLevel(hi, 0); lod.addLevel(lo, Q.lod); lod.position.set(x, 0, z); lod.scale.setScalar(s); lod.rotation.y = rnd() * 6; S.add(lod); this.palms.push({ lod, cr, c2, ph: rnd() * 6 }); });
    /* بيوت طين سومرية بعيدة */
    const mud = new THREE.MeshStandardMaterial({ color: 0xb48a5a, roughness: 1 }), hs = [];
    for (let i = 0; i < 16; i++) { const a = -2.2 + rnd() * 1.6, d = 52 + rnd() * 30, w = 3 + rnd() * 3, h = 2 + rnd() * 1.4; hs.push([new THREE.BoxGeometry(w, h, w * .8), M4(new THREE.Vector3(Math.cos(a) * d - 20, h / 2, Math.sin(a) * d), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 3, 0)))]); }
    const houses = new THREE.Mesh(merge(hs), mud); houses.castShadow = houses.receiveShadow = true; S.add(houses);
    /* الغيوم */
    const ct = cloudTex(); this.clouds = [];
    for (let i = 0; i < 9; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, opacity: .8, depthWrite: false, fog: false })); m.scale.set(80 + rnd() * 60, 30 + rnd() * 18, 1); m.position.set(rnd() * 600 - 300, 90 + rnd() * 60, rnd() * 600 - 300); S.add(m); this.clouds.push(m); }
  }
  /* ---------- موقع البناء والزقورة ---------- */
  building() {
    const S = this.scene, bt = brickTextures(); this.bt = bt;
    this.blockMat = new THREE.MeshStandardMaterial({ map: bt.map, normalMap: bt.normal, normalScale: new THREE.Vector2(.5, .5), roughness: .93, metalness: 0, color: 0xffffff });
    /* إسقاط عالمي للخامة: الطابوق يكمل بين الكتل بدون فواصل (مثل الجدار الحقيقي) */
    this.blockMat.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
        { vec4 wp = modelMatrix * instanceMatrix * vec4(position,1.0); vec3 an = abs(normalize(mat3(modelMatrix*instanceMatrix)*normal));
          vec2 wuv = an.x > .5 ? vec2(wp.z, wp.y) : (an.z > .5 ? vec2(wp.x, wp.y) : vec2(wp.x, wp.z)); wuv *= vec2(.5,.5);
          #ifdef USE_MAP
          vMapUv = wuv;
          #endif
          #ifdef USE_NORMALMAP
          vNormalMapUv = wuv;
          #endif
        }`);
    };
    this.B = layout(); const N = this.N = this.B.length; this.tierTop = [0, 0, 0];
    const mesh = this.blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.blockMat, N);
    mesh.castShadow = mesh.receiveShadow = true; mesh.count = 0;
    const m = new THREE.Matrix4(), col = new THREE.Color();
    this.B.forEach((b, i) => { m.compose(new THREE.Vector3(b.x, b.y, b.z), new THREE.Quaternion(), new THREE.Vector3(b.sx, b.sy, b.sz)); mesh.setMatrixAt(i, m);
      /* تظليل محيطي (AO) مخبوز: الطبقات القريبة من القاعدة أغمق */
      const tier = TIERS[b.t], ao = b.k === "found" ? .72 : tier ? .82 + clamp(b.c / tier.h, 0, 1) * .18 : .95, v = .9 + rnd() * .16;
      col.setRGB(ao * v * (b.k === "found" ? .85 : 1), ao * v * (b.k === "found" ? .82 : .97), ao * v * (b.k === "found" ? .78 : .93)); mesh.setColorAt(i, col); });
    S.add(mesh);
    /* أوتاد وحبال التخطيط */
    const stakeM = new THREE.MeshStandardMaterial({ color: 0x6d4c2c, roughness: .9 }), ropeM = new THREE.LineBasicMaterial({ color: 0xe8dcc0 });
    this.survey = new THREE.Group(); const T = TIERS[0], cs = [[-T.w / 2 - .5, -T.d / 2 - .5], [T.w / 2 + .5, -T.d / 2 - .5], [T.w / 2 + .5, T.d / 2 + .5], [-T.w / 2 - .5, T.d / 2 + .5]];
    cs.forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), stakeM); s.position.set(x, .5, z); s.castShadow = true; this.survey.add(s); });
    const rp = cs.concat([cs[0]]).map(([x, z]) => new THREE.Vector3(x, .9, z)); this.survey.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(rp), ropeM)); S.add(this.survey);
    /* أكوام الطابوق، حوض الطين، الفرن */
    this.yard = new THREE.Group(); S.add(this.yard);
    const pileM = new THREE.MeshStandardMaterial({ map: bt.map, normalMap: bt.normal, roughness: .93, color: 0xf0e0cc });
    this.piles = [];
    [[-20, -22], [17, -22], [-23, 6]].forEach(([x, z], pi) => { const g = new THREE.Group(); g.position.set(x, 0, z);
      for (let l = 0; l < 4; l++) for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const bk = new THREE.Mesh(new THREE.BoxGeometry(.95, .3, .5), pileM); bk.position.set((a - 1) * 1 + (l % 2) * .1, .15 + l * .31, (b - .5) * .55); bk.rotation.y = (l % 2) * .05; bk.castShadow = bk.receiveShadow = true; g.add(bk); }
      this.yard.add(g); this.piles.push(new THREE.Vector3(x + 1.2, 0, z + (z < 0 ? 1.4 : -1.4))); });
    const trough = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, 1.2), new THREE.MeshStandardMaterial({ color: 0x5e4426, roughness: .9 })); trough.position.set(-14, .25, -24); trough.castShadow = true; this.yard.add(trough);
    const mudIn = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1), new THREE.MeshStandardMaterial({ color: 0x4d3620, roughness: .35 })); mudIn.rotation.x = -Math.PI / 2; mudIn.position.set(-14, .46, -24); this.yard.add(mudIn);
    const kiln = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.1, 2.6, 16), new THREE.MeshStandardMaterial({ color: 0x7a5434, roughness: .95 })); kiln.position.set(-26, 1.3, -16); kiln.castShadow = kiln.receiveShadow = true; this.yard.add(kiln);
    this.kilnFire = new THREE.PointLight(0xff8a3a, 0, 8); this.kilnFire.position.set(-26, 1, -17.8); this.yard.add(this.kilnFire);
    this.smokeSrc = new THREE.Vector3(-26, 2.8, -16);
    /* السقالات (خشب) تتحرك ويا الطبقة الحالية */
    const poleM = new THREE.MeshStandardMaterial({ color: 0x8a6a40, roughness: .9 }); this.scaf = new THREE.Group(); S.add(this.scaf);
    const pg = new THREE.CylinderGeometry(.06, .06, 1, 6);
    this.scafPoles = []; for (let i = 0; i < 28; i++) { const p = new THREE.Mesh(pg, poleM); p.castShadow = true; this.scaf.add(p); this.scafPoles.push(p); }
    this.ladderGeo = (() => { const L = []; [-.25, .25].forEach(x => L.push([new THREE.CylinderGeometry(.035, .035, 1, 6), M4(new THREE.Vector3(x, .5, 0))])); for (let i = 0; i < 4; i++) L.push([new THREE.CylinderGeometry(.025, .025, .5, 5), M4(new THREE.Vector3(0, i * .25 + .12, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)))]); return merge(L); })();
    this.poleM = poleM;
    /* التشطيبات: المشاعل، زخرفة زرقاء بالمعبد، باب */
    this.fin = new THREE.Group(); S.add(this.fin);
    const top3 = TIERS[2].y + TIERS[2].h, z3 = TIERS[2].z;
    const glaze = new THREE.Mesh(new THREE.BoxGeometry(6.5, .35, 4.7), new THREE.MeshStandardMaterial({ color: 0x2f6aa3, roughness: .25, metalness: .1 })); glaze.position.set(0, top3 + 2.75, z3); glaze.castShadow = true; this.fin.add(glaze); this.glaze = glaze;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2, .12), new THREE.MeshStandardMaterial({ color: 0x4a2f18, roughness: .7 })); door.position.set(0, top3 + 1, z3 - 2.15); this.fin.add(door); this.door = door;
    this.torches = []; const fm = new THREE.MeshBasicMaterial({ color: 0xffb347 }), sm = new THREE.MeshStandardMaterial({ color: 0x3a2a18 });
    [[-2.2, TIERS[0].y + TIERS[0].h, -TIERS[0].d / 2 + .6], [2.2, TIERS[0].y + TIERS[0].h, -TIERS[0].d / 2 + .6], [-1.6, top3, z3 - 2.6], [1.6, top3, z3 - 2.6]].forEach(([x, y, z]) => {
      const g = new THREE.Group(); g.position.set(x, y, z); const st = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 1.4, 6), sm); st.position.y = .7; g.add(st);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), fm); fl.position.y = 1.5; fl.scale.y = 1.6; g.add(fl);
      let L = null; if (this.Q.lights) { L = new THREE.PointLight(0xff9a40, 0, 14, 1.6); L.position.y = 1.6; g.add(L); }
      this.fin.add(g); this.torches.push({ g, fl, L }); });
    /* ظلال تماس تحت كل مصطبة (AO أرضي) */
    const blobTex = spriteTex("rgba(0,0,0,.55)", "rgba(0,0,0,0)");
    this.aoPads = TIERS.map((T, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(T.w + 6, T.d + 6), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0, depthWrite: false })); p.rotation.x = -Math.PI / 2; p.position.set(0, T.y + .02, T.z); S.add(p); return p; });
    this.blobTex = blobTex;
    /* الجزيئات: غبار ودخان + شظايا بفيزياء بسيطة */
    const PN = this.Q.parts; this.pN = PN; this.pPos = new Float32Array(PN * 3); this.pVel = new Float32Array(PN * 3); this.pLife = new Float32Array(PN); this.pMax = new Float32Array(PN); this.pSize = new Float32Array(PN); this.pCol = new Float32Array(PN * 3); this.pKind = new Uint8Array(PN);
    const pg2 = new THREE.BufferGeometry(); pg2.setAttribute("position", new THREE.BufferAttribute(this.pPos, 3)); pg2.setAttribute("size", new THREE.BufferAttribute(this.pSize, 1)); pg2.setAttribute("col", new THREE.BufferAttribute(this.pCol, 3)); this.pAlpha = new Float32Array(PN); pg2.setAttribute("alpha", new THREE.BufferAttribute(this.pAlpha, 1));
    this.pGeo = pg2; const spr = spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)");
    this.points = new THREE.Points(pg2, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: spr }, scale: { value: innerHeight * .6 } },
      vertexShader: "attribute float size;attribute float alpha;attribute vec3 col;varying float vA;varying vec3 vC;uniform float scale;void main(){vA=alpha;vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*scale/-mv.z;gl_Position=projectionMatrix*mv;}",
      fragmentShader: "uniform sampler2D map;varying float vA;varying vec3 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC,t.a*vA);}" }));
    this.points.frustumCulled = false; S.add(this.points);
    const DN = 60; this.chips = new THREE.InstancedMesh(new THREE.BoxGeometry(.08, .06, .07), new THREE.MeshStandardMaterial({ color: 0xa27a50, roughness: .95 }), DN); this.chips.castShadow = true; this.chips.count = DN;
    this.chipD = Array.from({ length: DN }, () => ({ p: new THREE.Vector3(0, -10, 0), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3(), life: 0 })); this.chipI = 0; S.add(this.chips);
    /* خامات العامل */
    this.wMats = { cloth: new THREE.MeshStandardMaterial({ map: clothTex("#d9ccb0", "#b9a98a"), roughness: .95 }), belt: new THREE.MeshStandardMaterial({ color: 0x6a4424, roughness: .8 }), band: new THREE.MeshStandardMaterial({ color: 0x9c3b28, roughness: .8 }),
      beard: new THREE.MeshStandardMaterial({ color: 0x1d1510, roughness: 1 }), eye: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: .3 }), sandal: new THREE.MeshStandardMaterial({ color: 0x5a3c22, roughness: .9 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x7c5a34, roughness: .8 }), reed: new THREE.MeshStandardMaterial({ color: 0xb59a5a, roughness: .95 }), brickOne: new THREE.MeshStandardMaterial({ map: bt.map, roughness: .92 }),
      blob: new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: .8 }) };
    this.workers = []; this.fx = [];
    this.siteEntry = new THREE.Vector3(-30, 0, -36);
  }
  /* ---------- التقدم ---------- */
  frac() { return clamp(this.API.prog(this.k) / this.API.need, 0, 1); }
  target() { const f = this.frac(); return Math.floor(this.N * clamp((f - .03) / .9, 0, 1)); }
  applyShown(force) {
    const f = this.frac(); this.blocks.count = this.shown;
    const prep = clamp(f / .03, 0, 1); this.pad.material.opacity = prep * .9; this.survey.visible = f < .2; this.survey.children.forEach((c, i) => c.visible = prep > i / 6);
    this.yard.visible = f > .005 && f < 1; this.piles.forEach((p, i) => { });
    const fin = clamp((f - .93) / .07, 0, 1);
    const raw = new THREE.Color(0xffffff), done = new THREE.Color(0xf1d6b6); this.blockMat.color.copy(raw).lerp(done, clamp(fin / .45, 0, 1));
    this.glaze.visible = fin > .45; this.door.visible = fin > .55; this.torches.forEach((t, i) => t.g.visible = fin > .7 + i * .05);
    this.tops(); this.aoPads.forEach((p, i) => { p.material.opacity = this.tierTop[i] ? .45 : 0; });
    this.scaf.visible = f > .03 && f < .985; if (this.scaf.visible) this.placeScaffold();
    if (force && f >= 1 && !this.API.celebrated(this.k)) setTimeout(() => this.celebrate(), 1200);
  }
  curBlock() { return this.B[Math.min(this.N - 1, Math.max(0, this.shown))]; }
  placeScaffold() {
    const b = this.curBlock(), T = TIERS[Math.max(0, Math.min(2, b.t))], h = b.y + .6, w = T.w + 1.4, d = T.d + 1.4;
    const pts = []; for (let i = 0; i < 7; i++) { pts.push([-w / 2 + i * w / 6, T.z - d / 2]); pts.push([-w / 2 + i * w / 6, T.z + d / 2]); } for (let j = 1; j < 7; j++) { pts.push([-w / 2, T.z - d / 2 + j * d / 7]); pts.push([w / 2, T.z - d / 2 + j * d / 7]); }
    this.scafPoles.forEach((p, i) => { const q = pts[i]; if (!q) { p.visible = false; return; } p.visible = true; p.scale.y = h + .8; p.position.set(q[0], (h + .8) / 2, q[1]); });
  }
  /* ---------- العمال ---------- */
  syncWorkers(first) {
    const jobs = this.API.jobs(this.k), want = []; jobs.forEach(j => { for (let i = 0; i < j.n; i++) want.push({ job: j, slot: i }); });
    want.splice(6);
    /* العمال اللي خلص وقتهم: يلمّون أدواتهم ويطلعون */
    this.workers.forEach(w => { if (!w.leaving && !want.some(x => x.job.s === w.job.s && x.slot === w.slot)) this.leave(w); });
    want.forEach((x, i) => { if (!this.workers.some(w => !w.leaving && w.job.s === x.job.s && w.slot === x.slot)) this.spawn(x.job, x.slot, first, this.workers.length); });
  }
  spawn(job, slot, first, idx) {
    const W = makeWorker(idx + slot, this.wMats); this.scene.add(W.root);
    const w = { ...W, job, slot, st: "idle", t: 0, pos: new THREE.Vector3(), yaw: Math.PI, P0: null, mixT: 1, task: "يوصل للموقع", stepT: 0, seq: [], stack: [], y: 0 };
    w.ladder = new THREE.Mesh(this.ladderGeo, this.poleM); w.ladder.visible = false; w.ladder.castShadow = true; this.scene.add(w.ladder);
    const pile = this.piles[(idx + slot) % this.piles.length];
    if (first) { w.pos.set(pile.x + slot * .9, 0, pile.z + .5); this.cycle(w); }
    else { w.pos.copy(this.siteEntry).add(new THREE.Vector3(slot * 1.2, 0, 0)); w.seq = [{ a: "move", to: pile, anim: "walkTool", task: "جاي ماشي للموقع" }]; w.after2 = () => this.cycle(w); }
    w.root.position.copy(w.pos); this.workers.push(w); this.step(w);
  }
  pileOf(w) { return this.piles[(this.workers.indexOf(w) + w.slot) % this.piles.length]; }
  /* دورة شغل كاملة: ياخذ طابوق ← يصعد المصاطب بالسلالم ← يرصف ويدق ← يرتاح ← ينزل ← يرجع للكومة */
  cycle(w) {
    if (w.leaving) return;
    if (this.frac() >= 1) { w.seq = [{ a: "pose", st: "cheer", dur: 9e9, task: "يحتفل بالإنجاز!" }]; return; }
    const b = this.curBlock(), fy = b.k === "found" || (b.k === "stair" && b.t === 0) ? 0 : b.y - b.sy / 2, big = rnd() < .45, anim = big ? "basket" : "carry";
    const S = [{ a: "pose", st: "pick", dur: 1.1, task: "ياخذ طابوق من الكومة", fn: () => { w.basket.visible = big; w.brick.visible = !big; } }];
    /* السلالم: لكل مصطبة لازم يصعدها يحط سلّم على حافتها */
    let yb = 0; const tgtXZ = new THREE.Vector3(b.x, 0, b.z), hops = [];
    for (let L = 0; L < 3; L++) { const T = TIERS[L]; if (fy <= T.y - .01) break; const yt = Math.min(fy, T.y + T.h); if (yt - yb < .3) { yb = yt; continue; }
      const hx = T.w / 2 + .45, z0 = T.z - T.d / 2 - .45, z1 = T.z + T.d / 2 + .45, c = [[Math.abs(tgtXZ.x - hx), 0], [Math.abs(tgtXZ.x + hx), 1], [Math.abs(tgtXZ.z - z0), 2], [Math.abs(tgtXZ.z - z1), 3]].sort((p, q) => p[0] - q[0])[0][1];
      const off = (this.workers.indexOf(w) % 3 - 1) * 1.6; let base, out;
      if (c === 0) { base = new THREE.Vector3(hx, 0, clamp(tgtXZ.z + off, z0 + 1, z1 - 1)); out = new THREE.Vector3(1, 0, 0); }
      else if (c === 1) { base = new THREE.Vector3(-hx, 0, clamp(tgtXZ.z + off, z0 + 1, z1 - 1)); out = new THREE.Vector3(-1, 0, 0); }
      else if (c === 2) { let x = clamp(tgtXZ.x + off, -hx + 1, hx - 1); if (L === 0 && Math.abs(x) < 2.6) x = x < 0 ? -2.8 : 2.8; base = new THREE.Vector3(x, 0, z0); out = new THREE.Vector3(0, 0, -1); }
      else { base = new THREE.Vector3(clamp(tgtXZ.x + off, -hx + 1, hx - 1), 0, z1); out = new THREE.Vector3(0, 0, 1); }
      hops.push({ base, out, y0: yb, y1: yt }); yb = yt; }
    hops.forEach(h => { S.push({ a: "move", to: h.base, anim, y: h.y0, task: w.basket.visible ? "يشيل سلة طابوق على كتفه" : "ينقل طابوقة للبناء" }); S.push({ a: "climb", h, up: true }); });
    const stand = tgtXZ.clone(); if (hops.length) { const o = hops[hops.length - 1].out; stand.addScaledVector(o, .9); } else stand.add(new THREE.Vector3(b.k === "stair" ? 0 : (b.x > 0 ? 1 : -1) * 1.1, 0, b.k === "stair" ? -1.2 : 0));
    S.push({ a: "move", to: stand, anim, y: fy, task: "ينقل الطابوق لمكانه" });
    S.push({ a: "work" });
    S.push({ a: "rest" });
    hops.slice().reverse().forEach(h => { S.push({ a: "move", to: h.base.clone().addScaledVector(h.out, -.7), anim: "walk", y: h.y1, task: "يرجع للسلّم" }); S.push({ a: "climb", h, up: false }); });
    S.push({ a: "move", to: this.pileOf(w), anim: "walk", y: 0, task: "يرجع للكومة" });
    w.seq = S; w.after2 = () => this.cycle(w);
  }
  leave(w) {
    w.leaving = true; w.brick.visible = w.basket.visible = false; const S = [{ a: "pose", st: "pick", dur: 1, task: "خلص شغله · يلمّ أدواته" }];
    w.stack.slice().reverse().forEach(h => { S.push({ a: "move", to: h.base.clone().addScaledVector(h.out, -.7), anim: "walkTool", y: h.y1, task: "ينزل" }); S.push({ a: "climb", h, up: false }); });
    S.push({ a: "move", to: this.siteEntry.clone().add(new THREE.Vector3(-8, 0, -8)), anim: "walkTool", y: 0, task: "خلص شغله · طالع من الموقع" }); S.push({ a: "gone" });
    w.seq = S; w.after2 = null; this.step(w);
  }
  setState(w, st) { w.P0 = w.cur || pose(w, "idle", 0); w.mixT = 0; w.st = st; w.t = 0; }
  /* مسار على الأرض يلف حول الزقورة بدل ما يعبر من خلالها */
  route(a, b) {
    const T = TIERS[0], hx = T.w / 2 + .3, z0 = -T.d / 2 - 11, z1 = T.d / 2 + .3, inside = p => Math.abs(p.x) < hx && p.z > z0 && p.z < z1;
    const seg = (p, q) => { for (let i = 1; i < 16; i++) { const r = p.clone().lerp(q, i / 16); if (inside(r)) return true; } return false; };
    if (!seg(a, b)) return [b.clone()];
    const m = 1.2, C = [new THREE.Vector3(-hx - m, 0, z0 - m), new THREE.Vector3(hx + m, 0, z0 - m), new THREE.Vector3(hx + m, 0, z1 + m), new THREE.Vector3(-hx - m, 0, z1 + m)];
    let best = null; C.forEach(c1 => { if (seg(a, c1)) return; if (!seg(c1, b)) { const L = a.distanceTo(c1) + c1.distanceTo(b); if (!best || L < best.L) best = { L, p: [c1, b.clone()] }; } else C.forEach(c2 => { if (c2 === c1 || seg(c1, c2) || seg(c2, b)) return; const L = a.distanceTo(c1) + c1.distanceTo(c2) + c2.distanceTo(b); if (!best || L < best.L) best = { L, p: [c1, c2, b.clone()] }; }); });
    return best ? best.p : [b.clone()];
  }
  /* تنفيذ الخطوة الجاية من التسلسل */
  step(w) {
    const x = w.seq.shift(); if (!x) { const f = w.after2; if (f) f(); if (w.seq.length) this.step(w); else if (!w.leaving) { this.setState(w, "idle"); w.dur = 1; w.after = () => this.cycle(w) || this.step(w); } return; }
    w.cmd = x; if (x.task) w.task = x.task;
    if (x.a === "move") { w.y = x.y || 0; w.path = w.y > .05 ? [x.to.clone()] : this.route(w.pos, x.to); w.walkAnim = x.anim; this.setState(w, "move"); w.pos.y = w.y; }
    else if (x.a === "climb") { const h = x.h; w.ladder.visible = true; w.ladder.position.copy(h.base).setY(h.y0); w.ladder.scale.set(1, h.y1 - h.y0 + .7, 1); w.ladder.rotation.y = Math.atan2(h.out.x, h.out.z);
      w.pos.set(h.base.x + h.out.x * .35, x.up ? h.y0 : h.y1, h.base.z + h.out.z * .35); w.yaw = Math.atan2(-h.out.x, -h.out.z) + Math.PI; w.task = x.up ? "يصعد السلّم" : "ينزل من السلّم";
      this.setState(w, "climb"); w.climb = { y0: x.up ? h.y0 : h.y1, y1: x.up ? h.y1 : h.y0, dur: Math.max(1, (h.y1 - h.y0) * .5) };
      w.after = () => { w.ladder.visible = false; if (x.up) { w.pos.addScaledVector(h.out, -.8); w.stack.push(h); } else { w.pos.addScaledVector(h.out, .5); w.stack.pop(); } this.step(w); }; }
    else if (x.a === "pose") { this.setState(w, x.st); w.dur = x.dur; w.after = () => { x.fn && x.fn(); this.step(w); }; }
    else if (x.a === "work") {
      if (this.target() > this.shown) { w.task = "يرصف طابوقة · " + phaseName(this.frac(), this.B, this.shown + 1); this.setState(w, "place"); w.dur = 1.3;
        w.after = () => { this.placeBlock(w); w.brick.visible = w.basket.visible = false; this.setState(w, "hammer"); w.task = "يدق الطابوق حتى يثبت"; w.dur = 2.4 + rnd() * 1.6; w.after = () => this.step(w); }; }
      else { w.brick.visible = w.basket.visible = false; this.setState(w, "hammer"); w.task = "يسوي الطين ويدق الطبقة"; w.dur = 3 + rnd() * 3; w.after = () => this.step(w); } }
    else if (x.a === "rest") { const r = rnd();
      if (r < .22) { this.setState(w, "wipe"); w.task = "يمسح عرقه"; w.dur = 2.2; w.after = () => this.step(w); }
      else if (r < .34) { this.setState(w, "sit"); w.task = "ياخذ استراحة قصيرة"; w.dur = 5 + rnd() * 3; w.after = () => this.step(w); }
      else this.step(w); }
    else if (x.a === "gone") { this.scene.remove(w.root); this.scene.remove(w.ladder); const i = this.workers.indexOf(w); if (i >= 0) this.workers.splice(i, 1); if (this.sel === w) this.sel = null; if (this.follow === w) this.follow = null; }
  }
  placeBlock(w) {
    if (this.shown >= this.target()) return; const b = this.B[this.shown]; this.shown++; this.blocks.count = this.shown; this.pop = { i: this.shown - 1, t: 0 };
    const p = new THREE.Vector3(b.x, b.y, b.z); this.dust(p, 14, .9); this.debris(p, 5);
    this.snd.thud(this.vol(p)); if (b.k === "wall" && b.t < 3) this.tierTop[b.t] = Math.max(this.tierTop[b.t], b.y + b.sy / 2); if (this.shown % 12 === 0) this.applyShown(); this.hudUpdate();
  }
  /* ---------- مؤثرات ---------- */
  emit(p, v, life, size, col, kind) { const N = this.pN; let i = -1; for (let n = 0; n < N; n++) { const j = (this.pi = ((this.pi || 0) + 1) % N); if (this.pLife[j] <= 0) { i = j; break; } } if (i < 0) return;
    this.pPos.set([p.x, p.y, p.z], i * 3); this.pVel.set([v.x, v.y, v.z], i * 3); this.pLife[i] = this.pMax[i] = life; this.pSize[i] = size; this.pCol.set([col.r, col.g, col.b], i * 3); this.pKind[i] = kind || 0; }
  dust(p, n, s) { const c = new THREE.Color(0xd8bf94); for (let i = 0; i < n; i++) this.emit(p.clone().add(new THREE.Vector3((rnd() - .5) * s, rnd() * .3, (rnd() - .5) * s)), new THREE.Vector3((rnd() - .5) * 1.2, .4 + rnd() * .9, (rnd() - .5) * 1.2), 1.4 + rnd(), .7 + rnd() * .8, c, 0); }
  debris(p, n) { for (let i = 0; i < n; i++) { const d = this.chipD[this.chipI = (this.chipI + 1) % this.chipD.length]; d.p.copy(p).add(new THREE.Vector3(0, .4, 0)); d.v.set((rnd() - .5) * 3, 1.5 + rnd() * 2, (rnd() - .5) * 3); d.w.set(rnd() * 9, rnd() * 9, rnd() * 9); d.life = 2.5; } }
  vol(p) { return clamp(1.4 - this.cam.position.distanceTo(p) / 70, .05, 1); }
  /* ---------- اللمس على عامل ---------- */
  pick(x, y) {
    const v = new THREE.Vector2(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); this.ray.setFromCamera(v, this.cam);
    const hits = this.ray.intersectObjects(this.workers.map(w => w.hit), false);
    if (hits.length) { const w = this.workers.find(w => w.hit === hits[0].object); this.sel = w; this.follow = w; this.userT = 0; this.tipDraw(); }
    else { this.sel = null; this.el.querySelector("#z3tip").classList.remove("on"); }
  }
  tipDraw() {
    const w = this.sel, tip = this.el.querySelector("#z3tip"); if (!w || !this.workers.includes(w)) { tip.classList.remove("on"); return; }
    const left = Math.max(0, w.job.end - this.API.now()), pc = Math.floor(this.frac() * 100);
    tip.innerHTML = `<b>العامل ${AR(this.workers.indexOf(w) + 1)}</b><span>${w.task}</span><div><i>باقي ${fmtT(left)}</i><i>الإنجاز ${AR(pc)}٪</i></div>`; tip.classList.add("on");
  }
  /* ---------- الحلقة ---------- */
  loop(now) {
    this.raf = requestAnimationFrame(this.loop); if (document.hidden) return;
    const minDt = 1000 / this.Q.fps - 2; if (now - this.last < minDt) return;
    const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    if (!this.ready) { this.ready = 1; const l = this.el.querySelector("#z3load"); if (l) l.classList.add("off"); }
    this.dayNight(dt); this.animWorld(dt); this.animWorkers(dt); this.animFx(dt);
    if (this.cine) this.cineStep(dt);
    else {
      if (this.follow && this.workers.includes(this.follow)) { const p = this.follow.root.position; this.ctl.target.lerp(new THREE.Vector3(p.x, p.y + 1.2, p.z), .06); const dir = this.cam.position.clone().sub(this.ctl.target), L = dir.length(); dir.y = Math.max(dir.y, L * .55); dir.setLength(clamp(L, 7, 11)); this.cam.position.lerp(this.ctl.target.clone().add(dir), .05); }
      else if (!this.userT || now - this.userT > 12000) { const a = .035 * dt, c = this.ctl.target, p = this.cam.position.clone().sub(c); p.applyAxisAngle(new THREE.Vector3(0, 1, 0), a); this.cam.position.copy(c).add(p); }
      this.ctl.update();
    }
    if ((this.tHud = (this.tHud || 0) + dt) > 1) { this.tHud = 0; const tg = this.target(); if (tg - this.shown > 6) { this.shown = tg - 2; this.applyShown(); } this.hudUpdate(); this.tipDraw(); if (this.frac() >= 1 && !this.celebDone && !this.API.celebrated(this.k)) this.celebrate(); }
    if (this.pop) { this.pop.t += dt; const k = clamp(this.pop.t / .35, 0, 1), b = this.B[this.pop.i], m = new THREE.Matrix4(); m.compose(new THREE.Vector3(b.x, b.y - b.sy / 2 + b.sy * ease(k) / 2 + (1 - k) * .4, b.z), new THREE.Quaternion(), new THREE.Vector3(b.sx, b.sy * Math.max(.05, ease(k)), b.sz)); this.blocks.setMatrixAt(this.pop.i, m); this.blocks.instanceMatrix.needsUpdate = true; if (k >= 1) this.pop = null; }
    this.r.render(this.scene, this.cam);
  }
  dayNight(dt) {
    const P = 240, a = ((this.t + 40) / P) * Math.PI * 2, sy = Math.sin(a), sx = Math.cos(a), day = clamp(sy * 3 + .35, 0, 1), dusk = clamp(1 - Math.abs(sy) * 4, 0, 1);
    const sd = new THREE.Vector3(sx * 70, Math.max(sy, -.3) * 80, -40); this.sun.position.copy(sd); this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = 3.4 * day; this.sun.color.setHSL(.1, .7 - day * .25, .7 + day * .2 - dusk * .1); this.moon.position.set(-sx * 70, Math.max(-sy, .2) * 80, 30); this.moon.intensity = (1 - day) * .55;
    this.hemi.intensity = .25 + day * .95; this.skyU.sunDir.value.copy(sd).normalize();
    const top = new THREE.Color(0x0b1330).lerp(new THREE.Color(0x4f86c6), day), bot = new THREE.Color(0x1d2236).lerp(new THREE.Color(0xf2dcb0), day).lerp(new THREE.Color(0xf08a4a), dusk * .55);
    this.skyU.top.value.copy(top); this.skyU.bot.value.copy(bot); this.scene.fog.color.copy(bot); this.stars.material.opacity = clamp(1 - day * 2, 0, 1) * .9;
    this.r.toneMappingExposure = .75 + day * .35; const night = 1 - day;
    this.torches.forEach((t, i) => { const fl = .85 + Math.sin(this.t * 12 + i) * .1 + Math.sin(this.t * 7.3 + i * 2) * .06; t.fl.scale.set(fl, 1.6 * fl, fl); if (t.L) t.L.intensity = t.g.visible ? (night * 22 + 3) * fl : 0; });
    this.kilnFire.intensity = this.yard.visible ? (5 + night * 18) * (.9 + Math.sin(this.t * 9) * .1) : 0;
    this.night = night;
  }
  animWorld(dt) {
    this.wn.offset.x += dt * .012; this.wn.offset.y += dt * .03;
    this.palms.forEach(p => { const s = Math.sin(this.t * 1.1 + p.ph) * .035; p.cr.rotation.z = s; p.cr.rotation.x = s * .6; p.c2.rotation.z = s; });
    this.clouds.forEach((c, i) => { c.position.x += dt * (1.5 + i * .2); if (c.position.x > 320) c.position.x = -320; c.material.opacity = .25 + (1 - this.night) * .55; });
    if (this.yard.visible && rnd() < dt * 3) this.emit(this.smokeSrc.clone().add(new THREE.Vector3(rnd() - .5, 0, rnd() - .5)), new THREE.Vector3(.3 + rnd() * .2, 1 + rnd() * .6, .1), 4 + rnd() * 2, 1.5 + rnd(), new THREE.Color(.42, .4, .38), 1);
    if (rnd() < dt * .08) { if (this.night > .6) this.snd.cricket(); else this.snd.bird(); }
  }
  animWorkers(dt) {
    this.workers.slice().forEach(w => {
      w.t += dt; w.mixT = Math.min(1, w.mixT + dt * 4);
      let cur;
      if (w.st === "move") {
        const tgt = w.path[0]; if (!tgt) { w.pos.y = w.y; this.step(w); return; }
        const d = new THREE.Vector3(tgt.x - w.pos.x, 0, tgt.z - w.pos.z), L = d.length(), sp = (w.walkAnim === "walk" || w.walkAnim === "walkTool" ? 1.45 : 1.05) * (w.leaving ? 1.15 : 1);
        if (L < .08) { w.path.shift(); } else { d.normalize(); w.pos.addScaledVector(d, Math.min(L, sp * dt)); const ty = Math.atan2(d.x, d.z) + Math.PI; let dy = ty - w.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); w.yaw += dy * Math.min(1, dt * 8); }
        w.pos.y = w.y || 0; cur = pose(w, w.walkAnim, w.t);
        w.stepT += dt; if (w.stepT > .42) { w.stepT = 0; this.snd.step(this.vol(w.pos) * .6); if (rnd() < .3) this.emit(w.pos.clone().add(new THREE.Vector3(0, .05, 0)), new THREE.Vector3(0, .2, 0), .8, .35, new THREE.Color(0xd9c29a), 0); }
      } else if (w.st === "climb") {
        const c = w.climb, k = clamp(w.t / c.dur, 0, 1); w.pos.y = lerp(c.y0, c.y1, k); cur = pose(w, "climb", w.t); if (k >= 1) { const a = w.after; w.after = null; a && a(); }
      } else {
        cur = pose(w, w.st, w.t);
        if (w.st === "hammer") { const cyc = (w.t * 1.5) % 1; if (cyc < (w.lastCyc || 0)) { this.snd.hammer(this.vol(w.pos)); const hp = new THREE.Vector3(); w.mallet.getWorldPosition(hp); this.dust(hp, 4, .3); if (rnd() < .5) this.debris(hp, 2); } w.lastCyc = cyc; }
        if (w.dur !== undefined && w.t >= w.dur && w.after) { const a = w.after; w.after = null; w.dur = undefined; a(); }
      }
      w.cur = cur; applyPose(w, w.P0 && w.mixT < 1 ? w.P0 : cur, cur, w.mixT < 1 ? ease(w.mixT) : 1);
      w.root.position.copy(w.pos); w.root.rotation.y = w.yaw;
      w.root.children.forEach(c => { if (c.geometry && c.geometry.type === "CircleGeometry") c.visible = w.pos.y < .1; });
    });
  }
  animFx(dt) {
    const N = this.pN; for (let i = 0; i < N; i++) { if (this.pLife[i] <= 0) { this.pAlpha[i] = 0; continue; } this.pLife[i] -= dt; const k = this.pLife[i] / this.pMax[i];
      this.pVel[i * 3 + 1] -= (this.pKind[i] === 2 ? 3.5 : 0) * dt; for (let a = 0; a < 3; a++) this.pPos[i * 3 + a] += this.pVel[i * 3 + a] * dt; if (this.pKind[i] !== 2) { this.pVel[i * 3] *= .98; this.pVel[i * 3 + 2] *= .98; this.pVel[i * 3 + 1] *= .97; }
      this.pAlpha[i] = this.pKind[i] === 1 ? Math.sin(k * Math.PI) * .35 : this.pKind[i] === 2 ? k : Math.sin(k * Math.PI) * .45; if (this.pKind[i] !== 2) this.pSize[i] += dt * (this.pKind[i] === 1 ? 1.6 : .9); }
    this.pGeo.attributes.position.needsUpdate = this.pGeo.attributes.alpha.needsUpdate = this.pGeo.attributes.size.needsUpdate = this.pGeo.attributes.col.needsUpdate = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(); let any = false;
    this.chipD.forEach((d, i) => { if (d.life <= 0) return; any = true; d.life -= dt; d.v.y -= 9.8 * dt; d.p.addScaledVector(d.v, dt); const fl = this.floorAt(d.p);
      if (d.p.y < fl) { d.p.y = fl; d.v.y *= -.35; d.v.x *= .6; d.v.z *= .6; d.w.multiplyScalar(.5); }
      d.r.x += d.w.x * dt; d.r.y += d.w.y * dt; d.r.z += d.w.z * dt; q.setFromEuler(d.r); m.compose(d.life > 0 ? d.p : new THREE.Vector3(0, -50, 0), q, new THREE.Vector3(1, 1, 1)); this.chips.setMatrixAt(i, m); });
    if (any || this.chipsWas) this.chips.instanceMatrix.needsUpdate = true; this.chipsWas = any;
  }
  floorAt(p) { for (let i = TIERS.length - 1; i >= 0; i--) { const T = TIERS[i]; if (Math.abs(p.x) < T.w / 2 && Math.abs(p.z - T.z) < T.d / 2 && this.tierTop[i]) return this.tierTop[i]; } return 0.03; }
  tops() { this.tierTop = [0, 0, 0]; for (let i = 0; i < this.shown; i++) { const b = this.B[i]; if (b.t >= 0 && b.t < 3 && b.k === "wall") this.tierTop[b.t] = Math.max(this.tierTop[b.t], b.y + b.sy / 2); } }
  /* ---------- الاحتفال السينمائي ---------- */
  celebrate() {
    if (this.celebDone) return; this.celebDone = true; this.API.celebrated(this.k, true); this.snd.start(); this.snd.fanfare(); this.cine = { t: 0 };
    const jobs = this.workers.length; if (!jobs) for (let i = 0; i < 4; i++) { const W = makeWorker(i, this.wMats); this.scene.add(W.root); const w = { ...W, job: { s: 0, end: 0 }, slot: i, st: "cheer", t: rnd(), pos: new THREE.Vector3(-4.5 + i * 3, 0, -TIERS[0].d / 2 - 13), yaw: 0, P0: null, mixT: 1, task: "يحتفل بالإنجاز!", ladder: new THREE.Mesh(), seq: [], stack: [], y: 0, job: { s: 0, end: 0 } }; w.dur = 9e9; w.root.position.copy(w.pos); this.workers.push(w); }
    else this.workers.forEach(w => { w.brick.visible = w.basket.visible = false; w.ladder.visible = false; this.setState(w, "cheer"); w.seq = []; w.dur = 12; w.task = "يحتفل بالإنجاز!"; w.after = () => { w.seq = []; w.after2 = null; }; });
    this.el.querySelector("#z3cel").classList.add("on"); setTimeout(() => this.el && this.el.querySelector("#z3cel").classList.remove("on"), 7000);
  }
  cineStep(dt) {
    const c = this.cine; c.t += dt; const k = c.t / 12, a = k * Math.PI * 2 - 2.3, R = 60 - Math.sin(k * Math.PI) * 14, top = TIERS[2].y + TIERS[2].h;
    this.cam.position.set(Math.cos(a) * R, 14 + Math.sin(k * Math.PI) * 16, Math.sin(a) * R); this.cam.lookAt(0, top * .5, 2); this.ctl.target.set(0, top * .5, 2);
    if (rnd() < dt * 5) { const p = new THREE.Vector3((rnd() - .5) * 30, top + 6 + rnd() * 10, (rnd() - .5) * 24), col = new THREE.Color().setHSL(rnd(), .9, .6); for (let i = 0; i < 26; i++) { const v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(4 + rnd() * 3); this.emit(p, v, 1.6 + rnd() * .6, .9, col, 2); } }
    if (c.t > 12) { this.cine = null; this.userT = performance.now(); }
  }
  /* ---------- الواجهة ---------- */
  hud() { }
  hudUpdate(force) {
    const el = this.el; if (!el) return; const f = this.frac(), pc = Math.floor(f * 1000) / 10, W = this.API.wallet(), jobs = this.API.jobs(this.k);
    el.querySelector("#z3wv").textContent = this.API.hm(W); el.querySelector("#z3pc").textContent = AR(pc >= 100 ? 100 : pc.toFixed(1)) + "٪"; el.querySelector("#z3pb").style.width = (f * 100) + "%";
    el.querySelector("#z3ph").textContent = phaseName(f, this.B, this.shown);
    const bot = el.querySelector("#z3bot"), now = this.API.now();
    if (f >= 1) { bot.innerHTML = `<div class="z3card fin"><b>🏆 ${this.info.n} مكتملة</b><small>${this.info.info}</small></div>`; return; }
    if (jobs.length) {
      const nW = jobs.reduce((a, j) => a + j.n, 0), end = Math.max(...jobs.map(j => j.end)), left = end - now;
      const key = nW + "|" + jobs.length; if (force || this.botKey !== key) { this.botKey = key;
        bot.innerHTML = `<div class="z3card"><div class="z3cd"><span class="z3ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg></span><div><small>${AR(nW)} ${nW > 1 ? "عمال يشتغلون" : "عامل يشتغل"} هسه</small><b id="z3cdv"></b></div></div><div class="z3jobs">${jobs.map((j, i) => `<div><span>${j.n > 1 ? AR(j.n) + " عمال" : "عامل"} · ${this.API.hm(j.m)}</span><i id="z3j${i}"></i></div>`).join("")}</div><button type="button" class="z3more" id="z3add">+ شغّل عامل ثاني</button></div>`;
        bot.querySelector("#z3add").onclick = () => this.ask(); }
      bot.querySelector("#z3cdv").textContent = fmtT(left); jobs.forEach((j, i) => { const e = bot.querySelector("#z3j" + i); if (e) e.textContent = "باقي " + fmtT(j.end - now); });
    } else {
      const key = "idle" + (W >= 15 ? 1 : 0); if (force || this.botKey !== key) { this.botKey = key;
        bot.innerHTML = W >= 15 ? `<button type="button" class="z3go" id="z3go"><span>شغّل عامل بناء</span><small>عندك ${this.API.hm(W)} من مخزون دراستك</small></button>` : `<div class="z3card"><b>الموقع هادئ هسه</b><small>ادرس وجمّع ساعات بمخزونك، وارجع شغّل عمال يكملون الزقورة. كل دقيقة دراسة = دقيقة شغل.</small></div>`;
        const g = bot.querySelector("#z3go"); if (g) g.onclick = () => this.ask(); }
    }
  }
  /* «كم تريدني أشتغل؟» */
  ask() {
    this.snd.start(); const W = Math.floor(this.API.wallet()), room = Math.max(0, this.API.need - this.API.prog(this.k)), jobs = this.API.jobs(this.k), busy = jobs.reduce((a, j) => a + j.n, 0);
    const sh = document.createElement("div"); sh.className = "z3sh"; let mins = Math.min(60, W), n = 1, custom = false;
    const opts = [[15, "١٥ دقيقة"], [30, "نص ساعة"], [60, "ساعة"], [120, "ساعتين"]];
    const draw = () => {
      const maxN = Math.max(1, Math.min(4, 6 - busy)), cost = mins * n, ok = mins >= 1 && cost <= W && cost <= room + 1 && n <= maxN;
      sh.innerHTML = `<div class="z3sb"><div class="z3w3"><span class="z3av"><svg viewBox="0 0 48 48"><circle cx="24" cy="14" r="7"/><path d="M12 44V30a12 12 0 0 1 24 0v14"/><path d="M15 10h18"/></svg></span><div><b>كم تريدني أشتغل؟</b><small>مخزونك ${this.API.hm(W)} · كل دقيقة شغل تنخصم من مخزونك</small></div></div>
<div class="z3op">${opts.map(([m, t]) => `<button type="button" data-m="${m}" class="${!custom && mins === m ? "on" : ""}" ${m > W ? "disabled" : ""}>${t}</button>`).join("")}<button type="button" data-m="all" class="${!custom && mins === Math.floor(W / n) && ![15, 30, 60, 120].includes(mins) ? "on" : ""}" ${W < 1 ? "disabled" : ""}>كل المخزون</button><button type="button" data-m="cu" class="${custom ? "on" : ""}">مدة أخرى</button></div>
${custom ? `<div class="z3rg"><input type="range" id="z3r" min="5" max="${Math.max(5, Math.min(W, 600))}" step="5" value="${mins}"><b>${this.API.hm(mins)}</b></div>` : ""}
<div class="z3n"><span>عدد العمال</span><div><button type="button" data-n="-1">−</button><b>${AR(n)}</b><button type="button" data-n="1">+</button></div></div>
<div class="z3sum"><div><small>المدة الحقيقية</small><b>${this.API.hm(mins)}</b></div><div><small>الكلفة من مخزونك</small><b>${this.API.hm(cost)}</b></div><div><small>يخلص الساعة</small><b>${new Date(this.API.now() + mins * 60000).toLocaleTimeString("ar-IQ", { hour: "numeric", minute: "2-digit" })}</b></div></div>
${cost > W ? `<p class="z3bad">مخزونك ما يكفي. قلل المدة أو عدد العمال.</p>` : n > maxN ? `<p class="z3bad">الموقع يتحمّل ٦ عمال بنفس الوقت.</p>` : ""}
<button type="button" class="z3start" ${ok ? "" : "disabled"}>ابدأ البناء</button><button type="button" class="z3cancel">مو هسه</button></div>`;
      sh.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const v = b.dataset.m; if (v === "cu") { custom = true; mins = clamp(mins, 5, Math.max(5, W)); } else { custom = false; mins = v === "all" ? Math.max(1, Math.floor(Math.min(W, room) / n)) : +v; } draw(); });
      sh.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { n = clamp(n + +b.dataset.n, 1, 4); draw(); });
      const r = sh.querySelector("#z3r"); if (r) r.oninput = () => { mins = +r.value; sh.querySelector(".z3rg b").textContent = this.API.hm(mins); const c = sh.querySelector(".z3sum div:nth-child(2) b"); if (c) c.textContent = this.API.hm(mins * n); sh.querySelector(".z3start").disabled = !(mins * n <= W); }; if (r) r.onchange = draw;
      sh.querySelector(".z3cancel").onclick = () => sh.remove();
      sh.querySelector(".z3start").onclick = () => { const res = this.API.start(this.k, mins, n); if (res.err) { window.toast && window.toast(res.err); return; } sh.remove(); this.syncWorkers(); this.hudUpdate(true); this.follow = this.workers[this.workers.length - 1]; this.userT = 0; window.toast && window.toast("👷 العمال جايين للموقع"); };
    };
    if (W < 1) { window.toast && window.toast("مخزونك فاضي، ادرس شوية وارجع"); return; }
    if (room <= 0) { window.toast && window.toast("الزقورة مكتملة"); return; }
    draw(); sh.onclick = e => { if (e.target === sh) sh.remove(); }; this.el.appendChild(sh);
  }
  qualSheet() {
    const sh = document.createElement("div"); sh.className = "z3sh"; sh.innerHTML = `<div class="z3sb"><div class="z3w3"><div><b>جودة الرسومات</b><small>الأعلى أحلى بس تاكل بطارية أكثر</small></div></div><div class="z3op q">${Object.keys(QUAL).map(q => `<button type="button" data-q="${q}" class="${q === this.q ? "on" : ""}">${QN[q]}</button>`).join("")}</div><button type="button" class="z3cancel">سد</button></div>`;
    sh.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { try { localStorage.setItem("basma_3dq", b.dataset.q); } catch (e) { } const k = this.k, API = this.API; this.close(false, true); open(k, API, {}); });
    sh.querySelector(".z3cancel").onclick = () => sh.remove(); sh.onclick = e => { if (e.target === sh) sh.remove(); }; this.el.appendChild(sh);
  }
  close(fromPop, keepHist) {
    if (!this.el) return; cancelAnimationFrame(this.raf); document.removeEventListener("visibilitychange", this.onVis); window.removeEventListener("resize", this.onResize); window.removeEventListener("popstate", this.onPop);
    this.API.changed = null; this.snd.stop(); this.ctl.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { Object.values(m).forEach(v => { if (v && v.isTexture) v.dispose(); }); m.dispose(); }); });
    this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { }
    this.el.remove(); this.el = null; document.body.style.overflow = ""; if (CUR === this) CUR = null;
    if (!fromPop && !keepHist) { try { history.back(); } catch (e) { } }
  }
}
function fmtT(ms) { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return AR((h ? h + ":" : "") + String(m).padStart(h ? 2 : 1, "0") + ":" + String(x).padStart(2, "0")); }

const Z3CSS = `
#z3{position:fixed;inset:0;z-index:9800;background:#0b0f1a;color:#fff;font-family:var(--fb);direction:rtl;touch-action:none;user-select:none;-webkit-user-select:none}
#z3c{position:absolute;inset:0;width:100%;height:100%;display:block}
.z3top{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));inset-inline:12px;display:flex;align-items:center;gap:8px;z-index:2}
.z3b{width:42px;height:42px;flex:none;border-radius:50%;border:0;background:rgba(10,10,12,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#fff;display:grid;place-items:center}
.z3b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.z3tt{flex:1;min-width:0;padding:0 4px;text-shadow:0 1px 8px rgba(0,0,0,.6)}.z3tt b{display:block;font:700 17px var(--fd)}.z3tt small{display:block;font-size:12px;opacity:.85}
.z3wal{position:absolute;top:calc(62px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:2;display:flex;align-items:center;gap:8px;height:40px;padding:0 6px 0 14px;border-radius:99px;border:1px solid rgba(255,201,60,.35);background:rgba(10,10,12,.62);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#fff;font:600 13.5px var(--fb);white-space:nowrap}
.z3wal b{color:#FFC93C;font-family:var(--fd)}.z3wal i{font-style:normal;height:30px;padding:0 12px;border-radius:99px;background:#FFC93C;color:#1a1204;display:inline-flex;align-items:center;font:700 12.5px var(--fd)}
.z3pr{position:absolute;top:calc(110px + env(safe-area-inset-top,0px));inset-inline:16px;z-index:2;padding:10px 14px;border-radius:16px;background:rgba(10,10,12,.5);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.z3prt{display:flex;justify-content:space-between;gap:10px;font-size:12.5px}.z3prt b{font:700 14px var(--fd);color:#FFC93C}
.z3bar{height:5px;border-radius:99px;background:rgba(255,255,255,.14);margin-top:7px;overflow:hidden}.z3bar i{display:block;height:100%;background:#FFC93C;border-radius:99px;transition:width .8s}
.z3bot{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom,0px));inset-inline:14px;z-index:2}
.z3card{padding:14px 16px;border-radius:22px;background:rgba(12,12,14,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.08)}
.z3card>b{display:block;font:700 15.5px var(--fd)}.z3card>small{display:block;font-size:12.5px;opacity:.8;line-height:1.7;margin-top:4px}
.z3cd{display:flex;align-items:center;gap:12px}.z3ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(255,201,60,.16)}.z3ic svg{width:22px;height:22px;fill:none;stroke:#FFC93C;stroke-width:1.8;stroke-linecap:round}
.z3cd small{display:block;font-size:12.5px;opacity:.8}.z3cd b{display:block;font:600 28px var(--fd);letter-spacing:.5px;direction:ltr;text-align:right;font-variant-numeric:tabular-nums}
.z3jobs{margin-top:8px;display:flex;flex-direction:column;gap:4px}.z3jobs div{display:flex;justify-content:space-between;font-size:12px;opacity:.85}.z3jobs i{font-style:normal;direction:ltr}
.z3more{margin-top:10px;width:100%;height:40px;border-radius:99px;border:1px solid rgba(255,201,60,.4);background:transparent;color:#FFC93C;font:700 13.5px var(--fd)}
.z3go{width:100%;min-height:62px;border:0;border-radius:99px;background:#FFC93C;color:#1a1204;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.z3go span{font:800 17px var(--fd)}.z3go small{font-size:12px;opacity:.75}
.z3card.fin b{color:#FFC93C}
.z3tip{position:absolute;top:calc(172px + env(safe-area-inset-top,0px));inset-inline:16px;z-index:2;padding:12px 14px;border-radius:16px;background:rgba(12,12,14,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,201,60,.3);opacity:0;transform:translateY(-6px);transition:.25s;pointer-events:none}
.z3tip.on{opacity:1;transform:none}.z3tip b{display:block;font:700 14px var(--fd);color:#FFC93C}.z3tip span{display:block;font-size:13.5px;margin-top:3px}.z3tip div{display:flex;gap:8px;margin-top:8px}.z3tip i{font-style:normal;font-size:12px;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.1)}
.z3sh{position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;animation:z3f .2s}
@keyframes z3f{from{opacity:0}}
.z3sb{width:100%;max-height:88vh;overflow:auto;padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:#141416;border-top:1px solid rgba(255,255,255,.08);animation:z3u .28s cubic-bezier(.2,.8,.2,1)}
@keyframes z3u{from{transform:translateY(40px);opacity:.4}}
.z3w3{display:flex;align-items:center;gap:12px}.z3w3 b{display:block;font:700 19px var(--fd)}.z3w3 small{display:block;font-size:12.5px;opacity:.7;margin-top:2px}
.z3av{width:52px;height:52px;flex:none;border-radius:16px;display:grid;place-items:center;background:rgba(255,201,60,.14)}.z3av svg{width:30px;height:30px;fill:none;stroke:#FFC93C;stroke-width:2;stroke-linecap:round}
.z3op{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.z3op button{height:42px;padding:0 16px;border-radius:99px;border:1px solid rgba(255,255,255,.1);background:#1f1f23;color:#fff;font:600 14px var(--fd)}
.z3op button.on{background:#FFC93C;color:#1a1204;border-color:transparent}.z3op button:disabled{opacity:.35}.z3op.q button{flex:1}
.z3rg{display:flex;align-items:center;gap:12px;margin-top:14px}.z3rg input{flex:1;accent-color:#FFC93C}.z3rg b{font:700 15px var(--fd);min-width:64px;text-align:center}
.z3n{display:flex;align-items:center;justify-content:space-between;margin-top:16px;padding:10px 14px;border-radius:16px;background:#1b1b1f}.z3n div{display:flex;align-items:center;gap:14px}
.z3n button{width:36px;height:36px;border-radius:50%;border:0;background:#2a2a30;color:#fff;font-size:20px}.z3n b{font:700 18px var(--fd);min-width:20px;text-align:center}
.z3sum{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;border-radius:16px;background:#1b1b1f;overflow:hidden}.z3sum div{padding:10px 6px;text-align:center}.z3sum div+div{border-inline-start:1px solid rgba(255,255,255,.07)}
.z3sum small{display:block;font-size:11px;opacity:.65}.z3sum b{display:block;font:700 15px var(--fd);margin-top:2px}
.z3bad{color:#ff8a80;font-size:13px;margin:10px 0 0;text-align:center}
.z3start{width:100%;height:56px;margin-top:16px;border:0;border-radius:99px;background:#FFC93C;color:#1a1204;font:800 17px var(--fd)}.z3start:disabled{opacity:.4}
.z3cancel{width:100%;height:44px;margin-top:6px;border:0;background:transparent;color:rgba(255,255,255,.65);font:600 14px var(--fd)}
.z3cel{position:absolute;top:38%;left:50%;transform:translate(-50%,-50%) scale(.9);z-index:3;text-align:center;opacity:0;transition:.6s;pointer-events:none;text-shadow:0 2px 20px rgba(0,0,0,.7)}
.z3cel.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.z3cel b{display:block;font:800 30px var(--fd);color:#FFC93C}.z3cel small{display:block;font-size:15px;margin-top:6px}
.z3load{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0b0b0d;transition:opacity .5s}.z3load.off{opacity:0;pointer-events:none}
.z3load span{width:38px;height:38px;border-radius:50%;border:3px solid rgba(255,201,60,.2);border-top-color:#FFC93C;animation:z3s 1s linear infinite}@keyframes z3s{to{transform:rotate(360deg)}}
`;
