/* مختبر الفيزياء 3D — محرك رسم ثلاثي الأبعاد خفيف (Canvas 2D) + واجهة النشاطات.
   بدون مكتبات خارجية: يشتغل بدون نت وعلى الجوالات الضعيفة.
   كل نشاط يتعرّف بـ L3.def({...}) بملفات lab_a1.js و lab_a2.js */
(function(){
"use strict";
const L3=window.L3=window.L3||{};
const ACTS=L3.ACTS=L3.ACTS||[];
L3.def=a=>{ if(a.graph) a.graph.self=a; ACTS.push(a); };
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
L3.clamp=clamp;

/* ========== رياضيات ========== */
const mul=(A,B)=>[A[0]*B[0]+A[1]*B[3]+A[2]*B[6],A[0]*B[1]+A[1]*B[4]+A[2]*B[7],A[0]*B[2]+A[1]*B[5]+A[2]*B[8],
 A[3]*B[0]+A[4]*B[3]+A[5]*B[6],A[3]*B[1]+A[4]*B[4]+A[5]*B[7],A[3]*B[2]+A[4]*B[5]+A[5]*B[8],
 A[6]*B[0]+A[7]*B[3]+A[8]*B[6],A[6]*B[1]+A[7]*B[4]+A[8]*B[7],A[6]*B[2]+A[7]*B[5]+A[8]*B[8]];
const Rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,-s,0,s,c];};
const Ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,1,0,-s,0,c];};
const Rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1];};
const rot=r=>mul(Ry(r[1]),mul(Rx(r[0]),Rz(r[2])));
const ap=(M,v)=>[M[0]*v[0]+M[1]*v[1]+M[2]*v[2],M[3]*v[0]+M[4]*v[1]+M[5]*v[2],M[6]*v[0]+M[7]*v[1]+M[8]*v[2]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const scl=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
L3.v={mul,rot,ap,sub,add,scl,cross,dot,nrm,lerp,Rx,Ry,Rz};
const RGB={};
const rgb=c=>{ if(RGB[c]) return RGB[c]; let h=c.replace("#",""); if(h.length===3) h=h.split("").map(x=>x+x).join(""); const n=parseInt(h,16); return RGB[c]=[(n>>16)&255,(n>>8)&255,n&255]; };
const shade=(c,k)=>{ const r=rgb(c); return "rgb("+(r[0]*k|0)+","+(r[1]*k|0)+","+(r[2]*k|0)+")"; };
L3.rgb=rgb;

/* ========== المجسمات ========== */
function Obj(id,name,info){ return {id,name:name||"",info:info||"",p:[0,0,0],r:[0,0,0],s:1,polys:[],lines:[],texts:[],vis:true,alpha:1,pick:!!name,emit:0}; }
L3.Obj=Obj;
/* وجه يتوجّه للخارج تلقائياً (ctr = مركز المجسم) */
function face(o,pts,c,ctr,ds){
  if(ctr&&!ds){ const n=cross(sub(pts[1],pts[0]),sub(pts[2],pts[0])); let cc=[0,0,0]; pts.forEach(p=>cc=add(cc,p)); cc=scl(cc,1/pts.length); if(dot(n,sub(cc,ctr))<0) pts=pts.slice().reverse(); }
  o.polys.push({v:pts,c,ds:!!ds}); return o;
}
const PR=(o,d,f)=>{ const i0=o.polys.length; f(); d.i0=i0; d.i1=o.polys.length; (o.prims=o.prims||[]).push(d); return o; };
const G=L3.G={
  box(o,c,[x,y,z],[w,h,d]){ return PR(o,{t:"box",c:Array.isArray(c)?c[0]:c,pos:[x,y,z],size:[w,h,d]},()=>{ const a=w/2,b=h/2,e=d/2,P=[[x-a,y-b,z-e],[x+a,y-b,z-e],[x+a,y+b,z-e],[x-a,y+b,z-e],[x-a,y-b,z+e],[x+a,y-b,z+e],[x+a,y+b,z+e],[x-a,y+b,z+e]],ctr=[x,y,z];
    [[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]].forEach(f=>face(o,f.map(i=>P[i]),Array.isArray(c)?c[0]:c,ctr)); }); },
  /* أسطوانة: axis 'x'|'y'|'z' */
  cyl(o,c,[x,y,z],r,h,axis,seg,cap,r2){ seg=seg||16; axis=axis||"y"; const rr2=r2==null?r:r2; return PR(o,{t:"cyl",c,pos:[x,y,z],r,h,axis,seg,cap,r2:rr2},()=>{ const P=(a,t,rr)=>{const u=Math.cos(a)*rr,v=Math.sin(a)*rr,q=t*h/2; return axis==="y"?[x+u,y+q,z+v]:axis==="x"?[x+q,y+u,z+v]:[x+u,y+v,z+q];}; const ctr=[x,y,z];
    for(let i=0;i<seg;i++){ const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2; face(o,[P(a0,-1,r),P(a1,-1,r),P(a1,1,rr2),P(a0,1,rr2)],c,ctr); }
    if(cap!==false){ const t1=[],t2=[]; for(let i=0;i<seg;i++){ const a=i/seg*Math.PI*2; t1.push(P(a,-1,r)); t2.push(P(a,1,rr2)); } face(o,t1,cap||c,ctr); face(o,t2,cap||c,ctr); } }); },
  quad(o,c,pts){ return PR(o,{t:"quad",c,pts},()=>face(o,pts,c,null,true)); },
  sphere(o,c,[x,y,z],r,seg){ seg=seg||8; return PR(o,{t:"sph",c,pos:[x,y,z],r},()=>{ const ctr=[x,y,z]; for(let i=0;i<seg;i++) for(let j=0;j<seg*2;j++){ const t0=i/seg*Math.PI,t1=(i+1)/seg*Math.PI,p0=j/seg*Math.PI,p1=(j+1)/seg*Math.PI;
      const P=(t,p)=>[x+r*Math.sin(t)*Math.cos(p),y+r*Math.cos(t),z+r*Math.sin(t)*Math.sin(p)]; const f=[P(t0,p0),P(t0,p1),P(t1,p1),P(t1,p0)]; if(i===0) f.splice(0,1); else if(i===seg-1) f.splice(2,1); face(o,f,c,ctr); } }); },
  line(o,c,pts,w){ o.lines.push({v:pts,c,w:w||2}); return o; },
  text(o,c,p,s,sz){ o.texts.push({p,s,c,sz:sz||13}); return o; },
  /* ملف حلزوني */
  coil(o,c,[x,y,z],r,len,turns,axis,w){ const pts=[],n=turns*14; for(let i=0;i<=n;i++){ const a=i/14*Math.PI*2,t=i/n-0.5; const u=Math.cos(a)*r,v=Math.sin(a)*r,q=t*len; pts.push(axis==="x"?[x+q,y+u,z+v]:axis==="z"?[x+u,y+v,z+q]:[x+u,y+q,z+v]); } o.lines.push({v:pts,c,w:w||2.4,coil:1}); return o; }
};

/* ========== المشهد والرسم ========== */
function Scene(cv){
  const S={cv,ctx:cv.getContext("2d"),objs:[],O:{},cam:{yaw:-0.5,pitch:0.42,dist:9,tg:[0,0.6,0],f:1.1},camT:null,focus:null,dyn:null,dpr:1,w:1,h:1,bg:["#151A24","#0B0E14"],floor:"#1C2230",grid:"rgba(255,255,255,.045)",lt:nrm([-0.35,0.85,-0.45]),slow:0,hover:null,sel:null};
  S.add=o=>{ S.objs.push(o); S.O[o.id]=o; return o; };
  S.resize=()=>{ const r=cv.getBoundingClientRect(); const dpr=Math.min(window.devicePixelRatio||1,S.slow>3?1.25:2); S.dpr=dpr; S.w=r.width; S.h=r.height; cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr); };
  /* إسقاط */
  S.prep=()=>{ const c=S.cam; S._M=mul(Rx(c.pitch),Ry(c.yaw)); S._F=c.f*1.22*Math.min(S.w,S.h*1.25); };
  S.toCam=v=>{ const q=ap(S._M,sub(v,S.cam.tg)); q[2]+=S.cam.dist; return q; };
  S.proj=q=>[S.w/2+S._F*q[0]/q[2], S.h/2-S._F*q[1]/q[2]];
  S.screen=v=>{ const q=S.toCam(v); return q[2]>0.1?S.proj(q):null; };
  S.render=()=>{
    const t0=performance.now(), ctx=S.ctx, W=S.w, H=S.h; S.prep();
    ctx.setTransform(S.dpr,0,0,S.dpr,0,0);
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,S.bg[0]); g.addColorStop(1,S.bg[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    const items=[], bgi=[], L=S.lt, near=0.15;
    const fs=S.focus;
    for(const o of S.objs){ if(!o.vis) continue;
      const M=rot(o.r), s=o.s, dim=fs&&fs.size&&!fs.has(o.id), al=o.alpha*(dim?0.22:1), hi=fs&&fs.has(o.id);
      const tf=v=>add(o.p,ap(M,s===1?v:scl(v,s)));
      for(const pl of o.polys){ const W3=pl.v.map(tf), C=W3.map(S.toCam); let bad=false; for(const q of C) if(q[2]<near){bad=true;break;} if(bad) continue;
        const n=cross(sub(C[1],C[0]),sub(C[2],C[0]));
        if(!pl.ds && dot(n,C[0])>=0) continue;
        const nw=nrm(cross(sub(W3[1],W3[0]),sub(W3[2],W3[0]))); let k=dot(nw,L); if(pl.ds) k=Math.abs(k); else k=Math.max(0,k);
        let z=0; for(const q of C) z+=q[2]; z/=C.length;
        (o.bg?bgi:items).push({k:0,z,p:C.map(S.proj),c:pl.ds&&pl.flat?pl.c:shade(pl.c,Math.min(1.15,0.5+0.62*k+o.emit)),a:al*(pl.a==null?1:pl.a),o,hi}); }
      for(const ln of o.lines){ const C=ln.v.map(v=>S.toCam(tf(v))); let z=0,ok=true; for(const q of C){ if(q[2]<near){ok=false;break;} z+=q[2]; } if(!ok) continue; items.push({k:1,z:z/C.length-(ln.coil?0:0.001),p:C.map(S.proj),c:ln.c,w:ln.w,a:al*(ln.a==null?1:ln.a),o,coil:ln.coil,C}); }
      for(const tx of o.texts){ const q=S.toCam(tf(tx.p)); if(q[2]<near) continue; items.push({k:2,z:q[2]-0.05,p:S.proj(q),s:tx.s,c:tx.c,sz:tx.sz,a:al}); }
    }
    /* الرسم الديناميكي (إلكترونات، مجالات، أسهم...) */
    if(S.dyn){ const D={
      line:(pts,c,w,a,dash)=>{ const C=pts.map(S.toCam); let z=0; for(const q of C){ if(q[2]<near) return; z+=q[2]; } items.push({k:1,z:z/C.length-0.002,p:C.map(S.proj),c,w:w||2,a:a==null?1:a,dash}); },
      dot:(p,r,c,a)=>{ const q=S.toCam(p); if(q[2]<near) return; items.push({k:3,z:q[2]-0.01,p:S.proj(q),r:Math.max(1,r*S._F/q[2]),c,a:a==null?1:a}); },
      poly:(pts,c,a,stroke)=>{ const C=pts.map(S.toCam); let z=0; for(const q of C){ if(q[2]<near) return; z+=q[2]; } items.push({k:0,z:z/C.length-0.001,p:C.map(S.proj),c,a:a==null?1:a,st:stroke}); },
      text:(p,s,c,sz,a)=>{ const q=S.toCam(p); if(q[2]<near) return; items.push({k:2,z:q[2]-0.06,p:S.proj(q),s,c,sz:sz||13,a:a==null?1:a}); },
      arrow:(a,b,c,w,al)=>{ const A=S.toCam(a),B=S.toCam(b); if(A[2]<near||B[2]<near) return; items.push({k:4,z:(A[2]+B[2])/2-0.003,p:[S.proj(A),S.proj(B)],c,w:w||2.5,a:al==null?1:al}); },
      glow:(p,r,c,a)=>{ const q=S.toCam(p); if(q[2]<near||a<=0.01) return; items.push({k:5,z:q[2]-0.02,p:S.proj(q),r:r*S._F/q[2],c,a}); },
      screen:S.screen
    }; S.dyn(D); }
    items.sort((a,b)=>b.z-a.z); bgi.sort((a,b)=>b.z-a.z);
    const drawIt=it=>{ ctx.globalAlpha=clamp(it.a,0,1);
      if(it.k===0){ ctx.beginPath(); ctx.moveTo(it.p[0][0],it.p[0][1]); for(let i=1;i<it.p.length;i++) ctx.lineTo(it.p[i][0],it.p[i][1]); ctx.closePath(); ctx.fillStyle=it.c; ctx.fill();
        if(it.hi){ ctx.strokeStyle="rgba(255,201,60,.75)"; ctx.lineWidth=1.2; ctx.stroke(); } else if(it.st){ ctx.strokeStyle=it.st; ctx.lineWidth=1; ctx.stroke(); } else { ctx.strokeStyle=it.c; ctx.lineWidth=0.6; ctx.stroke(); } }
      else if(it.k===1){ ctx.beginPath(); ctx.moveTo(it.p[0][0],it.p[0][1]); for(let i=1;i<it.p.length;i++) ctx.lineTo(it.p[i][0],it.p[i][1]); ctx.strokeStyle=it.c; ctx.lineWidth=it.w*(it.coil?Math.max(0.7,Math.min(1.6,6/ (it.C?it.C[0][2]:8))):1); ctx.lineCap="round"; ctx.lineJoin="round"; if(it.dash) ctx.setLineDash(it.dash); ctx.stroke(); if(it.dash) ctx.setLineDash([]); if(it.hi){} }
      else if(it.k===2){ ctx.fillStyle=it.c; ctx.font="700 "+it.sz+"px 'IBM Plex Sans Arabic',system-ui,sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.lineWidth=3; ctx.strokeStyle="rgba(8,10,16,.7)"; ctx.lineJoin="round"; ctx.strokeText(it.s,it.p[0],it.p[1]); ctx.fillText(it.s,it.p[0],it.p[1]); }
      else if(it.k===3){ ctx.beginPath(); ctx.arc(it.p[0],it.p[1],it.r,0,Math.PI*2); ctx.fillStyle=it.c; ctx.fill(); }
      else if(it.k===4){ const [a,b]=it.p, dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy)||1, ux=dx/l, uy=dy/l, hs=Math.min(10,4+it.w*2,l*0.6);
        ctx.strokeStyle=it.c; ctx.fillStyle=it.c; ctx.lineWidth=it.w; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0]-ux*hs*0.6,b[1]-uy*hs*0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(b[0],b[1]); ctx.lineTo(b[0]-ux*hs-uy*hs*0.55,b[1]-uy*hs+ux*hs*0.55); ctx.lineTo(b[0]-ux*hs+uy*hs*0.55,b[1]-uy*hs-ux*hs*0.55); ctx.closePath(); ctx.fill(); }
      else if(it.k===5){ const r=Math.max(2,it.r), gr=ctx.createRadialGradient(it.p[0],it.p[1],0,it.p[0],it.p[1],r); const c=rgb(it.c); gr.addColorStop(0,"rgba("+c+","+clamp(it.a,0,1)+")"); gr.addColorStop(1,"rgba("+c+",0)"); ctx.globalAlpha=1; ctx.globalCompositeOperation="lighter"; ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(it.p[0],it.p[1],r,0,Math.PI*2); ctx.fill(); ctx.globalCompositeOperation="source-over"; }
    };
    bgi.forEach(drawIt); ctx.globalAlpha=1;
    /* الأرضية (شبكة) */
    for(let i=-6;i<=6;i++){ const a=S.screen([i,0,-6]),b=S.screen([i,0,6]),c=S.screen([-6,0,i]),d=S.screen([6,0,i]); ctx.strokeStyle=S.grid; ctx.lineWidth=1; if(a&&b){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();} if(c&&d){ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.stroke();} }
    items.forEach(drawIt);
    ctx.globalAlpha=1;
    const dt=performance.now()-t0; S.slow = dt>30 ? S.slow+1 : Math.max(0,S.slow-0.05);
    if(S.slow>3 && S.dpr>1.3){ S.resize(); }
  };
  /* اختيار مجسم باللمس */
  S.pick=(x,y)=>{ S.prep(); let best=null,bz=1e9;
    for(const o of S.objs){ if(!o.vis||!o.pick) continue; const M=rot(o.r);
      for(const pl of o.polys){ const C=pl.v.map(v=>S.toCam(add(o.p,ap(M,scl(v,o.s))))); if(C.some(q=>q[2]<0.15)) continue; const P=C.map(S.proj); if(inPoly(x,y,P)){ const z=C.reduce((a,q)=>a+q[2],0)/C.length; if(z<bz){bz=z;best=o;} } } }
    return best; };
  return S;
}
function inPoly(x,y,P){ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if(((a[1]>y)!==(b[1]>y)) && (x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])) c=!c; } return c; }
L3.Scene=Scene;

/* مسار (سلك) — نقطة على بعد s من البداية */
L3.path=pts=>{ const seg=[]; let tot=0; for(let i=1;i<pts.length;i++){ const l=Math.hypot(...sub(pts[i],pts[i-1])); seg.push(l); tot+=l; }
  const at=s=>{ s=((s%tot)+tot)%tot; for(let i=0;i<seg.length;i++){ if(s<=seg[i]) return lerp(pts[i],pts[i+1],seg[i]?s/seg[i]:0); s-=seg[i]; } return pts[pts.length-1].slice(); };
  return {pts,len:tot,at}; };

/* ========== قطع جاهزة (أدوات المختبر) ========== */
const K=L3.K={
  /* بطارية */
  battery(id,p,opt){ opt=opt||{}; const o=Obj(id,opt.name||"البطارية",opt.info||"مصدر فرق جهد ثابت (تيار مستمر). القطب الموجب (+) أطول، والسالب (−) أقصر."); o.p=p; o.r=[0,opt.ry||0,0];
    G.box(o,"#2B3A55",[0,0.3,0],[1.1,0.6,0.55]); G.box(o,"#F2B33D",[-0.32,0.3,0],[0.42,0.62,0.57]); G.cyl(o,"#C8CDD6",[-0.3,0.68,0],0.07,0.16,"y",8); G.cyl(o,"#C8CDD6",[0.3,0.68,0],0.07,0.16,"y",8);
    G.text(o,"#FF6B6B",[-0.3,0.95,0],"+",18); G.text(o,"#7FB2FF",[0.3,0.95,0],"−",18); if(opt.label) G.text(o,"#fff",[0.18,0.3,-0.29],opt.label,12); return o; },
  /* جهاز قياس بمؤشر (فولطميتر، أميتر، كلفانوميتر) */
  meter(id,p,opt){ const o=Obj(id,opt.name,opt.info); o.p=p; o.r=[0,opt.ry||0,0];
    G.box(o,"#E8E2D4",[0,0.45,0],[0.95,0.9,0.42]); G.quad(o,"#FBF8F0",[[-0.38,0.18,-0.215],[0.38,0.18,-0.215],[0.38,0.8,-0.215],[-0.38,0.8,-0.215]]); o.polys[o.polys.length-1].flat=1;
    G.cyl(o,"#2C2C2C",[-0.25,0.06,-0.1],0.06,0.12,"y",8); G.cyl(o,"#B23A3A",[0.25,0.06,-0.1],0.06,0.12,"y",8);
    for(let i=0;i<=10;i++){ const a=-0.9+i*0.18, r1=0.3, r2=i%5?0.26:0.23; G.line(o,"#444",[[Math.sin(a)*r2,0.22+Math.cos(a)*r2,-0.218],[Math.sin(a)*r1,0.22+Math.cos(a)*r1,-0.218]],1); }
    G.text(o,"#333",[0,0.42,-0.22],opt.sym||"",14);
    o.meter={zero:opt.zero||0,v:0}; return o; },
  /* مؤشر الجهاز (يُرسم ديناميكياً): v من -1..1 (لو zero=center) أو 0..1 */
  needle(D,o,v){ const M=rot(o.r); const z=o.meter.zero==="c"; const a=z?clamp(v,-1,1)*0.9:-0.9+clamp(v,0,1)*1.8; const c=add(o.p,ap(M,[0,0.22,-0.222])), t=add(o.p,ap(M,[Math.sin(a)*0.3,0.22+Math.cos(a)*0.3,-0.222])); D.line([c,t],"#C0392B",2.2); D.dot(c,0.025,"#333"); },
  /* مصباح */
  lamp(id,p,opt){ opt=opt||{}; const o=Obj(id,opt.name||"مصباح",opt.info||"يتوهج عند مرور تيار كافٍ فيه؛ شدة توهجه تدل على مقدار التيار."); o.p=p; G.cyl(o,"#8A8F98",[0,0.12,0],0.18,0.24,"y",10); G.sphere(o,"#F6F1DC",[0,0.42,0],0.2,6); o.polys.slice(-72).forEach(pl=>pl.a=0.75); return o; },
  /* مقاومة */
  resistor(id,p,opt){ opt=opt||{}; const o=Obj(id,opt.name||"المقاومة (R)",opt.info||"تحدد مقدار التيار في الدائرة وتبطئ عملية الشحن والتفريغ."); o.p=p; o.r=[0,opt.ry||0,0]; G.cyl(o,"#2E8B57",[0,0.15,0],0.12,0.7,"x",10); [-0.2,-0.05,0.1].forEach((x,i)=>G.cyl(o,["#8B4513","#000","#E74C3C"][i],[x,0.15,0],0.125,0.05,"x",10)); return o; },
  /* مفتاح */
  switch2(id,p,opt){ opt=opt||{}; const o=Obj(id,opt.name||"المفتاح (K)",opt.info||"يغلق الدائرة أو يفتحها."); o.p=p; o.r=[0,opt.ry||0,0]; G.box(o,"#6B4F2E",[0,0.05,0],[0.9,0.1,0.4]); G.cyl(o,"#C9A227",[-0.3,0.15,0],0.05,0.12,"y",8); G.cyl(o,"#C9A227",[0.3,0.15,0],0.05,0.12,"y",8); return o; },
  /* سلك (خط سميك) */
  wire(o,pts,c){ G.line(o,c||"#D9822B",pts,3); return o; }
};

/* ========== الواجهة ========== */
const CSS=`
#lbPg{position:fixed;inset:0;z-index:73;background:var(--bg);color:var(--tx);overflow-y:auto;overscroll-behavior:contain;animation:fin .22s ease both;-webkit-user-select:none;user-select:none}
#lbPg.hide{display:none}
#lbPg svg.i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lbHd{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:var(--bg)}
.lbHd h2{flex:1;margin:0;font:700 17px var(--fd);line-height:1.35;min-width:0}
.lbHd h2 small{display:block;font:500 12px var(--fb);color:var(--mut)}
.lbHd button{width:40px;height:40px;flex:none;border-radius:13px;border:0;background:var(--card);color:var(--tx);display:grid;place-items:center;box-shadow:var(--sh1)}
.lbIntro{margin:2px 16px 6px;padding:16px;border-radius:22px;background:linear-gradient(135deg,rgba(64,140,255,.16),rgba(64,140,255,0) 65%),var(--card);box-shadow:var(--sh1)}
.lbIntro b{font:700 16px var(--fd)}.lbIntro p{margin:6px 0 0;color:var(--mut);font-size:13px;line-height:1.7}
.lbCh{margin:18px 20px 8px;font:700 14px var(--fd);color:var(--mut)}
.lbList{display:grid;gap:10px;margin:0 16px}
.lbIt{display:flex;align-items:center;gap:12px;padding:12px 14px;border:0;border-radius:20px;background:var(--card);color:var(--tx);box-shadow:var(--sh1);text-align:right;font-family:var(--fb)}
.lbIt .ic{width:44px;height:44px;border-radius:14px;flex:none;display:grid;place-items:center;font-size:22px;background:var(--card2)}
.lbIt b{display:block;font:700 14.5px var(--fd);line-height:1.5}.lbIt small{color:var(--mut);font-size:12px}
.lbIt .ok{margin-inline-start:auto;flex:none;font:700 12px var(--fd);color:var(--ok,#34D17A)}
.lbStage{position:relative;margin:0 12px;border-radius:22px;overflow:hidden;box-shadow:var(--sh1);background:#0B0E14;touch-action:none}
.lbStage canvas{display:block;width:100%;height:min(52vh,430px);touch-action:none}
.lbStage{background:radial-gradient(120% 90% at 50% 18%,#26324A 0%,#141A26 55%,#0A0D13 100%)}
.lbStage .lbOv{position:absolute;inset:0 0 auto 0;pointer-events:none}
.lbLoad{position:absolute;inset:0;display:grid;place-items:center;color:#cfd6e2;font:600 13px var(--fb)}
.lbHud{position:absolute;top:10px;right:10px;left:10px;display:flex;flex-wrap:wrap;gap:6px;pointer-events:none;direction:rtl}
.lbHud span{background:rgba(10,14,22,.72);color:#fff;border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(6px);border-radius:10px;padding:4px 8px;font:600 12px var(--fb)}
.lbHud span b{font-family:var(--fd);color:#FFD36B;direction:ltr;unicode-bidi:isolate}
.lbTip{position:absolute;left:10px;right:10px;bottom:10px;padding:10px 12px;border-radius:14px;background:rgba(10,14,22,.86);color:#fff;font-size:13px;line-height:1.6;border:1px solid rgba(255,201,60,.35)}
.lbTip b{color:#FFD36B;font-family:var(--fd)}
.lbTip.hide{display:none}
.lbTools{position:absolute;left:10px;top:10px;display:flex;flex-direction:column;gap:6px}
.lbTools button{width:36px;height:36px;border-radius:11px;border:1px solid rgba(255,255,255,.14);background:rgba(10,14,22,.7);color:#fff;display:grid;place-items:center;font-size:15px}
.lbHint{position:absolute;bottom:10px;right:12px;color:rgba(255,255,255,.55);font-size:11px;pointer-events:none}
.lbTabs{display:flex;gap:6px;margin:12px 12px 0;padding:4px;border-radius:16px;background:var(--card);box-shadow:var(--sh1);position:sticky;top:calc(60px + env(safe-area-inset-top));z-index:4}
.lbTabs button{flex:1;height:38px;border:0;border-radius:12px;background:none;color:var(--mut);font:700 12.5px var(--fd);white-space:nowrap}
.lbTabs button.on{background:var(--ac);color:var(--onac)}
.lbP{margin:12px 12px calc(28px + env(safe-area-inset-bottom))}
/* نص الكتاب فوق المشهد */
.lbBk{position:absolute;left:8px;right:8px;bottom:8px;z-index:5;max-height:41%;display:flex;flex-direction:column;border-radius:16px;background:linear-gradient(180deg,#FBFAF5,#F1EFE7);color:#1d2230;box-shadow:0 14px 30px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(0,0,0,.06);overflow:hidden;animation:fin .25s}
.lbBk .bkH{display:flex;align-items:center;gap:8px;padding:7px 8px 6px 10px;background:linear-gradient(90deg,#3A3F4A,#565C68);color:#fff;flex:none}
.lbBk .rb{flex:1;display:flex;align-items:center;gap:6px;font:800 12.5px var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lbBk .bkH button{width:28px;height:24px;border:0;border-radius:8px;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;transition:transform .2s}
.lbBk.min .bkH button{transform:rotate(180deg)}
.lbBk .bkB{position:relative;overflow-y:auto;overscroll-behavior:contain;padding:8px 12px 10px;scroll-behavior:smooth}
.lbBk.min{max-height:none}.lbBk.min .bkB{display:none}
.bkP{margin:0 0 6px;font:500 13.5px/1.95 'IBM Plex Sans Arabic',var(--fb);color:#20242e;text-align:justify}
.bkLi{display:flex;gap:7px;margin:0 0 5px;font:500 13.5px/1.95 'IBM Plex Sans Arabic',var(--fb);color:#20242e}
.bkLi i{font-style:normal;flex:none;color:#2b2f38;font-size:9px;line-height:26px;width:10px;text-align:center}
.bkSub{margin:4px 0 4px;font:800 13.5px var(--fd);color:#111}
.bkG,.bkC{transition:background .3s,opacity .3s;border-radius:8px}
.lbBk .bkG,.lbBk .bkC{opacity:.45}
.lbBk .bkG.on,.lbBk .bkC.on{opacity:1}
.lbBk .bkG.on{background:rgba(245,165,36,.16);box-shadow:inset -3px 0 0 #F5A524;padding:4px 8px 1px;margin:0 -8px 6px}
.lbBk .bkC.on{background:rgba(245,165,36,.22)}
.bkQ{font:800 14px/1.8 var(--fd);color:#1d2230}
.bkP b,.bkLi b,.bkQ b{font-family:'Times New Roman',serif;font-weight:700;direction:ltr;unicode-bidi:isolate}
.bkP sub,.bkLi sub,.bkQ sub{font-size:.7em}
/* صفحة الكتاب بتبويب المحتوى */
.bkPage{position:relative;margin-bottom:12px;padding:0 16px 14px;border-radius:20px;background:linear-gradient(180deg,#F6F5F0,#ECEAE2);color:#1d2230;box-shadow:var(--sh1),inset 0 0 0 1px rgba(0,0,0,.06);overflow:hidden}
.bkRib{margin:0 -16px 10px;height:40px;display:flex;align-items:flex-end;border-bottom:4px solid #4A4F5A}
.bkRib span{display:inline-flex;align-items:center;height:36px;padding:0 22px 0 34px;background:#4A4F5A;color:#fff;font:800 17px var(--fd);clip-path:polygon(0 0,100% 0,100% 100%,18px 100%,0 0);margin-right:0}
.bkPage .bkQ{padding:10px 12px;margin-bottom:6px;border-radius:12px;background:rgba(0,0,0,.05)}
.bkSec{margin:12px 0 5px;font:800 14px var(--fd);color:#3a3f4a}
.bkPage .bkG{margin-bottom:2px}
.bkFt{margin-top:12px;padding-top:8px;border-top:1px dashed rgba(0,0,0,.15);font:600 11px var(--fb);color:#6b7080;text-align:center}
.lbCard{padding:14px 16px;border-radius:20px;background:var(--card);box-shadow:var(--sh1);margin-bottom:10px}
.lbCard h4{margin:0 0 8px;font:700 15px var(--fd);display:flex;align-items:center;gap:8px}
.lbCard p,.lbCard li{margin:0;font-size:14px;line-height:1.85;color:var(--tx)}
.lbCard ul,.lbCard ol{margin:0;padding-inline-start:20px}
.lbCard .m{color:var(--mut)}
.lbStepN{font:700 12px var(--fd);color:var(--ac);margin-bottom:4px}
.lbTeach{padding:14px 14px 14px}
.lbTH{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.lbTF{width:58px;height:58px;flex:none;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 30%,#2D3B5C,#111725);box-shadow:inset 0 0 0 1.5px rgba(255,201,60,.45)}
.lbTF svg{width:100%;height:100%;display:block;transform:translateY(4px) scale(1.12)}
.lbTFx{display:grid;place-items:center;font-size:30px}
.lbTeach.talking .lbTF{box-shadow:inset 0 0 0 2px var(--ac),0 0 0 4px rgba(255,201,60,.18);animation:lbPulse 1.4s ease-in-out infinite}
@keyframes lbPulse{50%{box-shadow:inset 0 0 0 2px var(--ac),0 0 0 8px rgba(255,201,60,.08)}}
.lbTN{flex:1;min-width:0}.lbTN b{display:block;font:800 15px var(--fd)}.lbTN small{display:block;font:600 12px var(--fb);color:var(--ac);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lbSay{flex:none;height:38px;padding:0 12px;border:0;border-radius:12px;background:var(--acs);color:var(--tx);font:700 12.5px var(--fd)}
.lbSay.on{background:var(--ac);color:var(--onac)}
.lbBub{position:relative;padding:12px 14px;border-radius:16px;background:var(--card2);margin-bottom:6px}
.lbBub:before{content:"";position:absolute;top:-7px;right:24px;width:14px;height:14px;background:var(--card2);transform:rotate(45deg);border-radius:3px}
.lbBub .lbStepT{min-height:0}
#lbPg.tm{overflow:hidden;display:flex;flex-direction:column}
#lbPg.tm .lbStage canvas.lbGl,#lbPg.tm .lbStage>canvas:first-child{height:calc(100dvh - 430px - env(safe-area-inset-top) - env(safe-area-inset-bottom));min-height:200px}
#lbPg.tm .lbTabs{position:static;margin-top:8px}
#lbPg.tm .lbP{margin:8px 12px calc(8px + env(safe-area-inset-bottom))}
.lbLes{border-radius:24px;padding:10px 12px 8px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.025)),var(--card);border:1px solid rgba(255,255,255,.08);box-shadow:var(--sh1)}
.lbLes .tRow{display:flex;align-items:flex-end;gap:10px}
.lbLes .tAv{position:relative;width:86px;height:100px;flex:none}
.lbLes .tAv:before{content:"";position:absolute;left:50%;bottom:0;width:86px;height:86px;margin-left:-43px;border-radius:50%;background:radial-gradient(circle,rgba(245,165,36,.35),rgba(156,140,255,.15) 55%,transparent 70%)}
.lbLes .tAv .tchW{position:absolute;inset:0}.lbLes .tAv svg{width:100%;height:100%}
.lbLes .cap{flex:1;min-width:0;border-radius:18px;padding:8px 11px 9px;background:rgba(5,8,26,.45);border:1px solid rgba(255,255,255,.08);transition:border-color .3s,box-shadow .3s}
.lbLes .cap.live{border-color:rgba(245,165,36,.45);box-shadow:0 10px 30px -12px rgba(245,165,36,.4)}
.lbLes .who{display:flex;align-items:center;gap:7px;font:800 12px var(--fd);color:#FFD57A;margin-bottom:3px}
.lbLes .who em{font-style:normal;font-weight:700;color:var(--mut);font-size:11px}
.lbLes .who .wv{display:inline-flex;gap:2px;height:12px;align-items:center;margin-right:auto}
.lbLes .who .wv i{width:3px;height:100%;border-radius:2px;background:currentColor;transform:scaleY(.3);opacity:.5}
.lbLes .cap.live .wv i{animation:stWave .8s ease-in-out infinite;opacity:1}
.lbLes .wv i:nth-child(2){animation-delay:.15s!important}.lbLes .wv i:nth-child(3){animation-delay:.3s!important}.lbLes .wv i:nth-child(4){animation-delay:.45s!important}
@keyframes stWave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.lbLes .capT{min-height:76px;display:flex;align-items:center}
.lbLes .capT>div{width:100%}
.lbLes .capT span{display:none}
.lbLes .capT span.on{display:block;color:var(--tx);font:700 14.5px/1.75 var(--fb);animation:fin .3s}
.lbLes .prg{margin:8px 4px 0}
.lbLes .prg .tx{display:flex;justify-content:space-between;font:700 12px var(--fb);color:var(--mut);margin-bottom:5px}
.lbLes .prg .tx b{color:var(--tx);font-family:var(--fd)}
.lbLes .prg .tr{position:relative;height:6px;border-radius:9px;background:rgba(255,255,255,.08)}
.lbLes .prg .tr i{position:absolute;top:0;bottom:0;right:0;border-radius:9px;background:linear-gradient(90deg,#5EE7FF,#F5A524);transition:width .4s}
.lbLes .prg .tr em{position:absolute;top:-3px;width:2px;height:12px;border-radius:2px;background:rgba(255,255,255,.35)}
.lbLes .ctl{display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0 2px}
.lbLes .ctl button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.055);color:var(--tx);font-size:16px;display:grid;place-items:center}
.lbLes .ctl .pp{width:66px;height:66px;border:0;background:linear-gradient(135deg,#FFE29A,#F5A524);color:#231500;font-size:24px;box-shadow:0 12px 30px -8px rgba(245,165,36,.7),inset 0 2px 0 rgba(255,255,255,.5)}
.lbLes .ctl .sm{font:800 12.5px var(--fd)}
.lbHint2{text-align:center;font-size:11.5px;color:var(--mut);margin-top:4px}
.lbPlan{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;animation:fin .2s}
.lbPlanB{width:100%;max-height:72vh;overflow-y:auto;border-radius:26px 26px 0 0;background:var(--bg);padding:14px 16px calc(20px + env(safe-area-inset-bottom))}
.lbPlanH{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.lbPlanH b{font:800 16px var(--fd)}.lbPlanH button{width:36px;height:36px;border-radius:12px;border:0;background:var(--card2);color:var(--tx)}
.pl-s{font:800 12.5px var(--fd);color:#FFD57A;margin:12px 4px 6px}
.pl-i{display:flex;gap:10px;align-items:center;width:100%;padding:9px 10px;border:0;border-radius:14px;background:none;color:var(--mut);text-align:right;font:500 13px/1.6 var(--fb)}
.pl-i i{flex:none;width:24px;height:24px;border-radius:8px;background:var(--card2);font:800 11px/24px var(--fd);font-style:normal;text-align:center}
.pl-i span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pl-i.on{background:rgba(245,165,36,.12);color:var(--tx)}.pl-i.on i{background:#F5A524;color:#231500}
.lbAuto{display:block;width:100%;height:46px;margin-top:10px;border:1.5px dashed rgba(255,201,60,.5);border-radius:14px;background:none;color:var(--ac);font:800 14px var(--fd)}
.lbAuto.on{border-style:solid;background:var(--acs)}
.lbTools button.on{background:rgba(255,201,60,.9);color:#1a1408;border-color:transparent}
.tchW .tBody{transform-origin:120px 300px;animation:stBr 4s ease-in-out infinite}
.tchW .tHead{transform-origin:120px 170px;transition:transform .6s ease}
.tchW.talk .tHead{animation:stNod 2.4s ease-in-out infinite}
.tchW .tEye{transform-origin:120px 104px;animation:stBlink 4.6s infinite}
.tchW .mO{opacity:0}.tchW.talk .mC{opacity:0}
.tchW.talk .mO{opacity:1;animation:stTalk .19s ease-in-out infinite alternate}
.tchW.talk.amp .mO{animation:none;transform:scaleY(var(--o,.2));transition:transform .06s linear}
@keyframes stBr{50%{transform:translateY(-2px) scale(1.006)}}
@keyframes stBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes stTalk{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes stNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.4deg) translateY(1px)}70%{transform:rotate(1.2deg)}}
.lbStepT{font-size:15px;line-height:1.9;min-height:80px}
.lbDots{display:flex;gap:4px;margin:10px 0}
.lbDots i{flex:1;height:4px;border-radius:3px;background:var(--card2)}.lbDots i.on{background:var(--ac)}
.lbBtns{display:flex;gap:8px}
.lbBtns button{flex:1;height:46px;border:0;border-radius:14px;font:700 14px var(--fd);background:var(--card2);color:var(--tx)}
.lbBtns button.pr{background:var(--ac);color:var(--onac)}
.lbBtns button:disabled{opacity:.4}
.lbCtl{margin-bottom:14px}
.lbCtl label{display:flex;justify-content:space-between;font:600 13px var(--fb);margin-bottom:6px}
.lbCtl label b{font-family:var(--fd);color:var(--ac);direction:ltr;unicode-bidi:isolate}
.lbCtl input[type=range]{width:100%;accent-color:var(--ac);height:28px}
.lbSeg{display:flex;flex-wrap:wrap;gap:6px}
.lbSeg button{flex:1 1 auto;min-height:40px;padding:0 10px;border:0;border-radius:12px;background:var(--card2);color:var(--tx);font:600 13px var(--fd)}
.lbSeg button.on{background:var(--ac);color:var(--onac)}
.lbWarn{padding:11px 14px;border-radius:14px;background:rgba(255,159,10,.14);border:1px solid rgba(255,159,10,.45);color:var(--tx);font-size:13.5px;line-height:1.7;margin-bottom:10px;animation:fin .2s}
.lbWarn.hide{display:none}
.lbWhy{padding:11px 14px;border-radius:14px;background:var(--acs);font-size:13.5px;line-height:1.8;margin-bottom:10px}
.lbGraph{width:100%;height:170px;display:block;border-radius:14px;background:var(--card2)}
.lbQa summary{cursor:pointer;font:700 14px var(--fb);line-height:1.7;list-style:none;padding:4px 0}
.lbQa summary::before{content:"س: ";color:var(--ac)}
.lbQa p{margin:6px 0 10px;padding:10px 12px;border-radius:12px;background:var(--card2)}
.lbQa details+details{border-top:1px solid var(--hair);padding-top:6px;margin-top:6px}
.lbTool{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border:0;background:none;color:var(--tx);width:100%;text-align:right;font-family:var(--fb)}
.lbTool+.lbTool{border-top:1px solid var(--hair)}
.lbTool b{font:700 14px var(--fd)}.lbTool span{display:block;font-size:12.5px;color:var(--mut);line-height:1.6}
.lbTool i{flex:none;width:26px;height:26px;border-radius:8px;background:var(--acs);color:var(--ac);display:grid;place-items:center;font-style:normal;font-size:13px;margin-top:2px}
.lbQ .qq{font:700 15px var(--fd);line-height:1.8;margin-bottom:10px}
.lbQ .op{display:block;width:100%;text-align:right;padding:12px 14px;margin-bottom:8px;border-radius:14px;border:1.5px solid var(--hair);background:var(--card2);color:var(--tx);font:600 14px var(--fb);line-height:1.6}
.lbQ .op.ok{border-color:#2EB872;background:rgba(46,184,114,.14)}
.lbQ .op.no{border-color:#E5484D;background:rgba(229,72,77,.12)}
.lbQ .ex{padding:12px 14px;border-radius:14px;background:var(--acs);font-size:13.5px;line-height:1.8;margin-bottom:10px}
.lbQ .ex b{font-family:var(--fd)}
.lbScore{text-align:center;padding:24px 16px}
.lbScore b{display:block;font:800 40px var(--fd);color:var(--ac)}
@media (prefers-reduced-motion:reduce){#lbPg,#lbPg *{animation:none!important}}
`;
let pg=null, CUR=null, RAF=0, TAB="tour";
const ICO={back:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'};
L3.labelsOn=ls("basma_lab_lbl")==="1";
const PROG=()=>{try{return JSON.parse(ls("basma_lab")||"{}")||{}}catch(e){return{}}};
const setProg=(id,k,v)=>{const p=PROG();p[id]=p[id]||{};p[id][k]=v;ls("basma_lab",JSON.stringify(p));};

function build(){
  const st=document.createElement("style"); st.textContent=CSS; document.head.appendChild(st);
  pg=document.createElement("div"); pg.id="lbPg"; pg.className="hide"; document.body.appendChild(pg);
}
function home(){
  drop(); CUR=null;
  const P=PROG(); let h=`<div class="lbHd"><button data-a="close" aria-label="رجوع">${ICO.back}</button><h2>مختبر الفيزياء<small>${ACTS.length} نشاط تفاعلي ثلاثي الأبعاد</small></h2></div>
<div class="lbIntro"><b>🔬 جرّب النشاط بنفسك</b><p>دوّر المجسمات بإصبعك، قرّب بإصبعين، ودوس على أي أداة حتى تعرف اسمها ووظيفتها. كل نشاط بيه شرح خطوة بخطوة، مختبر تغيّر بيه القيم، المحتوى الوزاري، واختبار.</p></div>`;
  let ch="";
  ACTS.forEach((a,i)=>{ if(a.ch!==ch){ if(ch) h+="</div>"; ch=a.ch; h+=`<div class="lbCh">${esc(ch)}</div><div class="lbList">`; }
    const pr=P[a.id]||{}; h+=`<button class="lbIt" data-o="${i}"><span class="ic">${a.ic||"🔬"}</span><span><b>${esc(a.t)}</b><small>${esc(a.sub||"")}</small></span>${pr.q!=null?`<span class="ok">✓ ${pr.q}/${(a.quiz||[]).length}</span>`:""}</button>`; });
  h+="</div><div style='height:28px'></div>";
  pg.innerHTML=h; pg.scrollTop=0;
}

/* ===== فتح نشاط ===== */
function open(i){
  const a=ACTS[i]; if(!a) return;
  drop(); TAB="tour";
  pg.innerHTML=`<div class="lbHd"><button data-a="home" aria-label="رجوع">${ICO.back}</button><h2>${esc(a.t)}<small>${esc(a.ch)}</small></h2></div>
<div class="lbStage" id="lbStage"><canvas id="lbCv"></canvas><div class="lbHud" id="lbHud"></div>
<div class="lbTools"><button data-a="lbl" class="${L3.labelsOn?"on":""}" aria-label="أسماء الأدوات">🏷️</button><button data-a="cam" aria-label="رجّع الكاميرا">⟲</button><button data-a="zin" aria-label="تكبير">＋</button><button data-a="zout" aria-label="تصغير">－</button></div>
<div class="lbHint" id="lbHint">اسحب للتدوير · إصبعين للتكبير · دوس على أداة</div><div class="lbTip hide" id="lbTip"></div></div>
<div class="lbTabs" id="lbTabs"><button data-t="tour" class="on">▶ الشرح</button><button data-t="lab">🧪 المختبر</button><button data-t="info">📘 المحتوى</button><button data-t="quiz">✅ اختبر</button></div>
<div class="lbP" id="lbP"></div>`;
  pg.scrollTop=0;
  const cv=$("lbCv"); let S=null;
  if(L3.T&&L3.Scene3&&!L3.no3){ try{ S=L3.Scene3($("lbStage")); }catch(e){ S=null; L3.no3=1; } }
  if(!S) S=Scene(cv);
  const st={a,S,p:Object.assign({},a.p0||{}),t:0,step:0,play:true,warnT:0,hist:[],k:{}};
  CUR=st; S.resize();
  if(a.bg) S.bg=a.bg;
  a.init(st);
  st.cam0=Object.assign({},S.cam,{tg:S.cam.tg.slice()});
  if(S.gl){ S.build(st); S.frame(null,S.cam.yaw,S.cam.pitch,true); }
  S.dyn=D=>{ a.draw&&a.draw(st,D); };
  bindPtr(st);
  setProg(a.id,"seen",1);
  tab("tour");
  let last=performance.now(), acc=0;
  const loop=now=>{ RAF=requestAnimationFrame(loop); let dt=Math.min(0.05,(now-last)/1000); last=now;
    acc+=dt; if(acc<1/40) return; dt=acc; acc=0;
    if(st.camT&&!S.gl) camStep(st,dt);
    if(st.play){ st.t+=dt; a.tick&&a.tick(st,dt); }
    S.render(); hud(st);
  };
  RAF=requestAnimationFrame(loop);
}
/* تأطير الكاميرا على الأدوات المشروحة (المحرك ثلاثي الأبعاد) */
function view(st,c,ids){ const S=st.S; if(!S.gl){ camTo(st,c); return; } const o=S.orient(); S.frame(ids&&ids.length?ids:null,c?c[0]:o[0],c?c[1]:o[1],false,ids&&ids.length?1.25:1.06); }
L3.setFocus=(st,ids)=>{ st.S.focus=ids&&ids.length?new Set(ids):null; };
function camTo(st,c){ if(!c) return; st.camT={yaw:c[0],pitch:c[1],dist:c[2],tg:c[3]||st.S.cam.tg.slice()}; }
L3.camTo=camTo;
function camStep(st,dt){ const c=st.S.cam,T=st.camT,k=Math.min(1,dt*4); c.yaw+=(T.yaw-c.yaw)*k; c.pitch+=(T.pitch-c.pitch)*k; c.dist+=(T.dist-c.dist)*k; c.tg=lerp(c.tg,T.tg,k); if(Math.abs(T.yaw-c.yaw)<0.002&&Math.abs(T.dist-c.dist)<0.01) st.camT=null; }
let hudT=0;
function hud(st){ const now=performance.now(); if(now-hudT<250) return; hudT=now;
  const r=st.a.read?st.a.read(st):[]; const h=r.map(x=>`<span>${esc(x[0])} <b>${esc(x[1])}</b></span>`).join(""); const e=$("lbHud"); if(e&&e._h!==h){e.innerHTML=h;e._h=h;}
  if(TAB==="lab"){ const w=$("lbWhy"); if(w&&st.a.why){ const t=st.a.why(st)||""; if(w._t!==t){ w._t=t; w.innerHTML=t; w.classList.toggle("hide",!t); } } drawGraph(st); }
  if(st.warnT && now>st.warnT){ st.warnT=0; const w=$("lbWarn"); if(w) w.classList.add("hide"); }
}
function stop(){ if(RAF) cancelAnimationFrame(RAF); RAF=0; }
function drop(){ stop(); if(CUR){ hush(CUR); } pg&&pg.classList.remove("tm"); if(CUR&&CUR.S&&CUR.S.dispose){ try{ CUR.S.dispose(); }catch(e){} } }

/* ===== اللمس: تدوير، تكبير، سحب أدوات، اختيار ===== */
function bindPtr(st){
  if(st.S.gl) return bindPtr3(st);
  const cv=st.S.cv, S=st.S, P=new Map(); let start=null, pinch=0, drag=null, moved=0;
  const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  cv.addEventListener("pointerdown",e=>{ cv.setPointerCapture(e.pointerId); P.set(e.pointerId,pos(e)); moved=0;
    if(P.size===1){ const p=pos(e); start={p,t:performance.now(),yaw:S.cam.yaw,pitch:S.cam.pitch}; const o=S.pick(p[0],p[1]); drag=o&&o.drag?{o,p0:p,v0:o.drag.get(st)}:null; if(drag){ $("lbHint").style.opacity=0; } }
    if(P.size===2){ const [a,b]=[...P.values()]; pinch=Math.hypot(a[0]-b[0],a[1]-b[1]); pinch={d:pinch,dist:S.cam.dist}; drag=null; } });
  cv.addEventListener("pointermove",e=>{ if(!P.has(e.pointerId)) return; P.set(e.pointerId,pos(e));
    if(P.size===2&&pinch){ const [a,b]=[...P.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]); S.cam.dist=clamp(pinch.dist*pinch.d/d,2.5,30); st.camT=null; return; }
    if(!start) return; const p=pos(e), dx=p[0]-start.p[0], dy=p[1]-start.p[1]; moved=Math.max(moved,Math.hypot(dx,dy));
    if(drag){ const o=drag.o, ax=o.drag.axis; S.prep(); const a0=S.screen(o.p), a1=S.screen(add(o.p,ax)); if(a0&&a1){ const sx=a1[0]-a0[0], sy=a1[1]-a0[1], l2=sx*sx+sy*sy||1; const v=drag.v0+(dx*sx+dy*sy)/l2*(o.drag.k||1); o.drag.set(st,clamp(v,o.drag.min,o.drag.max)); } return; }
    if(moved>4){ S.cam.yaw=start.yaw+dx*0.008; S.cam.pitch=clamp(start.pitch+dy*0.006,-0.15,1.35); st.camT=null; $("lbHint").style.opacity=0; } });
  const up=e=>{ P.delete(e.pointerId); if(P.size<2) pinch=0;
    if(start&&moved<6&&performance.now()-start.t<400&&!P.size){ const p=start.p, o=S.pick(p[0],p[1]); tip(st,o); }
    if(!P.size){ start=null; drag=null; } };
  cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up);
  cv.addEventListener("wheel",e=>{ e.preventDefault(); S.cam.dist=clamp(S.cam.dist*(e.deltaY>0?1.1:0.9),2.5,30); st.camT=null; },{passive:false});
}
/* مع المحرك ثلاثي الأبعاد: التدوير والتكبير من OrbitControls، وهنا بس السحب واللمس */
function bindPtr3(st){ const S=st.S, el=S.stage, cv=S.cv; let start=null, drag=null, moved=0, n=0;
  const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  el.addEventListener("pointerdown",e=>{ if(e.target!==cv) return; n++; moved=0; const p=pos(e); if(n>1){ start=null; drag=null; S.ctl.enabled=true; return; }
    start={p,t:performance.now()}; const o=S.pick(p[0],p[1]); drag=o&&o.drag?{o,v0:o.drag.get(st)}:null; if(drag){ S.ctl.enabled=false; $("lbHint").style.opacity=0; } },true);
  el.addEventListener("pointermove",e=>{ if(!start) return; const p=pos(e), dx=p[0]-start.p[0], dy=p[1]-start.p[1]; moved=Math.max(moved,Math.hypot(dx,dy)); if(moved>5) $("lbHint").style.opacity=0;
    if(drag){ const o=drag.o, ax=o.drag.axis; const a0=S.screen(o.p), a1=S.screen(add(o.p,ax)); if(a0&&a1){ const sx=a1[0]-a0[0], sy=a1[1]-a0[1], l2=sx*sx+sy*sy||1; o.drag.set(st,clamp(drag.v0+(dx*sx+dy*sy)/l2*(o.drag.k||1),o.drag.min,o.drag.max)); } } },true);
  const up=e=>{ n=Math.max(0,n-1); if(start&&!drag&&moved<6&&performance.now()-start.t<400){ const o=S.pick(start.p[0],start.p[1]); tip(st,o); } if(!n){ start=null; drag=null; S.ctl.enabled=true; } };
  el.addEventListener("pointerup",up,true); el.addEventListener("pointercancel",up,true);
}
function tip(st,o){ const t=$("lbTip"); if(!o||!o.name){ t.classList.add("hide"); st.S.sel=null; if(!st.k.tourFocus) L3.setFocus(st,null); return; }
  t.innerHTML=`<b>${esc(o.name)}</b><br>${esc(o.info||"")}${o.drag?`<br><span style="color:#9FD0FF">↔ اسحبها بإصبعك حتى تحرّكها</span>`:""}`; t.classList.remove("hide"); vib(8);
  L3.setFocus(st,[o.id]); clearTimeout(tip.t); tip.t=setTimeout(()=>{ t.classList.add("hide"); if(CUR===st) applyFocus(st); },4500); }
function applyFocus(st){ if(TAB==="tour"){ const it=lesson(st.a)[st.li||0]; L3.setFocus(st,it&&it.f); } else L3.setFocus(st,null); }

/* ===== التبويبات ===== */
function tab(t){ const st=CUR; if(!st) return; TAB=t;
  document.querySelectorAll("#lbTabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
  const P=$("lbP"); $("lbTip").classList.add("hide");
  if(t!=="tour"){ const bk=$("lbBk"); bk&&bk.remove(); st.S.botPad=0; st.k.lk=null; hush(st); st.S.labels=L3.labelsOn?st.S.objs.filter(o=>o.name).map(o=>o.id):null; }
  pg.classList.toggle("tm",t==="tour"); setTimeout(()=>{ if(CUR===st) st.S.resize(); },30);
  if(t==="tour") tourShow(st,st.li||0,true);
  else { st.S.point=null; st.k.tourFocus=0; L3.setFocus(st,null); }
  if(t==="lab") labShow(st);
  if(t==="info") infoShow(st);
  if(t==="quiz") quizShow(st,0);
}
/* نص الكلام: نحوّل الرموز إلى كلمات حتى يقراها الأستاذ صح */
function clean(t){ t=String(t).replace(/<sub>(.*?)<\/sub>/g,"$1").replace(/<br\s*\/?>/g,". ").replace(/<[^>]+>/g,"");
  const M=[[/ΔV_?k|ΔVk/g,"فرق الجهد بوجود العازل"],[/ΔV_?AB|ΔVAB/g,"فرق الجهد بين الصفيحتين"],[/ΔV_?battery|ΔVbattery/g,"فرق جهد البطارية"],[/ΔV/g,"فرق الجهد"],[/X_?L/g,"رادة الحث"],[/X_?C/g,"رادة السعة"],[/λ/g,"لامدا"],[/θ/g,"الزاوية"],[/∝/g,"تتناسب مع"],[/=/g," يساوي "],[/×/g," ضرب "],[/[←→↔↕⟲✓✗•]/g," "],[/[\u{1F300}-\u{1FAFF}☀-➿]/gu,""],[/\s+/g," "]];
  M.forEach(([r,v])=>{ t=t.replace(r,v); }); return t.trim(); }
function chunks(t){ const out=[]; let cur=""; t.split(/(?<=[.؟!:،])\s+/).forEach(p=>{ if((cur+" "+p).length>115&&cur){ out.push(cur); cur=p; } else cur=(cur?cur+" ":"")+p; }); if(cur) out.push(cur); return out; }

/* ===== الدرس: أستاذ بصمة يعرّف الأدوات، ثم الخطوات، ثم الملاحظة والاستنتاج (مثل دروس الأدب والإسلامية) ===== */
function lesson(a){ if(a._L) return a._L; const T=a.tour||[], I=a.info||{}, Q=(L3.IQ||{})[a.id]||{}, items=[];
  const act=T.map((s,k)=>k).filter(k=>k>0&&!/الاستنتاج|التفسير|سؤال|فكّر|تذكّر|علل|المخطط|ثالثاً: جهد|تفسير/.test(T[k].h||""));
  const A=act.length?act:[0], R=Math.max(0,T.findIndex(s=>/الاستنتاج/.test(s.h||"")));
  const title=a.t.replace(/\s*\(.*?\)/g,"").replace(/_/g," ");
  items.push({ph:0,k:0,f:[],say:Q.i||("هلا بيك! أني أستاذ بصمة، وهسة راح نسوي سوية نشاط: "+title+". خلّي نشوف الأدوات.")});
  (I.tools||[]).forEach((x,j)=>{ const ids=(x[2]||"").split(",").filter(Boolean); items.push({ph:1,j,k:0,f:ids,say:(Q.t&&Q.t[j])||("هذا "+x[0]+(x[1]?"، "+x[1]:"")+".")}); });
  const S=I.steps||[]; S.forEach((t,j)=>{ const k=A[Math.round(j*(A.length-1)/Math.max(1,S.length-1))]; items.push({ph:2,j,k,f:T[k]&&T[k].f||[],say:(Q.s&&Q.s[j])||clean(t)}); });
  if(I.obs) items.push({ph:3,k:A[A.length-1],f:T[A[A.length-1]].f||[],say:Q.o||clean(I.obs)});
  items.push({ph:4,k:R||T.length-1,f:(T[R]||{}).f||[],say:Q.r||clean(I.res||"")});
  items.forEach(it=>{ it.parts=chunks(clean(it.say)); });
  return a._L=items; }
const PH=["المقدمة","الأدوات","الخطوات","الملاحظة","الاستنتاج"];
/* ===== نص الكتاب: يتعرض حرفياً مثل الكتاب ===== */
const BK=id=>(L3.BOOK||{})[id];
const bkFix=t=>String(t).replace(/\((\d+\s*[−–-]\s*[a-d]|\d+\s+[a-d])\)/g,'(<span dir="ltr">$1</span>)');
function bkLines(t,cls){ let h=""; bkFix(t).split("\n").forEach(l=>{ const m=l.charAt(0);
    if(m==="#") h+=`<div class="bkSub">${l.slice(1)}</div>`;
    else if(m==="•"||m==="–"||m==="*") h+=`<div class="bkLi${cls?" "+cls:""}"><i>${m==="•"?"●":m==="*"?"✱":"–"}</i><span>${l.slice(1)}</span></div>`;
    else h+=`<p class="bkP${cls?" "+cls:""}">${l}</p>`; }); return h; }
/* الخطوات كاملة؛ "~" تكمل نفس الفقرة */
function bkSteps(B,cur){ let h="", open=null; B.steps.forEach((t,j)=>{ const on=j===cur?" on":"", id=` data-bj="${j}"`;
    if(t.charAt(0)==="~"){ h+=`<span class="bkC${on}"${id}> ${bkFix(t.slice(1))}</span>`; return; }
    if(open) h+="</p>", open=null;
    if(B.steps[j+1]&&B.steps[j+1].charAt(0)==="~"){ h+=`<p class="bkP"><span class="bkC${on}"${id}>${bkFix(t)}</span>`; open=1; return; }
    h+=`<div class="bkG${on}"${id}>${bkLines(t)}</div>`; }); if(open) h+="</p>"; return h; }
function bkRes(B){ return (B.res||[]).map(t=>bkLines(t)).join(""); }
function bookSet(st,it){ const B=BK(st.a.id), S=$("lbStage"); if(!S) return; let el=$("lbBk");
  if(!B){ el&&el.remove(); return; }
  if(!el){ S.insertAdjacentHTML("beforeend",`<div class="lbBk${ls("basma_lb_bk")==="0"?" min":""}" id="lbBk"><div class="bkH"><span class="rb" id="lbBkH"></span><button data-a="bk" aria-label="إخفاء نص الكتاب"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button></div><div class="bkB" id="lbBkB"></div></div>`); el=$("lbBk"); }
  let hd, body;
  if(it.ph===0){ hd="نشاط"; body=`<div class="bkQ">${B.q}</div>`; }
  else if(it.ph===1){ hd="أدوات النشاط:"; body=`<p class="bkP">${B.tools||""}</p>`; }
  else if(it.ph===2||it.ph===3){ hd=(B.tl||"خطوات النشاط")+":"; body=bkSteps(B,it.ph===2?it.j:B.steps.length-1); }
  else { hd=(B.rl||"نستنتج من النشاط")+":"; body=bkRes(B); }
  if(it.ph===1&&!B.tools){ hd="خطوات النشاط:"; body=bkSteps(B,-1); }
  $("lbBkH").innerHTML=`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5c3-1.5 6.5-1.5 10 1 3.5-2.5 7-2.5 10-1v13.5c-3-1.5-6.5-1.5-10 1-3.5-2.5-7-2.5-10-1z"/><path d="M12 6.5v14"/></svg>من الكتاب · ${hd}`;
  const b=$("lbBkB"); b.innerHTML=body; const on=b.querySelector(".on"); if(on){ const y=on.offsetTop-8; b.scrollTo({top:Math.max(0,y),behavior:"smooth"}); } else b.scrollTop=0; bkPad(st); }
function bkPad(st){ const e=$("lbBk"), S=st&&st.S; if(!S||!S.gl) return; const v=e?e.offsetHeight+8:0; if(Math.abs((S.botPad||0)-v)>2){ S.botPad=v; S.resize(); } }
/* نطبّق حالة التجربة للخطوة المطابقة */
function applyK(st,k){ const T=st.a.tour||[]; if(st.k.lk===k) return; const back=st.k.lk!=null&&k<st.k.lk;
  if(back||st.k.lk==null){ st.p=Object.assign({},st.a.p0||{}); st.a.reset&&st.a.reset(st); for(let j=0;j<k;j++){ const s=T[j]; if(s&&s.p) Object.assign(st.p,s.p); if(s&&s.run&&j===0) s.run(st); } }
  else for(let j=st.k.lk+1;j<k;j++){ const s=T[j]; if(s&&s.p) Object.assign(st.p,s.p); }
  const s=T[k]; if(s){ if(s.p) Object.assign(st.p,s.p); if(s.run) s.run(st); } st.k.lk=k; }
const T_=()=>window.STUDY&&window.STUDY._tts;
let tInit=0;
async function ready(){ const tts=T_(); if(!tts) return null; if(!tInit){ tInit=1; try{ tts.init(); }catch(e){} }
  try{ await Promise.race([tts.info(),new Promise(r=>setTimeout(r,4000))]); if(!tts.iq){ tts._info=null; await Promise.race([tts.info(),new Promise(r=>setTimeout(r,4000))]); } }catch(e){} return tts; }
function hush(st){ if(!st) return; st.k.nseq=(st.k.nseq||0)+1; st.k.playing=0; try{ const t=T_(); t&&t.stop(); }catch(e){} const f=$("lbTFace"); f&&f.classList.remove("talk"); ppUI(st); }
function ppUI(st){ const b=$("lbPP"); if(b) b.innerHTML=st.k.playing?"⏸":"▶"; const c=$("lbCap"); if(c) c.classList.toggle("live",!!st.k.playing); }
/* الكلام الحالي يتلوّن جملة بجملة */
function cap(st,k){ const it=lesson(st.a)[st.li||0], T=$("lbCT"); if(!T||!it) return; T.innerHTML=it.parts.map((x,j)=>`<span class="${j===k?"on":""}">${esc(x)}</span>`).join("");
  }
async function play(st){ const my=++st.k.nseq; st.k.playing=1; ppUI(st); const tts=await ready(); if(my!==st.k.nseq) return;
  const face=$("lbTFace"); if(tts) tts.face=face;
  for(;;){ const L=lesson(st.a), it=L[st.li||0];
    for(let c=st.k.ci||0;c<it.parts.length;c++){ st.k.ci=c; cap(st,c); if(!tts) break; face&&face.classList.add("talk"); const r=await tts.say(it.parts[c]); face&&face.classList.remove("talk"); if(my!==st.k.nseq||CUR!==st) return; if(!r){ st.k.playing=0; ppUI(st); return; } }
    st.k.ci=0; if((st.li||0)>=L.length-1){ st.k.playing=0; ppUI(st); const h=$("lbHint2"); if(h) h.innerHTML="✅ خلص الشرح · روح للمختبر 🧪 وجرّب بنفسك"; return; }
    await new Promise(r=>setTimeout(r,550)); if(my!==st.k.nseq||CUR!==st) return; tourShow(st,(st.li||0)+1,false,true); }
}
/* واجهة الدرس: المشهد فوق، والأستاذ وأزرار التشغيل ثابتة تحت (بدون نزول بالشاشة) */
function tourShow(st,i,first,keep){ const L=lesson(st.a); i=clamp(i,0,L.length-1); const ch=i!==st.li; st.li=i; const it=L[i];
  if(!keep){ hush(st); st.k.ci=0; } else st.k.ci=0;
  applyK(st,it.k); bookSet(st,it); st.k.tourFocus=1; L3.setFocus(st,it.f); if(st.S.gl) view(st,(st.a.tour[it.k]||{}).cam,it.f); else { const c=(st.a.tour[it.k]||{}).cam; if(c) camTo(st,c); }
  const all=st.S.objs.filter(o=>o.name&&o.pick!==false).map(o=>o.id);
  st.S.labels=L3.labelsOn||!it.f.length?all:it.f; st.S.point=it.f.length?it.f[0]:null;
  const n=L.length, bounds=[]; L.forEach((x,j)=>{ if(j&&x.ph!==L[j-1].ph) bounds.push(j); });
  if(!$("lbLes")){ const svg=window.STUDY&&window.STUDY._svg?window.STUDY._svg():"";
    $("lbP").innerHTML=`<div class="lbLes" id="lbLes">
<div class="tRow"><div class="tAv"><div class="tchW" id="lbTFace">${svg||'<div style="font-size:54px;text-align:center;padding-top:30px">👨‍🏫</div>'}</div></div>
<div class="cap" id="lbCap"><div class="who"><span>أستاذ بصمة</span><em id="lbPhN"></em><span class="wv"><i></i><i></i><i></i><i></i></span></div><div class="capT"><div id="lbCT"></div></div></div></div>
<div class="prg"><div class="tx"><b id="lbPN"></b><span id="lbPT"></span></div><div class="tr"><i id="lbPB"></i>${bounds.map(j=>`<em style="right:${(j/n*100).toFixed(2)}%"></em>`).join("")}</div></div>
<div class="ctl"><button class="sm" data-a="spd" id="lbSp">${(T_()&&T_().rate)||1}×</button><button data-a="prev" aria-label="السابق">⏭</button><button class="pp" id="lbPP" data-a="pp" aria-label="تشغيل">▶</button><button data-a="next" aria-label="التالي">⏮</button><button data-a="plan" aria-label="خطة الدرس">☰</button></div>
<div class="lbHint2" id="lbHint2">دوس ▶ وعلّي الصوت 🔊 · ${n} فقرة</div></div>`; }
  $("lbPhN").textContent=PH[it.ph]; $("lbPN").textContent=PH[it.ph]; $("lbPT").textContent=(i+1)+" / "+n; $("lbPB").style.width=((i+1)/n*100).toFixed(1)+"%";
  cap(st,0); ppUI(st);
}
function planShow(st){ const L=lesson(st.a); let h=`<div class="lbPlan" id="lbPlan"><div class="lbPlanB"><div class="lbPlanH"><b>خطة الشرح</b><button data-a="planx">✕</button></div>`; let ph=-1;
  L.forEach((it,j)=>{ if(it.ph!==ph){ ph=it.ph; h+=`<div class="pl-s">${PH[ph]}</div>`; } h+=`<button class="pl-i ${j===st.li?"on":""}" data-pl="${j}"><i>${j+1}</i><span>${esc(it.parts[0]||"")}</span></button>`; });
  h+="</div></div>"; const d=document.createElement("div"); d.innerHTML=h; pg.appendChild(d.firstChild); }

function labShow(st){ const a=st.a, C=(a.lab||[]);
  let h=`<div class="lbWarn hide" id="lbWarn"></div><div class="lbWhy hide" id="lbWhy"></div><div class="lbCard">`;
  C.forEach((c,i)=>{ if(c.show&&!c.show(st)) return;
    if(c.type==="range") h+=`<div class="lbCtl"><label>${esc(c.l)}<b id="lbV${i}">${esc(c.f?c.f(st.p[c.k]):st.p[c.k])}</b></label><input type="range" data-c="${i}" min="${c.min}" max="${c.max}" step="${c.step||1}" value="${st.p[c.k]}"></div>`;
    else if(c.type==="seg") h+=`<div class="lbCtl"><label>${esc(c.l)}</label><div class="lbSeg">${c.o.map(o=>`<button data-c="${i}" data-v="${esc(JSON.stringify(o[0]))}" class="${st.p[c.k]===o[0]?"on":""}">${esc(o[1])}</button>`).join("")}</div></div>`;
    else if(c.type==="btn") h+=`<div class="lbCtl"><div class="lbSeg"><button data-c="${i}">${esc(c.l)}</button></div></div>`; });
  h+=`<div class="lbBtns"><button data-a="pause">${st.play?"⏸ إيقاف":"▶ تشغيل"}</button><button data-a="reset">↺ ابدأ التجربة من جديد</button></div></div>`;
  if(a.graph) h+=`<div class="lbCard"><h4>📈 ${esc(a.graph.t)}</h4><canvas class="lbGraph" id="lbGr"></canvas></div>`;
  $("lbP").innerHTML=h; st.k.grW=0;
}
function setCtl(st,i,v){ const a=st.a,c=a.lab[i],old=st.p[c.k];
  if(c.type==="btn"){ c.a(st); labRefresh(st); return; }
  st.p[c.k]=v; if(c.on) c.on(st,old,v);
  const w=a.warn&&a.warn(st,c.k,old,v); if(w) warn(st,w);
  const e=$("lbV"+i); if(e) e.textContent=c.f?c.f(v):v;
  if(c.type==="seg"||c.re) labRefresh(st);
}
function labRefresh(st){ const y=pg.scrollTop, w=$("lbWarn"), wh=w&&!w.classList.contains("hide")?w.innerHTML:""; labShow(st); if(wh){ const n=$("lbWarn"); n.innerHTML=wh; n.classList.remove("hide"); } pg.scrollTop=y; }
function warn(st,t){ const w=$("lbWarn"); if(!w) return; w.innerHTML="⚠️ "+t; w.classList.remove("hide"); st.warnT=performance.now()+6500; vib([30,40,30]); }
L3.warn=warn;
function drawGraph(st){ const g=st.a.graph, cv=$("lbGr"); if(!g||!cv) return; const r=cv.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  if(st.k.grW!==r.width){ st.k.grW=r.width; cv.width=r.width*dpr; cv.height=r.height*dpr; }
  const ctx=cv.getContext("2d"), W=r.width, H=r.height; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
  const cs=getComputedStyle(pg), tx=cs.getPropertyValue("--tx")||"#fff", mu=cs.getPropertyValue("--mut")||"#999", ac=cs.getPropertyValue("--ac")||"#FFC93C";
  const L=34,R=12,T=14,B=28, gw=W-L-R, gh=H-T-B;
  ctx.strokeStyle=mu; ctx.globalAlpha=0.5; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(L,T); ctx.lineTo(L,T+gh); ctx.lineTo(L+gw,T+gh); ctx.stroke(); ctx.globalAlpha=1;
  ctx.fillStyle=mu; ctx.font="600 11px 'IBM Plex Sans Arabic',sans-serif"; ctx.textAlign="right"; ctx.fillText(g.x,L+gw,H-8); ctx.save(); ctx.translate(12,T+gh/2); ctx.rotate(-Math.PI/2); ctx.textAlign="center"; ctx.fillText(g.y,0,0); ctx.restore();
  const D=g.data(st); if(!D) return; const xr=D.xr, yr=D.yr; const X=x=>L+(x-xr[0])/(xr[1]-xr[0])*gw, Y=y=>T+gh-(y-yr[0])/(yr[1]-yr[0])*gh;
  if(D.zero){ ctx.strokeStyle=mu; ctx.globalAlpha=.35; ctx.setLineDash([3,3]); ctx.beginPath(); ctx.moveTo(L,Y(0)); ctx.lineTo(L+gw,Y(0)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1; }
  (D.s||[]).forEach(s=>{ if(!s.pts||s.pts.length<2) return; ctx.strokeStyle=s.c||ac; ctx.lineWidth=s.w||2.2; ctx.globalAlpha=s.a||1; ctx.beginPath(); s.pts.forEach((p,i)=>{ const x=X(p[0]),y=Y(clamp(p[1],yr[0]-1e9,yr[1]+1e9)); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.globalAlpha=1; if(s.lb){ const p=s.pts[s.pts.length-1]; ctx.fillStyle=s.c||ac; ctx.textAlign="left"; ctx.fillText(s.lb,Math.min(X(p[0])+3,W-60),Y(p[1])-6); } });
  if(D.cur){ ctx.fillStyle=ac; ctx.beginPath(); ctx.arc(X(D.cur[0]),Y(D.cur[1]),5,0,Math.PI*2); ctx.fill(); }
}
function infoShow(st){ const a=st.a, I=a.info||{}, B=BK(a.id);
  let h="";
  if(B){ h+=`<div class="bkPage"><div class="bkRib"><span>نشاط</span></div><div class="bkQ">${B.q}</div>`;
    if(B.tools) h+=`<div class="bkSec">أدوات النشاط:</div><p class="bkP">${B.tools}</p>`;
    h+=`<div class="bkSec">${B.tl||"خطوات النشاط"}:</div>${bkSteps(B,-1)}`;
    if(B.res&&B.res.length) h+=`<div class="bkSec">${B.rl||"نستنتج من النشاط"}:</div>${bkRes(B)}`;
    h+=`<div class="bkFt">النص مطابق لكتاب الفيزياء · السادس العلمي</div></div>`; }
  else { if(I.goal) h+=`<div class="lbCard"><h4>🎯 الهدف من النشاط</h4><p>${I.goal}</p></div>`;
    if(I.steps) h+=`<div class="lbCard"><h4>🧪 خطوات العمل</h4><ol>${I.steps.map(s=>`<li>${s}</li>`).join("")}</ol></div>`;
    if(I.res) h+=`<div class="lbCard"><h4>💡 نستنتج من النشاط</h4><p>${I.res}</p></div>`; }
  if(I.tools) h+=`<div class="lbCard"><h4>🧰 شوف الأدوات بالمشهد <span class="m" style="font:500 12px var(--fb)">(دوس على الأداة)</span></h4>${I.tools.map((x,i)=>`<button class="lbTool" data-tool="${esc(x[2]||"")}"><i>${i+1}</i><span><b>${esc(x[0])}</b><span>${esc(x[1]||"")}</span></span></button>`).join("")}</div>`;
  if(I.qa) h+=`<div class="lbCard lbQa"><h4>📝 التعاليل والأسئلة الوزارية</h4>${I.qa.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</div>`;
  $("lbP").innerHTML=h;
}
function quizShow(st,i,score){ const Q=st.a.quiz||[]; score=score||0; st.k._qs=score;
  if(i>=Q.length){ const best=Math.max(score,(PROG()[st.a.id]||{}).q||0); setProg(st.a.id,"q",best); vib([40,30,80]);
    $("lbP").innerHTML=`<div class="lbCard lbScore"><b>${score}/${Q.length}</b><p>${score===Q.length?"🎉 ممتاز! فاهم النشاط كامل":score>=Q.length/2?"👍 زين، راجع الأسئلة اللي غلطت بيها":"📘 ارجع للشرح والمختبر وعيدها"}</p><div class="lbBtns" style="margin-top:14px"><button data-a="qre" class="pr">↺ أعد الاختبار</button></div></div>`; return; }
  const q=Q[i], ord=q.o.map((_,k)=>k); for(let k=ord.length-1;k>0;k--){ const j=Math.random()*(k+1)|0; [ord[k],ord[j]]=[ord[j],ord[k]]; }
  st.k._qz={i,ord,done:false};
  $("lbP").innerHTML=`<div class="lbCard lbQ"><div class="lbStepN">سؤال ${i+1} من ${Q.length}${q.lab?" · 🧪 مرتبط بالتجربة":""}</div><div class="qq">${q.q}</div>${ord.map(k=>`<button class="op" data-op="${k}">${q.o[k]}</button>`).join("")}<div id="lbQx"></div></div>`;
  if(q.lab){ Object.assign(st.p,q.lab); if(q.f) L3.setFocus(st,q.f); }
}
function quizAns(st,k){ const Q=st.a.quiz, s=st.k._qz; if(!s||s.done) return; s.done=true; const q=Q[s.i], ok=k===q.a;
  document.querySelectorAll(".lbQ .op").forEach(b=>{ const v=+b.dataset.op; if(v===q.a) b.classList.add("ok"); else if(v===k) b.classList.add("no"); b.disabled=true; });
  const why=!ok&&q.x&&q.x[k]?`<br><b>ليش جوابك غلط:</b> ${q.x[k]}`:"";
  $("lbQx").innerHTML=`<div class="ex"><b>${ok?"✅ صح!":"❌ مو صح."}</b> ${q.e}${why}</div><div class="lbBtns"><button data-a="qnext" class="pr">${s.i<Q.length-1?"السؤال التالي":"شوف النتيجة"}</button></div>`;
  vib(ok?15:[20,30,20]); st.k._qs=(st.k._qs||0)+(ok?1:0);
}

function onClick(ev){
  const st=CUR, t=ev.target;
  const o=t.closest("[data-o]"); if(o){ open(+o.dataset.o); return; }
  const tb=t.closest("[data-t]"); if(tb&&st){ tab(tb.dataset.t); return; }
  const pl=t.closest("[data-pl]"); if(pl&&st){ const x=$("lbPlan"); x&&x.remove(); const w=st.k.playing; tourShow(st,+pl.dataset.pl); if(w) play(st); return; }
  const op=t.closest("[data-op]"); if(op&&st){ quizAns(st,+op.dataset.op); return; }
  const tl=t.closest("[data-tool]"); if(tl&&st){ const id=tl.dataset.tool; if(id){ const ob=st.S.O[id.split(",")[0]]; L3.setFocus(st,id.split(",")); if(ob) tip(st,ob); window.scrollTo&&pg.scrollTo({top:0,behavior:"smooth"}); } return; }
  const c=t.closest("[data-c]"); if(c&&st){ const i=+c.dataset.c, C=st.a.lab[i]; if(C.type==="seg") setCtl(st,i,JSON.parse(c.dataset.v)); else if(C.type==="btn") setCtl(st,i); return; }
  const b=t.closest("[data-a]"); if(!b) return; const a=b.dataset.a;
  if(a==="close") close();
  else if(a==="home"){ home(); try{history.replaceState({lb:1},"")}catch(e){} }
  else if(!st) return;
  else if(a==="cam"){ if(st.S.gl) st.S.frame(null,st.cam0.yaw,st.cam0.pitch,false); else camTo(st,[st.cam0.yaw,st.cam0.pitch,st.cam0.dist,st.cam0.tg]); }
  else if(a==="zin"){ if(st.S.gl) st.S.zoom(0.8); else { st.S.cam.dist=clamp(st.S.cam.dist*0.85,2.5,30); st.camT=null; } }
  else if(a==="zout"){ if(st.S.gl) st.S.zoom(1.25); else { st.S.cam.dist=clamp(st.S.cam.dist*1.18,2.5,30); st.camT=null; } }
  else if(a==="pp"){ try{ T_()&&T_().unlock(); }catch(e){} if(st.k.playing) hush(st); else { if((st.li||0)>=lesson(st.a).length-1&&!st.k.ci) tourShow(st,0); play(st); } }
  else if(a==="spd"){ const t=T_(); if(t){ const R=[1,1.25,1.5,0.85]; t.rate=R[(R.indexOf(t.rate)+1)%R.length]; b.textContent=t.rate+"×"; try{ localStorage.setItem("basma_tts_rate",String(t.rate)); }catch(e){} } }
  else if(a==="plan"){ planShow(st); }
  else if(a==="bk"){ const e=$("lbBk"); if(e){ e.classList.toggle("min"); ls("basma_lb_bk",e.classList.contains("min")?"0":"1"); bkPad(st); const it=lesson(st.a)[st.li||0]; if(st.S.gl) view(st,(st.a.tour[it.k]||{}).cam,it.f); } }
  else if(a==="planx"){ const x=$("lbPlan"); x&&x.remove(); }
  else if(a==="lbl"){ L3.labelsOn=!L3.labelsOn; ls("basma_lab_lbl",L3.labelsOn?"1":""); b.classList.toggle("on",L3.labelsOn); if(TAB==="tour"){ const it=lesson(st.a)[st.li||0]; st.S.labels=L3.labelsOn||!it.f.length?st.S.objs.filter(o=>o.name).map(o=>o.id):it.f; } else st.S.labels=L3.labelsOn?st.S.objs.filter(o=>o.name).map(o=>o.id):null; }
  else if(a==="next"){ const pl=st.k.playing; if((st.li||0)<lesson(st.a).length-1){ tourShow(st,(st.li||0)+1); if(pl) play(st); } else tab("lab"); }
  else if(a==="prev"){ const pl=st.k.playing; tourShow(st,(st.li||0)-1); if(pl) play(st); }
  else if(a==="pause"){ st.play=!st.play; b.textContent=st.play?"⏸ إيقاف":"▶ تشغيل"; }
  else if(a==="re"){ st.p=Object.assign({},st.a.p0||{}); st.t=0; st.a.reset&&st.a.reset(st); st.k.lk=null; tourShow(st,0); }
  else if(a==="reset"){ st.p=Object.assign({},st.a.p0||{}); st.t=0; st.a.reset&&st.a.reset(st); labShow(st); }
  else if(a==="qnext"){ quizShow(st,st.k._qz.i+1,st.k._qs); }
  else if(a==="qre"){ quizShow(st,0,0); }
}
function onInput(ev){ const t=ev.target; if(t.type!=="range"||!CUR) return; setCtl(CUR,+t.dataset.c,+t.value); }

function close(fromPop){ drop(); CUR=null; if(!pg) return; pg.classList.add("hide"); pg.innerHTML=""; if(!fromPop&&history.state&&history.state.lb===TOK){ try{history.back()}catch(e){} } }
let TOK=0;
window.addEventListener("popstate",()=>{ if(!pg||pg.classList.contains("hide")) return; if(history.state&&history.state.lb===TOK) { if(CUR){ home(); } return; } if(CUR){ home(); TOK=Date.now(); try{history.pushState({lb:TOK},"")}catch(e){} return; } close(true); });
window.addEventListener("resize",()=>{ if(CUR){ CUR.S.resize(); } });
document.addEventListener("visibilitychange",()=>{ if(document.hidden) stop(); else if(CUR&&!RAF){ const st=CUR; let last=performance.now(); const loop=now=>{ RAF=requestAnimationFrame(loop); const dt=Math.min(0.05,(now-last)/1000); last=now; if(st.camT&&!st.S.gl) camStep(st,dt); if(st.play){ st.t+=dt; st.a.tick&&st.a.tick(st,dt); } st.S.render(); hud(st); }; RAF=requestAnimationFrame(loop); } });

L3.open=id=>{ if(!pg){ build(); pg.addEventListener("click",onClick); pg.addEventListener("input",onInput); pg.addEventListener("pointerdown",()=>{ try{ const t=T_(); t&&t.unlock(); }catch(e){} },true); }
  pg.classList.remove("hide"); TOK=Date.now(); try{history.pushState({lb:TOK},"")}catch(e){}
  const i=id?ACTS.findIndex(a=>a.id===id):-1; if(i>=0){ home(); open(i); } else home(); };
L3._st=()=>CUR;
})();
