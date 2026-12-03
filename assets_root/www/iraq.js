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
var st={uid:"",earned:0,cur:"ur",b:{},sel:null};
function key(){return "basma_iq_"+(st.uid||"x")}
function load(){try{var o=JSON.parse(localStorage.getItem(key())||"{}");st.cur=o.cur||"ur";st.b=o.b||{};}catch(e){st.b={};}}
function save(){try{localStorage.setItem(key(),JSON.stringify({cur:st.cur,b:st.b}))}catch(e){}}
function built(k){return st.b[k]||[]}
function spent(){var m=0;ORDER.forEach(function(k){built(k).forEach(function(id){var p=C[k].parts.find(function(x){return x[0]===id});if(p)m+=p[2]*60;});});return m;}
function wallet(){return Math.max(0,st.earned-spent())}
function hm(m){m=Math.round(m);var h=Math.floor(m/60),r=m%60;return h?(r?h+"س "+r+"د":h+"س"):r+"د";}
function pct(k){var b=built(k);return C[k].parts.reduce(function(a,x){return a+(b.indexOf(x[0])>=0?x[2]:0)},0);}

function scene(k,id,fresh,mini){var c=C[k],b=built(k),p="iq"+id+k,o='<svg viewBox="0 0 400 250" class="iqSvg" preserveAspectRatio="xMidYMid slice">'+defs(p)+base(p);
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
function render(){var T=document.getElementById("cityT"),P=document.getElementById("cityP");if(!T)return;
 var k=st.cur,c=C[k],b=built(k),w=wallet(),pc=pct(k);
 var h='<div class="iqW"><div><small>مخزون ساعاتك</small><b>'+hm(w)+'</b><span>كل دقيقة تدرسها تنضاف هنا · درست '+hm(st.earned)+' · صرفت '+hm(spent())+'</span></div><i>⏳</i></div>';
 h+='<div class="iqTabs">'+ORDER.map(function(x,i){var q=pct(x),sec=i===0?'<span class="iqSecL">🇮🇶 العراق</span>':(x==="paris"?'<span class="iqSecL">🌍 العالم</span>':'');return sec+'<button type="button" data-c="'+x+'" class="'+(x===k?"on":"")+'">'+(photo(x,q,null,true)||scene(x,"t",null,true))+(C[x].city?'<em>'+C[x].city+'</em>':'')+'<b>'+C[x].n+'</b><small>'+(q>=100?"✓ اكتملت":q+"%")+'</small></button>'}).join("")+'</div>';
 h+='<div class="iqCard"><div class="iqHead"><div><b>'+(c.city?c.city+' · ':'')+c.n+'</b><small>'+c.era+'</small></div><em>'+pc+' / 100 س</em></div>';
 phLoad(k);var phH=photo(k,pc,st.fresh);
 h+='<div class="iqStage'+(phH?' hasPh':'')+'" id="iqStage">'+(phH||scene(k,"m",st.fresh))+(pc>=100?'<div class="iqDone">🎉 اكتمل '+c.n+'!</div>':'')+'</div>';
 h+='<div class="iqBar"><i style="width:'+pc+'%"></i></div><p class="iqInfo">📜 '+c.info+'</p></div>';
 h+='<div class="iqSec">الأجزاء — اختار شنو تبني</div><div class="iqParts">'+c.parts.map(function(x){var on=b.indexOf(x[0])>=0,can=w>=x[2]*60;
   return '<button type="button" class="iqPt'+(on?" done":"")+(!on&&!can?" lock":"")+'" data-b="'+x[0]+'"><span class="nm">'+x[1]+'</span><span class="cs">'+(on?"✓ مبني":"⏳ "+x[2]+" س")+'</span>'+(!on?'<span class="go">'+(can?"ابنِ":"تحتاج "+hm(x[2]*60-w))+'</span>':'')+'</button>'}).join("")+'</div>';
 T.innerHTML=h; st.fresh=null;
 T.querySelectorAll("[data-c]").forEach(function(btn){btn.onclick=function(){st.cur=btn.dataset.c;st.sel=null;save();render();}});
 T.querySelectorAll("[data-b]").forEach(function(btn){btn.onclick=function(){var id=btn.dataset.b,x=c.parts.find(function(z){return z[0]===id});if(!x)return;
   if(b.indexOf(id)>=0){st.sel=id;render();setTimeout(function(){st.sel=null;render();},1200);return;}
   if(wallet()<x[2]*60){st.sel=id;render();setTimeout(function(){st.sel=null;render();},1200);if(window.toast)toast("تحتاج "+hm(x[2]*60-wallet())+" دراسة بعد حتى تبني «"+x[1]+"»");return;}
   st.prev=pct(k);st.b[k]=b.concat([id]);save();st.fresh=id;render();st.prev=null;try{navigator.vibrate&&navigator.vibrate([20,40,20])}catch(e){}
   var s=document.getElementById("iqStage");if(s)s.scrollIntoView({behavior:"smooth",block:"center"});
   if(pct(k)>=100){if(window.toast)toast("🎉 كملت بناء "+c.n+"!");if(window.confettiFx)confettiFx();}else if(window.toast)toast("🏗️ انبنى: "+x[1]);
 }});
 if(P){var nb=c.parts.filter(function(x){return wallet()>=x[2]*60&&b.indexOf(x[0])<0}).length;
  P.innerHTML='<div class="card iqMini"><h3>🏛️ معالم العراق والعالم <span class="hint">· '+c.n+' '+pc+'%</span></h3><div class="iqStage sm">'+(photo(k,pc,null,true)||scene(k,"p"))+'</div><div class="iqMr"><span>مخزونك: <b>'+hm(w)+'</b>'+(nb?' · تگدر تبني '+nb+' أجزاء':'')+'</span><button type="button" class="btn" id="iqGo">ابنِ هسه</button></div></div>';
  var g=document.getElementById("iqGo");if(g)g.onclick=function(){if(window.bkOpen)window.bkOpen("cityT","معالم العراق والعالم");};}
}
window.iqRender=function(totalUnits,uid){try{ORDER.forEach(function(x,i){setTimeout(function(){phLoad(x)},400*i)});}catch(e){}var u=uid||"";if(u!==st.uid){st.uid=u;load();}st.earned=(totalUnits||0)*25;render();};
window.iqWallet=function(){return wallet()};
window.iqHM=hm;
})();
