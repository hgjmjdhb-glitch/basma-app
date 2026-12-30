/* معالم العراق والعالم — مواقع بناء ثلاثية الأبعاد بالوقت الحقيقي (three.js r160, MIT)
   كل شي بالمشهد مبني بالكود: الطابوق، العمال وهيكلهم العظمي وحركاتهم، البيئة، الغبار، الأصوات.
   التقدم = دقائق العمل اللي اشتراها الطالب من مخزون دراسته، محسوبة بتوقيت السيرفر (iraq.js). */
import * as THREE from "./lib3d/three.js";
import { OrbitControls } from "./lib3d/OrbitControls.js";
import { LMS } from "./lm3d.js";

const AR = n => String(n).replace(/\d/g, d => d);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
let SEED = 7; const rnd = () => (SEED = (SEED * 16807) % 2147483647) / 2147483647;

/* ---------------- الجودة ---------------- */
const QUAL = {
  low:   { pr: 1,    sh: 0,    aa: false, parts: 120, fps: 30, lights: false, palms: 14, lod: 18 },
  mid:   { pr: 1.5,  sh: 2048, aa: true,  parts: 320, fps: 60, lights: true,  palms: 26, lod: 36 },
  high:  { pr: 2,    sh: 4096, aa: true,  parts: 480, fps: 60, lights: true,  palms: 32, lod: 50 },
  ultra: { pr: 2,    sh: 4096, aa: true,  parts: 700, fps: 60, lights: true,  palms: 40, lod: 70 }
};
const QN = { low: "منخفضة", mid: "متوسطة", high: "عالية", ultra: "فائقة" };
function autoQ() {
  const c = navigator.hardwareConcurrency || 4, m = navigator.deviceMemory || 4;
  if (c >= 8 && m >= 6) return "high"; if (c >= 6 || m >= 4) return "mid"; return c <= 2 || m <= 2 ? "low" : "mid";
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
/* ---------------- v358: خامات بناء واقعية (PBR): طابوق طين/آجر، حجر منحوت، تراب ---------------- */
function vnoise(seed) {
  const N = 256, P = new Float32Array(N * N); let s = seed || 1; for (let i = 0; i < N * N; i++) { s = (s * 16807) % 2147483647; P[i] = s / 2147483647; }
  const sm = t => t * t * (3 - 2 * t), at = (x, y) => P[((y & 255) << 8) | (x & 255)];
  const n = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = sm(xf), v = sm(yf); return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v; };
  n.fbm = (x, y, o) => { let a = 0, f = 1, w = .5, t = 0; for (let i = 0; i < (o || 4); i++) { a += n(x * f, y * f) * w; t += w; f *= 2.03; w *= .5; } return a / t; };
  return n;
}
function texSize() { try { const q = localStorage.getItem("basma_3dq"); return q === "low" ? 512 : 1024; } catch (e) { return 1024; } }
/* يبني ثلاث خرائط: لون (مع تظليل الحواف والملاط)، ارتفاع → نورمال، وخشونة */
function masonry(o) {
  const S = texSize(), K = S / 512, n = vnoise(o.seed || 11), a = cv(S, S), h = cv(S, S), r = cv(S, S);
  const A = a.getContext("2d").createImageData(S, S), Hh = h.getContext("2d").createImageData(S, S), R = r.getContext("2d").createImageData(S, S);
  const rows = o.rows, rh = S / rows, base = o.base, mort = o.mortar, gap = o.gap * K;
  const unit = []; let sd = (o.seed || 11) * 97; const R0 = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let rr = 0; rr < rows; rr++) { const cnt = o.cols(rr), avg = S / cnt, ws = []; let tot = 0; for (let c = 0; c < cnt; c++) { const w = avg * (o.irr ? 1 - o.irr + R0() * o.irr * 2 : 1); ws.push(w); tot += w; }
    const off = o.irr ? R0() * avg : (rr % 2) * avg * (o.offset || .5); let x = off - S; for (let rep = 0; rep < 3; rep++) ws.forEach((w0, c) => { const w = w0 * S / tot; unit.push({ r: rr, x0: x, w, tint: R0() }); x += w; }); }
  const byRow = []; unit.forEach(u => (byRow[u.r] = byRow[u.r] || []).push(u));
  for (let y = 0; y < S; y++) { const rr = Math.floor(y / rh), yy = y - rr * rh, row = byRow[rr];
    for (let x = 0; x < S; x++) {
      let u = null; for (let i = 0; i < row.length; i++) { const q = row[i]; let lx = x - q.x0; if (lx >= 0 && lx < q.w) { u = q; break; } } if (!u) u = row[0];
      const lx = x - u.x0, jit = (n.fbm(x * .05 / K, y * .05 / K, 3) - .5) * gap * 1.6, dx = Math.min(lx, u.w - lx) + jit, dy = Math.min(yy, rh - yy) + jit, d = Math.min(dx, dy), i = (y * S + x) * 4;
      const big = n.fbm(x * .006 / K, y * .006 / K, 4), mid = n.fbm(x * .03 / K + 50, y * .03 / K, 4), fine = n(x * .5 / K, y * .5 / K), pit = n(x * .18 / K + 9, y * .18 / K + 3);
      let col, ht, ro;
      if (d < gap) { const m = .85 + mid * .3; col = [mort[0] * m, mort[1] * m, mort[2] * m]; ht = .12 + mid * .08; ro = .97;
        const sh = 1 - (1 - d / gap) * .25; col = col.map(c => c * sh); }
      else { const edge = clamp((d - gap) / (o.bevel * K), 0, 1), chip = (n.fbm(x * .09 / K + u.tint * 40, y * .09 / K, 3) > .63 && d - gap < o.bevel * K * 1.6) ? .55 : 1;
        const tv = .9 + (u.tint - .5) * (o.tv || .3) * 2 + (big - .5) * .2 + (mid - .5) * .16 + (fine - .5) * o.grain;
        col = [base[0] * tv * (1 + (u.tint - .5) * o.hue), base[1] * tv, base[2] * tv * (1 - (u.tint - .5) * o.hue)];
        if (pit > .82) { const p = (pit - .82) / .18; col = col.map(c => c * (1 - p * .18)); }
        col = col.map(c => c * (.82 + .18 * edge) * (chip < 1 ? .9 : 1));
        ht = (.55 + .45 * Math.sqrt(edge)) * chip + (mid - .5) * .18 + (fine - .5) * .06 - (pit > .78 ? (pit - .78) * 1.2 : 0); ro = o.rough + (fine - .5) * .08 + (mid - .5) * .06; }
      A.data[i] = clamp(col[0], 0, 255); A.data[i + 1] = clamp(col[1], 0, 255); A.data[i + 2] = clamp(col[2], 0, 255); A.data[i + 3] = 255;
      const hv = clamp(ht, 0, 1) * 255; Hh.data[i] = Hh.data[i + 1] = Hh.data[i + 2] = hv; Hh.data[i + 3] = 255; const rv = clamp(ro, 0, 1) * 255; R.data[i] = R.data[i + 1] = R.data[i + 2] = rv; R.data[i + 3] = 255; } }
  a.getContext("2d").putImageData(A, 0, 0); h.getContext("2d").putImageData(Hh, 0, 0); r.getContext("2d").putImageData(R, 0, 0);
  const T = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; return t; };
  return { map: T(a, true), normal: T(normalFrom(h, o.nstr * K)), rough: T(r) };
}
/* طابوق طين سومري/عباسي: مربع تقريباً، ملاط طين، حواف متآكلة */
function brickTextures() { return masonry({ seed: 11, rows: 12, cols: () => 6, offset: .5, gap: 2.6, bevel: 7, base: [188, 158, 120], mortar: [164, 146, 118], grain: .12, hue: .08, tv: .12, rough: .92, nstr: 4.5 }); }
/* حجر جيري منحوت (الحضر، بيگ بن، قاعدة الحرية) */
function ashlarTextures() { return masonry({ seed: 23, rows: 4, cols: r => 3, irr: .38, gap: 1.6, bevel: 10, base: [222, 208, 180], mortar: [196, 184, 162], grain: .22, hue: .05, tv: .14, rough: .85, nstr: 3.5 }); }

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

const qYv = a => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a);

/* ---------------- خامات إضافية لكل المعالم ---------------- */
function grassTextures(tint) {
  const S = 512, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d"), c = new THREE.Color(tint || 0x6f8f45);
  g.fillStyle = "#" + c.getHexString(); g.fillRect(0, 0, S, S); k.fillStyle = "#808080"; k.fillRect(0, 0, S, S);
  for (let i = 0; i < 16000; i++) { const x = rnd() * S, y = rnd() * S, v = rnd(); g.fillStyle = `hsla(${80 + rnd() * 30},${30 + rnd() * 25}%,${22 + v * 28}%,.5)`; g.fillRect(x, y, 1.5, 3 + rnd() * 3); k.fillStyle = `rgba(${v > .5 ? "255,255,255" : "0,0,0"},.15)`; k.fillRect(x, y, 1.5, 3); }
  return { map: tex(a, 70, true), normal: tex(normalFrom(h, 2), 70) };
}
function pavedTextures() {
  const S = 256, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d");
  g.fillStyle = "#77736c"; g.fillRect(0, 0, S, S); k.fillStyle = "#222"; k.fillRect(0, 0, S, S);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = .85 + rnd() * .25; g.fillStyle = `rgb(${190 * v | 0},${184 * v | 0},${172 * v | 0})`; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); k.fillStyle = "#bbb"; k.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
    for (let n = 0; n < 40; n++) { g.fillStyle = `rgba(0,0,0,${rnd() * .06})`; g.fillRect(x * 64 + rnd() * 60, y * 64 + rnd() * 60, 3, 3); } }
  return { map: tex(a, 140, true), normal: tex(normalFrom(h, 2), 140) };
}
function glassTex() {
  const c = cv(128, 128), g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, "#c9d8e6"); gr.addColorStop(.5, "#8fa7bd"); gr.addColorStop(1, "#b5c7d8");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = "#e9eef3"; for (let i = 0; i < 2; i++) { g.fillRect(i * 64, 0, 4, 128); g.fillRect(0, i * 64, 128, 5); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function windowTex(wall, lit) {
  const c = cv(128, 128), g = c.getContext("2d"), e = cv(128, 128), q = e.getContext("2d"); g.fillStyle = wall; g.fillRect(0, 0, 128, 128); q.fillStyle = "#000"; q.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = "#2a3340"; g.fillRect(x * 32 + 9, y * 32 + 7, 14, 19); if (rnd() < .55) { q.fillStyle = lit || "#ffcf7a"; q.fillRect(x * 32 + 9, y * 32 + 7, 14, 19); } }
  const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e); [t, te].forEach(x => { x.wrapS = x.wrapT = THREE.RepeatWrapping; }); t.colorSpace = te.colorSpace = THREE.SRGBColorSpace; return { map: t, em: te };
}
function decalTex(draw, w, h) { const c = cv(w || 256, h || 256), g = c.getContext("2d"); draw(g, c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function latticeTex(col) { return decalTex((g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(5, 0, w - 10, h); g.lineWidth = 6; g.beginPath(); g.moveTo(5, 0); g.lineTo(w - 5, h); g.moveTo(w - 5, 0); g.lineTo(5, h); g.stroke(); }, 64, 64); }
function animalPath(g, w, h, kind, col) {
  /* نقش بارز مزجج: ثور (أصفر) أو تنين موشخوشو (أبيض)، بظلال وحدود بنية مثل الأصل */
  const P = new Path2D(), X = v => v * w, Y = v => v * h;
  if (kind) {
    P.moveTo(X(.2), Y(.5)); P.bezierCurveTo(X(.25), Y(.38), X(.55), Y(.36), X(.68), Y(.42)); P.bezierCurveTo(X(.74), Y(.3), X(.78), Y(.16), X(.84), Y(.12)); P.lineTo(X(.9), Y(.1)); P.lineTo(X(.95), Y(.16)); P.lineTo(X(.9), Y(.19));
    P.bezierCurveTo(X(.86), Y(.24), X(.82), Y(.36), X(.8), Y(.5)); P.lineTo(X(.79), Y(.66)); P.lineTo(X(.82), Y(.88)); P.lineTo(X(.76), Y(.88)); P.lineTo(X(.72), Y(.64)); P.lineTo(X(.62), Y(.62)); P.lineTo(X(.6), Y(.88)); P.lineTo(X(.55), Y(.88)); P.lineTo(X(.54), Y(.63));
    P.lineTo(X(.36), Y(.63)); P.lineTo(X(.34), Y(.88)); P.lineTo(X(.28), Y(.88)); P.lineTo(X(.28), Y(.62)); P.bezierCurveTo(X(.16), Y(.6), X(.1), Y(.5), X(.04), Y(.34)); P.bezierCurveTo(X(.08), Y(.46), X(.14), Y(.52), X(.2), Y(.5)); P.closePath();
  } else {
    P.moveTo(X(.16), Y(.42)); P.bezierCurveTo(X(.2), Y(.3), X(.6), Y(.28), X(.72), Y(.34)); P.lineTo(X(.8), Y(.3)); P.bezierCurveTo(X(.82), Y(.14), X(.76), Y(.08), X(.7), Y(.06)); P.bezierCurveTo(X(.8), Y(.06), X(.88), Y(.16), X(.86), Y(.3));
    P.lineTo(X(.94), Y(.36)); P.lineTo(X(.93), Y(.5)); P.lineTo(X(.84), Y(.52)); P.lineTo(X(.78), Y(.58)); P.lineTo(X(.77), Y(.9)); P.lineTo(X(.71), Y(.9)); P.lineTo(X(.7), Y(.62)); P.lineTo(X(.6), Y(.62)); P.lineTo(X(.58), Y(.9)); P.lineTo(X(.52), Y(.9));
    P.lineTo(X(.5), Y(.62)); P.lineTo(X(.32), Y(.62)); P.lineTo(X(.3), Y(.9)); P.lineTo(X(.24), Y(.9)); P.lineTo(X(.22), Y(.6)); P.bezierCurveTo(X(.12), Y(.56), X(.08), Y(.48), X(.05), Y(.3)); P.lineTo(X(.09), Y(.31)); P.bezierCurveTo(X(.1), Y(.4), X(.12), Y(.44), X(.16), Y(.42)); P.closePath();
  }
  const base = kind ? ["#fbf6e8", "#d7cdb3"] : ["#f2c75a", "#b88624"], gr = g.createLinearGradient(0, h * .1, 0, h * .9); gr.addColorStop(0, base[0]); gr.addColorStop(1, base[1]);
  g.save(); g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = w * .02; g.shadowOffsetX = w * .008; g.shadowOffsetY = w * .012; g.fillStyle = gr; g.fill(P); g.restore();
  g.save(); g.clip(P); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${kind ? "120,110,90" : "120,70,10"},${.05 + Math.random() * .08})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, w * (.01 + Math.random() * .03), 0, 7); g.fill(); }
  g.strokeStyle = kind ? "rgba(140,120,90,.55)" : "rgba(130,80,15,.6)"; g.lineWidth = w * .006; for (let i = 0; i < 9; i++) { g.beginPath(); const x = w * (.3 + i * .05); g.moveTo(x, h * .4); g.quadraticCurveTo(x + w * .02, h * .5, x, h * .6); g.stroke(); }
  if (kind) { g.fillStyle = "rgba(150,130,90,.6)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(w * (.25 + (i % 13) * .04), h * (.44 + Math.floor(i / 13) * .08), w * .008, 0, 7); g.fill(); } }
  g.restore(); g.lineWidth = w * .012; g.strokeStyle = "#5b3a14"; g.stroke(P);
  g.fillStyle = "#2b1a08"; g.beginPath(); g.arc(kind ? X(.885) : X(.88), kind ? Y(.15) : Y(.4), w * .012, 0, 7); g.fill();
}
/* ---------------- العامل: هيكل عظمي + ملابس حسب الحقبة ---------------- */
function makeWorker(i, mats, wk) {
  wk = wk || {}; const root = new THREE.Group(), skinC = wk.skin || [0x9a6a45, 0x8a5a38, 0xa87a52, 0x7d5232, 0xc49272][(i * 3 + (wk.modern ? 4 : 0)) % 5];
  const skin = new THREE.MeshStandardMaterial({ color: skinC, roughness: .6, metalness: 0 });
  const top = wk.top === "bare" ? skin : wk.top === "vest" ? mats.shirt : mats.shirt, sleeve = wk.top === "bare" ? skin : wk.top === "robe" ? mats.cloth : mats.shirt, fore = wk.top === "robe" ? mats.cloth : skin, leg = wk.legs === "pants" ? mats.pants : skin;
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12);
  const J = {}; const joint = (name, parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };
  const add = (parent, geo, mat, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (sx) m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m; };
  const hips = joint("hips", root, 0, .96, 0), spine = joint("spine", hips, 0, .06, 0);
  add(spine, cap(.15, .22), top, 0, .2, 0, 1.05, 1, .78); add(spine, cap(.13, .08), top, 0, .02, 0, 1, 1, .8);
  if (wk.top === "vest") { const v = add(spine, cap(.158, .2), mats.vest, 0, .2, 0, 1.07, 1, .82); add(spine, new THREE.CylinderGeometry(.165, .165, .035, 16), mats.refl, 0, .16, 0, 1.07, 1, .82); add(spine, new THREE.CylinderGeometry(.165, .165, .035, 16), mats.refl, 0, .3, 0, 1.07, 1, .82); }
  if (wk.vest && wk.top !== "vest") add(spine, cap(.155, .16), mats.vest, 0, .22, -.004, 1.06, 1, .8);
  if (wk.sash) add(hips, new THREE.TorusGeometry(.16, .04, 6, 16), mats.sash, 0, .04, 0).rotation.x = Math.PI / 2;
  const neck = joint("neck", spine, 0, .42, 0); add(neck, new THREE.CylinderGeometry(.05, .055, .1, 10), skin, 0, .03, 0);
  const head = joint("head", neck, 0, .1, 0);
  add(head, new THREE.SphereGeometry(.11, 20, 16), skin, 0, .08, .005, .92, 1.08, 1);
  if (wk.cute) { /* v589: وجه مرتب وطبيعي للصف: عيون متناسقة، خشم صغير، شعر ناعم مسرّح */
    const W = new THREE.MeshStandardMaterial({ color: 0xf4f1ec, roughness: .35 }), E = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: .2 }), MO = new THREE.MeshStandardMaterial({ color: 0xa8604f, roughness: .6 }), hr = mats.hair || mats.beard;
    head.scale.setScalar(1.06);
    [-1, 1].forEach(sd => { add(head, new THREE.SphereGeometry(.017, 12, 10), W, sd * .04, .092, -.096, 1.25, .8, .5); add(head, new THREE.SphereGeometry(.0105, 10, 8), E, sd * .04, .092, -.103, 1, 1, .6);
      add(head, new THREE.SphereGeometry(.026, 8, 6), skin, sd * .106, .075, 0, .42, .85, .7);
      const br = add(head, new THREE.BoxGeometry(.032, .006, .008), hr, sd * .042, .117, -.101); br.rotation.z = sd * -.08; });
    add(head, new THREE.SphereGeometry(.014, 10, 8), skin, 0, .07, -.106, .9, 1.2, .9);
    if (!wk.girl) add(head, new THREE.BoxGeometry(.03, .005, .006), MO, 0, .042, -.103);
    if (wk.girl) { const LS = new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: .4 }), LP = new THREE.MeshStandardMaterial({ color: 0xd9777a, roughness: .45 }), BL = new THREE.MeshStandardMaterial({ color: 0xeea0a0, roughness: .9, transparent: true, opacity: .45 });
      [-1, 1].forEach(sd => { const l = add(head, new THREE.BoxGeometry(.036, .006, .008), LS, sd * .041, .101, -.104); l.rotation.z = sd * -.12; add(head, new THREE.SphereGeometry(.018, 10, 8), BL, sd * .066, .058, -.09, 1.2, .7, .3);
        add(head, new THREE.CapsuleGeometry(.026, .17, 4, 10), hr, sd * .098, -.005, -.025, 1, 1, .7); });
      add(head, new THREE.SphereGeometry(.012, 10, 8), LP, 0, .043, -.101, 1.4, .55, .5);
      const bow = add(head, new THREE.TorusGeometry(.016, .007, 6, 12), new THREE.MeshStandardMaterial({ color: [0xd94f7a, 0x7a5fd9, 0xe6a52c, 0x4fa3d9][i % 4], roughness: .4 }), .07, .17, -.04); bow.rotation.y = .8; }
    const H0 = wk.head; if (H0 !== "hijab") { add(head, new THREE.SphereGeometry(.117, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.75), hr, 0, .086, .008, 1, 1.03, 1.03);
      add(head, new THREE.SphereGeometry(.116, 24, 16, -.35, Math.PI + .7, 0, Math.PI / 1.85), hr, 0, .086, .01, 1.01, 1.02, 1.03); }
  } else {
  add(head, new THREE.SphereGeometry(.03, 8, 6), skin, 0, .07, -.105, 1, 1.3, .9);
  [-1, 1].forEach(sd => { add(head, new THREE.SphereGeometry(.014, 6, 6), mats.eye, sd * .038, .1, -.098); add(head, new THREE.SphereGeometry(.028, 8, 6), skin, sd * .105, .075, 0, .5, 1, .8); add(head, new THREE.BoxGeometry(.035, .008, .01), mats.beard, sd * .04, .125, -.1); });
  if (rnd() < (wk.beard === undefined ? 1 : wk.beard)) add(head, new THREE.SphereGeometry(.075, 12, 8), mats.beard, 0, 0, -.05, 1.25, .9, 1.1);
  else add(head, new THREE.BoxGeometry(.05, .012, .01), mats.beard, 0, .03, -.104);
  }
  const H = wk.head;
  if (H === "band") add(head, new THREE.TorusGeometry(.105, .018, 6, 20), mats.band, 0, .13, 0).rotation.x = Math.PI / 2;
  else if (H === "turban") { add(head, new THREE.SphereGeometry(.125, 14, 10), mats.band, 0, .15, .005, 1.05, .62, 1.05); for (let k = 0; k < 3; k++) add(head, new THREE.TorusGeometry(.11 - k * .012, .03, 6, 18), mats.band, 0, .12 + k * .03, 0).rotation.set(Math.PI / 2 + (k - 1) * .12, 0, 0); }
  else if (H === "cap") { add(head, new THREE.CylinderGeometry(.12, .115, .06, 16), mats.band, 0, .17, .01); add(head, new THREE.BoxGeometry(.16, .012, .09), mats.band, 0, .15, -.1); }
  else if (H === "helmet") { add(head, new THREE.SphereGeometry(.135, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mats.band, 0, .13, 0); add(head, new THREE.CylinderGeometry(.16, .16, .015, 18), mats.band, 0, .135, -.015); }
  else if (H === "phrygian") { const c = add(head, new THREE.ConeGeometry(.12, .24, 14), mats.band, 0, .22, .02); c.rotation.x = .5; }
  else if (H === "hijab") { const hj = add(head, new THREE.SphereGeometry(.128, 22, 16, Math.PI * 1.5 + .85, Math.PI * 2 - 1.7), mats.band, 0, .08, .015, 1, 1.12, 1.04); hj.material.side = THREE.DoubleSide;
    add(head, new THREE.CylinderGeometry(.12, .2, .22, 18, 1, true), mats.band, 0, -.09, .015).material.side = THREE.DoubleSide; }
  else if (H === "long") { add(head, new THREE.SphereGeometry(.118, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.hair || mats.beard, 0, .085, .01); add(head, new THREE.CapsuleGeometry(.1, .2, 4, 10), mats.hair || mats.beard, 0, -.04, .07, 1.15, 1, .55); }
  else if (!wk.cute) add(head, new THREE.SphereGeometry(.112, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2.4), mats.hair || mats.beard, 0, .09, .01);
  const SK = wk.skirt;
  if (SK === "kaunakes") { const s = add(hips, new THREE.CylinderGeometry(.17, .24, .42, 16, 1, true), mats.cloth, 0, -.2, 0); s.material.side = THREE.DoubleSide; }
  else if (SK === "tunic") { const s = add(hips, new THREE.CylinderGeometry(.18, .25, .46, 16, 1, true), mats.shirt, 0, -.2, 0); s.material.side = THREE.DoubleSide; }
  else if (SK === "robe") { const s = add(hips, new THREE.CylinderGeometry(.19, .3, .86, 18, 1, true), mats.cloth, 0, -.42, 0); s.material.side = THREE.DoubleSide; }
  add(hips, new THREE.TorusGeometry(.165, .025, 6, 16), mats.belt, 0, .02, 0).rotation.x = Math.PI / 2;
  ["L", "R"].forEach((s, k) => {
    const sd = k ? 1 : -1, sh = joint("sh" + s, spine, sd * .2, .36, 0);
    add(sh, new THREE.SphereGeometry(.065, 10, 8), sleeve, 0, 0, 0); add(sh, cap(.054, .2), sleeve, 0, -.14, 0);
    const el = joint("el" + s, sh, 0, -.28, 0); add(el, cap(.045, .19), fore, 0, -.12, 0);
    const hd = joint("hd" + s, el, 0, -.25, 0); add(hd, new THREE.BoxGeometry(.07, .09, .04), wk.gloves ? mats.belt : skin, 0, -.03, 0); add(hd, new THREE.CapsuleGeometry(.014, .04, 3, 6), skin, sd * -.035, -.04, -.02).rotation.z = sd * .5;
    const hp = joint("hp" + s, hips, sd * .1, -.04, 0); add(hp, cap(.077, .3), leg, 0, -.2, 0);
    const kn = joint("kn" + s, hp, 0, -.42, 0); add(kn, cap(.06, .3), leg, 0, -.19, 0);
    const ft = joint("ft" + s, kn, 0, -.42, 0); add(ft, new THREE.BoxGeometry(.095, .06, .24), wk.modern ? mats.boot : mats.sandal, 0, -.02, -.04);
  });
  const mallet = new THREE.Group();
  add(mallet, new THREE.CylinderGeometry(.016, .016, .34, 6), mats.wood, 0, -.12, 0);
  if (wk.modern) add(mallet, new THREE.BoxGeometry(.05, .12, .05), mats.metal, 0, -.3, 0).rotation.z = Math.PI / 2;
  else add(mallet, new THREE.CylinderGeometry(.05, .05, .14, 10), mats.wood, 0, -.3, 0).rotation.z = Math.PI / 2;
  J.hdR.add(mallet); mallet.rotation.x = -Math.PI / 2; mallet.position.set(0, -.05, -.02);
  const brick = add(J.hdL, new THREE.BoxGeometry(.32, .09, .16), mats.carry, .14, -.07, -.05); brick.visible = false;
  const basket = new THREE.Group(); add(basket, new THREE.CylinderGeometry(.2, .14, .16, 14, 1, true), mats.reed, 0, 0, 0).material.side = THREE.DoubleSide;
  for (let n = 0; n < 3; n++) add(basket, new THREE.BoxGeometry(.28, .08, .14), mats.carry, 0, .06 + n * .02, (n - 1) * .05).rotation.y = n * .3;
  spine.add(basket); basket.position.set(.16, .55, 0); basket.visible = false;
  const blob = new THREE.Mesh(new THREE.CircleGeometry(.42, 20), mats.blob); blob.rotation.x = -Math.PI / 2; blob.position.y = .02; root.add(blob); blob.userData.blob = 1;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(.9, 2, .9), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1; root.add(hit);
  return { root, J, mallet, brick, basket, hit, skin, blob };
}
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
export function snapshot(k, API, w, h, full) { if (!LMS[k]) return null; const s = new Site(k, API, { snap: 1, w: w || 560, h: h || 360, full }); return s.url; }
export function open(k, API, opt) {
  if (CUR) CUR.close(false, true);
  if (!LMS[k]) throw new Error("no landmark " + k);
  CUR = new Site(k, API, opt || {}); window.__z3 = CUR;
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
class Site {
  constructor(k, API, opt) {
    this.k = k; this.API = API; this.info = API.info(k); this.q = getQ(); this.Q = QUAL[this.q]; this.snd = Audio3(); SEED = 7;
    this.L = LMS[k](); this.B = this.L.blocks; this.N = this.B.length; this.wk = Object.assign({ modern: ["paris", "dubai", "newyork", "london"].includes(k) }, this.L.wk);
    if (opt.snap) { this.snapInit(opt); return; }
    this.ui(); this.three(); this.world(); this.building(); this.loop = this.loop.bind(this);
    this.shown = this.target(); this.applyShown(true); this.syncWorkers(true); this.last = performance.now(); this.t = 0;
    this.raf = requestAnimationFrame(this.loop);
    this.onVis = () => { if (!document.hidden) { const tg = this.target(); if (tg > this.shown + 2) { this.shown = tg - 2; this.applyShown(true); } this.syncWorkers(); } };
    document.addEventListener("visibilitychange", this.onVis);
    API.changed = () => { this.syncWorkers(); this.hudUpdate(true); };
    this.hudUpdate(true);
    if (opt.ask) setTimeout(() => this.ask(), 650);
    try { history.pushState({ z3: 1 }, ""); } catch (e) { }
    this.onPop = () => this.close(true); window.addEventListener("popstate", this.onPop);
  }
  /* ---------- صورة ثابتة للمعلم (للكروت برّة) ---------- */
  snapInit(o) {
    if (o.full) this.fo = 1;
    this.q = "mid"; this.Q = Object.assign({}, QUAL.mid, { palms: 16, parts: 8 });
    const c = document.createElement("canvas"), r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true });
    r.setPixelRatio(1); r.setSize(o.w, o.h, false); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0xe9d6b0, this.L.cam.max * .9, this.L.cam.max * 3.2);
    const L = this.L; this.cam = new THREE.PerspectiveCamera(40, o.w / o.h, .1, 2000);
    this.world(); this.building(); this.shown = this.target(); this.applyShown(false);
    /* تأطير الكاميرا حسب اللي انبنى لحد هسه */
    let full = 1, now = 1; this.B.forEach((b, i) => { const tp = this.bTop(b); full = Math.max(full, tp); if (i < this.shown) now = Math.max(now, tp); });
    const k = clamp(now / full, .18, 1), t0 = V3(...L.cam.t), t = V3(t0.x, Math.max(1.5, t0.y * k * .95), t0.z), v0 = V3(...L.cam.p).sub(t0), O = L.obst, ext = Math.max(O.x1 - O.x0, O.z1 - O.z0), p = v0.clone().multiplyScalar(Math.max(.5 + k * .32, ext * 2.1 / v0.length())).add(t);
    this.cam.position.copy(p); this.cam.lookAt(t); this.t = -12; this.night = 0; this.dayNight(0);
    if (this.crane) { this.crane.g.visible = this.frac() > .03 && this.frac() < .985; this.animWorld(0); }
    r.render(this.scene, this.cam); this.url = c.toDataURL("image/jpeg", .82);
    this.scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach(m => { Object.values(m).forEach(v => { if (v && v.isTexture) v.dispose(); }); m.dispose(); }); });
    if (this.envRT) this.envRT.dispose(); r.dispose(); try { r.forceContextLoss(); } catch (e) { }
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
<div class="z3cel" id="z3cel"><b>🏆 اكتمل بناء ${this.info.n}!</b><small>بنيته بساعات دراستك. فخر إلك.</small></div>
<div class="z3load" id="z3load"><span></span><b>جاي يتجهز موقع البناء…</b></div>`;
    document.body.appendChild(o); this.el = o; document.body.style.overflow = "hidden";
    o.querySelector("#z3x").onclick = () => this.close();
    o.querySelector("#z3w").onclick = () => this.ask();
    o.querySelector("#z3g").onclick = () => this.qualSheet();
    const sb = o.querySelector("#z3s"), sic = () => sb.innerHTML = this.snd.on ? '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/></svg>';
    sic(); sb.onclick = () => { this.snd.toggle(); sic(); };
    if (!document.getElementById("z3css")) { const st = document.createElement("style"); st.id = "z3css"; st.textContent = Z3CSS; document.head.appendChild(st); }
  }
  three() {
    const c = this.el.querySelector("#z3c"), Q = this.Q, L = this.L;
    const r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr)); r.setSize(innerWidth, innerHeight, false);
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = !!Q.sh; r.shadowMap.type = this.q === "ultra" || this.q === "high" ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0xe9d6b0, L.cam.max * .9, L.cam.max * 3.2);
    this.cam = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, .1, 2000); this.cam.position.set(...L.cam.p);
    const ctl = this.ctl = new OrbitControls(this.cam, c); ctl.target.set(...L.cam.t); ctl.enableDamping = true; ctl.dampingFactor = .07; ctl.minDistance = 5; ctl.maxDistance = L.cam.max; ctl.maxPolarAngle = 1.48; ctl.panSpeed = .6; ctl.rotateSpeed = .55;
    ctl.addEventListener("start", () => { this.userT = performance.now(); this.follow = null; this.snd.start(); });
    this.onResize = () => { r.setSize(innerWidth, innerHeight, false); this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix(); };
    window.addEventListener("resize", this.onResize);
    let down = null; c.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY, performance.now()]; this.snd.start(); });
    c.addEventListener("pointerup", e => { if (!down) return; const d = Math.hypot(e.clientX - down[0], e.clientY - down[1]); if (d < 8 && performance.now() - down[2] < 400) this.pick(e.clientX, e.clientY); down = null; });
    this.ray = new THREE.Raycaster();
  }
  /* ---------- البيئة ---------- */
  world() {
    const S = this.scene, Q = this.Q, E = this.L.env, ov = E.sky === "overcast";
    this.skyU = { top: { value: new THREE.Color(0x5d8fc7) }, bot: { value: new THREE.Color(0xf1dfba) }, sunDir: { value: V3(0, 1, 0) }, sunC: { value: new THREE.Color(ov ? 0x777777 : 0xfff2c8) } };
    const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU,
      vertexShader: "varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform vec3 top,bot,sunDir,sunC;varying vec3 vP;void main(){float h=clamp(vP.y*1.6+.1,0.,1.);vec3 c=mix(bot,top,pow(h,.7));float s=max(dot(normalize(vP),normalize(sunDir)),0.);c+=sunC*(pow(s,600.)*2.5+pow(s,12.)*.35);gl_FragColor=vec4(c,1.);}" });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), skyMat); S.add(this.sky);
    const sp = new Float32Array(900); for (let i = 0; i < 300; i++) { const a = rnd() * Math.PI * 2, b = rnd() * .45 + .08, R = 1400; sp[i * 3] = Math.cos(a) * Math.cos(b) * R; sp[i * 3 + 1] = Math.sin(b) * R; sp[i * 3 + 2] = Math.sin(a) * Math.cos(b) * R; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); S.add(this.stars);
    this.hemi = new THREE.HemisphereLight(ov ? 0xd8dde3 : 0xcfe3ff, E.ground === "grass" ? 0x6f7a4a : 0xa88a5c, 1.15); S.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xfff0d0, 3.2); sun.castShadow = !!Q.sh; S.add(sun); S.add(sun.target);
    const SH = this.L.sh;
    if (Q.sh) { sun.shadow.mapSize.set(Q.sh, Q.sh); const sc = sun.shadow.camera; sc.left = -SH; sc.right = SH; sc.top = SH * 1.6; sc.bottom = -SH; sc.near = 1; sc.far = SH * 8; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; }
    this.moon = new THREE.DirectionalLight(0x9bb4ff, 0); S.add(this.moon);
    /* الأرض */
    const st = E.ground === "grass" ? grassTextures(E.groundTint) : E.ground === "paved" ? pavedTextures() : sandTextures(); this.st = st; this.sandT = E.ground === "sand" ? st : sandTextures();
    const island = E.water && E.water.type === "island";
    const gg = island ? new THREE.CircleGeometry(E.water.r, 64) : new THREE.PlaneGeometry(1400, 1400, 140, 140); gg.rotateX(-Math.PI / 2);
    if (!island && E.ground === "sand") { const gp = gg.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), d = Math.hypot(x, z); if (d > 70) gp.setY(i, (Math.sin(x * .03) * Math.cos(z * .025) * 3 + Math.sin(x * .011 + z * .017) * 5) * clamp((d - 70) / 150, 0, 1)); } gg.computeVertexNormals(); }
    this.ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: st.map, normalMap: st.normal, normalScale: new THREE.Vector2(.8, .8), roughness: .96, metalness: 0 }));
    if (island) { st.map.repeat.set(10, 10); st.normal.repeat.set(10, 10); this.ground.position.y = .2; }
    this.ground.receiveShadow = true; S.add(this.ground);
    this.pad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xb08c5e, roughness: 1, transparent: true, opacity: 0, map: this.sandT.map, normalMap: this.sandT.normal }));
    const O = this.L.obst; this.pad.scale.set(O.x1 - O.x0 + 12, O.z1 - O.z0 + 12, 1); this.pad.rotation.x = -Math.PI / 2; this.pad.position.set((O.x0 + O.x1) / 2, island ? .23 : .03, (O.z0 + O.z1) / 2); this.pad.receiveShadow = true; S.add(this.pad);
    /* الماء */
    const wn = waterNormal(); this.wn = wn; const wm = new THREE.MeshStandardMaterial({ color: E.water && E.water.type !== "river" ? 0x1f5a78 : 0x2e6d8a, roughness: .1, metalness: .3, normalMap: wn, normalScale: new THREE.Vector2(.6, .6), transparent: true, opacity: .94 });
    this.waterMat = wm;
    if (E.water) {
      if (E.water.type === "river") { const w = new THREE.Mesh(new THREE.PlaneGeometry(E.water.w, 1400), wm); w.rotation.x = -Math.PI / 2; w.position.set(E.water.x, .06, 0); w.receiveShadow = true; S.add(w);
        const bank = new THREE.Mesh(new THREE.PlaneGeometry(E.water.w + 16, 1400), new THREE.MeshStandardMaterial({ color: E.ground === "grass" ? 0x556b3a : E.ground === "paved" ? 0x6b665e : 0x8c7a4a, roughness: 1 })); bank.rotation.x = -Math.PI / 2; bank.position.set(E.water.x, .04, 0); S.add(bank); this.riverX = E.water.x; }
      else if (E.water.type === "sea") { const w = new THREE.Mesh(new THREE.PlaneGeometry(1400, 2800), wm); w.rotation.x = -Math.PI / 2; w.position.set(E.water.x + 700, .08, 0); S.add(w); }
      else { const w = new THREE.Mesh(new THREE.PlaneGeometry(2800, 2800), wm); w.rotation.x = -Math.PI / 2; w.position.y = .05; S.add(w); }
    }
    if (E.lake) { const w = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), wm); w.rotation.x = -Math.PI / 2; w.position.set(0, .07, 52); S.add(w); }
    /* القصب على النهر */
    if (E.water && E.water.type === "river" && E.ground !== "paved") { const reed = new THREE.MeshStandardMaterial({ color: 0x7d8a3a, roughness: .9, side: THREE.DoubleSide }), rg = []; const X = E.water.x, hw = E.water.w / 2;
      for (let i = 0; i < 240; i++) { const z = rnd() * 300 - 150, x = X + (rnd() < .5 ? -1 : 1) * (hw + rnd() * 3), h = 1 + rnd() * 1.6; rg.push([new THREE.PlaneGeometry(.06, h), M4(V3(x, h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * .3, rnd() * 3, rnd() * .3)))]); }
      S.add(new THREE.Mesh(merge(rg), reed)); }
    /* النبات */
    this.palms = [];
    const vegN = Math.round(Q.palms * (E.vegN === undefined ? 1 : E.vegN) * (E.veg === "tree" ? 1.3 : 1));
    const spot = () => { for (let t = 0; t < 30; t++) { let x, z; if (E.water && E.water.type === "river" && rnd() < .65) { x = E.water.x + (rnd() < .5 ? -1 : 1) * (E.water.w / 2 + 6 + rnd() * 16); z = rnd() * 260 - 130; } else { const a = rnd() * Math.PI * 2, d = this.L.cam.max * (.32 + rnd() * .7); x = Math.cos(a) * d; z = Math.sin(a) * d; }
      if (x > O.x0 - 14 && x < O.x1 + 14 && z > O.z0 - 14 && z < O.z1 + 14) continue; if (island && Math.hypot(x, z) > E.water.r - 4) continue; if (E.water && E.water.type === "river" && Math.abs(x - E.water.x) < E.water.w / 2 + 2) continue; if (E.water && E.water.type === "sea" && x > E.water.x - 4) continue; return [x, z]; } return null; };
    if (E.veg === "palm") {
      const lt = leafTex(), leafM = new THREE.MeshStandardMaterial({ map: lt, alphaTest: .4, side: THREE.DoubleSide, roughness: .8, color: 0xdfe8c8 }), barkM = new THREE.MeshStandardMaterial({ color: 0x6b5034, roughness: .95 });
      const trunkHi = (() => { const L = []; for (let i = 0; i < 10; i++) { const r = .32 - i * .015; L.push([new THREE.CylinderGeometry(r, r + .05, .9, 9), M4(V3(Math.sin(i * .25) * .25, i * .82 + .45, 0))]); } return merge(L); })();
      const trunkLo = new THREE.CylinderGeometry(.2, .32, 8.4, 6); trunkLo.translate(0, 4.2, 0);
      const crownHi = (() => { const L = []; for (let i = 0; i < 12; i++) { const g = new THREE.PlaneGeometry(1, 4.2, 1, 5); const p = g.attributes.position; for (let v = 0; v < p.count; v++) { const y = p.getY(v) + 2.1; p.setZ(v, -y * y * .085); } g.translate(0, 2.1, 0); g.computeVertexNormals(); L.push([g, M4(V3(0, 0, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.95 - rnd() * .5, i / 12 * Math.PI * 2, 0, "YXZ")))]); } return merge(L); })();
      const crownLo = (() => { const L = []; for (let i = 0; i < 6; i++) { const g = new THREE.PlaneGeometry(1, 3.8); g.translate(0, 1.9, 0); L.push([g, M4(null, new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.2, i / 6 * Math.PI * 2, 0, "YXZ")))]); } return merge(L); })();
      for (let i = 0; i < vegN; i++) { const p = spot(); if (!p) continue; const lod = new THREE.LOD(), s = .85 + rnd() * .45;
        const hi = new THREE.Group(); const tr = new THREE.Mesh(trunkHi, barkM); tr.castShadow = true; hi.add(tr); const cr = new THREE.Mesh(crownHi, leafM); cr.position.set(Math.sin(2.5) * .25, 8.4, 0); cr.castShadow = true; hi.add(cr);
        const lo = new THREE.Group(); lo.add(new THREE.Mesh(trunkLo, barkM)); const c2 = new THREE.Mesh(crownLo, leafM); c2.position.y = 8.4; lo.add(c2);
        lod.addLevel(hi, 0); lod.addLevel(lo, Q.lod); lod.position.set(p[0], island ? .2 : 0, p[1]); lod.scale.setScalar(s); lod.rotation.y = rnd() * 6; S.add(lod); this.palms.push({ lod, cr, c2, ph: rnd() * 6 }); }
    } else {
      const barkM = new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: .95 }), leafM = new THREE.MeshStandardMaterial({ color: 0x4f7a32, roughness: .9, flatShading: true });
      const crown = (() => { const L = []; for (let i = 0; i < 5; i++) L.push([new THREE.IcosahedronGeometry(1.7 + rnd() * .8, 1), M4(V3((rnd() - .5) * 2.4, 5.6 + rnd() * 1.8, (rnd() - .5) * 2.4))]); return merge(L); })();
      const trunk = new THREE.CylinderGeometry(.22, .34, 5.4, 7); trunk.translate(0, 2.7, 0); const lo = new THREE.IcosahedronGeometry(2.8, 0); lo.translate(0, 6.2, 0);
      for (let i = 0; i < vegN; i++) { const p = spot(); if (!p) continue; const lod = new THREE.LOD(), s = .8 + rnd() * .5, hi = new THREE.Group();
        const t = new THREE.Mesh(trunk, barkM); t.castShadow = true; hi.add(t); const c = new THREE.Mesh(crown, leafM); c.castShadow = true; hi.add(c);
        const l2 = new THREE.Group(); l2.add(new THREE.Mesh(trunk, barkM)); const c2 = new THREE.Mesh(lo, leafM); l2.add(c2);
        lod.addLevel(hi, 0); lod.addLevel(l2, Q.lod); lod.position.set(p[0], island ? .2 : 0, p[1]); lod.scale.setScalar(s); S.add(lod); this.palms.push({ lod, cr: c, c2, ph: rnd() * 6 }); }
    }
    this.town(E);
    /* الغيوم */
    const ct = cloudTex(); this.clouds = [];
    for (let i = 0; i < (ov ? 18 : 9); i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, opacity: .8, depthWrite: false, fog: false, color: ov ? 0xc6cbd1 : 0xffffff })); m.scale.set(90 + rnd() * 80, 32 + rnd() * 20, 1); m.position.set(rnd() * 1000 - 500, 110 + rnd() * 90, rnd() * 1000 - 500); S.add(m); this.clouds.push(m); }
    /* انعكاسات واقعية (PBR): خريطة بيئة من السما */
    try { const pm = new THREE.PMREMGenerator(this.r), es = new THREE.Scene(); const sk = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), skyMat.clone()); sk.material.uniforms = { top: { value: new THREE.Color(ov ? 0x9aa6b2 : 0x5d8fc7) }, bot: { value: new THREE.Color(ov ? 0xc9ccd0 : 0xeedcb8) }, sunDir: { value: V3(.5, .6, -.4) }, sunC: { value: new THREE.Color(0xfff2c8) } }; es.add(sk);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: E.ground === "grass" ? 0x55673c : 0xb59a6e })); gr.rotation.x = -Math.PI / 2; gr.position.y = -1; es.add(gr);
      this.envRT = pm.fromScene(es, .02); S.environment = this.envRT.texture; pm.dispose(); } catch (e) { }
  }
  /* المدن والبيوت حوالين كل معلم */
  town(E) {
    const S = this.scene, O = this.L.obst, far = this.L.cam.max, boxes = (list, mat) => { if (!list.length) return; const m = new THREE.Mesh(merge(list), mat); m.castShadow = m.receiveShadow = true; S.add(m); return m; };
    const place = (n, dMin, dMax, f) => { for (let i = 0, t = 0; i < n && t < n * 8; t++) { const a = rnd() * Math.PI * 2, d = dMin + rnd() * (dMax - dMin), x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (E.water && E.water.type === "river" && Math.abs(x - E.water.x) < E.water.w / 2 + 10) continue; if (E.water && E.water.type === "sea" && x > E.water.x - 10) continue; if (E.lake && Math.abs(x) < 34 && Math.abs(z - 52) < 24) continue; f(x, z, a); i++; } };
    this.winMats = [];
    if (E.town === "mud" || E.town === "erbil") { const mud = new THREE.MeshStandardMaterial({ color: E.town === "erbil" ? 0xc9ab84 : 0xb48a5a, roughness: 1, map: this.sandT.map }), hs = [];
      place(E.town === "erbil" ? 70 : 18, far * .5, far * 1.1, (x, z) => { const w = 3 + rnd() * 4, h = 2 + rnd() * 2.6; hs.push([new THREE.BoxGeometry(w, h, w * (.7 + rnd() * .5)), M4(V3(x, h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 3, 0)))]); });
      boxes(hs, mud); }
    if (E.town === "ruins") { const st = new THREE.MeshStandardMaterial({ color: 0xd8c4a0, roughness: 1 }), hs = []; place(26, far * .35, far * .9, (x, z) => { const w = 4 + rnd() * 10, h = .6 + rnd() * 3; hs.push([new THREE.BoxGeometry(w, h, 1.2), M4(V3(x, h / 2, z), qYv(rnd() * 3))]); }); boxes(hs, st);
      const col = []; place(14, far * .3, far * .7, (x, z) => { const h = 3 + rnd() * 6; col.push([new THREE.CylinderGeometry(.6, .7, h, 10), M4(V3(x, h / 2, z))]); }); boxes(col, st); }
    const city = (n, dMin, dMax, wall, hMin, hMax, roof, lit) => { const w = windowTex(wall, lit); w.map.repeat.set(1, 1); const mat = new THREE.MeshStandardMaterial({ map: w.map, emissiveMap: w.em, emissive: 0xffffff, emissiveIntensity: 0, roughness: .85 }); this.winMats.push(mat);
      const hs = [], rs = []; place(n, dMin, dMax, (x, z, a) => { const bw = 10 + rnd() * 14, bd = 10 + rnd() * 10, h = hMin + rnd() * (hMax - hMin), g = new THREE.BoxGeometry(bw, h, bd); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * bw / 8, uv.getY(i) * h / 8); hs.push([g, M4(V3(x, h / 2, z), qYv(-a))]);
        if (roof) rs.push([new THREE.CylinderGeometry(Math.max(bw, bd) * .5, Math.max(bw, bd) * .72, 4, 4, 1), M4(V3(x, h + 2, z), qYv(-a + Math.PI / 4), V3(bw / Math.max(bw, bd), 1, bd / Math.max(bw, bd)))]); });
      boxes(hs, mat); if (rs.length) boxes(rs, new THREE.MeshStandardMaterial({ color: roof, roughness: .7, metalness: .2 })); };
    if (E.town === "paris") city(46, far * .55, far * 1.25, "#e4d6bb", 16, 24, 0x5d636b);
    if (E.town === "london") city(34, far * .55, far * 1.2, "#8f5e46", 12, 22, 0x4a4f55);
    if (E.town === "dubai") { city(26, far * .5, far * 1.1, "#d9d4c8", 8, 18, 0); const g = windowTex("#7f98ad", "#bfe0ff"); const gm = new THREE.MeshStandardMaterial({ map: g.map, emissiveMap: g.em, emissive: 0xffffff, emissiveIntensity: 0, roughness: .15, metalness: .7 }); this.winMats.push(gm); const hs = [];
      place(16, far * .7, far * 1.4, (x, z) => { const w = 12 + rnd() * 10, h = 40 + rnd() * 60, gg = new THREE.BoxGeometry(w, h, w); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 6, uv.getY(i) * h / 6); hs.push([gg, M4(V3(x, h / 2, z))]); }); boxes(hs, gm); }
    if (E.town === "nyc") { const g = windowTex("#8d939b", "#ffe2a0"); const gm = new THREE.MeshStandardMaterial({ map: g.map, emissiveMap: g.em, emissive: 0xffffff, emissiveIntensity: 0, roughness: .6 }); this.winMats.push(gm); const hs = [];
      for (let i = 0; i < 90; i++) { const x = -260 + i * 6 + rnd() * 4, z = 300 + rnd() * 70, w = 8 + rnd() * 8, h = 18 + rnd() * rnd() * 90, gg = new THREE.BoxGeometry(w, h, w); const uv = gg.attributes.uv; for (let j = 0; j < uv.count; j++) uv.setXY(j, uv.getX(j) * w / 6, uv.getY(j) * h / 6); hs.push([gg, M4(V3(x, h / 2, z))]); } boxes(hs, gm);
      const land = new THREE.Mesh(new THREE.PlaneGeometry(700, 120), new THREE.MeshStandardMaterial({ color: 0x5e5a52, roughness: 1 })); land.rotation.x = -Math.PI / 2; land.position.set(0, .1, 330); S.add(land);
      this.boats = []; const bm = new THREE.MeshStandardMaterial({ color: 0x3b2f25, roughness: .8 }), sm = new THREE.MeshStandardMaterial({ color: 0xece6d6, roughness: .9, side: THREE.DoubleSide });
      for (let i = 0; i < 5; i++) { const g = new THREE.Group(), h = new THREE.Mesh(new THREE.BoxGeometry(7, 1.4, 2.2), bm); h.position.y = .5; g.add(h); const sail = new THREE.Mesh(new THREE.PlaneGeometry(4, 6), sm); sail.position.set(0, 4, 0); sail.rotation.y = Math.PI / 2; g.add(sail); g.position.set(-200 + rnd() * 400, 0, 80 + rnd() * 150); S.add(g); this.boats.push(g); } }
    if (E.extra === "mosque") { const st = new THREE.MeshStandardMaterial({ map: this.bt ? this.bt.map : null, color: 0xe7cfa8, roughness: 1 }), hs = [], X = -70, Z = 30, W = 80, D = 54, H = 8;
      [[0, -D / 2, W, 1.8], [0, D / 2, W, 1.8], [-W / 2, 0, 1.8, D], [W / 2, 0, 1.8, D]].forEach(([x, z, w, d]) => hs.push([new THREE.BoxGeometry(w, H, d), M4(V3(X + x, H / 2, Z + z))]));
      for (let i = 0; i <= 10; i++) [-D / 2, D / 2].forEach(z => hs.push([new THREE.CylinderGeometry(1.6, 1.8, H + 1, 12), M4(V3(X - W / 2 + i * W / 10, (H + 1) / 2, Z + z))]));
      for (let i = 0; i <= 6; i++) [-W / 2, W / 2].forEach(x => hs.push([new THREE.CylinderGeometry(1.6, 1.8, H + 1, 12), M4(V3(X + x, (H + 1) / 2, Z - D / 2 + i * D / 6))]));
      boxes(hs, st); }
    if (E.extra === "palace") { const a = ashlarTextures(); a.map.repeat.set(1, 1); const st = new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.normal, color: 0xe2c98f, roughness: .9 }); const hs = [];
      hs.push([new THREE.BoxGeometry(14, 16, 70), M4(V3(14, 8, 34))]); for (let i = 0; i < 9; i++) hs.push([new THREE.BoxGeometry(2.4, 22, 2.4), M4(V3(7, 11, 2 + i * 8.6))], [new THREE.ConeGeometry(1.8, 4, 4), M4(V3(7, 24, 2 + i * 8.6), qYv(Math.PI / 4))]);
      boxes(hs, st); const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, 9, 6, 4, 1), new THREE.MeshStandardMaterial({ color: 0x4a5056, roughness: .6, metalness: .3 })); rf.scale.set(1, 1, 5.5); rf.rotation.y = Math.PI / 4; rf.position.set(14, 19, 34);
      const br = new THREE.Mesh(new THREE.BoxGeometry(this.L.env.water.w + 20, 1.4, 12), new THREE.MeshStandardMaterial({ color: 0x5b6b62, roughness: .8 })); br.position.set(this.L.env.water.x, 3, -40); br.castShadow = true; S.add(br);
      for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 12), br.material); p.position.set(this.L.env.water.x - 12 + i * 6, 1.5, -40); S.add(p); } }
  }
  /* ---------- الخامات ---------- */
  mkMat(d) {
    let m; const wu = (s, weather) => { m.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <uv_vertex>", `#include <uv_vertex>
      { vec4 wp = modelMatrix * instanceMatrix * vec4(position,1.0); vWP = wp.xyz; vec3 an = abs(normalize(mat3(modelMatrix*instanceMatrix)*normal));
        vec2 wuv = an.x > .5 ? vec2(wp.z, wp.y) : (an.z > .5 ? vec2(wp.x, wp.y) : vec2(wp.x, wp.z)); wuv *= ${s.toFixed(3)};
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_NORMALMAP
        vNormalMapUv = wuv;
        #endif
        #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv = wuv;
        #endif
      }`);
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;");
      if (weather) sh.fragmentShader = sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      { float mv = .92 + .08 * sin(vWP.x * .37 + sin(vWP.z * .29) * 2.) * sin(vWP.z * .41 + vWP.y * .23 + sin(vWP.x * .17) * 2.);
        float gr = mix(.7, 1., smoothstep(0., 2.4, vWP.y));
        float st = 1. - .09 * smoothstep(.55, 1., sin(vWP.x * 2.3 + sin(vWP.z * 1.7) * 3.) * sin(vWP.z * 1.9 + vWP.x * .4)) * (.4 + .6 * fract(vWP.y * .11));
        diffuseColor.rgb *= mv * gr * st; }`); };
      m.customProgramCacheKey = () => "wu" + s + (weather ? "w" : ""); };
    const K = d.kind;
    if (K === "brick" || K === "glaze") { m = new THREE.MeshStandardMaterial({ map: this.bt.map, normalMap: this.bt.normal, roughnessMap: this.bt.rough, normalScale: K === "glaze" ? new THREE.Vector2(.45, .45) : new THREE.Vector2(1.1, 1.1), roughness: K === "glaze" ? .42 : 1, metalness: K === "glaze" ? .06 : 0, color: d.color, envMapIntensity: K === "glaze" ? 1 : .35 }); wu(.5, 1); }
    else if (K === "stone") { this.at = this.at || ashlarTextures(); m = new THREE.MeshStandardMaterial({ map: this.at.map, normalMap: this.at.normal, roughnessMap: this.at.rough, normalScale: new THREE.Vector2(1, 1), roughness: 1, color: d.color, envMapIntensity: .35 }); wu(.42, 1); }
    else if (K === "earth") { m = new THREE.MeshStandardMaterial({ map: this.sandT.map, normalMap: this.sandT.normal, roughness: 1, color: d.color, envMapIntensity: .25 }); wu(.12, 1); }
    else if (K === "glass") { this.gt = this.gt || glassTex(); m = new THREE.MeshStandardMaterial({ map: this.gt, roughness: .08, metalness: .85, color: d.color, envMapIntensity: 1.4 }); wu(.38); }
    else if (K === "concrete") { m = new THREE.MeshStandardMaterial({ map: this.sandT.map, roughness: .9, color: d.color }); wu(.2); }
    else m = new THREE.MeshStandardMaterial({ color: d.color, roughness: d.rough !== undefined ? d.rough : (K === "copper" ? .32 : .5), metalness: d.metal !== undefined ? d.metal : (K === "copper" ? .8 : .5) });
    m.userData.def = d; m.userData.c0 = m.color.clone(); m.userData.r0 = m.roughness; m.userData.m0 = m.metalness; return m;
  }
  /* ---------- موقع البناء ---------- */
  building() {
    const S = this.scene, L = this.L; this.bt = brickTextures();
    this.mats = L.mats.map(d => this.mkMat(d)); this.refl = this.mats.filter(m => m.metalness > .3 || m.roughness < .4);
    /* كتل البناء: InstancedMesh لكل (خامة × شكل) */
    const G = { box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(.5, .5, 1, 24) }, groups = new Map();
    this.B.forEach((b, gi) => { const key = b.m + "|" + b.g; let g = groups.get(key); if (!g) { g = { list: [] }; groups.set(key, g); } b.ii = g.list.length; g.list.push(gi); b.grp = g; });
    const mtx = new THREE.Matrix4(), col = new THREE.Color(), q0 = new THREE.Quaternion(); this.meshes = [];
    groups.forEach((g, key) => { const [m, gt] = key.split("|"), mesh = new THREE.InstancedMesh(G[gt], this.mats[+m], g.list.length); mesh.castShadow = mesh.receiveShadow = true; mesh.count = 0; g.mesh = mesh;
      g.list.forEach((gi, ii) => { const b = this.B[gi]; mtx.compose(V3(b.x, b.y, b.z), b.q || q0, V3(b.sx, b.sy, b.sz)); mesh.setMatrixAt(ii, mtx); const ao = clamp(.86 + b.yb / 40, .86, 1), v = .97 + rnd() * .05; col.setRGB(ao * v, ao * v * .985, ao * v * .97); mesh.setColorAt(ii, col); });
      mesh.frustumCulled = false; S.add(mesh); this.meshes.push(g); });
    /* أوتاد وحبال التخطيط */
    const stakeM = new THREE.MeshStandardMaterial({ color: 0x6d4c2c, roughness: .9 }), ropeM = new THREE.LineBasicMaterial({ color: 0xe8dcc0 });
    this.survey = new THREE.Group(); L.outline.forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), stakeM); s.position.set(x, .5, z); s.castShadow = true; this.survey.add(s); });
    this.survey.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(L.outline.concat([L.outline[0]]).map(([x, z]) => V3(x, .9, z))), ropeM)); S.add(this.survey);
    /* الساحة: أكوام المواد، حوض الطين، الفرن */
    this.yard = new THREE.Group(); S.add(this.yard); const Y = L.yard, steel = Y.pileKind === "steel";
    const pileM = steel ? new THREE.MeshStandardMaterial({ color: 0x5a5148, metalness: .6, roughness: .5 }) : new THREE.MeshStandardMaterial({ map: this.bt.map, normalMap: this.bt.normal, roughness: .93, color: 0xf0e0cc });
    this.carryMat = pileM; this.piles = [];
    Y.piles.forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z);
      if (steel) for (let l = 0; l < 4; l++) for (let a = 0; a < 5; a++) { const bm = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, 6), pileM); bm.position.set((a - 2) * .36, .15 + l * .31, 0); bm.castShadow = true; g.add(bm); }
      else for (let l = 0; l < 4; l++) for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const bk = new THREE.Mesh(new THREE.BoxGeometry(.95, .3, .5), pileM); bk.position.set((a - 1) + (l % 2) * .1, .15 + l * .31, (b - .5) * .55); bk.castShadow = bk.receiveShadow = true; g.add(bk); }
      this.yard.add(g); this.piles.push(V3(x + 1.6, 0, z + (z < 0 ? 1.6 : -1.6))); });
    if (Y.trough) { const tr = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, 1.2), new THREE.MeshStandardMaterial({ color: 0x5e4426, roughness: .9 })); tr.position.set(Y.trough[0], .25, Y.trough[1]); tr.castShadow = true; this.yard.add(tr);
      const mi = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1), new THREE.MeshStandardMaterial({ color: 0x4d3620, roughness: .35 })); mi.rotation.x = -Math.PI / 2; mi.position.set(Y.trough[0], .46, Y.trough[1]); this.yard.add(mi); }
    this.kilnFire = new THREE.PointLight(0xff8a3a, 0, 8); this.smokeSrc = null;
    if (Y.kiln) { const k = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.1, 2.6, 16), new THREE.MeshStandardMaterial({ color: 0x7a5434, roughness: .95 })); k.position.set(Y.kiln[0], 1.3, Y.kiln[1]); k.castShadow = k.receiveShadow = true; this.yard.add(k);
      this.kilnFire.position.set(Y.kiln[0], 1, Y.kiln[1] - 1.8); this.yard.add(this.kilnFire); this.smokeSrc = V3(Y.kiln[0], 2.8, Y.kiln[1]); }
    if (this.wk.modern) { /* كوخ الورشة */ const hut = new THREE.Mesh(new THREE.BoxGeometry(5, 2.6, 3), new THREE.MeshStandardMaterial({ color: this.k === "dubai" ? 0xe9e6df : 0x6d5a44, roughness: .8 })); hut.position.set(Y.piles[0][0] - 6, 1.3, Y.piles[0][1] - 4); hut.castShadow = true; this.yard.add(hut); }
    this.siteEntry = V3(Y.entry[0], 0, Y.entry[1]);
    /* السقالات أو الرافعة */
    this.poleM = new THREE.MeshStandardMaterial({ color: this.wk.modern ? 0x9aa0a6 : 0x8a6a40, roughness: .8, metalness: this.wk.modern ? .6 : 0 });
    this.scaf = new THREE.Group(); S.add(this.scaf); const pg = new THREE.CylinderGeometry(.06, .06, 1, 6);
    this.scafPoles = []; for (let i = 0; i < 40; i++) { const p = new THREE.Mesh(pg, this.poleM); p.castShadow = true; this.scaf.add(p); this.scafPoles.push(p); }
    if (L.scaf === "crane") this.makeCrane();
    this.ladderGeo = (() => { const Lg = []; [-.25, .25].forEach(x => Lg.push([new THREE.CylinderGeometry(.035, .035, 1, 6), M4(V3(x, .5, 0))])); for (let i = 0; i < 4; i++) Lg.push([new THREE.CylinderGeometry(.025, .025, .5, 5), M4(V3(0, i * .25 + .12, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)))]); return merge(Lg); })();
    /* التشطيبات */
    this.fin = new THREE.Group(); S.add(this.fin); this.torches = []; this.lightPts = []; this.beacons = []; this.flags = [];
    this.finItems = (L.finish ? L.finish(this.F()) : []).filter(x => x && x.o); this.finItems.forEach(x => { x.o.visible = false; this.fin.add(x.o); });
    /* ظلال تماس تحت كل مستوى (AO أرضي) */
    const blobTex = spriteTex("rgba(0,0,0,.55)", "rgba(0,0,0,0)"); this.blobTex = blobTex;
    this.aoPads = L.levels.map(l => { const w = l.shape === "rect" ? (l.wf ? l.wf(l.y) * 2 : l.w) + 6 : l.rx(l.y) * 2 + 6, d = l.shape === "rect" ? (l.df ? l.df(l.y) * 2 : l.d) + 6 : (l.rz ? l.rz(l.y) : l.rx(l.y)) * 2 + 6;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0, depthWrite: false })); p.rotation.x = -Math.PI / 2; p.position.set(l.x, l.y + .04, l.z); S.add(p); return p; });
    /* الجزيئات */
    const PN = this.Q.parts; this.pN = PN; this.pPos = new Float32Array(PN * 3); this.pVel = new Float32Array(PN * 3); this.pLife = new Float32Array(PN); this.pMax = new Float32Array(PN); this.pSize = new Float32Array(PN); this.pCol = new Float32Array(PN * 3); this.pKind = new Uint8Array(PN); this.pAlpha = new Float32Array(PN);
    const pg2 = new THREE.BufferGeometry(); pg2.setAttribute("position", new THREE.BufferAttribute(this.pPos, 3)); pg2.setAttribute("size", new THREE.BufferAttribute(this.pSize, 1)); pg2.setAttribute("col", new THREE.BufferAttribute(this.pCol, 3)); pg2.setAttribute("alpha", new THREE.BufferAttribute(this.pAlpha, 1));
    this.pGeo = pg2; const spr = spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)");
    this.points = new THREE.Points(pg2, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: spr }, scale: { value: innerHeight * .6 } },
      vertexShader: "attribute float size;attribute float alpha;attribute vec3 col;varying float vA;varying vec3 vC;uniform float scale;void main(){vA=alpha;vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*scale/-mv.z;gl_Position=projectionMatrix*mv;}",
      fragmentShader: "uniform sampler2D map;varying float vA;varying vec3 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC,t.a*vA);}" }));
    this.points.frustumCulled = false; S.add(this.points);
    const DN = 60; this.chips = new THREE.InstancedMesh(new THREE.BoxGeometry(.08, .06, .07), new THREE.MeshStandardMaterial({ color: this.wk.modern ? 0x8a8176 : 0xa27a50, roughness: .95 }), DN); this.chips.castShadow = true;
    this.chipD = Array.from({ length: DN }, () => ({ p: V3(0, -10, 0), v: V3(), r: new THREE.Euler(), w: V3(), life: 0 })); this.chipI = 0; S.add(this.chips);
    /* خامات العمال */
    const W = this.wk, cm = c => new THREE.MeshStandardMaterial({ color: c, roughness: .92 });
    this.wMats = { cloth: W.skirt === "kaunakes" ? new THREE.MeshStandardMaterial({ map: clothTex(W.cloth, "#b9a98a"), roughness: .95 }) : cm(W.cloth), shirt: cm(W.shirt || W.cloth), pants: cm(W.pants || "#4a4038"), vest: cm(W.vest || "#ff7a1a"),
      refl: new THREE.MeshStandardMaterial({ color: 0xe8f0c0, emissive: 0x9aa070, emissiveIntensity: .4, roughness: .3 }), sash: cm(W.sash || "#8a2f2a"),
      belt: cm("#6a4424"), band: W.head === "helmet" ? new THREE.MeshStandardMaterial({ color: W.band, roughness: .35, metalness: .05 }) : cm(W.band || "#9c3b28"),
      beard: cm("#1d1510"), eye: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: .3 }), sandal: cm("#5a3c22"), boot: cm("#2b241e"),
      wood: cm("#7c5a34"), metal: new THREE.MeshStandardMaterial({ color: 0x777b80, metalness: .8, roughness: .35 }), reed: cm("#b59a5a"), carry: this.carryMat,
      blob: new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: .8 }) };
    this.workers = []; this.lvTop = L.levels.map(() => 0);
  }
  /* أدوات التشطيبات (تستخدمها تعريفات المعالم) */
  F() {
    const self = this, M = c => new THREE.MeshStandardMaterial(c);
    const plane = (w, h, map, x, y, z, ry, opt) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(Object.assign({ map, transparent: true, alphaTest: .05, roughness: .6, side: THREE.DoubleSide }, opt || {}))); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
    return {
      glaze: M({ color: 0x2f6aa3, roughness: .25, metalness: .1 }), woodDark: M({ color: 0x4a2f18, roughness: .7 }),
      box(w, h, d, x, y, z, mat) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; return m; },
      torch(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); const st = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 1.4, 6), M({ color: 0x3a2a18 })); st.position.y = .7; g.add(st);
        const fl = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffb347 })); fl.position.y = 1.5; fl.scale.y = 1.6; g.add(fl); let Lt = null; if (self.Q.lights) { Lt = new THREE.PointLight(0xff9a40, 0, 14, 1.6); Lt.position.y = 1.6; g.add(Lt); } self.torches.push({ g, fl, L: Lt }); return g; },
      niches(half, y, n) { const g = new THREE.Group(), t = decalTex((c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "rgba(70,45,25,.75)"; c.beginPath(); c.moveTo(w * .2, h); c.lineTo(w * .2, h * .35); c.quadraticCurveTo(w * .5, h * .02, w * .8, h * .35); c.lineTo(w * .8, h); c.fill(); }, 64, 128);
        for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) { const u = -half + (i + .5) * half * 2 / n, a = s * Math.PI / 2, p = plane(1.2, 2.2, t, 0, y, 0, a); const v = V3(u, 0, -half - .03).applyAxisAngle(V3(0, 1, 0), -a); p.position.set(v.x, y, v.z); g.add(p); } return g; },
      relief(x, y, z, w, kind) { const t = decalTex((c, W, H) => { c.clearRect(0, 0, W, H); animalPath(c, W, H, kind); }, 512, 320); return plane(w, w * .62, t, x, y, z, 0, { roughness: .35, metalness: .05 }); },
      arcade(x, y, z, w, h) { const t = decalTex((c, W, H) => { c.clearRect(0, 0, W, H); const n = 8; for (let i = 0; i < n; i++) { const x0 = i * W / n; c.fillStyle = "rgba(110,80,50,.55)"; c.beginPath(); c.moveTo(x0 + W / n * .18, H); c.lineTo(x0 + W / n * .18, H * .4); c.arc(x0 + W / n * .5, H * .4, W / n * .32, Math.PI, 0); c.lineTo(x0 + W / n * .82, H); c.fill(); c.fillStyle = "rgba(240,220,190,.6)"; c.fillRect(x0, 0, W / n * .1, H); } }, 512, 128); return plane(w, h, t, x, y + h / 2, z, 0); },
      frieze(x, y, z, w) { const t = decalTex((c, W, H) => { c.clearRect(0, 0, W, H); const n = Math.round(W / 64); for (let i = 0; i < n; i++) { const cx = (i + .5) * W / n; c.fillStyle = "rgba(120,95,60,.75)"; c.beginPath(); c.ellipse(cx, H * .5, H * .28, H * .36, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = "rgba(240,225,195,.8)"; c.beginPath(); c.ellipse(cx, H * .48, H * .2, H * .27, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = "rgba(90,70,45,.8)"; c.fillRect(cx - 8, H * .42, 5, 4); c.fillRect(cx + 3, H * .42, 5, 4); } }, 512, 96); return plane(w, w * .18, t, x, y, z, 0); },
      window(x, y, z, a) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = -a + Math.PI / 2; const f = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.8, .15), M({ color: 0x5a3a22, roughness: .8 })); g.add(f); const gl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), M({ color: 0x1b2430, emissive: 0xffb760, emissiveIntensity: 0, roughness: .2 })); gl.position.z = .08; g.add(gl); self.winGlow = (self.winGlow || []).concat([gl.material]); return g; },
      flag(x, y, z, kind) { const g = new THREE.Group(); g.position.set(x, y, z); const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 5, 6), M({ color: 0xcccccc, metalness: .7, roughness: .3 })); p.position.y = 2.5; g.add(p);
        const t = decalTex((c, W, H) => { if (kind === "fr") { ["#1f3d8f", "#f3f3f3", "#d22c2c"].forEach((col, i) => { c.fillStyle = col; c.fillRect(i * W / 3, 0, W / 3 + 1, H); }); } else { c.fillStyle = "#d8a63a"; c.fillRect(0, 0, W, H); } }, 96, 64);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6, 8, 1), M({ map: t, side: THREE.DoubleSide, roughness: .8 })); fl.position.set(1.2, 4.1, 0); g.add(fl); self.flags.push(fl); return g; },
      pavilion(x, y, z, w) { const g = new THREE.Group(), wt = windowTex("#8e6f53", "#ffd690"); wt.map.repeat.set(w / 6, 1); wt.em.repeat.set(w / 6, 1); const m = M({ map: wt.map, emissiveMap: wt.em, emissive: 0xffffff, emissiveIntensity: 0, roughness: .7 }); self.winMats.push(m);
        [[0, -w / 2 + 1], [0, w / 2 - 1]].forEach(([px, pz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w - 4, 3, 1.6), m); b.position.set(x + px, y + 1.5, z + pz); b.castShadow = true; g.add(b); }); [[-w / 2 + 1, 0], [w / 2 - 1, 0]].forEach(([px, pz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3, w - 4), m); b.position.set(x + px, y + 1.5, z + pz); b.castShadow = true; g.add(b); }); return g; },
      lights(wf, H, col) { const pos = []; for (let y = 1; y < H; y += 1.6) { const w = wf(y); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; pos.push(Math.cos(a) * w * 1.41, y, Math.sin(a) * w * 1.41); } }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col || 0xffd27a, size: .9, transparent: true, opacity: 0, depthWrite: false, map: self.blobSpr || (self.blobSpr = spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)")) })); self.lightPts.push(p); return p; },
      beacon(x, y, z) { const m = new THREE.Mesh(new THREE.SphereGeometry(.5, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3030 })); m.position.set(x, y, z); self.beacons.push(m); return m; },
      flame(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); const f = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), M({ color: 0xffc84a, metalness: 1, roughness: .2, emissive: 0x7a4a00, emissiveIntensity: .6 })); f.scale.set(.9, 1.7, .9); g.add(f); return g; },
      clock(i, off, y) { const t = decalTex((c, W, H) => { c.fillStyle = "#1e2a2e"; c.fillRect(0, 0, W, H); c.fillStyle = "#f4ecd4"; c.beginPath(); c.arc(W / 2, H / 2, W * .42, 0, 7); c.fill(); c.strokeStyle = "#c9a54a"; c.lineWidth = 10; c.stroke();
        c.fillStyle = "#1a140a"; c.font = "bold 34px serif"; c.textAlign = "center"; c.textBaseline = "middle"; ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((n, k) => { const a = k / 12 * Math.PI * 2 - Math.PI / 2; c.fillText(n, W / 2 + Math.cos(a) * W * .33, H / 2 + Math.sin(a) * H * .33); });
        c.strokeStyle = "#111"; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2, H * .22); c.moveTo(W / 2, H / 2); c.lineTo(W * .68, H * .56); c.stroke(); }, 512, 512);
        const a = i * Math.PI / 2, p = plane(5.4, 5.4, t, 0, y, 0, -a, { roughness: .4, emissive: 0xffe3a0, emissiveIntensity: 0, emissiveMap: t }); const v = V3(0, 0, -off).applyAxisAngle(V3(0, 1, 0), -a); p.position.set(v.x, y, v.z); self.winGlow = (self.winGlow || []).concat([p.material]); return p; },
      tracery(i, off, y0, h) { const t = decalTex((c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "rgba(120,95,50,.6)"; c.lineWidth = 4; for (let k = 0; k < 4; k++) { const x0 = k * W / 4; c.strokeRect(x0 + 6, 4, W / 4 - 12, H - 8); for (let r = 0; r < 12; r++) { const yy = r * H / 12; c.beginPath(); c.moveTo(x0 + 6, yy + H / 12); c.quadraticCurveTo(x0 + W / 8, yy, x0 + W / 4 - 6, yy + H / 12); c.stroke(); } } }, 256, 1024);
        const a = i * Math.PI / 2, p = plane(7.6, h, t, 0, y0 + h / 2, 0, -a); const v = V3(0, 0, -off).applyAxisAngle(V3(0, 1, 0), -a); p.position.set(v.x, y0 + h / 2, v.z); return p; },
      lantern(x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 1.4), M({ color: 0x2a2a2a, emissive: 0xffe08a, emissiveIntensity: 0, roughness: .4 })); m.position.set(x, y, z); self.winGlow = (self.winGlow || []).concat([m.material]); return m; }
    };
  }
  makeCrane() {
    const g = new THREE.Group(), y = new THREE.MeshStandardMaterial({ map: latticeTex("#e7b419"), transparent: true, alphaTest: .4, side: THREE.DoubleSide, roughness: .6, metalness: .3 }), O = this.L.obst;
    const mast = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 1.6), y); mast.position.y = .5; const mg = new THREE.Group(); mg.add(mast); g.add(mg);
    const head = new THREE.Group(); g.add(head); const jibM = y.clone(); jibM.map = latticeTex("#e7b419"); const jib = new THREE.Mesh(new THREE.BoxGeometry(34, 1.4, 1.4), jibM); jib.position.x = 11; head.add(jib);
    const cw = new THREE.Mesh(new THREE.BoxGeometry(4, 2, 2.2), new THREE.MeshStandardMaterial({ color: 0x555a60, roughness: .8 })); cw.position.set(-6, -.4, 0); head.add(cw);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({ color: 0xe7b419, roughness: .5 })); cab.position.set(1.5, -1.6, 1.5); head.add(cab);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1, 4), new THREE.MeshStandardMaterial({ color: 0x222222 })); head.add(cable); const hook = new THREE.Mesh(new THREE.BoxGeometry(.6, .6, .6), new THREE.MeshStandardMaterial({ color: 0xdd3311, metalness: .5, roughness: .4 })); head.add(hook);
    const load = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, 5), this.carryMat || new THREE.MeshStandardMaterial({ color: 0x5a5148 })); head.add(load);
    g.position.set(O.x1 + 7, 0, O.z0 - 4); mast.castShadow = jib.castShadow = true; this.scene.add(g); this.crane = { g, mg, head, cable, hook, load, ph: 0 };
  }
  /* ---------- التقدم ---------- */
  frac() { return this.fo !== undefined ? this.fo : clamp(this.API.prog(this.k) / this.API.need, 0, 1); }
  target() { const f = this.frac(); return Math.floor(this.N * clamp((f - .03) / .9, 0, 1)); }
  setCounts() { this.meshes.forEach(g => { let lo = 0, hi = g.list.length; while (lo < hi) { const m = (lo + hi) >> 1; if (g.list[m] < this.shown) lo = m + 1; else hi = m; } g.mesh.count = lo; }); }
  applyShown(force) {
    const f = this.frac(); this.setCounts();
    const prep = clamp(f / .03, 0, 1); this.pad.material.opacity = prep * .9; this.survey.visible = f < .2; this.survey.children.forEach((c, i) => c.visible = prep > i / (this.survey.children.length + 1));
    this.yard.visible = f > .005 && f < 1;
    const fin = clamp((f - .93) / .07, 0, 1);
    this.mats.forEach(m => { const d = m.userData.def, k = clamp(fin / .45, 0, 1); if (d.fin !== undefined) m.color.copy(m.userData.c0).lerp(new THREE.Color(d.fin), k);
      if (d.finRough !== undefined) m.roughness = lerp(m.userData.r0, d.finRough, k); if (d.finMetal !== undefined) m.metalness = lerp(m.userData.m0, d.finMetal, k); });
    this.finItems.forEach(x => x.o.visible = fin >= x.at && fin > 0);
    this.tops(); this.aoPads.forEach((p, i) => { p.material.opacity = this.lvTop[i] ? .45 : 0; });
    this.scaf.visible = this.L.scaf !== "crane" && f > .03 && f < .985; if (this.scaf.visible) this.placeScaffold();
    if (this.crane) this.crane.g.visible = f > .03 && f < .985;
    if (force && f >= 1 && !this.API.celebrated(this.k)) setTimeout(() => this.celebrate(), 1200);
  }
  curBlock() { return this.B[Math.min(this.N - 1, Math.max(0, this.shown))]; }
  bTop(b) { return b.y + (b.q ? Math.max(b.sy, b.sx) * .5 : b.sy / 2); }
  tops() { this.lvTop = this.L.levels.map(() => 0); for (let i = 0; i < this.shown; i++) { const b = this.B[i], li = Math.min(b.lv || 0, this.lvTop.length - 1); this.lvTop[li] = Math.max(this.lvTop[li], this.bTop(b)); } }
  /* ---------- هندسة المستويات (للسلالم والسقالات) ---------- */
  hw(l, y) { return l.wf ? l.wf(y) : l.w / 2 - (l.bat || 0) * Math.max(0, y - l.y); }
  hd(l, y) { return l.df ? l.df(y) : l.d / 2 - (l.bat || 0) * Math.max(0, y - l.y); }
  rxz(l, y) { const rx = l.rx(y); return [rx, l.rz ? l.rz(y) : rx]; }
  contains(l, p) { if (l.shape === "rect") return Math.abs(p.x - l.x) <= this.hw(l, l.y) + .6 && Math.abs(p.z - l.z) <= this.hd(l, l.y) + .6; const [rx, rz] = this.rxz(l, l.y); return Math.pow((p.x - l.x) / rx, 2) + Math.pow((p.z - l.z) / rz, 2) <= 1.25; }
  perim(l, p, y, off) {
    if (l.shape === "rect") { const hx = this.hw(l, y) + .45, hz = this.hd(l, y) + .45, dx = p.x - l.x, dz = p.z - l.z;
      const c = [[Math.abs(dx - hx), 0], [Math.abs(dx + hx), 1], [Math.abs(dz + hz), 2], [Math.abs(dz - hz), 3]].sort((a, b) => a[0] - b[0])[0][1];
      if (c === 0) return { p: V3(l.x + hx, y, l.z + clamp(dz + off, -hz + 1, hz - 1)), out: V3(1, 0, 0) }; if (c === 1) return { p: V3(l.x - hx, y, l.z + clamp(dz + off, -hz + 1, hz - 1)), out: V3(-1, 0, 0) };
      if (c === 2) return { p: V3(l.x + clamp(dx + off, -hx + 1, hx - 1), y, l.z - hz), out: V3(0, 0, -1) }; return { p: V3(l.x + clamp(dx + off, -hx + 1, hx - 1), y, l.z + hz), out: V3(0, 0, 1) }; }
    const [rx, rz] = this.rxz(l, Math.max(y, l.y)), a = Math.atan2((p.z - l.z) / rz, (p.x - l.x) / rx) + off * .05;
    return { p: V3(l.x + Math.cos(a) * (rx + .45), y, l.z + Math.sin(a) * (rz + .45)), out: V3(Math.cos(a) / rx, 0, Math.sin(a) / rz).normalize() };
  }
  placeScaffold() {
    const b = this.curBlock(), Ls = this.L.levels, l = Ls[Math.min(b.lv || 0, Ls.length - 1)], h = this.bTop(b) + .6;
    const pts = []; if (l.shape === "rect") { const w = this.hw(l, b.y) * 2 + 1.4, d = this.hd(l, b.y) * 2 + 1.4; for (let i = 0; i < 9; i++) { pts.push([l.x - w / 2 + i * w / 8, l.z - d / 2]); pts.push([l.x - w / 2 + i * w / 8, l.z + d / 2]); } for (let j = 1; j < 8; j++) { pts.push([l.x - w / 2, l.z - d / 2 + j * d / 8]); pts.push([l.x + w / 2, l.z - d / 2 + j * d / 8]); } }
    else { const [rx, rz] = this.rxz(l, b.y); for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; pts.push([l.x + Math.cos(a) * (rx + .8), l.z + Math.sin(a) * (rz + .8)]); } }
    const y0 = l.y > .5 ? l.y : 0;
    this.scafPoles.forEach((p, i) => { const q = pts[i]; if (!q) { p.visible = false; return; } p.visible = true; p.scale.y = h - y0 + .8; p.position.set(q[0], y0 + (h - y0 + .8) / 2, q[1]); });
  }
  /* ---------- العمال ---------- */
  syncWorkers(first) {
    const jobs = this.API.jobs(this.k), want = []; jobs.forEach(j => { for (let i = 0; i < j.n; i++) want.push({ job: j, slot: i }); });
    want.splice(6);
    this.workers.forEach(w => { if (!w.leaving && !w.cheerOnly && !want.some(x => x.job.s === w.job.s && x.slot === w.slot)) this.leave(w); });
    want.forEach(x => { if (!this.workers.some(w => !w.leaving && w.job.s === x.job.s && w.slot === x.slot)) this.spawn(x.job, x.slot, first, this.workers.length); });
  }
  spawn(job, slot, first, idx) {
    const W = makeWorker(idx + slot, this.wMats, this.wk); this.scene.add(W.root);
    const w = { ...W, job, slot, st: "idle", t: 0, pos: V3(), yaw: Math.PI, P0: null, mixT: 1, task: "يوصل للموقع", stepT: 0, seq: [], stack: [], y: 0 };
    w.ladder = new THREE.Mesh(this.ladderGeo, this.poleM); w.ladder.visible = false; w.ladder.castShadow = true; this.scene.add(w.ladder);
    const pile = this.piles[(idx + slot) % this.piles.length];
    if (first) { w.pos.set(pile.x + slot * .9, 0, pile.z + .5); this.cycle(w); }
    else { w.pos.copy(this.siteEntry).add(V3(slot * 1.2, 0, 0)); w.seq = [{ a: "move", to: pile, anim: "walkTool", task: "جاي ماشي للموقع" }]; w.after2 = () => this.cycle(w); }
    w.root.position.copy(w.pos); this.workers.push(w); this.step(w);
  }
  pileOf(w) { return this.piles[(this.workers.indexOf(w) + w.slot) % this.piles.length]; }
  cycle(w) {
    if (w.leaving) return;
    if (this.frac() >= 1) { w.seq = [{ a: "pose", st: "cheer", dur: 9e9, task: "يحتفل بالإنجاز!" }]; return; }
    const b = this.curBlock(), fy = Math.max(0, b.yb), big = !this.wk.modern && rnd() < .45, anim = big ? "basket" : "carry", tgt = V3(b.x, 0, b.z), off = (this.workers.indexOf(w) % 3 - 1) * 1.6;
    const S = [{ a: "pose", st: "pick", dur: 1.1, task: this.wk.modern ? "ياخذ مواد من الساحة" : "ياخذ طابوق من الكومة", fn: () => { w.basket.visible = big; w.brick.visible = !big; } }];
    const lv = this.L.levels.map((l, i) => Object.assign({ i }, l)).filter(l => this.contains(l, tgt) && fy > l.y + .3).sort((a, b) => a.y - b.y);
    let yb = 0; const hops = [];
    lv.forEach((l, j) => {
      if (l.path) { const pts = l.path(fy); if (pts.length > 1) { S.push({ a: "move", to: pts[0].clone().setY(0), anim, y: yb, task: "يمشي للمنحدر" }); S.push({ a: "path", pts, anim, task: "يصعد المنحدر الحلزوني" }); hops.push({ path: pts }); yb = pts[pts.length - 1].y; } return; }
      const nx = lv[j + 1], aim = nx && nx.path ? nx.path(fy)[0] || tgt : tgt;
      const yt = Math.min(fy, l.y + l.h); if (yt - yb < .3) return;
      const a = this.perim(l, aim, yb, off), t = this.perim(l, aim, yt, off);
      const h = { base: a.p, top: t.p, out: a.out, tout: t.out, y0: yb, y1: yt }; hops.push(h);
      S.push({ a: "move", to: h.base.clone(), anim, y: yb, task: big ? "يشيل سلة طابوق على كتفه" : this.wk.modern ? "ينقل الحديد للبناء" : "ينقل طابوقة للبناء" }); S.push({ a: "climb", h, up: true }); yb = yt; });
    const last = hops[hops.length - 1], stand = tgt.clone();
    if (last && last.tout) stand.addScaledVector(last.tout, .9); else stand.add(V3((b.x >= 0 ? 1 : -1) * 1.1, 0, 0));
    S.push({ a: "move", to: stand, anim, y: Math.max(yb, fy && !hops.length ? 0 : fy), task: "ينقل المواد لمكانها" });
    S.push({ a: "work" }); S.push({ a: "rest" });
    hops.slice().reverse().forEach(h => { if (h.path) { S.push({ a: "path", pts: h.path.slice().reverse(), anim: "walk", task: "ينزل من المنحدر" }); return; }
      S.push({ a: "move", to: h.top.clone().addScaledVector(h.tout, -.7), anim: "walk", y: h.y1, task: "يرجع للسلّم" }); S.push({ a: "climb", h, up: false }); });
    S.push({ a: "move", to: this.pileOf(w), anim: "walk", y: 0, task: "يرجع للساحة" });
    w.seq = S; w.after2 = () => this.cycle(w);
  }
  leave(w) {
    w.leaving = true; w.brick.visible = w.basket.visible = false; const S = [{ a: "pose", st: "pick", dur: 1, task: "خلص شغله · يلمّ أدواته" }];
    w.stack.slice().reverse().forEach(h => { if (h.path) { S.push({ a: "path", pts: h.path.slice().reverse(), anim: "walkTool", task: "ينزل" }); return; } S.push({ a: "move", to: h.top.clone().addScaledVector(h.tout, -.7), anim: "walkTool", y: h.y1, task: "ينزل" }); S.push({ a: "climb", h, up: false }); });
    S.push({ a: "move", to: this.siteEntry.clone().add(V3(-8, 0, -8)), anim: "walkTool", y: 0, task: "خلص شغله · طالع من الموقع" }); S.push({ a: "gone" });
    w.seq = S; w.after2 = null; this.step(w);
  }
  setState(w, st) { w.P0 = w.cur || pose(w, "idle", 0); w.mixT = 0; w.st = st; w.t = 0; }
  route(a, b) {
    const O = this.L.obst, inside = p => p.x > O.x0 && p.x < O.x1 && p.z > O.z0 && p.z < O.z1;
    const seg = (p, q) => { for (let i = 1; i < 20; i++) { const r = p.clone().lerp(q, i / 20); if (inside(r)) return true; } return false; };
    if (inside(a) || inside(b) || !seg(a, b)) return [b.clone()];
    const m = 1.4, C = [V3(O.x0 - m, 0, O.z0 - m), V3(O.x1 + m, 0, O.z0 - m), V3(O.x1 + m, 0, O.z1 + m), V3(O.x0 - m, 0, O.z1 + m)];
    let best = null; C.forEach(c1 => { if (seg(a, c1)) return; if (!seg(c1, b)) { const Lx = a.distanceTo(c1) + c1.distanceTo(b); if (!best || Lx < best.L) best = { L: Lx, p: [c1, b.clone()] }; } else C.forEach(c2 => { if (c2 === c1 || seg(c1, c2) || seg(c2, b)) return; const Lx = a.distanceTo(c1) + c1.distanceTo(c2) + c2.distanceTo(b); if (!best || Lx < best.L) best = { L: Lx, p: [c1, c2, b.clone()] }; }); });
    return best ? best.p : [b.clone()];
  }
  step(w) {
    const x = w.seq.shift(); if (!x) { const f = w.after2; if (f) f(); if (w.seq.length) this.step(w); else if (!w.leaving && !w.cheerOnly) { this.setState(w, "idle"); w.dur = 1; w.after = () => { this.cycle(w); this.step(w); }; } return; }
    w.cmd = x; if (x.task) w.task = x.task;
    if (x.a === "move") { w.y = x.y || 0; w.free = false; w.path = w.y > .05 ? [x.to.clone()] : this.route(w.pos, x.to); w.walkAnim = x.anim; this.setState(w, "move"); w.pos.y = w.y; }
    else if (x.a === "path") { w.free = true; w.path = x.pts.map(p => p.clone()); w.walkAnim = x.anim; this.setState(w, "move"); }
    else if (x.a === "climb") { const h = x.h, d = h.top.clone().sub(h.base), len = d.length(); w.ladder.visible = true; w.ladder.position.copy(h.base).addScaledVector(h.out, .1); w.ladder.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); w.ladder.scale.set(1, len + .7, 1);
      const b0 = h.base.clone().addScaledVector(h.out, .35), t0 = h.top.clone().addScaledVector(h.tout, .35); w.pos.copy(x.up ? b0 : t0); w.yaw = Math.atan2(-h.out.x, -h.out.z) + Math.PI; w.task = x.up ? "يصعد السلّم" : "ينزل من السلّم";
      this.setState(w, "climb"); w.climb = { a: x.up ? b0 : t0, b: x.up ? t0 : b0, dur: clamp(len * .45, 1, 10) };
      w.after = () => { w.ladder.visible = false; if (x.up) { w.pos.copy(h.top).addScaledVector(h.tout, -.8); w.stack.push(h); } else { w.pos.copy(h.base).addScaledVector(h.out, .5); w.stack.pop(); } this.step(w); }; }
    else if (x.a === "pose") { this.setState(w, x.st); w.dur = x.dur; w.after = () => { x.fn && x.fn(); this.step(w); }; }
    else if (x.a === "work") {
      if (this.target() > this.shown) { w.task = (this.wk.modern ? "يركّب قطعة · " : "يرصف طابوقة · ") + this.phase(); this.setState(w, "place"); w.dur = 1.3;
        w.after = () => { this.placeBlock(w); w.brick.visible = w.basket.visible = false; this.setState(w, "hammer"); w.task = this.wk.modern ? "يثبّت البراغي بالمطرقة" : "يدق الطابوق حتى يثبت"; w.dur = 2.4 + rnd() * 1.6; w.after = () => this.step(w); }; }
      else { w.brick.visible = w.basket.visible = false; this.setState(w, "hammer"); w.task = this.wk.modern ? "يشد البراغي ويفحص الوصلات" : "يسوي الطين ويدق الطبقة"; w.dur = 3 + rnd() * 3; w.after = () => this.step(w); } }
    else if (x.a === "rest") { const r = rnd();
      if (r < .22) { this.setState(w, "wipe"); w.task = "يمسح عرقه"; w.dur = 2.2; w.after = () => this.step(w); }
      else if (r < .32 && w.pos.y < .1) { this.setState(w, "sit"); w.task = "ياخذ استراحة قصيرة"; w.dur = 5 + rnd() * 3; w.after = () => this.step(w); }
      else this.step(w); }
    else if (x.a === "gone") { this.scene.remove(w.root); this.scene.remove(w.ladder); const i = this.workers.indexOf(w); if (i >= 0) this.workers.splice(i, 1); if (this.sel === w) this.sel = null; if (this.follow === w) this.follow = null; }
  }
  phase() {
    const f = this.frac(), L = this.L;
    if (f < .03) return "تجهيز الأرض وتخطيط الموقع"; if (f >= 1) return "اكتمل البناء"; if (f >= .93) return L.finLab;
    const b = this.B[Math.max(0, this.shown - 1)] || this.B[0]; return (L.lab[b.k] || "البناء") + " · ارتفاع " + AR(Math.max(0, Math.round(this.bTop(b) * L.ms))) + " م";
  }
  placeBlock(w) {
    if (this.shown >= this.target()) return; const b = this.B[this.shown]; this.shown++; b.grp.mesh.count = Math.max(b.grp.mesh.count, b.ii + 1); this.pop = { b, t: 0 };
    const p = V3(b.x, b.y, b.z); this.dust(p, 14, .9); this.debris(p, 5);
    this.snd.thud(this.vol(p)); const li = Math.min(b.lv || 0, this.lvTop.length - 1); this.lvTop[li] = Math.max(this.lvTop[li], this.bTop(b)); if (this.shown % 12 === 0) this.applyShown(); this.hudUpdate();
  }
  /* ---------- مؤثرات ---------- */
  emit(p, v, life, size, col, kind) { const N = this.pN; let i = -1; for (let n = 0; n < N; n++) { const j = (this.pi = ((this.pi || 0) + 1) % N); if (this.pLife[j] <= 0) { i = j; break; } } if (i < 0) return;
    this.pPos.set([p.x, p.y, p.z], i * 3); this.pVel.set([v.x, v.y, v.z], i * 3); this.pLife[i] = this.pMax[i] = life; this.pSize[i] = size; this.pCol.set([col.r, col.g, col.b], i * 3); this.pKind[i] = kind || 0; }
  dust(p, n, s) { const c = new THREE.Color(this.wk.modern ? 0xcfc8bc : 0xd8bf94); for (let i = 0; i < n; i++) this.emit(p.clone().add(V3((rnd() - .5) * s, rnd() * .3, (rnd() - .5) * s)), V3((rnd() - .5) * 1.2, .4 + rnd() * .9, (rnd() - .5) * 1.2), 1.4 + rnd(), .7 + rnd() * .8, c, 0); }
  debris(p, n) { for (let i = 0; i < n; i++) { const d = this.chipD[this.chipI = (this.chipI + 1) % this.chipD.length]; d.p.copy(p).add(V3(0, .4, 0)); d.v.set((rnd() - .5) * 3, 1.5 + rnd() * 2, (rnd() - .5) * 3); d.w.set(rnd() * 9, rnd() * 9, rnd() * 9); d.life = 2.5; } }
  vol(p) { return clamp(1.4 - this.cam.position.distanceTo(p) / 90, .05, 1); }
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
      if (this.follow && this.workers.includes(this.follow)) { const p = this.follow.root.position; this.ctl.target.lerp(V3(p.x, p.y + 1.2, p.z), .06); const dir = this.cam.position.clone().sub(this.ctl.target), Lx = dir.length(); dir.y = Math.max(dir.y, Lx * .55); dir.setLength(clamp(Lx, 7, 12)); this.cam.position.lerp(this.ctl.target.clone().add(dir), .05); }
      else if (!this.userT || now - this.userT > 12000) { const a = .035 * dt, c = this.ctl.target, p = this.cam.position.clone().sub(c); p.applyAxisAngle(V3(0, 1, 0), a); this.cam.position.copy(c).add(p); }
      this.ctl.update();
    }
    if ((this.tHud = (this.tHud || 0) + dt) > 1) { this.tHud = 0; const tg = this.target(); if (tg - this.shown > 6) { this.shown = tg - 2; this.applyShown(); } this.hudUpdate(); this.tipDraw(); if (this.frac() >= 1 && !this.celebDone && !this.API.celebrated(this.k)) this.celebrate(); }
    if (this.pop) { this.pop.t += dt; const k = clamp(this.pop.t / .35, 0, 1), b = this.pop.b, m = new THREE.Matrix4(), e = ease(k); m.compose(V3(b.x, b.y + (1 - e) * .5, b.z), b.q || new THREE.Quaternion(), V3(b.sx * (.6 + .4 * e), b.sy * Math.max(.05, e), b.sz * (.6 + .4 * e))); b.grp.mesh.setMatrixAt(b.ii, m); b.grp.mesh.instanceMatrix.needsUpdate = true; if (k >= 1) this.pop = null; }
    this.r.render(this.scene, this.cam);
  }
  dayNight(dt) {
    const ov = this.L.env.sky === "overcast", P = 240, a = ((this.t + 40) / P) * Math.PI * 2, sy = Math.sin(a), sx = Math.cos(a), day = clamp(sy * 3 + .35, 0, 1), dusk = clamp(1 - Math.abs(sy) * 4, 0, 1), SH = this.L.sh;
    const sd = V3(sx * SH * 1.8, Math.max(sy, -.3) * SH * 2, -SH); this.sun.position.copy(sd); this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = (ov ? 1.6 : 3.4) * day; this.sun.color.setHSL(.1, .7 - day * .25, .7 + day * .2 - dusk * .1); this.moon.position.set(-sx * 70, Math.max(-sy, .2) * 80, 30); this.moon.intensity = (1 - day) * .55;
    this.hemi.intensity = (ov ? .55 : .25) + day * (ov ? 1.05 : .95); this.skyU.sunDir.value.copy(sd).normalize();
    const top = new THREE.Color(0x0b1330).lerp(new THREE.Color(ov ? 0x8d99a6 : 0x4f86c6), day), bot = new THREE.Color(0x1d2236).lerp(new THREE.Color(ov ? 0xc9cdd1 : 0xf2dcb0), day).lerp(new THREE.Color(0xf08a4a), dusk * (ov ? .2 : .55));
    this.skyU.top.value.copy(top); this.skyU.bot.value.copy(bot); this.scene.fog.color.copy(bot); this.stars.material.opacity = clamp(1 - day * 2, 0, 1) * (ov ? .3 : .9);
    this.r.toneMappingExposure = .75 + day * .35; const night = 1 - day; this.night = night;
    this.torches.forEach((t, i) => { const fl = .85 + Math.sin(this.t * 12 + i) * .1 + Math.sin(this.t * 7.3 + i * 2) * .06; t.fl.scale.set(fl, 1.6 * fl, fl); if (t.L) t.L.intensity = t.g.visible && this.fin.visible ? (night * 22 + 3) * fl : 0; });
    this.kilnFire.intensity = this.yard.visible && this.smokeSrc ? (5 + night * 18) * (.9 + Math.sin(this.t * 9) * .1) : 0;
    this.winMats.forEach(m => m.emissiveIntensity = clamp(night * 1.6 - .2, 0, 1.2)); (this.winGlow || []).forEach(m => m.emissiveIntensity = clamp(night * 1.4 - .1, 0, 1.1));
    this.lightPts.forEach((p, i) => p.material.opacity = p.parent && p.visible ? clamp(night * 1.5 - .2, 0, 1) * (.75 + Math.sin(this.t * 20 + i) * .25) : 0);
    this.beacons.forEach(b => b.visible = b.parent && b.parent.visible !== false && Math.sin(this.t * 3) > 0);
    this.refl.forEach(m => m.envMapIntensity = (m.userData.def.kind === "glass" ? 1.4 : 1) * (.25 + day * .85));
  }
  animWorld(dt) {
    this.wn.offset.x += dt * .012; this.wn.offset.y += dt * .03;
    this.palms.forEach(p => { const s = Math.sin(this.t * 1.1 + p.ph) * .035; p.cr.rotation.z = s; p.cr.rotation.x = s * .6; p.c2.rotation.z = s; });
    this.clouds.forEach((c, i) => { c.position.x += dt * (1.5 + i * .2); if (c.position.x > 520) c.position.x = -520; c.material.opacity = .25 + (1 - this.night) * .55; });
    (this.boats || []).forEach((b, i) => { b.position.x += dt * (1 + i * .3); if (b.position.x > 260) b.position.x = -260; b.rotation.z = Math.sin(this.t + i) * .04; });
    this.flags.forEach((f, i) => { const p = f.geometry.attributes.position; for (let v = 0; v < p.count; v++) { const x = p.getX(v); p.setZ(v, Math.sin(x * 2.2 - this.t * 5 + i) * .12 * (x + 1.2)); } p.needsUpdate = true; });
    if (this.crane && this.crane.g.visible) { const c = this.crane, b = this.curBlock(), h = Math.max(12, this.bTop(b) + 10); c.mg.scale.y = h; c.head.position.y = h + .7; c.ph += dt * .12; c.head.rotation.y = Math.sin(c.ph) * 1.4 - .8;
      const dl = 6 + (Math.sin(this.t * .4) * .5 + .5) * (h - 6); c.cable.scale.y = dl; c.cable.position.set(18, -dl / 2, 0); c.hook.position.set(18, -dl - .3, 0); c.load.position.set(18, -dl - .9, 0); c.load.rotation.y = this.t * .2; }
    if (this.smokeSrc && this.yard.visible && rnd() < dt * 3) this.emit(this.smokeSrc.clone().add(V3(rnd() - .5, 0, rnd() - .5)), V3(.3 + rnd() * .2, 1 + rnd() * .6, .1), 4 + rnd() * 2, 1.5 + rnd(), new THREE.Color(.42, .4, .38), 1);
    if (rnd() < dt * .08) { if (this.night > .6) this.snd.cricket(); else this.snd.bird(); }
  }
  animWorkers(dt) {
    this.workers.slice().forEach(w => {
      w.t += dt; w.mixT = Math.min(1, w.mixT + dt * 4); let cur;
      if (w.st === "move") {
        const tgt = w.path[0]; if (!tgt) { if (!w.free) w.pos.y = w.y; this.step(w); return; }
        const d = V3(tgt.x - w.pos.x, 0, tgt.z - w.pos.z), Lx = d.length(), sp = (w.walkAnim === "walk" || w.walkAnim === "walkTool" ? 1.45 : 1.05) * (w.leaving ? 1.15 : 1);
        if (w.free) { const dy = tgt.y - w.pos.y, L3 = Math.hypot(Lx, dy); if (L3 < .08) { w.pos.copy(tgt); w.path.shift(); } else { const k = Math.min(1, sp * dt / L3); w.pos.x += (tgt.x - w.pos.x) * k; w.pos.z += (tgt.z - w.pos.z) * k; w.pos.y += dy * k; } }
        else { if (Lx < .08) w.path.shift(); else { d.normalize(); w.pos.addScaledVector(d, Math.min(Lx, sp * dt)); } w.pos.y = w.y || 0; }
        if (Lx > .02) { const ty = Math.atan2(d.x, d.z) + Math.PI; let dy = ty - w.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); w.yaw += dy * Math.min(1, dt * 8); }
        cur = pose(w, w.walkAnim, w.t);
        w.stepT += dt; if (w.stepT > .42) { w.stepT = 0; this.snd.step(this.vol(w.pos) * .6); if (rnd() < .3 && w.pos.y < .1) this.emit(w.pos.clone().add(V3(0, .05, 0)), V3(0, .2, 0), .8, .35, new THREE.Color(0xd9c29a), 0); }
      } else if (w.st === "climb") {
        const c = w.climb, k = clamp(w.t / c.dur, 0, 1); w.pos.lerpVectors(c.a, c.b, k); cur = pose(w, "climb", w.t); if (k >= 1) { const a = w.after; w.after = null; a && a(); }
      } else {
        cur = pose(w, w.st, w.t);
        if (w.st === "hammer") { const cyc = (w.t * 1.5) % 1; if (cyc < (w.lastCyc || 0)) { this.snd.hammer(this.vol(w.pos)); const hp = V3(); w.mallet.getWorldPosition(hp); this.dust(hp, 4, .3); if (rnd() < .5) this.debris(hp, 2); } w.lastCyc = cyc; }
        if (w.dur !== undefined && w.t >= w.dur && w.after) { const a = w.after; w.after = null; w.dur = undefined; a(); }
      }
      w.cur = cur; applyPose(w, w.P0 && w.mixT < 1 ? w.P0 : cur, cur, w.mixT < 1 ? ease(w.mixT) : 1);
      w.root.position.copy(w.pos); w.root.rotation.y = w.yaw; if (w.blob) w.blob.visible = w.pos.y < .1;
    });
  }
  animFx(dt) {
    const N = this.pN; for (let i = 0; i < N; i++) { if (this.pLife[i] <= 0) { this.pAlpha[i] = 0; continue; } this.pLife[i] -= dt; const k = this.pLife[i] / this.pMax[i];
      this.pVel[i * 3 + 1] -= (this.pKind[i] === 2 ? 3.5 : 0) * dt; for (let a = 0; a < 3; a++) this.pPos[i * 3 + a] += this.pVel[i * 3 + a] * dt; if (this.pKind[i] !== 2) { this.pVel[i * 3] *= .98; this.pVel[i * 3 + 2] *= .98; this.pVel[i * 3 + 1] *= .97; }
      this.pAlpha[i] = this.pKind[i] === 1 ? Math.sin(k * Math.PI) * .35 : this.pKind[i] === 2 ? k : Math.sin(k * Math.PI) * .45; if (this.pKind[i] !== 2) this.pSize[i] += dt * (this.pKind[i] === 1 ? 1.6 : .9); }
    const ga = this.pGeo.attributes; ga.position.needsUpdate = ga.alpha.needsUpdate = ga.size.needsUpdate = ga.col.needsUpdate = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(); let any = false;
    this.chipD.forEach((d, i) => { if (d.life <= 0) { m.compose(V3(0, -50, 0), q, V3(1, 1, 1)); this.chips.setMatrixAt(i, m); return; } any = true; d.life -= dt; d.v.y -= 9.8 * dt; d.p.addScaledVector(d.v, dt); const fl = this.floorAt(d.p);
      if (d.p.y < fl) { d.p.y = fl; d.v.y *= -.35; d.v.x *= .6; d.v.z *= .6; d.w.multiplyScalar(.5); }
      d.r.x += d.w.x * dt; d.r.y += d.w.y * dt; d.r.z += d.w.z * dt; q.setFromEuler(d.r); m.compose(d.p, q, V3(1, 1, 1)); this.chips.setMatrixAt(i, m); });
    if (any || this.chipsWas) this.chips.instanceMatrix.needsUpdate = true; this.chipsWas = any;
  }
  floorAt(p) { if (this.L.solid === false) return .03; const Ls = this.L.levels; for (let i = Ls.length - 1; i >= 0; i--) if (this.lvTop[i] && this.contains(Ls[i], p) && p.y > this.lvTop[i] - 1.5) return this.lvTop[i]; return .03; }
  /* ---------- الاحتفال السينمائي ---------- */
  celebrate() {
    if (this.celebDone) return; this.celebDone = true; this.API.celebrated(this.k, true); this.snd.start(); this.snd.fanfare(); this.cine = { t: 0 };
    const fr = this.L.front;
    if (!this.workers.length) for (let i = 0; i < 4; i++) { const W = makeWorker(i, this.wMats, this.wk); this.scene.add(W.root); const w = { ...W, job: { s: 0, end: 0 }, slot: i, st: "cheer", t: rnd(), pos: V3(fr[0] - 4.5 + i * 3, 0, fr[1]), yaw: 0, P0: null, mixT: 1, task: "يحتفل بالإنجاز!", ladder: new THREE.Mesh(), seq: [], stack: [], y: 0, cheerOnly: 1 }; w.dur = 9e9; w.root.position.copy(w.pos); this.workers.push(w); }
    else this.workers.forEach(w => { w.brick.visible = w.basket.visible = false; w.ladder.visible = false; this.setState(w, "cheer"); w.seq = []; w.dur = 12; w.task = "يحتفل بالإنجاز!"; w.after = () => { w.seq = []; w.after2 = null; }; });
    this.el.querySelector("#z3cel").classList.add("on"); setTimeout(() => this.el && this.el.querySelector("#z3cel").classList.remove("on"), 7000);
  }
  cineStep(dt) {
    const c = this.cine, C = this.L.cine; c.t += dt; const k = c.t / 12, a = k * Math.PI * 2 - 2.3, R = C.r - Math.sin(k * Math.PI) * C.r * .22;
    this.cam.position.set(Math.cos(a) * R, C.h + Math.sin(k * Math.PI) * C.h, Math.sin(a) * R); this.cam.lookAt(0, C.look, 2); this.ctl.target.set(0, C.look, 2);
    if (rnd() < dt * 5) { const p = V3((rnd() - .5) * C.r * .5, C.look * 1.6 + rnd() * 10, (rnd() - .5) * C.r * .4), col = new THREE.Color().setHSL(rnd(), .9, .6); for (let i = 0; i < 26; i++) { const v = V3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(4 + rnd() * 3); this.emit(p, v, 1.6 + rnd() * .6, .9, col, 2); } }
    if (c.t > 12) { this.cine = null; this.userT = performance.now(); }
  }
  /* ---------- الواجهة ---------- */
  hudUpdate(force) {
    const el = this.el; if (!el) return; const f = this.frac(), pc = Math.floor(f * 1000) / 10, W = this.API.wallet(), jobs = this.API.jobs(this.k);
    el.querySelector("#z3wv").textContent = this.API.hm(W); el.querySelector("#z3pc").textContent = AR(pc >= 100 ? 100 : pc.toFixed(1)) + "٪"; el.querySelector("#z3pb").style.width = (f * 100) + "%";
    el.querySelector("#z3ph").textContent = this.phase();
    const bot = el.querySelector("#z3bot"), now = this.API.now();
    if (f >= 1) { if (this.botKey !== "fin") { this.botKey = "fin"; bot.innerHTML = `<div class="z3card fin"><b>🏆 ${this.info.n} مكتمل</b><small>${this.info.info}</small></div>`; } return; }
    if (jobs.length) {
      const nW = jobs.reduce((a, j) => a + j.n, 0), end = Math.max(...jobs.map(j => j.end)), left = end - now;
      const key = nW + "|" + jobs.length; if (force || this.botKey !== key) { this.botKey = key;
        bot.innerHTML = `<div class="z3card"><div class="z3cd"><span class="z3ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg></span><div><small>${AR(nW)} ${nW > 1 ? "عمال يشتغلون" : "عامل يشتغل"} هسه</small><b id="z3cdv"></b></div></div><div class="z3jobs">${jobs.map((j, i) => `<div><span>${j.n > 1 ? AR(j.n) + " عمال" : "عامل"} · ${this.API.hm(j.m)}</span><i id="z3j${i}"></i></div>`).join("")}</div><button type="button" class="z3more" id="z3add">+ شغّل عامل ثاني</button></div>`;
        bot.querySelector("#z3add").onclick = () => this.ask(); }
      bot.querySelector("#z3cdv").textContent = fmtT(left); jobs.forEach((j, i) => { const e = bot.querySelector("#z3j" + i); if (e) e.textContent = "باقي " + fmtT(j.end - now); });
    } else {
      const key = "idle" + (W >= 15 ? 1 : 0); if (force || this.botKey !== key) { this.botKey = key;
        bot.innerHTML = W >= 15 ? `<button type="button" class="z3go" id="z3go"><span>شغّل عامل بناء</span><small>عندك ${this.API.hm(W)} من مخزون دراستك</small></button>` : `<div class="z3card"><b>الموقع هادئ هسه</b><small>ادرس وجمّع ساعات بمخزونك، وارجع شغّل عمال يكملون البناء. كل دقيقة دراسة = دقيقة شغل.</small></div>`;
        const g = bot.querySelector("#z3go"); if (g) g.onclick = () => this.ask(); }
    }
  }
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
<div class="z3sum"><div><small>المدة الحقيقية</small><b>${this.API.hm(mins)}</b></div><div><small>الكلفة من مخزونك</small><b>${this.API.hm(cost)}</b></div><div><small>يخلص الساعة</small><b>${new Date(this.API.now() + mins * 60000).toLocaleTimeString("ar-IQ-u-nu-latn", { hour: "numeric", minute: "2-digit" })}</b></div></div>
${cost > W ? `<p class="z3bad">مخزونك ما يكفي. قلل المدة أو عدد العمال.</p>` : n > maxN ? `<p class="z3bad">الموقع يتحمّل ٦ عمال بنفس الوقت.</p>` : ""}
<button type="button" class="z3start" ${ok ? "" : "disabled"}>ابدأ البناء</button><button type="button" class="z3cancel">مو هسه</button></div>`;
      sh.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const v = b.dataset.m; if (v === "cu") { custom = true; mins = clamp(mins, 5, Math.max(5, W)); } else { custom = false; mins = v === "all" ? Math.max(1, Math.floor(Math.min(W, room) / n)) : +v; } draw(); });
      sh.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { n = clamp(n + +b.dataset.n, 1, 4); draw(); });
      const r = sh.querySelector("#z3r"); if (r) r.oninput = () => { mins = +r.value; sh.querySelector(".z3rg b").textContent = this.API.hm(mins); const c = sh.querySelector(".z3sum div:nth-child(2) b"); if (c) c.textContent = this.API.hm(mins * n); sh.querySelector(".z3start").disabled = !(mins * n <= W); }; if (r) r.onchange = draw;
      sh.querySelector(".z3cancel").onclick = () => sh.remove();
      sh.querySelector(".z3start").onclick = () => { const res = this.API.start(this.k, mins, n); if (res.err) { window.toast && window.toast(res.err); return; } sh.remove(); this.syncWorkers(); this.hudUpdate(true); this.follow = this.workers[this.workers.length - 1]; this.userT = 0; window.toast && window.toast("👷 العمال جايين للموقع"); };
    };
    if (W < 1) { window.toast && window.toast("مخزونك فارغ، ادرس قليلاً ثم ارجع"); return; }
    if (room <= 0) { window.toast && window.toast("المعلم مكتمل"); return; }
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
    if (this.envRT) this.envRT.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { }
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
export { makeWorker, pose, applyPose, QUAL, getQ, masonry, sandTextures, spriteTex, decalTex, windowTex, merge, M4, cv, normalFrom, vnoise };
