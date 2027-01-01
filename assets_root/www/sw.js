const C='basma-pomo-v599';
const A=['./','./index.html','./lite.js','./perf.js','./firebase-config.js','./exams.js','./videos.js','./quiz.js','./quiz_adab.js','./wq_adab.js','./quiz_bio.js','./quiz_bio2.js','./quiz_bio3.js','./wq_bio12.js','./wq_bio34.js','./wq_bio5.js','./vid_bio.js','./quiz_chem1.js','./wq_chem1.js','./quiz_chem2.js','./wq_chem2.js','./quiz_chem3.js','./wq_chem3.js','./quiz_chem4.js','./wq_chem4.js','./quiz_chem5.js','./wq_chem5.js','./quiz_chem6.js','./wq_chem6.js','./quiz_chem7.js','./wq_chem7.js','./mth.js','./fx.js','./nb.js','./el.js','./ytlib.js','./lab.js','./dw.js','./dw_b1.js','./dw_b2.js','./dw_b3.js','./dw_hand.png','./iraq.js','./zig3d.js','./lm3d.js','./cls3d.js','./games.js','./ads.js','./av/b7.webp','./av/b8.webp','./av/b9.webp','./av/b10.webp','./av/g12.webp','./av/g13.webp','./av/g14.webp','./av/b11.webp','./av/g15.webp','./av/g16.webp','./av/b12.webp','./av/b13.webp','./av/b14.webp','./av/g7.webp','./av/g8.webp','./av/g9.webp','./av/g10.webp','./av/g11.webp','./hm.js','./ad_room.webp','./ad_isl.webp','./ad_lab.webp','./ad_adab.webp','./ad_err.webp','./ad_ess.webp','./ad_duel.webp','./cls.js','./lq.js','./league.js','./crs.js','./bt.js','./mil.js','./calm.js','./calm.css','./hm_teacher.webp','./ask_av.webp','./study.js','./isl_tafsir.js','./isl_lessons.js','./isl_ex.js','./adab_lessons.js','./adab_iq.js','./adab_ex.js','./quiz_isl.js','./wq_isl.js','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./nt/badge-96.png','./nt/nb-lessons.jpg','./nt/nb-exams.jpg','./nt/nb-challenge.jpg','./nt/nb-remind.jpg','./nt/nb-general.jpg'];
/* v453: كلاود فلير يحوّل /index.html إلى / ، والاستجابة المحوّلة ما ينفع ترجع لفتح صفحة (Chrome يرفضها ويطلع «تعذّر الوصول»).
   فننظفها قبل التخزين، وفتح الصفحات صار من النت أولاً (ولو النت مقطوع أو بطيء من النسخة المخزّنة). */
const clean=r=>(r&&r.redirected)?new Response(r.body,{status:r.status,statusText:r.statusText,headers:r.headers}):r;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r&&r.ok)return c.put(u,clean(r))}).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function page(r){
  const c=await caches.open(C);
  try{
    const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),5000);
    const x=await fetch(r,{signal:ctl.signal}); clearTimeout(t);
    if(x&&x.ok&&x.type==='basic'&&!x.redirected) c.put('./',x.clone()).catch(()=>{});
    return x;
  }catch(_){
    return clean(await c.match('./'))||clean(await c.match('./index.html'))||Response.error();
  }
}
async function asset(e,r,u){
  const c=await caches.open(C);
  const hit=await c.match(r.url,{ignoreSearch:true});
  const net=fetch(u.href,{cache:'no-cache'}).then(x=>{if(x&&x.status===200&&x.type==='basic')c.put(r.url,clean(x.clone())).catch(()=>{});return x}).catch(()=>null);
  if(hit){e.waitUntil(net);return clean(hit)}
  return (await net)||Response.error();
}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin||u.pathname.includes('/videos/')||r.headers.has('range')||/\/(sw\.js|files\.json)$/.test(u.pathname))return;
  e.respondWith((r.mode==='navigate'?page(r):asset(e,r,u)).catch(()=>fetch(r)));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  if(e.action==='later') return;
  const link=(e.notification.data&&e.notification.data.link)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    const gm=String(link).match(/#go=(.+)$/);
    if(gm){ for(const c of l){ if('focus' in c){ try{ c.postMessage({go:decodeURIComponent(gm[1])}); }catch(x){} return c.focus(); } } }
    if(link) return self.clients.openWindow(link);
    for(const c of l){ if('focus' in c) return c.focus(); }
    return self.clients.openWindow('./index.html');
  }));
});
// إشعار المؤقت الدائم: إذا الطالب سحبه والمؤقت بعده شغّال، يرجع يطلع
self.addEventListener('notificationclose',e=>{
  const n=e.notification, d=n.data||{};
  if(!d.keep||!(d.until>Date.now())) return;
  e.waitUntil(self.registration.showNotification(n.title,{body:n.body,tag:n.tag,data:d,icon:n.icon,badge:n.badge,silent:true,requireInteraction:true,renotify:false,dir:'rtl',lang:'ar',timestamp:d.until}));
});
function nKind(t){
  if(/درس|دروس|فيديو|🎬|📚/.test(t)) return 'lessons';
  if(/اختبار|أسئلة|اسئلة|وزاري|📝/.test(t)) return 'exams';
  if(/تحدي|متصدر|🏆/.test(t)) return 'challenge';
  if(/تذكير|درست|دراسة|ادرس|قربت|⏳|⏰/.test(t)) return 'remind';
  return 'general';
}
self.addEventListener('push',e=>{
  let d={}; try{ d=e.data?e.data.json():{} }catch(x){}
  const n=d.notification||{}, x=d.data||d;
  const raw=n.title||x.title||'بصمة', body=n.body||x.body||'تعال كمل دراستك';
  const title=raw.replace(/^[\p{Extended_Pictographic}️‍\s]+/u,'')||raw;
  const k=nKind(raw+' '+body);
  e.waitUntil(self.registration.showNotification(title,{
    body, icon:'icon-192.png', badge:'nt/badge-96.png', image:'nt/nb-'+k+'.jpg',
    tag:x.tag||'basma', renotify:true, dir:'rtl', lang:'ar', timestamp:Date.now(),
    vibrate:[60,40,60], actions:[{action:'open',title:'افتح'},{action:'later',title:'بعدين'}],
    data:{link:x.link||''}
  }));
});
