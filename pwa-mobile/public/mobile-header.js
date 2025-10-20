(function(){
  // Config
  const TOP_PX = 0; // stick to very top
  const MAX_W = 760;
  const LINKS = [
    { key: 'home', href: '/landing.html#home', label: 'Home', icon: 'home', color: '#0f172a' },
    { key: 'services', href: '/services.html', label: 'Services', icon: 'sparkles', color: '#7c3aed' },
    { key: 'about', href: '/about.html', label: 'About', icon: 'info', color: '#f59e0b' },
    { key: 'team', href: '/team.html', label: 'Team', icon: 'users', color: '#0ea5e9' },
    { key: 'contact', href: '/contact.html', label: 'Contact', icon: 'phone', color: '#10b981' }
  ];

  // Create style
  const css = `
  .mobile-header{position:fixed;left:0;right:0;top:${TOP_PX}px;z-index:2147483647;display:flex;justify-content:center;pointer-events:auto;transform:translateZ(0);will-change:transform}
  .mobile-header .mh-wrap{width:95%;max-width:${MAX_W}px;display:flex;align-items:center;gap:.75rem;padding:.7rem 1rem;border-radius:9999px;background:linear-gradient(90deg,rgba(139,92,246,.25),rgba(20,184,166,.25)),linear-gradient(135deg,rgba(255,255,255,.98),rgba(255,255,255,.9));border:1px solid rgba(255,255,255,.95);box-shadow:0 22px 46px rgba(0,0,0,.2),0 6px 10px rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(0,0,0,.05);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
  .mh-left,.mh-right{flex:0 0 auto;min-width:64px;display:flex;align-items:center;justify-content:center}
  .mh-badge{width:46px;height:46px;border-radius:9999px;background:linear-gradient(160deg,#0f0f0f,#000);box-shadow:0 10px 20px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);position:relative;overflow:hidden}
  .mh-badge:after{content:"";position:absolute;inset:-2px;border-radius:9999px;box-shadow:0 0 0 2px rgba(255,255,255,.10),0 0 0 4px rgba(197,160,82,.2) inset;pointer-events:none}
  .mh-badge img{width:100%;height:100%;object-fit:contain;border-radius:9999px;display:block;margin:0}
  .mh-right .mh-lang{padding:.36rem .72rem;border-radius:9999px;background:#efe6cf;border:1px solid rgba(0,0,0,.06);box-shadow:0 6px 12px rgba(0,0,0,.08),inset 0 1px 0 rgba(255,255,255,.9);font-weight:700;font-size:.78rem;color:#2b2b2b}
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
  @media (max-width:420px){.mh-nav a .label{display:block}}
  body{padding-top:calc(${TOP_PX}px + 68px)}
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // Create header
  const header = document.createElement('div');
  header.className = 'mobile-header';
  header.setAttribute('role','navigation');
  header.setAttribute('aria-label','Primary');

  const wrap = document.createElement('div');
  wrap.className = 'mh-wrap';

  const left = document.createElement('div');
  left.className = 'mh-left';
  const badge = document.createElement('div');
  badge.className = 'mh-badge';
  const img = document.createElement('img');
  img.src = '/uploads/logo.png';
  img.alt = 'hejama';
  badge.appendChild(img);
  left.appendChild(badge);

  const ul = document.createElement('ul');
  ul.className = 'mh-nav';
  LINKS.forEach(l => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = l.href; a.dataset.key = l.key;
    const i = document.createElement('i');
    i.setAttribute('data-lucide', l.icon);
    const span = document.createElement('span');
    span.className = 'label'; span.textContent = l.label;
    a.appendChild(i); a.appendChild(span);
    li.appendChild(a); ul.appendChild(li);
  });

  const right = document.createElement('div');
  right.className = 'mh-right';
  const langBtn = document.createElement('button');
  langBtn.className = 'mh-lang lang-toggle';
  langBtn.type = 'button';
  langBtn.textContent = 'العربية';
  right.appendChild(langBtn);

  wrap.appendChild(left); wrap.appendChild(ul); wrap.appendChild(right);
  header.appendChild(wrap);
  document.body.appendChild(header);

  // Activate icons
  if (window.lucide?.createIcons) window.lucide.createIcons();

  // App-wide language handling
  function applyLang(lang){
    var isAr = lang === 'ar';
    // html and body direction
    document.documentElement.setAttribute('lang', isAr ? 'ar' : 'en');
    document.body.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    // show/hide language-scoped sections
    try {
      document.querySelectorAll('[data-lang="en"]').forEach(function(el){ el.style.display = isAr ? 'none' : ''; });
      document.querySelectorAll('[data-lang="ar"]').forEach(function(el){ el.style.display = isAr ? '' : 'none'; });
    } catch(e){}
    // update header labels
    var labelsEn = { home:'Home', services:'Services', about:'About', team:'Team', contact:'Contact' };
    var labelsAr = { home:'الرئيسية', services:'الخدمات', about:'من نحن', team:'الفريق', contact:'تواصل' };
    var labels = isAr ? labelsAr : labelsEn;
    document.querySelectorAll('.mh-nav a').forEach(function(a){
      var key = a.dataset.key;
      var span = a.querySelector('.label');
      if (span && labels[key]) span.textContent = labels[key];
    });
    // update toggle button text
    var btn = document.querySelector('.mh-lang.lang-toggle');
    if (btn) btn.textContent = isAr ? 'English' : 'العربية';
    // rerender icons if any new nodes affected
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
  }

  var savedLang = localStorage.getItem('lang') || 'en';
  applyLang(savedLang);

  document.addEventListener('click', function(e){
    var t = e.target.closest('.lang-toggle');
    if (!t) return;
    var current = localStorage.getItem('lang') || 'en';
    var next = current === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', next);
    applyLang(next);
  });

  // Active state based on path
  const p = location.pathname;
  const h = (location.hash || '').toLowerCase();
  let activeKey = 'home';
  if (p.includes('services')) activeKey = 'services';
  else if (p.includes('about')) activeKey = 'about';
  else if (p.includes('team')) activeKey = 'team';
  else if (h.includes('contact') || p.includes('contact')) activeKey = 'contact';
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
