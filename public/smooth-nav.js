(function(){
  if (window.__smoothNavInit) return; window.__smoothNavInit = true;
  const css = `
  html, body{ height:auto }
  body{ opacity:0; transition:opacity .28s ease; }
  body.sn-ready{ opacity:1 }
  body.sn-out{ opacity:0 }
  @media (prefers-reduced-motion: reduce){
    body{ transition:none !important; opacity:1 !important }
    body.sn-out{ opacity:1 !important }
  }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function sameOrigin(href){
    try{ const u = new URL(href, location.href); return u.origin === location.origin; }catch(e){ return false }
  }
  function shouldIntercept(a){
    if (!a || a.target === '_blank') return false;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
    return sameOrigin(href);
  }

  function fadeNavigate(url){
    if (document.body.classList.contains('sn-out')) { location.href = url; return; }
    document.body.classList.add('sn-out');
    const to = setTimeout(()=>{ location.href = url; }, 280);
    // If transitionend fires early/late, still navigate
    document.body.addEventListener('transitionend', function onEnd(e){
      if (e.target !== document.body) return; document.body.removeEventListener('transitionend', onEnd); clearTimeout(to); location.href = url;
    });
  }

  // Intercept clicks on internal links
  document.addEventListener('click', function(e){
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!shouldIntercept(a)) return;
    e.preventDefault();
    fadeNavigate(a.href);
  }, true);

  // On load, fade in
  requestAnimationFrame(()=>{ document.body.classList.add('sn-ready'); });
})();
