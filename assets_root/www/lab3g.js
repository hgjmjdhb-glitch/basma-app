/* مختبر الفيزياء — محرك WebGL (three.js r160, MIT) بنفس واجهة المحرك البسيط.
   المجسمات تُبنى من وصف الأشكال (box/cyl/sphere/line/coil) بمواد PBR وظلال ناعمة وإضاءة استوديو.
   الأسهم وخطوط المجال والنصوص تُرسم على طبقة شفافة فوق المشهد حتى تبقى حادة وواضحة. */
(function(){
"use strict";
const L3=window.L3; if(!L3) return;
const clamp=L3.clamp, V=L3.v;
const METAL=new Set(["#B9C3CF","#C8CED8","#C9CED6","#C8CDD6","#8A8F98","#8E99A8","#9AA3B2","#C9A227","#555","#7D8895","#B08850","#999","#C9732E","#E0A040","#D9822B","#6E7480","#5A5F68","#9C6B3E"]);
const COPPER=new Set(["#C9732E","#E0A040","#D9822B"]);

L3.Scene3=function(stage){
  const {THREE,OrbitControls,RoomEnvironment,RoundedBoxGeometry}=L3.T;
  const gl=document.createElement("canvas"), ov=document.createElement("canvas");
  gl.className="lbGl"; gl.id="lbCv"; ov.className="lbOv";
  const old=stage.querySelector("canvas"); if(old) old.replaceWith(gl); else stage.prepend(gl);
  gl.insertAdjacentElement("afterend",ov);
  let R; try{ R=new THREE.WebGLRenderer({canvas:gl,antialias:true,alpha:true,powerPreference:"high-performance"}); }catch(e){ ov.remove(); return null; }
  R.outputColorSpace=THREE.SRGBColorSpace; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.05;
  R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.setClearColor(0x000000,0);
  const scene=new THREE.Scene(), root=new THREE.Group(); root.scale.x=-1; scene.add(root);
  const pm=new THREE.PMREMGenerator(R); const envRT=pm.fromScene(new RoomEnvironment(R),0.04); scene.environment=envRT.texture; pm.dispose();
  scene.add(new THREE.HemisphereLight(0xdfe8ff,0x1a1d24,0.55));
  const sun=new THREE.DirectionalLight(0xffffff,1.6); sun.position.set(-4,9,-5); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30}); sun.shadow.bias=-0.0006; sun.shadow.radius=4; scene.add(sun);
  const fill=new THREE.DirectionalLight(0x9fc4ff,0.35); fill.position.set(5,4,6); scene.add(fill);
  const cam=new THREE.PerspectiveCamera(45,1,0.05,200);
  const ctl=new OrbitControls(cam,gl); ctl.enableDamping=true; ctl.dampingFactor=0.09; ctl.minDistance=2.2; ctl.maxDistance=22; ctl.maxPolarAngle=Math.PI*0.49; ctl.rotateSpeed=0.75; ctl.zoomSpeed=0.9; ctl.panSpeed=0.6;

  const S={gl:true,cv:gl,stage,objs:[],O:{},cam:{yaw:-0.5,pitch:0.42,dist:9,tg:[0,0.6,0],f:1.1},focus:null,dyn:null,slow:0,w:1,h:1,dpr:1,ctl,three:{THREE,scene,root,cam,R}};
  S.add=o=>{ S.objs.push(o); S.O[o.id]=o; return o; };
  const ctx=ov.getContext("2d");
  S.resize=()=>{ const r=stage.getBoundingClientRect(), w=Math.max(1,r.width), h=Math.max(1,gl.getBoundingClientRect().height||r.height);
    S.w=w; S.h=h; const dpr=Math.min(window.devicePixelRatio||1,S.slow>3?1.25:1.75); S.dpr=dpr; R.setPixelRatio(dpr); R.setSize(w,h,false);
    ov.width=Math.round(w*Math.min(2,window.devicePixelRatio||1)); ov.height=Math.round(h*Math.min(2,window.devicePixelRatio||1)); S.odpr=ov.width/w;
    cam.aspect=w/h; const F=1.1*1.22*Math.min(w,h*1.25); cam.fov=2*Math.atan((h/2)/F)*180/Math.PI; const bp=Math.min(h*0.5,S.botPad||0); if(bp>0) cam.setViewOffset(w,h,0,bp/2,w,h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); };
  /* تحويل إحداثيات النشاط ← العالم (مرآة x) */
  const W3=v=>new THREE.Vector3(-v[0],v[1],v[2]);
  const tmp=new THREE.Vector3();
  S.screen=v=>{ tmp.set(-v[0],v[1],v[2]).project(cam); if(tmp.z>1||tmp.z<-1) return null; return [(tmp.x+1)/2*S.w,(1-tmp.y)/2*S.h]; };
  const depth=v=>cam.position.distanceTo(tmp.set(-v[0],v[1],v[2]));
  S.prep=()=>{};

  /* ===== المواد ===== */
  const MC={};
  function mat(c,a,kind){ const key=c+"|"+(a==null?1:a)+"|"+(kind||""); if(MC[key]) return MC[key].clone();
    const col=new THREE.Color(c), al=a==null?1:a; let m;
    if(al<0.62&&kind!=="solid") m=new THREE.MeshPhysicalMaterial({color:col,roughness:0.08,metalness:0,transparent:true,opacity:Math.max(0.12,al*0.85),clearcoat:1,clearcoatRoughness:0.1,depthWrite:false,side:THREE.DoubleSide});
    else if(COPPER.has(c)) m=new THREE.MeshStandardMaterial({color:col,metalness:0.85,roughness:0.32});
    else if(METAL.has(c)) m=new THREE.MeshStandardMaterial({color:col,metalness:0.75,roughness:0.3});
    else m=new THREE.MeshStandardMaterial({color:col,metalness:0.08,roughness:0.55,transparent:al<1,opacity:al});
    MC[key]=m; return m.clone(); }
  /* ===== بناء مجسم ===== */
  const yUp=new THREE.Vector3(0,1,0);
  function cylGeo(p){ const g=new THREE.CylinderGeometry(p.r2==null?p.r:p.r2,p.r,p.h,Math.max(18,p.seg||16),1,p.cap===false); if(p.axis==="x") g.rotateZ(-Math.PI/2); else if(p.axis==="z") g.rotateX(Math.PI/2); g.translate(p.pos[0],p.pos[1],p.pos[2]); return g; }
  function tubeGeo(pts,r,closedSegs){ const vs=pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])); const path=new THREE.CurvePath(); for(let i=1;i<vs.length;i++) if(vs[i].distanceTo(vs[i-1])>1e-4) path.add(new THREE.LineCurve3(vs[i-1],vs[i]));
    if(!path.curves.length) return null; const n=Math.min(600,Math.max(8,path.curves.length*(closedSegs||4))); return new THREE.TubeGeometry(path,n,r,8,false); }
  function polyGeo(v){ const g=new THREE.BufferGeometry(), P=[]; for(let i=1;i<v.length-1;i++){ P.push(...v[0],...v[i],...v[i+1]); } g.setAttribute("position",new THREE.Float32BufferAttribute(P,3)); g.computeVertexNormals(); return g; }
  function buildObj(o){ const g=new THREE.Group(); g.userData.obj=o; o._g=g; o._m=[]; const used=new Set();
    const addM=(geo,c,a,kind,shadow)=>{ if(!geo) return; const m=new THREE.Mesh(geo,mat(c,a,kind)); m.castShadow=shadow!==false&&!(a<0.62); m.receiveShadow=true; m.userData.obj=o; m.userData.a=a==null?1:a; g.add(m); o._m.push(m); return m; };
    (o.prims||[]).forEach(p=>{ for(let i=p.i0;i<p.i1;i++) used.add(i); const a=p.i1>p.i0&&o.polys[p.i0]?o.polys[p.i0].a:undefined;
      if(p.t==="box"){ const s=p.size, rr=Math.min(0.06,Math.min(s[0],s[1],s[2])*0.18); const geo=rr>0.004?new RoundedBoxGeometry(s[0],s[1],s[2],2,rr):new THREE.BoxGeometry(s[0],s[1],s[2]); geo.translate(p.pos[0],p.pos[1],p.pos[2]); addM(geo,p.c,a); }
      else if(p.t==="cyl") addM(cylGeo(p),p.c,a);
      else if(p.t==="sph"){ const geo=new THREE.SphereGeometry(p.r,28,18); geo.translate(p.pos[0],p.pos[1],p.pos[2]); addM(geo,p.c,a); }
      else if(p.t==="quad"){ const m=addM(polyGeo(p.pts),p.c,a==null?1:a,"solid",false); if(m){ m.material.side=THREE.DoubleSide; if(o.polys[p.i0]&&o.polys[p.i0].flat){ m.material.roughness=0.9; m.material.metalness=0; } } } });
    o.polys.forEach((pl,i)=>{ if(used.has(i)) return; const m=addM(polyGeo(pl.v),pl.c,pl.a); if(m) m.material.side=THREE.DoubleSide; });
    (o.lines||[]).forEach(ln=>{ const r=ln.coil?0.022*(ln.w/2.6):0.016*(ln.w/3); const geo=tubeGeo(ln.v,Math.max(0.008,r),ln.coil?2:3); if(geo) addM(geo,ln.c,ln.a,"solid"); });
    if(o.id==="bench"){ g.clear(); o._m=[]; const v=o.polys[0].v, w=Math.abs(v[1][0]-v[0][0]), d=Math.abs(v[2][2]-v[1][2]);
      const top=new THREE.Mesh(new RoundedBoxGeometry(w,0.16,d,3,0.05),new THREE.MeshStandardMaterial({color:0x2B313D,roughness:0.82,metalness:0.05})); top.position.y=-0.08; top.receiveShadow=true; g.add(top);
      const edge=new THREE.Mesh(new THREE.BoxGeometry(w-0.02,0.012,0.04),new THREE.MeshStandardMaterial({color:0xFFC93C,emissive:0x5a4300,roughness:0.4})); edge.position.set(0,0.001,-d/2+0.04); g.add(edge);
      const grid=new THREE.GridHelper(Math.min(w,d)*0.98,Math.round(Math.min(w,d)*2),0x3a4252,0x323947); grid.position.y=0.002; grid.material.transparent=true; grid.material.opacity=0.35; g.add(grid); g.userData.bench=1; o.pick=false; }
    root.add(g); }
  S.build=st=>{ S.objs.forEach(o=>{ if(!o._g) buildObj(o); }); if(st&&st.a.gl) st.a.gl(st,THREE,root); };

  /* ===== نقاط ديناميكية (إلكترونات) ===== */
  const DOTN=500, dotGeo=new THREE.SphereGeometry(1,10,8), dotMat=new THREE.MeshBasicMaterial({toneMapped:false,transparent:true}), dots=new THREE.InstancedMesh(dotGeo,dotMat,DOTN);
  dots.instanceMatrix.setUsage(THREE.DynamicDrawUsage); dots.count=0; dots.frustumCulled=false; root.add(dots);
  const dm=new THREE.Matrix4(), dc=new THREE.Color();
  /* ===== التركيز والتمييز ===== */
  let pulse=0;
  function sync(dt){ pulse+=dt; const fs=S.focus, hp=0.5+0.5*Math.sin(pulse*4);
    for(const o of S.objs){ const g=o._g; if(!g) continue; g.visible=!!o.vis; if(!o.vis) continue;
      g.position.set(o.p[0],o.p[1],o.p[2]); g.rotation.set(o.r[0],o.r[1],o.r[2],"YXZ"); g.scale.setScalar(o.s||1);
      if(g.userData.bench) continue;
      const dim=fs&&fs.size&&!fs.has(o.id), hi=fs&&fs.has(o.id), al=(o.alpha==null?1:o.alpha)*(dim?0.18:1);
      for(const m of o._m){ const M=m.material, a=al*m.userData.a; const tr=a<0.999; if(M.transparent!==tr||M.opacity!==a){ M.transparent=tr||m.userData.a<1; M.opacity=a; M.depthWrite=a>0.6; M.needsUpdate=true; }
        if(M.emissive){ const e=(o.emit||0)+(hi?0.10+0.10*hp:0); if(hi) M.emissive.setRGB(e*1.0,e*0.75,e*0.15); else if(o.emit) M.emissive.setRGB(e*1.0,e*0.45,e*0.15); else M.emissive.setRGB(0,0,0); } } } }

  /* ===== الكاميرا: من (yaw, pitch, dist, tg) القديمة، وتأطير تلقائي ===== */
  /* الكاميرا فوق الطاولة من الجهة الأمامية (−z) حيث تتجه واجهات الأجهزة؛ yaw يدوّر حولها */
  function camPos(yaw,pitch,dist,tg){ const cp=Math.cos(pitch); const p=V.add(tg,[Math.sin(yaw)*cp*dist,Math.sin(pitch)*dist,-Math.cos(yaw)*cp*dist]); return [W3(p),W3(tg)]; }
  let tw=null;
  S.setView=(yaw,pitch,dist,tg,inst)=>{ const [p,t]=camPos(yaw,pitch,dist,tg); if(inst){ cam.position.copy(p); ctl.target.copy(t); ctl.update(); tw=null; } else tw={p,t}; };
  function boxOf(ids){ const b=new THREE.Box3(), tb=new THREE.Box3(); let any=false; sync(0); root.updateMatrixWorld(true);
    for(const o of S.objs){ if(!o._g||!o.vis||o._g.userData.bench) continue; if(ids&&ids.length&&!ids.includes(o.id)) continue; if(!o._m.length) continue; tb.setFromObject(o._g); if(tb.isEmpty()) continue; b.union(tb); any=true; }
    return any?b:null; }
  S.frame=(ids,yaw,pitch,inst,pad)=>{ const b=boxOf(ids)||boxOf(null); if(!b) return; const c=b.getCenter(new THREE.Vector3()), sz=b.getSize(new THREE.Vector3());
    const rad=Math.max(ids&&ids.length?2.4:1.2,sz.length()/2)*(pad||1.08)*(1+Math.min(0.5,(S.botPad||0)/Math.max(1,S.h||1))*0.75), vf=cam.fov*Math.PI/360, hf=Math.atan(Math.tan(vf)*cam.aspect), dist=rad/Math.sin(Math.min(vf,hf));
    const tg=[-c.x,c.y,c.z]; S.setView(yaw,pitch,clamp(dist,2.4,20),tg,inst); };
  S.orient=()=>{ const d=new THREE.Vector3().subVectors(cam.position,ctl.target); const dx=-d.x, dy=d.y, dz=d.z, r=Math.hypot(dx,dy,dz)||1; // عكس camPos تقريبياً
    const pitch=Math.asin(clamp(dy/r,-1,1)), yaw=Math.atan2(dx,-dz); return [yaw,pitch]; };
  S.zoom=k=>{ const d=new THREE.Vector3().subVectors(cam.position,ctl.target).multiplyScalar(k); const L=clamp(d.length(),ctl.minDistance,ctl.maxDistance); d.setLength(L); tw={p:ctl.target.clone().add(d),t:ctl.target.clone()}; };
  S.busy=()=>!!tw;
  S.cancelTween=()=>{ tw=null; };
  ctl.addEventListener("start",()=>{ tw=null; });

  /* ===== اختيار مجسم ===== */
  const ray=new THREE.Raycaster(), nv=new THREE.Vector2();
  S.pick=(x,y)=>{ nv.set(x/S.w*2-1,-(y/S.h*2-1)); ray.setFromCamera(nv,cam); const hits=ray.intersectObjects(root.children,true);
    for(const h of hits){ let o=h.object.userData.obj; if(o&&o.vis&&o.pick&&o.name) return o; } return null; };

  /* ===== الرسم ===== */
  let last=performance.now(), slowT=0;
  S.render=()=>{ const now=performance.now(), dt=Math.min(0.1,(now-last)/1000); last=now; const t0=now;
    if(tw){ const k=1-Math.pow(0.0025,dt); cam.position.lerp(tw.p,k); ctl.target.lerp(tw.t,k); if(cam.position.distanceTo(tw.p)<0.01&&ctl.target.distanceTo(tw.t)<0.01) tw=null; }
    ctl.update(); sync(dt);
    /* طبقة الرسم الديناميكي */
    const items=[]; let nd=0;
    const D={
      line:(pts,c,w,a,dash)=>{ const P=pts.map(S.screen); if(P.some(q=>!q)) return; items.push({k:1,z:depth(pts[pts.length>>1]),p:P,c,w:w||2,a:a==null?1:a,dash}); },
      dot:(p,r,c,a)=>{ if(nd>=DOTN) return; dm.makeScale(r,r,r); dm.setPosition(p[0],p[1],p[2]); dots.setMatrixAt(nd,dm); dots.setColorAt(nd,dc.set(c)); nd++; },
      poly:(pts,c,a,st)=>{ const P=pts.map(S.screen); if(P.some(q=>!q)) return; let z=0; pts.forEach(q=>z+=depth(q)); items.push({k:0,z:z/pts.length,p:P,c,a:a==null?1:a,st}); },
      text:(p,s,c,sz,a)=>{ const q=S.screen(p); if(!q) return; items.push({k:2,z:depth(p)-0.05,p:q,s,c,sz:sz||13,a:a==null?1:a}); },
      arrow:(a,b,c,w,al)=>{ const A=S.screen(a),B=S.screen(b); if(!A||!B) return; items.push({k:4,z:(depth(a)+depth(b))/2,p:[A,B],c,w:w||2.5,a:al==null?1:al}); },
      glow:(p,r,c,a)=>{ const q=S.screen(p); if(!q||a<=0.01) return; const d=depth(p); items.push({k:5,z:d-0.02,p:q,r:r*S.h/(2*Math.tan(cam.fov*Math.PI/360)*d),c,a}); },
      screen:S.screen
    };
    for(const o of S.objs){ if(!o.vis||!o.texts||!o.texts.length) continue; const fs=S.focus, dim=fs&&fs.size&&!fs.has(o.id); const M=V.rot(o.r);
      for(const t of o.texts){ const w=V.add(o.p,V.ap(M,V.scl(t.p,o.s||1))); const q=S.screen(w); if(q) items.push({k:2,z:depth(w),p:q,s:t.s,c:t.c,sz:t.sz,a:dim?0.25:1}); } }
    if(S.dyn) S.dyn(D);
    dots.count=nd; if(nd){ dots.instanceMatrix.needsUpdate=true; if(dots.instanceColor) dots.instanceColor.needsUpdate=true; }
    R.render(scene,cam);
    const k=S.odpr; ctx.setTransform(k,0,0,k,0,0); ctx.clearRect(0,0,S.w,S.h);
    items.sort((a,b)=>b.z-a.z);
    for(const it of items){ ctx.globalAlpha=clamp(it.a,0,1);
      if(it.k===0){ ctx.beginPath(); ctx.moveTo(it.p[0][0],it.p[0][1]); for(let i=1;i<it.p.length;i++) ctx.lineTo(it.p[i][0],it.p[i][1]); ctx.closePath(); ctx.fillStyle=it.c; ctx.fill(); if(it.st){ ctx.strokeStyle=it.st; ctx.lineWidth=1; ctx.stroke(); } else { ctx.strokeStyle=it.c; ctx.lineWidth=0.5; ctx.stroke(); } }
      else if(it.k===1){ ctx.beginPath(); ctx.moveTo(it.p[0][0],it.p[0][1]); for(let i=1;i<it.p.length;i++) ctx.lineTo(it.p[i][0],it.p[i][1]); ctx.strokeStyle=it.c; ctx.lineWidth=it.w; ctx.lineCap="round"; ctx.lineJoin="round"; if(it.dash) ctx.setLineDash(it.dash); ctx.stroke(); if(it.dash) ctx.setLineDash([]); }
      else if(it.k===2){ ctx.font="700 "+it.sz+"px 'IBM Plex Sans Arabic',system-ui,sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.lineWidth=3.2; ctx.strokeStyle="rgba(8,10,16,.75)"; ctx.lineJoin="round"; ctx.strokeText(it.s,it.p[0],it.p[1]); ctx.fillStyle=it.c; ctx.fillText(it.s,it.p[0],it.p[1]); }
      else if(it.k===4){ const [a,b]=it.p, dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy)||1, ux=dx/l, uy=dy/l, hs=Math.min(11,4+it.w*2,l*0.6);
        ctx.shadowColor="rgba(0,0,0,.45)"; ctx.shadowBlur=3; ctx.strokeStyle=it.c; ctx.fillStyle=it.c; ctx.lineWidth=it.w; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0]-ux*hs*0.6,b[1]-uy*hs*0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(b[0],b[1]); ctx.lineTo(b[0]-ux*hs-uy*hs*0.55,b[1]-uy*hs+ux*hs*0.55); ctx.lineTo(b[0]-ux*hs+uy*hs*0.55,b[1]-uy*hs-ux*hs*0.55); ctx.closePath(); ctx.fill(); ctx.shadowBlur=0; }
      else if(it.k===5){ const r=Math.max(2,it.r), gr=ctx.createRadialGradient(it.p[0],it.p[1],0,it.p[0],it.p[1],r); const c=L3.rgb(it.c); gr.addColorStop(0,"rgba("+c+","+clamp(it.a,0,1)+")"); gr.addColorStop(1,"rgba("+c+",0)"); ctx.globalAlpha=1; ctx.globalCompositeOperation="lighter"; ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(it.p[0],it.p[1],r,0,Math.PI*2); ctx.fill(); ctx.globalCompositeOperation="source-over"; } }
    ctx.globalAlpha=1;
    drawPointer(); drawLabels();
    const ms=performance.now()-t0; if(ms>34){ if(++slowT>40&&S.slow<4){ S.slow=4; R.shadowMap.enabled=false; S.resize(); } } else slowT=Math.max(0,slowT-1);
  };
  /* ===== التأشير على الأدوات: نقطة + خط + بطاقة اسم، بدون تداخل ===== */
  S.labels=null; let labA=0;
  const lbBox=new THREE.Box3(), lbV=new THREE.Vector3();
  const short=n=>{ let t=String(n).replace(/\s*\(.*?\)\s*/g," ").replace(/\s+/g," ").trim(); const w=t.split(" "); if(w.length>4) t=w.slice(0,4).join(" "); return t; };
  function rr(x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
  function drawLabels(){ const L=S.labels; labA=Math.min(1,labA+0.06); if(!L||!L.length){ labA=0; return; }
    const placed=[], list=[];
    for(const id of L){ const o=S.O[id]; if(!o||!o.vis||!o._g||!o.name||!o._m.length) continue; lbBox.setFromObject(o._g); if(lbBox.isEmpty()) continue;
      lbBox.getCenter(lbV); const top=new THREE.Vector3(lbV.x,lbBox.max.y,lbV.z), q=top.clone().project(cam); if(q.z>1) continue;
      list.push({o,ax:(q.x+1)/2*S.w,ay:(1-q.y)/2*S.h}); }
    ctx.font="700 12.5px 'IBM Plex Sans Arabic',system-ui,sans-serif"; ctx.textBaseline="middle"; ctx.textAlign="center";
    /* عمودان منتظمان: كل جهة بطاقاتها مرتبة حسب ارتفاع الأداة، متباعدة بالتساوي وبدون تقاطع خطوط */
    const H=26, G=8, top=88, bot=S.h-30-Math.min(S.h*0.5,S.botPad||0), cols={l:[],r:[]};
    list.forEach(it=>{ it.t=it.o.short||short(it.o.name); it.w=Math.min(S.w*0.4,ctx.measureText(it.t).width+22); (it.ax<S.w/2?cols.l:cols.r).push(it); });
    const cap=Math.max(1,Math.floor((bot-top+G)/(H+G)));
    while(cols.l.length>cap&&cols.r.length<cap) cols.r.push(cols.l.pop()); while(cols.r.length>cap&&cols.l.length<cap) cols.l.push(cols.r.pop());
    for(const sd of ["l","r"]){ const C=cols[sd].sort((a,b)=>a.ay-b.ay).slice(0,cap), n=C.length; if(!n) continue;
      C.forEach(it=>{ it.y=clamp(it.ay-H/2,top,bot-H); });
      for(let k=1;k<n;k++) C[k].y=Math.max(C[k].y,C[k-1].y+H+G);
      if(C[n-1].y>bot-H){ C[n-1].y=bot-H; for(let k=n-2;k>=0;k--) C[k].y=Math.min(C[k].y,C[k+1].y-H-G); }
      const xs=sd==="l"?58:null;
      C.forEach(it=>{ const w=it.w, x=sd==="l"?58:S.w-w-10, y=it.y, cy=y+H/2, ex=sd==="l"?x+w:x, kx=ex+(sd==="l"?14:-14);
        ctx.globalAlpha=labA;
        ctx.strokeStyle="rgba(255,211,107,.8)"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(it.ax,it.ay); ctx.lineTo(kx,cy); ctx.lineTo(ex,cy); ctx.stroke();
        ctx.fillStyle="#FFD36B"; ctx.beginPath(); ctx.arc(it.ax,it.ay,4,0,Math.PI*2); ctx.fill(); ctx.strokeStyle="rgba(10,14,22,.9)"; ctx.lineWidth=1.5; ctx.stroke();
        ctx.shadowColor="rgba(0,0,0,.45)"; ctx.shadowBlur=8; rr(x,y,w,H,13); ctx.fillStyle="rgba(14,19,30,.92)"; ctx.fill(); ctx.shadowBlur=0; ctx.strokeStyle="rgba(255,211,107,.55)"; ctx.lineWidth=1; ctx.stroke();
        ctx.fillStyle="#fff"; ctx.save(); ctx.beginPath(); ctx.rect(x+6,y,w-12,H); ctx.clip(); ctx.fillText(it.t,x+w/2,cy+1); ctx.restore(); }); }
    ctx.globalAlpha=1; }
  /* عصا الأستاذ: خط مضيء من يده إلى الأداة اللي يشرح عنها */
  S.point=null; let ptA=0, ptT=0;
  function drawPointer(){ const id=S.point, o=id&&S.O[id]; ptT+=0.016; if(!o||!o._g||!o.vis){ ptA=0; return; } ptA=Math.min(1,ptA+0.05);
    lbBox.setFromObject(o._g); if(lbBox.isEmpty()) return; lbBox.getCenter(lbV); const q=lbV.clone().project(cam); if(q.z>1) return;
    const tx=(q.x+1)/2*S.w, ty=(1-q.y)/2*S.h, hx=S.w-52, hy=S.h+6, mx=(hx+tx)/2, my=Math.min(hy,ty)-40;
    ctx.globalAlpha=ptA; ctx.lineCap="round";
    ctx.strokeStyle="rgba(255,201,60,.25)"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(hx,hy); ctx.quadraticCurveTo(mx,my,tx,ty); ctx.stroke();
    ctx.strokeStyle="#FFD36B"; ctx.lineWidth=2.2; ctx.setLineDash([7,6]); ctx.lineDashOffset=-ptT*40; ctx.beginPath(); ctx.moveTo(hx,hy); ctx.quadraticCurveTo(mx,my,tx,ty); ctx.stroke(); ctx.setLineDash([]);
    const r=10+3*Math.sin(ptT*6); ctx.strokeStyle="rgba(255,211,107,.9)"; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(tx,ty,r,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle="rgba(255,211,107,.35)"; ctx.beginPath(); ctx.arc(tx,ty,r*0.55,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; }
  S.dispose=()=>{ try{ ctl.dispose(); }catch(e){} scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material){ (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose()); } }); try{ envRT.dispose(); R.dispose(); R.forceContextLoss(); }catch(e){} };
  S.resize();
  return S;
};
})();
