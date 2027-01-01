/* الصف الواقعي ثلاثي الأبعاد — «يدرسون الآن»: صف عراقي حقيقي (رحلات خشب، سبورة، مراوح سقفية، شبابيك وضوء الشمس)
   وكل طالب يدرس هسه گاعد على رحلته يكتب، واسمه فوگ راسه */
import * as THREE from "./lib3d/three.js";
import { RoundedBoxGeometry as RoundedBox } from "./lib3d/RoundedBoxGeometry.js";
import { RoomEnvironment } from "./lib3d/RoomEnvironment.js";
import { makeWorker, pose, applyPose, QUAL, getQ, masonry, sandTextures, spriteTex, decalTex, merge, M4, cv, normalFrom, vnoise } from "./zig3d.js";
/* خشب صنوبر أصفر بعروق (مثل رحلات المدارس) */
function pineTex() { const S = 512, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d"), n = vnoise(77), A = g.createImageData(S, S), H = k.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, w = n.fbm(x * .004, y * .05, 3), ring = Math.sin((y * .09 + w * 18 + n(x * .01, y * .02) * 4)) * .5 + .5, knot = Math.max(0, 1 - Math.hypot(x - 330, y - 260) / 26);
    const v = .86 + ring * .12 - knot * .35 + (n(x * .3, y * .3) - .5) * .05; A.data[i] = 128 * v; A.data[i + 1] = 84 * v; A.data[i + 2] = 52 * v; A.data[i + 3] = 255; const hv = 128 + ring * 30 - knot * 40; H.data[i] = H.data[i + 1] = H.data[i + 2] = hv; H.data[i + 3] = 255; }
  g.putImageData(A, 0, 0); k.putImageData(H, 0, 0); const t = new THREE.CanvasTexture(a); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; const tn = new THREE.CanvasTexture(normalFrom(h, 1.2)); tn.wrapS = tn.wrapT = THREE.RepeatWrapping; return { map: t, normal: tn }; }

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let SD = 5; const rnd = () => (SD = (SD * 16807) % 2147483647) / 2147483647;
const hsh = t => { let h = 0; t = String(t || ""); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };

/* v454: صف أكبر: ٣ أعمدة رحلات (كل رحلة طالبين) والصفوف حسب قوة الجهاز: ٣٠ / ٤٨ / ٦٠ طالب */
const COLS = 3, PER = COLS * 2, DESK_Z = 1.42; let ROWS = 8;
const ROWS_Q = { low: 5, mid: 8, high: 10, ultra: 10 }, LIVE_Q = { low: 8, mid: 12, high: 16, ultra: 26 };
export function mount(sc, onPick) { return new Room(sc, onPick); }

class Room {
  constructor(sc, onPick) {
    this.sc = sc; this.onPick = onPick; const qn = getQ(); this.Q = QUAL[qn]; ROWS = ROWS_Q[qn] || 8; this.liveN = LIVE_Q[qn] || 14; this.cap = PER * ROWS; this.students = new Map();
    const c = this.c = document.createElement("canvas"); c.className = "cls3c"; sc.appendChild(c);
    this.tags = document.createElement("div"); this.tags.className = "cls3t"; sc.appendChild(this.tags);
    const r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: this.Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, this.Q.pr)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = !!this.Q.sh; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0xe9e7e1);
    this.cam = new THREE.PerspectiveCamera(50, 1, .05, 100);
    this.build(); this.extras(); this.modern(); this.teacherBuild(); this.resize(); window.__cls3 = this;
    /* v580: تحكّم 360° من داخل الصف — تلف بكل الاتجاهات، تكبّر بالقرصة، ودوس على الأرض حتى تمشي. ما تكدر تطلع برا الصف أبداً */
    this.look = { yaw: Math.PI, pitch: -.2, tyaw: Math.PI, tpitch: -.2, fov: this.cam.fov, tfov: this.cam.fov, pos: V3(0, 1.62, -this.D / 2 + 1.8), tpos: null };
    this.ctl = { update: () => this.lookStep(), dispose: () => { this.lookOff(); if (this.joy) this.joy.remove(); } }; this.lookOn(c); this.joyOn(); this.lookStep(true);
    let down = null; c.addEventListener("pointerdown", e => down = [e.clientX, e.clientY, performance.now()]);
    c.addEventListener("pointerup", e => { if (!down) return; if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 400) { if (!this.pick(e.clientX, e.clientY)) this.walkTo(e.clientX, e.clientY); } down = null; });
    this.ray = new THREE.Raycaster(); this.t = 0; this.last = performance.now();
    this.onResize = () => this.resize(); addEventListener("resize", this.onResize);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  resize() { const w = this.sc.clientWidth || innerWidth, h = this.sc.clientHeight || Math.round(innerHeight * .72); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w / h < 1 ? 62 : 50; if (this.look) { this.look.fov = this.look.tfov = this.cam.fov; } this.cam.updateProjectionMatrix(); this.W = w; this.H = h; }
  /* ---------- الغرفة: مثل صفوف مدارسنا الحقيقية ---------- */
  build() {
    const S = this.scene, W = 11, D = this.D = 2.8 + ROWS * DESK_Z + 1.9, H = 3.5; this.Wd = W;
    const M = o => new THREE.MeshStandardMaterial(o), T = (c, rx, ry, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
    const N = vnoise(91);
    /* أرضية موزائيك (ترازو) */
    /* v582: أرضية باركيه خشب بلوط (ألواح طويلة) */
    const fs = 1024, fa = cv(fs, fs), fh = cv(fs, fs), g1 = fa.getContext("2d"), g2 = fh.getContext("2d"), A = g1.createImageData(fs, fs), Hh = g2.createImageData(fs, fs), PW = fs / 6;
    for (let y = 0; y < fs; y++) for (let x = 0; x < fs; x++) { const i = (y * fs + x) * 4, col = Math.floor(x / PW), off = (col * 397) % fs, yy = (y + off) % fs, plank = Math.floor(yy / (fs / 2)), seed = col * 7 + plank * 13,
        w = N.fbm(x * .006 + seed, yy * .05, 3), ring = Math.sin(yy * .035 + w * 9 + seed) * .5 + .5, tone = .82 + ((seed * 37) % 17) / 100, v = tone + ring * .1 + (N(x * .4, yy * .4) - .5) * .04,
        gap = (x % PW < 2 || yy % (fs / 2) < 2) ? .45 : 1;
      A.data[i] = 186 * v * gap; A.data[i + 1] = 138 * v * gap; A.data[i + 2] = 92 * v * gap; A.data[i + 3] = 255; const hv = gap < 1 ? 60 : 128 + ring * 20; Hh.data[i] = Hh.data[i + 1] = Hh.data[i + 2] = hv; Hh.data[i + 3] = 255; }
    g1.putImageData(A, 0, 0); g2.putImageData(Hh, 0, 0);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ map: T(fa, W / 4, D / 4, 1), normalMap: T(normalFrom(fh, 1.6), W / 4, D / 4), roughness: .28, envMapIntensity: 1.2 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    /* جدران بياض مع إزار أخضر غامج لامع (مثل الصورة الحقيقية) */
    const pl = sandTextures(); pl.normal.repeat.set(5, 3);
    const wood = pineTex(); wood.map.repeat.set(6, 1); wood.normal.repeat.set(6, 1);
    const wallM = M({ color: 0xf3ece0, normalMap: pl.normal, normalScale: new THREE.Vector2(.1, .1), roughness: .9 }), dado = M({ map: wood.map, normalMap: wood.normal, color: 0xb07a52, roughness: .45, envMapIntensity: .9 }), trim = M({ color: 0xd4a72c, roughness: .28, metalness: .85 }), base = M({ color: 0x2a1c12, roughness: .5 });
    const wall = (w, h, x, y, z, ry, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; p.receiveShadow = true; S.add(p); return p; };
    wall(W, H, 0, H / 2, -D / 2, 0, wallM); wall(W, H, 0, H / 2, D / 2, Math.PI, wallM); wall(D, H, W / 2, H / 2, 0, -Math.PI / 2, wallM);
    const DH = 1.05; wall(W, DH, 0, DH / 2, -D / 2 + .004, 0, dado); wall(W, DH, 0, DH / 2, D / 2 - .004, Math.PI, dado); wall(D, DH, W / 2 - .004, DH / 2, 0, -Math.PI / 2, dado);
    [[0, -D / 2 + .006, 0], [0, D / 2 - .006, Math.PI]].forEach(([x, z, r]) => { wall(W, .1, x, .05, z, r, base); });
    wall(D, .1, W / 2 - .006, .05, 0, -Math.PI / 2, base);
    /* خطوط خضرة على الجدار الأمامي */
    [[2.65, .05], [1.55, .05]].forEach(([y, h]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(5.6, h, .02), trim); s.position.set(-.3, y, -D / 2 + .01); S.add(s); });
    /* جدار الشبابيك (يسار) بإطارات صفرة وزجاج مضوّي */
    const winZ = [], nW = Math.max(2, Math.round(D / 3.4)); for (let i = 0; i < nW; i++) winZ.push(-D / 2 + 1.6 + i * (D - 2.6) / Math.max(1, nW - 1));
    const WH = 1.9, WY = 1.2, WW = 2.4;
    const segs = []; let z0 = -D / 2; winZ.forEach(z => { segs.push([z0, z - WW / 2]); z0 = z + WW / 2; }); segs.push([z0, D / 2]);
    segs.forEach(([a, b]) => { if (b - a > .01) { wall(b - a, H, -W / 2, H / 2, (a + b) / 2, Math.PI / 2, wallM); wall(b - a, DH, -W / 2 + .004, DH / 2, (a + b) / 2, Math.PI / 2, dado); } });
    /* v454: منظر حقيقي ورا الشباك: سما، نخل، بيوت وسياج المدرسة (بالليل: سما غامجة ونجوم وشبابيك مضوية) */
    const night = (() => { const h = new Date().getHours(); return h < 6 || h >= 18; })(); this.night = night;
    const glow = decalTex((g, w, h) => { const sky = g.createLinearGradient(0, 0, 0, h * .78);
      if (night) { sky.addColorStop(0, "#0b1430"); sky.addColorStop(1, "#24345e"); } else { sky.addColorStop(0, "#6fb6ec"); sky.addColorStop(.6, "#bfe1f7"); sky.addColorStop(1, "#f4ecd8"); }
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      if (night) { for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,240,${.3 + rnd() * .7})`; g.fillRect(rnd() * w, rnd() * h * .55, 1.4, 1.4); } g.fillStyle = "#f3efd9"; g.beginPath(); g.arc(w * .78, h * .16, 13, 0, 7); g.fill(); }
      else { g.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 5; i++) { const cx = rnd() * w, cy = h * (.08 + rnd() * .25); for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(cx + (k - 3) * 14, cy + Math.sin(k) * 5, 22, 11, 0, 0, 7); g.fill(); } } }
      /* بيوت بعيدة بلون الطابوق */
      for (let i = 0; i < 9; i++) { const bw = 40 + rnd() * 70, bh = 30 + rnd() * 60, bx = i * w / 8 - 20 + rnd() * 20, by = h * .72 - bh;
        g.fillStyle = night ? "#1a2036" : ["#d8c3a0", "#cdb28a", "#e2d2b4", "#c9a982"][i % 4]; g.fillRect(bx, by, bw, bh);
        for (let k = 0; k < 4; k++) { g.fillStyle = night ? (rnd() < .5 ? "#f6d58a" : "#2a3150") : "rgba(70,60,50,.45)"; g.fillRect(bx + 6 + (k % 2) * (bw / 2 - 4), by + 8 + Math.floor(k / 2) * 18, 9, 10); } }
      /* نخل */
      const palm = (x, y, s) => { g.strokeStyle = night ? "#10131f" : "#6b4f2e"; g.lineWidth = 6 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8 * s, y - 70 * s, x + 3 * s, y - 120 * s); g.stroke();
        g.fillStyle = night ? "#0d1220" : "#3f6b2f"; for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; g.save(); g.translate(x + 3 * s, y - 120 * s); g.rotate(a); g.beginPath(); g.ellipse(26 * s, 6 * s, 30 * s, 6 * s, .35, 0, 7); g.fill(); g.restore(); } };
      palm(w * .18, h * .8, 1); palm(w * .62, h * .82, 1.2); palm(w * .9, h * .8, .9);
      /* سياج المدرسة والساحة */
      g.fillStyle = night ? "#20263a" : "#e6dcc8"; g.fillRect(0, h * .72, w, h * .1); g.fillStyle = night ? "#161b2b" : "#bfae90"; for (let x = 0; x < w; x += 34) g.fillRect(x, h * .7, 6, h * .12);
      g.fillStyle = night ? "#1b1f2e" : "#d9c9a8"; g.fillRect(0, h * .82, w, h * .18); }, 512, 512);
    const glassM = new THREE.MeshBasicMaterial({ map: glow, toneMapped: false }), frameM = M({ color: 0xd9b23a, roughness: .45, metalness: .2 });
    winZ.forEach(z => { wall(WW, WY, -W / 2, WY / 2, z, Math.PI / 2, wallM); wall(WW, DH, -W / 2 + .004, DH / 2, z, Math.PI / 2, dado); wall(WW, H - WY - WH, -W / 2, H - (H - WY - WH) / 2, z, Math.PI / 2, wallM);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), glassM); gl.position.set(-W / 2 - .02, WY + WH / 2, z); gl.rotation.y = Math.PI / 2; S.add(gl);
      const L = []; const bar = (y, zz, w, h) => L.push([new THREE.BoxGeometry(.09, h, w), M4(V3(-W / 2 + .02, y, z + zz))]);
      bar(WY, 0, WW + .1, .08); bar(WY + WH, 0, WW + .1, .08); bar(WY + WH * .62, 0, WW, .06); bar(WY + WH / 2, -WW / 2, .08, WH); bar(WY + WH / 2, WW / 2, .08, WH); for (let k = 1; k < 3; k++) bar(WY + WH / 2, -WW / 2 + k * WW / 3, .06, WH);
      const fr = new THREE.Mesh(merge(L), frameM); fr.castShadow = true; S.add(fr);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(.22, .04, WW + .2), M({ color: 0xe8e6e0, roughness: .5 })); sill.position.set(-W / 2 + .1, WY - .02, z); S.add(sill); });
    /* السقف، النيون، والمراوح */
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ color: 0xf6f5f1, roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; S.add(ceil);
    const tubeM = M({ color: 0xffffff, emissive: 0xfff6e6, emissiveIntensity: 2.6 }), houseM = M({ color: 0xdedbd4, roughness: .4, metalness: .5 });
    for (let i = 0; i < 3; i++) [-3.3, .35, 3.9].forEach(x => { const zz = -D / 2 + 2.2 + i * (D - 3.6) / 2; const h0 = new THREE.Mesh(new THREE.BoxGeometry(1.24, .03, 1.24), houseM); h0.position.set(x, H - .015, zz); S.add(h0); const t = new THREE.Mesh(new THREE.BoxGeometry(1.14, .012, 1.14), tubeM); t.position.set(x, H - .034, zz); S.add(t); });
    this.fans = []; const fanM = M({ color: 0xe3e1db, roughness: .45, metalness: .25 });
    [-D / 2 + 3.4, -D / 2 + 3.4 + (D - 5) / 2, D / 2 - 1.8].flatMap(z => [[-2.2, z], [2.9, z]]).forEach(([fx, z]) => { const g = new THREE.Group(); g.position.set(fx, H - .5, z); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .45, 8), fanM); rod.position.y = .23; g.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.13, .11, .14, 20), fanM); g.add(hub); const bl = new THREE.Group(); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.72, .012, .13), fanM); b.position.x = .46; b.rotation.x = .12; const p = new THREE.Group(); p.rotation.y = k * 2.094; p.add(b); bl.add(p); } g.add(bl); S.add(g); this.fans.push(bl); });
    /* سبورة بيضة بإطار ألمنيوم، مكتوب عليها بالماركر */
    const drawB = (g, w, h) => { const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, "#14110a"); bg.addColorStop(.6, "#0a0906"); bg.addColorStop(1, "#1d1608"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
      const gl = g.createRadialGradient(w * .5, h * .3, 10, w * .5, h * .3, w * .6); gl.addColorStop(0, "rgba(245,197,66,.22)"); gl.addColorStop(1, "rgba(245,197,66,0)"); g.fillStyle = gl; g.fillRect(0, 0, w, h);
      g.direction = "rtl"; g.textAlign = "center"; const d = new Date(), days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      g.fillStyle = "#bfae84"; g.font = "30px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText(days[d.getDay()] + "  ·  " + d.toLocaleDateString("ar-IQ-u-nu-latn"), w / 2, h * .17);
      const tg = g.createLinearGradient(0, h * .25, 0, h * .5); tg.addColorStop(0, "#FFF2C4"); tg.addColorStop(.5, "#F5C542"); tg.addColorStop(1, "#C8901C"); g.fillStyle = tg; g.font = "bold 92px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText("صف بصمة", w / 2, h * .47);
      g.fillStyle = "#ffffff"; g.font = "38px 'Readex Pro',sans-serif"; g.fillText("كل دقيقة دراسة تقرّبك من حلمك ✨", w / 2, h * .7);
      g.fillStyle = "rgba(245,197,66,.85)"; g.fillRect(w * .38, h * .83, w * .24, 5); };
    const bT = decalTex(drawB, 1024, 400);
    try { if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("bold 58px 'Readex Pro'"), document.fonts.load("40px 'Readex Pro'")]).then(() => { const c = bT.image, g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); drawB(g, c.width, c.height); bT.needsUpdate = true; }).catch(() => { }); } catch (e) { }
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.3), M({ map: bT, roughness: .15, envMapIntensity: .6, emissive: 0xffffff, emissiveMap: bT, emissiveIntensity: 1.1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); board.position.set(-.3, 1.95, -D / 2 + .052); S.add(board);
    const al = M({ color: 0x111111, roughness: .25, metalness: .6 }); const bf = new THREE.Mesh(new THREE.BoxGeometry(3.98, 1.42, .05), al); bf.position.set(-.3, 1.95, -D / 2 + .016); S.add(bf);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(3.6, .03, .08), al); tray.position.set(-.3, 1.27, -D / 2 + .06); S.add(tray);
    [[-.9, 0x1d4fa0], [-.75, 0xb3261e], [-.6, 0x1a1a1a]].forEach(([x, c]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .13, 8), M({ color: c, roughness: .4 })); m.rotation.z = Math.PI / 2; m.position.set(x, 1.3, -D / 2 + .07); S.add(m); });
    /* طاولة المدرس وكرسيه */
    const pine = pineTex(), pineM = M({ map: pine.map, normalMap: pine.normal, roughness: .55, color: 0xffffff }), white = M({ color: 0xf4f4f2, roughness: .35, envMapIntensity: .6 }), black = M({ color: 0x1b1c1e, roughness: .45, metalness: .55 });
    const td = new THREE.Group(); const tt = new THREE.Mesh(new THREE.BoxGeometry(1.5, .04, .7), white); tt.position.y = .78; td.add(tt); const tp = new THREE.Mesh(new THREE.BoxGeometry(1.46, .55, .03), pineM); tp.position.set(0, .48, .33); td.add(tp);
    [[-.72, -.32], [.72, -.32], [-.72, .32], [.72, .32]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.035, .76, .035), black); l.position.set(x, .38, z); td.add(l); });
    td.position.set(W / 2 - 1.7, 0, -D / 2 + 1.4); td.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); S.add(td);
    const clk = decalTex((g, w, h) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, h / 2, w * .46, 0, 7); g.fill(); g.strokeStyle = "#333"; g.lineWidth = 9; g.stroke(); g.fillStyle = "#222"; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(w / 2 + Math.cos(a) * w * .37 - 4, h / 2 + Math.sin(a) * h * .37 - 4, 8, 8); } }, 128, 128);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(.2, 32), M({ map: clk, roughness: .3 })); clock.position.set(2.2, 2.85, -D / 2 + .02); S.add(clock);
    this.hands = []; [[.14, .016], [.1, .022]].forEach(([l, w]) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, l, .008), M({ color: 0x111111 })); m.position.y = l / 2; g.add(m); g.position.set(2.2, 2.85, -D / 2 + .03); S.add(g); this.hands.push(g); });
    /* الرحلات: رحلة ومقعد بقطعة وحدة، خشب صنوبر أصفر وسطح أبيض وهيكل حديد أسود (مثل مدارسنا) */
    this.seats = []; const tube = (a, b, s) => { const d = b.clone().sub(a), L = d.length(); return [new THREE.BoxGeometry(s, L, s), M4(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()))]; };
    const frameG = (() => { const L = []; [-.58, .58].forEach(x => { L.push(tube(V3(x, 0, -.2), V3(x, .72, -.2), .03), tube(V3(x, 0, .62), V3(x, .8, .62), .03), tube(V3(x, .02, -.2), V3(x, .02, .62), .03), tube(V3(x, .42, -.2), V3(x, .42, .62), .025), tube(V3(x, .72, -.24), V3(x, .72, .16), .025)); }); L.push(tube(V3(-.58, .3, .4), V3(.58, .3, .4), .025)); return merge(L); })();
    const bagCols = [0x2b3f66, 0x6a2a35, 0x2f4f3a, 0x3a3a40, 0x7a5a2a, 0x48306a].map(c => M({ color: c, roughness: .8 })), bookM = M({ color: 0xf5f2e8, roughness: .9 }), coverM = [0x8a2f2a, 0x2a5f8a, 0x2f7a4a, 0x8a6a2a].map(c => M({ color: c, roughness: .6 }));
    const blob = new THREE.MeshBasicMaterial({ map: spriteTex("rgba(0,0,0,.42)", "rgba(0,0,0,0)"), transparent: true, depthWrite: false });
    for (let r = 0; r < ROWS; r++) for (let d = 0; d < COLS; d++) {
      const zx = -D / 2 + 2.9 + r * DESK_Z, cx = (d - 1) * 3.2 + .35, g = new THREE.Group(); g.position.set(cx, 0, zx);
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.22, .03, .44), white); top.position.set(0, .74, -.02); g.add(top);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(1.22, .16, .025), pineM); lip.position.set(0, .66, -.24); g.add(lip);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, .03, .3), pineM); seat.position.set(0, .44, .5); g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, .17, .025), pineM); back.position.set(0, .74, .64); back.rotation.x = -.06; g.add(back);
      const fr = new THREE.Mesh(frameG, black); g.add(fr);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.3), blob); sh.rotation.x = -Math.PI / 2; sh.position.set(0, .006, .22); g.add(sh);
      [-.3, .3].forEach((sx, si) => { const bk = new THREE.Group(); bk.position.set(sx, .76, 0); const pa = new THREE.Mesh(new THREE.BoxGeometry(.27, .01, .2), bookM); pa.rotation.z = .05; pa.position.x = -.135; bk.add(pa); const pb = pa.clone(); pb.rotation.z = -.05; pb.position.x = .135; bk.add(pb);
        const cv2 = new THREE.Mesh(new THREE.BoxGeometry(.56, .006, .215), coverM[(r * 2 + d + si) % 4]); cv2.position.y = -.007; bk.add(cv2); bk.visible = false; g.add(bk);
        const bag = new THREE.Mesh(new THREE.BoxGeometry(.3, .38, .16), bagCols[(r * 3 + d * 2 + si) % bagCols.length]); bag.position.set(sx + (si ? .2 : -.2), .19, .78); bag.rotation.set(-.15, (si - .5) * .5, 0); bag.visible = false; g.add(bag);
        this.seats.push({ x: cx + sx, z: zx + .5, row: r, book: bk, bag, idx: this.seats.length }); });
      g.traverse(o => { if (o.isMesh && o !== sh) { o.castShadow = o.receiveShadow = true; } }); S.add(g);
    }
    /* الإضاءة: نهار من الشبابيك + نيون */
    S.add(new THREE.HemisphereLight(0xfffaf0, 0x8a7f70, .62));
    const sun = this.sun = new THREE.DirectionalLight(0xffe9c8, 3.4); sun.position.set(-10, 7, -3); sun.target.position.set(1.5, 0, 1); S.add(sun); S.add(sun.target);
    if (this.Q.sh) { sun.castShadow = true; sun.shadow.mapSize.set(this.Q.sh, this.Q.sh); const sc = sun.shadow.camera; sc.left = -D / 2 - 2; sc.right = D / 2 + 2; sc.top = 8; sc.bottom = -6; sc.near = 1; sc.far = 26; sun.shadow.bias = -.0005; sun.shadow.radius = 4; sun.shadow.normalBias = .02; sun.shadow.radius = 4; }
    const fill = new THREE.DirectionalLight(0xeef2ff, .55); fill.position.set(4, 5, 6); S.add(fill);
    for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xf6f6f0, 3, 8, 1.5); p.position.set(0, H - .3, -D / 2 + 2.2 + i * (D - 3.6) / 2); S.add(p); }
    const n = 140, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = -W / 2 + rnd() * 3; pos[i * 3 + 1] = .6 + rnd() * 2.3; pos[i * 3 + 2] = -D / 2 + rnd() * D; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.motes = new THREE.Points(pg, new THREE.PointsMaterial({ size: .02, color: 0xfff6e0, transparent: true, opacity: .4, depthWrite: false, map: spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)") })); S.add(this.motes);
    try { const pm = new THREE.PMREMGenerator(this.r); this.envRT = pm.fromScene(new RoomEnvironment(), .04); S.environment = this.envRT.texture; S.environmentIntensity = .55; pm.dispose(); } catch (e) { }
  }
  /* ---------- v454: تفاصيل الصف الحقيقي: ضوء الشمس من الشبابيك، ستائر، علم العراق، لوحات، مكتبة، سبلت، باب، سقف ثانوي ---------- */
  extras() {
    const S = this.scene, W = this.Wd, D = this.D, H = 3.5, night = this.night, M = o => new THREE.MeshStandardMaterial(o);
    if (night && this.sun) { this.sun.intensity = .18; this.sun.color.set(0x9fb4ff); } this.scene.traverse(o => { if (o.isPointLight) o.intensity = night ? 4.2 : 2.4; });
    S.background = new THREE.Color(night ? 0x23262e : 0xe9e7e1); S.fog = new THREE.Fog(night ? 0x23262e : 0xe9e7e1, D * .9, D * 2.6);
    const nW = Math.max(2, Math.round(D / 3.4)), winZ = []; for (let i = 0; i < nW; i++) winZ.push(-D / 2 + 1.6 + i * (D - 2.6) / Math.max(1, nW - 1));
    const WW = 2.4, WY = 1.2, WH = 1.9, wx = -W / 2;
    /* أشعة الشمس داخلة من الشباك + بقعة ضوء عالأرض */
    if (!night) {
      const shaftT = decalTex((g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(255,240,205,.9)"); gr.addColorStop(1, "rgba(255,240,205,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, "rgba(0,0,0,1)"); e.addColorStop(.12, "rgba(0,0,0,0)"); e.addColorStop(.88, "rgba(0,0,0,0)"); e.addColorStop(1, "rgba(0,0,0,1)"); g.globalCompositeOperation = "destination-out"; g.fillStyle = e; g.fillRect(0, 0, w, h); }, 256, 128);
      const shaftM = new THREE.MeshBasicMaterial({ map: shaftT, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const patchT = decalTex((g, w, h) => { g.fillStyle = "rgba(255,236,190,.9)"; const pad = 18; g.filter = "blur(10px)"; g.fillRect(pad, pad, w - pad * 2, h - pad * 2); g.filter = "none";
        g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; for (let k = 1; k < 3; k++) g.fillRect(pad + k * (w - pad * 2) / 3 - 3, 0, 6, h); g.fillRect(0, h * .4 - 3, w, 6); }, 256, 192);
      const patchM = new THREE.MeshBasicMaterial({ map: patchT, transparent: true, opacity: .34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      winZ.forEach(z => {
        const reach = 3.6, G = new THREE.BufferGeometry(), y0 = WY + WH, y1 = WY;
        const v = [wx, y0, z - WW / 2, wx, y0, z + WW / 2, wx + reach, .01, z + WW / 2 + .6, wx + reach, .01, z - WW / 2 + .6, wx, y1, z - WW / 2, wx, y1, z + WW / 2, wx + reach * .55, .01, z + WW / 2 + .6, wx + reach * .55, .01, z - WW / 2 + .6];
        G.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0], 2)); G.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 0, 4, 7, 0, 7, 3, 1, 5, 6, 1, 6, 2]);
        const sh = new THREE.Mesh(G, shaftM); sh.renderOrder = 5; S.add(sh);
        const pt = new THREE.Mesh(new THREE.PlaneGeometry(reach * .55, WW + .2), patchM); pt.rotation.x = -Math.PI / 2; pt.position.set(wx + reach * .62, .012, z + .6); pt.renderOrder = 4; S.add(pt);
      });
    }
    /* ستائر قماش على جانبي كل شباك */
    const curT = decalTex((g, w, h) => { g.fillStyle = "#c9b48a"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 4) { g.fillStyle = `rgba(0,0,0,${.03 + .05 * Math.abs(Math.sin(x * .09))})`; g.fillRect(x, 0, 2, h); } }, 128, 128);
    const curM = M({ map: curT, color: night ? 0x8f8064 : 0xffffff, roughness: .95, side: THREE.DoubleSide });
    winZ.forEach(z => [-1, 1].forEach(sd => { const g = new THREE.PlaneGeometry(.55, H - .45, 14, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * .045); g.computeVertexNormals();
      const c = new THREE.Mesh(g, curM); c.rotation.y = Math.PI / 2; c.position.set(wx + .09, (H - .45) / 2 + .05, z + sd * (WW / 2 + .2)); c.castShadow = true; S.add(c); }));
    const rodM = M({ color: 0xb8b8b8, roughness: .3, metalness: .8 }); winZ.forEach(z => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, WW + 1.2, 8), rodM); r.rotation.x = Math.PI / 2; r.position.set(wx + .1, H - .38, z); S.add(r); });
    /* إطار للوحات */
    const frame = (tex, w, h, x, y, z, ry) => { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.BoxGeometry(w + .08, h + .08, .03), M({ color: 0x3a2a1c, roughness: .5 })); g.add(f);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M({ map: tex, roughness: .6 })); p.position.z = .017; g.add(p); g.position.set(x, y, z); g.rotation.y = ry || 0; g.traverse(o => { if (o.isMesh) o.receiveShadow = true; }); S.add(g); return g; };
    /* علم العراق */
    const flag = decalTex((g, w, h) => { g.fillStyle = "#ce1126"; g.fillRect(0, 0, w, h / 3); g.fillStyle = "#fff"; g.fillRect(0, h / 3, w, h / 3); g.fillStyle = "#000"; g.fillRect(0, h * 2 / 3, w, h / 3);
      g.fillStyle = "#007a3d"; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = "rtl"; g.font = "bold " + Math.round(h * .2) + "px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText("الله أكبر", w / 2, h / 2 + 2); }, 384, 256);
    frame(flag, 1.05, .7, -3.55, 2.25, -D / 2 + .03);
    /* لوحتين: «العلم نور» وجدول دوري ملوّن */
    const p1 = decalTex((g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#14532d"); gr.addColorStop(1, "#0b3a20"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#d4af37"; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = "#f5e6b8"; g.textAlign = "center"; g.direction = "rtl";
      g.font = "bold 72px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText("العِلمُ نور", w / 2, h * .48); g.font = "30px 'Readex Pro',sans-serif"; g.fillStyle = "#e9d9a6"; g.fillText("اطلبوا العلم من المهد إلى اللحد", w / 2, h * .7); }, 512, 360);
    frame(p1, .95, .67, 3.15, 2.25, -D / 2 + .03);
    const p2 = decalTex((g, w, h) => { g.fillStyle = "#f7f5ef"; g.fillRect(0, 0, w, h); g.fillStyle = "#1d2a44"; g.textAlign = "center"; g.direction = "rtl"; g.font = "bold 34px 'Readex Pro',sans-serif"; g.fillText("الجدول الدوري", w / 2, 44);
      const cols = ["#f4a261", "#e9c46a", "#2a9d8f", "#8ab17d", "#e76f51", "#90caf9", "#ce93d8"], cw = (w - 40) / 18, ch = (h - 80) / 7;
      for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) { if (r === 0 && c > 0 && c < 17) continue; if ((r === 1 || r === 2) && c > 1 && c < 12) continue; g.fillStyle = cols[(c < 2 ? 0 : c > 11 ? 3 + (c % 3) : 1 + (r % 2))]; g.fillRect(20 + c * cw + 1, 62 + r * ch + 1, cw - 2, ch - 2); } }, 512, 340);
    frame(p2, 1.25, .83, W / 2 - .03, 2.1, -D / 2 + 3.6, -Math.PI / 2);
    /* لوحة إعلانات فلين بالخلف */
    const cork = decalTex((g, w, h) => { g.fillStyle = "#b98a55"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${90 + rnd() * 60},${60 + rnd() * 40},30,.35)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
      const pc = ["#fff7ae", "#ffd1dc", "#c8f2ff", "#d7ffc8", "#ffffff"]; for (let i = 0; i < 16; i++) { const x = 20 + (i % 8) * (w - 40) / 8 + rnd() * 10, y = 26 + Math.floor(i / 8) * h / 2 + rnd() * 12; g.save(); g.translate(x + 40, y + 50); g.rotate((rnd() - .5) * .2); g.fillStyle = pc[i % 5]; g.fillRect(-40, -50, 80 + rnd() * 20, 95);
        g.fillStyle = "rgba(40,40,60,.55)"; for (let l = 0; l < 5; l++) g.fillRect(-32, -36 + l * 15, 50 + rnd() * 22, 4); g.fillStyle = ["#e63946", "#1d3557", "#2a9d8f"][i % 3]; g.beginPath(); g.arc(0, -46, 5, 0, 7); g.fill(); g.restore(); } }, 1024, 320);
    frame(cork, 4.4, 1.35, -.6, 2.0, D / 2 - .03, Math.PI);
    /* مكتبة كتب بالزاوية الخلفية */
    const shelf = new THREE.Group(), wood = M({ color: 0x7a5432, roughness: .7 });
    const sb = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wood); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; shelf.add(m); };
    sb(1.6, 1.9, .04, 0, .95, -.18); sb(.04, 1.9, .38, -.8, .95, 0); sb(.04, 1.9, .38, .8, .95, 0); for (let k = 0; k < 5; k++) sb(1.6, .03, .38, 0, .03 + k * .46, 0);
    const bookC = [0x8a2f2a, 0x2a5f8a, 0x2f7a4a, 0x8a6a2a, 0x5a3a7a, 0x3a3a3a, 0xb85c2b, 0x1f4e5f], bkG = new THREE.BoxGeometry(1, 1, 1);
    const inst = new THREE.InstancedMesh(bkG, M({ roughness: .7 }), 4 * 22), mtx = new THREE.Matrix4(), cl = new THREE.Color(); let bi = 0;
    for (let k = 0; k < 4; k++) { let x = -.74; while (x < .72 && bi < 4 * 22) { const bw = .035 + rnd() * .03, bh = .28 + rnd() * .12; mtx.compose(V3(x + bw / 2, .05 + k * .46 + bh / 2, .02), new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), rnd() < .08 ? .25 : 0), V3(bw, bh, .26)); inst.setMatrixAt(bi, mtx); inst.setColorAt(bi, cl.setHex(bookC[bi % 8])); bi++; x += bw + .004; } }
    inst.count = bi; inst.castShadow = true; shelf.add(inst); shelf.position.set(W / 2 - .3, 0, D / 2 - 2.4); shelf.rotation.y = -Math.PI / 2; S.add(shelf);
    /* مكيف سبلت فوك */
    const ac = new THREE.Group(), acM = M({ color: 0xf5f6f4, roughness: .35 }); const body = new THREE.Mesh(new RoundedBox(1.05, .3, .24), acM); ac.add(body);
    const vent = new THREE.Mesh(new THREE.BoxGeometry(.9, .02, .02), M({ color: 0x9aa0a6, roughness: .5 })); vent.position.set(0, -.12, .11); ac.add(vent);
    const led = new THREE.Mesh(new THREE.BoxGeometry(.04, .012, .005), new THREE.MeshBasicMaterial({ color: 0x34d17a })); led.position.set(.4, -.05, .121); ac.add(led);
    ac.position.set(W / 2 - .14, H - .45, -D / 2 + 5.2); ac.rotation.y = -Math.PI / 2; ac.traverse(o => { if (o.isMesh) o.castShadow = true; }); S.add(ac);
    /* باب خشب بالخلف */
    const door = new THREE.Group(); const dT = decalTex((g, w, h) => { g.fillStyle = "#8b5a2b"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(60,30,10,${.05 + .08 * Math.abs(Math.sin(y * .05 + Math.sin(y * .013) * 3))})`; g.fillRect(0, y, w, 2); }
      g.strokeStyle = "rgba(40,20,5,.5)"; g.lineWidth = 6; g.strokeRect(30, 40, w - 60, h * .38); g.strokeRect(30, h * .5, w - 60, h * .42); }, 256, 512);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.2, .05), M({ map: dT, roughness: .6 })); leaf.position.y = 1.1; door.add(leaf);
    const fr = M({ color: 0xe8e4da, roughness: .5 }); [[-.56, 1.13, .08, 2.3], [.56, 1.13, .08, 2.3], [0, 2.3, 1.2, .08]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .1), fr); m.position.set(x, y, 0); door.add(m); });
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 10), M({ color: 0xd4af37, roughness: .25, metalness: .9 })); knob.position.set(.38, 1.05, .05); door.add(knob);
    door.position.set(W / 2 - .03, 0, D / 2 - 1.1); door.rotation.y = -Math.PI / 2; door.traverse(o => { if (o.isMesh) o.receiveShadow = true; }); S.add(door);
    /* سلة مهملات */
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(.16, .13, .38, 20, 1, true), M({ color: 0x2f5d50, roughness: .5, side: THREE.DoubleSide })); bin.position.set(W / 2 - .45, .19, -D / 2 + 2.4); bin.castShadow = true; S.add(bin);
    /* سقف ثانوي بمربعات */
    const tiles = decalTex((g, w, h) => { g.fillStyle = "#f4f3ef"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,150,140,${rnd() * .18})`; g.fillRect(rnd() * w, rnd() * h, 2, 1); } g.strokeStyle = "#c9c6bd"; g.lineWidth = 5; g.strokeRect(0, 0, w, h); }, 128, 128);
    tiles.repeat.set(W / .6, D / .6); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping;
    S.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === "PlaneGeometry" && Math.abs(o.position.y - H) < .01 && o.rotation.x > 1.5) { o.material = M({ map: tiles, roughness: .95 }); } });
  }
  /* ---------- الطلاب ---------- */
  update(D) {
    /* v403: الطلاب اللي گاعدين يبقون بمكانهم ما دام يدرسون (قبل كل تحديث يتبدلون ويتنقلون لأن الترتيب يتغير)، والمقاعد الفاضية تنملي بالجدد */
    const all = D.L || [], cap = PER * ROWS, L = all.filter(x => this.students.has(x.id)).slice(0, cap);
    for (const x of all) { if (L.length >= cap) break; if (!this.students.has(x.id)) L.push(x); }
    const me = all.find(x => x.me); if (me && !L.includes(me)) { if (L.length >= cap) { const k = L.map(x => x.me).lastIndexOf(false); L.splice(k, 1); } L.unshift(me); }
    const want = new Set(L.map(x => x.id)), order = [];
    for (const r of [1, 2, 0, ...Array.from({ length: Math.max(0, ROWS - 3) }, (_, k) => k + 3)]) for (const c of [2, 3, 1, 4, 0, 5]) order.push(r * PER + c);
    this.students.forEach((s, id) => { if (!want.has(id)) { this.scene.remove(s.W.root); if (s.bake) { this.scene.remove(s.bake); s.bake.geometry.dispose(); } s.tag.remove(); this.seats[s.seat].book.visible = false; this.seats[s.seat].bag.visible = false; this.students.delete(id); } });
    const taken = new Set([...this.students.values()].map(s => s.seat));
    L.forEach((x, i) => { let s = this.students.get(x.id); if (s) { s.x = x; const hh = this.tagHtml(x); if (s.tag.innerHTML !== hh) { s.tag.innerHTML = hh; s.tw = 0; } s.W.root.userData.sid = x.id; return; }
      const seat = order.find(o => !taken.has(o) && o < this.seats.length); if (seat === undefined) return; taken.add(seat);
      const f = (window.clsFig && window.clsFig(x.av, hsh(x.id))) || {}, h = hsh(x.id), girl = x.sx === "f" ? true : x.sx === "m" ? false : !!f.girl;
      const shirt = 0xdfe3e7, pants = [0x2b3445, 0x3d4250, 0x2f3a4f][h % 3], hair = new THREE.Color([0x15100c, 0x2a1e16, 0x3b2a1c, 0x0f0c0a][h % 4]);
      const cm = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .85, sheen: .6, sheenRoughness: .8, sheenColor: new THREE.Color(0xffffff) });
      const mats = { cloth: cm(girl ? pants : 0x3a3a3a), shirt: cm(shirt), pants: cm(pants), vest: cm(0x2b3445), refl: cm(0xffffff), sash: cm(0x333333), belt: cm(0x2a2420), band: cm(girl ? [0x2b2b3a, 0x6b4a5a, 0x1f3a5a, 0x3a3a3a][h % 4] : 0x1a1410),
        beard: cm(0x18120e), hair: new THREE.MeshStandardMaterial({ color: hair, roughness: .55 }), eye: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: .3 }), sandal: cm(0x222222), boot: cm(0x1d1d1f),
        wood: cm(0x3a2a1a), metal: cm(0x2244aa), reed: cm(0x777777), carry: cm(0xffffff), blob: new THREE.MeshBasicMaterial({ visible: false }) };
      const skin = [0xd9a272, 0xc98f62, 0xe2b38a, 0xb57b52, 0xeec3a0][h % 5];
      const W = makeWorker(h, mats, { top: "shirt", skirt: girl ? "tunic" : "none", head: girl ? "long" : "none", girl: girl ? 1 : 0, legs: "pants", beard: 0, modern: 1, cute: 1, skin });
      if (girl) W.root.traverse(o => { if (o.isMesh && o.material === mats.shirt && o.geometry.type === "CylinderGeometry") o.material = mats.pants; });
      W.mallet.visible = false; W.blob.visible = false; W.root.scale.setScalar(.97 + (h % 7) * .01);
      const st = this.seats[seat]; W.root.position.set(st.x, 0, st.z); this.scene.add(W.root); st.book.visible = true; st.bag.visible = true;
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .14, 6), mats.metal); pen.rotation.x = Math.PI / 2.4; pen.position.set(0, -.07, -.05); W.J.hdR.add(pen);
      const tag = document.createElement("button"); tag.type = "button"; tag.className = "cls3tag" + (x.me ? " me" : ""); tag.innerHTML = this.tagHtml(x); tag.onclick = () => this.onPick && this.onPick(x.id); this.tags.appendChild(tag);
      W.root.userData.sid = x.id; s = { x, W, seat, tag, ph: (h % 100) / 16, wr: rnd() }; this.students.set(x.id, s);
      if (i >= this.liveN) this.bake(s); });
  }
  /* v454: الطلاب البعيدين نثبّت گعدتهم وندمج جسمهم بقطعة وحدة (رسمة وحدة بدل ٣٠)، حتى الصف يتحمّل ٦٠ طالب على الموبايل.
     الأقرب للكاميرا يبقون يتحركون ويكتبون */
  bake(s) {
    this.sitPose(s, s.ph * 7); const R = s.W.root; R.updateMatrixWorld(true);
    const P = [], N = [], C = []; const col = new THREE.Color(), v = new THREE.Vector3();
    R.traverse(o => { if (!o.isMesh || !o.visible || !o.geometry || !o.material || o.material.visible === false) return; let vis = true; for (let q = o; q; q = q.parent) if (q.visible === false) { vis = false; break; } if (!vis) return;
      const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()); g.applyMatrix4(o.matrixWorld); const a = g.attributes.position, n = g.attributes.normal;
      col.copy(o.material.color || col.set(0xcccccc));
      for (let i = 0; i < a.count; i++) { P.push(a.getX(i), a.getY(i), a.getZ(i)); if (n) N.push(n.getX(i), n.getY(i), n.getZ(i)); else N.push(0, 1, 0); C.push(col.r, col.g, col.b); } g.dispose(); });
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.computeBoundingSphere();
    this.bakeM = this.bakeM || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0, envMapIntensity: .7 });
    const m = new THREE.Mesh(G, this.bakeM); m.castShadow = m.receiveShadow = true; m.userData.sid = s.x.id; this.scene.add(m);
    s.W.J.head.getWorldPosition(v); s.headP = v.clone(); this.scene.remove(R); s.bake = m;
  }
  tagHtml(x) { return esc(x.me ? "أنت" : x.name) + (x.t ? '<small>' + esc(window.clsFmt ? window.clsFmt(x.t) : x.t + "د") + '</small>' : ""); }
  /* گعدة الدراسة: ظهر مايل للرحلة، إيد تكتب، والراس نازل للكتاب */
  sitPose(s, t) {
    /* v590: الطالب وجهه للسبورة ورجليه جوه رحلته (ما يدخل بالرحلة اللي وراه) */
    const J = s.W.J, ph = s.ph, write = Math.sin(t * 9 + ph) * .5 + .5, look = Math.sin(t * .35 + ph), turn = Math.max(0, Math.sin(t * .11 + ph * 3) - .92) * 12;
    J.hips.position.y = .5; J.hips.position.z = 0;
    J.hpL.rotation.x = J.hpR.rotation.x = 1.5; J.knL.rotation.x = J.knR.rotation.x = -1.45 - Math.sin(t * .4 + ph) * .04; J.ftL.rotation.x = J.ftR.rotation.x = -.05;
    J.spine.rotation.x = -.16 - Math.sin(t * 1.3 + ph) * .012; J.head.rotation.x = -.12 - look * .05 + turn * .03; J.head.rotation.y = turn * .04 * (ph > 3 ? 1 : -1);
    J.shL.rotation.x = 1.05; J.elL.rotation.x = .95; J.shL.rotation.z = -.12;
    J.shR.rotation.x = 1.0 + write * .05; J.elR.rotation.x = 1.05 - write * .08; J.shR.rotation.z = .1 + Math.sin(t * 2.2 + ph) * .03;
  }
  /* ---------- أستاذ بصمة: مجسم خاص بيه (بدلة كحلية، قميص أبيض، ربطة ذهبية، لحية سودة) ---------- */
  teacherBuild() {
    const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r == null ? .7 : r, metalness: m || 0 });
    const suit = new THREE.MeshPhysicalMaterial({ color: 0x1c2a4f, roughness: .72, sheen: .35, sheenRoughness: .6, sheenColor: new THREE.Color(0x3b4f86) }),
      lapel = new THREE.MeshPhysicalMaterial({ color: 0x16223f, roughness: .55, sheen: .4, sheenColor: new THREE.Color(0x4a5f99) }),
      pants = new THREE.MeshPhysicalMaterial({ color: 0x1a2644, roughness: .75, sheen: .3, sheenColor: new THREE.Color(0x3b4f86) }),
      shirt = std(0xf3f4f6, .6), skin = std(0xb47a4f, .62), hair = std(0x15110e, .85), gold = std(0xe6b02c, .28, .75), tieM = std(0xe2a62a, .4, .15),
      shoe = std(0x0e0e10, .22, .1), white = std(0xffffff, .3), iris = std(0x2a1a10, .3), dark = std(0x0a0807, .4), lip = std(0x7a4634, .6);
    const root = new THREE.Group(), J = {};
    const joint = (n, p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); J[n] = g; return g; };
    const add = (p, geo, mat, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); if (sx) m.scale.set(sx, sy, sz); m.castShadow = true; p.add(m); return m; };
    const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 16);
    const hips = joint("hips", root, 0, .96, 0), spine = joint("spine", hips, 0, .06, 0);
    /* الجذع: قميص تحت، جاكيت فوك، وطرف الجاكيت ينزل تحت الحزام */
    const prof = [[.0, -.3], [.165, -.3], [.17, -.2], [.163, -.08], [.158, 0], [.166, .1], [.182, .22], [.19, .3], [.188, .35], [.16, .41], [.09, .445], [.04, .455]].map(([r, y]) => new THREE.Vector2(r, y));
    const torso = add(spine, new THREE.LatheGeometry(prof, 36), suit, 0, 0, 0, 1.1, 1, .64); torso.material.side = THREE.DoubleSide;
    const fz = -.118; /* واجهة الجاكيت */
    add(spine, new THREE.BoxGeometry(.11, .2, .01), shirt, 0, .29, fz - .002);
    [-1, 1].forEach(sd => { const l = add(spine, new THREE.BoxGeometry(.05, .27, .014), lapel, sd * .045, .25, fz - .006); l.rotation.z = sd * .3; l.rotation.y = sd * -.18;
      const c = add(spine, new THREE.BoxGeometry(.05, .035, .012), shirt, sd * .03, .385, fz + .006); c.rotation.z = sd * -.55; });
    add(spine, new THREE.BoxGeometry(.028, .026, .016), tieM, 0, .37, fz - .01);
    const tie = add(spine, new THREE.BoxGeometry(.036, .2, .01), tieM, 0, .26, fz - .011); tie.scale.set(1, 1, 1);
    const tip = add(spine, new THREE.BoxGeometry(.026, .026, .01), tieM, 0, .16, fz - .011); tip.rotation.z = Math.PI / 4;
    [.11, .03].forEach(y => add(spine, new THREE.SphereGeometry(.011, 10, 8), gold, 0, y, fz - .006, 1, 1, .5));
    add(spine, new THREE.CylinderGeometry(.018, .018, .006, 16), gold, .095, .29, fz + .004).rotation.x = Math.PI / 2;
    [-1, 1].forEach(sd => add(spine, new THREE.BoxGeometry(.07, .008, .012), lapel, sd * .1, .02, fz + .012));
    /* الرقبة والراس */
    const neck = joint("neck", spine, 0, .42, 0); add(neck, new THREE.CylinderGeometry(.048, .054, .1, 14), skin, 0, .03, 0);
    const head = joint("head", neck, 0, .1, 0);
    add(head, new THREE.SphereGeometry(.112, 28, 22), skin, 0, .085, .004, .9, 1.1, 1);
    add(head, new THREE.SphereGeometry(.07, 18, 12), skin, 0, .035, -.04, 1.12, .9, 1.05); /* فك */
    [-1, 1].forEach(sd => {
      add(head, new THREE.SphereGeometry(.026, 12, 10), skin, sd * .1, .08, .006, .45, 1, .75);
      add(head, new THREE.SphereGeometry(.015, 14, 10), white, sd * .037, .1, -.093, 1.15, .75, .55);
      add(head, new THREE.SphereGeometry(.0085, 12, 8), iris, sd * .037, .1, -.1, 1, 1, .5);
      add(head, new THREE.SphereGeometry(.0035, 6, 4), white, sd * .034, .103, -.104);
      const br = add(head, new THREE.BoxGeometry(.04, .01, .012), hair, sd * .04, .125, -.098); br.rotation.z = sd * -.12;
    });
    add(head, new THREE.SphereGeometry(.017, 12, 10), skin, 0, .072, -.108, 1, 1.25, 1);
    add(head, new THREE.ConeGeometry(.015, .04, 10), skin, 0, .08, -.106).rotation.x = -.25;
    /* شعر قصير */
    add(head, new THREE.SphereGeometry(.117, 28, 14, 0, Math.PI * 2, 0, Math.PI * .34), hair, 0, .1, .012, .92, 1.08, 1);
    add(head, new THREE.SphereGeometry(.116, 24, 14, -.25, Math.PI + .5, Math.PI * .3, Math.PI * .34), hair, 0, .085, .008, .92, 1.08, 1).material.side = THREE.DoubleSide;
    /* لحية كاملة وشوارب */
    const bd = add(head, new THREE.SphereGeometry(.116, 28, 16, Math.PI - .2, Math.PI + .4, Math.PI * .555, Math.PI * .42), hair, 0, .082, .004, .93, 1.12, 1.03); bd.material.side = THREE.DoubleSide;
    add(head, new THREE.SphereGeometry(.06, 18, 12), hair, 0, .018, -.05, 1.12, .9, 1.05);
    add(head, new THREE.TorusGeometry(.024, .008, 8, 16, Math.PI), hair, 0, .052, -.112).rotation.z = 0;
    add(head, new THREE.BoxGeometry(.03, .007, .006), lip, 0, .04, -.116);
    /* الإيدين والرجلين */
    ["L", "R"].forEach((s, k) => {
      const sd = k ? 1 : -1, sh = joint("sh" + s, spine, sd * .205, .36, 0);
      add(sh, new THREE.SphereGeometry(.058, 14, 10), suit); add(sh, cap(.049, .2), suit, 0, -.14, 0);
      const el = joint("el" + s, sh, 0, -.28, 0); add(el, cap(.044, .17), suit, 0, -.11, 0);
      add(el, new THREE.CylinderGeometry(.04, .04, .025, 14), shirt, 0, -.215, 0);
      const hd = joint("hd" + s, el, 0, -.25, 0); add(hd, new THREE.BoxGeometry(.062, .085, .034), skin, 0, -.03, 0, 1, 1, 1);
      add(hd, new THREE.CapsuleGeometry(.013, .035, 4, 8), skin, sd * -.032, -.035, -.018).rotation.z = sd * .5;
      const hp = joint("hp" + s, hips, sd * .095, -.04, 0); add(hp, cap(.074, .3), pants, 0, -.2, 0);
      const kn = joint("kn" + s, hp, 0, -.42, 0); add(kn, cap(.062, .3), pants, 0, -.19, 0);
      const ft = joint("ft" + s, kn, 0, -.42, 0); add(ft, new THREE.CapsuleGeometry(.045, .14, 6, 12), shoe, 0, -.025, -.045, 1.05, 1, .75).rotation.x = Math.PI / 2;
    });
    root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const W = { root, J }; root.scale.setScalar(1.05);
    const D = this.D, zf = -D / 2 + 2.15, a = -1.25, zb = D / 2 - 2.2, zm = (zf + zb) / 2;
    root.position.set(-1.5, 0, zf); this.scene.add(root);
    /* المسار: [x, z, وقفة, شنو يسوي, وين يباوع] — يحچي قدّام، يأشّر عالسبورة، وينزل بالممر يراقب الطلاب وإيده ورا ظهره */
    const path = [[-1.8, zf, 3.5, "talk", "class"], [-.8, -D / 2 + .85, 3.5, "point", "board"], [1.2, zf, 3, "watch", "class"], [a, zf, 0], [a, zm, 3.5, "watch", "class"], [a, zb, 4, "watch", "side"], [a, zm, 3, "watch", "class"], [a, zf, 0], [-1.6, zf, 3, "talk", "class"]];
    this.T = { W, path, i: 0, wait: 2, yaw: Math.PI, mv: 0, act: "talk", look: "class", walkT: 0 };
  }
  teacherStep(dt, t) {
    const T = this.T; if (!T) return; const W = T.W, R = W.root, P = T.path[T.i];
    const dx = P[0] - R.position.x, dz = P[1] - R.position.z, dist = Math.hypot(dx, dz);
    let moving = false;
    if (dist > .05) { moving = true; const sp = .6, st = Math.min(dist, sp * dt); R.position.x += dx / dist * st; R.position.z += dz / dist * st; T.walkT += dt; T.ty = Math.atan2(-dx, -dz); }
    else { if (T.wait > 0) { T.wait -= dt; T.act = P[3] || "idle"; T.look = P[4] || "class"; T.ty = T.look === "board" ? 0 : T.look === "side" ? Math.PI : Math.PI; }
      else { T.i = (T.i + 1) % T.path.length; T.wait = T.path[T.i][2] || 0; } }
    /* لف ناعم */
    let d = (T.ty - T.yaw) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; T.yaw += d * Math.min(1, dt * (moving ? 7 : 3.5)); R.rotation.y = T.yaw;
    T.mv += ((moving ? 1 : 0) - T.mv) * Math.min(1, dt * 6);
    const A = pose(W, "idle", t), B = pose(W, "walk", T.walkT * .95);
    if (!moving) {
      if (T.act === "point") { const k = .5 + .5 * Math.sin(t * 1.2); A.sh[1] = -1.75 - k * .15; A.el[1] = -.15; A.shz[1] = .15; A.hd = -.08; }
      else if (T.act === "talk") { const g = Math.sin(t * 2.1), g2 = Math.sin(t * 1.3 + 1); A.sh[1] = -.55 - g * .25; A.el[1] = -.9 + g2 * .25; A.shz[1] = .12; A.hd = .02 + Math.sin(t * .7) * .06; }
      else if (T.act === "watch") { A.sh = [.12, .12]; A.el = [-.3, -.3]; A.hd = .1; }
    }
    applyPose(W, A, B, T.mv);
    W.J.head.rotation.y = !moving && T.act === "watch" ? Math.sin(t * .55) * .75 : !moving && T.act === "look" ? Math.sin(t * .8) * .7 : !moving && T.act === "talk" ? Math.sin(t * .5) * .35 : 0;
  }
  /* v582: لمسات حديثة: نشيل المراوح، شريط إضاءة ذهبي، نباتات، وفينيت سينمائي */
  modern() { const S = this.scene, W = this.Wd, D = this.D, H = 3.5, M = o => new THREE.MeshStandardMaterial(o);
    (this.fans || []).forEach(f => { let p = f; while (p.parent && p.parent !== S) p = p.parent; p.visible = false; });
    S.background = new THREE.Color(this.night ? 0x1c1a16 : 0xe8e2d6); if (S.fog) S.fog.color.copy(S.background);
    S.add(new THREE.HemisphereLight(0xfff4e0, 0x6b5a45, this.night ? .25 : .45));
    const led = M({ color: 0xffe3a0, emissive: 0xffc552, emissiveIntensity: this.night ? 2.4 : 1.4 });
    [[0, H - .12, -D / 2 + .03, W, 0], [0, H - .12, D / 2 - .03, W, 0], [W / 2 - .03, H - .12, 0, D, Math.PI / 2]].forEach(([x, y, z, L, ry]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(L - .2, .025, .025), led); b.position.set(x, y, z); b.rotation.y = ry; S.add(b); });
    const potM = M({ color: 0x1c1c1c, roughness: .35, metalness: .3 }), leafM = M({ color: 0x2f7a3e, roughness: .6, side: THREE.DoubleSide });
    const plant = (x, z, s) => { const g = new THREE.Group(); const pot = new THREE.Mesh(new THREE.CylinderGeometry(.2 * s, .15 * s, .42 * s, 24), potM); pot.position.y = .21 * s; g.add(pot);
      for (let i = 0; i < 14; i++) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(.12 * s, .62 * s), leafM); const a = i / 14 * Math.PI * 2; lf.position.set(Math.cos(a) * .06 * s, .62 * s, Math.sin(a) * .06 * s); lf.rotation.set(-.5 + rnd() * .3, a, (rnd() - .5) * .6); g.add(lf); }
      g.position.set(x, 0, z); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); S.add(g); };
    plant(W / 2 - .45, -D / 2 + .45, 1.3); plant(-W / 2 + .45, D / 2 - .45, 1.4); plant(W / 2 - .45, D / 2 - .45, 1.2);
    if (!document.getElementById("cls3vg")) { const st = document.createElement("style"); st.id = "cls3vg"; st.textContent = ".cls3{position:relative}.cls3:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.38) 100%);z-index:2}"; document.head.appendChild(st); }
  }
  /* v583: دائرة تحكم (جويستك) حتى الطالب يمشي بالصف بإصبعه */
  joyOn() { const L = this.look; L.jx = 0; L.jy = 0;
    if (!document.getElementById("cls3joy")) { const st = document.createElement("style"); st.id = "cls3joy"; st.textContent = ".c3j{position:absolute;left:18px;bottom:18px;width:118px;height:118px;border-radius:50%;background:radial-gradient(circle,#ffffff22,#ffffff0a 70%);border:2px solid #ffffff55;z-index:5;touch-action:none}.c3j i{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE7A0,#E0A526);border:2px solid #fff8;transition:transform .12s}.c3j.on i{transition:none}.c3j b{position:absolute;left:0;right:0;top:-22px;text-align:center;font-size:11px;color:#fff;font-weight:700;opacity:.8;pointer-events:none}"; document.head.appendChild(st); }
    const j = this.joy = document.createElement("div"); j.className = "c3j"; j.innerHTML = "<b>امشي</b><i></i>"; this.sc.appendChild(j); const k = j.firstElementChild.nextElementSibling; let id = null;
    const set = e => { const r = j.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2 - 14; let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } k.style.transform = "translate(" + dx + "px," + dy + "px)"; L.jx = dx / R; L.jy = dy / R; this.userT = performance.now(); };
    j.addEventListener("pointerdown", e => { e.stopPropagation(); e.preventDefault(); id = e.pointerId; try { j.setPointerCapture(id); } catch (x) { } j.classList.add("on"); L.tpos = null; set(e); });
    j.addEventListener("pointermove", e => { if (e.pointerId !== id) return; e.stopPropagation(); set(e); });
    const end = e => { if (e.pointerId !== id) return; id = null; j.classList.remove("on"); k.style.transform = ""; L.jx = 0; L.jy = 0; };
    j.addEventListener("pointerup", end); j.addEventListener("pointercancel", end); }
  lookOn(c) { const L = this.look, P = new Map(); let pinch = 0;
    c.style.touchAction = "none";
    const dn = e => { P.set(e.pointerId, [e.clientX, e.clientY]); this.userT = performance.now(); try { c.setPointerCapture(e.pointerId); } catch (x) { } if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
    const mv = e => { if (!P.has(e.pointerId)) return; const o = P.get(e.pointerId), dx = e.clientX - o[0], dy = e.clientY - o[1]; P.set(e.pointerId, [e.clientX, e.clientY]); this.userT = performance.now();
      if (P.size === 1) { const k = .0042 * (L.fov / 55); L.tyaw += dx * k; L.tpitch = clamp(L.tpitch + dy * k, -1.05, .6); }
      else if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) L.tfov = clamp(L.tfov * pinch / d, 28, 80); pinch = d; } };
    const up = e => { P.delete(e.pointerId); pinch = 0; };
    const wh = e => { e.preventDefault(); L.tfov = clamp(L.tfov * (1 + Math.sign(e.deltaY) * .08), 28, 80); this.userT = performance.now(); };
    c.addEventListener("pointerdown", dn); c.addEventListener("pointermove", mv); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up); c.addEventListener("wheel", wh, { passive: false });
    this._lk = [dn, mv, up, wh]; }
  lookOff() { const c = this.c, [dn, mv, up, wh] = this._lk || []; if (!dn) return; c.removeEventListener("pointerdown", dn); c.removeEventListener("pointermove", mv); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); c.removeEventListener("wheel", wh); }
  /* حدود الصف: الكاميرا دايماً جوّه، بعيدة عن الجدران */
  bound(p) { const m = .55; p.x = clamp(p.x, -this.Wd / 2 + m, this.Wd / 2 - m); p.z = clamp(p.z, -this.D / 2 + 1.6, this.D / 2 - 1.2); p.y = 1.62; return p; }
  walkTo(x, y) { const r = this.c.getBoundingClientRect(), v = new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); this.ray.setFromCamera(v, this.cam);
    const pl = new THREE.Plane(V3(0, 1, 0), 0), q = V3(); if (!this.ray.ray.intersectPlane(pl, q)) return; const dir = q.sub(this.look.pos); dir.y = 0; const len = Math.min(dir.length(), 4.5); if (len < .3) return;
    this.look.tpos = this.bound(this.look.pos.clone().add(dir.setLength(len))); this.userT = performance.now(); }
  lookStep(snap) { const L = this.look, k = snap ? 1 : .18, nw = performance.now(), dt = Math.min(.05, (nw - (L.lt || nw)) / 1000); L.lt = nw;
    if (L.jx || L.jy) { const sp = 1.9 * dt, fx = -Math.sin(L.yaw), fz = -Math.cos(L.yaw), rx = Math.cos(L.yaw), rz = -Math.sin(L.yaw); L.pos.x += (fx * -L.jy + rx * L.jx) * sp; L.pos.z += (fz * -L.jy + rz * L.jx) * sp; }
    L.yaw += (L.tyaw - L.yaw) * k; L.pitch += (L.tpitch - L.pitch) * k; L.fov += (L.tfov - L.fov) * k;
    if (L.tpos) { L.pos.lerp(L.tpos, snap ? 1 : .07); if (L.pos.distanceTo(L.tpos) < .01) L.tpos = null; } this.bound(L.pos);
    this.cam.position.copy(L.pos); const cp = Math.cos(L.pitch); this.cam.lookAt(L.pos.x - Math.sin(L.yaw) * cp, L.pos.y + Math.sin(L.pitch), L.pos.z - Math.cos(L.yaw) * cp);
    if (Math.abs(this.cam.fov - L.fov) > .01) { this.cam.fov = L.fov; this.cam.updateProjectionMatrix(); } }
  pick(x, y) {
    /* v403: قبل جان كل طالب عنده صندوق لمس عريض وطويل (متر × مترين) يغطي اللي وراه وجنبه، فتدوس على طالب ويفتح ملف غيره.
       هسه نفحص أجسام الطلاب الحقيقية، وأول جسم تلمسه الأشعة هو الطالب */
    const r = this.c.getBoundingClientRect(), v = new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); this.ray.setFromCamera(v, this.cam);
    const roots = [...this.students.values()].map(s => s.bake || s.W.root); if (this.T && this.T.W) roots.push(this.T.W.root);
    const shown = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; const m = o.material; return !(m && m.visible === false); };
    const hit = this.ray.intersectObjects(roots, true).find(h => shown(h.object)); if (!hit) return false;
    let o = hit.object; while (o && !(o.userData && o.userData.sid)) o = o.parent;
    if (o && this.onPick && this.students.has(o.userData.sid)) this.onPick(o.userData.sid);
  }
  loop(now) {
    this.raf = requestAnimationFrame(this.loop); if (document.hidden || !this.sc.isConnected) return;
    if (now - this.last < 1000 / Math.min(this.Q.fps, 45) - 2) return; const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.fans.forEach((f, i) => f.rotation.y += dt * (5 + i));
    const d = new Date(); this.hands[0].rotation.z = -d.getMinutes() / 60 * Math.PI * 2; this.hands[1].rotation.z = -(d.getHours() % 12 + d.getMinutes() / 60) / 12 * Math.PI * 2;
    const p = this.motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { p.setY(i, p.getY(i) + Math.sin(this.t * .3 + i) * .0008); p.setX(i, p.getX(i) + .0006); if (p.getX(i) > -this.Wd / 2 + 3) p.setX(i, -this.Wd / 2); } p.needsUpdate = true;
    if (!this.userT || now - this.userT > 9000) { this.look.tyaw += dt * .05 * Math.sin(this.t * .05 + 1); }
    this.ctl.update();
    this.teacherStep(dt, this.t);
    /* v403: الأسماء ما تتكدّس: الأقرب للكاميرا ياخذ مكانه أول، وأي اسم يغطي اسم أقرب ينخفي (اسمك يبقى دايماً) */
    const v = new THREE.Vector3(), P = [];
    this.students.forEach(s => { if (s.bake) v.copy(s.headP); else { this.sitPose(s, this.t); s.W.root.updateMatrixWorld(true); s.W.J.head.getWorldPosition(v); } v.y += .3;
      const d2 = v.distanceTo(this.cam.position); v.project(this.cam); const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      if (!vis) { s.tag.style.display = "none"; return; } P.push({ s, d2, x: (v.x + 1) / 2 * this.W, y: (1 - v.y) / 2 * this.H, k: clamp(3.2 / d2, .55, 1.15) }); });
    P.sort((a, b) => (b.s.x.me - a.s.x.me) || (a.d2 - b.d2)); const box = [];
    P.forEach((p, i) => { const s = p.s; if (!s.tw) { s.tag.style.display = ""; s.tw = s.tag.offsetWidth || 90; s.th = s.tag.offsetHeight || 24; }
      const w = s.tw * p.k, h = s.th * p.k, r = { l: p.x - w / 2 - 2, r: p.x + w / 2 + 2, t: p.y - h - 1, b: p.y + 1 };
      const hit = box.some(q => r.l < q.r && r.r > q.l && r.t < q.b && r.b > q.t);
      if (hit && !s.x.me) { s.tag.style.display = "none"; return; } box.push(r);
      s.tag.style.display = ""; s.tag.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%) scale(${p.k.toFixed(3)})`; s.tag.style.zIndex = String(1000 - i); });
    this.r.render(this.scene, this.cam);
  }
  dispose() {
    cancelAnimationFrame(this.raf); removeEventListener("resize", this.onResize); this.ctl.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { Object.values(m).forEach(v => { if (v && v.isTexture) v.dispose(); }); m.dispose(); }); });
    if (this.envRT) this.envRT.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { } this.c.remove(); this.tags.remove();
  }
}
