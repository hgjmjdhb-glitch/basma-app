(function(){
var R=document.documentElement, cv=document.createElement("canvas"), art=document.createElement("div");
cv.id="fxC"; art.id="fxA"; document.body.prepend(art); document.body.prepend(cv);
var x=cv.getContext("2d"), W=0,H=0,D=/BasmaApp/.test(navigator.userAgent)?1:Math.min(2,window.devicePixelRatio||1), P=[], sk="", t0=0, raf=0, ev={};
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;var NAT=/BasmaApp/.test(navigator.userAgent);
function rs(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);}
addEventListener("resize",function(){rs();build();});
function r(a,b){return a+Math.random()*(b-a)}
var ROSE=function(cx,cy,s,rot){return '<g transform="translate('+cx+' '+cy+') rotate('+rot+') scale('+s+')"><path d="M8 24C26 26 42 40 46 58C28 56 14 44 8 24Z" fill="#6FA84B"/><path d="M-6 24C-24 30-34 46-34 60C-18 54-8 42-6 24Z" fill="#7CB342"/><circle r="30" fill="#D63A72"/><path d="M-27 6C-31-20-6-33 10-27C28-21 31 4 19 19C6 31-18 29-27 6Z" fill="#F06292"/><path d="M-17 4C-19-12-2-21 8-17C21-12 21 4 12 13C4 21-12 19-17 4Z" fill="#E2477E"/><path d="M-9 2C-9-7 2-11 6-8C12-4 11 4 6 8C0 11-9 8-9 2Z" fill="#C2185B"/><path d="M-4 0C-3-5 5-5 3 0" stroke="#880E4F" stroke-width="1.6" fill="none"/></g>';};
var ART={
 space:'<svg class="fxs" style="top:70px;left:-10px;width:150px;height:150px" viewBox="0 0 100 100"><defs><radialGradient id="mg" cx="40%" cy="35%"><stop offset="0" stop-color="#FFF6D8"/><stop offset="1" stop-color="#E8C46A"/></radialGradient><mask id="mm"><rect width="100" height="100" fill="#fff"/><circle cx="62" cy="40" r="30" fill="#000"/></mask></defs><circle cx="48" cy="50" r="30" fill="url(#mg)" mask="url(#mm)" style="filter:drop-shadow(0 0 14px rgba(255,220,140,.6))"/></svg>',
 garden:'<svg class="fxs" style="bottom:70px;left:-30px;width:190px;height:190px" viewBox="-60 -60 140 140">'+ROSE(0,0,1,-15)+ROSE(48,30,.6,20)+'</svg><svg class="fxs" style="top:60px;right:-36px;width:150px;height:150px" viewBox="-60 -60 120 120">'+ROSE(0,0,.85,160)+ROSE(-40,-24,.5,120)+'</svg>',
 hero:'<div class="beam b1"></div><div class="beam b2"></div><svg class="fxs" style="bottom:0;left:0;width:100%;height:190px" viewBox="0 0 400 190" preserveAspectRatio="none"><path d="M0 190V120h20V90h18v30h12V70h26v50h10V100h22v20h14V60l14-12 14 12v60h12V95h24v25h10V80h30v40h12V105h20v15h16V75h26v45h12V100h22v90Z" fill="#05081A"/><g fill="#FFD23F" opacity=".55"><rect x="62" y="80" width="4" height="5"/><rect x="66" y="96" width="4" height="5"/><rect x="152" y="70" width="4" height="5"/><rect x="160" y="88" width="4" height="5"/><rect x="246" y="92" width="4" height="5"/><rect x="330" y="86" width="4" height="5"/><rect x="338" y="100" width="4" height="5"/><rect x="200" y="104" width="4" height="5"/></g></svg>',
 snow:'<svg class="fxs" style="bottom:0;left:0;width:100%;height:200px" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 200V120L60 60l40 40 50-70 70 90 40-40 60 60 40-30 40 30v80Z" fill="#1B3556"/><path d="M47 73L60 60L73 73Q60 78 47 73ZM135 50L150 30L165 50Q150 56 135 50ZM278 92L290 80L302 92Q290 97 278 92Z" fill="#EAF6FF" opacity=".9"/><path d="M0 200v-40l50-20 60 30 70-40 80 50 60-30 80 30v20Z" fill="#244B76"/></svg>',
 ocean:'<div class="ray r1"></div><div class="ray r2"></div><div class="ray r3"></div><svg class="fxs sway" style="bottom:60px;left:4px;width:90px;height:180px" viewBox="0 0 60 120"><path d="M20 120C10 90 30 70 18 40C10 20 22 8 20 0" stroke="#1E8A6A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M38 120C46 96 30 80 40 56C46 40 38 30 42 18" stroke="#2BA57F" stroke-width="5" fill="none" stroke-linecap="round"/></svg><svg class="fxs sway" style="bottom:60px;right:0;width:70px;height:140px;animation-delay:-2s" viewBox="0 0 60 120"><path d="M30 120C20 92 40 74 28 46C22 30 32 14 30 2" stroke="#2BA57F" stroke-width="6" fill="none" stroke-linecap="round"/></svg>'
};
function build(){P=[];ev={};var n=Math.round(W*H/9000);
 if(sk==="space"){for(var i=0;i<n*3;i++)P.push({x:r(0,W),y:r(0,H),s:r(.4,1.7),p:r(0,6.3),v:r(.6,2.2)});ev.next=performance.now()+r(1500,4000);}
 if(sk==="garden"){for(var i=0;i<16;i++)P.push({k:"p",x:r(0,W),y:r(-H,H),s:r(5,9),a:r(0,6.3),va:r(-.02,.02),vy:r(.25,.6),ph:r(0,6.3)});
   var C=[["#F48FB1","#F06292"],["#CE93D8","#AB47BC"],["#FFE082","#FFB300"],["#81D4FA","#29B6F6"]];for(var i=0;i<4;i++)P.push({k:"b",x:r(0,W),y:r(80,H-160),c:C[i],s:r(.8,1.2),ph:r(0,6.3),vx:r(.3,.7)*(Math.random()<.5?-1:1),fq:r(.0006,.0012)});}
 if(sk==="snow"){for(var i=0;i<n*2;i++)P.push({x:r(0,W),y:r(0,H),s:r(1,3.2),vy:r(.3,1.1),ph:r(0,6.3)});}
 if(sk==="ocean"){for(var i=0;i<26;i++)P.push({k:"u",x:r(0,W),y:r(0,H),s:r(2,7),vy:r(.3,.9),ph:r(0,6.3)});
   for(var i=0;i<5;i++)P.push({k:"f",x:r(0,W),y:r(120,H-200),s:r(.7,1.3),vx:r(.3,.8)*(Math.random()<.5?-1:1),ph:r(0,6.3),c:["#FFB74D","#4FC3F7","#FF8A65","#FFD54F","#80CBC4"][i]});}
 if(sk==="hero"){ev.bolt=performance.now()+r(2500,5000);ev.fly=performance.now()+r(2000,4000);ev.fx=-80;ev.on=0;}
}
function bolt(){var px=r(40,W-40),py=0,pts=[[px,py]];while(py<H*.45){py+=r(18,40);px+=r(-24,24);pts.push([px,py]);}return pts;}
var LIVE=false;function fr(now){if(!LIVE){raf=0;return;}raf=requestAnimationFrame(fr);if(document.hidden)return;var t=now/1000;x.clearRect(0,0,W,H);
 if(sk==="space"){for(var i=0;i<P.length;i++){var s=P[i],a=.35+.65*Math.abs(Math.sin(t*s.v+s.p));x.globalAlpha=a;x.fillStyle="#fff";x.beginPath();x.arc(s.x,s.y,s.s,0,6.3);x.fill();}
   x.globalAlpha=1;if(now>ev.next&&!ev.sh){ev.sh={x:r(W*.3,W),y:r(0,H*.4),l:0};}
   if(ev.sh){var h=ev.sh;h.l+=14;var tx=h.x-h.l,ty=h.y+h.l*.45,g=x.createLinearGradient(tx,ty,tx+120,ty-54);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+120,ty-54);x.stroke();if(h.l>W*.7){ev.sh=null;ev.next=now+r(2500,6000);}}}
 if(sk==="garden"){for(var i=0;i<P.length;i++){var p=P[i];
   if(p.k==="p"){p.y+=p.vy;p.x+=Math.sin(t+p.ph)*.4;p.a+=p.va;if(p.y>H+20){p.y=-20;p.x=r(0,W);}x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle="rgba(240,98,146,.55)";x.beginPath();x.ellipse(0,0,p.s,p.s*.6,0,0,6.3);x.fill();x.restore();}
   else{p.x+=p.vx;p.y+=Math.sin(t*1.3+p.ph)*.6;if(p.x>W+40)p.x=-40;if(p.x<-40)p.x=W+40;var f=.25+.75*Math.abs(Math.sin(t*7+p.ph));x.save();x.translate(p.x,p.y);x.scale(p.s*(p.vx<0?-1:1),p.s);
     for(var sd=-1;sd<=1;sd+=2){x.save();x.scale(sd*f,1);var g=x.createRadialGradient(8,-6,1,8,-6,14);g.addColorStop(0,p.c[0]);g.addColorStop(1,p.c[1]);x.fillStyle=g;x.beginPath();x.ellipse(8,-6,10,8,-.5,0,6.3);x.fill();x.beginPath();x.ellipse(6,6,6,5,.4,0,6.3);x.fill();x.restore();}
     x.fillStyle="#4A2C2A";x.beginPath();x.ellipse(0,0,1.6,8,0,0,6.3);x.fill();x.strokeStyle="#4A2C2A";x.lineWidth=.8;x.beginPath();x.moveTo(0,-7);x.lineTo(-3,-12);x.moveTo(0,-7);x.lineTo(3,-12);x.stroke();x.restore();}}}
 if(sk==="snow"){x.fillStyle="#fff";for(var i=0;i<P.length;i++){var s=P[i];s.y+=s.vy;s.x+=Math.sin(t*.8+s.ph)*.35;if(s.y>H+5){s.y=-5;s.x=r(0,W);}x.globalAlpha=.4+s.s/5;x.beginPath();x.arc(s.x,s.y,s.s,0,6.3);x.fill();}x.globalAlpha=1;}
 if(sk==="ocean"){for(var i=0;i<P.length;i++){var p=P[i];
   if(p.k==="u"){p.y-=p.vy;p.x+=Math.sin(t*2+p.ph)*.3;if(p.y<-10){p.y=H+10;p.x=r(0,W);}x.strokeStyle="rgba(180,240,255,.45)";x.lineWidth=1.2;x.beginPath();x.arc(p.x,p.y,p.s,0,6.3);x.stroke();x.fillStyle="rgba(255,255,255,.35)";x.beginPath();x.arc(p.x-p.s*.35,p.y-p.s*.35,p.s*.25,0,6.3);x.fill();}
   else{p.x+=p.vx;if(p.x>W+40)p.x=-40;if(p.x<-40)p.x=W+40;var yy=p.y+Math.sin(t+p.ph)*6,w=Math.sin(t*6+p.ph)*.25;x.save();x.translate(p.x,yy);x.scale(p.s*(p.vx<0?-1:1),p.s);x.globalAlpha=.75;x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,14,7,0,0,6.3);x.fill();x.beginPath();x.moveTo(-12,0);x.lineTo(-22,-7+w*10);x.lineTo(-22,7+w*10);x.closePath();x.fill();x.fillStyle="#0A1E35";x.beginPath();x.arc(8,-2,1.6,0,6.3);x.fill();x.restore();x.globalAlpha=1;}}}
 if(sk==="hero"){
   if(now>ev.bolt&&!ev.b){ev.b={pts:bolt(),a:1};}
   if(ev.b){var b=ev.b;x.fillStyle="rgba(200,220,255,"+(b.a*.12)+")";x.fillRect(0,0,W,H);x.strokeStyle="rgba(255,240,170,"+b.a+")";x.lineWidth=2.5;x.shadowColor="#FFE680";x.shadowBlur=14;x.beginPath();b.pts.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);});x.stroke();x.shadowBlur=0;b.a-=.04;if(b.a<=0){ev.b=null;ev.bolt=now+r(4000,9000);}}
   if(now>ev.fly){ev.on=1;ev.fx+=3.2;var fy=H*.22+Math.sin(ev.fx/60)*14;x.save();x.translate(ev.fx,fy);
     x.fillStyle="#E01E37";x.beginPath();x.moveTo(-6,-4);x.quadraticCurveTo(-30,-2+Math.sin(t*12)*4,-44,8);x.quadraticCurveTo(-24,6,-6,6);x.fill();
     x.fillStyle="#0B1030";x.beginPath();x.ellipse(0,0,16,5,0,0,6.3);x.fill();x.beginPath();x.arc(18,-1,4.5,0,6.3);x.fill();x.fillRect(16,-6,14,3);
     x.restore();if(ev.fx>W+60){ev.fx=-80;ev.fly=now+r(6000,12000);}}
 }
}
function set(){var s=R.getAttribute("data-skin")||"";if(s===sk)return;sk=s;var on=!!ART[s]||s==="space"||s==="garden"||s==="snow"||s==="ocean"||s==="hero";art.innerHTML=ART[s]||"";cv.style.display=on?"block":"none";build();LIVE=on&&s!=="";if(!LIVE){x.clearRect(0,0,W,H);}if(RM){var L0=LIVE;LIVE=true;cancelAnimationFrame(raf);fr(performance.now());cancelAnimationFrame(raf);raf=0;LIVE=L0;return;}if(LIVE&&!raf)raf=requestAnimationFrame(fr); }
rs();set();
new MutationObserver(set).observe(R,{attributes:true,attributeFilter:["data-skin"]});
})();
