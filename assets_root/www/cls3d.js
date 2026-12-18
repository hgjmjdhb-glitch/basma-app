/* الصف الواقعي ثلاثي الأبعاد — «يدرسون الآن»: صف عراقي حقيقي (رحلات خشب، سبورة، مراوح سقفية، شبابيك وضوء الشمس)
   وكل طالب يدرس هسه گاعد على رحلته يكتب، واسمه فوگ راسه */
import * as THREE from "./lib3d/three.js";
import { OrbitControls } from "./lib3d/OrbitControls.js";
import { makeWorker, pose, applyPose, QUAL, getQ, masonry, sandTextures, spriteTex, decalTex, merge, M4, cv, normalFrom, vnoise } from "./zig3d.js";
/* خشب صنوبر أصفر بعروق (مثل رحلات المدارس) */
function pineTex() { const S = 512, a = cv(S, S), h = cv(S, S), g = a.getContext("2d"), k = h.getContext("2d"), n = vnoise(77), A = g.createImageData(S, S), H = k.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, w = n.fbm(x * .004, y * .05, 3), ring = Math.sin((y * .09 + w * 18 + n(x * .01, y * .02) * 4)) * .5 + .5, knot = Math.max(0, 1 - Math.hypot(x - 330, y - 260) / 26);
    const v = .86 + ring * .12 - knot * .35 + (n(x * .3, y * .3) - .5) * .05; A.data[i] = 232 * v; A.data[i + 1] = 188 * v; A.data[i + 2] = 104 * v; A.data[i + 3] = 255; const hv = 128 + ring * 30 - knot * 40; H.data[i] = H.data[i + 1] = H.data[i + 2] = hv; H.data[i + 3] = 255; }
  g.putImageData(A, 0, 0); k.putImageData(H, 0, 0); const t = new THREE.CanvasTexture(a); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; const tn = new THREE.CanvasTexture(normalFrom(h, 1.2)); tn.wrapS = tn.wrapT = THREE.RepeatWrapping; return { map: t, normal: tn }; }

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let SD = 5; const rnd = () => (SD = (SD * 16807) % 2147483647) / 2147483647;
const hsh = t => { let h = 0; t = String(t || ""); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };

const PER = 4, ROWS = 6, DESK_Z = 1.5;
export function mount(sc, onPick) { return new Room(sc, onPick); }

class Room {
  constructor(sc, onPick) {
    this.sc = sc; this.onPick = onPick; this.Q = QUAL[getQ()]; this.students = new Map();
    const c = this.c = document.createElement("canvas"); c.className = "cls3c"; sc.appendChild(c);
    this.tags = document.createElement("div"); this.tags.className = "cls3t"; sc.appendChild(this.tags);
    const r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: this.Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, this.Q.pr)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .85;
    r.shadowMap.enabled = !!this.Q.sh; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0xe9e7e1);
    this.cam = new THREE.PerspectiveCamera(50, 1, .05, 100);
    this.build(); this.teacherBuild(); this.resize(); window.__cls3 = this;
    const ctl = this.ctl = new OrbitControls(this.cam, c); ctl.target.set(0, 1.05, -this.D / 2 + 1.2); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.enablePan = false;
    ctl.minDistance = 2; ctl.maxDistance = this.D - 1; ctl.minPolarAngle = 1.05; ctl.maxPolarAngle = 1.55; ctl.minAzimuthAngle = -.7; ctl.maxAzimuthAngle = .7; ctl.rotateSpeed = .45;
    this.cam.position.set(.35, 2.75, this.D / 2 - .25); ctl.target.set(.35, -.55, -this.D / 2 + 3.4); ctl.update();
    ctl.addEventListener("start", () => this.userT = performance.now());
    let down = null; c.addEventListener("pointerdown", e => down = [e.clientX, e.clientY, performance.now()]);
    c.addEventListener("pointerup", e => { if (!down) return; if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 400) this.pick(e.clientX, e.clientY); down = null; });
    this.ray = new THREE.Raycaster(); this.t = 0; this.last = performance.now();
    this.onResize = () => this.resize(); addEventListener("resize", this.onResize);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  resize() { const w = this.sc.clientWidth || innerWidth, h = this.sc.clientHeight || Math.round(innerHeight * .72); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w / h < 1 ? 58 : 48; this.cam.updateProjectionMatrix(); this.W = w; this.H = h; }
  /* ---------- الغرفة: مثل صفوف مدارسنا الحقيقية ---------- */
  build() {
    const S = this.scene, W = 8.4, D = this.D = 2.8 + ROWS * DESK_Z + 1.6, H = 3.3; this.Wd = W;
    const M = o => new THREE.MeshStandardMaterial(o), T = (c, rx, ry, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
    const N = vnoise(91);
    /* أرضية موزائيك (ترازو) */
    const fs = 512, fa = cv(fs, fs), fh = cv(fs, fs), g1 = fa.getContext("2d"), g2 = fh.getContext("2d"), A = g1.createImageData(fs, fs), Hh = g2.createImageData(fs, fs);
    for (let y = 0; y < fs; y++) for (let x = 0; x < fs; x++) { const i = (y * fs + x) * 4, n = N.fbm(x * .02, y * .02, 3), b = 214 + (n - .5) * 22; A.data[i] = b; A.data[i + 1] = b - 3; A.data[i + 2] = b - 8; A.data[i + 3] = 255; Hh.data[i] = Hh.data[i + 1] = Hh.data[i + 2] = 128; Hh.data[i + 3] = 255; }
    g1.putImageData(A, 0, 0); g2.putImageData(Hh, 0, 0);
    for (let k = 0; k < 5200; k++) { const x = rnd() * fs, y = rnd() * fs, r = .6 + rnd() * rnd() * 3.2, t = rnd(); g1.fillStyle = t < .45 ? `rgba(70,66,62,${.6 + rnd() * .4})` : t < .7 ? `rgba(140,120,100,.8)` : t < .85 ? `rgba(245,243,238,.9)` : `rgba(110,128,120,.7)`; g1.beginPath(); g1.ellipse(x, y, r, r * (.6 + rnd() * .5), rnd() * 3, 0, 7); g1.fill(); g2.fillStyle = "rgba(150,150,150,.6)"; g2.beginPath(); g2.arc(x, y, r, 0, 7); g2.fill(); }
    g1.strokeStyle = "rgba(120,115,105,.55)"; g1.lineWidth = 2; g1.strokeRect(0, 0, fs, fs);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ map: T(fa, W / 1.2, D / 1.2, 1), normalMap: T(normalFrom(fh, 1.2), W / 1.2, D / 1.2), roughness: .38, envMapIntensity: .9 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    /* جدران بياض مع إزار أخضر غامج لامع (مثل الصورة الحقيقية) */
    const pl = sandTextures(); pl.normal.repeat.set(5, 3);
    const wallM = M({ color: 0xf1efe9, normalMap: pl.normal, normalScale: new THREE.Vector2(.12, .12), roughness: .92 }), dado = M({ color: 0x0f5a58, roughness: .3, envMapIntensity: .8 }), trim = M({ color: 0x1f7a5e, roughness: .4 }), base = M({ color: 0x5a4636, roughness: .6 });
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
    const glow = decalTex((g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f7fbff"); gr.addColorStop(.55, "#eef3f6"); gr.addColorStop(1, "#dfe6e9"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(170,190,160,.35)"; g.beginPath(); g.ellipse(w * .7, h * .9, w * .3, h * .25, 0, 0, 7); g.fill(); }, 256, 256);
    const glassM = new THREE.MeshBasicMaterial({ map: glow, toneMapped: false }), frameM = M({ color: 0xd9b23a, roughness: .45, metalness: .2 });
    winZ.forEach(z => { wall(WW, WY, -W / 2, WY / 2, z, Math.PI / 2, wallM); wall(WW, DH, -W / 2 + .004, DH / 2, z, Math.PI / 2, dado); wall(WW, H - WY - WH, -W / 2, H - (H - WY - WH) / 2, z, Math.PI / 2, wallM);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), glassM); gl.position.set(-W / 2 - .02, WY + WH / 2, z); gl.rotation.y = Math.PI / 2; S.add(gl);
      const L = []; const bar = (y, zz, w, h) => L.push([new THREE.BoxGeometry(.09, h, w), M4(V3(-W / 2 + .02, y, z + zz))]);
      bar(WY, 0, WW + .1, .08); bar(WY + WH, 0, WW + .1, .08); bar(WY + WH * .62, 0, WW, .06); bar(WY + WH / 2, -WW / 2, .08, WH); bar(WY + WH / 2, WW / 2, .08, WH); for (let k = 1; k < 3; k++) bar(WY + WH / 2, -WW / 2 + k * WW / 3, .06, WH);
      const fr = new THREE.Mesh(merge(L), frameM); fr.castShadow = true; S.add(fr);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(.22, .04, WW + .2), M({ color: 0xe8e6e0, roughness: .5 })); sill.position.set(-W / 2 + .1, WY - .02, z); S.add(sill); });
    /* السقف، النيون، والمراوح */
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ color: 0xf6f5f1, roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; S.add(ceil);
    const tubeM = M({ color: 0xffffff, emissive: 0xf6f8ff, emissiveIntensity: 2.2 }), houseM = M({ color: 0xe9e9e6, roughness: .5, metalness: .3 });
    for (let i = 0; i < 3; i++) [-1.9, 1.9].forEach(x => { const zz = -D / 2 + 2.2 + i * (D - 3.6) / 2; const h0 = new THREE.Mesh(new THREE.BoxGeometry(.16, .05, 1.3), houseM); h0.position.set(x, H - .03, zz); S.add(h0); const t = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1.2, 10), tubeM); t.rotation.x = Math.PI / 2; t.position.set(x, H - .075, zz); S.add(t); });
    this.fans = []; const fanM = M({ color: 0xe3e1db, roughness: .45, metalness: .25 });
    [-D / 2 + 3.2, -.2].forEach(z => { const g = new THREE.Group(); g.position.set(.35, H - .5, z); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .45, 8), fanM); rod.position.y = .23; g.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.13, .11, .14, 20), fanM); g.add(hub); const bl = new THREE.Group(); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.72, .012, .13), fanM); b.position.x = .46; b.rotation.x = .12; const p = new THREE.Group(); p.rotation.y = k * 2.094; p.add(b); bl.add(p); } g.add(bl); S.add(g); this.fans.push(bl); });
    /* سبورة بيضة بإطار ألمنيوم، مكتوب عليها بالماركر */
    const drawB = (g, w, h) => { g.fillStyle = "#fbfbf9"; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,130,150,${rnd() * .035})`; g.fillRect(rnd() * w, rnd() * h, 80 + rnd() * 200, 10 + rnd() * 30); }
      g.direction = "rtl"; g.textAlign = "center"; const d = new Date(), days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      g.fillStyle = "#1d4fa0"; g.font = "38px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText(days[d.getDay()] + "  " + d.toLocaleDateString("ar-IQ-u-nu-latn"), w * .8, h * .14);
      g.fillStyle = "#16223a"; g.font = "bold 58px 'Readex Pro','IBM Plex Sans Arabic',sans-serif"; g.fillText("صف دراسي", w / 2, h * .34); g.fillStyle = "#b3261e"; g.font = "40px 'Readex Pro',sans-serif"; g.fillText("مراجعة · حل أسئلة الوزاري", w / 2, h * .54);
      g.fillStyle = "#1d4fa0"; g.font = "36px 'Readex Pro',sans-serif"; g.fillText("كل دقيقة دراسة تقرّبك من حلمك", w / 2, h * .76); };
    const bT = decalTex(drawB, 1024, 400);
    try { if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("bold 58px 'Readex Pro'"), document.fonts.load("40px 'Readex Pro'")]).then(() => { const c = bT.image, g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); drawB(g, c.width, c.height); bT.needsUpdate = true; }).catch(() => { }); } catch (e) { }
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.3), M({ map: bT, roughness: .5, envMapIntensity: .3, emissive: 0xffffff, emissiveMap: bT, emissiveIntensity: .35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); board.position.set(-.3, 1.95, -D / 2 + .052); S.add(board);
    const al = M({ color: 0xc9ccd0, roughness: .3, metalness: .9 }); const bf = new THREE.Mesh(new THREE.BoxGeometry(3.9, 1.4, .03), al); bf.position.set(-.3, 1.95, -D / 2 + .016); S.add(bf);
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
    for (let r = 0; r < ROWS; r++) for (let d = 0; d < 2; d++) {
      const zx = -D / 2 + 2.9 + r * DESK_Z, cx = (d ? 1 : -1) * 1.55 + .35, g = new THREE.Group(); g.position.set(cx, 0, zx);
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
    S.add(new THREE.HemisphereLight(0xffffff, 0xa89f90, 1.0));
    const sun = this.sun = new THREE.DirectionalLight(0xfff1dc, 2.6); sun.position.set(-10, 7, -3); sun.target.position.set(1.5, 0, 1); S.add(sun); S.add(sun.target);
    if (this.Q.sh) { sun.castShadow = true; sun.shadow.mapSize.set(this.Q.sh, this.Q.sh); const sc = sun.shadow.camera; sc.left = -D / 2 - 1; sc.right = D / 2 + 1; sc.top = 6; sc.bottom = -4; sc.near = 1; sc.far = 26; sun.shadow.bias = -.0005; sun.shadow.normalBias = .02; sun.shadow.radius = 4; }
    const fill = new THREE.DirectionalLight(0xeef2ff, .55); fill.position.set(4, 5, 6); S.add(fill);
    for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xf6f6f0, 3, 8, 1.5); p.position.set(0, H - .3, -D / 2 + 2.2 + i * (D - 3.6) / 2); S.add(p); }
    const n = 140, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = -W / 2 + rnd() * 3; pos[i * 3 + 1] = .6 + rnd() * 2.3; pos[i * 3 + 2] = -D / 2 + rnd() * D; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.motes = new THREE.Points(pg, new THREE.PointsMaterial({ size: .02, color: 0xfff6e0, transparent: true, opacity: .4, depthWrite: false, map: spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)") })); S.add(this.motes);
    try { const pm = new THREE.PMREMGenerator(this.r), es = new THREE.Scene(); es.background = new THREE.Color(0xd9d6cf); const l = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: 0xffffff })); l.position.set(-4, 2, 0); l.rotation.y = Math.PI / 2; es.add(l); const l2 = l.clone(); l2.position.set(0, 4, 0); l2.rotation.set(Math.PI / 2, 0, 0); es.add(l2); this.envRT = pm.fromScene(es, .04); S.environment = this.envRT.texture; pm.dispose(); } catch (e) { }
  }
  /* ---------- الطلاب ---------- */
  update(D) {
    /* v403: الطلاب اللي گاعدين يبقون بمكانهم ما دام يدرسون (قبل كل تحديث يتبدلون ويتنقلون لأن الترتيب يتغير)، والمقاعد الفاضية تنملي بالجدد */
    const all = D.L || [], cap = PER * ROWS, L = all.filter(x => this.students.has(x.id)).slice(0, cap);
    for (const x of all) { if (L.length >= cap) break; if (!this.students.has(x.id)) L.push(x); }
    const me = all.find(x => x.me); if (me && !L.includes(me)) { if (L.length >= cap) { const k = L.map(x => x.me).lastIndexOf(false); L.splice(k, 1); } L.unshift(me); }
    const want = new Set(L.map(x => x.id)), order = [];
    for (const r of [1, 2, 0, 3, 4, 5]) for (const c of [1, 2, 0, 3]) order.push(r * PER + c);
    this.students.forEach((s, id) => { if (!want.has(id)) { this.scene.remove(s.W.root); s.tag.remove(); this.seats[s.seat].book.visible = false; this.seats[s.seat].bag.visible = false; this.students.delete(id); } });
    const taken = new Set([...this.students.values()].map(s => s.seat));
    L.forEach((x, i) => { let s = this.students.get(x.id); if (s) { s.x = x; const hh = this.tagHtml(x); if (s.tag.innerHTML !== hh) { s.tag.innerHTML = hh; s.tw = 0; } s.W.root.userData.sid = x.id; return; }
      const seat = order.find(o => !taken.has(o) && o < this.seats.length); if (seat === undefined) return; taken.add(seat);
      const f = (window.clsFig && window.clsFig(x.av, hsh(x.id))) || {}, h = hsh(x.id), girl = !!f.girl;
      const shirt = 0xdfe3e7, pants = [0x2b3445, 0x3d4250, 0x2f3a4f][h % 3], hair = new THREE.Color([0x15100c, 0x2a1e16, 0x3b2a1c, 0x0f0c0a][h % 4]);
      const cm = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .85, sheen: .6, sheenRoughness: .8, sheenColor: new THREE.Color(0xffffff) });
      const mats = { cloth: cm(girl ? pants : 0x3a3a3a), shirt: cm(shirt), pants: cm(pants), vest: cm(0x2b3445), refl: cm(0xffffff), sash: cm(0x333333), belt: cm(0x2a2420), band: cm(girl ? [0x2b2b3a, 0x6b4a5a, 0x1f3a5a, 0x3a3a3a][h % 4] : 0x1a1410),
        beard: cm(0x18120e), hair: new THREE.MeshStandardMaterial({ color: hair, roughness: .55 }), eye: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: .3 }), sandal: cm(0x222222), boot: cm(0x1d1d1f),
        wood: cm(0x3a2a1a), metal: cm(0x2244aa), reed: cm(0x777777), carry: cm(0xffffff), blob: new THREE.MeshBasicMaterial({ visible: false }) };
      const skin = [0xd9a272, 0xc98f62, 0xe2b38a, 0xb57b52, 0xeec3a0][h % 5];
      const W = makeWorker(h, mats, { top: "shirt", skirt: girl ? "tunic" : "none", head: girl ? (f.hijab || h % 3 === 0 ? "hijab" : "long") : "none", legs: "pants", beard: 0, modern: 1, skin });
      if (girl) W.root.traverse(o => { if (o.isMesh && o.material === mats.shirt && o.geometry.type === "CylinderGeometry") o.material = mats.pants; });
      W.mallet.visible = false; W.blob.visible = false; W.root.scale.setScalar(.97 + (h % 7) * .01);
      const st = this.seats[seat]; W.root.position.set(st.x, 0, st.z); this.scene.add(W.root); st.book.visible = true; st.bag.visible = true;
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .14, 6), mats.metal); pen.rotation.x = Math.PI / 2.4; pen.position.set(0, -.07, -.05); W.J.hdR.add(pen);
      const tag = document.createElement("button"); tag.type = "button"; tag.className = "cls3tag" + (x.me ? " me" : ""); tag.innerHTML = this.tagHtml(x); tag.onclick = () => this.onPick && this.onPick(x.id); this.tags.appendChild(tag);
      W.root.userData.sid = x.id; s = { x, W, seat, tag, ph: (h % 100) / 16, wr: rnd() }; this.students.set(x.id, s); });
  }
  tagHtml(x) { return esc(x.me ? "أنت" : x.name) + (x.t ? '<small>' + esc(window.clsFmt ? window.clsFmt(x.t) : x.t + "د") + '</small>' : ""); }
  /* گعدة الدراسة: ظهر مايل للرحلة، إيد تكتب، والراس نازل للكتاب */
  sitPose(s, t) {
    const J = s.W.J, ph = s.ph, write = Math.sin(t * 9 + ph) * .5 + .5, look = Math.sin(t * .35 + ph), turn = Math.max(0, Math.sin(t * .11 + ph * 3) - .92) * 12;
    J.hips.position.y = .5; J.hips.position.z = 0;
    J.hpL.rotation.x = J.hpR.rotation.x = -1.5; J.knL.rotation.x = J.knR.rotation.x = 1.45 + Math.sin(t * .4 + ph) * .04; J.ftL.rotation.x = J.ftR.rotation.x = .05;
    J.spine.rotation.x = .32 + Math.sin(t * 1.3 + ph) * .012; J.head.rotation.x = .38 + look * .05 - turn * .03; J.head.rotation.y = turn * .04 * (ph > 3 ? 1 : -1);
    J.shL.rotation.x = -1.05; J.elL.rotation.x = -.95; J.shL.rotation.z = -.12;
    J.shR.rotation.x = -1.0 - write * .05; J.elR.rotation.x = -1.05 + write * .08; J.shR.rotation.z = .1 + Math.sin(t * 2.2 + ph) * .03;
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
    const D = this.D, zf = -D / 2 + 2.15, a = .35, zb = D / 2 - 2.2, zm = (zf + zb) / 2;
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
  pick(x, y) {
    /* v403: قبل جان كل طالب عنده صندوق لمس عريض وطويل (متر × مترين) يغطي اللي وراه وجنبه، فتدوس على طالب ويفتح ملف غيره.
       هسه نفحص أجسام الطلاب الحقيقية، وأول جسم تلمسه الأشعة هو الطالب */
    const r = this.c.getBoundingClientRect(), v = new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); this.ray.setFromCamera(v, this.cam);
    const roots = [...this.students.values()].map(s => s.W.root); if (this.T && this.T.W) roots.push(this.T.W.root);
    const shown = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; const m = o.material; return !(m && m.visible === false); };
    const hit = this.ray.intersectObjects(roots, true).find(h => shown(h.object)); if (!hit) return;
    let o = hit.object; while (o && !(o.userData && o.userData.sid)) o = o.parent;
    if (o && this.onPick && this.students.has(o.userData.sid)) this.onPick(o.userData.sid);
  }
  loop(now) {
    this.raf = requestAnimationFrame(this.loop); if (document.hidden || !this.sc.isConnected) return;
    if (now - this.last < 1000 / Math.min(this.Q.fps, 45) - 2) return; const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.fans.forEach((f, i) => f.rotation.y += dt * (5 + i));
    const d = new Date(); this.hands[0].rotation.z = -d.getMinutes() / 60 * Math.PI * 2; this.hands[1].rotation.z = -(d.getHours() % 12 + d.getMinutes() / 60) / 12 * Math.PI * 2;
    const p = this.motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { p.setY(i, p.getY(i) + Math.sin(this.t * .3 + i) * .0008); p.setX(i, p.getX(i) + .0006); if (p.getX(i) > -this.Wd / 2 + 3) p.setX(i, -this.Wd / 2); } p.needsUpdate = true;
    if (!this.userT || now - this.userT > 9000) { const a = Math.sin(this.t * .07) * .32, c = this.ctl.target, r = this.D - 1.6; this.cam.position.lerp(V3(.35 + Math.sin(a) * 1.3, 2.75, this.D / 2 - .25), .01); }
    this.ctl.update();
    this.teacherStep(dt, this.t);
    /* v403: الأسماء ما تتكدّس: الأقرب للكاميرا ياخذ مكانه أول، وأي اسم يغطي اسم أقرب ينخفي (اسمك يبقى دايماً) */
    const v = new THREE.Vector3(), P = [];
    this.students.forEach(s => { this.sitPose(s, this.t); s.W.root.updateMatrixWorld(true); s.W.J.head.getWorldPosition(v); v.y += .3;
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
