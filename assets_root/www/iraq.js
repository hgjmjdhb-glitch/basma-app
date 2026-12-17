/* مدن العراق — بناء معالم تاريخية بمخزون ساعات الدراسة (كل معلم = ١٠٠ ساعة) */
(function(){
var W=400,H=250;
function r(a,b){return a+Math.random()*(b-a)}
/* ---------- أدوات رسم مشتركة ---------- */
function defs(p){return '<defs>'+
 '<linearGradient id="'+p+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cbe6"/><stop offset="1" stop-color="#efe2c8"/></linearGradient>'+
 '<linearGradient id="'+p+'dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a55"/><stop offset=".45" stop-color="#6b4a7a"/><stop offset=".75" stop-color="#e0855a"/><stop offset="1" stop-color="#f6c27a"/></linearGradient>'+
 '<radialGradient id="'+p+'sun"><stop offset="0" stop-color="#fff6d6"/><stop offset=".35" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="'+p+'sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c992"/><stop offset="1" stop-color="#b98a52"/></linearGradient>'+
 '<linearGradient id="'+p+'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9cc4"/><stop offset=".5" stop-color="#2f6d98"/><stop offset="1" stop-color="#1d4c72"/></linearGradient>'+
 '<linearGradient id="'+p+'mud" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8b07a"/><stop offset="1" stop-color="#b88a55"/></linearGradient>'+
 '<linearGradient id="'+p+'mudD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c7144"/><stop offset="1" stop-color="#7c5631"/></linearGradient>'+
 '<linearGradient id="'+p+'trunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3d22"/><stop offset=".5" stop-color="#8b6338"/><stop offset="1" stop-color="#4d331c"/></linearGradient>'+
 '<linearGradient id="'+p+'blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f66c4"/><stop offset="1" stop-color="#173f8a"/></linearGradient>'+
 '<linearGradient id="'+p+'green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fae4a"/><stop offset="1" stop-color="#3f7a2c"/></linearGradient>'+
 '<pattern id="'+p+'brick" width="12" height="6" patternUnits="userSpaceOnUse"><path d="M0 .5H12M0 3.5H12M6 .5V3.5M0 3.5V6M12 3.5V6" stroke="#6e4b28" stroke-opacity=".28" stroke-width=".6" fill="none"/></pattern>'+
 '<pattern id="'+p+'gbrick" width="10" height="5" patternUnits="userSpaceOnUse"><path d="M0 .4H10M0 2.9H10M5 .4V2.9M0 2.9V5M10 2.9V5" stroke="#0c2550" stroke-opacity=".45" stroke-width=".5" fill="none"/></pattern>'+
 '<filter id="'+p+'sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="3" stdDeviation="2.5" flood-color="#2a1a08" flood-opacity=".35"/></filter>'+
 '</defs>';}
function base(p){return '<rect width="400" height="250" fill="url(#'+p+'sky)"/><rect y="168" width="400" height="82" fill="#d9c39a"/>';}
function land(p,y){y=y||168;var s='<rect y="'+y+'" width="400" height="'+(250-y)+'" fill="url(#'+p+'sand)"/>';
 s+='<path d="M0 '+(y+6)+' Q60 '+(y-4)+' 130 '+(y+5)+' T260 '+(y+3)+' T400 '+(y+4)+' V'+(y+14)+' H0Z" fill="#d6b47c" opacity=".7"/>';
 for(var i=0;i<26;i++){var x=(i*53)%400,yy=y+10+((i*37)%70);s+='<ellipse cx="'+x+'" cy="'+yy+'" rx="'+(2+i%3)+'" ry="1.2" fill="#9c7448" opacity=".35"/>';}
 return s;}
function river(p,y,h){var s='<rect y="'+y+'" width="400" height="'+h+'" fill="url(#'+p+'water)"/>';
 s+='<path d="M0 '+y+' Q100 '+(y-3)+' 200 '+y+' T400 '+y+'" stroke="#c9a46d" stroke-width="3" fill="none"/>';
 for(var i=0;i<14;i++){var x=(i*71)%380,yy=y+4+(i*13)%(h-6);s+='<path d="M'+x+' '+yy+' q6 -2 12 0 t12 0" stroke="#d8eefa" stroke-opacity=".5" stroke-width=".9" fill="none"/>';}
 for(var j=0;j<30;j++){var rx=(j*29)%400;s+='<path d="M'+rx+' '+(y+1)+' q'+(j%2?2:-2)+' -9 '+(j%3-1)+' -14" stroke="#6f8a3a" stroke-width="1.1" fill="none"/>';}
 return s;}
function palm(p,x,y,s,f){s=s||1;f=f||1;var tx=x+7*s*f,ty=y-50*s,o='<g>';
 o+='<path d="M'+(x-2.4*s)+' '+y+' Q'+(x+2*s*f)+' '+(y-26*s)+' '+(tx-1.6*s)+' '+ty+' L'+(tx+1.6*s)+' '+ty+' Q'+(x+5*s*f)+' '+(y-26*s)+' '+(x+2.4*s)+' '+y+'Z" fill="url(#'+p+'trunk)"/>';
 for(var k=1;k<9;k++){var t=k/9,cx=x+(tx-x)*t+1.5*s*f*Math.sin(t*3),cy=y+(ty-y)*t;o+='<path d="M'+(cx-2.2*s)+' '+cy+' h'+(4.4*s)+'" stroke="#3b2714" stroke-width=".7"/>';}
 var A=[-160,-125,-95,-60,-25,10,-180,-140,-45,-5];
 A.forEach(function(a,i){var rad=a*Math.PI/180,L=(i>5?17:24)*s,ex=tx+Math.cos(rad)*L,ey=ty+Math.sin(rad)*L*.55+L*.38,mx=tx+Math.cos(rad)*L*.5,my=ty+Math.sin(rad)*L*.5-4*s;
  o+='<path d="M'+tx+' '+ty+' Q'+mx+' '+my+' '+ex+' '+ey+'" stroke="'+(i%2?'#2f6b2a':'#4a8f36')+'" stroke-width="'+(2.6*s)+'" fill="none" stroke-linecap="round"/>';
  o+='<path d="M'+tx+' '+ty+' Q'+mx+' '+(my+2*s)+' '+ex+' '+ey+'" stroke="#7fc25a" stroke-width="'+(.7*s)+'" fill="none" opacity=".7"/>';});
 o+='<circle cx="'+(tx-2*s)+'" cy="'+(ty+4*s)+'" r="'+(2.2*s)+'" fill="#c0762b"/><circle cx="'+(tx+2*s)+'" cy="'+(ty+5*s)+'" r="'+(2*s)+'" fill="#a85f1e"/>';
 return o+'</g>';}
function palms(p,list){return list.map(function(a){return palm(p,a[0],a[1],a[2],a[3])}).join("");}
function house(p,x,y,w,h,d){d=d||6;var o='<g filter="url(#'+p+'sh)">';
 o+='<polygon points="'+(x+w)+','+y+' '+(x+w+d)+','+(y-d*.6)+' '+(x+w+d)+','+(y+h-d*.6)+' '+(x+w)+','+(y+h)+'" fill="url(#'+p+'mudD)"/>';
 o+='<polygon points="'+x+','+y+' '+(x+d)+','+(y-d*.6)+' '+(x+w+d)+','+(y-d*.6)+' '+(x+w)+','+y+'" fill="#e6c48e"/>';
 o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#'+p+'mud)"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#'+p+'brick)"/>';
 o+='<rect x="'+(x+w*.38)+'" y="'+(y+h*.45)+'" width="'+(w*.24)+'" height="'+(h*.55)+'" rx="'+(w*.12)+'" fill="#3a2614"/>';
 if(w>14)o+='<rect x="'+(x+w*.12)+'" y="'+(y+h*.22)+'" width="'+(w*.14)+'" height="'+(h*.16)+'" fill="#4a3018"/>';
 return o+'</g>';}
function boat(x,y,s){s=s||1;return '<g><path d="M'+(x-26*s)+' '+(y-5*s)+' Q'+x+' '+(y+5*s)+' '+(x+26*s)+' '+(y-5*s)+' Q'+x+' '+(y+1*s)+' '+(x-26*s)+' '+(y-5*s)+'Z" fill="#3b2615"/>'+
 '<path d="M'+(x-4*s)+' '+(y-2*s)+' v-11" stroke="#1d140c" stroke-width="'+(2.6*s)+'" stroke-linecap="round"/><circle cx="'+(x-4*s)+'" cy="'+(y-15*s)+'" r="'+(2.2*s)+'" fill="#1d140c"/>'+
 '<path d="M'+(x-2*s)+' '+(y-10*s)+' L'+(x+16*s)+' '+(y+8*s)+'" stroke="#5b3d22" stroke-width="'+(.9*s)+'"/>'+
 '<path d="M'+(x-20*s)+' '+(y+3*s)+' q20 4 40 0" stroke="#fff" stroke-opacity=".3" fill="none"/></g>';}
function camel(x,y,s,c){s=s||1;c=c||"#7a5530";return '<g fill="'+c+'"><path d="M'+x+' '+y+' l2 -14 q2 -8 9 -9 q4 -7 9 0 q5 -6 9 1 l3 -6 q2 -4 6 -3 l2 3 l-3 1 l-3 9 l-1 18 h-2 l-1 -13 q-6 4 -14 2 l-2 11 h-2 l-1 -11 q-3 -1 -4 -4 l-1 16 h-2 z" transform="translate('+x+' '+y+') scale('+s+') translate('+(-x)+' '+(-y)+')"/></g>';}
function birds(list){return list.map(function(b){return '<path d="M'+b[0]+' '+b[1]+' q3 -3 6 0 q3 -3 6 0" stroke="#2b2b3a" stroke-width="1.1" fill="none"/>'}).join("");}
function stars(n,yMax){var s='';for(var i=0;i<n;i++){var x=(i*97)%400,y=(i*53)%(yMax||90);s+='<circle cx="'+x+'" cy="'+y+'" r="'+((i%4)?.6:1.1)+'" fill="#fff" opacity="'+(.4+(i%3)*.2)+'"/>';}return s;}
function sunset(p,sx,sy){return '<rect width="400" height="172" fill="url(#'+p+'dusk)"/>'+stars(40,70)+'<circle cx="'+sx+'" cy="'+sy+'" r="60" fill="url(#'+p+'sun)"/><circle cx="'+sx+'" cy="'+sy+'" r="13" fill="#fff1c9"/>';}
function trap(x1,x2,y1,x3,x4,y2,fill){return '<polygon points="'+x1+','+y1+' '+x2+','+y1+' '+x4+','+y2+' '+x3+','+y2+'" fill="'+fill+'"/>';}
function tier(p,cx,yb,yt,wb,wt,depth){var o='';
 o+='<polygon points="'+(cx+wt/2)+','+yt+' '+(cx+wt/2+depth)+','+(yt-depth*.5)+' '+(cx+wb/2+depth)+','+(yb-depth*.5)+' '+(cx+wb/2)+','+yb+'" fill="url(#'+p+'mudD)"/>';
 o+='<polygon points="'+(cx-wt/2)+','+yt+' '+(cx-wt/2+depth)+','+(yt-depth*.5)+' '+(cx+wt/2+depth)+','+(yt-depth*.5)+' '+(cx+wt/2)+','+yt+'" fill="#e9c993"/>';
 o+=trap(cx-wt/2,cx+wt/2,yt,cx-wb/2,cx+wb/2,yb,"url(#"+p+"mud)")+trap(cx-wt/2,cx+wt/2,yt,cx-wb/2,cx+wb/2,yb,"url(#"+p+"brick)");
 for(var x=cx-wb/2+10;x<cx+wb/2-6;x+=13){var t=(x-(cx-wb/2))/wb,xt=cx-wt/2+t*wt;o+='<path d="M'+xt+' '+(yt+2)+' L'+x+' '+(yb-1)+'" stroke="#8a6036" stroke-opacity=".45" stroke-width="2.2"/>';}
 return o;}

/* ---------- المعالم ---------- */
var C={};
C.ur={n:"زقورة أور",era:"ذي قار · حوالي ٢١٠٠ ق.م",info:"بناها الملك السومري أور-نمو لعبادة إله القمر «نانا». من أكمل الزقورات الباقية بالعالم، قرب الناصرية.",
 parts:[
 ["land","أرض السهل",5,function(p){return land(p)}],
 ["sky","سماء الغروب",7,function(p){return sunset(p,320,118)},1],
 ["river","نهر الفرات",8,function(p){return river(p,212,38)}],
 ["houses","بيوت سومرية",10,function(p){return house(p,14,152,24,20)+house(p,44,158,20,15)+house(p,66,148,18,23)+house(p,330,150,22,21)+house(p,356,157,20,15)+house(p,312,160,14,12)}],
 ["base","الطبقة الأولى",18,function(p){return tier(p,200,172,128,232,206,8)}],
 ["mid","الطبقة الثانية",14,function(p){return tier(p,200,128,100,150,128,7)}],
 ["top","المعبد العلوي",12,function(p){return tier(p,200,100,80,64,58,5)+'<rect x="193" y="86" width="12" height="14" rx="5" fill="#3a2614"/>'+'<path d="M171 80h58" stroke="#f0d6a3" stroke-width="1.5"/>'}],
 ["stairs","السلالم الثلاثة",12,function(p){var o=trap(193,207,100,186,214,172,"#c99a62");for(var y=104;y<172;y+=4){var t=(y-100)/72;o+='<path d="M'+(193-7*t)+' '+y+'h'+(14+14*t)+'" stroke="#8a6036" stroke-width=".7"/>';}
   o+='<polygon points="186,128 196,128 120,172 104,172" fill="#c99a62"/><polygon points="204,128 214,128 296,172 280,172" fill="#b3854f"/>';
   o+='<rect x="190" y="118" width="20" height="12" fill="#d7ab72"/><rect x="196" y="121" width="8" height="9" rx="4" fill="#3a2614"/>';return o;}],
 ["palms","بستان النخيل",8,function(p){return palms(p,[[24,214,1.05],[60,212,.85,-1],[100,210,.7],[300,212,.8],[345,214,1.1,-1],[380,210,.75]])}],
 ["boats","مشاحيف القصب",6,function(p){return boat(140,232,1)+boat(268,240,1.2)}]
 ]};
C.samarra={n:"ملوية سامراء",era:"صلاح الدين · ٨٤٨–٨٥٢م",info:"مئذنة جامع سامراء الكبير، بناها الخليفة العباسي المتوكل. ارتفاعها حوالي ٥٢ متر، ويصعدها سلّم حلزوني من الخارج.",
 parts:[
 ["land","أرض سامراء",6,function(p){return land(p)}],
 ["sky","السماء والطيور",6,function(p){return '<rect width="400" height="172" fill="#9cc6e6" opacity=".55"/><circle cx="70" cy="50" r="40" fill="url(#'+p+'sun)"/><circle cx="70" cy="50" r="10" fill="#fff6d8"/>'+birds([[260,40],[280,52],[300,38],[120,70],[140,62]])},1],
 ["river","نهر دجلة",8,function(p){return river(p,228,22)}],
 ["mosque","سور الجامع الكبير",16,function(p){var o='';[[0,150],[262,400]].forEach(function(seg){o+='<rect x="'+seg[0]+'" y="140" width="'+(seg[1]-seg[0])+'" height="32" fill="url(#'+p+'mud)"/><rect x="'+seg[0]+'" y="140" width="'+(seg[1]-seg[0])+'" height="32" fill="url(#'+p+'brick)"/>';
   for(var x=seg[0]+8;x<seg[1];x+=22)o+='<rect x="'+(x-5)+'" y="136" width="10" height="36" rx="5" fill="#c49763"/><rect x="'+(x-5)+'" y="136" width="4" height="36" rx="2" fill="#dcb47e" opacity=".6"/>';
   o+='<path d="M'+seg[0]+' 140h'+(seg[1]-seg[0])+'" stroke="#ecd0a0" stroke-width="1.5"/>';});return o;}],
 ["base","القاعدة المربعة",12,function(p){return tier(p,206,172,160,104,100,6)}],
 ["spiral1","الدورتين الأولى والثانية",16,function(p){return spiral(p,206,160,[[92,80],[80,68]])}],
 ["spiral2","الدورات العليا",14,function(p){return spiral(p,206,110,[[68,56],[56,44],[44,32]])}],
 ["top","قمة الملوية",8,function(p){return '<rect x="194" y="22" width="24" height="18" fill="url(#'+p+'mud)"/><path d="M196 40v-11a5 5 0 0 1 10 0v11M207 40v-11a5 5 0 0 1 10 0v11" fill="#3a2614"/><rect x="192" y="19" width="28" height="4" fill="#e2bd86"/>'}],
 ["palms","النخيل",8,function(p){return palms(p,[[30,212,1.1],[110,214,.8],[300,213,.9,-1],[372,214,1.15,-1]])}],
 ["caravan","قافلة الجمال",6,function(p){return camel(250,222,.9)+camel(285,220,.8)+camel(318,223,.95)+'<path d="M240 222 v-14" stroke="#3a2614" stroke-width="2.4" stroke-linecap="round"/><circle cx="240" cy="205" r="2.6" fill="#3a2614"/>'}]
 ]};
function spiral(p,cx,yb,rows){var o='',y=yb;rows.forEach(function(r){var h=25,wb=r[0],wt=r[1];o+=tier(p,cx,y,y-h,wb,wt,5);
  o+='<polygon points="'+(cx-wb/2)+','+(y-2)+' '+(cx-wb/2+6)+','+(y-2)+' '+(cx+wt/2)+','+(y-h+4)+' '+(cx+wt/2-6)+','+(y-h+4)+'" fill="#f0cf98" opacity=".85"/>';
  o+='<polygon points="'+(cx-wb/2)+','+(y)+' '+(cx-wb/2+6)+','+(y-2)+' '+(cx+wt/2)+','+(y-h+4)+' '+(cx+wt/2)+','+(y-h+7)+'" fill="#7c5631" opacity=".55"/>';
  y-=h;});return o;}
C.babylon={n:"بابل وبوابة عشتار",era:"بابل · حوالي ٥٧٥ ق.م",info:"بناها نبوخذنصر الثاني من الطابوق المزجّج الأزرق، وعليها ثيران وتنانين «موشخشو». البوابة الأصلية اليوم بمتحف برلين.",
 parts:[
 ["land","أرض بابل",5,function(p){return land(p)}],
 ["river","نهر الفرات",8,function(p){return river(p,216,34)}],
 ["walls","أسوار بابل",14,function(p){var o='';[[0,128],[272,400]].forEach(function(s){o+='<rect x="'+s[0]+'" y="128" width="'+(s[1]-s[0])+'" height="46" fill="url(#'+p+'mud)"/><rect x="'+s[0]+'" y="128" width="'+(s[1]-s[0])+'" height="46" fill="url(#'+p+'brick)"/>';
   for(var x=s[0];x<s[1];x+=10)o+='<path d="M'+x+' 128v-6h5v6" fill="#d2a46a"/>';for(var t=s[0]+16;t<s[1];t+=40)o+='<rect x="'+t+'" y="116" width="16" height="58" fill="#c99a62"/>'+'<path d="M'+t+' 116v-5h4v5h4v-5h4v5h4v-5" fill="#c99a62"/>';});return o;}],
 ["towers","أبراج البوابة",10,function(p){return gtower(p,128)+gtower(p,238)}],
 ["gate","بوابة عشتار",17,function(p){return '<rect x="160" y="88" width="80" height="86" fill="url(#'+p+'blue)"/><rect x="160" y="88" width="80" height="86" fill="url(#'+p+'gbrick)"/>'+
   '<path d="M160 88v-7h6v7h6v-7h6v7h6v-7h6v7h6v-7h6v7h6v-7h6v7h6v-7h6v7h6v-7h6v7h4" fill="#1f4e9c"/>'+
   '<path d="M184 174v-44a16 16 0 0 1 32 0v44z" fill="#20160c"/><path d="M182 174v-44a18 18 0 0 1 36 0v44" stroke="#e8c15a" stroke-width="2" fill="none"/>'+
   '<path d="M160 104h80M160 160h80" stroke="#e8c15a" stroke-width="1.2" stroke-dasharray="3 2"/>'}],
 ["animals","الثيران والتنانين",12,function(p){var o='';[[164,112],[222,112],[164,140],[222,140]].forEach(function(a,i){o+=beast(a[0],a[1],i%2?"#f3e2b8":"#e7b54a");});
   [[132,126],[132,152],[240,126],[240,152]].forEach(function(a,i){o+=beast(a[0]+2,a[1],i%2?"#f3e2b8":"#e7b54a",.7);});return o;}],
 ["gardens","الجنائن المعلقة",12,function(p){var o='';[[18,150,90],[26,132,74],[34,114,58]].forEach(function(t){o+='<rect x="'+t[0]+'" y="'+t[1]+'" width="'+t[2]+'" height="18" fill="url(#'+p+'mud)"/><rect x="'+t[0]+'" y="'+(t[1]-5)+'" width="'+t[2]+'" height="7" rx="3" fill="url(#'+p+'green)"/>';
   for(var x=t[0]+3;x<t[0]+t[2];x+=6)o+='<path d="M'+x+' '+(t[1]+1)+' q'+(x%4?2:-2)+' 6 0 '+(8+(x%7))+'" stroke="#3f7a2c" stroke-width="1.6" fill="none"/>';
   for(var x2=t[0]+6;x2<t[0]+t[2];x2+=14)o+='<circle cx="'+x2+'" cy="'+(t[1]-7)+'" r="5" fill="#4f9a38"/><circle cx="'+(x2+3)+'" cy="'+(t[1]-9)+'" r="2" fill="#e85a8a"/>';});return o+palm(p,70,106,.6);}],
 ["lion","أسد بابل",6,function(p){return '<rect x="300" y="206" width="78" height="12" rx="2" fill="#8f8a80"/><rect x="300" y="206" width="78" height="3" fill="#a9a398"/>'+
   '<path d="M306 206 q-2 -10 4 -16 q4 -14 20 -16 q16 -2 26 4 q10 -6 16 2 q6 8 2 16 l-2 10 h-6 l-2 -8 q-8 4 -16 2 l-2 6 h-6 l-1 -8 q-10 0 -16 -4 l-2 12z" fill="#4e4943"/>'+
   '<path d="M352 186 q8 -10 16 -2 q4 6 0 12" fill="#3b3732"/><circle cx="364" cy="190" r="1.4" fill="#d9d2c4"/><path d="M314 196 q14 -6 30 -2" stroke="#2c2925" stroke-width="1.5" fill="none"/>'}],
 ["palms","النخيل",8,function(p){return palms(p,[[150,214,.75],[254,214,.8,-1],[300,212,1.05],[388,214,.9,-1]])}],
 ["sky","سماء بابل",8,function(p){return sunset(p,80,110)},1]
 ]};
function gtower(p,x){return '<rect x="'+x+'" y="70" width="34" height="104" fill="url(#'+p+'blue)"/><rect x="'+x+'" y="70" width="34" height="104" fill="url(#'+p+'gbrick)"/><path d="M'+x+' 70v-8h6v8h5v-8h6v8h5v-8h6v8h6" fill="#1f4e9c"/><rect x="'+(x+30)+'" y="70" width="4" height="104" fill="#0e2d66" opacity=".6"/>';}
function beast(x,y,c,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 10 q2 -7 8 -7 l4 -4 l2 3 q6 0 8 5 l0 6 h-2 l-1 -4 h-11 l-1 4 h-2 l-1 -4 z" fill="'+c+'"/></g>';}
C.ctesiphon={n:"طاق كسرى",era:"المدائن · القرن السادس الميلادي",info:"إيوان القصر الساساني بطيسفون جنوب بغداد. قوسه بارتفاع حوالي ٣٧ متر، ومن أكبر الأقواس المبنية بالطابوق بالعالم.",
 parts:[
 ["land","أرض المدائن",6,function(p){return land(p)}],
 ["sky","سماء الغروب",8,function(p){return sunset(p,300,100)},1],
 ["river","نهر دجلة",8,function(p){return river(p,218,32)}],
 ["wall","الواجهة الكبيرة",20,function(p){var o='<rect x="40" y="70" width="120" height="104" fill="url(#'+p+'mud)"/><rect x="40" y="70" width="120" height="104" fill="url(#'+p+'brick)"/><rect x="240" y="96" width="70" height="78" fill="url(#'+p+'mud)"/><rect x="240" y="96" width="70" height="78" fill="url(#'+p+'brick)"/><path d="M310 96 l10 20 l-6 20 l8 38 h-12z" fill="#b88a55"/>';
   [80,104,128,150].forEach(function(y,i){var w=i<2?16:12;for(var x=46;x<156;x+=w+6)o+='<path d="M'+x+' '+(y+18)+'v-12a'+(w/2)+' '+(w/2)+' 0 0 1 '+w+' 0v12z" fill="#6e4b28" opacity=".65"/>';});
   [104,128,150].forEach(function(y){for(var x=246;x<306;x+=18)o+='<path d="M'+x+' '+(y+18)+'v-10a6 6 0 0 1 12 0v10z" fill="#6e4b28" opacity=".65"/>';});return o;}],
 ["arch","القوس العظيم",24,function(p){return '<path d="M156 174 V100 Q156 30 200 22 Q244 30 244 100 V174 Z" fill="url(#'+p+'mud)"/><path d="M156 174 V100 Q156 30 200 22 Q244 30 244 100 V174 Z" fill="url(#'+p+'brick)"/>'+
   '<path d="M170 174 V104 Q170 46 200 40 Q230 46 230 104 V174 Z" fill="#2a1a0e"/><path d="M170 174 V104 Q170 46 200 40" stroke="#4a3018" stroke-width="3" fill="none"/>'+
   '<path d="M244 100 Q244 30 200 22" stroke="#7c5631" stroke-width="4" fill="none" opacity=".6"/>'}],
 ["columns","الأعمدة والزخارف",12,function(p){var o='';for(var x=44;x<160;x+=22)o+='<rect x="'+x+'" y="70" width="4" height="104" fill="#e8c693" opacity=".8"/><rect x="'+(x+3.5)+'" y="70" width="1.5" height="104" fill="#7c5631" opacity=".5"/>';
   for(var x2=244;x2<310;x2+=22)o+='<rect x="'+x2+'" y="96" width="4" height="78" fill="#e8c693" opacity=".8"/>';o+='<path d="M40 70h120M240 96h70" stroke="#f0d6a3" stroke-width="2.5"/>';return o;}],
 ["palms","النخيل",12,function(p){return palms(p,[[20,214,1.1],[338,214,1.2,-1],[372,212,.9],[120,214,.7]])}],
 ["garden","الحديقة والزوار",10,function(p){var o='';for(var x=170;x<236;x+=5)o+='<circle cx="'+x+'" cy="178" r="3.5" fill="#4f8f36"/>';
   [[186,190],[206,192],[226,188]].forEach(function(a){o+='<path d="M'+a[0]+' '+a[1]+' v-9" stroke="#2b2b3a" stroke-width="3" stroke-linecap="round"/><circle cx="'+a[0]+'" cy="'+(a[1]-12)+'" r="2.4" fill="#2b2b3a"/>';});return o;}]
 ]};
C.hatra={n:"مدينة الحضر",era:"نينوى · القرن الأول والثاني الميلادي",info:"مدينة عربية قديمة صمدت بوجه الجيوش الرومانية، ومشهورة بمعابدها وإيواناتها. مسجلة بقائمة التراث العالمي لليونسكو.",
 parts:[
 ["land","أرض البادية",6,function(p){return land(p)}],
 ["sky","سماء البادية",6,function(p){return '<rect width="400" height="172" fill="#f3c98b" opacity=".35"/><circle cx="330" cy="60" r="44" fill="url(#'+p+'sun)"/><circle cx="330" cy="60" r="11" fill="#fff6d8"/>'+birds([[90,50],[110,58]])},1],
 ["wall","سور المدينة",14,function(p){var o='<path d="M0 150 Q200 128 400 150 V172 H0Z" fill="url(#'+p+'mud)"/><path d="M0 150 Q200 128 400 150 V172 H0Z" fill="url(#'+p+'brick)"/>';for(var x=10;x<400;x+=46){var y=150-22*Math.sin(Math.PI*x/400);o+='<rect x="'+(x-6)+'" y="'+(y-12)+'" width="12" height="'+(184-y)+'" fill="#c49763"/><path d="M'+(x-6)+' '+(y-12)+'v-4h4v4h4v-4h4v4" fill="#c49763"/>';}return o;}],
 ["temple","المعبد الكبير",20,function(p){return '<rect x="110" y="70" width="180" height="104" fill="#d8c3a0"/><rect x="110" y="70" width="180" height="104" fill="url(#'+p+'brick)" opacity=".5"/><rect x="104" y="62" width="192" height="10" fill="#e7d6b6"/><path d="M104 62h192" stroke="#fff" stroke-opacity=".5"/><rect x="286" y="70" width="4" height="104" fill="#9c8462"/>'}],
 ["iwans","الإيوانات المقوسة",16,function(p){var o='';[[124,24,96],[160,36,80],[206,48,72],[260,24,96]].forEach(function(a){var x=a[0],w=a[1],y=a[2];o+='<path d="M'+x+' 174 V'+(y+w/2)+' a'+(w/2)+' '+(w/2)+' 0 0 1 '+w+' 0 V174Z" fill="#3a2a1a"/><path d="M'+(x-3)+' 174 V'+(y+w/2)+' a'+(w/2+3)+' '+(w/2+3)+' 0 0 1 '+(w+6)+' 0 V174" stroke="#f0e2c4" stroke-width="2" fill="none"/>';});return o;}],
 ["columns","الأعمدة المزخرفة",14,function(p){var o='';[116,152,198,252,288].forEach(function(x){o+='<rect x="'+(x-3)+'" y="80" width="6" height="94" fill="#efe2c6"/><rect x="'+(x-5)+'" y="76" width="10" height="6" fill="#e2cfa8"/><path d="M'+(x-5)+' 76 q5 -6 10 0" fill="#d9c49c"/><rect x="'+(x+1)+'" y="80" width="2" height="94" fill="#a8916c"/>';});return o;}],
 ["statues","التماثيل والوجوه",10,function(p){var o='';[[134,92],[178,84],[226,84],[272,92]].forEach(function(a){o+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="#cbb48c"/><circle cx="'+(a[0]-1.5)+'" cy="'+(a[1]-1)+'" r=".8" fill="#5a4630"/><circle cx="'+(a[0]+1.5)+'" cy="'+(a[1]-1)+'" r=".8" fill="#5a4630"/>';});
   o+='<rect x="60" y="196" width="12" height="20" fill="#bfa77c"/><path d="M66 196 v-16" stroke="#8c7553" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="176" r="5" fill="#8c7553"/><rect x="330" y="196" width="12" height="20" fill="#bfa77c"/><path d="M336 196 v-16" stroke="#8c7553" stroke-width="7" stroke-linecap="round"/><circle cx="336" cy="176" r="5" fill="#8c7553"/>';return o;}],
 ["caravan","قافلة الجمال",8,function(p){return camel(150,240,1)+camel(196,238,.92)+camel(240,241,1.05)}],
 ["oasis","الواحة والخيام",6,function(p){return palms(p,[[24,206,.9],[376,206,1,-1]])+'<path d="M30 230 l18 -18 l18 18z" fill="#6b3a2a"/><path d="M48 212 v18" stroke="#3a1f15"/><path d="M340 232 l16 -16 l16 16z" fill="#7b4a2a"/>'}]
 ]};
C.erbil={n:"قلعة أربيل",era:"أربيل · من أقدم المدن المأهولة بالعالم",info:"مدينة على تل ارتفاعه حوالي ٢٦ متر، سكنها الناس لآلاف السنين بدون انقطاع. مسجلة بالتراث العالمي لليونسكو سنة ٢٠١٤. وقربها منارة المظفرية من القرن الثاني عشر.",
 parts:[
 ["sky","سماء المساء",6,function(p){return '<rect width="400" height="172" fill="url(#'+p+'dusk)"/>'+stars(50,80)+'<circle cx="60" cy="40" r="9" fill="#fff4cf"/><circle cx="64" cy="37" r="8" fill="#3b3266"/>'},1],
 ["land","التل الكبير",12,function(p){return land(p,176)+'<path d="M40 176 Q70 108 120 100 H280 Q330 108 360 176Z" fill="#c9a46d"/><path d="M40 176 Q70 108 120 100 H280 Q330 108 360 176Z" fill="url(#'+p+'brick)" opacity=".25"/>'}],
 ["wall","سور القلعة",18,function(p){var o='<path d="M70 132 Q90 100 124 96 H276 Q310 100 330 132 L322 136 Q300 108 270 106 H130 Q100 108 78 136Z" fill="#b68a55"/>';for(var x=80;x<322;x+=16){var y=x<124?132-(x-80)*.8:(x>276?96+(x-276)*.8:96);o+='<rect x="'+x+'" y="'+(y-14)+'" width="14" height="16" fill="url(#'+p+'mud)"/><rect x="'+(x+4)+'" y="'+(y-10)+'" width="4" height="5" fill="#4a3018"/>';}return o;}],
 ["houses","البيوت القديمة",16,function(p){return house(p,128,84,18,14,4)+house(p,150,80,22,18,4)+house(p,176,84,16,14,4)+house(p,214,82,20,16,4)+house(p,238,86,16,12,4)+house(p,258,82,18,16,4)}],
 ["gate","البوابة الكبيرة",12,function(p){return '<polygon points="180,176 220,176 212,112 188,112" fill="#c49763"/><rect x="186" y="92" width="28" height="22" fill="url(#'+p+'mud)"/><path d="M193 114v-12a7 7 0 0 1 14 0v12z" fill="#2a1a0e"/><path d="M186 92h28" stroke="#f0d6a3" stroke-width="2"/>'}],
 ["minaret","منارة المظفرية",12,function(p){return '<rect x="352" y="170" width="20" height="10" fill="#9c7144"/><path d="M354 170 L357 64 H367 L370 170Z" fill="url(#'+p+'mud)"/><path d="M354 170 L357 64 H367 L370 170Z" fill="url(#'+p+'brick)"/>'+
   '<path d="M355 140h14M356 110h12M357 88h10" stroke="#e9c993" stroke-width="2"/><rect x="355" y="58" width="14" height="6" fill="#d8ab70"/><path d="M357 58 q5 -10 10 0" fill="#c99a62"/>'}],
 ["park","الحديقة والنافورة",10,function(p){var o='<ellipse cx="200" cy="222" rx="40" ry="8" fill="#5d9cc4"/><path d="M200 220 v-16" stroke="#cfe9f7" stroke-width="2"/><path d="M200 204 q-8 6 -12 16 M200 204 q8 6 12 16" stroke="#cfe9f7" stroke-width="1.3" fill="none"/>';
   for(var x=20;x<400;x+=24)if(x<150||x>250)o+='<circle cx="'+x+'" cy="'+(212+(x%3)*4)+'" r="8" fill="url(#'+p+'green)"/>';return o;}],
 ["lights","أضواء الليل",8,function(p){var o='';[[137,90],[161,88],[184,90],[224,88],[246,92],[267,88],[200,104]].forEach(function(a){o+='<rect x="'+a[0]+'" y="'+a[1]+'" width="3" height="3" fill="#ffd77a"/><circle cx="'+(a[0]+1.5)+'" cy="'+(a[1]+1.5)+'" r="5" fill="#ffd77a" opacity=".25"/>';});
   for(var x=90;x<312;x+=8){var y=x<124?132-(x-80)*.8:(x>276?96+(x-276)*.8:96);o+='<circle cx="'+x+'" cy="'+(y-16)+'" r="1.2" fill="#ffe7a8"/>';}return o;}],
 ["trees","أشجار الصنوبر",6,function(p){var o='';[[30,200],[60,206],[340,204],[372,198]].forEach(function(a){o+='<path d="M'+a[0]+' '+(a[1]-34)+' l10 18 h-5 l8 14 h-26 l8 -14 h-5z" fill="#2f6b2a"/><rect x="'+(a[0]-2)+'" y="'+(a[1]-2)+'" width="4" height="6" fill="#5a3d22"/>';});return o;}]
 ]};

/* ---------- معالم العالم ---------- */
function nightSky(p,c1,c2){return '<rect width="400" height="250" fill="url(#'+p+'ns)"/>'+'<defs><linearGradient id="'+p+'ns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs>'+stars(60,120);}
function lattice(id,col){return '<defs><pattern id="'+id+'" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" stroke="'+col+'" stroke-width=".8"/></pattern></defs>';}
function skyline(y,col,seed){var o='<g fill="'+col+'">',x=0,i=0;while(x<400){var w=14+((i*37+seed)%22),h=18+((i*53+seed)%60);o+='<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'"/>';
 for(var wy=y-h+5;wy<y-4;wy+=7)for(var wx=x+3;wx<x+w-3;wx+=5)if((wx*7+wy*3+seed)%5===0)o+='<rect x="'+wx+'" y="'+wy+'" width="2" height="3" fill="#ffd77a" opacity=".8"/>';x+=w+2;i++;}return o+'</g>';}
C.paris={city:"باريس",n:"برج إيفل",era:"باريس · فرنسا · ١٨٨٩",info:"بناه المهندس غوستاف إيفل لمعرض باريس العالمي سنة ١٨٨٩. ارتفاعه حوالي ٣٣٠ متر، ومصنوع من أكثر من ١٨ ألف قطعة حديد.",
 parts:[
 ["sky","سماء باريس",8,function(p){return '<rect width="400" height="250" fill="url(#'+p+'dusk)"/>'+stars(30,60)+'<circle cx="320" cy="150" r="70" fill="url(#'+p+'sun)" opacity=".8"/>'},1],
 ["land","حديقة شان دو مارس",8,function(p){return '<rect y="196" width="400" height="54" fill="#5f8f3e"/><path d="M0 196h400" stroke="#7fb257" stroke-width="2"/><path d="M150 250 L185 196 H215 L250 250Z" fill="#d8c8a0"/>'}],
 ["river","نهر السين",8,function(p){return river(p,228,22)}],
 ["city","بنايات باريس",8,function(p){var o='';for(var x=0;x<400;x+=34){if(x>110&&x<270)continue;o+='<rect x="'+x+'" y="160" width="30" height="36" fill="#e9dcc2"/><path d="M'+x+' 160 l4 -10 h22 l4 10z" fill="#5d6b7a"/>';for(var w=x+4;w<x+28;w+=8)o+='<rect x="'+w+'" y="168" width="4" height="7" fill="#7a8aa0"/><rect x="'+w+'" y="182" width="4" height="7" fill="#7a8aa0"/>';}return o;}],
 ["trees","الأشجار",6,function(p){var o='';[20,60,100,300,340,380].forEach(function(x){o+='<circle cx="'+x+'" cy="194" r="11" fill="#3f7a2c"/><circle cx="'+(x+6)+'" cy="190" r="8" fill="#4f9a38"/>';});return o;}],
 ["base","القاعدة والقوس",18,function(p){return lattice(p+"lt","#5b4326")+'<path d="M126 200 Q150 160 176 128 H224 Q250 160 274 200 H252 Q232 162 200 158 Q168 162 148 200Z" fill="#8a6a3e"/><path d="M126 200 Q150 160 176 128 H224 Q250 160 274 200 H252 Q232 162 200 158 Q168 162 148 200Z" fill="url(#'+p+'lt)"/><path d="M148 200 Q168 162 200 158 Q232 162 252 200" stroke="#5b4326" stroke-width="2" fill="none"/>'}],
 ["floor1","الطابق الأول",10,function(p){return '<rect x="170" y="122" width="60" height="8" fill="#6b4f2a"/><path d="M170 122h60" stroke="#a88a5a" stroke-width="1.5"/><path d="M172 130h56" stroke="#3a2a14" stroke-width="1"/>'}],
 ["mid","الجزء الأوسط",14,function(p){return lattice(p+"lt2","#5b4326")+'<path d="M178 122 L192 70 H208 L222 122Z" fill="#8a6a3e"/><path d="M178 122 L192 70 H208 L222 122Z" fill="url(#'+p+'lt2)"/><rect x="188" y="66" width="24" height="5" fill="#6b4f2a"/>'}],
 ["top","القمة والهوائي",12,function(p){return lattice(p+"lt3","#5b4326")+'<path d="M193 66 L198 22 H202 L207 66Z" fill="#8a6a3e"/><path d="M193 66 L198 22 H202 L207 66Z" fill="url(#'+p+'lt3)"/><rect x="196" y="16" width="8" height="7" fill="#6b4f2a"/><path d="M200 16 V4" stroke="#6b4f2a" stroke-width="1.6"/>'}],
 ["lights","أضواء الليل الذهبية",8,function(p){var o='';for(var i=0;i<46;i++){var t=i/46,y=200-t*190,w=(1-t)*(1-t)*70+3;var x1=200-w,x2=200+w;o+='<circle cx="'+(x1+(i%3)*w*.66)+'" cy="'+y+'" r="1.2" fill="#ffe7a0"/>';}return o+'<circle cx="200" cy="10" r="6" fill="#fff4c4" opacity=".5"/><path d="M200 10 L360 -20 L360 0Z" fill="#fff4c4" opacity=".12"/>'}]
 ]};
C.dubai={city:"دبي",n:"برج خليفة",era:"دبي · الإمارات · ٢٠١٠",info:"أطول بناية بالعالم، ارتفاعه ٨٢٨ متر وبيه أكثر من ١٦٠ طابق. افتتح سنة ٢٠١٠، وتحته نافورة دبي الراقصة.",
 parts:[
 ["sky","سماء دبي",8,function(p){return nightSky(p,"#0b1030","#3a3f7a")+'<circle cx="70" cy="40" r="10" fill="#fff4cf"/>'},1],
 ["land","أرض الصحراء",6,function(p){return land(p,196)}],
 ["lake","بحيرة النافورة",10,function(p){var o=river(p,214,36);for(var x=90;x<320;x+=18)o+='<path d="M'+x+' 214 Q'+(x+2)+' 180 '+(x+4)+' 214" stroke="#e6f7ff" stroke-width="2" fill="none" opacity=".75"/>';return o;}],
 ["skyline","أبراج دبي",12,function(p){return skyline(200,"#1c2246",7)}],
 ["podium","القاعدة",10,function(p){return '<rect x="160" y="182" width="80" height="18" fill="#8e9bb0"/><rect x="160" y="182" width="80" height="4" fill="#c9d3e2"/>'}],
 ["low","الطوابق السفلى",16,function(p){return bk(p,[[170,182,60,40],[176,142,48,30]])}],
 ["midt","الطوابق الوسطى",16,function(p){return bk(p,[[182,112,36,36],[187,76,26,38]])}],
 ["spire","الرأس المدبب",12,function(p){return bk(p,[[192,46,16,32]])+'<path d="M196 46 L200 4 L204 46Z" fill="url(#'+p+'glass)"/><path d="M200 46 V4" stroke="#fff" stroke-width=".6" opacity=".6"/>'}],
 ["lights","الأضواء",10,function(p){var o='';for(var y=12;y<182;y+=6){var w=y<46?2:y<76?7:y<112?12:y<142?17:23;o+='<rect x="'+(200-w)+'" y="'+y+'" width="'+(2*w)+'" height="1" fill="#9fe0ff" opacity="'+(.25+((y*7)%5)/10)+'"/>';}return o+'<circle cx="200" cy="4" r="3" fill="#ff5a5a"/>'}]
 ]};
function bk(p,rows){var o='<defs><linearGradient id="'+p+'glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d6e4f2"/><stop offset=".45" stop-color="#9fb4cc"/><stop offset=".55" stop-color="#6e86a3"/><stop offset="1" stop-color="#4d6380"/></linearGradient></defs>';
 rows.forEach(function(r){var x=r[0],y=r[1],w=r[2],h=r[3];o+='<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="url(#'+p+'glass)"/>';for(var vx=x+3;vx<x+w;vx+=4)o+='<path d="M'+vx+' '+(y-h)+' V'+y+'" stroke="#2c3e57" stroke-width=".5" opacity=".5"/>';o+='<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="1.5" fill="#eef4fb"/>';});return o;}
C.newyork={city:"نيويورك",n:"تمثال الحرية",era:"نيويورك · أمريكا · ١٨٨٦",info:"هدية من فرنسا لأمريكا سنة ١٨٨٦، على جزيرة الحرية. لونه الأخضر من صدأ النحاس، وارتفاعه ويا القاعدة حوالي ٩٣ متر.",
 parts:[
 ["sky","سماء نيويورك",8,function(p){return '<rect width="400" height="250" fill="url(#'+p+'dusk)"/>'+'<circle cx="90" cy="120" r="60" fill="url(#'+p+'sun)"/><circle cx="90" cy="120" r="12" fill="#fff1c9"/>'},1],
 ["skyline","مانهاتن",10,function(p){return skyline(196,"#2a2f4a",3)}],
 ["sea","الميناء",10,function(p){return river(p,196,54)}],
 ["island","جزيرة الحرية",8,function(p){return '<ellipse cx="200" cy="214" rx="110" ry="14" fill="#5f8f3e"/><ellipse cx="200" cy="210" rx="96" ry="9" fill="#7fb257"/>'}],
 ["pedestal","القاعدة",18,function(p){return '<polygon points="150,210 250,210 238,196 162,196" fill="#9c8a6a"/><rect x="176" y="150" width="48" height="48" fill="#c9b48c"/><rect x="176" y="150" width="48" height="48" fill="url(#'+p+'brick)" opacity=".4"/><rect x="172" y="146" width="56" height="6" fill="#b5a078"/><rect x="186" y="164" width="8" height="16" fill="#7a6a4a"/><rect x="206" y="164" width="8" height="16" fill="#7a6a4a"/>'}],
 ["robe","الجسم والرداء",18,function(p){return '<path d="M186 146 L190 96 Q200 88 210 96 L216 146Z" fill="#5fa38e"/><path d="M194 146 L196 100 M204 146 L205 100 M199 146 L200 98" stroke="#3f7d6a" stroke-width="1.6"/><path d="M188 112 L176 118 L178 132 L190 126Z" fill="#4f9380"/><rect x="172" y="114" width="10" height="16" rx="1" fill="#6fb5a0"/>'}],
 ["head","الرأس والتاج",10,function(p){var o='<circle cx="200" cy="88" r="7" fill="#6fb5a0"/><path d="M193 84 h14" stroke="#4f9380" stroke-width="2"/>';[-60,-30,0,30,60,-80,80].forEach(function(a){var r=a*Math.PI/180;o+='<path d="M'+(200+Math.sin(r)*6)+' '+(83-Math.cos(r)*3)+' L'+(200+Math.sin(r)*15)+' '+(80-Math.cos(r)*10)+'" stroke="#5fa38e" stroke-width="2.2" stroke-linecap="round"/>';});return o;}],
 ["torch","الذراع والشعلة",12,function(p){return '<path d="M208 98 L216 60" stroke="#5fa38e" stroke-width="6" stroke-linecap="round"/><path d="M212 58 h10 l-2 6 h-6z" fill="#4f9380"/><path d="M217 56 q-6 -8 0 -16 q6 8 0 16z" fill="#ffcf4a"/><circle cx="217" cy="48" r="10" fill="#ffd77a" opacity=".35"/>'}],
 ["boats","سفن ونوارس",6,function(p){return boat(80,226,1.2)+boat(330,236,1)+birds([[260,70],[280,60],[120,80]])}]
 ]};
C.london={city:"لندن",n:"ساعة بيگ بن",era:"لندن · بريطانيا · ١٨٥٩",info:"بيگ بن اسم الجرس الكبير داخل برج الساعة (برج إليزابيث) بقصر وستمنستر. اكتمل سنة ١٨٥٩، وارتفاعه حوالي ٩٦ متر.",
 parts:[
 ["sky","سماء لندن الغائمة",8,function(p){return '<rect width="400" height="250" fill="#9fb3c8"/><ellipse cx="80" cy="50" rx="60" ry="16" fill="#dfe6ee"/><ellipse cx="300" cy="40" rx="70" ry="18" fill="#e8edf3"/><ellipse cx="200" cy="80" rx="50" ry="12" fill="#d3dce6"/>'},1],
 ["river","نهر التايمز",10,function(p){return river(p,206,44)}],
 ["palace","قصر وستمنستر",16,function(p){var o='<rect x="20" y="150" width="200" height="50" fill="#cdb47f"/><rect x="20" y="150" width="200" height="50" fill="url(#'+p+'brick)" opacity=".35"/>';for(var x=24;x<220;x+=10)o+='<rect x="'+x+'" y="158" width="4" height="12" fill="#6e5a34"/><rect x="'+x+'" y="178" width="4" height="12" fill="#6e5a34"/><path d="M'+(x-2)+' 150 l4 -8 l4 8" fill="#b89c64"/>';return o;}],
 ["base","قاعدة البرج",14,function(p){return '<rect x="232" y="110" width="40" height="90" fill="#cdb47f"/><rect x="232" y="110" width="40" height="90" fill="url(#'+p+'brick)" opacity=".35"/>'+[0,1,2,3].map(function(i){return '<rect x="'+(238+i*8)+'" y="118" width="4" height="70" fill="#8a7244"/>'}).join("")+'<rect x="266" y="110" width="6" height="90" fill="#9c8452"/>'}],
 ["clock","الساعة الكبيرة",12,function(p){return '<rect x="228" y="76" width="48" height="36" fill="#bfa36c"/><circle cx="252" cy="94" r="14" fill="#f4ecd4" stroke="#3a2e14" stroke-width="2"/><path d="M252 94 V84 M252 94 L259 98" stroke="#1a140a" stroke-width="1.8" stroke-linecap="round"/>'+[0,30,60,90,120,150,180,210,240,270,300,330].map(function(a){var r=a*Math.PI/180;return '<circle cx="'+(252+Math.sin(r)*11)+'" cy="'+(94-Math.cos(r)*11)+'" r=".9" fill="#1a140a"/>'}).join("")}],
 ["spire","البرج المدبب",10,function(p){return '<rect x="234" y="62" width="36" height="14" fill="#cdb47f"/><path d="M232 62 L252 18 L272 62Z" fill="#4a5a52"/><path d="M252 18 V6" stroke="#c9a54a" stroke-width="2"/><path d="M238 62 L252 30 L266 62" stroke="#6f8278" stroke-width="1" fill="none"/>'}],
 ["bridge","جسر وستمنستر",10,function(p){var o='<rect x="0" y="200" width="400" height="8" fill="#5b6b62"/>';for(var x=10;x<400;x+=48)o+='<path d="M'+x+' 208 a20 14 0 0 1 40 0" fill="#3f4d46"/>';return o;}],
 ["bus","الباص الأحمر",8,function(p){return '<rect x="300" y="182" width="56" height="18" rx="3" fill="#d1242a"/><rect x="300" y="174" width="56" height="10" rx="3" fill="#b51d22"/>'+[304,314,324,334,344].map(function(x){return '<rect x="'+x+'" y="176" width="7" height="5" fill="#cfe6f5"/><rect x="'+x+'" y="186" width="7" height="5" fill="#cfe6f5"/>'}).join("")+'<circle cx="310" cy="200" r="3.5" fill="#222"/><circle cx="346" cy="200" r="3.5" fill="#222"/>'}],
 ["lamps","أضواء الشارع",6,function(p){var o='';[30,90,150,210,290,370].forEach(function(x){o+='<path d="M'+x+' 200 V176" stroke="#2b2b2b" stroke-width="1.6"/><circle cx="'+x+'" cy="174" r="3" fill="#ffe08a"/><circle cx="'+x+'" cy="174" r="8" fill="#ffe08a" opacity=".25"/>';});return o;}],
 ["trees","الأشجار",6,function(p){var o='';[10,290,385].forEach(function(x){o+='<circle cx="'+x+'" cy="190" r="12" fill="#3f7a2c"/>';});return o;}]
 ]};
var ORDER=["ur","samarra","babylon","ctesiphon","hatra","erbil","paris","dubai","newyork","london"];
var WORLD={paris:1,dubai:1,newyork:1,london:1};
ORDER.forEach(function(k){var s=C[k].parts.reduce(function(a,x){return a+x[2]},0);if(s!==100)console.warn("IQ sum",k,s);});

/* ---------- الحالة ---------- */
var st={uid:"",earned:0,cur:"ur",b:{},w:{},sel:null};
/* v355: البناء ثلاثي الأبعاد بالوقت الحقيقي (زقورة أور أول معلم).
   w[k] = {b: دقائق عمل مخلصة, j: [[بداية بتوقيت السيرفر, دقائق, عدد العمال], ...]}  — كلفة الشغلة = دقائق × عمال */
var W3={ur:1,samarra:1,babylon:1,ctesiphon:1,hatra:1,erbil:1,paris:1,dubai:1,newyork:1,london:1}, NEED=6000, tOff=0, tSyncAt=0;
function nowS(){return Date.now()+tOff}
function tSync(){if(Date.now()-tSyncAt<120000)return Promise.resolve();tSyncAt=Date.now();var t0=Date.now();
  return fetch("./files.json?ts="+t0,{method:"HEAD",cache:"no-store"}).then(function(r){var d=Date.parse(r.headers.get("date")||"");if(d){var t1=Date.now();tOff=Math.round(d+500-(t0+t1)/2);if(Math.abs(tOff)<3000)tOff=0;}}).catch(function(){});}
function partsMin(k){var b=built(k);return C[k].parts.reduce(function(a,x){return a+(b.indexOf(x[0])>=0?x[2]*60:0)},0);}
function wGet(k,make){if(!W3[k])return null;if(!st.w[k]&&make)st.w[k]={b:partsMin(k),j:[]};return st.w[k]||null;}
function wProg(k){var w=st.w[k];if(!w)return partsMin(k);var n=nowS();return Math.min(NEED,w.b+w.j.reduce(function(a,x){return a+Math.min(x[1],Math.max(0,(n-x[0])/60000))*x[2]},0));}
function wCost(k){var w=st.w[k];return w?w.b+w.j.reduce(function(a,x){return a+x[1]*x[2]},0):partsMin(k);}
function wFold(k){var w=st.w[k];if(!w)return false;var n=nowS(),ch=false;w.j=w.j.filter(function(x){if(n>=x[0]+x[1]*60000){w.b+=x[1]*x[2];ch=true;return false;}return true;});
  if(w.b>NEED)w.b=NEED;var hrs=wProg(k)/60,acc=0,nb=[];C[k].parts.forEach(function(x){acc+=x[2];if(acc<=hrs+1e-6)nb.push(x[0]);});
  if(nb.length!==(st.b[k]||[]).length){st.b[k]=nb;ch=true;}return ch;}
function wEnc(){var o={};Object.keys(st.b).forEach(function(k){o[k]=st.b[k]});Object.keys(st.w).forEach(function(k){var w=st.w[k];o["~w:"+k]=["b:"+Math.round(w.b*100)/100].concat(w.j.map(function(x){return "j:"+x[0]+":"+x[1]+":"+x[2]}));});return o;}
function wDec(arr){if(!Array.isArray(arr))return null;var w={b:0,j:[]};arr.forEach(function(t){t=String(t);if(t.indexOf("b:")===0)w.b=+t.slice(2)||0;else if(t.indexOf("j:")===0){var a=t.slice(2).split(":").map(Number);if(a.length===3&&a.every(isFinite)&&a[1]>0&&a[2]>0&&a[2]<=6)w.j.push(a);}});return w;}
function key(){return "basma_iq_"+(st.uid||"x")}
function load(){try{var o=JSON.parse(localStorage.getItem(key())||"{}");
  /* v299: إذا انبنى شي قبل ما ينعرف الحساب (انحفظ باسم x) ننقله للحساب */
  if(st.uid&&!(o.b&&Object.keys(o.b).length)){var x=JSON.parse(localStorage.getItem("basma_iq_x")||"{}");if(x.b&&Object.keys(x.b).length){o=x;try{localStorage.setItem(key(),JSON.stringify(x));localStorage.removeItem("basma_iq_x")}catch(e){}}}
  st.cur=o.cur||"ur";st.b=o.b||{};st.w={};Object.keys(o.w||{}).forEach(function(k){if(W3[k]){var w=o.w[k];if(w&&isFinite(w.b)&&Array.isArray(w.j))st.w[k]={b:+w.b,j:w.j.filter(function(x){return Array.isArray(x)&&x.length===3})};}});}catch(e){st.b={};st.w={};}}
/* v299: البناء ينحفظ بحساب الطالب بالسيرفر (iq/{uid}) مو بس بالموبايل —
   قبل: إذا بدّل الموبايل أو نزّل التطبيق الجديد ينمسح البناء ويرجع مخزون الساعات كأنه ما بنى شي */
var cloudT=null,cloudOK=false;
function cloudPush(){if(!st.uid||!cloudOK||typeof window.iqCloudSave!=="function")return;clearTimeout(cloudT);cloudT=setTimeout(function(){try{window.iqCloudSave({b:wEnc(),cur:st.cur})}catch(e){}},1200);}
function save(){try{localStorage.setItem(key(),JSON.stringify({cur:st.cur,b:st.b,w:st.w}))}catch(e){}cloudPush();}
var pulling=0;
function cloudPull(uid){if(!uid||pulling||typeof window.iqCloudLoad!=="function")return;pulling=1;
  window.iqCloudLoad(uid).then(function(o){pulling=0;if(uid!==st.uid)return;cloudOK=true;var b=(o&&o.b)||{},ch=false,up=false;
    Object.keys(b).forEach(function(k){if(!C[k]||!Array.isArray(b[k]))return;var cur=st.b[k]||[];b[k].forEach(function(id){if(typeof id==="string"&&cur.indexOf(id)<0&&C[k].parts.some(function(p){return p[0]===id})){cur=cur.concat([id]);ch=true;}});st.b[k]=cur;});
    Object.keys(st.b).forEach(function(k){var cb=b[k]||[];if((st.b[k]||[]).some(function(id){return cb.indexOf(id)<0}))up=true;});
    Object.keys(b).forEach(function(kk){if(kk.indexOf("~w:")!==0)return;var k=kk.slice(3);if(!W3[k])return;var cw=wDec(b[kk]);if(!cw)return;var lw=st.w[k];
      if(!lw){st.w[k]=cw;ch=true;return;}var seen={};lw.j.forEach(function(x){seen[x[0]]=1});cw.j.forEach(function(x){if(!seen[x[0]]){lw.j.push(x);ch=true;}});if(cw.b>lw.b){lw.b=cw.b;ch=true;}});
    Object.keys(st.w).forEach(function(k){if(!b["~w:"+k])up=true;});
    if(o&&o.cur&&C[o.cur]&&st.cur==="ur"&&o.cur!=="ur"){st.cur=o.cur;ch=true;}
    if(ch){try{localStorage.setItem(key(),JSON.stringify({cur:st.cur,b:st.b,w:st.w}))}catch(e){}render();}
    if(up||(!o&&Object.keys(st.b).length))cloudPush();
  }).catch(function(){setTimeout(function(){pulling=0},30000);});}
function built(k){return st.b[k]||[]}
function spent(){var m=0;ORDER.forEach(function(k){if(st.w[k]){m+=wCost(k);return;}built(k).forEach(function(id){var p=C[k].parts.find(function(x){return x[0]===id});if(p)m+=p[2]*60;});});return m;}
function wallet(){return Math.max(0,st.earned-spent())}
function hm(m){m=Math.round(m);var h=Math.floor(m/60),r=m%60;return h?(r?h+"س "+r+"د":h+"س"):r+"د";}
function pct(k){if(st.w[k])return Math.min(100,Math.floor(wProg(k)/NEED*100));var b=built(k);return C[k].parts.reduce(function(a,x){return a+(b.indexOf(x[0])>=0?x[2]:0)},0);}

function bpBg(p){var g='<rect width="400" height="250" fill="#0B2038"/><rect width="400" height="250" fill="url(#'+p+'bpg)"/>';
 return '<defs><pattern id="'+p+'bpg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#3D78B8" stroke-opacity=".28" stroke-width=".6"/></pattern><radialGradient id="'+p+'bpv" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#2B5F96" stop-opacity=".55"/><stop offset="1" stop-color="#0B2038" stop-opacity="0"/></radialGradient></defs>'+g+'<rect width="400" height="250" fill="url(#'+p+'bpv)"/>';}
function scene(k,id,fresh,mini){var c=C[k],b=built(k),p="iq"+id+k,bp=!b.length,o='<svg viewBox="0 0 400 250" class="iqSvg'+(bp?' bp':'')+'" preserveAspectRatio="xMidYMid slice">'+defs(p)+(bp?bpBg(p):base(p));
 c.parts.filter(function(x){return x[4]}).concat(c.parts.filter(function(x){return !x[4]})).forEach(function(x){var on=b.indexOf(x[0])>=0;if(!on&&x[4])return;
  o+='<g class="iqP'+(on?"":" ghost")+(fresh===x[0]?" iqNew":"")+(st.sel===x[0]&&!mini?" iqSel":"")+'" data-p="'+x[0]+'">'+x[3](p)+'</g>';});
 return o+'</svg>';}


/* ---------- صور حقيقية من ويكيبيديا (ويكيميديا كومنز) ---------- */
var WK={ur:"Ziggurat_of_Ur",samarra:"Great_Mosque_of_Samarra",babylon:"Ishtar_Gate",ctesiphon:"Taq_Kasra",hatra:"Hatra",erbil:"Erbil_Citadel",paris:"Eiffel_Tower",dubai:"Burj_Khalifa",newyork:"Statue_of_Liberty",london:"Big_Ben"};
var PH={},PHL={};try{PH=JSON.parse(localStorage.getItem("basma_iqph")||"{}")}catch(e){}
function phSave(){try{localStorage.setItem("basma_iqph",JSON.stringify(PH))}catch(e){}}
function esc(t){return String(t||"").replace(/<[^>]*>/g,"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]}).trim();}
function phLoad(k){return;if(!WK[k]||PHL[k]||(PH[k]&&PH[k].src&&Date.now()-(PH[k].t||0)<30*864e5))return;PHL[k]=1;
 fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+WK[k]).then(function(r){return r.json()}).then(function(j){
  var th=j.thumbnail&&j.thumbnail.source,or=j.originalimage&&j.originalimage.source,src=or;
  if(th&&/\/\d+px-/.test(th)&&j.originalimage&&j.originalimage.width>1280)src=th.replace(/\/\d+px-/,"/1280px-");
  if(!src)return;var fn=decodeURIComponent((or||src).split("/").pop());
  PH[k]={src:src,thumb:th?th.replace(/\/\d+px-/,"/400px-"):src,file:fn,t:Date.now(),cr:""};phSave();render();
  return fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=File:"+encodeURIComponent(fn)).then(function(r){return r.json()}).then(function(m){
   var pg=m.query&&m.query.pages,o=pg&&pg[Object.keys(pg)[0]],md=o&&o.imageinfo&&o.imageinfo[0]&&o.imageinfo[0].extmetadata;if(!md)return;
   PH[k].cr=[esc(md.Artist&&md.Artist.value),esc(md.LicenseShortName&&md.LicenseShortName.value)].filter(Boolean).join(" · ");phSave();render();});
 }).catch(function(){}).then(function(){PHL[k]=0;});}
function photo(k,pc,fresh,mini){return "";var P=PH[k];if(!P||!P.src)return "";var src=mini?P.thumb:P.src;
 var top=100-pc;return '<div class="iqPh'+(mini?' mini':'')+'" style="--t:'+top+'%"><img class="pb" src="'+src+'" alt="" loading="lazy"><img class="pg" src="'+src+'" alt="">'+
  '<div class="pr'+(fresh?' grow':'')+'" style="--t:'+top+'%;'+(fresh?'--f:'+(st.prev!=null?100-st.prev:100)+'%':'')+'"><img class="pf" src="'+src+'" alt="'+(C[k].n)+'"></div>'+
  (pc>0&&pc<100?'<div class="pl" style="top:'+top+'%"></div>':'')+(pc<100?'<div class="pgr"></div>':'')+
  (!mini?'<a class="pcr" href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(P.file||"")+'" target="_blank" rel="noopener">📷 '+(P.cr||"Wikimedia Commons")+'</a>':'')+'</div>';}
var SEG=null;
function hmA(m){return ar(hm(m));}
function hrs(n){return n===1?"ساعة وحدة":n===2?"ساعتين":n<=10?ar(n)+" ساعات":ar(n)+" ساعة";}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}
function render(){var T=document.getElementById("cityT"),P=document.getElementById("cityP");if(!T)return;
 ORDER.forEach(function(x){if(wFold(x))save();});
 var k=st.cur,c=C[k],b=built(k),w=wallet(),pc=pct(k),world=!!WORLD[k];if(SEG===null)SEG=world?"w":"i";
 var unb=c.parts.filter(function(x){return b.indexOf(x[0])<0}),nextP=unb.filter(function(x){return w>=x[2]*60})[0]||unb[0];
 var canN=c.parts.filter(function(x){return b.indexOf(x[0])<0&&w>=x[2]*60}).length;
 var h='<div class="iq2">';
 /* اختيار المعلم */
 h+='<div class="iq2Seg'+(SEG==="w"?" t2":"")+'"><i></i><button type="button" data-sg="i">🇮🇶 العراق</button><button type="button" data-sg="w">🌍 العالم</button></div>';
 h+='<div class="iq2Car" id="iq2Car">'+ORDER.filter(function(x){return SEG==="w"?WORLD[x]:!WORLD[x]}).map(function(x){var q=pct(x);
   return '<button type="button" data-c="'+x+'" class="iq2Cd'+(x===k?" on":"")+(q>=100?" full":"")+'">'+sc3(x,"t",true)+'<span class="qSh"></span><span class="qTx"><b>'+C[x].n+'</b><small>'+(q>=100?"✓ اكتمل":q?ar(q)+"٪ مبني":"ما بديت")+'</small></span><span class="qRb"><i style="width:'+q+'%"></i></span></button>';}).join("")+'</div>';
 /* الهيرو */
 h+='<section class="iq2Hero'+(b.length||st.w[k]?"":" bp")+'" id="iqStage"><div class="qSc'+(snapGet(k)&&snapGet(k).u?' has3d':'')+'" data-snap="'+k+'">'+scene(k,"m",st.fresh)+snapImg(k)+'</div><span class="qVg"></span>'+(W3[k]?'<span class="q3tap">👆 دوس وادخل موقع البناء</span>':'')+
   '<div class="qTp"><span class="qCh qWl"'+(W3[k]?' data-3d="1" role="button"':'')+'>⏳ مخزونك <b>'+hmA(w)+'</b>'+(W3[k]?' <i class="q3i">شغّل عامل</i>':'')+'</span><span class="qCh">'+(world?"🌍 "+(c.city||"العالم"):"🇮🇶 العراق")+'</span>'+(pc>=100?'<span class="qCh qGd">🏆 اكتمل</span>':(!b.length?'<span class="qCh qBl">📐 مخطط البناء</span>':''))+'</div>'+
   '<div class="qOv"><small>'+c.era+'</small><h2>'+c.n+'</h2><div class="qPr"><span class="qBr"><i style="width:'+pc+'%"></i></span><b>'+ar(pc)+'٪</b></div></div></section>';
 /* v355: المعلم ثلاثي الأبعاد — موقع بناء حقيقي بدل الأجزاء */
 if(W3[k]){var wk=st.w[k],act=wk?wk.j.filter(function(x){return nowS()<x[0]+x[1]*60000}):[],nw=act.reduce(function(a,x){return a+x[2]},0),
   left=act.reduce(function(a,x){return Math.max(a,x[0]+x[1]*60000-nowS())},0);
   h+='<button type="button" class="iq3Cta" data-3d="1"><span class="i3"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/></svg></span><span class="t3"><b>'+(pc>=100?'شوف '+c.n+' بالـ 3D':'ادخل موقع البناء')+'</b><small>'+(nw?ar(nw)+(nw>1?' عمال يشتغلون':' عامل يشتغل')+' · يخلص بعد '+hmA(left/60000):(pc>=100?'المعلم مكتمل':'عمال حقيقيين يبنون قدامك · ثلاثي الأبعاد'))+'</small></span><em>'+ar(pc)+'٪</em></button>';
   h+='<div class="iq2Info"><span>📜</span><p><b>تعرف؟</b> '+c.info+'</p></div></div>';
   T.innerHTML=h;st.fresh=null;
   T.querySelectorAll("[data-sg]").forEach(function(btn){btn.onclick=function(){SEG=btn.dataset.sg;render();}});
   T.querySelectorAll("[data-c]").forEach(function(btn){btn.onclick=function(){st.cur=btn.dataset.c;st.sel=null;save();render();}});
   T.querySelectorAll("[data-3d]").forEach(function(btn){btn.onclick=function(e){e.stopPropagation();open3D(k,btn.classList.contains("qWl"));}});
   /* v360: الدوس على صورة المعلم يفتح موقع البناء، وإذا يگدر يبني تطلع نافذة «كم تريدني أشتغل؟» مباشرة */
   var stg=document.getElementById("iqStage");if(stg){stg.style.cursor="pointer";stg.setAttribute("role","button");stg.setAttribute("aria-label","ادخل موقع بناء "+c.n);
     stg.onclick=function(){open3D(k,pc<100&&wallet()>=15);};}
   T.querySelectorAll("[data-c]").forEach(function(btn){if(btn.dataset.c===k){var o=btn.onclick;btn.onclick=function(){open3D(k,pc<100&&wallet()>=15);};}});
   var car3=document.getElementById("iq2Car"),on3=car3&&car3.querySelector(".on");if(on3)try{car3.scrollLeft=on3.offsetLeft-car3.clientWidth/2+on3.clientWidth/2}catch(e){}
   if(P)miniP(P,k,w,pc,0);
   clearTimeout(render.t);if(nw)render.t=setTimeout(render,30000);
   var vis=T.offsetParent!==null;setTimeout(function(){snapNeed(vis?[k].concat(ORDER.filter(function(x){return x!==k&&(SEG==="w"?WORLD[x]:!WORLD[x])})):[k]);},vis?400:6000);
   return;}
 /* زر البناء — ثابت بالأسفل دايماً */
 var dk='';
 if(pc<100&&nextP){var need=nextP[2]*60,cn=w>=need;
   dk=cn?'<button type="button" class="iq2Cta" data-b="'+nextP[0]+'"><span class="qIc">🏗️</span><span class="qT"><small>جاهز'+(canN>1?' · وعندك '+ar(canN-1)+' أجزاء ثانية':'')+'</small><b>ابنِ «'+nextP[1]+'»</b></span><em>'+ar(nextP[2])+' س</em></button>'
     :'<div class="iq2Need"><span class="qIc">🔒</span><span class="qT"><small>الجزء الجاي: <b>'+nextP[1]+'</b></small><span class="qBr"><i style="width:'+Math.min(100,Math.round(w/need*100))+'%"></i></span><small>باقيلك <b>'+hmA(need-w)+'</b> دراسة</small></span></div>';
 } else if(pc>=100) dk='<div class="iq2Fin"><b>🏆 كملت '+c.n+'!</b><small>اختار معلم ثاني من فوق.</small></div>';
 /* المراحل */
 if(pc<100&&nextP){var nd=nextP[2]*60,ok=w>=nd,pp=Math.min(100,Math.round(w/nd*100)),CC=2*Math.PI*42;
   h+='<section class="iq2Nx'+(ok?' ok':'')+'"><div class="rg"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="t"/><circle cx="50" cy="50" r="42" class="p" style="stroke-dasharray:'+CC+';stroke-dashoffset:'+(CC*(1-pp/100))+'"/></svg><b>'+(ok?'✓':ar(pp)+'٪')+'</b></div>'+
     '<div class="tx"><small>الجزء الجاي</small><h3>'+nextP[1]+'</h3>'+
     (ok?'<p class="big">جاهز! تگدر تبنيه هسة 🎉</p>':'<p class="big">باقيلك <b>'+hmA(nd-w)+'</b> دراسة</p>')+
     '<p class="sm">'+(ok?'مخزونك '+hmA(w)+' · يحتاج '+hrs(nextP[2]):'جمعت '+hmA(w)+' من '+hrs(nextP[2]))+'</p></div></section>'+
     (ok?'<button type="button" class="iq2Go" data-b="'+nextP[0]+'">🏗️ ابنِ «'+nextP[1]+'» هسة</button>':'');}
 h+='<div class="iq2H"><h4>مراحل البناء</h4><small>'+ar(b.length)+' من '+ar(c.parts.length)+' · درست '+hmA(st.earned)+'</small></div><div class="iq2St">'+c.parts.map(function(x,n){var on=b.indexOf(x[0])>=0,can=w>=x[2]*60;
   return '<button type="button" class="iq2Row'+(on?" done":can?" can":" lock")+(st.sel===x[0]?" sel":"")+'" data-b="'+x[0]+'"><span class="qDt">'+(on?'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>':ar(n+1))+'</span><span class="qNm"><b>'+x[1]+'</b><small>'+(on?"انبنى ✓":can?"يحتاج "+hrs(x[2])+" · تگدر تبنيه هسة ✓":"يحتاج "+hrs(x[2])+" · باقيلك "+hmA(x[2]*60-w))+'</small></span>'+(on?'':can?'<span class="qGo">ابنِ</span>':'<span class="qLk">🔒</span>')+'</button>';}).join("")+'</div>';
 h+='<div class="iq2Info"><span>📜</span><p><b>تعرف؟</b> '+c.info+'</p></div>'+'</div>';
 T.innerHTML=h; st.fresh=null;
 var car=document.getElementById("iq2Car"),on=car&&car.querySelector(".on");if(on)try{car.scrollLeft=on.offsetLeft-car.clientWidth/2+on.clientWidth/2}catch(e){}
 T.querySelectorAll("[data-sg]").forEach(function(btn){btn.onclick=function(){SEG=btn.dataset.sg;render();}});
 T.querySelectorAll("[data-c]").forEach(function(btn){btn.onclick=function(){st.cur=btn.dataset.c;st.sel=null;save();render();try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}});
 T.querySelectorAll("[data-b]").forEach(function(btn){btn.onclick=function(){var id=btn.dataset.b,x=c.parts.find(function(z){return z[0]===id});if(!x)return;
   if(b.indexOf(id)>=0){st.sel=id;render();setTimeout(function(){st.sel=null;render();},1200);return;}
   if(wallet()<x[2]*60){st.sel=id;render();setTimeout(function(){st.sel=null;render();},1200);if(typeof window.toast==="function")window.toast("تحتاج "+hmA(x[2]*60-wallet())+" دراسة بعد حتى تبني «"+x[1]+"»");return;}
   st.prev=pct(k);st.b[k]=b.concat([id]);save();st.fresh=id;render();st.prev=null;try{navigator.vibrate&&navigator.vibrate([20,40,20])}catch(e){}
   var s=document.getElementById("iqStage");if(s)s.scrollIntoView({behavior:"smooth",block:"center"});
   if(pct(k)>=100){if(typeof window.toast==="function")window.toast("🎉 كملت بناء "+c.n+"!");if(window.confettiFx)confettiFx();}else if(typeof window.toast==="function")window.toast("🏗️ انبنى: "+x[1]);
 }});
 if(P)miniP(P,k,w,pc,canN);
}
function miniP(P,k,w,pc,canN){var c=C[k];P.innerHTML='<button type="button" class="iq2Mini" id="iqGo">'+sc3(k,"p")+'<span class="qVg"></span><span class="qTp"><span class="qCh">🏛️ معالم العراق والعالم</span></span><span class="qOv"><span><small>'+(canN?"تگدر تبني "+ar(canN)+" أجزاء هسة":"مخزونك "+hmA(w))+'</small><b>'+c.n+'</b></span><em>'+ar(pc)+'٪</em></span><span class="qBr"><i style="width:'+pc+'%"></i></span></button>';
  var g=document.getElementById("iqGo");if(g)g.onclick=function(){if(window.bkOpen)window.bkOpen("cityT","معالم العراق والعالم");};}
/* ---------- v357: صور ثلاثية الأبعاد للمعالم برّة (بالكروت والصفحة الرئيسية) ---------- */
var SNAP={},snapBusy=0,snapQ=[];
function snapKey(k){return "basma_3ds_"+k}
function snapPct(k){var f=wProg(k)/NEED;return f>=1?100:Math.floor(f*100);}
function snapGet(k){var m=SNAP[k];if(!m){try{m=JSON.parse(localStorage.getItem(snapKey(k))||"null")}catch(e){m=null}if(m)SNAP[k]=m;}return m;}
function snapOK(k){var m=snapGet(k);return m&&m.u&&m.v===3&&m.p===snapPct(k);}
function snapImg(k,cls){var m=snapGet(k);return m&&m.u?'<img class="q3s'+(cls?" "+cls:"")+(m.g?" ghost":"")+'" src="'+m.u+'" alt="" decoding="async">':'';}
function snapNeed(list){list.forEach(function(k){if(W3[k]&&!snapOK(k)&&snapQ.indexOf(k)<0)snapQ.push(k)});snapRun();}
function snapRun(){if(snapBusy||!snapQ.length||document.hidden)return;snapBusy=1;var k=snapQ.shift();
  var go=function(){import("./zig3d.js").then(function(m){var p0=snapPct(k)===0,u=null;try{u=m.snapshot(k,API3,560,360,p0)}catch(e){console.warn(e)}
    if(u){var o={u:u,p:snapPct(k),v:3,g:p0?1:0};SNAP[k]=o;try{localStorage.setItem(snapKey(k),JSON.stringify(o))}catch(e){try{Object.keys(localStorage).forEach(function(x){if(x.indexOf("basma_3ds_")===0&&x!==snapKey(k))localStorage.removeItem(x)});localStorage.setItem(snapKey(k),JSON.stringify(o))}catch(_){}}
      snapPaint(k);if(o.p!==snapPct(k)&&snapQ.indexOf(k)<0)snapQ.push(k);}
    snapBusy=0;setTimeout(snapRun,700);}).catch(function(){snapBusy=0;snapQ=[];});};
  (window.requestIdleCallback||function(f){setTimeout(f,300)})(go,{timeout:2500});}
function snapPaint(k){document.querySelectorAll('[data-snap="'+k+'"]').forEach(function(el){var h=snapImg(k,el.dataset.sc||"");if(!h)return;var old=el.querySelector("img.q3s");if(old){old.src=SNAP[k].u;old.classList.toggle("ghost",!!SNAP[k].g);return;}el.insertAdjacentHTML("beforeend",h);el.classList.add("has3d");});}
function sc3(k,id,mini){return '<span class="qSc'+(snapGet(k)&&snapGet(k).u?' has3d':'')+'" data-snap="'+k+'" data-sc="'+(mini?"mini":"")+'">'+scene(k,id,null,mini)+snapImg(k,mini?"mini":"")+'</span>';}
/* ---------- v355: فتح موقع البناء ثلاثي الأبعاد ---------- */
var notifT={};
function jobNotify(k,j){var id=k+j[0],ms=j[0]+j[1]*60000-nowS();if(ms<=0)return;clearTimeout(notifT[id]);
  notifT[id]=setTimeout(function(){var c=C[k],tt="🏗️ خلص العامل شغله",bd="تقدّم بناء "+c.n+" — صار "+ar(pct(k))+"٪. ادرس أكثر وشغّل عامل ثاني!";
    try{window.toast&&window.toast(tt+" · "+c.n)}catch(e){}
    try{if("Notification" in window&&Notification.permission==="granted"&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification(tt,{body:bd,icon:"icon-192.png",badge:"icon-192.png",dir:"rtl",lang:"ar",tag:"iq3"})});}catch(e){}
    if(wFold(k))save();render();try{API3.changed&&API3.changed()}catch(e){}},ms+1500);}
var API3={
  now:nowS, need:NEED, hm:hmA, ar:ar,
  info:function(k){return {k:k,n:C[k].n,era:C[k].era,info:C[k].info}},
  wallet:function(){return wallet()},
  prog:function(k){return wProg(k)},
  jobs:function(k){var w=st.w[k],n=nowS();return w?w.j.filter(function(x){return n<x[0]+x[1]*60000}).map(function(x){return {s:x[0],m:x[1],n:x[2],end:x[0]+x[1]*60000}}):[]},
  start:function(k,m,n){m=Math.max(1,Math.round(m));n=Math.max(1,Math.min(4,Math.round(n)));var w=wGet(k,true);
    var room=Math.max(0,NEED-wCost(k));if(room<=0)return {err:"المعلم مكتمل"};
    if(m*n>room)m=Math.max(1,Math.floor(room/n));if(wallet()<m*n)return {err:"مخزونك ما يكفي"};
    var j=[nowS(),m,n];w.j.push(j);save();render();jobNotify(k,j);return {ok:1,end:j[0]+m*60000};},
  celebrated:function(k,v){var kk="basma_iq3cel_"+(st.uid||"x")+"_"+k;try{if(v)localStorage.setItem(kk,"1");return localStorage.getItem(kk)==="1";}catch(e){return false;}},
  sync:tSync, changed:null
};
function open3D(k,ask){tSync().then(function(){wGet(k,true);save();
  import("./zig3d.js").then(function(m){m.open(k,API3,{ask:!!ask})}).catch(function(e){try{window.toast&&window.toast("ما گدرت أفتح المشهد ثلاثي الأبعاد على هذا الجهاز")}catch(_){} console.error(e);});});}
window.iqOpen3D=open3D;
(function(){var st2=document.createElement("style");st2.textContent=`
.iqSvg .iqP.ghost{opacity:1!important;filter:none!important}
.iqSvg.bp .iqP.ghost *{fill:none!important;stroke:#8EC5FF!important;stroke-width:.9px!important;stroke-opacity:.75!important;filter:none!important}
.iqSvg:not(.bp) .iqP.ghost *{fill:none!important;stroke:#fff!important;stroke-width:.9px!important;stroke-opacity:.75!important;stroke-dasharray:3 2.5;filter:none!important}
.iqSvg .iqP.ghost.iqSel *{stroke:#FFD66B!important;stroke-opacity:1!important}
.iq2{padding-bottom:20px}
.iq2Seg{position:relative;display:grid;grid-template-columns:1fr 1fr;background:var(--card2);border-radius:15px;padding:4px;margin-bottom:12px}
.iq2Seg i{position:absolute;top:4px;bottom:4px;right:4px;width:calc(50% - 4px);background:var(--card);border-radius:11px;box-shadow:0 2px 8px rgba(0,0,0,.14);transition:transform .3s cubic-bezier(.3,.9,.3,1)}
.iq2Seg.t2 i{transform:translateX(-100%)}
.iq2Seg button{position:relative;z-index:1;border:0;background:none;color:var(--mut);font:700 13.5px var(--fd);padding:9px 4px}
.iq2Seg:not(.t2) button[data-sg=i],.iq2Seg.t2 button[data-sg=w]{color:var(--tx)}
.iq2Car{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 14px;padding:4px 16px 6px;scroll-snap-type:x mandatory;scroll-padding:0 16px}
.iq2Car::-webkit-scrollbar{display:none}
.iq2Cd{position:relative;flex:none;width:128px;height:158px;border:0;padding:0;border-radius:22px;overflow:hidden;scroll-snap-align:start;background:#0B2038;box-shadow:0 10px 22px -14px rgba(0,0,0,.6);transition:transform .2s}
.iq2Cd:active{transform:scale(.96)}
.iq2Cd .qSc,.iq2Cd .qSc svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.iq2Cd .qSh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.78))}
.iq2Cd .qTx{position:absolute;right:10px;left:10px;bottom:16px;text-align:right;color:#fff}
.iq2Cd .qTx b{display:block;font:800 13.5px/1.3 var(--fd)}
.iq2Cd .qTx small{font:600 11px var(--fb);opacity:.82}
.iq2Cd .qRb{position:absolute;right:10px;left:10px;bottom:8px;height:3px;border-radius:3px;background:rgba(255,255,255,.22);overflow:hidden}
.iq2Cd .qRb i{display:block;height:100%;margin-left:auto;background:#FFD66B;border-radius:3px}
.iq2Cd.on{box-shadow:0 0 0 3px var(--bg),0 0 0 5.5px var(--ac),0 14px 26px -14px var(--ac)}
.iq2Cd.full .qTx small{color:#7CFFB2;opacity:1}
.iq2Hero{position:relative;border-radius:30px;overflow:hidden;aspect-ratio:1/1.02;background:#0B2038;box-shadow:0 24px 50px -24px rgba(0,0,0,.7);isolation:isolate}
.iq2Hero .qSc,.iq2Hero .qSc svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.iq2Hero .qVg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 52%,rgba(0,0,0,.82) 100%);pointer-events:none}
.iq2Hero .qTp{position:absolute;top:14px;right:14px;left:14px;display:flex;gap:6px;flex-wrap:wrap}
.iq2Hero .qCh,.iq2Mini .qCh{display:inline-flex;align-items:center;gap:5px;font:700 12px var(--fd);color:#fff;background:rgba(10,14,24,.45);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.18);padding:6px 11px;border-radius:99px}
.iq2Hero .qCh.qGd{color:#FFD66B}.iq2Hero .qCh.qBl{color:#9FD0FF}
.iq2Hero .qOv{position:absolute;right:18px;left:18px;bottom:18px;color:#fff}
.iq2Hero .qOv small{font:600 12.5px var(--fb);opacity:.85}
.iq2Hero .qOv h2{margin:2px 0 10px;font:900 32px/1.15 var(--fd);letter-spacing:-.3px;text-shadow:0 2px 18px rgba(0,0,0,.4)}
.iq2Hero .qPr{display:flex;align-items:center;gap:10px}
.iq2Hero .qPr .qBr{flex:1;height:7px;border-radius:7px;background:rgba(255,255,255,.2);overflow:hidden}
.iq2Hero .qPr .qBr i{display:block;height:100%;margin-left:auto;border-radius:7px;background:linear-gradient(90deg,#FF9A3C,#FFD66B);box-shadow:0 0 12px rgba(255,200,80,.7);transition:width .9s cubic-bezier(.2,.8,.2,1)}
.iq2Hero .qPr b{font:800 16px var(--fd)}
.iq2Wal{display:flex;align-items:stretch;gap:10px;margin-top:12px}
.iq2Wal .qMn{flex:1.2;display:flex;align-items:center;gap:10px;padding:13px 14px;border-radius:22px;background:linear-gradient(140deg,#FFE7A6,#F4A92A);color:#2a1a04;box-shadow:0 14px 30px -18px rgba(240,160,32,.9)}
.iq2Wal .qHg{font-size:26px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.2))}
.iq2Wal .qMn small{display:block;font:700 11.5px var(--fb);opacity:.7}
.iq2Wal .qMn b{display:block;font:900 23px/1.15 var(--fd);letter-spacing:-.3px}
.iq2Wal .qSb{flex:1;display:grid;gap:6px}
.iq2Wal .qSb div{display:flex;align-items:baseline;justify-content:space-between;gap:6px;padding:8px 12px;border-radius:15px;background:var(--card);border:1px solid var(--hair)}
.iq2Wal .qSb b{font:800 14px var(--fd);color:var(--tx)}.iq2Wal .qSb small{font:500 11px var(--fb);color:var(--mut)}
.iq2Cta{width:100%;display:flex;align-items:center;gap:12px;margin-top:12px;border:0;border-radius:22px;padding:15px 18px;text-align:start;background:var(--tx);color:var(--bg);box-shadow:0 16px 30px -18px rgba(0,0,0,.6);animation:iq2Pop 2.4s ease-in-out infinite}
@keyframes iq2Pop{0%,100%{transform:none}50%{transform:translateY(-2px)}}
.iq2Cta span{flex:1}.iq2Cta small{display:block;font:600 12px var(--fb);opacity:.65}.iq2Cta b{display:block;font:800 17px var(--fd)}
.iq2Cta em{font-style:normal;font:800 14px var(--fd);background:linear-gradient(135deg,#FFE29A,#F0A020);color:#2a1a04;padding:8px 13px;border-radius:13px}
.iq2Need{margin-top:12px;padding:14px 16px;border-radius:22px;background:var(--card);border:1px solid var(--hair)}
.iq2Need .qHd{display:flex;justify-content:space-between;gap:8px;font:600 13px var(--fd);color:var(--tx)}
.iq2Need .qHd em{font-style:normal;color:var(--mut);font-size:12px;white-space:nowrap}
.iq2Need .qBr{display:block;height:8px;border-radius:8px;background:var(--card2);margin:10px 0 6px;overflow:hidden}
.iq2Need .qBr i{display:block;height:100%;margin-left:auto;border-radius:8px;background:linear-gradient(90deg,#FF9A3C,#FFD66B)}
.iq2Need small{font:500 12px var(--fb);color:var(--mut)}
.iq2Fin{margin-top:12px;padding:16px;border-radius:22px;text-align:center;background:linear-gradient(140deg,rgba(255,214,107,.18),rgba(34,160,107,.14));border:1px solid var(--hair)}
.iq2Fin b{display:block;font:800 17px var(--fd);color:var(--tx)}.iq2Fin small{font:500 12.5px var(--fb);color:var(--mut)}
.iq2H{display:flex;align-items:baseline;justify-content:space-between;margin:20px 4px 10px}
.iq2H h4{margin:0;font:800 16px var(--fd);color:var(--tx)}.iq2H small{font:600 12.5px var(--fb);color:var(--mut)}
.iq2St{background:var(--card);border:1px solid var(--hair);border-radius:24px;padding:6px;position:relative}
.iq2Row{position:relative;width:100%;display:flex;align-items:center;gap:12px;border:0;background:none;color:var(--tx);padding:10px 8px;border-radius:17px;text-align:start;transition:background .2s}
.iq2Row+.iq2Row::before{content:"";position:absolute;top:-10px;right:25px;width:2px;height:20px;background:var(--hair)}
.iq2Row.done+.iq2Row::before{background:#22A06B}
.iq2Row .qDt{position:relative;z-index:1;flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font:800 13px var(--fd);background:var(--card2);color:var(--mut);border:2px solid var(--card)}
.iq2Row .qDt svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.iq2Row.done .qDt{background:#22A06B}
.iq2Row.can .qDt{background:linear-gradient(135deg,#FFE29A,#F0A020);color:#2a1a04;box-shadow:0 0 0 4px rgba(240,160,32,.18)}
.iq2Row .qNm{flex:1;min-width:0}.iq2Row .qNm b{display:block;font:700 14.5px var(--fd)}.iq2Row .qNm small{font:500 12px var(--fb);color:var(--mut)}
.iq2Row.done .qNm small{color:#22A06B;font-weight:700}
.iq2Row .qGo{flex:none;font:800 13px var(--fd);background:linear-gradient(135deg,#FFE29A,#F0A020);color:#2a1a04;padding:8px 16px;border-radius:12px}
.iq2Row .qLk{flex:none;font:600 11.5px var(--fb);color:var(--mut);background:var(--card2);padding:6px 10px;border-radius:10px}
.iq2Row.lock .qNm b{color:var(--mut)}
.iq2Row.sel{animation:iqBlink .4s ease 3}
.iq2Row:active{background:var(--card2)}
.iq2Info{display:flex;gap:10px;margin-top:14px;padding:14px;border-radius:20px;background:var(--card2)}
.iq2Info span{font-size:20px}.iq2Info p{margin:0;font:400 13.5px/1.85 var(--fb);color:var(--tx);opacity:.88}.iq2Info b{font-family:var(--fd)}
.iq2Mini{position:relative;display:block;width:100%;aspect-ratio:16/10;border:0;padding:0;border-radius:26px;overflow:hidden;margin:12px 0;background:#0B2038;text-align:start;box-shadow:0 18px 40px -22px rgba(0,0,0,.7)}
.iq2Mini .qSc,.iq2Mini .qSc svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.iq2Mini .qVg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 45%,rgba(0,0,0,.8))}
.iq2Mini .qTp{position:absolute;top:12px;right:12px}
.iq2Mini .qOv{position:absolute;right:16px;left:16px;bottom:18px;display:flex;align-items:flex-end;gap:10px;color:#fff}
.iq2Mini .qOv>span{flex:1}.iq2Mini .qOv small{display:block;font:600 12px var(--fb);opacity:.85}.iq2Mini .qOv b{display:block;font:900 22px var(--fd)}
.iq2Mini .qOv em{font-style:normal;font:800 15px var(--fd);background:rgba(255,255,255,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);padding:6px 12px;border-radius:13px}
.iq2Mini .qBr{position:absolute;right:16px;left:16px;bottom:9px;height:4px;border-radius:4px;background:rgba(255,255,255,.2);overflow:hidden}
.iq2Mini .qBr i{display:block;height:100%;margin-left:auto;background:#FFD66B}

.iq2Car{margin-bottom:10px!important}
.iq2Cd{width:104px!important;height:112px!important;border-radius:18px!important}
.iq2Cd .qTx{bottom:12px!important;right:8px!important;left:8px!important}
.iq2Cd .qTx b{font-size:12.5px!important}.iq2Cd .qTx small{font-size:10.5px!important}
.iq2Cd .qRb{bottom:6px!important}
.iq2Hero{aspect-ratio:4/3.15!important;border-radius:26px!important}
.iq2Hero .qOv h2{font-size:28px!important;margin-bottom:8px!important}
.iq2Hero .qVg{background:linear-gradient(180deg,rgba(0,0,0,.3) 0%,rgba(0,0,0,0) 24%,rgba(0,0,0,0) 45%,rgba(0,0,0,.88) 100%)!important}
.iq2Hero .qWl{background:linear-gradient(135deg,rgba(255,214,107,.95),rgba(240,160,32,.95))!important;color:#2a1a04!important;border-color:transparent!important}
.iq2Hero .qWl b{font-weight:900;margin-inline-start:2px}
.iq2Dock{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom));z-index:6;margin-top:14px;filter:drop-shadow(0 14px 22px rgba(0,0,0,.45))}
.iq2Dock .iq2Cta,.iq2Dock .iq2Need,.iq2Dock .iq2Fin{margin-top:0!important}
.iq2Cta{align-items:center!important;padding:12px 14px!important;background:linear-gradient(135deg,#FFE7A6,#F0A020)!important;color:#2a1a04!important}
.iq2Cta .qIc,.iq2Need .qIc{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;background:rgba(255,255,255,.45)}
.iq2Cta .qT{flex:1}.iq2Cta small{opacity:.7!important}
.iq2Cta em{background:#2a1a04!important;color:#FFD66B!important}
.iq2Need{display:flex;align-items:center;gap:12px;padding:12px 14px!important;background:color-mix(in srgb,var(--card2) 92%,transparent)!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid color-mix(in srgb,var(--ac) 35%,var(--hair))!important}
.iq2Need .qIc{background:var(--card)!important}
.iq2Need .qIc{background:var(--card2)}
.iq2Need .qT{flex:1;min-width:0}.iq2Need small{display:block;font:500 12px var(--fb);color:var(--mut)}.iq2Need small b{color:var(--tx);font-family:var(--fd)}
.iq2Need .qBr{display:block;height:7px;border-radius:7px;background:var(--card2);margin:6px 0;overflow:hidden}
.iq2Need .qBr i{display:block;height:100%;margin-left:auto;border-radius:7px;background:linear-gradient(90deg,#FF9A3C,#FFD66B)}
.iq2Info{margin-bottom:4px}
.iq2Nx{display:flex;align-items:center;gap:16px;margin-top:12px;padding:16px;border-radius:24px;background:var(--card);border:1px solid var(--hair);box-shadow:var(--sh1)}
.iq2Nx .rg{position:relative;flex:none;width:92px;height:92px;display:grid;place-items:center}
.iq2Nx .rg svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.iq2Nx .rg circle{fill:none;stroke-width:9;stroke-linecap:round}
.iq2Nx .rg .t{stroke:var(--card2)}.iq2Nx .rg .p{stroke:#F0A020;transition:stroke-dashoffset 1s}
.iq2Nx .rg b{font:900 20px var(--fd);color:var(--tx)}
.iq2Nx .tx{flex:1;min-width:0}
.iq2Nx small{font:700 12px var(--fb);color:var(--mut)}
.iq2Nx h3{margin:2px 0 6px;font:900 20px/1.3 var(--fd);color:var(--tx)}
.iq2Nx .big{margin:0;font:700 16px/1.5 var(--fd);color:var(--tx)}.iq2Nx .big b{color:#F0A020;font-size:19px}
.iq2Nx .sm{margin:4px 0 0;font:500 12.5px var(--fb);color:var(--mut)}
.iq2Nx.ok{border-color:rgba(34,160,107,.5);background:color-mix(in srgb,#22A06B 10%,var(--card))}
.iq2Nx.ok .rg .p{stroke:#22A06B}.iq2Nx.ok .rg b{color:#22A06B;font-size:30px}.iq2Nx.ok .big{color:#22A06B}
.iq2Go{width:100%;margin-top:10px;border:0;border-radius:18px;padding:15px;font:900 16px var(--fd);background:linear-gradient(135deg,#FFE7A6,#F0A020);color:#2a1a04;box-shadow:0 14px 28px -16px #F0A020}
.iq2Sum{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:12px 14px;border-radius:18px;background:var(--card);border:1px solid var(--hair)}
.iq2Sum span{font-size:20px;line-height:1.4}.iq2Sum p{margin:0;font:500 14px/1.7 var(--fb);color:var(--tx)}.iq2Sum b{font-family:var(--fd)}
.iq2Sum.ok{border-color:rgba(34,160,107,.45);background:color-mix(in srgb,#22A06B 10%,var(--card))}
.iq2Row .qLk{background:none!important;font-size:14px}
.qWl[data-3d]{cursor:pointer}.qWl .q3i{font-style:normal;margin-inline-start:6px;padding:2px 8px;border-radius:99px;background:var(--ac);color:var(--onac);font-size:11px;font-weight:700}
.qSc{position:relative}#iqStage{cursor:pointer}#iqStage:active{transform:scale(.99)}#iqStage .q3tap{position:absolute;left:14px;bottom:62px;z-index:3;padding:6px 12px;border-radius:99px;background:rgba(10,10,12,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;font:600 12px var(--fd)}.qSc img.q3s{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;animation:q3in .6s ease both}
.iq2Hero .qSc img.q3s{animation:q3in .6s ease both,q3kb 26s ease-in-out infinite alternate}
@keyframes q3in{from{opacity:0}}@keyframes q3kb{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-2%,-1%)}}
.qSc.has3d>svg{visibility:hidden}.qSc img.q3s.ghost{filter:grayscale(1) sepia(.35) hue-rotate(175deg) saturate(1.6) brightness(.72) contrast(1.05)}.iq2Hero.bp .qSc.has3d img{filter:none}
.iq3Cta{display:flex;align-items:center;gap:14px;width:100%;margin-top:12px;padding:14px 16px;border-radius:22px;border:1px solid color-mix(in srgb,var(--ac) 35%,var(--hair));background:var(--card);color:var(--tx);text-align:right;font:inherit}
.iq3Cta .i3{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--ac) 16%,var(--card))}
.iq3Cta .i3 svg{width:22px;height:22px;fill:none;stroke:var(--ac);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.iq3Cta .t3{flex:1;min-width:0}.iq3Cta b{display:block;font:700 16px var(--fd)}.iq3Cta small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}
.iq3Cta em{font-style:normal;font:700 17px var(--fd);color:var(--ac)}
`;document.head.appendChild(st2);})();
window.iqRender=function(totalUnits,uid){try{ORDER.forEach(function(x,i){setTimeout(function(){phLoad(x)},400*i)});}catch(e){}var u=uid||"";if(u!==st.uid){st.uid=u;cloudOK=false;pulling=0;load();cloudPull(u);}else if(u&&!cloudOK)cloudPull(u);st.earned=(totalUnits||0)*25;render();};
window.iqWallet=function(){return wallet()};
setTimeout(function(){tSync().then(function(){Object.keys(st.w).forEach(function(k){st.w[k].j.forEach(function(j){jobNotify(k,j)})});})},4000);
window.iqHM=hm;
})();
