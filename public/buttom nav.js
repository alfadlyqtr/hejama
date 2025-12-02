(function(){
  // Config
  const TOP_PX = 0; // stick to very top
  const MAX_W = 760;
  const LINKS = [
    { key: 'home', href: '/', label: 'Home', icon: 'home', i18nKey: 'nav.home' },
    { key: 'about', href: '/about', label: 'About', icon: 'info', i18nKey: 'nav.about' },
    { key: 'services', href: '/services', label: 'Services', icon: 'sparkles', i18nKey: 'nav.services' },
    { key: 'team', href: '/team', label: 'Team', icon: 'users', i18nKey: 'nav.team' },
    { key: 'contact', href: '/contact', label: 'Contact', icon: 'phone', i18nKey: 'nav.contact' }
  ];

  // Create style
  const css = `
  .mobile-header{position:fixed;left:0;right:0;top:auto !important;bottom:${TOP_PX}px !important;z-index:2147483647;display:flex;justify-content:center;pointer-events:auto;transform:translateZ(0);will-change:transform}
  .mobile-header .mh-wrap{width:100%;max-width:${MAX_W}px;display:flex;align-items:center;gap:.75rem;padding:.7rem 1rem;border-radius:9999px;background:linear-gradient(90deg,rgba(139,92,246,.25),rgba(20,184,166,.25)),linear-gradient(135deg,rgba(255,255,255,.98),rgba(255,255,255,.9));border:1px solid rgba(255,255,255,.95);box-shadow:0 -10px 30px rgba(0,0,0,.15),0 -4px 6px rgba(0,0,0,.1),inset 0 1px 0 rgba(255,255,255,.8),inset 0 -1px 0 rgba(0,0,0,.05);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-sizing:border-box;overflow:hidden;margin-bottom:2px;min-height:56px;height:56px}
  .mh-left,.mh-right{flex:0 0 auto;min-width:48px;display:flex;align-items:center;justify-content:center}
  .mh-badge{width:46px;height:46px;border-radius:9999px;background:#000000;border:1px solid rgba(255,255,255,.10);box-shadow:0 10px 22px rgba(0,0,0,.35),0 1px 0 rgba(255,255,255,.08) inset,0 -1px 0 rgba(0,0,0,.25) inset;position:relative;overflow:hidden}
  .mh-badge:before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 55%);mix-blend-mode:screen;pointer-events:none}
  .mh-badge:after{content:"";position:absolute;inset:-2px;border-radius:9999px;box-shadow:0 0 0 2px rgba(255,255,255,.28),0 0 22px rgba(197,160,82,.18),0 0 0 4px rgba(197,160,82,.10) inset;pointer-events:none}
  .mh-badge img{width:100%;height:100%;object-fit:contain;border-radius:9999px;display:block;margin:0;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}
  .mh-right .mh-lang{width:46px;height:46px;padding:0;border-radius:9999px;background:#efe6cf;border:1px solid rgba(0,0,0,.06);box-shadow:0 6px 12px rgba(0,0,0,.08),inset 0 1px 0 rgba(255,255,255,.9);font-weight:800;font-size:1.2rem;color:#2b2b2b;line-height:1;display:flex;align-items:center;justify-content:center}
  .mh-nav{list-style:none;flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:0;margin:0;padding:0}
  .mh-nav li{flex:1 1 0;display:flex;justify-content:center}
  .mh-nav a{display:flex;flex-direction:column;align-items:center;gap:.20rem;color:#334155;font-weight:700;font-size:.78rem;text-decoration:none;padding:.32rem .6rem;border-radius:14px;border:2px solid transparent;transition:box-shadow .15s ease,background .15s ease,color .15s ease,border-color .15s ease}
  .mh-nav a i{width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;opacity:.98}
  .mh-nav a .label{font-size:11px;line-height:1;opacity:.8;text-shadow:0 1px 0 rgba(255,255,255,.85)}
  .mh-nav a:hover{filter:brightness(1.05)}
  /* Active: colored box around icon and text, no raise */
  .mh-nav a[data-active="true"]{background:rgba(255,255,255,.75);border-color:currentColor;box-shadow:inset 0 1px 0 rgba(255,255,255,.95)}
  .mh-nav a[data-active="true"] .label{opacity:1}
  /* Accent colors for all tabs; active adds colored border */
  .mh-nav a[data-key="home"]{color:#0f172a}
  .mh-nav a[data-key="services"]{color:#7c3aed}
  .mh-nav a[data-key="team"]{color:#0ea5e9}
  .mh-nav a[data-key="about"]{color:#f59e0b}
  .mh-nav a[data-key="contact"]{color:#10b981}
  /* Mobile tweaks: keep labels visible but compact */
  @media (max-width:420px){
    .mh-nav a .label{display:block; font-size:10px; opacity:.9}
    .mobile-header .mh-wrap{padding:.50rem .66rem}
  }
  body{padding-bottom:calc(${TOP_PX}px + 78px); padding-top:0 !important}
  /* Seamless sections: extend backgrounds by 1px to hide hairline seams between stacked sections */
  main > section{ position:relative }
  main > section::before, main > section::after{ content:""; position:absolute; left:0; right:0; height:1px; background:inherit; pointer-events:none }
  main > section::before{ top:-1px }
  main > section::after{ bottom:-1px }
  /* Remove any default margins that could create visible seams */
  main > section{ margin-top:0; margin-bottom:0 }
  main > section + section{ margin-top:-1px }
  /* Normalize media to avoid fractional gaps */
  video, img, svg{ display:block }
  /* Enlarge gradient backgrounds by 2px vertically and shift up 1px to cover joins */
  [class*="bg-gradient-"], [style*="linear-gradient"], [style*="radial-gradient"]{
    background-repeat:no-repeat !important;
    background-size:100% calc(100% + 2px) !important;
    background-position:0 -1px !important;
    background-origin:border-box;
    background-clip:border-box;
  }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // Create header
  const header = document.createElement('div');
  header.className = 'mobile-header';
  header.setAttribute('role','navigation');
  header.setAttribute('aria-label','buttom nav');

  const wrap = document.createElement('div');
  wrap.className = 'mh-wrap';

  const left = null;

  const ul = document.createElement('ul');
  ul.className = 'mh-nav';
  LINKS.forEach(l => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = l.href;
    a.dataset.key = l.key;
    const i = document.createElement('i');
    i.setAttribute('data-lucide', l.icon);
    const span = document.createElement('span');
    span.className = 'label';
    span.textContent = l.label; // fallback
    if (l.i18nKey) span.setAttribute('data-i18n', l.i18nKey);
    a.appendChild(i); a.appendChild(span);
    li.appendChild(a); ul.appendChild(li);
  });

  const right = null;
  wrap.appendChild(ul);
  header.appendChild(wrap);
  document.body.appendChild(header);

  // Simple click counter - just record which button was clicked
  document.querySelectorAll('.mh-nav a').forEach(a => {
    a.addEventListener('click', function(){
      const key = a.dataset.key || 'unknown';
      console.log('🔵 Nav button clicked:', key);
      
      // Dead simple: just POST the click, no fancy tracking
      fetch('https://tpcjpbbfctlybywekhfq.supabase.co/rest/v1/rpc/increment_nav_click', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwY2pwYmJmY3RseWJ5d2VraGZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI1MzQwNzEsImV4cCI6MjA0ODExMDA3MX0.r_T7vJqy3xqKjKHQU_DKJCZPRdUzQDFXC3ioJEe4Fhk'
        },
        body: JSON.stringify({ nav_key: key })
      })
      .then(res => {
        if (res.ok) {
          console.log('✅ Click recorded for:', key);
        } else {
          console.error('❌ Click failed:', res.status, res.statusText);
        }
      })
      .catch(err => {
        console.error('❌ Click error:', err);
      });
    });
  });

  // Activate icons
  if (window.lucide?.createIcons) window.lucide.createIcons();

  // Sync header width with main container
  function syncHeaderWidth(){
    try{
      var main = document.querySelector('main');
      if (!main) return;
      var rect = main.getBoundingClientRect();
      // match wrap width to main's current rendered width exactly
      wrap.style.maxWidth = 'none';
      wrap.style.width = rect.width + 'px';
    }catch(e){}
  }
  syncHeaderWidth();
  window.addEventListener('resize', syncHeaderWidth);
  // Observe for layout changes that might alter main width
  var ro;
  if (window.ResizeObserver){
    ro = new ResizeObserver(syncHeaderWidth);
    var mainEl = document.querySelector('main');
    if (mainEl) ro.observe(mainEl);
  }

  

  // Active state based on path
  const p = location.pathname;
  const h = (location.hash || '').toLowerCase();
  let activeKey = 'home';
  if (p.includes('/services')) activeKey = 'services';
  else if (p.includes('/about')) activeKey = 'about';
  else if (p.includes('/team')) activeKey = 'team';
  else if (h.includes('contact') || p.includes('/contact')) activeKey = 'contact';
  document.querySelectorAll('.mh-nav a').forEach(a=>{
    if (a.dataset.key === activeKey) a.setAttribute('data-active','true');
  });

  // Global flip/reveal for service cards across pages
  document.addEventListener('click', function(e){
    var t = e.target.closest('.details-toggle');
    if(!t) return;
    var card = t.closest('.group');
    if(!card) return;
    var details = card.querySelector('.details');
    var chev = t.querySelector('.chev');
    var expanded = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    // Prefer class toggles when CSS present
    if (details){
      // If the page uses display:none/.open (services.html)
      if (details.classList.contains('open') || details.style.maxHeight === '' || details.style.maxHeight === '0px'){
        if (expanded){
          // collapse
          details.classList.remove('open');
          details.style.maxHeight = '0px';
          details.style.opacity = '0';
          details.style.transform = 'translateY(-6px)';
        } else {
          // expand
          details.classList.add('open');
          details.style.maxHeight = details.scrollHeight + 'px';
          details.style.opacity = '1';
          details.style.transform = 'translateY(0)';
        }
      }
    }
    // Flip tilt class if present
    card.classList.toggle('flipped', !expanded);
    if (chev) chev.classList.toggle('rot-90', !expanded);
  });
})();
