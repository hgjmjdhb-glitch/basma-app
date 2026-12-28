/* v559: وضع سلس — يشيل الضلال الخارجية والضبابية (blur) من كل التطبيق حتى يصير أخف وأسرع.
   الحدود الذهبية اللي مسوية بـ inset تبقى، حتى ما يختفي تحديد الأزرار المختارة. */
(function(){
  const splitTop = v => { const out=[]; let d=0, cur=""; for (const ch of v) { if (ch==="(") d++; else if (ch===")") d--; if (ch==="," && !d) { out.push(cur); cur=""; } else cur+=ch; } if (cur.trim()) out.push(cur); return out; };
  const fixShadow = v => { if (!v || v==="none") return null; const keep = splitTop(v).filter(p => /inset/.test(p)); return keep.length ? keep.join(",") : "none"; };
  const fixFilter = v => { if (!v || v==="none" || !/blur\(|drop-shadow\(/.test(v)) return null; const r = v.replace(/(blur|drop-shadow)\((?:[^()]|\([^()]*\))*\)/g, "").trim(); return r || "none"; };
  function fixStyle(s){ try {
    if (s.boxShadow) { const n = fixShadow(s.boxShadow); if (n !== null && n !== s.boxShadow) s.setProperty("box-shadow", n, s.getPropertyPriority("box-shadow")); }
    if (s.textShadow && s.textShadow !== "none") s.setProperty("text-shadow", "none", s.getPropertyPriority("text-shadow"));
    if (s.filter) { const n = fixFilter(s.filter); if (n !== null) s.setProperty("filter", n, s.getPropertyPriority("filter")); }
    const bf = s.getPropertyValue("backdrop-filter") || s.getPropertyValue("-webkit-backdrop-filter");
    if (bf && bf !== "none") { s.setProperty("backdrop-filter", "none", "important"); s.setProperty("-webkit-backdrop-filter", "none", "important"); }
  } catch(e){} }
  function walk(rules){ if (!rules) return; for (const r of rules) { try { if (r.style) fixStyle(r.style); if (r.cssRules) walk(r.cssRules); } catch(e){} } }
  const done = new WeakSet();
  function sheet(sh){ try { if (!sh || done.has(sh)) return; const rs = sh.cssRules; done.add(sh); walk(rs); } catch(e){} }
  function all(){ for (const sh of document.styleSheets) sheet(sh); }
  /* ستايلات تنضاف بعدين (من وحدات التطبيق) أو يتغير محتواها */
  function onNode(n){ if (n && (n.tagName === "STYLE" || n.tagName === "LINK")) { const go = () => { try { done.delete(n.sheet); } catch(e){} sheet(n.sheet); }; if (n.tagName === "LINK") n.addEventListener("load", go); go(); } }
  const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === "childList") { m.addedNodes.forEach(n => { onNode(n); if (n.querySelectorAll) n.querySelectorAll("style").forEach(onNode); if (n.nodeType === 1 && n.style && (n.style.boxShadow || n.style.filter || n.style.backdropFilter)) fixStyle(n.style); }); if (m.target && m.target.tagName === "STYLE") onNode(m.target); } else if (m.type === "attributes" && m.target.style) fixStyle(m.target.style); } });
  const start = () => { all(); mo.observe(document.documentElement, { childList: true, subtree: true, characterData: false }); };
  /* أمان إضافي: أي backdrop-filter أو text-shadow ينحط بعدين */
  const st = document.createElement("style"); st.textContent = "html body *,html body *::before,html body *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;text-shadow:none!important}"; (document.head || document.documentElement).appendChild(st);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  setTimeout(all, 1500); setTimeout(all, 5000);
})();
