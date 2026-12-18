/* دفتر المهام — ثيمات + مهام يومية + تنزيل PDF */
(function(){
var $=function(i){return document.getElementById(i)};
var TH={
 classic:{n:"كلاسيكي",paper:"#FFFDF5",line:"#C9DDF2",margin:"#F2A0A0",ink:"#1F2A44",ac:"#2A5DB0",sub:"#7A869E"},
 rose:{n:"وردي",paper:"#FFF1F6",line:"#F7C6D9",margin:"#F06292",ink:"#5A2340",ac:"#E2477E",sub:"#B07A93",deco:"rose"},
 night:{n:"ليلي",paper:"#101A3A",line:"rgba(255,255,255,.09)",margin:"#F4D47C",ink:"#F2F3FF",ac:"#F4D47C",sub:"#9AA3D0",deco:"stars"},
 kraft:{n:"كرافت",paper:"#E9D5B2",line:"#CDB38A",margin:"#A0522D",ink:"#3E2C16",ac:"#8B4513",sub:"#7D6343"},
 grid:{n:"مربعات",paper:"#FFFFFF",line:"#E3E8EF",margin:"#2A7DE1",ink:"#1B2230",ac:"#2A7DE1",sub:"#7B8594",grid:1},
 mint:{n:"نعناعي",paper:"#EFFBF5",line:"#BFE8D3",margin:"#2BA57F",ink:"#12442F",ac:"#1E8A6A",sub:"#5E8F79",deco:"leaf"}
};
var K="basma_nb", D;
function load(){try{D=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){D={}} D.theme=D.theme||"classic"; D.days=D.days||{};}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
function key(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function fromKey(k){var p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function nice(d){try{return d.toLocaleDateString("ar-IQ-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}catch(e){return key(d)}}
var cur=new Date(); load();
function day(k){return D.days[k]||(D.days[k]={t:[],n:""})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- الواجهة ---------- */
var box=document.createElement("div"); box.id="nbBox";
box.innerHTML='<div class="nbBar"><button type="button" id="nbIdxB">📚 كل الصفحات</button><button type="button" id="nbThB">🎨 ثيم الدفتر</button></div>'+
 '<div class="nbTh hide" id="nbTh"></div>'+
 '<div id="nbIdx" class="hide"><div class="nbCover" id="nbCover"><small>دفتر المهام</small><b>دفتري</b><span id="nbCnt"></span></div><button type="button" class="btn" id="nbNew">＋ صفحة اليوم</button><div id="nbPages"></div></div>'+
 '<div id="nbEd"><div class="nbNav"><button type="button" id="nbPrev" aria-label="اليوم السابق">›</button><div><b id="nbDate"></b><button type="button" id="nbToday">اليوم</button></div><button type="button" id="nbNext" aria-label="اليوم التالي">‹</button></div>'+
 '<div class="nbPaper" id="nbPaper"><div class="nbHead"><span id="nbStat"></span></div><div id="nbList"></div>'+
 '<div class="nbAdd"><input id="nbIn" maxlength="120" placeholder="اكتب مهمة جديدة…"><button type="button" id="nbAddB" aria-label="إضافة">＋</button></div>'+
 '<div class="nbNotesL">ملاحظات اليوم</div><textarea id="nbNotes" rows="3" maxlength="600" placeholder="اكتب ملاحظاتك هنا…"></textarea></div></div>'+
 '<div class="nbPdf"><select id="nbRange"><option value="d">هذي الصفحة</option><option value="w">آخر ٧ أيام</option><option value="a">كل الصفحات</option></select><button type="button" class="btn" id="nbPdfB">⬇️ تنزيل PDF</button></div>'+
 '<div class="hint" id="nbMsg" style="text-align:center"></div>';
var host=document.querySelector(".below")||document.body; host.appendChild(box);

function applyTh(){var t=TH[D.theme]||TH.classic,p=$("nbPaper");
 p.style.setProperty("--np",t.paper);p.style.setProperty("--nl",t.line);p.style.setProperty("--nm",t.margin);p.style.setProperty("--ni",t.ink);p.style.setProperty("--na",t.ac);p.style.setProperty("--ns",t.sub);
 p.className="nbPaper"+(t.grid?" g":"")+(t.deco?" d-"+t.deco:"");var cv=$("nbCover");cv.style.background="linear-gradient(135deg,"+t.ac+","+t.margin+")";cv.className="nbCover"+(t.deco?" d-"+t.deco:"");
 $("nbTh").innerHTML=Object.keys(TH).map(function(k){var x=TH[k];return '<button type="button" data-k="'+k+'" class="'+(k===D.theme?"on":"")+'"><i style="background:'+x.paper+';box-shadow:inset 0 -6px 0 '+x.margin+',inset 0 0 0 1px rgba(0,0,0,.08)"></i>'+x.n+'</button>'}).join("");
 $("nbTh").querySelectorAll("button").forEach(function(b){b.onclick=function(){D.theme=b.dataset.k;save();applyTh();$("nbMsg").textContent="🎨 تغيّر ثيم الدفتر: "+TH[b.dataset.k].n;}});}
function render(){var k=key(cur),d=day(k),today=key(new Date())===k;
 $("nbDate").textContent=nice(cur); $("nbToday").style.visibility=today?"hidden":"visible";
 var done=d.t.filter(function(x){return x.d}).length; $("nbStat").textContent=d.t.length?("✓ "+done+" من "+d.t.length+" مهام"):"ما عندك مهام لهذا اليوم";
 $("nbList").innerHTML=d.t.map(function(x,i){return '<div class="nbRow'+(x.d?" dn":"")+'"><button type="button" class="nbCk" data-i="'+i+'" aria-label="تم"></button><span>'+esc(x.x)+'</span><button type="button" class="nbDel" data-i="'+i+'" aria-label="حذف">×</button></div>'}).join("");
 $("nbList").querySelectorAll(".nbCk").forEach(function(b){b.onclick=function(){var t=d.t[+b.dataset.i];t.d=!t.d;save();render();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}});
 $("nbList").querySelectorAll(".nbDel").forEach(function(b){b.onclick=function(){d.t.splice(+b.dataset.i,1);save();render();}});
 $("nbNotes").value=d.n||"";}
function pagesList(){return Object.keys(D.days).filter(function(k){var d=D.days[k];return d.t.length||d.n}).sort().reverse();}
function showIdx(){var L=pagesList();$("nbCnt").textContent=L.length?(L.length+(L.length===1?" صفحة":" صفحات")):"ما كو صفحات بعد";
 $("nbPages").innerHTML=L.length?L.map(function(k){var d=D.days[k],dn=d.t.filter(function(x){return x.d}).length,pv=d.t.slice(0,2).map(function(x){return esc(x.x)}).join(" · ")||esc((d.n||"").slice(0,40));
   return '<button type="button" class="nbPg" data-k="'+k+'"><span class="nbPd"><b>'+fromKey(k).getDate()+'</b><small>'+fromKey(k).toLocaleDateString("ar-IQ-u-nu-latn",{month:"short"})+'</small></span><span class="nbPt"><b>'+nice(fromKey(k))+'</b><small>'+pv+'</small></span><em>'+dn+'/'+d.t.length+'</em></button>';}).join(""):'<div class="hint" style="text-align:center;padding:20px">افتح صفحة اليوم واكتب أول مهامك ✍️</div>';
 $("nbPages").querySelectorAll(".nbPg").forEach(function(b){b.onclick=function(){cur=fromKey(b.dataset.k);showEd();}});
 $("nbIdx").classList.remove("hide");$("nbEd").classList.add("hide");$("nbIdxB").textContent="📝 الصفحة";$("nbRange").value="a";window.subOpen&&window.subOpen($("nbIdx"),showEd);}
function showEd(){$("nbIdx").classList.add("hide");$("nbEd").classList.remove("hide");$("nbIdxB").textContent="📚 كل الصفحات";$("nbRange").value="d";render();}
$("nbIdxB").onclick=function(){if($("nbIdx").classList.contains("hide"))showIdx();else showEd();};
$("nbThB").onclick=function(){$("nbTh").classList.toggle("hide");};
$("nbNew").onclick=function(){cur=new Date();showEd();setTimeout(function(){$("nbIn").focus()},50);};
function add(){var v=$("nbIn").value.trim();if(!v)return;day(key(cur)).t.push({x:v,d:false});$("nbIn").value="";save();render();$("nbIn").focus();}
$("nbAddB").onclick=add; $("nbIn").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();add();}});
$("nbNotes").addEventListener("input",function(){day(key(cur)).n=$("nbNotes").value;save();});
$("nbPrev").onclick=function(){cur.setDate(cur.getDate()-1);render();};
$("nbNext").onclick=function(){cur.setDate(cur.getDate()+1);render();};
$("nbToday").onclick=function(){cur=new Date();render();};
applyTh(); render();
window.nbOpen=function(){cur=new Date();load();applyTh();$("nbTh").classList.add("hide");if(pagesList().length)showIdx();else showEd();if(window.bkOpen)window.bkOpen("nbBox","دفتر المهام");};

/* ---------- رسم صفحة على Canvas ---------- */
var PW=1240,PH=1754,LH=74,TOP=330,FONT='"Readex Pro","IBM Plex Sans Arabic",Tahoma,sans-serif';
function wrap(c,txt,max){var w=String(txt).split(/\s+/),L=[],s="";w.forEach(function(x){var t=s?s+" "+x:x;if(c.measureText(t).width>max&&s){L.push(s);s=x;}else s=t;});if(s)L.push(s);return L.length?L:[""];}
function deco(c,t){
 if(t.deco==="stars"){c.fillStyle="#fff";for(var i=0;i<90;i++){c.globalAlpha=.2+Math.random()*.6;c.beginPath();c.arc(Math.random()*PW,Math.random()*PH,Math.random()*2.2+.5,0,6.3);c.fill();}c.globalAlpha=1;
   c.fillStyle="#F4D47C";c.beginPath();c.arc(150,150,60,0,6.3);c.fill();c.fillStyle=t.paper;c.beginPath();c.arc(180,130,55,0,6.3);c.fill();}
 if(t.deco==="rose"){[[PW-90,PH-90,1.3],[90,170,1],[PW-60,140,.8],[110,PH-120,.9]].forEach(function(r){var x=r[0],y=r[1],s=r[2];c.save();c.translate(x,y);c.scale(s,s);
   c.fillStyle="#7CB342";c.beginPath();c.ellipse(34,40,30,12,.6,0,6.3);c.fill();c.beginPath();c.ellipse(-30,42,28,11,-.6,0,6.3);c.fill();
   ["#D63A72","#F06292","#E2477E","#C2185B"].forEach(function(col,i){c.fillStyle=col;c.beginPath();c.arc(0,0,44-i*11,0,6.3);c.fill();});c.restore();});}
 if(t.deco==="leaf"){[[PW-80,120,.5],[80,PH-110,-2.4],[PW-70,PH-140,2.6]].forEach(function(r){c.save();c.translate(r[0],r[1]);c.rotate(r[2]);c.fillStyle="rgba(43,165,127,.55)";for(var i=0;i<5;i++){c.beginPath();c.ellipse(0,-i*34,30,14,.5*(i%2?1:-1),0,6.3);c.fill();}c.strokeStyle="rgba(30,138,106,.7)";c.lineWidth=4;c.beginPath();c.moveTo(0,30);c.lineTo(0,-150);c.stroke();c.restore();});}
}
function page(k,pn,pt){var t=TH[D.theme]||TH.classic,d=day(k),c=document.createElement("canvas");c.width=PW;c.height=PH;var x=c.getContext("2d");
 x.fillStyle=t.paper;x.fillRect(0,0,PW,PH);
 if(t.grid){x.strokeStyle=t.line;x.lineWidth=2;for(var gx=40;gx<PW;gx+=46){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,PH);x.stroke();}for(var gy=40;gy<PH;gy+=46){x.beginPath();x.moveTo(0,gy);x.lineTo(PW,gy);x.stroke();}}
 else{x.strokeStyle=t.line;x.lineWidth=2.5;for(var y=TOP;y<PH-80;y+=LH){x.beginPath();x.moveTo(60,y);x.lineTo(PW-60,y);x.stroke();}}
 deco(x,t);
 x.strokeStyle=t.margin;x.lineWidth=3;x.beginPath();x.moveTo(PW-150,0);x.lineTo(PW-150,PH);x.stroke();
 x.direction="rtl";x.textAlign="right";x.textBaseline="alphabetic";
 x.fillStyle=t.sub;x.font="500 30px "+FONT;x.fillText("دفتر المهام · بصمة",PW-180,110);
 x.fillStyle=t.ink;x.font="800 56px "+FONT;x.fillText(nice(fromKey(k)),PW-180,190);
 var done=d.t.filter(function(z){return z.d}).length;x.fillStyle=t.ac;x.font="600 30px "+FONT;x.fillText(d.t.length?("أنجزت "+done+" من "+d.t.length+" مهام"):"ما كو مهام لهذا اليوم",PW-180,250);
 var y=TOP-18;x.font="500 38px "+FONT;
 d.t.forEach(function(it){var L=wrap(x,it.x,PW-420);
   x.strokeStyle=t.ac;x.lineWidth=4;x.strokeRect(PW-226,y-36,40,40);
   if(it.d){x.strokeStyle=t.ac;x.lineWidth=6;x.beginPath();x.moveTo(PW-218,y-16);x.lineTo(PW-206,y-4);x.lineTo(PW-190,y-30);x.stroke();}
   L.forEach(function(s,j){x.fillStyle=it.d?t.sub:t.ink;x.fillText(s,PW-250,y);if(it.d){var w=x.measureText(s).width;x.strokeStyle=t.sub;x.lineWidth=3;x.beginPath();x.moveTo(PW-250,y-13);x.lineTo(PW-250-w,y-13);x.stroke();}y+=LH;});
 });
 if(d.n){y+=LH*.3;x.fillStyle=t.ac;x.font="700 36px "+FONT;x.fillText("ملاحظات:",PW-180,y);y+=LH;x.fillStyle=t.ink;x.font="400 34px "+FONT;
   String(d.n).split("\n").forEach(function(par){wrap(x,par,PW-360).forEach(function(s){if(y<PH-90){x.fillText(s,PW-180,y);y+=LH;}});});}
 x.textAlign="center";x.fillStyle=t.sub;x.font="400 24px "+FONT;x.fillText(pn+" / "+pt,PW/2,PH-40);
 return c.toDataURL("image/jpeg",.9);}

/* ---------- PDF بسيط من صور JPEG ---------- */
function b64(u){var s=atob(u.split(",")[1]),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}
function pdf(imgs){var enc=new TextEncoder(),parts=[],off=0,xref=[],n=2+imgs.length*3;
 function w(x){var b=typeof x==="string"?enc.encode(x):x;parts.push(b);off+=b.length;}
 function obj(i,body){xref[i]=off;w(i+" 0 obj\n");body();w("\nendobj\n");}
 w("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
 var kids=imgs.map(function(_,i){return (3+i*3)+" 0 R"}).join(" ");
 obj(1,function(){w("<< /Type /Catalog /Pages 2 0 R >>")});
 obj(2,function(){w("<< /Type /Pages /Kids ["+kids+"] /Count "+imgs.length+" >>")});
 imgs.forEach(function(im,i){var p=3+i*3,cs=p+1,ix=p+2,data=b64(im),c="q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
  obj(p,function(){w("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 "+ix+" 0 R >> >> /Contents "+cs+" 0 R >>")});
  obj(cs,function(){w("<< /Length "+c.length+" >>\nstream\n"+c+"\nendstream")});
  obj(ix,function(){w("<< /Type /XObject /Subtype /Image /Width "+PW+" /Height "+PH+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+data.length+" >>\nstream\n");w(data);w("\nendstream")});});
 var xo=off;w("xref\n0 "+(n+1)+"\n0000000000 65535 f \n");for(var i=1;i<=n;i++)w(("000000000"+xref[i]).slice(-10)+" 00000 n \n");
 w("trailer\n<< /Size "+(n+1)+" /Root 1 0 R >>\nstartxref\n"+xo+"\n%%EOF");
 return new Blob(parts,{type:"application/pdf"});}
/* أدوات مشتركة لدفتر الأخطاء */
async function saveBlob(blob,name,msg,title){
  var file=null;try{file=new File([blob],name,{type:"application/pdf"})}catch(e){}
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&/Android|iPhone|iPad/i.test(navigator.userAgent)){try{await navigator.share({files:[file],title:title||name});return "ok";}catch(e){if(e&&e.name==="AbortError")return "abort";}}
  var u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);return "dl";}
window.nbKit={pdf:pdf,TH:TH,deco:deco,wrap:wrap,PW:PW,PH:PH,FONT:FONT,save:saveBlob,theme:function(){load();return D.theme},setTheme:function(k){load();D.theme=k;save();try{applyTh()}catch(e){}}};
window.nbPdfBlob=function(keys){return pdf(keys.map(function(k,i){return page(k,i+1,keys.length)}));};

$("nbPdfB").onclick=async function(){var r=$("nbRange").value,keys=[];
 if(r==="d")keys=[key(cur)];
 else if(r==="w"){for(var i=6;i>=0;i--){var d=new Date(cur);d.setDate(d.getDate()-i);var k=key(d);if(D.days[k]&&(D.days[k].t.length||D.days[k].n))keys.push(k);}if(!keys.length)keys=[key(cur)];}
 else{keys=pagesList().reverse();if(!keys.length)keys=[key(cur)];}
 $("nbMsg").textContent="⏳ جاري تجهيز الملف…";
 try{if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  var blob=window.nbPdfBlob(keys),name="دفتر-المهام-"+keys[keys.length-1]+".pdf",file=null;
  try{file=new File([blob],name,{type:"application/pdf"})}catch(e){}
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&/Android|iPhone|iPad/i.test(navigator.userAgent)){try{await navigator.share({files:[file],title:"دفتر المهام"});$("nbMsg").textContent="✅ جاهز";return;}catch(e){if(e&&e.name==="AbortError"){$("nbMsg").textContent="";return;}}}
  var u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);
  $("nbMsg").textContent="✅ نزل الملف ("+keys.length+(keys.length===1?" صفحة)":" صفحات)");
 }catch(e){$("nbMsg").textContent="❌ ما گدرت أسوي الملف: "+(e.message||e);}
};
})();
