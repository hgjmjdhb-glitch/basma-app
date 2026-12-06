/* دفتر الأخطاء — كل سؤال يغلط بيه الطالب ينحفظ هنا تلقائياً (من الاختبارات وتحدي الأستاذ)،
   ويگدر يضيف أخطاءه بيده، يراجعها، يختبر نفسه بيها، وينزّلها PDF بنفس ثيم دفتر المهام. */
(function(){
var $=function(i){return document.getElementById(i)};
var K="basma_el", D;
function load(){try{D=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){D={}} D.it=D.it||[]; D.f=D.f||"all"; D.tab=D.tab||"r";}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(t){return String(t||"").replace(/[ً-ْـ\s]+/g," ").trim();}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}
function niceD(ts){try{return new Date(ts).toLocaleDateString("ar-IQ",{day:"numeric",month:"short"})}catch(e){return ""}}
var SH={"الأحياء":"🧬","الكيمياء":"⚗️","الفيزياء":"🧲","الرياضيات":"📐","اللغة العربية":"📖","التربية الإسلامية":"🕌","اللغة الإنكليزية":"🔤","اللغة الانكليزية":"🔤"};
function ic(s){for(var k in SH)if(String(s).indexOf(k.replace("ال",""))>=0)return SH[k];return "📘";}
load();

/* ---------- التسجيل التلقائي (يستدعيه محرك الاختبارات) ---------- */
window.elAns=function(q,ok,info){
  try{ if(!q||!q.q) return; load();
    var key=norm(q.q), it=null; for(var i=0;i<D.it.length;i++){ if(D.it[i].k===key){ it=D.it[i]; break; } }
    var right=q.o?q.o[q.a]:(info&&info.ok)||"";
    if(!ok){
      if(it){ it.x=(it.x||1)+1; it.m=false; it.c=0; it.my=info&&info.my||it.my; it.t=Date.now(); }
      else { D.it.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),k:key,sub:(info&&info.sub)||"",src:(info&&info.src)||"",q:q.q,my:(info&&info.my)||"",ok:right,e:q.e||"",o:q.o||null,a:q.a,n:"",x:1,c:0,m:false,t:Date.now()}); if(D.it.length>800) D.it.length=800; }
    } else if(it){ it.c=(it.c||0)+1; if(it.c>=2&&!it.m){ it.m=true; it.mt=Date.now(); } }
    save(); badge();
  }catch(e){}
};
function badge(){var b=$("elCntB");if(!b)return;var n=D.it.filter(function(x){return !x.m}).length;b.textContent=n?ar(n):"";b.style.display=n?"":"none";}

/* ---------- الواجهة ---------- */
var box=document.createElement("div"); box.id="elBox";
box.innerHTML='<div class="nbBar"><button type="button" id="elAddB">＋ أضيف غلطة</button><button type="button" id="elThB">🎨 ثيم الدفتر</button></div>'+
 '<div class="nbTh hide" id="elTh"></div>'+
 '<div class="nbCover elCov" id="elCover"><small>دفتر الأخطاء</small><b>أخطائي</b><span id="elSum"></span></div>'+
 '<button type="button" class="btn" id="elQz">⚡ اختبرني بأخطائي</button>'+
 '<div class="elTabs"><button type="button" data-t="r" id="elT1">لازم أراجعها</button><button type="button" data-t="m" id="elT2">اتقنتها ✓</button></div>'+
 '<div class="elFs" id="elFs"></div>'+
 '<div class="elForm hide" id="elForm"><b>أضيف غلطة من دفتري أو الامتحان</b>'+
 '<select id="elFSub"></select><textarea id="elFQ" rows="2" maxlength="400" placeholder="السؤال…"></textarea>'+
 '<input id="elFMy" maxlength="200" placeholder="جوابي الغلط (اختياري)"><textarea id="elFOk" rows="2" maxlength="500" placeholder="الجواب الصحيح…"></textarea>'+
 '<input id="elFN" maxlength="200" placeholder="ليش غلطت؟ (ملاحظة لنفسك)"><div class="elFA"><button type="button" class="btn" id="elFSave">حفظ بالدفتر</button><button type="button" class="elGh" id="elFX">إلغاء</button></div></div>'+
 '<div class="nbPaper elPaper" id="elPaper"><div id="elList"></div></div>'+
 '<div class="nbPdf"><select id="elRange"><option value="r">اللي لازم أراجعها</option><option value="f">المادة المختارة</option><option value="a">كل الأخطاء</option></select><button type="button" class="btn" id="elPdfB">⬇️ تنزيل PDF</button></div>'+
 '<div class="hint" id="elMsg" style="text-align:center"></div>';
var host=document.querySelector(".below")||document.body; host.appendChild(box);

function kit(){return window.nbKit;}
function applyTh(){var K2=kit(); if(!K2) return; var TH=K2.TH, t=TH[K2.theme()]||TH.classic, p=$("elPaper");
 p.style.setProperty("--np",t.paper);p.style.setProperty("--nl",t.line);p.style.setProperty("--nm",t.margin);p.style.setProperty("--ni",t.ink);p.style.setProperty("--na",t.ac);p.style.setProperty("--ns",t.sub);
 p.className="nbPaper elPaper"+(t.grid?" g":"")+(t.deco?" d-"+t.deco:"");
 var cv=$("elCover"); cv.style.background="linear-gradient(135deg,#C62828,"+t.margin+")";
 $("elTh").innerHTML=Object.keys(TH).map(function(k){var x=TH[k];return '<button type="button" data-k="'+k+'" class="'+(k===K2.theme()?"on":"")+'"><i style="background:'+x.paper+';box-shadow:inset 0 -6px 0 '+x.margin+',inset 0 0 0 1px rgba(0,0,0,.08)"></i>'+x.n+'</button>'}).join("");
 $("elTh").querySelectorAll("button").forEach(function(b){b.onclick=function(){K2.setTheme(b.dataset.k);applyTh();$("elMsg").textContent="🎨 تغيّر ثيم الدفتر: "+TH[b.dataset.k].n;}});}
function subs(){var s={};D.it.forEach(function(x){if(x.sub)s[x.sub]=(s[x.sub]||0)+1;});return Object.keys(s);}
function shown(){return D.it.filter(function(x){return (D.tab==="m")===!!x.m && (D.f==="all"||x.sub===D.f);});}
function render(){load();
 var rv=D.it.filter(function(x){return !x.m}).length, mm=D.it.length-rv;
 $("elSum").textContent=D.it.length?(ar(rv)+" لازم أراجعها · "+ar(mm)+" اتقنتها"):"ما عندك أخطاء بعد 👌";
 $("elT1").className=D.tab==="r"?"on":""; $("elT2").className=D.tab==="m"?"on":"";
 $("elT1").textContent="لازم أراجعها ("+ar(rv)+")"; $("elT2").textContent="اتقنتها ✓ ("+ar(mm)+")";
 var S=subs(); if(D.f!=="all"&&S.indexOf(D.f)<0) D.f="all";
 $("elFs").innerHTML=['all'].concat(S).map(function(s){return '<button type="button" data-s="'+esc(s)+'" class="'+(D.f===s?"on":"")+'">'+(s==="all"?"الكل":ic(s)+" "+esc(s))+'</button>';}).join("");
 $("elFs").style.display=S.length>1?"":"none";
 $("elFs").querySelectorAll("button").forEach(function(b){b.onclick=function(){D.f=b.dataset.s;save();render();}});
 var L=shown(), mcq=D.it.filter(function(x){return !x.m&&x.o&&x.o.length>1&&(D.f==="all"||x.sub===D.f)}).length;
 $("elQz").textContent=mcq?"⚡ اختبرني بأخطائي ("+ar(mcq)+" سؤال)":"⚡ اختبرني بأخطائي";
 $("elQz").disabled=!mcq;
 $("elList").innerHTML=L.length?L.map(function(x){
   return '<div class="elE'+(x.m?" ms":"")+'" data-id="'+x.id+'"><div class="elH"><span>'+ic(x.sub)+' '+esc(x.sub||"عام")+(x.src?' · '+esc(x.src):'')+'</span><em>'+(x.x>1?'غلطت '+ar(x.x)+' مرات · ':'')+niceD(x.t)+'</em></div>'+
     '<div class="elQ">'+esc(x.q)+'</div>'+
     (x.my?'<div class="elMy"><i>✗</i><span>'+esc(x.my)+'</span></div>':'')+
     '<div class="elOk"><i>✓</i><span>'+esc(x.ok)+'</span></div>'+
     (x.e?'<div class="elEx">💡 '+esc(x.e)+'</div>':'')+
     '<input class="elN" maxlength="200" placeholder="✍️ ليش غلطت؟ اكتب ملاحظة لنفسك" value="'+esc(x.n||"")+'">'+
     '<div class="elAct"><button type="button" class="elM">'+(x.m?"↺ رجّعها للمراجعة":"✓ فهمتها")+'</button><button type="button" class="elD" aria-label="حذف">🗑</button></div></div>';
 }).join(""):'<div class="elEmpty">'+(D.tab==="m"?"لما تفهم غلطة دوس «فهمتها»، أو جاوبها صح مرتين بالاختبار، وتنتقل هنا 🏆":"أي سؤال تغلط بيه بالاختبارات ينحفظ هنا تلقائياً، حتى تراجعه وما تعيد نفس الغلط ✍️")+'</div>';
 $("elList").querySelectorAll(".elE").forEach(function(c){var id=c.dataset.id,x=D.it.find(function(z){return z.id===id});
   c.querySelector(".elM").onclick=function(){x.m=!x.m;x.c=0;if(x.m)x.mt=Date.now();save();render();badge();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
   c.querySelector(".elD").onclick=function(){D.it=D.it.filter(function(z){return z.id!==id});save();render();badge();};
   c.querySelector(".elN").oninput=function(e){x.n=e.target.value;save();};});
 badge();}
document.querySelectorAll("#elBox .elTabs button").forEach(function(b){b.onclick=function(){D.tab=b.dataset.t;save();render();}});
$("elThB").onclick=function(){$("elTh").classList.toggle("hide");};
$("elAddB").onclick=function(){var f=$("elForm");f.classList.toggle("hide");
  var all=["الأحياء","الكيمياء","الفيزياء","الرياضيات","اللغة العربية","التربية الإسلامية","اللغة الإنكليزية"];
  subs().forEach(function(s){if(all.indexOf(s)<0)all.push(s)});
  $("elFSub").innerHTML=all.map(function(s){return '<option'+(s===D.f?' selected':'')+'>'+esc(s)+'</option>'}).join("");
  if(!f.classList.contains("hide"))setTimeout(function(){$("elFQ").focus()},50);};
$("elFX").onclick=function(){$("elForm").classList.add("hide");};
$("elFSave").onclick=function(){var q=$("elFQ").value.trim(),ok=$("elFOk").value.trim();
  if(!q||!ok){$("elMsg").textContent="اكتب السؤال والجواب الصحيح";return;}
  load(); D.it.unshift({id:Date.now().toString(36),k:norm(q),sub:$("elFSub").value,src:"أضفتها بيدي",q:q,my:$("elFMy").value.trim(),ok:ok,e:"",o:null,n:$("elFN").value.trim(),x:1,c:0,m:false,t:Date.now()});
  save(); ["elFQ","elFMy","elFOk","elFN"].forEach(function(i){$(i).value=""}); $("elForm").classList.add("hide"); D.tab="r"; save(); render(); $("elMsg").textContent="✅ انحفظت بالدفتر";};
$("elQz").onclick=function(){var L=D.it.filter(function(x){return !x.m&&x.o&&x.o.length>1&&(D.f==="all"||x.sub===D.f)});
  if(!L.length)return; var qs=L.map(function(x){return {q:x.q,o:x.o,a:x.a,e:x.e,_sub:x.sub}});
  if(window.qzExt) window.qzExt("اختبار أخطائي"+(D.f!=="all"?" · "+D.f:""), qs); };

/* ---------- PDF (نفس ثيم دفتر المهام) ---------- */
function pages(list){var K2=kit(),TH=K2.TH,t=TH[K2.theme()]||TH.classic,PW=K2.PW,PH=K2.PH,F=K2.FONT,out=[],c,x,y,pn=0;
 function newPage(){pn++;c=document.createElement("canvas");c.width=PW;c.height=PH;x=c.getContext("2d");
   x.fillStyle=t.paper;x.fillRect(0,0,PW,PH);
   if(t.grid){x.strokeStyle=t.line;x.lineWidth=2;for(var gx=40;gx<PW;gx+=46){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,PH);x.stroke();}for(var gy=40;gy<PH;gy+=46){x.beginPath();x.moveTo(0,gy);x.lineTo(PW,gy);x.stroke();}}
   else{x.strokeStyle=t.line;x.lineWidth=2.5;for(var ly=290;ly<PH-80;ly+=62){x.beginPath();x.moveTo(60,ly);x.lineTo(PW-60,ly);x.stroke();}}
   K2.deco(x,t); x.strokeStyle=t.margin;x.lineWidth=3;x.beginPath();x.moveTo(PW-150,0);x.lineTo(PW-150,PH);x.stroke();
   x.direction="rtl";x.textAlign="right";x.textBaseline="alphabetic";
   x.fillStyle=t.sub;x.font="500 30px "+F;x.fillText("دفتر الأخطاء · بصمة السادس",PW-180,100);
   x.fillStyle="#C62828";x.font="800 56px "+F;x.fillText("أخطائي"+(pn>1?"":" — "+ar(list.length)+" غلطة"),PW-180,180);
   x.fillStyle=t.ac;x.font="600 28px "+F;x.fillText(new Date().toLocaleDateString("ar-IQ",{day:"numeric",month:"long",year:"numeric"}),PW-180,235);
   y=300;}
 function flush(){if(c){x.textAlign="center";x.fillStyle=t.sub;x.font="400 24px "+F;x.fillText(String(pn),PW/2,PH-40);out.push(c.toDataURL("image/jpeg",.9));}}
 function lines(txt,font,max){x.font=font;return K2.wrap(x,txt,max);}
 newPage();
 list.forEach(function(it,i){
   var W=PW-380, Lq=lines((i+1)+") "+it.q,"700 34px "+F,W), Lm=it.my?lines("✗ جوابي: "+it.my,"500 30px "+F,W):[], Lo=lines("✓ الصحيح: "+it.ok,"600 30px "+F,W), Ln=it.n?lines("✍️ "+it.n,"500 28px "+F,W):[];
   var need=(Lq.length+Lm.length+Lo.length+Ln.length)*52+70;
   if(y+need>PH-90){flush();newPage();}
   x.fillStyle=t.sub;x.font="600 24px "+F;x.textAlign="right";x.fillText(ic(it.sub)+" "+(it.sub||"عام")+(it.src?" · "+it.src:""),PW-200,y);y+=44;
   x.fillStyle=t.ink;x.font="700 34px "+F;Lq.forEach(function(s){x.fillText(s,PW-200,y);y+=52;});
   x.fillStyle="#C62828";x.font="500 30px "+F;Lm.forEach(function(s){x.fillText(s,PW-200,y);var w=x.measureText(s).width;x.strokeStyle="rgba(198,40,40,.5)";x.lineWidth=2;x.beginPath();x.moveTo(PW-330,y-11);x.lineTo(PW-200-w,y-11);x.stroke();y+=52;});
   x.fillStyle="#1E8A50";x.font="600 30px "+F;Lo.forEach(function(s){x.fillText(s,PW-200,y);y+=52;});
   x.fillStyle=t.ac;x.font="500 28px "+F;Ln.forEach(function(s){x.fillText(s,PW-200,y);y+=52;});
   y+=26;});
 flush(); return out;}
$("elPdfB").onclick=async function(){var K2=kit(); if(!K2){$("elMsg").textContent="حدّث الصفحة وحاول مرة ثانية";return;}
 var r=$("elRange").value, L=r==="a"?D.it.slice():r==="f"?D.it.filter(function(x){return D.f==="all"||x.sub===D.f}):D.it.filter(function(x){return !x.m});
 if(!L.length){$("elMsg").textContent="ما كو أخطاء بهذا الاختيار";return;}
 $("elMsg").textContent="⏳ جاري تجهيز الملف…";
 try{if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  var blob=K2.pdf(pages(L)), st=await K2.save(blob,"دفتر-الأخطاء.pdf",null,"دفتر الأخطاء");
  $("elMsg").textContent=st==="abort"?"":"✅ نزل الملف ("+ar(L.length)+" غلطة)";
 }catch(e){$("elMsg").textContent="❌ ما گدرت أسوي الملف: "+(e.message||e);}};
window.elOpen=function(){load();applyTh();$("elTh").classList.add("hide");$("elForm").classList.add("hide");$("elMsg").textContent="";render();if(window.bkOpen)window.bkOpen("elBox","دفتر الأخطاء");};
setTimeout(badge,500);
})();
