/* ألعاب الاستراحة — ثعبان نيون، XO، ذاكرة (تصميم جديد + إعادة تلقائية) */
(function(){
var $=function(i){return document.getElementById(i)};
var cur="snake", stopFn=null, best={};
try{best=JSON.parse(localStorage.getItem("basma_gbest")||"{}")}catch(e){}
function saveBest(){try{localStorage.setItem("basma_gbest",JSON.stringify(best))}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function ac(){return (getComputedStyle(document.documentElement).getPropertyValue("--ac")||"#FFC93C").trim()||"#FFC93C";}

/* ================= الثعبان ================= */
function snake(stage,hud){
 var N=16, wrap=el("div","sgWrap"), cv=el("canvas","sgCv"), D=Math.min(2,window.devicePixelRatio||1), SZ=320;
 cv.width=SZ*D; cv.height=SZ*D; var x=cv.getContext("2d"); x.scale(D,D); var Z=SZ/N;
 var ovl=el("div","sgOvl"); wrap.append(cv,ovl); stage.appendChild(wrap);
 var pad=el("div","sgPad"); [["up","M12 6l-6 7h12z",0,1],["left","M6 12l7-6v12z",1,0],["down","M12 18l-6-7h12z",1,1],["right","M18 12l-7-6v12z",1,2]].forEach(function(b){var k=el("button","sgK k-"+b[0],'<svg viewBox="0 0 24 24"><path d="'+b[1]+'"/></svg>');k.type="button";k.style.gridRow=(b[2]+1);k.style.gridColumn=(b[3]+1);
   k.addEventListener("pointerdown",function(e){e.preventDefault();var m={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[b[0]];turn(m[0],m[1]);vib(8);});pad.appendChild(k);});
 stage.appendChild(pad);
 var S,d,nd,F,sc,over,tick,acc=0,last=0,raf=0,parts=[],speed,t0=null,pulse=0,started=false,cd=0;
 function reset(){S=[{x:7,y:8},{x:6,y:8},{x:5,y:8}];d={x:1,y:0};nd=d;sc=0;over=false;speed=150;parts=[];food();hudSet();started=false;cd=3;ovl.className="sgOvl on";ovl.innerHTML='<b class="cd">3</b>';
   var n=3,iv=setInterval(function(){n--;if(n<=0){clearInterval(iv);ovl.className="sgOvl";started=true;last=performance.now();}else ovl.innerHTML='<b class="cd">'+n+'</b>';},600);}
 function hudSet(){hud.innerHTML='<span class="bgc"><i>🍎</i><b>'+sc+'</b><small>النقاط</small></span><span class="bgc"><i>🏆</i><b>'+(best.snake||0)+'</b><small>أفضل نتيجة</small></span>';}
 function turn(a,b){if(a===-d.x&&b===-d.y)return;if(a===nd.x&&b===nd.y)return;nd={x:a,y:b};}
 function food(){do{F={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)};}while(S.some(function(s){return s.x===F.x&&s.y===F.y}));}
 cv.addEventListener("touchstart",function(e){t0=e.touches[0];},{passive:true});
 cv.addEventListener("touchmove",function(e){if(!t0)return;var t=e.touches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;if(Math.abs(dx)<18&&Math.abs(dy)<18)return;if(Math.abs(dx)>Math.abs(dy))turn(dx>0?1:-1,0);else turn(0,dy>0?1:-1);t0=t;},{passive:true});
 cv.addEventListener("touchend",function(){t0=null;});
 var keyH=function(e){var m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){turn(m[0],m[1]);e.preventDefault();}};
 document.addEventListener("keydown",keyH);
 function step(){d=nd;var h={x:S[0].x+d.x,y:S[0].y+d.y};
  if(h.x<0||h.y<0||h.x>=N||h.y>=N||S.some(function(s){return s.x===h.x&&s.y===h.y})){return die();}
  S.unshift(h);
  if(h.x===F.x&&h.y===F.y){sc++;vib(15);for(var i=0;i<14;i++)parts.push({x:F.x*Z+Z/2,y:F.y*Z+Z/2,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,l:1});food();speed=Math.max(70,150-sc*4);hudSet();}
  else S.pop();}
 function die(){over=true;vib([40,60,40]);var nb=sc>(best.snake||0);if(nb){best.snake=sc;saveBest();}hudSet();
  ovl.className="sgOvl on lose";ovl.innerHTML='<div class="lo"><b>'+(nb&&sc?"🏆 رقم قياسي جديد!":"💥 خسرت!")+'</b><span>النتيجة '+sc+' · تبدي من جديد…</span></div>';
  setTimeout(function(){if(cur==="snake"&&stopFn)reset();},1700);}
 function draw(now){
  x.clearRect(0,0,SZ,SZ);
  var g=x.createLinearGradient(0,0,SZ,SZ);g.addColorStop(0,"#0d1326");g.addColorStop(1,"#0a0f1d");x.fillStyle=g;x.fillRect(0,0,SZ,SZ);
  x.fillStyle="rgba(255,255,255,.05)";for(var i=0;i<N;i++)for(var j=0;j<N;j++){x.beginPath();x.arc(i*Z+Z/2,j*Z+Z/2,1,0,6.3);x.fill();}
  pulse=(now/400)%(Math.PI*2);var fr=Z*.36+Math.sin(pulse)*1.5,fx=F.x*Z+Z/2,fy=F.y*Z+Z/2;
  var fg=x.createRadialGradient(fx,fy,0,fx,fy,Z*1.2);fg.addColorStop(0,"rgba(255,80,90,.45)");fg.addColorStop(1,"rgba(255,80,90,0)");x.fillStyle=fg;x.beginPath();x.arc(fx,fy,Z*1.2,0,6.3);x.fill();
  var ag=x.createRadialGradient(fx-3,fy-3,1,fx,fy,fr);ag.addColorStop(0,"#ff9aa2");ag.addColorStop(1,"#e5303f");x.fillStyle=ag;x.beginPath();x.arc(fx,fy,fr,0,6.3);x.fill();
  x.strokeStyle="#5bbf4a";x.lineWidth=2;x.beginPath();x.moveTo(fx,fy-fr);x.quadraticCurveTo(fx+4,fy-fr-5,fx+6,fy-fr-4);x.stroke();
  var A=ac();x.lineCap="round";x.lineJoin="round";
  x.shadowColor=A;x.shadowBlur=14;
  for(var k=S.length-1;k>0;k--){var a=S[k],b=S[k-1],t=k/S.length;x.strokeStyle=A;x.globalAlpha=1-t*.55;x.lineWidth=Z*(.78-t*.25);x.beginPath();x.moveTo(a.x*Z+Z/2,a.y*Z+Z/2);x.lineTo(b.x*Z+Z/2,b.y*Z+Z/2);x.stroke();}
  x.globalAlpha=1;var h=S[0],hx=h.x*Z+Z/2,hy=h.y*Z+Z/2;x.fillStyle=A;x.beginPath();x.arc(hx,hy,Z*.48,0,6.3);x.fill();x.shadowBlur=0;
  var ex=d.y!==0?5:0,ey=d.x!==0?5:0;[[1],[-1]].forEach(function(s){var px=hx+d.x*4+ex*s[0],py=hy+d.y*4+ey*s[0];x.fillStyle="#fff";x.beginPath();x.arc(px,py,3.4,0,6.3);x.fill();x.fillStyle="#111";x.beginPath();x.arc(px+d.x*1.2,py+d.y*1.2,1.8,0,6.3);x.fill();});
  parts=parts.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.l-=.035;if(p.l<=0)return false;x.globalAlpha=p.l;x.fillStyle=A;x.beginPath();x.arc(p.x,p.y,2.4*p.l+.5,0,6.3);x.fill();return true;});x.globalAlpha=1;
 }
 function loop(now){raf=requestAnimationFrame(loop);if(started&&!over&&now-last>=speed){last=now;step();}draw(now);}
 reset();raf=requestAnimationFrame(loop);
 return function(){cancelAnimationFrame(raf);document.removeEventListener("keydown",keyH);};
}

/* ================= XO ================= */
function xo(stage,hud){
 var sc=best.xo||{w:0,d:0,l:0},B,done,turnAI=false,first=false;
 var board=el("div","xoB"),info=el("div","xoT");stage.append(info,board);
 var X='<svg viewBox="0 0 100 100" class="mx"><path d="M24 24L76 76M76 24L24 76"/></svg>',O='<svg viewBox="0 0 100 100" class="mo"><circle cx="50" cy="50" r="28"/></svg>';
 function hudSet(){hud.innerHTML='<span class="bgc you"><i>❌</i><b>'+sc.w+'</b><small>أنت</small></span><span class="bgc"><i>🤝</i><b>'+sc.d+'</b><small>تعادل</small></span><span class="bgc ai"><i>⭕</i><b>'+sc.l+'</b><small>الجهاز</small></span>';}
 function win(b){var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];for(var i=0;i<L.length;i++){var l=L[i];if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return {w:b[l[0]],l:l};}return b.every(function(v){return v})?{w:"d"}:null;}
 function render(){board.innerHTML="";B.forEach(function(v,i){var c=el("button","xoC"+(v?" f":""),v==="x"?X:v==="o"?O:"");c.type="button";c.onclick=function(){play(i)};board.appendChild(c);});}
 function newRound(){B=Array(9).fill("");done=false;render();first=!first;info.textContent=first?"دورك ❌ — ابدأ":"الجهاز يبدي هالمرة…";if(!first){turnAI=true;setTimeout(ai,550);}}
 function fin(){var r=win(B);if(!r)return false;done=true;
  if(r.l){r.l.forEach(function(i){board.children[i].classList.add("wn")});}
  if(r.w==="x"){sc.w++;info.textContent="🎉 فزت! عفية عليك";vib([20,40,20]);}else if(r.w==="o"){sc.l++;info.textContent="😅 فاز الجهاز… جولة جديدة";vib(60);}else{sc.d++;info.textContent="🤝 تعادل!";}
  best.xo=sc;saveBest();hudSet();setTimeout(function(){if(cur==="xo"&&stopFn)newRound();},1500);return true;}
 function play(i){if(done||turnAI||B[i])return;B[i]="x";vib(8);render();if(fin())return;turnAI=true;info.textContent="الجهاز يفكر…";setTimeout(ai,450);}
 function ai(){if(done){turnAI=false;return;}var e=B.map(function(v,k){return v?-1:k}).filter(function(k){return k>=0});
  function pick(s){for(var j=0;j<e.length;j++){var t=B.slice();t[e[j]]=s;var r=win(t);if(r&&r.w===s)return e[j];}return -1;}
  var m=pick("o");if(m<0)m=pick("x");if(m<0&&!B[4])m=4;if(m<0&&Math.random()<.6){var cs=[0,2,6,8].filter(function(c){return !B[c]});if(cs.length)m=cs[Math.floor(Math.random()*cs.length)];}
  if(m<0)m=e[Math.floor(Math.random()*e.length)];B[m]="o";render();turnAI=false;if(!fin())info.textContent="دورك ❌";}
 hudSet();newRound();
 return function(){done=true;};
}

/* ================= الذاكرة ================= */
function mem(stage,hud){
 var E=["🧪","📐","🧬","⚡","📖","🕌","🔭","🎯"],cards,open=[],lock=false,mv=0,ok=0,t0=0,tm=null;
 var grid=el("div","mmG");stage.appendChild(grid);
 function hudSet(){var s=t0?Math.floor((Date.now()-t0)/1000):0;hud.innerHTML='<span class="bgc"><i>👆</i><b>'+mv+'</b><small>الحركات</small></span><span class="bgc"><i>⏱</i><b>'+s+'ث</b><small>الوقت</small></span><span class="bgc"><i>🏆</i><b>'+(best.mem||"—")+'</b><small>أقل حركات</small></span>';}
 function deal(){var d=E.concat(E);for(var i=d.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=d[i];d[i]=d[j];d[j]=t;}
  cards=d;open=[];lock=false;mv=0;ok=0;t0=0;grid.innerHTML="";
  d.forEach(function(e,i){var c=el("button","mmC",'<span class="in"><span class="bk"></span><span class="fr">'+e+'</span></span>');c.type="button";c.style.animationDelay=(i*25)+"ms";c.onclick=function(){flip(i,c)};grid.appendChild(c);});hudSet();}
 function flip(i,c){if(lock||c.classList.contains("up")||c.classList.contains("ok"))return;if(!t0)t0=Date.now();c.classList.add("up");vib(6);open.push([i,c]);
  if(open.length<2)return;mv++;var a=open[0],b=open[1];open=[];
  if(cards[a[0]]===cards[b[0]]){setTimeout(function(){a[1].classList.add("ok");b[1].classList.add("ok");},250);ok++;vib(15);
   if(ok===E.length){var nb=!best.mem||mv<best.mem;if(nb){best.mem=mv;saveBest();}setTimeout(function(){var w=el("div","mmW",'<b>'+(nb?"🏆 رقم قياسي!":"🎉 خلصتها!")+'</b><span>'+mv+' حركة · تبدي جولة جديدة…</span>');stage.appendChild(w);setTimeout(function(){w.remove();if(cur==="mem"&&stopFn)deal();},1800);},500);}}
  else{lock=true;setTimeout(function(){a[1].classList.remove("up");b[1].classList.remove("up");lock=false;},750);}
  hudSet();}
 deal();tm=setInterval(hudSet,1000);
 return function(){clearInterval(tm);};
}

var GAMES={snake:{n:"ثعبان",i:"🐍",d:"اسحب أو استخدم الأسهم",f:snake},xo:{n:"XO",i:"❌",d:"اتحدى الجهاز",f:xo},mem:{n:"ذاكرة",i:"🧠",d:"لاقي كل زوج",f:mem}};
function mount(){var root=$("bgRoot");if(!root)return;if(stopFn){stopFn();stopFn=null;}
 var tabs=$("bgTabs");tabs.innerHTML="";Object.keys(GAMES).forEach(function(k){var g=GAMES[k],b=el("button",k===cur?"on":"",'<i>'+g.i+'</i><b>'+g.n+'</b><small>'+g.d+'</small>');b.type="button";b.onclick=function(){cur=k;mount();};tabs.appendChild(b);});
 var stage=$("bgStage"),hud=$("bgHud");stage.innerHTML="";hud.innerHTML="";stage.className="bgStage g-"+cur;
 stopFn=GAMES[cur].f(stage,hud)||function(){};}
window.BG={open:function(){mount();},stop:function(){if(stopFn){stopFn();stopFn=null;}},restart:function(){mount();}};
})();
