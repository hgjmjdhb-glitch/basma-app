/* الصف الواقعي ثلاثي الأبعاد — «يدرسون الآن»: صف عراقي حقيقي (رحلات خشب، سبورة، مراوح سقفية، شبابيك وضوء الشمس)
   وكل طالب يدرس هسه گاعد على رحلته يكتب، واسمه فوگ راسه */
import * as THREE from "./lib3d/three.js";
import { OrbitControls } from "./lib3d/OrbitControls.js";
import { makeWorker, QUAL, getQ, masonry, sandTextures, spriteTex, decalTex, merge, M4 } from "./zig3d.js";

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let SD = 5; const rnd = () => (SD = (SD * 16807) % 2147483647) / 2147483647;
const hsh = t => { let h = 0; t = String(t || ""); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };

const PER = 4, ROWS = 6, DESK_Z = 1.45;
export function mount(sc, onPick) { return new Room(sc, onPick); }

class Room {
  constructor(sc, onPick) {
    this.sc = sc; this.onPick = onPick; this.Q = QUAL[getQ()]; this.students = new Map();
    const c = this.c = document.createElement("canvas"); c.className = "cls3c"; sc.appendChild(c);
    this.tags = document.createElement("div"); this.tags.className = "cls3t"; sc.appendChild(this.tags);
    const r = this.r = new THREE.WebGLRenderer({ canvas: c, antialias: this.Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, this.Q.pr)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    r.shadowMap.enabled = !!this.Q.sh; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x1a1410);
    this.cam = new THREE.PerspectiveCamera(50, 1, .05, 100);
    this.build(); this.resize();
    const ctl = this.ctl = new OrbitControls(this.cam, c); ctl.target.set(0, 1.05, -this.D / 2 + 1.2); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.enablePan = false;
    ctl.minDistance = 2; ctl.maxDistance = this.D - 1; ctl.minPolarAngle = .9; ctl.maxPolarAngle = 1.5; ctl.minAzimuthAngle = -.7; ctl.maxAzimuthAngle = .7; ctl.rotateSpeed = .45;
    this.cam.position.set(.4, 2.05, this.D / 2 - .35); ctl.target.set(.4, .55, -this.D / 2 + 3.2); ctl.update();
    ctl.addEventListener("start", () => this.userT = performance.now());
    let down = null; c.addEventListener("pointerdown", e => down = [e.clientX, e.clientY, performance.now()]);
    c.addEventListener("pointerup", e => { if (!down) return; if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && performance.now() - down[2] < 400) this.pick(e.clientX, e.clientY); down = null; });
    this.ray = new THREE.Raycaster(); this.t = 0; this.last = performance.now();
    this.onResize = () => this.resize(); addEventListener("resize", this.onResize);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  resize() { const w = this.sc.clientWidth || innerWidth, h = this.sc.clientHeight || Math.round(innerHeight * .72); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w / h < 1 ? 62 : 48; this.cam.updateProjectionMatrix(); this.W = w; this.H = h; }
  /* ---------- الغرفة ---------- */
  build() {
    const S = this.scene, W = 8.4, D = this.D = 3.2 + ROWS * DESK_Z + 1.4, H = 3.4; this.Wd = W;
    const M = o => new THREE.MeshStandardMaterial(o);
    /* أرضية خشب */
    const wood = masonry({ seed: 41, rows: 10, cols: () => 2, irr: .5, gap: 1.2, bevel: 3, base: [150, 104, 64], mortar: [70, 48, 30], grain: .35, hue: .06, tv: .1, rough: .6, nstr: 2 });
    [wood.map, wood.normal, wood.rough].forEach(t => t.repeat.set(3, D / 2.8));
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ map: wood.map, normalMap: wood.normal, roughnessMap: wood.rough, roughness: 1, envMapIntensity: .6 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    /* جدران مصبوغة: لون فاتح فوگ، وإزار ملون جوه (مثل صفوف مدارسنا) */
    const pl = sandTextures(); pl.map.repeat.set(4, 2); pl.normal.repeat.set(4, 2);
    const wallM = M({ color: 0xece4d4, map: pl.map, normalMap: pl.normal, normalScale: new THREE.Vector2(.25, .25), roughness: .95 }), dado = M({ color: 0x5f8f8a, roughness: .55 });
    const wall = (w, h, x, y, z, ry, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; p.receiveShadow = true; S.add(p); return p; };
    wall(W, H, 0, H / 2, -D / 2, 0, wallM); wall(W, H, 0, H / 2, D / 2, Math.PI, wallM);
    wall(D, H, W / 2, H / 2, 0, -Math.PI / 2, wallM);
    wall(W, 1.1, 0, .55, -D / 2 + .005, 0, dado); wall(W, 1.1, 0, .55, D / 2 - .005, Math.PI, dado); wall(D, 1.1, W / 2 - .005, .55, 0, -Math.PI / 2, dado);
    /* جدار الشبابيك (يسار) */
    const winZ = [], nW = Math.max(2, Math.round(D / 3.2)); for (let i = 0; i < nW; i++) winZ.push(-D / 2 + (i + .5) * D / nW);
    const segs = []; let z0 = -D / 2; winZ.forEach(z => { segs.push([z0, z - .9]); z0 = z + .9; }); segs.push([z0, D / 2]);
    segs.forEach(([a, b]) => { if (b - a > .01) { wall(b - a, H, -W / 2, H / 2, (a + b) / 2, Math.PI / 2, wallM); wall(b - a, 1.1, -W / 2 + .005, .55, (a + b) / 2, Math.PI / 2, dado); } });
    winZ.forEach(z => { wall(1.8, 1.1, -W / 2, .55, z, Math.PI / 2, wallM); wall(1.8, 1.1, -W / 2 + .005, .55, z, Math.PI / 2, dado); wall(1.8, .5, -W / 2, H - .25, z, Math.PI / 2, wallM); });
    /* منظر برّة الشباك: سما وحوش ونخلة */
    const outT = decalTex((g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8fc1ea"); gr.addColorStop(.62, "#e8eef0"); gr.addColorStop(.63, "#cdbb94"); gr.addColorStop(1, "#b59f78"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "#6b5236"; g.fillRect(w * .62, h * .28, w * .03, h * .4); g.fillStyle = "#4f6b2e"; for (let i = 0; i < 9; i++) { g.save(); g.translate(w * .635, h * .3); g.rotate(i / 9 * Math.PI * 2); g.beginPath(); g.ellipse(w * .08, 0, w * .09, h * .02, 0, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = "#d8c8a6"; g.fillRect(0, h * .5, w * .4, h * .14); g.fillStyle = "#c2ae86"; g.fillRect(w * .05, h * .44, w * .22, h * .2); }, 512, 256);
    const outM = new THREE.MeshBasicMaterial({ map: outT, toneMapped: false });
    winZ.forEach(z => { const v = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), outM); v.position.set(-W / 2 - 1.6, 1.9, z); v.rotation.y = Math.PI / 2; S.add(v);
      const fr = M({ color: 0xdfe3e6, roughness: .5, metalness: .4 }); const L = [];
      [[0, 1.1, 1.8, .07], [0, 2.9, 1.8, .07], [-.9, 2, .07, 1.8], [.9, 2, .07, 1.8], [0, 2, .05, 1.8], [0, 2, 1.8, .05]].forEach(([dz, y, w, h]) => L.push([new THREE.BoxGeometry(.08, h, w), M4(V3(-W / 2, y, z + dz))]));
      for (let k = 0; k < 7; k++) L.push([new THREE.CylinderGeometry(.012, .012, 1.8, 6), M4(V3(-W / 2 - .06, 2, z - .8 + k * .27))]);
      const f = new THREE.Mesh(merge(L), fr); f.castShadow = true; S.add(f);
      const cur = M({ color: 0x9c3b2e, roughness: .9, side: THREE.DoubleSide }); [-1, 1].forEach(sd => { const g = new THREE.PlaneGeometry(.5, 2.2, 8, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * .04); g.computeVertexNormals(); const m = new THREE.Mesh(g, cur); m.position.set(-W / 2 + .12, 2.05, z + sd * 1.08); m.rotation.y = Math.PI / 2; S.add(m); }); });
    /* السقف والإنارة */
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M({ color: 0xf2efe8, roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; S.add(ceil);
    const tubeM = M({ color: 0xffffff, emissive: 0xf4f7ff, emissiveIntensity: 1.6 });
    for (let i = 0; i < 3; i++) [-1.8, 1.8].forEach(x => { const t = new THREE.Mesh(new THREE.BoxGeometry(.14, .06, 1.25), tubeM); t.position.set(x, H - .05, -D / 2 + 2 + i * (D - 3) / 2); S.add(t); });
    /* مراوح سقفية (مثل كل صف عراقي) */
    this.fans = []; const fanM = M({ color: 0xd9d6ce, roughness: .5, metalness: .3 });
    [-D / 4, D / 4].forEach(z => { const g = new THREE.Group(); g.position.set(0, H - .45, z); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .4, 6), fanM); rod.position.y = .2; g.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.12, .1, .12, 14), fanM); g.add(hub); const bl = new THREE.Group(); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.75, .015, .14), fanM); b.position.x = .45; const p = new THREE.Group(); p.rotation.y = k * 2.094; p.add(b); bl.add(p); } g.add(bl); S.add(g); this.fans.push(bl); });
    /* السبورة وطاولة المدرس */
    const bT = decalTex((g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#2c4a3c"); gr.addColorStop(1, "#22392f"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .035})`; g.fillRect(Math.random() * w, Math.random() * h, 18, 3); }
      g.fillStyle = "rgba(240,238,228,.9)"; g.textAlign = "center"; g.font = "bold 54px sans-serif"; g.direction = "rtl";
      const d = new Date(), days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      g.fillText("بصمة · السادس الإعدادي", w / 2, h * .3); g.font = "38px sans-serif"; g.fillText(days[d.getDay()] + " " + d.toLocaleDateString("ar-IQ"), w * .78, h * .14); g.fillText("كل دقيقة دراسة تقربك من حلمك", w / 2, h * .55);
      g.strokeStyle = "rgba(240,238,228,.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(w * .2, h * .68); g.lineTo(w * .8, h * .68); g.stroke(); g.font = "34px sans-serif"; g.fillText("مراجعة · حل أسئلة الوزاري", w / 2, h * .8); }, 1024, 400);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.6), M({ map: bT, roughness: .9 })); board.position.set(0, 1.85, -D / 2 + .03); S.add(board);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.35, 1.75, .04), M({ color: 0x6b4a2c, roughness: .7 })); frame.position.set(0, 1.85, -D / 2 + .01); S.add(frame);
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(4.2, .04, .1), frame.material); ledge.position.set(0, 1.02, -D / 2 + .07); S.add(ledge);
    const deskWood = masonry({ seed: 57, rows: 6, cols: () => 1, irr: .3, gap: .4, bevel: 2, base: [124, 84, 52], mortar: [80, 54, 34], grain: .4, hue: .05, tv: .08, rough: .55, nstr: 1.2 });
    const woodM = M({ map: deskWood.map, normalMap: deskWood.normal, roughnessMap: deskWood.rough, roughness: 1 }), metal = M({ color: 0x3c4046, metalness: .7, roughness: .4 });
    const td = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, .06, .75), woodM); top.position.y = .78; td.add(top); const fr2 = new THREE.Mesh(new THREE.BoxGeometry(1.56, .7, .04), woodM); fr2.position.set(0, .42, .33); td.add(fr2);
    [[-.75, -.33], [.75, -.33], [-.75, .33], [.75, .33]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.05, .76, .05), woodM); l.position.set(x, .38, z); td.add(l); });
    td.position.set(W / 2 - 1.8, 0, -D / 2 + 1.5); td.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); S.add(td);
    const clk = decalTex((g, w, h) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, h / 2, w * .46, 0, 7); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 8; g.stroke(); g.fillStyle = "#222"; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(w / 2 + Math.cos(a) * w * .38 - 4, h / 2 + Math.sin(a) * h * .38 - 4, 8, 8); } }, 128, 128);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(.22, 24), M({ map: clk, roughness: .4 })); clock.position.set(-1.6, 2.9, -D / 2 + .02); S.add(clock);
    this.hands = []; [[.15, .018], [.11, .025]].forEach(([l, w]) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, l, .01), M({ color: 0x111111 })); m.position.y = l / 2; g.add(m); g.position.set(-1.6, 2.9, -D / 2 + .035); S.add(g); this.hands.push(g); });
    /* الرحلات (رحلة لطالبين) والكراسي */
    this.seats = []; const deskGeo = new THREE.BoxGeometry(1.25, .05, .5), seatGeo = new THREE.BoxGeometry(.42, .04, .4), backGeo = new THREE.BoxGeometry(.42, .36, .03);
    const chairM = M({ color: 0x2f5a8a, roughness: .45 }), bookM = M({ color: 0xf3efe2, roughness: .9 }), coverM = [0x8a2f2a, 0x2a5f8a, 0x2f7a4a, 0x8a6a2a].map(c => M({ color: c, roughness: .7 }));
    for (let r = 0; r < ROWS; r++) for (let d = 0; d < 2; d++) {
      const zx = -D / 2 + 3.1 + r * DESK_Z, cx = (d ? 1 : -1) * 1.5 + .4;
      const g = new THREE.Group(); g.position.set(cx, 0, zx);
      const top = new THREE.Mesh(deskGeo, woodM); top.position.y = .74; g.add(top); const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.2, .02, .4), woodM); shelf.position.y = .58; g.add(shelf);
      const front = new THREE.Mesh(new THREE.BoxGeometry(1.2, .2, .02), woodM); front.position.set(0, .64, -.24); g.add(front);
      [[-.58, -.22], [.58, -.22], [-.58, .22], [.58, .22]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .74, 6), metal); l.position.set(x, .37, z); g.add(l); });
      [-.3, .3].forEach((sx, si) => { const ch = new THREE.Group(); ch.position.set(sx, 0, .55); const s = new THREE.Mesh(seatGeo, chairM); s.position.y = .45; ch.add(s); const b = new THREE.Mesh(backGeo, chairM); b.position.set(0, .7, .19); b.rotation.x = -.08; ch.add(b);
        [[-.18, -.17], [.18, -.17], [-.18, .17], [.18, .17]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .45, 6), metal); l.position.set(x, .225, z); ch.add(l); }); g.add(ch);
        const bk = new THREE.Group(); bk.position.set(sx, .77, .02); const pa = new THREE.Mesh(new THREE.BoxGeometry(.3, .012, .22), bookM); pa.rotation.z = .04; pa.position.x = -.15; bk.add(pa); const pb = pa.clone(); pb.rotation.z = -.04; pb.position.x = .15; bk.add(pb);
        const cv = new THREE.Mesh(new THREE.BoxGeometry(.62, .008, .24), coverM[(r * 2 + d + si) % 4]); cv.position.y = -.008; bk.add(cv); bk.visible = false; g.add(bk);
        this.seats.push({ x: cx + sx, z: zx + .55, row: r, book: bk, idx: this.seats.length }); });
      g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); S.add(g);
    }
    /* الإضاءة: ضوء الشمس من الشبابيك + إنارة السقف */
    S.add(new THREE.HemisphereLight(0xfff6e8, 0x6b5440, .9));
    const sun = this.sun = new THREE.DirectionalLight(0xffe7c2, 3.2); sun.position.set(-9, 6.5, -2); sun.target.position.set(1, 0, 1); S.add(sun); S.add(sun.target);
    if (this.Q.sh) { sun.castShadow = true; sun.shadow.mapSize.set(this.Q.sh, this.Q.sh); const sc = sun.shadow.camera; sc.left = -D / 2 - 1; sc.right = D / 2 + 1; sc.top = 6; sc.bottom = -4; sc.near = 1; sc.far = 25; sun.shadow.bias = -.0005; sun.shadow.normalBias = .02; }
    for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xf4f2ea, 6, 7, 1.6); p.position.set(0, H - .4, -D / 2 + 2 + i * (D - 3) / 2); S.add(p); }
    /* غبار طاير بضوء الشمس */
    const n = 160, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = -W / 2 + rnd() * 3; pos[i * 3 + 1] = .5 + rnd() * 2.5; pos[i * 3 + 2] = -D / 2 + rnd() * D; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.motes = new THREE.Points(pg, new THREE.PointsMaterial({ size: .025, color: 0xfff2d0, transparent: true, opacity: .55, depthWrite: false, map: spriteTex("rgba(255,255,255,1)", "rgba(255,255,255,0)") })); S.add(this.motes);
    try { const pm = new THREE.PMREMGenerator(this.r), es = new THREE.Scene(); es.background = new THREE.Color(0xb8aa94); const l = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); l.position.set(-3, 2, 0); l.rotation.y = Math.PI / 2; es.add(l); this.envRT = pm.fromScene(es, .04); S.environment = this.envRT.texture; pm.dispose(); } catch (e) { }
  }
  /* ---------- الطلاب ---------- */
  update(D) {
    const L = (D.L || []).slice(0, PER * ROWS), want = new Set(L.map(x => x.id)), order = [];
    for (const r of [2, 1, 3, 0, 4, 5]) for (const c of [1, 2, 0, 3]) order.push(r * PER + c);
    this.students.forEach((s, id) => { if (!want.has(id)) { this.scene.remove(s.W.root); s.tag.remove(); this.seats[s.seat].book.visible = false; this.students.delete(id); } });
    const taken = new Set([...this.students.values()].map(s => s.seat));
    L.forEach((x, i) => { let s = this.students.get(x.id); if (s) { s.x = x; s.tag.innerHTML = this.tagHtml(x); return; }
      const seat = order.find(o => !taken.has(o) && o < this.seats.length); if (seat === undefined) return; taken.add(seat);
      const f = (window.clsFig && window.clsFig(x.av, hsh(x.id))) || {}, h = hsh(x.id), girl = !!f.girl;
      const shirt = 0xf4f4f2, pants = [0x2b3445, 0x3d4250, 0x2f3a4f][h % 3], hair = new THREE.Color([0x15100c, 0x2a1e16, 0x3b2a1c, 0x0f0c0a][h % 4]);
      const cm = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
      const mats = { cloth: cm(girl ? pants : 0x3a3a3a), shirt: cm(shirt), pants: cm(pants), vest: cm(0x2b3445), refl: cm(0xffffff), sash: cm(0x333333), belt: cm(0x2a2420), band: cm(girl ? [0x2b2b3a, 0x6b4a5a, 0x1f3a5a, 0x3a3a3a][h % 4] : 0x1a1410),
        beard: cm(0x18120e), hair: new THREE.MeshStandardMaterial({ color: hair, roughness: .55 }), eye: new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: .3 }), sandal: cm(0x222222), boot: cm(0x1d1d1f),
        wood: cm(0x3a2a1a), metal: cm(0x2244aa), reed: cm(0x777777), carry: cm(0xffffff), blob: new THREE.MeshBasicMaterial({ visible: false }) };
      const skin = [0xd9a272, 0xc98f62, 0xe2b38a, 0xb57b52, 0xeec3a0][h % 5];
      const W = makeWorker(h, mats, { top: "shirt", skirt: girl ? "tunic" : "none", head: girl ? (f.hijab || h % 3 === 0 ? "hijab" : "long") : "none", legs: "pants", beard: 0, modern: 1, skin });
      if (girl) W.root.traverse(o => { if (o.isMesh && o.material === mats.shirt && o.geometry.type === "CylinderGeometry") o.material = mats.pants; });
      W.mallet.visible = false; W.blob.visible = false; W.root.scale.setScalar(.97 + (h % 7) * .01);
      const st = this.seats[seat]; W.root.position.set(st.x, 0, st.z); this.scene.add(W.root); st.book.visible = true;
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .14, 6), mats.metal); pen.rotation.x = Math.PI / 2.4; pen.position.set(0, -.07, -.05); W.J.hdR.add(pen);
      const tag = document.createElement("button"); tag.type = "button"; tag.className = "cls3tag" + (x.me ? " me" : ""); tag.innerHTML = this.tagHtml(x); tag.onclick = () => this.onPick && this.onPick(x.id); this.tags.appendChild(tag);
      s = { x, W, seat, tag, ph: (h % 100) / 16, wr: rnd() }; this.students.set(x.id, s); });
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
  pick(x, y) {
    const r = this.c.getBoundingClientRect(), v = new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); this.ray.setFromCamera(v, this.cam);
    const L = [...this.students.values()], hits = this.ray.intersectObjects(L.map(s => s.W.hit), false); if (!hits.length) return;
    const s = L.find(s => s.W.hit === hits[0].object); if (s && this.onPick) this.onPick(s.x.id);
  }
  loop(now) {
    this.raf = requestAnimationFrame(this.loop); if (document.hidden || !this.sc.isConnected) return;
    if (now - this.last < 1000 / Math.min(this.Q.fps, 45) - 2) return; const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.fans.forEach((f, i) => f.rotation.y += dt * (5 + i));
    const d = new Date(); this.hands[0].rotation.z = -d.getMinutes() / 60 * Math.PI * 2; this.hands[1].rotation.z = -(d.getHours() % 12 + d.getMinutes() / 60) / 12 * Math.PI * 2;
    const p = this.motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { p.setY(i, p.getY(i) + Math.sin(this.t * .3 + i) * .0008); p.setX(i, p.getX(i) + .0006); if (p.getX(i) > -this.Wd / 2 + 3) p.setX(i, -this.Wd / 2); } p.needsUpdate = true;
    if (!this.userT || now - this.userT > 9000) { const a = Math.sin(this.t * .07) * .32, c = this.ctl.target, r = this.D - 1.6; this.cam.position.lerp(V3(c.x + Math.sin(a) * r * .45, 2.05, c.z + Math.cos(a) * (r - 1.2)), .01); }
    this.ctl.update();
    const v = new THREE.Vector3(); this.students.forEach(s => { this.sitPose(s, this.t); s.W.root.updateMatrixWorld(true); s.W.J.head.getWorldPosition(v); v.y += .3;
      const d2 = v.distanceTo(this.cam.position); v.project(this.cam); const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      s.tag.style.display = vis ? "" : "none"; if (vis) { s.tag.style.transform = `translate(${((v.x + 1) / 2 * this.W).toFixed(1)}px,${((1 - v.y) / 2 * this.H).toFixed(1)}px) translate(-50%,-100%) scale(${clamp(3.2 / d2, .55, 1.15).toFixed(3)})`; s.tag.style.zIndex = String(1000 - Math.round(d2 * 10)); } });
    this.r.render(this.scene, this.cam);
  }
  dispose() {
    cancelAnimationFrame(this.raf); removeEventListener("resize", this.onResize); this.ctl.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { Object.values(m).forEach(v => { if (v && v.isTexture) v.dispose(); }); m.dispose(); }); });
    if (this.envRT) this.envRT.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) { } this.c.remove(); this.tags.remove();
  }
}
